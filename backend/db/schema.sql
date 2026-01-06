-- users
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  nickname TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- lineages
CREATE TABLE lineages (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  generation_index INTEGER NOT NULL,
  ancestor_name_hash TEXT NOT NULL,
  ancestor_name_encrypted TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (user_id, generation_index),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- share codes
CREATE TABLE share_codes (
  code TEXT PRIMARY KEY,
  owner_user_id TEXT,
  expires_at DATETIME NOT NULL,
  used INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- comparisons
CREATE TABLE comparisons (
  id TEXT PRIMARY KEY,
  user_a TEXT,
  user_b TEXT,
  common_ancestor_hash TEXT,
  generation_depth INTEGER,
  result TEXT CHECK(result IN ('SAFE', 'RESTRICTED')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS share_codes (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  used INTEGER DEFAULT 0,
  created_at INTEGER DEFAULT (strftime('%s','now')),
  FOREIGN KEY (owner_user_id) REFERENCES users(id) ON DELETE CASCADE
);