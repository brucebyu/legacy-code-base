/**
 * The article text format: a small Markdown, written for the site's articles. Pure.
 *
 *   ## Heading / ### Smaller heading      paragraphs (blank line between)       - list / 1. list
 *   **bold**  *italic*  `code`            [text](https://…)  [text](/resources/vegan-recipes)
 *   [[org:folke]]  [[store:etsy|Etsy]]    a site page by its page name: checked, and its name filled in
 *   ![alt](post497-photo.webp "caption")  a photo                                > quote      ---
 *   <table> … </table>                    an HTML block (tables, charts): used as written
 *   \# \* \_ \[                           a character shown as itself, not read as formatting
 *
 * Text is escaped: `<` in a sentence shows as `<`. Only HTML blocks pass through, so only trusted
 * authors (the site's owner and editors) write articles.
 */
import { slug } from "../site/address.ts";

/** A site page an article links to, by kind and page name: [[org:folke]]. */
export interface SiteLink {
  kind: string;
  name: string;
}

export interface Rendered {
  html: string;
  /** The h2 headings, for "On this page". */
  toc: { id: string; text: string }[];
  /** Every [[kind:name]] link, in order. */
  links: SiteLink[];
  problems: string[];
}

export interface RenderOptions {
  /** A [[kind:name]] link: its address and page title, or undefined if there's no such page. */
  sitePage: (link: SiteLink) => { path: string; title: string } | undefined;
  /** How a site path (/orgs/folke) is written from this page (relative in folder mode). */
  href: (path: string) => string;
  /** How a photo file name becomes its address. */
  image: (file: string) => string;
  /** How a file under assets/ (img/shots/…) is written from this page. */
  asset: (file: string) => string;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The id a heading gets: its words, lowercase, joined by hyphens ("- Certified Vegan Products" -> certified-vegan-products). */
export function headingId(text: string): string {
  return slug(text).replace(/-{2,}/g, "-").replace(/^-+|-+$/g, "") || "section";
}

const SAFE_URL = /^(https?:\/\/|mailto:|\/|#)/i;

function inline(text: string, o: RenderOptions, out: Rendered): string {
  // Code and backslash escapes (\# \* \_ …) first, so nothing in them is read as formatting.
  const codes: string[] = [];
  const keep = (html: string) => `\u0000${codes.push(html) - 1}\u0000`;
  let s = text
    .replace(/`([^`]+)`/g, (_, c: string) => keep(`<code>${esc(c)}</code>`))
    .replace(/\\([\\`*_[\]#>+\-.!|])/g, (_, ch: string) => keep(esc(ch)));
  s = esc(s);
  s = s.replace(/\[\[([a-z-]+):([^\]|]+?)(?:\|([^\]]+))?\]\]/g, (_, kind: string, name: string, label?: string) => {
    const link = { kind, name: name.trim() };
    out.links.push(link);
    const page = o.sitePage(link);
    if (!page) {
      out.problems.push(`No such page: [[${kind}:${link.name}]]`);
      return label ?? link.name;
    }
    return `<a href="${esc(o.href(page.path))}">${label ?? esc(page.title)}</a>`;
  });
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label: string, url: string) => {
    const u = url.replace(/&amp;/g, "&");
    if (!SAFE_URL.test(u)) {
      out.problems.push(`Link not allowed: ${u}`);
      return label;
    }
    const target = u.startsWith("/assets/") ? o.asset(u.slice("/assets/".length)) : u.startsWith("/") ? o.href(u) : u;
    const external = /^https?:/i.test(u) ? ' rel="noopener"' : "";
    return `<a href="${esc(target)}"${external}>${label}</a>`;
  });
  s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/(^|[^\w*])\*(?!\s)(.+?)\*(?!\w)/g, "$1<em>$2</em>").replace(/(^|\W)_(?!\s)(.+?)_(?!\w)/g, "$1<em>$2</em>");
  s = s.replace(/ {2,}\n|\\\n/g, "<br>\n");
  return s.replace(/\u0000(\d+)\u0000/g, (_, i: string) => codes[Number(i)]!);
}

