// ===== Tivi Lồi (thú canh, một dáng): tivi vỏ gỗ, màn kính lồi, khăn ren phủ nóc, hai râu ăng ten làm tay =====
// Theo hình vẽ tivi() trong gamenow/art3.js: x = (X - 100) * .0093. Hình chỉ có mặt trước: đít đèn hình có khe tản nhiệt, vòng dây điện, vân gỗ là tự nghĩ.
// Khớp: than là cái đế gỗ, dau là cả cái hộp (gật, lắc trên đế). Riêng: mieng (miệng răng cưa), soc (hai vạch sóng trên màn), num1, num2 (núm vặn, quay quanh z), duoi (vòng dây điện treo sau lưng)
import { Mo, xuat, cau, que, hop, tien, khoet, tuy, chi, mtx, nhieu } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, atan2, sqrt, floor, round, sign } = Math, D = PI / 180;
const MAU = { go: '#a4693a', go2: '#6a3d1e', go3: '#7f4c27', nep: '#c98d58', man: '#7fd6dc', vach: '#3c93a6', sang: '#e9fdfd', khung: '#332d3d', vang: '#ffd75e', do: '#e4574c', bac: '#c9d2d6', bac2: '#8d949b', bac3: '#5c6570', ren: '#fffdf3', ren2: '#cbbd98', num: '#e6c497', muc: '#2a1820', trang: '#fffdf4', ma: '#e88f86', nhua: '#6d5850', nhua2: '#2c2429', day: '#3a3440' };

// ---- đồ nghề nhỏ ----
const em = (a, b, v) => { v = min(1, max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); }, tron = (a, b, t) => a + (b - a) * t;
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); }, ra = (p, n, k) => p.map((v, i) => v + n[i] * k), tich = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, dayDeu = (n, a = 0, b = 1) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
const gop = (ds, k) => tuy((x, y, z) => { let d = 1e9; for (const p of ds) d = d > 1e8 ? p.d(x, y, z) : smin(d, p.d(x, y, z), p.k ?? k); return d; }, [0, 1, 2].map(i => min(...ds.map(p => p.lo[i])) - k * .3), [0, 1, 2].map(i => max(...ds.map(p => p.hi[i])) + k * .3));
const huong = (f, p) => { const e = .004; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.2) => { h = chuan(h); let t = xa; for (let i = 0; i < 140; i++) { const d = f.d(...o.map((v, j) => v + h[j] * t)); if (d < .0004) break; t -= d * .75; } const p = ra(o, h, t); return { p, n: huong(f, p) }; }; // đi từ ngoài vào theo hướng h, chạm mặt khối ở đâu
const xoayTheo = n => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, 0];
const giua = (P, t) => { const x = min(.99999, max(0, t)) * (P.length - 1), i = floor(x), a = P[i], b = P[i + 1]; return a.map((v, j) => v + (b[j] - v) * (x - i)); };

/* Mo có thêm mấy kiểu miếng dựng lưới thẳng (gọn hơn nướng khối), vẫn tính chỗ tối ở khe như miếng thường:
   tam: tấm đất theo hàm f(u, v); ong: con đất nửa tròn dán theo đường; vien: viên dẹt ấn lên mặt khối; bong(): khối chỉ để tính chỗ tối; xoaySau: nghiêng cả nhóm khớp sau khi nặn */
