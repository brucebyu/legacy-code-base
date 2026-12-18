/**
 * The Db seam over Node's built-in SQLite: the local database for prototypes (dev-server.ts) and the tests.
 * Like D1: foreign keys are enforced, and batch() runs in one transaction (all or nothing).
 */
import type { DatabaseSync, SQLInputValue } from "node:sqlite";
import type { BatchResult, Db, Stmt } from "./db.ts";

const returnsRows = (sql: string) => /^\s*(SELECT|WITH|PRAGMA)\b/i.test(sql) || /\bRETURNING\b/i.test(sql);

export function sqliteDb(db: DatabaseSync): Db {
  db.exec("PRAGMA foreign_keys = ON");

  // D1 takes booleans and undefined; node:sqlite doesn't.
  const clean = (values: unknown[]) => values.map((v) => (v === undefined ? null : typeof v === "boolean" ? Number(v) : v)) as SQLInputValue[];

  class SqliteStmt implements Stmt {
    constructor(readonly sql: string, readonly values: SQLInputValue[] = []) {}
    bind(...values: unknown[]) {
      return new SqliteStmt(this.sql, clean(values));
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
    runNow(): BatchResult {
      const stmt = db.prepare(this.sql);
      if (returnsRows(this.sql)) {
        const results = stmt.all(...this.values);
        return { results, meta: { changes: Number((db.prepare("SELECT changes() AS n").get() as { n: number }).n) } };
      }
      return { meta: { changes: Number(stmt.run(...this.values).changes) } };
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
  };
}
