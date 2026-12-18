import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";
import type { TargetTable } from "../../database-migrations/src/legacy.ts";
import { targetTables } from "../../database-migrations/src/legacy.ts";
import { parseDump } from "../../database-migrations/src/mysql-dump.ts";
import { DUMP, SCHEMA_MIGRATION } from "../../database-migrations/src/paths.ts";
import { createTableSql, literal, SCHEMA_HEADER, schemaSql } from "../../database-migrations/src/schema-sql.ts";

const COMPANY: TargetTable = {
  name: "company",
  source: "COMPANY",
  columns: [
    { name: "id", type: "INTEGER", notNull: true, nocase: false, source: "ID", convert: "copy" },
    { name: "company_name", type: "TEXT", notNull: true, nocase: true, source: "COMPANY_NAME", convert: "copy" },
    { name: "if_vegan_company", type: "INTEGER", notNull: true, nocase: false, source: "IF_VEGAN_COMPANY", convert: "bit" },
    { name: "page_url", type: "TEXT", notNull: false, default: "", nocase: false, source: "PAGE_URL", convert: "copy" },
    { name: "bought_by_company_id", type: "INTEGER", notNull: false, nocase: false, source: "B", convert: "copy" },
  ],
  primaryKey: ["id"],
  uniques: [{ name: "u", columns: ["company_name"] }],
  indexes: [{ name: "company__by_buyer", columns: ["bought_by_company_id"] }],
  foreignKeys: [{ columns: ["bought_by_company_id"], refTable: "company", refColumns: ["id"], onDelete: "SET NULL" }],
};

test("createTableSql writes keys, checks, defaults and delete rules", () => {
  assert.equal(
    createTableSql(COMPANY),
    [
      "CREATE TABLE company (",
      "  id INTEGER PRIMARY KEY AUTOINCREMENT,",
      "  company_name TEXT NOT NULL COLLATE NOCASE,",
      "  if_vegan_company INTEGER NOT NULL CHECK (if_vegan_company IN (0, 1)),",
      "  page_url TEXT DEFAULT '',",
      "  bought_by_company_id INTEGER,",
      "  UNIQUE (company_name),",
      "  FOREIGN KEY (bought_by_company_id) REFERENCES company (id) ON DELETE SET NULL",
      ");",
      "CREATE INDEX company__by_buyer ON company (bought_by_company_id);",
    ].join("\n"),
  );
});

test("the SQL runs on SQLite and enforces what it says", () => {
  const db = new DatabaseSync(":memory:");
  db.exec("PRAGMA foreign_keys = ON");
  db.exec(createTableSql(COMPANY));
  db.exec("INSERT INTO company (company_name, if_vegan_company) VALUES ('Folke', 1)");
  assert.throws(() => db.exec("INSERT INTO company (company_name, if_vegan_company) VALUES ('FOLKE', 0)"), /UNIQUE/, "case-insensitive");
  assert.throws(() => db.exec("INSERT INTO company (company_name, if_vegan_company) VALUES ('X', 2)"), /CHECK/);
  assert.throws(() => db.exec("INSERT INTO company (company_name, if_vegan_company, bought_by_company_id) VALUES ('Y', 0, 99)"), /FOREIGN KEY/);
  db.exec("DELETE FROM company WHERE id = 1");
  db.exec("INSERT INTO company (company_name, if_vegan_company) VALUES ('Z', 0)");
  assert.equal((db.prepare("SELECT id FROM company").get() as { id: number }).id, 2, "AUTOINCREMENT never reuses an ID");
});

test("literal quotes text and leaves numbers", () => {
  assert.equal(literal("it's"), "'it''s'");
  assert.equal(literal(10), "10");
});

test("migrations/0001 is what the generator makes from the dump (nobody edited it by hand)", { skip: !existsSync(DUMP) && "the dump isn't here" }, () => {
  const expected = schemaSql(targetTables(parseDump(readFileSync(DUMP, "utf8"))), SCHEMA_HEADER);
  assert.equal(readFileSync(SCHEMA_MIGRATION, "utf8").replace(/\r\n/g, "\n"), expected);
});
