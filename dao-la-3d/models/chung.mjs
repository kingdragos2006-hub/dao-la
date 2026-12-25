// ===== Bánh Chưng: chung (Bé Chưng), chung1 (Cụ Chưng, bánh to hở miếng nếp và nhân), chung2 (Anh Tét, bánh tét nằm ngang, mặt là khoanh vừa cắt) =====
// Theo hình vẽ chung() trong gamenow/art.js, art3.js: ô 200 đổi ra 3D bằng x = (X - 100) * S, y = (184 - Y) * S. Lưng, hông, nắp gói là tự nghĩ: lá gấp mép như gói bánh thật, lạt hai chiều.
// Bánh vuông là miếng dày cỡ 6 phần chứ không phải khối lập phương. Thân uốn mềm theo khớp dau (phần dưới theo than, phần trên theo dau) nên cúi đầu là cả cái bánh gập xuống.
// Chạy: node models/chung.mjs [chung chung1 chung2]
import { Mo, xuat, cau, que, hop, day, tuy, khoet, mtx, nhieu, congQua } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, atan2, sqrt, floor, exp, sign } = Math, D = PI / 180, LAM = process.argv.slice(2), lam = k => !LAM.length || LAM.includes(k);
const MAU = { la: '#549240', la2: '#37692f', la3: '#83ba5a', la4: '#69a64c', gan: '#34682b', gan3: '#5b9440', lat: '#ecd29a', lat2: '#b8935a', do: '#cf3f2b', nep: '#d6e6a0', nep2: '#fff8df', dau: '#eeb63a', thit: '#d98a6c', trang: '#fffdf4', muc: '#2a1820', ngoc: '#6da34a', ma: '#e58a72',
  tet: '#4d8f3c', tet2: '#2c5c2a', tet3: '#69a94b', soi: '#f3e2b8', com: '#eef0cc', com2: '#a8bf74', vang: '#f2c64a', hong: '#d98a7a', vai: '#f4f1e8', cham: '#2c2a35', vienMat: '#4a2c22' };

// ---- đồ nghề nhỏ ----
const em = (a, b, v) => { v = min(1, max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); }, tron = (a, b, t) => a + (b - a) * t, kep = (v, a, b) => max(a, min(b, v));
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, smax = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return max(a, b) + h * h * k * .25; };
const chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); }, ra = (p, n, k) => p.map((v, i) => v + n[i] * k), tich = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], cham3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, dayDeu = (n, a = 0, b = 1) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
const huong = (f, p) => { const e = .005; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.3) => { h = chuan(h); let t = xa; for (let i = 0; i < 160; i++) { const d = f.d(...ra(o, h, t)); if (d < .0004) break; t -= d * .8; } const p = ra(o, h, t); return { p, n: huong(f, p) }; }; // từ ngoài đi vào theo hướng h, chạm mặt khối ở đâu
const xoayTheo = n => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, 0];
const giua = (P, t) => { const x = kep(t, 0, .99999) * (P.length - 1), i = floor(x), a = P[i], b = P[i + 1]; return a.map((v, j) => v + (b[j] - v) * (x - i)); };
const rung = (p, k, s = 0) => p.map((v, j) => v + k * (nhieu(p[0] * 3.3 + s + j * 17, p[1] * 3.3, p[2] * 3.3) * .7 + nhieu(p[0] * 8 + s, p[1] * 8 + j * 9, p[2] * 8) * .3)); // vết tay
const phu = (f, dy, cat, k = .02, bao) => tuy((x, y, z) => smax(f.d(x, y, z) - dy, cat(x, y, z), k), bao ? bao[0] : f.lo.map(v => v - dy), bao ? bao[1] : f.hi.map(v => v + dy)); // lớp đất đắp lên mặt khối f, chỉ ở chỗ cat < 0
// bớt điểm trên đường: chỗ thẳng thưa, chỗ cong dày
const bot = (Q, s) => { if (Array.isArray(Q[0][0])) { const g = new Map(Q.map(q => [q[0], q])); return botD(Q.map(q => q[0]), s).map(p => g.get(p)); } return botD(Q, s); }, botD = (P, s) => { if (P.length < 3) return P; const a = P[0], b = P[P.length - 1], u = chuan(b.map((v, i) => v - a[i])), kin = hypot(...b.map((v, i) => v - a[i])) < 1e-6; let m = 0, k = 0; for (let i = 1; i < P.length - 1; i++) { const w = P[i].map((v, j) => v - a[j]), l = kin ? hypot(...w) : hypot(...ra(w, u, -cham3(w, u))); if (l > m) { m = l; k = i; } } return m < s ? [a, b] : [...botD(P.slice(0, k + 1), s).slice(0, -1), ...botD(P.slice(k), s)]; };
// hình phẳng khép kín: cạnh cong qua các nét [x, y, cx, cy] (cx, cy là điểm kéo), và khoảng cách có dấu tới viền
const net = (ds, n = 6) => { const P = []; ds.forEach(([x, y, cx, cy], i) => { const [x1, y1] = ds[(i + 1) % ds.length]; for (let j = 0; j < n; j++) { const t = j / n; cx == null ? P.push([tron(x, x1, t), tron(y, y1, t)]) : P.push([(1 - t) ** 2 * x + 2 * t * (1 - t) * cx + t * t * x1, (1 - t) ** 2 * y + 2 * t * (1 - t) * cy + t * t * y1]); } }); return P; };
const trongHinh = P => (x, y) => { let d = 1e9, s = 1; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, ay] = P[i], [bx, by] = P[j], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay, t = kep((wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9), 0, 1); d = min(d, (wx - ex * t) ** 2 + (wy - ey * t) ** 2); const a = y >= ay, b = y < by, c = ex * wy > ey * wx; if ((a && b && c) || (!a && !b && !c)) s = -s; } return s * sqrt(d); };

/* Mo có thêm miếng dựng lưới thẳng (gọn hơn nướng khối, vẫn tính chỗ tối ở khe): tam: tấm theo hàm f(u, v); ong: con đất hoặc sợi lạt dán theo đường; vien: viên dẹt ấn lên mặt khối; laMem: chiếc lá hai mặt hai màu; dai: dải lạt hai mặt.
   uon: miếng dán trên khớp than tự uốn theo khớp dau. bongGia: khối chỉ để tính chỗ tối. xoaySau: nghiêng cả nhóm khớp sau khi nặn */
