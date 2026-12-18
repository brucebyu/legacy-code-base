import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";
import { checkAll } from "../../src/blog/check.ts";
import { legacyIdFloor, loadBlog, photoExists, readArticles, readPageRows } from "../../src/blog/content.ts";

const dir = mkdtempSync(join(tmpdir(), "posts-")) + "/";
after(() => rmSync(dir, { recursive: true, force: true }));

test("readArticles reads every .md file and reports the ones it can't read", () => {
  writeFileSync(dir + "good.md", "---\nid: 1\ntitle: Good\ndate: 2024-01-01\ncategory: foundation\nstatus: published\n---\nText");
  writeFileSync(dir + "twin.md", "---\nid: 1\ntitle: Twin\ndate: 2024-01-02\ncategory: foundation\n---\nText");
  writeFileSync(dir + "bad.md", "no header");
  writeFileSync(dir + "notes.txt", "ignored");
  const { articles, problems } = readArticles(dir);
  assert.deepEqual(articles.map((a) => a.slug), ["good", "twin"]);
  assert.deepEqual(Object.keys(problems).sort(), ["(all articles)", "bad.md"]);
  assert.match(problems["(all articles)"]![0]!, /id 1 is used by both good and twin/);
});

test("without the local database: no page rows, and the legacy id floor is the last legacy post", () => {
  const missing = dir + "none.sqlite";
  assert.deepEqual(readPageRows(missing), { rows: { companies: [], stores: [], types: [], categories: [] }, fromDatabase: false });
  assert.equal(legacyIdFloor(missing), 910);
});

test("photoExists looks in each photo folder", () => {
  writeFileSync(dir + "p1-s.webp", "");
  assert.equal(photoExists("p1-s.webp", ["/nowhere/", dir]), true);
  assert.equal(photoExists("p2-s.webp", [dir]), false);
});

test("every article in content/posts can be published: no broken links, no missing photos", () => {
  const blog = loadBlog(false);
  assert.ok(blog.articles.length >= 16, `${blog.articles.length} articles`);
  const { blocking } = checkAll(blog.articles, blog.problems, blog.pages, (f) => photoExists(f));
  assert.deepEqual(blocking, []);
});
