// Small Markdown → HTML converter for one document: headings, paragraphs, tables,
// nested lists, fenced code, horizontal rules, bold, inline code, links.
const fs = require('fs');
const [, , src, out] = process.argv;
const lines = fs.readFileSync(src, 'utf8').replace(/\r\n/g, '\n').split('\n');

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = s => {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => { codes.push('<code>' + esc(c) + '</code>'); return '\u0000' + (codes.length - 1) + '\u0000'; });
  s = esc(s);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  s = s.replace(/(^|[\s(])(https?:\/\/[^\s)<]+)/g, '$1<a href="$2">$2</a>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[+i]);
};
const slug = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const html = [];
const toc = [];
let title = '';
let i = 0;
const isList = l => /^(\s*)([-*]|\d+\.)\s+/.test(l);
const isTableRow = l => /^\|.*\|\s*$/.test(l);

function parseList(start) {
  // Collect lines belonging to this list block (list items and their indented continuations).
  const block = [];
  let j = start;
  while (j < lines.length && (isList(lines[j]) || (/^\s+\S/.test(lines[j]) && block.length))) { block.push(lines[j]); j++; }
  const build = (items, base) => {
    let k = 0, out = '';
    const first = items[0].match(/^(\s*)([-*]|\d+\.)\s+/);
    const tag = /\d/.test(first[2]) ? 'ol' : 'ul';
    out += '<' + tag + '>';
    while (k < items.length) {
      const m = items[k].match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
      let text = m[3];
      k++;
      const kids = [];
      while (k < items.length) {
        const ind = items[k].match(/^(\s*)/)[1].length;
        if (ind <= base) break;
        kids.push(items[k]); k++;
      }
      // Split continuation text lines from nested list lines.
      const nested = [];
      for (const kl of kids) { if (isList(kl)) nested.push(kl); else if (nested.length) nested.push(kl); else text += ' ' + kl.trim(); }
      out += '<li>' + inline(text);
      if (nested.length) out += build(nested, nested[0].match(/^(\s*)/)[1].length);
      out += '</li>';
    }
    return out + '</' + tag + '>';
  };
  html.push(build(block, block[0].match(/^(\s*)/)[1].length));
  return j;
}

while (i < lines.length) {
  const l = lines[i];
  if (!l.trim()) { i++; continue; }
  if (/^```/.test(l)) {
    const lang = l.slice(3).trim();
    const body = [];
    i++;
    while (i < lines.length && !/^```/.test(lines[i])) body.push(lines[i++]);
    i++;
    html.push('<pre' + (lang ? ' data-lang="' + esc(lang) + '"' : '') + '><code>' + esc(body.join('\n')) + '</code></pre>');
    continue;
  }
  const h = l.match(/^(#{1,4})\s+(.*)$/);
  if (h) {
    const lvl = h[1].length, text = inline(h[2]);
    if (lvl === 1) { title = h[2]; html.push('<h1>' + text + '</h1>'); }
    else {
      const id = slug(h[2]);
      if (lvl === 2) toc.push('<li><a href="#' + id + '">' + text + '</a></li>');
      html.push('<h' + lvl + ' id="' + id + '">' + text + '</h' + lvl + '>');
    }
    i++; continue;
  }
  if (/^---+\s*$/.test(l)) { html.push('<hr>'); i++; continue; }
  if (isTableRow(l) && i + 1 < lines.length && /^\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
    const cells = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
    const head = cells(l);
    i += 2;
    let t = '<div class="table"><table><thead><tr>' + head.map(c => '<th>' + inline(c) + '</th>').join('') + '</tr></thead><tbody>';
    while (i < lines.length && isTableRow(lines[i])) { t += '<tr>' + cells(lines[i]).map(c => '<td>' + inline(c) + '</td>').join('') + '</tr>'; i++; }
    html.push(t + '</tbody></table></div>');
    continue;
  }
  if (isList(l)) { i = parseList(i); continue; }
  const para = [l.trim()];
  i++;
  while (i < lines.length && lines[i].trim() && !/^(#|```|\||---)/.test(lines[i]) && !isList(lines[i])) para.push(lines[i++].trim());
  html.push('<p>' + inline(para.join(' ')) + '</p>');
}

// Put the table of contents after the first <hr> (after the intro).
const hr = html.indexOf('<hr>');
html.splice(hr, 0, '<nav class="toc" aria-label="Contents"><h2>Contents</h2><ul>' + toc.join('') + '</ul></nav>');

const css = `
:root{--ink:#24222b;--muted:#5d5a66;--line:#e3e0e6;--soft:#f6f5f2;--accent:#914332}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:#fff;color:var(--ink);font:17px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,"Microsoft YaHei","PingFang SC",sans-serif}
main{max-width:860px;margin:0 auto;padding:56px 24px 96px}
h1{font-size:40px;line-height:1.15;margin:0 0 20px;letter-spacing:-.01em}
h2{font-size:27px;line-height:1.25;margin:56px 0 16px;padding-top:8px}
h3{font-size:20px;margin:36px 0 10px}
h2,h3{scroll-margin-top:16px}
p,ul,ol{margin:0 0 14px}
ul,ol{padding-left:24px}
li{margin:4px 0}
li>ul,li>ol{margin:4px 0 0}
a{color:var(--accent)}
hr{border:0;border-top:1px solid var(--line);margin:40px 0}
code{font:0.88em/1.4 ui-monospace,Consolas,monospace;background:var(--soft);padding:1px 5px;border-radius:4px}
pre{background:var(--soft);border:1px solid var(--line);border-radius:8px;padding:14px 16px;overflow-x:auto;margin:0 0 16px}
pre code{background:none;padding:0;font-size:14px;line-height:1.5}
.table{overflow-x:auto;margin:0 0 18px}
table{border-collapse:collapse;width:100%;font-size:15px;line-height:1.45}
th,td{border-bottom:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}
th{background:var(--soft);font-weight:600}
.toc{background:var(--soft);border-radius:10px;padding:18px 24px;margin:32px 0 0}
.toc h2{font-size:17px;margin:0 0 8px;padding:0}
.toc ul{columns:2;column-gap:32px;margin:0;padding:0;list-style:none;font-size:15px}
.toc li{margin:2px 0;break-inside:avoid}
@media print{main{padding:0;max-width:none}.toc{break-after:page}h2{break-after:avoid}pre,table{break-inside:avoid}}
`;

const doc = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>${css}</style>
</head>
<body>
<main>
${html.join('\n')}
</main>
</body>
</html>
`;
fs.writeFileSync(out, doc);
console.log('written', out, (doc.length / 1024).toFixed(0) + ' KB', toc.length + ' sections');
