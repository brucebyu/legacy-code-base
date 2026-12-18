import assert from "node:assert/strict";
import { test } from "node:test";
import { headingId, renderMarkdown, type RenderOptions } from "../../src/blog/markdown.ts";

const PAGES: Record<string, { path: string; title: string }> = {
  "org:folke": { path: "/orgs/folke", title: "Folke" },
  "post:fall-updates-are-here": { path: "/posts/fall-updates-are-here", title: "Fall Updates are Here!" },
};
const opts: RenderOptions = {
  sitePage: (l) => PAGES[`${l.kind}:${l.name}`],
  href: (p) => `..${p}.html`,
  image: (f) => `../assets/img/posts/${f}`,
  asset: (f) => `../assets/${f}`,
};
const md = (s: string) => renderMarkdown(s, opts);

test("paragraphs, headings with ids, and the table of contents from the ## headings", () => {
  const r = md("First line\nsame paragraph.\n\n## - Certified Vegan Products\n\nText.\n\n### Smaller\n\n## Due *Diligence*");
  assert.equal(
    r.html,
    [
      "<p>First line\nsame paragraph.</p>",
      '<h2 id="certified-vegan-products">- Certified Vegan Products</h2>',
      "<p>Text.</p>",
      '<h3 id="smaller">Smaller</h3>',
      '<h2 id="due-diligence">Due <em>Diligence</em></h2>',
    ].join("\n"),
  );
  assert.deepEqual(r.toc, [{ id: "certified-vegan-products", text: "- Certified Vegan Products" }, { id: "due-diligence", text: "Due Diligence" }]);
});

test("the same heading twice gets two ids", () => {
  assert.deepEqual(md("## Notes\n\n## Notes").toc.map((t) => t.id), ["notes", "notes-2"]);
});

test("text is escaped: HTML typed in a sentence shows as text", () => {
  assert.equal(md('Use <script>alert("x")</script> & more').html, "<p>Use &lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; more</p>");
});

test("bold, italic, code (with nothing read as formatting inside it), line breaks", () => {
  assert.equal(md("**bold** *it* _also_ `a*b*c` end  \nnext").html, "<p><strong>bold</strong> <em>it</em> <em>also</em> <code>a*b*c</code> end<br>\nnext</p>");
});

test("site links by page name: checked, named, written in the page's link style", () => {
  const r = md("See [[org:folke]], [[post:fall-updates-are-here|the fall news]] and [[org:nobody]].");
  assert.equal(r.html, '<p>See <a href="../orgs/folke.html">Folke</a>, <a href="../posts/fall-updates-are-here.html">the fall news</a> and nobody.</p>');
  assert.deepEqual(r.links, [{ kind: "org", name: "folke" }, { kind: "post", name: "fall-updates-are-here" }, { kind: "org", name: "nobody" }]);
  assert.deepEqual(r.problems, ["No such page: [[org:nobody]]"]);
});

test("ordinary links: web, site paths, anchors, assets; anything else is refused", () => {
  const r = md("[a](https://x.org/?a=1&b=2) [b](/search?q=world) [c](#top) [d](/assets/img/shots/q1.webp) [e](javascript:void)");
  assert.equal(
    r.html,
    '<p><a href="https://x.org/?a=1&amp;b=2" rel="noopener">a</a> <a href="../search?q=world.html">b</a> <a href="#top">c</a> <a href="../assets/img/shots/q1.webp">d</a> e</p>',
  );
  assert.deepEqual(r.problems, ["Link not allowed: javascript:void"]);
});

test("lists, ordered lists, item lines that continue, quotes, rules", () => {
  assert.equal(md("- one\n- two\n  still two\n\n1. first\n2. second").html, "<ul><li>one</li><li>two\nstill two</li></ul>\n<ol><li>first</li><li>second</li></ol>");
  assert.equal(md("> wise\n> words\n\n---").html, "<blockquote><p>wise\nwords</p></blockquote>\n<hr>");
});

test("a photo with a caption becomes a figure", () => {
  assert.equal(md('![Oat fields](oats.webp "Oats near *Delta*, BC")').html, '<figure><img src="../assets/img/posts/oats.webp" alt="Oat fields" loading="lazy" decoding="async"><figcaption>Oats near <em>Delta</em>, BC</figcaption></figure>');
});

test("an HTML block passes through, with its site links, photos and assets in the page's link style", () => {
  const block = '<table><tr><td><a href="/orgs/folke">Folke</a> <img src="posts/a-900.webp" srcset="posts/a-900.webp 900w, posts/a-1600.webp 1600w"> <img src="/assets/img/shots/q.webp"></td></tr></table>';
  assert.equal(
    md(block).html,
    '<table><tr><td><a href="../orgs/folke.html">Folke</a> <img src="../assets/img/posts/a-900.webp" srcset="../assets/img/posts/a-900.webp 900w, ../assets/img/posts/a-1600.webp 1600w"> <img src="../assets/img/shots/q.webp"></td></tr></table>',
  );
});

test("a backslash shows a character as itself", () => {
  assert.equal(md("\\# not a heading, \\*not italic\\*, \\[[org:folke]]").html, "<p># not a heading, *not italic*, [[org:folke]]</p>");
});

test("a single # is refused: the title comes from the header", () => {
  assert.match(md("# Title again").problems[0]!, /use ## for headings/);
});

test("headingId: words, lowercase, single hyphens", () => {
  assert.equal(headingId("- Certified Vegan Products"), "certified-vegan-products");
  assert.equal(headingId("Q&A: 5 tips"), "qanda-5-tips");
  assert.equal(headingId("!!!"), "section");
});
