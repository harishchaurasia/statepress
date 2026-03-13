// ---------------------------------------------------------------------------
// SQLite article model — placeholder for future persistence layer
// ---------------------------------------------------------------------------
//
// When the project moves from in-memory fixtures to SQLite, this module will
// contain schema definitions and query helpers.  The table structure is planned
// as:
//
//   articles (
//     id            TEXT PRIMARY KEY,
//     slug          TEXT UNIQUE NOT NULL,
//     title         TEXT NOT NULL,
//     subtitle      TEXT,
//     excerpt       TEXT,
//     section       TEXT NOT NULL,
//     published_at  TEXT NOT NULL,
//     updated_at    TEXT,
//     hero_image    TEXT,          -- JSON blob
//     body          TEXT NOT NULL, -- JSON blob
//     tags          TEXT,          -- JSON blob
//     canonical_url TEXT NOT NULL,
//     created_at    TEXT DEFAULT (datetime('now'))
//   )
//
//   article_authors (
//     article_id TEXT REFERENCES articles(id),
//     name       TEXT NOT NULL,
//     slug       TEXT,
//     avatar_url TEXT,
//     position   INTEGER NOT NULL
//   )

export {};