function dung(id, o = {}) {
  const m = new Mo(id, { mau: MAU, o: .042, k: .05, non: .006, bong: .34, sai: .0042, ...o }), VE = [], GIA = []; let nay = null;
  const ten = p => m.xuong_[p.kh].ten, boQua = (a, b) => b === 'nham' && a !== 'nham' || a === 'nham' && b === 'mat' || (m.roi || []).some(r => r.test(b) && !r.test(a));
  m.chung = (x, y, z) => { let d = 1e9; for (const q of [...m.mieng_, ...GIA]) { const b = hypot(max(q.lo[0] - x, 0, x - q.hi[0]), max(q.lo[1] - y, 0, y - q.hi[1]), max(q.lo[2] - z, 0, z - q.hi[2])); if (b >= d || b >= .5 || (nay && boQua(nay, q.ten || (q.ten = ten(q))))) continue; const v = q.d(x, y, z); if (v < d) d = v; } return d; };
  m.bongGia = (khop, ...ds) => ds.flat().forEach(p => GIA.push({ ...p, ten: khop }));
  const toi = (p, n) => { let oc = 0; for (const [h, w] of [[.025, 1], [.06, .8], [.12, .6], [.22, .42], [.36, .28]]) { const d = min(m.chung(...ra(p, n, h)), p[1] + n[1] * h + .01); oc += kep((h - d) / h, 0, 1) * w; } return kep(1 - oc / 3.1 * 1.25, .12, 1); };
  const cho = (khop, mau, o) => { if (m.uon && khop === 'than' && o.khop2 == null) o = { ...o, ...m.uon }; const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), k2 = o.khop2 ? m.ix(o.khop2) : kh; return (V, p, n, s) => { V.push([...p, ...n, ...c, s, o.bong ?? .3, o.sang || 0, kh, k2, o.khop2 ? kep(o.tron(...p), 0, 1) : 0, o.vet ?? 1]); }; };
  const nanCu = m.mieng.bind(m); m.mieng = (khop, mau, ds, o = {}) => nanCu(khop, mau, ds, m.uon && khop === 'than' && o.khop2 == null ? { ...o, ...m.uon } : o);
  m.tam = (khop, mau, U, W, f0, o = {}) => VE.push((V, T) => { nay = khop; const dat = cho(khop, mau, o), b0 = V.length, nu = U.length, e = .003, lat = o.lat || 1, f = o.non ? (u, v) => rung(f0(u, v), o.non, b0 % 97) : f0;
    for (const v of W) for (const u of U) { const p = f(u, v), d = (a, b) => a.map((t, i) => t - b[i]), u1 = o.kin ? u + e : min(U[nu - 1], u + e), u0 = o.kin ? u - e : max(U[0], u - e), v1 = min(W[W.length - 1], v + e), v0 = max(W[0], v - e); let n = chuan(tich(d(f(u1, v), f(u0, v)), d(f(u, v1), f(u, v0))).map(t => t * lat)); if (o.phap) n = o.phap(u, v, n); dat(V, p, n, max(o.ao || .12, toi(p, n) * (o.toi ? o.toi(u, v) : 1))); }
    const nk = o.kin ? nu : nu - 1; for (let j = 0; j < W.length - 1; j++) for (let i = 0; i < nk; i++) { const a = b0 + j * nu + i, b = b0 + j * nu + (i + 1) % nu, c = a + nu, g = b + nu; lat > 0 ? T.push(a, b, c, b, g, c) : T.push(a, c, b, b, c, g); } });
  // P: [điểm, hướng mặt, nửa bề ngang]; cao: độ dày so với bề ngang; mo: mở bao nhiêu độ mỗi bên (180 là ống tròn)
  m.ong = (khop, mau, P, o = {}) => VE.push((V, T) => { nay = khop; const dat = cho(khop, mau, { vet: 0, ...o }), K = o.canh || 4, mo = (o.mo || 100) * D, b0 = V.length, L = P.length;
    P.forEach(([p, n, r], i) => { const a = P[o.kin && i === 0 ? L - 2 : max(0, i - 1)][0], b = P[o.kin && i === L - 1 ? 1 : min(L - 1, i + 1)][0], t = chuan(b.map((v, j) => v - a[j])), g = chuan(tich(t, n)), n1 = tich(g, t), dau = o.kin ? 0 : i === 0 ? -1 : i === L - 1 ? 1 : 0;
      for (let k = 0; k <= K; k++) { const w = -mo + 2 * mo * k / K, x = sin(w), y = cos(w), q = p.map((v, j) => v + (g[j] * x + n1[j] * y * (o.cao || 1)) * r), h = chuan([0, 1, 2].map(j => g[j] * x * (o.cao || 1) + n1[j] * y + t[j] * dau * .8)); dat(V, q, h, max(o.ao || .3, toi(q, h)) * (mo > 2 ? 1 : .7 + .3 * max(0, y))); } });
    for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const a = b0 + i * (K + 1) + k, b = a + K + 1; T.push(a, a + 1, b, a + 1, b + 1, b); }
    if (!o.kin) for (const [i, dao] of [[0, 0], [L - 1, 1]]) for (let k = 1; k < K; k++) { const a = b0 + i * (K + 1); dao ? T.push(a, a + k, a + k + 1) : T.push(a, a + k + 1, a + k); } });
  m.vien = (khop, mau, f, p, n, rx, ry, h, o = {}) => { const M = o.M || mtx(xoayTheo(n)), g0 = o.goc || 0, A = dayDeu(o.canh || 20).slice(0, -1), R = o.vong || [1.05, .97, .8, .45, .001];
    m.tam(khop, mau, A, [...R].reverse(), (u, q) => { const a = u * 2 * PI, q1 = min(q, 1), x0 = cos(a) * rx * q1, y0 = sin(a) * ry * q1, x = x0 * cos(g0) - y0 * sin(g0), y = x0 * sin(g0) + y0 * cos(g0), w = cham(f, p.map((v, j) => v + M[j * 3] * x + M[j * 3 + 1] * y), n, .5).p, nen = (o.nen || []).reduce((s, [dx, dy, a2, b2, h2]) => s + h2 * sqrt(max(0, 1 - ((x + dx) / a2) ** 2 - ((y + dy) / b2) ** 2)), 0); return ra(w, n, nen + (q > 1 ? -.02 : h * sqrt(max(0, 1 - q * q)))); },
      { kin: 1, lat: -1, vet: 0, ...o, phap: (u, q, k) => { if (q < .01) return n; if (q <= 1) return k; const a = u * 2 * PI + g0, x = cos(a), y = sin(a) * rx / ry; return chuan(n.map((v, j) => v * .5 + M[j * 3] * x + M[j * 3 + 1] * y)); } }); };
  // lá mập từ a đi theo dir, mặt hướng phap: mặt trên mau, mặt dưới mau2; cong: võng về phía mặt lá, cup: hai mép vênh lên, gan: màu sống lá
  m.laMem = (khop, mau, mau2, a, dir, phap, L, w, o = {}) => { const u = chuan(dir), s = chuan(tich(phap, u)), n = tich(u, s), cg = o.cong || 0, cup = o.cup ?? .3, th = o.day || .026, W = dayDeu(o.nv || 7);
    const diem = (x, t, k) => { const b = w * sin(PI * min(1, t * .9 + .1) ** (o.phinh || .85)) ** .8 + (o.goc_ || .02) * (1 - t) + .006, l = o.lech ? o.lech * sin(PI * t) : 0, nn = chuan(ra(n, u, -2 * cg * t / L)); return a.map((v, j) => v + u[j] * L * t + n[j] * cg * t * t + s[j] * (x * b + l) + nn[j] * (cup * abs(x) ** 1.6 * b + k * th * sqrt(max(0, 1 - x * x * .94)) * (1 - t * .45))); }, X = [-1, -.6, 0, .6, 1];
    m.tam(khop, mau, X, W, (x, t) => diem(x, t, 1), { lat: -1, bong: .42, ...o.o }); m.tam(khop, mau2, X, W, (x, t) => diem(x, t, -1), { lat: 1, bong: .35, ...o.o });
    if (o.gan) { m.ong(khop, o.gan, dayDeu(5, .04, .9).map(t => [diem(0, t, .7), n, tron(.021, .008, t) * (o.r || 1)]), { canh: 3, cao: 1, ao: .5 }); if (o.gan2) m.ong(khop, o.gan2, dayDeu(4, .04, .85).map(t => [diem(0, t, -.7), n.map(v => -v), tron(.018, .007, t) * (o.r || 1)]), { canh: 3, ao: .5 }); } return diem; };
  // dải lạt dẹt: P là [điểm, hướng mặt ngoài], rong nửa bề ngang (số hoặc hàm theo 0..1), dày dy; mặt ngoài mau, mặt trong mau2
  m.dai = (khop, mau, mau2, P, rong, dy, o = {}) => { const L = P.length - 1, r = typeof rong === 'function' ? rong : () => rong, w = P.map(([p, n], i) => { const a = P[max(0, i - 1)][0], b = P[min(L, i + 1)][0]; return chuan(tich(chuan(b.map((v, j) => v - a[j])), n)); });
    const C = P.map(q => q[0]), Nn = P.map(q => chuan(q[1])), f = k => (x, t) => { const s = chuan(giua(w, t)), n = chuan(giua(Nn, t)), b = r(t); return giua(C, t).map((v, j) => v + s[j] * x * b + n[j] * k * dy * sqrt(max(0, 1 - x ** 4 * .97))); };
    const X = [-1, -.8, 0, .8, 1], W = dayDeu(L); m.tam(khop, mau, X, W, f(1), { lat: 1, bong: .35, vet: 1, ...o }); m.tam(khop, mau2, X, W, f(-1), { lat: -1, bong: .3, vet: 1, ...o }); };
  const goiCu = m.goi.bind(m); m.goi = (V, T, dem) => { let c = T.length; VE.forEach((f, i) => { const v0 = V.length; f(V, T); if (V.slice(v0).some(v => v.some(t => !(abs(t) < 999)))) console.warn(id, 'miếng thẳng', i, 'có số hỏng'); dem.push(['v' + i, (T.length - c) / 3]); c = T.length; }); if (process.env.DEM) console.log(dem.map(([i, n]) => (m.mieng_[i] ? i + m.xuong_[m.mieng_[i].kh].ten : i) + ':' + n).join(' ')); if (m.xoaySau) for (const v of V) { const r = m.xoaySau(m.xuong_[v[12]].ten, v); if (r) for (let i = 0; i < 6; i++) v[i] = r[i]; } return goiCu(V, T, dem); };
  m.xong = async () => { for (const p of m.mieng_) { const c = p.c; Object.defineProperty(p, 'c', { get() { nay = ten(p); return c; } }); } return xuat(m); };
  return m;
}