function dung(id, o = {}) {
  const m = new Mo(id, { mau: MAU, o: .036, k: .05, non: .006, bong: .32, sai: .0042, ...o }), VE = [], GIA = []; let nay = null;
  const ten = p => m.xuong_[p.kh].ten, boQua = (a, b) => b === 'nham' && a !== 'nham' || a === 'nham' && b === 'mat' || (m.roi || []).some(r => r.test(b) && !r.test(a));
  m.chung = (x, y, z) => { let d = 1e9; for (const q of [...m.mieng_, ...GIA]) { const bx = max(q.lo[0] - x, 0, x - q.hi[0]), by = max(q.lo[1] - y, 0, y - q.hi[1]), bz = max(q.lo[2] - z, 0, z - q.hi[2]), b = hypot(bx, by, bz); if (b >= d || b >= .5 || (nay && boQua(nay, q.ten || (q.ten = ten(q)))) || q.tru && q.tru === m.dangVe) continue; const v = q.d(x, y, z) + (q.them || 0); if (v < d) d = v; } return d; };
  m.bongGia = (khop, p, o = {}) => GIA.push({ ...p, ten: khop, ...o });
  const toi = (p, n) => { let oc = 0; for (const [h, w] of [[.025, 1], [.06, .8], [.12, .6], [.22, .42], [.36, .28]]) { const d = min(m.chung(...ra(p, n, h)), p[1] + n[1] * h + .01); oc += min(1, max(0, (h - d) / h)) * w; } return min(1, max(.12, 1 - oc / 3.1 * 1.25)); };
  const cho = (khop, mau, o) => { const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), k2 = o.khop2 ? m.ix(o.khop2) : kh; return (V, p, n, s) => { V.push([...p, ...n, ...c, s, o.bong ?? .3, o.sang || 0, kh, k2, o.khop2 ? min(1, max(0, o.tron(...p))) : 0, o.vet ?? 1]); }; };
  m.tam = (khop, mau, U, W, f, o = {}) => VE.push((V, T) => { nay = khop; m.dangVe = o.nhom; const dat = cho(khop, mau, o), b0 = V.length, nu = U.length, e = .003, lat = o.lat || 1;
    for (const v of W) for (const u of U) { const p = f(u, v), d = (a, b) => a.map((t, i) => t - b[i]), u1 = o.kin ? u + e : min(U[nu - 1], u + e), u0 = o.kin ? u - e : max(U[0], u - e), v1 = min(W[W.length - 1], v + e), v0 = max(W[0], v - e); let n = chuan(tich(d(f(u1, v), f(u0, v)), d(f(u, v1), f(u, v0))).map(t => t * lat)); if (o.phap) n = o.phap(u, v, n); dat(V, p, n, max(typeof o.ao === 'function' ? o.ao(u, v) : o.ao || .12, toi(p, n) * (o.toi ? o.toi(u, v) : 1))); }
    const nk = o.kin ? nu : nu - 1; for (let j = 0; j < W.length - 1; j++) for (let i = 0; i < nk; i++) { const a = b0 + j * nu + i, b = b0 + j * nu + (i + 1) % nu, c = a + nu, g = b + nu; lat > 0 ? T.push(a, b, c, b, g, c) : T.push(a, c, b, b, c, g); } });
  // P: [điểm, hướng mặt, nửa bề ngang]
  m.ong = (khop, mau, P, o = {}) => VE.push((V, T) => { nay = khop; m.dangVe = o.nhom; const dat = cho(khop, mau, o), K = o.canh || 4, mo = (o.mo || 100) * D, b0 = V.length, L = P.length;
    P.forEach(([p, n, r], i) => { const a = P[o.kin && i === 0 ? L - 2 : max(0, i - 1)][0], b = P[o.kin && i === L - 1 ? 1 : min(L - 1, i + 1)][0], t = chuan(b.map((v, j) => v - a[j])), g = chuan(tich(t, n)), n1 = tich(g, t), dau = o.kin ? 0 : i === 0 ? -1 : i === L - 1 ? 1 : 0;
      for (let k = 0; k <= K; k++) { const w = -mo + 2 * mo * k / K, x = sin(w), y = cos(w), q = p.map((v, j) => v + (g[j] * x + n1[j] * y * (o.cao || 1)) * r), h = chuan([0, 1, 2].map(j => g[j] * x + n1[j] * y + t[j] * dau * .8)); dat(V, q, h, o.toi ? toi(q, h) * o.toi : max(o.ao || .3, toi(q, h)) * (mo > 2 ? 1 : .66 + .34 * max(0, y))); } });
    for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const a = b0 + i * (K + 1) + k, b = a + K + 1; T.push(a, a + 1, b, a + 1, b + 1, b); }
    if (!o.kin && !o.ho) for (const [i, dao] of [[0, 0], [L - 1, 1]]) for (let k = 1; k < K; k++) { const a = b0 + i * (K + 1); dao ? T.push(a, a + k, a + k + 1) : T.push(a, a + k + 1, a + k); } });
  m.vien = (khop, mau, f, p, n, rx, ry, h, o = {}) => { const M = mtx(xoayTheo(n)), g0 = o.goc || 0, A = dayDeu(o.canh || 20).slice(0, -1), R = o.vong || [1.05, .97, .8, .45, .001];
    m.tam(khop, mau, A, [...R].reverse(), (u, q) => { const a = u * 2 * PI, q1 = min(q, 1), x0 = cos(a) * rx * q1, y0 = sin(a) * ry * q1, x = x0 * cos(g0) - y0 * sin(g0), y = x0 * sin(g0) + y0 * cos(g0), w = cham(f, p.map((v, j) => v + M[j * 3] * x + M[j * 3 + 1] * y), n, .5).p, nen = (o.nen || []).reduce((s, [dx, dy, a2, b2, h2]) => s + h2 * sqrt(max(0, 1 - ((x + dx) / a2) ** 2 - ((y + dy) / b2) ** 2)), 0); return ra(w, n, nen + (q > 1 ? -.02 : h * sqrt(max(0, 1 - q * q)))); },
      { kin: 1, lat: -1, vet: 0, ...o, phap: (u, q, k) => { if (q < .01) return n; if (q <= 1) return k; const a = u * 2 * PI + g0, x = cos(a), y = sin(a) * rx / ry; return chuan(n.map((v, j) => v * .5 + M[j * 3] * x + M[j * 3 + 1] * y)); } }); };
  // mảng đất dẹt trên mặt khối, giữa hai mép tren(x) và duoi(x), x từ a tới b
  m.mang = (khop, mau, f, a, b, tren_, duoi, h, o = {}) => m.tam(khop, mau, dayDeu(o.nu || 14, 0, 1), [-.12, 0, .12, .5, .88, 1, 1.12], (u, v) => { const x = tron(a, b, u), c = min(1, max(0, v)), y = tron(duoi(x), tren_(x), c), q = cham(f, [x, y, 0], [0, 0, 1]); return ra(q.p, q.n, v < 0 || v > 1 ? -.015 : h * (.35 + .65 * sin(PI * c) ** .5)); }, { vet: 0, phap: (u, v, k) => v < 0 ? [0, -.8, .6] : v > 1 ? [0, .8, .6] : k, ...o });
  const goiCu = m.goi.bind(m); m.goi = (V, T, dem) => { for (const f of VE) f(V, T); nay = null; if (m.xoaySau) for (const v of V) { const r = m.xoaySau(m.xuong_[v[12]].ten, v); if (r) for (let i = 0; i < 6; i++) v[i] = r[i]; } return goiCu(V, T, dem); };
  m.xong = async () => { for (const p of m.mieng_) { const c = p.c; Object.defineProperty(p, 'c', { get() { nay = ten(p); return c; } }); } return xuat(m); };
  return m;
}

