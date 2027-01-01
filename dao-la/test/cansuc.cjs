// Mọi con có ngang sức không: đội bốc ngẫu nhiên đấu đội bốc ngẫu nhiên, không cộng thưởng gì (không duyên, hội, đồ, quà).
// node test/cansuc.cjs [số trận mỗi cấp] [hạt] [cấp,cấp,...]      vd: node test/cansuc.cjs 60000 1 14
// node test/cansuc.cjs doi [số bộ ba] [số trận mỗi bộ] [hạt] [cấp]  tìm bộ ba quá mạnh hoặc quá yếu
// LUU=<tệp.json>: cộng dồn số đếm qua nhiều lần chạy (nhớ đổi hạt). NHAN=<số luồng>, mặc định 2
const fs = require('fs'), vm = require('vm'), path = require('path'), W = require('worker_threads'); const SRC = path.join(__dirname, '../src/');
// nhanh: bỏ phần ghi nhật ký và sự kiện vẽ (không ảnh hưởng tới luật), kỹ năng cùng một khuôn cho máy chạy lẹ. Có soát lại với bản đủ ở dưới
function mo(nhanh) {
  const c = { console, Math }; let e = fs.readFileSync(SRC + 'engine.js', 'utf8'); if (nhanh) e = e.replace(/\b(this|b)\.(ghi|push)\(/g, '0&&$1.$2(');
  vm.createContext(c); vm.runInContext('(function(){' + ['data', 'data2', 'data3', 'skills', 'van', 'van_lua', 'van_nuoc', 'van_co', 'van_dien', 'van_dat', 'van_gio', 'kit','kit26'].map(f => fs.readFileSync(SRC + f + '.js', 'utf8')).join('\n') + e + ';this.X={SPECIES,SP_IDS,KN,Battle,rngFrom,elMul,diemSt,DIEM_ST}}).call(this)', c); const X = c.X;
  if (nhanh) { const K = {}; for (const k in X.KN) for (const f in X.KN[k]) K[f] = undefined; for (const k in X.KN) X.KN[k] = Object.assign({}, K, X.KN[k]); }
  return X;
}
const X = mo(1), { SPECIES, SP_IDS, rngFrom } = X;
// dạng: [con, nhánh]. Dưới cấp 8 chỉ có dạng 0 của 24 con; từ cấp 8 là 24 con x 2 nhánh và 6 thú câu đố
const LON = SP_IDS.flatMap(i => SPECIES[i].mot ? [[i, 0]] : [[i, 1], [i, 2]]), NHO = SP_IDS.filter(i => !SPECIES[i].mot).map(i => [i, 0]), sanCua = lv => lv < 8 ? NHO : LON;
const ten = ([i, e]) => SPECIES[i].ten[e], n = LON.length;
const bocDoi = (F, r) => { const o = []; while (o.length < 3) { const j = Math.floor(r() * F.length); if (!o.some(k => F[k][0] === F[j][0])) o.push(j); } return o; };
function tran(Y, F, a, b, lv, hat) { const mk = t => t.map(j => ({ id: F[j][0], lv, evo: F[j][1] })), B = new Y.Battle([mk(a), mk(b)], rngFrom(hat)); let c = 0; while (B.next()) { B.auto(0); B.take(); if (++c > 900) return { w: 0, r: B.luotSo }; } return { w: B.over, r: B.luotSo }; }
// số đếm: thắng và số trận của từng dạng, từng cặp đối mặt (A bên này, B bên kia), từng cặp chung đội
const kho = () => ({ T: 0, trai: 0, treo: 0, vong: Array(80).fill(0), w: Array(n).fill(0), c: Array(n).fill(0), pw: Array(n * n).fill(0), pc: Array(n * n).fill(0), aw: Array(n * n).fill(0), ac: Array(n * n).fill(0) });
const cong = (a, b) => { for (const k in b) if (Array.isArray(b[k])) b[k].forEach((v, i) => a[k][i] += v); else a[k] += b[k]; return a; };
function dem(lv, T, hat, buoc, dau) {
  const F = sanCua(lv), K = kho();
  for (let i = dau; i < T; i += buoc) {
    const r = rngFrom(hat * 1000003 + lv * 7919 + i * 31), a = bocDoi(F, r), b = bocDoi(F, r), k = tran(X, F, a, b, lv, hat * 7000003 + i * 13 + lv); K.T++; K.trai += k.w === 1; K.treo += !k.w; K.vong[Math.min(79, k.r)]++;
    for (const [t, d, s] of [[a, b, 1], [b, a, 2]]) { const g = k.w === s ? 1 : 0; for (const p of t) { K.w[p] += g; K.c[p]++; for (const q of d) if (F[p][0] !== F[q][0]) { K.pw[p * n + q] += g; K.pc[p * n + q]++; } for (const q of t) if (p !== q) { K.aw[p * n + q] += g; K.ac[p * n + q]++; } } }
  }
  return K;
}
// một bộ ba đấu với đội ngẫu nhiên, đổi bên đều
function demDoi(ds, m, hat, lv, buoc, dau) { const F = sanCua(lv), o = []; for (let q = dau; q < ds.length; q += buoc) { let g = 0; for (let i = 0; i < m; i++) { const r = rngFrom(hat * 1000003 + i * 31), b = bocDoi(F, r), s = i & 1; g += tran(X, F, s ? b : ds[q], s ? ds[q] : b, lv, hat * 7000003 + i * 13 + q).w === (s ? 2 : 1); } o.push([q, g]); } return o; }

if (!W.isMainThread) { const d = W.workerData; W.parentPort.postMessage(d.ds ? demDoi(d.ds, d.m, d.hat, d.lv, d.buoc, d.dau) : dem(d.lv, d.T, d.hat, d.buoc, d.dau)); return; }
const NHAN = +process.env.NHAN || 2, chia = d => Promise.all(Array.from({ length: NHAN }, (_, dau) => new Promise((ok, loi) => { const w = new W.Worker(__filename, { workerData: Object.assign({ buoc: NHAN, dau }, d) }); w.on('message', ok); w.on('error', loi); })));
const f1 = v => v.toFixed(1), pt = (a, b) => a / b * 100, tb = l => l.reduce((a, b) => a + b, 0) / l.length, lech = l => { const m = tb(l); return Math.sqrt(tb(l.map(v => (v - m) ** 2))); };
let hong = 0; const doi = t => t.map(j => ten(LON[j])).join(' + ');

(async () => {
  // (c) điểm chỉ số
  let sai = 0; for (const id of SP_IDS) for (const s of [SPECIES[id].st, SPECIES[id].st2]) if (s && (s.length !== 6 || X.diemSt(s) !== X.DIEM_ST || s[0] % 5 || s.some(v => v !== Math.round(v)))) { sai++; console.log('SAI điểm chỉ số', id, s.join(' '), '=', X.diemSt(s)); }
  hong += sai; console.log(`Điểm chỉ số: ${SP_IDS.length} dạng gốc và ${SP_IDS.filter(i => SPECIES[i].st2).length} nhánh hai, ${sai ? sai + ' chỗ sai' : 'chỗ nào cũng đúng ' + X.DIEM_ST}.`);
  // bản chạy lẹ phải ra y như bản đủ
  { const Y = mo(0), r = rngFrom(9); let k = 0; for (let i = 0; i < 150; i++) { const a = bocDoi(LON, r), b = bocDoi(LON, r), u = tran(X, LON, a, b, 14, i + 1), v = tran(Y, LON, a, b, 14, i + 1); k += u.w !== v.w || u.r !== v.r; } if (k) { hong++; console.log('SAI: bản chạy lẹ khác bản đủ', k, 'trận'); } }

  if (process.argv[2] === 'doi') {
    const [so = 200, m = 400, hat = 1, lv = 14] = process.argv.slice(3).map(Number), r = rngFrom(hat * 77 + 5), co = new Set(), khoa = t => t.slice().sort((a, b) => a - b).join(), ds = [], them = t => { if (new Set(t.map(j => LON[j][0])).size === 3 && !co.has(khoa(t))) { co.add(khoa(t)); ds.push(t); } }, so1 = (i, e) => LON.findIndex(f => f[0] === i && f[1] === e);
    while (ds.length < so) them(bocDoi(LON, r));
    for (const a of [1, 2]) them([so1('rua', a), so1('gieng', 0), so1('voi', 0)]);
    // ghép thêm những bộ ba mà số đếm từng cặp chung đội nói là hợp nhau nhất
    const K = process.env.LUU && fs.existsSync(process.env.LUU) ? JSON.parse(fs.readFileSync(process.env.LUU)) : (await chia({ lv, T: 30000, hat: hat + 500 })).reduce(cong), d1 = j => pt(K.w[j], K.c[j]) - 50, d2 = (a, b) => (pt(K.aw[a * n + b], K.ac[a * n + b]) - 50 - d1(a) - d1(b)) * K.ac[a * n + b] / (K.ac[a * n + b] + 600), ung = [];
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) if (LON[a][0] !== LON[b][0] && LON[b][0] !== LON[c][0] && LON[a][0] !== LON[c][0]) ung.push([d1(a) + d1(b) + d1(c) + d2(a, b) + d2(b, c) + d2(a, c), [a, b, c]]);
    ung.sort((x, y) => y[0] - x[0]); for (const u of ung.slice(0, so >> 1)) them(u[1]);
    const mot = async (l, k, h) => (await chia({ ds: l, m: k, hat: h, lv })).flat().map(([q, g]) => [pt(g, k), l[q]]).sort((x, y) => y[0] - x[0]), v1 = await mot(ds, m, hat), v2 = await mot([...v1.slice(0, 14), ...v1.slice(-14)].map(x => x[1]), m * 4, hat + 1);
    console.log(`${ds.length} bộ ba (${so} ngẫu nhiên, còn lại là bộ hợp nhau nhất), mỗi bộ ${m} trận rồi đo lại hai đầu ${m * 4} trận (sai số ${f1(50 / Math.sqrt(m * 4))}), cấp ${lv}. Bộ ngẫu nhiên lệch chuẩn ${f1(lech(v1.filter(x => ds.indexOf(x[1]) < so).map(x => x[0])))}`);
    console.log('Mạnh nhất:'); for (const [p, t] of v2.slice(0, 10)) console.log('  ' + f1(p) + '%  ' + doi(t)); console.log('Yếu nhất:'); for (const [p, t] of v2.slice(-10).reverse()) console.log('  ' + f1(p) + '%  ' + doi(t));
    for (const a of [1, 2]) { const k = khoa([so1('rua', a), so1('gieng', 0), so1('voi', 0)]); console.log('  ' + f1(v1.find(x => khoa(x[1]) === k)[0]) + '%  ' + doi(k.split(',').map(Number)) + ' (đội có tiếng)'); }
    if (v2[0][0] > 75) { hong++; console.log('CHƯA ĐẠT: có bộ ba thắng quá 75%.'); } process.exit(hong ? 1 : 0);
  }

  const T = +process.argv[2] || 60000, hat = +process.argv[3] || 1, cap = (process.argv[4] || '3,6,8,14,22,30').split(',').map(Number), gop = process.env.LUU && fs.existsSync(process.env.LUU) ? JSON.parse(fs.readFileSync(process.env.LUU)) : null; let G = gop;
  for (const lv of cap) {
    const F = sanCua(lv), K = (await chia({ lv, T, hat })).reduce(cong), p = F.map((_, j) => pt(K.w[j], K.c[j])), x = p.map((v, j) => [v, F[j]]).sort((a, b) => a[0] - b[0]), ngoai = x.filter(v => v[0] < 46 || v[0] > 54), q = z => { let s = 0; for (let i = 0; i < 80; i++) if ((s += K.vong[i]) >= K.T * z) return i; };
    if (lv >= 8) G = G ? cong(G, K) : K; hong += ngoai.length + (K.treo ? 1 : 0);
    console.log(`\nCấp ${lv}: ${K.T} trận, sai số ${(50 / Math.sqrt(tb(F.map((_, j) => K.c[j])))).toFixed(2)}. Thấp nhất ${ten(x[0][1])} ${f1(x[0][0])}, cao nhất ${ten(x[x.length - 1][1])} ${f1(x[x.length - 1][0])}, lệch chuẩn ${lech(p).toFixed(2)}. Ngoài 46 tới 54: ${ngoai.map(v => ten(v[1]) + ' ' + f1(v[0])).join(', ') || 'không có'}.`);
    console.log(`  Bên trái thắng ${f1(pt(K.trai, K.T))}%, số vòng p10/50/90: ${q(.1)}/${q(.5)}/${q(.9)}, dài nhất ${K.vong.reduce((a, v, i) => v ? i : a, 0)}, treo ${K.treo}`);
    console.log(SP_IDS.filter(i => F.some(f => f[0] === i)).map(i => (i + ' ' + F.map((f, j) => f[0] === i ? f1(p[j]) : 0).filter(Boolean).join('/')).padEnd(19)).reduce((s, v, i) => s + (i % 6 ? ' ' : '\n  ') + v, '').slice(1));
  }
  if (!G) return process.exit(hong ? 1 : 0); if (process.env.LUU) fs.writeFileSync(process.env.LUU, JSON.stringify(G));
  // (b) từng con với từng con, gộp các cấp từ 8 trở lên
  const L = LON.length, C = [], khac = [0, 0], p = LON.map((_, j) => pt(G.w[j], G.c[j]));
  for (let a = 0; a < L; a++) for (let b = 0; b < L; b++) { const c = G.pc[a * n + b]; if (!c) continue; const m = X.elMul(SPECIES[LON[a][0]].el, SPECIES[LON[b][0]].el), m2 = X.elMul(SPECIES[LON[b][0]].el, SPECIES[LON[a][0]].el); if (m > 1) { khac[0] += G.pw[a * n + b]; khac[1] += c; } else if (m === 1 && m2 === 1 && a < b) { const v = pt(G.pw[a * n + b], c); C.push(v >= 50 ? [v, a, b, c] : [100 - v, b, a, c]); } }
  C.sort((x, y) => y[0] - x[0]); const se = 50 / Math.sqrt(tb(C.map(x => x[3]))), thuc = Math.sqrt(Math.max(0, tb(C.map(x => (x[0] - 50) ** 2)) - se * se));
  console.log(`\nA gặp B (gộp ${G.T} trận từ cấp 8, ${C.length} cặp không khắc hệ, mỗi cặp chừng ${Math.round(tb(C.map(x => x[3])))} trận, sai số ${f1(se)}): lệch chuẩn thật chừng ${f1(thuc)}. Bên có con khắc hệ thắng ${f1(pt(khac[0], khac[1]))}%.`);
  console.log('  Lệch nhất: ' + C.slice(0, 8).map(x => `${ten(LON[x[1]])} thắng ${ten(LON[x[2]])} ${f1(x[0])}`).join(', '));
  if (LON.length === L) { const all = LON.map((f, j) => [p[j], f]).sort((a, b) => a[0] - b[0]), ng = all.filter(v => v[0] < 46 || v[0] > 54); console.log(`  Gộp mọi cấp lớn: thấp nhất ${ten(all[0][1])} ${f1(all[0][0])}, cao nhất ${ten(all[L - 1][1])} ${f1(all[L - 1][0])}, lệch chuẩn ${lech(p).toFixed(2)}, ngoài 47 tới 53: ${all.filter(v => v[0] < 47 || v[0] > 53).map(v => ten(v[1]) + ' ' + f1(v[0])).join(', ') || 'không có'}.`); if (ng.length) hong++; }
  process.exit(hong ? 1 : 0);
})();
