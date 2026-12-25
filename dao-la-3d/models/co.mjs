// ===== Cò Nón, Cò Quai Thao, Cò Gánh Gạo: con cò trắng lặn lội bờ sông, chân cao có đầu gối =====
// Hình vẽ nhìn nghiêng (gamenow/art.js co, art3.js co), ở đây quay mặt về +Z. Chạy: node models/co.mjs [co co1 co2]
// Cánh cụp (co, co2): r[2] dương ở tayT (âm ở tayP) là vén cánh lên; r[1] = -90 ở tayT (+90 ở tayP) là dang ngang.
// Cánh múa (co1) dang sẵn: r[2] dương ở tayT là đưa lên cao, âm ở tayP là đưa lên cao.
import { Mo, xuat, cau, que, tien, day, la, tuy, khoet, chi, guong, mtx, congQua, nhieu } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, asin, atan2, sqrt, PI } = Math, D = PI / 180;
const chay = process.argv.slice(2), lam = k => !chay.length || chay.includes(k);
const chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); }, cong = (p, q, k = 1) => p.map((v, i) => v + q[i] * k), kep = (v, a, b) => v < a ? a : v > b ? b : v;
const em = (a, b, v) => { v = kep((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
const nhan = (m, [x, y, z]) => [m[0] * x + m[1] * y + m[2] * z, m[3] * x + m[4] * y + m[5] * z, m[6] * x + m[7] * y + m[8] * z];
const xoayTheo = ([a, b, c]) => [-asin(kep(b, -1, 1)) / D, atan2(a, c) / D, 0];
const lat = (s, p) => s > 0 ? p : guong(p); // s: 1 bên trái của nó (+X), -1 bên phải
const phinh = (p, e) => tuy((x, y, z) => p.d(x, y, z) - e, p.lo.map(v => v - e), p.hi.map(v => v + e), p.k); // nở ra một lớp e
const nua = (f, lo, hi, k) => khoet(tuy(f, lo, hi, k));
const san = nua((x, y) => y, [-2, -2, -2], [2, 0, 2], .02);
// chiếc lông bằng đất ép dẹt: đầu tròn, gốc ra, ngọn rb, dày dy, mặt hướng n, võng cg
const long = (a, b, ra, rb, dy, n, cg = 0, o = {}) => {
  const e = b.map((v, i) => v - a[i]), L = hypot(...e), u = e.map(v => v / L); n = chuan(cong(n, u, -(n[0] * u[0] + n[1] * u[1] + n[2] * u[2]))); const s = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]], R = max(ra, rb) + dy + abs(cg);
  return tuy((x, y, z) => { x -= a[0]; y -= a[1]; z -= a[2]; const t = x * u[0] + y * u[1] + z * u[2], v = x * s[0] + y * s[1] + z * s[2], q = kep(t / L, 0, 1), h = x * n[0] + y * n[1] + z * n[2] - cg * 4 * q * (1 - q), e2 = hypot(t - q * L, v) - (ra + (rb - ra) * q) + dy, eh = abs(h) - dy * .1; return (min(max(e2, eh), 0) + hypot(max(e2, 0), max(eh, 0)) - dy) * .85; }, [0, 1, 2].map(i => min(a[i], b[i]) - R), [0, 1, 2].map(i => max(a[i], b[i]) + R), o.k);
};
// con đất vê mảnh dựng thẳng thành lưới cho gọn: P là các điểm, r bán kính (số hoặc hàm theo 0..1), kin: khép vòng
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const cheo = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function gan(m) { // gắn thêm ống, đồ tiện tròn và cách tính bóng khe
  const ONG = [], TIEN = [], CHE = []; m.ong = (khop, mau, P, r, o = {}) => ONG.push({ khop, mau, P: o.cong ? congQua(P, o.cong) : P, r, o });
  // đồ tiện tròn (nón, thúng): đường viền từ trên ra vành rồi vòng vào trong, [bán kính, cao, màu của đoạn đi tới điểm này]; at, xoay như tien
  m.tienL = (khop, V0, at, xoay, L, o = {}) => { TIEN.push({ khop, V0, at, M: mtx(xoay || [0, 0, 0]), L, o }); CHE.push({ kh: khop, ...tien(at, V0.map(p => [p[0], p[1]]), 0, { xoay }) }); };
  // cánh, nón, gánh hay rời khỏi thân: coi như xa hơn một chút để lúc vén lên không lộ vệt tối
  const XA = { tayT: .08, tayP: .08, non: .05, ganh: .05, thungT: .05, thungP: .05, khan: .04 }; let CH; const che = () => CH || (CH = [...m.mieng_.map(q => ({ d: q.d, lo: q.lo, hi: q.hi, ten: m.xuong_[q.kh].ten })), ...CHE.map(q => ({ ...q, ten: q.kh }))]); m.chung = (x, y, z) => { let d = 1e9; for (const q of che()) { const e = XA[q.ten] || 0, b = hypot(max(q.lo[0] - x, 0, x - q.hi[0]), max(q.lo[1] - y, 0, y - q.hi[1]), max(q.lo[2] - z, 0, z - q.hi[2])) + e; if (b < d && b < .5) d = min(d, q.d(x, y, z) + e); } return d; };
  const goiCu = m.goi.bind(m); m.goi = (V, T, dem) => {
    let tong = 0; for (const { khop, mau, P, r, o } of ONG) {
      const K = o.canh || 6, L = P.length, c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), b0 = V.length, R = t => typeof r === 'function' ? r(t) : r; let n = o.n || [.13, .3, .94];
      P.forEach((p, i) => { const a = P[o.kin && i === 0 ? L - 1 : max(0, i - 1)], b = P[o.kin && i === L - 1 ? 0 : min(L - 1, i + 1)], t = chuan(b.map((v, j) => v - a[j])); n = chuan(cong(n, t, -(n[0] * t[0] + n[1] * t[1] + n[2] * t[2]))); const e = cheo(t, n), dau = o.kin ? 0 : i === 0 ? -1 : i === L - 1 ? 1 : 0, rr = R(i / (L - 1));
        for (let k = 0; k < K; k++) { const g = 2 * PI * k / K, h0 = [0, 1, 2].map(j => e[j] * sin(g) + n[j] * cos(g) * (o.det || 1)), q = cong(p, h0, rr), h = chuan([0, 1, 2].map(j => e[j] * sin(g) + n[j] * cos(g) / (o.det || 1) + t[j] * dau * .7)); let oc = 0; for (const [d, w] of [[.03, 1], [.07, .8], [.14, .6], [.25, .4]]) { const v = min(m.chung(...cong(q, h, d)), q[1] + h[1] * d + .01); oc += kep((d - v) / d, 0, 1) * w; } V.push([...q, ...h, ...c, max(.28, 1 - oc / 2.8 * .9), o.bong ?? .35, 0, kh, kh, 0, 0]); } });
      const n0 = T.length, vong_ = o.kin ? L : L - 1; for (let i = 0; i < vong_; i++) for (let k = 0; k < K; k++) { const a = b0 + i * K + k, a2 = b0 + i * K + (k + 1) % K, b = b0 + (i + 1) % L * K + k, b2 = b0 + (i + 1) % L * K + (k + 1) % K; T.push(a, a2, b, a2, b2, b); }
      if (!o.kin) for (const [i, d] of [[0, 0], [L - 1, 1]]) for (let k = 1; k < K - 1; k++) { const a = b0 + i * K; d ? T.push(a, a + k, a + k + 1) : T.push(a, a + k + 1, a + k); } tong += (T.length - n0) / 3;
    } if (tong) dem.push(['ống', tong]); tong = 0;
    for (const { khop, V0, at, M, L, o } of TIEN) {
      const kh = m.ix(khop), dg = V0.slice(1).map((p, i) => { const q = V0[i], l = hypot(p[0] - q[0], p[1] - q[1]) || 1; return [-(p[1] - q[1]) / l, (p[0] - q[0]) / l]; }), mem = (i, j) => dg[i] && dg[j] && dg[i][0] * dg[j][0] + dg[i][1] * dg[j][1] > .45; // hướng ra của từng đoạn; đoạn kề nhau không gắt thì nối mềm
      const vg = (p, n, mau) => { const c = mauSo(m.mau[mau]), b = V.length; for (let i = 0; i < L; i++) { const a = i / L * 2 * PI, sn = sin(a), cs = cos(a), w = (o.non ?? .006) * nhieu(sn * 2.3 + 5, p[1] * 7 + p[0] * 3, cs * 2.3 + 9), q = cong(at, nhan(M, [sn * p[0] * (1 + w * 1.5), p[1] + w * min(1, p[0] * 6), cs * p[0] * (1 + w * 1.5)])), h = chuan(nhan(M, [sn * n[0], n[1], cs * n[0]])); let oc = 0; for (const [d, k] of [[.03, 1], [.07, .8], [.14, .6], [.25, .4]]) { const v = min(m.chung(...cong(q, h, d)), q[1] + h[1] * d + .01); oc += kep((d - v) / d, 0, 1) * k; } V.push([...q, ...h, ...c, max(.3, 1 - oc / 2.8 * (o.toi ?? .9)), o.bong ?? .32, 0, kh, kh, 0, 1]); } return b; };
      let b0 = -1; const n0 = T.length; for (let i = 0; i < dg.length; i++) {
        const A = V0[i], B = V0[i + 1], na = mem(i, i - 1) ? chuan([dg[i][0] + dg[i - 1][0], dg[i][1] + dg[i - 1][1], 0]) : dg[i], nb = mem(i, i + 1) ? chuan([dg[i][0] + dg[i + 1][0], dg[i][1] + dg[i + 1][1], 0]) : dg[i]; if (b0 < 0 || !mem(i, i - 1) || A[2] !== B[2]) b0 = vg(A, na, B[2]); const b1 = vg(B, nb, B[2]);
        for (let k = 0; k < L; k++) { const a = b0 + k, a2 = b0 + (k + 1) % L, b = b1 + k, c = b1 + (k + 1) % L; if (B[0] > 1e-4) T.push(a, b, c); if (A[0] > 1e-4) T.push(a, c, a2); } b0 = b1; } tong += (T.length - n0) / 3;
    } if (tong) dem.push(['tiện', tong]); if (process.env.DEM) console.log(dem.map(([i, n]) => typeof i === 'number' ? `${i}:${m.xuong_[m.mieng_[i].kh].ten}/${m.mieng_[i].mau.join()}=${n}` : i + '=' + n).join('  ')); return goiCu(V, T, dem);
  };
}
const MAU = [
  { F: '#fbf6e8', F2: '#bccbc4', K: '#3b3f52', O: '#ec9a34', O2: '#c06f1b', H: '#ecd3a0', H2: '#b98d4c', H4: '#d6b57c', R: '#d9476a', muc: '#2a1820', cam: '#e8a13a', trang: '#ffffff', ma: '#f0a596', luoi: '#c8574a' },
  { F: '#fbf6e8', F2: '#c3d0c8', K: '#3b3f52', O: '#ec9a34', O2: '#c06f1b', H: '#ecd3a0', H2: '#c49a5c', H3: '#f9eacb', H4: '#d9b273', R: '#d9476a', R2: '#8d2140', V: '#f0b42e', san: '#e9785f', luc: '#4a9a7c', muc: '#2a1820', vang: '#fff1b8', trang: '#ffffff', luoi: '#c8574a' },
  { F: '#fbf7ea', F2: '#cad5d8', K: '#4b5563', O: '#e58a2e', O2: '#b0621a', N: '#7a4a34', N2: '#4a2a1d', T: '#cfa25a', T2: '#8a6126', G: '#c99a55', com: '#fffdf2', com2: '#d8c796', la: '#6db04c', la2: '#3f7d36', do: '#e4574c', V: '#f0b42e', muc: '#2a1820', trang: '#ffffff', ma: '#f0a596', luoi: '#c8574a', day: '#5b3a26' },
];