// ---- mắt ---- (sang giữ dưới .3)
const khung = (f, x, y, g = 0, bot = 1) => { const q = cham(f, [x, y, 0], [0, 0, 1]), n = chuan([q.n[0] * bot, q.n[1] * bot, q.n[2]]), A = mtx(xoayTheo(n)), c = cos(g * D), s = sin(g * D), M = A.slice(); for (let j = 0; j < 3; j++) { M[j * 3] = A[j * 3] * c + A[j * 3 + 1] * s; M[j * 3 + 1] = -A[j * 3] * s + A[j * 3 + 1] * c; } const dat = (u, v) => q.p.map((t, j) => t + M[j * 3] * u + M[j * 3 + 1] * v); return { p: q.p, n, M, dat, len: (u, v, h) => ra(cham(f, dat(u, v), n, .5).p, n, h) }; };
const vom = (u, v, a, b, h) => h * sqrt(max(0, 1 - (u / a) ** 2 - (v / b) ** 2));
function matNham(m, k, f, da, rx, ry, h, vo = -.25) { // mí khép: vòm da che hết mắt, một nét cong
  m.vien('nham', da, f, k.p, k.n, rx, ry, h, { M: k.M, canh: 18, vong: [1.04, .95, .75, .4, .001], vet: 1, ao: .72 });
  m.ong('nham', 'muc', dayDeu(8, -1, 1).map(t => { const u = t * rx * .8, v = ry * (vo - .26 + .52 * t * t); return [k.len(u, v, vom(u, v, rx, ry, h) - .001), chuan(k.n.map((q, j) => q + k.M[j * 3] * u * 3 + k.M[j * 3 + 1] * v * 3)), .021 - abs(t) * .008]; }), { bong: .4 });
}
function matBe(m, k, f, r, h) { // mắt bé: hòn đen bóng, đốm sáng, hột xanh lá dưới đáy
  const ry = r * 1.12; m.vien('mat', 'muc', f, k.p, k.n, r, ry, h, { M: k.M, canh: 24, bong: 1, vong: [1.05, .97, .82, .5, .001] });
  const nen = (x, y) => [[x, y, r * 1.02, ry * 1.02, h]]; m.vien('mat', 'ngoc', f, k.dat(0, -r * .5), k.n, r * .58, r * .4, .011, { M: k.M, canh: 16, bong: .9, vong: [1.05, .9, .5, .001], nen: nen(0, -r * .5) });
  m.vien('mat', 'trang', f, k.dat(-r * .34, r * .42), k.n, r * .37, r * .37, .014, { M: k.M, canh: 14, bong: .9, sang: .25, vong: [1.05, .9, .001], nen: nen(-r * .34, r * .42) });
}
function matLim(m, k, f, { r, h = .04, da, mi = .25, nx = 0, ny = 0, co = .6 }) { // mắt lim dim: tròng trắng, con ngươi, mí da sụp tới mi * r (nghiêng theo góc của khung k)
  m.vien('mat', 'vienMat', f, k.p, k.n, r * 1.1, r * 1.1, .017, { M: k.M, canh: 22, vong: [1.04, .95, .8] }); m.vien('mat', 'trang', f, k.p, k.n, r, r, h, { M: k.M, canh: 22, bong: .8, sang: .06, vong: [1.05, .97, .8, .5, .001] });
  const px = nx * r, py = ny * r, pr = r * co, gx = px - pr * .32, gy = py + pr * .1; m.vien('mat', 'muc', f, k.dat(px, py), k.n, pr, pr, .008, { M: k.M, canh: 18, bong: .95, nen: [[px, py, r * 1.02, r * 1.02, h]] }); m.vien('mat', 'trang', f, k.dat(gx, gy), k.n, pr * .33, pr * .33, .009, { M: k.M, canh: 12, vong: [1.04, .9, .001], bong: .9, sang: .28, nen: [[gx, gy, r * 1.02, r * 1.02, h], [gx - px, gy - py, pr, pr, .008]] });
  const A = r * 1.13, H = h + .018, yl = mi * r, a0 = asin(yl / A);
  m.tam('mat', da, dayDeu(14, a0, PI - a0), [-.3, 0, .15, .45, .8, 1, 1.1], (a, v) => { const x = cos(a) * A, c = kep(v, 0, 1), y = tron(yl, sin(a) * A, c); return k.len(x * .999, y, v < 0 ? .004 : v > 1 ? -.02 : vom(x, y, A * 1.001, A * 1.001, H)); }, { lat: -1, vet: 1, ao: .55, phap: (a, v, n) => v < 0 || v > 1 ? chuan(k.n.map((t, j) => t * .5 + k.M[j * 3] * (v > 1 ? cos(a) : 0) + k.M[j * 3 + 1] * (v > 1 ? sin(a) : -1))) : n });
  m.ong('mat', 'muc', dayDeu(8, -1, 1).map(t => { const x = t * A * .97, y = yl - .004; return [k.len(x, y, vom(x, y, A * 1.03, A * 1.03, H) - .002), chuan(k.n.map((q, j) => q - k.M[j * 3 + 1] * .4)), .022 - .006 * abs(t)]; }), { bong: .5, ao: .8 });
}

// ============ bánh vuông ============
/* khối bánh: nửa bề a, b, c, tâm cao cy, phình như gối; doc: lạt đứng ở x nào, ngang: lạt ngang ở y nào, giua: lạt vắt ngang nắp ở z nào. Lạt thắt tới đâu mặt bánh lõm tới đó */
function khoiBanh({ a, b, c, cy, r = .16, phong = .035, sau = .036, be = .06, doc, ngang, giua: g0, lech = .03 }) {
  const d = (x, y, z) => { y -= cy; x -= lech * y / b * .5; z -= .012 * sin(y * 4.1 + 1); const X = abs(x) - a + r, Y = abs(y) - b + r, Z = abs(z) - c + r, v = hypot(max(X, 0), max(Y, 0), max(Z, 0)) + min(max(X, Y, Z), 0) - r, fx = max(0, 1 - (x / a) ** 2), fy = max(0, 1 - (y / b) ** 2), fz = max(0, 1 - (z / c) ** 2);
    let g = 0; for (const q of doc) g += exp(-(((x - q) / be) ** 2)) * em(a * .9, a * .75, abs(x)); for (const q of ngang) g += exp(-(((y + cy - q) / be) ** 2)); g += exp(-(((z - g0) / be) ** 2)) * em(-b * .6, -b * .2, y); return (v - phong * (fx * fy + fx * fz + fy * fz) + sau * min(1, g)) * .85; };
  return tuy(d, [-a - .08, cy - b - .06, -c - .08], [a + .08, cy + b + .06, c + .08]);
}
// một vòng lạt quanh bánh nằm trong mặt phẳng qua o, quét theo hai hướng e1, e2
const vongLat = (B, o, e1, e2, r, nhoi = .012, a0 = 0, a1 = 360, s = .005) => { const n = 144, P = dayDeu(n, a0, a1).map(g => cham(B, o, chuan(e1.map((v, i) => v * cos(g * D) + e2[i] * sin(g * D))), 1.4).p), kin = a1 - a0 === 360; const L = P.map(p => hypot(...ra(p, o, -1))), W = 7; for (let i = 0; i <= n; i++) { let q = 0, k = 0; for (let j = -W; j <= W; j++) { const u = kin ? (i + j + n) % n : i + j; if (u < 0 || u > n) continue; const g = W + 1 - abs(j); q += L[u] * g; k += g; } P[i] = ra(o, ra(P[i], o, -1), max(L[i] - .012, q / k) / L[i]); }
  if (kin) P[n] = P[0]; const t = chuan(tich(e1, e2)); return (s ? bot(P, s) : P).map(p => { const h = huong(B, p), n1 = chuan(ra(h, t, -cham3(h, t))); return [ra(p, n1, nhoi), n1, r]; }); };
