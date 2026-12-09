import { describe, expect, it } from 'vitest';
import { api, type Deps } from '../src/api';
import { MemoryStore } from '../src/store';
import { bytesToB64url, textToB64url } from '../src/b64';
import { toBumps } from '../src/events';
import { cleanTinyDiner, type TinyDinerSave } from '../src/tiny-diner';
import { readUserSave } from '../src/user-save';
import type { DinerState } from '../src/economy';
import type { Jwk } from '../src/recipely-token';

const PROD = 'https://api.recipely.net';
const DEV = 'https://dev-api.recipely.net';
const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const jwk = (await crypto.subtle.exportKey('jwk', pair.publicKey)) as Jwk;
const mint = async (claims: Record<string, unknown>): Promise<string> => {
  const h = textToB64url(JSON.stringify({ alg: 'ES256', typ: 'JWT', kid: 'games-1' }));
  const p = textToB64url(JSON.stringify(claims));
  const sig = new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, pair.privateKey, new TextEncoder().encode(`${h}.${p}`)));
  return `${h}.${p}.${bytesToB64url(sig)}`;
};
const clock = Date.UTC(2026, 10, 23, 10);
const deps = (store = new MemoryStore()): Deps & { store: MemoryStore } => ({
  store,
  now: () => clock,
  sessionSecret: 's'.repeat(40),
  issuers: [
    { iss: PROD, jwks: 'p', profile: 'p', prefix: 'a' },
    { iss: DEV, jwks: 'd', profile: 'd', prefix: 'd' },
  ],
  jwks: async () => [{ ...jwk, kid: 'games-1' }],
  profile: async () => ({ displayName: 'Recep' }),
});
const token = (sub: string, aud = 'tiny-diner', iss = PROD, extra: Record<string, unknown> = {}) => mint({ iss, aud, sub, exp: Math.floor(clock / 1000) + 600, ...extra });
const GUEST = '7c9e6679-7425-40de-944b-e07fc1f90ae7';
type S = { session: string; save: TinyDinerSave; version: number; imported: boolean };
const user = async (d: Deps & { store: MemoryStore }, pid: string) => readUserSave((await d.store.getSave(pid))!.state);

