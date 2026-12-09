import { boundServe, collect, type DinerState } from './economy';
import { dayOf, toBumps } from './events';
import { fromChefsDiner, GAMES, MAX_SAVE_BYTES, type GameRules } from './games';
import { FRESH_BONUS, buyPlot, buySeed, harvest, nextPlotCost, plant, sell, spend } from './garden';
import { TIPS_CAP_MS, tipsIn, tipsPerMinute } from './tips';
import { peekIssuer, type Issuer } from './issuers';
import { verifyRecipelyToken, type Jwk } from './recipely-token';
import { signSession, verifySession, type Session } from './session';
import type { SaveRow, Store } from './store';
import { MAX_WALLET, newUserSave, readUserSave, type UserSave } from './user-save';

export interface Deps {
  store: Store;
  now: () => number;
  sessionSecret: string;
  /** The Recipely backends whose tokens are trusted (production, and dev for testers). */
  issuers: readonly Issuer[];
  jwks: (issuer: Issuer) => Promise<readonly Jwk[]>;
  /** Reads the player's profile (name, chef look) from Recipely with the game token. */
  profile: (issuer: Issuer, token: string) => Promise<unknown>;
}

type Reply = Promise<{ status: number; json: unknown }>;

const GUEST_ID = /^[0-9a-f-]{36}$/i;
const SESSION_SECONDS = 60 * 60 * 24 * 30;
const DEFAULT_GAME = 'chefs-diner';

/** Writes a farm change at the read version; 409 when another write got there first. */
const farmWrite = async (d: Deps, pid: string, row: SaveRow, next: UserSave, now: number, extra: Record<string, unknown>): Reply => {
  if (!(await d.store.putSave(pid, { ...row, state: next, version: row.version + 1 }, now, row.version))) return { status: 409, json: { error: 'stale' } };
  return { status: 200, json: { ...extra, version: row.version + 1, now } };
};

const tooBig = (v: unknown): boolean => JSON.stringify(v ?? null).length > MAX_SAVE_BYTES;

const userOf = (row: SaveRow): UserSave => readUserSave(row.state);

/** The caller's session and its game's rules, or null when either is missing. */
const opened = async (d: Deps, token: string): Promise<{ s: Session; rules: GameRules; row: SaveRow } | null> => {
  const s = await verifySession(token, d.sessionSecret, Math.floor(d.now() / 1000));
  const rules = s === null ? undefined : GAMES[s.game];
  if (s === null || rules === undefined) return null;
  const row = await d.store.getSave(s.pid);
  return row === null ? null : { s, rules, row };
};

/**
 * The Recipely games API, as plain functions over `Deps` so it is testable without Workers.
 *
 * - **One save per user, shared by every game** (`user-save.ts`); each game sees and changes it
 *   through its adapter (`games.ts`), so a game never touches another game's section.
 * - `session`: a Recipely game token (signed in) and/or a guest id, for one game → a session,
 *   the user's save as this game sees it, and, for Recipely players, their profile. A guest who
 *   signs in keeps their save when the account has none yet. `import` adds progress the device
 *   kept before server saves, once per game.
 * - `save`: the game's view at a known `version`; 409 with the current view when stale.
 * - `collect` / `serve`: Chef's Diner's server-paid coins (into the shared wallet).
 * - `events`: daily aggregate counters for the report.
 */
