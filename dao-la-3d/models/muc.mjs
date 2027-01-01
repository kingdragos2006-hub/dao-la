// ===== Mực Nghiên và hai nhánh: muc (ngồi trong nghiên mực, cầm bút lông), muc1 (Mực Ông Đồ: khăn xếp, râu, hai câu đối), muc2 (Mực Một Nắng: kính râm, giàn phơi tre, mặt trời nhỏ) =====
// Theo hình vẽ muc() trong gamenow/art2.js, art3.js: ô 200 đổi ra 3D bằng x = (X - 100) * S, y = (Yđất - Y) * S. Hình chỉ có mặt trước, phần lưng là tự nghĩ.
// Chạy: node models/muc.mjs [muc muc1 muc2]
import { Mo, xuat, cau, que, hop, tien, day, khoet, tuy, mtx, congQua } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, atan2, sqrt, floor } = Math, D = PI / 180, LAM = process.argv.slice(2), lam = k => !LAM.length || LAM.includes(k);
const MAU = { da: '#f3d8cf', da2: '#d3a5a8', muc: '#2c3e66', muc2: '#1b2644', loe: '#6f86b8', da_: '#76838f', da_2: '#4a5561', da_3: '#a3afba', tre: '#d9b06a', do: '#d5402b', do2: '#a32a1e', long: '#f6efe0', trang: '#fffdf4', den: '#2a1820', vienMat: '#a5636d', ma: '#ee9a98', vang: '#e3b445',
  go: '#6b3d22', soc: '#4a5f92', bac: '#f4f1ea', lot: '#fff6df', kho: '#eeb676', kho2: '#c57a3a', kho3: '#fbe0b0', ma2: '#e27a58', phoi: '#c9a052', phoi2: '#7f5a22', kinh: '#2a2230', loa: '#a8a4b4', nan: '#f3dfa8', nang: '#fbd15c', nang2: '#f0a22e' };

// ---- đồ nghề nhỏ ----
const kep = (v, a, b) => v < a ? a : v > b ? b : v, em = (a, b, v) => { v = kep((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, tron = (a, b, t) => a + (b - a) * t;
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); }, ra = (p, n, k) => p.map((v, i) => v + n[i] * k), tich = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], cham3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, dayDeu = (n, a = 0, b = 1) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
const gop = (ds, k) => tuy((x, y, z) => { let d = 1e9; for (const p of ds) d = d > 1e8 ? p.d(x, y, z) : smin(d, p.d(x, y, z), p.k ?? k); return d; }, [0, 1, 2].map(i => min(...ds.map(p => p.lo[i])) - k * .3), [0, 1, 2].map(i => max(...ds.map(p => p.hi[i])) + k * .3));
const phu = (f, dy, cat, k = .03) => tuy((x, y, z) => smax(f.d(x, y, z) - dy, cat(x, y, z), k), f.lo.map(v => v - dy), f.hi.map(v => v + dy)); // lớp đất đắp lên mặt khối f, chỉ ở chỗ cat < 0
const huong = (f, p) => { const e = .004; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.2) => { h = chuan(h); let t = xa; for (let i = 0; i < 140; i++) { const d = f.d(...o.map((v, j) => v + h[j] * t)); if (d < .0004) break; t -= d * .75; } const p = ra(o, h, t); return { p, n: huong(f, p) }; }; // đi từ ngoài vào theo hướng -h, chạm mặt khối ở đâu
const xoayTheo = n => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, 0], giua = (P, t) => { const x = min(.99999, max(0, t)) * (P.length - 1), i = floor(x), a = P[i], b = P[i + 1]; return a.map((v, j) => v + (b[j] - v) * (x - i)); };
const cacDoan = pts => { const n = pts.length; return (x, y) => { let d = 1e9, s = 1; for (let i = 0, j = n - 1; i < n; j = i++) { const [ax, ay] = pts[i], [bx, by] = pts[j], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay, t = kep((wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9), 0, 1), qx = wx - ex * t, qy = wy - ey * t; d = min(d, qx * qx + qy * qy); const a = y >= ay, b = y < by, c = ex * wy > ey * wx; if ((a && b && c) || (!a && !b && !c)) s = -s; } return s * sqrt(d); }; }; // khoảng cách tới đa giác phẳng
// thân mực: tiện tròn theo viền [bán kính, y] rồi ép dẹt theo z
const bau = (pts, ez, n = 4) => { const t = tien([0, 0, 0], congQua(pts, n).map(([r, y]) => [max(0, r), y]), .004), R = max(...pts.map(p => p[0])) + .02, Y = pts.map(p => p[1]), e2 = 1 / ez / ez - 1; return tuy((x, y, z) => { const w = z / ez; return t.d(x, y, w) / sqrt(1 + e2 * w * w / (x * x + w * w + 1e-6)); }, [-R, min(...Y) - .02, -R * ez], [R, max(...Y) + .02, R * ez]); };
// vây: miếng đất dẹt theo đa giác (x, y), dày day ở gốc, mỏng ra mép; lui(x, y): lệch theo z
const vayDat = (pts, dy, lui, bo = .035) => { const f = cacDoan(pts), X = pts.map(p => p[0]), Y = pts.map(p => p[1]); return tuy((x, y, z) => { const a = f(x, y) + bo, h = abs(z - lui(x, y)) - dy * (.45 + .55 * em(-.02, -.14, a - bo)) + bo; return (min(max(a, h), 0) + hypot(max(a, 0), max(h, 0)) - bo) * .85; }, [min(...X) - .03, min(...Y) - .03, -.32], [max(...X) + .03, max(...Y) + .03, .25]); };
const lat = f => tuy((x, y, z) => f.d(-x, y, z), [-f.hi[0], f.lo[1], f.lo[2]], [-f.lo[0], f.hi[1], f.hi[2]]);

/* Mo có thêm mấy kiểu miếng dựng lưới thẳng, gọn hơn nướng khối mà vẫn tính chỗ tối ở khe:
   tam: tấm đất theo hàm f(u, v); voi: con đất tròn chạy qua các điểm [x, y, z, r]; ong: con đất nửa tròn dán theo đường; vien: viên dẹt ấn lên mặt khối; xoe: khối tiện tròn quanh một trục bất kỳ.
   o.mem: miếng này đi theo m.da(x, y, z) -> [khớp A, khớp B, phần theo B], cho thân mực uốn mềm. m.nga: ngả cả con (trừ goc, chan) ra sau quanh trục than */
