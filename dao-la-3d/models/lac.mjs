// ===== Lạc: Lạc Non (chim non mỏ dài), Chim Lạc (dang cánh trước mặt trống đồng), Lạc Rang (thân củ lạc, mũ vỏ lụa đỏ) =====
// Theo hình vẽ lac() trong gamenow/art2.js, art3.js: hình nhìn nghiêng quay phải, ở đây quay mặt về +Z. Chạy: node models/lac.mjs [lac lac1 lac2]
// Hoa văn (vòng tròn chấm giữa, tiếp tuyến, vạch nghiêng, tia mặt trời) tự xếp theo lối khắc trống đồng, không chép mặt trống nào.
import { Mo, xuat, cau, que, hop, day, tuy, khoet, chi, mtx, congQua } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, atan2, sqrt, floor, round } = Math, D = PI / 180, LAM = process.argv.slice(2), lam = k => !LAM.length || LAM.includes(k);
const MAU = { B: '#bf8d48', B2: '#7f5526', B3: '#9c6c30', P: '#3f8c7c', P2: '#235a52', P3: '#17433e', P4: '#5fae9a', P5: '#4a9886', L: '#f5dc9a', L2: '#d3a545', M: '#a7dcc6', ma: '#e0664a', trang: '#fffbe8', muc: '#2a1820', mun: '#5a1d1c', luoi: '#c8604e',
  S1: '#dba864', S2: '#9c6530', S3: '#f4d49a', N: '#b1452f', N2: '#74261c', T: '#3f9c8d', T2: '#22625a', T3: '#bfe8dd', C: '#f0a63a', C2: '#b86f16', mam: '#a9d67c', mam2: '#6fa646', tia: '#fbd15c' };

// ---- đồ nghề nhỏ ----
const kep = (v, a, b) => v < a ? a : v > b ? b : v, em = (a, b, v) => { v = kep((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, tron = (a, b, t) => a + (b - a) * t;
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; };
const chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); }, ra = (p, n, k) => p.map((v, i) => v + n[i] * k), tru_ = (a, b) => a.map((v, i) => v - b[i]), cham3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], tich = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const nhan = (m, [x, y, z]) => [m[0] * x + m[1] * y + m[2] * z, m[3] * x + m[4] * y + m[5] * z, m[6] * x + m[7] * y + m[8] * z];
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, dayDeu = (n, a = 0, b = 1) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
const gop = (ds, k) => tuy((x, y, z) => { let d = 1e9; for (const p of ds) d = d > 1e8 ? p.d(x, y, z) : smin(d, p.d(x, y, z), p.k ?? k); return d; }, [0, 1, 2].map(i => min(...ds.map(p => p.lo[i])) - k * .3), [0, 1, 2].map(i => max(...ds.map(p => p.hi[i])) + k * .3));
const huong = (f, p) => { const e = .004; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.2) => { h = chuan(h); let t = xa; for (let i = 0; i < 140; i++) { const d = f.d(...ra(o, h, t)); if (d < .0004) break; t -= d * .75; } const p = ra(o, h, t); return { p, n: huong(f, p) }; }; // đi từ ngoài vào theo hướng h, chạm mặt khối ở đâu
const ap = (f, p) => { for (let i = 0; i < 14; i++) { const d = f.d(...p); if (abs(d) < .0003) break; p = ra(p, huong(f, p), -d * .9); } return { p, n: huong(f, p) }; }; // điểm gần nhất trên mặt khối
const xoayTheo = n => [-asin(kep(n[1], -1, 1)) / D, atan2(n[0], n[2]) / D, 0];
const giua = (P, t) => { const x = min(.99999, max(0, t)) * (P.length - 1), i = floor(x), a = P[i], b = P[i + 1]; return a.map((v, j) => v + (b[j] - v) * (x - i)); };
const guongP = p => [-p[0], p[1], p[2]], ben = [['T', 1], ['P', -1]], lat3 = (s, p) => s > 0 ? p : guongP(p);
const khungTai = (q, bot = 1) => { const n = chuan([q.n[0], q.n[1] * bot, q.n[2]]), M = mtx(xoayTheo(n)); return { p: q.p, n, M, tai: (u, v) => q.p.map((t, j) => t + M[j * 3] * u + M[j * 3 + 1] * v) }; };
const khung = (f, tam, h, bot = 1) => { const k = khungTai(cham(f, tam, h), bot); k.len = (u, v, e) => ra(cham(f, k.tai(u, v), k.n, .4).p, k.n, e); return k; };

/* Mo có thêm mấy kiểu miếng dựng lưới thẳng cho gọn (chép từ models/mocau.mjs), vẫn tính chỗ tối ở khe như miếng thường:
   tam: tấm đất theo hàm f(u, v); ong: con đất nửa tròn dán theo đường; vien: viên dẹt ấn lên mặt khối */
