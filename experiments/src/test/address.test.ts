import assert from "node:assert/strict";
import { test } from "node:test";
import { canonical, href, page, slug } from "../site/address.ts";

test("slug copies the Jmix page-name rule, double hyphens included", () => {
  // Every expected value is a page that exists on prod (legacy-static-web-site/).
  const prod: [string, string][] = [
    ["Long Live Mac + Cheeze", "long-live-mac--cheeze"],
    ["Copper Branch - Rue de Rennes", "copper-branch---rue-de-rennes"],
    ["Dough & Co", "dough-and-co"],
    ["Kula's Kitchen", "kulas-kitchen"],
    ["ISKOVYCH.COM", "iskovychcom"],
    ["brEAThe Kitchen", "breathe-kitchen"],
    ["The Juice Truck, Cambie", "the-juice-truck-cambie"],
    ["British Columbia", "british-columbia"],
  ];
  for (const [name, expected] of prod) assert.equal(slug(name), expected, name);
});

test("slug drops accents rather than letters", () => {
  assert.equal(slug("Café Crème"), "cafe-creme");
  assert.equal(slug("Québec"), "quebec");
});

test("folder links are relative with .html, so pages open by double-click", () => {
  const from = page.city("Canada", "British Columbia", "Vancouver");
  assert.equal(href(from, page.org("folke"), "folder"), "../../../orgs/folke.html");
  assert.equal(href(from, page.home(), "folder"), "../../../index.html");
  assert.equal(href(from, page.top("world"), "folder", "main-list"), "../../../world.html#main-list");
  assert.equal(href(page.top("food"), page.top("world"), "folder"), "world.html");
});

test("site links are clean root addresses, as on prod", () => {
  const from = page.city("Canada", "British Columbia", "Vancouver");
  assert.equal(href(from, page.org("folke"), "site"), "/orgs/folke");
  assert.equal(href(from, page.home(), "site"), "/");
  assert.equal(canonical(from), "https://yuveganlife.com/world/canada/british-columbia/vancouver");
});
