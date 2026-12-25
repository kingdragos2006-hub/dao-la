// ===== Rùa Bia và hai nhánh: rua (rùa đá đội tấm bia xám), rua1 (Rùa Bảng Vàng, bảng son khung vàng, râu mày trắng), rua2 (Rùa Cõng Tháp, tháp gạch rêu ba tầng, nằm giữa vũng nước) =====
// Theo hình vẽ rua(a, s) trong gamenow/art.js và rua(a) trong art3.js. node models/rua.mjs [khoá...]
// Bốn chân gắn vào goc: tayT, tayP là hai chân trước (rua2 là vây), chanT, chanP là hai chân sau. Khớp riêng: bia (thứ đội trên lưng, trục ở chân bia), rau (râu rua1), tang2, tang3 (hai tầng trên của tháp), nuoc (vũng nước), duoi.
import { Mo, xuat, cau, que, hop, day, la, xoan, tuy, khoet, guong, congQua, nhieu } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, asin, atan2, sqrt, PI } = Math, D = PI / 180;
const CHI = process.argv.slice(2), lam = id => !CHI.length || CHI.includes(id);

// ---- phép dùng riêng (mượn của models/ngheo.mjs) ----
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const em = (a, b, v) => { v = min(1, max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
const gop = (ds, k) => tuy((x, y, z) => { let d = 1e9; for (const p of ds) d = d > 1e8 ? p.d(x, y, z) : smin(d, p.d(x, y, z), p.k == null ? k : p.k); return d; }, [0, 1, 2].map(i => min(...ds.map(p => p.lo[i])) - k * .3), [0, 1, 2].map(i => max(...ds.map(p => p.hi[i])) + k * .3));
const phu = (f, dy, cat, k = .03) => tuy((x, y, z) => smax(f.d(x, y, z) - dy, cat(x, y, z), k), f.lo.map(v => v - dy), f.hi.map(v => v + dy)); // lớp đất đắp lên mặt khối f, chỉ ở chỗ cat < 0
const sieu = (at, [a, b, c], p) => tuy((x, y, z) => { x = abs(x - at[0]) / a; y = abs(y - at[1]) / b; z = abs(z - at[2]) / c; const k = (x ** p + y ** p + z ** p) ** (1 / p); if (k < .3) return -.2; const g = k ** (1 - p); return (k - 1) / hypot(g * x ** (p - 1) / a, g * y ** (p - 1) / b, g * z ** (p - 1) / c); }, [at[0] - a, at[1] - b, at[2] - c], [at[0] + a, at[1] + b, at[2] + c]); // bầu dục hơi vuông
const chuan = v => { const l = hypot(...v); return v.map(t => t / l); };
const huong = (f, p) => { const e = .006; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.3) => { h = chuan(h); let t = xa; for (let i = 0; i < 140; i++) { const d = f.d(...o.map((v, j) => v + h[j] * t)); if (d < .0005) break; t -= d * .7; } const p = o.map((v, j) => v + h[j] * t); return { p, n: huong(f, p) }; };
const ra = (p, n, k) => p.map((v, i) => v + n[i] * k);
const xoayTheo = (n, z = 0) => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, z];
const chom = (nc, tam, n, rx, ry, dy, k = .012) => { n = chuan(n); const s = chuan([n[2], 0, -n[0]]), u = [n[1] * s[2] - n[2] * s[1], n[2] * s[0] - n[0] * s[2], n[0] * s[1] - n[1] * s[0]]; return tuy((x, y, z) => { const a = x - tam[0], b = y - tam[1], c = z - tam[2], t = a * n[0] + b * n[1] + c * n[2], p = a * s[0] + b * s[1] + c * s[2], q = a * u[0] + b * u[1] + c * u[2]; return max(smax(nc.d(x, y, z) - dy, (hypot(p / rx, q / ry) - 1) * min(rx, ry), k), -t); }, nc.lo.map(v => v - dy), nc.hi.map(v => v + dy)); };
// ---- miếng dựng lưới thẳng cho mịn mà nhẹ ----
const cheo = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], mauSo = t => { const n = parseInt(t.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
function ong(m, khop, mau, pts, r, o = {}) {
  const K = o.K || 6, P0 = pts.map((p, i) => [...p, Array.isArray(r) ? r[i] : r]), Q = o.thang || o.kin ? P0 : congQua(P0, o.n || 3), n = Q.length, H = [], N = []; let e = null;
  const tt = i => chuan([0, 1, 2].map(j => Q[o.kin ? (i + 1) % n : min(n - 1, i + 1)][j] - Q[o.kin ? (i + n - 1) % n : max(0, i - 1)][j]));
  const vongTai = (q, t, rr, dau) => { if (!e) { const u = abs(t[1]) < .8 ? [0, 1, 0] : [1, 0, 0]; e = chuan(cheo(t, u)); } const d = e[0] * t[0] + e[1] * t[1] + e[2] * t[2]; e = chuan(e.map((v, j) => v - t[j] * d)); const f = cheo(t, e), hg = [], nn = []; for (let k = 0; k < K; k++) { const a = k / K * 2 * PI, v = [0, 1, 2].map(j => e[j] * cos(a) + f[j] * sin(a)); hg.push(q.slice(0, 3).map((x, j) => x + v[j] * rr)); nn.push(dau ? chuan(v.map((x, j) => x * .5 + t[j] * dau)) : v); } H.push(hg); N.push(nn); };
  for (let i = 0; i < n; i++) { const t = tt(i), q = Q[i]; if (!o.kin && i === 0) vongTai(ra(q, t, -q[3] * .55), t, q[3] * .5, -1); vongTai(q, t, q[3], 0); if (!o.kin && i === n - 1) vongTai(ra(q, t, q[3] * .55), t, q[3] * .5, 1); }
  if (o.kin) { H.push(H[0]); N.push(N[0]); } (m.them ||= []).push({ khop, mau, H, N, o: { ...o, nap: !o.kin } });
}
// viên đất dẹt ấn lên mặt khối; o.vuong > 2 thì thành viên gạch vuông góc; o.nhe: ít vòng hơn
function vien(m, khop, mau, p, n, a, b, h, g = 0, o = {}) { const u = chuan(cheo(abs(n[1]) < .9 ? [0, 1, 0] : [0, 0, 1], n)), v = cheo(n, u), M = o.M || 14, H = [], N = [], W = 2 / (o.vuong || 2); for (const [r, e, ng] of o.nhe === 2 ? [[.8, 1, .35], [1, .1, 1.3]] : o.nhe ? [[.02, 1, 0], [.84, .86, .5], [1, .1, 1.45]] : [[.02, 1, 0], [.55, .9, .25], [.88, .55, .8], [1, .05, 1.5], [.98, -.7, 1.6]]) { const hg = [], nn = []; for (let k = 0; k < M; k++) { const t = -(k + (o.vuong ? .5 : 0)) / M * 2 * PI, w = 1 + (o.meo ?? .05) * (sin(t * 3 + g) + .8 * sin(t * 5 + g * 2)), sg = q => Math.sign(q) * abs(q) ** W, x = sg(cos(t)) * a * r * w, y = sg(sin(t)) * b * r * w, G = g * D, X = x * cos(G) - y * sin(G), Y = x * sin(G) + y * cos(G); hg.push([0, 1, 2].map(j => p[j] + u[j] * X + v[j] * Y + n[j] * h * e)); const l = hypot(X, Y) || 1; nn.push(chuan([0, 1, 2].map(j => n[j] * cos(ng) + (u[j] * X + v[j] * Y) / l * sin(ng)))); } H.push(hg); N.push(nn); } (m.them ||= []).push({ khop, mau, H, N, o: { vet: 1, nap0: 1, ...o, nap: 0 } }); }
const napThem = m => { const g0 = m.goi.bind(m); m.goi = (V, T, dem) => {
  if (m.mau.den) { const c = mauSo(m.mau.den); for (const v of V) if (v[6] === c[0] && v[7] === c[1] && v[8] === c[2]) v[9] = max(v[9], .92); } // ánh đèn trong cửa không bị lòng cửa làm tối
  for (const { khop, mau, H, N, o } of m.them || []) {
    const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), b = V.length, L = H.length, K = H[0].length, t0 = T.length;
    H.forEach((hg, i) => hg.forEach((q, k) => { const h = N[i][k]; let oc = 0; for (const [d, w] of [[.025, 1], [.06, .8], [.12, .6], [.22, .42], [.36, .28]]) { const z = min(m.chung(...ra(q, h, d)), o.san === 0 ? 9 : q[1] + h[1] * d + .01); oc += min(1, max(0, (d - z) / d)) * w; } V.push([...q, ...h, ...c, max(o.aoMin || .14, 1 - oc / 3.1 * 1.2) * (o.toiH ? o.toiH[i] : 1), o.bong ?? .4, o.sang || 0, kh, kh, 0, o.vet || 0]); }));
    for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const k1 = (k + 1) % K, A = b + i * K + k, B = b + i * K + k1, E = A + K, F = B + K; T.push(A, B, E, B, F, E); }
    if (o.nap || o.nap0) for (const [i, dao] of o.nap ? [[0, 1], [L - 1, 0]] : [[0, 1]]) for (let k = 1; k < K - 1; k++) { const a = b + i * K; dao ? T.push(a, a + k + 1, a + k) : T.push(a, a + k, a + k + 1); }
    dem.push([khop + '/' + mau, (T.length - t0) / 3]);
  } return g0(V, T, dem); }; };
