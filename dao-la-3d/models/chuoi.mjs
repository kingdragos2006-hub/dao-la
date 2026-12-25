// ===== Bắp Chuối và hai nhánh: chuoi (bắp non đội mo), chuoi1 (Buồng Chuối: bờm hai nải, áo tàu lá rách), chuoi2 (Kem Chuối: que kem dính lạc, băng chảy) =====
// Theo hình vẽ gamenow/art2.js và art3.js chuoi: ô 200 đổi ra 3D bằng x = (X - 100) * S, y = (Y0 - Y) * S. Chạy: node models/chuoi.mjs [khoá...]
import { Mo, xuat, cau, que, hop, tien, day, la, tuy, khoet, chi, congQua, mtx } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, atan2, sqrt } = Math, D = PI / 180;
const INK = '#2a1a22';
const kep = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, em = (a, b, v) => { v = kep((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const smax = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return max(a, b) + h * h * k * .25; };
const cong = (p, q, k = 1) => p.map((v, i) => v + q[i] * k), chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); };
const nhan = (m, [x, y, z]) => [m[0] * x + m[1] * y + m[2] * z, m[3] * x + m[4] * y + m[5] * z, m[6] * x + m[7] * y + m[8] * z];
const xoayTheo = n => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, 0]; // xoay cho +Z cục bộ quay về hướng n
const phi = (x, z) => atan2(x, z) / D, lech = (a, b) => ((a - b + 540) % 360 + 360) % 360 - 180; // góc quanh trục đứng: 0 trước mặt, 90 bên trái nó
// bảng tra mềm [[x, y]...]
const bang = pts => x => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [a, p] = pts[i - 1], [b, q] = pts[i]; return p + (q - p) * em(a, b, x); } return pts[pts.length - 1][1]; };

// ---- khung một dáng: đổi toạ độ hình vẽ, khối tiện theo nửa bề ngang, miếng ép theo mặt ----
function khung(S, Y0) {
  const X = v => (v - 100) * S, Y = v => (Y0 - v) * S;
  // khối tiện từ [[nửa bề ngang, Y]...] trên xuống dưới, sz: bóp dẹt theo Z, no: phồng thêm
  const bup = (pts, sz = 1, no = 0) => { const Q = congQua(pts.map(([w, y]) => [w * S, Y(y)]).reverse(), 5).map(([r, y]) => [max(0, r), y]), t = tien([0, 0, 0], Q, no), R = max(...Q.map(q => q[0])) + no, y = Q.map(q => q[1]); return Object.assign(tuy((a, b, c) => t.d(a, b, c / sz) * (sz < 1 ? sz + .04 : 1), [-R, min(...y) - no, -R * sz], [R, max(...y) + no, R * sz]), { ban: b => { let r = 0; for (let i = 1; i < Q.length; i++) if (b >= Q[i - 1][1] && b <= Q[i][1]) r = Q[i - 1][0] + (Q[i][0] - Q[i - 1][0]) * (b - Q[i - 1][1]) / (Q[i][1] - Q[i - 1][1] || 1); return r + no; } }); };
  return { S, X, Y, bup };
}
// đường SVG đơn giản (M L Q H V Z) ra đa giác
function duong(d, n = 7) { const o = []; let p = [0, 0]; for (const [, c, a] of d.matchAll(/([MLQHVZ])([^MLQHVZ]*)/g)) { const v = (a.match(/-?[\d.]+/g) || []).map(Number); if (c === 'H') o.push(p = [v[0], p[1]]); else if (c === 'V') o.push(p = [p[0], v[0]]); else if (c === 'Q') { for (let i = 0; i < v.length; i += 4) { const [a1, b1, a2, b2] = v.slice(i, i + 4), q = p; for (let j = 1; j <= n; j++) { const t = j / n, u = 1 - t; o.push([u * u * q[0] + 2 * u * t * a1 + t * t * a2, u * u * q[1] + 2 * u * t * b1 + t * t * b2]); } p = [a2, b2]; } } else for (let i = 0; i < v.length; i += 2) o.push(p = [v[i], v[i + 1]]); } return o; }
// khoảng cách tới đa giác phẳng
const daGiac = P => (x, y) => { let d = 1e9, s = 1; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, ay] = P[i], [bx, by] = P[j], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay, t = kep((wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9)), qx = wx - ex * t, qy = wy - ey * t; d = min(d, qx * qx + qy * qy); const a = y >= ay, b = y < by, c = ex * wy > ey * wx; if ((a && b && c) || (!a && !b && !c)) s = -s; } return s * sqrt(d); };
// miếng đất cán mỏng, cắt theo đường vẽ rồi ép lên mặt khối f. truoc: 1 mặt trước, -1 sau lưng
const ep = (K, f, d, day_ = .02, o = {}) => { const P = duong(d).map(([x, y]) => [K.X(x), K.Y(y)]), g = daGiac(P), s = o.truoc || 1, xs = P.map(p => p[0]), ys = P.map(p => p[1]), b = o.bo || .02; return tuy((x, y, z) => z * s < 0 ? .3 : smax(g(x, y) + .003, abs(f.d(x, y, z)) - day_, b), [min(...xs) - .01, min(...ys) - .01, s > 0 ? 0 : f.lo[2] - day_], [max(...xs) + .01, max(...ys) + .01, s > 0 ? f.hi[2] + day_ : 0], o.k); };
// chạm mặt khối: đi từ ngoài vào theo hướng h tới gốc o
const huong = (f, p) => { const e = .005; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.2) => { h = chuan(h); let t = xa; for (let i = 0; i < 200; i++) { const d = f.d(...cong(o, h, t)); if (d < .0005) break; t -= d * .7; if (t < -.5) break; } const p = cong(o, h, t); return { p, n: huong(f, p) }; };
const truoc = (f, x, y, s = 1) => cham(f, [x, y, 0], [0, 0, s]); // điểm trên mặt trước (s = 1) hoặc sau lưng (-1)
const quanh = (f, a, y, sz = 1) => cham(f, [0, y, 0], [sin(a * D), 0, cos(a * D) * sz]);

