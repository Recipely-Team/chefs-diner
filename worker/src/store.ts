import type { DinerState } from './economy';

export interface SaveRow {
  readonly state: DinerState;
  readonly version: number;
  readonly lastCollectedAt: number;
}

/** The game's own storage (D1 in production, a map in tests). */
export interface Store {
  ensurePlayer(id: string, kind: 'guest' | 'account', now: number): Promise<void>;
  getSave(playerId: string): Promise<SaveRow | null>;
  putSave(playerId: string, row: SaveRow, now: number): Promise<void>;
  /** Moves a guest's save to an account that has none, and marks the guest as linked. */
  moveSave(fromGuest: string, toAccount: string, now: number): Promise<void>;
  deletePlayer(id: string): Promise<void>;
}

export class D1Store implements Store {
  constructor(private readonly db: D1Database) {}

  async ensurePlayer(id: string, kind: 'guest' | 'account', now: number): Promise<void> {
    await this.db.prepare('INSERT OR IGNORE INTO players (id, kind, created_at) VALUES (?, ?, ?)').bind(id, kind, now).run();
  }

  async getSave(playerId: string): Promise<SaveRow | null> {
    const r = await this.db.prepare('SELECT state, version, last_collected_at FROM saves WHERE player_id = ?').bind(playerId).first<{ state: string; version: number; last_collected_at: number }>();
    return r === null ? null : { state: JSON.parse(r.state) as DinerState, version: r.version, lastCollectedAt: r.last_collected_at };
  }

  async putSave(playerId: string, row: SaveRow, now: number): Promise<void> {
    await this.db
      .prepare('INSERT INTO saves (player_id, state, version, last_collected_at, updated_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(player_id) DO UPDATE SET state = excluded.state, version = excluded.version, last_collected_at = excluded.last_collected_at, updated_at = excluded.updated_at')
      .bind(playerId, JSON.stringify(row.state), row.version, row.lastCollectedAt, now)
      .run();
  }

  async moveSave(fromGuest: string, toAccount: string, now: number): Promise<void> {
    await this.db.batch([
      this.db.prepare('UPDATE saves SET player_id = ?, updated_at = ? WHERE player_id = ?').bind(toAccount, now, fromGuest),
      this.db.prepare('UPDATE players SET linked_to = ? WHERE id = ?').bind(toAccount, fromGuest),
    ]);
  }

  async deletePlayer(id: string): Promise<void> {
    await this.db.batch([this.db.prepare('DELETE FROM saves WHERE player_id = ?').bind(id), this.db.prepare('DELETE FROM scores WHERE player_id = ?').bind(id), this.db.prepare('DELETE FROM players WHERE id = ?').bind(id)]);
  }
}

export class MemoryStore implements Store {
  readonly players = new Map<string, { kind: string; linkedTo?: string }>();
  readonly saves = new Map<string, SaveRow>();

  async ensurePlayer(id: string, kind: 'guest' | 'account'): Promise<void> {
    if (!this.players.has(id)) this.players.set(id, { kind });
  }
  async getSave(playerId: string): Promise<SaveRow | null> {
    return this.saves.get(playerId) ?? null;
  }
  async putSave(playerId: string, row: SaveRow): Promise<void> {
    this.saves.set(playerId, row);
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
}