/** In an HTML block, site paths and photo names follow the page's link style too. */
function htmlBlock(block: string, o: RenderOptions): string {
  return block
    .replace(/\bhref="(\/[^"]*)"/g, (_, p: string) => `href="${esc(p.startsWith("/assets/") ? o.asset(p.slice(8)) : o.href(p))}"`)
    .replace(/\b(src|srcset)="([^"]*)"/g, (_, attr: string, value: string) =>
      `${attr}="${value
        .replace(/(^|[\s,])posts\/([\w.-]+)/g, (__, before: string, f: string) => `${before}${esc(o.image(f))}`)
        .replace(/(^|[\s,])\/assets\/([\w./-]+)/g, (__, before: string, f: string) => `${before}${esc(o.asset(f))}`)}"`);
}

export function renderMarkdown(text: string, o: RenderOptions): Rendered {
  const out: Rendered = { html: "", toc: [], links: [], problems: [] };
  const ids = new Set<string>();
  const html: string[] = [];
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  let i = 0;

  const until = (stop: (l: string) => boolean) => {
    const got: string[] = [];
    while (i < lines.length && !stop(lines[i]!)) got.push(lines[i++]!);
    return got;
  };
  const blank = (l: string) => l.trim() === "";
  const isList = (l: string) => /^\s*([-*]|\d+\.)\s+/.test(l);
  const startsBlock = (l: string) => /^(#{2,3}\s|>|---\s*$|!\[|<|\s*([-*]|\d+\.)\s+)/.test(l);

  while (i < lines.length) {
    const line = lines[i]!;
    if (blank(line)) {
      i++;
      continue;
    }
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^(#{2,3})\s+(.+?)\s*#*$/))) {
      i++;
      const level = m[1]!.length;
      const text = m[2]!;
      let id = headingId(text);
      for (let n = 2; ids.has(id); n++) id = `${headingId(text)}-${n}`;
      ids.add(id);
      if (level === 2) out.toc.push({ id, text: text.replace(/[*_`]/g, "") });
      html.push(`<h${level} id="${id}">${inline(text, o, out)}</h${level}>`);
    } else if (line.startsWith("#") && /^#\s/.test(line)) {
      i++;
      out.problems.push(`One # is the page title, which comes from the title line: use ## for headings ("${line.slice(0, 40)}")`);
    } else if (/^---\s*$/.test(line)) {
      i++;
      html.push("<hr>");
    } else if (line.startsWith("<")) {
      html.push(htmlBlock(until(blank).join("\n"), o));
    } else if ((m = line.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\s*$/))) {
      i++;
      const caption = m[3] ? `<figcaption>${inline(m[3], o, out)}</figcaption>` : "";
      html.push(`<figure><img src="${esc(o.image(m[2]!))}" alt="${esc(m[1]!)}" loading="lazy" decoding="async">${caption}</figure>`);
    } else if (line.startsWith(">")) {
      const quote = until((l) => !l.startsWith(">")).map((l) => l.replace(/^>\s?/, ""));
      html.push(`<blockquote><p>${inline(quote.join("\n"), o, out)}</p></blockquote>`);
    } else if (isList(line)) {
      const ordered = /^\s*\d+\./.test(line);
      const items: string[] = [];
      while (i < lines.length && (isList(lines[i]!) || (/^\s{2,}\S/.test(lines[i]!) && items.length))) {
        const l = lines[i++]!;
        if (isList(l)) items.push(l.replace(/^\s*([-*]|\d+\.)\s+/, ""));
        else items[items.length - 1] += `\n${l.trim()}`;
      }
      const tag = ordered ? "ol" : "ul";
      html.push(`<${tag}>${items.map((it) => `<li>${inline(it, o, out)}</li>`).join("")}</${tag}>`);
    } else {
      const para = [line, ...(i++, until((l) => blank(l) || startsBlock(l)))];
      html.push(`<p>${inline(para.join("\n"), o, out)}</p>`);
    }
  }
  out.html = html.join("\n");
  return out;
}
