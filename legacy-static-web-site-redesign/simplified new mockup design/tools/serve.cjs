'use strict';
// Preview server for reviewing this folder in a browser pane. The pages do not need it: they also open by double-click.
// It serves the whole workspace so the links into the sibling "new site design redesign by Claude after Review" folder work.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..', '..');
const site = path.basename(path.resolve(__dirname, '..'));
const port = Number(process.env.PORT) || 4200;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json' };
http.createServer((req, res) => {
  let rel;
  try { rel = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch (e) { res.writeHead(400); return res.end('Bad request'); }
  if (rel === '/') { res.writeHead(302, { Location: '/' + encodeURIComponent(site) + '/index.html' }); return res.end(); }
  const file = path.join(root, rel);
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) { res.writeHead(404); return res.end('Not found'); }
    // no-cache: the browser asks every time, so pages are always current, but an unchanged file comes back as a short 304.
    const modified = stat.mtime.toUTCString();
    const head = { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'Last-Modified': modified };
    if (req.headers['if-modified-since'] === modified) { res.writeHead(304, head); return res.end(); }
    res.writeHead(200, head);
    fs.createReadStream(file).pipe(res);
  });
}).listen(port, '127.0.0.1', () => console.log('Serving http://localhost:' + port + '/'));