function dung(id, o = {}) {
  const m = new Mo(id, { mau: MAU, o: .036, k: .05, non: .004, bong: .42, sai: .0042, ...o }), VE = [], GIA = []; let nay = null;
  const ten = p => m.xuong_[p.kh].ten, boQua = (a, b) => b === 'nham' && a !== 'nham' || a === 'nham' && b === 'mat' || (m.roi || []).some(r => r.test(b) && !r.test(a));
  m.chung = (x, y, z) => { let d = 1e9; for (const q of [...m.mieng_, ...GIA]) { const bx = max(q.lo[0] - x, 0, x - q.hi[0]), by = max(q.lo[1] - y, 0, y - q.hi[1]), bz = max(q.lo[2] - z, 0, z - q.hi[2]), b = hypot(bx, by, bz); if (b >= d || b >= .5 || (nay && boQua(nay, q.ten || (q.ten = ten(q))))) continue; const v = q.d(x, y, z) + (q.them || 0); if (v < d) d = v; } return d; };
  m.bongGia = (khop, p, o = {}) => GIA.push({ ...p, ten: khop, ...o });
  const toi = (p, n) => { let oc = 0; for (const [h, w] of [[.025, 1], [.06, .8], [.12, .6], [.22, .42], [.36, .28]]) { const d = min(m.chung(...ra(p, n, h)), p[1] + n[1] * h + .01); oc += min(1, max(0, (h - d) / h)) * w; } return min(1, max(.12, 1 - oc / 3.1 * 1.25)); };
  const cho = (khop, mau, o) => { const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), k2 = o.khop2 ? m.ix(o.khop2) : kh; return (V, p, n, s) => { V.push([...p, ...n, ...c, s, o.bong ?? .38, o.sang || 0, kh, k2, o.khop2 ? min(1, max(0, o.tron(...p))) : 0, o.vet ?? 1]); }; };
  m.tam = (khop, mau, U, W, f, o = {}) => VE.push((V, T) => { nay = khop; const dat = cho(khop, mau, o), nu = U.length, e = .003, lat = o.lat || 1, H = [];
    for (const v of W) { const hang = []; H.push(hang); for (const u of U) { const p = f(u, v); if (hang.length && hang.chum !== false) { const g = V[hang[0]]; if (hang.chum = hypot(p[0] - g[0], p[1] - g[1], p[2] - g[2]) < .004) { hang.push(hang[0]); continue; } } const u1 = o.kin ? u + e : min(U[nu - 1], u + e), u0 = o.kin ? u - e : max(U[0], u - e), v1 = min(W[W.length - 1], v + e), v0 = max(W[0], v - e); let n = chuan(tich(tru_(f(u1, v), f(u0, v)), tru_(f(u, v1), f(u, v0))).map(t => t * lat)); if (o.phap) n = o.phap(u, v, n); hang.push(V.length); dat(V, p, n, max(typeof o.ao === 'function' ? o.ao(u, v) : o.ao || .12, toi(p, n) * (o.toi ? o.toi(u, v) : 1))); } }
    const nk = o.kin ? nu : nu - 1, them = (a, b, c) => { if (a !== b && b !== c && a !== c) lat > 0 ? T.push(a, b, c) : T.push(a, c, b); }; for (let j = 0; j < W.length - 1; j++) for (let i = 0; i < nk; i++) { const k = (i + 1) % nu, a = H[j][i], b = H[j][k], c = H[j + 1][i], g = H[j + 1][k]; them(a, b, c); them(b, g, c); } });
  // P: [điểm, hướng mặt, nửa bề ngang]
  m.ong = (khop, mau, P, o = {}) => VE.push((V, T) => { nay = khop; const dat = cho(khop, mau, o), K = o.canh || 4, mo = (o.mo || 100) * D, b0 = V.length, L = P.length;
    P.forEach(([p, n, r], i) => { const a = P[o.kin && i === 0 ? L - 2 : max(0, i - 1)][0], b = P[o.kin && i === L - 1 ? 1 : min(L - 1, i + 1)][0], t = chuan(tru_(b, a)), g = chuan(tich(t, n)), n1 = tich(g, t), dau = o.kin ? 0 : i === 0 ? -1 : i === L - 1 ? 1 : 0;
      for (let k = 0; k <= K; k++) { const w = -mo + 2 * mo * k / K, x = sin(w), y = cos(w), q = p.map((v, j) => v + (g[j] * x + n1[j] * y * (o.cao || 1)) * r), h = chuan([0, 1, 2].map(j => g[j] * x + n1[j] * y + t[j] * dau * .8)); dat(V, q, h, o.toi ? toi(q, h) * o.toi : max(o.ao || .3, toi(q, h)) * (mo > 2 ? 1 : .66 + .34 * max(0, y))); } });
    for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const a = b0 + i * (K + 1) + k, b = a + K + 1; T.push(a, a + 1, b, a + 1, b + 1, b); }
    if (!o.kin && !o.ho) for (const [i, dao] of [[0, 0], [L - 1, 1]]) for (let k = 1; k < K; k++) { const a = b0 + i * (K + 1); dao ? T.push(a, a + k, a + k + 1) : T.push(a, a + k + 1, a + k); } });
  m.vien = (khop, mau, f, p, n, rx, ry, h, o = {}) => { const M = mtx(xoayTheo(n)), g0 = o.goc || 0, A = dayDeu(o.canh || 20).slice(0, -1), R = o.vong || [1.05, .97, .8, .45, .001];
    m.tam(khop, mau, A, [...R].reverse(), (u, q) => { const a = u * 2 * PI, q1 = min(q, 1), x0 = cos(a) * rx * q1, y0 = sin(a) * ry * q1, x = x0 * cos(g0) - y0 * sin(g0), y = x0 * sin(g0) + y0 * cos(g0), w = cham(f, p.map((v, j) => v + M[j * 3] * x + M[j * 3 + 1] * y), n, .4).p, nen = (o.nen || []).reduce((s, [dx, dy, a2, b2, h2]) => s + h2 * sqrt(max(0, 1 - ((x + dx) / a2) ** 2 - ((y + dy) / b2) ** 2)), 0); return ra(w, n, nen + (q > 1 ? -.02 : h * sqrt(max(0, 1 - q * q)))); },
      { kin: 1, lat: -1, vet: 0, ...o, phap: (u, q, k) => { if (q < .01) return n; if (q <= 1) return k; const a = u * 2 * PI + g0, x = cos(a), y = sin(a) * rx / ry; return chuan(n.map((v, j) => v * .5 + M[j * 3] * x + M[j * 3 + 1] * y)); } }); };
  /* dia: mặt tiện tròn áp lên một khối (hoặc lên mặt phẳng nếu f rỗng). prof: [[bán kính, nhô cao, màu của vành đi tới điểm này], ...] từ mép ngoài vào tâm; mep(a): méo mép */
  m.dia = (khop, f, K, prof, o = {}) => { const L = o.canh || 20, A = dayDeu(L).slice(0, -1); let i0 = 0;
    for (let i = 1; i < prof.length; i++) if (i === prof.length - 1 || prof[i + 1][2] !== prof[i][2]) { const a0 = i0, a1 = i; i0 = i;
      m.tam(khop, prof[i][2], A, dayDeu(a1 - a0, a0, a1), (u, w) => { const j = min(floor(w), prof.length - 2), t = w - j, r = tron(prof[j][0], prof[j + 1][0], t), h = tron(prof[j][1], prof[j + 1][1], t), a = u * 2 * PI, k = o.mep ? 1 + o.mep(a) : 1, p = K.tai(cos(a) * r * k, sin(a) * r * k * (o.det || 1)); if (!f) return ra(p, K.n, h); const q = cham(f, p, K.n, .3); return ra(q.p, q.n, h); }, { kin: 1, ao: .5, ...o, phap: (u, w, n) => prof[round(w)] && abs(w - round(w)) < .01 && prof[round(w)][0] < .002 ? K.n : n }); } };
  const goiCu = m.goi.bind(m); m.goi = (V, T, dem) => { const t0 = T.length, dm = {}; for (const f of VE) { const a = T.length; f(V, T); const k = 'd:' + nay; dm[k] = (dm[k] || 0) + (T.length - a) / 3; } nay = null; if (process.env.DEM) console.log(JSON.stringify(dm)); dem.push(['dán', (T.length - t0) / 3]); if (process.env.DEM) console.log(dem.map(([i, n]) => typeof i === 'number' ? `${i}:${ten(m.mieng_[i])}/${m.mieng_[i].mau.join()}=${n}` : i + '=' + n).join('  ')); return goiCu(V, T, dem); };
  m.xong = async () => { for (const p of m.mieng_) { const c = p.c; Object.defineProperty(p, 'c', { get() { nay = ten(p); return c; } }); } return xuat(m); };
  return m;
}
// con đất dán theo các điểm 3D, tự áp vào mặt khối f
const dan = (m, khop, mau, f, P, r, o = {}) => m.ong(khop, mau, P.map((p, i) => { const q = ap(f, p), t = i / (P.length - 1); return [ra(q.p, q.n, o.nhoi || 0), q.n, typeof r === 'function' ? r(t) : r]; }), { canh: 3, ao: .5, ...o });
const thon = (r, k = .5) => t => r * (1 - k * abs(2 * t - 1) ** 3); // hai đầu thuôn
// vành chạy quanh thân: y(a), a = 0 ở trước mặt, 90 ở bên trái nó
const vanh = (m, khop, mau, f, tam, y, r, o = {}) => { const n = o.n || 28, a0 = o.a0 ?? 0, a1 = o.a1 ?? 360; m.ong(khop, mau, dayDeu(n, a0, a1).map((a, i) => { const q = cham(f, [tam[0], y(a), tam[2]], [sin(a * D), 0, cos(a * D)]); return [ra(q.p, q.n, o.nhoi || 0), q.n, o.kin === 0 ? thon(r, .7)(i / n) : r]; }), { canh: 3, ao: .5, kin: o.kin ?? 1, ...o }); };
const taiVanh = (f, tam, y, a) => cham(f, [tam[0], y, tam[2]], [sin(a * D), 0, cos(a * D)]);

