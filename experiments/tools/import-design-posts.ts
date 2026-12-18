/**
 * One-off: move the design's articles (posts/*.html in the approved new design) into content/posts/*.md.
 * Each keeps its legacy id (the old product type id: post497.webp, zpost497.html). Existing .md files
 * are left alone, so this never overwrites an article you've edited.
 *
 *   npx tsx tools/import-design-posts.ts
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { decodeEntities, htmlToMarkdown } from "../src/blog/from-html.ts";
import { existsSync as dbExists } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { CONTENT_DB, DESIGN_DIR, POSTS_DIR } from "../src/paths.ts";

// The legacy posts in the migrated database (product types under subject 4): id, category, date.
type LegacyPost = { id: number; cat: string; created: string };
const legacy = new Map<string, LegacyPost>();
if (dbExists(CONTENT_DB)) {
  const db = new DatabaseSync(CONTENT_DB, { readOnly: true });
  for (const r of db.prepare("SELECT t.page_url, t.id, c.page_url AS cat, t.created_date AS created FROM product_type t JOIN product_category c ON c.id = t.belonged_product_category WHERE c.belonged_subject_id = 4").all() as (LegacyPost & { page_url: string })[]) {
    legacy.set(r.page_url, r);
  }
  db.close();
}
const bcDate = (iso: string) => new Date(iso).toLocaleDateString("en-CA", { timeZone: "America/Vancouver" });

const cats = new Map(
  [...readFileSync(DESIGN_DIR + "posts.html", "utf8").matchAll(/<article class="card" data-cat="([a-z-]+)">\s*<a class="card__img-link" href="posts\/([^"]+)\.html"/g)]
    .map((m) => [m[2]!, m[1] === "what-s-new" ? "whats-new" : m[1]!]),
);
const text = (s: string) => decodeEntities(s.replace(/<br[^>]*>/g, " ").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
const q = (s: string) => (/[:#"]|^\s|\s$/.test(s) ? `"${s.replace(/"/g, '\\"')}"` : s);

mkdirSync(POSTS_DIR, { recursive: true });
const report: string[] = [];
for (const file of readdirSync(DESIGN_DIR + "posts").filter((f) => f.endsWith(".html")).sort()) {
  const slug = file.replace(/\.html$/, "");
  const target = `${POSTS_DIR}${slug}.md`;
  if (existsSync(target)) {
    report.push(`kept   ${slug}.md (already there)`);
    continue;
  }
  const html = readFileSync(`${DESIGN_DIR}posts/${file}`, "utf8");
  const header = /<header class="wrap po po--(\w+)"(?: style="--po-pos: ([^"]+)")?>([\s\S]*?)<\/header>/.exec(html);
  const head = header?.[3] ?? "";
  const old = legacy.get(slug);
  const title = text(/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(html)?.[1] ?? slug);
  const date = /<time datetime="(\d{4}-\d{2}-\d{2})"/.exec(head)?.[1] ?? (old ? bcDate(old.created) : "");
  const img = /<img src="[^"]*posts\/(post(\d+))-1600\.webp"[^>]*alt="([^"]*)"/.exec(head);
  const credit = /<figcaption class="po__credit">([\s\S]*?)<\/figcaption>/.exec(head)?.[1];
  const start = html.indexOf('<div class="prose">');
  const end = html.search(/<\/div><section class="discuss"|<\/div>\s*<div class="share">/);
  const prose = start >= 0 && end > start ? html.slice(start + '<div class="prose">'.length, end) : "";
  const lines = [
    "---",
    `id: ${img?.[2] ?? old?.id ?? ""}`,
    `title: ${q(title)}`,
    `date: ${date}`,
    `category: ${cats.get(slug) ?? old?.cat ?? ""}`,
    "status: published",
    ...(img ? [`image: ${img[1]}`, `image_alt: ${q(decodeEntities(img[3]!))}`] : []),
    ...(credit ? [`image_credit: ${q(text(credit))}`] : []),
    `image_shape: ${header?.[1] === "square" ? "square" : "wide"}`,
    ...(header?.[2] ? [`image_position: ${header[2]}`] : []),
    "---",
    "",
    htmlToMarkdown(prose),
  ];
  writeFileSync(target, lines.join("\n"));
  const blocks = (lines.at(-1)!.match(/^<[a-z]/gm) ?? []).length;
  report.push(`wrote  ${slug}.md${blocks ? ` (${blocks} HTML block${blocks > 1 ? "s" : ""}: tables, charts, figures)` : ""}`);
}
console.log(report.join("\n"));