// ---- mắt ---- (sang giữ dưới .3: trên mức đó vật liệu đất coi là lửa và làm rung)
const khung = (f, x, y, bot = 1) => { const q = cham(f, [x, y, 0], [0, 0, 1]), n = chuan([q.n[0] * bot, q.n[1] * bot, q.n[2]]), M = mtx(xoayTheo(n)); return { p: q.p, n, M, dat: (u, v) => q.p.map((t, j) => t + M[j * 3] * u + M[j * 3 + 1] * v), len: (u, v, h) => ra(cham(f, q.p.map((t, j) => t + M[j * 3] * u + M[j * 3 + 1] * v), n, .5).p, n, h) }; };
const vom = (u, v, a, b, h) => h * sqrt(max(0, 1 - (u / a) ** 2 - (v / b) ** 2));
function matNham(m, k, f, da, rx, ry, h, vo = -.25) { // mí khép: vòm da che hết mắt, một nét cong
  m.vien('nham', da, f, k.p, k.n, rx, ry, h, { canh: 20, vong: [1.04, .95, .75, .4, .001], vet: 1, ao: .72 });
  m.ong('nham', 'muc', dayDeu(10, -1, 1).map(t => { const u = t * rx * .8, v = ry * (vo - .26 + .52 * t * t); return [k.len(u, v, vom(u, v, rx, ry, h) - .001), chuan(k.n.map((q, j) => q + k.M[j * 3] * u * 3 + k.M[j * 3 + 1] * v * 3)), .019 - abs(t) * .008]; }), { canh: 4, bong: .4, vet: 0 });
}
const conDat = (m, khop, mau, f, D2, r, o = {}) => { const P = dayDeu(o.n || 8).map(t => { const [x, y] = o.cong ? o.cong(t) : giua(D2, t), q = cham(f, [x, y, 0], [0, 0, o.sau ? -1 : 1]); return [ra(q.p, q.n, o.nhoi || 0), q.n, typeof r === 'function' ? r(t) : r * (1 - .45 * abs(2 * t - 1) ** 3)]; }); m.ong(khop, mau, P, { ao: .6, ...o }); };
const bac2 = (a, b, c) => t => a.map((v, i) => (1 - t) ** 2 * v + 2 * t * (1 - t) * b[i] + t * t * c[i]);