// gân lá: đường chạy trên mặt bánh, D3 là các điểm [x, y, z] nằm ngoài, chiếu vào theo hướng h
const ganLa = (m, B, mau, h, D3, r, nhoi, n = 5) => { const P = dayDeu(n).map(t => { const q = cham(B, giua(congQua(D3, 4), t), h, 1.3); return [ra(q.p, q.n, nhoi), q.n, r * (1 - .55 * abs(2 * t - 1) ** 2)]; }); m.ong('than', mau, P, { canh: 3, cao: .8, ao: .45 }); };

function banhVuong(id, c) {
  const m = dung(id), S = c.S, X = v => (v - 100) * S, Y = v => (184 - v) * S, { a, b, cz, cy } = c, dinh = cy + b, lx = .03;
  const B = khoiBanh({ a, b, c: cz, cy, doc: c.doc, ngang: c.ngang, giua: 0, ...c.khoi });
  m.uon = { khop2: 'dau', tron: (x, y) => em(c.gap[0], c.gap[1], y) };
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, c.truc, 0]).khop('dau', 'than', [0, (c.gap[0] + c.gap[1]) / 2, 0]).khop('mat', 'dau', [0, c.EY, cz]).khop('nham', 'dau', [0, c.EY, cz]);

  // ---- ruột lá: lớp nền, rồi từng tờ lá gấp chồng lên ----
  m.mieng('than', 'la', [B], { o: c.o || .054, sai: .0055 });
  // tờ non vắt chéo góc trên bên phải của nó, trùm qua nắp; tờ già ôm nửa kia, mép dưới lượn vào
  const w = (t, k = 1) => .012 * sin(t * 9 * k + 1), lat1 = (x, y, z) => .64 * (x - lx * (y - cy) / b * .5) - .9 * min(0, y - dinh + .11) - .43 * min(0, z - cz + .11) + c.k1 + w(x * 1.5 + min(z, cz - .11) - min(y, dinh - .11));
  const non_ = phu(B, .034, lat1), gia = phu(B, .054, (x, y, z) => { const v = y - cy, mep = a * .44 + w(y) - a * .72 * em(-b * .35, -b * 1.05, v) + (z < 0 ? -z * .55 : 0); return max(mep - x, -.16 * cz - z + .16 * sin(v * 3)); });
  // lưng: hai tà lá gấp nhọn chụm vào giữa, tà nọ đè tà kia
  const ta = (s, mui, dy, day_) => phu(B, dy, (x, y, z) => { const v = y - cy - day_, u = x * s; return max((abs(v) * .92 - (u + mui) * .8) * .75 + w(y + u, 1.3) * .5, z - cz * .1 - u * .12); }), taT = ta(1, a * .16, .076, -.02), taP = ta(-1, a * .3, .1, .015);
  m.mieng('than', 'la3', [non_], { o: .038 }); for (const [k, q] of [['la2', gia], ['la4', taT], ['la2', taP]]) m.mieng('than', k, [q], { o: .048, sai: .005 });
  // hông: tà dưới gấp ngược lên thành hình tam giác như gói quà
  const hong = [1, -1].map(s => phu(B, .122, (x, y, z) => max((abs(z + s * .02) * 1.25 + (y - cy) - b * .22) * .62 + w(z * 2, 1.2) * .5, a * .7 - x * s, abs(z) - cz * .98))); m.mieng('than', 'la3', [hong[0]], { o: .05, sai: .006 }); m.mieng('than', 'la4', [hong[1]], { o: .05, sai: .006 });
  const U = tuy((x, y, z) => [non_, gia, taT, taP, ...hong].reduce((d, q) => smin(d, q.d(x, y, z), .05), B.d(x, y, z)), B.lo.map(v => v - .12), B.hi.map(v => v + .12)); // mặt ngoài cùng, để dán gân và lạt lên trên

  // ---- gân lá ----
  { const g = (h, P, r, nh, mau = 'gan') => ganLa(m, U, mau, h, P, r, nh);
    for (const q of c.ganLung) g([0, 0, -1], q.map(([x, y]) => [x * a, cy + y * b, 0]), .017, -.002, q.mau || 'gan');
    for (const q of c.ganNap) g([0, 1, 0], q.map(([x, z]) => [x * a, cy, z * cz]), .017, -.002, q.mau || 'gan3');
    for (const q of c.ganTruoc) g([0, 0, 1], q.map(([x, y]) => [x * a, cy + y * b, 0]), .017, -.002, q.mau || 'gan3');
    for (const s of [1, -1]) for (const q of c.ganHong) g([s, 0, 0], q.map(([z, y]) => [0, cy + y * b, z * cz]), .017, -.002, s < 0 && q[0][0] < 0 ? 'gan3' : 'gan'); }

  for (const [o, h, u, nang, L, w_, k1, k2, cg = .08] of c.mep) { const q = cham(U, o, h, 1.3), d = ra(chuan(ra(u, q.n, -cham3(u, q.n))), q.n, nang); m.laMem('than', k1, k2, ra(q.p, q.n, -.012), d, q.n, L, w_, { cong: cg, cup: .22, day: .026, nv: 5 }); } // mép lá bung ra khỏi mặt bánh: điểm chiếu vào, hướng mép, độ vênh

  // ---- lạt: hai sợi đứng, sợi ngang, một sợi vắt ngang nắp thành chữ thập ----
  const R = c.lat, soi = (P, kin) => m.ong('than', 'lat', P, { kin, cao: .62, vet: 1, ao: .5, canh: c.canhLat || 4 }), oh = c.oHo.map(trongHinh), khuat = p => p[2] > 0 && oh.some(h => h(p[0], p[1]) < -.015);
  const roiRac = P => { const D2 = []; let q = []; for (const p of P) { if (khuat(p[0])) { if (q.length > 1) D2.push(q); q = []; } else q.push(p); } if (q.length > 1) D2.push(q); return D2; }; // sợi lạt chui xuống dưới ô mặt thì cắt ở mép ô
  for (const x of c.doc) for (const P of roiRac(vongLat(U, [x, cy, 0], [0, -1, 0], [0, 0, 1], R, .008, 0, 360, 0))) soi(bot(P, .006));
  for (const y of c.ngang) { const P = vongLat(U, [0, y, 0], [0, 0, -1], [1, 0, 0], R, .02, 0, 360, 0), Q = roiRac(P); Q.length > 1 || Q[0].length < P.length ? Q.forEach(q => soi(bot(q, .006))) : soi(bot(P, .006), 1); }
  soi(vongLat(U, [0, cy, 0], [1, 0, 0], [0, 1, 0], R, .02, -(c.vat || 28), 180 + (c.vat || 28), .006));
  return { m, B, U, X, Y, dinh, S, R };
}
// ô mặt hở ra giữa lá: miếng nếp phồng, mép lá cuộn quanh
function oMat(m, B, U, P, mau, dy, mep, rm, o = {}) {
  const h = trongHinh(P), xs = P.map(p => p[0]), ys = P.map(p => p[1]), bao = [[min(...xs) - .04, min(...ys) - .04, 0], [max(...xs) + .04, max(...ys) + .04, B.hi[2] + dy + .02]], f = phu(B, dy, (x, y, z) => max(h(x, y), .1 - z), .05, bao);
  m.mieng('than', mau, [f], { o: .038, non: .007, sai: .004, ...o });
  if (mep) { const Bm = tuy((x, y, z) => min(B.d(x, y, z) - .03, U.d(x, y, z)), U.lo, U.hi), L = bot([...P, P[0]].map(p => [...p, 0]), .004).map(([x, y]) => { const q = cham(Bm, [x, y, 0], [0, 0, 1]); return [q.p, chuan([q.n[0], q.n[1], q.n[2] + .4]), rm * (1 + .16 * sin(x * 9 + y * 7))]; }); m.ong('than', mep, L, { kin: 1, canh: o.canhMep || 4, mo: 112, vet: 1, ao: .45 }); }
  return tuy((x, y, z) => min(f.d(x, y, z), B.d(x, y, z)), B.lo, B.hi);
}
// nơ lạt trên nắp: hai múi, hột đỏ, hai đuôi thả ra sau
function no(m, at, { L = .33, H = .2, w = .085, hot = .085, duoi = 1, mui = 'lat', nghieng = 0 }) {
  const [x0, y0, z0] = at;
  for (const s of [1, -1]) { const V = congQua([[.02, .01], [.13, .13], [.24, .2], [.32, .175], [.335, .1], [.27, .035], [.14, .0], [.02, -.01]].map(([x, y]) => [x / .335 * L, y / .2 * H]), 2), G = V.reduce((q, p) => [q[0] + p[0] / V.length, q[1] + p[1] / V.length], [0, 0]);
    const P = V.map(([x, y], i) => { const a = V[max(0, i - 1)], b = V[min(V.length - 1, i + 1)], t = chuan([b[0] - a[0], b[1] - a[1], 0]), n = [-t[1], t[0], 0]; return [[x0 + s * x, y0 + y, z0 + nghieng * x], [n[0] * s, n[1], 0]]; }); if (s < 0) P.reverse();
    m.dai('no', mui, 'lat2', P, t => w * (.5 + .5 * sin(PI * t) ** .7), .017); }
  if (duoi) for (const s of [1, -1]) { const P = congQua([[0, .0, -.02], [.07, .05, -.12], [.12, .02, -.24], [.15, -.1, -.34], [.17, -.24, -.355]].map(([x, y, z]) => [x0 + s * x * duoi, y0 + y, z0 + z * duoi]), 3); m.dai('no', mui, 'lat2', P.map((p, i) => { const a = P[max(0, i - 1)], b = P[min(P.length - 1, i + 1)], t = chuan(b.map((v, j) => v - a[j])), k = chuan(tich([1, 0, 0], t).map(v => v)); return [p, k[1] < -.2 ? k.map(v => -v) : k]; }), t => w * .62 * (t > .97 ? .8 : 1), .015); }
  m.mieng('no', 'do', [cau([x0, y0 + .02, z0], [hot, hot * .95, hot * 1.05])], { o: .034, non: .003, bong: .5 });
}

