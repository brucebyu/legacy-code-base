/**
 * One-off: read the approved Vancouver sample page and save its listings as JSON
 * (src/data/vancouver.json). The JSON stands in for D1 rows until the database exists.
 *
 *   npx tsx tools/extract-vancouver-sample.ts
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const SAMPLE = fileURLToPath(new URL(
  "../../legacy-static-web-site-redesign/simplified new mockup design/world/canada/british-columbia/vancouver.html",
  import.meta.url,
));
const OUT = fileURLToPath(new URL("../src/data/vancouver.json", import.meta.url));

const html = readFileSync(SAMPLE, "utf8");
const decode = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

// A listing link. One sample link still points into the sibling "after Review" folder; the slug is the same.
const LINK = /<a href="(?:\.\.\/)+(?:new site design redesign by Claude after Review\/)?(orgs|stores)\/([^"]+)\.html">([^<]+)<\/a>/g;
const KIND = { orgs: "org", stores: "store" } as const;

const count = (label: string) => {
  const m = html.match(new RegExp(`<span>${label}</span><span class="side__count">(\\d+)</span>`));
  if (!m) throw new Error(`no count for ${label}`);
  return Number(m[1]);
};

type Row = { section: string; type: string; kind: "org" | "store"; slug: string; name: string };
type Event = { slug: string; name: string; fullyVegan: boolean; month: string; duration: string; fee: string; since: string };
const rows: Row[] = [];
const events: Event[] = [];

for (const sec of html.matchAll(/<section class="ct"[^>]*aria-labelledby="([a-z]+)-h">([\s\S]*?)<\/section>/g)) {
  const [, key, body] = sec as unknown as [string, string, string];
  if (key === "events") {
    for (const ev of body.matchAll(/orgs\/([^"]+)\.html">([^<]+)<\/a><\/h3><p class="ct__info"><span>([^<]*)<\/span><span>([^<]*)<\/span><span>([^<]*)<\/span><span>Since (\d+)<\/span>/g)) {
      const [, slug, label, month, duration, fee, since] = ev as unknown as string[];
      const name = decode(label!);
      events.push({ slug: slug!, name: name.replace(/ Ⓥ$/, ""), fullyVegan: name.endsWith(" Ⓥ"), month: month!, duration: duration!, fee: fee!, since: since! });
    }
    continue;
  }
  for (const row of body.matchAll(/<h3 class="ct__type">([^<]+)<\/h3><ul class="ct__names">([\s\S]*?)<\/ul>/g)) {
    const [, type, names] = row as unknown as [string, string, string];
    for (const a of names.matchAll(LINK)) {
      const [, dir, slug, name] = a as unknown as [string, keyof typeof KIND, string, string];
      rows.push({ section: key, type: decode(type), kind: KIND[dir], slug, name: decode(name) });
    }
  }
}

const data = {
  source: "Extracted from the approved new-design sample world/canada/british-columbia/vancouver.html (2026-12-17). Stand-in for D1.",
  site: { directory: { food: 640, lifestyle: 261, services: 1181 } },
  place: {
    country: { name: "Canada", listings: count("Canada") },
    state: { name: "British Columbia", listings: count("British Columbia") },
    city: { name: "Vancouver" },
  },
  rows,
  events,
};
writeFileSync(OUT, JSON.stringify(data, null, 2) + "\n");
console.log(`rows ${rows.length}, events ${events.length} → ${OUT}`);
