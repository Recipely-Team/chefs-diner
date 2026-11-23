import { boundServe, collect, type DinerState } from './economy';
import { dayOf, toBumps } from './events';
import { GAMES, MAX_SAVE_BYTES } from './games';
import { peekIssuer, type Issuer } from './issuers';
import { verifyRecipelyToken, type Jwk } from './recipely-token';
import { signSession, verifySession, type Session } from './session';
import type { Store } from './store';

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

const tooBig = (v: unknown): boolean => JSON.stringify(v ?? null).length > MAX_SAVE_BYTES;

/** A session for a game that has the server economy (Chef's Diner). */
const economySession = async (d: Deps, token: string): Promise<Session | null> => {
  const s = await verifySession(token, d.sessionSecret, Math.floor(d.now() / 1000));
  return s !== null && GAMES[s.game]?.economy === true ? s : null;
};

/**
 * The Recipely games API, as plain functions over `Deps` so it is testable without Workers.
 *
 * - `session`: a Recipely game token (signed in) and/or a guest id, for one game → that game's
 *   session, the player's save (created on first visit, or from `import` — progress a game kept
 *   on the device before server saves) and, for Recipely players, their profile.
 *   A guest who signs in keeps their save when the account has none yet.
 * - `save`: the client's save at a known `version`; 409 with the current one when stale.
 * - `collect` / `serve`: Chef's Diner's server-paid coins.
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
      if (body.guestId !== undefined && GUEST_ID.test(body.guestId) && (await d.store.getSave(game, pid)) === null) {
        await d.store.moveSave(game, `g:${body.guestId}`, pid, now);
      }
    } else if (body.guestId !== undefined && GUEST_ID.test(body.guestId)) {
      pid = `g:${body.guestId}`;
      await d.store.ensurePlayer(pid, 'guest', now);
    } else return { status: 400, json: { error: 'token_or_guest_required' } };
    let save = await d.store.getSave(game, pid);
    let imported = false;
    if (save === null) {
      const fromDevice = body.import !== undefined && !tooBig(body.import) ? rules.accept(body.import, rules.newSave()) : null;
      imported = fromDevice !== null;
      save = { state: fromDevice ?? rules.newSave(), version: 1, lastCollectedAt: now };
      if (!(await d.store.putSave(game, pid, save, now))) save = (await d.store.getSave(game, pid)) ?? save;
    }
    await d.store.touch(game, pid, dayOf(now));
    await d.store.bump(game, dayOf(now), [{ name: 'session_start', dim: pid.startsWith('g:') ? 'guest' : 'account', by: 1 }]);
    const session = await signSession({ pid, game, exp: Math.floor(now / 1000) + SESSION_SECONDS }, d.sessionSecret);
    const away = rules.economy ? collect(save.state as DinerState, save.lastCollectedAt, now) : null;
    return { status: 200, json: { session, isGuest: pid.startsWith('g:'), profile, save: save.state, version: save.version, imported, ...(away !== null ? { away } : {}) } };
  },

  async save(d: Deps, token: string, body: { state?: unknown; version?: number }): Reply {
    const now = d.now();
    const s = await verifySession(token, d.sessionSecret, Math.floor(now / 1000));
    if (s === null) return { status: 401, json: { error: 'session' } };
    const rules = GAMES[s.game];
    if (rules === undefined) return { status: 404, json: { error: 'unknown_game' } };
    const save = await d.store.getSave(s.game, s.pid);
    if (save === null) return { status: 404, json: { error: 'no_save' } };
    const stale = { status: 409, json: { error: 'stale', save: save.state, version: save.version } };
    if (body.version !== save.version) return stale;
    if (tooBig(body.state)) return { status: 413, json: { error: 'too_big' } };
    const state = rules.accept(body.state, save.state);
    if (state === null) return { status: 400, json: { error: 'bad_save' } };
    if (!(await d.store.putSave(s.game, s.pid, { ...save, state, version: save.version + 1 }, now, save.version))) {
      const cur = await d.store.getSave(s.game, s.pid);
      return { status: 409, json: { error: 'stale', save: cur?.state, version: cur?.version } };
    }
    return { status: 200, json: { save: state, version: save.version + 1 } };
  },

  async collect(d: Deps, token: string): Reply {
    const now = d.now();
    const s = await economySession(d, token);
    if (s === null) return { status: 401, json: { error: 'session' } };
    const save = await d.store.getSave(s.game, s.pid);
    if (save === null) return { status: 404, json: { error: 'no_save' } };
    const st = save.state as DinerState;
    const { earned, minutes } = collect(st, save.lastCollectedAt, now);
    const state: DinerState = { ...st, coins: st.coins + earned };
    if (!(await d.store.putSave(s.game, s.pid, { state, version: save.version + 1, lastCollectedAt: now }, now, save.version))) return { status: 409, json: { error: 'stale' } };
    return { status: 200, json: { earned, minutes, coins: state.coins, version: save.version + 1 } };
  },

  async serve(d: Deps, token: string, body: { coins?: number; seconds?: number }): Reply {
    const now = d.now();
    const s = await economySession(d, token);
    if (s === null) return { status: 401, json: { error: 'session' } };
    const save = await d.store.getSave(s.game, s.pid);
    if (save === null) return { status: 404, json: { error: 'no_save' } };
    const st = save.state as DinerState;
    const granted = boundServe(Number(body.coins) || 0, Number(body.seconds) || 0);
    const state: DinerState = { ...st, coins: st.coins + granted };
    if (!(await d.store.putSave(s.game, s.pid, { ...save, state, version: save.version + 1 }, now, save.version))) return { status: 409, json: { error: 'stale' } };
    return { status: 200, json: { granted, coins: state.coins, version: save.version + 1 } };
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
