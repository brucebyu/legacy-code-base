/**
 * The built page must be the approved sample: same elements, attributes and text.
 * Differences that don't change the page are ignored: line breaks between tags, `attr=""` vs `attr`,
 * `<path/>` vs `<path></path>`, and `&#39;` vs `'`.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createApp } from "../app.tsx";
import { fixtureSource } from "../data/source.ts";
import { VANCOUVER_SAMPLE } from "../paths.ts";

const normalize = (html: string) =>
  html
    .replace(/\r\n/g, "\n")
    .replace(/>\s+</g, "><")
    .replace(/\s+/g, " ")
    .replace(/(\s[\w-]+)=""/g, "$1")
    .replace(/<(path|circle|rect)([^>]*?)\s*\/>/g, "<$1$2></$1>")
    .replace(/\s*\/>/g, ">")
    .replace(/&#39;/g, "'")
    .trim();

/** One link in the sample still points into the sibling "after Review" folder; prod has the page here. */
const KNOWN_SAMPLE_DIFFERENCE = ["../../../../new site design redesign by Claude after Review/orgs/peace.html", "../../../orgs/peace.html"] as const;

function firstDifference(a: string, b: string) {
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return `at ${i}:\n  built:  …${a.slice(Math.max(0, i - 80), i + 120)}\n  sample: …${b.slice(Math.max(0, i - 80), i + 120)}`;
}

test("the built Vancouver page matches the approved sample", async () => {
  const app = createApp({ data: fixtureSource(), mode: "folder" });
  const res = await app.request("/world/canada/british-columbia/vancouver");
  assert.equal(res.status, 200);
  const built = normalize(await res.text());
  const sample = normalize(readFileSync(VANCOUVER_SAMPLE, "utf8").replace(...KNOWN_SAMPLE_DIFFERENCE));
  if (built !== sample) assert.fail(`built page differs from the sample ${firstDifference(built, sample)}`);
});

test("an unknown city is a 404, not an empty page", async () => {
  const app = createApp({ data: fixtureSource(), mode: "folder" });
  const res = await app.request("/world/canada/british-columbia/nowhere");
  assert.equal(res.status, 404);
});
