import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createApi } from "../api/app.ts";
import { trialDb } from "./sqlite-d1.ts";

const NOW = "2026-12-17T12:00:00.000Z";
const OWNER = "owner@localhost"; // admin
const EDITOR = "editor@localhost";
const HELPER = "helper@localhost"; // moderator

function setup() {
  const db = trialDb();
  const api = createApi({ db, now: () => NOW });
  const call = async (method: string, path: string, opts: { as?: string | null; body?: unknown } = {}) => {
    const headers: Record<string, string> = {};
    if (opts.as !== null) headers["Cf-Access-Authenticated-User-Email"] = opts.as ?? OWNER;
    if (opts.body !== undefined) headers["Content-Type"] = "application/json";
    const res = await api.request(path, { method, headers, body: opts.body === undefined ? undefined : JSON.stringify(opts.body) });
    return { status: res.status, json: (await res.json()) as any };
  };
  const q = (o: Record<string, unknown>) => new URLSearchParams(Object.entries(o).map(([k, v]) => [k, JSON.stringify(v)])).toString();
  const findId = async (slug: string) => (await call("GET", `/api/businesses?${q({ filter: { slug } })}`)).json.data[0].id as number;
  const typeId = async (name: string) => (await call("GET", `/api/types?${q({ filter: { name } })}`)).json.data[0].id as number;
  return { db, call, q, findId, typeId };
}

// Facts from the approved Vancouver sample, independent of the API.
const sample = JSON.parse(readFileSync(new URL("../../../src/data/vancouver.json", import.meta.url), "utf8")) as {
  rows: { slug: string; name: string; type: string }[];
  events: { slug: string }[];
};

test("lists businesses with search, sort and paging", async () => {
  const { call, q } = setup();
  const all = await call("GET", `/api/businesses?${q({ range: [0, 9] })}`);
  assert.equal(all.status, 200);
  assert.equal(all.json.total, 122, "one business per page name, as BR-1 counts them");
  assert.equal(all.json.data.length, 10);

  const juice = await call("GET", `/api/businesses?${q({ filter: { q: "juice" }, sort: ["name", "ASC"], range: [0, 49] })}`);
  const expected = new Set(sample.rows.filter((r) => /juice/i.test(r.name)).map((r) => r.slug)).size;
  assert.equal(juice.json.total, expected);
  const names = juice.json.data.map((b: { name: string }) => b.name);
  assert.deepEqual(names, [...names].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)));
});

test("a business comes with its linked types; a type lists its businesses", async () => {
  const { call, q, findId, typeId } = setup();
  const ea = await call("GET", `/api/businesses/${await findId("eternal-abundance")}`);
  assert.equal(ea.json.type_ids.length, 2, "Eternal Abundance: cafe and grocery store");
  assert.equal(ea.json.fully_vegan, false);

  const bakeries = await call("GET", `/api/businesses?${q({ filter: { type_ids: await typeId("Vegan bakeries") }, range: [0, 49] })}`);
  assert.equal(bakeries.json.total, sample.rows.filter((r) => r.type === "Vegan bakeries").length);
});

test("editing saves fields and linked types together, and logs who did it", async () => {
  const { db, call, findId, typeId } = setup();
  const id = await findId("folke");
  const types = [await typeId("Vegan restaurants"), await typeId("Vegan catering")];
  const res = await call("PUT", `/api/businesses/${id}`, { as: EDITOR, body: { name: "Folke Restaurant", type_ids: types } });
  assert.equal(res.status, 200);
  assert.equal(res.json.name, "Folke Restaurant");
  assert.deepEqual(res.json.type_ids, types);
  assert.equal(res.json.updated_at, NOW);
  assert.equal(db.count(`SELECT COUNT(*) AS n FROM changes WHERE item_id = ${id} AND change = 'edited' AND by_email = '${EDITOR}' AND at = '${NOW}'`), 1);
});

test("fields a client may not write are ignored", async () => {
  const { call, findId } = setup();
  const id = await findId("folke");
  const res = await call("PUT", `/api/businesses/${id}`, { body: { id: 9999, updated_at: "1999-01-01", name: "Folke" } });
  assert.equal(res.json.id, id);
  assert.equal(res.json.updated_at, NOW);
});

