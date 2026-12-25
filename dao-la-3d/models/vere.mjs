// ===== Ve Rè (gốc), Ve Sấm (nhánh 1), Ve Kẹo Kéo (nhánh 2) =====
// Hình vẽ: vere trong gamenow/art.js và art3.js, ô 200 đổi ra 3D bằng 0.0095. Chạy: node models/vere.mjs [vere vere1 vere2]
// Ve đứng hai chân sau, bụng nhọn chống ra sau như chân thứ ba. Cánh là tấm đất mỏng có gân nổi cả hai mặt.
import { Mo, xuat, cau, que, hop, day, congQua, khoet, tuy, mtx, guong } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, atan2, sqrt } = Math, D = PI / 180;
const CHAY = process.argv.slice(2), lam = k => !CHAY.length || CHAY.includes(k);

// ---- mấy phép dùng riêng ----
const kep = (v, a, b) => v < a ? a : v > b ? b : v, em = (a, b, v) => { v = kep((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
const smax = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return max(a, b) + h * h * k * .25; }, smin = (a, b, k) => -smax(-a, -b, k);
const cong = (p, q, k = 1) => p.map((v, i) => v + q[i] * k), tru_ = (p, q) => p.map((v, i) => v - q[i]), cham3 = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2], tich = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); };
const giao = (p, q, k = .02) => tuy((x, y, z) => smax(p.d(x, y, z), q(x, y, z), k), p.lo, p.hi, 0); // phần của p nằm trong q (q là hàm), mép mềm
const day_ = (p, e) => tuy((x, y, z) => p.d(x, y, z) - e, p.lo.map(v => v - e), p.hi.map(v => v + e), p.k); // phồng thêm e
const sieu = (at, [a, b, c], p) => tuy((x, y, z) => { x = abs(x - at[0]) / a; y = abs(y - at[1]) / b; z = abs(z - at[2]) / c; const k = (x ** p + y ** p + z ** p) ** (1 / p); if (k < .3) return -.2; const g = k ** (1 - p); return (k - 1) / hypot(g * x ** (p - 1) / a, g * y ** (p - 1) / b, g * z ** (p - 1) / c); }, [at[0] - a, at[1] - b, at[2] - c], [at[0] + a, at[1] + b, at[2] + c]); // bầu dục hơi vuông
const huong = (f, p) => { const e = .004; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.1) => { h = chuan(h); let t = xa; for (let i = 0; i < 160; i++) { const d = f.d(...cong(o, h, t)); if (d < .0005) break; t -= d * .7; } const p = cong(o, h, t); return { p, n: huong(f, p) }; }; // đi từ ngoài vào theo hướng h, chạm mặt đất ở đâu
const xoayTheo = (n, z = 0) => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, z]; // quay trục Z cục bộ về hướng n
const xm = (v, r) => { const m = mtx(r); return [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]]; };
const lat = p => [-p[0], p[1], p[2]];
const bat = (P, h, bo) => { // mảng phẳng theo đường viền trong mặt XY cục bộ, dày h mỗi bên, bo góc
  const n = P.length; return (x, y, z) => { let d = 1e9, s = 1; for (let i = 0, j = n - 1; i < n; j = i++) { const [ax, ay] = P[i], ex = P[j][0] - ax, ey = P[j][1] - ay, wx = x - ax, wy = y - ay, t = kep((wx * ex + wy * ey) / (ex * ex + ey * ey), 0, 1), qx = wx - ex * t, qy = wy - ey * t; d = min(d, qx * qx + qy * qy); const c1 = y >= ay, c2 = y < P[j][1], c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s; } const a = s * sqrt(d) + bo, b = abs(z) - h + bo; return min(max(a, b), 0) + hypot(max(a, 0), max(b, 0)) - bo; };
};
const mang = (at, xoay, P, h, bo = .012) => { const m = mtx(xoay), f = bat(P, h, bo), R = max(...P.map(p => hypot(...p))) + h; return tuy((x, y, z) => { x -= at[0]; y -= at[1]; z -= at[2]; return f(m[0] * x + m[3] * y + m[6] * z, m[1] * x + m[4] * y + m[7] * z, m[2] * x + m[5] * y + m[8] * z); }, at.map(v => v - R), at.map(v => v + R), 0); };

