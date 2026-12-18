/**
 * Make seed/vancouver.sql from the city trial's data (../src/data/vancouver.json).
 * One business per page name (BR-1: a company and a store with the same name are one business).
 *
 *   npm run seed:make
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const SRC = fileURLToPath(new URL("../../src/data/vancouver.json", import.meta.url));
const OUT = fileURLToPath(new URL("../seed/vancouver.sql", import.meta.url));

type Row = { section: string; type: string; slug: string; name: string };
type Event = { slug: string; name: string; fullyVegan: boolean };
const data = JSON.parse(readFileSync(SRC, "utf8")) as { rows: Row[]; events: Event[] };

const q = (s: string) => `'${s.replaceAll("'", "''")}'`;
const NOW = "2026-12-17T00:00:00Z";

const businesses = new Map<string, { id: number; name: string; vegan: boolean }>();
const types = new Map<string, { id: number; name: string; section: string }>();
const links: { business: number; type: number; sort: number }[] = [];

const business = (slug: string, name: string, vegan = false) => {
  let b = businesses.get(slug);
  if (!b) businesses.set(slug, (b = { id: businesses.size + 1, name, vegan }));
  if (vegan) b.vegan = true;
  return b;
};
const type = (section: string, name: string) => {
  const key = `${section}|${name}`;
  let t = types.get(key);
  if (!t) types.set(key, (t = { id: types.size + 1, name, section }));
  return t;
};
const link = (b: number, t: number) => {
  if (!links.some((l) => l.business === b && l.type === t)) {
    links.push({ business: b, type: t, sort: links.filter((l) => l.business === b).length });
  }
};

for (const r of data.rows) link(business(r.slug, r.name).id, type(r.section, r.type).id);
for (const e of data.events) link(business(e.slug, e.name, e.fullyVegan).id, type("events", "Vegan events").id);

const sql = [
  "-- Made by tools/make-seed.ts from the Vancouver sample data. Trial only.",
  ...[...businesses].map(([slug, b]) => `INSERT INTO businesses (id, slug, name, fully_vegan, status, updated_at) VALUES (${b.id}, ${q(slug)}, ${q(b.name)}, ${b.vegan ? 1 : 0}, 'active', ${q(NOW)});`),
  ...[...types.values()].map((t) => `INSERT INTO types (id, name, section) VALUES (${t.id}, ${q(t.name)}, ${q(t.section)});`),
  ...links.map((l) => `INSERT INTO business_types (business_id, type_id, sort) VALUES (${l.business}, ${l.type}, ${l.sort});`),
  "-- Trial sign-ins (local only; in prod the email comes from Cloudflare Access).",
  "INSERT INTO roles (email, role) VALUES ('owner@localhost', 'admin'), ('editor@localhost', 'editor'), ('helper@localhost', 'moderator');",
  "",
].join("\n");

mkdirSync(fileURLToPath(new URL("../seed/", import.meta.url)), { recursive: true });
writeFileSync(OUT, sql);
console.log(`${businesses.size} businesses, ${types.size} types, ${links.length} links → ${OUT}`);
