import assert from "node:assert/strict";
import { test } from "node:test";
import { convertHref, convertHtmlBlock, decodeEntities, htmlToMarkdown, parseHtml } from "../../src/blog/from-html.ts";

test("convertHref: design links become page-name links or site paths", () => {
  assert.deepEqual(convertHref("../orgs/folke.html"), { site: { kind: "org", name: "folke" }, url: "/orgs/folke" });
  assert.deepEqual(convertHref("../resources/vegan-recipes.html"), { site: { kind: "resource", name: "vegan-recipes" }, url: "/resources/vegan-recipes" });
  assert.deepEqual(convertHref("../search.html?q=world"), { url: "/search?q=world" });
  assert.deepEqual(convertHref("../index.html"), { url: "/" });
  assert.deepEqual(convertHref("../assets/img/shots/p870/q1.webp"), { url: "/assets/img/shots/p870/q1.webp" });
  assert.deepEqual(convertHref("https://x.org/a?b=1&amp;c=2"), { url: "https://x.org/a?b=1&c=2" });
});

test("decodeEntities", () => {
  assert.equal(decodeEntities("Ben &amp; Jerry&rsquo;s &#8212; &#x41;"), "Ben & Jerry’s — A");
});

test("parseHtml keeps the structure, including blocks it doesn't understand", () => {
  const nodes = parseHtml('<p>a <b>b</b></p><table><tr><td>1</td></tr></table><!-- note --><br>');
  assert.deepEqual(nodes.map((n) => n.tag), ["p", "table", "br"]);
  assert.equal(nodes[1]!.outer, "<table><tr><td>1</td></tr></table>");
});

test("htmlToMarkdown: text, headings, lists and links become Markdown", () => {
  const html = `<p>Find <a href="../orgs/folke.html">Folke</a> and <a href="https://x.org">more</a>, <strong>now</strong> <em>really</em>.<br>Next line</p>
<h2 id="x">- Certified Vegan</h2><ul><li>One</li> <li>Two <b>bold</b></li></ul><ol><li>First</li></ol>`;
  assert.equal(
    htmlToMarkdown(html),
    "Find [[org:folke|Folke]] and [more](https://x.org), **now** *really*.  \nNext line\n\n## - Certified Vegan\n\n- One\n- Two **bold**\n\n1. First\n",
  );
});

test("htmlToMarkdown: tables, charts and figures stay as HTML blocks, with paths the article format reads", () => {
  const html = '<figure><img src="../assets/img/posts/post870-chart.webp" alt=""><figcaption>Chart</figcaption></figure><table><tr><td><a href="../stores/etsy.html">Etsy</a> <a href="../assets/img/shots/a.webp">shot</a></td></tr></table>';
  assert.equal(
    htmlToMarkdown(html),
    '<figure><img src="posts/post870-chart.webp" alt=""><figcaption>Chart</figcaption></figure>\n\n<table><tr><td><a href="/stores/etsy">Etsy</a> <a href="/assets/img/shots/a.webp">shot</a></td></tr></table>\n',
  );
});

test("htmlToMarkdown: a paragraph that starts like Markdown isn't read as Markdown", () => {
  assert.equal(htmlToMarkdown("<p># not a heading</p>"), "\\# not a heading\n");
});

test("convertHtmlBlock leaves web, mail and anchor links alone", () => {
  assert.equal(convertHtmlBlock('<a href="https://x.org">a</a><a href="#top">b</a><a href="mailto:x@y.z">c</a>'), '<a href="https://x.org">a</a><a href="#top">b</a><a href="mailto:x@y.z">c</a>');
});