function dung(id, o = {}) {
  const m = new Mo(id, { mau: MAU, o: .036, k: .05, non: .006, bong: .45, sai: .004, ...o }), VE = [], GIA = []; let nay = null; const MEM = 777;
  const ten = p => m.xuong_[p.kh].ten, boQua = (a, b) => b === 'nham' && a !== 'nham' || a === 'nham' && b === 'mat' || (m.roi || []).some(r => r.test(b) && !r.test(a));
  m.chung = (x, y, z) => { let d = 1e9; for (const q of [...m.mieng_, ...GIA]) { const b = hypot(max(q.lo[0] - x, 0, x - q.hi[0]), max(q.lo[1] - y, 0, y - q.hi[1]), max(q.lo[2] - z, 0, z - q.hi[2])); if (b >= d || b >= .5 || (nay && boQua(nay, q.ten || (q.ten = ten(q))))) continue; const v = q.d(x, y, z); if (v < d) d = v; } return d; };
  m.gia = (khop, ...ds) => ds.flat().forEach(p => GIA.push({ ...p, ten: khop })); // khối chỉ để tính chỗ tối
  const mieng0 = m.mieng.bind(m); m.mieng = (khop, mau, ds, o = {}) => mieng0(khop, mau, ds, o.mem ? { ...o, khop2: 'goc', tron: () => 1 } : o);
  const toi = (p, n) => { let oc = 0; for (const [h, w] of [[.025, 1], [.06, .8], [.12, .6], [.22, .42], [.36, .28]]) { const d = min(m.chung(...ra(p, n, h)), p[1] + n[1] * h + .01); oc += min(1, max(0, (h - d) / h)) * w; } return min(1, max(.12, 1 - oc / 3.1 * 1.25)); };
  const cho = (khop, mau, o) => { const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop); return (V, p, n, s) => { V.push([...p, ...n, ...c, s, o.bong ?? .4, o.sang || 0, kh, o.mem ? m.ix('goc') : kh, o.mem ? 1 : 0, o.vet ?? 1]); }; };
  m.tam = (khop, mau, U, W, f, o = {}) => VE.push((V, T) => { nay = khop; const dat = cho(khop, mau, o), b0 = V.length, nu = U.length, e = .003, lt = o.lat || 1;
    for (const v of W) for (const u of U) { const p = f(u, v), d = (a, b) => a.map((t, i) => t - b[i]), u1 = o.kin ? u + e : min(U[nu - 1], u + e), u0 = o.kin ? u - e : max(U[0], u - e), v1 = min(W[W.length - 1], v + e), v0 = max(W[0], v - e); let n = chuan(tich(d(f(u1, v), f(u0, v)), d(f(u, v1), f(u, v0))).map(t => t * lt)); if (o.phap) n = o.phap(u, v, n); dat(V, p, n, max(o.ao || .12, toi(p, n))); }
    const nk = o.kin ? nu : nu - 1; for (let j = 0; j < W.length - 1; j++) for (let i = 0; i < nk; i++) { const a = b0 + j * nu + i, b = b0 + j * nu + (i + 1) % nu, c = a + nu, g = b + nu; lt > 0 ? T.push(a, b, c, b, g, c) : T.push(a, c, b, b, c, g); } });
  // con đất tròn: P = [[x, y, z, r]...]; o.n: số đoạn chia giữa hai điểm, o.canh: số cạnh, o.kin: khép vòng, o.det: ép dẹt theo hướng o.phap
  m.voi = (khop, mau, P, o = {}) => { const K = o.canh || 8, Q = o.kin || o.thang ? P : congQua(P, o.n || 4), L = Q.length; if (!o.koBong) m.gia(khop, day(P.map(p => p.slice(0, 3)), P.map(p => p[3]), { n: 3, thang: o.kin || o.thang }));
    VE.push((V, T) => { nay = khop; const dat = cho(khop, mau, o), H = []; let e = null; const xe = (q, t, r, dau) => { if (!e) e = chuan(tich(t, o.phap || (abs(t[1]) < .8 ? [0, 1, 0] : [0, 0, 1]))); e = chuan(ra(e, t, -cham3(e, t))); const g = tich(t, e), b = V.length; H.push(b); for (let k = 0; k < K; k++) { const a = k / K * 2 * PI, w = [0, 1, 2].map(j => e[j] * cos(a) + g[j] * sin(a)), wn = [0, 1, 2].map(j => e[j] * cos(a) * (o.det || 1) + g[j] * sin(a) / (o.det || 1)), v = [0, 1, 2].map(j => e[j] * cos(a) + g[j] * sin(a) * (o.det || 1)), p = ra(q.slice(0, 3), v, r), n = chuan(dau ? ra(w.map(x => x * (1 - abs(dau))), t, dau) : wn); dat(V, p, n, max(o.ao || .16, toi(p, n))); } };
      for (let i = 0; i < L; i++) { const q = Q[i], a = Q[o.kin ? (i + L - 1) % L : max(0, i - 1)], b = Q[o.kin ? (i + 1) % L : min(L - 1, i + 1)], t = chuan([0, 1, 2].map(j => b[j] - a[j])), r = q[3], tr = o.tron2 ?? .9; if (!o.kin && i === 0) { xe(ra(q, t, -r * tr), t, r * .3, -.95); xe(ra(q, t, -r * tr * .72), t, r * .72, -.65); } xe(q, t, r, 0); if (!o.kin && i === L - 1) { xe(ra(q, t, r * tr * .72), t, r * .72, .65); xe(ra(q, t, r * tr), t, r * .3, .95); } }
      const R = H.length, R1 = o.kin ? R : R - 1; for (let i = 0; i < R1; i++) for (let k = 0; k < K; k++) { const A = H[i] + k, B = H[i] + (k + 1) % K, C = H[(i + 1) % R] + k, E = H[(i + 1) % R] + (k + 1) % K; T.push(A, B, C, B, E, C); }
      if (!o.kin) for (const [b, dao] of [[H[0], 1], [H[R - 1], 0]]) for (let k = 1; k < K - 1; k++) dao ? T.push(b, b + k + 1, b + k) : T.push(b, b + k, b + k + 1); }); };
  // P: [điểm, hướng mặt, nửa bề ngang]
  m.ong = (khop, mau, P, o = {}) => VE.push((V, T) => { nay = khop; const dat = cho(khop, mau, o), K = o.canh || 4, mo = (o.mo || 100) * D, b0 = V.length, L = P.length;
    P.forEach(([p, n, r], i) => { const a = P[o.kin && i === 0 ? L - 2 : max(0, i - 1)][0], b = P[o.kin && i === L - 1 ? 1 : min(L - 1, i + 1)][0], t = chuan(b.map((v, j) => v - a[j])), g = chuan(tich(t, n)), n1 = tich(g, t), dau = o.kin ? 0 : i === 0 ? -1 : i === L - 1 ? 1 : 0;
      for (let k = 0; k <= K; k++) { const w = -mo + 2 * mo * k / K, x = sin(w), y = cos(w), q = p.map((v, j) => v + (g[j] * x + n1[j] * y * (o.cao || 1)) * r), h = chuan([0, 1, 2].map(j => g[j] * x + n1[j] * y + t[j] * dau * .8)); dat(V, q, h, max(o.ao || .35, toi(q, h)) * (.66 + .34 * max(0, y))); } });
    for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const a = b0 + i * (K + 1) + k, b = a + K + 1; T.push(a, a + 1, b, a + 1, b + 1, b); }
    if (!o.kin) for (const [i, dao] of [[0, 0], [L - 1, 1]]) for (let k = 1; k < K; k++) { const a = b0 + i * (K + 1); dao ? T.push(a, a + k, a + k + 1) : T.push(a, a + k + 1, a + k); } });
  m.vien = (khop, mau, f, p, n, rx, ry, h, o = {}) => { const M = mtx(xoayTheo(n)), g0 = o.goc || 0, A = dayDeu(o.canh || 20).slice(0, -1), R = o.vong || [1.05, .97, .8, .45, .001];
    m.tam(khop, mau, A, [...R].reverse(), (u, q) => { const a = u * 2 * PI, q1 = min(q, 1) * (1 + (o.meo || 0) * sin(a * 3 + rx * 90)), x0 = cos(a) * rx * q1, y0 = sin(a) * ry * q1, x = x0 * cos(g0) - y0 * sin(g0), y = x0 * sin(g0) + y0 * cos(g0), w = cham(f, p.map((v, j) => v + M[j * 3] * x + M[j * 3 + 1] * y), n, .5).p, nen = (o.nen || []).reduce((s, [dx, dy, a2, b2, h2]) => s + h2 * sqrt(max(0, 1 - ((x + dx) / a2) ** 2 - ((y + dy) / b2) ** 2)), 0); return ra(w, n, nen + (q > 1 ? -.02 : h * sqrt(max(0, 1 - q * q)))); },
      { kin: 1, lat: -1, vet: 0, ...o, phap: (u, q, k) => { if (q < .01) return n; if (q <= 1) return k; const a = u * 2 * PI + g0, x = cos(a), y = sin(a) * rx / ry; return chuan(n.map((v, j) => v * .5 + M[j * 3] * x + M[j * 3 + 1] * y)); } }); };
  // khối tiện: P = [[r, h]...] đi dọc trục d từ điểm at
  m.xoe = (khop, mau, at, d, P, o = {}) => { d = chuan(d); const e = chuan(tich(abs(d[1]) < .9 ? [0, 1, 0] : [0, 0, 1], d)), g = tich(d, e), L = P.length, A = dayDeu(o.canh || 10).slice(0, -1), v = (a, x, y) => [0, 1, 2].map(j => (e[j] * cos(a * 2 * PI) + g[j] * sin(a * 2 * PI)) * x + d[j] * y);
    m.tam(khop, mau, A, dayDeu(L - 1, 0, L - 1), (a, i) => ra(at, v(a, ...giua(P, i / (L - 1))), 1), { kin: 1, ...o, phap: (a, i) => { const p = P[max(0, i - 1)], q = P[min(L - 1, i + 1)]; return chuan(v(a, q[1] - p[1] || 1e-4, p[0] - q[0])); } }); };
  const goiCu = m.goi.bind(m); m.goi = (V, T, dem) => { for (const f of VE) { const t0 = T.length; f(V, T); dem.push(['+' + nay, (T.length - t0) / 3]); } nay = null; if (process.env.DEM) console.log(dem.map(([k, n]) => k + ':' + n).join(' ')); const g0 = m.ix('goc');
    for (const v of V) if (v[13] === g0 && v[14] === 1 && v[12] !== g0) { const [a, b, w] = m.da(v[0], v[1], v[2]); v[12] = m.ix(a); v[13] = m.ix(b); v[14] = kep(w, 0, 1); }
    if (m.nga) { const [cy, cz, g] = m.nga, c = cos(g * D), s = sin(g * D), xo = (y, z) => [cy + (y - cy) * c - (z - cz) * s, cz + (y - cy) * s + (z - cz) * c], dung_ = t => /^(goc|chan)/.test(t); for (const v of V) if (!dung_(m.xuong_[v[12]].ten)) { [v[1], v[2]] = xo(v[1], v[2]); [v[4], v[5]] = [v[4] * c - v[5] * s, v[4] * s + v[5] * c]; }
      m.xuong_.forEach(k => { if (!dung_(k.ten)) { const [y, z] = xo(k.at[1], k.at[2]); k.at = [k.at[0], +y.toFixed(4), +z.toFixed(4)]; } }); for (const k of ['tam', 'mieng', 'tay']) { const p = m.diem[k], [y, z] = xo(p[1], p[2]); m.diem[k] = [p[0], +y.toFixed(3), +z.toFixed(3)]; } }
    return goiCu(V, T, dem); };
  m.xong = async () => { for (const p of m.mieng_) { const c = p.c; Object.defineProperty(p, 'c', { get() { nay = ten(p); return c; } }); } return xuat(m); };
  return m;
}

