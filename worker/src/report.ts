/**
 * The owner's report: daily counters and retention cohorts for one game, as JSON or a plain
 * HTML table. Read-only; guarded by `REPORT_SECRET` in index.ts.
 */
export const report = async (db: D1Database, game: string, sinceDay: string): Promise<{ counters: unknown[]; cohorts: unknown[] }> => {
  const counters = await db.prepare('SELECT day, name, dim, count FROM counters WHERE game = ? AND day >= ? ORDER BY day DESC, name, dim').bind(game, sinceDay).all();
  const cohorts = await db
    .prepare('SELECT first_day AS day, COUNT(*) AS players, SUM(d1) AS d1, SUM(d7) AS d7, SUM(d30) AS d30, ROUND(AVG(days), 2) AS avg_days FROM activity WHERE game = ? AND first_day >= ? GROUP BY first_day ORDER BY first_day DESC')
    .bind(game, sinceDay)
    .all();
  return { counters: counters.results, cohorts: cohorts.results };
};

const esc = (v: unknown): string => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c);

const table = (title: string, rows: unknown[]): string => {
  const list = rows as Record<string, unknown>[];
  const cols = list[0] === undefined ? [] : Object.keys(list[0]);
  return `<h2>${esc(title)}</h2><table><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${list.map((r) => `<tr>${cols.map((c) => `<td>${esc(r[c])}</td>`).join('')}</tr>`).join('')}</table>`;
};

export const reportHtml = (game: string, r: { counters: unknown[]; cohorts: unknown[] }): string =>
  `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(game)} report</title><style>body{font:14px system-ui;margin:16px;color:#222;background:#fff}table{border-collapse:collapse;margin-bottom:24px}td,th{border:1px solid #ccc;padding:4px 8px;text-align:left}</style><h1>${esc(game)}</h1>${table('Retention cohorts (first day → returned on day 1 / 7 / 30)', r.cohorts)}${table('Daily counters', r.counters)}`;
