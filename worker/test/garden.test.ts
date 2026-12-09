import { describe, expect, it } from 'vitest';
import { api, type Deps } from '../src/api';
import { MemoryStore } from '../src/store';
import { CROPS, FRESH_BONUS, START_PLOTS } from '../src/garden';
import { readUserSave } from '../src/user-save';

let clock = Date.UTC(2026, 10, 23, 12);
const deps = (): Deps & { store: MemoryStore } => ({ store: new MemoryStore(), now: () => clock, sessionSecret: 's'.repeat(40), issuers: [], jwks: async () => [], profile: async () => null });
const GUEST = '7c9e6679-7425-40de-944b-e07fc1f90ae7';
type J = Record<string, any>;

describe('the farm garden', () => {
  it('starts with empty plots, grows on server time and refuses an early harvest', async () => {
    const d = deps();
    const s = (await api.session(d, { game: 'tiny-diner', guestId: GUEST })).json as J;
    expect(s.farm.garden.plots).toHaveLength(START_PLOTS);
    expect((await api.plant(d, s.session, { plot: 0, crop: 'lettuce' })).status).toBe(200);
    expect(((await api.plant(d, s.session, { plot: 0, crop: 'tomato' })).json as J).error).toBe('plot_busy');
    expect(((await api.plant(d, s.session, { plot: 1, crop: 'gold' })).json as J).error).toBe('bad_crop');
    expect((await api.harvest(d, s.session, { plot: 0 })).status).toBe(409);
    clock += CROPS.lettuce.growMs;
    const h = (await api.harvest(d, s.session, { plot: 0 })).json as J;
    expect(h).toMatchObject({ crop: 'lettuce', amount: CROPS.lettuce.yield, pantry: { lettuce: CROPS.lettuce.yield } });
    expect(((await api.harvest(d, s.session, { plot: 0 })).json as J).error).toBe('plot_empty');
  });

  it('is the user’s farm: every game sees it, and a client save cannot change it', async () => {
    const d = deps();
    const td = (await api.session(d, { game: 'tiny-diner', guestId: GUEST })).json as J;
    await api.plant(d, td.session, { plot: 2, crop: 'wheat' });
    const cd = (await api.session(d, { game: 'chefs-diner', guestId: GUEST })).json as J;
    expect(cd.farm.garden.plots[2]).toMatchObject({ crop: 'wheat' });
    const again = (await api.session(d, { game: 'tiny-diner', guestId: GUEST })).json as J;
    await api.save(d, again.session, { state: { ...again.save, farm: { garden: { plots: [] }, pantry: { tomato: 99 } } }, version: again.version });
    const u = readUserSave((await d.store.getSave(`g:${GUEST}`))!.state);
    expect(u.farm.garden.plots[2]).toMatchObject({ crop: 'wheat' });
    expect(u.farm.pantry).toEqual({});
  });

  it('pays a bonus for fresh produce actually in the pantry, and takes it out', async () => {
    const d = deps();
    const s = (await api.session(d, { game: 'tiny-diner', guestId: GUEST })).json as J;
    await api.plant(d, s.session, { plot: 0, crop: 'tomato' });
    clock += CROPS.tomato.growMs;
    await api.harvest(d, s.session, { plot: 0 });
    const r = (await api.reward(d, s.session, { roundId: 'round-fresh-1', coins: 50, fresh: { tomato: 2, lettuce: 5 } })).json as J;
    expect(r).toMatchObject({ fresh: 2, granted: 50 + 2 * FRESH_BONUS, pantry: { tomato: CROPS.tomato.yield - 2 } });
  });
});
