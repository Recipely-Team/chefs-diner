<div align="center">

# 🍳 Chef's Diner

### A cozy diner that keeps cooking while you're away.

Serve guests, collect your coins, decorate your diner,<br/>
and come back later to see what your chef earned.

![Status](https://img.shields.io/badge/status-in%20development-E0663A?style=for-the-badge&labelColor=5A3424)
![React](https://img.shields.io/badge/React-19-5A3424?style=for-the-badge&logo=react&logoColor=FFC93C)
![Cloudflare Workers](https://img.shields.io/badge/Workers%20%2B%20D1-server-5A3424?style=for-the-badge&logo=cloudflare&logoColor=FFC93C)
[![License AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-5A3424?style=for-the-badge)](#license)

<br/>

<img src="docs/screenshots/diner.jpg" alt="Şef cooking behind the counter of a cozy diner, with a guest waiting at a table and an order bubble above them" width="320" />

</div>

<br/>

## The game

<table>
<tr>
<td width="33%" valign="top">

**🕰️ Open while you're away**<br/>
Your diner earns for up to 8 hours. Come back, collect, and see who visited.

</td>
<td width="33%" valign="top">

**👆 Short visits**<br/>
Guests walk in and order. Tap a table to serve, tap the coins to collect. Thirty seconds is a good visit.

</td>
<td width="33%" valign="top">

**🪴 Make it yours**<br/>
Buy decor, unlock dishes in the recipe book, and meet eight regulars — each with a favourite dish.
Every day has a **Today's Special** that pays 50 % more.

</td>
</tr>
</table>

The chef is **Şef**, the Recipely assistant, wearing the outfit the player picked in Recipely.

## How it is built

An independent system: its own client and its own server. Recipely only lists it, proves who the
player is and shares the chef.

| Part | Where | Notes |
|---|---|---|
| Client | `client/` | React 19 + Vite. The art is the Claude Design board's SVG components, rendered as drawn (`client/src/design/`) |
| Rules | `client/src/game/rules.js` | Guests, dishes, pay, XP, decor — pure and unit-tested |
| Server | `worker/` | Cloudflare Worker + D1: sessions, away earnings, bounded play rewards, versioned saves |
| Art spec | `docs/chefs-diner-art-spec.md` | Palette tokens, asset list, animation notes from the board |

### Server API (`worker/`)

| Route | What |
|---|---|
| `POST /api/session` | `{ token }` (Recipely game token) and/or `{ guestId }` → session, save, version, profile, away earnings. A guest who signs in keeps their diner. |
| `POST /api/collect` | Pays the away earnings (server clock, capped at 8 h) |
| `POST /api/serve` | Coins from active play, bounded by the session's length |
| `PUT /api/save` | Decor and spending; coins can only go down; `version` rejects stale saves |
| `DELETE /api/players/:id` | Recipely's account-deletion hook (shared secret) |

Recipely tokens are verified with Recipely's JWKS (ES256, `aud = chefs-diner`); the game only ever
sees a pairwise player id, never the Recipely user id.

## Languages

All 14 Recipely app languages, from the app's launch message (or the browser's language outside the app). Every string is a row in `client/src/i18n.js`; the design files' own labels (dishes, decor, guest lines, the action bar) go through `window.dnTl`. `client/tests/i18n.test.js` checks each row.

## Run it

```bash
# server
cd worker && npm install
npx wrangler d1 migrations apply chefs-diner --local
npx wrangler dev --local --port 8787

# client (another terminal)
cd client && npm install
npm run dev        # http://localhost:5183, talks to the local server
npm test
```

## License

The code is [AGPL-3.0](LICENSE). The Recipely name, logo and chef character are trademarks of
Recipely and are not covered by the code licence.
