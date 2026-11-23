-- One API for every Recipely game (recipely-game-diner/ROADMAP.md, decision D1): saves are per
-- game and player. Chef's Diner's existing saves move over unchanged.
CREATE TABLE game_saves (
  game TEXT NOT NULL,
  player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  state TEXT NOT NULL,
  version INTEGER NOT NULL,
  last_collected_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (game, player_id)
);
INSERT INTO game_saves (game, player_id, state, version, last_collected_at, updated_at)
  SELECT 'chefs-diner', player_id, state, version, last_collected_at, updated_at FROM saves;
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
