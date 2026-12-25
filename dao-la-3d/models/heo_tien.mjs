// Hai dáng tiến hoá của Heo Đất: heo1 Heo Vàng (vàng óng, vòng xu, xoáy cá chép đỏ trắng), heo2 Heo Dán Keo (vỡ một mảng lưng, dán băng keo, chột một mắt).
// Theo hình vẽ heo(a, 1) trong gamenow/art2.js và DRAWB.heo trong art3.js. Thân vẫn là quả cầu tròn đều tâm O để lăn được như dáng gốc (src/dien_heo.js), cùng tên khớp.
// node models/heo_tien.mjs [khoá...]   Cách nặn mượn của models/heo.mjs; chép tay chứ không import, vì nạp file đó là nó ghi đè luoi/heo.js.
import { Mo, xuat, cau, que, hop, tru, day, la, tuy, khoet, mtx, nhieu, congQua } from '../tools/nan.mjs';
const { hypot, abs, min, max, atan2, asin, sin, cos, sqrt, PI } = Math, D = PI / 180;
const CHI = process.argv.slice(2), lam = id => !CHI.length || CHI.includes(id);
const TO = 1.1, O = [0, .68, 0], R = .585, KZ = .13, NG = 8; // TO: phóng cả con lúc xuất; NG: khuôn mặt ngửa lên cho máy trên cao thấy
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const em = (a, b, v) => { v = min(1, max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
const cong = (p, q) => p.map((v, i) => v + q[i]), xm = (v, r) => { const m = mtx(r); return [0, 1, 2].map(i => m[i * 3] * v[0] + m[i * 3 + 1] * v[1] + m[i * 3 + 2] * v[2]); };
const xoayTheo = ([a, b, c], g = 0) => [-asin(b) / D, atan2(a, c) / D, g];

// ---- dán lên quả cầu ---- phi: 0 trước mặt, 90 bên trái nó, 180 sau lưng; te: độ cao
const huong = (phi, te) => [sin(phi * D) * cos(te * D), sin(te * D), cos(phi * D) * cos(te * D)];
const mat = (phi, te, e = 0) => huong(phi, te).map((v, i) => O[i] + v * (R + e));
const tq = (X, Y) => { const s = Y / R; return [asin(max(-1, min(1, X / R / sqrt(1 - s * s)))) / D, asin(s) / D]; }; // chỗ nhìn thẳng từ trước (tính từ tâm thân) ra góc
// tấm đất cong theo mặt cầu: f(u, v) là khoảng cách trên mặt phẳng trải ra tại (phi, te), xoay g độ; dày từ bán kính r0 tới r1 (r1 là hàm thì mặt lồi lõm)
function dan(phi, te, g, f, r0, r1, rad, k = .012) {
  const c = huong(phi, te), s = [cos(phi * D), 0, -sin(phi * D)], t = [c[1] * s[2] - c[2] * s[1], c[2] * s[0] - c[0] * s[2], c[0] * s[1] - c[1] * s[0]], cg = cos(g * D), sg = sin(g * D), ham = typeof r1 === 'function', rm = ham ? R + .05 : r1;
  const A = [0, 1, 2].map(i => O[i] + c[i] * rm), B = [0, 1, 2].map(i => O[i] + c[i] * max(r0, .2)), e = rad + .02;
  return tuy((x, y, z) => { x -= O[0]; y -= O[1]; z -= O[2]; const r = hypot(x, y, z) || 1e-6, a = (x * s[0] + y * s[1] + z * s[2]) / r, b = (x * t[0] + y * t[1] + z * t[2]) / r, q = (x * c[0] + y * c[1] + z * c[2]) / r, h = hypot(a, b), w = h < 1e-6 ? R : atan2(h, q) * R / h, u0 = a * w, v0 = b * w, u = u0 * cg + v0 * sg, v = v0 * cg - u0 * sg; return smax(f(u, v), max(r - (ham ? r1(u, v) : r1), r0 - r), k); }, [0, 1, 2].map(i => min(A[i], B[i]) - e), [0, 1, 2].map(i => max(A[i], B[i]) + e));
}
// các hình phẳng
const tron = (x, y, r) => (u, v) => hypot(u - x, v - y) - r;
const gop = (k, ...fs) => (u, v) => { let d = 1e9; for (const f of fs) d = d > 1e8 ? f(u, v) : k ? smin(d, f(u, v), k) : min(d, f(u, v)); return d; };
const giao = (a, b) => (u, v) => max(a(u, v), b(u, v)), no = (f, e) => (u, v) => f(u, v) - e;
const daGiac = P => (u, v) => { let d = 1e9, s = 1; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, ay] = P[i], [bx, by] = P[j], ex = bx - ax, ey = by - ay, wx = u - ax, wy = v - ay, t = max(0, min(1, (wx * ex + wy * ey) / (ex * ex + ey * ey))); d = min(d, (wx - ex * t) ** 2 + (wy - ey * t) ** 2); const c1 = v >= ay, c2 = v < by, c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s; } return s * sqrt(d); };
const conLuon = P => { const S = P.slice(1).map((q, i) => [P[i], q]); return (u, v) => { let d = 1e9; for (const [a, b] of S) { const ex = b[0] - a[0], ey = b[1] - a[1], wx = u - a[0], wy = v - a[1], t = max(0, min(1, (wx * ex + wy * ey) / (ex * ex + ey * ey))); d = min(d, hypot(wx - ex * t, wy - ey * t) - a[2] - (b[2] - a[2]) * t); } return d; }; };
// khối tự do đặt tại p, xoay r; f nhận toạ độ cục bộ
const cuc = (p, r, f, rad) => { const m = mtx(r); return tuy((x, y, z) => { x -= p[0]; y -= p[1]; z -= p[2]; return f(m[0] * x + m[3] * y + m[6] * z, m[1] * x + m[4] * y + m[7] * z, m[2] * x + m[5] * y + m[8] * z); }, p.map(v => v - rad), p.map(v => v + rad)); };
// ngả một khối quanh tâm c (độ, trục x): khuôn mặt ngửa lên, mảnh sành kênh đi
const nghieng = (p, truc, g, c = O) => { const [a, b, q] = truc, C = cos(g * D), S = sin(g * D), T = 1 - C, m = [T * a * a + C, T * a * b - S * q, T * a * q + S * b, T * a * b + S * q, T * b * b + C, T * b * q - S * a, T * a * q - S * b, T * b * q + S * a, T * q * q + C]; const lo = [9, 9, 9], hi = [-9, -9, -9]; for (let i = 0; i < 8; i++) { const v = [0, 1, 2].map(j => (i >> j & 1 ? p.hi[j] : p.lo[j]) - c[j]); for (let j = 0; j < 3; j++) { const w = m[j * 3] * v[0] + m[j * 3 + 1] * v[1] + m[j * 3 + 2] * v[2] + c[j]; lo[j] = min(lo[j], w); hi[j] = max(hi[j], w); } } return { ...p, lo, hi, d: (x, y, z) => { x -= c[0]; y -= c[1]; z -= c[2]; return p.d(m[0] * x + m[3] * y + m[6] * z + c[0], m[1] * x + m[4] * y + m[7] * z + c[1], m[2] * x + m[5] * y + m[8] * z + c[2]); } }; };
const NGUA = p => Array.isArray(p) ? p.map(NGUA) : nghieng(p, [1, 0, 0], -NG), nguaDiem = v => { const y = v[1] - O[1], z = v[2], c = cos(NG * D), s = sin(NG * D); return [v[0], O[1] + y * c + z * s, z * c - y * s].map(t => +t.toFixed(4)); };
const xoayCau = p => { const v = p.map((k, i) => k - O[i]), l = hypot(...v); return xoayTheo(v.map(k => k / l)); };

