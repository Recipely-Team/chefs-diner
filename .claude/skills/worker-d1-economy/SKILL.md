---
name: worker-d1-economy
description: Chef's Diner's own server — the Cloudflare Worker + D1 economy (session, collect, serve, save), Recipely token verification, guest ids, and the rules that keep coins honest. Use when changing anything under worker/, the API the client calls, saves or the economy numbers.
---

# Worker + D1 economy

- Code: `worker/src/` (api, economy, session, recipely-token, store); migrations in `migrations/`; `npx vitest run` in `worker/`.
- **Coins are the server's**: away earnings via `collect` (≤ 8 h), active play via `serve` (≤ 4 coins/s, reported every 15 s), purchases via `save` — a save can never raise coins. Every response carries the save `version`; a stale save gets 409 with the current one.
- **Identity**: a Recipely game token (`aud = chefs-diner`, ES256, JWKS at the Recipely API) or a guest id; the guest's diner moves to the account on sign-in.
- **Local**: `npx wrangler dev --local --port 8787`; apply migrations locally first (`npx wrangler d1 migrations apply chefs-diner --local`) — a missing table answers 500.
- **Deploy**: `npx wrangler deploy`; vars point at the Recipely API (dev now — switch to production before the game goes live). Never print `SESSION_SECRET`.

## The shared games API (2026-11-23, ROADMAP D1)
- This Worker serves **every** game: `POST /api/session` takes `game` (default `chefs-diner`), saves live in `game_saves (game, player_id)`. Per-game rules in `src/games.ts` (`accept` decides what a client may store; `economy` turns on collect/serve).
- Trusted backends: `RECIPELY_ISSUERS` (prod `a:` players, dev `d:` testers). `import` on the first session stores progress the device had before server saves.
- Analytics: `POST /api/events` (allowlist in `src/events.ts`, daily aggregates), retention in `activity`; owner page `GET /api/report?game=…&key=REPORT_SECRET`.
- Address: `games-api.recipely.net` (workers.dev kept for the Chef's Diner client).
