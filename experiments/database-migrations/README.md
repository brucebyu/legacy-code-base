# Content database: migrations and the legacy data move

The content database (D1 in prod, SQLite on this computer) and the one-off move of the legacy Jmix MySQL data into it.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Once |
| `npm run migrate` | Builds `out/yuveganlife-content.sqlite` from the newest dump: every migration, then the legacy data, then local sign-ins. About 2 s. Writes `out/report.md` (rows per table, before and after). Run it again any time for a fresh copy |
| `npm run schema` | Rewrites `migrations/0001_legacy_content.sql` from the dump. Only before 0001 is applied anywhere; after that, changes go in new numbered migrations |
| `npm run verify` | Typecheck and tests (the tests are in `../test/database-migrations/`) |

`out/` is not committed: it holds the real data, contact details included.

## What moves, and what changes

- **Dump:** `legacy-mysql-db-schema-data/sql_scripts/yuvegan-entities-with-cities-v1-6.sql`, plus Liquibase changeset 2026/01/13, which added `vegan_end_year` to company and store after the dump.
- **Content tables:** all 26, every row, every column. Names are lowercased; the typos (`sor_order`, `store_muliti_url_and_short_name_id`) stay, so the Jmix mapping still lines up.
- **Not moved:** Jmix's own tables (users and passwords, roles, screen settings, Liquibase history). Users go to the users database later.
- **Places (rule PL-1, `src/places.ts`):**
  - all 250 countries;
  - the states of the 52 countries that records use: 1,949 of 5,077;
  - cities that a record uses or that have their own sort order: 505 of 150,398.
  - New cities are added in the admin app (Cities screen).
- **Place columns:** only what the site uses, plus `translations`. Countries keep their Chinese (`cn`) and Spanish (`es`) names. States and cities get an empty `translations` column for later.
- **Repairs:** the dump's country flags were all `??` (written through a 3-byte character set). They are rebuilt from the `emojiU` code points (🇨🇦).
- **Types:** INTEGER, TEXT and REAL. Yes/no values are 0 or 1, with a check. Times are UTC text (`2024-03-02T23:31:07Z`); MySQL's DATETIMEs were UTC (`serverTimezone=UTC`).
- **Keys:** unique text columns compare without letter case, as MySQL did. Foreign keys and their delete rules carry over. IDs use AUTOINCREMENT, so a deleted ID is never reused.
- `migrations/0002_admin.sql` adds the admin app's tables: who may sign in (`roles`), and the change log (`changes`).

## Files

```
src/mysql-dump.ts   reads a mysqldump: table definitions and rows
src/legacy.ts       which tables and columns move, and as which SQLite types
src/places.ts       rule PL-1, translations, flags
src/schema-sql.ts   CREATE TABLE statements
src/seed.ts         rows as INSERT statements (each under D1's 100 KB limit, parents first)
src/build.ts        builds and checks a database (integrity, foreign keys, counts)
tools/              make-schema.ts, migrate.ts
```

Loading the same data into a local D1 for `wrangler dev`: `npm run d1:reset` in `../admin`. Running it against prod needs the owner's approval first.
