/**
 * One-off help for moving the existing articles: the design's article HTML (posts/*.html, the
 * `prose` part) into the article Markdown. Text becomes Markdown; tables, charts and other blocks
 * stay as HTML blocks; links to site pages become [[kind:page-name|text]] so they're checked. Pure.
 */

/** The design's folders, and the link kind each one is. */
const FOLDER_KIND: Record<string, string> = {
  orgs: "org", stores: "store", posts: "post", "post-cats": "post-cat", "product-types": "product-type",
  "product-cats": "product-cat", resources: "resource", "resource-cats": "resource-cat", services: "service", "service-cats": "service-cat",
};

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", ndash: "–", mdash: "—", hellip: "…" };
export const decodeEntities = (s: string) =>
  s.replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi, (m, e: string) =>
    e[0] === "#" ? String.fromCodePoint(e[1]?.toLowerCase() === "x" ? parseInt(e.slice(2), 16) : Number(e.slice(1))) : (ENTITIES[e] ?? m));

/** A design link (relative, .html) as a site path or a page-name link. */
export function convertHref(href: string): { site?: { kind: string; name: string }; url: string } {
  const h = decodeEntities(href);
  const m = /^(?:\.\.\/)*([a-z-]+)\/([a-z0-9-]+)\.html(#.*)?$/.exec(h);
  if (m && FOLDER_KIND[m[1]!] && !m[3]) return { site: { kind: FOLDER_KIND[m[1]!]!, name: m[2]! }, url: `/${m[1]}/${m[2]}` };
  const asset = /^(?:\.\.\/)*assets\/(.+)$/.exec(h);
  if (asset) return { url: `/assets/${asset[1]}` };
  const top = /^(?:\.\.\/)*([a-z0-9/-]+)\.html(\?[^#]*)?(#.*)?$/.exec(h);
  if (top) return { url: `/${top[1] === "index" ? "" : top[1]}${top[2] ?? ""}${top[3] ?? ""}` };
  return { url: h };
}

/** Site links and photo paths inside an HTML block, in the form the article format reads back. */
export function convertHtmlBlock(html: string): string {
  return html
    .replace(/(?:\.\.\/)*assets\/img\/posts\//g, "posts/")
    .replace(/(["\s,])(?:\.\.\/)+assets\//g, "$1/assets/")
    .replace(/\bhref="([^"]+)"/g, (all, h: string) => (/^(https?:|mailto:|#)/.test(h) ? all : `href="${convertHref(h).url}"`));
}

interface Node {
  tag: string; // "" for text
  attrs: string;
  children: Node[];
  text: string;
  outer: string;
}

const VOID = new Set(["br", "img", "hr", "input", "meta", "link", "source", "wbr", "path", "rect", "line", "circle", "polyline", "stop"]);

/** A small HTML reader: enough for the design's article text. */
export function parseHtml(html: string): Node[] {
  const root: Node = { tag: "#root", attrs: "", children: [], text: "", outer: "" };
  const stack: { node: Node; start: number }[] = [{ node: root, start: 0 }];
  const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b([^>]*?)(\/?)>|([^<]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const top = stack[stack.length - 1]!;
    if (m[0].startsWith("<!--")) continue;
    if (m[5] !== undefined) {
      top.node.children.push({ tag: "", attrs: "", children: [], text: decodeEntities(m[5]), outer: m[5] });
      continue;
    }
    const tag = m[2]!.toLowerCase();
    if (m[1]) {
      // a closing tag: close up to the matching open one
      const i = stack.map((s) => s.node.tag).lastIndexOf(tag);
      if (i <= 0) continue;
      while (stack.length > i) {
        const done = stack.pop()!;
        done.node.outer = html.slice(done.start, re.lastIndex);
      }
      continue;
    }
    const node: Node = { tag, attrs: m[3]!, children: [], text: "", outer: m[0] };
    top.node.children.push(node);
    if (!VOID.has(tag) && !m[4]) stack.push({ node, start: m.index });
  }
  return root.children;
}

const attr = (n: Node, name: string) => new RegExp(`\\b${name}="([^"]*)"`).exec(n.attrs)?.[1];

function inlineMd(nodes: Node[]): string {
  return nodes
    .map((n) => {
      if (n.tag === "") return n.text.replace(/\s+/g, " ");
      const inner = () => inlineMd(n.children);
      switch (n.tag) {
        case "strong": case "b": return inner().trim() ? `**${inner().trim()}**` : "";
        case "em": case "i": return inner().trim() ? `*${inner().trim()}*` : "";
        case "code": return `\`${inner()}\``;
        case "br": return "  \n";
        case "a": {
          const href = attr(n, "href") ?? "";
          const text = inner().trim();
          const c = convertHref(href);
          if (c.site) return `[[${c.site.kind}:${c.site.name}|${text}]]`;
          return `[${text}](${c.url})`;
        }
        default: return inner();
      }
    })
    .join("");
}

const BLOCK_AS_HTML = new Set(["table", "figure", "svg", "details", "div", "section", "aside", "iframe", "video", "dl", "form"]);

/** The design's `prose` HTML as article Markdown. */
export function htmlToMarkdown(html: string): string {
  const out: string[] = [];
  for (const n of parseHtml(html)) {
    if (n.tag === "" && n.text.trim() === "") continue;
    switch (n.tag) {
      case "p": {
        const t = inlineMd(n.children).trim();
        if (t) out.push(t.replace(/^(#|>|-|\d+\.)\s/, "\\$1 "));
        break;
      }
      case "h2": case "h3": case "h4":
        out.push(`${n.tag === "h2" ? "##" : "###"} ${inlineMd(n.children).trim()}`);
        break;
      case "ul": case "ol": {
        let k = 0;
        const items = n.children.filter((c) => c.tag === "li").map((li) => `${n.tag === "ol" ? `${++k}.` : "-"} ${inlineMd(li.children).trim().replace(/\n/g, "\n  ")}`);
        out.push(items.join("\n"));
        break;
      }
      case "blockquote":
        out.push(`> ${inlineMd(n.children).trim()}`);
        break;
      case "hr":
        out.push("---");
        break;
      case "":
        out.push(n.text.trim());
        break;
      default:
        if (BLOCK_AS_HTML.has(n.tag)) out.push(convertHtmlBlock(n.outer.trim()).replace(/\n\s*\n/g, "\n"));
        else out.push(inlineMd([n]).trim());
    }
  }
  return out.filter(Boolean).join("\n\n") + "\n";
}
