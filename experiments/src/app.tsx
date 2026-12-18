/**
 * The site as a Hono app: one route per page kind, like one PublicController handler per page kind.
 * The build writes every route to files with toSSG(); the dev server runs the same app live.
 */
import { Hono } from "hono";
import { ssgParams } from "hono/ssg";
import type { DataSource } from "./data/source.ts";
import type { Mode } from "./site/address.ts";
import { cityContent } from "./site/city.ts";
import { CityPage } from "./templates/CityPage.tsx";

export function createApp({ data, mode }: { data: DataSource; mode: Mode }) {
  const app = new Hono();

  app.get(
    "/world/:country/:state/:city",
    ssgParams(() => data.cities().map((p) => ({ ...p }))), // which city pages exist: decided before rendering
    async (c) => {
      const params = { country: c.req.param("country"), state: c.req.param("state"), city: c.req.param("city") };
      const raw = data.city(params);
      if (!raw) return c.notFound();
      const content = cityContent(raw);
      const ctx = { path: content.path, mode, site: data.site() };
      const body = await (<CityPage ctx={ctx} content={content} />).toString();
      return c.html(`<!doctype html>\n${body}`);
    },
  );

  return app;
}