const m = dung('tivi', { k: .04, bong: .34 }), CX = -.1, MY = .9;
m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .3, 0]).khop('dau', 'than', [0, .36, 0]).khop('mat', 'dau', [CX, MY, .52]).khop('nham', 'dau', [CX, MY, .52]).khop('mieng', 'dau', [CX, .7, .53]).khop('soc', 'dau', [CX, .84, .5]);
m.khop('num1', 'dau', [.555, 1.09, .42]).khop('num2', 'dau', [.555, .83, .42]).khop('duoi', 'dau', [.5, .98, -.36]);
m.khop('tayT', 'dau', [.05, 1.5, 0]).khop('tayP', 'dau', [-.05, 1.5, 0]).khop('chanT', 'goc', [.44, .3, 0]).khop('chanP', 'goc', [-.44, .3, 0]);
m.roi = [/^(tay|duoi)/];

// ---- hộp gỗ: phồng nhẹ các mặt như cái gối ----
const GO = tuy((x, y, z) => { y -= .87; z -= .03; const X = x / .7, Y = y / .57, Z = z / .37, k = (a, b) => 1 + .05 * (a * a + b * b); const a = abs(x) * k(Y, Z) - .7 + .13, b = abs(y) * k(X * .8, Z * .6) - .57 + .13, c = abs(z) * k(X, Y) - .37 + .13; return (hypot(max(a, 0), max(b, 0), max(c, 0)) + min(max(a, b, c), 0) - .13) * .92; }, [-.72, .28, -.36], [.72, 1.46, .42]);
// bè màn hình: hình thùng tròn góc, d2 tính trong mặt phẳng XY
const thung = (x, y, hx, hy, r) => { x -= CX; y -= .835; const a = abs(x) * (1 + .07 * (y / hy) ** 2) - hx + r, b = abs(y) * (1 + .07 * (x / hx) ** 2) - hy + r; return hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r; };
const VIEN = tuy((x, y, z) => { const e = thung(x, y, .535, .415, .16), l = abs(e + .055) - .055; return smax(l, abs(z - .42) - .09, .07) * .95; }, [CX - .54, .41, .32], [CX + .54, 1.26, .52]);
const KINH = tuy((x, y, z) => { const u = (x - CX) / .44, v = (y - .835) / .33; return smax((z - .45 - .145 * (1 - (u * u + v * v) * .5)) * .9, thung(x, y, .49, .37, .13), .03); }, [CX - .5, .45, .36], [CX + .5, 1.22, .605]);
const BANG = tuy((x, y, z) => { const a = abs(x - .56) - .115 + .05, b = abs(y - .87) - .43 + .05; return smax(GO.d(x, y, z) - .02, hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - .05, .025); }, [.44, .43, .2], [.69, 1.31, .45]);
m.mieng('dau', 'go', [GO], { o: .046, non: .007, sai: .0044 });
m.mieng('dau', 'go2', [chi(BANG, hop([.56, .87, .5], [.2, .6, .24], .01))], { o: .032, non: .003, sai: .003 });
m.mieng('dau', 'khung', [VIEN], { o: .03, non: .004, sai: .0044, bong: .5 });
m.mieng('dau', 'man', [chi(KINH, hop([CX, .84, .62], [.6, .5, .21], .01))], { o: .034, non: .002, sai: .0022, bong: .85, sang: .1, vet: 0 });
// nẹp gỗ sáng chạy vòng quanh chân hộp, thêm một nẹp ngắn trên góc trái như hình vẽ
const vanh = (y, r, mau) => m.ong('dau', mau, dayDeu(36).map(t => { const a = t * 2 * PI, q = cham(GO, [0, y, .03], [sin(a), 0, cos(a) * .75]); return [ra(q.p, q.n, -.002), q.n, r]; }), { canh: 3, kin: 1, cao: .8, ao: .5 });
vanh(.385, .03, 'nep');
// vân gỗ hai bên hông và trên lưng: con đất dẹt lượn quanh mắt gỗ
for (const s of [1, -1]) {
  const hong = (P, r) => m.ong('dau', 'go3', dayDeu(8).map(t => { const [z, y] = giua(P, t), q = cham(GO, [0, y, z], [s, 0, 0]); return [ra(q.p, q.n, -.003), q.n, r * (.12 + .88 * sin(PI * (.04 + .92 * t)) ** .7)]; }), { canh: 3, cao: .7, ao: .6 });
  hong([[.34, .62], [.2, .63], [.05, .56], [-.12, .5], [-.27, .5]], .022); hong([[.35, .76], [.2, .8], [.06, .72], [-.1, .64], [-.28, .65]], .024); hong([[.35, 1.2], [.18, 1.17], [.02, 1.2], [-.14, 1.24], [-.27, 1.24]], .022);
  hong([[.34, 1.07], [.22, 1.04], [.1, 1.08], [-.04, 1.1], [-.16, 1.03], [-.29, .9]], .024); hong([[-.28, .79], [-.14, .79], [-.02, .86], [.12, .92], [.32, .92]], .024);
  const q = cham(GO, [0, .985, -.01], [s, 0, 0]); m.vien('dau', 'go3', GO, q.p, q.n, .075, .042, .012, { canh: 14, ao: .6 });
}

