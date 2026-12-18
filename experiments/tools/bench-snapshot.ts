/**
 * Estimate: CPU time and memory to turn D1 rows into the two snapshot JSON files (en, zh)
 * for a site of about 10,000 English pages, plus page-rendering speed with the trial template.
 * Made-up data with realistic sizes. A Worker runs the same V8 engine as Node.
 *
 *   npx tsx tools/bench-snapshot.ts
 */
import { createApp } from "../src/app.tsx";
import { fixtureSource } from "../src/data/source.ts";

const SIZE = {
  listings: 8_000, // businesses, products, stores (most of the 10,000 pages)
  places: 1_500, // countries, provinces, cities
  types: 700, // product types, service types, categories
  articles: 300,
  news: 20_000, // about a year of news at 50 a day, plus older items
  links: 60_000, // links table: news ↔ company / city / country / topic
};

const en = (n: number) => "Vegan bakery and café with plant-based pastries ".repeat(Math.ceil(n / 48)).slice(0, n);
const zh = (n: number) => "纯素烘焙店和咖啡馆提供植物基糕点".repeat(Math.ceil(n / 16)).slice(0, n);

function tables(lang: "en" | "zh") {
  const text = lang === "en" ? en : zh;
  const t = (i: number) => `2026-12-17T0${i % 10}:00:00Z`;
  return {
    listings: Array.from({ length: SIZE.listings }, (_, i) => ({
      id: i, kind: i % 5 === 0 ? "store" : "org", slug: `business-name-${i}`, name: text(28), description: text(220),
      url: `https://example.com/${i}`, place_id: i % SIZE.places, type_ids: [i % 700, (i + 7) % 700, (i + 19) % 700],
      fully_vegan: i % 3 === 0, status: 10, closed_year: null, sort: i, updated_at: t(i), features: [1, 4, 9, 12, 30],
    })),
    places: Array.from({ length: SIZE.places }, (_, i) => ({ id: i, parent_id: i > 50 ? i % 50 : null, slug: `place-${i}`, name: text(18), listings: i % 300 })),
    types: Array.from({ length: SIZE.types }, (_, i) => ({ id: i, category_id: i % 80, slug: `type-${i}`, name: text(30), sort: i })),
    articles: Array.from({ length: SIZE.articles }, (_, i) => ({ id: i, slug: `article-${i}`, title: text(70), summary: text(250), body: text(15_000), updated_at: t(i) })),
    news: Array.from({ length: SIZE.news }, (_, i) => ({ id: i, source_id: i % 120, url: `https://news.example.com/${i}`, title: text(90), summary: text(300), published_at: t(i), hidden: false })),
    links: Array.from({ length: SIZE.links }, (_, i) => ({ from_kind: "news", from_id: i % SIZE.news, to_kind: "listing", to_id: i % SIZE.listings, confirmed: true })),
  };
}

const mb = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;
const rows = Object.values(SIZE).reduce((a, b) => a + b, 0);
console.log(`Made-up content database: ${rows.toLocaleString("en-US")} rows per language`);

for (const lang of ["en", "zh"] as const) {
  // What D1 hands the Worker: query results that become JS objects. Simulated by parsing JSON.
  const d1Response = JSON.stringify(tables(lang));
  global.gc?.();
  const heapBefore = process.memoryUsage().heapUsed;
  const start = performance.now();
  const objects = JSON.parse(d1Response); // rows arrive as objects (counts as Worker CPU)
  const snapshot = JSON.stringify({ version: 1, lang, change: 123456, tables: objects }); // the file for R2
  const ms = performance.now() - start;
  const heap = process.memoryUsage().heapUsed - heapBefore;
  console.log(`${lang}: ${Math.round(ms)} ms CPU, file ${mb(Buffer.byteLength(snapshot))}, extra memory about ${mb(heap)}`);
}

// Page rendering speed: the trial Vancouver page (180 listings), many times.
const app = createApp({ data: fixtureSource(), mode: "site" });
const path = "/world/canada/british-columbia/vancouver";
for (let i = 0; i < 50; i++) await (await app.request(path)).text(); // warm up
const N = 2_000;
const t0 = performance.now();
for (let i = 0; i < N; i++) await (await app.request(path)).text();
const per = (performance.now() - t0) / N;
console.log(`Render: ${per.toFixed(2)} ms per city page → 10,000 pages ≈ ${((per * 10_000) / 1000).toFixed(1)} s per language`);