// da nửa trước trượt theo đầu, vùng quanh khe tiền thì đứng yên với thân (như dáng gốc); miếng nào dán trên da cũng trộn y hệt nên không hở
const BAM = { khop2: 'dau', tron: (x, y, z) => em(-.26, .06, z) * (y > O[1] ? em(.2, .36, hypot(x, z - KZ)) : 1) };

function khung(id, mau, XU) {
  const m = new Mo(id, { mau: { den: '#2a1a22', trang: '#ffffff', xu: '#eeb83e', xu2: '#ffe384', ...mau }, non: .003, bong: .5, sai: .004 }), M0 = nguaDiem([0, .787, .535]);
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', O).khop('dau', 'than', O).khop('mat', 'dau', M0).khop('nham', 'dau', M0).khop('xu', 'than', XU).khop('duoi', 'than', [0, .72, -.56]).khop('taiT', 'dau', [.33, .98, .08]).khop('taiP', 'dau', [-.33, .98, .08]);
  m.khop('tayT', 'goc', [.27, .26, .2]).khop('tayP', 'goc', [-.27, .26, .2]).khop('chanT', 'goc', [.27, .26, -.23]).khop('chanP', 'goc', [-.27, .26, -.23]);
  return m;
}
const CHAN = [['tayT', .275, .22], ['tayP', -.275, .22], ['chanT', .275, -.25], ['chanP', -.275, -.25]];
const DUOI = (() => { const P = []; for (let i = 0; i <= 15; i++) { const t = i / 15, a = t * 600 * D, q = .078 * min(1, t * 4) * (1 - .25 * t); P.push([-sin(a) * q, .735 - cos(a) * q * 1.05 + .02 * t, -.55 - .26 * t]); } return P; })();
// đồng xu lỗ vuông, không chữ: c tâm, r bán kính, x xoay; K số cạnh (chia hết cho 8); lung: có vẽ mặt sau không
function dongXu(m, kh, c, r, x, K = 16, lung = 1) {
  const l = r * .25, l2 = r * .44, d = max(.017, r * .11), b = d + .009, w = 1 / sqrt(2), G = Array.from({ length: K }, (_, i) => i / K * 2 * PI), vuong = a => 1 / max(abs(cos(a)), abs(sin(a)));
  // mỗi hàng: [cỡ, z, hướng ra ngoài, hướng z, vuông?]
  const dai = (mau, hs, o) => { const H = [], N = []; for (const [q, z, nr, nz, sq] of hs) { H.push(G.map(a => { const k = sq ? q * min(vuong(a), 1.36) : q; return cong(c, xm([cos(a) * k, sin(a) * k, z], x)); })); N.push(G.map(a => { let n = [cos(a), sin(a)]; if (sq) { const u = abs(n[0]), v = abs(n[1]); n = abs(u - v) < .01 ? [Math.sign(n[0]) * w, Math.sign(n[1]) * w] : u > v ? [Math.sign(n[0]), 0] : [0, Math.sign(n[1])]; } return chuan(xm([n[0] * nr, n[1] * nr, nz], x)); })); } them(m, kh, mau, H, N, { kin: 1, bong: .75, ...o }); };
  dai('xu', [[l2 * .97, d, 0, 1, 1], [r * .84, d, 0, 1]]); if (lung) dai('xu', [[l2 * .97, -d, 0, -1, 1], [r * .84, -d, 0, -1]]);
  const vien = [[r * .8, d - .002, -.75, .66], [r * .9, b, 0, 1], [r, 0, 1, 0]], khung = [[l2, d - .002, .75, .66, 1], [(l + l2) / 2, b, 0, 1, 1], [l, d * .4, -1, .1, 1]], lat = h => h.slice().reverse().map(([a, z, p, q, s]) => [a, -z, p, -q, s]);
  dai('xu2', lung ? [...vien, ...lat(vien).slice(1)] : [...vien, [r * .97, -d, 1, 0]]); dai('xu2', lung ? [...khung, ...lat(khung)] : [...khung, [l, -d, -1, 0, 1]]);
}
// băng keo: khung (tâm c, dọc x, ngang y) trên quả cầu; w, h nửa dài nửa rộng; hai đầu xé khía, nhăn vài nếp, một góc bong; nang: kê cao thêm; day_: đóng mặt dưới (khi bắc qua chỗ hở)
// vết nứt: dải mảnh gãy khúc chạy trên mặt cầu, giữa gồ lên một chút. P: [[phi, te]...]
function nut(m, mau, P, r = .013, kh = 'than') {
  const Q = []; P.forEach(([a, b], i) => { const p = huong(a, b); if (i) { const q = huong(...P[i - 1]); for (const t of [.1, .37, .63, .9]) Q.push(q.map((v, j) => v + (p[j] - v) * t)); } if (!i || i === P.length - 1) Q.push(p); }); const C = Q.map(chuan), L = C.length - 1;
  const H = [], N = []; C.forEach((c, i) => { const t = chuan(C[min(L, i + 1)].map((v, j) => v - C[max(0, i - 1)][j])), y = chuan(cheo(c, t)), w = r * (i === 0 || i === L ? .25 : 1 + .35 * sin(i * 2.4)); H.push([-1, -.45, .45, 1].map(q => O.map((o, j) => o + c[j] * (R + (abs(q) < 1 ? .0095 : -.006)) + y[j] * w * q))); N.push([-1, -.45, .45, 1].map(q => chuan(c.map((v, j) => v + y[j] * q)))); });
  them(m, kh, mau, H, N, { bong: .2, ...BAM });
}
const khungTai = (phi, te, g) => { const c = huong(phi, te), s = [cos(phi * D), 0, -sin(phi * D)], t = cheo(c, s), a = cos(g * D), b = sin(g * D); return [c, s.map((v, i) => v * a + t[i] * b), t.map((v, i) => v * a - s[i] * b)]; };
const khungNoi = (A, B) => { const c = chuan(A.map((v, i) => v + B[i])), y = chuan(cheo(c, B.map((v, i) => v - A[i]))); return [c, cheo(y, c), y]; };
function bang(m, [c, x, y], w, h, n, { nang = 0, day_ = 0, mau = 'keo', kh = 'than' } = {}) {
  const tai = (u, v, r) => { const l = hypot(u, v), a = l / R, k = l < 1e-6 ? 0 : sin(a) / l; return O.map((o, i) => o + r * (c[i] * cos(a) + (x[i] * u + y[i] * v) * k)); }, ph = i => nhieu(n * 3.7 + i, n, .5);
  const NEP = [-.55, .08, .6].map((t, i) => [t + ph(i) * .12, ph(i + 5) * .7, .75 + ph(i + 9) * .4]), cao = (u, v) => { let e = .016; for (const [t, k, b] of NEP) { const q = (u - t * w - v * k) / .016; e += b * .017 * Math.exp(-q * q); } return R + nang + e + .035 * em(.72, 1.1, (n % 2 ? u : -u) / w * .8 + v / h * .32); };
  const U = [-1, -.97]; for (const [t] of NEP) U.push(t - .085, t, t + .085); U.push(-.24, .34, .97, 1); U.sort((a, b) => a - b); const V_ = [[-1, 0], [-.96, 1], [-.35, 1], [.35, 1], [.96, 1], [1, 0]], H = [], N = [];
  U.forEach((t, i) => { const dau = i === 0 || i === U.length - 1, hg = [], nn = []; for (const [q, tren] of V_) { const v = q * h * (1 + .05 * sin(t * 9 + n * 2)), W = w - .034 * (1 - abs(q)), u = t * W + (dau ? 0 : v * NEP.reduce((s, e) => { const g = Math.exp(-(((t - e[0]) / .1) ** 2)); return s + e[1] * g; }, 0));
    const top = cao(u, v), e = .004, r = tren && !dau ? top : day_ ? R + nang - .024 : R - .02 + min(nang, 0); hg.push(tai(u, v, r)); const up = chuan(tai(u, v, 1).map((k, j) => k - O[j])), gu = (cao(u + e, v) - cao(u - e, v)) / (2 * e), gv = (cao(u, v + e) - cao(u, v - e)) / (2 * e); let no_ = up.map((k, j) => k - x[j] * gu - y[j] * gv); if (abs(q) > .9) no_ = no_.map((k, j) => k * (tren ? 1 : .35) + y[j] * Math.sign(q) * .7); if (i < 2 || i > U.length - 3) no_ = no_.map((k, j) => k * (dau ? .35 : 1) + x[j] * Math.sign(t) * .6); nn.push(chuan(no_)); } H.push(hg); N.push(nn); });
  const o = { bong: .5 }; them(m, kh, mau, H, N, o); // dán cứng theo đầu hoặc thân cho khỏi giãn, da cứ trượt ở dưới
  if (day_) them(m, kh, mau, U.map(t => [-1, 1].map(q => tai(t * w, q * h, R + nang - .024))), U.map(() => [0, 1].map(() => c.map(v => -v))), o);
}
// mõm và lỗ mũi. w, h: nửa rộng, nửa cao; lx: hai lỗ cách giữa bao nhiêu; lr: cỡ lỗ
function mom(m, mau, mauLo, w, h, lx, lr) {
  const C = [0, .592, .565], bo = .058, dz = .13, mui = tuy((x, y, z) => { x -= C[0]; y -= C[1]; z -= C[2]; const k0 = hypot(x / w, y / h), k1 = hypot(x / (w * w), y / (h * h)), e = (k1 < 1e-6 ? -h : k0 * (k0 - 1) / k1) + bo, q = abs(z + .02 * (x * x / (w * w))) - dz + bo; return (min(max(e, q), 0) + hypot(max(e, 0), max(q, 0)) - bo) * .9; }, [-w, C[1] - h, C[2] - dz - .02], [w, C[1] + h, C[2] + dz]);
  const lo = (k, z, d) => [1, -1].map(s => cau([lx * s, .602, z], [lr[0] * k, lr[1] * k, d], { xoay: [0, 0, -8 * s] }));
  m.mieng('dau', mau, NGUA([mui, ...lo(1, .705, .05).map(khoet)]), { o: .028, k: .03, sai: .0036, non: .002 }); m.mieng('dau', mauLo, NGUA(lo(1.15, .652, .03)), { o: .021, k: 0, non: 0, vet: 0, bong: .3 });
}
// một con mắt cau có: lòng trắng, tròng đen, mí sụp xuống phía mũi, nét mí. s: 1 là mắt trái nó; X, Y: chỗ mắt nhìn từ trước; mi: [cao mép ngoài, cao mép trong]
function mat1(m, s, X, Y, E, { da, trong, mi, tr, lech = 0 }) {
  const p = mat(...tq(X * s, Y), .002), r = xoayCau(p); r[0] *= .6; const el = (e = 0) => (u, v, w) => { const a = E[0] + e, b = E[1] + e, c = E[2] + e, k0 = hypot(u / a, v / b, w / c), k1 = hypot(u / (a * a), v / (b * b), w / (c * c)); return k1 < 1e-6 ? -c : k0 * (k0 - 1) / k1; };
  const q = f => NGUA(cuc(p, r, f, max(...E) + .03)), nep = u => mi[1] + (mi[0] - mi[1]) * (u * s / E[0] * .5 + .5), sau = .012, TX = -s * lech, TY = tr[1];
  const len = (u, v, e) => { const w = (E[2] + e) * sqrt(max(0, 1 - (u / (E[0] + e)) ** 2 - (v / (E[1] + e)) ** 2)); return nguaDiem(cong(p, xm([u, v, w], r))); };
  m.mieng('mat', trong, [q((u, v, w) => max(el()(u, v, w), -sau - w, v - nep(u) - .03))], { o: .021, k: 0, bong: .85, vet: 0, non: 0, sai: .003 });
  m.mieng('mat', 'den', [q((u, v, w) => smax(max(el(.007)(u, v, w), -w, v - nep(u) - .012), hypot((u - TX) / tr[0], (v - TY) / tr[0]) * tr[0] - tr[0], .01))], { o: .0165, k: 0, bong: .95, vet: 0, non: 0, sai: .0026 });
  m.mieng('mat', 'trang', [q((u, v, w) => smax(max(el(.013)(u, v, w), -w), hypot(u - TX + .02, v - TY - tr[0] * .32) - tr[0] * .3, .008))], { o: .0125, k: 0, bong: .95, vet: 0, non: 0, sang: .25, sai: .002 });
  m.mieng('mat', da, [q((u, v, w) => smax(max(el(.013)(u, v, w), -sau - w), max(nep(u) - v, v - nep(u) - .052 - .02 * cos(u / E[0] * 1.5)) * .95, .02))], { o: .021, k: 0, sai: .0034, non: .001 });
  m.mieng('mat', 'den', [day([-1.12, -.55, 0, .55, 1.12].map(t => { const u = t * E[0]; return t * t > 1 ? nguaDiem(cong(p, xm([u, nep(u) + .004, .012], r))) : len(u, nep(u) + .002, .013); }), [.014, .02, .021, .02, .014], { n: 3 })], { o: .0165, k: 0, non: 0, vet: 0, bong: .5, sai: .0032 });
  // mắt khép: mí che mắt đã bóp dẹt, một nét cong cụp xuống
  const N = [E[0] + .008, .062, E[2] + .012], Yn = .787 - (O[1] + Y); const pn = cong(p, [0, Yn, 0]);
  m.mieng('nham', da, [NGUA(cau(pn, N, { xoay: r }))], { o: .026, k: 0, sai: .0034, non: .001 });
  m.mieng('nham', 'den', [day([-1.05, -.55, 0, .55, 1.05].map(t => { const u = t * N[0] * .84, v = -.012 - .024 * (1 - t * t) + .012 * t * s; return nguaDiem(cong(pn, xm([u, v, N[2] * sqrt(max(0, 1 - (u / N[0]) ** 2 - (v / N[1]) ** 2)) + .003], r))); }), [.011, .017, .019, .017, .011], { n: 3 })], { o: .0155, vet: 0, non: 0, k: 0, sai: .003 });
}
// miệng cười há: con lươn mập giữa, hai khoé tròn; khoét vào da rồi lót màu tối
const CUOI = [-26.5, conLuon(congQua([[-.175, .062, .022], [-.1, -.03, .04], [0, -.068, .05], [.1, -.03, .04], [.175, .062, .022]], 3))];
// ---- miếng dựng lưới thẳng, cho thứ mỏng và sắc cạnh: đồng xu, băng keo ---- m.them: H các hàng điểm, N hướng, kin: mỗi hàng khép vòng
const chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); }, cheo = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], cham = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], mauSo = t => { const n = parseInt(t.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const them = (m, khop, mau, H, N, o = {}) => (m.them ||= []).push({ khop, mau, H, N, o });
function dapThem(m, V, T) {
  for (const { khop, mau, H, N, o } of m.them || []) {
    const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), k2 = o.khop2 ? m.ix(o.khop2) : kh, b = V.length, L = H.length, K = H[0].length;
    H.forEach((hg, i) => hg.forEach((q, k) => { const h = N[i][k]; let oc = 0; for (const [d, w] of [[.025, 1], [.06, .8], [.12, .6], [.22, .42], [.36, .28]]) { const p = q.map((v, j) => v + h[j] * d); oc += min(1, max(0, (d - min(m.chung(...p), p[1] + .01)) / d)) * w; } V.push([...q, ...h, ...c, max(.16, 1 - oc / 3.1 * 1.2), o.bong ?? .5, 0, kh, k2, o.khop2 ? o.tron(...q) : 0, o.vet || 0]); }));
    const ba = (i, j, k) => { const p = V[i], q = V[j], r = V[k], n = cheo([0, 1, 2].map(t => q[t] - p[t]), [0, 1, 2].map(t => r[t] - p[t])); if (hypot(...n) < 1e-9) return; T.push(...(cham(n, [3, 4, 5].map(t => p[t] + q[t] + r[t])) < 0 ? [i, k, j] : [i, j, k])); };
    for (let i = 0; i < L - 1; i++) for (let k = 0; k < (o.kin ? K : K - 1); k++) { const k1 = (k + 1) % K, A = b + i * K + k, B = b + i * K + k1; ba(A, B, A + K); ba(B, B + K, A + K); }
  }
}
// xuất: tối ở khe không tính mắt nhắm lên mắt mở và ngược lại, xu rời thân thì vẫn tính; rồi phóng to cả con
async function ra(m, diem) {
  const het = m.mieng_, nhom = p => { const t = m.xuong_[p.kh].ten; return t === 'mat' || t === 'nham' ? t : 'khac'; }, KY = { mat: 'nham', nham: 'mat', khac: 'nham' }, goc = m.chung; let nay = 'khac';
  const nh = het.map(nhom), ds = Object.fromEntries(Object.entries(KY).map(([k, bo]) => [k, het.filter((_, i) => nh[i] !== bo)])); het.forEach((p, i) => { const c = p.c; Object.defineProperty(p, 'c', { get() { nay = nh[i]; return c; } }); });
  m.chung = function (x, y, z) { this.mieng_ = ds[nay]; const d = goc.call(this, x, y, z); this.mieng_ = het; return d; };
  const goi = m.goi, t = v => +(v * TO).toFixed(4); m.goi = function (V, T, dem) { const t0 = T.length; nay = 'khac'; dapThem(m, V, T); dem.push([-1, (T.length - t0) / 3]); for (const v of V) for (let i = 0; i < 3; i++) v[i] *= TO; this.xuong_.forEach(x => { x.at = x.at.map(t); }); return goi.call(this, V, T, dem); };
  if (process.env.DEM) { const nu = m.nuong; m.nuong = async function () { const g = await nu.call(this), k = het.map(p => this.xuong_[p.kh].ten); console.log(g.dem.map(([i, n]) => `${i} ${k[i] || 'lưới thẳng'}: ${n}`).join(', ')); return g; }; }
  m.diem = Object.fromEntries(Object.entries(diem).map(([k, v]) => [k, Array.isArray(v) ? v.map(t) : t(v)])); await xuat(m);
}

// hình trên nóc nhìn từ trên xuống: u là x, v là -z (sau lưng ở phía trên), đo dọc mặt cầu
const noc = (f, r0, r1, rad, k) => dan(0, 90, 0, f, r0, r1, rad, k), huongNoc = (u, v) => { const l = hypot(u, v), a = l / R, k = l < 1e-6 ? 0 : sin(a) / l; return [u * k, cos(a), -v * k]; };
const oTron = (x, y, a, b, bo) => (u, v) => { const p = abs(u - x) - a + bo, q = abs(v - y) - b + bo; return hypot(max(p, 0), max(q, 0)) + min(max(p, q), 0) - bo; };
const mieng = (r0, r1, e = 0) => NGUA(dan(0, CUOI[0], 0, e ? no(CUOI[1], e) : CUOI[1], r0, r1, .24));
function chan4(m, da, de, { r, cho = 0, cao, hd = 0 }) { for (const [t, x, z] of CHAN) { const s = x > 0 ? 1 : -1, X = x + cho * s, Z = z * (1 + cho * 1.6); m.mieng(t, da, [que([X, .13, Z], [x * .94, .32, z * .9], r, r - .006), khoet(hop([X, hd - .13, Z], [.35, .13, .35], .01))], { o: .042, sai: .006, bong: m.bongDa }); m.mieng(t, de, [tru([X, cao / 2 + .01, Z], r - .012, cao / 2 - .008, .018, { r2: r - .008 }), khoet({ ...que([X, -.03, Z + r + .016], [X, cao, Z + r + .016], .021), k: .015 })], { o: .03, sai: .0046 }); } }

// ===== Heo Vàng =====
async function heoVang() {
  const XU = [0, 1.39, KZ], m = khung('heo1', { vang: '#fdbb30', dam: '#cf8a1c', nhat: '#ffd669', do: '#d23a2e', kem: '#fff6df', hong: '#ee7a63', khe: '#3a1518', mieng: '#6d1a1c', nau: '#7a4012', xu2: '#ffe384' }, XU), VANG = { bong: .85 }; m.bongDa = .85;
  // thân; khe tiền dài cho ba đồng, có gờ nổi viền quanh nên nhìn từ trên là thấy
  const KH = oTron(0, -KZ, .345, .084, .05);
  m.mieng('than', 'vang', [cau(O, R), khoet({ ...noc(KH, .3, R + .06, .37), k: .014 }), khoet({ ...mieng(R - .05, R + .06), k: .014 })], { o: .03, sai: .0056, non: .0025, ...VANG, ...BAM });
  m.mieng('than', 'khe', [noc(no(KH, .03), R - .14, R - .075, .42)], { o: .036, non: 0, bong: .15, vet: 0, sai: .005 });
  m.mieng('than', 'dam', [noc((u, v) => abs(KH(u, v) - .022) - .022, R - .03, R + .022, .42, .03)], { o: .0225, non: 0, k: 0, sai: .0064, ...VANG });
  m.mieng('dau', 'mieng', [mieng(R - .1, R - .04, .02)], { o: .03, non: 0, vet: 0, bong: .3, sai: .005 });
  // ba đồng xu xoè như nan quạt, dính nhau nên lắc là lắc cả chùm
  dongXu(m, 'xu', [0, 1.4, KZ], .18, [0, 0, 0], 24); dongXu(m, 'xu', [.24, 1.277, KZ - .036], .15, [0, 0, -24]); dongXu(m, 'xu', [-.24, 1.277, KZ + .036], .15, [0, 0, 20]);
  // băng đô đỏ, hạt vàng
  m.mieng('dau', 'do', [dan(0, 47, 0, (u, v) => { const q = hypot(u, v + .42), a = atan2(u, v + .42); return max(abs(q - .42) - .056 * (1 - .25 * (a / .82) ** 2), (abs(a) - .82) * .42); }, R - .03, R + .024, .36, .02)], { o: .027, sai: .0044 });
  m.mieng('dau', 'nhat', [cau(mat(0, 47, .022), [.064, .064, .036], { xoay: xoayTheo(huong(0, 47)) })], { o: .022, non: 0, bong: .9, vet: 0, sai: .0036 });
  // mắt, mõm
  for (const s of [1, -1]) mat1(m, s, .197, .105, [.104, .104, .046], { da: 'vang', trong: 'kem', mi: [.064, .012], tr: [.056, -.012], lech: .014 });
  mom(m, 'nhat', 'nau', .232, .16, .09, [.038, .056]);
  // tai to cụp ra ngoài, lót hồng
  for (const [s, S] of [[1, 'T'], [-1, 'P']]) {
    const q = v => [v[0] * s, v[1], v[2]], N = q([-.16, .16, 1]);
    m.mieng('tai' + S, 'vang', [la(q([.27, .93, .1]), q([.72, 1.235, .17]), .195, .054, { phap: N, cong: -.035 }), cau(q([.38, 1.01, .09]), [.12, .165, .08], { xoay: [0, 0, -40 * s] })], { o: .034, k: .05, sai: .0052, ...VANG }); m.mieng('tai' + S, 'hong', [la(q([.385, 1.01, .178]), q([.665, 1.198, .2]), .12, .026, { phap: N, cong: -.022 })], { o: .025, sai: .004 });
  }
  // xoáy âm dương hai bên hông
  const Q = .18, trangF = (u, v) => max(hypot(u, v) - Q, min(max(u, -(hypot(u, v + Q / 2) - Q / 2)), hypot(u, v - Q / 2) - Q / 2));
  for (const s of [1, -1]) {
    const a = 74 * s, b = -9, g = -14 * s, AD = (mau, f, e, q, o) => m.mieng('than', mau, [dan(a, b, g, f, R - .03, R + e, q)], { k: 0, sai: .0036, ...o, ...BAM });
    AD('do', tron(0, 0, Q), .018, Q, { o: .03, sai: .005 }); AD('kem', trangF, .031, Q, { o: .021 }); AD('do', tron(0, Q / 2, .031), .044, .04, { o: .0185, non: 0, vet: 0 }); AD('kem', tron(0, -Q / 2, .031), .034, .04, { o: .0185, non: 0, vet: 0 });
  }
  // sau lưng: đôi cá chép trắng đỏ bơi ngược nhau, con nào cũng uốn mình, đuôi xoè
  const ca = k => {
    const X = ([x, y, ...r]) => [x * k, y * k, ...r], S = [[-.085, .27, .05], [-.12, .2, .078], [-.155, .09, .086], [-.135, -.03, .068], [-.1, -.125, .04], [-.125, -.2, .02]], T = congQua(S, 3).map(X), qt = (P, r) => conLuon(congQua(P, 3).map(([x, y], i, a) => { const t = i / (a.length - 1); return X([x, y, r * (.45 + .9 * sin(PI * min(1, t * 1.15 + .08))) * (1 - .55 * t)]); }));
    const vay = gop(0, qt([[-.12, -.185], [-.18, -.235], [-.285, -.265]], .036), qt([[-.125, -.185], [-.125, -.255], [-.17, -.345]], .036), qt([[-.2, .13], [-.262, .1], [-.3, .035]], .03), qt([[-.09, .12], [-.04, .085], [-.03, .02]], .026));
    return { than: conLuon(T), vay, dom: gop(.02, tron(-.125 * k, .175 * k, .05), tron(-.185 * k, .07 * k, .052), tron(-.105 * k, -.03 * k, .044)), mat: gop(0, tron(-.05 * k, .247 * k, .019), tron(-.145 * k, .262 * k, .019)) };
  };
  const ld = (f, e, k = .014) => dan(180, 42, 0, f, R - .03, typeof e === 'function' ? e : R + e, .37, k), c1 = ca(1), c2 = ca(-1), CA = (mau, f, e, o) => m.mieng('than', mau, [ld(f, e, o.kk)], { k: 0, sai: .0046, non: 0, ...o, ...BAM });
  const day2 = t => (u, v) => R + .019 + .012 * em(.012, -.004, t(u, v)); /* vây mỏng hơn mình */ CA('kem', gop(0, c1.than, c2.vay), day2(c1.than), { o: .0225 }); CA('do', gop(0, c2.than, c1.vay), day2(c2.than), { o: .0225 }); CA('do', giao(no(c1.than, -.004), c1.dom), .041, { o: .02, kk: .01 }); CA('kem', giao(no(c2.than, -.004), c2.dom), .041, { o: .02, kk: .01 }); CA('den', gop(0, c1.mat, c2.mat), .04, { o: .0175, kk: .008, vet: 0, bong: .8 });
  // vòng cổ: dây đỏ, ba đồng xu treo dưới cằm
  const DC = [-50, -40, -22, 0, 22, 40, 50].map(a => mat(a, -40 + 14 * (abs(a) / 50) ** 2, .012)); m.mieng('dau', 'do', [day(DC, DC.map((_, i) => i === 0 || i === 6 ? .027 : .032), { n: 3 })], { o: .026, sai: .0046 });
  for (const [a, b, e, r, g] of [[0, -40, .05, .108, 0], [26, -35, .044, .08, 14], [-26, -35, .044, .08, -14]]) dongXu(m, 'dau', mat(a, b, e), r, xoayTheo(huong(a, b), g), 16, 0);
  // vết nứt cũ
  nut(m, 'nau', [[45, 34], [38, 26], [49, 20], [42, 11]], .018);
  chan4(m, 'vang', 'do', { r: .138, cao: .115, hd: .06 });
  m.mieng('duoi', 'vang', [day(DUOI, DUOI.map((_, i) => .052 - .02 * i / 15), { n: 2 })], { o: .032, sai: .0066, ...VANG });
  await ra(m, { cao: 1.57, tam: O, mieng: nguaDiem([0, .592, .7]), tay: [.275, .05, .36], beo: .43 });
}

// ===== Heo Dán Keo =====
async function heoKeo() {
  const XU = [0, 1.33, .06], m = khung('heo2', { da: '#f59a8b', dam: '#b9543f', nhat: '#fcc0ae', keo: '#f7efd6', keo2: '#e0cf9c', kem: '#fffaf0', khe: '#3b1a20', toi: '#2a1016', mieng: '#3b1a20' }, XU);
  // ---- khe tiền toác thành lỗ vỡ: từ trán trên con mắt chột, qua nóc, xuống lưng bên trái ----
  const VO = daGiac([[.28, -.41], [.2, -.2], [.1, -.17], [.05, -.06], [-.08, -.03], [-.04, .1], [-.17, .16], [-.08, .26], [-.1, .4], [.04, .37], [.12, .47], [.19, .36], [.31, .38], [.29, .24], [.4, .17], [.31, .05], [.38, -.04], [.28, -.13], [.34, -.27]]), HO = gop(0, VO, oTron(-.12, -KZ, .23, .062, .035)), S_ = .54;
  m.mieng('than', 'da', [cau(O, R), khoet({ ...noc(HO, .2, R + .08, S_, .004), k: .008 }), khoet({ ...mieng(R - .05, R + .06), k: .014 }), ...MANH.map(M => khoet({ ...dan(M.phi, M.te, M.g, no(daGiac(M.P), .012), R - .045, R + .06, .2, .004), k: .006 }))], { o: .03, sai: .0062, ...BAM });
  m.mieng('than', 'dam', [noc(no(VO, .02), R - .066, R - .009, S_, .006), khoet({ ...noc(no(HO, -.02), .2, R + .1, S_, .004), k: .006 })], { o: .026, k: 0, non: 0, sai: .0062, bong: .2, ...BAM }); // bề dày lớp sành
  m.mieng('than', 'toi', [noc(no(HO, .03), R - .27, R - .06, S_, .01), khoet({ ...noc(no(VO, .01), R - .2, R + .1, S_, .09), k: .02 })], { o: .038, non: 0, bong: .08, vet: 0, sai: .011, ...BAM }); // lòng rỗng tối
  m.mieng('dau', 'mieng', [mieng(R - .1, R - .04, .02)], { o: .03, non: 0, vet: 0, bong: .3, sai: .005 });
  m.mieng('dau', 'kem', [1, -1].map(s => NGUA(dan(0, CUOI[0], 0, daGiac([[.05 * s, -.005], [.135 * s, .03], [.095 * s, -.085]]), R - .05, R + .014, .16))), { o: .019, k: 0, non: 0, vet: 0, bong: .7, sai: .003 });
  // ---- mảnh sành dán lại bị kênh ----
  for (const { phi, te, g, P, truc, ng } of MANH) { const f = daGiac(P); m.mieng('than', 'khe', [dan(phi, te, g, no(f, .024), R - .08, R - .037, .2, .004)], { o: .034, k: 0, non: 0, vet: 0, bong: .15, sai: .005, ...BAM }); m.mieng('than', 'da', [nghieng(dan(phi, te, g, no(f, -.006), R - .05, R + .012, .2, .014), xm(truc, xoayTheo(huong(phi, te))), ng, mat(phi, te))], { o: .026, k: 0, sai: .004, ...BAM }); }
  // vết nứt chạy ra từ chỗ vỡ
  for (const P of [[[112, 52], [98, 42], [110, 31], [98, 18], [106, 6]], [[172, 50], [162, 40], [173, 28], [160, 18], [164, 8]], [[162, 40], [148, 33], [150, 24]], [[-62, 62], [-78, 50], [-66, 38], [-79, 27], [-73, 16]]]) nut(m, 'khe', P);
  // ---- băng keo ----
  const DAU = { kh: 'dau' }; bang(m, khungTai(35, 42, -34), .23, .062, 1, DAU); bang(m, khungTai(35, 42, 50), .205, .062, 2, { ...DAU, nang: .017 });
  bang(m, khungTai(-40, 33, 28), .19, .058, 3, DAU); bang(m, khungTai(47, -12, -52), .19, .058, 5, DAU); bang(m, khungTai(-50, -16, -24), .18, .058, 4, DAU);
  bang(m, khungNoi(huongNoc(-.2, .34), huongNoc(.4, .27)), .325, .058, 6, { day_: 1, nang: .004 }); // bắc ngang lỗ vỡ
  bang(m, khungTai(-122, 8, -38), .225, .06, 7); bang(m, khungTai(-122, 8, 48), .2, .06, 8, { nang: .02, mau: 'keo2' }); bang(m, khungTai(-160, 32, 68), .19, .057, 9, { nang: .012 }); bang(m, khungTai(101, 20, 12), .175, .056, 11);
  // ---- mặt: một mắt lườm, mắt kia dán chéo chữ thập ----
  mat1(m, -1, .215, .107, [.106, .104, .046], { da: 'da', trong: 'kem', mi: [.068, .016], tr: [.052, -.01], lech: .014 });
  m.mieng('dau', 'den', [[-1, 1], [1, 1]].map(([a, b]) => NGUA(day([-1, 0, 1].map(t => mat(...tq(.19 + t * a * .066, .09 + t * b * .06), .008)), [.022, .026, .022], { n: 3 }))), { o: .0205, k: .01, non: 0, vet: 0, bong: .5, sai: .004 });
  mom(m, 'nhat', 'khe', .2, .142, .076, [.036, .052]);
  // ---- tai nhọn dựng đứng, tai trái sứt một miếng ----
  for (const [s, S] of [[1, 'T'], [-1, 'P']]) {
    const q = v => [v[0] * s, v[1], v[2]], N = q([.22, -.12, 1]), sut = khoet({ ...cau([.655, 1.3, .03], .078), k: .012 });
    m.mieng('tai' + S, 'da', [la(q([.36, .88, .03]), q([.535, 1.46, .0]), .155, .052, { phap: N, cong: -.03, lech: .2 }), cau(q([.4, 1.0, .02]), [.13, .13, .078], { xoay: [0, 0, -20 * s] }), ...(s > 0 ? [sut] : [])], { o: .034, k: .05, sai: .0052 }); m.mieng('tai' + S, 'dam', [la(q([.425, 1.05, .082]), q([.525, 1.385, .062]), .095, .025, { phap: N, cong: -.02, lech: .15 }), ...(s > 0 ? [sut] : [])], { o: .025, sai: .004 });
  }
  // ---- một đồng ở khe, ba đồng trào ra chỗ vỡ ----
  dongXu(m, 'xu', [-.19, 1.255, .13], .158, [0, 0, 12]); dongXu(m, 'xu', [.12, 1.33, .06], .165, [-6, 28, -14], 24); dongXu(m, 'xu', [.25, 1.225, .145], .125, [-24, 18, -34]); dongXu(m, 'xu', [.19, 1.18, -.12], .155, [-38, 150, 0]);
  // ---- chân choãi, một cổ chân quấn băng; đuôi quấn băng ----
  chan4(m, 'da', 'dam', { r: .134, cho: .035, cao: .058, hd: .03 });
  { const K = 14, c = [-.302, .172, .229], x = [4, 0, 7], hs = [[.13, -.05, .6, -.8], [.156, -.044, 1, -.3], [.153, .004, 1, 0], [.158, .044, 1, .3], [.13, .05, .6, .8]], G = Array.from({ length: K }, (_, i) => i / K * 2 * PI); them(m, 'tayP', 'keo', hs.map(([r, y]) => G.map(a => cong(c, xm([cos(a) * r, y + .01 * sin(a * 2 + 1), sin(a) * r], x)))), hs.map(([, , p, q]) => G.map(a => chuan(xm([cos(a) * p, q, sin(a) * p], x)))), { kin: 1 }); }
  m.mieng('duoi', 'da', [day(DUOI, DUOI.map((_, i) => .052 - .02 * i / 15), { n: 2 })], { o: .029, sai: .0052 });
  m.mieng('duoi', 'keo', [que(DUOI[8], DUOI[10], .051, .049)], { o: .024, non: .001, vet: 0, sai: .004 });
  await ra(m, { cao: 1.47, tam: O, mieng: nguaDiem([0, .592, .7]), tay: [.3, .05, .37], beo: .45 });
}
const MANH = [{ phi: -160, te: 40, g: 0, P: [[-.12, .11], [.03, .14], [.13, .05], [.08, -.1], [-.07, -.13]], truc: [.6, .8, 0], ng: 8 }, { phi: -122, te: 8, g: 10, P: [[-.12, .13], [.1, .15], [.16, -.02], [.02, -.16], [-.14, -.05]], truc: [.8, -.6, 0], ng: -8 }];

if (lam('heo1')) await heoVang();
if (lam('heo2')) await heoKeo();