describe('Tiny Diner saves on the games API', () => {
  it('imports the progress the device already had, once, on the first visit', async () => {
    const d = deps();
    const local = { best: { 1: 3, 2: 2 }, wallet: 140, owned: ['fast-grill'], decor: ['plant'], mode: 'hard', name: 'Ada' };
    const first = (await api.session(d, { game: 'tiny-diner', guestId: GUEST, import: local })).json as S;
    expect(first.imported).toBe(true);
    expect(first.save).toMatchObject({ best: { 1: 3, 2: 2 }, wallet: 140, decor: ['plant'], mode: 'hard' });
    const again = (await api.session(d, { game: 'tiny-diner', guestId: GUEST, import: { ...local, wallet: 99999 } })).json as S;
    expect(again.imported).toBe(false);
    expect(again.save.wallet).toBe(140);
  });

  it('keeps a guest’s farm when they sign in, and progress follows the account to a second device', async () => {
    const d = deps();
    const g = (await api.session(d, { game: 'tiny-diner', guestId: GUEST })).json as S;
    await api.save(d, g.session, { state: { ...g.save, best: { 1: 2 } }, version: g.version });
    await api.reward(d, g.session, { roundId: 'round-guest', coins: 75 });
    const phone = (await api.session(d, { game: 'tiny-diner', token: await token('pw1'), guestId: GUEST })).json as S;
    expect(phone.save).toMatchObject({ wallet: 75, best: { 1: 2 } });
    const tablet = (await api.session(d, { game: 'tiny-diner', token: await token('pw1'), guestId: '11111111-2222-3333-4444-555555555555' })).json as S;
    expect(tablet.save.wallet).toBe(75);
  });

  it('keeps each player’s own data: a friend’s save never changes another player’s', async () => {
    const d = deps();
    const host = (await api.session(d, { game: 'tiny-diner', token: await token('host'), import: { wallet: 500, best: { 1: 3, 2: 3, 3: 3 } } })).json as S;
    const friend = (await api.session(d, { game: 'tiny-diner', token: await token('friend') })).json as S;
    await api.reward(d, friend.session, { roundId: 'round-friend', coins: 30 });
    expect((await user(d, 'a:host')).wallet).toBe(500);
    expect((await user(d, 'a:friend')).wallet).toBe(30);
    expect(host.version).toBe(3); // created, device progress imported, tips jar started
  });

  it('refuses a stale save and hands back the current one', async () => {
    const d = deps();
    const g = (await api.session(d, { game: 'tiny-diner', guestId: GUEST })).json as S;
    expect((await api.save(d, g.session, { state: { ...g.save, mode: 'hard' }, version: g.version })).status).toBe(200);
    const stale = await api.save(d, g.session, { state: { ...g.save, mode: 'easy' }, version: g.version });
    expect(stale.status).toBe(409);
    expect((stale.json as { version: number }).version).toBe(g.version + 1);
  });

  it('keeps dev testers apart from production players and games apart from each other', async () => {
    const d = deps();
    await api.session(d, { game: 'tiny-diner', token: await token('same', 'tiny-diner', DEV) });
    expect(d.store.players.has('d:same')).toBe(true);
    expect(d.store.players.has('a:same')).toBe(false);
    expect((await api.session(d, { game: 'tiny-diner', token: await token('x', 'chefs-diner') })).status).toBe(401);
    expect((await api.session(d, { game: 'nope', guestId: GUEST })).status).toBe(404);
    const td = (await api.session(d, { game: 'tiny-diner', guestId: GUEST })).json as S;
    expect((await api.collect(d, td.session)).status).toBe(401);
  });

  it('is one save per user: coins and farm are shared by every game, each game keeps its own section', async () => {
    const d = deps();
    const td = (await api.session(d, { game: 'tiny-diner', token: await token('u1') })).json as S;
    const rw = (await api.reward(d, td.session, { roundId: 'round-u1-1', coins: 120 })).json as { version: number };
    await api.save(d, td.session, { state: { ...td.save, wallet: 120, decor: ['plant'], best: { 1: 3 } }, version: rw.version });
    const cd = (await api.session(d, { game: 'chefs-diner', token: await token('u1', 'chefs-diner') })).json as { session: string; save: DinerState; version: number };
    expect(cd.save.coins).toBe(120);
    expect(cd.save.decor).toEqual(['plant']);
    // Chef's Diner spends coins and adds decor; Tiny Diner sees both, and its own stars are untouched.
    await api.save(d, cd.session, { state: { ...cd.save, coins: 100, decor: ['plant', 'lamp'], level: 2 }, version: cd.version });
    const again = (await api.session(d, { game: 'tiny-diner', token: await token('u1') })).json as S;
    expect(again.save).toMatchObject({ wallet: 100, decor: ['plant', 'lamp'], best: { 1: 3 } });
    const u = await user(d, 'a:u1');
    expect(u.games['chefs-diner']).toMatchObject({ level: 2 });
    expect(u.games['tiny-diner']).toMatchObject({ best: { 1: 3 } });
  });

  it('a game cannot change another game’s section', async () => {
    const d = deps();
    const td = (await api.session(d, { game: 'tiny-diner', guestId: GUEST })).json as S;
    await api.save(d, td.session, { state: { ...td.save, best: { 2: 2 }, games: { 'chefs-diner': { level: 99 } } }, version: td.version });
    expect((await user(d, `g:${GUEST}`)).games['chefs-diner']).toBeUndefined();
  });

  it('moves the save made under the older per-game id when the token carries it', async () => {
    const d = deps();
    const old = (await api.session(d, { game: 'tiny-diner', token: await token('per-game-id') })).json as S;
    await api.reward(d, old.session, { roundId: 'round-old-1', coins: 77 });
    const now = (await api.session(d, { game: 'tiny-diner', token: await token('games-wide-id', 'tiny-diner', PROD, { lsub: 'per-game-id' }) })).json as S;
    expect(now.save.wallet).toBe(77);
  });

  it('imports device progress once per game, adding to what the user already has', async () => {
    const d = deps();
    const cd = (await api.session(d, { game: 'chefs-diner', guestId: GUEST })).json as { session: string; save: DinerState; version: number };
    await api.serve(d, cd.session, { coins: 40, seconds: 60 });
    const td = (await api.session(d, { game: 'tiny-diner', guestId: GUEST, import: { wallet: 60, decor: ['rug'], best: { 1: 1 } } })).json as S;
    expect(td.imported).toBe(true);
    expect(td.save).toMatchObject({ wallet: 100, decor: ['rug'], best: { 1: 1 } });
  });

  it('pays round rewards on the server: once per round, bounded by time, and a save cannot add coins', async () => {
    const d = deps();
    const g = (await api.session(d, { game: 'tiny-diner', guestId: GUEST })).json as S;
    const r1 = (await api.reward(d, g.session, { roundId: 'round-0001', coins: 120 })).json as { granted: number; wallet: number; version: number };
    expect(r1).toMatchObject({ granted: 120, wallet: 120 });
    expect(((await api.reward(d, g.session, { roundId: 'round-0001', coins: 120 })).json as { granted: number }).granted).toBe(0);
    const r2 = (await api.reward(d, g.session, { roundId: 'round-0002', coins: 500 })).json as { granted: number; version: number };
    expect(r2.granted).toBe(0); // no time has passed since the last reward
    const saved = await api.save(d, g.session, { state: { ...g.save, wallet: 99999, best: { 1: 2 } }, version: r2.version });
    expect(saved.status).toBe(200);
    expect((saved.json as { save: { wallet: number } }).save.wallet).toBe(120);
    expect((await user(d, `g:${GUEST}`)).games['tiny-diner']).toMatchObject({ rounds: ['round-0001', 'round-0002'], best: { 1: 2 } });
  });

  it('keeps the relaxed mode a client stores', () => {
    expect(cleanTinyDiner({ mode: 'relaxed' })?.mode).toBe('relaxed');
  });

  it('cleans what a client stores', () => {
    expect(cleanTinyDiner('x')).toBeNull();
    expect(cleanTinyDiner({ best: { 1: 9, 0: 3, x: 2 }, wallet: -5, owned: ['ok', '<b>', 'ok'], mode: 'god', name: '<i>Recep the great chef' })).toEqual({
      best: { 1: 3 },
      wallet: 0,
      owned: ['ok'],
      decor: [],
      mode: 'normal',
      name: 'iRecep the great',
      cookbook: {},
    });
  });

  it('counts known events only, merged per name and dimension', async () => {
    expect(toBumps([{ name: 'room_joined' }, { name: 'room_joined' }, { name: 'day_completed', dim: 'coop' }, { name: 'evil' }])).toEqual([
      { name: 'room_joined', dim: '', by: 2 },
      { name: 'day_completed', dim: 'coop', by: 1 },
    ]);
    const d = deps();
    const g = (await api.session(d, { game: 'tiny-diner', guestId: GUEST })).json as S;
    await api.events(d, g.session, { events: [{ name: 'reconnect_ok' }] });
    expect(d.store.counters.get('2026-11-23|tiny-diner|reconnect_ok|')).toBe(1);
    expect(d.store.counters.get('2026-11-23|tiny-diner|session_start|guest')).toBe(1);
  });
});