// ============ Bé Chưng ============
if (lam('chung')) {
  const S = .0094, CY = .71, CZ = .31, EY = .7, yy = CY - .665, X0 = v => (v - 100) * S, Y0 = v => (184 - v) * S + yy;
  const P = net([[X0(68), Y0(97), X0(100), Y0(87)], [X0(132), Y0(97), X0(142), Y0(128)], [X0(125), Y0(141), X0(100), Y0(149)], [X0(75), Y0(141), X0(58), Y0(128)]], 7);
  const mau = (q, k) => Object.assign(q, { mau: k });
  const { m, B, U, dinh, R } = banhVuong('chung', { S, a: .5, b: .5, cz: CZ, cy: CY, truc: .3, EY, gap: [.24, .52], k1: -.015, doc: [-.205, .205], ngang: [.955, .335], lat: .04, oHo: [P],
    mep: [[[.13, CY + .015, 0], [0, 0, -1], [1, .1, 0], .3, .2, .11, 'la2', 'la3'], [[-.32, CY, -.12], [0, 1, 0], [-.25, 0, -1], .4, .24, .12, 'la3', 'la4'], [[0, CY + .02, -.04], [-1, 0, 0], [0, .9, .5], .25, .22, .12, 'la4', 'la3', .06]],
    ganNap: [[[-.86, .4], [-.66, 0], [-.6, -.6]], mau([[.2, .5], [.12, -.1], [-.08, -.75]], 'gan'), mau([[.7, .5], [.68, 0], [.8, -.5]], 'gan')],
    ganTruoc: [mau([[-.86, -.1], [-.74, -.4], [-.66, -.8]], 'gan'), mau([[.72, .75], [.68, .3], [.76, -.2], [.72, -.7]], 'gan'), [[-.9, .75], [-.66, .84], [-.5, .98]]],
    ganHong: [[[.55, .8], [.4, .1], [.5, -.75]], [[-.55, .7], [-.42, .2], [-.5, -.25]]],
    ganLung: [mau([[-.96, .02], [-.4, .03], [.22, .015]], 'gan3'), mau([[-.95, .4], [-.5, .28], [-.08, .1]], 'gan3'), mau([[-.95, -.36], [-.5, -.24], [-.08, -.07]], 'gan3'), [[.96, -.02], [.6, -.03], [.34, -.03]], [[.95, .42], [.64, .3], [.4, .16]], [[.95, -.44], [.64, -.32], [.4, -.18]], [[0, .93], [.02, .7], [.03, .4]], [[0, -.93], [.02, -.72], [.03, -.42]]] });
  for (const [s, k] of [['T', 1], ['P', -1]]) m.khop('tay' + s, 'dau', [k * .4, dinh - .1, .02]).khop('chan' + s, 'goc', [k * .235, .26, 0]);
  m.khop('no', 'dau', [0, dinh, 0]);
  // mặt
  const F = oMat(m, B, U, P, 'nep', .06, 'la2', .027);
  for (const s of [1, -1]) { const k = khung(F, s * .168, EY, 0, .6); matBe(m, k, F, .1, .04); matNham(m, k, F, 'nep', .125, .135, .06); const q = cham(F, [s * .247, EY - .137, 0], [0, 0, 1]); m.vien('than', 'ma', F, q.p, q.n, .058, .038, .02, { canh: 14, vong: [1.05, .85, .001], vet: 1 }); }
  m.ong('than', 'muc', dayDeu(8, -1, 1).map(t => { const q = cham(F, [t * .07, EY - .13 - .042 * (1 - t * t), 0], [0, 0, 1]); return [ra(q.p, q.n, .004), q.n, .018 - .005 * t * t]; }), { bong: .4 });
  // hai tai lá ở góc nắp: thay cho tay
  for (const [s, k] of [['T', 1], ['P', -1]]) { m.laMem('tay' + s, 'la3', 'la', [k * .37, dinh - .13, .02], [k * .62, .78, -.05], [k * -.25, .25, 1], .52, .135, { cong: .05, cup: .28, day: .034, gan: 'gan3', nv: 7 });
    m.mieng('chan' + s, 'la2', [hop([k * .235, .11, .05], [.13, .11, .25], .08), que([k * .235, .14, 0], [k * .225, .3, 0], .12)], { o: .046, k: .06, sai: .006 }); }
  no(m, [0, dinh + .035, 0], {});
  m.diem = { cao: 1.5, tam: [0, .7, 0], mieng: [0, .53, .42], tay: [.68, 1.5, .04], beo: .58 };
  await m.xong();
}

