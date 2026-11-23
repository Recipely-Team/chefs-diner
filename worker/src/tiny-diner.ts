/**
 * Tiny Diner's save, as the server keeps it (one per player).
 *
 * - **Phase 1 of recipely-game-diner/ROADMAP.md**: the client still decides coins; the server
 *   stores and checks the shape so a broken or hostile client cannot store junk. Server-paid
 *   round rewards arrive in Phase 2.
 * - **A player's own data.** Visiting a friend's farm in co-op never changes this save except
 *   through what that player earned themselves.
 */
export interface TinyDinerSave {
  /** Best stars per day number (1–3). */
  best: Record<string, number>;
  wallet: number;
  /** Bought kitchen upgrades. */
  owned: string[];
  /** Bought decor pieces, placed in the player's own farm. */
  decor: string[];
  mode: 'easy' | 'normal' | 'hard';
  /** The name the player typed for co-op ('' = use the Recipely name). */
  name: string;
}

export const newTinyDiner = (): TinyDinerSave => ({ best: {}, wallet: 0, owned: [], decor: [], mode: 'normal', name: '' });

const MAX_DAY = 200;
const MAX_WALLET = 10_000_000;
const MAX_ITEMS = 100;
const ID = /^[a-z0-9-]{1,32}$/;

const ids = (v: unknown): string[] => (Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === 'string' && ID.test(x)))].slice(0, MAX_ITEMS) : []);

/** The client's save cleaned to the known shape; null when it is not an object at all. */
export const cleanTinyDiner = (v: unknown): TinyDinerSave | null => {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) return null;
  const o = v as Record<string, unknown>;
  const best: Record<string, number> = {};
  if (typeof o['best'] === 'object' && o['best'] !== null) {
    for (const [k, s] of Object.entries(o['best'] as Record<string, unknown>)) {
      const day = Number(k);
      if (Number.isInteger(day) && day >= 1 && day <= MAX_DAY && typeof s === 'number' && s >= 1) best[String(day)] = Math.min(3, Math.floor(s));
    }
  }
  const w = Number(o['wallet']);
  const mode = o['mode'] === 'easy' || o['mode'] === 'hard' ? o['mode'] : 'normal';
  const name = typeof o['name'] === 'string' ? o['name'].replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 16) : '';
  return { best, wallet: Number.isFinite(w) ? Math.max(0, Math.min(MAX_WALLET, Math.floor(w))) : 0, owned: ids(o['owned']), decor: ids(o['decor']), mode, name };
};