const dat0 = Object.assign(hop([0, -.2, 0], [2, .2, 2], .01), { khoet: 1, k: .02 }); // mặt sân cắt phẳng dưới bàn chân
// ngửa khuôn mặt lên một chút quanh trục cổ, vì máy quay nhìn từ trên xuống
function ngua(m, ten, tam, do_) {
  const a = -do_ * D, cA = cos(a), sA = sin(a), xo = ([x, y, z]) => { y -= tam[1]; z -= tam[2]; return [x, tam[1] + y * cA - z * sA, tam[2] + y * sA + z * cA]; };
  for (const q of m.mieng_) if (ten.includes(m.xuong_[q.kh].ten)) { const d = q.d; q.d = (x, y, z) => { y -= tam[1]; z -= tam[2]; return d(x, tam[1] + y * cA + z * sA, tam[2] - y * sA + z * cA); }; const G = [0, 1, 2, 3].map(i => xo([0, i & 1 ? q.hi[1] : q.lo[1], i & 2 ? q.hi[2] : q.lo[2]])); for (const j of [1, 2]) { q.lo[j] = min(...G.map(g => g[j])); q.hi[j] = max(...G.map(g => g[j])); } }
  for (const q of m.them || []) if (ten.includes(q.khop)) { q.H = q.H.map(h => h.map(xo)); q.N = q.N.map(h => h.map(([x, y, z]) => [x, y * cA - z * sA, y * sA + z * cA])); }
  for (const k of m.xuong_) if (ten.includes(k.ten) && k.ten !== 'dau') k.at = xo(k.at).map(v => +v.toFixed(4)); return xo;
}
const tron3 = v => v.map(t => +t.toFixed(3));
const xuatNhe = (m, k) => { for (const q of m.mieng_) q.c.sai *= k; if (process.env.DEM) { const nu = m.nuong; m.nuong = async function () { const g = await nu.call(this); console.log(g.dem.map(([i, n]) => typeof i === 'number' ? `${i} ${this.xuong_[this.mieng_[i].kh].ten}: ${n}` : `${i}: ${n}`).join(', ')); return g; }; } return xuat(m); };
// ---- hình phẳng: đọc nét vẽ SVG của hình gốc thành đa giác, dựng thành tấm dày ----
function net(d, X, Y, n = 7) { const P = []; let c = [0, 0]; for (const [, k, s] of d.matchAll(/([MLHVQZ])([^MLHVQZ]*)/g)) { const v = (s.match(/-?[\d.]+/g) || []).map(Number); if (k === 'M' || k === 'L') for (let i = 0; i < v.length; i += 2) P.push(c = [v[i], v[i + 1]]); else if (k === 'H') P.push(c = [v[0], c[1]]); else if (k === 'V') P.push(c = [c[0], v[0]]); else if (k === 'Q') for (let i = 0; i < v.length; i += 4) { const a = c, b = [v[i], v[i + 1]], e = [v[i + 2], v[i + 3]]; for (let j = 1; j <= n; j++) { const t = j / n; P.push([0, 1].map(q => a[q] * (1 - t) ** 2 + 2 * b[q] * t * (1 - t) + e[q] * t * t)); } c = e; } } return P.map(([x, y]) => [X(x), Y(y)]); }
const daGiac = P => (x, y) => { let d = 1e9, s = 1; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, ay] = P[i], [bx, by] = P[j], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay, t = min(1, max(0, (wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9))), qx = wx - ex * t, qy = wy - ey * t; d = min(d, qx * qx + qy * qy); const a = y >= ay, b = y < by, c = ex * wy > ey * wx; if ((a && b && c) || (!a && !b && !c)) s = -s; } return s * sqrt(d); };
const tamDay = (f, no, z, hz, bo, B) => tuy((x, y, Z) => { const a = f(x, y) - no + bo, b = abs(Z - z) - hz + bo; return hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - bo; }, [B[0], B[1], z - hz], [B[2], B[3], z + hz]); // f: khoảng cách phẳng, no: nở thêm, B: khung [x0, y0, x1, y1]
const xoay2 = (x, y, R, sv, d, g0 = 0) => { const n = Math.ceil(sv * 10), P = []; for (let i = 0; i <= n; i++) { const t = i / n, a = g0 + t * sv * 2 * PI * d, r = R * (.12 + .88 * t); P.push([x + cos(a) * r, y + sin(a) * r]); } return P; }; // đường xoáy phẳng

