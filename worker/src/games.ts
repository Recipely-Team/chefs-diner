import { mergeClientSave, newDiner, type DinerState } from './economy';
import { cleanTinyDiner, newTinyDiner } from './tiny-diner';

/**
 * The games this API serves, and how each one's save is checked.
 *
 * - `newSave`: the save a first-time player gets.
 * - `accept`: turns what the client sent into what is stored (null = refused). It sees the
 *   current server save, so a game can stop the client from minting currency.
 * - `economy`: whether the server-paid `collect` / `serve` routes apply (Chef's Diner only).
 */
export interface GameRules {
  readonly newSave: () => unknown;
  readonly accept: (client: unknown, server: unknown) => unknown;
  readonly economy: boolean;
}

export const GAMES: Readonly<Record<string, GameRules>> = {
  'chefs-diner': {
    newSave: newDiner,
    accept: (client, server) => (typeof client === 'object' && client !== null ? mergeClientSave(server as DinerState, client as DinerState) : null),
    economy: true,
  },
  'tiny-diner': {
    newSave: newTinyDiner,
    accept: (client) => cleanTinyDiner(client),
    economy: false,
  },
};

/** Saves bigger than this are refused (a D1 row stays small and cheap). */
export const MAX_SAVE_BYTES = 16 * 1024;
