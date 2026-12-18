/**
 * The test adapter for the Db seam: Node's built-in SQLite behaving like D1 for what the API uses.
 * Like D1: foreign keys are enforced, and batch() runs in one transaction (all or nothing).
 */
import { readFileSync } from "node:fs";
import { DatabaseSync, type SQLInputValue } from "node:sqlite";
import type { Db, Stmt } from "../api/db.ts";

export interface TestDb extends Db {
  exec(sql: string): void;
  count(sql: string): number;
}

export function sqliteD1(): TestDb {
  const db = new DatabaseSync(":memory:");
  db.exec("PRAGMA foreign_keys = ON");

  class SqliteStmt implements Stmt {
    constructor(readonly sql: string, readonly values: SQLInputValue[] = []) {}
    bind(...values: unknown[]) {
      return new SqliteStmt(this.sql, values as SQLInputValue[]);
    }
    async all<T>() {
      return { results: db.prepare(this.sql).all(...this.values) as T[] };
    }
    async first<T>() {
      return (db.prepare(this.sql).get(...this.values) as T | undefined) ?? null;
    }
    async run() {
      return this.runNow();
    }
    runNow() {
      return db.prepare(this.sql).run(...this.values);
    }
  }

  return {
    prepare: (sql) => new SqliteStmt(sql),
    async batch(stmts) {
      db.exec("BEGIN");
      try {
        const out = stmts.map((s) => (s as SqliteStmt).runNow());
        db.exec("COMMIT");
        return out;
      } catch (e) {
        db.exec("ROLLBACK");
        throw e;
      }
    },
    exec: (sql) => db.exec(sql),
    count: (sql) => Number((db.prepare(sql).get() as { n: number }).n),
  };
}

/** A fresh database with the trial schema and the Vancouver data. */
export function trialDb(): TestDb {
  const db = sqliteD1();
  db.exec(readFileSync(new URL("../../migrations/0001_content_schema.sql", import.meta.url), "utf8"));
  db.exec(readFileSync(new URL("../../seed/vancouver.sql", import.meta.url), "utf8"));
  return db;
}