const MUC = '#2a1a22';
/* phần chung ba dáng. c: { mau, mai: {a, c, h, y, z}, C: tâm đầu, s: cỡ đầu, truc: trục cổ, liem: [lid giữa, độ chếch] , chan: 'cot' | 'vay' ... } */
function rua(id, c) {
  const m = new Mo(id, { mau: { muc: MUC, trang: '#fffbe8', ...c.mau }, o: .036, k: .05, non: .006, bong: .35, sai: .0036 }), { C, s } = c, A = c.mai;
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, A.y + .02, A.z]).khop('dau', 'than', c.truc);
  const vom = sieu([0, A.y, A.z], [A.a, A.h, A.c], 2.35), diem = (u, v) => cham(vom, [0, A.y, A.z], [u * A.a, sqrt(max(.02, 1 - u * u - v * v)) * A.h, v * A.c]);
  const h = (x, y, z) => [x * s, C[1] + y * s, C[2] + z * s], hr = r => Array.isArray(r) ? r.map(v => v * s) : r * s;

  // ---- mai: vòm đất sẫm, dán từng ô mai lên, viền dày ôm quanh, yếm bụng ----
  const yr = (x, z) => { const a = abs(atan2(x / A.a, (z - A.z) / A.c)) / D; return A.y + .02 + .05 * em(50, 0, a) + .045 * (em(30, 58, a) * em(92, 64, a) + .8 * em(105, 130, a) * em(165, 138, a)) + .01 * sin(x * 5 + 1); }; // mép mai vồng lên chỗ cổ
  m.mieng('than', 'mai2', [phu(vom, 0, (x, y, z) => yr(x, z) - .06 - y, .03)], { o: .046, sai: .006, bong: .2 });
  // ô mai: mỗi ô là một viên đất dẹt nặn theo đường chia giữa các tâm ô, trên lưng ô dán thêm miếng nhạt màu hơn
  const O = c.o.map(([u, v]) => diem(u, v)), tamMai = [0, A.y, A.z];
  O.forEach((q, i) => {
    if (i >= (c.hien || 99)) return; // ô nằm dưới đế bia, chỉ để chia ranh
    const bien = (x, y, z) => { let e = 1; const di = (x - q.p[0]) ** 2 + (y - q.p[1]) ** 2 + (z - q.p[2]) ** 2; O.forEach(({ p }, j) => { if (j !== i) e = smin(e, ((x - p[0]) ** 2 + (y - p[1]) ** 2 + (z - p[2]) ** 2 - di) / (2 * hypot(p[0] - q.p[0], p[1] - q.p[1], p[2] - q.p[2])), .07); }); return smin(e, (y - yr(x, z) - .02) * 1.1, .07); };
    const u = chuan(cheo(abs(q.n[1]) < .95 ? [0, 1, 0] : [0, 0, 1], q.n)), v = cheo(q.n, u), M = c.canh || 14, dat = (r, t) => cham(vom, tamMai, q.p.map((w, j) => w + (u[j] * cos(t) + v[j] * sin(t)) * r - tamMai[j]));
    const rong = Array.from({ length: M }, (_, k) => { const t = -(k + .3) / M * 2 * PI; return [t, w => { let lo = 0, hi = .5; for (let n = 0; n < 16; n++) { const r = (lo + hi) / 2, a = dat(r, t); if (bien(...a.p) > w) lo = r; else hi = r; } return lo; }]; });
    const O_ = (mau, khe, vg, o) => { const R = rong.map(([t, f]) => [t, f(khe)]), H = [], N = []; for (const [k, cao, ng] of vg) { const hg = [], nn = []; for (const [t, r] of R) { const g = dat(r * k, t), w = [0, 1, 2].map(j => u[j] * cos(t) + v[j] * sin(t)); hg.push(ra(g.p, g.n, cao)); nn.push(chuan(g.n.map((a, j) => a * cos(ng) + w[j] * sin(ng)))); } H.push(hg); N.push(nn); } (m.them ||= []).push({ khop: 'than', mau, H, N, o: { vet: 1, bong: .45, nap: 0, ...o } }); };
    O_('mai', .013, [[.08, .046, .0], [.88, .042, .45], [1, -.012, 1.3]], { toiH: [1, .97, .55], aoMin: .3 }); O_('mai3', .062, [[.02, .068, 0], [.74, .065, .16], [.96, .053, .7], [1.02, .034, 1.05]], { toiH: [1, 1, .97, .8], nap0: 1, aoMin: .5 });
  });
  m.mieng('than', 'vien', [tuy((x, y, z) => { const X = abs(x) / A.a, Z = abs(z - A.z) / A.c, q = (X ** 2.35 + Z ** 2.35) ** (1 / 2.35) || 1e-6, r = hypot(x, z - A.z), e = r - r / q - .002, a = atan2(x / A.a, (z - A.z) / A.c), kh = min(1, abs(sin(a * 8 + PI / 2)) * 3.2) ** .6, y0 = yr(x, z) - .035; return (hypot(e / (.07 + .026 * kh), (y - y0 - max(0, e) * .35) / (.058 + .02 * kh)) - 1) * .07; }, [-A.a - .13, A.y - .15, A.z - A.c - .13], [A.a + .13, A.y + .26, A.z + A.c + .13])], { o: .03, non: .003, sai: .0056, bong: .4 });
  m.mieng('than', 'yem', [sieu([0, A.y - .015, A.z], [A.a * .93, .115, A.c * .93], 3), khoet(que([0, A.y - .15, A.z - A.c], [0, A.y - .15, A.z + A.c], .035)), ...[-.18, .18].map(z => khoet(que([-A.a, A.y - .15, A.z + z], [A.a, A.y - .15, A.z + z], .035)))], { o: .046, sai: .006 });

  // ---- đầu: hòn đá cuội to, cổ ngắn mập chui trong mai ----
  const dau = gop([cau(h(0, .06, -.03), hr([.35, .25, .29])), cau(h(0, -.115, .05), hr([.34, .2, .275])), cau(h(0, -.1, .2), hr([.19, .13, .16])), { ...que(h(0, .03, .24), h(0, -.13, .365), .075 * s, .05 * s), k: .13 * s }], .15); // đỉnh bẹt, má bè, sống mũi đùn ra thành cái mỏ tù
  const truoc = (x, y) => cham(dau, h(x, y, 0), [0, 0, 1], 1.1), EX = .158, EY = .062;
  const e0 = truoc(EX, EY); m.khop('mat', 'dau', [0, e0.p[1], e0.p[2]]).khop('nham', 'dau', [0, e0.p[1], e0.p[2]]);
  m.mieng('dau', 'da', [dau], { o: .034, sai: .0032, non: .005 });
  m.mieng('dau', 'dam', [que(c.truc.map((v, i) => i === 2 ? v - .06 : v), h(0, -.02, -.1), .2 * s, .215 * s)], { o: .04, sai: .005 });
  // mấy vảy to trên đỉnh đầu, nhìn từ trên xuống thấy rõ
  for (const [u, v, a, b, g] of c.vay) { const p = cham(dau, h(0, .05, -.02), [u, 1, v]); vien(m, 'dau', 'dam', ra(p.p, p.n, -.004), p.n, a * s, b * s, .016, g, { M: 9, meo: .07, nhe: 1, bong: .45 }); }
  // mũi hai lỗ nhỏ, miệng cong
  for (const q of [1, -1]) { const P = c.mui(q).map(([x, y]) => { const p = truoc(x, y); return ra(p.p, p.n, .001); }); ong(m, 'dau', 'muc', P, .016 * s, { thang: 1, K: 6 }); }
  ong(m, 'dau', 'muc', c.mieng.map(([x, y]) => { const p = truoc(x, y); return ra(p.p, p.n, .004); }), c.mieng.map((_, i, a) => (i === 0 || i === a.length - 1 ? .011 : .0155) * s), { n: 3, K: 6 });

  // ---- mắt: tròng trắng nửa vành, mí sụp ngang, vẻ mặt chán đời ----
  for (const q of [1, -1]) {
    const e = truoc(EX * q, EY), n = chuan([e.n[0] * .7, e.n[1] * .4 + .1, e.n[2]]), X = xoayTheo(n), p = ra(e.p, n, -.024 * s), R = [.107, .107, .064], ball = cau(p, hr(R), { xoay: X }), ngang = chuan([n[2], 0, -n[0]]), len = cheo(n, ngang), o_ = (u, v) => p.map((t, i) => t + ngang[i] * u * s + len[i] * v * s);
    const M = { k: 0, bong: 1, vet: 0, non: 0, o: .0125, sai: .0011 };
    const [L0, L1] = c.liem, vm = u => (L0 + L1 * u * q / .108) * .108, loc = (x, y, z) => { const a = [x - p[0], y - p[1], z - p[2]]; return [(a[0] * ngang[0] + a[1] * ngang[1] + a[2] * ngang[2]) / s, (a[0] * len[0] + a[1] * len[1] + a[2] * len[2]) / s]; };
    m.mieng('mat', 'muc', [cau(ra(p, n, -.019 * s), hr([.127, .126, .058]), { xoay: X })], { ...M, o: .024, sai: .003, bong: .5 }); m.mieng('mat', 'trang', [ball], { ...M, o: .02, sai: .002, sang: .12 });
    m.mieng('mat', 'muc', [phu(chom(ball, o_(-.012 * q, -.002), n, .066 * s, .07 * s, .005), 0, (x, y, z) => { const [u, v] = loc(x, y, z); return (v - vm(u) - .012) * s; }, .004)], { ...M, sai: .0014 }); m.mieng('mat', 'trang', [chom(ball, o_(-.012 * q - .026, -.02), n, .018 * s, .018 * s, .013)], { ...M, sang: .25 });
    const RM = [.133, .132, .076], mi = cau(p, hr(RM), { xoay: X }); m.mieng('mat', 'da', [phu(mi, 0, (x, y, z) => { const [u, v] = loc(x, y, z); return (vm(u) - v) * s; }, .012)], { o: .021, non: .001, sai: .0024 });
    ong(m, 'mat', 'muc', [-1.24, -.7, 0, .7, 1.24].map(t => { const u = t * .108, v = vm(u), w = sqrt(max(.03, 1 - (u / RM[0]) ** 2 - (v / RM[1]) ** 2)) * RM[2]; return ra(o_(u, v), n, (w - .001) * s); }), [.012, .02, .022, .02, .012].map(v => v * s), { n: 2, K: 6 });
    const RN = [.136, .133, .083]; m.mieng('nham', 'da', [cau(p, hr(RN), { xoay: X })], { o: .028, non: 0, sai: .0044 });
    ong(m, 'nham', 'muc', [-1, -.5, 0, .5, 1].map(t => { const u = t * .09, v = -.03 - .022 * (1 - t * t); return ra(o_(u, v), n, (RN[2] * sqrt(max(0, 1 - (u / RN[0]) ** 2 - (v / RN[1]) ** 2)) + .003) * s); }), [.013, .019, .022, .019, .013].map(v => v * s), { n: 2, K: 5 });
  }
  return { m, vom, diem, dau, h, hr, truoc, yr, A };
}
// chân cột mập: vai lún trong mai, bàn chân bè, hai khe ngón
function chanCot(m, ten, mau, vai, ban, r, goc, ngon) {
  m.khop(ten, 'goc', vai); const [x, , z] = ban, gx = sin(goc * D), gz = cos(goc * D), che = g => { const a = (goc + g) * D, F = r * 1.36; return Object.assign(que([x + sin(a) * F, -.02, z + cos(a) * F], [x + sin(a) * F * .95, r * .7, z + cos(a) * F * .95], .024, .013), { khoet: 1, k: .015 }); };
  m.mieng(ten, mau, [gop([que(vai, [x - gx * .02, r * .9, z - gz * .02], r * .95, r * .95), sieu([x + gx * r * .12, r * .45, z + gz * r * .12], [r * 1.2, r * .56, r * 1.2], 2.6)], .08), dat0, ...ngon.map(che)], { o: .032, sai: .0036, non: .005 });
}
const HAI = [[1, 'T'], [-1, 'P']], doi = (q, p) => [p[0] * q, p[1], p[2]];

