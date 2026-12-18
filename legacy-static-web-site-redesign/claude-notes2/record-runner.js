// Records: GitHub vs GitLab for the 3-hourly builds; data files as JavaScript; search engines and data files; latest-news.json dropped.
const fs = require('fs');
const file = process.argv[2];
let page = fs.readFileSync(file, 'utf8');
const swap = (from, to) => { if (!page.includes(from)) throw new Error('missing: ' + from.slice(0, 90)); page = page.replace(from, to); };

/* decisions table */
swap('<strong>static JSON</strong> only for search data and an optional <code>latest-news.json</code>;',
  '<strong>static data files</strong> (JSON wrapped in JavaScript) only for search, and in phase 2 the Saved page; latest news built into the HTML;');
swap('<tr><td>Static hosting product</td>',
  '<tr><td>Where builds run</td><td><strong>GitHub Actions recommended</strong>, private repository, Linux runners (section 6.5). GitLab\'s free 400 minutes don\'t cover 8 builds a day. <strong>Open:</strong> your choice.</td></tr><tr><td>Static hosting product</td>');

/* 3.4 */
swap('<li><strong>A, static JSON:</strong> only the search data files, and optionally a small <code>latest-news.json</code> for a "Latest" box, refreshed by each build.</li>',
  '<li><strong>A, static data files:</strong> JSON wrapped in JavaScript (section 8.5), only for search, and in phase 2 for the Saved page. The "Latest news" box is built straight into the HTML (a separate <code>latest-news</code> file was dropped: with a rebuild every 3 hours it would never be fresher than the page).</li>');

/* 6.5 GitHub vs GitLab */
const runner = `
<h3 id="6-5-where-builds-run-github-or-gitlab">6.5 Where builds run: GitHub or GitLab</h3>
<div class="table"><table><thead><tr><th></th><th>GitHub Actions</th><th>GitLab CI</th></tr></thead><tbody>
<tr><td>Free build minutes, private repository</td><td><strong>2,000 a month</strong></td><td><strong>400 a month</strong></td></tr>
<tr><td>8 builds a day × about 3 minutes (about 720 a month)</td><td><strong>Fits</strong></td><td><strong>Over the free limit</strong>, unless builds stay under about 1.5 minutes or you run your own runner</td></tr>
<tr><td>Public repository</td><td>Unlimited minutes</td><td>Free minutes still limited</td></tr>
<tr><td>Timed builds</td><td>Yes (<code>schedule</code>); can start a few minutes late when GitHub is busy</td><td>Yes (pipeline schedules)</td></tr>
<tr><td>"Build now" button in the admin app</td><td>The admin Worker calls GitHub's API (<code>workflow_dispatch</code>) with a token kept as a secret</td><td>The admin Worker calls GitLab's trigger API with a trigger token</td></tr>
<tr><td>Cloudflare deploy</td><td>Official Cloudflare action (<code>cloudflare/wrangler-action</code>), widely used</td><td>Run <code>wrangler</code> yourself in the pipeline; works, a few more lines</td></tr>
<tr><td>Cloudflare's own Git builds</td><td>Supported</td><td>Supported</td></tr>
<tr><td>Examples, help, tools</td><td>Larger community; Claude Code works with it directly (<code>gh</code>)</td><td>Smaller, still good</td></tr>
<tr><td>Builds on your own machine</td><td>Possible, rarely needed</td><td>Possible (own runner, no minute limit), but the machine must always be on</td></tr>
</tbody></table></div>
<p><strong>Pros and cons</strong></p>
<ul><li><strong>GitHub, pros:</strong> enough free minutes for 8 builds a day (5× GitLab's free allowance); official Cloudflare deploy action; largest set of examples; works directly with Claude Code and the <code>gh</code> tool.</li>
<li><strong>GitHub, cons:</strong> timed builds can start a few minutes late when GitHub is busy; in a <strong>public</strong> repository, timed builds are switched off after 60 days without a commit (a site that only rebuilds from D1 can easily go that long).</li>
<li><strong>GitLab, pros:</strong> reliable pipeline schedules; your own runner removes the minute limit; good if you already use GitLab.</li>
<li><strong>GitLab, cons:</strong> 400 free minutes a month don't cover the planned builds; an own runner means a machine that is always on; no official Cloudflare deploy step; smaller community.</li></ul>
<p><strong>Recommended: GitHub Actions</strong> (to confirm):</p>
<ul><li><strong>Private repository</strong> for templates, build script and admin app code. The data stays in D1, not in the repository. (Private repositories also avoid the 60-day switch-off of timed builds.)</li>
<li><strong>Linux runners</strong> (<code>ubuntu-latest</code>): Windows runners use free minutes twice as fast, Mac runners 10 times as fast.</li>
<li><strong>One workflow, two starts:</strong> <code>schedule</code> every 3 hours, and <code>workflow_dispatch</code> for the Build now button.</li>
<li><strong>Secrets:</strong> a Cloudflare API token limited to reading D1 and deploying the two sites, plus the account ID. Nothing else.</li>
<li><strong>Skip empty builds:</strong> the first step asks D1 whether anything changed since the last build and stops if not.</li>
<li><strong>If exact timing ever matters:</strong> a Cloudflare Cron Trigger can start the GitHub build through the same API as the Build now button; Cloudflare's timers start on time.</li></ul>
`;
swap('<hr>\n<h2 id="7-hosting-on-cloudflare">', runner + '\n<hr>\n<h2 id="7-hosting-on-cloudflare">');