// ---- đường nét chung: thân, cổ, đầu. Mỗi dáng một bộ số ----
const DANG = [
  { hong: .57, than: [[0, .825, .12, .195], [0, .775, -.08, .228], [0, .69, -.34, .155], [0, .645, -.6, .045]], co: [[0, .85, .12, .18], [0, .985, .225, .125], [0, 1.12, .185, .09], [0, 1.27, .235, .092]], H: [0, 1.31, .31], HR: [.188, .182, .195], cx: .105, day: .04 },
  { hong: .62, than: [[0, 1.0, .1, .185], [0, .9, -.01, .225], [0, .77, -.19, .175], [0, .67, -.42, .055]], co: [[0, 1.0, .09, .17], [0, 1.15, .195, .12], [0, 1.3, .16, .086], [0, 1.46, .2, .09]], H: [0, 1.5, .275], HR: [.188, .182, .195], cx: .105, day: .04 },
  { hong: .58, than: [[0, .9, .12, .23], [0, .83, -.08, .27], [0, .73, -.34, .185], [0, .67, -.6, .05]], co: [[0, .93, .15, .2], [0, 1.085, .275, .145], [0, 1.21, .25, .11], [0, 1.35, .29, .11]], H: [0, 1.41, .36], HR: [.208, .202, .215], cx: .135, day: .05 },
];

