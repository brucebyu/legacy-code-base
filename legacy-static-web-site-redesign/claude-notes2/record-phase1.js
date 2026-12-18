// Records the confirmed phase 1 architecture and the build tool discussion (Next.js, Astro vs build.cjs).
const fs = require('fs');
const file = process.argv[2];
let page = fs.readFileSync(file, 'utf8');
const swap = (from, to) => { if (!page.includes(from)) throw new Error('missing: ' + from.slice(0, 90)); page = page.replace(from, to); };

/* decisions table */
swap('<tr><td>Pages</td><td><strong>Pre-built static HTML files</strong> made from D1 by one build script and deployed to Cloudflare. Not filled in by browser scripts, not made by a Worker per request (compared in 3.4). Rebuilt <strong>when you approve news, plus nightly</strong> (recommended, to confirm).</td></tr>',
  '<tr><td>Phase 1 architecture</td><td><strong>Agreed 2026-12-16</strong> (section 3.4): <strong>pre-built HTML</strong> for all content pages in both languages, news included; <strong>static JSON</strong> only for search data and an optional <code>latest-news.json</code>; a <strong>live API</strong> only for login, favourites and submissions; <strong>Worker-built pages kept in reserve</strong>, one page kind at a time.</td></tr>' +
  '<tr><td>Pages</td><td><strong>Pre-built static HTML files</strong> made from D1 and deployed to Cloudflare. Rebuilt <strong>when you approve news, plus nightly</strong> (recommended, to confirm).</td></tr>' +
  '<tr><td>Build tool</td><td><strong>Astro recommended</strong> over extending <code>build.cjs</code>; Next.js not a good fit (section 6.2). <strong>Open:</strong> your choice.</td></tr>');

/* section 3.4: mark the agreed architecture */
swap('<p><strong>Where each approach is used:</strong></p>',
  '<p><strong>Phase 1 architecture, agreed 2026-12-16:</strong></p>');

/* section 6: build tool */
swap('<li><strong>One build script in JavaScript.</strong> Starting point: <code>new site design with frontend design/tools/build.cjs</code> (about 860 lines). It already reads one data snapshot and writes every page plus <code>search-index.js</code>, one function per page type. Change its input from the scraped <code>tools/source/site-data.js</code> to D1, and update its HTML to match the current "Best So far" pages (they were hand-tuned after that script was written). Templates become JavaScript; <strong>Thymeleaf goes.</strong> One generator only.</li>',
  '<li><strong>One build tool, in JavaScript:</strong> Astro (recommended) or an extended <code>build.cjs</code>; compared in 6.2. Either way it reads D1, writes every page in both languages plus the search data, and the templates are rewritten from the current "Best So far" pages. <strong>Thymeleaf goes.</strong> One generator only.</li>');