// nghiêng nhẹ mọi thứ gắn vào mấy khớp cho ra dáng nặn tay: lệch theo chiều cao tính từ y0
function nghieng(m, ten, y0, kx, kz) {
  for (const q of m.mieng_) if (ten.includes(m.xuong_[q.kh].ten)) { const d = q.d; q.d = (x, y, z) => d(x - kx * (y - y0), y, z - kz * (y - y0)); for (const [i, k] of [[0, kx], [2, kz]]) { const a = k * (q.lo[1] - y0), b = k * (q.hi[1] - y0); q.lo[i] += min(a, b); q.hi[i] += max(a, b); } }
  for (const q of m.them || []) if (ten.includes(q.khop)) q.H = q.H.map(h => h.map(([x, y, z]) => [x + kx * (y - y0), y, z + kz * (y - y0)]));
  for (const k of m.xuong_) if (ten.includes(k.ten)) { const [x, y, z] = k.at; k.at = [x + kx * (y - y0), y, z + kz * (y - y0)].map(v => +v.toFixed(4)); }
}
// nét khắc: như que nhọn ấn xuống đất, lòng sẫm màu, đất bị đùn lên thành gờ hai bên. P: các điểm phẳng [x,y]; z: mặt nền; phia 1 trước, -1 sau
function netKhac(m, khop, mauLong, mauGo, P, r, z, phia) {
  const n = P.length, d = P.map((_, i) => { const a = P[max(0, i - 1)], b = P[min(n - 1, i + 1)], l = hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; });
  let V = [...P.map((p, i) => [p, [-d[i][1], d[i][0]], .9]), [P[n - 1], d[n - 1], .8], ...P.map((p, i) => [p, [d[i][1], -d[i][0]], .9]).reverse(), [P[0], d[0].map(v => -v), .8]]; if (phia < 0) V = V.reverse(); // vòng thuận kim đồng hồ nhìn từ ngoài
  const hang = (q, cao, ng) => [V.map(([p, h, k]) => [p[0] + h[0] * q * k, p[1] + h[1] * q * k, z + cao * phia]), V.map(([, h]) => [h[0] * sin(ng), h[1] * sin(ng), cos(ng) * phia])], day_ = [hang(0, .0015, 0), hang(r, .0015, 0)], go = [hang(r * .98, .001, -.9), hang(r + .006, .0105, .1), hang(r + .019, -.003, .75)];
  (m.them ||= []).push({ khop, mau: mauLong, H: day_.map(h => h[0]), N: day_.map(h => h[1]), o: { bong: .1, vet: 0 } }, { khop, mau: mauGo, H: go.map(h => h[0]), N: go.map(h => h[1]), o: { bong: .2, vet: 1 } });
}
// rêu: cụm viên đất nhỏ bám trên mặt khối f; ds: [gốc tia, hướng, cỡ]
const reu = (m, khop, f, ds, o = {}) => { const Q = ds.map(([g, hg, r]) => [...cham(f, g, hg, o.xa || 1.2).p, r]); m.mieng(khop, 'reu', [tuy((x, y, z) => { let d = 1; for (const [a, b, c, r] of Q) d = smin(d, hypot(x - a, y - b, z - c) - r, .05); if (d > .1) return d; d += .016 * sin(x * 41 + z * 23) + .014 * sin(y * 47 + x * 19); return smax(f.d(x, y, z) - .03 + max(0, d + .05) * .3, d, .03); }, [0, 1, 2].map(i => min(...Q.map(q => q[i] - q[3])) - .02), [0, 1, 2].map(i => max(...Q.map(q => q[i] + q[3])) + .02))], { o: .027, non: .012, sai: .0036, bong: .12, ...o }); };

