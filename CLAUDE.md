# CLAUDE.md — Chef's Diner

Recipely's flagship game: a persistent cozy diner (runs while away, short visits). An independent
system — client on Cloudflare Pages, server on a Cloudflare Worker + D1 — opened inside the Recipely
app. Not part of the Recipely app repo.

## Layout
- `client/` — React 19 + Vite. `src/App.jsx` (the diner), `src/panels.jsx` (cards and sheets),
  `src/net.js` (server + Game Kit), `src/game/rules.js` (pure rules), `src/design/` (Claude Design
  board components, kept as drawn — change them in Claude Design and pull them again).
- `worker/` — Worker + D1 (`src/api.ts`, `economy.ts`, `session.ts`, `recipely-token.ts`, `store.ts`),
  migrations in `migrations/`.
- `design/` — the board's source files as pulled; `docs/` — art spec, research, screenshots.

## Commands
- Client: `cd client && npm run dev` (5183) · `npm test` · `npx vite build`
- Server: `cd worker && npx wrangler dev --local --port 8787` · `npx vitest run` · `npx tsc --noEmit`
- Local DB first: `npx wrangler d1 migrations apply chefs-diner --local`

## Rules
- **Coins are the server's.** The client never mints coins; see the `worker-d1-economy` skill.
- **Design first.** New art or screens are drawn in the Recipely Claude Design project (Board · Chef's
  Diner) before they are built; the build uses the board's components unchanged.
- **Deploying is going live.** A Pages deploy reaches every installed Recipely app on its next open.
  The game is switched off in the Recipely catalogue until the owner turns it on.
- **Secrets** (`SESSION_SECRET`, `RECIPELY_HOOK_SECRET`) are Worker secrets — never in files, logs or chat.
- **Outside services** (GitHub, Cloudflare, Firebase, stores…): never poll, never create repos or accounts, few and batched writes — the owner's GitHub account was suspended twice in Nov 2026 for automated activity. Limits and rules: `~/.claude/docs/third-party-limits.md`, enforced by the `github-guard` / `services-guard` hooks. A Pages deploy counts too: batch changes into one deploy.
- English only in code, comments and docs.

## Skills (`.claude/skills/`)
| Skill | Use when |
|---|---|
| `worker-d1-economy` | changing the server, the API, saves or economy numbers |
| `recipely-host` | Game Kit, the launch token, the close-button room, deploying, the catalogue row |
