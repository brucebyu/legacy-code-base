/**
 * Reads the articles from content/posts/ and the page names from the local content database
 * (database-migrations/out/yuveganlife-content.sqlite, built by `npm run migrate` there).
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { CONTENT_DB, POST_IMAGE_DIRS, POSTS_DIR } from "../paths.ts";
import { collectionProblems, parseArticle, type Article } from "./article.ts";
import { sitePages, type PageRows, type SitePages } from "./site-pages.ts";

export interface Articles {
  articles: Article[];
  /** file -> problems that stop it from being shown */
  problems: Record<string, string[]>;
}

export function readArticles(dir = POSTS_DIR): Articles {
  const articles: Article[] = [];
  const problems: Record<string, string[]> = {};
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".md")).sort() : [];
  for (const file of files) {
    const { article, problems: p } = parseArticle(file, readFileSync(dir + file, "utf8"));
    if (article) articles.push(article);
    if (p.length) problems[file] = p;
  }
  const shared = collectionProblems(articles);
  if (shared.length) problems["(all articles)"] = shared;
  return { articles, problems };
}

/** The page names in the local database; empty lists (only articles checked) when it isn't there. */
export function readPageRows(file = CONTENT_DB): { rows: PageRows; fromDatabase: boolean } {
  const empty: PageRows = { companies: [], stores: [], types: [], categories: [] };
  if (!existsSync(file)) return { rows: empty, fromDatabase: false };
  const db = new DatabaseSync(file, { readOnly: true });
  try {
    const all = <T>(sql: string) => db.prepare(sql).all() as T[];
    return {
      fromDatabase: true,
      rows: {
        companies: all("SELECT page_url, company_name AS name FROM company WHERE page_url <> ''"),
        stores: all("SELECT page_url, store_name AS name FROM store WHERE page_url <> ''"),
        types: all("SELECT t.page_url, t.product_type_name AS name, c.belonged_subject_id AS subject FROM product_type t JOIN product_category c ON c.id = t.belonged_product_category WHERE t.page_url <> ''"),
        categories: all("SELECT page_url, product_category_name AS name, belonged_subject_id AS subject FROM product_category WHERE page_url <> ''"),
      },
    };
  } finally {
    db.close();
  }
}

export function loadSitePages(articles: Article[]): { pages: SitePages; fromDatabase: boolean } {
  const { rows, fromDatabase } = readPageRows();
  return { pages: sitePages(rows, articles, fromDatabase), fromDatabase };
}

/** The highest legacy product type id: new article ids start above it, so they never clash with old posts. */
export function legacyIdFloor(file = CONTENT_DB): number {
  if (!existsSync(file)) return 910; // the last legacy post (zpost910)
  const db = new DatabaseSync(file, { readOnly: true });
  try {
    return Number((db.prepare("SELECT MAX(id) AS n FROM product_type").get() as { n: number }).n);
  } finally {
    db.close();
  }
}

/** Whether a photo file is in one of the article photo folders. */
export function photoExists(file: string, dirs = POST_IMAGE_DIRS): boolean {
  return dirs.some((d) => existsSync(d + file));
}

/** Everything the site needs for its articles, read fresh. */
export function loadBlog(preview: boolean) {
  const { articles, problems } = readArticles();
  const { pages, fromDatabase } = loadSitePages(articles);
  return { articles, problems, pages, fromDatabase, preview };
}
