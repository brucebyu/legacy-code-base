-- Trial content database: a small part of the planned schema (architecture file, 4.3 and 4.7).
-- Applied with: wrangler d1 migrations apply yuveganlife-content --local

CREATE TABLE businesses (
  id          INTEGER PRIMARY KEY,           -- permanent ID: never changed, never reused
  slug        TEXT    NOT NULL UNIQUE,       -- page name (Jmix slug rule)
  name        TEXT    NOT NULL,
  fully_vegan INTEGER NOT NULL DEFAULT 0,    -- 0 or 1
  status      TEXT    NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'hidden')),
  updated_at  TEXT    NOT NULL               -- UTC, ISO 8601
);

CREATE TABLE types (
  id      INTEGER PRIMARY KEY,
  name    TEXT NOT NULL,
  section TEXT NOT NULL,                     -- city page section key (animals, veganism, eats …)
  UNIQUE (section, name)
);

-- A business's types, in display order.
CREATE TABLE business_types (
  business_id INTEGER NOT NULL REFERENCES businesses (id),
  type_id     INTEGER NOT NULL REFERENCES types (id),
  sort        INTEGER NOT NULL,
  PRIMARY KEY (business_id, type_id)
);
CREATE INDEX business_types_by_type ON business_types (type_id);

-- Who may use the admin app. The email comes from Cloudflare Access.
CREATE TABLE roles (
  email TEXT PRIMARY KEY,
  role  TEXT NOT NULL CHECK (role IN ('admin', 'editor', 'moderator'))
);

-- Change log (architecture file, 6.6): written in the same batch as every change. Also the audit trail.
CREATE TABLE changes (
  seq        INTEGER PRIMARY KEY AUTOINCREMENT, -- only goes up
  table_name TEXT    NOT NULL,
  item_id    INTEGER NOT NULL,
  change     TEXT    NOT NULL CHECK (change IN ('added', 'edited', 'removed')),
  by_email   TEXT    NOT NULL,
  at         TEXT    NOT NULL                   -- UTC, ISO 8601
);
