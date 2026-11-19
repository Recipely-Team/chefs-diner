/**
 * Chef's Diner economy, decided on the server. The client may spend coins but never mint them:
 * coins only grow through `collect` (time away) and `serve` (an active session, rate-limited).
 */
export interface DinerState {
  coins: number;
  level: number;
  /** Station upgrade levels, e.g. { stove: 2, oven: 1 }. */
  stations: Record<string, number>;
  decor: string[];
  recipes: string[];
  guests: string[];
}

export const newDiner = (): DinerState => ({ coins: 50, level: 1, stations: { stove: 1 }, decor: [], recipes: ['pancakes'], guests: [] });

/** Coins per minute the diner earns on its own. */
export const incomePerMinute = (s: DinerState): number => {
  const stations = Object.values(s.stations).reduce((a, b) => a + b, 0);
  return Math.round((2 + stations * 1.5 + s.decor.length * 0.25) * (1 + (s.level - 1) * 0.1) * 10) / 10;
};

/** At most this long counts while away, so returning after a week is generous, not game-breaking. */
export const MAX_AWAY_MS = 8 * 60 * 60 * 1000;

export const collect = (s: DinerState, lastCollectedAt: number, now: number): { earned: number; minutes: number } => {
  const ms = Math.max(0, Math.min(MAX_AWAY_MS, now - lastCollectedAt));
  const minutes = ms / 60000;
  return { earned: Math.floor(minutes * incomePerMinute(s)), minutes: Math.floor(minutes) };
};

/** Active play can earn at most this much per second (serving guests by hand). */
export const MAX_SERVE_PER_SECOND = 4;

export const boundServe = (claimed: number, seconds: number): number => Math.max(0, Math.min(Math.floor(claimed), Math.floor(Math.min(seconds, 300) * MAX_SERVE_PER_SECOND)));

/**
 * Accepts a client save without letting it add coins: everything else may change, coins may only
 * go down (spending) relative to the server's ledger.
 */
export const mergeClientSave = (server: DinerState, client: DinerState): DinerState => ({
  ...client,
  coins: Math.max(0, Math.min(server.coins, Math.floor(client.coins))),
  level: Math.max(1, Math.min(server.level + 1, Math.floor(client.level))),
});