// ---- mắt ---- (sang giữ dưới .3)
const khung = (f, x, y, bx = 1, by = bx) => { const q = cham(f, [x, y, 0], [0, 0, 1]), n = chuan([q.n[0] * bx, q.n[1] * by, q.n[2]]), M = mtx(xoayTheo(n)); return { p: q.p, n, M, dat: (u, v) => q.p.map((t, j) => t + M[j * 3] * u + M[j * 3 + 1] * v), len: (u, v, h) => ra(cham(f, q.p.map((t, j) => t + M[j * 3] * u + M[j * 3 + 1] * v), n, .5).p, n, h) }; };
const vom = (u, v, a, b, h) => h * sqrt(max(0, 1 - (u / a) ** 2 - (v / b) ** 2));
function matNham(m, k, f, da, rx, ry, h, vo = -.2) { // mí khép: vòm da che hết mắt, một nét cong
  m.vien('nham', da, f, k.p, k.n, rx, ry, h, { canh: 18, vong: [1.04, .93, .65, .001], vet: 1, ao: .72 });
  m.ong('nham', 'den', dayDeu(10, -1, 1).map(t => { const u = t * rx * .78, v = ry * (vo - .26 + .52 * t * t); return [k.len(u, v, vom(u, v, rx, ry, h) - .001), chuan(k.n.map((q, j) => q + k.M[j * 3] * u * 3 + k.M[j * 3 + 1] * v * 3)), .021 - abs(t) * .008]; }), { canh: 4, bong: .4, vet: 0 });
}
// lòng trắng, con ngươi, đốm sáng; mi: độ cao mí sụp tính theo ry (bỏ trống là mắt mở to), ng: mí nghiêng
function matMo(m, k, f, { rx, ry, h = .04, da = 'da', mi = null, ng = 0, nx = 0, ny = 0, co = .62, vien = 1.07 }) {
  const nen = [0, 0, rx * 1.02, ry * 1.02, h]; m.vien('mat', 'vienMat', f, k.p, k.n, rx * vien, ry * vien, .022, { canh: 24, vong: [1.04, .95, .8] }); m.vien('mat', 'trang', f, k.p, k.n, rx, ry, h, { canh: 22, vong: [1.04, .95, .72, .001], bong: .85, sang: .08, ao: .6 });
  const px = nx * rx, py = ny * ry, pr = rx * co, pry = pr * ry / rx; m.vien('mat', 'den', f, k.dat(px, py), k.n, pr, pry, .009, { canh: 18, vong: [1.05, .94, .6, .001], bong: .95, ao: .5, nen: [[px, py, ...nen.slice(2)]] });
  for (const [a, b, r] of [[-.36, mi == null ? .38 : .04, .34], [.34, -.4, .17]]) { const gx = px + pr * a, gy = py + pry * b; m.vien('mat', 'trang', f, k.dat(gx, gy), k.n, pr * r, pr * r * 1.05, .009, { canh: 10, vong: [1.04, .9, .001], bong: .9, sang: .25, nen: [[gx, gy, ...nen.slice(2)], [gx - px, gy - py, pr, pry, .009]] }); }
  if (mi == null) return; const A = rx * 1.14, B = ry * 1.14, H = h + .026, yl = x => mi * ry + ng * x, a0 = asin(kep(mi * ry / B, -.9, .9)); // vòm mí, cắt chéo ở yl
  m.tam('mat', da, dayDeu(12, a0, PI - a0), [-.3, 0, .15, .45, .8, 1, 1.1], (a, v) => { const x = cos(a) * A, c = min(1, max(0, v)), y = tron(yl(x), max(yl(x), sin(a) * B), c); return k.len(x * .999, y, v < 0 ? .004 : v > 1 ? -.02 : vom(x, y, A * 1.001, B * 1.001, H)); }, { lat: -1, vet: 1, ao: .55, phap: (a, v, n) => v < 0 || v > 1 ? chuan(k.n.map((t, j) => t * .5 + k.M[j * 3] * (v > 1 ? cos(a) : 0) + k.M[j * 3 + 1] * (v > 1 ? sin(a) : -1))) : n });
  m.ong('mat', 'den', dayDeu(10, -1, 1).map(t => { const x = t * A * .98, y = yl(x) - .004; return [k.len(x, y, vom(x, y, A, B, H) - .004), chuan(k.n.map((q, j) => q - k.M[j * 3 + 1] * .5)), .018 - .005 * abs(t)]; }), { canh: 4, bong: .5, vet: 0, ao: .8 });
}
// nét đất vẽ theo mặt khối, nhìn từ trước (sau: 1 là từ phía lưng)
const net = (m, khop, mau, f, P, r, o = {}) => { const Q = congQua(P, o.n || 4), L = Q.length - 1; m.ong(khop, mau, Q.map(([x, y], i) => { const q = cham(f, [x, y, 0], [0, 0, o.sau ? -1 : 1]), t = i / L; return [ra(q.p, q.n, o.nhoi || 0), q.n, typeof r === 'function' ? r(t) : r * (1 - .55 * abs(2 * t - 1) ** 3)]; }), { ao: .6, ...o }); };
// bút lông: at là chỗ cổ bút, d hướng ra đầu lông, L dài cán
function butLong(m, khop, at, d, L, s = 1) {
  d = chuan(d); m.gia(khop, que(at, ra(at, d, -L), .03 * s), cau(ra(at, d, .1 * s), .075 * s));
  m.xoe(khop, 'tre', at, d, [[.001, -L - .02], [.022, -L - .012], [.031, -L + .012], [.029, -L * .5], [.03, .01], [.001, .012]].map(([r, h]) => [r * s, h]), { canh: 7 });
  m.xoe(khop, 'do', at, d, [[.02, -.035], [.044, -.03], [.05, -.008], [.046, .02], [.02, .026]].map(p => p.map(v => v * s)), { canh: 9 });
  m.xoe(khop, 'long', at, d, [[.03, .01], [.055, .02], [.07, .05], [.078, .088], [.05, .1]].map(p => p.map(v => v * s)), { canh: 9, bong: .3 });
  m.xoe(khop, 'muc', at, d, [[.05, .07], [.084, .082], [.088, .115], [.078, .165], [.052, .225], [.024, .27], [.001, .292]].map(p => p.map(v => v * s)), { canh: 12, bong: .9 }); return ra(at, d, .28 * s);
}

