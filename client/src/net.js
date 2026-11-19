/**
 * The game's link to its own server (Cloudflare Worker) and to the Recipely app (Game Kit v1).
 *
 * - Launch: the app puts a Recipely game token (`t`, signed in) and the device's guest id (`g`) in
 *   the URL fragment. Both are read once and the fragment is wiped, so the token isn't kept around.
 * - Outside the app (a plain browser) the game keeps its own guest id in this origin's storage.
 */
const API = import.meta.env.VITE_API_URL ?? (location.hostname === 'localhost' ? 'http://localhost:8787' : 'https://chefs-diner-api.recept2534-a50.workers.dev');
const GUEST_KEY = 'chefs-diner-guest';

const readLaunch = () => {
  const p = new URLSearchParams(location.hash.slice(1));
  const token = p.get('t');
  let guestId = p.get('g');
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  try {
    if (guestId) localStorage.setItem(GUEST_KEY, guestId);
    else guestId = localStorage.getItem(GUEST_KEY);
    if (!guestId) {
      guestId = crypto.randomUUID();
      localStorage.setItem(GUEST_KEY, guestId);
    }
  } catch {
    guestId = guestId ?? crypto.randomUUID();
  }
  return { token, guestId };
};

let session = null;
const call = async (method, path, body) => {
  const r = await fetch(API + path, { method, headers: { 'content-type': 'application/json', ...(session ? { authorization: `Bearer ${session}` } : {}) }, body: body === undefined ? undefined : JSON.stringify(body) });
  const json = await r.json().catch(() => ({}));
  return { status: r.status, json };
};

export const net = {
  async start() {
    const { token, guestId } = readLaunch();
    const r = await call('POST', '/api/session', { ...(token ? { token } : {}), guestId });
    if (r.status !== 200) {
      if (token) {
        const g = await call('POST', '/api/session', { guestId });
        if (g.status === 200) session = g.json.session;
        return g.status === 200 ? { ...g.json, version: 1 } : null;
      }
      return null;
    }
    session = r.json.session;
    return r.json;
  },
  collect: () => call('POST', '/api/collect'),
  serve: (coins, seconds) => call('POST', '/api/serve', { coins, seconds }),
  save: (state, version) => call('PUT', '/api/save', { state, version }),
};

/** Game Kit v1 (host = the Recipely app). Outside the app these are no-ops. */
const send = (type, payload = {}) => {
  const msg = JSON.stringify({ kit: 1, id: `g${Date.now()}`, type, payload });
  if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(msg);
  else if (window.parent !== window) window.parent.postMessage(msg, '*');
};
export const kit = {
  ready: () => send('ready', { kitVersion: 1 }),
  haptic: (pattern) => {
    send('haptic', { pattern });
    if (!window.ReactNativeWebView && navigator.vibrate) navigator.vibrate(pattern === 'light' ? 8 : [16, 30, 20]);
  },
};