test("bad data is refused with the reason, and nothing is written", async () => {
  const { db, call, findId } = setup();
  const id = await findId("folke");
  const before = db.count("SELECT COUNT(*) AS n FROM changes");
  const empty = await call("PUT", `/api/businesses/${id}`, { body: { name: "  " } });
  assert.equal(empty.status, 400);
  assert.deepEqual(empty.json.details.map((d: { field: string }) => d.field), ["name"]);
  const slug = await call("PUT", `/api/businesses/${id}`, { body: { slug: "Folke Restaurant!" } });
  assert.equal(slug.status, 400);
  const status = await call("PUT", `/api/businesses/${id}`, { body: { status: "deleted" } });
  assert.equal(status.status, 400);
  assert.equal(db.count("SELECT COUNT(*) AS n FROM changes"), before);
});

test("an unknown linked type undoes the whole edit (one batch: all or nothing)", async () => {
  const { db, call, findId } = setup();
  const id = await findId("eternal-abundance");
  const before = await call("GET", `/api/businesses/${id}`);
  const res = await call("PUT", `/api/businesses/${id}`, { body: { name: "Changed", type_ids: [99999] } });
  assert.equal(res.status, 400);
  assert.equal(res.json.error, "A linked record doesn't exist");
  const after = await call("GET", `/api/businesses/${id}`);
  assert.deepEqual(after.json, before.json, "name and types unchanged");
  assert.equal(db.count("SELECT COUNT(*) AS n FROM changes"), 0);
});

test("a page name already used by another business is refused", async () => {
  const { call, findId } = setup();
  const res = await call("PUT", `/api/businesses/${await findId("folke")}`, { body: { slug: "chickpea" } });
  assert.equal(res.status, 409);
});

test("bulk Hide changes every ticked row in one batch and logs each", async () => {
  const { db, call, q } = setup();
  const res = await call("PATCH", "/api/businesses", { body: { ids: [1, 2, 3], data: { status: "hidden" } } });
  assert.equal(res.status, 200);
  assert.deepEqual(res.json.data, [1, 2, 3]);
  const hidden = await call("GET", `/api/businesses?${q({ filter: { status: "hidden" } })}`);
  assert.equal(hidden.json.total, 3);
  assert.equal(db.count("SELECT COUNT(*) AS n FROM changes WHERE change = 'edited'"), 3);
});

test("bulk update with an unknown ID changes nothing", async () => {
  const { db, call, q } = setup();
  const res = await call("PATCH", "/api/businesses", { body: { ids: [1, 99999], data: { status: "hidden" } } });
  assert.equal(res.status, 404);
  const hidden = await call("GET", `/api/businesses?${q({ filter: { status: "hidden" } })}`);
  assert.equal(hidden.json.total, 0);
  assert.equal(db.count("SELECT COUNT(*) AS n FROM changes"), 0);
});

test("every route checks who is asking and what their role allows", async () => {
  const { call, findId } = setup();
  const id = await findId("folke");
  assert.equal((await call("GET", "/api/businesses", { as: null })).status, 401, "not signed in");
  assert.equal((await call("GET", "/api/businesses", { as: "stranger@example.com" })).status, 403, "no role");
  assert.equal((await call("GET", "/api/businesses", { as: HELPER })).status, 200, "moderator can read");
  assert.equal((await call("PUT", `/api/businesses/${id}`, { as: HELPER, body: { name: "X" } })).status, 403, "moderator can't edit");
  assert.equal((await call("PUT", "/api/types/1", { as: EDITOR, body: { name: "X" } })).status, 403, "editor can't edit types");
  assert.equal((await call("GET", "/api/changes", { as: EDITOR })).status, 403, "only admins see the change log");
  assert.equal((await call("GET", "/api/changes", { as: OWNER })).status, 200);
  assert.equal((await call("PUT", "/api/changes/1", { as: OWNER, body: {} })).status, 403, "the change log can't be written");
});

test("only names from the table list reach the SQL", async () => {
  const { db, call, q } = setup();
  assert.equal((await call("GET", "/api/users")).status, 404, "unknown table");
  assert.equal((await call("GET", `/api/businesses?${q({ sort: ["name; DROP TABLE businesses", "ASC"] })}`)).status, 400);
  assert.equal((await call("GET", `/api/businesses?${q({ filter: { "1=1 OR name": "x" } })}`)).status, 400);
  const quote = await call("GET", `/api/businesses?${q({ filter: { q: "' OR '1'='1" } })}`);
  assert.equal(quote.json.total, 0, "search text is a value, not SQL");
  assert.equal(db.count("SELECT COUNT(*) AS n FROM businesses"), 122);
});
