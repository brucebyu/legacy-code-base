import assert from "node:assert/strict";
import { test } from "node:test";
import {
  changedFields, formatProblem, hostOf, isSocialUrl, notesForNotesUrl, parsePageInfo, sellUrlDomain, slug, statusForClosedYear, yearOrderProblems,
} from "../../admin/src/shared/rules.ts";
import { slug as siteSlug } from "../../src/site/address.ts";

test("slug follows the Jmix page-name rule, double hyphens included", () => {
  assert.equal(slug("Copper Branch - Rue de Rennes"), "copper-branch---rue-de-rennes");
  assert.equal(slug("Ben & Jerry's"), "ben-and-jerrys");
  assert.equal(slug("  Café Crêpe  "), "cafe-crepe");
  assert.equal(slug("素食 Vegan"), "vegan");
});

test("slug is the same function as the site build's", () => {
  for (const name of ["Copper Branch - Rue de Rennes", "Long Live Mac & Cheeze", "Ēternal Abundance", "A  B", "100% Oat!"]) {
    assert.equal(slug(name), siteSlug(name), name);
  }
});

test("formatProblem checks years, URLs, site paths and emails; empty is fine", () => {
  assert.equal(formatProblem("year", "2019"), null);
  assert.match(formatProblem("year", "19") ?? "", /Four digits/);
  assert.equal(formatProblem("url", "https://folke.ca"), null);
  assert.match(formatProblem("url", "folke.ca") ?? "", /http/);
  assert.equal(formatProblem("urlOrPath", "/services/dietitians"), null);
  assert.equal(formatProblem("urlOrPath", "https://x.org/a"), null);
  assert.ok(formatProblem("urlOrPath", "details"));
  assert.equal(formatProblem("email", "info@folke.ca"), null);
  assert.ok(formatProblem("email", "info@folke"));
  assert.equal(formatProblem("email", ""), null);
});

test("yearOrderProblems: vegan, vegan end and closed years can't come before the start year", () => {
  assert.deepEqual(yearOrderProblems({ start_date: "2019", vegan_year: "2019", vegan_end_year: "2024", closed_year: "2025" }), {});
  const p = yearOrderProblems({ start_date: "2019", vegan_year: "2018", vegan_end_year: "2010", closed_year: "2000" });
  assert.deepEqual(Object.keys(p).sort(), ["closed_year", "vegan_end_year", "vegan_year"]);
  assert.match(p.vegan_year!, /before the start year \(2019\)/);
  assert.deepEqual(yearOrderProblems({ vegan_year: "1990" }), {}, "no start year, nothing to compare");
});

test("statusForClosedYear: cleared means Active, a closed year means Closed", () => {
  assert.equal(statusForClosedYear("", "2019"), 10);
  assert.equal(statusForClosedYear("2024", "2019"), 30);
  assert.equal(statusForClosedYear("2024", ""), 30);
  assert.equal(statusForClosedYear("2010", "2019"), undefined, "before the start year: the check refuses it, status stays");
  assert.equal(statusForClosedYear("20", "2019"), undefined, "not a year yet");
});

test("notesForNotesUrl gives 'Details' only when there are no notes", () => {
  assert.equal(notesForNotesUrl("https://x.org", ""), "Details");
  assert.equal(notesForNotesUrl("https://x.org", null), "Details");
  assert.equal(notesForNotesUrl("https://x.org", "Menu"), undefined);
  assert.equal(notesForNotesUrl("", ""), undefined);
});

test("hostOf and isSocialUrl ignore www", () => {
  assert.equal(hostOf("https://www.folke.ca/menu"), "folke.ca");
  assert.equal(hostOf("not a url"), null);
  assert.equal(isSocialUrl("https://www.instagram.com/folke"), true);
  assert.equal(isSocialUrl("https://folke.ca"), false);
});

test("sellUrlDomain: the host without www; Etsy keeps its country part", () => {
  assert.equal(sellUrlDomain("https://www.amazon.ca/dp/B01"), "amazon.ca");
  assert.equal(sellUrlDomain("https://www.etsy.com/ca/listing/123/soap"), "etsy.com/ca");
  assert.equal(sellUrlDomain("nonsense"), null);
});

test("parsePageInfo takes the title and the first link to each social site, up to three", () => {
  const html = `<html><head><title>  Folke &amp; Co. |
    Vegan</title></head><body>
    <a href="https://twitter.com/intent/tweet?url=https://folke.ca">share</a>
    <a href='https://www.instagram.com/folke'>ig</a>
    <a href="https://scontent.cdninstagram.com/x.jpg">img</a>
    <a class="x" href="https://www.facebook.com/folke">fb</a>
    <a href="https://www.facebook.com/other">fb2</a>
    <a href="/about">about</a>
    <a href="https://youtube.com/@folke">yt</a>
    <a href="https://tiktok.com/@folke">tt</a></body></html>`;
  assert.deepEqual(parsePageInfo(html, "https://folke.ca/"), {
    title: "Folke & Co. | Vegan",
    socials: ["https://www.facebook.com/folke", "https://www.instagram.com/folke", "https://youtube.com/@folke"],
  });
  assert.deepEqual(parsePageInfo("<p>no title</p>", "https://x.org"), { title: "", socials: [] });
});

test("changedFields keeps only what differs, and never the id", () => {
  assert.deepEqual(changedFields({ id: 1, a: "x", b: 2, c: null, d: [1] }, { id: 1, a: "x", b: 3, d: [1] }), { b: 2 });
  assert.deepEqual(changedFields({ a: undefined }, { a: "was" }), { a: null });
});
