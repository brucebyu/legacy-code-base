// Integration: the API over a real (in-memory) SQLite database built from the migrations.
import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { EDITOR, HELPER, NOW, OWNER, setup } from "./fixture.ts";

const COMPANY = { company_name: "Kind Café & Bakery", company_url: "https://kind.example", location_country_id: 39, belonged_org_cat_id: 1 };

describe("sign-in and roles", () => {
  test("no sign-in is 401; an account without a role is 403", async () => {
    const { call } = setup();
    assert.equal((await call("GET", "/api/company", { as: null })).status, 401);
    const stranger = await call("GET", "/api/company", { as: "someone@example.com" });
    assert.equal(stranger.status, 403);
    assert.equal(stranger.json.error, "No role for this account");
  });

  test("/api/me says who you are", async () => {
    const { call } = setup();
    assert.deepEqual((await call("GET", "/api/me", { as: EDITOR })).json, { email: EDITOR, role: "editor" });
  });

  test("a moderator can look but not change; an editor can't change lookups; only admins see the change log", async () => {
    const { call } = setup();
    assert.equal((await call("GET", "/api/company", { as: HELPER })).status, 200);
    assert.equal((await call("PUT", "/api/company/1", { as: HELPER, body: { data: { notes: "x" } } })).status, 403);
    assert.equal((await call("POST", "/api/product_type", { as: EDITOR, body: { product_type_name: "X", belonged_product_category: 10 } })).status, 403);
    assert.equal((await call("PUT", "/api/company/1", { as: EDITOR, body: { data: { notes: "x" } } })).status, 200);
    assert.equal((await call("GET", "/api/changes", { as: EDITOR })).status, 403);
    assert.equal((await call("GET", "/api/changes", { as: OWNER })).status, 200);
    assert.equal((await call("POST", "/api/tools/page-info", { as: HELPER, body: { url: "https://x.org" } })).status, 403);
  });

  test("unknown lists are 404; read-only lists refuse writes", async () => {
    const { call } = setup();
    assert.equal((await call("GET", "/api/users")).status, 404);
    assert.equal((await call("POST", "/api/country", { body: { name: "Atlantis" } })).status, 403);
  });
});

describe("browse", () => {
  test("search, a contains-filter, a reference filter, sort and paging", async () => {
    const { call, q } = setup();
    const r = await call("GET", `/api/company?${q({ filter: { q: "folk" }, sort: ["company_name", "ASC"], range: [0, 9] })}`);
    assert.equal(r.status, 200);
    assert.deepEqual(r.json.data.map((c: { company_name: string }) => c.company_name), ["Folke"]);
    assert.equal(r.json.total, 1);
    const like = await call("GET", `/api/company?${q({ filter: { company_url_like: "bigfood" } })}`);
    assert.deepEqual(like.json.data.map((c: { id: number }) => c.id), [2]);
    const byCountry = await call("GET", `/api/state?${q({ filter: { country_id: 39 }, sort: ["name", "ASC"] })}`);
    assert.deepEqual(byCountry.json.data.map((s: { name: string }) => s.name), ["British Columbia", "Ontario"]);
    const page2 = await call("GET", `/api/company?${q({ sort: ["id", "ASC"], range: [1, 1] })}`);
    assert.deepEqual([page2.json.total, page2.json.data[0].id], [2, 2]);
  });

  test("booleans come back as true/false and filter as such", async () => {
    const { call, q } = setup();
    const r = await call("GET", `/api/company?${q({ filter: { if_vegan_company: true } })}`);
    assert.deepEqual(r.json.data.map((c: { id: number; if_vegan_company: boolean }) => [c.id, c.if_vegan_company]), [[1, true]]);
  });

  test("computed columns list linked rows by name (Jmix's collection columns)", async () => {
    const { call } = setup();
    const r = await call("GET", "/api/company/1");
    assert.equal(r.json.product_features, "Organic, Fair trade");
  });

  test("a virtual filter: only service product types (CompanyProductTypeEdit)", async () => {
    const { call, q } = setup();
    const r = await call("GET", `/api/product_type?${q({ filter: { subject_id: 5 } })}`);
    assert.deepEqual(r.json.data.map((t: { product_type_name: string }) => t.product_type_name), ["Dietitians"]);
  });

  test("links of one kind only: related_info_url is split by dtype", async () => {
    const { call } = setup();
    const types = await call("GET", "/api/related_info_url_prod_type");
    assert.deepEqual(types.json.data.map((l: { id: number }) => l.id), [1]);
    assert.equal((await call("GET", "/api/related_info_url_prod_type/2")).status, 404, "a feature link isn't a type link");
  });

  test("sort, filter and search can't be used to slip in SQL", async () => {
    const { call, q } = setup();
    assert.equal((await call("GET", `/api/company?${q({ sort: ["company_name; DROP TABLE company", "ASC"] })}`)).status, 400);
    assert.equal((await call("GET", `/api/company?${q({ filter: { "1=1 OR company_name": "x" } })}`)).status, 400);
    const r = await call("GET", `/api/company?${q({ filter: { q: "' OR '1'='1" } })}`);
    assert.equal(r.json.total, 0);
  });
});

