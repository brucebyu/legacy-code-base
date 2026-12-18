// Records the owner's answers of 2026-12-16: own build (already recorded), automatic rebuild every 3 hours, favourites and login in phase 2.
const fs = require('fs');
const file = process.argv[2];
let page = fs.readFileSync(file, 'utf8');
const swap = (from, to) => { if (!page.includes(from)) throw new Error('missing: ' + from.slice(0, 90)); page = page.split(from).join(to); };

/* ---- rebuild every 3 hours */
swap('Rebuilt <strong>when you approve news, plus nightly</strong> (recommended, to confirm).',
  'Rebuilt <strong>automatically every 3 hours</strong> (decided 2026-12-16), plus a <strong>Build now</strong> button in the admin app.');
swap('<li><strong>Rebuilt when you approve news, plus nightly</strong> (recommended, see 3.4).',
  '<li><strong>Rebuilt automatically every 3 hours</strong> (decided, see 3.4).');
swap('<p><strong>Fresh news with pre-built pages (recommended, to confirm):</strong></p>',
  '<p><strong>Fresh news with pre-built pages, decided 2026-12-16: rebuild automatically every 3 hours.</strong></p>');
swap('<li><strong>Build when you approve news:</strong> the admin app\'s Approve button starts a build. Two or three approval sessions a day means two or three builds, a minute or two each, uploading only changed files.</li>',
  '<li><strong>Every 3 hours, automatically:</strong> 8 builds a day; news approved (or auto-published) in between appears at the next build, at most 3 hours later. Each build uploads only changed files. (Considered first: a build on every approval plus a nightly build.)</li>' +
  '<li><strong>Build now</strong> in the admin app for anything urgent between builds.</li>' +
  '<li><strong>Skip empty builds:</strong> if nothing changed in D1 since the last build, the timer can stop early.</li>');
swap('<li><strong>Plus one nightly build</strong> for everything else.</li>', '');
swap('<li><strong>Build minutes:</strong> GitHub Actions gives 2,000 free minutes a month for private repositories (unlimited for public ones). A few builds a day fits easily; every hour would use most of it.</li>',
  '<li><strong>Build minutes:</strong> GitHub Actions gives 2,000 free minutes a month for private repositories (unlimited for public ones). 8 builds a day at about 3 minutes is about 720 minutes a month: fits easily. Every hour would use most of it.</li>');
swap('<li><strong>When it runs</strong> (recommended, see 3.4): when you approve news in the admin app, plus a nightly timer; partial builds of only the touched pages later.',
  '<li><strong>When it runs</strong> (decided, see 3.4): automatically every 3 hours on a timer, plus a Build now button; partial builds of only the touched pages later.');
swap('Changes reach the site at the next daily build, or straight away with a <strong>Build now</strong> button in the admin app.',
  'Changes reach the site at the next build (every 3 hours), or straight away with a <strong>Build now</strong> button in the admin app.');
swap('<text x="85" y="80.5" text-anchor="middle" font-size="14" fill-opacity="0.72" fill="currentColor">every day</text>',
  '<text x="85" y="80.5" text-anchor="middle" font-size="14" fill-opacity="0.72" fill="currentColor">every 3 hours</text>');
swap('<tr><td>Rebuilt once a day</td><td>Rebuilt when you approve news, plus nightly (recommended)</td><td>News appears minutes after approval; still free</td></tr>',
  '<tr><td>Rebuilt once a day; then on every approval plus nightly</td><td>Rebuilt automatically every 3 hours, plus Build now (decided)</td><td>Your choice: regular and predictable; news at most 3 hours old; about 720 build minutes a month, still free</td></tr>');
page = page.replace(/<h3 id="3-2-how-the-site-is-generated-every-day">3\.2 How the site is generated every day<\/h3>/,
  '<h3 id="3-2-how-the-site-is-generated-every-day">3.2 How the site is generated (every 3 hours)</h3>');

/* ---- favourites and login in phase 2 */
swap('<tr><td>English users, phase 1</td><td><strong>The main site becomes an installable PWA</strong>',
  '<tr><td>English users, phase 2</td><td><strong>The main site becomes an installable PWA</strong>');
swap('English site only. <strong>Open:</strong> in phase 1, or right after it.</td></tr>',
  'English site only. <strong>Phase 2</strong> (decided 2026-12-16).</td></tr>');
swap('<h3 id="12-1-phase-1-english-site-as-an-installable-pwa">12.1 Phase 1: English site as an installable PWA</h3>',
  '<h3 id="12-1-phase-1-english-site-as-an-installable-pwa">12.1 Phase 2: English site as an installable PWA</h3>');
swap('<li><strong>Installable English PWA with favourites on the device</strong>, share link, share buttons (agreed for phase 1 earlier; see open questions).</li>\n',
  '<li>Share buttons (Copy link, share poster) on both sites.</li>\n');
swap('<li><strong>Login and favourites sync</strong> (email code + Google, master copy in D1): in phase 1 or right after it, still open.</li></ul></li>',
  '</ul></li>');
swap('<li><strong>Phase 2: more connected content:</strong> recipes, health topics.</li>',
  '<li><strong>Phase 2: favourites, accounts and more content</strong> (favourites and login moved here 2026-12-16)<ul><li><strong>Installable English PWA with favourites on the device</strong>, share-my-list link.</li><li><strong>Login and favourites sync</strong> (email code + Google, master copy in D1).</li><li>Recipes, health topics.</li></ul></li>');

/* ---- open questions */
swap('<li><strong>Build trigger:</strong> confirm pre-built pages rebuilt when you approve news plus nightly (3.4).</li>', '');
swap('<li><strong>Phase 1 size:</strong> phase 1 now holds the new setup, news aggregation, the Chinese site, PWA favourites and maybe login. Keep it all in phase 1, or move favourites and login to phase 2?</li>', '');
swap('<li><strong>Login timing:</strong> login and favourites sync in phase 1, or right after the site is live with favourites on the device?</li>', '');

/* ---- history row for phases */
swap('<tr><td>English first; Chinese site in phase 3; news in phase 2</td>',
  '<tr><td>Favourites (PWA) and login in phase 1</td><td>Phase 2</td><td>Your choice, 2026-12-16: phase 1 stays focused on news and two languages</td></tr><tr><td>English first; Chinese site in phase 3; news in phase 2</td>');

fs.writeFileSync(file, page);
console.log('done');
