/**
 * The site as a Hono app: one route per page kind, like one PublicController handler per page kind.
 * The build writes every route to files with toSSG(); the dev server runs the same app live.
 */
import { Hono } from "hono";
import { ssgParams } from "hono/ssg";
import { published, type Article } from "./blog/article.ts";
import type { SitePages } from "./blog/site-pages.ts";
import type { DataSource } from "./data/source.ts";
import type { Mode } from "./site/address.ts";
import { cityContent } from "./site/city.ts";
import { ArticlePage } from "./templates/ArticlePage.tsx";
import { CityPage } from "./templates/CityPage.tsx";

/** The articles and the pages they may link to. A function, so the preview can re-read them on every request. */
export interface Blog {
  articles: Article[];
  pages: SitePages;
  /** The local preview: drafts are shown, and problems appear on the page. */
  preview: boolean;
}

export function createApp({ data, mode, blog }: { data: DataSource; mode: Mode; blog?: () => Blog }) {
  const app = new Hono();

  app.get(
    "/posts/:slug",
    // The build writes published articles only; the preview answers for drafts too.
    ssgParams(() => (blog ? published(blog().articles).map((a) => ({ slug: a.slug })) : [])),
    async (c) => {
      const b = blog?.();
      const article = b?.articles.find((a) => a.slug === c.req.param("slug") && (b.preview || a.status === "published"));
      if (!b || !article) return c.notFound();
      const ctx = { path: `/posts/${article.slug}`, mode, site: data.site() };
      const html = await (<ArticlePage ctx={ctx} article={article} articles={b.articles} pages={b.pages} preview={b.preview} />).toString();
      return c.html(`<!doctype html>\n${html}`);
    },
  );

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