// ============ dáng gốc: Mực Nghiên ============
if (lam('muc')) {
  const m = dung('muc'), YM = .845, XM = .18, RIM = .55; m.nga = [.4, 0, -7];
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .36, -.03]).khop('dau', 'than', [0, .56, -.03]).khop('mat', 'dau', [0, YM, .28]).khop('nham', 'dau', [0, YM, .28]).khop('vayT', 'dau', [.33, 1.12, -.05]).khop('vayP', 'dau', [-.33, 1.12, -.05]).khop('chop', 'dau', [0, 1.36, -.04]);
  m.khop('tayT', 'than', [.29, .56, .06]).khop('tayP', 'than', [-.29, .56, .06]).khop('but', 'tayT', [.63, .82, .26]).khop('chanT', 'goc', [.18, .48, .1]).khop('chanP', 'goc', [-.18, .48, .1]);
  m.roi = [/^(tay|but)/]; m.da = (x, y, z) => y < .8 ? ['than', 'dau', em(.44, .62, y)] : y > 1.34 ? ['dau', 'chop', em(1.34, 1.62, y)] : ['dau', x > 0 ? 'vayT' : 'vayP', em(.3, .56, abs(x))];
  // áo mực: thân tròn, chóp nhọn, hai vây tam giác
  const than = bau([[0, .2], [.24, .21], [.335, .34], [.37, .58], [.372, .82], [.355, 1.0], [.355, 1.14], [.325, 1.27], [.24, 1.44], [.125, 1.585], [.035, 1.665], [0, 1.67]], .84), dat = p => tuy((x, y, z) => p.d(x, y, z + .03), p.lo.map((v, i) => i === 2 ? v - .03 : v), p.hi.map((v, i) => i === 2 ? v - .03 : v)), nen = dat(than);
  const vay = vayDat(congQua([[.1, 1.42], [.3, 1.36], [.5, 1.24], [.665, 1.115], [.69, 1.06], [.655, 1.015], [.52, .97], [.34, .945], [.1, .95]], 3), .075, (x, y) => -.05 - .26 * max(0, x - .3) ** 1.3 + .035 * sin(y * 15 + 1) * em(.42, .7, x), .045), ao = gop([nen, vay, lat(vay)], .09);
  m.mieng('dau', 'da', [ao], { mem: 1, o: .034, sai: .0032, non: .006 });
  // đốm mực: bốn đốm trước như hình vẽ, thêm mấy đốm và một vệt bắn sau lưng
  for (const [x, y, r, s] of [[-.075, 1.425, .05, 1], [.08, 1.315, .06, 1], [-.095, 1.2, .046, 1], [.15, 1.13, .042, 1], [.12, 1.38, .055, -1], [-.1, 1.22, .07, -1], [.16, 1.06, .05, -1], [-.03, 1.0, .042, -1], [-.2, .92, .05, -1], [.06, .82, .056, -1], [.33, 1.17, .045, -1], [-.42, 1.1, .04, -1]]) { const q = cham(ao, [x, y, 0], [0, 0, s]); m.vien('dau', 'muc', ao, q.p, q.n, r, r * .82, .012, { mem: 1, canh: 12, vong: [1.05, .9, .5, .001], meo: .06, bong: .8, goc: x * 9 }); }
  // mắt, má, cái vòi phun mực
  for (const s of [1, -1]) {
    const k = khung(ao, s * XM, YM, .7, .5); matMo(m, k, ao, { rx: .128, ry: .138, h: .05, nx: -s * .16, ny: -.08, co: .64 }); matNham(m, k, ao, 'da', .145, .152, .084);
    const q = khung(ao, s * .285, .69, 1); m.vien('dau', 'ma', ao, q.p, q.n, .066, .044, .012, { mem: 1, canh: 14, vong: [1.05, .9, .5, .001], vet: 1, ao: .6 });
  }
  { const q = khung(ao, 0, .675, .4); m.voi('dau', 'da2', dayDeu(12).slice(0, -1).map(t => { const a = t * 2 * PI; return [...q.len(cos(a) * .052, sin(a) * .045, .012), .022]; }), { kin: 1, canh: 6, koBong: 1 }); m.vien('dau', 'muc2', ao, q.p, q.n, .05, .043, .012, { canh: 12, vong: [1, .6, .001], bong: .9 }); }

  // nghiên mực: khay đá thành dày, loe miệng
  const A = y => tron(.545, .66, kep(y / RIM, 0, 1)), C = y => tron(.42, .525, kep(y / RIM, 0, 1)), hv = (x, z, a, c, r) => { const p = abs(x) - a + r, q = abs(z) - c + r; return hypot(max(p, 0), max(q, 0)) + min(max(p, q), 0) - r; };
  const khay = tuy((x, y, z) => smax(hv(x, z, A(y), C(y), .2), max(-y, y - RIM), .07) * .97, [-.68, -.01, -.55], [.68, RIM + .01, .55]), long = Object.assign(tuy((x, y, z) => smax(hv(x, z, A(y) - .078, C(y) - .078, .15), .4 - y, .05), [-.66, .38, -.52], [.66, .7, .52]), { khoet: 1, k: .045 });
  m.mieng('goc', 'da_', [khay, long], { o: .042, sai: .0044, non: .011, bong: .3 });
  m.ong('goc', 'da_3', dayDeu(44).map(t => { const a = t * 2 * PI, h = [sin(a), 0, cos(a)], q = cham(khay, [0, .235 - .05 * cos(a) ** 2, 0], h); return [ra(q.p, q.n, -.004), q.n, .017 + .004 * sin(a * 5)]; }), { kin: 1, canh: 3, ao: .5 });
  // mực trong nghiên, vài vệt loé
  const YN = .475, bo = a => 1 / (abs(sin(a) / .605) ** 5 + abs(cos(a) / .47) ** 5) ** .2; m.gia('goc', hop([0, YN - .1, 0], [.52, .1, .4], .09));
  const matMuc = (a, v) => { const r = bo(a) * v; return [sin(a) * r, YN + .008 * sin(v * 26 + sin(a * 2)) + .012 * em(.86, 1, v), cos(a) * r]; }; m.tam('goc', 'muc', dayDeu(36).slice(0, -1), [.25, .5, .62, .74, .86, 1], (u, v) => matMuc(u * 2 * PI, v), { kin: 1, lat: -1, bong: 1, vet: 0, ao: .5 });
  for (const [a0, a1, v] of [[-68, -34, .87], [100, 122, .84], [-150, -122, .85]]) m.ong('goc', 'loe', dayDeu(7).map(t => { const p = matMuc(tron(a0, a1, t) * D, v); return [[p[0], p[1] + .002, p[2]], [0, 1, 0], .019 * (.35 + .65 * sin(PI * t))]; }), { canh: 3, cao: .45, bong: .9, vet: 0, ao: .8 });
  // mực tràn qua mép, chảy thành giọt: phía trước nhiều, phía sau hai vệt
  const giot = [[-.41, .17, .085], [-.235, .09, .1], [-.06, .24, .085], [.09, .1, .09], [.3, .1, .1], [.41, .23, .085]], sau = [[.42, .24, .07], [.3, .12, .08], [.16, .17, .07], [-.38, .15, .06]];
  const chay = (x, ds) => { let v = 0; for (const [c, l, w] of ds) v = max(v, l * max(0, 1 - ((x - c) / w) ** 2) ** .5); return v; };
  m.mieng('goc', 'muc', [phu(khay, .024, (x, y, z) => { const g = z > 0 ? min(abs(x) - .5, 0) : min(abs(x - .29) - .2, abs(x + .38) - .07); return (z > 0 ? max(abs(x) - .5, RIM - .055 - chay(x, giot) - y) : max(g, RIM - .045 - chay(x, sau) - y)) * .8; }, .035), Object.assign(tuy(long.d, long.lo, long.hi), { khoet: 1, k: .02 })], { o: .028, k: .02, non: .004, bong: .95, vet: 0, sai: .003 });
  // thỏi mực dựng ở góc sau
  { const P = [-.43, .62, -.33], X = [-14, 24, 12]; m.mieng('goc', 'muc2', [hop(P, [.062, .2, .042], .02, { xoay: X })], { o: .03, sai: .003, non: .003, bong: .5 }); m.mieng('goc', 'vang', [hop(ra(P, [mtx(X)[1], mtx(X)[4], mtx(X)[7]], .1), [.068, .022, .048], .012, { xoay: X })], { o: .022, sai: .003, non: 0, bong: .7 }); }
  // tua mực: hai cái vắt qua mép trước, hai cái vắt mép sau
  for (const [t, s] of [['T', 1], ['P', -1]]) {
    m.voi('chan' + t, 'da', [[.16 * s, .5, .1, .062], [.185 * s, .625, .3, .062], [.2 * s, .645, .47, .058], [.212 * s, .565, .6, .054], [.205 * s, .43, .615, .05], [.17 * s, .36, .61, .05]]);
    m.voi('chan' + t, 'da', s > 0 ? [[.16, .5, -.12, .06], [.2, .62, -.33, .058], [.23, .635, -.5, .054], [.28, .53, -.61, .05], [.36, .4, -.61, .044], [.45, .42, -.59, .038], [.45, .5, -.585, .034]] : [[-.12, .5, -.14, .06], [-.14, .625, -.34, .058], [-.16, .64, -.5, .054], [-.18, .52, -.615, .05], [-.13, .4, -.6, .046], [-.06, .4, -.6, .04]]);
  }
  // hai tay: tay trái cầm bút, tay phải giơ lên chào
  m.voi('tayT', 'da', [[.24, .58, .04, .07], [.38, .615, .15, .066], [.54, .645, .24, .06], [.635, .73, .275, .056], [.65, .84, .285, .054], [.612, .895, .3, .05], [.572, .86, .285, .046]]);
  m.voi('tayP', 'da', [[-.24, .58, .04, .07], [-.4, .615, .13, .064], [-.56, .655, .2, .056], [-.655, .77, .23, .052], [-.67, .9, .25, .062], [-.65, .97, .27, .072]]);
  const dau = butLong(m, 'but', [.7, 1.08, .24], [.24, 1, -.05], .5, 1.12);
  m.diem = { cao: 1.68, tam: [0, .82, 0], mieng: [0, .675, .36], tay: dau.map(v => +v.toFixed(3)), beo: .62 };
  await m.xong();
}

