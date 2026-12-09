import { describe, expect, it } from 'vitest';
import { api, type Deps } from '../src/api';
import { MemoryStore } from '../src/store';
import { bytesToB64url, textToB64url } from '../src/b64';
import { collect, newDiner, MAX_AWAY_MS, type DinerState } from '../src/economy';
import type { Jwk } from '../src/recipely-token';

const ISS = 'https://api.recipely.net';
const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const jwk = (await crypto.subtle.exportKey('jwk', pair.publicKey)) as Jwk;
const mint = async (claims: Record<string, unknown>, key: CryptoKey = pair.privateKey): Promise<string> => {
  const h = textToB64url(JSON.stringify({ alg: 'ES256', typ: 'JWT', kid: 'games-1' }));
  const p = textToB64url(JSON.stringify(claims));
  const sig = new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(`${h}.${p}`)));
  return `${h}.${p}.${bytesToB64url(sig)}`;
};

let clock = Date.UTC(2026, 10, 19, 10);
const deps = (store = new MemoryStore()): Deps & { store: MemoryStore } => ({
  store,
  now: () => clock,
  sessionSecret: 's'.repeat(40),
  issuers: [{ iss: ISS, jwks: 'x', profile: 'x', prefix: 'a' }],
  jwks: async () => [{ ...jwk, kid: 'games-1' }],
  profile: async () => ({ displayName: 'Recep', look: { hat: 'toque' } }),
});
const valid = (sub = 'pw1') => mint({ iss: ISS, aud: 'chefs-diner', sub, exp: Math.floor(clock / 1000) + 600 });
const GUEST = '7c9e6679-7425-40de-944b-e07fc1f90ae7';

describe('Chef’s Diner server', () => {
  it('signs a Recipely player in with their profile and a fresh diner', async () => {
    const r = await api.session(deps(), { token: await valid() });
    expect(r.status).toBe(200);
    const j = r.json as { isGuest: boolean; profile: { displayName: string }; save: { coins: number } };
    expect(j.isGuest).toBe(false);
    expect(j.profile.displayName).toBe('Recep');
    expect(j.save.coins).toBe(0); // one shared wallet, starts empty
  });

  it('refuses tokens for another game, expired, or signed by someone else', async () => {
    const d = deps();
    expect((await api.session(d, { token: await mint({ iss: ISS, aud: 'kitchen-dash', sub: 'x', exp: Math.floor(clock / 1000) + 600 }) })).status).toBe(401);
    expect((await api.session(d, { token: await mint({ iss: ISS, aud: 'chefs-diner', sub: 'x', exp: Math.floor(clock / 1000) - 1 }) })).status).toBe(401);
    const other = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
    expect((await api.session(d, { token: await mint({ iss: ISS, aud: 'chefs-diner', sub: 'x', exp: Math.floor(clock / 1000) + 600 }, other.privateKey) })).status).toBe(401);
  });

  it('lets guests play, and a guest who signs in keeps their diner', async () => {
    const d = deps();
    const g = await api.session(d, { guestId: GUEST });
    const gs = (g.json as { session: string }).session;
    await api.serve(d, gs, { coins: 100, seconds: 60 });
    const a = await api.session(d, { token: await valid('pw2'), guestId: GUEST });
    expect((a.json as { save: { coins: number } }).save.coins).toBe(100);
    expect(d.store.saves.has(`g:${GUEST}`)).toBe(false);
  });

  it('pays for time away from the server clock, capped, and only once', async () => {
    const d = deps();
    const s = ((await api.session(d, { guestId: GUEST })).json as { session: string }).session;
    clock += 3 * 24 * 60 * 60 * 1000;
    const first = (await api.collect(d, s)).json as { earned: number; minutes: number };
    expect(first.minutes).toBe(MAX_AWAY_MS / 60000);
    expect(first.earned).toBe(collect(newDiner(), 0, MAX_AWAY_MS).earned);
    const again = (await api.collect(d, s)).json as { earned: number };
    expect(again.earned).toBe(0);
  });

  it('never lets a client save mint coins, and bounds active play by its length', async () => {
    const d = deps();
    const s = ((await api.session(d, { guestId: GUEST })).json as { session: string }).session;
    const served = (await api.serve(d, s, { coins: 1_000_000, seconds: 10 })).json as { granted: number };
    expect(served.granted).toBe(40);
    const before = { state: (((await api.session(d, { guestId: GUEST })).json) as { save: DinerState }).save, version: (await d.store.getSave(`g:${GUEST}`))!.version };
    const r = await api.save(d, s, { state: { ...before.state, coins: 999_999, decor: ['lamp'] }, version: before.version });
    expect((r.json as { save: { coins: number; decor: string[] } }).save).toMatchObject({ coins: before.state.coins, decor: ['lamp'] });
    expect((await api.save(d, s, { state: before.state, version: 1 })).status).toBe(409);
  });
});
