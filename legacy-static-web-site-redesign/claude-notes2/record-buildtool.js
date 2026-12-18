// Records: own templates + JS build (decided), automatic publishing with static pages, checked Cloudflare file limits.
const fs = require('fs');
const file = process.argv[2];
let page = fs.readFileSync(file, 'utf8');
const swap = (from, to) => { if (!page.includes(from)) throw new Error('missing: ' + from.slice(0, 90)); page = page.replace(from, to); };

/* decisions table */
swap('<tr><td>Build tool</td><td><strong>Astro recommended</strong> over extending <code>build.cjs</code>; Next.js not a good fit (section 6.2). <strong>Open:</strong> your choice.</td></tr>',
  '<tr><td>Build tool</td><td><strong>Your own templates and JavaScript build</strong> (the <code>build.cjs</code> approach), decided 2026-12-16. Astro and Next.js were considered and not used (sections 6.1–6.3).</td></tr>' +
  '<tr><td>Static hosting product</td><td><strong>Workers with static files recommended</strong> over Cloudflare Pages: 100,000 files per project on the $5 Workers Paid plan (section 7.2). <strong>Open:</strong> your choice.</td></tr>');

/* section 3.4: corrected B2 conditions */
swap('<p><strong>B2 would become the better choice if</strong> news must appear within minutes without you approving it (fully automatic publishing), pages × languages pass the file limit even on the paid plan, or pages need to change per visitor. None applies in phase 1.</p>',
  '<p><strong>B2 would become the better choice if</strong> news must appear within <strong>seconds</strong>, builds become too long or too frequent to run, pages × languages pass 100,000 files per project, or pages need to change per visitor. None applies in phase 1. Fully automatic publishing alone does <strong>not</strong> need B2 (section 6.4).</p>');

/* section 6 first bullet */
swap('<li><strong>One build tool, in JavaScript:</strong> Astro (recommended) or an extended <code>build.cjs</code>; compared in 6.2. Either way it reads D1, writes every page in both languages plus the search data, and the templates are rewritten from the current "Best So far" pages. <strong>Thymeleaf goes.</strong> One generator only.</li>',
  '<li><strong>Your own templates and JavaScript build</strong> (decided 2026-12-16; the <code>build.cjs</code> approach, see 6.3). It reads D1, writes every page in both languages plus the search data; the templates are rewritten from the current "Best So far" pages. <strong>Thymeleaf goes.</strong> One generator only.</li>');

/* 6.2 recommendation line → history of the choice, then 6.3 decision and 6.4 automatic publishing */
swap('<li><strong>Recommendation: Astro.</strong> If the full rebuild ever gets too slow, build only the news pages more often, or move news pages to on-demand. Choose <code>build.cjs</code> instead for no framework at all and partial builds from day one.</li></ul>',
  `<li><strong>Recommendation at the time: Astro.</strong> Choose <code>build.cjs</code> for no framework at all and partial builds from day one.</li></ul>

<h3 id="6-3-decision-own-templates-and-javascript">6.3 Decision: own templates and JavaScript</h3>
<p>Decided 2026-12-16: the site is built with your own templates and JavaScript (extending the <code>build.cjs</code> approach), not Astro or Next.js. What that keeps: fast builds, easy partial builds, no framework to learn or upgrade, pages that open from a folder.</p>
<p><strong>Make up for what Astro would have given:</strong></p>
<ul><li><strong>Escaping by default (most important):</strong> write templates with one tagged-template helper, for example <code>html\`&lt;h2&gt;\${title}&lt;/h2&gt;\`</code>, that escapes every inserted value automatically. Trusted HTML (your own parts, article bodies cleaned at import) goes in only through an explicit <code>raw()</code>. News feeds and submissions then can't put code on a page by mistake.</li>
<li><strong>Templates as small functions per part:</strong> header, footer, left menu, list row, news item, share buttons, one function each, in their own files, so each is written once for both languages.</li>
<li><strong>Dev preview:</strong> the existing <code>tools/serve.cjs</code> plus a watch mode that rebuilds the changed page kind when a template is saved.</li>
<li><strong>Images:</strong> keep a build step that resizes and converts (WebP), writing a manifest the templates read.</li>
<li><strong>Cache-busting:</strong> the build adds a content hash to CSS and JS addresses (<code>site.3f9a.css</code>), so <code>_headers</code> can cache them for a long time.</li>
<li><strong>Partial builds:</strong> design the build from the start so it can write only the pages a change touches (through the <code>links</code> table).</li>
<li><strong>B2 still possible:</strong> page functions take data and return HTML, so a Worker can call the same functions for one page kind later.</li></ul>

<h3 id="6-4-automatic-publishing-with-static-pages">6.4 Automatic publishing with static pages</h3>
<p>Pre-built static pages work without an approval step too: <strong>collector finds new items → publishes them automatically → starts a build → deploy.</strong> News appears in about the collector's interval plus a few minutes (for example, collecting every 15 minutes with a 2–3 minute build: live in under 20 minutes).</p>
<ul><li><strong>Build only when something new arrived</strong>, grouping items: at most one build every 15–30 minutes, not one per item.</li>
<li><strong>Build minutes:</strong> GitHub Actions gives 2,000 free minutes a month for a private repository (unlimited for public ones). A 3-minute build every 30 minutes all day would be about 4,300 minutes a month: too many for a private repository. Building only when there is news, partial builds, or a public repository avoid that.</li>
<li><strong>Partial builds matter most here:</strong> rebuilding only the touched pages keeps each build to seconds (a strength of the own-build choice).</li>
<li><strong>Automatic publishing skips your review:</strong> spam, wrong links and content that breaks Chinese rules would go live by themselves. Safer middle way: publish automatically only from a list of trusted sources; everything else goes to the News inbox.</li></ul>`);

