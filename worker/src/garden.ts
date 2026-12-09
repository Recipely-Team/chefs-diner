/**
 * The farm's garden (ROADMAP Phase 2): plots that grow crops on server time, and the pantry the
 * harvest goes into. Part of the user's farm, so every game sees the same garden; only the server
 * changes it (plant, harvest, and produce spent in a round reward).
 *
 * - **Server time decides**: `readyAt` is set when planting; harvesting before it is refused.
 * - Crops are ingredients the games already cook with (lettuce, tomato) plus wheat for buns.
 */
export const CROPS = {
  lettuce: { growMs: 10 * 60_000, yield: 3 },
  tomato: { growMs: 30 * 60_000, yield: 3 },
  wheat: { growMs: 2 * 60 * 60_000, yield: 2 },
  strawberry: { growMs: 60 * 60_000, yield: 4 },
  pumpkin: { growMs: 4 * 60 * 60_000, yield: 2 },
} as const;
export type Crop = keyof typeof CROPS;
export const isCrop = (v: unknown): v is Crop => typeof v === 'string' && Object.hasOwn(CROPS, v);

export interface Plot {
  readonly crop: Crop;
  readonly plantedAt: number;
  readonly readyAt: number;
}

/**
 * The farm's market (owner 2026-11-27: "farming should be useful, users can't do anything with
 * earnings"): coins buy more beds and new seed packs; produce sells for coins at the stall.
 *
 * - **Free from the start:** the three cooking crops. Strawberry and pumpkin are seed packs, bought once.
 * - **Selling pays less than cooking with it** (a fresh ingredient earns `FRESH_BONUS` in a round),
 *   so the diner stays the best use of the cooking crops; the new crops are for selling.
 */
export const BASE_CROPS: readonly Crop[] = ['lettuce', 'tomato', 'wheat'];
export const SEED_COST: Readonly<Partial<Record<Crop, number>>> = { strawberry: 200, pumpkin: 500 };
export const SELL_PRICE: Readonly<Record<Crop, number>> = { lettuce: 2, tomato: 3, wheat: 4, strawberry: 6, pumpkin: 30 };
/** The price of beds 4 to 9, in order. */
export const PLOT_COSTS: readonly number[] = [150, 250, 400, 600, 850, 1200];

export interface Garden {
  /** One entry per plot; null = empty. */
  readonly plots: (Plot | null)[];
}

export type Pantry = Partial<Record<Crop, number>>;

export const START_PLOTS = 3;
export const MAX_PLOTS = 9;
export const PANTRY_CAP = 99;

export const newGarden = (): Garden => ({ plots: Array.from({ length: START_PLOTS }, () => null) });

/** A stored garden read back safely (missing or broken → a fresh one). */
export const readGarden = (v: unknown): Garden => {
  const plots = (v as { plots?: unknown } | null)?.plots;
  if (!Array.isArray(plots) || plots.length === 0) return newGarden();
  return {
    plots: plots.slice(0, MAX_PLOTS).map((p) => {
      const o = p as Partial<Plot> | null;
      return o !== null && isCrop(o.crop) && typeof o.plantedAt === 'number' && typeof o.readyAt === 'number' ? { crop: o.crop, plantedAt: o.plantedAt, readyAt: o.readyAt } : null;
    }),
  };
};

export const readPantry = (v: unknown): Pantry => {
  const out: Pantry = {};
  if (typeof v !== 'object' || v === null) return out;
  for (const c of Object.keys(CROPS) as Crop[]) {
    const n = Number((v as Record<string, unknown>)[c]);
    if (Number.isFinite(n) && n > 0) out[c] = Math.min(PANTRY_CAP, Math.floor(n));
  }
  return out;
};

type Outcome<T> = { ok: true; value: T } | { ok: false; error: string };

/** Bought seed packs read back safely (only crops that are not free). */
export const readSeeds = (v: unknown): Crop[] => (Array.isArray(v) ? [...new Set(v.filter((c): c is Crop => isCrop(c) && !BASE_CROPS.includes(c)))] : []);

/** The next bed's price, or null when the garden is full. */
export const nextPlotCost = (g: Garden): number | null => (g.plots.length >= MAX_PLOTS ? null : (PLOT_COSTS[g.plots.length - START_PLOTS] ?? null));

