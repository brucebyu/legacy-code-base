/**
 * Page addresses: the one place that knows where every page lives.
 *
 * A page is named by its site path without extension ("/world/canada/british-columbia/vancouver").
 * Two output modes:
 *   "folder"  relative links with .html, so the built pages open by double-click (like the samples)
 *   "site"    clean root links ("/orgs/folke"), as in prod on Cloudflare Pages
 */
export type Mode = "folder" | "site";

export const SITE_ORIGIN = "https://yuveganlife.com";

/**
 * The page-name rule of the Jmix build (AppUtils.convertNameToPath), copied exactly:
 * & becomes "and", accents are dropped, anything but letters, digits, hyphens and spaces is removed,
 * then each space becomes a hyphen. Repeated hyphens are kept on purpose: 80 prod pages have them
 * (copper-branch---rue-de-rennes, long-live-mac--cheeze); tidying them would break those addresses.
 */
export function slug(name: string): string {
  return name
    .replaceAll("&", "and")
    .normalize("NFD")
    .replace(/[^\x00-\x7F]/g, "")
    .replace(/[^a-zA-Z0-9\-\s]+/g, "")
    .trim()
    .replaceAll(" ", "-")
    .toLowerCase();
}

export type TopPage = "food" | "lifestyle" | "services" | "world" | "posts" | "resources" | "about" | "search" | "disclaimer";

export const page = {
  home: () => "/",
  top: (name: TopPage) => `/${name}`,
  org: (pageSlug: string) => `/orgs/${pageSlug}`,
  store: (pageSlug: string) => `/stores/${pageSlug}`,
  post: (pageSlug: string) => `/posts/${pageSlug}`,
  country: (country: string) => `/world/${slug(country)}`,
  state: (country: string, state: string) => `/world/${slug(country)}/${slug(state)}`,
  city: (country: string, state: string, city: string) => `/world/${slug(country)}/${slug(state)}/${slug(city)}`,
};

/** A link from the page at `from` to the page `to` (both site paths), with an optional #anchor. */
export function href(from: string, to: string, mode: Mode, anchor?: string): string {
  // A path may carry its own ?query or #anchor (/search?q=world): the .html goes before them.
  const cut = to.search(/[?#]/);
  const path = cut >= 0 ? to.slice(0, cut) : to;
  const suffix = (cut >= 0 ? to.slice(cut) : "") + (anchor ? `#${anchor}` : "");
  if (mode === "site") return path + suffix;
  const file = path === "/" ? "index.html" : `${path.slice(1)}.html`;
  return toRoot(from) + file + suffix;
}

/** A file under assets/ (css/site.css, img/brand/…), linked from the page at `from`. */
export function asset(from: string, file: string, mode: Mode): string {
  return mode === "site" ? `/assets/${file}` : `${toRoot(from)}assets/${file}`;
}

/** The full public address, for canonical links, og:url and sitemaps. Always the clean form. */
export function canonical(to: string): string {
  return SITE_ORIGIN + to;
}

function toRoot(from: string): string {
  const depth = from.split("/").filter(Boolean).length - 1;
  return "../".repeat(Math.max(depth, 0));
}
