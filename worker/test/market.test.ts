import { describe, expect, it } from 'vitest';
import { api, type Deps } from '../src/api';
import { MemoryStore } from '../src/store';
import { CROPS, PLOT_COSTS, SEED_COST, SELL_PRICE, START_PLOTS } from '../src/garden';

let clock = Date.UTC(2026, 10, 27, 12);
const deps = (): Deps & { store: MemoryStore } => ({ store: new MemoryStore(), now: () => clock, sessionSecret: 's'.repeat(40), issuers: [], jwks: async () => [], profile: async () => null });
const GUEST = '9b2c6679-7425-40de-944b-e07fc1f90ae7';
type J = Record<string, any>;
const open = async (d: Deps, wallet: number): Promise<J> => (await api.session(d, { game: 'tiny-diner', guestId: GUEST, import: { wallet } })).json as J;

/** The farm's market (owner 2026-11-27: earnings must be useful): beds, seed packs, selling produce. */
describe('the farm market', () => {
  it('sells the next garden bed for coins, in price order, and refuses when short', async () => {
    const d = deps();
    const s = await open(d, 300);
    expect(s.farm.nextPlotCost).toBe(PLOT_COSTS[0]);
    const r = (await api.buyPlot(d, s.session)).json as J;
    expect(r.garden.plots).toHaveLength(START_PLOTS + 1);
    expect(r.wallet).toBe(300 - (PLOT_COSTS[0] ?? 0));
    expect(r.nextPlotCost).toBe(PLOT_COSTS[1]);
    const short = await api.buyPlot(d, s.session);
    expect(short.status).toBe(409);
    expect((short.json as J).error).toBe('coins');
    expect((await api.plant(d, s.session, { plot: START_PLOTS, crop: 'lettuce' })).status).toBe(200);
  });

  it('keeps strawberry and pumpkin locked until their seed pack is bought, once', async () => {
    const d = deps();
    const s = await open(d, 300);
    expect(((await api.plant(d, s.session, { plot: 0, crop: 'strawberry' })).json as J).error).toBe('seed_locked');
    const b = (await api.buySeed(d, s.session, { crop: 'strawberry' })).json as J;
    expect(b).toMatchObject({ seeds: ['strawberry'], wallet: 300 - (SEED_COST.strawberry ?? 0) });
    expect(((await api.buySeed(d, s.session, { crop: 'strawberry' })).json as J).error).toBe('owned');
    expect(((await api.buySeed(d, s.session, { crop: 'lettuce' })).json as J).error).toBe('bad_crop');
    expect((await api.buySeed(d, s.session, { crop: 'pumpkin' })).status).toBe(409);
    expect((await api.plant(d, s.session, { plot: 0, crop: 'strawberry' })).status).toBe(200);
    const again = await open(d, 0);
    expect(again.farm.seeds).toEqual(['strawberry']);
  });

  it('buys produce from the pantry at the stall price, never more than the pantry holds', async () => {
    const d = deps();
    const s = await open(d, 10);
    await api.plant(d, s.session, { plot: 0, crop: 'lettuce' });
    clock += CROPS.lettuce.growMs;
    await api.harvest(d, s.session, { plot: 0 });
    const one = (await api.sell(d, s.session, { crop: 'lettuce', n: 2 })).json as J;
    expect(one).toMatchObject({ sold: 2, earned: 2 * SELL_PRICE.lettuce, wallet: 10 + 2 * SELL_PRICE.lettuce, pantry: { lettuce: CROPS.lettuce.yield - 2 } });
    const rest = (await api.sell(d, s.session, { crop: 'lettuce', n: 50 })).json as J;
    expect(rest.sold).toBe(CROPS.lettuce.yield - 2);
    expect(((await api.sell(d, s.session, { crop: 'lettuce' })).json as J).error).toBe('none');
  });

  it('cannot be bypassed by a client save: beds and seeds stay the server’s', async () => {
    const d = deps();
    const s = await open(d, 0);
    await api.save(d, s.session, { state: { ...s.save, farm: { garden: { plots: Array(9).fill(null) }, seeds: ['pumpkin'] } }, version: s.version });
    const again = await open(d, 0);
    expect(again.farm.garden.plots).toHaveLength(START_PLOTS);
    expect(again.farm.seeds).toEqual([]);
  });
});