// ---- miếng dựng lưới thẳng (không qua khối mềm) cho gọn và sắc: ống đất và tấm cánh ----
const mauSo = c => { const n = parseInt(c.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const gan_ = m => { // cho mô hình nhận thêm lưới dựng thẳng; toạ độ tính trước khi phóng to
  m.rieng = []; m.k_ = 1; const cu = m.goi.bind(m);
  m.goi = (V, T, dem) => {
    m.rieng.forEach(({ kh, mau, v, t, o }, so) => {
      const K = m.k_, b0 = V.length, c = mauSo(m.mau[mau]), i1 = m.ix(kh), i2 = o.khop2 ? m.ix(o.khop2) : i1; // v: [điểm, hướng, tối thêm]
      for (const [p, n, them = 1] of v) { const q = p.map(a => a * K); let oc = 0; for (const [h, w] of [[.03, 1], [.07, .8], [.14, .6], [.25, .4]]) { const e = min(m.chung(...cong(q, n, h)), q[1] + n[1] * h + .01); oc += kep((h - e) / h, 0, 1) * w; } V.push([...q, ...n, ...c, max(.2, 1 - oc / 2.8) * them, o.bong ?? .42, o.sang || 0, i1, i2, o.khop2 ? kep(o.tron(...p), 0, 1) : 0, o.vet ?? 1]); }
      for (let [a, b, d] of t) { const A = v[a][0], N = tich(tru_(v[b][0], A), tru_(v[d][0], A)), M = cong(cong(v[a][1], v[b][1]), v[d][1]); if (hypot(...N) < 1e-9) continue; if (cham3(N, M) < 0) [b, d] = [d, b]; T.push(b0 + a, b0 + b, b0 + d); }
      dem.push(['r' + so + mau, t.length]);
    }); return cu(V, T, dem);
  };
};
// ống đất tròn đi qua các điểm; r: số hoặc mảng; kin: khép vòng; K: số cạnh; n: chia mỗi khúc
const ong = (m, kh, mau, P, r, o = {}) => {
  const K = o.K || 6, G = P.map((p, i) => [...p, Array.isArray(r) ? r[i] : r]); let Q = o.kin ? congQua([G[G.length - 1], ...G, G[0], G[1]], o.n || 1).slice(o.n || 1, -(o.n || 1) - 1) : o.thang ? G : congQua(G, o.n || 3); const L0 = Q.length;
  const C = Q.map(q => q.slice(0, 3)), t = C.map((_, i) => chuan(tru_(C[o.kin ? (i + 1) % L0 : min(L0 - 1, i + 1)], C[o.kin ? (i + L0 - 1) % L0 : max(0, i - 1)]))); let e = chuan(tich(t[0], abs(t[0][1]) < .8 ? [0, 1, 0] : [1, 0, 0]));
  const v = [], T = [], hang = (c, r, tt, lui, dx) => { for (let k = 0; k < K; k++) { const g = (k + .5) / K * 2 * PI, h = cong(e.map(a => a * cos(g)), tich(tt, e), sin(g)); v.push([cong(cong(c, tt, dx), h, r), chuan(cong(h, tt, lui))]); } };
  C.forEach((c, i) => { e = chuan(tru_(e, t[i].map(a => a * cham3(e, t[i])))); const r = Q[i][3]; if (!o.kin && !i) hang(c, r * .72, t[i], -.8, -r * .6); hang(c, r, t[i], 0, 0); if (!o.kin && i === L0 - 1) hang(c, r * .72, t[i], .8, r * .6); });
  const L = v.length / K; for (let i = 0; i < (o.kin ? L : L - 1); i++) for (let k = 0; k < K; k++) { const a = i * K + k, b = i * K + (k + 1) % K, c = (i + 1) % L * K + k, d = (i + 1) % L * K + (k + 1) % K; T.push([a, b, c], [b, d, c]); }
  if (!o.kin) { const a = v.length; v.push([cong(C[0], t[0], -Q[0][3]), t[0].map(x => -x)], [cong(C[L0 - 1], t[L0 - 1], Q[L0 - 1][3]), t[L0 - 1]]); for (let k = 0; k < K; k++) T.push([a, k, (k + 1) % K], [a + 1, (L - 1) * K + k, (L - 1) * K + (k + 1) % K]); }
  m.rieng.push({ kh, mau, v, t: T, o });
};
// bầu dục dựng thẳng, trục z cục bộ quay về hướng n (hoặc xoay); nua: chỉ lấy phần chỏm từ vĩ độ đó trở lên; truc: hướng của chỏm trên quả cầu trước khi kéo thành bầu dục
const bau = (m, kh, mau, at, [a, b, c], xoay, o = {}) => { const S = o.S || 14, H = o.H || 5, g0 = o.nua != null ? o.nua : -90, v = [], T = []; const them = (x, y, z) => { if (o.truc) [x, y, z] = xm([x, y, z], o.truc); v.push([cong(at, xm([x * a, y * b, z * c], xoay)), chuan(xm([x / a, y / b, z / c], xoay))]); };
  for (let i = 0; i < H; i++) { const e = (g0 + (90 - g0) * (o.nua != null ? i : i + .5) / H) * D; for (let k = 0; k < S; k++) { const g = k / S * 2 * PI; them(cos(g) * cos(e), sin(g) * cos(e), sin(e)); } } them(0, 0, 1); for (let i = 0; i < H - 1; i++) for (let k = 0; k < S; k++) { const p = i * S + k, q = i * S + (k + 1) % S; T.push([p, q, p + S], [q, q + S, p + S]); } for (let k = 0; k < S; k++) T.push([(H - 1) * S + k, (H - 1) * S + (k + 1) % S, H * S]); if (o.nua == null) { them(0, 0, -1); for (let k = 0; k < S; k++) T.push([k, (k + 1) % S, H * S + 1]); } m.rieng.push({ kh, mau, v, t: T, o: { vet: 0, bong: .8, ...o } }); };
// khối tiện dựng thẳng quanh trục n: viền [[bán kính, dọc trục]...] đi từ trong ra ngoài rồi vòng về, tròn tay chứ không tròn máy
const tienT = (m, kh, mau, at, n, P, o = {}) => { n = chuan(n); const S = o.S || 18, e = chuan(tich(abs(n[1]) < .8 ? [0, 1, 0] : [1, 0, 0], n)), h = tich(n, e), Q = o.n ? congQua(P, o.n) : P, v = [], T = [], L = Q.length; Q.forEach(([r, y], i) => { const a = Q[max(0, i - 1)], b = Q[min(L - 1, i + 1)], tr = b[0] - a[0], ty = b[1] - a[1]; for (let k = 0; k < S; k++) { const g = k / S * 2 * PI, d = cong(e.map(x => x * cos(g)), h, sin(g)), meo = 1 + (o.meo ?? .02) * sin(g * 3 + 1) * cos(g * 2 + at[0] * 9); v.push([cong(cong(at, d, r * meo), n, y), chuan(cong(d.map(x => x * -ty), n, tr))]); } });
  for (let i = 0; i < L - 1; i++) for (let k = 0; k < S; k++) { const a = i * S + k, b = i * S + (k + 1) % S; if (Q[i][0] > 1e-5) T.push([a, b, a + S]); if (Q[i + 1][0] > 1e-5) T.push([b, b + S, a + S]); } m.rieng.push({ kh, mau, v, t: T, o }); };
/* Cánh: gốc at, chỉ về phía u, mặt lưng hướng n. tren, duoi: mép trước và mép sau [[dọc, ngang]...] từ gốc tới chóp; gan: các đường gân [[dọc, ngang]...], mép trước luôn có gân to nhất
   vom: cong dọc cánh, khum: cong ngang. Gân là con đất vê nằm giữa tấm nên nổi ra cả hai mặt. f: lật sang bên kia */
const canh = (m, kh, at, u, n, tren, duoi, gan, { t = .013, vom = .05, khum = .5, r = .015, f = p => p, nu = 11, nv = 5 } = {}) => {
  u = chuan(u); n = chuan(tru_(n, u.map(v => v * cham3(n, u)))); const s = tich(u, n), A = congQua(tren, 8), B = congQua(duoi, 8), L = A[A.length - 1][0], h0 = (p, q) => vom * 4 * (p / L) * (1 - p / L) - khum * q * q, ra = (p, q, e = 0) => cong(cong(cong(at, u, p), s, q), n, h0(p, q) + e);
  const lay = (X, p) => { let i = 1; while (i < X.length - 1 && X[i][0] < p) i++; const [a, b] = [X[i - 1], X[i]], k = kep((p - a[0]) / (b[0] - a[0] || 1), 0, 1); return a[1] + (b[1] - a[1]) * k; };
  const day1 = p => t * (1 + .7 * (1 - em(0, .4, p / L))), v = [], T = [], w = nv * 2; // mỗi hàng: đi vòng quanh lát cắt, mặt lưng rồi mặt bụng
  for (let i = 0; i <= nu; i++) { const a = i / nu, p = L * (1 - (1 - a) ** 1.8), q1 = lay(A, p), q0 = lay(B, p), dy = day1(p) * (i === nu ? .5 : 1);
    for (let j = 0; j < w; j++) { const g = (j + .5) / w * 2 * PI, x = Math.sign(cos(g)) * abs(cos(g)) ** .8, y = Math.sign(sin(g)) * abs(sin(g)) ** .45, q = (q0 + q1) / 2 + (q1 - q0) / 2 * x, go = 1 + .15 * sin(p * 23 + q * 17) * sin(q * 29 - p * 9), mep = em(.8, 1, abs(x)); v.push([f(ra(p, q, y * dy * go)), f(chuan(cong(cong(cong(n.map(a => a * Math.sign(y) * (1 - mep * .75)), s, Math.sign(x) * mep * .8 + 2 * khum * q * Math.sign(y) * (1 - mep)), u, -vom * 4 / L * (1 - 2 * p / L) * Math.sign(y) * (1 - mep)), u, i === nu ? .8 : 0)))]); } }
  for (let i = 0; i < nu; i++) for (let j = 0; j < w; j++) { const a = i * w + j, b = i * w + (j + 1) % w; T.push([a, b, a + w], [b, b + w, a + w]); } for (let j = 1; j < w - 1; j++) T.push([nu * w, nu * w + j, nu * w + j + 1]);
  m.rieng.push({ kh, mau: 'canh', v, t: T, o: { bong: .55, sang: .07 } }); [tren.slice(0, -1).map(([p, q]) => [p, q - .008]), ...gan].forEach((g, i) => { const Q = congQua(g, i ? 2 : 3); ong(m, kh, 'gan', Q.map(([p, q]) => f(ra(p, q))), Q.map(([p], j) => day1(p) * 1.1 + r * (i ? .85 : 1.1) * (1.1 - .5 * j / (Q.length - 1))), { thang: 1, K: 6, vet: 0, bong: .5 }); });
};
const phong = (m, k) => { m.k_ = k; for (const q of m.mieng_) { const d = q.d, tr = q.tron; q.d = (x, y, z) => d(x / k, y / k, z / k) * k; q.lo = q.lo.map(v => v * k); q.hi = q.hi.map(v => v * k); if (tr) q.tron = (x, y, z) => tr(x / k, y / k, z / k); } for (const x of m.xuong_) x.at = x.at.map(v => +(v * k).toFixed(4)); for (const i in m.diem) { const v = m.diem[i]; m.diem[i] = Array.isArray(v) ? v.map(a => +(a * k).toFixed(3)) : +(v * k).toFixed(3); } }; // phóng to cả con
const haiBen = (ds, f) => ds.forEach(s => f(s, s > 0 ? 'T' : 'P', s > 0 ? p => p : guong, s > 0 ? p => p : lat));

// ---- loa: cốc đất trắng ngà, màng loa sẫm lõm, núm vàng; lung: nắp sẫm có chốt vàng ở đằng sau ----
const loa = (m, kh, at, n, R, mau, o = {}) => {
  const [a, b, c] = mau, P = ds => ds.map(([r, y]) => [r * R, y * R]);
  tienT(m, kh, a, at, n, P([[0, .1], [.62, .1], [.7, .34], [.8, .4], [.92, .36], [1, .24], [.99, -.02], [.88, -.24], [.62, -.46], [0, -.5]]), { S: 20, bong: .45 });
  tienT(m, kh, b, at, n, P([[0, .1], [.3, .12], [.58, .2], [.68, .3], [.73, .28], [.72, .1]]), { S: 18, vet: 0 });
  bau(m, kh, c, cong(at, n, .08 * R), [.34 * R, .34 * R, .3 * R], xoayTheo(n), { nua: 0, H: 4, S: 12, bong: .75, sang: .12 });
};
const vongQuanh = (than, c, [nx, ny, nz], n = 20) => { const N = chuan([nx, ny, nz]), e = chuan(tich(N, [0, 0, 1])), h = tich(N, e); return Array.from({ length: n }, (_, i) => { const g = i / n * 2 * PI; return cham(than, c, cong(e.map(v => v * cos(g)), h, sin(g)), .6).p; }); }; // vòng điểm ôm sát thân trong mặt phẳng qua c

// ===================== Ve Rè và Ve Sấm: s = 1 là Ve Sấm =====================
async function ve(id, s) {
  const m = new Mo(id, { mau: { xanh: '#869c62', dam: '#53633f', non: '#aabd72', bung: '#e6d597', vang: '#f3b52f', gan: '#c4902a', canh: '#f1f8dc', mat: '#f7745a', trong: '#46101a', trang: '#ffffff', nga: '#e3d8c4', rau: '#3a2830' }, o: .036, k: .03, non: .003, bong: .42, sai: .0032 }); gan_(m);
  const DC = [0, 1.1, .03], VAI = [.25, .74, .08], HONG = [.19, .38, .0], RC = [.09, .9, -.22], LO = [.6, 1.07, .17], ME = [.2, 1.12, .358], RL = s ? .215 : .18, Y0 = p => [0, p[1], p[2]];
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .42, 0]).khop('dau', 'than', [0, .84, .02]).khop('mat', 'dau', Y0(ME)).khop('nham', 'dau', Y0(ME)).khop('duoi', 'than', [0, .5, -.06]);
  for (const [h, f] of [['T', p => p], ['P', lat]]) { m.khop('tay' + h, 'than', f(VAI)).khop('chan' + h, 'goc', f(HONG)).khop('canh' + h, 'than', f(RC)); if (s) m.khop('canh' + h + '2', 'than', f([.1, .78, -.24])); m.khop('loa' + h, 'dau', f(LO)).khop('rau' + h, 'dau', f([.13, 1.42, .05])); if (s) m.khop('song' + h, 'loa' + h, f(LO)); }

  // ---- mình: ngực tròn, bụng thon nhọn chống ra sau ----
  const mem = { khop2: 'duoi', tron: (x, y, z) => em(.56, .3, y) }, TD = [[0, .86, 0], [0, .7, .005], [0, .52, -.02], [0, .34, -.09], [0, .19, -.22], [0, .085, -.39]], TR = s ? [.27, .335, .31, .25, .165, .05] : [.25, .305, .3, .25, .17, .05], than = day(TD, TR, { n: 5 });
  m.mieng('than', 'xanh', [than], { o: .05, sai: .006, ...mem });
  const phia = (x, y, z) => { const e = .42 - y; return -(z + .02 + max(0, e) * .95 - abs(x) * .85) * .75 + .06; }; // nửa trước và gầm bụng
  m.mieng('than', 'bung', [giao(day_(than, .018), (x, y, z) => max(phia(x, y, z), y - .8), .015)], { o: .038, sai: .0042, non: .002, ...mem });
  // đốt bụng: mấy con đất sẫm quấn quanh
  for (const [y, z, a] of [[.585, 0, 2], [.43, -.05, 18], [.28, -.13, 36]]) ong(m, 'than', 'dam', vongQuanh(than, [0, y, z], [0, cos(a * D), sin(a * D)]), .03, { kin: 1, K: 5, ...mem });
  // mảng lưng giữa hai gốc cánh, có hai nét vàng
  const lung = cau([0, .8, -.15], [.2, .15, .2]); bau(m, 'than', 'dam', [0, .8, -.15], [.2, .15, .2], [0, 180, 0], { nua: -10, S: 14, H: 5, bong: .42, vet: 1 });
  for (const k of [1, -1]) ong(m, 'than', 'vang', [[.03, .9], [.075, .84], [.045, .77], [.09, .7]].map(([x, y]) => cham(lung, [x * k, y, -.12], [0, .25, -1], .5).p), [.013, .021, .021, .013], { n: 2, K: 5, sang: .06 });

  // ---- tay, chân ----
  haiBen([1, -1], (k, h, f) => {
    m.mieng('tay' + h, 'dam', f([day([[.17, .75, .06], [.31, .72, .13], [.45, .63, .2], [.475, .5, .29]], [.075, .064, .058, .056], { n: 3 }), que([.47, .5, .3], [.415, .445, .37], .045, .022), que([.48, .5, .29], [.53, .43, .36], .045, .022)]), { o: .036, k: .03, sai: .0055, non: 0 });
    m.mieng('chan' + h, 'dam', f([day([[.13, .42, -.02], [.29, .37, .03], [.385, .27, .08], [.37, .11, .1]], [.09, .082, .068, .064], { n: 4 }), cau([.375, .055, .165], [.09, .062, .135]), khoet(hop([.37, -.1, .15], [.3, .1, .4], .005))]), { o: .04, k: .05, sai: .0055, non: 0 });
  });

  // ---- đầu bè ngang, chỏm xanh non trùm từ trán ra sau gáy ----
  const dau = sieu(DC, [.5, .36, .4], 2.35); 
  const chom = (x, z) => DC[1] + .235 - (z > 0 ? .045 : .045 + .145 * em(0, .25, -z)) * (1 - (x / .47) ** 2);
  m.mieng('dau', 'xanh', [giao(dau, (x, y, z) => (y - chom(x, z) - .04) * .8, .01)], { o: .054, sai: .005, non: .003 }); // phần nằm dưới chỏm thì cắt bỏ
  m.mieng('dau', 'non', [giao(day_(dau, .02), (x, y, z) => (chom(x, z) - .022 - y) * .8, .01)], { o: .046, sai: .006, non: 0 });
  ong(m, 'dau', 'non', Array.from({ length: 30 }, (_, i) => { const g = i / 30 * 2 * PI, h = [cos(g), 0, sin(g)]; let y = DC[1] + .15, q; for (let k = 0; k < 6; k++) { q = cham(dau, [0, y, DC[2]], h).p; y = chom(q[0], q[2]); } return q; }), .038, { kin: 1, K: 6 });
  for (const [x, y, r] of [[0, 1.335, .042], [.1, 1.39, .034], [-.1, 1.39, .034]]) { const q = cham(dau, [x, y, 0], [0, .12, 1]); bau(m, 'dau', 'vang', cong(q.p, q.n, .012), [r, r, .034], xoayTheo(q.n), { nua: -10, H: 3, S: 11, sang: .12 }); }
  // hai nét sẫm sau gáy cho lưng đầu khỏi trơn
  for (const k of [1, -1]) ong(m, 'dau', 'dam', [[.09, 1.38], [.17, 1.22], [.13, 1.04]].map(([x, y]) => { const q = cham(dau, [x * k, y, 0], [0, .1, -1]); return cong(q.p, q.n, .03); }), [.02, .032, .02], { n: 3, K: 5 });
  // miệng: khung loa rè, mấy ô vàng
  const mg = cham(dau, [0, .945, 0], [0, 0, 1]), xg = xoayTheo(chuan(cong(mg.n, [0, .3, .1]))), dat = (x, y, z) => cong(mg.p, xm([x, y, z], xg)), rm = s ? .16 : .12, cm = s ? .066 : .056;
  m.mieng('dau', 'rau', [s ? mang(dat(0, 0, .01), xg, [[-rm, cm], [rm, cm], [rm * .78, -cm], [-rm * .78, -cm]], .045, .016) : hop(dat(0, 0, .01), [rm, cm, .045], .02, { xoay: xg })], { o: .026, k: 0, non: 0, sai: .0025, vet: 0 });
  for (const i of s ? [-1.5, -.5, .5, 1.5] : [-1, 0, 1]) { const w = s ? .067 : .068; m.mieng('dau', 'vang', [s ? mang(dat(i * w * .96, 0, .055), xg, [[-.024, .04], [.024, .04], [.024 - i * .006, -.04], [-.024 - i * .006, -.04]], .016, .008) : hop(dat(i * w, 0, .055), [.025, .031, .016], .01, { xoay: xg })], { o: .017, k: 0, non: 0, sai: .0022, bong: .7, sang: .15, vet: 0 }); }

  // ---- mắt san hô lồi, lòng mắt sẫm ----
  haiBen([1, -1], (k, h, f, l) => {
    const p = l(cong(ME, [0, 0, -.015])), r = xoayTheo(chuan([.2 * k, .2, 1])), E = [.152, .16, .11], w = (u, v) => E[2] * sqrt(max(0, 1 - (u / E[0]) ** 2 - (v / E[1]) ** 2)), tren = (u, v, rr, mau, o) => { const z = w(u, v) + (o.e || 0), n = chuan([u / E[0] ** 2, v / E[1] ** 2, z / E[2] ** 2]); bau(m, 'mat', mau, cong(p, xm([u, v, z], r)), rr, xoayTheo(chuan(xm(n, r))), { nua: -25, bong: .9, ...o }); };
    bau(m, 'mat', 'mat', p, E, r, { nua: -20, S: 18, H: 6, bong: .9, sang: .08 });
    tren(-.034 * k, s ? -.03 : -.006, [.075, .086, .028], 'trong', { S: 16, H: 4 }); tren(-.034 * k - .028, s ? .008 : .036, [.031, .033, .017], 'trang', { sang: .3, e: .012, S: 9, H: 3 });
    if (s) { // mí xếch: nửa vỏ úp lên trên, mép dày, dốc vào giữa mặt
      const nk = [.44 * k, 1], c = .036, ln = hypot(...nk), hl = v => (v[0] * -nk[0] + v[1] * nk[1]) / ln, mm = mtx(r), cb = (x, y, z) => { x -= p[0]; y -= p[1]; z -= p[2]; return [mm[0] * x + mm[3] * y + mm[6] * z, mm[1] * x + mm[4] * y + mm[7] * z]; };
      m.mieng('mat', 'xanh', [giao(cau(p, E.map(v => v + .026), { xoay: r }), (x, y, z) => c - hl(cb(x, y, z)), .012)], { o: .034, non: .001, sai: .003 }); { const F = E.map(v => v + .03); ong(m, 'mat', 'rau', [-.165, -.09, 0, .08, .146].map(u => { const v = c * ln + .44 * u; return cong(p, xm([u * k, v, F[2] * sqrt(max(0, 1 - (u / F[0]) ** 2 - (v / F[1]) ** 2))], r)); }), [.024, .032, .034, .032, .024], { n: 2, K: 5, vet: 0 }); }
    }
    // mắt khép
    const mi = [.156, .112, .136]; bau(m, 'nham', 'xanh', p, mi, r, { nua: -25, S: 15, H: 5, bong: .42, vet: 1 });
    ong(m, 'nham', 'rau', [-1, -.5, 0, .5, 1].map(a => { const u = a * .122, v = -.03 - .034 * (1 - a * a); return cong(p, xm([u, v, mi[2] * sqrt(max(0, 1 - (u / mi[0]) ** 2 - (v / mi[1]) ** 2)) + .002], r)); }), [.013, .02, .023, .02, .013], { n: 2, K: 5, vet: 0 });
  });

  // ---- loa hai bên má, râu ----
  haiBen([1, -1], (k, h, f, l) => {
    const n = l(chuan([.5, .08, .82])), C = l(LO); ong(m, 'loa' + h, 'dam', [[.4, 1.07, 0], [.56, 1.07, .1]].map(l), [.1, .085], { thang: 1, K: 8 }); loa(m, 'loa' + h, C, n, RL, ['nga', 'dam', 'vang']);
    if (s) ong(m, 'rau' + h, 'vang', [[.13, 1.38, .06], [.28, 1.53, .04], [.21, 1.6, .035], [.42, 1.77, .0]].map(l), [.04, .04, .04, .028], { thang: 1, K: 7, bong: .6, sang: .18 });
    else ong(m, 'rau' + h, 'rau', [[.13, 1.38, .06], [.17, 1.5, .06], [.25, 1.59, .045], [.34, 1.62, .03]].map(l), [.034, .03, .029, .04], { K: 7 });
    if (s) { const e = chuan(tich([0, 1, 0], n)), R = RL * 1.42; ong(m, 'song' + h, 'vang', [-48, -24, 0, 24, 48].map(a => cong(cong(cong(C, e, k * R * cos(a * D)), [0, 1, 0], R * sin(a * D)), n, .03)), [.018, .027, .03, .027, .018], { n: 2, sang: .2 }); } // vệt tiếng rè lơ lửng cạnh loa
  });

  // ---- cánh ----
  haiBen([1, -1], (k, h, f, l) => {
    if (!s) canh(m, 'canh' + h, RC, [.44, -.74, -.36], [.3, .42, -.85], [[0, .05], [.2, .17], [.5, .24], [.78, .2], [.92, .08], [.96, -.05]], [[0, -.05], [.2, -.17], [.45, -.25], [.72, -.25], [.9, -.15], [.96, -.05]],
      [[[.05, 0], [.3, .02], [.58, -.01], [.84, -.07]], [[.3, .02], [.45, .09], [.64, .17]], [[.4, .015], [.55, -.09], [.68, -.2]], [[.14, 0], [.27, -.09], [.42, -.2]]], { vom: .06, khum: .55, f: l }); // xếp sau lưng, xoè nhẹ hai bên như tà áo
    else { // hai đôi giang chữ X, đôi trên to và nhọn hơn
      const tr = [[0, .05], [.25, .17], [.55, .2], [.8, .13], [1.02, -.02]], du = [[0, -.05], [.25, -.15], [.55, -.21], [.8, -.16], [1.02, -.02]], nho = X => X.map(([a, b]) => [a * .92, b * 1.05]);
      canh(m, 'canh' + h, RC, [.82, .52, -.3], [-.05, .45, -.9], tr, du, [[[.05, 0], [.4, -.01], [.82, -.03]], [[.36, 0], [.5, .07], [.64, .15]], [[.42, -.01], [.54, -.09], [.64, -.17]]], { vom: .05, khum: .4, f: l });
      canh(m, 'canh' + h + '2', [.1, .78, -.24], [.8, -.42, -.38], [.1, .5, -.85], nho(tr), nho(du), [[[.05, 0], [.37, -.01], [.75, -.03]], [[.35, 0], [.46, -.08], [.58, -.175]]], { vom: .05, khum: .4, f: l });
    }
  });
  if (s) { // tia chớp ép trước bụng và sau lưng
    const SET = [[.03, .19], [.11, .19], [.05, .04], [.125, .04], [-.035, -.21], [.0, -.045], [-.08, -.045]], a = cham(than, [0, .5, 0], [0, .12, 1]), o = { o: .022, k: 0, non: 0, sai: .0026, bong: .65, sang: .18, ...mem }; m.mieng('than', 'vang', [mang(cong(a.p, a.n, .012), xoayTheo(a.n), SET, .042, .014)], o);
    const b = cham(than, [0, .47, -.05], [0, .5, -1]); m.mieng('than', 'vang', [mang(cong(b.p, b.n, .016), xoayTheo(b.n), SET.map(([x, y]) => [x, y * .85]), .055, .014)], o);
  }
  m.diem = { cao: s ? 1.74 : 1.64, tam: [0, .74, 0], mieng: [0, .94, .47], tay: [.47, .46, .36], beo: .44 };
  if (s) phong(m, 1.08); await xuat(m);
}

