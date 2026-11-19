import { boundServe, collect, mergeClientSave, newDiner, type DinerState } from './economy';
import { verifyRecipelyToken, type Jwk } from './recipely-token';
import { signSession, verifySession } from './session';
import type { Store } from './store';

export interface Deps {
  store: Store;
  now: () => number;
  sessionSecret: string;
  issuer: string;
  gameId: string;
  jwks: () => Promise<readonly Jwk[]>;
  /** Reads the player's profile (name, chef look) from Recipely with the game token. */
  profile: (token: string) => Promise<unknown>;
}

const GUEST_ID = /^[0-9a-f-]{36}$/i;
const SESSION_SECONDS = 60 * 60 * 24 * 30;

/**
 * The Chef's Diner API, as plain functions over `Deps` so it is testable without Workers.
 *
 * - `session`: a Recipely game token (signed in) and/or a guest id → the game's own session, the
 *   save (created on first visit) and, for Recipely players, their profile from Recipely.
 *   A guest who signs in keeps their diner when the account has none yet.
 * - `collect`: what the diner earned while away (server time, capped).
 * - `serve`: coins from active play, bounded by session length.
 * - `save`: decor and spending from the client; coins can only go down.
 */
export const api = {
  async session(d: Deps, body: { token?: string; guestId?: string }): Promise<{ status: number; json: unknown }> {
    const now = d.now();
    let pid: string | null = null;
    let profile: unknown = null;
    if (body.token !== undefined && body.token !== '') {
      const v = await verifyRecipelyToken(body.token, await d.jwks(), { issuer: d.issuer, audience: d.gameId, nowSec: Math.floor(now / 1000) });
      if (v === null) return { status: 401, json: { error: 'invalid_token' } };
      pid = `a:${v.playerId}`;
      await d.store.ensurePlayer(pid, 'account', now);
      profile = await d.profile(body.token).catch(() => null);
      if (body.guestId !== undefined && GUEST_ID.test(body.guestId) && (await d.store.getSave(pid)) === null) {
        await d.store.moveSave(`g:${body.guestId}`, pid, now);
      }
    } else if (body.guestId !== undefined && GUEST_ID.test(body.guestId)) {
      pid = `g:${body.guestId}`;
      await d.store.ensurePlayer(pid, 'guest', now);
    } else return { status: 400, json: { error: 'token_or_guest_required' } };
    let save = await d.store.getSave(pid);
    if (save === null) {
      save = { state: newDiner(), version: 1, lastCollectedAt: now };
      await d.store.putSave(pid, save, now);
    }
    const session = await signSession({ pid, exp: Math.floor(now / 1000) + SESSION_SECONDS }, d.sessionSecret);
    return { status: 200, json: { session, isGuest: pid.startsWith('g:'), profile, save: save.state, version: save.version, away: collect(save.state, save.lastCollectedAt, now) } };
  },

  async collect(d: Deps, session: string): Promise<{ status: number; json: unknown }> {
    const now = d.now();
    const s = await verifySession(session, d.sessionSecret, Math.floor(now / 1000));
    if (s === null) return { status: 401, json: { error: 'session' } };
    const save = await d.store.getSave(s.pid);
    if (save === null) return { status: 404, json: { error: 'no_save' } };
    const { earned, minutes } = collect(save.state, save.lastCollectedAt, now);
    const state: DinerState = { ...save.state, coins: save.state.coins + earned };
    await d.store.putSave(s.pid, { state, version: save.version + 1, lastCollectedAt: now }, now);
    return { status: 200, json: { earned, minutes, coins: state.coins, version: save.version + 1 } };
  },

  async serve(d: Deps, session: string, body: { coins: number; seconds: number }): Promise<{ status: number; json: unknown }> {
    const now = d.now();
    const s = await verifySession(session, d.sessionSecret, Math.floor(now / 1000));
    if (s === null) return { status: 401, json: { error: 'session' } };
    const save = await d.store.getSave(s.pid);
    if (save === null) return { status: 404, json: { error: 'no_save' } };
    const granted = boundServe(Number(body.coins) || 0, Number(body.seconds) || 0);
    const state: DinerState = { ...save.state, coins: save.state.coins + granted };
    await d.store.putSave(s.pid, { ...save, state, version: save.version + 1 }, now);
    return { status: 200, json: { granted, coins: state.coins, version: save.version + 1 } };
  },

  async save(d: Deps, session: string, body: { state: DinerState; version: number }): Promise<{ status: number; json: unknown }> {
    const now = d.now();
    const s = await verifySession(session, d.sessionSecret, Math.floor(now / 1000));
    if (s === null) return { status: 401, json: { error: 'session' } };
    const save = await d.store.getSave(s.pid);
    if (save === null) return { status: 404, json: { error: 'no_save' } };
    if (body.version !== save.version) return { status: 409, json: { error: 'stale', save: save.state, version: save.version } };
    const state = mergeClientSave(save.state, body.state);
    await d.store.putSave(s.pid, { ...save, state, version: save.version + 1 }, now);
    return { status: 200, json: { save: state, version: save.version + 1 } };
  },
};