// ---- mặt trên màn hình ----
for (const y of [.985, .715]) m.mang('soc', 'vach', KINH, CX - .43, CX + .43, () => y + .042, () => y - .042, .009, { nu: 14, bong: .8, sang: .08 });
{ const vet = (a, b, r) => m.ong('dau', 'sang', dayDeu(5).map(t => { const q = cham(KINH, [tron(a[0], b[0], t), tron(a[1], b[1], t), 0], [0, 0, 1]); return [ra(q.p, q.n, -.004), q.n, r]; }), { canh: 3, cao: .6, bong: .95, vet: 0, ao: .8, sang: .2 }); vet([CX - .4, 1.07], [CX - .27, 1.135], .022); vet([CX - .385, .985], [CX - .14, 1.155], .024); }
for (const s of [1, -1]) {
  const k = khung(KINH, CX + s * .172, MY, .8), RX = .108, RY = .128, H = .038; m.vien('mat', 'muc', KINH, k.p, k.n, RX, RY, H, { canh: 22, bong: .95 });
  m.vien('mat', 'vang', KINH, k.dat(0, -RY * .46), k.n, RX * .62, RY * .37, .009, { canh: 14, vong: [1.04, .9, .5, .001], bong: .85, sang: .22, nen: [[0, -RY * .46, RX, RY, H]] }); m.vien('mat', 'trang', KINH, k.dat(-.034, .046), k.n, .04, .042, .009, { canh: 12, vong: [1.04, .9, .001], bong: .9, sang: .25, nen: [[-.034, .046, RX, RY, H]] });
  matNham(m, k, KINH, 'man', .122, .118, .05); const q = khung(KINH, CX + s * .325, .765, .9); m.vien('dau', 'ma', KINH, q.p, q.n, .072, .044, .012, { canh: 14, vong: [1.05, .9, .5, .001], ao: .7, sang: .08 });
}
{ const Z = [[-.17, .672], [-.103, .728], [-.034, .655], [.034, .728], [.102, .655], [.165, .712]], P = dayDeu(20).map(t => giua(Z, t)).map(([x, y], i, A) => { const a = A[max(0, i - 1)], b = A[min(20, i + 1)]; return [(x * 2 + a[0] + b[0]) / 4, (y * 2 + a[1] + b[1]) / 4]; }); m.ong('mieng', 'muc', P.map(([x, y]) => { const q = cham(KINH, [CX + x, y, 0], [0, 0, 1]); return [ra(q.p, q.n, .004), q.n, .026]; }), { canh: 4, bong: .5, vet: 0, ao: .8 }); }