// ===================== Ve Kẹo Kéo: ve hát dạo đứng trên thùng loa kéo =====================
async function keo(id) {
  const m = new Mo(id, { mau: { nau: '#a5934c', dam: '#5c5028', thung: '#51466a', thung2: '#332d42', hong: '#f573a9', xam: '#5b5469', lam: '#4bcbe0', vang: '#f9ca34', canh: '#dcf2ec', gan: '#6f9f95', mat: '#ee5238', do2: '#b32a20', trang: '#ffffff', mieng: '#4d1416', luoi: '#ee7f88', bac: '#b9c2c8', mic: '#e2e8ed', mic2: '#8a949b', rau: '#3a2830', banh: '#77708a' }, o: .036, k: .03, non: .003, bong: .42, sai: .0032 }); gan_(m);
  const TB = [0, .47, 0], H = [.58, .35, .31], DC = [0, 1.32, .02], ME = [.33, 1.35, .2], RC = [.14, 1.0, -.2], VAI = [.2, .96, .05], Y0 = p => [0, p[1], p[2]];
  m.khop('goc', null, [0, 0, 0]).khop('thung', 'goc', [0, .14, 0]).khop('than', 'thung', [0, .82, -.02]).khop('dau', 'than', [0, 1.05, 0]).khop('mat', 'dau', Y0(ME)).khop('nham', 'dau', Y0(ME)).khop('mom', 'dau', [0, 1.24, .36]);
  for (const [h, f] of [['T', p => p], ['P', lat]]) m.khop('tay' + h, 'than', f(VAI)).khop('chan' + h, 'goc', f([.43, .1, 0])).khop('canh' + h, 'than', f(RC)).khop('loa' + h, 'thung', f([.285, .42, 0])).khop('rau' + h, 'dau', f([.2, 1.64, .05])).khop('song' + h, 'thung', f([.76, 1.5, -.42]));

  // ---- thùng loa: hộp to, bốn loa viền hồng (hai trước, hai sau), màn xanh, thanh vàng ----
  m.mieng('thung', 'thung', [hop(TB, H, .09)], { o: .06, sai: .003, non: .005 });
  for (const z of [1, -1]) {
    haiBen([1, -1], (k, h) => { const at = [.285 * k, .42, H[2] * z], n = [0, 0, z], R = .235; ong(m, 'loa' + h, 'hong', Array.from({ length: 20 }, (_, i) => { const g = i / 20 * 2 * PI; return [at[0] + cos(g) * R, at[1] + sin(g) * R, at[2] + .01 * z]; }), .042, { kin: 1, K: 6, bong: .6, sang: .1 }); tienT(m, 'loa' + h, 'xam', at, n, [[0, -.035], [.09, -.03], [.17, .008], [.225, .022]], { S: 18, vet: 0 }); bau(m, 'loa' + h, 'lam', cong(at, n, -.02), [.088, .088, .07], xoayTheo(n), { nua: 0, H: 4, S: 13, sang: .15 }); });
    m.mieng('thung', 'lam', [hop([0, .735, H[2] * z], [.13, .042, .026], .016)], { o: .03, k: 0, non: 0, sai: .003, vet: 0, bong: .8, sang: .25 });
    for (const y of [.62, .2]) ong(m, 'thung', 'vang', [[-.05, y, (H[2] + .005) * z], [.05, y, (H[2] + .005) * z]], .026, { thang: 1, K: 7, sang: .12 });
  }
  // nốt nhạc dán hai bên hông thùng
  haiBen([1, -1], (k, h, f, l) => { const x = H[0] + .006, L = P => P.map(([a, b]) => l([x, .44 + b, a])); ong(m, 'thung', 'vang', L([[-.075, -.1], [-.075, .13], [.1, .17], [.1, -.06]]), .024, { thang: 1, K: 5 }); for (const [a, b] of [[-.115, -.11], [.06, -.07]]) bau(m, 'thung', 'vang', l([x, .44 + b, a]), [.052, .04, .032], [0, 90 * k, 0], { nua: 0, H: 3, S: 10 }); });
  // cần kéo bằng nhôm, bánh xe
  ong(m, 'thung', 'bac', [[.47, .74, -.23], [.47, 1.57, -.23], [.445, 1.67, -.23], [.36, 1.71, -.23], [-.36, 1.71, -.23], [-.445, 1.67, -.23], [-.47, 1.57, -.23], [-.47, .74, -.23]], .04, { thang: 1, K: 7, bong: .75, vet: .4 }); ong(m, 'thung', 'thung2', [[-.17, 1.71, -.23], [.17, 1.71, -.23]], .058, { thang: 1, K: 7 });
  haiBen([1, -1], (k, h, f, l) => { for (const z of [.18, -.18]) tienT(m, 'chan' + h, 'banh', l([.44, .1, z]), [k, 0, 0], [[0, .062], [.035, .062], [.06, .05], [.088, .05], [.1, .03], [.1, -.03], [.088, -.05], [0, -.05]], { S: 14, meo: .01 }); });

  // ---- mình ve: ngực và khúc bụng ngắn cắm xuống mặt thùng, hai bàn chân bám mép ----
  const than = day([[0, .76, -.05], [0, .9, -.045], [0, 1.08, -.02]], [.25, .25, .2], { n: 4 }); m.mieng('than', 'nau', [than], { o: .046, sai: .0044 });
  for (const y of [.88, .98]) ong(m, 'than', 'dam', vongQuanh(than, [0, y, -.04], [0, 1, .12], 18), .028, { kin: 1, K: 5 });
  haiBen([1, -1], (k, h, f, l) => { ong(m, 'than', 'dam', [[.1, .93, .1], [.17, .92, .2], [.17, .855, .235]].map(l), [.05, .05, .045], { n: 2, K: 7 }); bau(m, 'than', 'dam', l([.175, .835, .245]), [.065, .04, .08], [0, 0, 0], { S: 10, H: 4, bong: .42, vet: 1 }); });

  // ---- đầu tròn, ba sọc sẫm chạy từ trán ra sau gáy ----
  const dau = sieu(DC, [.4, .375, .37], 2.15); m.mieng('dau', 'nau', [dau], { o: .054, sai: .005, non: .003 });
  for (const k of [-1, 0, 1]) ong(m, 'dau', 'dam', [38, 62, 90, 120, 150, 176].map((g, i) => { const q = cham(dau, DC, [k * (.3 + .1 * sin(i / 5 * PI)), sin(g * D), cos(g * D)]); return cong(q.p, q.n, .008); }), [.02, .032, .034, .034, .032, .02], { n: 2, K: 5 });
  // miệng ngoác hát
  const hm = (x, y) => { const v = (y - 1.1) / .15, w = .185 * (v > 0 ? 1 : sqrt(max(.02, 1 - v * v * .82))); return max(abs(x) - w, abs(y - 1.1 - (x * x) * .5) - .135); }, mg = giao(day_(dau, .02), (x, y, z) => z < 0 ? .2 : hm(x, y), .03); mg.lo = [-.26, .92, .05]; mg.hi = [.26, 1.3, .45];
  m.mieng('mom', 'mieng', [mg], { o: .024, k: 0, non: 0, sai: .0026, vet: 0 });
  { const q = cham(dau, [0, 1.015, 0], [0, 0, 1]); bau(m, 'mom', 'luoi', cong(q.p, q.n, .012), [.105, .055, .035], xoayTheo(q.n), { nua: 0, H: 3, S: 12, bong: .6 }); }
  // mắt lồi đỏ bóng, nửa dưới sẫm, lông mày xếch
  haiBen([1, -1], (k, h, f, l) => {
    const p = l(ME), r = xoayTheo(chuan([.5 * k, .16, 1])), E = [.18, .195, .155], w = (u, v) => E[2] * sqrt(max(0, 1 - (u / E[0]) ** 2 - (v / E[1]) ** 2)), tren = (u, v, rr, mau, o) => { const z = w(u, v) + (o.e || 0), n = chuan([u / E[0] ** 2, v / E[1] ** 2, z / E[2] ** 2]); bau(m, 'mat', mau, cong(p, xm([u, v, z], r)), rr, xoayTheo(chuan(xm(n, r))), { nua: -25, bong: .95, ...o }); };
    bau(m, 'mat', 'mat', p, E, r, { nua: -35, S: 18, H: 7, bong: .95, sang: .08 }); bau(m, 'mat', 'do2', p, E.map(v => v + .006), r, { truc: xoayTheo(chuan([0, -.75, .66])), nua: 36, S: 18, H: 4, bong: .95 }); tren(-.045, .05, [.04, .044, .017], 'trang', { S: 11, H: 3, sang: .3, e: .004 });
    ong(m, 'dau', 'rau', [[-.13, .135], [-.02, .125], [.1, .07]].map(([u, v]) => cong(p, xm([-u * k, v, w(u, v) + .02], r))), [.03, .042, .034], { n: 2, K: 6, vet: 0 });
    const mi = [.186, .135, .182]; bau(m, 'nham', 'nau', p, mi, r, { nua: -35, S: 16, H: 6, bong: .42, vet: 1 }); ong(m, 'nham', 'rau', [-1, -.5, 0, .5, 1].map(a => { const u = a * .145, v = -.03 - .04 * (1 - a * a); return cong(p, xm([u, v, mi[2] * sqrt(max(0, 1 - (u / mi[0]) ** 2 - (v / mi[1]) ** 2)) + .002], r)); }), [.014, .022, .026, .022, .014], { n: 2, K: 5, vet: 0 });
    ong(m, 'rau' + h, 'rau', [[.2, 1.6, .04], [.24, 1.75, .05], [.32, 1.84, .05], [.43, 1.85, .04]].map(l), [.034, .03, .029, .04], { K: 7 });
  });

  // ---- tay trái cầm mic kề miệng, tay phải vịn mép thùng ----
  ong(m, 'tayT', 'dam', [[.13, .97, .02], [.38, .9, .12], [.58, .93, .24], [.58, 1.04, .36]], [.07, .062, .058, .062], { n: 4, K: 8 }); bau(m, 'tayT', 'dam', [.575, 1.055, .385], [.075, .072, .07], [0, 0, 0], { S: 12, H: 6, bong: .42, vet: 1 });
  ong(m, 'tayT', 'xam', [[.69, 1.08, .34], [.36, 1.02, .475]], [.034, .056], { thang: 1, K: 8 }); bau(m, 'tayT', 'mic', [.31, 1.01, .49], [.1, .1, .1], [0, 0, 0], { S: 14, H: 7, bong: .6, sang: .06 });
  for (const g of [38, -38]) ong(m, 'tayT', 'mic2', [-80, -40, 0, 40, 80].map(a => cong([.31, 1.01, .49], xm([sin(a * D) * .098, 0, cos(a * D) * .098], [-14, -14, g]))), .011, { n: 1, K: 4, vet: 0 });
  ong(m, 'tayP', 'dam', [[-.13, .97, .02], [-.36, .93, .1], [-.49, .93, .2], [-.45, .87, .29]], [.07, .062, .056, .054], { n: 4, K: 8 }); bau(m, 'tayP', 'dam', [-.445, .855, .295], [.075, .05, .07], [0, 0, 0], { S: 12, H: 5, bong: .42, vet: 1 });

  // ---- cánh to xoè sau cần kéo, nốt nhạc lơ lửng ----
  haiBen([1, -1], (k, h, f, l) => canh(m, 'canh' + h, RC, [.85, -.2, -.42], [.3, .4, -.88], [[0, .06], [.18, .16], [.42, .29], [.66, .3], [.85, .17], [.93, -.04]], [[0, -.06], [.2, -.16], [.45, -.29], [.7, -.32], [.88, -.2], [.93, -.04]],
    [[[.05, .01], [.35, .08], [.76, .13]], [[.05, 0], [.4, -.01], [.84, -.04]], [[.05, -.01], [.35, -.1], [.68, -.23]]], { vom: .07, khum: .4, f: l }));
  const nx = (h, ds, dau2) => { ong(m, 'song' + h, h === 'T' ? 'lam' : 'hong', ds, .022, { thang: 1, K: 6, sang: .2 }); for (const p of dau2) bau(m, 'song' + h, h === 'T' ? 'lam' : 'hong', p, [.05, .038, .038], [0, 0, 20], { S: 10, H: 5, sang: .2 }); };
  nx('T', [[.7, 1.42, -.42], [.7, 1.6, -.42], [.83, 1.64, -.42], [.83, 1.46, -.42]], [[.665, 1.41, -.42], [.795, 1.45, -.42]]); nx('P', [[-.72, 1.4, -.42], [-.72, 1.62, -.42], [-.82, 1.55, -.42]], [[-.755, 1.39, -.42]]); // lùi ra sau để nhìn ngang không che mắt
  m.diem = { cao: 1.86, tam: [0, .85, 0], mieng: [0, 1.1, .47], tay: [.31, 1.02, .58], beo: .58 }; await xuat(m);
}
if (lam('vere')) await ve('vere', 0);
if (lam('vere1')) await ve('vere1', 1);
if (lam('vere2')) await keo('vere2');
