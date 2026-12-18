/**
 * An article is one Markdown file in content/posts/, named by its page name:
 *
 *   content/posts/criteria-for-listing-vegan-products-on-yuveganlife.md
 *   ---
 *   id: 497                      permanent number (hearts, old image names); `npm run new-post` picks it
 *   title: Criteria for Listing Vegan Products on Yuveganlife
 *   date: 2023-07-27             the date shown, in BC time; you choose it
 *   category: foundation         a post category's page name (POST_CATEGORIES)
 *   status: published            or draft: drafts show in the preview, never in the build
 *   image: post497               photo files post497-1600.webp, -900, -s (in assets/img/posts)
 *   image_alt: Shiny red and yellow bell peppers
 *   image_credit: …              optional caption
 *   image_shape: wide            or square (the design's po--wide / po--square)
 *   image_position: 62%          optional: the part of the photo kept in view when cropped
 *   summary: …                   optional search-engine description; else the first paragraph
 *   ---
 *   The text, in the format of markdown.ts.
 *
 * No database row is needed to start writing, and the file name, not the title, is the page's address,
 * so a new title never breaks links. Pure functions here; reading the folder is in content.ts.
 */

/** The post categories (the legacy product categories under top-level subject 4, Posts). */
export const POST_CATEGORIES = [
  { page: "whats-new", name: "What's New" },
  { page: "foundation", name: "Foundation" },
  { page: "vegan-info", name: "Vegan Info" },
  { page: "technologies", name: "Technologies" },
] as const;

export interface Article {
  id: number;
  /** The page name: the file name without .md. */
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  category: string;
  status: "draft" | "published";
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
  imageShape: "wide" | "square";
  /** Which part of a wide photo stays in view when it's cropped (the design's --po-pos), e.g. 62%. */
  imagePosition?: string;
  summary?: string;
  body: string;
}

const KEYS = new Set(["id", "title", "date", "category", "status", "image", "image_alt", "image_credit", "image_shape", "image_position", "summary"]);

/** Reads the header between the two --- lines: `key: value`, values optionally in "quotes". */
export function parseFrontMatter(text: string): { fields: Record<string, string>; body: string; problems: string[] } {
  const problems: string[] = [];
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text);
  if (!m) return { fields: {}, body: text, problems: ["The file must start with a header between two --- lines"] };
  const fields: Record<string, string> = {};
  for (const [n, raw] of m[1]!.split(/\r?\n/).entries()) {
    const line = raw.replace(/\s+#\s.*$/, "").trimEnd(); // a comment after " # "
    if (line.trim() === "" || line.trimStart().startsWith("#")) continue;
    const kv = /^([a-z_]+):\s*(.*)$/.exec(line);
    if (!kv) {
      problems.push(`Header line ${n + 1} isn't "key: value": ${raw}`);
      continue;
    }
    const value = kv[2]!.replace(/^"(.*)"$/, "$1").replace(/\\"/g, '"');
    if (!KEYS.has(kv[1]!)) problems.push(`Unknown header field: ${kv[1]}`);
    fields[kv[1]!] = value;
  }
  return { fields, body: m[2]!, problems };
}

export function isValidDate(s: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return false;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return d.getUTCMonth() === Number(m[2]) - 1 && d.getUTCDate() === Number(m[3]);
}

/** One article from its file name and text. Problems are what stops it from being published. */
export function parseArticle(fileName: string, text: string): { article?: Article; problems: string[] } {
  const { fields, body, problems } = parseFrontMatter(text);
  const slug = fileName.replace(/\.md$/, "");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) problems.push(`The file name is the page name: lowercase letters, digits and single hyphens (${fileName})`);
  const id = Number(fields.id);
  if (!Number.isInteger(id) || id < 1) problems.push("id: a whole number (npm run new-post picks the next one)");
  if (!fields.title?.trim()) problems.push("title: missing");
  if (!fields.date || !isValidDate(fields.date)) problems.push(`date: YYYY-MM-DD (${fields.date ?? "missing"})`);
  if (!POST_CATEGORIES.some((c) => c.page === fields.category)) problems.push(`category: one of ${POST_CATEGORIES.map((c) => c.page).join(", ")} (${fields.category ?? "missing"})`);
  const status = fields.status ?? "draft";
  if (status !== "draft" && status !== "published") problems.push(`status: draft or published (${status})`);
  const shape = fields.image_shape ?? "wide";
  if (shape !== "wide" && shape !== "square") problems.push(`image_shape: wide or square (${shape})`);
  if (fields.image_position && !/^\d{1,3}%$/.test(fields.image_position)) problems.push(`image_position: a percentage like 62% (${fields.image_position})`);
  if (fields.image && !fields.image_alt) problems.push("image_alt: describe the photo for people who can't see it");
  if (problems.length) return { problems };
  return {
    problems,
    article: {
      id, slug, title: fields.title!.trim(), date: fields.date!, category: fields.category!, status: status as Article["status"],
      image: fields.image || undefined, imageAlt: fields.image_alt || undefined, imageCredit: fields.image_credit || undefined,
      imageShape: shape as Article["imageShape"], imagePosition: fields.image_position || undefined, summary: fields.summary || undefined, body,
    },
  };
}

/** Problems across all articles: the same id or page name twice. */
export function collectionProblems(articles: Article[]): string[] {
  const out: string[] = [];
  const byId = new Map<number, string>();
  for (const a of articles) {
    const other = byId.get(a.id);
    if (other) out.push(`id ${a.id} is used by both ${other} and ${a.slug}`);
    byId.set(a.id, a.slug);
  }
  return out;
}

/** The next free id: above every article's, and above the legacy database's highest product type id. */
export function nextId(articles: { id: number }[], floor = 0): number {
  return Math.max(floor, ...articles.map((a) => a.id)) + 1;
}

/** "July 27, 2023" for 2023-07-27. */
export function longDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y!, m! - 1, d!)).toLocaleDateString("en-US", { timeZone: "UTC", year: "numeric", month: "long", day: "numeric" });
}

/** Published articles, newest first: what the site shows. */
export function published(articles: Article[]): Article[] {
  return articles.filter((a) => a.status === "published").sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
}

/** Previous (older) and next (newer) published article, for the pager. */
export function neighbours(articles: Article[], slug: string): { previous?: Article; next?: Article } {
  const list = published(articles);
  const i = list.findIndex((a) => a.slug === slug);
  if (i < 0) return {};
  return { previous: list[i + 1], next: list[i - 1] };
}

/** Up to n other published articles, the same category first, newest first. */
export function related(articles: Article[], a: Article, n = 3): Article[] {
  const others = published(articles).filter((x) => x.slug !== a.slug);
  return [...others.filter((x) => x.category === a.category), ...others.filter((x) => x.category !== a.category)].slice(0, n);
}

/** The search-engine description: the summary, or the start of the first paragraph. */
export function description(a: Article, bodyText: string): string {
  if (a.summary) return a.summary;
  const plain = bodyText.replace(/\s+/g, " ").trim();
  return plain.length > 160 ? `${plain.slice(0, 157).replace(/\s+\S*$/, "")}…` : plain;
}