// ---- tấm đất cắt theo hình ---- hình 2D (u, v) lấy từ nét vẽ; at gốc, U, V hai trục, N mặt; vong(u, v): độ võng theo N
const net = (s, f = (x, y) => [x, y], n = 5) => { const P = []; let c = [0, 0]; for (const [, l, d] of s.matchAll(/([MLQ])([^MLQZ]*)/g)) { const v = d.trim().split(/[ ,]+/).map(Number); if (l !== 'Q') { P.push(v); c = v; } else { const [a, b, x, y] = v; for (let i = 1; i <= n; i++) { const t = i / n, k = 1 - t; P.push([k * k * c[0] + 2 * k * t * a + t * t * x, k * k * c[1] + 2 * k * t * b + t * t * y]); } c = [x, y]; } } return P.map(p => f(...p)); };
const trongHinh = P => (x, y) => { let d = 1e9, s = 1; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, ay] = P[i], [bx, by] = P[j], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay, t = kep((wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9), 0, 1), qx = wx - ex * t, qy = wy - ey * t; d = min(d, qx * qx + qy * qy); const c1 = y >= ay, c2 = y < by, c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s; } return s * sqrt(d); };
function tamCat(P, { at, U, V, day: dy = .026, vong = () => 0, bo = .02, k }) {
  U = chuan(U); V = chuan(ra(V, U, -cham3(U, V))); const N = tich(U, V), sd = trongHinh(P), g = P.map(([u, v]) => ra(ra(ra(at, U, u), V, v), N, vong(u, v)));
  const mat = (u, v, h = 1) => { const e = .004, w = vong(u, v), n = chuan(ra(ra(N, U, -(vong(u + e, v) - w) / e), V, -(vong(u, v + e) - w) / e)); return { p: ra(ra(ra(ra(at, U, u), V, v), N, w), n, h * dy), n: n.map(t => t * (h < 0 ? -1 : 1)) }; };
  return { ...tuy((x, y, z) => { const p = [x - at[0], y - at[1], z - at[2]], u = cham3(p, U), v = cham3(p, V), h = cham3(p, N) - vong(u, v), a = sd(u, v) + bo, b = abs(h) - max(0, dy - bo); return (min(max(a, b), 0) + hypot(max(a, 0), max(b, 0)) - bo) * .82; }, [0, 1, 2].map(i => min(...g.map(p => p[i])) - dy - .03), [0, 1, 2].map(i => max(...g.map(p => p[i])) + dy + .03), k), mat, N };
}
// sọc trên tấm: các điểm (u, v), h = 1 mặt trước, -1 mặt sau
const soc = (m, khop, mau, t, P, r, o = {}) => { for (const h of o.hai ? [1, -1] : [o.h || 1]) m.ong(khop, mau, congQua(P.map(p => [...p, 0]), o.cong || 3).map(([u, v], i, A) => { const q = t.mat(u, v, h); return [ra(q.p, q.n, -.004), q.n, typeof r === 'function' ? r(i / (A.length - 1)) : thon(r, .6)(i / (A.length - 1))]; }), { canh: 3, ao: .55, ...o }); };

// ---- mắt ----
const vom = (u, v, a, b, h) => h * sqrt(max(0, 1 - (u / a) ** 2 - (v / b) ** 2));
function matNham(m, k, f, da, rx, ry, h, mau = 'muc') { // mí khép: vòm da che hết mắt, một nét cong
  m.vien('nham', da, f, k.p, k.n, rx, ry, h, { canh: 16, vong: [1.04, .93, .62, .001], vet: 1, ao: .72 });
  m.ong('nham', mau, dayDeu(7, -1, 1).map(t => { const u = t * rx * .82, v = ry * (-.42 + .42 * t * t); return [k.len(u, v, vom(u, v, rx, ry, h) - .001), chuan(k.n.map((q, j) => q + k.M[j * 3] * u * 3 + k.M[j * 3 + 1] * v * 3)), min(.019, rx * .17) * (1 - abs(t) * .42)]; }), { canh: 3, bong: .4, vet: 0 });
}
function matMo(m, k, f, { rx, ry, h = .036, vien_, nx = 0, ny = 0, co = .6, mong = 'muc', s = 1 }) { // mắt tròn: vành khắc, lòng trắng, con ngươi, đốm sáng. nx: liếc về phía mỏ
  m.vien('mat', vien_, f, k.p, k.n, rx * 1.17, ry * 1.17, .02, { canh: 18, vong: [1.04, .95, .82] }); m.vien('mat', 'trang', f, k.p, k.n, rx, ry, h, { canh: 18, vong: [1.03, .9, .6, .001], bong: .8, sang: .05 });
  const px = nx * rx, py = ny * ry, pr = rx * co; m.vien('mat', mong, f, k.tai(px, py), k.n, pr, pr * ry / rx, min(.009, rx * .12), { canh: 16, vong: [1.03, .86, .5, .001], bong: .95, nen: [[px, py, rx * 1.02, ry * 1.02, h]] });
  const gx = px - pr * .3, gy = py + pr * .36; m.vien('mat', 'trang', f, k.tai(gx, gy), k.n, pr * .32, pr * .34, .009, { canh: 10, vong: [1.04, .9, .001], bong: .9, sang: .28, nen: [[gx, gy, rx * 1.02, ry * 1.02, h], [gx - px, gy - py, pr, pr * ry / rx, .009]] });
}
// mí sụp xếch: vòm da cắt theo đường thẳng qua độ cao mi * ry, nghiêng 'xech' độ về phía mỏ (t: phía mỏ, +1 hoặc -1)
function miSup(m, k, f, da, rx, ry, h, mi, xech, t, mauNet = 'muc') {
  const A = rx * 1.22, B = ry * 1.22, H = h + min(.022, rx * .24), dy = u => mi * ry - u * t * Math.tan(xech * D), tr = u => B * sqrt(max(0, 1 - (u / A) ** 2)); let u0 = -A, u1 = A; const cat = u => tr(u) - dy(u); while (cat(u0) < 0 && u0 < 0) u0 += .001; while (cat(u1) < 0 && u1 > 0) u1 -= .001;
  m.tam('mat', da, dayDeu(12), [-.3, 0, .2, .55, .88, 1.1], (a, v) => { const u = u0 + (u1 - u0) * (.5 - .5 * cos(a * PI)), c = kep(v, 0, 1), y = tron(dy(u), max(dy(u), tr(u)), c); return k.len(u, y, v < 0 ? .004 : v > 1 ? -.02 : vom(u, y, A * 1.001, B * 1.001, H)); }, { lat: 1, vet: 1, ao: .55, phap: (a, v, n) => v < 0 ? chuan(k.n.map((q, j) => q * .4 - k.M[j * 3 + 1])) : v > 1 ? chuan(k.n.map((q, j) => q * .6 + k.M[j * 3 + 1])) : n });
  m.ong('mat', mauNet, dayDeu(7, u0 * 1.02, u1 * 1.02).map(u => { const y = dy(u) - .003; return [k.len(u, y, vom(u, y, A * 1.03, B * 1.03, H) - .003), chuan(k.n.map((q, j) => q - k.M[j * 3 + 1] * .4)), min(.0165, rx * .15)]; }), { canh: 3, bong: .5, vet: 0, ao: .8 });
}

// ---- hoa văn trống đồng ----
// vòng tròn chấm giữa: vành kem, lòng xanh, chấm kem; vach: số vạch khắc trên vành
function vongCham(m, khop, f, K, R, { c1 = 'L', c2 = 'P', c3 = 'L', day: h = .02, vach = 0, canh = 22, mauV = 'B2' } = {}) {
  m.dia(khop, f, K, [[R * 1.05, -.012, c1], [R * .97, h * .95, c1], [R * .64, h, c1], [R * .58, h * .35, c2], [R * .29, h * .5, c2], [R * .22, h * 1.15, c3], [.0005, h * 1.5, c3]], { canh });
  for (let i = 0; i < vach; i++) { const a = i / vach * 2 * PI, P = [.7, .93].map((r, j) => { const q = cham(f, K.tai(cos(a + j * .16) * R * r, sin(a + j * .16) * R * r), K.n, .3); return [ra(q.p, q.n, h - .004), q.n, R * .042]; }); m.ong(khop, mauV, P, { canh: 2, ao: .6 }); }
}
// hạt nhỏ: vòng kem chấm xanh
const hat = (m, khop, f, q, R, c1 = 'L', c2 = 'P2', canh = 10) => m.dia(khop, f, khungTai(q), [[R * 1.06, -.008, c1], [R * .9, .012, c1], [R * .5, .013, c1], [R * .42, .005, c2], [.0005, .009, c2]], { canh });
// chuỗi vòng chấm nối nhau bằng tiếp tuyến: từ mép trên vòng này xuống mép dưới vòng kế
const chuoi = (m, khop, f, Q, R, o = {}) => { Q.forEach((q, i) => { hat(m, khop, f, q, R, o.c1, o.c2); const b = Q[i + 1]; if (!b) return; const t = chuan(tru_(b.p, q.p)), v = chuan(tich(q.n, t)); dan(m, khop, o.c1 || 'L', f, [ra(ra(q.p, v, R * .86), t, R * .3), tron3m(q.p, b.p), ra(ra(b.p, v, -R * .86), t, -R * .3)], .0085, { canh: 2 }); }); };
const tron3m = (a, b) => a.map((v, i) => (v + b[i]) / 2);
// mảng xanh rỉ loang trên đồng: mép méo, mỏng
const ri = (m, khop, f, K, R, hat_, mau = 'P', o = {}) => m.dia(khop, f, K, [[R * 1.05, -.012, mau], [R * .96, .006, mau], [R * .8, .011, mau], [R * .4, .012, mau], [.0005, .012, mau]], { canh: 18, bong: .16, mep: a => .2 * sin(2 * a + hat_) + .14 * sin(3 * a + hat_ * 2.3) + .07 * sin(5 * a + hat_ * 1.7), ...o });

