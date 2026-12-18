import assert from "node:assert/strict";
import { test } from "node:test";
import {
  collectionProblems, description, isValidDate, longDate, neighbours, nextId, parseArticle, parseFrontMatter, published, related, type Article,
} from "../../src/blog/article.ts";

const FILE = `---
id: 497
title: "Criteria: Listing Vegan Products"   # quoted because of the colon
date: 2023-07-27
category: foundation
status: published
image: post497
image_alt: Red peppers
image_shape: square
image_position: 62%
---
Body text.
`;

test("parseFrontMatter reads key: value lines, quotes and comments", () => {
  const { fields, body, problems } = parseFrontMatter(FILE);
  assert.equal(fields.title, "Criteria: Listing Vegan Products");
  assert.equal(fields.date, "2023-07-27");
  assert.equal(body, "Body text.\n");
  assert.deepEqual(problems, []);
  assert.deepEqual(parseFrontMatter("no header").problems, ["The file must start with a header between two --- lines"]);
  assert.match(parseFrontMatter("---\nnot a field\ncolour: red\n---\n").problems.join(" | "), /isn't "key: value".*Unknown header field: colour/);
});

test("parseArticle: the file name is the page name; the header is checked", () => {
  const { article, problems } = parseArticle("criteria-for-listing.md", FILE);
  assert.deepEqual(problems, []);
  assert.deepEqual({ ...article!, body: undefined }, {
    id: 497, slug: "criteria-for-listing", title: "Criteria: Listing Vegan Products", date: "2023-07-27", category: "foundation",
    status: "published", image: "post497", imageAlt: "Red peppers", imageCredit: undefined, imageShape: "square", imagePosition: "62%",
    summary: undefined, body: undefined,
  });
});

test("parseArticle lists every problem, and a new article is a draft by default", () => {
  const bad = parseArticle("Bad Name.md", "---\nid: x\ndate: 2023-02-30\ncategory: news\nimage: p1\nimage_shape: round\nimage_position: left\n---\n");
  assert.equal(bad.article, undefined);
  for (const p of [/file name is the page name/, /^id:/, /^title: missing/, /^date:/, /^category: one of/, /^image_shape/, /^image_position/, /^image_alt/]) {
    assert.ok(bad.problems.some((x) => p.test(x)), String(p));
  }
  const draft = parseArticle("new.md", "---\nid: 911\ntitle: New\ndate: 2026-12-18\ncategory: vegan-info\n---\nText");
  assert.equal(draft.article?.status, "draft");
});

test("isValidDate refuses dates that don't exist", () => {
  assert.equal(isValidDate("2024-02-29"), true);
  assert.equal(isValidDate("2023-02-29"), false);
  assert.equal(isValidDate("2023-7-1"), false);
});

const a = (slug: string, date: string, category = "vegan-info", status: Article["status"] = "published", id = slug.length): Article =>
  ({ id, slug, title: slug, date, category, status, imageShape: "wide", body: "" });
const LIST = [a("old", "2023-01-01", "foundation"), a("mid", "2024-01-01"), a("new", "2025-01-01"), a("draft", "2026-01-01", "vegan-info", "draft"), a("other", "2024-06-01", "foundation")];

test("published: newest first, drafts left out", () => {
  assert.deepEqual(published(LIST).map((x) => x.slug), ["new", "other", "mid", "old"]);
});

test("neighbours: the previous (older) and next (newer) published article", () => {
  assert.deepEqual(Object.fromEntries(Object.entries(neighbours(LIST, "mid")).map(([k, v]) => [k, v?.slug])), { previous: "old", next: "other" });
  assert.deepEqual(neighbours(LIST, "draft"), {});
});

test("related: the same category first, then the newest others", () => {
  assert.deepEqual(related(LIST, LIST[0]!).map((x) => x.slug), ["other", "new", "mid"]);
});

test("collectionProblems: an id used twice", () => {
  assert.deepEqual(collectionProblems([a("one", "2024-01-01", "foundation", "published", 7), a("two", "2024-01-01", "foundation", "published", 7)]), ["id 7 is used by both one and two"]);
});

test("nextId: above every article and above the legacy ids", () => {
  assert.equal(nextId([{ id: 497 }, { id: 910 }]), 911);
  assert.equal(nextId([{ id: 497 }], 1200), 1201);
  assert.equal(nextId([]), 1);
});

test("longDate and description", () => {
  assert.equal(longDate("2023-07-27"), "July 27, 2023");
  assert.equal(description({ ...LIST[0]!, summary: "Short." }, "ignored"), "Short.");
  const long = "word ".repeat(60);
  const d = description(LIST[0]!, long);
  assert.ok(d.length <= 158 && d.endsWith("…"), d);
});
