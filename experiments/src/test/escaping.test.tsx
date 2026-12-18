import assert from "node:assert/strict";
import { test } from "node:test";
import { cityContent, type CityData } from "../site/city.ts";
import { CityPage } from "../templates/CityPage.tsx";

/** A news feed or a submission can carry anything. It must show as text, never run. */
const hostile: CityData = {
  place: { country: { name: "Canada", listings: 1 }, state: { name: "British Columbia", listings: 1 }, city: { name: "Vancouver" } },
  rows: [{
    section: "eats",
    type: `Bakeries <img src=x onerror="alert(1)">`,
    kind: "org",
    slug: `x" onmouseover="alert(2)`,
    name: `<script>alert("hi")</script> & Co`,
  }],
  events: [],
};

async function render(data: CityData) {
  const content = cityContent(data);
  const ctx = { path: content.path, mode: "folder" as const, site: { directory: { food: 1, lifestyle: 1, services: 1 } } };
  return (<CityPage ctx={ctx} content={content} />).toString();
}

test("outside text is escaped in text and in attributes", async () => {
  const html = await render(hostile);
  assert.ok(!html.includes("<script>alert"), "no script tag from data");
  assert.ok(!html.includes("<img src=x"), "no image tag from data");
  assert.ok(!html.includes(`" onmouseover=`), "attribute value cannot be broken out of");
  assert.ok(html.includes("&lt;script&gt;alert(&quot;hi&quot;)&lt;/script&gt; &amp; Co"), "name shows as text");
});

test("only the page's own fixed scripts are on the page", async () => {
  const html = await render(hostile);
  const scripts = html.match(/<script[^>]*>/g) ?? [];
  assert.deepEqual(scripts, [
    `<script type="application/ld+json">`,
    `<script>`,
    `<script src="../../../assets/js/site.js" defer="">`,
  ]);
});
