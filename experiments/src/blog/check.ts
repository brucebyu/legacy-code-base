/**
 * What's wrong with an article: broken site links, links that aren't allowed, missing photos.
 * The same check runs in the preview (shown on the page), `npm run check-posts`, and the build
 * (a published article with problems stops the build; a draft only warns).
 */
import type { Article } from "./article.ts";
import { renderMarkdown } from "./markdown.ts";
import type { SitePages } from "./site-pages.ts";

/** The photo files an article needs: its header sizes, plus every photo in its text. */
export function photosOf(a: Article): string[] {
  const files = a.image ? [`${a.image}-1600.webp`, `${a.image}-900.webp`, `${a.image}-s.webp`] : [];
  for (const m of a.body.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)) if (!/^https?:/.test(m[1]!)) files.push(m[1]!);
  for (const m of a.body.matchAll(/(?:^|[\s,"])posts\/([\w.-]+\.(?:webp|png|jpe?g|gif|svg))/g)) files.push(m[1]!);
  return [...new Set(files)];
}

export function articleProblems(a: Article, pages: SitePages, photoExists: (file: string) => boolean): string[] {
  const body = renderMarkdown(a.body, { sitePage: (l) => pages.find(l), href: (p) => p, image: (f) => f, asset: (f) => f });
  const missing = photosOf(a).filter((f) => !photoExists(f)).map((f) => `Photo not found: ${f} (put it in content/posts/images/)`);
  return [...body.problems, ...missing];
}

export interface CheckResult {
  /** Problems in published articles: these stop the build. */
  blocking: string[];
  /** Problems in drafts, and notes. */
  warnings: string[];
}

export function checkAll(
  articles: Article[],
  fileProblems: Record<string, string[]>,
  pages: SitePages,
  photoExists: (file: string) => boolean,
): CheckResult {
  const out: CheckResult = { blocking: [], warnings: [] };
  for (const [file, problems] of Object.entries(fileProblems)) {
    // A file that can't be read at all can't be published: always blocking.
    for (const p of problems) out.blocking.push(`${file}: ${p}`);
  }
  for (const a of articles) {
    const list = a.status === "published" ? out.blocking : out.warnings;
    for (const p of articleProblems(a, pages, photoExists)) list.push(`${a.slug}.md${a.status === "draft" ? " (draft)" : ""}: ${p}`);
  }
  return out;
}
