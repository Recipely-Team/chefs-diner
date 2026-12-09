import { newGarden, readGarden, readPantry, readSeeds, type Crop, type Garden, type Pantry } from './garden';

/**
 * The user's one save, shared by every Recipely game (owner, 2026-11-23: "saves should be for
 * users not for games because games are played on users save").
 *
 * - **Shared by every game:** `name`, `wallet` (one set of coins) and `farm` — the user's own
 *   place: decor, upgrades, the garden and its pantry. A co-op room is the host's farm.
 * - **Per game:** `games[gameId]` holds only that game's own stats (best stars, levels, mode…).
 * - A game reads and writes the save through its adapter (`games.ts`) and can never change
 *   another game's section.
 */
export interface UserSave {
  name: string;
  wallet: number;
  farm: Farm;
  games: Record<string, unknown>;
}

export interface Farm {
  decor: string[];
  /** Bought upgrades (kitchen stations, tools). */
  owned: string[];
  /** Server-owned: changed only by plant / harvest / a round reward (`garden.ts`). */
  garden: Garden;
  pantry: Pantry;
  /** Seed packs bought at the market (crops beyond the free ones). */
  seeds: Crop[];
  /** Server time the tips jar was last emptied (0 = not started yet; `tips.ts`). */
  tipsSince: number;
}

export const newUserSave = (): UserSave => ({ name: '', wallet: 0, farm: { decor: [], owned: [], garden: newGarden(), pantry: {}, seeds: [], tipsSince: 0 }, games: {} });

export const MAX_WALLET = 10_000_000;
const MAX_ITEMS = 100;
const ID = /^[a-z0-9-]{1,32}$/;

export const cleanIds = (v: unknown): string[] =>
  Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === 'string' && ID.test(x)))].slice(0, MAX_ITEMS) : [];

export const cleanName = (v: unknown): string => (typeof v === 'string' ? v.replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 16) : '');

export const cleanWallet = (v: unknown): number => {
  const w = Number(v);
  return Number.isFinite(w) ? Math.max(0, Math.min(MAX_WALLET, Math.floor(w))) : 0;
};

/** A stored save read back with defaults for anything missing (older or partial rows). */
export const readUserSave = (v: unknown): UserSave => {
  const o = typeof v === 'object' && v !== null ? (v as Partial<UserSave>) : {};
  const farm: Partial<Farm> = typeof o.farm === 'object' && o.farm !== null ? o.farm : {};
  return {
    name: cleanName(o.name),
    wallet: cleanWallet(o.wallet),
    farm: { decor: cleanIds(farm.decor), owned: cleanIds(farm.owned), garden: readGarden(farm.garden), pantry: readPantry(farm.pantry), seeds: readSeeds(farm.seeds), tipsSince: typeof farm.tipsSince === 'number' && farm.tipsSince > 0 ? farm.tipsSince : 0 },
    games: typeof o.games === 'object' && o.games !== null ? o.games : {},
  };
};
