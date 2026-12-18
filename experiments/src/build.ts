/**
 * Build the trial site into dist/.
 *   npm run build         links like the samples (relative, .html): open dist/ pages by double-click
 *   npm run build:clean   clean root links as on prod (/world/canada/…); needs a web server
 */
import fs from "node:fs/promises";
import { toSSG } from "hono/ssg";
import { createApp } from "./app.tsx";
import { fixtureSource } from "./data/source.ts";
import { DESIGN_ASSETS_DIR as DESIGN_ASSETS, OUT_DIR as OUT } from "./paths.ts";
import type { Mode } from "./site/address.ts";

const mode: Mode = process.argv.includes("--clean") ? "site" : "folder";
const started = performance.now();

await fs.rm(OUT, { recursive: true, force: true });
const result = await toSSG(createApp({ data: fixtureSource(), mode }), fs, { dir: OUT });
if (!result.success) throw result.error ?? new Error("toSSG failed");

// Only the assets the trial page uses (the real build would hash names for long caching).
for (const part of ["css", "js", "fonts", "img/brand"]) {
  await fs.cp(DESIGN_ASSETS + part, OUT + "assets/" + part, { recursive: true });
}

const ms = Math.round(performance.now() - started);
console.log(`Built ${result.files.length} page(s) in ${ms} ms (${mode} links):`);
for (const f of result.files) console.log("  " + f);
