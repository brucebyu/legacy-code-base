/**
 * The Jmix screens' rules, as pure functions (no database, network or clock). The API checks them
 * on every write; the screens use the same functions to fill fields as you type.
 */
import type { Format } from "./types.ts";

/**
 * The page-name rule of the Jmix build (AppUtils.convertNameToPath), copied exactly. The site build
 * has the same function (experiments/src/site/address.ts); a test keeps the two equal.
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

const FORMATS: Record<Format, { test: (v: string) => boolean; message: string }> = {
  year: { test: (v) => /^\d{4}$/.test(v), message: "Four digits, like 2019" },
  url: { test: (v) => /^https?:\/\/\S{3,}$/i.test(v), message: "Starts with http:// or https://" },
  urlOrPath: { test: (v) => /^(https?:\/\/\S+|\/\S*)$/i.test(v), message: "A web address (https://…) or a site path (/…)" },
  // Company.generalContactEmail's @Email pattern
  email: { test: (v) => /^[\w!#$%&'*+/=?`{|}~^-]+(?:\.[\w!#$%&'*+/=?`{|}~^-]+)*@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,6}$/.test(v), message: "Not an email address" },
};

/** The problem with a text value in a given format, or null. Empty values are always fine here. */
export function formatProblem(format: Format, value: string): string | null {
  if (value === "") return null;
  return FORMATS[format].test(value) ? null : FORMATS[format].message;
}

const year = (v: unknown) => (typeof v === "string" && /^\d{4}$/.test(v) ? Number(v) : null);

/**
 * CompanyEdit: the vegan year, vegan end year and closed year can't come before the start year.
 * Returns field -> message for each problem.
 */
export function yearOrderProblems(row: Record<string, unknown>): Record<string, string> {
  const start = year(row.start_date);
  const out: Record<string, string> = {};
  if (start === null) return out;
  const later = (field: string, what: string) => {
    const y = year(row[field]);
    if (y !== null && y < start) out[field] = `${what} can't be before the start year (${start})`;
  };
  later("vegan_year", "The vegan year");
  later("vegan_end_year", "The vegan end year");
  later("closed_year", "The closed year");
  return out;
}

export const STATUS = { active: 10, closed: 30 } as const;

/**
 * CompanyEdit, on changing the closed year: no closed year means Active, a closed year from the start
 * year on means Closed. Returns undefined when the status should stay as it is.
 */
export function statusForClosedYear(closedYear: string, startYear: string): number | undefined {
  if (closedYear.trim() === "") return STATUS.active;
  const closed = year(closedYear.trim());
  if (closed === null) return undefined;
  const start = year(startYear);
  return start === null || closed >= start ? STATUS.closed : undefined;
}

/** A notes URL with no notes gives the notes the word "Details" (the link text on the site). */
export function notesForNotesUrl(notesUrl: string | null | undefined, notes: string | null | undefined): string | undefined {
  return notesUrl && notesUrl.trim() !== "" && !(notes && notes.trim() !== "") ? "Details" : undefined;
}

/** The host of a URL without "www.", or null if it isn't a URL. */
export function hostOf(url: string): string | null {
  try {
    const host = new URL(url).hostname;
    return host ? host.replace(/^www\./, "") : null;
  } catch {
    return null;
  }
}

/** The domain StoreCarryProductEdit looks up: the host without www, and for Etsy the country part too (etsy.com/ca). */
export function sellUrlDomain(url: string): string | null {
  const host = hostOf(url.trim());
  if (!host) return null;
  if (host.includes("etsy.com")) {
    const segment = url.split("//")[1]?.split("/")[1];
    return segment ? `${host}/${segment}` : host;
  }
  return host;
}

/** AppConstEnum's social sites, in the order CompanyEdit fills company_social1–3. */
export const SOCIAL_DOMAINS = [
  "facebook.com", "twitter.com", "instagram.com", "linkedin.com", "pinterest.com",
  "youtube.com", "tiktok.com", "meetup.com", "xiaohongshu.com", "douyin.com",
] as const;

export function isSocialUrl(url: string): boolean {
  const host = hostOf(url);
  return host !== null && (SOCIAL_DOMAINS as readonly string[]).includes(host);
}

const decode = (s: string) =>
  s.replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g, (_, e: string) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", apos: "'", nbsp: " " })[e]!)
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)));

/**
 * What CompanyEdit takes from a company's home page: its title, and up to three social links,
 * the first link to each social site in SOCIAL_DOMAINS order. Image links and share links are skipped.
 */
export function parsePageInfo(html: string, pageUrl: string): { title: string; socials: string[] } {
  const title = decode(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? "").replace(/\s+/g, " ").trim();
  const hrefs = [...html.matchAll(/<a\b[^>]*?\bhref\s*=\s*("([^"]*)"|'([^']*)')/gi)].map((m) => decode(m[2] ?? m[3] ?? ""));
  const socials: string[] = [];
  for (const domain of SOCIAL_DOMAINS) {
    const href = hrefs.find((h) => h.includes(domain) && !/\.(jpg|png)$/i.test(h) && !h.includes("=http") && !h.includes("+http"));
    if (!href) continue;
    try {
      const abs = new URL(href, pageUrl).href;
      if (!socials.includes(abs)) socials.push(abs);
    } catch {
      continue;
    }
    if (socials.length === 3) break;
  }
  return { title, socials };
}

/** The fields of `next` that differ from `previous`: what an edit actually changes. */
export function changedFields(next: Record<string, unknown>, previous: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(next)) {
    if (k === "id") continue;
    const before = previous[k] ?? null;
    const after = v === undefined ? null : v;
    if (JSON.stringify(before) !== JSON.stringify(after)) out[k] = after;
  }
  return out;
}
