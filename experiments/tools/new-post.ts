/**
 * Start a new article: makes content/posts/<page-name>.md with the next free id, today's date (BC)
 * and status draft. Then write, preview at http://localhost:4300/posts/<page-name>, and set
 * `status: published` when it's ready.
 *
 *   npm run new-post -- "12 Vegan Bakeries in Vancouver" --category vegan-info
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { nextId, POST_CATEGORIES } from "../src/blog/article.ts";
import { legacyIdFloor, readArticles } from "../src/blog/content.ts";
import { POSTS_DIR } from "../src/paths.ts";
import { slug } from "../src/site/address.ts";

const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args.splice(i, 2)[1] : undefined;
};
const category = flag("category") ?? "vegan-info";
const title = args.join(" ").trim();

if (!title) {
  console.error('Give the title: npm run new-post -- "Your title" --category vegan-info');
  process.exit(1);
}
if (!POST_CATEGORIES.some((c) => c.page === category)) {
  console.error(`--category is one of: ${POST_CATEGORIES.map((c) => c.page).join(", ")}`);
  process.exit(1);
}

const page = slug(title).replace(/-{2,}/g, "-").replace(/^-|-$/g, "");
const file = `${POSTS_DIR}${page}.md`;
if (existsSync(file)) {
  console.error(`There's already an article with this page name: ${file}`);
  process.exit(1);
}

const id = nextId(readArticles().articles, legacyIdFloor());
const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Vancouver" }); // YYYY-MM-DD, BC time

mkdirSync(POSTS_DIR, { recursive: true });
writeFileSync(
  file,
  `---
id: ${id}
title: ${/[:#"]/.test(title) ? `"${title.replace(/"/g, '\\"')}"` : title}
date: ${today}
category: ${category}
status: draft
# image: ${page}          photo files ${page}-1600.webp, -900.webp, -s.webp in content/posts/images/
# image_alt: what the photo shows
---

Your first paragraph. Write [[org:folke]] to link a company page by its page name, or
[a web page](https://example.org).

## A heading

- a list item
- another
`,
);
console.log(`New draft: ${file}\nPreview: npm run dev, then http://localhost:4300/posts/${page}`);