const buildTool = `
<h3 id="6-1-is-b2-the-same-as-next-js">6.1 Is B2 the same as Next.js?</h3>
<p>Not exactly. B2 is a way of making pages (the server builds each page when asked). Next.js is a React framework that can make pages in all four ways, chosen per page:</p>
<div class="table"><table><thead><tr><th>Our name</th><th>What it means</th><th>Next.js name</th></tr></thead><tbody>
<tr><td>C. Pre-built HTML</td><td>Pages made once at build time</td><td>Static generation (SSG), or <code>output: 'export'</code> for a fully static site</td></tr>
<tr><td>B2. Worker builds each page, cached</td><td>Server makes the page per request</td><td>Server-side rendering (SSR)</td></tr>
<tr><td>C and B2 mixed</td><td>Static page, rebuilt on the server after a set time or on request</td><td>Incremental static regeneration (ISR)</td></tr>
<tr><td>B1. Browser calls an API</td><td>Page loads, then fetches data and fills itself in</td><td>Client-side fetching</td></tr>
</tbody></table></div>
<ul><li><strong>On Cloudflare:</strong> a fully static Next.js site (<code>output: 'export'</code>) is plain files, plan C. Server rendering or ISR runs inside a Worker through the OpenNext adapter, so every page request counts, as in B2, and ISR needs cache storage (R2 or KV). Not every Next.js feature is supported on Cloudflare; check the adapter's current list.</li>
<li><strong>Not a good fit here:</strong> built around React (a lot to learn and keep updated for a content site); normally sends React's code to every visitor (more to download, which matters for China) when the pages need almost no interactivity; its strengths (complex interactive apps, live per-user pages) aren't what phase 1 needs.</li></ul>

<h3 id="6-2-astro-or-build-cjs">6.2 Astro or build.cjs</h3>
<div class="table"><table><thead><tr><th></th><th><code>build.cjs</code> (own Node script)</th><th>Astro (framework)</th></tr></thead><tbody>
<tr><td>What exists today</td><td>About 860 lines plus helpers (icons, charts, article clean-up, page parts) in <code>new site design with frontend design/tools/</code>. Its HTML predates the hand-tuned "Best So far" pages.</td><td>Nothing yet</td></tr>
<tr><td>Porting the current pages</td><td>Update each page function to the "Best So far" HTML</td><td>Copy the "Best So far" HTML into components</td></tr>
<tr><td colspan="3">About the same work either way: neither reuses the current pages for free. <code>site.css</code>, <code>site.js</code> and <code>search.js</code> carry over as they are in both.</td></tr>
<tr><td>Templates</td><td>HTML inside JavaScript strings; flexible, harder to read for big pages</td><td><code>.astro</code> files that look like HTML, with layouts and reusable parts</td></tr>
<tr><td>Safety with outside text</td><td><code>esc()</code> must be called on every value; one miss lets a news headline or submission run code on the page</td><td><strong>Escapes everything by default</strong>: important with news feeds and visitor submissions</td></tr>
<tr><td>Two languages</td><td>Own code: a language flag, two output folders</td><td>Two builds with a language setting (its built-in language routing is aimed at one site, not two subdomains)</td></tr>
<tr><td>Working on pages</td><td>Run the build, refresh the browser</td><td><strong>Dev server</strong>: save a file and the page updates</td></tr>
<tr><td>Images</td><td>Own step (<code>tools/images.py</code> + manifest)</td><td>Built in: resizes and converts at build time</td></tr>
<tr><td>CSS and JS</td><td>As written; add version numbers for cache-busting</td><td>Bundled, minified, hashed file names, so long caching is safe</td></tr>
<tr><td>Build speed</td><td>Fast: seconds for thousands of pages</td><td>Slower: under a minute to a few minutes for thousands of pages; fine for a few builds a day</td></tr>
<tr><td>Partial builds</td><td><strong>Easy</strong>: you decide which pages to write</td><td><strong>Hard</strong>: builds the whole site each time</td></tr>
<tr><td>One page kind live later (B2)</td><td>Possible: a Worker calls the same page functions</td><td><strong>Easy</strong>: mark that page kind "on demand" with the Cloudflare adapter</td></tr>
<tr><td>Static output for a China host</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Dependencies to keep updated</td><td>Almost none</td><td>An npm package tree, major upgrades about once a year</td></tr>
<tr><td>Help and documentation</td><td>Only your own notes</td><td>Large docs and community; any developer or AI tool knows it</td></tr>
<tr><td>Opens from a folder (<code>file://</code>)</td><td>Yes, as the samples do now</td><td>Not by default (links start with <code>/</code>); doesn't matter for prod</td></tr>
</tbody></table></div>
<ul><li><strong>Astro wins on:</strong> automatic escaping of news and submissions (most important now that phase 1 is news aggregation), readable templates across two languages, the dev server, built-in images and asset hashing, and switching one page kind to live later.</li>
<li><strong><code>build.cjs</code> wins on:</strong> build speed and partial builds, no framework to learn or upgrade, pages that open from a folder.</li>
<li><strong>Recommendation: Astro.</strong> If the full rebuild ever gets too slow, build only the news pages more often, or move news pages to on-demand. Choose <code>build.cjs</code> instead for no framework at all and partial builds from day one.</li></ul>
`;
swap('nd that use Cloudflare <strong>Bulk Redirects</strong>.</li></ul>',
  'nd that use Cloudflare <strong>Bulk Redirects</strong>.</li></ul>' + buildTool);

/* phases */
swap('build script from <code>build.cjs</code>, matched to the "Best So far" pages;',
  'build tool (Astro recommended, or <code>build.cjs</code>) with templates from the "Best So far" pages;');

/* history */
swap('<tr><td>Copying the redesign into Thymeleaf templates</td><td><code>build.cjs</code> (Node) becomes the prod generator</td><td>Once Java goes, the existing Node page builder is the natural base</td></tr>',
  '<tr><td>Copying the redesign into Thymeleaf templates</td><td>A JavaScript build tool (Astro recommended, or <code>build.cjs</code>)</td><td>Once Java goes, a JavaScript builder fits; the templates are rewritten from the "Best So far" pages either way</td></tr>' +
  '<tr><td>Extend <code>build.cjs</code> as the prod generator</td><td>Astro recommended (open)</td><td>Automatic escaping of outside text (news, submissions), readable templates, dev server, images, easy on-demand pages later</td></tr>' +
  '<tr><td>Next.js</td><td>Not used</td><td>React to learn and maintain, more JavaScript for visitors (slower in China); its strengths aren\'t needed in phase 1</td></tr>');

/* open questions */
swap('<li><strong>Build trigger:</strong>',
  '<li><strong>Build tool:</strong> Astro (recommended) or extend <code>build.cjs</code>? (6.2)</li><li><strong>Build trigger:</strong>');

fs.writeFileSync(file, page);
console.log('done');
