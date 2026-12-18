// Moves the contents list out of the page body into a sticky left sidebar.
const fs = require('fs');
const file = process.argv[2];
let h = fs.readFileSync(file, 'utf8');

const navRe = /<nav class="toc" aria-label="Contents">[\s\S]*?<\/nav>\n?/;
const nav = h.match(navRe)[0].trim();
h = h.replace(navRe, '');

const swap = (from, to) => { if (!h.includes(from)) throw new Error('missing: ' + from); h = h.replace(from, to); };

swap('main{max-width:860px;margin:0 auto;padding:56px 24px 96px}',
  '.layout{display:grid;grid-template-columns:280px minmax(0,1fr);max-width:1240px;margin:0 auto}\n' +
  'main{max-width:860px;padding:56px 40px 96px}');
swap('.toc{background:var(--soft);border-radius:10px;padding:18px 24px;margin:32px 0 0}',
  '.toc{position:sticky;top:0;align-self:start;max-height:100vh;overflow-y:auto;padding:56px 20px 32px 24px;border-right:1px solid var(--line)}');
swap('.toc h2{font-size:17px;margin:0 0 8px;padding:0}',
  '.toc h2{font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin:0 0 12px;padding:0}');
swap('.toc ul{columns:2;column-gap:32px;margin:0;padding:0;list-style:none;font-size:15px}',
  '.toc ul{margin:0;padding:0;list-style:none;font-size:15px;line-height:1.35}');
swap('.toc li{margin:2px 0;break-inside:avoid}',
  '.toc li{margin:0}\n' +
  '.toc a{display:block;padding:6px 10px;border-radius:6px;color:var(--ink);text-decoration:none}\n' +
  '.toc a:hover{color:var(--accent);background:var(--soft)}\n' +
  '.toc a[aria-current="true"]{color:var(--accent);background:var(--soft);font-weight:600}\n' +
  '@media (max-width:900px){.layout{display:block}.toc{position:static;max-height:none;border-right:0;border-bottom:1px solid var(--line);padding:24px}main{padding:32px 24px 80px}}');
swap('@media print{main{padding:0;max-width:none}.toc{break-after:page}',
  '@media print{.layout{display:block}main{padding:0;max-width:none}.toc{position:static;max-height:none;border:0;padding:0;break-after:page}');

swap('<main>', '<div class="layout">\n' + nav + '\n<main>');
swap('</main>', '</main>\n</div>\n' +
  '<script>\n' +
  '/* Marks the section in view in the sidebar. */\n' +
  'const links = [...document.querySelectorAll(".toc a")];\n' +
  'const heads = links.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1))));\n' +
  'const mark = () => {\n' +
  '  let cur = 0;\n' +
  '  heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top < 120) cur = i; });\n' +
  '  links.forEach((a, i) => a.setAttribute("aria-current", i === cur ? "true" : "false"));\n' +
  '};\n' +
  'addEventListener("scroll", mark, { passive: true });\n' +
  'mark();\n' +
  '</script>');

fs.writeFileSync(file, h);
console.log('done');
