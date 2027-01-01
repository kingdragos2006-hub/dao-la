// node thu.cjs          ghép game rồi chạy bộ thử chính, 3 phép một lúc, có phép hỏng thì thoát mã 1
// node thu.cjs ghep     chỉ ghép ra dao-la/dist
// node thu.cjs choi     ghép rồi mở game ở http://localhost:8080 để chơi trên máy này
// node thu.cjs kn net   chỉ chạy mấy phép có tên này
const { spawn, spawnSync } = require('child_process'), path = require('path'), fs = require('fs'), G = path.join(__dirname, 'dao-la');
const PHEP = ['dohiem man', 'xepcho pad', 'baomoi pad', 'dom', 'xepcho x7', 'xepcho phone', 'dohiem luat', 'dohiem chu', 'cham', 'play x7 1 6', 'baomoi x7', 'nutmenu x7', 'he18', 'hechieu', 'dongnhat', 'dungcho luat', 'dungcho 0 4', 'dungcho 1 4', 'dungcho 2 4', 'dungcho 3 4', 'thebai', 'macthu', 'hanhtrang', 'lucdoi', 'nensong', 'condi', 'gon10c', 'dot1', 'bando3d', 'spam3d', 'chongtt', 'trungdich het  0 6', 'trungdich het  1 6', 'trungdich het  2 6', 'trungdich het  3 6', 'trungdich het  4 6', 'trungdich het  5 6', 'solech het 0 4', 'solech het 1 4', 'solech het 2 4', 'solech het 3 4', 'congdon', 'kn', 'net', 'bo', 'ria', 'vanxuoi', 'nhatky', 'luucu', 'cloud', 'am/may nhanh', 'am/goi', 'trungten', 'capnhat', 'luc'];
const ghep = () => { for (const p of process.platform === 'win32' ? ['py', 'python'] : ['python3', 'python']) { const r = spawnSync(p, [path.join(G, 'build.py')], { encoding: 'utf8' }); if (r.status === 0) return console.log('Đã ghép dao-la/dist/index.html,', r.stdout.trim(), 'byte'); if (!r.error && r.stderr) console.error(r.stderr); } console.error('Không ghép được. Máy đã cài Python 3 chưa?'); process.exit(1); };
const chay = l => new Promise(xong => { const [t, ...a] = l.split(' '), d = Date.now(), c = spawn(process.execPath, [path.join('test', t + '.cjs'), ...a], { cwd: G }); let o = ''; c.stdout.on('data', x => o += x); c.stderr.on('data', x => o += x); c.on('close', m => { console.log((m ? 'HỎNG ' : 'đạt  ') + l + ' (' + ((Date.now() - d) / 1000).toFixed(0) + ' giây)'); if (m) console.log(o.split('\n').slice(-25).join('\n')); xong(m ? 1 : 0); }); });
(async () => {
  const a = process.argv.slice(2); ghep(); if (a[0] === 'ghep') return;
  if (a[0] === 'choi') {
    const D = path.join(G, 'dist'), K = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
    return require('http').createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html'; const f = path.join(D, u); if (!f.startsWith(D + path.sep) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': K[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(r); }).listen(8080, '127.0.0.1', () => console.log('Chơi ở http://localhost:8080, bấm Ctrl+C để tắt'));
  }
  const L = a.length ? PHEP.filter(p => a.includes(p.split(' ')[0])) : PHEP.slice(); let hong = 0; if (!L.length) { console.log('Không có phép nào tên ' + a.join(', ') + '. Có: ' + [...new Set(PHEP.map(p => p.split(' ')[0]))].join(', ')); process.exit(1); } await Promise.all([0, 1, 2].map(async () => { while (L.length) { const m = await chay(L.shift()); hong += m; }; }));
  console.log(hong ? hong + ' phép hỏng' : 'Đạt hết'); process.exit(hong ? 1 : 0);
})();
