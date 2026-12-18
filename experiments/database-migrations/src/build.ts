/** Builds a SQLite database from the migrations and a seed, and checks it. */
import { readdirSync, readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

export const MIGRATIONS_DIR = new URL("../migrations/", import.meta.url);

/** The migration files in order: 0001_…, 0002_… (the order D1 applies them in). */
export function migrationFiles(dir: URL = MIGRATIONS_DIR): { name: string; sql: string }[] {
  return readdirSync(dir)
    .filter((f) => /^\d{4}_.*\.sql$/.test(f))
    .sort()
    .map((name) => ({ name, sql: readFileSync(new URL(name, dir), "utf8") }));
}

/** A database at `path` (":memory:" for tests) with every migration applied and, if given, the seed loaded. */
export function buildDatabase(path: string, migrations: string[], seed?: string): DatabaseSync {
  const db = new DatabaseSync(path);
  db.exec("PRAGMA foreign_keys = ON");
  for (const sql of migrations) db.exec(sql);
  if (seed) {
    db.exec("BEGIN");
    try {
      db.exec(seed);
      db.exec("COMMIT");
    } catch (e) {
      db.exec("ROLLBACK");
      throw e;
    }
  }
  return db;
}

export interface DatabaseCheck {
  integrity: string;
  /** Rows whose foreign key points at nothing. */
  foreignKeyProblems: { table: string; rowid: number; parent: string }[];
  counts: Record<string, number>;
}

export function checkDatabase(db: DatabaseSync): DatabaseCheck {
  const integrity = (db.prepare("PRAGMA integrity_check").get() as { integrity_check: string }).integrity_check;
  const foreignKeyProblems = db.prepare("PRAGMA foreign_key_check").all() as unknown as DatabaseCheck["foreignKeyProblems"];
  const tables = db.prepare("SELECT name FROM sqlite_schema WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name").all() as { name: string }[];
  const counts = Object.fromEntries(tables.map(({ name }) => [name, Number((db.prepare(`SELECT COUNT(*) AS n FROM ${name}`).get() as { n: number }).n)]));
  return { integrity, foreignKeyProblems, counts };
}
