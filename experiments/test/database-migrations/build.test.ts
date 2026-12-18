// Integration: the real dump, through every step, into an in-memory SQLite database.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { before, describe, test } from "node:test";
import type { DatabaseSync } from "node:sqlite";
import { buildDatabase, checkDatabase, migrationFiles, type DatabaseCheck } from "../../database-migrations/src/build.ts";
import { DROPPED_TABLES, targetTables } from "../../database-migrations/src/legacy.ts";
import { parseDump, type DumpTable } from "../../database-migrations/src/mysql-dump.ts";
import { DUMP } from "../../database-migrations/src/paths.ts";
import { convertRows, seedSql } from "../../database-migrations/src/seed.ts";

test("migrationFiles lists the migrations in order", () => {
  const names = migrationFiles().map((m) => m.name);
  assert.deepEqual(names.slice(0, 2), ["0001_legacy_content.sql", "0002_admin.sql"]);
  assert.deepEqual(names, [...names].sort());
});

describe("the real dump", { skip: !existsSync(DUMP) && "the dump isn't here" }, () => {
  let dump: Map<string, DumpTable>;
  let db: DatabaseSync;
  let check: DatabaseCheck;
  const one = <T>(sql: string) => db.prepare(sql).get() as T;

  before(() => {
    dump = parseDump(readFileSync(DUMP, "utf8"));
    const targets = targetTables(dump);
    db = buildDatabase(":memory:", migrationFiles().map((m) => m.sql), seedSql(targets, convertRows(dump, targets)));
    check = checkDatabase(db);
  });

  test("the database is sound: integrity ok, no row points at a missing row", () => {
    assert.equal(check.integrity, "ok");
    assert.deepEqual(check.foreignKeyProblems, []);
  });

  test("every content row is moved", () => {
    for (const t of dump.values()) {
      if (DROPPED_TABLES.has(t.name) || ["countries", "states", "cities"].includes(t.name)) continue;
      assert.equal(check.counts[t.name.toLowerCase()], t.rows.length, t.name);
    }
    assert.ok(check.counts.company! > 1000);
  });

  test("Jmix's own tables are not moved", () => {
    for (const t of ["user_", "databasechangelog", "sec_role_assignment", "ui_setting"]) assert.equal(check.counts[t], undefined, t);
  });

  test("PL-1 trims the place tables: all countries, a few thousand states, a few hundred cities", () => {
    assert.equal(check.counts.countries, 250);
    assert.ok(check.counts.states! < 2500, `${check.counts.states} states`);
    assert.ok(check.counts.cities! < 1000, `${check.counts.cities} cities`);
  });

  test("Vancouver is there, with BC and Canada, a flag and the Chinese and Spanish names", () => {
    const v = one<{ city: string; state: string; country: string; emoji: string; translations: string }>(`
      SELECT c.name AS city, s.name AS state, k.name AS country, k.emoji, k.translations
      FROM cities c JOIN states s ON s.id = c.state_id JOIN countries k ON k.id = c.country_id WHERE c.id = 17145`);
    assert.deepEqual({ ...v }, { city: "Vancouver", state: "British Columbia", country: "Canada", emoji: "🇨🇦", translations: '{"cn":"加拿大","es":"Canadá"}' });
  });

  test("no flag is left broken", () => {
    assert.equal(one<{ n: number }>("SELECT COUNT(*) AS n FROM countries WHERE emoji IS NULL OR emoji LIKE '%?%'").n, 0);
  });

  test("times are UTC ISO text and yes/no values are 0 or 1", () => {
    assert.equal(one<{ n: number }>("SELECT COUNT(*) AS n FROM company WHERE created_date IS NOT NULL AND created_date NOT GLOB '????-??-??T??:??:??*Z'").n, 0);
    assert.deepEqual(db.prepare("SELECT DISTINCT if_vegan_company AS v FROM company ORDER BY v").all().map((r) => (r as { v: number }).v), [0, 1]);
  });

  test("company and store have vegan_end_year, empty for now", () => {
    assert.equal(one<{ n: number }>("SELECT COUNT(*) AS n FROM company WHERE vegan_end_year <> ''").n, 0);
    assert.equal(one<{ n: number }>("SELECT COUNT(*) AS n FROM store WHERE vegan_end_year <> ''").n, 0);
  });

  test("the admin tables exist and start empty", () => {
    assert.equal(check.counts.roles, 0);
    assert.equal(check.counts.changes, 0);
  });
});