// ---- mỏ hai mảnh, khép có khe; chân đồng ba ngón trước một ngón sau ----
function mo(m, khop, g, c, d, r, [m1, m2], o = {}) { // g gốc, c điểm giữa để uốn, d chóp, r bán kính gốc; mỗi mảnh là một ống mặt cắt nửa bầu dục, dựng lưới thẳng cho mép khe sắc
  const at = t => t < .5 ? tron3(g, c, d, t) : tron3(g, c, d, t), rr = t => tron(r, o.chop ?? .018, em2(t, o.mu ?? .85)), dep = o.dep ?? .9, W = [...dayDeu(o.nw || 7, 0, .94), .98, 1], U = dayDeu(12).slice(0, -1);
  const manh = (len, ngan) => (u, w) => { const t = w * ngan, p = at(t), q = at(min(1, t + .01)), k = chuan(tru_(q, at(max(0, t - .01)))), n = [0, k[2], -k[1]], x = u * 2 * PI, R = rr(t) * (w > .94 ? sqrt(max(.0004, 1 - ((w - .94) / .06) ** 2)) : 1), a = cos(x), b = sin(x), e = tron(.05, .015, t), y = b > 0 ? b ** .9 * R * (len > 0 ? 1.02 : .72) + e * R : -(abs(b) ** .5) * R * .1 + e * R; return [p[0] + a * R * dep, p[1] + n[1] * y * len + (o.khe ?? -.16) * R, p[2] + n[2] * y * len]; };
  m.tam(khop, m1, U, W, manh(1, 1), { kin: 1, lat: 1, bong: .55, ao: .4 }); m.tam('ham', m2, U, W, manh(-1, .95), { kin: 1, lat: -1, bong: .55, ao: .4 });
  const P = dayDeu(8).map(at), tr = day(P, P.map((_, i) => rr(i / 8)), { thang: 1 }); m.bongGia(khop, tr, { them: .01 }); return { tr, at, rr, dat: (t, a) => { const w = manh(1, 1), u = a / 360, p = w(u, t), n = chuan(tich(tru_(w(u + .003, t), w(u - .003, t)), tru_(w(u, t + .003), w(u, t - .003)))); return { p, n }; } };
}
const tron3 = (a, b, c, t) => a.map((v, i) => (1 - t) ** 2 * v + 2 * t * (1 - t) * (2 * b[i] - (v + c[i]) / 2) + t * t * c[i]), em2 = (t, k) => t ** k;
const loMui = (m, khop, mk, t = .2, mau = 'B2') => { for (const a of [52, 128]) { const P = [0, .5, 1].map(i => { const q = mk.dat(t + i * .07, a); return [q.p, q.n, .011 * (1.2 - i * .7)]; }); m.ong(khop, mau, P, { canh: 3, ao: .6 }); } };
function chan(m, t, x, hong, z, r, mau, mau2, L = .2, o = {}) {
  const ng = (g, l) => day([[x, .055, z], [x + sin(g * D) * l * .55, .05, z + cos(g * D) * l * .55], [x + sin(g * D) * l, .03, z + cos(g * D) * l]], [r * .95, r * .8, r * .72], { n: 3 }), s = x > 0 ? 1 : -1;
  m.mieng('chan' + t, mau, [que([x * .9, hong + .06, z - .03], [x, .09, z], r * 1.15, r)], { o: .026, sai: .003, non: .002 });
  m.mieng('chan' + t, mau2, [cau([x, .08, z], r * 1.45), ng(s * 4, L), ng(s * 4 + 40, L * .9), ng(s * 4 - 40, L * .9), ng(180, L * .62), khoet(tuy((a, y) => y, [-2, -2, -2], [2, 0, 2], .015))], { o: .025, k: .03, sai: .0052, non: .003 });
}

