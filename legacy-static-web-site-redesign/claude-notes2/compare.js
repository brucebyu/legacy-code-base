// Adds "3.4 Architecture options compared" (table + diagram of option B) and updates decisions, build, phases, history and open questions.
const fs = require('fs');
const file = process.argv[2];
let page = fs.readFileSync(file, 'utf8');
const swap = (from, to) => { if (!page.includes(from)) throw new Error('missing: ' + from.slice(0, 80)); page = page.replace(from, to); };

/* ---------------- diagram kit (same look as figures 1 and 2) */
const ACC = '#914332';
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const parts = [];
const box = (x, y, w, h, lines, o = {}) => {
  parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${o.accent ? ACC : 'currentColor'}" fill-opacity="${o.accent ? 0.05 : 0.04}" stroke="${o.accent ? ACC : 'currentColor'}" stroke-opacity="${o.accent ? 1 : 0.55}" stroke-width="${o.accent ? 2 : 1.2}"/>`);
  const lh = 19, cx = x + w / 2, top = y + h / 2 - (lines.length * lh) / 2 + 14;
  lines.forEach((t, i) => parts.push(`<text x="${cx}" y="${top + i * lh}" text-anchor="middle" font-size="${i ? 14 : 15.5}"${i ? ' fill-opacity="0.72"' : ' font-weight="600"'} fill="${!i && o.accent ? ACC : 'currentColor'}">${esc(t)}</text>`));
};
const text = (x, y, t, anchor = 'middle') => parts.push(`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="14" fill="currentColor">${esc(t)}</text>`);
const arrow = (pts, label, o = {}) => {
  parts.push(`<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="1.4"${o.dash ? ' stroke-dasharray="5 4"' : ''} marker-end="url(#fc-ink)"/>`);
  if (!label) return;
  const [a, b] = [pts[o.seg || 0], pts[(o.seg || 0) + 1]];
  if (a[1] === b[1]) text((a[0] + b[0]) / 2, a[1] - 8, label);
  else text(a[0] + 7, (a[1] + b[1]) / 2 + 4, label, 'start');
};
box(270, 30, 220, 56, ['Visitor or robot', 'browser cache first']);
box(280, 126, 200, 56, ['Worker', 'counted on every request'], { accent: true });
box(80, 222, 200, 56, ['Edge cache', 'hit: page in milliseconds']);
box(480, 222, 200, 56, ['Cache miss', 'build page from D1'], { accent: true });
box(480, 318, 200, 56, ['Cloudflare D1', 'read on every miss']);
box(80, 318, 200, 56, ['Admin app', 'edit, then purge']);
arrow([[380, 86], [380, 124]]);
arrow([[340, 182], [340, 202], [180, 202], [180, 220]], 'hit', { seg: 1 });
arrow([[420, 182], [420, 202], [580, 202], [580, 220]], 'miss', { seg: 1 });
arrow([[580, 278], [580, 316]], 'read');
arrow([[478, 250], [282, 250]], 'store copy');
arrow([[140, 222], [140, 58], [268, 58]], 'page back');
arrow([[280, 346], [478, 346]], 'writes');
arrow([[180, 318], [180, 280]], 'purge', { dash: true });
const svg = `<svg viewBox="0 0 760 396" role="img" aria-label="Option B2: a visitor or robot asks for a page; after the browser cache, a Worker runs on every request and checks the edge cache. On a hit the cached page goes back; on a miss the Worker reads D1, builds the HTML, stores a copy in the cache and sends the page back. Editing in the admin app writes to D1 and purges the changed pages from the cache." xmlns="http://www.w3.org/2000/svg" font-family="inherit"><defs><marker id="fc-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>${parts.join('')}</svg>`;

