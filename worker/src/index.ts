import { api, type Deps } from './api';
import { dayOf } from './events';
import { GAMES } from './games';
import { parseIssuers, type Issuer } from './issuers';
import { report, reportHtml } from './report';
import { D1Store } from './store';
import type { Jwk } from './recipely-token';

export interface Env {
  DB: D1Database;
  SESSION_SECRET: string;
  /** Recipely calls DELETE /api/players/:id with this when an account is deleted. */
  RECIPELY_HOOK_SECRET?: string;
  /** Bearer for GET /api/report (the owner's analytics page). */
  REPORT_SECRET?: string;
  /** JSON array of trusted Recipely backends, see issuers.ts. */
  RECIPELY_ISSUERS: string;
  /** Comma-separated game origins allowed to call this API. */
  ALLOWED_ORIGINS: string;
}

const jwksCache = new Map<string, { keys: readonly Jwk[]; at: number }>();
const JWKS_TTL_MS = 5 * 60 * 1000;
const REPORT_DAYS = 45;

const deps = (env: Env): Deps => ({
  store: new D1Store(env.DB),
  now: () => Date.now(),
  sessionSecret: env.SESSION_SECRET,
  issuers: parseIssuers(env.RECIPELY_ISSUERS),
  jwks: async (issuer: Issuer) => {
    const hit = jwksCache.get(issuer.jwks);
    if (hit !== undefined && Date.now() - hit.at < JWKS_TTL_MS) return hit.keys;
    const r = await fetch(issuer.jwks);
    const body = (await r.json()) as { keys?: Jwk[] };
    const keys = body.keys ?? [];
    jwksCache.set(issuer.jwks, { keys, at: Date.now() });
    return keys;
  },
  profile: async (issuer: Issuer, token: string) => {
    const r = await fetch(issuer.profile, { headers: { authorization: `Bearer ${token}` } });
    return r.ok ? r.json() : null;
  },
});

const cors = (env: Env, req: Request): Record<string, string> => {
  const origin = req.headers.get('origin') ?? '';
  const allowed = env.ALLOWED_ORIGINS.split(',').includes(origin) || origin.startsWith('http://localhost:');
  return allowed ? { 'access-control-allow-origin': origin, 'access-control-allow-headers': 'content-type, authorization', 'access-control-allow-methods': 'GET, POST, PUT, DELETE, OPTIONS', vary: 'origin' } : {};
};

const json = (status: number, body: unknown, headers: Record<string, string>): Response =>
  new Response(status === 204 ? null : JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...headers } });

/** Recipely games API (Cloudflare Worker): every game's players, saves and counters. */
export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    const h = cors(env, req);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    const d = deps(env);
    const bearer = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '');
    const body = async <T>(): Promise<T> => (await req.json().catch(() => ({}))) as T;
    try {
      if (req.method === 'POST' && url.pathname === '/api/session') {
        const r = await api.session(d, await body());
        return json(r.status, r.json, h);
      }
      if (req.method === 'PUT' && url.pathname === '/api/save') {
        const r = await api.save(d, bearer, await body());
        return json(r.status, r.json, h);
      }
      if (req.method === 'POST' && url.pathname === '/api/collect') {
        const r = await api.collect(d, bearer);
        return json(r.status, r.json, h);
      }
      if (req.method === 'POST' && url.pathname === '/api/serve') {
        const r = await api.serve(d, bearer, await body());
        return json(r.status, r.json, h);
      }
      if (req.method === 'POST' && url.pathname === '/api/garden/plant') {
        const r = await api.plant(d, bearer, await body());
        return json(r.status, r.json, h);
      }
      if (req.method === 'POST' && url.pathname === '/api/garden/harvest') {
        const r = await api.harvest(d, bearer, await body());
        return json(r.status, r.json, h);
      }
      if (req.method === 'POST' && url.pathname === '/api/garden/buy-plot') {
        const r = await api.buyPlot(d, bearer);
        return json(r.status, r.json, h);
      }
      if (req.method === 'POST' && url.pathname === '/api/garden/buy-seed') {
        const r = await api.buySeed(d, bearer, await body());
        return json(r.status, r.json, h);
      }
      if (req.method === 'POST' && url.pathname === '/api/market/sell') {
        const r = await api.sell(d, bearer, await body());
        return json(r.status, r.json, h);
      }
      if (req.method === 'POST' && url.pathname === '/api/tips/collect') {
        const r = await api.collectTips(d, bearer);
        return json(r.status, r.json, h);
      }
      if (req.method === 'POST' && url.pathname === '/api/reward') {
        const r = await api.reward(d, bearer, await body());
        return json(r.status, r.json, h);
      }
      if (req.method === 'POST' && url.pathname === '/api/events') {
        const r = await api.events(d, bearer, await body());
        return json(r.status, r.json, h);
      }
      if (req.method === 'GET' && url.pathname === '/api/report') {
        const key = url.searchParams.get('key') ?? bearer;
        if (env.REPORT_SECRET === undefined || key !== env.REPORT_SECRET) return json(401, { error: 'unauthorized' }, {});
        const game = url.searchParams.get('game') ?? 'tiny-diner';
        if (GAMES[game] === undefined) return json(404, { error: 'unknown_game' }, {});
        const r = await report(env.DB, game, dayOf(Date.now() - REPORT_DAYS * 86_400_000));
        if (url.searchParams.get('format') === 'json') return json(200, r, {});
        return new Response(reportHtml(game, r), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' } });
      }
      const del = /^\/api\/players\/(.+)$/.exec(url.pathname);
      if (req.method === 'DELETE' && del !== null) {
        if (env.RECIPELY_HOOK_SECRET === undefined || bearer !== env.RECIPELY_HOOK_SECRET) return json(401, { error: 'unauthorized' }, h);
        await d.store.deletePlayer(`a:${decodeURIComponent(del[1] ?? '')}`);
        return json(204, {}, h);
      }
      return json(404, { error: 'not_found' }, h);
    } catch {
      return json(500, { error: 'server' }, h);
    }
  },
};
