import type { Farm } from './user-save';

/**
 * The farm's tips jar (ROADMAP Phase 2): the diner keeps earning small tips while the player is
 * away, capped, collected on return. Server time only; the rate grows with the farm's upgrades
 * and decor, so improving the diner pays back slowly.
 */
export const TIPS_CAP_MS = 10 * 60 * 60_000;
const BASE_PER_MIN = 0.3;
const PER_UPGRADE = 0.1;
const PER_DECOR = 0.05;

export const tipsPerMinute = (f: Pick<Farm, 'owned' | 'decor'>): number => Math.round((BASE_PER_MIN + f.owned.length * PER_UPGRADE + f.decor.length * PER_DECOR) * 100) / 100;

/** Coins in the jar at `now` (whole coins, capped). */
export const tipsIn = (f: Pick<Farm, 'owned' | 'decor' | 'tipsSince'>, now: number): number => {
  if (f.tipsSince <= 0) return 0;
  const ms = Math.max(0, Math.min(TIPS_CAP_MS, now - f.tipsSince));
  return Math.floor((ms / 60_000) * tipsPerMinute(f));
};
