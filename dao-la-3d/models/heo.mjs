// Heo Đất: heo tiết kiệm bằng đất đỏ. Thân là quả cầu tròn đều tâm O để lăn được; mặt là các miếng dán trượt trên quả cầu nên trục đầu cũng đặt ở O.
import { Mo, xuat, cau, que, hop, tru, vong, day, la, tuy, khoet, chi, guong } from '../tools/nan.mjs';
const { hypot, abs, min, max, atan2, asin, sin, cos, sqrt, PI } = Math, D = PI / 180;
const O = [0, .72, 0], R = .585;
// điểm trên mặt cầu theo góc ngang phi (0 trước mặt, 90 bên trái nó) và góc cao te, nhô e; tq: đổi x, y trên hình vẽ sang góc
const mat = (phi, te, e = 0) => [O[0] + sin(phi * D) * cos(te * D) * (R + e), O[1] + sin(te * D) * (R + e), O[2] + cos(phi * D) * cos(te * D) * (R + e)];
const tq = (x, y) => { const s = (y - O[1]) / R; return [asin(x / R / sqrt(1 - s * s)) / D, asin(s) / D]; };
const xoayTheo = ([a, b, c]) => [-asin(b) / D, atan2(a, c) / D, 0], xoayCau = p => { const v = p.map((k, i) => k - O[i]), l = hypot(...v); return xoayTheo(v.map(k => k / l)); };
const xm = (v, [a, b]) => { a *= D; b *= D; const y1 = v[1] * cos(a) - v[2] * sin(a), z1 = v[1] * sin(a) + v[2] * cos(a); return [v[0] * cos(b) + z1 * sin(b), y1, -v[0] * sin(b) + z1 * cos(b)]; };
const cong = (p, q) => p.map((k, i) => k + q[i]);
// đĩa đất mỏng ép lên thân
const dia = (phi, te, rr, e = 0, o = {}) => { const p = mat(phi, te, e); return cau(p, rr, { xoay: xoayCau(p), ...o }); };

const m = new Mo('heo', { mau: { do: '#ea7a62', do2: '#a85a4c', hong: '#f9b196', hong2: '#f3a08a', vang: '#ffd552', trang: '#ffffff', den: '#2a1a22', khe: '#4a1c1e', mui: '#6a2624', xu: '#eeb83e', xu2: '#ffe384' }, non: .004, bong: .5 });
m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', O).khop('dau', 'than', O).khop('mat', 'dau', [0, .827, .535]).khop('nham', 'dau', [0, .827, .535]).khop('xu', 'than', [.02, 1.41, .13]).khop('duoi', 'than', [0, .76, -.56]);
m.khop('tayT', 'goc', [.27, .3, .2]).khop('tayP', 'goc', [-.27, .3, .2]).khop('chanT', 'goc', [.27, .3, -.23]).khop('chanP', 'goc', [-.27, .3, -.23]);

