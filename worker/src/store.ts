export interface SaveRow {
  readonly state: unknown;
  readonly version: number;
  readonly lastCollectedAt: number;
}

/** One analytics counter bump: a daily aggregate, never a personal record. */
export interface CounterBump {
  readonly name: string;
  readonly dim: string;
  readonly by: number;
}

/**
 * The games' storage (D1 in production, a map in tests). One save per user (`user-save.ts`),
 * shared by every game; activity and counters are per game.
 *
 * - `putSave` with `expected` writes only if the stored version still equals it (optimistic
 *   concurrency); it returns false when another write got there first.
 * - `touch` records that a player played a game today (retention cohorts by first day).
 */
export interface Store {
  ensurePlayer(id: string, kind: 'guest' | 'account', now: number): Promise<void>;
  getSave(playerId: string): Promise<SaveRow | null>;
  putSave(playerId: string, row: SaveRow, now: number, expected?: number): Promise<boolean>;
  /** Moves a guest's save to an account that has none, and marks the guest as linked. */
  moveSave(fromGuest: string, toAccount: string, now: number): Promise<void>;
  deletePlayer(id: string): Promise<void>;
  touch(game: string, playerId: string, day: string): Promise<void>;
  bump(game: string, day: string, bumps: readonly CounterBump[]): Promise<void>;
}

export class D1Store implements Store {
  constructor(private readonly db: D1Database) {}

  async ensurePlayer(id: string, kind: 'guest' | 'account', now: number): Promise<void> {
    await this.db.prepare('INSERT OR IGNORE INTO players (id, kind, created_at) VALUES (?, ?, ?)').bind(id, kind, now).run();
  }

  async getSave(playerId: string): Promise<SaveRow | null> {
    const r = await this.db
      .prepare('SELECT state, version, last_collected_at FROM user_saves WHERE player_id = ?')
      .bind(playerId)
      .first<{ state: string; version: number; last_collected_at: number }>();
    return r === null ? null : { state: JSON.parse(r.state) as unknown, version: r.version, lastCollectedAt: r.last_collected_at };
  }

  async putSave(playerId: string, row: SaveRow, now: number, expected?: number): Promise<boolean> {
    const state = JSON.stringify(row.state);
    if (expected === undefined) {
      const r = await this.db
        .prepare('INSERT INTO user_saves (player_id, state, version, last_collected_at, updated_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(player_id) DO NOTHING')
        .bind(playerId, state, row.version, row.lastCollectedAt, now)
        .run();
      return r.meta.changes > 0;
    }
    const r = await this.db
      .prepare('UPDATE user_saves SET state = ?, version = ?, last_collected_at = ?, updated_at = ? WHERE player_id = ? AND version = ?')
      .bind(state, row.version, row.lastCollectedAt, now, playerId, expected)
      .run();
    return r.meta.changes > 0;
  }

  async moveSave(fromGuest: string, toAccount: string, now: number): Promise<void> {
    await this.db.batch([
      this.db.prepare('UPDATE user_saves SET player_id = ?, updated_at = ? WHERE player_id = ?').bind(toAccount, now, fromGuest),
      this.db.prepare('UPDATE players SET linked_to = ? WHERE id = ?').bind(toAccount, fromGuest),
    ]);
  }

  async deletePlayer(id: string): Promise<void> {
    await this.db.batch([
      this.db.prepare('DELETE FROM user_saves WHERE player_id = ?').bind(id),
      this.db.prepare('DELETE FROM activity WHERE player_id = ?').bind(id),
      this.db.prepare('DELETE FROM scores WHERE player_id = ?').bind(id),
      this.db.prepare('DELETE FROM players WHERE id = ?').bind(id),
    ]);
  }

  async touch(game: string, playerId: string, day: string): Promise<void> {
    await this.db
      .prepare('INSERT INTO activity (game, player_id, first_day, last_day, days) VALUES (?, ?, ?, ?, 1) ON CONFLICT(game, player_id) DO UPDATE SET days = days + (CASE WHEN last_day = excluded.last_day THEN 0 ELSE 1 END), last_day = excluded.last_day, d1 = d1 OR (excluded.last_day = date(first_day, \'+1 day\')), d7 = d7 OR (excluded.last_day = date(first_day, \'+7 day\')), d30 = d30 OR (excluded.last_day = date(first_day, \'+30 day\'))')
      .bind(game, playerId, day, day)
      .run();
  }

  async bump(game: string, day: string, bumps: readonly CounterBump[]): Promise<void> {
    if (bumps.length === 0) return;
    await this.db.batch(
      bumps.map((b) =>
        this.db.prepare('INSERT INTO counters (day, game, name, dim, count) VALUES (?, ?, ?, ?, ?) ON CONFLICT(day, game, name, dim) DO UPDATE SET count = count + excluded.count').bind(day, game, b.name, b.dim, b.by),
      ),
    );
  }
}

const k = (game: string, pid: string): string => `${game}|${pid}`;

export class MemoryStore implements Store {
  readonly players = new Map<string, { kind: string; linkedTo?: string }>();
  readonly saves = new Map<string, SaveRow>();
  readonly activity = new Map<string, { first: string; last: string; days: number }>();
  readonly counters = new Map<string, number>();

  async ensurePlayer(id: string, kind: 'guest' | 'account'): Promise<void> {
    if (!this.players.has(id)) this.players.set(id, { kind });
  }
  async getSave(playerId: string): Promise<SaveRow | null> {
    return this.saves.get(playerId) ?? null;
  }
  async putSave(playerId: string, row: SaveRow, _now: number, expected?: number): Promise<boolean> {
    const cur = this.saves.get(playerId);
    if (expected === undefined ? cur !== undefined : cur?.version !== expected) return false;
    this.saves.set(playerId, row);
    return true;
  }
  async moveSave(fromGuest: string, toAccount: string): Promise<void> {
    const s = this.saves.get(fromGuest);
    if (s !== undefined) {
      this.saves.set(toAccount, s);
      this.saves.delete(fromGuest);
    }
    const p = this.players.get(fromGuest);
    if (p !== undefined) p.linkedTo = toAccount;
  }
  async deletePlayer(id: string): Promise<void> {
    this.saves.delete(id);
    this.players.delete(id);
  }
  async touch(game: string, playerId: string, day: string): Promise<void> {
    const a = this.activity.get(k(game, playerId));
    if (a === undefined) this.activity.set(k(game, playerId), { first: day, last: day, days: 1 });
    else if (a.last !== day) this.activity.set(k(game, playerId), { ...a, last: day, days: a.days + 1 });
  }
  async bump(game: string, day: string, bumps: readonly CounterBump[]): Promise<void> {
    for (const b of bumps) {
      const key = `${day}|${game}|${b.name}|${b.dim}`;
      this.counters.set(key, (this.counters.get(key) ?? 0) + b.by);
    }
  }
}