// ---- núm vặn và khe loa ----
[['num1', 1.09, 30], ['num2', .83, -60]].forEach(([kh, y, g]) => { const q = cham(BANG, [.555, y, 0], [0, 0, 1]), n = chuan([q.n[0] * .5, q.n[1] * .5, q.n[2]]), M = xoayTheo(n), c = ra(q.p, n, .025);
  m.mieng(kh, 'muc', [tien(ra(q.p, n, 0), [[0, -.03], [.098, -.03], [.098, .01], [0, .01]], .012, { xoay: [M[0] + 90, M[1], 0] })], { o: .03, non: .002, sai: .004 });
  m.mieng(kh, 'num', [tien(c, [[0, -.02], [.085, -.02], [.072, .04], [0, .048]], .014, { xoay: [M[0] + 90, M[1], 0] })], { o: .024, non: .002, sai: .0022, bong: .45 });
  const e = [sin(g * D), cos(g * D), 0]; m.ong(kh, 'muc', dayDeu(3).map(t => [ra(ra(c, n, .056), e, tron(-.03, .072, t)), n, .017]), { canh: 3, vet: 0, ao: .8 }); });
for (const y of [.64, .565, .49]) m.ong('dau', 'nhua2', dayDeu(4).map(t => { const q = cham(BANG, [tron(.485, .63, t), y, 0], [0, 0, 1]); return [ra(q.p, q.n, -.004), q.n, .019]; }), { canh: 3, cao: .7, vet: 0, ao: .5 });

// ---- khăn ren: tấm vải trải theo mặt hộp (X ngang, Z đi ra trước rồi rũ xuống), mép răng cưa ----
const BX = dayDeu(14, -.58, .58), BZ = .025, BANGT = BX.map(X => [1, -1].map(s => { let q = cham(GO, [X, .87, .03], [0, 1, 0]), p = [X, q.p[1], .03], P = [{ p, n: q.n }], t = [0, 0, s]; for (let i = 0; i < 30; i++) { const n = huong(GO, p), k = t[1] * n[1] + t[2] * n[2]; t = chuan([0, t[1] - n[1] * k, t[2] - n[2] * k]); p = ra(p, t, BZ); const d = GO.d(...p), n2 = huong(GO, p); p = [X, ...ra(p, n2, -d).slice(1)]; P.push({ p, n: n2 }); } return P; }));
const trai = (X, Z) => { const x = min(13.999, max(0, (X + .58) / 1.16 * 14)), i = floor(x), w = Z < 0 ? 1 : 0, z = min(28.99, abs(Z) / BZ), j = floor(z), L = (a, b, t) => a.map((v, q) => v + (b[q] - v) * t), g = q => L(L(BANGT[i][w][j][q], BANGT[i][w][j + 1][q], z - j), L(BANGT[i + 1][w][j][q], BANGT[i + 1][w][j + 1][q], z - j), x - i); return { p: g('p'), n: chuan(g('n')) }; };
const RANG = 18, VK = (() => { const P = dayDeu(240).map(t => { const a = t * 2 * PI, c = sin(a), s = cos(a), e = (abs(c) ** 4 + abs(s) ** 4) ** (-1 / 4); return [c * e * .475, s * e * (s > 0 ? .495 : .445)]; }), L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return { P, L }; })(); // khung chữ nhật tròn góc
const mep = u => { const l = ((u % 1 + 1) % 1) * VK.L[240]; let i = 1; while (i < 240 && VK.L[i] < l) i++; const t = (l - VK.L[i - 1]) / (VK.L[i] - VK.L[i - 1]); return VK.P[i - 1].map((v, j) => v + (VK.P[i][j] - v) * t); };
{ const rang = u => 1 - (2 * abs((u * RANG % 1 + 1) % 1 - .5)) ** 1.6, f = (u, v) => { const c = min(1, v), [ex, ez] = mep(u), t = rang(u), k = c < .86 ? c : c + (c - .86) / .14 * (t - .45) * .2, L = hypot(ex, ez), X = ex * k, Z = ez * k, q = trai(X, Z), ho = max(0, abs(Z) - .4) * .22, gon = .006 * sin(u * 2 * PI * 9) * c; return ra(q.p, q.n, (v > 1 ? -.02 : .03 - .01 * c * c) + ho + gon); };
  m.tam('dau', 'ren', dayDeu(RANG * 4).slice(0, -1), [.001, .5, .72, .86, 1, 1.02], f, { kin: 1, lat: -1, bong: .15, ao: .5, phap: (u, v, n) => { if (v < .01) return [0, 1, 0]; const [ex, ez] = mep(u), q = trai(ex * min(v, 1), ez * min(v, 1)); return v > 1 ? chuan([ex * 2, q.n[1] * .3 - (abs(ez) > .45 ? .5 : 0), ez * 2]) : chuan(q.n.map((t, i) => t * 1.5 + n[i] * (n[0] * q.n[0] + n[1] * q.n[1] + n[2] * q.n[2] > 0 ? 1 : 0))); } });
  // lỗ ren và đường chỉ
  for (let i = 0; i < RANG; i++) { const u = (i + .5) / RANG, [ex, ez] = mep(u), X0 = ex * .95, Z0 = ez * .95; m.tam('dau', 'ren2', dayDeu(6).slice(0, -1), [.001, 1.1], (a, r) => { const X = X0 + cos(a * 2 * PI) * .021 * r, Z = Z0 + sin(a * 2 * PI) * .023 * r, q = trai(X, Z); return ra(q.p, q.n, r > 1 ? .024 : .036 + max(0, abs(Z) - .4) * .22); }, { kin: 1, lat: 1, vet: 0, ao: .8, phap: (a, r, n) => trai(X0, Z0).n }); }
  m.ong('dau', 'ren2', dayDeu(30).map(t => { const [ex, ez] = mep(t), q = trai(ex * .76, ez * .76); return [ra(q.p, q.n, .022), q.n, .016]; }), { canh: 3, kin: 1, cao: .8, ao: .7 }); }