// ================= dáng gốc: Rùa Bia =================
if (lam('rua')) {
  const Z = -.17, YD = .62, C = [0, .43, .63], { m, vom, h, dau } = rua('rua', {
    mau: { da: '#83907a', dam: '#66745c', mai: '#8a6a48', mai2: '#4a3423', mai3: '#a58058', vien: '#c9a676', yem: '#d3b688', bia: '#b8b4a2', bia2: '#979381', chu: '#87836f', reu: '#6f8748' },
    mai: { a: .64, c: .54, h: .385, y: .255, z: -.13 }, C, s: .94, truc: [0, .38, .3], liem: [.2, -.06],
    o: [[0, .5], [.5, .24], [-.5, .24], [.5, -.32], [-.5, -.32], [0, -.55], [.36, .82], [-.36, .82], [.8, .5], [-.8, .5], [.94, -.02], [-.94, -.02], [.78, -.56], [-.78, -.56], [.32, -.9], [-.32, -.9], [0, -.03]],
    vay: [[0, -.22, .115, .1, 0], [.5, -.05, .09, .1, 20], [-.5, -.05, .09, .1, -20], [0, .32, .085, .07, 0], [.3, -.75, .1, .08, 10], [-.3, -.75, .1, .08, -10], [1.5, -.55, .085, .08, 0], [-1.5, -.55, .085, .08, 0]], hien: 16,
    mui: q => [[.036 * q, -.035], [.04 * q, -.062]], mieng: [[-.13, -.125], [-.068, -.16], [0, -.171], [.068, -.16], [.13, -.125]],
  });
  for (const [q, T] of HAI) chanCot(m, 'tay' + T, 'da', doi(q, [.4, .21, .16]), doi(q, [.6, 0, .33]), .132, 48 * q, [-26, 0, 26]);
  for (const [q, T] of HAI) chanCot(m, 'chan' + T, 'da', doi(q, [.36, .2, -.4]), doi(q, [.53, 0, -.57]), .126, 130 * q, [-26, 0, 26]);
  m.khop('duoi', 'than', [0, .19, -.62]); m.mieng('duoi', 'da', [day([[0, .2, -.56], [.01, .15, -.72], [.03, .11, -.82], [.07, .11, -.9]], [.085, .07, .045, .018], { n: 3 })], { o: .028, sai: .004 });

  // ---- tấm bia: trán cong có vầng trăng, viền nổi, chữ mòn khắc lõm lộ lòng đá sẫm ----
  const X = x => (x - 100) * .0098, Y = y => (184 - y) * .0098, HZ = .1; m.khop('bia', 'than', [0, YD + .02, Z]);
  m.mieng('than', 'bia2', [hop([0, YD, Z], [.43, .075, .18], .05)], { o: .036, non: .01, sai: .004, bong: .2 }); // đế bia
  const f = daGiac(net('M66 128V44Q66 18 100 18Q134 18 134 44V128Z', X, Y)), B = [X(66) - .02, Y(128), X(134) + .02, Y(18) + .02];
  // chữ mòn: mỗi ô chỉ vài nét cụt, không thành chữ gì
  const NET = [], t = .0098, chu = (x, y, k) => { for (const [a, b, e, g] of [[[-4.2, .4, 4.2, -.3], [.9, -2.6, 1.3, -4]], [[-4.2, -.5, .6, .4], [3.9, .2, 4, -2.4]], [[-4.2, 0, 4.2, .8], [-1.8, -2.8, -1.4, -3.6]]][k % 3]) NET.push([X(x) + a * t, Y(y) + b * t, X(x) + e * t, Y(y) + g * t]); };
  [84.5, 100, 115.5].forEach((x, i) => [57, 71, 85, 99].forEach((y, j) => chu(x + (j % 2 ? .6 : -.6), y, i + j * 2)));
  const lom = z => Object.assign(tamDay(f, -.05, z, .015, .008, B), { khoet: 1, k: .014 }), ZF = Z + HZ - .015, ZB = Z - HZ + .015, KH = (P, z, p, r = .0125) => netKhac(m, 'bia', 'chu', 'bia', P, r, z, p);
  m.mieng('bia', 'bia', [tamDay(f, 0, Z, HZ, .035, B), lom(Z + HZ), lom(Z - HZ), khoet(cau([X(134) + .03, 1.36, Z + .1], [.052, .07, .06])), khoet(cau([X(66) - .02, 1.05, Z - .09], [.05, .08, .06]))], { o: .02, k: .03, non: .004, sai: .0016, bong: .2 });
  for (const [x, y, x2, y2] of NET) KH([[x, y], [x2, y2]], ZF, 1, .0108);
  KH([[-17, 42], [-9, 37], [0, 35], [9, 37], [17, 42]].map(([x, y]) => [x * t, Y(y)]), ZF, 1, .015);
  // lưng bia: một vòng xoáy như vân ốc, dưới là mấy hàng sổ mờ
  KH(xoay2(0, 1.3, .13, 1.7, 1, -.5), ZB, -1, .013); for (const [i, x] of [[0, -.15], [1, 0], [2, .15]]) for (const [j, a, b] of [[0, 1.09, .99], [1, .93, .8]]) KH([[x + .012 * ((i + j) % 2), a - .02 * i], [x, b - .014 * ((i + j) % 3)]], ZB, -1, .014);
  // rêu bám chân bia và đọng trên nóc
  const bia = tamDay(f, 0, Z, HZ, .035, B), nen = gop([vom, hop([0, YD, Z], [.43, .075, .18], .05)], .02);
  reu(m, 'bia', bia, [[[-.29, .72, Z], [0, 0, 1], .1], [[-.31, .82, Z], [0, 0, 1], .075], [[-.3, .74, Z], [-1, 0, 0], .1], [[-.3, .84, Z], [-1, 0, 0], .1], [[-.3, .78, Z], [0, 0, -1], .1], [[-.17, .7, Z], [0, 0, -1], .075], [[-.12, 1.4, Z], [-.3, 1, .1], .11], [[-.02, 1.4, Z], [-.1, 1, -.25], .085], [[-.2, 1.4, Z], [-.6, 1, -.05], .09], [[.2, 1.4, Z], [.6, 1, .1], .055]]);
  reu(m, 'than', nen, [[[-.32, .5, Z + .14], [-.1, 1, .3], .1], [[-.2, .5, Z + .17], [0, 1, .5], .06], [[.3, .5, Z - .15], [.1, 1, -.3], .1], [[.18, .5, Z - .17], [0, 1, -.5], .07], [[.44, .4, Z - .05], [.4, 1, -.2], .06]]);

  nghieng(m, ['bia'], YD, .03, -.035); napThem(m); const xo = ngua(m, ['dau', 'mat', 'nham'], C, 8);
  m.diem = { cao: 1.63, tam: [0, .5, -.05], mieng: tron3(xo(h(0, -.18, .3))), tay: [.57, .1, .46], beo: .68 };
  await xuatNhe(m, 1.75);
}