// ============ Cụ Chưng ============
if (lam('chung1')) {
  const S = .0093, CY = .81, CZ = .355, EY = 1.005, yy = CY - 77 * S, X0 = v => (v - 100) * S, Y0 = v => (184 - v) * S + yy, mau = (q, k) => Object.assign(q, { mau: k });
  const P = net([[-.345, 1.135, 0, 1.225], [.345, 1.135, .425, .88], [.285, .85, 0, .795], [-.285, .85, -.425, .88]], 7), N = net([[-.335, .655, 0, .725], [.335, .655, .375, .47], [.335, .315, 0, .25], [-.335, .315, -.375, .47]], 7);
  const { m, B, U, dinh, R } = banhVuong('chung1', { S, a: .605, b: .6, cz: CZ, cy: CY, truc: .34, EY, gap: [.28, .6], k1: -.02, doc: [-.262, .262], ngang: [1.25], lat: .045, o: .062, canhLat: 3, vat: 66, khoi: { r: .17, phong: .045, sau: .042, be: .07 }, oHo: [P, N],
    mep: [[[.16, CY + .015, 0], [0, 0, -1], [1, .1, 0], .3, .24, .13, 'la2', 'la3'], [[-.4, CY, -.14], [0, 1, 0], [-.25, 0, -1], .4, .27, .13, 'la3', 'la4'], [[0, CY - .3, .1], [1, 0, 0], [0, -1, -.35], .1, .24, .13, 'la3', 'la4', .04]],
    ganNap: [[[-.86, .4], [-.66, 0], [-.6, -.6]], mau([[.2, .5], [.12, -.1], [-.08, -.75]], 'gan'), mau([[.7, .5], [.68, 0], [.8, -.5]], 'gan')],
    ganTruoc: [mau([[-.9, .1], [-.76, -.3], [-.7, -.8]], 'gan'), mau([[.74, .5], [.7, .1], [.78, -.3], [.74, -.75]], 'gan'), [[-.9, .72], [-.66, .84], [-.5, .98]]],
    ganHong: [[[-.55, .72], [-.42, .2], [-.5, -.2]]],
    ganLung: [mau([[-.96, .02], [-.4, .03], [.22, .015]], 'gan3'), mau([[-.95, .4], [-.5, .28], [-.08, .1]], 'gan3'), mau([[-.95, -.36], [-.5, -.24], [-.08, -.07]], 'gan3'), [[.96, -.02], [.6, -.03], [.34, -.03]], [[.95, .42], [.64, .3], [.4, .16]], [[.95, -.44], [.64, -.32], [.4, -.18]]] });
  for (const [s, k] of [['T', 1], ['P', -1]]) m.khop('tay' + s, 'dau', [k * .52, .76, .05]).khop('chan' + s, 'goc', [k * .3, .27, 0]).khop('tai' + s, 'dau', [k * .5, dinh - .11, .02]).khop('la' + s, 'dau', [k * .56, 1.06, -.02]);
  m.khop('no', 'dau', [0, dinh, 0]).khop('rau', 'dau', [0, .905, CZ + .1]); m.roi = [/^tay/, /^la[TP]/];
  // ô mặt và ô bánh hở: nếp trắng, một dải đậu vàng
  const F2 = oMat(m, B, U, N, 'nep2', .072, 'la2', .03, { non: .014, canhMep: 3 }), F = oMat(m, B, U, P, 'nep', .085, 'la2', .03, { canhMep: 3 });
  { const h = trongHinh(net([[-.33, .525, 0, .59], [.33, .525, .34, .475], [.33, .425, 0, .37], [-.33, .425, -.34, .475]], 6)); m.mieng('than', 'dau', [phu(B, .096, (x, y, z) => max(h(x, y), .1 - z), .05, [[-.38, .3, 0], [.38, .6, .6]])], { o: .034, non: .012, sai: .0036 }); }
  for (const [x, y, e] of [[-.22, .6, 20], [.02, .625, -30], [.24, .595, 50], [.05, .348, 20]]) { const t = [cos(e * D) * .034, sin(e * D) * .034]; m.ong('than', 'trang', dayDeu(3, -1, 1).map(v => { const q = cham(F2, [x + t[0] * v, y + t[1] * v, 0], [0, 0, 1]); return [q.p, q.n, .022 * (1 - .4 * v * v)]; }), { canh: 3, cao: .8, ao: .6 }); } // hột nếp
  for (const s of [1, -1]) { const k = khung(F, s * .172, EY + .01, -s * 5, .6); matLim(m, k, F, { r: .112, h: .042, da: 'nep', mi: .22, nx: -s * .16, ny: -.16, co: .6 }); matNham(m, k, F, 'nep', .142, .136, .07, -.1); }
  // lá bóc quanh ô bánh: hai tà vạch sang hai bên, một tà thả xuống dưới, lộ mặt trong non
  for (const s of [1, -1]) { const q = cham(U, [s * .37, .47, 0], [0, 0, 1]); m.laMem('than', 'la3', 'la2', ra(q.p, [-s, 0, .3], .03), [s * .82, -.3, .42], [-s * .4, .25, 1], .27, .17, { cong: -.06, cup: .15, day: .028, nv: 6, gan: 'gan3', phinh: .6 }); }
  { const q = cham(U, [0, .275, 0], [0, 0, 1]); m.laMem('than', 'la3', 'la2', ra(q.p, [0, 0, -.03], 1), [0, -.55, .8], [0, .8, .55], .19, .24, { cong: -.1, cup: .12, day: .028, nv: 6, gan: 'gan3', phinh: .5 }); }
  // ria: hai chiếc lá non trắng vểnh ra
  { const q = cham(F, [0, .885, 0], [0, 0, 1]); for (const s of [1, -1]) m.laMem('rau', 'nep2', 'lat', [s * .012, .9, q.p[2] + .008], [s * .88, -.48, .02], [0, .8, .6], .32, .066, { cong: .17, cup: -.12, day: .034, phinh: .62, nv: 6, gan: 'lat', r: .8, o: { vet: 1 } }); }
  // tai lá, lá bên hông, tay, chân
  for (const [s, k] of [['T', 1], ['P', -1]]) {
    m.laMem('tai' + s, 'la3', 'la', [k * .46, dinh - .15, .02], [k * .62, .78, -.05], [k * -.25, .25, 1], .57, .155, { cong: .05, cup: .28, day: .036, gan: 'gan3', nv: 6 });
    m.laMem('la' + s, 'la', 'la2', [k * .55, 1.07, -.02], [k * .8, -.2, .3], [k * .15, 1, .45], .31, .12, { nv: 5, cong: -.1, cup: .2, day: .034, gan: 'gan' });
    m.mieng('tay' + s, 'la', [day([[k * .5, .765, .05], [k * .66, .76, .13], [k * .745, .63, .21], [k * .735, .5, .27]], [.105, .1, .088, .078], { n: 3 })], { o: .046, sai: .006 }); m.mieng('tay' + s, 'lat', [cau([k * .73, .43, .295], [.105, .1, .105])], { o: .052, non: .004, sai: .007 });
    m.mieng('chan' + s, 'la2', [hop([k * .3, .115, .06], [.15, .115, .28], .085), que([k * .3, .15, 0], [k * .29, .33, 0], .13)], { o: .056, k: .06, sai: .009 }); }
  no(m, [0, dinh + .04, 0], { L: .36, H: .2, w: .095, hot: .092 });
  // dải đỏ xẻ đuôi én dựng trên nơ
  { const h = trongHinh(net([[-.03, 0], [.03, 0], [.115, .35], [0, .255], [-.115, .35]], 3)), y0 = dinh + .06, M = mtx([-8, 35, 0]); m.mieng('no', 'do', [tuy((x, y, z) => { y -= y0; const u = M[0] * x + M[3] * y + M[6] * z, v = M[1] * x + M[4] * y + M[7] * z, w = M[2] * x + M[5] * y + M[8] * z; return smax(h(u, v), abs(w - .05 * sin(v * 9)) - .03, .03) * .9; }, [-.17, y0 - .02, -.17], [.17, y0 + .4, .17])], { o: .026, non: .002, sai: .003 }); }
  m.diem = { cao: 1.8, tam: [0, .82, 0], mieng: [0, .8, .48], tay: [.73, .43, .37], beo: .7 };
  await m.xong();
}