// ---- thân, khe bỏ tiền ----
const KZ = .13, khe = (dx, dz) => hop([0, 1.24, KZ], [.2 + dx, .14, .048 + dz], .03);
const em = (a, b, v) => { v = min(1, max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
// da nửa trước trượt theo đầu (vùng quanh khe tiền thì không), nên bóng dưới mõm và tai đi theo mặt khi nó gật
m.mieng('than', 'do', [cau(O, R), khoet(Object.assign(khe(0, 0), { k: .03 }))], { o: .036, sai: .0032, non: .003, khop2: 'dau', tron: (x, y, z) => em(-.26, .06, z) * (y > O[1] ? em(.2, .36, hypot(x, z - KZ)) : 1) });
m.mieng('than', 'khe', [chi(cau(O, R - .045), khe(.03, .03))], { o: .024, non: 0, bong: .2, vet: 0 });

// ---- đồng xu vàng lỗ vuông ----
const X = [.02, 1.41, .13], XR = .165, xz = 11; // xz: nghiêng sang bên
m.mieng('xu', 'xu', [tru(X, XR - .012, .012, .008, { xoay: [90, 0, 0] }), khoet(hop(X, [.045, .045, .1], .006, { xoay: [0, 0, -xz] }))], { o: .016, k: .01, bong: .65, non: 0 });
m.mieng('xu', 'xu2', [vong(X, XR - .012, .024, { xoay: [90, 0, 0] })], { o: .013, bong: .7, non: 0, sai: .0024 });
m.mieng('xu', 'xu2', [hop(X, [.07, .07, .029], .012, { xoay: [0, 0, -xz] }), khoet(hop(X, [.043, .043, .1], .006, { xoay: [0, 0, -xz] }))], { o: .014, k: .01, bong: .7, non: .001 });

// ---- mõm, lỗ mũi, miệng, má ----
const MU = [0, .635, .565], mui = (a, b, h, bo) => tuy((x, y, z) => { x -= MU[0]; y -= MU[1]; z -= MU[2]; const k0 = hypot(x / a, y / b), k1 = hypot(x / (a * a), y / (b * b)), e = (k1 < 1e-6 ? -b : k0 * (k0 - 1) / k1) + bo, q = abs(z + .02 * (x * x / (a * a))) - h + bo; return (min(max(e, q), 0) + hypot(max(e, 0), max(q, 0)) - bo) * .9; }, [MU[0] - a, MU[1] - b, MU[2] - h - .02], [MU[0] + a, MU[1] + b, MU[2] + h]);
const lm = (r, z) => [1, -1].map(s => cau([.082 * s, .642, z], r, { xoay: [0, 0, -8 * s] }));
m.mieng('dau', 'hong', [mui(.21, .15, .125, .055), ...lm([.036, .05, .05], .695).map(khoet)], { o: .022, k: .03, sai: .0016, non: .002 });
m.mieng('dau', 'mui', lm([.042, .056, .03], .646), { o: .018, k: 0, non: 0, vet: 0, bong: .3 });
m.mieng('dau', 'den', [day([-.1, -.057, 0, .057, .1].map((x, i) => { const y = .412 - [0, .036, .05, .036, 0][i], [p, t] = tq(x, y); return mat(p, t, .006); }), [.014, .018, .019, .018, .014], { k: 0 })], { o: .014, vet: 0, non: 0, sai: .0012 });
for (const s of [1, -1]) {
  const [cp, ct] = tq(.36 * s, .655); m.mieng('dau', 'hong', [dia(cp, ct, [.07, .045, .02])], { o: .016, k: 0, non: .001, sai: .0016, sang: .08 });
  // mắt: hạt đen dẹt, tròng hồng ở dưới, đốm trắng
  const [ep, et] = tq(.21 * s, .827), p = mat(ep, et, -.004), r = xoayCau(p), ME = [.082, .098, .042]; r[0] *= .55; const w = (u, v) => ME[2] * sqrt(max(0, 1 - (u / ME[0]) ** 2 - (v / ME[1]) ** 2));
  const tren = (u, v, rr, mau, o) => { const z = w(u, v), n = [u / ME[0] ** 2, v / ME[1] ** 2, z / ME[2] ** 2], l = hypot(...n); m.mieng('mat', mau, [cau(cong(p, xm([u, v, z], r)), rr, { xoay: xoayTheo(xm(n.map(k => k / l), r)) })], Object.assign({ k: 0, bong: .9, vet: 0, non: 0, o: .0095, sai: .0008 }, o)); };
  m.mieng('mat', 'den', [cau(p, ME, { xoay: r })], { k: 0, bong: .95, vet: 0, non: 0, o: .018, sai: .0014 });
  tren(.003 * s, -.049, [.045, .031, .01], 'hong2', { bong: .6, sai: .0013 }); tren(s > 0 ? -.03 : -.014, .037, [.029, .031, .013], 'trang', { sang: .25 });
  // mắt khép: mi đỏ che mắt đã bóp dẹt, nét cong dán lên
  const mi = [.09, .054, .05]; m.mieng('nham', 'do', [cau(p, mi, { xoay: r })], { o: .02, non: .001 });
  m.mieng('nham', 'den', [day([-1.05, -.6, 0, .6, 1.05].map(k => { const u = k * .08, v = -.018 - .023 * (1 - k * k * .9); return cong(p, xm([u, v, mi[2] * sqrt(max(0, 1 - (u / mi[0]) ** 2 - (v / mi[1]) ** 2)) + .003], r)); }), [.01, .015, .0175, .015, .01], { k: 0 })], { o: .013, vet: 0, non: 0, sai: .0014 });
}

const MAT_ = () => m.mieng_.filter(q => ['dau', 'mat', 'nham'].includes(m.xuong_[q.kh].ten)); let matMui = MAT_(); // các miếng của khuôn mặt (chưa có tai)
// ---- tai lót hồng ----
const TA = [.27, .98, .13], TB = [.63, 1.245, .2], TN = [-.15, .15, 1];
const TAI = [la(TA, TB, .17, .05, { phap: TN, cong: -.03 }), cau([.38, 1.05, .12], [.11, .15, .08], { xoay: [0, 0, -40] })], LOT = la([.375, 1.055, .198], [.585, 1.21, .226], .1, .024, { phap: TN, cong: -.02 });
for (const f of [a => a, guong]) { m.mieng('dau', 'do', f(TAI), { o: .024, k: .04, sai: .003 }); m.mieng('dau', 'hong', [f(LOT)], { o: .017, non: .002, sai: .002 }); }

// ---- hoa năm cánh và chấm trắng ép lên thân ----
const hoa = (kh, phi, te, k = 1, g = 0) => { const c = mat(phi, te), r = xoayCau(c), P = [0, 1, 2, 3, 4].map(i => { const a = (i * 72 + 90 + g) * D, q = cong(c, xm([cos(a) * .056 * k, sin(a) * .056 * k, 0], r)), v = q.map((t, j) => t - O[j]), l = hypot(...v); return cau(v.map((t, j) => O[j] + t / l * R), [.047 * k, .047 * k, .022], { xoay: xoayTheo(v.map(t => t / l)) }); }); m.mieng(kh, 'vang', [...P, dia(phi, te, [.045 * k, .045 * k, .022])], { o: .017, k: .012, non: .001, sai: .004, sang: .14 }); m.mieng(kh, 'trang', [dia(phi, te, [.036 * k, .036 * k, .016], .014)], { o: .014, k: 0, non: 0, sai: .0018, sang: .15 }); };
const cham = (kh, ds) => m.mieng(kh, 'trang', ds.map(([a, b]) => dia(a, b, [.03, .03, .02])), { o: .015, k: 0, non: 0, sai: .003, sang: .15 });
const soTai = m.mieng_.length, [hp, ht] = tq(.37, .41); hoa('dau', hp, ht, 1.05); hoa('dau', -hp, ht, 1.05);
hoa('than', 108, 6, 1.15, 20); hoa('than', -108, 6, 1.15, -20); hoa('than', 152, 38, .95, 10); hoa('than', -152, -26, 1.0, 30);
const [d1, e1] = tq(.21, .275), [d2, e2] = tq(.5, .585); cham('dau', [[d1, e1], [-d1, e1], [d2, e2], [-d2, e2]]);
cham('than', [[92, 38], [-92, 38], [128, -24], [-128, -24], [140, 14], [-140, 14], [172, -32], [-160, 42], [90, -28], [-90, -28]]);

// ---- chân ngắn, đế sẫm ----
const DAT = .04; // cả con hạ xuống chừng này ở cuối file, nên chân dựng từ y = DAT
const chan = (x, z) => [[que([x, .13, z], [x * .95, .36, z * .9], .132, .13), khoet(hop([x, DAT - .1, z], [.3, .14, .3], .01))], [tru([x, DAT + .036, z], .119, .026, .014, { r2: .117 }), khoet(Object.assign(que([x, 0, z + .142], [x, .13, z + .142], .02), { k: .015 }))]];
for (const [t, x, z] of [['tayT', .275, .22], ['tayP', -.275, .22], ['chanT', .275, -.25], ['chanP', -.275, -.25]]) { const [a, b] = chan(x, z); m.mieng(t, 'do', a, { o: .028, sai: .0024, non: .002 }); m.mieng(t, 'do2', b, { o: .019, sai: .0025, non: .001 }); }

// ---- đuôi xoắn ----
const DU = []; for (let i = 0; i <= 15; i++) { const t = i / 15, a = t * 600 * D, q = .072 * min(1, t * 4) * (1 - .25 * t); DU.push([-sin(a) * q, .775 - cos(a) * q * 1.05 + .02 * t, -.55 - .25 * t]); }
m.mieng('duoi', 'do', [day(DU, DU.map((_, i) => .046 - .02 * i / 15), { n: 2 })], { o: .02, non: .002, sai: .0025 });

// ngửa khuôn mặt lên một chút quanh tâm thân, vì máy quay nhìn từ trên xuống
const NG = 8 * D, cN = cos(NG), sN = sin(NG), ngua = v => { const y = v[1] - O[1], z = v[2]; return [v[0], O[1] + y * cN + z * sN, z * cN - y * sN]; };
matMui = matMui.concat(MAT_().filter(q => m.mieng_.indexOf(q) >= soTai)); for (const q of matMui) { const d = q.d; q.d = (x, y, z) => { y -= O[1]; return d(x, O[1] + y * cN - z * sN, z * cN + y * sN); }; const G = [0, 1, 2, 3].map(i => ngua([0, i & 1 ? q.hi[1] : q.lo[1], i & 2 ? q.hi[2] : q.lo[2]])); for (const j of [1, 2]) { q.lo[j] = min(...G.map(g => g[j])); q.hi[j] = max(...G.map(g => g[j])); } }
for (const k of m.xuong_) if (k.ten === 'mat' || k.ten === 'nham') k.at = ngua(k.at).map(v => +v.toFixed(4));
// hạ cả con xuống cho chân ngắn lại
const ha = v => [v[0], +(v[1] - DAT).toFixed(4), v[2]]; for (const q of m.mieng_) { const d = q.d; q.d = (x, y, z) => d(x, y + DAT, z); q.lo = ha(q.lo); q.hi = ha(q.hi); } for (const k of m.xuong_) if (k.cha >= 0) k.at = ha(k.at);
m.diem = { cao: 1.56, tam: ha(O), mieng: ha(ngua([0, .635, .69])).map(v => +v.toFixed(3)), tay: [.275, .05, .35], beo: .42 };
await xuat(m);
