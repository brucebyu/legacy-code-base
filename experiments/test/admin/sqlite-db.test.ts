import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";
import { sqliteDb } from "../../admin/src/api/sqlite-db.ts";

function db() {
  const raw = new DatabaseSync(":memory:");
  const d = sqliteDb(raw);
  raw.exec("CREATE TABLE p (id INTEGER PRIMARY KEY, name TEXT UNIQUE); CREATE TABLE c (id INTEGER PRIMARY KEY, p_id INTEGER REFERENCES p (id))");
  return { raw, d };
}

test("batch returns rows for RETURNING and the changed-row count for each statement", async () => {
  const { d } = db();
  const [ins, upd] = await d.batch([
    d.prepare("INSERT INTO p (name) VALUES (?) RETURNING id").bind("a"),
    d.prepare("UPDATE p SET name = ? WHERE id = ?").bind("b", 99),
  ]);
  assert.deepEqual(ins!.results!.map((r) => ({ ...(r as object) })), [{ id: 1 }]);
  assert.equal(upd!.meta.changes, 0);
});

test("batch is all or nothing", async () => {
  const { d, raw } = db();
  await assert.rejects(d.batch([d.prepare("INSERT INTO p (name) VALUES ('a')"), d.prepare("INSERT INTO p (name) VALUES ('a')")]), /UNIQUE/);
  assert.equal((raw.prepare("SELECT COUNT(*) AS n FROM p").get() as { n: number }).n, 0);
});

test("foreign keys are enforced, as in D1", async () => {
  const { d } = db();
  await assert.rejects(d.prepare("INSERT INTO c (p_id) VALUES (?)").bind(5).run(), /FOREIGN KEY/);
});

test("bind accepts booleans and undefined, as D1 does", async () => {
  const { d } = db();
  await d.prepare("INSERT INTO p (id, name) VALUES (?, ?)").bind(true, undefined).run();
  assert.deepEqual({ ...(await d.prepare("SELECT id, name FROM p").first()) }, { id: 1, name: null });
});