// ============ nhánh 1: Mực Ông Đồ ============
if (lam('muc1')) {
  const m = dung('muc1'), YM = .985, XM = .178; m.nga = [.4, 0, -7];
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .42, 0]).khop('dau', 'than', [0, .7, 0]).khop('mat', 'dau', [0, YM, .32]).khop('nham', 'dau', [0, YM, .32]).khop('vayT', 'dau', [.36, 1.16, -.04]).khop('vayP', 'dau', [-.36, 1.16, -.04]).khop('chop', 'dau', [0, 1.56, 0]).khop('rau', 'dau', [0, .74, .36]);
  m.khop('tayT', 'than', [.3, .54, .08]).khop('tayP', 'than', [-.3, .54, .08]).khop('but', 'tayT', [.6, .66, .32]).khop('but2', 'tayP', [-.61, .68, .32]).khop('chanT', 'goc', [.16, .42, 0]).khop('chanP', 'goc', [-.16, .42, 0]);
  const YL = 1.5, XL = .64, ZL = -.33; m.khop('lienT', 'than', [XL, YL, ZL]).khop('lienP', 'than', [-XL, YL, ZL]);
  m.roi = [/^(tay|but)/, /^lien/, /^chan/]; m.da = (x, y, z) => y < .82 ? ['than', 'dau', em(.5, .72, y)] : y > 1.56 ? ['dau', 'chop', em(1.56, 1.76, y)] : ['dau', x > 0 ? 'vayT' : 'vayP', em(.34, .56, abs(x))];
  const than = bau([[0, .3], [.2, .31], [.33, .4], [.4, .56], [.415, .76], [.395, .95], [.37, 1.12], [.35, 1.3], [.275, 1.48], [.175, 1.64], [.07, 1.785], [0, 1.83]], .86);
  const vay = vayDat(congQua([[.1, 1.34], [.36, 1.3], [.5, 1.215], [.615, 1.125], [.63, 1.07], [.58, 1.03], [.47, 1.0], [.34, 1.0], [.1, 1.0]], 3), .07, (x, y) => -.04 - .2 * max(0, x - .3) ** 1.3 + .03 * sin(y * 16) * em(.42, .64, x), .04), ao = gop([than, vay, lat(vay)], .08);
  m.mieng('dau', 'da', [ao, khoet(hop([0, .2, 0], [.6, .25, .6], .02))], { mem: 1, o: .04, sai: .0048, non: .006 });
  for (const [x, y, r, s] of [[.04, 1.68, .04, 1], [-.07, 1.63, .045, -1], [.13, 1.02, .05, -1], [-.14, .92, .06, -1], [.02, .83, .045, -1], [-.44, 1.12, .038, -1], [.4, 1.14, .035, 1]]) { const q = cham(ao, [x, y, 0], [0, 0, s]); m.vien('dau', 'muc', ao, q.p, q.n, r, r * .82, .012, { mem: 1, canh: 10, vong: [1.05, .82, .001], meo: .06, bong: .8, goc: x * 9 }); }

  // khăn xếp: bốn vòng vải quấn chồng, trước trán vắt chéo thành chữ nhân, kẻ sáng giữa các vòng
  const vk = (i, a, lech = 0) => { const y0 = 1.225 + i * .093, R = [.385, .372, .34, .285][i] + lech, nh = max(0, cos(a)) ** 5 * .085 * (1 - i * .22); return [sin(a) * R, y0 + nh - .018 * cos(a), cos(a) * R * .9]; };
  for (let i = 0; i < 4; i++) m.voi('dau', 'muc2', dayDeu(24).slice(0, -1).map(t => [...vk(i, t * 2 * PI), .068 - i * .003]), { kin: 1, canh: 5, bong: .35 });
  for (let i = 0; i < 3; i++) m.voi('dau', 'soc', dayDeu(24).slice(0, -1).map(t => { const a = t * 2 * PI, p = vk(i, a, .054 - i * .008); p[1] += .046; return [...p, .0175]; }), { kin: 1, canh: 3, koBong: 1, ao: .6 });
  { const q = [0, 1.3, -.41]; m.mieng('dau', 'soc', [cau(q, [.075, .055, .045])], { o: .03, sai: .004 }); for (const s of [1, -1]) m.voi('dau', 'muc2', [[.02 * s, 1.29, -.42, .03], [.07 * s, 1.2, -.46, .042], [.09 * s, 1.08, -.45, .036]], { canh: 6, n: 3, det: .5, phap: [0, 0, 1] }); }

  // mắt nghiêm, mí sụp, kính gọng tròn
  for (const s of [1, -1]) {
    const k = khung(ao, s * XM, YM, .5, .3); matMo(m, k, ao, { rx: .112, ry: .116, h: .045, mi: .3, ng: -s * .1, nx: -s * .14, ny: -.12, co: .6 }); matNham(m, k, ao, 'da', .128, .13, .076);
    m.voi('dau', 'den', dayDeu(22).slice(0, -1).map(t => { const a = t * 2 * PI; return [...ra(k.p, k.n, .066).map((v, j) => v + k.M[j * 3] * cos(a) * .158 + k.M[j * 3 + 1] * sin(a) * .158), .0175]; }), { kin: 1, canh: 4, bong: .8, koBong: 1 });
    const g = ra(k.p, k.n, .066).map((v, j) => v + s * k.M[j * 3] * .158); m.voi('dau', 'den', [[...g, .016], [s * .4, YM + .03, .2, .016], [s * .41, YM + .06, .02, .015]], { canh: 4, n: 3, bong: .8 });
    const q = khung(ao, s * .33, .8, 1); m.vien('dau', 'ma', ao, q.p, q.n, .05, .034, .01, { canh: 12, vong: [1.05, .9, .5, .001], vet: 1, ao: .6 });
  }
  { const g = khung(ao, 0, YM, .5); m.voi('dau', 'den', [[-.03, YM + .015, .425, .016], [0, YM + .03, .435, .017], [.03, YM + .015, .425, .016]], { canh: 5, n: 2, bong: .8 }); }
  // ria vểnh hai bên, chòm râu nhọn
  for (const s of [1, -1]) m.voi('dau', 'bac', [[.015, .79, .4, .04], [.09, .81, .41, .056], [.18, .77, .385, .046], [.255, .755, .335, .026], [.3, .785, .29, .012]].map(([x, y, z, r]) => [x * s, y, z, r]), { canh: 6, n: 2, bong: .25 });
  m.mieng('rau', 'bac', [gop([cau([0, .69, .385], [.085, .075, .05]), day([[0, .67, .4], [0, .56, .43], [.012, .46, .43], [.03, .385, .41]], [.07, .055, .032, .008], { n: 4 })], .05), ...[-.035, .03].map(x => khoet(que([x, .66, .47], [x * .5 + .01, .48, .475], .016, .008)))], { o: .026, k: .02, sai: .004, non: .004, bong: .25 });

  // áo the: vạt quấn quanh nửa dưới, cổ trắng hình chữ V, nẹp tà bên trái nó
  const daoAo = gop([bau([[0, .27], [.38, .27], [.425, .33], [.45, .45], [.455, .6], [.46, .8], [0, .9]], .87)], .02), coAo = (x, z) => .625 - .07 * em(.34, 0, abs(x)) * (z > 0 ? 1 : 0) + .035 * em(.1, -.3, z), veAo = Object.assign(tuy((x, y, z) => max(than.d(x, y, z) - .012, -.2), than.lo, than.hi), {});
  m.mieng('than', 'muc', [tuy((x, y, z) => { const g = atan2(x, z); return smax(daoAo.d(x, y, z) - .008 * sin(g * 14) * em(.5, .3, y), max(y - coAo(x, z), .275 + .02 * sin(g * 5) - y), .035); }, daoAo.lo, daoAo.hi)], { o: .04, sai: .0048, non: .006, bong: .3 });
  const L = (x, y, z = 1) => cham(daoAo, [x, y, 0], [0, 0, z]);
  for (const s of [1, -1]) m.ong('than', 'lot', dayDeu(6).map(t => { const q = L(s * tron(.15, .0, t), tron(.6, .455, t)); return [ra(q.p, q.n, .002), q.n, .03]; }), { canh: 4, cao: .8, ao: .6 });
  m.ong('than', 'soc', dayDeu(8).map(t => { const q = L(tron(.05, .2, t ** .8), tron(.44, .29, t)); return [ra(q.p, q.n, -.002), q.n, .014]; }), { canh: 3, ao: .6 });
  for (const [x, y] of [[.105, .4], [.165, .335]]) { const q = L(x + .02, y); m.vien('than', 'vang', daoAo, q.p, q.n, .022, .022, .018, { canh: 8, vong: [1.05, .7, .001], bong: .7 }); }

  // tua mực xoè tròn quanh chân: tua trước đứng thẳng, các tua khác cong ra, cuộn đầu
  const tua = (khop, mau, g, R, cuon, r0 = .072) => { const h = [sin(g * D), 0, cos(g * D)], n = [h[2], 0, -h[0]], P = (r, y, l, k) => [h[0] * r + n[0] * l, y, h[2] * r + n[2] * l, k]; m.voi(khop, mau, [P(.16, .46, 0, r0), P(.24, .27, 0, r0), P(.34, .11, 0, r0 * .92), P(R - .06, .06, cuon * .02, r0 * .8), P(R + .03, .085, cuon * .07, r0 * .7), P(R + .02, .16, cuon * .1, r0 * .62), P(R - .045, .175, cuon * .1, r0 * .55)], { n: 2, canh: 6 }); };
  tua('goc', 'da2', 0, .47, 0, .07); for (const [t, s] of [['T', 1], ['P', -1]]) { tua('chan' + t, 'da', 38 * s, .56, s); tua('chan' + t, 'da', 82 * s, .62, -s); tua('chan' + t, 'da', 128 * s, .58, s); } tua('goc', 'da2', 180, .5, 1);

  // tay: tay phải viết xuống, tay trái cầm ngược cây bút thứ hai
  m.voi('tayP', 'da', [[-.26, .52, .06, .07], [-.42, .53, .2, .066], [-.56, .58, .3, .06], [-.645, .67, .33, .054], [-.62, .745, .355, .05], [-.57, .72, .37, .042]], { n: 3, canh: 7 });
  m.voi('tayT', 'da', [[.26, .52, .06, .07], [.42, .52, .2, .066], [.555, .56, .29, .06], [.645, .645, .31, .054], [.62, .73, .33, .05], [.565, .71, .35, .042]], { n: 3, canh: 7 });
  const d1 = butLong(m, 'but2', [-.6, .56, .34], [.1, -1, .16], .56, 1.0), d2 = butLong(m, 'but', [.575, .76, .33], [-.36, 1, .05], .56, 1.0);

  // gánh sau lưng: một cọc tre, một đòn ngang, hai đầu treo hai câu đối ôm sát thân
  m.voi('than', 'tre', [[0, .45, -.44, .032], [0, .95, -.46, .03], [0, 1.6, -.46, .03]], { canh: 6, n: 1 }); m.voi('than', 'tre', [[-.76, YL + .02, ZL, .024], [-.4, YL + .035, ZL - .08, .029], [0, YL + .04, ZL - .1, .032], [.4, YL + .035, ZL - .08, .029], [.76, YL + .02, ZL, .024]], { canh: 6, n: 2 });
  for (const [a, b] of [[[-.05, YL - .02, -.42], [.05, YL + .1, -.42]], [[.05, YL - .02, -.42], [-.05, YL + .1, -.42]]]) m.voi('than', 'do', [[...a, .015], [(a[0] + b[0]) / 2, YL + .04, -.49, .017], [...b, .015]], { canh: 4, n: 2 });
  m.voi('than', 'do', dayDeu(18).slice(0, -1).map(t => { const a = t * 2 * PI, q = cham(daoAo, [0, .52 - .03 * cos(a), 0], [sin(a), 0, cos(a)]); return a > .95 && a < 2 * PI - .95 ? [...ra(q.p, q.n, .012), .02] : null; }).filter(Boolean), { canh: 4, thang: 1 });
  for (const [t, s] of [['T', 1], ['P', -1]]) {
    const G = s * 24, M = mtx([0, G, 0]), HW = .15, Y0 = YL - .1, Y1 = .44, O = [XL * s, 0, ZL], W = (u, y, w) => [O[0] + M[0] * u + M[2] * w, y, O[2] + M[6] * u + M[8] * w], N = [M[2], 0, M[8]], uon = y => .022 * sin((Y0 - y) * 5.2 + s) - .03 * (Y0 - y), kh = 'lien' + t;
    m.gia(kh, hop(W(0, (Y0 + Y1) / 2, uon((Y0 + Y1) / 2)), [HW, (Y0 - Y1) / 2, .02], .01, { xoay: [0, G, 0] }));
    const bien = [[1, .3], [1, -.3], [.9, -1], [.3, -1], [-.3, -1], [-.9, -1], [-1, -.3], [-1, .3], [-.9, 1], [-.3, 1], [.3, 1], [.9, 1]], vongU = u => { const x = ((u % 1) + 1) % 1 * 12, i = floor(x), a = bien[i], b = bien[(i + 1) % 12]; return [tron(a[0], b[0], x - i), tron(a[1], b[1], x - i)]; };
    m.tam(kh, 'do', dayDeu(12).slice(0, -1), dayDeu(8), (u, v) => { const [a, b] = vongU(u), y = tron(Y0, Y1, v); return W(a * HW, y, uon(y) + b * .02); }, { kin: 1, ao: .45, bong: .25, phap: (u, v, n) => { const [a, b] = vongU(u); return chuan(N.map((c, j) => c * (abs(b) < .5 ? b * .6 : sin(b * PI / 2)) + [M[0], 0, M[6]][j] * (abs(a) > .95 ? a * 1.2 : 0))); } });
    for (const y of [Y0 + .01, Y1 - .01]) { const a = W(-HW - .035, y, uon(y)), b = W(HW + .035, y, uon(y)); m.voi(kh, 'go', [[...a, .036], [...b, .036]], { canh: 7, thang: 1, tron2: .5, bong: .5 }); }
    for (const u of [-.09, .09]) m.voi(kh, 'soc', [[...W(u, Y0 + .03, uon(Y0)), .01], [XL * s, YL + .035, ZL - .02, .011]], { canh: 4, thang: 1, koBong: 1 });
    // nẹp sẫm hai mép và vệt mực nguệch ngoạc, không phải chữ
    for (const [mt, q] of [[1, 1], [-1, .5]]) for (const x of [-1, 1]) m.ong(kh, 'do2', dayDeu(6).map(v => { const y = tron(Y0 - .02, Y1 + .02, v); return [W(x * HW * .84, y, uon(y) + mt * .019), N.map(c => c * mt), .012]; }), { canh: 3, cao: .6, ao: .6 });
    // mỗi vệt: [lệch ngang, từ độ sâu, tới độ sâu, bề ngang lúc đầu và cuối, số khúc lượn, độ mập]
    const VE = s > 0 ? [[-.01, .07, .3, .07, .035, 2.2, .027], [.035, .345, .39, .05, .05, .4, .036], [.0, .44, .66, .035, .066, 2.7, .025], [-.03, .7, .78, .06, .02, .5, .036]] : [[.02, .08, .16, .06, .03, .5, .036], [-.01, .21, .47, .035, .07, 2.9, .025], [.035, .52, .565, .05, .05, .4, .036], [0, .62, .79, .066, .025, 1.9, .028]];
    VE.forEach(([x0, d0, d1, b0, b1, kh_, r], i) => { const n = kh_ > 1 ? 22 : 5; m.ong(kh, 'muc2', dayDeu(n).map(t => { const y = Y0 - .03 - tron(d0, d1, t + .035 * sin(t * kh_ * 4 * PI)), x = x0 + tron(b0, b1, t) * sin(t * kh_ * 2 * PI + i * 1.3 + s) * (1 - .3 * sin(t * 11 + i)); return [W(x, y, uon(y) + .024), N, r * (.35 + .65 * sin(PI * min(1, .14 + t * .8)) * (.8 + .2 * sin(t * 9 + i)))]; }), { canh: 2, cao: .5, mo: 90, ao: .7, bong: .6 }); });
  }
  m.diem = { cao: 1.83, tam: [0, .85, 0], mieng: [0, .72, .48], tay: d2.map(v => +v.toFixed(3)), beo: .62 };
  await m.xong();
}

