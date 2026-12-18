// Adds two workflow diagrams (back-end updates, daily site build) to section 3 of the architecture page.
const fs = require('fs');
const file = process.argv[2];
let page = fs.readFileSync(file, 'utf8');

const ACC = '#914332';
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function svgKit(id) {
  const parts = [];
  const box = (x, y, w, h, lines, o = {}) => {
    const stroke = o.accent ? ACC : 'currentColor';
    parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${o.accent ? ACC : 'currentColor'}" fill-opacity="${o.accent ? 0.05 : o.fill ?? 0.04}" stroke="${stroke}" stroke-opacity="${o.accent ? 1 : 0.55}" stroke-width="${o.accent ? 2 : 1.2}"${o.dash ? ' stroke-dasharray="5 4"' : ''}/>`);
    if (!lines) return;
    const lh = 19, cx = x + w / 2;
    const top = o.top != null ? y + o.top : y + h / 2 - (lines.length * lh) / 2 + 14;
    lines.forEach((t, i) => {
      const first = i === 0;
      parts.push(`<text x="${cx}" y="${top + i * lh}" text-anchor="middle" font-size="${first ? 15.5 : 14}"${first ? ' font-weight="600"' : ' fill-opacity="0.72"'} fill="${first && o.accent ? ACC : 'currentColor'}">${esc(t)}</text>`);
    });
  };
  const text = (x, y, t, o = {}) => parts.push(`<text x="${x}" y="${y}" text-anchor="${o.anchor || 'middle'}" font-size="${o.size || 14}"${o.bold ? ' font-weight="600"' : ''} fill="${o.accent ? ACC : 'currentColor'}"${o.muted ? ' fill-opacity="0.72"' : ''}>${esc(t)}</text>`);
  const arrow = (pts, label, o = {}) => {
    const col = o.accent ? ACC : 'currentColor';
    parts.push(`<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${o.accent ? 2 : 1.4}"${o.dash ? ' stroke-dasharray="5 4"' : ''} marker-end="url(#${id}-${o.accent ? 'acc' : 'ink'})"/>`);
    if (label) {
      const [a, b] = o.seg != null ? [pts[o.seg], pts[o.seg + 1]] : [pts[0], pts[1]];
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      if (a[1] === b[1]) text(mx + (o.dx || 0), my + (o.below ? 18 : -8), label, { accent: o.accent });
      else text(mx + 7, my + 4 + (o.dy || 0), label, { anchor: 'start', accent: o.accent });
    }
  };
  const defs = `<defs>
<marker id="${id}-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker>
<marker id="${id}-acc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${ACC}"/></marker>
</defs>`;
  const svg = (w, h, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg" font-family="inherit">${defs}${parts.join('')}</svg>`;
  return { box, text, arrow, svg };
}

/* ------------------------------------------------ Figure 1: how the back end is updated */
const A = svgKit('fa');
// Who or what changes data (left column)
A.box(20, 54, 170, 60, ['Admin app', 'you, via Access']);
A.box(20, 150, 170, 60, ['News sources', 'RSS feeds, alerts']);
A.box(20, 260, 170, 60, ['Submit form', 'any visitor']);
A.box(20, 370, 170, 60, ['Heart and Saved', 'signed-in users']);
// Cloudflare code that writes (middle column)
A.box(270, 150, 170, 60, ['News collector', 'Worker, every hour']);
A.box(270, 260, 170, 170, ['/api Worker', 'submit', 'login', 'favourites sync']);
// D1
A.box(540, 10, 250, 432, null, { accent: true });
A.text(665, 36, 'Cloudflare D1', { bold: true, size: 17, accent: true });
A.text(665, 54, 'one source of truth', { muted: true });
A.box(556, 60, 218, 48, ['Directory and content', 'listings, places, articles'], { fill: 0.06 });
A.box(556, 156, 218, 48, ['News inbox → news', 'with links to pages'], { fill: 0.06 });
A.box(556, 214, 218, 42, ['Translations', 'machine or reviewed'], { fill: 0.06 });
A.box(556, 266, 218, 48, ['Submissions', 'waiting for approval'], { fill: 0.06 });
A.box(556, 376, 218, 48, ['Users and favourites', 'used by /api only'], { fill: 0.06 });
// Right column
A.box(870, 54, 140, 60, ['Daily build', 'see next figure']);
A.box(870, 205, 140, 60, ['Translation job', 'AI, new text only']);
A.box(870, 370, 140, 60, ['Nightly backup', 'export → R2']);
// Arrows
A.arrow([[190, 84], [554, 84]], 'edits · approves · fixes');
A.arrow([[190, 180], [268, 180]], 'fetch');
A.arrow([[440, 180], [554, 180]], 'new items');
A.arrow([[190, 290], [268, 290]], 'sends');
A.arrow([[440, 290], [554, 290]], 'to approve');
A.arrow([[190, 400], [268, 400]], 'saves');
A.arrow([[440, 400], [554, 400]], 'favourites');
A.arrow([[790, 84], [868, 84]], 'read');
A.arrow([[776, 226], [868, 226]], 'new text');
A.arrow([[870, 244], [778, 244]], 'machine', { below: true });
A.arrow([[790, 400], [868, 400]], 'export');
const fig1 = `<figure>
${A.svg(1030, 452, 'How data gets into the database: you edit and approve in the admin app, the news collector fills the news inbox every hour, visitors send submissions and signed-in users sync favourites through the /api Worker, a translation job adds machine translations, and the daily build and nightly backup read from D1.')}
<figcaption>Everything writes to one place, D1. You add and edit in the admin app and approve news and submissions there; the collector and the translation job work on their own. Changes reach the site at the next daily build, or straight away with a <strong>Build now</strong> button in the admin app. Favourites are saved straight to D1 and never need a build.</figcaption>
</figure>`;

/* ------------------------------------------------ Figure 2: how the site is generated */
const B = svgKit('fb');
const row = [20, 206, 392, 578, 764];
B.box(row[0], 40, 130, 72, ['Timer', 'every day', 'or Build now']);
B.box(row[1], 40, 130, 72, ['Read D1', 'export or API']);
B.box(row[2], 40, 130, 72, ['Build script', 'JavaScript', 'templates']);
B.box(row[3], 40, 130, 72, ['Checks', 'links, titles,', 'page count']);
B.box(row[4], 40, 130, 72, ['Deploy', 'wrangler,', 'changed files only'], { accent: true });
B.box(744, 170, 170, 54, ['yuveganlife.com', 'English project']);
B.box(744, 240, 170, 54, ['zh.yuveganlife.com', 'Chinese project']);
B.box(744, 340, 170, 70, ['Visitors, robots', 'static files', 'free, cached']);
B.box(270, 168, 272, 110, null, { dash: true, fill: 0.02 });
B.text(406, 193, 'Written by the build', { bold: true, size: 15.5 });
B.text(284, 219, 'site-en/  pages · search · sitemaps', { anchor: 'start', muted: true });
B.text(284, 239, '             _redirects · _headers', { anchor: 'start', muted: true });
B.text(284, 263, 'site-zh/  pages · search · sitemaps', { anchor: 'start', muted: true });
B.box(553, 178, 180, 94, ['Check fails', 'nothing is deployed;', "yesterday's site", 'stays live'], { dash: true, fill: 0.02 });
B.arrow([[150, 76], [204, 76]], 'starts');
B.arrow([[336, 76], [390, 76]], 'data');
B.arrow([[522, 76], [576, 76]], 'folders');
B.arrow([[708, 76], [762, 76]], 'pass', { accent: true });
B.arrow([[829, 112], [829, 168]], 'upload', { accent: true });
B.arrow([[894, 76], [940, 76], [940, 267], [916, 267]], null, { accent: true });
B.arrow([[457, 112], [457, 166]], 'writes', { dash: true });
B.arrow([[643, 112], [643, 176]], 'fail', { dash: true });
B.arrow([[829, 294], [829, 338]], 'both serve');
const fig2 = `<figure>
${B.svg(960, 420, 'How the site is generated: a daily timer or the Build now button starts the build, which reads D1, writes the English and Chinese folders, runs checks, and deploys only changed files to the two Cloudflare projects, which serve static files to visitors and robots for free. If a check fails, nothing is deployed and the previous site stays live.')}
<figcaption>The build only reads D1, never writes to it. It makes every page, search file and sitemap from the same read, so they always agree. If a check fails, nothing is deployed and yesterday's site stays up.</figcaption>
</figure>`;

/* ------------------------------------------------ put them in section 3 */
const preRe = /<pre><code>EDIT \(you, online\)[\s\S]*?<\/code><\/pre>/;
if (!preRe.test(page)) throw new Error('section 3 drawing not found');
page = page.replace(preRe,
  '<h3 id="3-1-how-the-back-end-is-updated">3.1 How the back end is updated</h3>\n' + fig1 +
  '\n<h3 id="3-2-how-the-site-is-generated-every-day">3.2 How the site is generated every day</h3>\n' + fig2 +
  '\n<h3 id="3-3-why-this-shape">3.3 Why this shape</h3>');

const css = 'figure{margin:20px 0 36px}\nfigure svg{display:block;width:100%;height:auto;color:var(--ink)}\nfigcaption{font-size:17px;line-height:1.5;color:var(--muted);margin-top:12px}\n';
if (!page.includes('figure svg{')) page = page.replace('@media (max-width:900px)', css + '@media (max-width:900px)');
page = page.replace('pre,table{break-inside:avoid}', 'pre,table,figure{break-inside:avoid}');

fs.writeFileSync(file, page);
console.log('done');
