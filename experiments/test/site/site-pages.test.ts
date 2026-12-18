import assert from "node:assert/strict";
import { test } from "node:test";
import type { Article } from "../../src/blog/article.ts";
import { sitePages, type PageRows } from "../../src/blog/site-pages.ts";

const ROWS: PageRows = {
  companies: [{ page_url: "folke", name: "Folke" }],
  stores: [{ page_url: "etsy", name: "Etsy" }],
  types: [
    { page_url: "oat-milk", name: "Oat milk", subject: 1 },
    { page_url: "vegan-recipes", name: "Vegan recipes", subject: 3 },
    { page_url: "dietitians", name: "Dietitians", subject: 5 },
  ],
  categories: [{ page_url: "milks", name: "Milks", subject: 1 }, { page_url: "health", name: "Health", subject: 5 }],
};
const ARTICLES = [{ slug: "fall-updates-are-here", title: "Fall Updates are Here!" } as Article];

test("each kind of page has its own address, from the database rows", () => {
  const pages = sitePages(ROWS, ARTICLES);
  const find = (kind: string, name: string) => pages.find({ kind, name });
  assert.deepEqual(find("org", "folke"), { path: "/orgs/folke", title: "Folke" });
  assert.deepEqual(find("store", "etsy"), { path: "/stores/etsy", title: "Etsy" });
  assert.deepEqual(find("product-type", "oat-milk"), { path: "/product-types/oat-milk", title: "Oat milk" });
  assert.deepEqual(find("resource", "vegan-recipes"), { path: "/resources/vegan-recipes", title: "Vegan recipes" });
  assert.deepEqual(find("service", "dietitians"), { path: "/services/dietitians", title: "Dietitians" });
  assert.deepEqual(find("product-cat", "milks"), { path: "/product-cats/milks", title: "Milks" });
  assert.deepEqual(find("service-cat", "health"), { path: "/service-cats/health", title: "Health" });
  assert.deepEqual(find("post", "fall-updates-are-here"), { path: "/posts/fall-updates-are-here", title: "Fall Updates are Here!" });
  assert.deepEqual(find("post-cat", "vegan-info"), { path: "/post-cats/vegan-info", title: "Vegan Info" });
});

test("a page of the wrong kind, an unknown page or an unknown kind isn't found", () => {
  const pages = sitePages(ROWS, ARTICLES);
  assert.equal(pages.find({ kind: "product-type", name: "dietitians" }), undefined, "a service type isn't a product type");
  assert.equal(pages.find({ kind: "org", name: "nobody" }), undefined);
  assert.equal(pages.find({ kind: "planet", name: "mars" }), undefined);
});

test("without the database, company and type links are trusted; article links are still checked", () => {
  const empty: PageRows = { companies: [], stores: [], types: [], categories: [] };
  const pages = sitePages(empty, ARTICLES, false);
  assert.deepEqual(pages.find({ kind: "org", name: "folke" }), { path: "/orgs/folke", title: "folke" });
  assert.equal(pages.find({ kind: "post", name: "no-such-article" }), undefined);
});
