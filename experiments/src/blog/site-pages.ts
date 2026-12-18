/**
 * The site pages an article can link to by page name ([[org:folke]]), so links are checked when the
 * article is previewed or built, and show the page's own name. Built from the content database rows.
 */
import { page } from "../site/address.ts";
import { POST_CATEGORIES, type Article } from "./article.ts";
import type { SiteLink } from "./markdown.ts";

/** Link kinds, the site path each one makes, and what it's called. */
export const LINK_KINDS: Record<string, { path: (name: string) => string; what: string }> = {
  org: { path: page.org, what: "a company or organization page" },
  store: { path: page.store, what: "a store page" },
  post: { path: page.post, what: "another article" },
  "post-cat": { path: (n) => `/post-cats/${n}`, what: "a post category" },
  "product-type": { path: (n) => `/product-types/${n}`, what: "a product type (food and lifestyle)" },
  "product-cat": { path: (n) => `/product-cats/${n}`, what: "a product category" },
  resource: { path: (n) => `/resources/${n}`, what: "a resource type" },
  "resource-cat": { path: (n) => `/resource-cats/${n}`, what: "a resource category" },
  service: { path: (n) => `/services/${n}`, what: "a service type" },
  "service-cat": { path: (n) => `/service-cats/${n}`, what: "a service category" },
};

export interface SitePages {
  find(link: SiteLink): { path: string; title: string } | undefined;
}

/** Rows from the content database: page names and titles. Top-level subjects: 1, 2 products, 3 resources, 4 posts, 5 services. */
export interface PageRows {
  companies: { page_url: string; name: string }[];
  stores: { page_url: string; name: string }[];
  types: { page_url: string; name: string; subject: number | null }[];
  categories: { page_url: string; name: string; subject: number | null }[];
}

const TYPE_KIND: Record<number, string> = { 1: "product-type", 2: "product-type", 3: "resource", 5: "service" };
const CAT_KIND: Record<number, string> = { 1: "product-cat", 2: "product-cat", 3: "resource-cat", 5: "service-cat" };

/**
 * The pages, from database rows. Without the database (fromDatabase false) only articles and post
 * categories can be checked; other links are trusted as written and named by their page name.
 */
export function sitePages(rows: PageRows, articles: Article[], fromDatabase = true): SitePages {
  const known = new Map<string, string>(); // "kind:name" -> title
  const add = (kind: string | undefined, name: string, title: string) => kind && name && known.set(`${kind}:${name}`, title);
  for (const c of rows.companies) add("org", c.page_url, c.name);
  for (const s of rows.stores) add("store", s.page_url, s.name);
  for (const t of rows.types) add(TYPE_KIND[t.subject ?? 0], t.page_url, t.name);
  for (const c of rows.categories) add(CAT_KIND[c.subject ?? 0], c.page_url, c.name);
  for (const c of POST_CATEGORIES) add("post-cat", c.page, c.name);
  for (const a of articles) add("post", a.slug, a.title);
  return {
    find({ kind, name }) {
      const k = LINK_KINDS[kind];
      if (!k) return undefined;
      const title = known.get(`${kind}:${name}`);
      if (title !== undefined) return { path: k.path(name), title };
      return !fromDatabase && kind !== "post" && kind !== "post-cat" ? { path: k.path(name), title: name } : undefined;
    },
  };
}
