// Chụp ảnh tĩnh của mọi dạng từ mô hình 3D rồi gói vào 3d/anh/0..2.js, ghi mã vào src/mo3d.js. Chụp bằng chính Thu3D.chup của trang nên khớp với mô hình sống.
// xvfb-run -a node test/chup3d.cjs [thư mục tạm=/tmp/anh3d] [chỉ những dạng này, cách nhau dấu phẩy]     Cần bộ thử 3D (biến G3D, mặc định ../dao-la-3d) và python3 có Pillow (test/goianh.py)
const path = require('path'), fs = require('fs'), G3D = process.env.G3D || path.resolve(__dirname, '../../dao-la-3d'); process.env.GAME = process.env.GAME || path.resolve(__dirname, '..'); const { moGame } = require(G3D + '/test/ghep_gia.cjs'), [ra = '/tmp/anh3d', chi = ''] = process.argv.slice(2);
(async () => {
  const t = await moGame({ w: 926, h: 412 }); await t.nhip(900); t.lay(`S = newSave(); for (const id of ['cualo', 'mang', 'dieu']) addThu(S, id, 1, 0); S.team = ['cualo', 'mang', 'dieu']; Thu3D.GOI['anh/0'] = Thu3D.GOI['anh/0'] || [1, 'x']; var _r = {};`); fs.mkdirSync(ra, { recursive: true });
  const L = JSON.parse(t.lay(`JSON.stringify(SP_IDS.flatMap(id => (SPECIES[id].mot ? [0] : [0, 1, 2]).map(e => [id, e])))`)).filter(([id, e]) => !chi || chi.split(',').includes(id + e)); let n = 0;
  for (const [id, e] of L) { const k = id + e; t.lay(`Thu3D.chup('${id}', ${e}, 1152).then(c => { _r['${k}'] = c || 1; }, e => { _r['${k}'] = String(e && e.stack || e); })`); await t.doi(`!!_r['${k}']`, 60000); const c = t.lay(`_r['${k}']`); if (typeof c !== 'object') { console.log('HỎNG', k, c); process.exitCode = 1; continue; } fs.writeFileSync(`${ra}/${k}.png`, c.that().toBuffer('image/png')); t.lay(`_r['${k}'] = 1`); n++; }
  console.log(n, 'ảnh', t.D.loi.slice(0, 3)); process.exit();
})().catch(e => { console.error('HỎNG', e); process.exit(1); });
