import assert from "node:assert/strict";
import { test } from "node:test";
import type { Article } from "../../src/blog/article.ts";
import { articleProblems, checkAll, photosOf } from "../../src/blog/check.ts";
import { sitePages } from "../../src/blog/site-pages.ts";

const pages = sitePages({ companies: [{ page_url: "folke", name: "Folke" }], stores: [], types: [], categories: [] }, []);
const article = (over: Partial<Article>): Article => ({
  id: 1, slug: "a", title: "A", date: "2024-01-01", category: "vegan-info", status: "published", imageShape: "wide", image: "post1", imageAlt: "x",
  body: "[[org:folke]] [[org:gone]]\n\n![x](inline.webp)\n\n<figure><img src=\"posts/chart.webp\"></figure>",
  ...over,
});

test("photosOf: the header sizes, the photos in the text and in HTML blocks", () => {
  assert.deepEqual(photosOf(article({})), ["post1-1600.webp", "post1-900.webp", "post1-s.webp", "inline.webp", "chart.webp"]);
  assert.deepEqual(photosOf(article({ image: undefined, body: "![x](https://elsewhere.org/a.webp)" })), []);
});

test("articleProblems: broken site links and missing photos", () => {
  const have = new Set(["post1-1600.webp", "post1-900.webp", "post1-s.webp", "chart.webp"]);
  assert.deepEqual(articleProblems(article({}), pages, (f) => have.has(f)), [
    "No such page: [[org:gone]]",
    "Photo not found: inline.webp (put it in content/posts/images/)",
  ]);
});

test("checkAll: problems in published articles and unreadable files block; drafts only warn", () => {
  const r = checkAll([article({ slug: "live" }), article({ slug: "wip", status: "draft" })], { "broken.md": ["date: YYYY-MM-DD ()"] }, pages, () => true);
  assert.deepEqual(r.blocking, ["broken.md: date: YYYY-MM-DD ()", "live.md: No such page: [[org:gone]]"]);
  assert.deepEqual(r.warnings, ["wip.md (draft): No such page: [[org:gone]]"]);
});