// ================= nhánh 1: Rùa Bảng Vàng, đội bảng son khung vàng, râu mày bạc trắng =================
if (lam('rua1')) {
  const Z = -.17, YD = .69, C = [0, .53, .69], { m, vom, h, dau, truoc } = rua('rua1', {
    mau: { da: '#7f8c74', dam: '#5f6e55', mai: '#8a6040', mai2: '#43291c', mai3: '#a9764a', vien: '#d0a868', yem: '#d8ba86', vang: '#e6b53a', vang2: '#b07c18', son: '#b3261e', son2: '#7e1813', chu: '#f7cf3c', rau: '#eee7c8' },
    mai: { a: .69, c: .58, h: .43, y: .285, z: -.14 }, C, s: 1, truc: [0, .46, .33], liem: [.2, -.06],
    o: [[0, .5], [.5, .24], [-.5, .24], [.5, -.32], [-.5, -.32], [0, -.55], [.36, .82], [-.36, .82], [.8, .5], [-.8, .5], [.94, -.02], [-.94, -.02], [.78, -.56], [-.78, -.56], [.32, -.9], [-.32, -.9], [0, -.03]], hien: 16,
    vay: [[0, -.22, .12, .11, 0], [.5, -.05, .095, .11, 20], [-.5, -.05, .095, .11, -20], [.3, -.75, .11, .085, 10], [-.3, -.75, .11, .085, -10], [1.5, -.55, .09, .085, 0], [-1.5, -.55, .09, .085, 0], [0, .32, .085, .07, 0]],
    mui: q => [[.036 * q, -.035], [.04 * q, -.062]], mieng: [[-.125, -.118], [-.066, -.142], [0, -.148], [.066, -.142], [.125, -.118]],
  });
  for (const [q, T] of HAI) chanCot(m, 'tay' + T, 'da', doi(q, [.43, .24, .18]), doi(q, [.65, 0, .37]), .148, 48 * q, [-26, 0, 26]);
  for (const [q, T] of HAI) chanCot(m, 'chan' + T, 'da', doi(q, [.39, .23, -.44]), doi(q, [.58, 0, -.63]), .14, 130 * q, [-26, 0, 26]);
  m.khop('duoi', 'than', [0, .21, -.67]); m.mieng('duoi', 'da', [day([[0, .23, -.6], [.01, .17, -.78], [.03, .12, -.9], [.08, .12, -.99]], [.09, .075, .05, .02], { n: 3 })], { o: .03, sai: .004 });

  // ---- mày rậm rủ hai đầu, ria và chòm râu nhọn ----
  m.khop('rau', 'dau', h(0, -.2, .26));
  for (const q of [1, -1]) { const P = [[.055, .175, .03], [.13, .218, .035], [.215, .2, .04], [.275, .125, .05], [.29, .05, .06]].map(([x, y, e]) => { const p = truoc(x * q, y); return ra(p.p, p.n, e); }); m.mieng('dau', 'rau', [day(P, [.03, .043, .042, .032, .012], { n: 4 })], { o: .022, non: .006, sai: .003, bong: .25 }); }
  { const g = (x, y, e) => { const p = truoc(x, y); return ra(p.p, p.n, e); }, ria = q => day([g(.012 * q, -.196, .012), g(.075 * q, -.18, .03), g(.15 * q, -.205, .042), g(.215 * q, -.24, .06), [.262 * q, C[1] - .33, g(.215 * q, -.24, 0)[2] + .075]], [.028, .056, .058, .036, .008], { n: 4, k: .008 });
    const c0 = g(0, -.21, 0); m.mieng('rau', 'rau', [ria(1), ria(-1), day([[0, c0[1], c0[2] - .02], [.004, c0[1] - .1, c0[2] + .035], [-.004, c0[1] - .2, c0[2] + .09], [.012, c0[1] - .275, c0[2] + .165]], [.085, .084, .052, .01], { n: 4 })], { o: .024, k: .025, non: .007, sai: .003, bong: .25 });
    for (const x of [-.028, .03]) ong(m, 'rau', 'vien', [[x, c0[1] - .08, c0[2] + .11], [x * .9, c0[1] - .15, c0[2] + .135], [x * .5, c0[1] - .21, c0[2] + .155]], [.007, .009, .005], { n: 2, K: 5 }); }

  // ---- bảng vàng: khung viền mây, lòng son hai mặt, chữ là nét đất thếp vàng cụt lủn ----
  const t = .0098, X = x => (x - 100) * t, Y = y => (185 - y) * t, HZ = .1; m.khop('bia', 'than', [0, YD + .02, Z]);
  m.mieng('than', 'vang2', [hop([0, YD, Z], [.5, .075, .19], .05)], { o: .038, non: .008, sai: .004, bong: .6 });
  const f = daGiac(net('M58 128V30Q56 16 70 18Q72 4 88 10Q100 -4 112 10Q128 4 130 18Q144 16 142 30V128Z', X, Y, 6)), fs = daGiac(net('M70 118V38Q100 20 130 38V118Z', X, Y, 8)), B = [X(56) - .02, Y(128), X(144) + .02, Y(2) + .02];
  const lom = z => Object.assign(tamDay(fs, 0, z, .03, .01, B), { khoet: 1, k: .02 });
  m.mieng('bia', 'vang', [tamDay(f, 0, Z, HZ, .04, B), lom(Z + HZ), lom(Z - HZ)], { o: .024, k: .03, non: .006, sai: .0024, bong: .75 });
  m.mieng('bia', 'son', [tamDay(fs, .015, Z, HZ - .022, .004, B)], { o: .034, non: .002, sai: .004, bong: .5 });
  const ZF = Z + HZ - .022, ZB = Z - HZ + .022, vach = (mau, P, r, o) => ong(m, 'bia', mau, P, r, { thang: 1, K: 5, bong: .8, ...o });
  // nẹp vàng sẫm chạy quanh lòng son
  for (const z of [Z + HZ, Z - HZ]) vach('vang2', net('M70 118V38Q100 20 130 38V118', X, Y, 5).map(([x, y]) => [x * 1.045, y + (y > 1.4 ? .012 : 0), z - .004 * (z > Z ? 1 : -1)]), .017);
  [84.5, 100, 115.5].forEach((x, i) => { for (let j = 0; j < 5; j++) { const y = (i === 1 ? 44 : 50) + j * 13.4 + (j % 2), k = (i + j * 2) % 3, a = [[-4.6, .5], [-4.6, -.7], [-4.4, 0]][k], b = [[4.6, -.4], [2, .4], [4.6, .8]][k], c = [[1.4, 4.4], [4.4, -4.2], [-2, 4.4]][k], w = ([u, v]) => [X(x + u), Y(y) - v * t * -1 * -1, ZF + .004]; vach('chu', [w(a), w(b)], .017); vach('chu', [w(c), w([c[0] + (k ? .5 : -.4), c[1] * .42])], .0155); } });
  // cuộn mây vàng hai vai, trước và sau
  for (const [z, p] of [[Z + HZ, 1], [Z - HZ, -1]]) for (const q of [1, -1]) vach('vang2', xoay2(q * .312, Y(25), .078, 1.2, -q, q > 0 ? 2.2 : .94).map(([x, y]) => [x, y, z + .006 * p]), .018, { K: 5 });
  // lưng bảng: một cuộn mây lớn, dưới là hai dải vàng rủ
  vach('chu', xoay2(0, 1.27, .15, 1.8, 1, -1.2).map(([x, y]) => [x, y, ZB - .002]), .02, { K: 5 });
  for (const [x, a, b] of [[-.13, 1.02, .84], [0, 1.06, .78], [.13, 1.02, .84]]) { vach('chu', [[x, a, ZB], [x, b, ZB]], .017); vien(m, 'bia', 'chu', [x, b - .02, ZB + .004], [0, 0, -1], .036, .036, .02, 0, { M: 8, nhe: 1, bong: .8, vet: 0 }); }

  nghieng(m, ['bia'], YD, -.022, -.035); napThem(m); const xo = ngua(m, ['dau', 'mat', 'nham', 'rau'], C, 8);
  m.diem = { cao: 1.78, tam: [0, .56, -.05], mieng: tron3(xo(h(0, -.16, .3))), tay: [.64, .1, .52], beo: .74 };
  await xuatNhe(m, 2.1);
}