// ---- mắt ---- p: chỗ gắn, n: hướng nhìn
function cuc(p, n, f, R) { const M = mtx(xoayTheo(n)); return tuy((x, y, z) => { x -= p[0]; y -= p[1]; z -= p[2]; return f(M[0] * x + M[3] * y + M[6] * z, M[1] * x + M[4] * y + M[7] * z, M[2] * x + M[5] * y + M[8] * z); }, p.map(v => v - R), p.map(v => v + R)); }
const bau = (a, b, c) => (x, y, z) => { const k0 = hypot(x / a, y / b, z / c), k1 = hypot(x / (a * a), y / (b * b), z / (c * c)); return k1 < 1e-9 ? -min(a, b, c) : k0 * (k0 - 1) / k1; };
const MAT = { k: 0, vet: 0, non: 0 };
const ngua = (n, k = .28) => chuan([n[0] * .8, n[1] * .4 + k, max(n[2], .5)]); // mắt ngửa lên chút vì máy nhìn từ trên xuống
// con đất nhỏ chạy trên mặt bầu mắt: P là các điểm [u, v]
const vien = (p, n, E, P, r, them) => { const M = mtx(xoayTheo(n)); return day(P.map(([u, v]) => cong(p, nhan(M, [u, v, E[2] * sqrt(max(0, 1 - (u / E[0]) ** 2 - (v / E[1]) ** 2)) + them]))), r, { k: 0, n: 3 }); };
function matTron(m, p, n, r, s, da) { // hạt đen, tròng hồng, đốm sáng
  const E = [r * .9, r * 1.06, r * .5], w = (u, v) => E[2] * sqrt(max(0, 1 - (u / E[0]) ** 2 - (v / E[1]) ** 2)), M = mtx(xoayTheo(n)), dat = (u, v, rr, mau, o) => { const z = w(u, v), h = chuan(nhan(M, [u / E[0] ** 2, v / E[1] ** 2, z / E[2] ** 2])), q = cong(p, nhan(M, [u, v, z])); m.mieng('mat', mau, [cau(q, rr, { xoay: xoayTheo(h) })], { ...MAT, o: .011, sai: .001, bong: .8, ...o }); };
  m.mieng('mat', 'den', [cuc(p, n, bau(...E), r * 1.1)], { ...MAT, o: .019, sai: .0014, bong: .95 });
  dat(0, -r * .5, [r * .52, r * .33, .011], 'tron'); dat(-r * .3, r * .38, [r * .33, r * .34, .013], 'trang', { sang: .25 });
  m.mieng('nham', da, [cuc(p, n, bau(E[0] * 1.02, E[1] * .75, E[2]), r * 1.1)], { ...MAT, o: .022, sai: .002, bong: .4 });
  m.mieng('nham', 'den', [vien(p, n, [E[0] * 1.02, E[1] * .75, E[2]], [[-.72, .1], [-.4, -.14], [0, -.24], [.4, -.14], [.72, .1]].map(q => [q[0] * r, q[1] * r]), [.011, .016, .018, .016, .011], .004)], { ...MAT, o: .014, sai: .0014 });
}
function matMi(m, p, n, r, s, da, { l, r2, dx = 0, sau = .55, conguoi, trong }) { // tròng trắng, con ngươi, mi sụp; l, r2: mép mi bên trái và phải hình vẽ
  const E = [r, r * 1.06, r * sau], pr = r * .56, X0 = dx * r, mep = u => -(l + (r2 - l) * (u / (3 * r) + .5)) * r, lop = k => bau(E[0] + k, E[1] + k, E[2] + k);
  const lung = f => (u, v, z) => max(f(u, v, z), -z - r * .28);
  m.mieng('mat', trong, [cuc(p, n, lung(lop(0)), r * 1.12)], { ...MAT, o: .024, sai: .0024, bong: .85, sang: .05 });
  const dia = (x, y, a, k, mau, o) => m.mieng('mat', mau, [cuc(p, n, (u, v, z) => smax(max(lop(k)(u, v, z), -z), hypot(u - x, (v - y) / 1.1) - a, .008), r * 1.12)], { ...MAT, o: .014, sai: .0012, bong: .9, ...o });
  dia(X0, -r * .06, pr, .007, conguoi || 'den'); if (conguoi) dia(X0, -r * .08, pr * .55, .012, 'den', { o: .012 });
  { const u = X0 - pr * .4, v = -r * .06 + pr * .42, M = mtx(xoayTheo(n)), z = E[2] * sqrt(max(0, 1 - (u / E[0]) ** 2 - (v / E[1]) ** 2)) + .01; m.mieng('mat', 'trang', [cau(cong(p, nhan(M, [u, v, z])), [pr * .36, pr * .36, .014], { xoay: xoayTheo(n) })], { ...MAT, o: .011, sai: .001, bong: .8, sang: .25 }); }
  m.mieng('mat', da, [cuc(p, n, (u, v, z) => smax(max(lop(.02)(u, v, z), -z - r * .2), (mep(u) - v) * .95, .012), r * 1.25)], { ...MAT, o: .022, sai: .0024, bong: .35 });
  m.mieng('mat', 'den', [vien(p, n, [E[0] + .02, E[1] + .02, E[2] + .02], [-1, -.6, 0, .6, 1].map(u => [u * r, mep(u * r)]), [.014, .017, .018, .017, .014], .001)], { ...MAT, o: .018, sai: .002 });
  m.mieng('nham', da, [cuc(p, n, lung(lop(.012)), r * 1.2)], { ...MAT, o: .028, sai: .003, bong: .35 });
  m.mieng('nham', 'den', [vien(p, n, [E[0] + .012, E[1] + .012, E[2] + .012], [[-.85, l], [-.4, (l * .7 + r2 * .3) + .22], [0, (l + r2) / 2 + .3], [.4, (l * .3 + r2 * .7) + .22], [.85, r2]].map(([u, v]) => [u * r, -(v + .18) * r]), [.012, .017, .019, .017, .012], .002)], { ...MAT, o: .018, sai: .0022 });
}
// chiếc lá có gân giữa lộ cả hai mặt: trả về [lá, gân]
const laGan = (a, b, w, d, n, cg, r, o = {}) => { const h = cong(b, a, -1), u = chuan(h), t = n[0] * u[0] + n[1] * u[1] + n[2] * u[2], n1 = chuan(cong(n, u, -t)); return [la2(a, b, w, d, { phap: n, cong: cg, lech: o.lech }), day((o.k || [.05, .4, .86]).map(k => cong(cong(a, h, k), n1, cg * 4 * k * (1 - k) + (o.nho || 0))), [r * .9, r, r * .6], { n: 2 })]; };
// một trái chuối: từ a theo hướng h dài L, mập r, uốn về phía u; trả về [thân trái, núm sẫm ở đầu]
function trai(a, h, L, r, u, uon = .22) { h = chuan(h); const t = u[0] * h[0] + u[1] * h[1] + u[2] * h[2]; u = chuan(cong(u, h, -t)); const P = [[0, 0], [.25, .72], [.55, 1], [.82, .62], [1, 0]].map(([k, w]) => cong(cong(a, h, L * k), u, -uon * L * w)); const c = cong(P[4], chuan(cong(P[4], P[3], -1)), r * .3); return [day(P, [r * .55, r * .95, r, r * .86, r * .42], { n: 3 }), que(cong(P[4], chuan(cong(P[4], P[3], -1)), -r * .1), c, r * .36, r * .3)]; }
const khopChung = (m, { than, dau, mat, tay, chan }) => m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', than).khop('dau', 'than', dau).khop('mat', 'dau', mat).khop('nham', 'dau', mat).khop('tayT', 'than', tay).khop('tayP', 'than', [-tay[0], tay[1], tay[2]]).khop('chanT', 'goc', chan).khop('chanP', 'goc', [-chan[0], chan[1], chan[2]]);
const doi = v => [-v[0], v[1], v[2]];
const la2 = (a, b, rong, d, o) => { const c = cong(a, b).map(v => v / 2); return chi(la(a, b, rong, d, o), cau(c, hypot(...cong(b, a, -1)) / 2 + d * 1.1)); }; // lá có chỗ phình lệch: gọt phần kim thừa ngoài đầu lá
const MAUCHUOI = { p: '#ab4470', p2: '#74305a', k: '#d98aa6', y: '#f4c93c', y2: '#8a5a1c', g: '#7fae4a', g2: '#4f7d33', kem: '#e6dca6', den: INK, trang: '#ffffff', tron: '#e07a9a' };