function khung(id, k) { // khớp, thân, cổ, đầu, mỏ, chân, đuôi
  const g = DANG[k], M = MAU[k], m = new Mo(id, { mau: M, o: .034, k: .05, non: .005, bong: .34, sai: .0036 }); m.g = g; gan(m);
  const [c0, c1, , c3] = g.co, H = g.H, HR = g.HR, goi = g.hong * .52;
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, g.hong, -.03]).khop('dau', 'than', [0, c0[1] + .04, c0[2] + .02]).khop('so', 'dau', [0, H[1] - .1, H[2] - .06]).khop('mat', 'so', [0, H[1] + .03, H[2] + .1]).khop('nham', 'so', [0, H[1] + .03, H[2] + .1]).khop('ham', 'so', [0, H[1] - .055, H[2] + .14]);
  for (const [t, s] of [['T', 1], ['P', -1]]) m.khop('chan' + t, 'goc', [s * g.cx, g.hong, -.02]).khop('goi' + t, 'chan' + t, [s * g.cx, goi, -.035]);
  m.khop('duoi', 'than', [0, g.than[2][1] - .01, g.than[2][2] - .04]);
  // thân thon về đuôi
  m.than_ = day(g.than.map(p => p.slice(0, 3)), g.than.map(p => p[3]), { n: 5 }); m.mieng('than', 'F', [m.than_], { o: .042, sai: .0046 });
  // cổ uốn chữ S, gốc theo thân, ngọn theo đầu
  m.co_ = day(g.co.map(p => p.slice(0, 3)), g.co.map(p => p[3]), { n: 6 }); m.mieng('than', 'F', [m.co_], { o: .036, sai: .0044, khop2: 'dau', tron: (x, y) => em(c0[1] - .02, c1[1] + .03, y) });
  m.dauK = cau(H, HR); m.mieng('so', 'F', [m.dauK, que([0, H[1] - .05, H[2] - .05], [c3[0], c3[1] - .03, c3[2] - .02], .12, .1)], { o: .034, k: .06, sai: .0034, non: .003 });
  // điểm trên mặt theo góc ngang phi (0 trước mặt) và góc cao te
  m.md = (phi, te, e = 0) => { const v = [sin(phi * D) * cos(te * D), sin(te * D), cos(phi * D) * cos(te * D)], r = 1 / hypot(v[0] / HR[0], v[1] / HR[1], v[2] / HR[2]), p = v.map((t, i) => H[i] + t * r), n = chuan(v.map((t, i) => t * r / HR[i] ** 2)); return { p: cong(p, n, e), n, r: xoayTheo(n) }; };
  // mỏ hai mảnh, khép lại có khe
  const by = H[1] - .05, bz = H[2] + HR[2] * .72, dai = [.47, .45, .46][k], tip = [0, by - .034, bz + dai], TR = que([0, by, bz], tip, .088, .022), DU = que([0, by - .006, bz], [0, tip[1] - .012, tip[2] - .035], .082, .021), khe = z => by - .012 - (z - bz) * .05;
  m.mieng('so', 'O', [TR, nua((x, y, z) => y - khe(z), [-1, 0, 0], [1, 2, 2], .012)], { o: .021, non: .002, bong: .5, sai: .0018 });
  m.mieng('ham', 'O2', [DU, nua((x, y, z) => khe(z) - .006 - y, [-1, 0, 0], [1, 2, 2], .008)], { o: .018, non: .002, bong: .5, sai: .0018 });
  m.mo = tip;
  // chân: đùi lông trắng, ống cam, đầu gối, bốn ngón
  for (const [t, s] of [['T', 1], ['P', -1]]) {
    const x = s * g.cx, r = g.day; m.mieng('chan' + t, 'F', [que([x * .95, g.hong + .06, -.02], [x, g.hong - .06, -.025], .1, .056)], { o: .032, sai: .0045 });
    m.mieng('chan' + t, 'O', [que([x, g.hong - .06, -.025], [x, goi, -.035], r), cau([x, goi, -.035], r * 1.28)], { o: .024, k: .02, sai: .0024, non: .003, bong: .45 });
    const ng = (gx, L, rr = .034) => day([[x, .062, -.01], [x + sin(gx * D) * L * .55, .045, -.01 + cos(gx * D) * L * .55], [x + sin(gx * D) * L, .03, -.01 + cos(gx * D) * L]], [r * .95, rr, rr * .92], { n: 3 });
    m.mieng('goi' + t, 'O', [que([x, goi - .01, -.035], [x, .06, -.012], r * .92, r * .98), ng(s * 6, .22), ng(s * 6 + 42, .19), ng(s * 6 - 42, .19), ng(180, .12), san], { o: .024, k: .035, sai: .0042, non: .003, bong: .45 });
  }
  return m;
}
// má hồng ép lên mặt
const ma = (m, phi, te, rx, ry) => { for (const s of [1, -1]) { const q = m.md(s * phi, te, -.004); m.mieng('so', 'ma', [cau(q.p, [rx, ry, .017], { xoay: q.r })], { o: .016, k: 0, non: .001, sai: .0016 }); } };
// mắt hạt đen, đốm sáng; o.cam: vệt cam dưới mắt; o.lim: lòng mắt vàng, mí sụp xếch
function mat(m, phi, te, rx, ry, o = {}) {
  const VE = { k: 0, vet: 0, non: 0, bong: .9 }, dy = .036;
  for (const s of [1, -1]) {
    const q = m.md(s * phi, te, -.004), M = mtx(q.r), cao = (u, v, a = rx, b = ry, c = dy) => c * sqrt(max(0, 1 - (u / a) ** 2 - (v / b) ** 2)), dat = (u, v, e = 0, a, b, c) => { const z = cao(u, v, a, b, c), n = chuan([u / (a || rx) ** 2, v / (b || ry) ** 2, max(z, .004) / (c || dy) ** 2]); return cong(q.p, nhan(M, cong([u, v, z], n, e))); }, dep = (kh, mau, u, v, rr, oo) => { const z = cao(u, v), n = chuan([u / rx ** 2, v / ry ** 2, z / dy ** 2]); m.mieng(kh, mau, [cau(dat(u, v), rr, { xoay: xoayTheo(chuan(nhan(M, n))) })], { ...VE, o: .01, sai: .001, ...oo }); };
    const hat = (r, mau, oo) => m.mieng('mat', mau, [cau(q.p, r, { xoay: q.r })], { ...VE, o: .018, sai: .0014, ...oo }), t = -s; // t: phía mỏ
    if (o.lim) {
      hat([rx, ry, dy], 'vang'); m.ong('mat', 'muc', Array.from({ length: 18 }, (_, i) => { const a = i / 18 * 2 * PI; return dat(cos(a) * rx * .985, sin(a) * ry * .985, -.002); }), .0085, { kin: 1, canh: 4, bong: .5 }); dep('mat', 'muc', t * .012, -.012, [rx * .56, ry * .62, .013], { o: .013, sai: .0016 }); dep('mat', 'trang', t * .012 - .016, .008, [.017, .018, .012], { sang: .25 });
      // mí sụp xếch về phía mỏ
      const nghieng = 11 * t, v0 = .024, cat_ = (x, y, z) => { const w = [x - q.p[0], y - q.p[1], z - q.p[2]], u = M[0] * w[0] + M[3] * w[1] + M[6] * w[2], v = M[1] * w[0] + M[4] * w[1] + M[7] * w[2]; return v - v0 + u * Math.tan(nghieng * D); }, mi = [rx * 1.14, ry * 1.14, dy * 1.16];
      m.mieng('so', 'F', [cau(q.p, mi, { xoay: q.r }), nua(cat_, q.p.map(v => v - .3), q.p.map(v => v + .3), .01)], { o: .018, k: .01, sai: .002, non: .001 });
      m.ong('so', 'muc', [-1.02, -.7, -.35, 0, .35, .7, 1.02].map(i => { const u = i * rx * 1.1; return dat(u, v0 - u * Math.tan(nghieng * D), .003, ...mi); }), i => .011 + .006 * sin(i * PI), { canh: 5 });
    } else { hat([rx, ry, dy], 'muc', { bong: .95 }); if (o.cam) dep('mat', 'cam', 0, -ry * .46, [rx * .56, ry * .33, .011], { sai: .0013, bong: .7 }); dep('mat', 'trang', -.02, ry * .36, [rx * .34, rx * .36, .013], { sang: .25 }); }
    // mắt khép: nắm mí trắng, một nét cong
    const mi = [rx * 1.1, ry * .75, dy * 1.3]; m.mieng('nham', 'F', [cau(q.p, mi, { xoay: q.r })], { o: .02, non: .001 }); m.ong('nham', 'muc', [-1, -.7, -.35, 0, .35, .7, 1].map(i => { const u = i * rx * .95; return dat(u, -.012 - .024 * (1 - i * i), .003, ...mi); }), i => .011 + .007 * sin(i * PI), { canh: 5 });
  }
}
// cánh cụp: vai tròn xám, ba lông sẫm thò ra ở đuôi. W: bộ số của dáng
function canhCup(m, W) {
  const { vai, a, b, r } = W; m.khop('tayT', 'than', vai).khop('tayP', 'than', [-vai[0], vai[1], vai[2]]);
  const n = [1, .32, -.24], e = b.map((v, i) => v - a[i]), at = (t, d = 0, x = 0) => [a[0] + e[0] * t + x + W.cg * 4 * t * (1 - t), a[1] + e[1] * t + d, a[2] + e[2] * t], K = r / .15;
  for (const [t, s] of [['T', 1], ['P', -1]]) {
    m.mieng('tay' + t, 'K', lat(s, [long(at(.4, .02 * K, -.022), at(1, .03 * K, 0), r * .5, r * .22, .024, n), long(at(.38, -.03 * K, -.014), at(.9, -.035 * K, 0), r * .5, r * .26, .024, n), long(at(.33, -.08 * K, -.008), at(.76, -.095 * K, 0), r * .48, r * .28, .024, n)]), { o: .026, k: .012, sai: .0045 });
    m.mieng('tay' + t, 'F2', lat(s, [cau(at(.06, .01), [.072, r * .95, r * 1.05], { xoay: [0, -12, 0] }), ...[[.62, .035], [.55, -.045], [.42, -.115]].map(([q, d], i) => long(at(.1, d * .4 * K, .004 * i), at(q, d * K, .02 + .006 * i), r * .72, r * .42, .034, n, .012))]), { o: .029, k: .022, sai: .0042 });
  }
}
// đuôi: ba lông trắng xoè
function duoi(m, mau, L, r) { const [, y, z] = m.xuong_[m.ix('duoi')].at; m.mieng('duoi', mau, [-1, 0, 1].map(i => long([i * .02, y - .01, z + .06], [i * L * .42, y - .05 + (i ? 0 : .02), z - L * (i ? .92 : 1)], r, r * .82, .026, [i * .25, 1, .25], .02)), { o: .03, k: .015, sai: .005 }); }

