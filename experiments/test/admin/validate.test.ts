import assert from "node:assert/strict";
import { test } from "node:test";
import { checkRow, checkWrite } from "../../admin/src/api/validate.ts";
import { RESOURCES } from "../../admin/src/shared/schema.ts";

const company = RESOURCES.company!;

test("create: defaults fill missing fields, booleans start as no, required fields are required", () => {
  const { values, errors } = checkWrite(company, { company_name: "Folke" }, "create");
  assert.equal(values.company_status, 10);
  assert.equal(values.sort_order, 100);
  assert.equal(values.notes, "no");
  assert.equal(values.if_vegan_company, 0);
  assert.equal(errors.company_url, "Starts with http:// or https://", "the default 'https://' alone isn't a URL yet");
  assert.equal(errors.location_country_id, "Required");
  assert.equal(errors.belonged_org_cat_id, "Required");
});

test("update: only the fields sent are checked; read-only fields are ignored", () => {
  const { values, errors } = checkWrite(company, { notes: "  hi  ", page_url: "hacked", id: 99, created_by: "x" }, "update");
  assert.deepEqual(values, { notes: "hi" });
  assert.deepEqual(errors, {});
});

test("types, lengths, formats and enum values are checked", () => {
  const { errors } = checkWrite(company, { sort_order: "abc", start_date: "19", company_status: 99, address: "x".repeat(101), if_vegan_company: "maybe", location_country_id: 0 }, "update");
  assert.deepEqual(errors, {
    sort_order: "Expected a whole number",
    start_date: "Four digits, like 2019",
    company_status: "Not one of the choices",
    address: "At most 100 characters (now 101)",
    if_vegan_company: "Expected yes or no",
    location_country_id: "Pick a record",
  });
});

test("values are cleaned: numbers from text, booleans to 0/1, dates to YYYY-MM-DD, empty references to null", () => {
  assert.deepEqual(checkWrite(company, { sort_order: "12", if_woman_owned: true, bought_by_company_id: "" }, "update").values, {
    sort_order: 12, if_woman_owned: 1, bought_by_company_id: null,
  });
  assert.deepEqual(checkWrite(RESOURCES.related_info_url_prod_type!, { publish_date_time: "2024-05-01T07:00:00.000Z" }, "update").values, { publish_date_time: "2024-05-01" });
});

test("create-only fields can be set when adding, not when editing", () => {
  const city = RESOURCES.city!;
  assert.equal(checkWrite(city, { name: "Surrey", state_id: 875, country_id: 39 }, "create").values.name, "Surrey");
  assert.deepEqual(checkWrite(city, { name: "Renamed", sort_order: 5 }, "update").values, { sort_order: 5 });
});

test("checkRow runs the year-order rule only when a year changed", () => {
  const row = { start_date: "2019", vegan_year: "2010" };
  assert.ok(checkRow(company, row, ["vegan_year"]).vegan_year);
  assert.deepEqual(checkRow(company, row, ["notes"]), {}, "an old problem doesn't block other edits");
});