// ============ nhánh 2: Mực Một Nắng ============
if (lam('muc2')) {
  const m = dung('muc2'), YK = 1.0; m.nga = [.4, 0, -6];
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .44, 0]).khop('dau', 'than', [0, .72, 0]).khop('mat', 'dau', [0, YK, .3]).khop('nham', 'dau', [0, YK, .3]).khop('kinh', 'dau', [0, 1.08, .25]).khop('vayT', 'dau', [.33, 1.38, 0]).khop('vayP', 'dau', [-.33, 1.38, 0]).khop('chop', 'dau', [0, 1.6, 0]);
  m.khop('tayT', 'than', [.27, .56, .06]).khop('tayP', 'than', [-.27, .56, .04]).khop('quat', 'tayT', [.575, .7, .33]).khop('chanT', 'goc', [.14, .46, 0]).khop('chanP', 'goc', [-.14, .46, 0]);
  const ZG = -.285, XC = .6, NANG = [-.6, 1.72, ZG]; m.khop('gian', 'than', [0, .8, ZG]).khop('nang', 'gian', NANG);
  m.roi = [/^(tay|quat)/, /^chan/, /^gian/]; m.da = (x, y, z) => y < .88 ? ['than', 'dau', em(.54, .76, y)] : abs(x) > .3 - max(0, y - 1.5) ? ['dau', x > 0 ? 'vayT' : 'vayP', em(.3, .5, abs(x))] : ['dau', 'chop', em(1.6, 1.82, y)];
  // mực khô: thân dẹt, mũ mực hình mũi tên, hai vây liền vào mũ
  const than = bau([[0, .36], [.2, .37], [.31, .44], [.345, .58], [.36, .8], [.355, 1.0], [.335, 1.18], [.32, 1.34], [.25, 1.54], [.14, 1.7], [.045, 1.82], [0, 1.85]], .66), G = [[0, 1.87], [.1, 1.8], [.24, 1.64], [.4, 1.45], [.535, 1.31], [.55, 1.25], [.51, 1.195], [.42, 1.16], [.3, 1.17]];
  const mu = vayDat(congQua([...G, ...G.slice(1).reverse().map(([x, y]) => [-x, y])], 2), .105, (x, y) => -.015 - .22 * max(0, abs(x) - .2) ** 1.5 + .02 * sin(y * 18 + x * 4) * em(.3, .5, abs(x)), .05), ao = gop([than, mu], .1);
  m.mieng('dau', 'kho', [ao], { mem: 1, o: .034, sai: .003, non: .007, bong: .5 });
  // sống mực, vệt nắng bóng, nếp nhăn vì phơi khô
  const MEM = { mem: 1, canh: 3, cao: .8 }; net(m, 'dau', 'kho2', ao, [[0, 1.74], [0, 1.5], [0, 1.24]], .02, MEM); net(m, 'dau', 'kho3', ao, [[-.4, 1.37], [-.29, 1.52], [-.16, 1.69]], .034, { ...MEM, cao: .5, bong: .8 });
  net(m, 'dau', 'kho2', ao, [[-.25, .6], [0, .555], [.25, .6]], .015, MEM); net(m, 'dau', 'kho2', ao, [[-.24, .735], [-.16, .72], [-.1, .725]], .014, MEM); net(m, 'dau', 'kho2', ao, [[0, 1.72], [0, 1.2], [0, .62]], .026, { ...MEM, sau: 1 });
  for (const [x, y] of [[.27, 1.5], [.34, 1.29], [.24, .93], [.24, .74]]) for (const s of [1, -1]) net(m, 'dau', 'kho2', ao, [[.012 * s, y + .1], [x * .5 * s, y + .035], [x * s, y - .06]], .015, { ...MEM, sau: 1, n: 3 });
  for (const [x, y, r] of [[.14, 1.62, .03], [.23, 1.4, .036], [-.12, 1.3, .03], [.34, 1.27, .026]]) { const q = cham(ao, [x, y, 0], [0, 0, 1]); m.vien('dau', 'kho2', ao, q.p, q.n, r, r * .8, .008, { mem: 1, canh: 9, vong: [1.05, .8, .001], meo: .06 }); }

  // kính râm: miếng đất đen ôm ngang mặt, gọng vòng ra sau
  const K = congQua([[-.375, 1.105], [-.2, 1.125], [0, 1.128], [.2, 1.125], [.375, 1.105]], 3), KD = [[.36, .99], [.315, .895], [.22, .86], [.12, .87], [.06, .925], [.03, 1.01]], daK = cacDoan([...K, ...congQua(KD, 3), ...congQua(KD.map(([x, y]) => [-x, y]).reverse(), 3)]);
  for (const s of [1, -1]) { const q = cham(ao, [s * .19, YK, 0], [0, 0, 1]); m.vien('dau', 'den', ao, q.p, q.n, .045, .062, .012, { mem: 1, canh: 12, vong: [1.05, .9, .5, .001], vet: 0 }); } // mắt thật nằm dưới kính, kính kéo lên trán thì thấy
  m.mieng('kinh', 'kinh', [phu(than, .05, (x, y, z) => max(daK(x, y), .02 - z), .03)], { o: .025, sai: .0026, non: .001, vet: 0, bong: 1 });
  m.voi('kinh', 'kinh', dayDeu(14, 68, 292).map(g => { const q = cham(than, [0, 1.075 - .02 * cos(g * D), 0], [sin(g * D), 0, cos(g * D) * .8]); return [...ra(q.p, q.n, .012), .024]; }), { canh: 5, thang: 1, bong: .8 });
  const kinh = phu(than, .05, () => -1), kM = s => khung(kinh, s * .19, YK, .5, .3);
  for (const s of [1, -1]) {
    const k = kM(s), D3 = [[-.075, .062], [.02, .062], [-.048, -.055]], TM = [0, .024]; // mảng loé tam giác trên mặt kính: khớp mat; chớp mắt thì thay bằng nét cong sáng
    m.tam('mat', 'loa', dayDeu(12).slice(0, -1), [.001, .8, 1, 1.1], (u, q) => { const x = ((u % 1) + 1) % 1 * 3, i = floor(x) % 3, a = D3[i], b = D3[(i + 1) % 3], t = x - floor(x), w = min(q, 1) * (1 - .1 * cos((t - .5) * 2 * PI) * -1), px = tron(tron(a[0], b[0], t), -.034, 1 - w), py = tron(tron(a[1], b[1], t), TM[1], 1 - w); return k.len(px, py, q > 1 ? -.01 : .008 * sqrt(1 - q * q * .8)); }, { kin: 1, vet: 0, bong: 1, sang: .15, ao: .8, phap: () => k.n });
    m.ong('nham', 'loa', dayDeu(9, -1, 1).map(t => [k.len(t * .085, -.035 + .05 * t * t, .004), k.n, .019 - .007 * abs(t)]), { canh: 4, bong: .8, sang: .15, vet: 0, ao: .8 });
    const q = khung(ao, s * .26, .8, 1); m.vien('dau', 'ma2', ao, q.p, q.n, .06, .04, .012, { mem: 1, canh: 14, vong: [1.05, .9, .5, .001], vet: 1, ao: .6 });
  }
  net(m, 'dau', 'den', ao, [[-.115, .735], [-.05, .7], [.02, .692], [.09, .715], [.145, .765]], .02, { mem: 1, canh: 4, vet: 0, ao: .7 });

  // chân râu khô: thẳng và cứng, xoè đều quanh thân, đầu hơi hất ra
  const chan = (khop, g, R, r0 = .06, l = 0) => { const h = [sin(g * D), 0, cos(g * D) * .86], n = [h[2], 0, -h[0]], P = (r, y, k) => [h[0] * r + n[0] * l * r, y, h[2] * r + n[2] * l * r, k]; m.voi(khop, 'kho', [P(.15, .5, r0), P(.25, .38, r0), P(R - .09, .215, r0 * .97), P(R + .005, .06, r0 * .92)], { n: 3, canh: 8 }); };
  chan('goc', 0, .36); chan('goc', 180, .36); for (const [t, s] of [['T', 1], ['P', -1]]) { chan('chan' + t, 36 * s, .46); chan('chan' + t, 78 * s, .52); chan('chan' + t, 134 * s, .47); }
  // tay: xúc tu dài buông thõng bên phải nó, tay trái phe phẩy quạt nan
  m.voi('tayP', 'kho', [[-.24, .56, .03, .055], [-.42, .57, .1, .05], [-.6, .51, .15, .045], [-.7, .38, .18, .042], [-.735, .27, .2, .044]], { n: 3, canh: 7 }); m.mieng('tayP', 'kho2', [cau([-.745, .225, .205], [.062, .09, .05], { xoay: [0, 0, -14] })], { o: .028, sai: .004 });
  m.voi('tayT', 'kho', [[.24, .55, .05, .06], [.38, .545, .2, .056], [.5, .57, .3, .053], [.585, .66, .335, .05], [.6, .75, .325, .048], [.55, .77, .335, .04]], { n: 3, canh: 7 });
  { const CQ = [.575, 1.05, .32], NG = -14, M = mtx([-8, 12, NG]), W = (x, y, z) => [0, 1, 2].map(j => CQ[j] + M[j * 3] * x + M[j * 3 + 1] * y + M[j * 3 + 2] * z), r = a => { const t = (a - 90) / 90; return .285 * (1 - .12 * t * t); }; // a: 0..180 từ phải sang trái
    m.voi('quat', 'phoi2', [[...W(0, -.44, 0), .029], [...W(0, -.2, 0), .027], [...W(0, .02, 0), .022]], { canh: 6, thang: 1 }); m.gia('quat', cau(W(0, .03, 0), [.2, .2, .02], { xoay: [-8, 12, NG] }));
    const O = [0, -.16], V = u => { const x = ((u % 1) + 1) % 1; if (x < .72) { const a = tron(-8, 188, x / .72); return [cos(a * D) * r(a) * .97, sin(a * D) * r(a) * .92 + .01]; } const t = (x - .72) / .28; const p = [cos(188 * D) * r(188) * .97, sin(188 * D) * r(188) * .92 + .01], q = [-p[0], p[1]]; return [tron(p[0], q[0], t), p[1] - .085 * sin(PI * t)]; }, n = [M[2], M[5], M[8]];
    for (const z of [1, -1]) m.tam('quat', 'nan', dayDeu(26).slice(0, -1), [.001, .5, .9, 1], (u, q) => { const [x, y] = V(u); return W(x * q, (y - .05) * q + .05, z * (.017 * (q > .95 ? .1 : 1) + .012 * (1 - q * q)) + .03 * (x * q / .25) ** 2); }, { kin: 1, lat: -z, ao: .4, phap: (u, q, k) => { const [x, y] = V(u), l = hypot(x, y - .05), o = q > .95 ? .9 : .1; return chuan(n.map((c, j) => c * z + (M[j * 3] * x + M[j * 3 + 1] * (y - .05)) / l * o)); } });
    m.voi('quat', 'phoi', dayDeu(26).slice(0, -1).map(u => { const [x, y] = V(u); return [...W(x, y, .03 * (x / .25) ** 2), .0165]; }), { kin: 1, canh: 4, koBong: 1, ao: .5 });
    for (const z of [1, -1]) for (const a of [28, 59, 90, 121, 152]) m.ong('quat', 'phoi', dayDeu(4).map(t => { const l = tron(0, .96, t), x1 = cos(a * D) * r(a), y1 = sin(a * D) * r(a) * .92, x = x1 * l, y = tron(-.055, y1, l); return [W(x, y, z * (.015 + .012 * (1 - l * l)) + .03 * (x / .25) ** 2), n.map(c => c * z), .013]; }), { canh: 3, ao: .6 }); }

  // giàn phơi tre đeo sau lưng, dây buộc ở các mấu
  const bien = (y, x) => .012 * sin(y * 9 + x * 4);
  for (const s of [1, -1]) { m.voi('gian', 'phoi', [[XC * s, .16, ZG, .04], [XC * s + .01, .62, ZG, .037], [XC * s - .008, 1.1, ZG, .038], [XC * s, s > 0 ? 1.8 : 1.62, ZG, .036]], { canh: 7, n: 2 }); for (const y of [.42, .98, 1.46]) m.voi('gian', 'phoi2', dayDeu(9).slice(0, -1).map(t => { const a = t * 2 * PI; return [XC * s + sin(a) * .041, y, ZG + cos(a) * .041, .011]; }), { kin: 1, canh: 3, koBong: 1 }); }
  [[.32, .74], [.7, .76], [1.12, .74], [1.56, .75]].forEach(([y, x], i) => { m.voi('gian', 'phoi', [[-x, y + .02 * (i % 2 ? 1 : -1), ZG + .06, .03], [0, y + .012, ZG + .055, .032], [x, y - .01, ZG + .06, .029]], { canh: 6, n: 2 });
    for (const s of [1, -1]) { const p = [XC * s, y + .012 * (i % 2 ? -s : s), ZG + .03]; m.voi('gian', 'phoi2', [[p[0] - .045, p[1] + .045, p[2] - .045, .013], [p[0] - .02, p[1] + .03, p[2] + .066, .014], [p[0] + .02, p[1] - .03, p[2] + .066, .014], [p[0] + .045, p[1] - .045, p[2] - .045, .013]], { canh: 4, thang: 1, koBong: 1 }); m.voi('gian', 'phoi2', [[p[0] - .045, p[1] - .045, p[2] - .072, .013], [p[0] + .045, p[1] + .045, p[2] - .072, .013]], { canh: 4, thang: 1, koBong: 1 }); } });
  // mặt trời nhỏ đậu trên đầu cọc
  m.mieng('nang', 'nang', [cau(NANG, .118)], { o: .034, sai: .003, non: .005, sang: .28, bong: .5 });
  for (let i = 0; i < 9; i++) { const a = i * 40 * D, h = [sin(a), cos(a) * .96, .28 * (i % 2 ? 1 : -1)]; m.voi('nang', 'nang2', [[...ra(NANG, h, .15), .023], [...ra(NANG, h, i % 3 ? .195 : .21), .019]], { canh: 6, thang: 1, sang: .22, koBong: 1 }); }
  m.diem = { cao: 1.88, tam: [0, .9, 0], mieng: [0, .71, .3], tay: [.62, 1.2, .34], beo: .55 };
  await m.xong();
}
