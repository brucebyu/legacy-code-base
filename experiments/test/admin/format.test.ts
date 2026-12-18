import assert from "node:assert/strict";
import { test } from "node:test";
import { bcTime, enumName } from "../../admin/src/shared/format.ts";
import { RESOURCES } from "../../admin/src/shared/schema.ts";

// BC's clock follows the time-zone database (America/Vancouver), so these dates are ones whose offset
// is settled: summer time in July 2026, standard time in January 2026.
test("bcTime shows UTC times in BC local time, summer and winter", () => {
  assert.equal(bcTime("2026-07-01T19:30:00Z"), "2026-07-01, 12:30");
  assert.equal(bcTime("2026-01-15T20:00:00Z"), "2026-01-15, 12:00");
  assert.equal(bcTime(""), "");
  assert.equal(bcTime(null), "");
  assert.equal(bcTime("not a time"), "not a time");
});

test("enumName gives the label for a stored number", () => {
  const status = RESOURCES.company!.fields.company_status!;
  assert.equal(enumName(status, 10), "Active");
  assert.equal(enumName(status, 40), "Do not show");
  assert.equal(enumName(status, 77), "77");
  assert.equal(enumName(status, null), "");
});