describe("add", () => {
  test("a new company gets Jmix's defaults, its page name, audit columns and a change-log row", async () => {
    const { call, one } = setup();
    const r = await call("POST", "/api/company", { as: EDITOR, body: COMPANY });
    assert.equal(r.status, 201);
    assert.equal(r.json.page_url, "kind-cafe-and-bakery");
    assert.equal(r.json.company_status, 10);
    assert.equal(r.json.sort_order, 100);
    assert.equal(r.json.notes, "no");
    assert.equal(r.json.if_vegan_company, false);
    assert.deepEqual([r.json.created_by, r.json.created_date], [EDITOR, NOW]);
    const log = one<{ table_name: string; item_id: number; change: string; by_email: string }>("SELECT table_name, item_id, change, by_email FROM changes");
    assert.deepEqual({ ...log }, { table_name: "company", item_id: r.json.id, change: "added", by_email: EDITOR });
  });

  test("bad values are refused with a message per field", async () => {
    const { call } = setup();
    const r = await call("POST", "/api/company", { body: { company_name: "", company_url: "kind.example", start_date: "2019", vegan_year: "2001" } });
    assert.equal(r.status, 400);
    assert.deepEqual(Object.keys(r.json.errors).sort(), ["belonged_org_cat_id", "company_name", "company_url", "location_country_id"]);
  });

  test("the year order is checked (CompanyEdit)", async () => {
    const { call } = setup();
    const r = await call("POST", "/api/company", { body: { ...COMPANY, start_date: "2019", vegan_year: "2001" } });
    assert.equal(r.status, 400);
    assert.match(r.json.errors.vegan_year, /before the start year/);
  });

  test("a duplicate name is refused (MySQL's unique key, without letter case)", async () => {
    const { call } = setup();
    const r = await call("POST", "/api/company", { body: { ...COMPANY, company_name: "FOLKE" } });
    assert.equal(r.status, 409);
  });

  test("a link gets its dtype and the right belonged column", async () => {
    const { call, one } = setup();
    const r = await call("POST", "/api/related_info_url_prod_cat", { body: { belonged_prod_cate_id: 10, name: "Milk guide", url: "https://x.org/milk", page_sub_title_id: 1, related_info_url_type_id: 1 } });
    assert.equal(r.status, 201);
    assert.equal(r.json.sor_order, 1000, "RelatedInfoUrlProdCatEdit's default");
    assert.equal(one<{ dtype: string }>(`SELECT dtype FROM related_info_url WHERE id = ${r.json.id}`).dtype, "RelatedInfoUrlProdCat");
  });

  test("a new city takes its codes from its province and country, which must match", async () => {
    const { call } = setup();
    const ok = await call("POST", "/api/city", { body: { name: "Surrey", state_id: 875, country_id: 39 } });
    assert.equal(ok.status, 201);
    assert.deepEqual([ok.json.state_code, ok.json.country_code, ok.json.sort_order], ["BC", "CA", 1000]);
    const bad = await call("POST", "/api/city", { body: { name: "Seattle", state_id: 1462, country_id: 39 } });
    assert.equal(bad.status, 400);
    assert.match(bad.json.errors.state_id, /another country/);
  });

  test("a product whose type's category has groups needs a group type (ProductEdit)", async () => {
    const { call } = setup();
    const r = await call("POST", "/api/product", { body: { product_name: "Oat Light", belonged_brand_id: 1, belonged_product_type_id: 100 } });
    assert.equal(r.status, 400);
    assert.ok(r.json.errors.prod_cat_group_type_id);
    const ok = await call("POST", "/api/product", { body: { product_name: "Dietitian session", belonged_brand_id: 1, belonged_product_type_id: 200 } });
    assert.equal(ok.status, 201, "no group for health services, so none needed");
  });
});