const LAM = {
  // ---------- Bắp Chuối ----------
  chuoi() {
    const K = khung(.0089, 189), { S, X, Y, bup } = K, m = new Mo('chuoi', { mau: { ...MAUCHUOI, ma: '#e59a9c' }, non: .006, bong: .42, sai: .0042 });
    const than = bup([[0, 42], [22, 44], [38, 54], [49, 70], [54, 90], [52, 110], [44, 131], [31, 152], [16, 170], [5, 182], [0, 186]]);
    const y1 = Y(113); const e = truoc(than, X(118), y1), nE = ngua(e.n);
    khopChung(m, { than: [0, .3, 0], dau: [0, .47, 0], mat: [0, e.p[1], e.p[2]], tay: [.37, Y(124), .06], chan: [.1, .07, .06] });
    m.khop('cuong', 'dau', [0, Y(40), -.02]).khop('mai', 'dau', [0, Y(62), .1]);
    const mem = { khop2: 'dau', tron: (x, y) => em(.28, .55, y) };
    // bắp: ruột tím, một mo sẫm ôm chéo từ sau lưng sang
    m.mieng('than', 'p', [than], { o: .038, sang: .06, ...mem });
    const cung = bang([[Y(180), 0], [Y(168), 48], [Y(145), 80], [Y(110), 98], [Y(80), 104]]);
    const mo2 = (no, bot) => tuy((x, y, z) => smax(than.d(x, y, z) - no, (abs(lech(phi(x, z), 160)) - cung(y) + bot) * D * (hypot(x, z) + .02) * .9, .03), than.lo.map(v => v - no), [than.hi[0] + no, Y(66), than.hi[2] + no]);
    m.mieng('than', 'p2', [mo2(.026, 0)], { o: .034, ...mem });
    // mo trên cùng úp như cái nón, vành trước cong lên, mũi mo thõng sau gáy
    const non = bup([[0, 31], [22, 34], [40, 44], [52, 56], [59, 68], [61.5, 80], [61, 95], [60, 112], [58, 128], [0, 129]]), vanh = bang([[0, 58], [30, 61], [60, 72], [90, 86], [116, 88], [146, 98], [166, 114], [180, 122]]), vY = a => Y(vanh(abs(a)));
    const mo = tuy((x, y, z) => { const h = hypot(x, z); return non.d(x, y, z) + .011 * cos(8 * phi(x, z) * D + PI) * kep(h * 4); }, non.lo, non.hi), tren = (a, y, e = 0) => { const h = [sin(a * D), 0, cos(a * D)]; return cong(cham(mo, [0, Y(y), 0], h).p, h, e); };
    m.mieng('dau', 'p', [tuy((x, y, z) => smax(mo.d(x, y, z), (vY(phi(x, z)) - y) * .8, .035), [non.lo[0], Y(124), non.lo[2]], non.hi)], { o: .036, sai: .004 });
    const RV = []; for (let a = -180; a <= 180; a += 18) { const y = vY(a) + .004, r = non.ban(y) - .008; RV.push([sin(a * D) * r, y, cos(a * D) * r]); }
    m.mieng('dau', 'k', [day(RV, .024, { n: 2 })], { o: .026, k: .01, sai: .004, non: .003 });
    // gân mo sau gáy và vệt sáng trên trán, vê bằng con đất mảnh
    const gan = (a, y0, y1, r) => day([0, .25, .5, .75, 1].map(k => tren(a, y0 + (y1 - y0) * k, .002)), r, { n: 2 });
    m.mieng('dau', 'k', [gan(180, 40, 113, [.012, .022, .026, .024, .016]), gan(135, 46, 88, [.01, .018, .021, .02, .012]), gan(-135, 46, 88, [.01, .018, .021, .02, .012]), day([[-54, 58], [-45, 51], [-31, 45], [-15, 41]].map(([a, y]) => tren(a, y, .003)), [.02, .029, .029, .018], { n: 3 })], { o: .024, k: 0, sai: .005, non: 0 });
    // cuống xanh vắt sang một bên, vết cắt màu kem
    const C = [[0, Y(44), -.03], [.0, Y(24), -.05], [.1, Y(11), -.04], [.24, Y(8), -.01], [.37, Y(17), .03]], cd = chuan(cong(C[4], C[3], -1));
    m.mieng('cuong', 'g', [day(C, [.085, .07, .066, .064, .066], { n: 4 }), cau([0, Y(37), -.03], [.12, .04, .12])], { o: .026, k: .05 });
    m.mieng('cuong', 'kem', [cau(cong(C[4], cd, .035), [.068, .068, .034], { xoay: xoayTheo(cd) })], { o: .02, k: 0, non: .003 });
    // hàng chuối non thò ra dưới vành như tóc mái
    const Q = [], N = []; for (const [a, L] of [[-88, 24], [-60, 30], [-36, 35], [-14, 39], [13, 38], [35, 36], [59, 30], [86, 25]]) { const y0 = vY(a) + .03, r0 = than.ban(y0) + .012, b = a * 1.2, y9 = y0 - L * S, r9 = max(than.ban(y9), than.ban(y0 - L * S * .5)) + .06, p = [sin(a * D) * r0, y0, cos(a * D) * r0], q = [sin(b * D) * r9, y9, cos(b * D) * r9]; const [t, n] = trai(p, cong(q, p, -1), hypot(...cong(q, p, -1)), .053, [-sin(a * D), 0, -cos(a * D)], .1); Q.push(t); N.push(n); }
    m.mieng('mai', 'y', Q, { o: .026, k: .008, bong: .45, non: .003, sai: .0045 }); m.mieng('mai', 'y2', N, { o: .016, k: 0, non: .001, sai: .0025 });
    // mặt
    for (const s of [1, -1]) { const q = truoc(than, X(100 + 18.5 * s), y1); matTron(m, q.p, ngua(q.n), .108, s, 'p'); const c = truoc(than, X(100 + 33.5 * s), Y(128)); m.mieng('dau', 'ma', [cau(c.p, [.07, .044, .02], { xoay: xoayTheo(c.n) })], { o: .02, k: 0, non: .001 }); }
    m.mieng('dau', 'den', [day([[91, 130], [95.5, 133.6], [100, 134.8], [104.5, 133.6], [109, 130]].map(([x, y]) => cong(truoc(than, X(x), Y(y)).p, [0, 0, .004])), [.014, .019, .02, .019, .014], { n: 3 })], { o: .016, ...MAT, sai: .0014 });
    // tay tím, bàn tay là chiếc lá non
    for (const [t, s] of [['tayT', 1], ['tayP', -1]]) { const f = s > 0 ? v => v : doi; m.mieng(t, 'p2', [day([[.27, Y(126), .05], [.42, Y(131), .11], [.515, Y(122), .16]].map(f), [.07, .058, .052], { n: 4 })], { o: .026 });
      const [l, g] = laGan(f([.5, Y(125), .155]), f([.73, Y(88), .2]), .118, .026, f([-.35, .12, 1]), -.03, .043, { lech: .15 }); m.mieng(t, 'g', [l], { o: .026, k: .02 }); m.mieng(t, 'g2', [g], { o: .022, sai: .005, non: 0 }); }
    // chân: hai chiếc lá sẫm xoè trên đất, một búp nhỏ chống phía sau
    for (const [t, s] of [['chanT', 1], ['chanP', -1]]) { const f = s > 0 ? v => v : doi, [l, g] = laGan(f([-.02, .07, -.02]), f([.36, .035, .25]), .13, .034, [0, 1, 0], .05, .032, { lech: .1, nho: .022, k: [.2, .5, .86] }); m.mieng(t, 'g2', [l, que(f([.02, .13, 0]), f([.12, .075, .08]), .06, .05)], { o: .03, k: .05 }); m.mieng(t, 'g', [g], { o: .022, sai: .005, non: 0 }); }
    m.diem = { cao: 1.66, tam: [0, .74, 0], mieng: [0, Y(130), .5], tay: [.62, Y(104), .18], beo: .36 }; return m;
  },

  // ---------- Buồng Chuối ----------
  chuoi1() {
    const K = khung(.0099, 186), { S, X, Y, bup } = K, m = new Mo('chuoi1', { mau: { ...MAUCHUOI, trong: '#fff2c4', mieng: '#3b1028', nau: '#8d6b3c', nau2: '#5f4526' }, non: .007, bong: .42, sai: .0045 });
    const than = bup([[0, 50], [25, 53], [45, 63], [57, 78], [61, 98], [57, 119], [45, 140], [28, 159], [12, 174], [0, 180]], .9);
    const y1 = Y(105.5), e = truoc(than, X(120), y1);
    khopChung(m, { than: [0, .36, 0], dau: [0, .5, 0], mat: [0, e.p[1], e.p[2]], tay: [.46, Y(124), .06], chan: [.2, .3, .02] });
    m.khop('cuong', 'dau', [0, Y(44), -.04]).khop('bom', 'dau', [0, Y(78), -.04]).khop('bom2', 'dau', [0, Y(78), -.2]).khop('ao', 'than', [0, Y(76), -.34]);
    const mem = { khop2: 'dau', tron: (x, y) => em(.3, .6, y) };
    m.mieng('than', 'p', [than], { o: .044, sai: .0055, sang: .05, ...mem });
    const cung = bang([[Y(176), 0], [Y(162), 52], [Y(140), 84], [Y(105), 100], [Y(80), 104]]);
    m.mieng('than', 'p2', [tuy((x, y, z) => smax(than.d(x, y, z) - .028, (abs(lech(phi(x, z), 160)) - cung(y)) * D * (hypot(x, z) + .02) * .9, .03), than.lo.map(v => v - .03), [than.hi[0] + .03, Y(66), than.hi[2] + .03])], { o: .042, sai: .006, ...mem });
    // mo sẫm úp trên trán, xẻ đôi ở giữa, mép dưới cong thành cặp mày
    const non = bup([[0, 43], [26, 46], [48, 57], [62, 73], [67, 92], [66, 108], [0, 109]], .9), vanh = bang([[0, 92], [10, 88], [28, 80], [46, 82], [62, 89], [74, 86], [92, 78], [130, 76], [180, 80]]);
    m.mieng('dau', 'p2', [tuy((x, y, z) => smax(non.d(x, y, z), (Y(vanh(abs(phi(x, z)))) - y) * .8, .04), [non.lo[0], Y(98), non.lo[2]], non.hi), khoet(day([99, 86, 72, 60, 51].map(y => cong(truoc(non, 0, Y(y)).p, [0, 0, .006])), [.04, .036, .03, .022, .01], { n: 3 }))], { o: .036, k: .03, sai: .007 });
    // cuống
    m.mieng('cuong', 'g', [day([[0, Y(50), -.04], [.01, Y(28), -.05], [0, Y(8), -.03]], [.125, .092, .086], { n: 3 })], { o: .034 }); m.mieng('cuong', 'kem', [tien([0, Y(1), -.03], [[0, -.03], [.092, -.03], [.092, .0], [.075, .012], [0, .012]], .012)], { o: .024, k: 0, non: .003 });
    // bờm: nải vàng phía trước, nải xanh phía sau, thêm một hàng xanh ngả ra gáy
    const nai = (khop, mau, ds, r) => { const Q = [], N = []; for (const [x, y, z, an, L, nga] of ds) { const h = [-sin(an), -cos(an), nga], [t, n] = trai([X(x), Y(y), z], h, L * S, r, [h[0] * .55, 1, .35 - nga], .17); Q.push(t); N.push(n); } m.mieng(khop, mau, Q, { o: .04, k: .012, bong: .45, non: .003, sai: .01 }); m.mieng(khop, mau === 'y' ? 'y2' : 'g2', N, { o: .028, k: 0, non: 0, sai: .009 }); };
    nai('bom', 'y', [[42, 90, .05, 1.92, 48, .1], [50, 75, .04, 2.26, 50, .1], [67, 64, .03, 2.62, 52, .08], [88, 59, .03, 2.96, 53, .06], [112, 59, .03, -2.96, 53, .06], [133, 64, .03, -2.62, 52, .08], [150, 75, .04, -2.26, 50, .1], [158, 90, .05, -1.92, 48, .1]], .086);
    nai('bom2', 'g', [[52, 80, -.2, 2.1, 46, -.42], [66, 66, -.22, 2.46, 49, -.42], [88, 60, -.24, 2.9, 50, -.42], [112, 60, -.24, -2.9, 50, -.42], [134, 66, -.22, -2.46, 49, -.42], [148, 80, -.2, -2.1, 46, -.42]], .08);
    // áo choàng tàu lá chuối rách: các dải lá xoè từ gáy ra hai bên và xuống lưng
    const AO = [], GAN = []; for (const [a, r9, y9, w] of [[78, 1.02, Y(84), .135], [93, 1.07, Y(105), .15], [110, 1.06, Y(128), .155], [128, 1, Y(148), .16], [146, .92, Y(162), .16], [164, .86, Y(170), .16], [180, .84, Y(173), .16]]) for (const s of a === 180 ? [1] : [1, -1]) {
      const b = a > 120 ? a : 100 + (a - 80) * .5, [l, g] = laGan([sin(b * D) * .4 * s, Y(78), cos(b * D) * .4 - .06], [sin(a * D) * r9 * s, y9, cos(a * D) * r9 * .8 - .12], w, .024, chuan([sin(a * D) * s * .55, .75, cos(a * D) - .35]), .1, .05, { k: [.2, .52, .88], nho: .006 }); AO.push(l); GAN.push(g); }
    m.mieng('ao', 'g', AO, { o: .038, k: .04, sai: .015, bong: .35, non: .003 }); m.mieng('ao', 'g2', GAN, { o: .036, k: 0, sai: .014, non: 0 });
    // mặt
    for (const s of [1, -1]) { const q = truoc(than, X(100 + 21.5 * s), y1); matMi(m, q.p, ngua(q.n, .22), .142, s, 'p', { l: s > 0 ? .02 : -.62, r2: s > 0 ? -.62 : .02, dx: -.12 * s, trong: 'trong' }); }
    m.mieng('dau', 'mieng', [ep(K, than, 'M80 130Q100 141 120 130Q115 151 100 151Q85 151 80 130Z', .018, { bo: .02 })], { o: .021, k: 0, non: 0, vet: 0, sai: .002 });
    m.mieng('dau', 'trang', [ep(K, than, 'M83.5 133.4Q100 142.4 116.5 133.4L115.4 137.6Q100 146.4 84.6 137.6Z', .032, { bo: .014 })], { o: .017, k: 0, non: 0, vet: 0, sai: .002, bong: .6 });
    // tay buông, bàn tay lá chúc xuống
    for (const [t, s] of [['tayT', 1], ['tayP', -1]]) { const f = s > 0 ? v => v : doi; m.mieng(t, 'p2', [day([[.34, Y(123), .06], [.56, Y(126), .14], [.66, Y(142), .24]].map(f), [.1, .085, .07], { n: 3 })], { o: .036, sai: .007 });
      const [l, g] = laGan(f([.655, Y(138), .235]), f([.7, Y(178), .36]), .14, .034, f([.35, .3, 1]), .04, .056); m.mieng(t, 'g', [l], { o: .032, k: .02, sai: .006 }); m.mieng(t, 'g2', [g], { o: .026, sai: .007, non: 0 }); }
    // chân: hai khúc thân chuối bè gốc
    for (const [t, s] of [['chanT', 1], ['chanP', -1]]) { const x = .235 * s; m.mieng(t, 'nau', [tien([x, 0, .03], [[0, .01], [.165, .01], [.165, .05], [.13, .2], [.105, .36], [0, .36]], .012)], { o: .036, sai: .006 }); m.mieng(t, 'nau2', [tien([x, 0, .03], [[0, .004], [.182, .004], [.184, .045], [.166, .075], [0, .075]], .01)], { o: .032, k: .01, non: .003, sai: .007 }); }
    m.diem = { cao: 1.85, tam: [0, .92, 0], mieng: [0, Y(140), .52], tay: [.69, Y(166), .33], beo: .46 }; return m;
  },

  // ---------- Kem Chuối ----------
  chuoi2() {
    const S = .0089, K = khung(S, 203), { X, Y } = K, m = new Mo('chuoi2', { mau: { kem: '#fff3d4', kem2: '#eed9a2', y: '#ffdc66', lac: '#c07a40', lac2: '#8a4e24', bang: '#b9e9f8', bang2: '#7cc3df', suong: '#93d6f0', go: '#e3bd84', go2: '#b98a4a', trong: '#fffdf4', xanh: '#3b6f8c', moi: '#7a4a60', luoi: '#f08a9a', ma: '#a9cfdc', den: INK, trang: '#ffffff' }, non: .006, bong: .4, sai: .0045 });
    const A = .515, B = .685, C = .315, P = 3.3, CY = Y(88);
    const sieu = no => { const a = A + no, b = B + no, c = C + no; return tuy((x, y, z) => { y -= CY; x /= 1 + .05 * y; x = abs(x) / a; y = abs(y) / b; z = abs(z) / c; const k = (x ** P + y ** P + z ** P) ** (1 / P); if (k < .3) return -.2; const g = k ** (1 - P); return (k - 1) / hypot(g * x ** (P - 1) / a, g * y ** (P - 1) / b, g * z ** (P - 1) / c); }, [-a * 1.04, CY - b, -c], [a * 1.04, CY + b, c]); };
    m.chung = (x, y, z) => { let d = 1e9; for (const q of m.mieng_) { if (q.c.nhe) continue; const b = hypot(max(q.lo[0] - x, 0, x - q.hi[0]), max(q.lo[1] - y, 0, y - q.hi[1]), max(q.lo[2] - z, 0, z - q.hi[2])); if (b < d && b < .5) d = min(d, q.d(x, y, z)); } return d; }; // hạt lạc, sợi dừa không quệt bóng lên thân
    const than = sieu(0), y1 = Y(107), e = truoc(than, X(120), y1);
    khopChung(m, { than: [0, .42, 0], dau: [0, .56, 0], mat: [0, e.p[1], e.p[2]], tay: [.42, Y(107), 0], chan: [.05, .3, 0] });
    m.khop('que', 'goc', [0, .02, 0]).khop('mu', 'dau', [0, Y(40), 0]).khop('suong', 'mu', [0, Y(12), 0]);
    const mem = { khop2: 'dau', tron: (x, y) => em(.38, .62, y) };
    m.mieng('than', 'kem', [chi(than, tuy((x, y) => y - Y(42), [-1, -1, -1], [1, Y(42), 1]))], { o: .044, sai: .0026, non: .004, sang: .15, ...mem });
    // lát chuối ép: hai dải trước, ba khoanh sau lưng
    m.mieng('dau', 'y', [ep(K, than, 'M71 146Q66 100 80 60L97 60Q89 100 92 150Q80 150 71 146Z', .02), ep(K, than, 'M116 150Q112 100 122 60L139 60Q134 100 135 146Q126 151 116 150Z', .02)], { o: .03, k: 0, non: .002, sai: .004, sang: .08 });
    const sau = (x, y) => truoc(than, x, y, -1), khoanh = [[-.25, Y(139), .13], [-.03, Y(120), .145], [.21, Y(98), .155]].map(([x, y, r], i) => ({ p: cong(sau(x, y).p, [0, 0, -.012 * i]), r, x: [-90 + 7, 0, 9] }));
    m.mieng('dau', 'y', khoanh.map(({ p, r, x }) => tien(p, [[0, -.03], [r, -.03], [r, .012], [r * .82, .02], [0, .014]], .01, { xoay: x })), { o: .03, k: 0, non: .002, sai: .004, sang: .08 });
    m.mieng('dau', 'go2', khoanh.flatMap(({ p, r }) => [90, 210, 330].map(g => { const u = [cos(g * D), sin(g * D), 0]; return que(cong(cong(p, u, r * .14), [0, 0, -.024]), cong(cong(p, u, r * .46), [0, 0, -.022]), .02, .012); })), { o: .02, k: 0, non: 0, sai: .005 });
    // băng chảy phủ trên, hai lớp: lớp sẫm lót dưới, lớp nhạt bóng ở trên
    const GIOT = [[-52, 12, 11], [-27, 30, 13], [1, 18, 12.5], [28, 31, 13], [53, 13, 11], [82, 33, 17], [114, 17, 14], [139, 33, 14], [166, 18, 12.5], [-168, 34, 13], [-141, 16, 13], [-112, 31, 15], [-80, 19, 15]];
    const vien_ = them => (x, z) => { const u = atan2(x / A, z / C) / D; let v = 60; for (const [g, s1, w] of GIOT) { const d = lech(u, g) / w; if (abs(d) < 1) v = max(v, 54 + s1 * (1 - d * d) ** .8); } return Y(v + them); };
    const lop = (no, them) => { const f = sieu(no), v = vien_(them); return tuy((x, y, z) => smax(f.d(x, y, z), (v(x, z) - y) * .62, .05), [f.lo[0], Y(96), f.lo[2]], f.hi); };
    m.mieng('mu', 'bang2', [chi(lop(.024, 6), tuy((x, y) => y - Y(50), [-1, -1, -1], [1, Y(50), 1]))], { o: .038, sai: .01, bong: .7, non: 0 });
    m.mieng('mu', 'bang', [lop(.063, 0)], { o: .034, sai: .0058, bong: .85, non: .004, sang: .12 });
    // nhánh sương trên đỉnh, chĩa ra mấy phía
    const nh = (o, h, L, n) => { h = chuan(h); n = chuan(n); const c = cong(o, h, L * .5), q = k => cong(c, chuan(cong(h, n, k)), L * .52); return [que(cong(o, h, -.05), cong(o, h, L), .03, .023), que(c, q(1.3), .024, .02), que(c, q(-1.3), .024, .02)]; };
    m.mieng('suong', 'suong', [nh([0, Y(8), 0], [0, 1, .05], .18, [1, 0, .4]), nh([.36, Y(19), .03], [.8, 1, .12], .2, [1, -.8, .3]), nh([-.36, Y(19), .03], [-.8, 1, .12], .2, [1, .8, -.3])], { o: .025, k: .008, bong: .7, non: 0, sai: .005, sang: .08 });
    // lạc rang và sợi dừa rắc khắp mình
    const L = [], G = []; const lac = (q, g, r = 1) => { const M = mtx([xoayTheo(q.n)[0], xoayTheo(q.n)[1], 0]), u = nhan(M, [cos(g), sin(g), 0]); const a = cong(q.p, u, .03 * r), b = cong(q.p, u, -.03 * r); L.push(que(a, b, .038 * r, .042 * r)); };
    for (const [x, y, g] of [[56, 95, -.5], [62, 146, -.2], [138, 147, -.8], [104, 156, .6]]) lac(truoc(than, X(x), Y(y)), g, 1.05); lac(quanh(than, 62, Y(94), .62), .4, 1.05);
    for (const [x, y, g] of [[-.36, Y(134), .7], [.33, Y(133), -.4], [.0, Y(116), .3], [.36, Y(78), 1], [-.02, Y(92), -.7]]) lac(sau(x, y), g, 1.1);
    for (const [a, y, g] of [[90, 112, .8], [100, 142, -.3], [-92, 132, .2], [-88, 98, 1.2]]) lac(quanh(than, a, Y(y)), g, 1.05);
    m.mieng('dau', 'lac', L, { nhe: 1, o: .028, k: 0, non: .002, sai: .007 });
    const soi = (q, g) => { const M = mtx(xoayTheo(q.n)), u = nhan(M, [cos(g), sin(g), 0]); G.push(que(cong(q.p, u, .045), cong(q.p, u, -.045), .019)); };
    for (const [x, y, g] of [[57, 122, -.9], [144, 120, .9], [84, 157, .6], [122, 158, -.3]]) soi(truoc(than, X(x), Y(y)), g); for (const [x, y, g] of [[-.36, Y(96), .8], [.4, Y(114), -.6], [.18, Y(136), 1.1], [-.17, Y(152), .2], [.24, Y(154), -.5]]) soi(sau(x, y), g); for (const [a, y, g] of [[84, 128, -.6], [-86, 114, .5], [-96, 148, -.8]]) soi(quanh(than, a, Y(y)), g);
    m.mieng('dau', 'trang', G, { nhe: 1, o: .024, k: 0, non: 0, sai: .007 });
    // mặt lừ đừ vì tê
    for (const s of [1, -1]) { const q = truoc(than, X(100 + 20 * s), y1); matMi(m, q.p, ngua(q.n, .2), .135, s, 'kem', { l: -.3, r2: -.3, dx: -.05 * s, sau: .5, trong: 'trong', conguoi: 'xanh' }); const c = truoc(than, X(100 + 36 * s), Y(124)); m.mieng('dau', 'ma', [cau(c.p, [.07, .045, .02], { xoay: xoayTheo(c.n) })], { o: .022, k: 0, non: .001 }); }
    m.mieng('dau', 'moi', [ep(K, than, 'M87 127.5Q94 121 100 127Q106 121 113 127.5Q111 141 100 141Q89 141 87 127.5Z', .034, { bo: .03 })], { o: .021, k: .02, non: 0, sai: .002, bong: .5 });
    m.mieng('dau', 'luoi', [hop([0, Y(139.5), truoc(than, 0, Y(131)).p[2] + .034], [.044, .056, .022], .02, { xoay: [-14, 0, 0] })], { o: .02, k: .02, non: 0, sai: .0025, bong: .6 });
    // tay kem quặt xuống, găng là cục đá nhọn đầu
    const da = (x, y, z) => { const r = max(abs(x) * .866 + abs(z) * .5, abs(z)); return smax(max(r + (y + .1) * -.1, -y - .1), max(r, 0) * .82 + y * .57 - .07, .012); };
    for (const [t, s] of [['tayT', 1], ['tayP', -1]]) { const f = s > 0 ? v => v : doi; m.mieng(t, 'kem2', [day([[.36, Y(107), 0], [.58, Y(108), .02], [.71, Y(117), .05], [.755, Y(130), .08]].map(f), [.085, .075, .068, .062], { n: 4 })], { o: .03 });
      const o = f([.765, Y(133), .085]); m.mieng(t, 'bang', [tuy((x, y, z) => da(x - o[0], y - o[1], z - o[2]) - .095, o.map((v, i) => v - [.16, .24, .16][i]), o.map((v, i) => v + [.16, .28, .16][i]))], { o: .026, bong: .9, non: .002, sai: .004, vet: 0, sang: .12 }); }
    // que gỗ: chân duy nhất, gắn vào khớp que để thân nhún mà que đứng yên
    m.mieng('que', 'go', [tuy((x, y, z) => { const v = max(0, .1 - y), q = hypot(max(abs(x) - .02, 0), v) - .1, d = abs(z) - .055; return smax(q, d, .04); }, [-.12, 0, -.055], [.12, .46, .055])], { o: .028, non: .004, sai: .004 });
    m.mieng('que', 'go2', [day([[-.05, .1, .055], [-.045, .25, .058], [-.055, .4, .055]], .012, { n: 1 }), day([[.05, .07, .055], [.055, .3, .057]], .011, { n: 1 }), day([[.03, .1, -.055], [.03, .4, -.056]], .012, { n: 1 })], { o: .018, k: 0, non: 0, sai: .005 });
    m.diem = { cao: 1.93, tam: [0, .98, 0], mieng: [0, Y(134), .4], tay: [.765, Y(140), .09], beo: .4 }; return m;
  },
};
if (process.env.DEM) { const g = Mo.prototype.goi; Mo.prototype.goi = function (V, T, dem) { console.log(dem.map(([i, n]) => { const q = this.mieng_[i]; return `${i} ${this.xuong_[q.kh].ten} ${Object.keys(this.mau).find(k => String(q.mau) === String([1, 3, 5].map(j => parseInt(this.mau[k].slice(j, j + 2), 16)))) || ''}:${n}`; }).join(' | ')); return g.call(this, V, T, dem); }; }
const chon = process.argv.slice(2); for (const id in LAM) if (!chon.length || chon.includes(id)) await xuat(LAM[id]());
