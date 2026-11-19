---
name: recipely-host
description: How Chef's Diner runs inside the Recipely app — Game Kit v1 (net.js kit), the launch fragment, the close-button room, the catalogue row (currently disabled), and Cloudflare Pages deploy. Use when touching net.js, the top bar, deploying, or switching the game on.
---

# Running inside Recipely

- **Catalogue**: row `chefs-diner` in the Recipely backend's `game_catalog` is **disabled**. Turn it on in the admin panel (System → Game Catalog Entry → Enabled) once the client is deployed and tested on a phone; add names/blurbs in 14 languages there.
- **Hosting**: Cloudflare Pages project `recipely-chefs-diner` (not deployed yet): `cd client && npx vite build && npx wrangler pages deploy dist --project-name recipely-chefs-diner --branch main`, with a `public/_headers` CSP whose `frame-ancestors` lists the Recipely hosts.
- **Game Kit v1** (`client/src/net.js` `kit`): send `ready` at start (the app gives up after 20 s), `haptic` for feedback.
- **Launch fragment**: `#t=<token>&g=<guest id>` read once and cleared (`net.js`).
- **Close button room**: when hosted, the app's × sits top-left — keep the top bar's left 64 px free.