/* ---------------- new section 3.4 */
const section = `
<h3 id="3-4-architecture-options-compared">3.4 Architecture options compared</h3>
<p>Discussed on 2026-12-16, with phase 1 now being <strong>news aggregation and bilingual support</strong>. A browser can never connect to D1 directly: D1 has no public address and its access keys must never be in a web page. "Connecting to D1" always means the browser or the build calls a small Worker (<code>/api/…</code>) or the D1 API.</p>
<p>The two options asked about split into four ways of making the pages:</p>
<div class="table"><table><thead><tr><th></th><th>A. Static HTML + JSON files</th><th>B1. Browser calls a live API</th><th>B2. Worker builds each page from D1, cached</th><th>C. Pre-built HTML pages (chosen)</th></tr></thead><tbody>
<tr><td>How it works</td><td>Pages are empty templates; a script loads JSON files and fills them in</td><td>Same, but the data comes from <code>/api</code> and D1 live</td><td>Each request: the Worker reads D1, makes the full HTML, Cloudflare caches it for a few minutes</td><td>The build reads D1 and writes finished HTML files</td></tr>
<tr><td>Google</td><td>Mostly fine; Google runs scripts, but later and less reliably</td><td>Same as A</td><td>Good</td><td>Good</td></tr>
<tr><td>Baidu, WeChat titles, AI crawlers</td><td><strong>Poor</strong>: they see an empty page</td><td><strong>Poor</strong></td><td>Good</td><td>Good</td></tr>
<tr><td>Freshness</td><td>When the JSON is regenerated</td><td>Real time</td><td>A few minutes (cache time)</td><td>When rebuilt</td></tr>
<tr><td>Speed for the visitor</td><td>Page, then a second request, then drawing</td><td>Same, plus a database read</td><td>Fast once cached</td><td><strong>Fastest</strong>: one finished file</td></tr>
<tr><td>Speed in China</td><td>Two trips abroad per page</td><td>Two trips, one to D1</td><td>One trip, sometimes plus D1</td><td>One trip</td></tr>
<tr><td>Cost with robots</td><td>Free</td><td>Free for robots that don't run scripts (they also see nothing)</td><td>Every request counts, even cached ones; about 270k a month now, about 3% of the $5 plan</td><td>Free</td></tr>
<tr><td>If D1 or the Worker has a problem</td><td>Site keeps working</td><td><strong>Pages go empty</strong></td><td><strong>Site goes down</strong> (cached pages survive a few minutes)</td><td>Site keeps working</td></tr>
<tr><td>File count</td><td>Small with shared templates; doubles with one JSON file per page</td><td>Very small</td><td>Very small</td><td>Grows with pages × languages</td></tr>
<tr><td>Moving the Chinese site to China</td><td>Easy (files)</td><td>Needs a server and database in China</td><td>Needs a server and database in China</td><td><strong>Easy (files)</strong></td></tr>
<tr><td>Code to maintain</td><td>Templates in the browser</td><td>Browser templates + API</td><td>Server templates + caching + purging</td><td>Server templates + build</td></tr>
</tbody></table></div>
<figure>
${svg}
<figcaption>Option B2. The Worker sits in front of every page view, robots included. The cache saves database reads but not Worker requests, and each time a cached copy expires the page depends on D1 being up. In B1, the browser first loads an empty page and then calls <code>/api</code> for the data, so search engines and share previews that don't run scripts see an empty page. Compare figure 3.2, where the work happens once at build time and visitors only get finished files.</figcaption>
</figure>
<p><strong>Conclusion:</strong> traffic comes from search engines and sharing (Google, Baidu, WeChat, Xiaohongshu), so the finished page must be in the HTML. That rules out A and B1 for content pages. Between C and B2, C wins for phase 1: free with any amount of robot traffic, fastest, keeps working if D1 has a problem, and easy to move to China.</p>
<p><strong>Fresh news with pre-built pages (recommended, to confirm):</strong></p>
<ul><li><strong>Build when you approve news:</strong> the admin app's Approve button starts a build. Two or three approval sessions a day means two or three builds, a minute or two each, uploading only changed files.</li><li><strong>Plus one nightly build</strong> for everything else.</li><li><strong>Later, partial builds:</strong> the <code>links</code> table knows which pages a news item touches (its company, city and country pages, the news pages, the home page), so the build can make just those pages.</li><li><strong>Build minutes:</strong> GitHub Actions gives 2,000 free minutes a month for private repositories (unlimited for public ones). A few builds a day fits easily; every hour would use most of it.</li></ul>
<p><strong>Where each approach is used:</strong></p>
<ul><li><strong>C, pre-built HTML:</strong> all content pages in both languages, including news pages.</li><li><strong>A, static JSON:</strong> only the search data files, and optionally a small <code>latest-news.json</code> for a "Latest" box, refreshed by each build.</li><li><strong>B1, live API:</strong> only per-user parts: login, favourites, submissions.</li><li><strong>B2, kept in reserve:</strong> if one page kind ever needs to be truly live, a Worker can build that one kind while the rest stays static. All SQL lives in one data module and the templates are plain functions, so the same templates run in a Worker; switching is one page kind at a time, not a rewrite.</li></ul>
<p><strong>B2 would become the better choice if</strong> news must appear within minutes without you approving it (fully automatic publishing), pages × languages pass the file limit even on the paid plan, or pages need to change per visitor. None applies in phase 1.</p>`;
swap('<li><strong>Pages stay static</strong> so any amount of robot traffic is free (section 7).</li></ul>',
  '<li><strong>Pages stay static</strong> so any amount of robot traffic is free (section 7).</li></ul>' + section);
swap('<li><strong>Full rebuild every day.</strong> Thousands of pages render quickly; Cloudflare uploads only changed files.</li>',
  '<li><strong>Rebuilt when you approve news, plus nightly</strong> (recommended, see 3.4). Thousands of pages render quickly; Cloudflare uploads only changed files.</li>');

