import { b64urlToText } from './b64';

/**
 * A Recipely backend whose game tokens this API trusts.
 *
 * - `prefix` keeps players from different backends apart: production players are `a:<id>`, dev
 *   testers `d:<id>`, so a dev token can never open a production player's save.
 */
export interface Issuer {
  readonly iss: string;
  readonly jwks: string;
  readonly profile: string;
  readonly prefix: 'a' | 'd';
}

/** Parses the `RECIPELY_ISSUERS` var (a JSON array); bad entries are dropped. */
export const parseIssuers = (raw: string): Issuer[] => {
  let v: unknown;
  try {
    v = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(v)) return [];
  return v.filter(
    (x): x is Issuer =>
      typeof x === 'object' && x !== null && typeof x.iss === 'string' && typeof x.jwks === 'string' && typeof x.profile === 'string' && (x.prefix === 'a' || x.prefix === 'd'),
  );
};

/** The token's `iss`, read without checking the signature — only to pick which keys to check it with. */
export const peekIssuer = (token: string): string | null => {
  const p = token.split('.')[1];
  if (p === undefined) return null;
  try {
    const c = JSON.parse(b64urlToText(p)) as { iss?: unknown };
    return typeof c.iss === 'string' ? c.iss : null;
  } catch {
    return null;
  }
};
