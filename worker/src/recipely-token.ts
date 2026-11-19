import { b64urlToBytes, b64urlToText } from './b64';

export interface Jwk {
  readonly kty: string;
  readonly crv?: string;
  readonly x?: string;
  readonly y?: string;
  readonly kid?: string;
}

/**
 * Verifies a Recipely game token (ES256 JWT) with Recipely's public keys. Checks the signature,
 * `iss`, `aud` (this game only) and `exp`. Returns the pairwise player id, or null.
 */
export const verifyRecipelyToken = async (
  token: string,
  keys: readonly Jwk[],
  opts: { issuer: string; audience: string; nowSec: number },
): Promise<{ playerId: string } | null> => {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [h, p, s] = parts as [string, string, string];
  let header: { alg?: string; kid?: string };
  let claims: { iss?: string; aud?: string | string[]; exp?: number; sub?: string };
  try {
    header = JSON.parse(b64urlToText(h));
    claims = JSON.parse(b64urlToText(p));
  } catch {
    return null;
  }
  if (header.alg !== 'ES256') return null;
  const jwk = keys.find((k) => k.kty === 'EC' && k.crv === 'P-256' && (header.kid === undefined || k.kid === header.kid));
  if (jwk === undefined) return null;
  const key = await crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x: jwk.x, y: jwk.y, ext: true }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, b64urlToBytes(s), new TextEncoder().encode(`${h}.${p}`));
  if (!ok) return null;
  const aud = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  if (claims.iss !== opts.issuer || !aud.includes(opts.audience)) return null;
  if (typeof claims.exp !== 'number' || claims.exp <= opts.nowSec) return null;
  if (typeof claims.sub !== 'string' || claims.sub.length === 0) return null;
  return { playerId: claims.sub };
};
