// The resource definitions agree with the migrated database and with each other.
import assert from "node:assert/strict";
import { test } from "node:test";
import { idColumn, MENU, referencesTo, RESOURCES, titleOf, writable } from "../../admin/src/shared/schema.ts";
import { testDb } from "./fixture.ts";

const { raw } = testDb();
const columnsOf = (table: string) =>
  new Map((raw.prepare(`PRAGMA table_info(${table})`).all() as { name: string; notnull: number; dflt_value: unknown; pk: number }[]).map((c) => [c.name, c]));

test("every resource's fields are columns of its table", () => {
  for (const [name, r] of Object.entries(RESOURCES)) {
    const cols = columnsOf(r.table);
    assert.ok(cols.size > 0, `${name}: no table ${r.table}`);
    for (const col of Object.keys(r.fields)) assert.ok(cols.has(col), `${name}.${col} is not a column of ${r.table}`);
    assert.ok(cols.has(idColumn(r)), `${name}: id column`);
  }
});

test("lists, forms, searches and titles only name fields (or computed columns)", () => {
  for (const [name, r] of Object.entries(RESOURCES)) {
    for (const col of r.list) assert.ok(col in r.fields || col in (r.computed ?? {}), `${name}.list: ${col}`);
    for (const col of r.form) assert.ok(col in r.fields, `${name}.form: ${col}`);
    for (const col of r.search) assert.equal(r.fields[col]?.kind, "text", `${name}.search: ${col}`);
    assert.ok(r.title in r.fields || r.title === "id", `${name}.title: ${r.title}`);
    for (const col of Object.keys(r.defaults ?? {})) assert.ok(col in r.fields, `${name}.defaults: ${col}`);
  }
});

test("references point at resources; filters and linked tables name real columns", () => {
  for (const [name, r] of Object.entries(RESOURCES)) {
    for (const [col, f] of Object.entries(r.fields)) {
      if (f.kind === "ref") assert.ok(RESOURCES[f.ref!], `${name}.${col} -> ${f.ref}`);
      if (f.kind === "enum") assert.ok(f.enum, `${name}.${col}: enum name`);
      if (f.filterBy) {
        assert.ok(f.filterBy.field in r.fields, `${name}.${col} filterBy field`);
        assert.ok(columnsOf(RESOURCES[f.ref!]!.table).has(f.filterBy.column), `${name}.${col} filterBy column`);
      }
    }
    for (const c of r.children ?? []) {
      const child = RESOURCES[c.resource]!;
      assert.equal(child.fields[c.target]?.kind, "ref", `${name} child ${c.resource}.${c.target}`);
      assert.equal(RESOURCES[child.fields[c.target]!.ref!]!.table, r.table, `${name} child ${c.resource}.${c.target} points here`);
      for (const col of c.columns) assert.ok(col in child.fields, `${name} child column ${c.resource}.${col}`);
    }
    for (const [key, c] of Object.entries(r.computed ?? {})) {
      const child = RESOURCES[c.child]!;
      assert.ok(c.target in child.fields, `${name}.${key} target`);
      if (c.show) assert.equal(child.fields[c.show]?.kind, "ref", `${name}.${key} show`);
    }
    for (const [t, col] of [...(r.onDelete?.cascade ?? []), ...(r.onDelete?.unlink ?? [])]) {
      assert.ok(columnsOf(t).has(col), `${name}.onDelete ${t}.${col}`);
    }
  }
});

test("a new record can always be saved: every NOT NULL column without a default is filled", () => {
  const serverFilled = new Set(["id", "seq", "version", "dtype", "country_code", "state_code"]);
  for (const [name, r] of Object.entries(RESOURCES)) {
    if (!r.canCreate || r.write.length === 0) continue;
    for (const [col, info] of columnsOf(r.table)) {
      if (!info.notnull || info.dflt_value !== null || info.pk) continue;
      const f = r.fields[col];
      const filled = serverFilled.has(col) || f?.kind === "bool" || r.defaults?.[col] !== undefined || (f?.required && writable(f, "create")) || r.slug?.to === col;
      assert.ok(filled, `${name}: ${col} is NOT NULL but nothing fills it on create`);
    }
  }
});

test("the menu lists every resource once, in Jmix's order", () => {
  const items = MENU.filter((m) => m !== "-");
  assert.deepEqual([...items].sort(), Object.keys(RESOURCES).sort());
  assert.equal(new Set(items).size, items.length);
  assert.equal(items[0], "top_level_subject");
});

test("roles: lookups are admin-only, content is admin and editor, the change log admin-only", () => {
  assert.deepEqual(RESOURCES.product_type!.write, ["admin"]);
  assert.deepEqual(RESOURCES.company!.write, ["admin", "editor"]);
  assert.deepEqual(RESOURCES.changes!.read, ["admin"]);
  assert.deepEqual(RESOURCES.country!.write, []);
});

test("referencesTo finds what points at a table, once per column", () => {
  const refs = referencesTo("company").map((x) => `${x.table}.${x.column}`);
  assert.ok(refs.includes("brand.belonged_company_id"));
  assert.ok(refs.includes("company.bought_by_company_id"));
  assert.equal(new Set(refs).size, refs.length);
});

test("titleOf names a record, or falls back to its ID", () => {
  assert.equal(titleOf(RESOURCES.company!, { id: 1, company_name: "Folke" }), "Folke");
  assert.equal(titleOf(RESOURCES.company!, { id: 7, company_name: "" }), "#7");
});
