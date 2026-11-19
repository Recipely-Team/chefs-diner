# Chef's Diner

Recipely's flagship game: a cozy diner that keeps running while you're away. An independent system:
its own client (Cloudflare Pages) and its own server (`worker/`: Cloudflare Worker + D1).

Architecture and flows: `docs/games-architecture-v2.md` in the Recipely games plan.

## Server (`worker/`)

| Route | What |
|---|---|
| `POST /api/session` | `{ token }` (Recipely game token) and/or `{ guestId }` → the game's own session, the save, the player's Recipely profile, what was earned while away. A guest who signs in keeps their diner. |
| `POST /api/collect` | Pays what the diner earned while away (server clock, capped at 8 h) |
| `POST /api/serve` | Coins from active play, bounded by the session's length |
| `PUT /api/save` | Decor and spending; coins can only go down (`version` guards against stale saves) |
| `DELETE /api/players/:id` | Recipely's account-deletion hook (shared secret) |

Recipely tokens are verified locally with Recipely's JWKS (ES256, `iss`, `aud = chefs-diner`, `exp`);
the game never sees the Recipely user id, only a pairwise player id.

```bash
cd worker
npm install
npx wrangler d1 migrations apply chefs-diner --local
npm run dev     # http://localhost:8787
npm test
```

The client is built after the art direction (Claude Design, Board · Chef's Diner).
