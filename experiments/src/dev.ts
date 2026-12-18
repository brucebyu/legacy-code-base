/**
 * Live preview: the same Hono app as the build, served from memory. Save a template and refresh.
 *   npm run dev   →  http://localhost:4300/
 */
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { Hono } from "hono";
import { relative } from "node:path";
import { createApp } from "./app.tsx";
import { longDate, POST_CATEGORIES } from "./blog/article.ts";
import { checkAll } from "./blog/check.ts";
import { loadBlog, photoExists } from "./blog/content.ts";
import { fixtureSource } from "./data/source.ts";
import { DESIGN_ASSETS_DIR, POST_IMAGE_DIRS } from "./paths.ts";

const port = Number(process.env.PORT ?? 4300);
const data = fixtureSource();
const app = new Hono();

app.use("/assets/*", serveStatic({
  root: relative(process.cwd(), DESIGN_ASSETS_DIR),
  rewriteRequestPath: (path) => path.replace(/^\/assets/, ""),
}));
app.use("/assets/img/posts/*", serveStatic({
  root: relative(process.cwd(), POST_IMAGE_DIRS[1]!),
  rewriteRequestPath: (path) => path.replace(/^\/assets\/img\/posts/, ""),
}));

// Articles: read fresh on every request, so save the .md file and refresh. Drafts show here only.
app.get("/posts", (c) => {
  const blog = loadBlog(true);
  const check = checkAll(blog.articles, blog.problems, blog.pages, (f) => photoExists(f));
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const rows = [...blog.articles]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((a) => {
      const problems = check.blocking.concat(check.warnings).filter((p) => p.startsWith(`${a.slug}.md`)).length;
      const cat = POST_CATEGORIES.find((x) => x.page === a.category)?.name ?? a.category;
      return `<tr><td>${a.status === "draft" ? "<b>draft</b>" : "published"}</td><td>${longDate(a.date)}</td><td><a href="/posts/${a.slug}">${esc(a.title)}</a></td><td>${esc(cat)}</td><td>${a.id}</td><td>${problems ? `<b style="color:#a40">${problems} to fix</b>` : ""}</td></tr>`;
    })
    .join("");
  const broken = Object.entries(blog.problems).map(([f, p]) => `<li><b>${esc(f)}</b>: ${esc(p.join("; "))}</li>`).join("");
  return c.html(`<!doctype html><meta charset="utf-8"><title>Articles (preview)</title><body style="font:15px system-ui;margin:32px">
    <h1>Articles: preview</h1><p>Files in <code>content/posts/</code>. New one: <code>npm run new-post -- "Title" --category vegan-info</code>.
    ${blog.fromDatabase ? "" : " Links to company, store and type pages aren't checked: no local content database."}</p>
    ${broken ? `<h2>Files that can't be read</h2><ul>${broken}</ul>` : ""}
    <table cellpadding="6" style="border-collapse:collapse"><tr><th>Status</th><th>Date</th><th>Title</th><th>Category</th><th>id</th><th></th></tr>${rows}</table></body>`);
});
app.route("/", createApp({ data, mode: "site", blog: () => loadBlog(true) }));
app.get("/", (c) => {
  const p = data.cities()[0]!;
  return c.redirect(`/world/${p.country}/${p.state}/${p.city}`);
});

serve({ fetch: app.fetch, port }, () => console.log(`Trial site on http://localhost:${port}/ (articles: http://localhost:${port}/posts)`));