export const api = {
  async session(d: Deps, body: { game?: string; token?: string; guestId?: string; import?: unknown }): Reply {
    const now = d.now();
    const game = body.game ?? DEFAULT_GAME;
    const rules = GAMES[game];
    if (rules === undefined) return { status: 404, json: { error: 'unknown_game' } };
    let pid: string | null = null;
    let profile: unknown = null;
    if (body.token !== undefined && body.token !== '') {
      const issuer = d.issuers.find((i) => i.iss === peekIssuer(body.token ?? ''));
      if (issuer === undefined) return { status: 401, json: { error: 'invalid_token' } };
      const v = await verifyRecipelyToken(body.token, await d.jwks(issuer), { issuer: issuer.iss, audience: game, nowSec: Math.floor(now / 1000) });
      if (v === null) return { status: 401, json: { error: 'invalid_token' } };
      pid = `${issuer.prefix}:${v.playerId}`;
      await d.store.ensurePlayer(pid, 'account', now);
      profile = await d.profile(issuer, body.token).catch(() => null);
      // A save made under the older per-game id comes first, then a guest's save on this device.
      if (v.legacyId !== null && (await d.store.getSave(pid)) === null) await d.store.moveSave(`${issuer.prefix}:${v.legacyId}`, pid, now);
      if (body.guestId !== undefined && GUEST_ID.test(body.guestId) && (await d.store.getSave(pid)) === null) {
        await d.store.moveSave(`g:${body.guestId}`, pid, now);
      }
    } else if (body.guestId !== undefined && GUEST_ID.test(body.guestId)) {
      pid = `g:${body.guestId}`;
      await d.store.ensurePlayer(pid, 'guest', now);
    } else return { status: 400, json: { error: 'token_or_guest_required' } };

    let row = await d.store.getSave(pid);
    if (row === null) {
      row = { state: newUserSave(), version: 1, lastCollectedAt: now };
      if (!(await d.store.putSave(pid, row, now))) row = (await d.store.getSave(pid)) ?? row;
    }
    let user = userOf(row);
    let imported = false;
    if (user.games[game] === undefined && body.import !== undefined && !tooBig(body.import)) {
      const next = rules.importInto(user, body.import);
      if (next !== null && (await d.store.putSave(pid, { ...row, state: next, version: row.version + 1 }, now, row.version))) {
        row = { ...row, state: next, version: row.version + 1 };
        user = next;
        imported = true;
      }
    }
    // The tips jar starts filling on the farm's first visit.
    if (user.farm.tipsSince === 0) {
      const next: UserSave = { ...user, farm: { ...user.farm, tipsSince: now } };
      if (await d.store.putSave(pid, { ...row, state: next, version: row.version + 1 }, now, row.version)) {
        row = { ...row, state: next, version: row.version + 1 };
        user = next;
      }
    }
    await d.store.touch(game, pid, dayOf(now));
    await d.store.bump(game, dayOf(now), [{ name: 'session_start', dim: pid.startsWith('g:') ? 'guest' : 'account', by: 1 }]);
    const session = await signSession({ pid, game, exp: Math.floor(now / 1000) + SESSION_SECONDS }, d.sessionSecret);
    const away = rules.economy ? collect(rules.view(user) as DinerState, row.lastCollectedAt, now) : null;
    return { status: 200, json: { session, isGuest: pid.startsWith('g:'), profile, save: rules.view(user), farm: { garden: user.farm.garden, pantry: user.farm.pantry, seeds: user.farm.seeds, nextPlotCost: nextPlotCost(user.farm.garden), tips: { since: user.farm.tipsSince, perMinute: tipsPerMinute(user.farm), capMs: TIPS_CAP_MS } }, now, version: row.version, imported, ...(away !== null ? { away } : {}) } };
  },

  async save(d: Deps, token: string, body: { state?: unknown; version?: number }): Reply {
    const now = d.now();
    const o = await opened(d, token);
    if (o === null) return { status: 401, json: { error: 'session' } };
    const { s, rules, row } = o;
    const stale = (r: SaveRow) => ({ status: 409, json: { error: 'stale', save: rules.view(userOf(r)), version: r.version } });
    if (body.version !== row.version) return stale(row);
    if (tooBig(body.state)) return { status: 413, json: { error: 'too_big' } };
    const next = rules.apply(userOf(row), body.state);
    if (next === null) return { status: 400, json: { error: 'bad_save' } };
    if (!(await d.store.putSave(s.pid, { ...row, state: next, version: row.version + 1 }, now, row.version))) {
      const cur = await d.store.getSave(s.pid);
      return cur === null ? { status: 404, json: { error: 'no_save' } } : stale(cur);
    }
    return { status: 200, json: { save: rules.view(next), version: row.version + 1 } };
  },

  async collect(d: Deps, token: string): Reply {
    const now = d.now();
    const o = await opened(d, token);
    if (o === null || !o.rules.economy) return { status: 401, json: { error: 'session' } };
    const { s, rules, row } = o;
    const user = userOf(row);
    const st = rules.view(user) as DinerState;
    const { earned, minutes } = collect(st, row.lastCollectedAt, now);
    const next = fromChefsDiner(user, { ...st, coins: st.coins + earned });
    if (!(await d.store.putSave(s.pid, { state: next, version: row.version + 1, lastCollectedAt: now }, now, row.version))) return { status: 409, json: { error: 'stale' } };
    return { status: 200, json: { earned, minutes, coins: next.wallet, version: row.version + 1 } };
  },

  async serve(d: Deps, token: string, body: { coins?: number; seconds?: number }): Reply {
    const now = d.now();
    const o = await opened(d, token);
    if (o === null || !o.rules.economy) return { status: 401, json: { error: 'session' } };
    const { s, rules, row } = o;
    const user = userOf(row);
    const st = rules.view(user) as DinerState;
    const granted = boundServe(Number(body.coins) || 0, Number(body.seconds) || 0);
    const next = fromChefsDiner(user, { ...st, coins: st.coins + granted });
    if (!(await d.store.putSave(s.pid, { ...row, state: next, version: row.version + 1 }, now, row.version))) return { status: 409, json: { error: 'stale' } };
    return { status: 200, json: { granted, coins: next.wallet, version: row.version + 1 } };
  },

  /**
   * Coins for a finished round, paid by the server into the shared wallet: once per `roundId`
   * (a retry pays nothing more) and bounded by the time since this player's last reward.
   */
  async reward(d: Deps, token: string, body: { roundId?: unknown; coins?: unknown; fresh?: unknown }): Reply {
    const now = d.now();
    const o = await opened(d, token);
    const cap = o?.rules.reward;
    if (o === null || cap === undefined) return { status: 401, json: { error: 'session' } };
    const { s, row } = o;
    const roundId = typeof body.roundId === 'string' && /^[0-9a-z-]{8,64}$/i.test(body.roundId) ? body.roundId : null;
    if (roundId === null) return { status: 400, json: { error: 'bad_round' } };
    const user = userOf(row);
    const own = (user.games[s.game] as { rounds?: string[]; lastRewardAt?: number } | undefined) ?? {};
    const rounds = Array.isArray(own.rounds) ? own.rounds : [];
    if (rounds.includes(roundId)) return { status: 200, json: { granted: 0, wallet: user.wallet, version: row.version, repeat: true } };
    const since = Math.min(cap.windowSec, Math.max(0, (now - (typeof own.lastRewardAt === 'number' ? own.lastRewardAt : now - cap.windowSec * 1000)) / 1000));
    // Fresh produce from the farm's pantry pays a bonus; only what the pantry really holds counts.
    const fresh = spend(user.farm.pantry, body.fresh);
    const claimed = (Math.floor(Number(body.coins) || 0)) + fresh.spent * FRESH_BONUS;
    const granted = Math.max(0, Math.min(claimed, Math.floor(since * cap.perSecond)));
    const next: UserSave = { ...user, farm: { ...user.farm, pantry: fresh.pantry }, wallet: Math.min(MAX_WALLET, user.wallet + granted), games: { ...user.games, [s.game]: { ...own, rounds: [...rounds, roundId].slice(-20), lastRewardAt: now } } };
    if (!(await d.store.putSave(s.pid, { ...row, state: next, version: row.version + 1 }, now, row.version))) return { status: 409, json: { error: 'stale' } };
    return { status: 200, json: { granted, fresh: fresh.spent, pantry: fresh.pantry, wallet: next.wallet, version: row.version + 1 } };
  },

  /** Plants a crop in an empty plot of the user's farm (server time sets when it is ready). */
  async plant(d: Deps, token: string, body: { plot?: unknown; crop?: unknown }): Reply {
    const now = d.now();
    const o = await opened(d, token);
    if (o === null) return { status: 401, json: { error: 'session' } };
    const user = userOf(o.row);
    const r = plant(user.farm.garden, Number(body.plot), body.crop, now, user.farm.seeds);
    if (!r.ok) return { status: 400, json: { error: r.error } };
    return farmWrite(d, o.s.pid, o.row, { ...user, farm: { ...user.farm, garden: r.value } }, now, { garden: r.value });
  },

  /** Harvests a ripe plot into the pantry; refused before `readyAt`. */
  async harvest(d: Deps, token: string, body: { plot?: unknown }): Reply {
    const now = d.now();
    const o = await opened(d, token);
    if (o === null) return { status: 401, json: { error: 'session' } };
    const user = userOf(o.row);
    const r = harvest(user.farm.garden, user.farm.pantry, Number(body.plot), now);
    if (!r.ok) return { status: r.error === 'not_ready' ? 409 : 400, json: { error: r.error } };
    return farmWrite(d, o.s.pid, o.row, { ...user, farm: { ...user.farm, garden: r.value.garden, pantry: r.value.pantry } }, now, { garden: r.value.garden, pantry: r.value.pantry, crop: r.value.crop, amount: r.value.amount });
  },

  /** Buys the farm's next garden bed with coins from the shared wallet (409 `coins` when short). */
  async buyPlot(d: Deps, token: string): Reply {
    const now = d.now();
    const o = await opened(d, token);
    if (o === null) return { status: 401, json: { error: 'session' } };
    const user = userOf(o.row);
    const r = buyPlot(user.farm.garden, user.wallet);
    if (!r.ok) return { status: r.error === 'coins' ? 409 : 400, json: { error: r.error } };
    const next: UserSave = { ...user, wallet: r.value.wallet, farm: { ...user.farm, garden: r.value.garden } };
    return farmWrite(d, o.s.pid, o.row, next, now, { garden: r.value.garden, wallet: r.value.wallet, nextPlotCost: nextPlotCost(r.value.garden) });
  },

  /** Buys a seed pack (a crop beyond the free ones) once. */
  async buySeed(d: Deps, token: string, body: { crop?: unknown }): Reply {
    const now = d.now();
    const o = await opened(d, token);
    if (o === null) return { status: 401, json: { error: 'session' } };
    const user = userOf(o.row);
    const r = buySeed(user.farm.seeds, body.crop, user.wallet);
    if (!r.ok) return { status: r.error === 'coins' ? 409 : 400, json: { error: r.error } };
    const next: UserSave = { ...user, wallet: r.value.wallet, farm: { ...user.farm, seeds: r.value.seeds } };
    return farmWrite(d, o.s.pid, o.row, next, now, { seeds: r.value.seeds, wallet: r.value.wallet });
  },

  /** Sells produce from the pantry at the market stall, into the shared wallet. */
  async sell(d: Deps, token: string, body: { crop?: unknown; n?: unknown }): Reply {
    const now = d.now();
    const o = await opened(d, token);
    if (o === null) return { status: 401, json: { error: 'session' } };
    const user = userOf(o.row);
    const r = sell(user.farm.pantry, body.crop, body.n, user.wallet);
    if (!r.ok) return { status: 400, json: { error: r.error } };
    const next: UserSave = { ...user, wallet: Math.min(MAX_WALLET, r.value.wallet), farm: { ...user.farm, pantry: r.value.pantry } };
    return farmWrite(d, o.s.pid, o.row, next, now, { pantry: r.value.pantry, wallet: next.wallet, sold: r.value.sold, earned: r.value.earned });
  },

  /** Empties the farm's tips jar into the shared wallet (server time, capped). */
  async collectTips(d: Deps, token: string): Reply {
    const now = d.now();
    const o = await opened(d, token);
    if (o === null) return { status: 401, json: { error: 'session' } };
    const user = userOf(o.row);
    const earned = tipsIn(user.farm, now);
    const next: UserSave = { ...user, wallet: Math.min(MAX_WALLET, user.wallet + earned), farm: { ...user.farm, tipsSince: now } };
    return farmWrite(d, o.s.pid, o.row, next, now, { earned, wallet: next.wallet });
  },

  async events(d: Deps, token: string, body: { events?: unknown }): Reply {
    const now = d.now();
    const s = await verifySession(token, d.sessionSecret, Math.floor(now / 1000));
    if (s === null) return { status: 401, json: { error: 'session' } };
    const bumps = toBumps(body.events);
    await d.store.bump(s.game, dayOf(now), bumps);
    return { status: 200, json: { counted: bumps.reduce((a, b) => a + b.by, 0) } };
  },
};
