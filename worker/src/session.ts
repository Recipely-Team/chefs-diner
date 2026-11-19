import { b64urlToBytes, b64urlToText, bytesToB64url, textToB64url } from './b64';

export interface Session {
  /** `g:<uuid>` for guests, `a:<pairwise id>` for Recipely players. */
  readonly pid: string;
  readonly exp: number;
}

const key = (secret: string): Promise<CryptoKey> =>
  crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);

/** The game's own session (HMAC), issued after the Recipely token or guest id is checked. */
export const signSession = async (s: Session, secret: string): Promise<string> => {
  const body = textToB64url(JSON.stringify(s));
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', await key(secret), new TextEncoder().encode(body)));
  return `${body}.${bytesToB64url(sig)}`;
};

export const verifySession = async (token: string, secret: string, nowSec: number): Promise<Session | null> => {
  const [body, sig] = token.split('.');
  if (body === undefined || sig === undefined) return null;
  const ok = await crypto.subtle.verify('HMAC', await key(secret), b64urlToBytes(sig), new TextEncoder().encode(body));
  if (!ok) return null;
  try {
    const s = JSON.parse(b64urlToText(body)) as Session;
    return typeof s.pid === 'string' && typeof s.exp === 'number' && s.exp > nowSec ? s : null;
  } catch {
    return null;
  }
};