/* ---------------- decisions table */
swap('<tr><td>Pages</td><td><strong>Static HTML files</strong>, rebuilt <strong>daily</strong> from D1 by one build script and deployed to Cloudflare. Not made by a Worker per request.</td></tr>',
  '<tr><td>Phase 1 focus</td><td><strong>News aggregation and bilingual support</strong> (English and Simplified Chinese), on the new setup.</td></tr>' +
  '<tr><td>Pages</td><td><strong>Pre-built static HTML files</strong> made from D1 by one build script and deployed to Cloudflare. Not filled in by browser scripts, not made by a Worker per request (compared in 3.4). Rebuilt <strong>when you approve news, plus nightly</strong> (recommended, to confirm).</td></tr>');

/* ---------------- section 6: when the build runs */
swap('<li><strong>Runs daily</strong> on a GitHub Actions timer with a Cloudflare API token, so your PC doesn\'t need to be on.',
  '<li><strong>When it runs</strong> (recommended, see 3.4): when you approve news in the admin app, plus a nightly timer; partial builds of only the touched pages later. Runs on GitHub Actions with a Cloudflare API token, so your PC doesn\'t need to be on.');

/* ---------------- section 14: phases */
const oldPhases = page.match(/<h2 id="14-phases">14\. Phases<\/h2>\n<ol>[\s\S]*?<\/ol>/)[0];
page = page.replace(oldPhases, `<h2 id="14-phases">14. Phases</h2>
<ol><li><strong>Phase 1: news aggregation and bilingual support, on the new setup</strong><ul>
<li><strong>Foundation:</strong> move MySQL to D1 (permanent IDs, <code>source_lang</code>, <code>languages</code>, translation tables, <code>redirects</code>); online admin app behind Cloudflare Access; build script from <code>build.cjs</code>, matched to the "Best So far" pages; build on approval and nightly, with checks; clean addresses; <code>_headers</code>, <code>_redirects</code>; remove the test functions; nightly D1 export to R2.</li>
<li><strong>News aggregation:</strong> <code>links</code> table and <code>related()</code>; news collector and News inbox; news on company, country and city pages and on the news pages; Approve starts a build.</li>
<li><strong>Bilingual:</strong> <code>zh.yuveganlife.com</code> as its own project, read-only; machine translation live straight away; glossary (纯素); Chinese search file; Copy link and share poster; Amap/Baidu map links for China businesses; test from China and inside WeChat; decide on Bytespider.</li>
<li>Dataset search for the whole site (Pagefind removed), data file loaded on first click into search; submission form (pre-moderated).</li>
<li><strong>Installable English PWA with favourites on the device</strong>, share link, share buttons (agreed for phase 1 earlier; see open questions).</li>
<li><strong>Login and favourites sync</strong> (email code + Google, master copy in D1): in phase 1 or right after it, still open.</li></ul></li>
<li><strong>Phase 2: more connected content:</strong> recipes, health topics.</li>
<li><strong>Later, if wanted:</strong> partial builds; lists, notes and community features on top of accounts; split search files per top page as the directory nears 10,000 listings; server search past about 50,000; a Worker-built page kind (B2) if one ever needs to be live; China mirror with ICP; WeChat Mini Program; French and Spanish sites.</li></ol>`);

/* ---------------- section 15: history */
swap('<tr><td>Pages made by a Worker from D1 on each request (for fresh daily news, no file limit)</td><td>Static pages, rebuilt daily</td>',
  '<tr><td>English first; Chinese site in phase 3; news in phase 2</td><td>Phase 1 is news aggregation and bilingual support</td><td>Owner\'s phase 1 focus, stated 2026-12-16</td></tr>' +
  '<tr><td>Pages filled in by the browser from JSON files (A) or a live API (B1)</td><td>Pre-built HTML (C); JSON and API only for search data and per-user parts</td><td>Baidu, WeChat titles and AI crawlers see an empty page; slower; pages go empty if the API fails</td></tr>' +
  '<tr><td>Rebuilt once a day</td><td>Rebuilt when you approve news, plus nightly (recommended)</td><td>News appears minutes after approval; still free</td></tr>' +
  '<tr><td>Pages made by a Worker from D1 on each request (for fresh daily news, no file limit)</td><td>Static pages, rebuilt on approval and nightly; Worker-built pages kept in reserve per page kind</td>');

/* ---------------- section 16: open questions */
swap('<li><strong>Login timing:</strong>',
  '<li><strong>Build trigger:</strong> confirm pre-built pages rebuilt when you approve news plus nightly (3.4).</li>' +
  '<li><strong>Phase 1 size:</strong> phase 1 now holds the new setup, news aggregation, the Chinese site, PWA favourites and maybe login. Keep it all in phase 1, or move favourites and login to phase 2?</li>' +
  '<li><strong>Login timing:</strong>');

fs.writeFileSync(file, page);
console.log('done');