// ---------------- Cò Nón ----------------
if (lam('co')) {
  const m = khung('co', 0), H = m.g.H; mat(m, 45, 8, .066, .078, { cam: 1 }); ma(m, 60, -20, .046, .028);
  canhCup(m, { vai: [.15, .9, .08], a: [.232, .8, .03], b: [.1, .69, -.68], r: .145, cg: .03 }); duoi(m, 'F', .24, .06);
  // nón lá ngửa ra sau, vành nan, quai hồng
  const NC = [0, H[1] + .13, H[2] - .075], NX = [-24, 0, 5], R = .41, C = .325, rr = h => R * (1 - h / C), go = (h, e) => [[rr(h + .012), h + .012, 'H'], [rr(h + .003) + e, h + .003 + e * .8, 'H2'], [rr(h - .009) + e * .7, h - .009, 'H2'], [rr(h - .015), h - .015, 'H2']];
  m.khop('non', 'so', cong(NC, nhan(mtx(NX), [0, .06, 0])));
  m.tienL('non', [[0, C + .012, 'H'], [.022, C + .002, 'H'], [.05, C - .034, 'H'], ...go(.205, .008), ...go(.105, .008), [rr(.012), .012, 'H'], [R + .014, .008, 'H2'], [R + .022, -.012, 'H2'], [R + .006, -.028, 'H2'], [R - .03, -.02, 'H2'], [R * .55, .1, 'H4'], [0, C - .07, 'H4']], NC, NX, 40);
  m.ong('so', 'R', [[-.185, .15, -.09], [-.21, .02, -.04], [-.163, -.115, .01], [-.06, -.2, .05], [.06, -.2, .05], [.163, -.115, .01], [.21, .02, -.04], [.185, .15, -.09]].map(p => cong(p, H)), .021, { cong: 4, bong: .5 });
  m.diem = { cao: 1.75, tam: [0, .78, 0], mieng: m.mo.map(v => +v.toFixed(3)), tay: [.14, .7, -.66], beo: .5 };
  await xuat(m);
}

