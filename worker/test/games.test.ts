import { describe, expect, it } from 'vitest';
import { api, type Deps } from '../src/api';
import { MemoryStore } from '../src/store';
import { bytesToB64url, textToB64url } from '../src/b64';
import { toBumps } from '../src/events';
import { cleanTinyDiner, newTinyDiner } from '../src/tiny-diner';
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
const token = (sub: string, aud = 'tiny-diner', iss = PROD) => mint({ iss, aud, sub, exp: Math.floor(clock / 1000) + 600 });
const GUEST = '7c9e6679-7425-40de-944b-e07fc1f90ae7';
type S = { session: string; save: ReturnType<typeof newTinyDiner>; version: number; imported: boolean };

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
    await api.save(d, g.session, { state: { ...g.save, wallet: 75, best: { 1: 2 } }, version: g.version });
    const phone = (await api.session(d, { game: 'tiny-diner', token: await token('pw1'), guestId: GUEST })).json as S;
    expect(phone.save).toMatchObject({ wallet: 75, best: { 1: 2 } });
    const tablet = (await api.session(d, { game: 'tiny-diner', token: await token('pw1'), guestId: '11111111-2222-3333-4444-555555555555' })).json as S;
    expect(tablet.save.wallet).toBe(75);
  });

  it('keeps each player’s own data: a friend’s save never changes another player’s', async () => {
    const d = deps();
    const host = (await api.session(d, { game: 'tiny-diner', token: await token('host'), import: { wallet: 500, best: { 1: 3, 2: 3, 3: 3 } } })).json as S;
    const friend = (await api.session(d, { game: 'tiny-diner', token: await token('friend') })).json as S;
    await api.save(d, friend.session, { state: { ...friend.save, wallet: 30 }, version: friend.version });
    expect((await d.store.getSave('tiny-diner', 'a:host'))!.state).toMatchObject({ wallet: 500 });
    expect((await d.store.getSave('tiny-diner', 'a:friend'))!.state).toMatchObject({ wallet: 30 });
    expect(host.version).toBe(1);
  });

  it('refuses a stale save and hands back the current one', async () => {
    const d = deps();
    const g = (await api.session(d, { game: 'tiny-diner', guestId: GUEST })).json as S;
    expect((await api.save(d, g.session, { state: { ...g.save, wallet: 10 }, version: 1 })).status).toBe(200);
    const stale = await api.save(d, g.session, { state: { ...g.save, wallet: 5 }, version: 1 });
    expect(stale.status).toBe(409);
    expect((stale.json as { version: number }).version).toBe(2);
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

  it('cleans what a client stores', () => {
    expect(cleanTinyDiner('x')).toBeNull();
    expect(cleanTinyDiner({ best: { 1: 9, 0: 3, x: 2 }, wallet: -5, owned: ['ok', '<b>', 'ok'], mode: 'god', name: '<i>Recep the great chef' })).toEqual({
      best: { 1: 3 },
      wallet: 0,
      owned: ['ok'],
      decor: [],
      mode: 'normal',
      name: 'iRecep the great',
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