// ============ dáng gốc: Lạc Non ============
if (lam('lac')) {
  const m = dung('lac'), H = [0, 1.045, .07], VAI = [.31, .7, .07], C0 = [0, .55, -.04];
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .3, 0]).khop('dau', 'than', [0, .82, .03]).khop('mat', 'dau', [0, 1.1, .27]).khop('nham', 'dau', [0, 1.1, .27]).khop('ham', 'dau', [0, 1.01, .3]).khop('mao', 'dau', [0, 1.25, -.1]);
  m.khop('tayT', 'than', VAI).khop('tayP', 'than', guongP(VAI)).khop('chanT', 'goc', [.15, .26, 0]).khop('chanP', 'goc', [-.15, .26, 0]).khop('duoi', 'than', [0, .62, -.38]);
  const than = gop([cau([0, .53, -.05], [.385, .355, .44]), cau([0, .67, .07], [.29, .25, .28]), que([0, .6, -.36], [0, .68, -.47], .13, .07)], .16), dau = gop([cau(H, [.292, .285, .292]), cau([0, .98, .1], [.25, .2, .24])], .08);
  m.mieng('than', 'B', [than], { o: .042, sai: .004 }); m.mieng('dau', 'B', [dau], { o: .036, sai: .0036, non: .003 });
  // mỏ dài, hơi trĩu
  const mk = mo(m, 'dau', [0, 1.03, .29], [0, 1.045, .52], [0, .985, .87], .108, ['L', 'L2']);
  loMui(m, 'dau', mk);
  // mặt: mắt to có vành khắc, má hồng
  for (const [, s] of ben) { const k = khung(dau, H, [s * .72, .16, .7], .8), RX = .1, RY = .108, t = -s; matMo(m, k, dau, { rx: RX, ry: RY, vien_: 'B2', nx: t * .16, ny: 0, co: .66 }); matNham(m, k, dau, 'B', .122, .128, .06, 'B2'); const q = khung(dau, H, [s * .82, -.42, .62], 1); m.vien('dau', 'ma', dau, q.p, q.n, .058, .038, .011, { canh: 14, vet: 1, ao: .6 }); }
  // mào: một lông to dựng giữa, hai lông sẫm xoè hai bên
  const long_ = (khop, mau, a, U, V, L, w, vong, socs, o = {}) => { const t = tamCat(net(`M0 ${-w * .5}Q${L * .45} ${-w * 1.25} ${L} ${(o.lech || 0) - .012}L${L} ${(o.lech || 0) + .012}Q${L * .4} ${w * 1.15} 0 ${w * .5}Z`), { at: a, U, V, vong: u => vong * (u / L) ** 2, day: .03, bo: .026 }); m.mieng(khop, mau, [t], { o: .028, sai: .0045, non: .002 }); for (const P of socs) soc(m, khop, 'M', t, P.map(([u, v]) => [u * L, v * w]), .013, { hai: 1, canh: 3 }); return t; };
  long_('mao', 'P', [0, 1.24, -.1], [0, .5, -1], [0, 1, .5], .5, .1, 0, [[[.1, .15], [.5, .2], [.8, .1]]], { lech: .06 });
  for (const [, s] of ben) long_('mao', 'P2', [s * .05, 1.2, -.13], [s * .42, .16, -1], [s * -.6, 1, 0], .4, .075, 0, [[[.15, 0], [.75, 0]]]);
  // đuôi chẻ: lông giữa vểnh cao, hai lông bên xoè; mặt lông ngửa về sau để nhìn từ trên cao vẫn thấy
  long_('duoi', 'P', [0, .58, -.41], [0, 1, -.42], [1, 0, 0], .52, .155, .09, [[[.15, -.3], [.5, -.38], [.8, -.18]], [[.15, .3], [.5, .38], [.8, .18]]]);
  for (const [, s] of ben) long_('duoi', 'P2', [s * .05, .56, -.4], [s * .95, .62, -.5], [s * .55, -.8, 0], .47, .135, .07 * s, [[[.2, .3], [.5, .3], [.8, .1]], [[.2, -.3], [.5, -.3], [.8, -.15]]]);
  // cánh con: giơ ra hai bên như trẻ con chìa tay, ba vạch sáng
  for (const [t, s] of ben) { const W = tamCat(net('M-4 10Q14 24 34 11Q42 4 40 -3Q34 -4 33 -10Q27 -20 21 -17Q13 -26 6 -21Q-6 -14 -4 10Z', (x, y) => [x * .0098, y * .0098 * s]), { at: lat3(s, [.3, .7, .08]), U: lat3(s, [.95, -.42, .1]), V: lat3(s, [.35, .8, .35]).map(v => v * s), vong: u => -.3 * u * u, day: .036, bo: .03 });
    m.mieng('tay' + t, 'P', [W, cau(lat3(s, [.29, .68, .07]), .085)], { o: .028, k: .05, sai: .0036, non: .003 }); for (const P of [[[4, 9], [20, 11], [34, 4]], [[4, -1], [18, 0], [29, -6]], [[5, -10], [18, -13]]]) soc(m, 'tay' + t, 'M', W, P.map(([x, y]) => [x * .0098, y * .0098 * s]), .015, { hai: 1 }); }
  // hoa văn: đĩa tròn hai bên sườn, hai vành quanh bụng kẹp vạch nghiêng, chuỗi vòng nối tiếp tuyến trước ngực, hạt trên lưng
  for (const [, s] of ben) { const K = khung(than, [0, .6, -.04], [s * 1, .16, -.6]); vongCham(m, 'than', than, K, .16, { vach: 16, canh: 26 }); }
  const Y1 = a => .44 + .035 * cos(a * D), Y2 = a => .325 + .03 * cos(a * D); vanh(m, 'than', 'L', than, C0, Y1, .015); vanh(m, 'than', 'L', than, C0, Y2, .015);
  for (let i = 0; i < 30; i++) { const a = i * 12, P = [0, 1].map(j => { const q = taiVanh(than, C0, tron(Y1(a) - .02, Y2(a) + .02, j), a + j * 7); return [ra(q.p, q.n, -.003), q.n, .011]; }); m.ong('than', 'B2', P, { canh: 2, ao: .5 }); }
  chuoi(m, 'than', than, [-40, -20, 0, 20, 40].map(a => taiVanh(than, C0, .615 + abs(a) * .0012, a)), .043);
  { const K = khung(than, [0, .55, -.1], [0, 1, -.62]); hat(m, 'than', than, { p: K.p, n: K.n }, .062, 'L', 'P', 14); for (const [, s] of ben) hat(m, 'than', than, ap(than, [s * .15, .86, -.2]), .04); }
  // rỉ xanh
  ri(m, 'than', than, khung(than, [0, .55, 0], [.62, .62, .62]), .085, 1.2); ri(m, 'than', than, khung(than, [0, .5, -.1], [.42, .1, -.9]), .075, 3.1); ri(m, 'than', than, khung(than, [0, .5, -.1], [-.62, .75, -.25]), .085, 4.4); ri(m, 'dau', dau, khung(dau, H, [-.35, .9, .15]), .1, 2.2); ri(m, 'dau', dau, khung(dau, H, [.75, .25, -.6]), .085, 5.3);
  for (const [t, s] of ben) chan(m, t, s * .15, .26, 0, .04, 'B3', 'B2', .2);
  m.diem = { cao: 1.5, tam: [0, .6, 0], mieng: [0, .99, .86], tay: [.6, .6, .15], beo: .5 };
  await m.xong();
}

