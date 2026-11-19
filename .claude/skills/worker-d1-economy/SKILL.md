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
