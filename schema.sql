CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  contact TEXT NOT NULL,
  interest TEXT NOT NULL,
  note TEXT DEFAULT '',
  lang TEXT DEFAULT 'en',
  created_at TEXT DEFAULT (datetime('now'))
);
