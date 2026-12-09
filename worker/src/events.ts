import type { CounterBump } from './store';

/**
 * Gameplay events a game may count (recipely-game-diner/ROADMAP.md §6). Daily aggregates per
 * name and dimension, never per player; `session_start` is counted by the server itself.
 */
export const EVENT_NAMES: ReadonlySet<string> = new Set([
  'day_completed',
  'onboarding_step',
  'purchase',
  'room_created',
  'room_joined',
  'round_completed',
  'round_abandoned',
  'reconnect_ok',
  'reconnect_failed',
  'invite_opened',
  'save_failed',
  'perf_frame',
  'crop_planted',
  'crop_harvested',
  'fresh_served',
  'tips_collected',
]);

export const MAX_EVENTS_PER_CALL = 20;
const DIM = /^[a-z0-9_:.-]{0,24}$/;

/** The events of one call, checked and merged into counter bumps; unknown ones are dropped. */
export const toBumps = (raw: unknown): CounterBump[] => {
  if (!Array.isArray(raw)) return [];
  const merged = new Map<string, CounterBump>();
  for (const e of raw.slice(0, MAX_EVENTS_PER_CALL)) {
    if (typeof e !== 'object' || e === null) continue;
    const { name, dim } = e as { name?: unknown; dim?: unknown };
    if (typeof name !== 'string' || !EVENT_NAMES.has(name)) continue;
    const d = typeof dim === 'string' && DIM.test(dim) ? dim : '';
    const key = `${name}|${d}`;
    merged.set(key, { name, dim: d, by: (merged.get(key)?.by ?? 0) + 1 });
  }
  return [...merged.values()];
};

/** The UTC day of a timestamp, as D1's `date()` writes it. */
export const dayOf = (ms: number): string => new Date(ms).toISOString().slice(0, 10);
