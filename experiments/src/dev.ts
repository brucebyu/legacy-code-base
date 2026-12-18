/**
 * Live preview: the same Hono app as the build, served from memory. Save a template and refresh.
 *   npm run dev   →  http://localhost:4300/
 */
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { Hono } from "hono";
import { relative } from "node:path";
import { createApp } from "./app.tsx";
import { fixtureSource } from "./data/source.ts";
import { DESIGN_ASSETS_DIR } from "./paths.ts";

const port = Number(process.env.PORT ?? 4300);
const data = fixtureSource();
const app = new Hono();

app.use("/assets/*", serveStatic({
  root: relative(process.cwd(), DESIGN_ASSETS_DIR),
  rewriteRequestPath: (path) => path.replace(/^\/assets/, ""),
}));
app.route("/", createApp({ data, mode: "site" }));
app.get("/", (c) => {
  const p = data.cities()[0]!;
  return c.redirect(`/world/${p.country}/${p.state}/${p.city}`);
});

serve({ fetch: app.fetch, port }, () => console.log(`Trial site on http://localhost:${port}/`));
