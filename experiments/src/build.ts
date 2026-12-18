/**
 * Build the trial site into dist/.
 *   npm run build         links like the samples (relative, .html): open dist/ pages by double-click
 *   npm run build:clean   clean root links as on prod (/world/canada/…); needs a web server
 */
import fs from "node:fs/promises";
import { toSSG } from "hono/ssg";
import { createApp } from "./app.tsx";
import { photosOf, checkAll } from "./blog/check.ts";
import { published } from "./blog/article.ts";
import { loadBlog, photoExists } from "./blog/content.ts";
import { fixtureSource } from "./data/source.ts";
import { DESIGN_ASSETS_DIR as DESIGN_ASSETS, OUT_DIR as OUT, POST_IMAGE_DIRS } from "./paths.ts";
import type { Mode } from "./site/address.ts";

const mode: Mode = process.argv.includes("--clean") ? "site" : "folder";
const started = performance.now();

// Articles: a published article with a broken link or a missing photo stops the build.
const blog = loadBlog(false);
const check = checkAll(blog.articles, blog.problems, blog.pages, (f) => photoExists(f));
for (const w of check.warnings) console.warn(`warning: ${w}`);
if (!blog.fromDatabase) console.warn("warning: no local content database, so links to company, store and type pages weren't checked (cd database-migrations && npm run migrate)");
if (check.blocking.length) {
  console.error(`Not built: ${check.blocking.length} problem(s) in published articles:\n  ${check.blocking.join("\n  ")}`);
  process.exit(1);
}

await fs.rm(OUT, { recursive: true, force: true });
const result = await toSSG(createApp({ data: fixtureSource(), mode, blog: () => blog }), fs, { dir: OUT });
if (!result.success) throw result.error ?? new Error("toSSG failed");

// Only the assets the trial page uses (the real build would hash names for long caching).
for (const part of ["css", "js", "fonts", "img/brand", "img/shots"]) {
  await fs.cp(DESIGN_ASSETS + part, OUT + "assets/" + part, { recursive: true });
}

// The photos the published articles use.
await fs.mkdir(OUT + "assets/img/posts", { recursive: true });
for (const file of new Set(published(blog.articles).flatMap(photosOf))) {
  const dir = POST_IMAGE_DIRS.find((d) => photoExists(file, [d]))!;
  await fs.copyFile(dir + file, OUT + "assets/img/posts/" + file);
}

const ms = Math.round(performance.now() - started);
console.log(`Built ${result.files.length} page(s) in ${ms} ms (${mode} links):`);
for (const f of result.files) console.log("  " + f);