// ================= nhánh 2: Rùa Cõng Tháp, tháp gạch rêu ba tầng trên lưng, nằm giữa vũng nước =================
if (lam('rua2')) {
  const Z = -.17, YD = .7, C = [0, .44, .71], { m, vom, h, dau, truoc } = rua('rua2', {
    mau: { da: '#6f9468', dam: '#48694a', mai: '#857650', mai2: '#3d341f', mai3: '#a19062', vien: '#b39a62', yem: '#c4b07c', gach: '#d3c09c', gach2: '#8c7a58', gach3: '#ab7f56', den: '#fbd15c', chop: '#8e2320', reu: '#5f8f3f', nuoc: '#6cb8cf', nuoc2: '#4a94b2', bot: '#e4f6fb' },
    mai: { a: .68, c: .58, h: .49, y: .235, z: -.14 }, C, s: 1, truc: [0, .4, .34], liem: [.22, .03],
    o: [[0, .6], [.54, .16], [-.54, .16], [.42, -.5], [-.42, -.5], [.52, .76], [-.52, .76], [.93, .27], [-.93, .27], [.92, -.3], [-.92, -.3], [.62, -.76], [-.62, -.76], [0, -.9], [0, -.05]], hien: 14,
    vay: [[0, -.22, .13, .11, 0], [.52, -.02, .1, .12, 24], [-.52, -.02, .1, .12, -24], [.3, -.75, .11, .085, 10], [-.3, -.75, .11, .085, -10], [1.5, -.55, .09, .085, 0], [-1.5, -.55, .09, .085, 0]],
    mui: q => [[.05 * q, -.04], [.034 * q, -.06]], mieng: [[-.135, -.12], [-.07, -.152], [0, -.164], [.07, -.152], [.135, -.12]],
  });
  // mày rậm hơi chau
  for (const q of [1, -1]) ong(m, 'dau', 'muc', [[.07, .168], [.155, .19], [.25, .15]].map(([x, y]) => { const p = truoc(x * q, y); return ra(p.p, p.n, .008); }), [.016, .027, .014], { n: 3, K: 6 });
  // bốn vây dày, quạt sang hai bên, mặt trên có vảy
  const vay = (ten, vai, mui, w, ds) => { for (const [q, T] of HAI) { m.khop(ten + T, 'goc', doi(q, vai)); const A = doi(q, vai), B = doi(q, mui), L = la(A, B, w, .062, { phap: [.1 * q, 1, .12], cong: .03 }), v = gop([L, que(A, A.map((t, i) => t + (B[i] - t) * .45), .1, .085)], .09); m.mieng(ten + T, 'da', [v], { o: .034, k: .05, sai: .0036 });
    for (const [t, l, a, b] of ds) { const u = chuan(B.map((x, i) => x - A[i])), sg = chuan(cheo(u, [0, 1, 0])), o = A.map((x, i) => x + (B[i] - x) * t + sg[i] * l * q), p = cham(v, o, [0, 1, 0], .4); vien(m, ten + T, 'dam', ra(p.p, p.n, -.003), p.n, a, b, .014, 15 * q, { M: 8, nhe: 2, meo: .07 }); } } };
  vay('tay', [.44, .2, .2], [.845, .085, .38], .165, [[.62, .02, .06, .055], [.81, .02, .045, .04]]); vay('chan', [.4, .19, -.42], [.76, .075, -.72], .13, [[.68, .01, .05, .045]]);
  m.khop('duoi', 'than', [0, .18, -.67]); m.mieng('duoi', 'da', [day([[0, .19, -.6], [.01, .14, -.78], [.02, .1, -.88], [.05, .09, -.95]], [.085, .068, .042, .016], { n: 3 })], { o: .03, sai: .004 });

  // ---- vũng nước: một miếng đất xanh dẹt, mép lượn, gợn sóng ----
  m.khop('nuoc', 'goc', [0, 0, 0]);
  { const RX = .825, RZ = .97, CZ = .07, M = 32, mep = a => .985 + .024 * sin(a * 3 + 1) + .03 * sin(a * 5 + .4), cao = (u, a) => .04 + .011 * cos(u * 21 + sin(a * 3) * .5) * em(.4, .7, u), P = (u, a, y) => [sin(a) * RX * mep(a) * u, y ?? cao(u, a), CZ + cos(a) * RZ * mep(a) * u];
    const HG = [], NN = [], V = [[.02], [.55], [.7], [.8], [.9], [.965, .036], [1, .01], [.02, .004]]; for (const [u, y] of V) HG.push(Array.from({ length: M }, (_, k) => P(u, -k / M * 2 * PI, y)));
    HG.forEach((hg, i) => NN.push(hg.map((_, k) => { const A = HG[max(0, i - 1)][k], B = HG[min(V.length - 1, i + 1)][k], c1 = hg[(k + 1) % M], d1 = hg[(k + M - 1) % M]; return chuan(cheo(c1.map((v, j) => v - d1[j]), B.map((v, j) => v - A[j]))); }))); (m.them ||= []).push({ khop: 'nuoc', mau: 'nuoc', H: HG, N: NN, o: { nap0: 1, bong: 1, vet: 0, sang: .06, san: 0 } });
    ong(m, 'nuoc', 'nuoc2', Array.from({ length: M }, (_, k) => { const a = k / M * 2 * PI; return P(1.0, a, .008); }), .016, { kin: 1, K: 4, bong: .9, san: 0 });
    for (const [a, w, u] of [[.55, .17, .87], [-1.75, .2, .9], [1.8, .16, .92], [2.7, .16, .9]]) ong(m, 'nuoc', 'bot', [-1, -.3, .4, 1].map(t => P(u, a + w * t, cao(u, a) + .006)), [.007, .013, .013, .006], { thang: 1, K: 4, bong: .9, sang: .1, san: 0 }); }

  // ---- tháp gạch: ba tầng vát góc, tầng trên xoay lệch tầng dưới một chút, mái hiên dốc hếch góc ----
  const vat = (w, d, ch, xo, cx = 0, cz = Z) => { const c = cos(xo * D), n = sin(xo * D); return (x, z) => { x -= cx; z -= cz; const u = abs(x * c - z * n), v = abs(x * n + z * c), a = u - w, b = v - d, e = (u + v - (w + d - ch)) * .7071; return hypot(max(a, 0), max(b, 0)) > 0 && e < max(a, b) ? smax(hypot(max(a, 0), max(b, 0)), e, .01) : smax(max(a, b), e, .01); }; };
  const khoiTang = (g, y0, y1, bo, w, d, no = () => 0, cx = 0) => tuy((x, y, z) => { const a = g(x, z) - no(y, x, z) + bo, b = max(y0 - y, y - y1) + bo; return (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - bo) * .9; }, [cx - w - .12, y0, Z - max(w, d) - .12], [cx + w + .12, y1, Z + max(w, d) + .12]);
  // một tầng: tường khoét cửa vòm bốn mặt, lõi vàng ánh đèn bên trong, vài viên gạch gồ ra
  const tang = (kh, { w, d, y0, y1, xo, cx, ch, cua, ngang, rc, yc, yt, tron: tr, o = .023 }) => {
    const g = vat(w, d, ch, xo, cx), c = cos(xo * D), n = sin(xo * D), ra_ = (u, y, v) => [cx + u * c + v * n, y, Z - u * n + v * c]; const lo = [];
    const vom2 = (u, y) => tr ? hypot(u, y - yc) - rc : y > yt ? hypot(u, (y - yt) * .85) - rc : max(abs(u) - rc, yc - y);
    for (const [ds, mat] of [[cua, 0], [ngang, 1]]) for (const u0 of ds) lo.push(Object.assign(tuy((x, y, z) => { x -= cx; z -= Z; const u = x * c - z * n, v = x * n + z * c; return max(vom2((mat ? v : u) - u0, y), (mat ? w : d) - .075 - abs(mat ? u : v)); }, [cx - w - .2, y0, Z - w - .2], [cx + w + .2, y1, Z + w + .2]), { khoet: 1, k: .012 }));
    m.mieng(kh, 'gach', [khoiTang(g, y0, y1, .02, w, d, y => .012 * em(y0 + .1, y0, y)), ...lo], { o, k: 0, non: .005, sai: .0027, bong: .25 });
    m.mieng(kh, 'den', [khoiTang(g, y0 + .03, y1 - .03, .01, w, d, () => -.028)], { o: .036, non: 0, sai: .006, bong: .4, sang: .28, vet: 0 }); // màu 'den' được nâng sáng ở khe trong napThem
    return { gach: (mat, u, y, a, b, mau) => { const p = mat === 0 ? ra_(u, y, d) : mat === 1 ? ra_(w, y, u) : mat === 2 ? ra_(u, y, -d) : ra_(-w, y, u), nn = mat === 0 ? [n, 0, c] : mat === 1 ? [c, 0, -n] : mat === 2 ? [-n, 0, -c] : [-c, 0, n]; vien(m, kh, mau, ra(p, nn, -.004), nn, a, b, .02, 0, { M: 8, nhe: 2, vuong: 4, meo: .03, bong: .25 }); }, g, ra_ };
  };
  const hien = (kh, w0, d0, w1, d1, y0, y1, xo, cx, ch) => { const g0 = vat(w0, d0, ch, xo, cx), c = cos(xo * D), n = sin(xo * D), khoi = tuy((x, y, z) => { const X = x - cx, ZZ = z - Z, u = abs(X * c - ZZ * n) / w0, v = abs(X * n + ZZ * c) / d0, goc = em(1.45, 1.9, u + v), yy = y - .035 * goc, t = min(1, max(0, (yy - y0 - .035) / (y1 - y0 - .035))); const a = g0(x, z) + (w0 - w1) * t + .018, b = max(y0 - yy, yy - y1) + .018; return (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - .018) * .72; }, [cx - w0 - .06, y0 - .01, Z - w0 - .06], [cx + w0 + .06, y1 + .05, Z + w0 + .06]); m.mieng(kh, 'gach2', [khoi], { o: .028, non: .006, sai: .0036, bong: .3 }); return khoi; };
  m.khop('bia', 'than', [0, YD, Z]).khop('tang2', 'bia', [.012, 1.075, Z]).khop('tang3', 'tang2', [-.006, 1.345, Z]);
  const T1 = tang('bia', { w: .35, d: .285, y0: .56, y1: 1.03, xo: 0, cx: 0, ch: .085, cua: [-.205, 0, .205], ngang: [-.12, .12], rc: .064, yc: .75, yt: .875 });
  const vatMai = hien('bia', .405, .34, .28, .23, 1.0, 1.1, 0, .004, .08);
  const T2 = tang('tang2', { w: .245, d: .2, y0: 1.03, y1: 1.315, xo: 5, cx: .012, ch: .065, cua: [-.105, .105], ngang: [0], rc: .055, yc: 1.12, yt: 1.195 });
  hien('tang2', .295, .25, .185, .155, 1.29, 1.375, 5, .012, .06);
  const T3 = tang('tang3', { w: .155, d: .135, y0: 1.32, y1: 1.585, xo: -4, cx: -.006, ch: .05, cua: [0], ngang: [0], rc: .058, yc: 1.475, tron: 1, o: .019 });
  hien('tang3', .185, .165, .14, .125, 1.565, 1.625, -4, -.006, .05);
  m.mieng('tang3', 'gach2', [cau([-.006, 1.61, Z], [.135, .095, .12])], { o: .027, sai: .0036, bong: .3 });
  m.mieng('tang3', 'chop', [day([[-.006, 1.68, Z], [-.004, 1.76, Z], [.006, 1.85, Z]], [.05, .034, .018], { n: 3 }), cau([.008, 1.875, Z], .032)], { o: .02, k: .015, non: .003, sai: .0028, bong: .55 });
  for (const [mat, u, y, a, b, mau] of [[0, -.1, .965, .05, .02, 'gach2'], [0, .11, .945, .045, .02, 'gach3'], [0, -.1, .76, .03, .02, 'gach3'], [0, .1, .81, .028, .02, 'gach2'], [1, 0, .86, .04, .02, 'gach2'], [1, -.02, .96, .05, .02, 'gach3'], [3, .01, .82, .045, .02, 'gach3'], [3, -.05, .965, .05, .02, 'gach2'], [2, -.1, .95, .05, .02, 'gach3'], [2, .1, .78, .03, .02, 'gach2'], [2, .12, .965, .045, .02, 'gach2']]) T1.gach(mat, u, y, a, b, mau);
  for (const [mat, u, y, a, b, mau] of [[0, 0, 1.24, .04, .018, 'gach3'], [0, 0, 1.15, .03, .018, 'gach2'], [1, .09, 1.23, .035, .018, 'gach2'], [3, -.1, 1.16, .03, .018, 'gach3'], [3, .09, 1.24, .035, .018, 'gach2'], [2, .01, 1.22, .04, .018, 'gach2']]) T2.gach(mat, u, y, a, b, mau);
  for (const [mat, u, y, a, b, mau] of [[0, -.075, 1.54, .035, .016, 'gach2'], [0, .07, 1.415, .035, .016, 'gach3'], [1, .05, 1.54, .035, .016, 'gach3'], [2, .06, 1.54, .035, .016, 'gach2'], [3, -.04, 1.41, .035, .016, 'gach2']]) T3.gach(mat, u, y, a, b, mau);
  // rêu: đóng mảng trên mái hiên, quanh chân tháp, rủ mấy sợi
  const than1 = khoiTang(T1.g, .56, 1.03, .02, .35, .285), mai1 = khoiTang(vat(.385, .32, .08, 0, .004), 1.0, 1.06, .02, .39, .33), nen = gop([vom, than1], .03);
  reu(m, 'than', nen, [[[.4, .4, Z + .2], [0, 1, 0], .105], [[.3, .4, Z + .32], [0, 1, 0], .07], [[-.42, .4, Z - .1], [0, 1, 0], .1], [[-.4, .4, Z + .08], [0, 1, 0], .075], [[.1, .4, Z - .36], [0, 1, 0], .1], [[-.06, .4, Z - .4], [0, 1, 0], .07]]);
  reu(m, 'bia', gop([mai1, than1], .02), [[[-.36, 1.03, Z + .24], [-.2, .3, 1], .085], [[-.3, 1.03, Z + .2], [-1, .1, .2], .09], [[.3, 1.03, Z - .2], [1, .2, -.4], .09], [[.26, 1.03, Z - .2], [.1, .2, -1], .08]]);
  reu(m, 'bia', vatMai, [[[.24, .9, Z + .23], [.1, 1, .1], .085], [[.33, .9, Z + .18], [.1, 1, 0], .06], [[-.2, .9, Z - .25], [0, 1, 0], .08], [[-.3, .9, Z - .2], [0, 1, 0], .06]]);
  const soi = (kh, P, r) => m.mieng(kh, 'reu', P.map(q => day(q, q.map((_, i) => r * (i === 0 ? .9 : i === q.length - 1 ? .5 : 1)), { n: 3 })), { k: .02, o: .021, non: .005, sai: .003, bong: .15 });
  soi('bia', [[[-.36, 1.02, Z + .33], [-.385, .94, Z + .325], [-.37, .85, Z + .33], [-.385, .78, Z + .325]], [[-.27, 1.0, Z + .345], [-.28, .92, Z + .335], [-.268, .87, Z + .33]], [[.33, 1.01, Z - .33], [.35, .92, Z - .32], [.335, .82, Z - .325]]], .024);
  soi('tang2', [[[.27, 1.32, Z + .2], [.31, 1.25, Z + .19], [.285, 1.17, Z + .19], [.3, 1.1, Z + .185]], [[-.22, 1.31, Z - .22], [-.25, 1.23, Z - .215], [-.232, 1.16, Z - .21]]], .023);

  nghieng(m, ['bia', 'tang2', 'tang3'], YD, .03, -.03); napThem(m); const xo = ngua(m, ['dau', 'mat', 'nham'], C, 8);
  m.diem = { cao: 1.9, tam: [0, .56, -.05], mieng: tron3(xo(h(0, -.16, .3))), tay: [.76, .12, .42], beo: .76 };
  await xuatNhe(m, 2.4);
}