describe("edit", () => {
  test("only the changed fields are written; the change log keeps old and new", async () => {
    const { call, one } = setup();
    const r = await call("PUT", "/api/company/1", { as: EDITOR, body: { data: { notes: "Great oat milk" } } });
    assert.equal(r.status, 200);
    assert.equal(r.json.notes, "Great oat milk");
    assert.equal(r.json.last_modified_by, EDITOR);
    const log = one<{ change: string; detail: string }>("SELECT change, detail FROM changes");
    assert.deepEqual({ ...log }, { change: "edited", detail: JSON.stringify({ notes: ["no", "Great oat milk"] }) });
  });

  test("the page name follows a new name; read-only fields can't be written", async () => {
    const { call } = setup();
    const r = await call("PUT", "/api/company/1", { body: { data: { company_name: "Folke Plant Kitchen", page_url: "nope", created_by: "x" } } });
    assert.equal(r.json.page_url, "folke-plant-kitchen");
    assert.equal(r.json.created_by, "admin");
  });

  test("Jmix's optimistic lock: an edit based on an old version is refused, and nothing is logged", async () => {
    const { call, one } = setup();
    const fresh = await call("PUT", "/api/brand/1", { body: { version: 3, data: { notes: "first" } } });
    assert.equal(fresh.json.version, 4);
    const stale = await call("PUT", "/api/brand/1", { as: EDITOR, body: { version: 3, data: { notes: "second" } } });
    assert.equal(stale.status, 409);
    assert.match(stale.json.error, /Someone else changed this record/);
    assert.equal(one<{ notes: string }>("SELECT notes FROM brand WHERE id = 1").notes, "first");
    assert.equal(one<{ n: number }>("SELECT COUNT(*) AS n FROM changes").n, 1);
  });

  test("an edit that changes nothing writes nothing", async () => {
    const { call, one } = setup();
    await call("PUT", "/api/company/1", { body: { data: { notes: "no" } } });
    assert.equal(one<{ n: number }>("SELECT COUNT(*) AS n FROM changes").n, 0);
  });

  test("bulk: set the status of many companies in one batch; an unknown ID changes nothing", async () => {
    const { call, all } = setup();
    const r = await call("PATCH", "/api/company", { body: { ids: [1, 2], data: { company_status: 40 } } });
    assert.deepEqual(r.json, { data: [1, 2] });
    assert.deepEqual(all("SELECT company_status FROM company ORDER BY id").map((x) => x.company_status), [40, 40]);
    const bad = await call("PATCH", "/api/company", { body: { ids: [1, 999], data: { company_status: 10 } } });
    assert.equal(bad.status, 404);
    assert.deepEqual(all("SELECT company_status FROM company ORDER BY id").map((x) => x.company_status), [40, 40]);
    assert.equal((await call("PATCH", "/api/company", { body: { ids: [1, 2], data: { company_name: "Same" } } })).status, 400, "names can't be bulk-changed");
  });
});

describe("remove", () => {
  test("a record still in use can't be removed, and the message says by what", async () => {
    const { call } = setup();
    const r = await call("DELETE", "/api/company/1");
    assert.equal(r.status, 409);
    assert.match(r.json.error, /"Folke" is still used by 1 in Brands/);
  });

  test("Jmix's delete rules: a company's feature rows go with it; the log keeps the whole row", async () => {
    const { call, one } = setup();
    await call("PUT", "/api/brand/1", { body: { data: { belonged_company_id: 2 } } });
    const r = await call("DELETE", "/api/company/1");
    assert.equal(r.status, 200);
    assert.equal(one<{ n: number }>("SELECT COUNT(*) AS n FROM company_product_feature").n, 0);
    const log = one<{ detail: string }>("SELECT detail FROM changes WHERE change = 'removed'");
    assert.equal(JSON.parse(log.detail).company_name, "Folke");
  });

  test("removing a subject unlinks its categories instead of deleting them", async () => {
    const { call, one } = setup();
    assert.equal((await call("DELETE", "/api/top_level_subject/5")).status, 200);
    assert.equal(one<{ s: number | null }>("SELECT belonged_subject_id AS s FROM product_category WHERE id = 20").s, null);
  });

  test("bulk remove is all or nothing", async () => {
    const { call, one } = setup();
    const r = await call("DELETE", `/api/company_product_feature?ids=${encodeURIComponent(JSON.stringify([1, 999]))}`);
    assert.equal(r.status, 404);
    assert.equal(one<{ n: number }>("SELECT COUNT(*) AS n FROM company_product_feature").n, 2);
    assert.equal((await call("DELETE", `/api/company_product_feature?ids=${encodeURIComponent(JSON.stringify([1, 2]))}`)).status, 200);
    assert.equal(one<{ n: number }>("SELECT COUNT(*) AS n FROM company_product_feature").n, 0);
  });
});

describe("tools", () => {
  test("page-info reads a company's home page through the given fetcher", async () => {
    const { call } = setup({ fetcher: async () => new Response('<title>Kind Café</title><a href="https://facebook.com/kind">f</a>') });
    const r = await call("POST", "/api/tools/page-info", { as: EDITOR, body: { url: "https://kind.example" } });
    assert.deepEqual(r.json, { title: "Kind Café", socials: ["https://facebook.com/kind"] });
  });
});