// ============ nhánh 1: Chim Lạc ============
if (lam('lac1')) {
  const m = dung('lac1'), H = [0, 1.36, .33], VAI = [.13, .8, .04], TD = [0, .93, -.3], NG = -9, R = .54; // TD: tâm mặt trống, NG: ngửa mặt trống ra sau cho trời chiếu vào
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .5, 0]).khop('dau', 'than', [0, .95, .19]).khop('so', 'dau', [0, 1.28, .27]).khop('mat', 'so', [0, 1.38, .45]).khop('nham', 'so', [0, 1.38, .45]).khop('ham', 'so', [0, 1.33, .48]).khop('mao', 'so', [0, 1.46, .22]);
  m.khop('tayT', 'than', VAI).khop('tayP', 'than', guongP(VAI)).khop('chanT', 'goc', [.105, .5, .02]).khop('chanP', 'goc', [-.105, .5, .02]).khop('duoi', 'than', [0, .52, -.13]).khop('trong', 'goc', [0, .02, -.36]).khop('sao', 'trong', TD);
  // ---- chim: thân thon, cổ vươn, mào dài hất sau ----
  const than = gop([cau([0, .68, .04], [.185, .21, .27], { xoay: [-28, 0, 0] }), cau([0, .8, .14], [.165, .17, .16]), que([0, .58, -.08], [0, .5, -.19], .11, .06)], .12);
  const co = day([[0, .8, .13], [0, .98, .21], [0, 1.14, .22], [0, 1.29, .27]], [.16, .115, .09, .095], { n: 5 }), dau = gop([cau(H, [.138, .13, .155]), que([0, 1.31, .29], [0, 1.27, .26], .095, .09)], .05);
  const minh = gop([than, co], .14); m.mieng('than', 'B', [than, co], { o: .034, k: .14, sai: .0042, non: .002, khop2: 'dau', tron: (x, y) => em(.86, 1.08, y) }); m.mieng('so', 'B', [dau], { o: .03, sai: .0034, non: .002 });
  const mk = mo(m, 'so', [0, 1.35, .43], [0, 1.365, .6], [0, 1.3, .84], .078, ['L', 'L2']); loMui(m, 'so', mk);
  for (const [, s] of ben) { const k = khung(dau, H, [s * .82, .1, .5], .7), t = -s, RX = .068, RY = .066; matMo(m, k, dau, { rx: RX, ry: RY, h: .024, vien_: 'B2', nx: t * .22, ny: -.1, co: .6, mong: 'mun' }); miSup(m, k, dau, 'B', RX, RY, .024, .3, 10, t); matNham(m, k, dau, 'B', .084, .08, .046, 'B2'); }
  const long_ = (khop, mau, a, U, V, L, w, vong, socs, o = {}) => { const t = tamCat(net(`M0 ${-w * .5}Q${L * .45} ${-w * 1.25} ${L} ${(o.lech || 0) - .012}L${L} ${(o.lech || 0) + .012}Q${L * .4} ${w * 1.15} 0 ${w * .5}Z`), { at: a, U, V, vong: u => vong * (u / L) ** 2, day: o.day || .026, bo: .022 }); m.mieng(khop, mau, [t], { o: .026, sai: .0045, non: .002 }); for (const P of socs) soc(m, khop, 'M', t, P.map(([u, v]) => [u * L, v * w]), .012, { hai: 1, canh: 3 }); return t; };
  long_('mao', 'P', [0, 1.45, .34], [0, .3, -1], [0, 1, .3], .52, .07, 0, [[[.12, .1], [.45, .2], [.78, .3]]], { lech: .03, day: .034 }); for (const [, s] of ben) long_('mao', 'P2', [s * .06, 1.42, .27], [s * .34, .02, -1], [s * -.5, 1, 0], .38, .055, 0, [[[.15, 0], [.8, 0]]]);
  // hoa văn trên chim: đĩa tròn hai sườn, vòng cổ, chuỗi vòng trên lưng
  for (const [, s] of ben) vongCham(m, 'than', minh, khung(minh, [0, .66, .03], [s, -.1, .12]), .092, { vach: 9, canh: 18, day: .016 });
  for (const [y, r, c, k] of [[1.12, .014, 'L', 2], [1.075, .021, 'P', 3], [1.03, .014, 'L', 2]]) vanh(m, 'dau', c, co, [0, 0, .218], a => y - .03 * cos(a * D), r, { n: 16, canh: k });
  chuoi(m, 'than', minh, [-36, 0, 36].map(a => taiVanh(minh, [0, .7, .06], .76 + abs(a) * .001, a)), .04); ri(m, 'than', minh, khung(minh, [0, .66, .02], [-.62, -.5, .6]), .065, 2.6, 'P', { canh: 14 }); ri(m, 'so', dau, khung(dau, H, [.45, .7, -.5]), .055, 4.1, 'P', { canh: 12 });
  // chân
  for (const [t, s] of ben) { m.mieng('chan' + t, 'B', [que([s * .075, .57, .02], [s * .108, .4, .0], .1, .052)], { o: .03, sai: .004 }); chan(m, t, s * .11, .36, .0, .03, 'B3', 'B2', .19); vanh(m, 'chan' + t, 'P', que([s * .108, .42, 0], [s * .11, .3, 0], .046, .036), [s * .108, 0, 0], () => .375, .016, { n: 10 }); }
  // đuôi dài xoè bậc thang, hai vạch ngang
  { const Lg = .72, P = net('M0 6L30 13L52 19L54 11L64 14L66 5L76 6L76 -6L66 -5L64 -14L54 -11L52 -19L30 -13L0 -6Z', (x, y) => [x / 76 * Lg, y * .0128]), T = tamCat(P, { at: [0, .53, -.12], U: [0, -.62, -1], V: [1, 0, 0], vong: (u, v) => -.34 * u * u * .9 + .9 * v * v, day: .03, bo: .022 }); m.mieng('duoi', 'B', [T], { o: .03, sai: .0052, non: .003 });
    { const h = T.N[1] > 0 ? 1 : -1; for (const k of [-1, 0, 1]) soc(m, 'duoi', 'B2', T, [[.14, k * .05], [.35, k * .1], [.56 + (k ? 0 : .08), k * .15]], .013, { h }); for (const u of [.27, .4]) soc(m, 'duoi', 'L', T, dayDeu(5, -1, 1).map(v => [u + .03 * v * v, v * (.075 + u * .33)]), .016, { h, cong: 1 }); } }
  // cánh: một bên giơ cao, một bên sải thấp, chót lông cắt nấc; mép trước là cánh tay đồng
  const HC = 'M-6 10Q14 20 40 18Q64 17 84 8Q80 1 71 2Q80 -5 78 -13Q70 -12 62 -9Q69 -18 63 -26Q54 -22 47 -18Q50 -27 42 -34Q32 -25 22 -22Q8 -20 -6 -12Z';
  for (const [t, s, U, N, mau, c] of [['T', 1, [1, -.1, .02], [-.05, .34, 1], 'P5', .0088], ['P', -1, [-.44, 1, -.04], [.12, .3, 1], 'P4', .009]]) {
    const V = tich(N, chuan(U)), up = s; // V của cánh giơ cao chỉ ra ngoài nên mép trước nằm phía -V
    const W = tamCat(net(HC, (x, y) => [x * c, y * c * up]), { at: lat3(s, [.11, .84, .04]), U, V, vong: (u, v) => .09 * sin(u * 4.2) - .25 * v * v, day: .032, bo: .024 });
    m.mieng('tay' + t, mau, [W, cau(lat3(s, [.1, .82, .05]), .08)], { o: .032, k: .05, sai: .0055, non: .003 });
    for (const P of [[[10, 9], [42, 10], [74, 6]], [[10, 3], [40, 1], [70, -9]], [[10, -5], [34, -10], [56, -20]]]) soc(m, 'tay' + t, 'M', W, P.map(([x, y]) => [x * c, y * c * up]), .018, { hai: 1, cong: 2, canh: 2 });
    const mep = dayDeu(8).map(i => { const [x, y] = giua(net('M-2 9Q14 19 40 17Q64 16 80 9'), i); return [x * c, y * c * up]; }); m.ong('tay' + t, 'B', mep.map(([u, v], i) => { const q = W.mat(u, v, 0); return [q.p, W.N, tron(.05, .016, i / 8)]; }), { canh: 5, mo: 180, ao: .5 });
  }
  trongDong(m, TD, NG, R);
  m.diem = { cao: 1.64, tam: [0, .8, 0], mieng: [0, 1.3, .83], tay: [.78, .76, .06], beo: .58 };
  await m.xong();
}
// mặt trống đồng đứng trên giá bốn chân choãi: mặt trước có mặt trời và dải hoa văn; lưng có gờ tròn đồng tâm, bốn nan đồng, núm giữa, hai đôi quai
function trongDong(m, TD, NG, R) {
  const M = mtx([NG, 0, 0]), dat = (x, y, z) => ra(TD, nhan(M, [x, y, z]), 1), huong_ = n => nhan(M, n), K = { p: TD, n: huong_([0, 0, 1]), M, tai: (u, v) => dat(u, v, 0) }, DAY = .1;
  m.bongGia('trong', tuy((x, y, z) => { const p = tru_([x, y, z], TD), u = M[0] * p[0] + M[3] * p[1] + M[6] * p[2], v = M[1] * p[0] + M[4] * p[1] + M[7] * p[2], w = M[2] * p[0] + M[5] * p[1] + M[8] * p[2]; return max(hypot(u, v) - R, w - .01, -w - DAY + .03); }, TD.map(v => v - R - .05), TD.map(v => v + R + .05)), { them: .015 });
  // tiện quanh trục Z: [bán kính, z, màu đoạn đi tới điểm này]
  const tienZ = (V0, L, o = {}) => { let i0 = 0; for (let i = 1; i < V0.length; i++) if (i === V0.length - 1 || V0[i + 1][2] !== V0[i][2]) { const a = i0, b = i; i0 = i; m.tam('trong', V0[i][2], dayDeu(L).slice(0, -1), dayDeu(b - a, a, b), (u, w) => { const j = min(floor(w), V0.length - 2), t = w - j, r = tron(V0[j][0], V0[j + 1][0], t), z = tron(V0[j][1], V0[j + 1][1], t), g = u * 2 * PI, k = 1 + .008 * sin(3 * g + 1) + .006 * sin(5 * g); return dat(cos(g) * r * k, sin(g) * r * k, z); }, { kin: 1, bong: .3, ao: .4, ...o }); } };
  tienZ([[R * .98, -.085, 'P2'], [R * 1.03, -.05, 'P2'], [R * 1.03, -.01, 'P2'], [R * .99, .024, 'P2'], [R * .87, .022, 'P2'], [R * .85, .012, 'P'], [R * .7, .013, 'P'], [R * .68, .004, 'P3'], [R * .3, .004, 'P3']], 32);
  tienZ([[.0005, -.105, 'B2'], [R * .11, -.098, 'B2'], [R * .17, -.055, 'B2'], [R * .56, -.055, 'P'], [R * .6, -.082, 'P2'], [R * .68, -.082, 'P2'], [R * .72, -.055, 'P2'], [R * .87, -.06, 'P'], [R * .9, -.092, 'P2'], [R * .98, -.085, 'P2']], 32);
  // hạt quanh vành, hoạ tiết dải giữa: vòng tròn chấm giữa xen ba vạch nghiêng
  for (let i = 0; i < 24; i++) { const a = i * PI / 12, q = { p: dat(cos(a) * R * .93, sin(a) * R * .93, .02), n: K.n }; m.dia('trong', null, khungTai(q), [[.023, -.003, 'L'], [.0005, .019, 'L']], { canh: 6, ao: .7 }); }
  const N = 10; for (let i = 0; i < N; i++) { const a = (i + .5) / N * 2 * PI, q = { p: dat(cos(a) * R * .772, sin(a) * R * .772, .011), n: K.n }; m.dia('trong', null, khungTai(q), [[.043, -.004, 'L'], [.036, .011, 'L'], [.025, .009, 'L'], [.0145, .003, 'P2'], [.0005, .017, 'L']], { canh: 10, ao: .7 }); for (const j of [-1, 0, 1]) { const b = a + PI / N + j * .068; m.ong('trong', 'M', [.72, .825].map((r, h) => [dat(cos(b + h * .07) * R * r, sin(b + h * .07) * R * r, .011), K.n, .0105]), { canh: 2, ao: .7 }); } }
  // mặt trời mười bốn tia, giữa có núm; khớp 'sao' xoay quanh tâm mặt trống
  const NT = 14, r1 = R * .66, r0 = R * .3, U = dayDeu(NT * 2).slice(0, -1), ban = u => { const k = u * NT * 2, i = floor(k + 1e-9), t = k - i, a = i / (NT * 2) * 2 * PI, b = (i + 1) / (NT * 2) * 2 * PI, p = i % 2 ? r0 : r1, q = i % 2 ? r1 : r0; return [cos(a) * p * (1 - t) + cos(b) * q * t, sin(a) * p * (1 - t) + sin(b) * q * t]; };
  m.tam('sao', 'L', U, [0, 1, 2, 3], (u, w) => { const [x, y] = ban(((u % 1) + 1) % 1), j = min(floor(w), 2), t = w - j, B = [[1.0, .0], [.97, .022], [.5, .032], [.001, .034]], k = tron(B[j][0], B[j + 1][0], t), z = tron(B[j][1], B[j + 1][1], t); return dat(x * k, y * k, z); }, { kin: 1, bong: .5, ao: .55, phap: (u, w, n) => w > 2.9 ? K.n : chuan(ra(n, K.n, .8)) });
  m.dia('sao', null, { ...K, tai: (u, v) => dat(u, v, .032) }, [[R * .2, -.004, 'L2'], [R * .17, .014, 'L2'], [R * .1, .014, 'L2'], [.0005, .008, 'P2']], { canh: 16 });
  // lưng: bốn nan đồng bắt chéo từ núm ra vành, vạch khắc giữa hai gờ, mảng đồng chưa rỉ
  for (let i = 0; i < 4; i++) { const a = (45 + i * 90) * D; m.ong('trong', 'B2', [.1, .5, .92].map((r, j) => [dat(cos(a) * R * r, sin(a) * R * r, -.07), huong_([0, 0, -1]), .03 - j * .004]), { canh: 4, cao: .9, ao: .5 }); }
  for (let i = 0; i < 24; i++) { const a = (i + .5) / 24 * 2 * PI; if (abs(((a / D + 360) % 90) - 45) < 8) continue; m.ong('trong', 'M', [.76, .85].map((r, j) => [dat(cos(a + j * .07) * R * r, sin(a + j * .07) * R * r, -.057), huong_([0, 0, -1]), .009]), { canh: 2, ao: .6 }); }
  for (const i of [0, 1, 2, 3]) { const a = i * PI / 2, q = { p: dat(cos(a) * R * .38, sin(a) * R * .38, -.055), n: huong_([0, 0, -1]) }; m.dia('trong', null, khungTai(q), [[.058, -.004, 'L'], [.048, .013, 'L'], [.034, .011, 'L'], [.02, .003, 'P2'], [.0005, .02, 'L']], { canh: 12, ao: .6 }); }
  for (const [g, r, rr, h, z] of [[200, .9, .08, 1, 1], [318, .8, .07, 2, 1], [14, .74, .095, 1, -1], [250, .8, .085, 3, -1]]) { const a = g * D, n = huong_([0, 0, z]), k = khungTai({ p: dat(cos(a) * R * r, sin(a) * R * r, z > 0 ? .02 : -.076), n }); m.dia('trong', null, k, [[rr * 1.05, -.022, 'B'], [rr * .92, .002, 'B'], [.0005, .006, 'B']], { canh: 14, bong: .55, mep: a => .2 * sin(2 * a + h) + .14 * sin(3 * a + h * 2.3) }); }
  for (const g of [40, 140]) { const a = g * D, t = huong_([-sin(a), cos(a), 0]); m.ong('trong', 'B2', congQua([[-.09, .98], [-.07, 1.13], [.07, 1.13], [.09, .98]].map(([k, r]) => ra(dat(cos(a) * R * r, sin(a) * R * r, -.035), t, k)), 2).map(p => [p, K.n, .022]), { canh: 5, mo: 180, ao: .5 }); }
  // giá: mỗi bên một chữ A ôm lấy vành, thanh ngang nối hai bên phía sau
  for (const [, s] of ben) { m.mieng('trong', 'B2', [cau([s * .45, .59, -.36], [.078, .088, .1])], { o: .034, sai: .005 }); for (const P of [[[.44, .62, -.33], [.5, .32, -.24], [.54, .0, -.14]], [[.44, .62, -.4], [.49, .32, -.53], [.53, .0, -.64]]]) m.ong('trong', 'B2', congQua(P.map(p => lat3(s, p)), 2).map((p, i) => [p, [s, 0, 0], [.06, .054, .047, .046, .052][i]]), { canh: 7, mo: 180, ao: .4 }); }
  m.ong('trong', 'B2', congQua([[-.5, .27, -.54], [0, .25, -.57], [.5, .27, -.54]], 2).map(p => [p, [0, 1, 0], .032]), { canh: 6, mo: 180, ao: .4 });
}

