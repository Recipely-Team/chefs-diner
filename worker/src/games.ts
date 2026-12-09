import { mergeClientSave, newDiner, type DinerState } from './economy';
import { cleanTinyDiner, type TinyDinerSave } from './tiny-diner';
import { cleanIds, type UserSave } from './user-save';

/**
 * How each game plays on the user's one save (`user-save.ts`).
 *
 * - `view`: the save as this game's client expects it (shared coins and farm + its own section).
 * - `apply`: what the client sent, written back into the user save — shared parts and this
 *   game's own section only; null = refused. It sees the current save, so a game can stop its
 *   client from minting coins.
 * - `importInto`: progress the device kept before server saves, added once (when the user save has
 *   no section for this game yet); null = this game has nothing to import.
 * - `economy`: whether the server-paid `collect` / `serve` routes apply (Chef's Diner only).
 */
export interface GameRules {
  readonly view: (u: UserSave) => unknown;
  readonly apply: (u: UserSave, client: unknown) => UserSave | null;
  readonly importInto: (u: UserSave, device: unknown) => UserSave | null;
  readonly economy: boolean;
  /** Server-paid round rewards (`POST /api/reward`): at most `perSecond` coins per second since the last one, over at most `windowSec`. */
  readonly reward?: { readonly perSecond: number; readonly windowSec: number };
}

const union = (a: readonly string[], b: readonly string[]): string[] => [...new Set([...a, ...b])];

type ChefsDinerOwn = Pick<DinerState, 'level' | 'stations' | 'recipes' | 'guests'>;

const chefsDinerView = (u: UserSave): DinerState => {
  const own = (u.games['chefs-diner'] as Partial<ChefsDinerOwn> | undefined) ?? {};
  const fresh = newDiner();
  return { coins: u.wallet, decor: u.farm.decor, level: own.level ?? fresh.level, stations: own.stations ?? fresh.stations, recipes: own.recipes ?? fresh.recipes, guests: own.guests ?? fresh.guests };
};

/** Writes a Chef's Diner state back: coins → the shared wallet, decor → the farm, the rest → its section. */
export const fromChefsDiner = (u: UserSave, s: DinerState): UserSave => ({
  ...u,
  wallet: s.coins,
  farm: { ...u.farm, decor: cleanIds(s.decor) },
  games: { ...u.games, 'chefs-diner': { level: s.level, stations: s.stations, recipes: cleanIds(s.recipes), guests: cleanIds(s.guests) } satisfies ChefsDinerOwn },
});

const tinyDinerView = (u: UserSave): TinyDinerSave => {
  const own = (u.games['tiny-diner'] as Partial<Pick<TinyDinerSave, 'best' | 'mode' | 'cookbook'>> | undefined) ?? {};
  return { best: own.best ?? {}, mode: own.mode ?? 'normal', cookbook: own.cookbook ?? {}, wallet: u.wallet, owned: u.farm.owned, decor: u.farm.decor, name: u.name };
};

/** Tiny Diner's own section; `rounds`/`lastRewardAt` are the server's reward ledger, never the client's. */
const tdOwn = (u: UserSave): Record<string, unknown> => (u.games['tiny-diner'] as Record<string, unknown> | undefined) ?? {};

const fromTinyDiner = (u: UserSave, c: TinyDinerSave): UserSave => ({
  ...u,
  name: c.name,
  wallet: c.wallet,
  farm: { ...u.farm, decor: c.decor, owned: c.owned },
  games: { ...u.games, 'tiny-diner': { ...tdOwn(u), best: c.best, mode: c.mode, cookbook: c.cookbook } },
});

export const GAMES: Readonly<Record<string, GameRules>> = {
  'chefs-diner': {
    view: chefsDinerView,
    apply: (u, client) => (typeof client === 'object' && client !== null ? fromChefsDiner(u, mergeClientSave(chefsDinerView(u), client as DinerState)) : null),
    importInto: () => null,
    economy: true,
  },
  'tiny-diner': {
    view: tinyDinerView,
    apply: (u, client) => {
      // Coins come from the server (`reward`); a client save may only spend them.
      const c = cleanTinyDiner(client);
      return c === null ? null : fromTinyDiner(u, { ...c, wallet: Math.min(u.wallet, c.wallet) });
    },
    importInto: (u, device) => {
      const c = cleanTinyDiner(device);
      if (c === null) return null;
      return fromTinyDiner(u, { ...c, wallet: u.wallet + c.wallet, decor: union(u.farm.decor, c.decor), owned: union(u.farm.owned, c.owned), name: u.name !== '' ? u.name : c.name });
    },
    economy: false,
    // A top day pays ~650 coins in 140 s (< 5/s); 8/s leaves room, a 5-minute window caps one claim.
    reward: { perSecond: 8, windowSec: 300 },
  },
};

/** Saves bigger than this are refused (a D1 row stays small and cheap). */
export const MAX_SAVE_BYTES = 32 * 1024;