export const buyPlot = (g: Garden, wallet: number): Outcome<{ garden: Garden; wallet: number }> => {
  const cost = nextPlotCost(g);
  if (cost === null) return { ok: false, error: 'max_plots' };
  if (wallet < cost) return { ok: false, error: 'coins' };
  return { ok: true, value: { garden: { plots: [...g.plots, null] }, wallet: wallet - cost } };
};

export const buySeed = (seeds: readonly Crop[], crop: unknown, wallet: number): Outcome<{ seeds: Crop[]; wallet: number }> => {
  const cost = isCrop(crop) ? SEED_COST[crop] : undefined;
  if (!isCrop(crop) || cost === undefined) return { ok: false, error: 'bad_crop' };
  if (seeds.includes(crop)) return { ok: false, error: 'owned' };
  if (wallet < cost) return { ok: false, error: 'coins' };
  return { ok: true, value: { seeds: [...seeds, crop], wallet: wallet - cost } };
};

/** Sells up to `n` of a crop from the pantry (all of it when `n` is missing). */
export const sell = (pantry: Pantry, crop: unknown, n: unknown, wallet: number): Outcome<{ pantry: Pantry; wallet: number; sold: number; earned: number }> => {
  if (!isCrop(crop)) return { ok: false, error: 'bad_crop' };
  const have = pantry[crop] ?? 0;
  const want = n === undefined ? have : Math.floor(Number(n));
  const sold = Number.isFinite(want) ? Math.max(0, Math.min(have, want)) : 0;
  if (sold === 0) return { ok: false, error: 'none' };
  const earned = sold * SELL_PRICE[crop];
  return { ok: true, value: { pantry: { ...pantry, [crop]: have - sold }, wallet: wallet + earned, sold, earned } };
};

export const plant = (g: Garden, plot: number, crop: unknown, now: number, seeds: readonly Crop[] = []): Outcome<Garden> => {
  if (!isCrop(crop)) return { ok: false, error: 'bad_crop' };
  if (!BASE_CROPS.includes(crop) && !seeds.includes(crop)) return { ok: false, error: 'seed_locked' };
  if (!Number.isInteger(plot) || plot < 0 || plot >= g.plots.length) return { ok: false, error: 'bad_plot' };
  if (g.plots[plot] !== null) return { ok: false, error: 'plot_busy' };
  const plots = [...g.plots];
  plots[plot] = { crop, plantedAt: now, readyAt: now + CROPS[crop].growMs };
  return { ok: true, value: { plots } };
};

export const harvest = (g: Garden, pantry: Pantry, plot: number, now: number): Outcome<{ garden: Garden; pantry: Pantry; crop: Crop; amount: number }> => {
  const p = Number.isInteger(plot) ? g.plots[plot] : undefined;
  if (p === undefined) return { ok: false, error: 'bad_plot' };
  if (p === null) return { ok: false, error: 'plot_empty' };
  if (now < p.readyAt) return { ok: false, error: 'not_ready' };
  const plots = [...g.plots];
  plots[plot] = null;
  const amount = CROPS[p.crop].yield;
  return { ok: true, value: { garden: { plots }, pantry: { ...pantry, [p.crop]: Math.min(PANTRY_CAP, (pantry[p.crop] ?? 0) + amount) }, crop: p.crop, amount } };
};

/** Fresh produce a round says it used, taken from the pantry; anything the pantry lacks is not counted. */
export const spend = (pantry: Pantry, used: unknown): { pantry: Pantry; spent: number } => {
  const next: Pantry = { ...pantry };
  let spent = 0;
  if (typeof used !== 'object' || used === null) return { pantry: next, spent };
  for (const c of Object.keys(CROPS) as Crop[]) {
    const want = Math.max(0, Math.floor(Number((used as Record<string, unknown>)[c]) || 0));
    const take = Math.min(want, next[c] ?? 0);
    if (take > 0) {
      next[c] = (next[c] ?? 0) - take;
      spent += take;
    }
  }
  return { pantry: next, spent };
};

/** Extra coins per fresh ingredient served (paid on top of the round, inside the reward cap). */
export const FRESH_BONUS = 4;
