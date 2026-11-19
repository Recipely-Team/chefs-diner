import { api, type Deps } from './api';
import { D1Store } from './store';
import type { Jwk } from './recipely-token';

export interface Env {
  DB: D1Database;
  SESSION_SECRET: string;
  /** Recipely calls DELETE /api/players/:id with this when an account is deleted. */
  RECIPELY_HOOK_SECRET?: string;
  RECIPELY_JWKS_URL: string;
  RECIPELY_PROFILE_URL: string;
  RECIPELY_ISSUER: string;
  GAME_ID: string;
  ALLOWED_ORIGIN: string;
}

let jwksCache: { keys: readonly Jwk[]; at: number } | null = null;
const JWKS_TTL_MS = 5 * 60 * 1000;

const deps = (env: Env): Deps => ({
  store: new D1Store(env.DB),
  now: () => Date.now(),
  sessionSecret: env.SESSION_SECRET,
  issuer: env.RECIPELY_ISSUER,
  gameId: env.GAME_ID,
  jwks: async () => {
    if (jwksCache !== null && Date.now() - jwksCache.at < JWKS_TTL_MS) return jwksCache.keys;
    const r = await fetch(env.RECIPELY_JWKS_URL);
    const body = (await r.json()) as { keys?: Jwk[] };
    jwksCache = { keys: body.keys ?? [], at: Date.now() };
    return jwksCache.keys;
  },
  profile: async (token) => {
    const r = await fetch(env.RECIPELY_PROFILE_URL, { headers: { authorization: `Bearer ${token}` } });
    return r.ok ? r.json() : null;
  },
});

const cors = (env: Env, req: Request): Record<string, string> => {
  const origin = req.headers.get('origin') ?? '';
  const allowed = origin === env.ALLOWED_ORIGIN || origin.startsWith('http://localhost:');
  return allowed ? { 'access-control-allow-origin': origin, 'access-control-allow-headers': 'content-type, authorization', 'access-control-allow-methods': 'GET, POST, PUT, DELETE, OPTIONS', vary: 'origin' } : {};
};

const json = (status: number, body: unknown, headers: Record<string, string>): Response =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...headers } });

/** Chef's Diner API (Cloudflare Worker). The game's own server: its players, saves and scores. */
export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    const h = cors(env, req);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    const d = deps(env);
    const session = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '');
    const body = async <T>(): Promise<T> => (await req.json().catch(() => ({}))) as T;
    try {
      if (req.method === 'POST' && url.pathname === '/api/session') {
        const r = await api.session(d, await body());
        return json(r.status, r.json, h);
      }
      if (req.method === 'POST' && url.pathname === '/api/collect') {
        const r = await api.collect(d, session);
        return json(r.status, r.json, h);
      }
      if (req.method === 'POST' && url.pathname === '/api/serve') {
        const r = await api.serve(d, session, await body());
        return json(r.status, r.json, h);
      }
      if (req.method === 'PUT' && url.pathname === '/api/save') {
        const r = await api.save(d, session, await body());
        return json(r.status, r.json, h);
      }
      const del = /^\/api\/players\/(.+)$/.exec(url.pathname);
      if (req.method === 'DELETE' && del !== null) {
        if (env.RECIPELY_HOOK_SECRET === undefined || session !== env.RECIPELY_HOOK_SECRET) return json(401, { error: 'unauthorized' }, h);
        await d.store.deletePlayer(`a:${decodeURIComponent(del[1] ?? '')}`);
        return json(204, {}, h);
      }
      return json(404, { error: 'not_found' }, h);
    } catch {
      return json(500, { error: 'server' }, h);
    }
  },
};
