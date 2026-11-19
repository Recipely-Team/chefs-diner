# Server and performance research — Chef's Diner

Researched 2026-11-19 (official Cloudflare and WebView docs; see Sources).

## Game server (Worker + D1, today)
- The Worker owns coins: earnings while away come from `/api/collect` (capped at 8 h), active play is reported to `/api/serve` (bounded), purchases go through `/api/save` (coins can only go down). Versioned saves reject stale writes (409).
- If live co-op is added later, a **Durable Object per room** (`idFromName(code)`, hibernatable WebSockets, SQLite) is the pattern; on the free plan incoming WebSocket messages bill 20:1 against 100,000 requests/day, so send events, not streams (see the Tiny Diner repo's `docs/research/multiplayer.md`).

## Client performance (React + SVG components from the Claude Design board)
- The scene is SVG with CSS animations; keep animated elements to the visible scene, freeze off-screen panels (`dn-still`), and honour Reduce Motion.
- Every SVG gradient id is per instance (`dnUid`) — many copies are fine, but avoid re-mounting the whole scene on each tick: update table/guest state, not the room.
- The 250 ms diner clock re-renders React; keep it from re-creating the room SVG (memoize the static room).
- WebView: the OS may kill the render process — the Recipely host reloads; profile with `chrome://inspect` / Safari Web Inspector.

## Sources
- https://developers.cloudflare.com/durable-objects/best-practices/websockets/
- https://developers.cloudflare.com/durable-objects/platform/pricing/
- https://developers.cloudflare.com/durable-objects/platform/limits/
- https://github.com/react-native-webview/react-native-webview/blob/master/docs/Reference.md
