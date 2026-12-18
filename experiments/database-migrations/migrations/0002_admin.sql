-- The admin app's own tables in the content database (architecture file 5.1 and 6.6).

-- Who may use the admin app, and as what. The email comes from Cloudflare Access.
CREATE TABLE roles (
  email TEXT PRIMARY KEY NOT NULL COLLATE NOCASE,
  role  TEXT NOT NULL CHECK (role IN ('admin', 'editor', 'moderator'))
);

-- The change log: one row per add, edit or removal, written in the same batch as the change.
-- Also what a partial build reads to know what changed since the last build.
CREATE TABLE changes (
  seq        INTEGER PRIMARY KEY AUTOINCREMENT, -- only goes up
  table_name TEXT    NOT NULL,
  item_id    INTEGER NOT NULL,
  change     TEXT    NOT NULL CHECK (change IN ('added', 'edited', 'removed')),
  -- JSON: for an edit the changed fields {"field": [old, new]}; for a removal the whole row as it was
  detail     TEXT,
  by_email   TEXT    NOT NULL,
  at         TEXT    NOT NULL                   -- UTC, ISO 8601
);
CREATE INDEX changes_by_item ON changes (table_name, item_id);