/* 8.5 data files as JavaScript + search engines */
const data = `
<h3 id="8-5-data-files-as-javascript-and-search-engines">8.5 Data files as JavaScript, and search engines</h3>
<p>The build writes each data file as JSON wrapped in JavaScript, as the redesign already does with <code>assets/data/search-index.js</code> (<code>window.YVL = {…}</code>). Any script on any page can then use the data, and it also loads from a folder, where <code>fetch()</code> of a <code>.json</code> file is blocked.</p>
<pre><code>// assets/data/search.en.3f9a.js  (written by the build)
(window.YVL ||= {}).search = JSON.parse('{"items":[…],"places":[…]}');</code></pre>
<ul><li><strong><code>JSON.parse('…')</code> instead of a plain object:</strong> browsers parse a large JSON string faster than the same data written as JavaScript.</li>
<li><strong>One shared object</strong> (<code>window.YVL</code>) with parts (<code>YVL.search</code>, later <code>YVL.items</code>); pages load only the parts they need.</li>
<li><strong>Safe to generate:</strong> build the string with <code>JSON.stringify</code> and escape the quotes and backslashes it sits inside, so feed text can't break the file. Only public data goes in, never users or submissions.</li>
<li><strong>Hashed names</strong> (<code>search.en.3f9a.js</code>), referred to by HTML rebuilt at the same time, so the files can be cached for a long time.</li></ul>
<div class="table"><table><thead><tr><th>File (per language)</th><th>Holds</th><th>Loaded on</th></tr></thead><tbody>
<tr><td><code>search.en.js</code></td><td>Every listing, place and article (about 90 KB compressed now)</td><td>Search and directory pages, only when someone clicks into the search box</td></tr>
<tr><td><code>items.en.js</code> (phase 2)</td><td>ID → name, link, kind for every listing</td><td>The Saved favourites page</td></tr>
</tbody></table></div>
<p><strong>Search engines don't reliably read text that only comes from data files:</strong></p>
<div class="table"><table><thead><tr><th>Who reads the page</th><th>Text in the pre-built HTML</th><th>Text added by a script from a data file</th></tr></thead><tbody>
<tr><td>Google</td><td>Yes, at once</td><td>Usually, but later (a second pass that can take days, sometimes skipped)</td></tr>
<tr><td>Bing</td><td>Yes</td><td>Partly</td></tr>
<tr><td>Baidu</td><td>Yes</td><td><strong>Mostly no</strong></td></tr>
<tr><td>AI crawlers (ChatGPT, Claude, Perplexity…)</td><td>Yes</td><td><strong>No</strong>, most don't run scripts</td></tr>
<tr><td>WeChat, Weibo, Xiaohongshu link previews</td><td>Yes</td><td><strong>No</strong></td></tr>
</tbody></table></div>
<p>The data files themselves aren't indexed as content either; search engines treat them as code.</p>
<ul><li><strong>Must be in the HTML:</strong> listing names and descriptions, news on company, city and country pages, articles, titles, and plain <code>&lt;a href&gt;</code> links between pages so crawlers find every page (sitemaps help, links matter most).</li>
<li><strong>Fine as script-only:</strong> search results (mark <code>search.html</code> as <code>noindex</code>; search engines advise against indexing a site's own search results), filters and sorting of lists already in the HTML, "+2 more" (all items in the HTML, the script only shows or hides them), the Saved page in phase 2.</li></ul>
`;
swap('<hr>\n<h2 id="9-languages-and-translation">', data + '\n<hr>\n<h2 id="9-languages-and-translation">');

/* history + open questions */
swap('<tr><td>Cloudflare Pages for the static sites</td>',
  '<tr><td>An optional <code>latest-news.json</code> for a "Latest" box</td><td>Latest news built into the HTML</td><td>Rebuilt every 3 hours together with the pages, a separate file would never be fresher; HTML is indexed and works without scripts</td></tr>' +
  '<tr><td>Cloudflare Pages for the static sites</td>');
swap('<li><strong>Static hosting product:</strong>',
  '<li><strong>Where builds run:</strong> GitHub Actions (recommended) or GitLab? (6.5)</li><li><strong>Static hosting product:</strong>');

fs.writeFileSync(file, page);
console.log('done');