// ---------------- Cò Quai Thao: cô đào múa nón, cánh trái giơ cao đầu cam, cánh phải là là đầu xanh ----------------
if (lam('co1')) {
  const m = khung('co1', 1), H = m.g.H; mat(m, 43, 6, .072, .072, { lim: 1 }); duoi(m, 'F2', .3, .065);
  // cánh múa: ba lông to xoè như quạt, đầu lông nhuộm màu
  const vai = [.13, 1.0, .02]; m.khop('tayT', 'than', vai).khop('tayP', 'than', [-vai[0], vai[1], vai[2]]);
  const quat = (t, s, mau, GOC, z1, nz) => {
    const tam = [.17, .985, .015], tay = 'tay' + t, N = chuan(nz), toi = (g, l, e = 0) => cong([tam[0] + cos(g * D) * l, tam[1] + sin(g * D) * l, tam[2] + z1 * l], N, e);
    m.mieng(tay, 'F', lat(s, [cau(tam, [.1, .105, .085]), ...GOC.slice(0, 3).map(([g, l], i) => long(toi(g, .02), toi(g, l * .64, -.026 * i), .08, .118, .032, N))]), { o: .038, k: .014, sai: .006, non: .003 });
    { const [g, l] = GOC[3]; m.mieng(tay, 'F2', lat(s, [long(toi(g, 0, -.04), toi(g, l * .6, -.07), .08, .115, .03, N), long(toi(g, l * .6, -.07), toi(g, l + .08, -.09), .115, .045, .03, N)]), { o: .038, sai: .006, non: .003 }); }
    m.mieng(tay, mau, lat(s, GOC.slice(0, 3).map(([g, l], i) => long(toi(g, l * .7, -.026 * i), toi(g, l + .07, -.026 * i), .124, .05, .046, N))), { o: .034, k: .008, sai: .0058, non: .002 });
  };
  quat('T', 1, 'san', [[65, .72], [44, .76], [23, .7], [2, .54]], -.2, [-.1, .3, 1]); quat('P', -1, 'luc', [[12, .74], [-9, .74], [-30, .64], [-52, .46]], .02, [.1, .45, 1]);
  // yếm thắt lưng đỏ, nơ và hai dải vàng
  const TL = [0, .885, -.02], tn = chuan([0, .86, .51]), lop = (lo, hi) => tuy((x, y, z) => { const t = (y - TL[1]) * tn[1] + (z - TL[2]) * tn[2]; return max(lo - t, t - hi); }, [-1, 0, -1], [1, 2, 1]);
  m.mieng('than', 'R', [chi(phinh(m.than_, .018), lop(-.062, .062))], { o: .032, k: .01, sai: .0045, bong: .45 });
  m.khop('dai', 'than', [0, .775, .205]); m.mieng('dai', 'V', [cau([0, .775, .21], [.05, .042, .038]), long([.02, .775, .205], [.115, .8, .19], .02, .042, .018, [0, .2, 1]), long([-.02, .775, .205], [-.115, .8, .19], .02, .042, .018, [0, .2, 1]), long([.01, .76, .215], [.085, .47, .245], .026, .04, .017, [.1, 0, 1], .02), long([-.01, .76, .215], [-.1, .52, .25], .026, .04, .017, [-.1, 0, 1], .02)], { o: .024, k: .012, sai: .0045, bong: .5 });
  // nón quai thao: mâm dẹt ngửa ra sau đầu, vành cụp, hai quai thao đỏ
  const NC = [0, H[1] + .17, H[2] - .085], NX = [-34, 0, 7], N = mtx(NX), nn = p => cong(NC, nhan(N, p)), R = .47; m.khop('non', 'so', nn([0, -.02, 0]));
  m.tienL('non', [[0, .092, 'H4'], [.1, .088, 'H4'], [.15, .068, 'H4'], [.165, .072, 'H3'], [.255, .058, 'H3'], [.275, .036, 'H3'], [.38, .024, 'H'], [R - .02, .002, 'H'], [R + .012, -.022, 'H2'], [R + .016, -.06, 'H2'], [R - .008, -.072, 'H2'], [R - .035, -.052, 'H2'], [R - .06, -.016, 'H4'], [.3, -.006, 'H4'], [.285, -.026, 'H2'], [.255, -.026, 'H2'], [.24, -.002, 'H2'], [0, .004, 'H4']], NC, NX, 40);
  for (const [t, s] of [['T', 1], ['P', -1]]) {
    const q = nn([s * (R - .03), -.05, .03]), L = s > 0 ? .2 : .16, x = q[0], y = q[1] - L, z = q[2]; m.khop('quai' + t, 'non', q); m.ong('quai' + t, 'R', [q, [x + s * .006, q[1] - L * .5, z], [x, y, z]], .017, { bong: .5 });
    m.mieng('quai' + t, 'R', [tien([x, y - .085, z], [[0, .09], [.032, .085], [.036, .05], [.062, -.085], [0, -.085]], .01)], { o: .022, k: .01, sai: .0022, bong: .45 }); m.ong('quai' + t, 'R2', Array.from({ length: 12 }, (_, i) => { const a = i / 12 * 2 * PI; return [x + sin(a) * .044, y - .035, z + cos(a) * .044]; }), .011, { kin: 1, canh: 5 });
    for (let i = 0; i < 6; i++) { const a = (i + .5) / 6 * 2 * PI; m.ong('quai' + t, 'R2', [[x + sin(a) * .049, y - .06, z + cos(a) * .049], [x + sin(a) * .071, y - .172, z + cos(a) * .071]], .007, { canh: 4 }); }
  }
  m.diem = { cao: 1.92, tam: [0, .88, 0], mieng: m.mo.map(v => +v.toFixed(3)), tay: [.77, 1.56, -.13], beo: .55 };
  await xuat(m);
}

