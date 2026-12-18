import assert from "node:assert/strict";
import { test } from "node:test";
import { createApp, type Blog } from "../../src/app.tsx";
import type { Article } from "../../src/blog/article.ts";
import { sitePages } from "../../src/blog/site-pages.ts";
import { fixtureSource } from "../../src/data/source.ts";

const art = (over: Partial<Article>): Article => ({
  id: 1, slug: "first", title: "First <Article> & more", date: "2024-02-12", category: "vegan-info", status: "published",
  image: "post836", imageAlt: "A pink blossom", imageCredit: "Burnaby, BC", imageShape: "wide", imagePosition: "62%",
  body: "Intro with [[org:folke]].\n\n## One\n\nText.\n\n## Two\n\nMore.", ...over,
});
const ARTICLES = [
  art({}),
  art({ id: 2, slug: "older", title: "Older", date: "2023-01-01", body: "Old.", image: "post497" }),
  art({ id: 3, slug: "wip", title: "Work in progress", status: "draft", body: "[[org:gone]]" }),
];
const pages = sitePages({ companies: [{ page_url: "folke", name: "Folke" }], stores: [], types: [], categories: [] }, ARTICLES);

function app(mode: "folder" | "site", preview: boolean) {
  const blog = (): Blog => ({ articles: ARTICLES, pages, preview });
  return createApp({ data: fixtureSource(), mode, blog });
}
const get = async (a: ReturnType<typeof app>, path: string) => {
  const res = await a.request(path);
  return { status: res.status, html: await res.text() };
};

test("an article page: title escaped, date, photo with focal point, table of contents, checked link", async () => {
  const { status, html } = await get(app("site", false), "/posts/first");
  assert.equal(status, 200);
  assert.match(html, /<h1 class="po__title" id="page-title">First &lt;Article&gt; &amp; more<\/h1>/);
  assert.match(html, /<time datetime="2024-02-12">February 12, 2024<\/time>/);
  assert.match(html, /<header class="wrap po po--wide" style="--po-pos: 62%">/);
  assert.match(html, /src="\/assets\/img\/posts\/post836-1600.webp"/);
  assert.match(html, /<figcaption class="po__credit">Burnaby, BC<\/figcaption>/);
  assert.match(html, /<a href="#one"><span>One<\/span><\/a>.*<a href="#two"><span>Two<\/span><\/a>/s);
  assert.match(html, /Intro with <a href="\/orgs\/folke">Folke<\/a>/);
  assert.match(html, /<title>First &lt;Article&gt; &amp; more \| Yuveganlife<\/title>/);
});

test("the pager and related articles use published articles only", async () => {
  const { html } = await get(app("site", false), "/posts/first");
  assert.match(html, /Previous article<\/span><span class="pager__title">Older/);
  assert.doesNotMatch(html, /Work in progress/);
});

test("folder links (the build that opens by double-click) are relative", async () => {
  const { html } = await get(app("folder", false), "/posts/first");
  assert.match(html, /href="\.\.\/orgs\/folke\.html"/);
  assert.match(html, /src="\.\.\/assets\/img\/posts\/post836-1600\.webp"/);
});

test("a draft isn't a page in the build, but shows in the preview with what to fix", async () => {
  assert.equal((await get(app("site", false), "/posts/wip")).status, 404);
  const preview = await get(app("site", true), "/posts/wip");
  assert.equal(preview.status, 200);
  assert.match(preview.html, /<strong>Draft:<\/strong>/);
  assert.match(preview.html, /No such page: \[\[org:gone\]\]/);
});

test("a published article without problems shows no preview notes", async () => {
  assert.doesNotMatch((await get(app("site", true), "/posts/first")).html, /Draft:|To fix before publishing/);
});
