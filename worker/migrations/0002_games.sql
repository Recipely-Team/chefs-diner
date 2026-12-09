-- One save per USER, shared by every Recipely game (recipely-game-diner/ROADMAP.md D1; owner
-- 2026-11-23: "games are played on users save"). Shared: name, wallet, farm; per game: games.<id>.
-- Chef's Diner's existing saves are converted: coins → wallet, decor → farm, the rest → its section.
CREATE TABLE user_saves (
  player_id TEXT PRIMARY KEY REFERENCES players(id) ON DELETE CASCADE,
  state TEXT NOT NULL,
  version INTEGER NOT NULL,
  last_collected_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
INSERT INTO user_saves (player_id, state, version, last_collected_at, updated_at)
  SELECT
    player_id,
    json_object(
      'name', '',
      'wallet', COALESCE(json_extract(state, '$.coins'), 0),
      'farm', json_object('decor', json(COALESCE(json_extract(state, '$.decor'), '[]')), 'owned', json('[]')),
      'games', json_object('chefs-diner', json_object(
        'level', COALESCE(json_extract(state, '$.level'), 1),
        'stations', json(COALESCE(json_extract(state, '$.stations'), '{}')),
        'recipes', json(COALESCE(json_extract(state, '$.recipes'), '[]')),
        'guests', json(COALESCE(json_extract(state, '$.guests'), '[]'))
      ))
    ),
    version, last_collected_at, updated_at
  FROM saves;
DROP TABLE saves;

-- Retention: one row per player and game; d1/d7/d30 flag a return on that day after the first.
CREATE TABLE activity (
  game TEXT NOT NULL,
  player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  first_day TEXT NOT NULL,
  last_day TEXT NOT NULL,
  days INTEGER NOT NULL,
  d1 INTEGER NOT NULL DEFAULT 0,
  d7 INTEGER NOT NULL DEFAULT 0,
  d30 INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (game, player_id)
);
CREATE INDEX activity_first_day ON activity (game, first_day);

-- Funnel and gameplay counters: daily aggregates, no player id.
CREATE TABLE counters (
  day TEXT NOT NULL,
  game TEXT NOT NULL,
  name TEXT NOT NULL,
  dim TEXT NOT NULL DEFAULT '',
  count INTEGER NOT NULL,
  PRIMARY KEY (day, game, name, dim)
);