/* 7.2 file limits */
swap('<li><strong>File limits:</strong> 20,000 files per project on the free plan; the paid plan raises it (believed 100,000; check). If a project nears its limit, a page kind (for example products) can move to its own project by subdomain or route.</li>',
  `<li><strong>File limits</strong> (checked in Cloudflare's docs, updated 28 Nov and 15 Dec 2026):
<div class="table"><table><thead><tr><th></th><th>Free</th><th>Paid</th></tr></thead><tbody>
<tr><td>Cloudflare Pages, files per site</td><td>20,000</td><td>100,000 on "paid plans (such as Pro, Business, and Enterprise)"</td></tr>
<tr><td>Workers with static files, files per version</td><td>20,000</td><td><strong>100,000 on Workers Paid ($5/month)</strong>; needs Wrangler 4.34.0 or newer</td></tr>
<tr><td>Largest single file</td><td>25 MiB</td><td>25 MiB</td></tr>
<tr><td><code>_redirects</code> rules</td><td>2,000 static + 100 dynamic</td><td>same</td></tr>
<tr><td>Pages builds per month</td><td>500</td><td>Pro 5,000; Business 20,000</td></tr>
</tbody></table></div>
For Pages, "paid" means Cloudflare's website plans (Pro is a separate subscription per domain, around $20+ a month), not the $5 Workers plan; the Pages docs don't say whether the $5 plan raises the Pages limit. The Workers docs say plainly that Workers Paid allows 100,000 files. The Pages build limits count builds Cloudflare runs from Git; the docs don't say whether uploads from your own build count.</li>
<li><strong>Recommended: host both sites as Workers with static files</strong> (same plain files, free and unlimited to serve). The limit is per project, so per language: 100,000 for <code>yuveganlife.com</code> and another 100,000 for <code>zh.yuveganlife.com</code>. With images in R2, each language can grow to nearly 100,000 pages, about 25 times today's 3,500. If a project still nears its limit, a page kind (for example products) can move to its own project by subdomain or route.</li>`);

/* costs */
swap('D1 up to 10 GB with 30-day Time Travel, higher file limit per project.',
  'D1 up to 10 GB with 30-day Time Travel, 100,000 static files per Workers project.');

/* phases */
swap('build tool (Astro recommended, or <code>build.cjs</code>) with templates from the "Best So far" pages;',
  'own templates and JavaScript build (escaping by default) with templates from the "Best So far" pages;');

/* history */
swap('<td>A JavaScript build tool (Astro recommended, or <code>build.cjs</code>)</td><td>Once Java goes, a JavaScript builder fits; the templates are rewritten from the "Best So far" pages either way</td>',
  '<td>Own templates and JavaScript build</td><td>Once Java goes, a JavaScript builder fits; the templates are rewritten from the "Best So far" pages either way</td>');
swap('<tr><td>Extend <code>build.cjs</code> as the prod generator</td><td>Astro recommended (open)</td><td>Automatic escaping of outside text (news, submissions), readable templates, dev server, images, easy on-demand pages later</td></tr>',
  '<tr><td>Astro as the build tool (recommended for escaping, templates, dev server, images, on-demand pages)</td><td>Own templates and JavaScript (decided 2026-12-16)</td><td>Your choice: no framework, fast and partial builds; escaping by default added through a template helper (6.3)</td></tr>' +
  '<tr><td>Cloudflare Pages for the static sites</td><td>Workers with static files (recommended)</td><td>100,000 files per project on the $5 plan; Pages needs a website plan (Pro or higher) for 100,000</td></tr>' +
  '<tr><td>"Fully automatic publishing needs Worker-built pages (B2)"</td><td>Static pages work for automatic publishing too</td><td>Collector publishes, a build runs when there is news; B2 only for news within seconds</td></tr>');

/* open questions */
swap('<li><strong>Build tool:</strong> Astro (recommended) or extend <code>build.cjs</code>? (6.2)</li>',
  '<li><strong>Static hosting product:</strong> Workers with static files (recommended) or Cloudflare Pages? (7.2)</li><li><strong>Publishing mode:</strong> approve every news item, or publish automatically from trusted sources? (6.4)</li>');
swap('<li><strong>Cloudflare details to confirm:</strong> file limit on the paid plan; <code>_redirects</code> limit; D1 export and virtual tables; behaviour of WeChat with the domain.</li>',
  '<li><strong>Cloudflare details to confirm:</strong> whether uploads from your own build count toward Pages build limits (only matters if staying on Pages); D1 export and virtual tables; behaviour of WeChat with the domain. (File and <code>_redirects</code> limits checked 2026-12-16, section 7.2.)</li>');

fs.writeFileSync(file, page);
console.log('done');