// ============ Anh Tét ============
if (lam('chung2')) {
  const m = dung('chung2'), CY = .8, RB = .53, RK = .6, ZS = -.72, VONG = [.02, -.24, -.5], KZ = .4, NG = -9; // RB: bán kính đòn bánh, RK: khoanh cắt phía trước, KZ: giữa khoanh, NG: khoanh ngửa mặt lên
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .42, -.1]).khop('dau', 'than', [0, CY, .22]);
  const MN = mtx([NG, 0, 0]), G0 = [0, CY, .26], nghieng = p => { const v = ra(p, G0, -1); return [0, 1, 2].map(i => G0[i] + MN[i * 3] * v[0] + MN[i * 3 + 1] * v[1] + MN[i * 3 + 2] * v[2]); };
  const EY = CY + .055, ZF = .52; m.khop('mat', 'dau', nghieng([0, EY, ZF + .05])).khop('nham', 'dau', nghieng([0, EY, ZF + .05])).khop('khan', 'dau', nghieng([-.6, CY + .16, KZ - .02]));
  m.xoaySau = (k, v) => { if (!/^(dau|mat|nham|khan)$/.test(k)) return null; const p = nghieng(v.slice(0, 3)), n = [0, 1, 2].map(i => MN[i * 3] * v[3] + MN[i * 3 + 1] * v[4] + MN[i * 3 + 2] * v[5]); return [...p, ...n]; };
  m.khop('duoi', 'than', [.16, CY + RB - .06, -.56]); for (const [s, k] of [['T', 1], ['P', -1]]) m.khop('tay' + s, 'goc', [k * .3, .36, .1]).khop('chan' + s, 'goc', [k * .3, .36, -.46]);

  // ---- đòn bánh: tròn dài theo trục z, thắt eo ở từng vòng lạt, đít gấp nếp xoè quanh rốn ----
  const LD = [100, 10, 190, 280]; // lạt dọc ở góc nào (độ, 90 là đỉnh)
  const donBanh = tuy((x, y, z) => { y -= CY; const q = hypot(x, y * 1.02), g = atan2(y, x), zm = (ZS + .3) / 2, hl = (.3 - ZS) / 2, bo = .2; let R = RB + .02 * sin(z * 5 + 1) * .5; const X = q - R + bo, Z = abs(z - zm) - hl + bo, v = hypot(max(X, 0), max(Z, 0)) + min(max(X, Z), 0) - bo; let lom = 0; for (const t of VONG) lom += .036 * exp(-(((z - t) / .06) ** 2)); const dit = em(ZS + .2, ZS + .05, z); for (const a of LD) lom += .026 * exp(-((q * sin(g - a * D) / .055) ** 2)) * (cos(g - a * D) > 0 ? 1 : 0) * dit;
    const f = (g / (2 * PI) * 11 + q * .5 + 20) % 1, nep = (f < .82 ? f / .82 : (1 - f) / .18) * .05 * dit * em(.05, .2, q) * em(RB + .02, RB - .16, q); return (v + lom - nep - .02 * dit * em(.2, .02, q)) * .8; }, [-RB - .08, CY - RB - .08, ZS - .1], [RB + .08, CY + RB + .08, .32]);
  const goc = (x, y) => atan2(y - CY, x) / D, w = t => .016 * sin(t * 8 + 1);
  const la1 = phu(donBanh, .036, (x, y, z) => max(-(y - CY) - .15 + x * .55 + w(z) + .1 * z, ZS + .13 - z)), laD = phu(donBanh, .056, (x, y, z) => max(y - CY + .2 + .12 * z + w(z) - .16 * x, ZS + .1 - z)); // tờ non trùm lưng bên phải nó, tờ già bọc bụng
  m.mieng('than', 'tet', [donBanh], { o: .052, sai: .0058 }); m.mieng('than', 'tet3', [la1], { o: .05, sai: .006 }); m.mieng('than', 'tet2', [laD], { o: .05, sai: .006 });
  const U = tuy((x, y, z) => smin(smin(donBanh.d(x, y, z), la1.d(x, y, z), .05), laD.d(x, y, z), .05), donBanh.lo.map(v => v - .06), donBanh.hi.map(v => v + .06));
  // ba vòng lạt, bốn sợi dọc chụm về rốn
  for (const z of VONG) m.ong('than', 'soi', vongLat(U, [0, CY, z], [1, 0, 0], [0, 1, 0], .042, .018, 0, 360, .006), { kin: 1, cao: .62, vet: 1, ao: .5 });
  for (const a of LD) { const e = [cos(a * D), sin(a * D), 0], tr = a === 280 ? 0 : .2, P = dayDeu(12, tr, ZS + .22).map(z => cham(U, [0, CY, z], e)), C = dayDeu(12).slice(1).map(t => cham(U, [0, CY, ZS + .22], chuan(ra(e.map(v => v * cos(t * 88 * D)), [0, 0, -1], sin(t * 88 * D))))); m.ong('than', 'soi', bot([...P, ...C].map(q => [ra(q.p, q.n, .012), q.n, .038]), .006), { cao: .62, vet: 1, ao: .5 }); }
  // rốn: nút lạt, ba đầu lạt chĩa ra
  const ZR = cham(U, [0, CY, ZS + .3], [0, 0, -1]).p[2]; m.mieng('than', 'soi', [cau([0, CY, ZR - .02], [.085, .08, .06])], { o: .034, non: .004 });
  for (const [x, y] of [[.16, .12], [-.02, -.2], [-.19, .05]]) m.ong('than', 'soi', congQua([[0, CY, ZR - .03], [x * .5, CY + y * .5, ZR - .1], [x, CY + y, ZR - .13]], 3).map(p => [p, [0, .3, -1], .032]), { canh: 5, mo: 180, vet: 1 });
  // gân lá chạy dọc
  for (const [a, z0, z1, k] of [[62, .2, -.52, 'gan'], [38, .16, -.56, 'gan'], [128, .2, -.55, 'gan3'], [152, .12, -.52, 'gan3'], [-24, .18, -.5, 'gan'], [206, .18, -.5, 'gan']]) m.ong('than', k, dayDeu(6).map(t => { const g = (a + 5 * sin(t * 4 + a)) * D, q = cham(U, [0, CY, tron(z0, z1, t)], [cos(g), sin(g), 0]); return [ra(q.p, q.n, -.002), q.n, .017 * (1 - .5 * abs(2 * t - 1) ** 2)]; }), { canh: 3, cao: .8, ao: .45 });
  // chùm lá cuống trên lưng gần đít
  { const q = cham(U, [.0, CY, -.56], [.3, 1, 0]); m.laMem('duoi', 'tet3', 'tet2', ra(q.p, q.n, -.05), [.5, .72, -.5], [-.2, .5, .8], .42, .13, { cong: -.08, cup: .25, day: .034, gan: 'gan', gan2: 'gan3' }); m.laMem('duoi', 'tet', 'tet2', ra(q.p, q.n, -.05), [.15, .5, -.95], [0, 1, .4], .42, .13, { cong: -.1, cup: .25, day: .034, gan: 'gan', gan2: 'gan3' }); }

  // ---- khoanh cắt: vành lá, nếp, nhân đậu làm mặt ----
  const tienZ = (khop, mau, V, nu, o = {}) => { const Q = congQua(V, o.n || 3); m.tam(khop, mau, dayDeu(nu).slice(0, -1), dayDeu(Q.length - 1), (u, v) => { const [q, z] = giua(Q, v), a = u * 2 * PI, k = 1 + .012 * sin(a * 3 + 1); return [cos(a) * q * k, CY + sin(a) * q * k, z]; }, { kin: 1, non: .012, ...o }); };
  tienZ('dau', 'tet2', [[.44, .2], [.54, .2], [RK - .01, .24], [RK + .01, .36], [RK, .48], [RK - .035, .535], [RK - .075, .53], [RK - .09, .47]], 34, { n: 1 });
  tienZ('dau', 'com', [[RK - .06, .47], [RK - .1, .515], [.42, .54], [.2, .55], [.001, .55]], 30, { n: 2 }); tienZ('dau', 'com', [[.001, .16], [.3, .165], [.46, .2]], 24, { n: 2 }); m.mieng('than', 'com', [cau([0, CY, .16], [.4, .4, .16])], { o: .05, sai: .006 });
  m.bongGia('dau', hop([0, CY, .37], [.42, .42, .165], .1), cau([0, CY, .37], [RK + .02, RK + .02, .16]));
  const nenK = tuy((x, y, z) => max(hypot(x, y - CY) - .54, abs(z - .35) - .2), [-.6, CY - .6, .1], [.6, CY + .6, .56]);
  const DZ = CY - .035, dauV = tuy((x, y, z) => { const q = hypot(x, (y - DZ) / 1.06); return max(z - .552 - .055 * sqrt(max(0, 1 - (q / .37) ** 4)), .4 - z, q - .37) * .9; }, [-.38, DZ - .4, .4], [.38, DZ + .4, .62]), matBanh = tuy((x, y, z) => min(dauV.d(x, y, z), nenK.d(x, y, z)), nenK.lo, [.6, CY + .6, .64]);
  m.tam('dau', 'vang', dayDeu(28).slice(0, -1), [.001, .4, .75, .93, 1.02], (u, q) => { const a = u * 2 * PI, k = min(q, 1) * .37 * (1 + .012 * sin(a * 4)); return [cos(a) * k, DZ + sin(a) * k * 1.06, q > 1 ? .535 : .552 + .055 * sqrt(max(0, 1 - q ** 4))]; }, { kin: 1, non: .01, lat: -1, ao: .5, phap: (u, q, n) => q < .01 ? [0, 0, 1] : q > 1 ? [cos(u * 2 * PI) * .95, sin(u * 2 * PI) * .95, .3] : n });
  for (const s of [1, -1]) { const k = khung(matBanh, s * .148, EY, s * 14, .5); matLim(m, k, matBanh, { r: .118, h: .042, da: 'vang', mi: .16, nx: -s * .05 - .1, ny: -.14, co: .56 }); matNham(m, k, matBanh, 'vang', .15, .142, .072, -.1); }
  { const y = CY - .205, k = khung(matBanh, 0, y, 0, .3); m.vien('dau', 'vienMat', matBanh, k.p, k.n, .14, .086, .02, { canh: 22, vong: [1.04, .95, .75, .001] }); m.vien('dau', 'hong', matBanh, k.dat(0, -.004), k.n, .12, .066, .032, { canh: 20, vong: [1.04, .95, .7, .001], bong: .5 });
    m.ong('dau', 'cham', dayDeu(8, -1, 1).map(t => [k.len(t * .1, -.03 * (1 - t * t) + .016, .036 * sqrt(max(0, 1 - t * t * .7)) + .002), k.n, .017 - .006 * t * t]), { bong: .4 }); }
  // hột nếp xanh lá
  for (const [g, q, e] of [[28, .475, 40], [-12, .455, 5], [-48, .47, -30], [-100, .47, 15], [-148, .465, 60], [176, .45, 20], [148, .47, 60]]) { const x = cos(g * D) * q, y = CY + sin(g * D) * q, t = [cos(e * D) * .036, sin(e * D) * .036]; m.ong('dau', 'com2', dayDeu(3, -1, 1).map(v => [[x + t[0] * v, y + t[1] * v, .533], [0, 0, 1], .022 * (1 - .3 * v * v)]), { canh: 4, cao: .8, ao: .6 }); }

  // ---- khăn rằn vắt đầu: tấm vải vắt qua vành khoanh, sọc chàm ngang dọc, nút thắt bên phải của nó ----
  const VK = congQua([[.4, ZF + .05], [.475, ZF + .075], [.56, ZF + .065], [RK + .035, ZF - .02], [RK + .055, .4], [RK + .05, .28], [RK + .015, .19]], 3), khan = (u, v, d = 0) => { d -= .05 * (max(0, -v, v - 1) + max(0, u - 1)) / .03; u = min(u, 1); v = kep(v, 0, 1); const a = tron(-86, 58, u) * D, e = 1 - .5 * em(.16, 0, u) - .28 * em(.86, 1, u), [q0, z0] = giua(VK, .5 + (v - .5) * e), [q1, z1] = giua(VK, min(1, .52 + (v - .5) * e)), t = chuan([q1 - q0, z1 - z0]), nep = .012 * sin(v * 13 + u * 5) * (.6 + .4 * sin(u * 11)), q = q0 - t[1] * (d + nep), z = z0 + t[0] * (d + nep); return [sin(a) * q, CY + cos(a) * q, z]; };
  m.tam('dau', 'vai', [...dayDeu(20), 1.03], [-.03, ...dayDeu(8), 1.03], (u, v) => khan(u, v), { lat: 1, non: .006, bong: .15 }); m.bongGia('dau', tuy((x, y, z) => { const a = atan2(x, y - CY) / D; return a < -86 || a > 58 ? .3 : max(abs(hypot(x, y - CY) - RK - .02) - .03, abs(z - .36) - .17); }, [-.7, CY, .15], [.7, CY + .7, .56]));
  const soc = (f, nu, nv, doc) => m.tam('dau', 'cham', doc ? dayDeu(nu) : [-1, 0, 1], doc ? [-1, 0, 1] : dayDeu(nv), f, { lat: doc ? 1 : 1, bong: .12 });
  for (let i = 0; i < 9; i++) { const u0 = .07 + i * .108; soc((x, v) => khan(u0 + x * .012, v, .013 * (1 - x * x) - .002), 0, 8); }
  for (const v0 of [.125, .5, .875]) soc((u, x) => khan(u, v0 + x * .032, .013 * (1 - x * x) - .002), 20, 0, 1);
  // nút và hai tua khăn
  { const A = [-.645, CY + .12, KZ - .03]; m.mieng('khan', 'vai', [cau(A, [.085, .105, .12])], { o: .036, non: .006, bong: .15 }); m.ong('khan', 'cham', dayDeu(8, -100, 100).map(g => [ra(A, [-.02 - cos(g * D) * .078, sin(g * D) * .1, .02], 1), [-cos(g * D), sin(g * D), 0], .024]), { canh: 3, cao: .6, bong: .12 });
    for (const [d, n, L] of [[[-.45, -.62, .3], [-.7, .5, .3], .36], [[-.55, -.35, -.62], [-.55, .75, .2], .36]]) { const u = chuan(d), s = chuan(tich(n, u)), nn = tich(u, s), f = k => (x, t) => { const b = .045 + .1 * t ** .8, l = L * t * (1 - .1 * (1 - x * x) * t); return A.map((v, j) => v + u[j] * (l + .04) + s[j] * x * b + nn[j] * (.05 * t * t + .02 * sin(t * 6 + x * 2) + k * .018 * sqrt(max(0, 1 - x * x * .95)))); };
      for (const k of [1, -1]) { m.tam('khan', 'vai', [-1, -.5, 0, .5, 1], dayDeu(5), f(k), { lat: -k, bong: .15 }); for (const t0 of [.42, .74]) m.tam('khan', 'cham', dayDeu(4, -1, 1), [-1, 0, 1], (x, y) => ra(f(k)(x, t0 + y * .05), nn, k * (.01 * (1 - y * y) - .002)), { lat: -k, bong: .12 }); m.tam('khan', 'cham', [-1, 0, 1], dayDeu(5, .05, .98), (x, t) => ra(f(k)(x * .14, t), nn, k * (.01 * (1 - x * x) - .002)), { lat: -k, bong: .12 }); } } }
  // bốn chân cuống lá cong
  for (const [s, k] of [['T', 1], ['P', -1]]) { m.mieng('tay' + s, 'tet2', [day([[k * .27, .42, .1], [k * .37, .25, .13], [k * .35, .1, .2]], [.12, .1, .095]), cau([k * .35, .085, .235], [.105, .085, .13])], { o: .052, k: .06, sai: .007 }); m.mieng('chan' + s, 'tet2', [day([[k * .27, .42, -.46], [k * .37, .25, -.5], [k * .36, .1, -.46]], [.12, .1, .095]), cau([k * .36, .085, -.42], [.105, .085, .13])], { o: .052, k: .06, sai: .007 }); }
  m.diem = { cao: 1.55, tam: [0, .8, -.05], mieng: nghieng([0, CY - .2, ZF + .1]).map(v => +v.toFixed(3)), tay: [.35, .15, .35], beo: .74 };
  await m.xong();
}