// ---- bầu ăng ten và hai râu ----
m.mieng('dau', 'bac3', [tien([0, 1.475, 0], [[0, -.05], [.17, -.05], [.165, .0], [.12, .03], [0, .03]], .02)], { o: .034, non: .003, sai: .004, bong: .5 });
m.mieng('dau', 'bac2', [cau([0, 1.5, 0], [.135, .095, .12])], { o: .03, non: .003, sai: .003, bong: .6 });
for (const [t, s, b] of [['T', 1, [.475, 1.835, .06]], ['P', -1, [-.455, 1.85, -.07]]]) {
  const a = [.045 * s, 1.5, 0], u = chuan(b.map((v, i) => v - a[i])), L = hypot(...b.map((v, i) => v - a[i])), at = l => ra(a, u, l * L), n = chuan(tich(u, [0, 0, 1])).map(v => v * s);
  m.ong('tay' + t, 'bac', [[0, .041], [.44, .039], [.445, .031], [.92, .029]].map(([l, r]) => [at(l), n, r]), { mo: 180, canh: 5, bong: .7, vet: 0, ao: .5 });
  m.ong('tay' + t, 'bac3', [[.405, .03], [.41, .052], [.46, .052], [.465, .03]].map(([l, r]) => [at(l), n, r]), { mo: 180, canh: 6, bong: .6, vet: 0 });
  m.mieng('tay' + t, 'do', [cau(at(1), .072)], { o: .028, non: .003, sai: .003, bong: .7 });
}