// ============ nhánh 2: Lạc Rang ============
if (lam('lac2')) {
  const m = dung('lac2', { bong: .3 }), H = [0, 1.15, .1], VAI = [.3, .72, .12], C0 = [0, .5, -.02], CO = .85;
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .22, 0]).khop('dau', 'than', [0, CO, .04]).khop('mat', 'dau', [0, 1.09, .36]).khop('nham', 'dau', [0, 1.09, .36]).khop('ham', 'dau', [0, 1.02, .38]).khop('mao', 'dau', [0, 1.49, .1]).khop('tia', 'dau', [0, 1.18, .08]);
  m.khop('tayT', 'than', VAI).khop('tayP', 'than', guongP(VAI)).khop('chanT', 'goc', [.14, .24, .02]).khop('chanP', 'goc', [-.14, .24, .02]).khop('duoi', 'than', [0, .42, -.32]);
  // củ lạc: hai múi thắt eo, một vỏ liền, uốn mềm ở eo
  const vo = gop([cau([0, .52, -.02], [.385, .375, .37]), cau(H, [.34, .345, .33])], .22), THEO = { khop2: 'dau', tron: (x, y) => em(CO - .13, CO + .14, y) };
  m.mieng('than', 'S1', [vo], { o: .038, sai: .0034, non: .006, ...THEO });
  // vân lưới: gân dọc lượn sóng, gân ngang so le nối hai gân dọc kề nhau
  const truc = y => [0, y, tron(C0[2], H[2], em(.55, 1.05, y))], tai = (y, a) => cham(vo, truc(y), [sin(a * D), 0, cos(a * D)]), NG = 12, az = (i, y) => (i + .5) * 360 / NG + 4.5 * sin(y * 8 + i * 1.9), mat_ = i => { const a = ((i + .5) * 360 / NG + 540) % 360 - 180; return abs(a) < 60; };
  for (let i = 0; i < NG; i++) { const y1 = mat_(i) ? abs(((i + .5) * 360 / NG + 540) % 360 - 180) < 30 ? .84 : .9 : 1.27; m.ong('than', 'S2', dayDeu(round((y1 - .2) * 13), .2, y1).map((y, j, A) => { const q = tai(y, az(i, y)); return [ra(q.p, q.n, -.004), q.n, .017 * (.55 + .45 * sin(PI * kep(j / (A.length - 1), .06, .94)))]; }), { canh: 2, cao: 1, ao: .5, ...THEO }); }
  for (let i = 0; i < NG; i++) for (let k = 0; k < 6; k++) { const y = .3 + k * .175 + (i % 2) * .085 + .02 * sin(i * 3 + k * 5), ig = mat_(i) || mat_((i + 1) % NG); if (y > (ig ? .84 : 1.2)) continue; m.ong('than', 'S2', [0, .5, 1].map(t => { const y2 = y + (t - .5) * .05 * (k % 2 ? 1 : -1), q = tai(y2, tron(az(i, y2), az(i + 1, y2), t)); return [ra(q.p, q.n, -.004), q.n, .013]; }), { canh: 2, cao: 1, ao: .5, ...THEO }); }
  for (const [y, a] of [[.44, 12], [.62, -14], [.36, -44], [.55, 74], [.42, 128], [.66, 158], [.5, -128], [.62, -98], [1.03, 122], [1.05, -132], [1.0, 176]]) m.ong('than', 'S3', [-1, 0, 1].map(t => { const q = tai(y + t * .012, a + t * 6.5); return [ra(q.p, q.n, -.004), q.n, t ? .012 : .021]; }), { canh: 3, ao: .6, ...THEO });
  // mũ vỏ lụa đỏ nứt răng cưa
  const huongMu = (a, e) => [sin(a * D) * cos(e * D), sin(e * D), cos(a * D) * cos(e * D)], RANG = 11, mep = a => { const t = ((a / 360 * RANG) % 1 + 1) % 1, k = 1 - abs(2 * t - 1); return 4 + 17 * k + 3 * sin(a * D * 2 + 1); }, vongMu = (a, e, h) => { const q = cham(vo, H, huongMu(a, e), .9); return ra(q.p, q.n, h); };
  m.tam('dau', 'N', dayDeu(RANG * 4).slice(0, -1), [0, .1, .4, .72, 1], (u, w) => vongMu(u * 360, tron(mep(u * 360), 89.9, w), .03 * (.75 + .25 * em(0, .1, w))), { kin: 1, vet: 1, bong: .5, ao: .5, phap: (u, w, n) => w > .99 ? [0, 1, 0] : n });
  m.tam('dau', 'N2', dayDeu(RANG * 4).slice(0, -1), [0, 1], (u, w) => vongMu(u * 360, mep(u * 360) - (1 - w) * 1.5, tron(-.01, .0225, w)), { kin: 1, vet: 0, bong: .4, ao: .4 });
  for (const a of [38, 112, 186, 250, 322]) m.ong('dau', 'N2', dayDeu(4).map(t => { const g = a + 9 * sin(t * 5 + a), e = tron(30, 74, t), q = cham(vo, H, huongMu(g, e), .9); return [ra(q.p, q.n, .027), q.n, thon(.0105, .7)(t)]; }), { canh: 2, vet: 0, ao: .6 });
  // mầm hai lá trên đỉnh
  { const goc_ = [0, 1.5, .1]; m.mieng('mao', 'mam2', [que([0, 1.46, .1], [0, 1.56, .1], .035, .026)], { o: .026, sai: .004 }); for (const [u, n, L, w] of [[[-.42, 1, -.3], [.3, .35, 1], .3, .085], [[.62, .85, .25], [-.55, .5, .8], .32, .09]]) { const V = tich(n, chuan(u)), t = tamCat(net(`M0 -.014Q${L * .4} ${-w * 1.35} ${L} -.01L${L} .01Q${L * .4} ${w * 1.35} 0 .014Z`), { at: [0, 1.53, .1], U: u, V, vong: (a, b) => .16 * a * a - 1.2 * b * b, day: .02, bo: .017 }); m.mieng('mao', 'mam', [t], { o: .024, sai: .004, non: .002 }); soc(m, 'mao', 'mam2', t, [[.02, 0], [L * .45, 0], [L * .85, 0]], .012, { hai: 1, cong: 2 }); } }
  // mặt: mắt mí sụp cau có, má hồng, mỏ cam to
  const mk = mo(m, 'dau', [0, 1.035, .37], [0, 1.05, .56], [0, .985, .82], .118, ['C', 'C2'], { dep: 1.02, mu: .95 }); loMui(m, 'dau', mk, .24, 'C2');
  for (const [, s] of ben) { const k = khung(vo, H, [s * .7, -.1, .72], .6), t = -s, RX = .1, RY = .1; matMo(m, k, vo, { rx: RX, ry: RY, vien_: 'S2', nx: t * .18, ny: -.06, co: .62 }); miSup(m, k, vo, 'S1', RX, RY, .036, .3, 4, t, 'mun'); matNham(m, k, vo, 'S1', .124, .122, .062); const q = khung(vo, H, [s * .82, -.56, .62], 1); m.vien('dau', 'ma', vo, q.p, q.n, .056, .036, .011, { canh: 14, vong: [1.04, .9, .5, .001], vet: 1, ao: .6 }); }
  // cánh ôm sườn: vai tròn ở trước, ba chót nhọn ở sau
  for (const [t, s] of ben) { const c = .0112, W = tamCat(net('M122 130Q120 108 98 110Q84 112 68 120Q80 130 82 137Q76 142 72 146Q84 147 88 151Q86 156 84 160Q116 158 122 130Z', (x, y) => [(116 - x) * c, (132 - y) * c * s]), { at: lat3(s, [.37, .64, .14]), U: lat3(s, [.42, .06, -1]), V: lat3(s, [-.16, 1, 0]).map(v => v * s), vong: (u, v) => .06 * u * u - .5 * v * v, day: .04, bo: .032 });
    m.mieng('tay' + t, 'T', [W, cau(lat3(s, [.32, .68, .12]), .09)], { o: .028, k: .05, sai: .0034, non: .003 }); for (const P of [[[110, 121], [94, 119], [78, 122]], [[112, 132], [96, 133], [86, 138]], [[108, 144], [98, 149], [91, 153]]]) soc(m, 'tay' + t, 'T3', W, P.map(([x, y]) => [(116 - x) * c, (132 - y) * c * s]), .014, { hai: 1, h: 1, cong: 2 }); }
  // đuôi ba thuỳ xoè, hai lớp sáng tối
  { const hinh = (L, w) => net(`M0 -.06Q${L * .4} ${-w * .7} ${L * .8} ${-w}Q${L * .74} ${-w * .55} ${L * .8} ${-w * .36}Q${L * .95} ${-w * .2} ${L} 0Q${L * .95} ${w * .2} ${L * .8} ${w * .36}Q${L * .74} ${w * .55} ${L * .8} ${w}Q${L * .4} ${w * .7} 0 .06Z`, undefined, 4), at = [0, .44, -.3];
    const T1 = tamCat(hinh(.46, .27), { at, U: [0, .1, -1], V: [1, 0, 0], vong: (u, v) => .5 * u * u - .7 * v * v, day: .028, bo: .024 }), T2 = tamCat(hinh(.52, .33), { at: [0, .39, -.29], U: [0, -.2, -1], V: [1, 0, 0], vong: (u, v) => .35 * u * u - .6 * v * v, day: .026, bo: .022 }); m.mieng('duoi', 'T', [T1], { o: .03, sai: .0045, non: .002 }); m.mieng('duoi', 'T2', [T2], { o: .032, sai: .005, non: .002 });
    for (const [a, b] of [[-.03, -.19], [0, 0], [.03, .19]]) soc(m, 'duoi', 'T3', T1, [[.1, a], [.24, (a + b) * .45], [.36, b]], .014, { h: T1.N[1] > 0 ? 1 : -1 }); }
  // tia nổ lách tách quanh mũ, cắm chân vào vỏ
  for (const [a, e, L] of [[-84, 30, .13], [-122, 52, .16], [-156, 27, .13], [84, 32, .13], [124, 50, .16], [156, 29, .13]]) { const h = huongMu(a, e), q = cham(vo, H, h, .9), n = chuan(ra(q.n, h, 1)); m.ong('tia', 'tia', [0, .3, .75, 1].map((t, i) => [ra(q.p, n, .02 + L * t), [0, .3, 1], [.017, .023, .021, .012][i]]), { canh: 5, mo: 180, sang: .25, vet: 0, ao: .8, bong: .5 }); }
  for (const [t, s] of ben) chan(m, t, s * .14, .24, .02, .042, 'C', 'C', .19);
  m.diem = { cao: 1.78, tam: [0, .7, 0], mieng: [0, .99, .81], tay: [.5, .6, -.2], beo: .5 };
  await m.xong();
}
