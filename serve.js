// Serves this folder at http://localhost:8000/ so the player and the studio can read songs.json
// (a page opened straight from the folder, file://, isn't allowed to). Start it with start.bat
// (Windows) or "node serve.js", then open http://localhost:8000/ or http://localhost:8000/studio.html.
// Nothing is cached, so a saved songs.json shows on the next reload.
const http = require('http'), fs = require('fs'), path = require('path'), { exec } = require('child_process');
const ROOT = __dirname, PORT = +process.env.PORT || 8000;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json; charset=utf-8',
  '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.musicxml': 'application/xml', '.xml': 'application/xml' };
http.createServer((req, res) => {
  let p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  if (req.url.split('?')[0].endsWith('/')) p = path.join(p, 'index.html');
  fs.readFile(p, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'content-type': TYPES[path.extname(p).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(data);
  });
}).on('error', e => {
  console.error(e.code === 'EADDRINUSE' ? 'Port ' + PORT + ' is already in use: the server may already be running. Open http://localhost:' + PORT + '/' : e.message);
  process.exit(1);
}).listen(PORT, '127.0.0.1', () => {
  const url = 'http://localhost:' + PORT + '/studio.html';
  console.log('Polyphony is running.\n  Player: http://localhost:' + PORT + '/\n  Studio: ' + url + '\nKeep this window open while you use it; close it to stop.');
  const open = process.platform === 'win32' ? 'start "" "' + url + '"' : process.platform === 'darwin' ? 'open "' + url + '"' : 'xdg-open "' + url + '"';
  exec(open, () => {});
});