// ---- đít đèn hình: thon dần ra sau, khe tản nhiệt xẻ ngang lưng và trên dốc ----
const DIT = tuy((x, y, z) => { const t = min(1, max(0, (-.28 - z) / .44)), hx = tron(.47, .33, t ** 1.3), hy = tron(.43, .27, t ** 1.3), a = abs(x - CX) - hx + .1, b = abs(y - .87 + .03 * t) - hy + .1; return smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - .1) * .9, abs(z + .45) - .27, .09); }, [CX - .5, .4, -.74], [CX + .5, 1.34, -.16]);
const khe = [...[1.03, .945, .86, .775].map(y => hop([CX, y, -.74], [.21, .017, .07], .012)), ...[-.41, -.485, -.56].map(z => hop([CX, 1.27, z], [.24, .16, .017], .012))].map(khoet);
m.mieng('dau', 'nhua', [chi(DIT, hop([CX, .87, -.62], [.6, .6, .36], .01)), ...khe], { o: .026, k: .02, non: .003, sai: .0045, bong: .4 });
m.mieng('dau', 'nhua2', [tuy((x, y, z) => DIT.d(x, y, z) + .055, DIT.lo, DIT.hi)], { o: .055, non: 0, sai: .01, vet: 0 });
m.mieng('dau', 'nhua2', [tien([CX, .68, -.72], [[0, -.04], [.085, -.04], [.075, .04], [0, .045]], .015, { xoay: [-90, 0, 0] })], { o: .03, non: .002, sai: .004 });
for (const [x, y] of [[-.6, 1.32], [.55, 1.32], [-.6, .5], [.58, .5]]) { const q = cham(GO, [x, y, 0], [0, 0, -1]); m.vien('dau', 'bac', GO, q.p, q.n, .034, .034, .014, { canh: 9, vong: [1.05, .9, .001], bong: .7 }); }

// ---- vòng dây điện buộc chun, treo sau lưng ----
{ const c = [.52, .8, -.4], v = (R1, R2, dz, n = 18) => dayDeu(n).map(t => { const a = t * 2 * PI; return [[c[0] + cos(a) * R1 * (1 + .25 * max(0, -sin(a))), c[1] + sin(a) * R2, c[2] + dz], [cos(a) * .3, sin(a) * .3, -1], .031]; }); for (const [R1, R2, dz] of [[.088, .18, .0], [.105, .2, -.04]]) m.ong('duoi', 'day', v(R1, R2, dz).map(([p, n, r]) => [p, chuan(n), r]), { canh: 5, mo: 170, kin: 1, bong: .5, ao: .4 });
  m.ong('duoi', 'do', dayDeu(10).map(t => { const a = t * 2 * PI; return [[c[0] + cos(a) * .135, c[1] + .02, c[2] - .025 + sin(a) * .06], chuan([cos(a), 0, sin(a) * 1.6]), .024]; }), { canh: 3, kin: 1, mo: 110 });
  m.mieng('duoi', 'day', [que([.55, .63, -.45], [.55, .5, -.45], .035, .05), hop([.55, .5, -.45], [.052, .045, .036], .02)], { o: .028, non: .002, sai: .004 }); for (const d of [-1, 1]) m.ong('duoi', 'bac', [[[.55 + d * .024, .47, -.45], [0, 0, -1], .012], [[.55 + d * .024, .4, -.45], [0, 0, -1], .012]], { canh: 4, mo: 180, bong: .8 });
  m.mieng('dau', 'bac3', [que([.52, .99, -.3], [.52, .99, -.44], .024), que([.52, .99, -.44], [.52, 1.03, -.45], .024)], { o: .026, non: 0, sai: .004 }); }

// ---- đế gỗ, lõi giấu trong hộp (hộp gật thì không hở), bốn chân xiên ----
m.mieng('than', 'go2', [hop([0, .315, .02], [.55, .05, .28], .04)], { o: .05, non: .004, sai: .006 }); m.mieng('than', 'nhua2', [hop([0, .42, .02], [.5, .12, .2], .05)], { o: .08, non: 0, sai: .012, vet: 0 });
for (const [t, s] of [['T', 1], ['P', -1]]) for (const z of [1, -1]) { const a = [s * .41, .42, z * .18 + .02], b = [s * .56, .07, z * .33 + .02]; m.mieng('chan' + t, 'go2', [que(a, b, .085, .066)], { o: .034, non: .005, sai: .004 }); m.mieng('chan' + t, 'nep', [chi(que(giua([a, b], .72), b, .086, .08), hop([0, .5, 0], [2, .5, 2], .01))], { o: .03, non: .003, sai: .004 }); }

m.diem = { cao: 1.9, tam: [0, .88, .02], mieng: [CX, .7, .62], tay: [.5, 1.86, .06], beo: .85 };
await m.xong();
