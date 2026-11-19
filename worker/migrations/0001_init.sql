-- Chef's Diner's own data. Players are either guests (random id) or Recipely players (pairwise id).
CREATE TABLE players (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('guest', 'account')),
  created_at INTEGER NOT NULL,
  linked_to TEXT
);
CREATE TABLE saves (
  player_id TEXT PRIMARY KEY REFERENCES players(id) ON DELETE CASCADE,
  state TEXT NOT NULL,
  version INTEGER NOT NULL,
  last_collected_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE TABLE scores (
  player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  board TEXT NOT NULL,
  score INTEGER NOT NULL,
  at INTEGER NOT NULL,
  PRIMARY KEY (player_id, board)
);
