import { describe, expect, it } from 'vitest';
import { api, type Deps } from '../src/api';
import { MemoryStore } from '../src/store';
import { TIPS_CAP_MS, tipsIn, tipsPerMinute } from '../src/tips';
import { readUserSave } from '../src/user-save';

let clock = Date.UTC(2026, 10, 24, 9);
const deps = (): Deps & { store: MemoryStore } => ({ store: new MemoryStore(), now: () => clock, sessionSecret: 's'.repeat(40), issuers: [], jwks: async () => [], profile: async () => null });
const GUEST = '7c9e6679-7425-40de-944b-e07fc1f90ae7';
type J = Record<string, any>;

describe('the farm tips jar', () => {
  it('fills on server time from the first visit, capped, and empties into the wallet', async () => {
    const d = deps();
    const s = (await api.session(d, { game: 'tiny-diner', guestId: GUEST })).json as J;
    expect(s.farm.tips).toMatchObject({ since: clock, perMinute: 0.3, capMs: TIPS_CAP_MS });
    clock += 60 * 60_000;
    const r = (await api.collectTips(d, s.session)).json as J;
    expect(r.earned).toBe(18);
    expect(r.wallet).toBe(18);
    expect(((await api.collectTips(d, s.session)).json as J).earned).toBe(0);
    clock += 10 * TIPS_CAP_MS;
    expect(((await api.collectTips(d, s.session)).json as J).earned).toBe(Math.floor((TIPS_CAP_MS / 60_000) * 0.3));
  });

  it('pays more for a better diner', () => {
    expect(tipsPerMinute({ owned: ['a', 'b'], decor: ['x', 'y'] })).toBe(0.6);
    expect(tipsIn({ owned: [], decor: [], tipsSince: 0 }, clock)).toBe(0);
  });

  it('a client save cannot reset or fill the jar', async () => {
    const d = deps();
    const s = (await api.session(d, { game: 'tiny-diner', guestId: GUEST })).json as J;
    const since = s.farm.tips.since;
    clock += 60_000;
    await api.save(d, s.session, { state: { ...s.save, farm: { tipsSince: 1 } }, version: s.version });
    expect(readUserSave((await d.store.getSave(`g:${GUEST}`))!.state).farm.tipsSince).toBe(since);
  });
});