// ---------------- Cò Gánh Gạo: khăn mỏ quạ, đòn gánh hai thúng ----------------
if (lam('co2')) {
  const m = khung('co2', 2), H = m.g.H, HR = m.g.HR; mat(m, 41, 4, .064, .074); ma(m, 50, -27, .046, .03);
  canhCup(m, { vai: [.18, 1.0, .06], a: [.278, .86, .02], b: [.13, .73, -.68], r: .165, cg: .035 }); duoi(m, 'F', .24, .065);
  // khăn trùm: vỏ ôm đầu, hở mặt, mỏ quạ nhọn trên trán, đuôi khăn sau gáy
  const goc = a => 68 + 5 * Math.exp(-((a / 16) ** 2)) - 13 * Math.exp(-(((abs(a) - 48) / 30) ** 2)), TR = chuan([0, -.1, 1]), LE = [0, TR[2], -TR[1]]; // mép khăn: góc mở quanh mặt theo hướng a (0 là đỉnh trán)
  const ho = nua((x, y, z) => { const u = x - H[0], v = (y - H[1]) * LE[1] + (z - H[2]) * LE[2], w = (y - H[1]) * TR[1] + (z - H[2]) * TR[2]; return (atan2(hypot(u, v), w) - goc(atan2(abs(u), v) / D) * D) * .2; }, [-1, 0, -1], [1, 2, 2], .01);
  m.mieng('so', 'N', [cau(cong(H, [0, .008, -.012]), HR.map(v => v + .032)), que(cong(H, [0, .02, -.11]), cong(H, [0, -.17, -.1]), .165, .15), ho], { o: .036, k: .05, sai: .0045 });
  m.ong('so', 'N', Array.from({ length: 28 }, (_, i) => { const a = (i / 28 * 360 + 180) % 360 - 180, g = goc(a) * D, v = [sin(a * D) * sin(g), 0, 0], e = cos(a * D) * sin(g), f = cos(g); v[1] = LE[1] * e + TR[1] * f; v[2] = LE[2] * e + TR[2] * f; const l = 1 / hypot(...v.map((t, j) => t / HR[j])), mo = Math.exp(-((a / 13) ** 2)); return cong(H, v, l + .014 + .035 * mo); }), .03, { kin: 1, canh: 5 });
  m.khop('khan', 'so', cong(H, [0, -.04, -.2])); m.mieng('khan', 'N2', [long(cong(H, [0, -.05, -.2]), cong(H, [-.05, -.36, -.31]), .15, .035, .026, [0, .3, -1], .02)], { o: .034, sai: .0045 }); m.mieng('khan', 'N', [long(cong(H, [0, -.01, -.215]), cong(H, [.03, -.33, -.35]), .15, .035, .028, [0, .3, -1], .02)], { o: .034, sai: .0045 });
  // đòn gánh vắt sau cổ, hai đầu trĩu xuống
  const GX = .7, gy = x => 1.13 - .13 * (x / GX) ** 2, GZ = .0; m.khop('ganh', 'than', [0, 1.12, GZ]); m.ong('ganh', 'G', Array.from({ length: 11 }, (_, i) => { const x = (i / 5 - 1) * (GX + .06); return [x, gy(x), GZ]; }), t => .034 + .008 * sin(t * PI), { canh: 7, det: .8, n: [0, 1, 0], bong: .45 });
  for (const x of [-.36, .36, -.7, .7]) m.ong('ganh', 'T2', Array.from({ length: 8 }, (_, i) => { const a = i / 8 * 2 * PI; return [x, gy(x) + cos(a) * .034, GZ + sin(a) * .042]; }), .01, { kin: 1, canh: 3, n: [1, 0, 0] });
  for (const [t, s] of [['T', 1], ['P', -1]]) {
    const kh = 'thung' + t, X = s * GX, Y = gy(X), y0 = Y - .62, RM = .2, RD = .115, CT = .235, rr = h => RD + (RM - RD) * (h / CT) ** .7, dai_ = h => [[rr(h + .014), h + .014, 'T'], [rr(h) + .014, h, 'T2'], [rr(h - .014), h - .014, 'T2']];
    m.khop(kh, 'ganh', [X, Y - .02, GZ]);
    m.tienL(kh, [[0, CT - .05, 'T2'], [RM - .035, CT - .05, 'T2'], [RM - .012, CT + .012, 'T2'], [RM + .012, CT + .018, 'T2'], [RM + .022, CT, 'T2'], [rr(CT - .025), CT - .025, 'T2'], ...dai_(.15), ...dai_(.08), [rr(0) + .008, .022, 'T'], [rr(0) + .006, .002, 'T2'], [0, 0, 'T2']], [X, y0, GZ], null, 20, { non: .004 });
    for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * 2 * PI; m.ong(kh, 'T2', [.015, .08, CT - .02].map(h => [X + sin(a) * (rr(h) + .006), y0 + h, GZ + cos(a) * (rr(h) + .006)]), .013, { canh: 3, n: [sin(a), 0, cos(a)] }); }
    for (let i = 0; i < 4; i++) { const a = (i + .5) / 4 * 2 * PI; m.ong(kh, 'day', [[X, Y - .03, GZ], [X + sin(a) * RM * .98, y0 + CT, GZ + cos(a) * RM * .98]], .012, { canh: 4 }); } m.mieng(kh, 'day', [cau([X, Y - .035, GZ], [.045, .032, .05])], { o: .022 });
    const at = (x, y, z) => [X + x, y0 + CT + y, GZ + z];
    if (s < 0) { // gạo trắng vun ngọn, vài hạt nằm trên
      const g = [.172, .15, .172], c = at(0, -.012, 0); m.mieng(kh, 'com', [cau(c, g)], { o: .034, non: .006, sai: .0045, sang: .08 });
      for (let i = 0; i < 8; i++) { const a = i * 2.4, te = 80 - i * 8, n = chuan([sin(a) * cos(te * D), sin(te * D), cos(a) * cos(te * D)]), p = c.map((v, j) => v + n[j] * g[j] * 1.02), u = chuan(cheo(n, [cos(i * 1.7), .2, sin(i * 1.7)])); m.ong(kh, 'com2', [cong(p, u, -.026), p, cong(p, u, .026)], q => q > .3 && q < .7 ? .015 : .007, { canh: 4 }); }
    } else { // rau quả: cà chua, ớt vàng, lá
      m.mieng(kh, 'do', [cau(at(-.055, .05, .06), [.092, .082, .09])], { o: .028, bong: .7, non: .002, sai: .003 }); m.mieng(kh, 'V', [cau(at(.07, .045, .045), [.08, .085, .078]), cau(at(.03, .03, -.07), [.08, .075, .075])], { o: .028, bong: .65, non: .002, k: .01, sai: .004 });
      m.mieng(kh, 'la', [la(at(-.05, .0, -.03), at(-.1, .27, -.05), .065, .02, { phap: [.3, 0, 1], cong: .02 }), la(at(-.06, .11, .055), at(-.01, .15, .1), .02, .014, { phap: [0, 1, 0] }), la(at(-.05, .11, .06), at(-.1, .14, .09), .02, .014, { phap: [0, 1, 0] })], { o: .022, k: .01, sai: .0036 }); m.mieng(kh, 'la2', [la(at(.06, .0, -.04), at(.13, .25, -.07), .065, .02, { phap: [-.3, 0, 1], cong: .02 }), la(at(-.02, .0, -.09), at(.0, .21, -.15), .06, .02, { phap: [0, .2, 1] })], { o: .022, k: .01, sai: .0036 });
    }
  }
  m.diem = { cao: 1.68, tam: [0, .82, 0], mieng: m.mo.map(v => +v.toFixed(3)), tay: [.17, .74, -.66], beo: .62 };
  await xuat(m);
}
