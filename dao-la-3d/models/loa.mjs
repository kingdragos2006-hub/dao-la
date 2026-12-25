// ===== Loa Con và hai nhánh: loa (loa tròn có chân, đuôi phích cắm), loa1 (Loa Phường trên cột điện), loa2 (Loa Rao Đêm ngồi thúng bánh) =====
// Theo hình vẽ loa(a, s) trong gamenow/art2.js và loa(a) trong art3.js. Hình chỉ có mặt trước: củ loa sau lưng, lưng cột, lưng thúng là tự nghĩ.
// Mỗi cái loa là loa sắt nén: vành loe, lòng sâu, giữa lòng có ống loa nhỏ làm miệng. Loa gắn vào củ loa bằng một viên tròn nên xoay hướng nào cũng kín.
// Chạy: node models/loa.mjs [loa loa1 loa2]
import { Mo, xuat, cau, que, hop, tien, day, khoet, tuy, mtx, nhieu, congQua } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, acos, atan2, sqrt } = Math, D = PI / 180;

// ---- mấy phép dùng riêng ----
const kep = (v, a, b) => v < a ? a : v > b ? b : v, em = (a, b, v) => { v = kep((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
const cong = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); }, cham3 = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
const tich = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const xoayTheo = (n, z = 0) => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, z]; // quay trục Z cục bộ về hướng n
const xoayY = n => [acos(kep(n[1], -1, 1)) / D, atan2(n[0], n[2]) / D, 0]; // quay trục Y cục bộ về hướng n
const xm = (v, r) => { const m = mtx(r); return [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]]; };
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const lat = p => [-p[0], p[1], p[2]], huongLen = (g, y = 0) => chuan([sin(y * D) * cos(g * D), sin(g * D), cos(y * D) * cos(g * D)]); // hướng ngước lên g độ, quay sang y độ
const haiBen = f => [[1, 'T', p => p], [-1, 'P', lat]].forEach(a => f(...a));
const dat0 = Object.assign(hop([0, -.2, 0], [2, .2, 2], .01), { khoet: 1, k: .02 }); // mặt sân cắt phẳng dưới đế

// ---- thêm cho mô hình m mấy kiểu dựng lưới thẳng, gọn hơn khối mềm: tam (mặt cong bất kỳ), tienTam (mặt tiện), ong (con đất tròn), bau (bầu dục, chỏm) ----
function doNghe(m) {
  const viec = [], ma = [], cu = m.goi.bind(m), RIENG = /^(tay|phich|nham|chan|to$|set$|banh|trang)/, NHOM = t => RIENG.test(t) ? t : 'minh'; let nay = 'minh'; const cuaKhop = i => NHOM(m.xuong_[i].ten);
  // tối ở khe: mắt nhắm đang giấu và những phần còn đi chỗ khác thì không in vệt tối lên thân
  m.chung = (x, y, z) => { let d = 1e9; for (const q of [...m.mieng_, ...ma]) { const g = q.nhom_ || (q.nhom_ = cuaKhop(q.kh)); if (g !== nay && (g === 'nham' || g === 'phich' || /^tay/.test(g))) continue; const b = hypot(max(q.lo[0] - x, 0, x - q.hi[0]), max(q.lo[1] - y, 0, y - q.hi[1]), max(q.lo[2] - z, 0, z - q.hi[2])); if (b < d && b < .5) d = min(d, q.d(x, y, z)); } return d; };
  const nuongCu = m.nuong.bind(m); m.nuong = () => { m.mieng_.forEach(p => { const c = p.c; Object.defineProperty(p, 'c', { get() { nay = cuaKhop(p.kh); return c; } }); }); return nuongCu(); };
  const toi = (q, h) => { let oc = 0; for (const [d, w] of [[.03, 1], [.07, .8], [.14, .6], [.25, .4]]) { const z = min(m.chung(...cong(q, h, d)), q[1] + h[1] * d + .01); oc += kep((d - z) / d, 0, 1) * w; } return oc / 2.8; };
  const bong = (khop, ...ds) => ds.flat().forEach(p => ma.push({ ...p, kh: m.ix(khop) })); // khối chỉ để tính bóng tối ở khe, không ra lưới
  const uon = (o, kh) => o.khop2 ? [kh, m.ix(o.khop2)] : [kh, kh];
  const tam = (khop, mau, nu, nv, f, o = {}) => viec.push((V, T) => { // f(u, v) -> điểm; kin: u khép vòng; dao: lật mặt; non: độ gồ ghề
    const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), b0 = V.length, W = o.kin ? nu : nu + 1, e = .004, g = o.dao ? -1 : 1, K2 = uon(o, kh); nay = cuaKhop(kh);
    const N0 = (u, v) => { let a = cong(f(u + (o.kin ? e : min(e, 1 - u)), v), f(u - (o.kin ? e : min(e, u)), v), -1); if (hypot(...a) < 2e-4) { v += v > .5 ? -.03 : .03; a = cong(f(u + e, v), f(u - e, v), -1); } const b = cong(f(u, min(1, v + e)), f(u, max(0, v - e)), -1); return chuan(tich(a, b).map(t => t * g)); };
    const F = (u, v) => { const p = f(u, v), n = N0(u, v), h = (o.non ?? .006) * (nhieu(p[0] * 3.1, p[1] * 3.1 + 9, p[2] * 3.1) * .65 + nhieu(p[0] * 7.3, p[1] * 7.3, p[2] * 7.3 + 5) * .35); return [cong(p, n, -h), n]; };
    for (let j = 0; j <= nv; j++) for (let i = 0; i < W; i++) { const u = i / nu, v = j / nv, d = .02, [p, n0] = F(u, v), a = cong(F(o.kin ? u + d : min(1, u + d), v)[0], F(o.kin ? u - d : max(0, u - d), v)[0], -1), b = cong(F(u, min(1, v + d))[0], F(u, max(0, v - d))[0], -1); let n = chuan(tich(a, b).map(t => t * g)); if (hypot(...a) < .004 || !(cham3(n, n0) > .2)) n = n0; V.push([...p, ...n, ...c, max(o.ao || .15, 1 - toi(p, n)), o.bong ?? .4, o.sang || 0, ...K2, o.khop2 ? kep(o.tron(...p), 0, 1) : 0, o.vet ?? 1]); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = b0 + j * W + i, b = b0 + j * W + (i + 1) % W, d = a + W, e2 = b + W; g > 0 ? T.push(a, b, d, b, e2, d) : T.push(a, d, b, b, d, e2); }
  });
  // mặt tiện tròn quanh trục Y cục bộ, đường [[bán kính, y]...] đi từ dưới lên ở mặt ngoài; meo: vành hơi méo tay; dep: bóp theo z
  const tienTam = (khop, mau, pts, nu, nv, o = {}) => { const Q = o.thang ? pts : congQua(pts.map(p => [...p]), 8), L = [0]; for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); const at = o.at || [0, 0, 0], M = mtx(o.xoay || [0, 0, 0]), me = o.meo ?? .012; tam(khop, mau, nu, nv, (u, v) => { const l = v * L[L.length - 1]; let k = 1; while (k < L.length - 1 && L[k] < l) k++; const t = (l - L[k - 1]) / (L[k] - L[k - 1] || 1), a = u * 2 * PI, r = (Q[k - 1][0] + (Q[k][0] - Q[k - 1][0]) * t) * (1 + me * sin(a * 3 + 1) * cos(a * 2 + .6)), y = Q[k - 1][1] + (Q[k][1] - Q[k - 1][1]) * t, p = [sin(a) * r, y, cos(a) * r * (o.dep || 1)]; return [0, 1, 2].map(i => at[i] + M[i * 3] * p[0] + M[i * 3 + 1] * p[1] + M[i * 3 + 2] * p[2]); }, { kin: 1, ...o }); };
  // lưới rời: v [điểm, hướng], t [ba đỉnh], tự quay mặt ra theo hướng
  const roi = (khop, mau, v, t, o = {}) => viec.push((V, T) => { const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), b0 = V.length, K2 = uon(o, kh); nay = cuaKhop(kh); for (const [p, n] of v) V.push([...p, ...n, ...c, max(o.ao || .2, 1 - toi(p, n)), o.bong ?? .4, o.sang || 0, ...K2, o.khop2 ? kep(o.tron(...p), 0, 1) : 0, o.vet ?? 1]); for (let [a, b, d] of t) { const A = v[a][0], N = tich(cong(v[b][0], A, -1), cong(v[d][0], A, -1)); if (hypot(...N) < 1e-9) continue; if (cham3(N, cong(cong(v[a][1], v[b][1]), v[d][1])) < 0) [b, d] = [d, b]; T.push(b0 + a, b0 + b, b0 + d); } });
  // con đất tròn đi qua các điểm; r: số hoặc mảng; kin: khép vòng; K: số cạnh; n: chia mỗi khúc
  const ong = (khop, mau, P, r, o = {}) => {
    const K = o.K || 6, G = P.map((p, i) => [...p, Array.isArray(r) ? r[i] : r]), nn = o.n || 1, Q = o.kin ? (nn > 1 ? congQua([G[G.length - 1], ...G, G[0], G[1]], nn).slice(nn, -nn - 1) : G) : o.thang ? G : congQua(G, o.n || 3), L0 = Q.length;
    const C = Q.map(q => q.slice(0, 3)), t = C.map((_, i) => chuan(cong(C[o.kin ? (i + 1) % L0 : min(L0 - 1, i + 1)], C[o.kin ? (i + L0 - 1) % L0 : max(0, i - 1)], -1))); let e = chuan(tich(t[0], abs(t[0][1]) < .8 ? [0, 1, 0] : [1, 0, 0]));
    const v = [], T = [], hang = (c, r, tt, lui, dx) => { for (let k = 0; k < K; k++) { const g = (k + .5) / K * 2 * PI, h = cong(e.map(a => a * cos(g)), tich(tt, e), sin(g)); v.push([cong(cong(c, tt, dx), h, r), chuan(cong(h, tt, lui))]); } };
    C.forEach((c, i) => { e = chuan(cong(e, t[i], -cham3(e, t[i]))); const r = Q[i][3]; if (!o.kin && !i) hang(c, r * .72, t[i], -.8, -r * .6); hang(c, r, t[i], 0, 0); if (!o.kin && i === L0 - 1) hang(c, r * .72, t[i], .8, r * .6); });
    const L = v.length / K; for (let i = 0; i < (o.kin ? L : L - 1); i++) for (let k = 0; k < K; k++) { const a = i * K + k, b = i * K + (k + 1) % K, c = (i + 1) % L * K + k, d = (i + 1) % L * K + (k + 1) % K; T.push([a, b, c], [b, d, c]); }
    if (!o.kin) { const a = v.length; v.push([cong(C[0], t[0], -Q[0][3]), t[0].map(x => -x)], [cong(C[L0 - 1], t[L0 - 1], Q[L0 - 1][3]), t[L0 - 1]]); for (let k = 0; k < K; k++) T.push([a, k, (k + 1) % K], [a + 1, (L - 1) * K + k, (L - 1) * K + (k + 1) % K]); }
    roi(khop, mau, v, T, o);
  };
  // bầu dục, trục z cục bộ quay theo xoay; nua: chỉ lấy chỏm từ vĩ độ đó trở lên; truc: hướng của chỏm trước khi kéo thành bầu dục
  const bau = (khop, mau, at, [a, b, c], xoay, o = {}) => { const S = o.S || 14, H = o.H || 5, g0 = o.nua != null ? o.nua : -90, v = [], T = []; const them = (x, y, z) => { if (o.truc) [x, y, z] = xm([x, y, z], o.truc); v.push([cong(at, xm([x * a, y * b, z * c], xoay)), chuan(xm([x / a, y / b, z / c], xoay))]); };
    for (let i = 0; i < H; i++) { const e = (g0 + (90 - g0) * (o.nua != null ? i : i + .5) / H) * D; for (let k = 0; k < S; k++) { const g = k / S * 2 * PI; them(cos(g) * cos(e), sin(g) * cos(e), sin(e)); } } them(0, 0, 1); for (let i = 0; i < H - 1; i++) for (let k = 0; k < S; k++) { const p = i * S + k, q = i * S + (k + 1) % S; T.push([p, q, p + S], [q, q + S, p + S]); } for (let k = 0; k < S; k++) T.push([(H - 1) * S + k, (H - 1) * S + (k + 1) % S, H * S]); if (o.nua == null) { them(0, 0, -1); for (let k = 0; k < S; k++) T.push([k, (k + 1) % S, H * S + 1]); } roi(khop, mau, v, T, { vet: 0, ...o }); };
  m.goi = (V, T, dem) => { viec.forEach((f, i) => { const c = T.length; f(V, T); dem.push(['v' + i, (T.length - c) / 3]); });
    const k = m.phong; if (k) { for (const q of V) for (let i = 0; i < 3; i++) q[i] *= k; for (const x of m.xuong_) x.at = x.at.map(e => +(e * k).toFixed(4)); for (const i in m.diem) { const e = m.diem[i]; m.diem[i] = Array.isArray(e) ? e.map(a => +(a * k).toFixed(3)) : +(e * k).toFixed(3); } } // thu phóng cả con
    return cu(V, T, dem); };
  return { tam, tienTam, ong, bau, bong };
}

// ---- một cái loa sắt nén ---- C: tâm miệng loe, n: hướng loa, R: bán kính. Trả về F(u, v, w): toạ độ trong khung của loa (u ngang, v lên, w ra trước) và P: tâm viên tròn nối với củ loa
const NGOAI = [[.4, -.8], [.415, -.66], [.47, -.5], [.59, -.34], [.77, -.19], [.93, -.09]], VANH = [[.88, -.12], [.99, -.115], [1.05, -.05], [1.045, .02], [.98, .07], [.89, .06], [.81, .005], [.775, -.06], [.82, -.1]], LONG = [[0, -.6], [.1, -.595], [.2, -.55], [.3, -.44], [.4, -.32], [.52, -.21], [.67, -.11], [.82, -.03]];
function chuong(m, v, khop, { C, n, R, mau: [ngoai, vanh, long], S = 36, sl = S - 6, meo, nv = [7, 9, 8] }) {
  const xoay = xoayY(n), xz = xoayTheo(n), o = { at: C, xoay, meo }, k = P => P.map(([r, y]) => [r * R, y * R]);
  v.tienTam(khop, ngoai, k(NGOAI), S, nv[0], { ...o, bong: .45 }); v.tienTam(khop, vanh, k(VANH), S, nv[1], { ...o, bong: .5, non: .008 }); v.tienTam(khop, long, k(LONG), sl, nv[2], { ...o, dao: 1, bong: .3, non: .004, ao: .1 });
  v.bong(khop, tien(C, k([[0, -.8], ...NGOAI, ...VANH.slice(1, 7), ...LONG.slice(0, -1).reverse()]), .001, { xoay }));
  return { F: (a, b, c) => cong(C, xm([a, b, c], xz)), xz, n, P: cong(C, n, -.72 * R), R };
}
// củ loa sau lưng: viên tròn nối, thân củ, nắp sẫm. Gắn vào khớp thân, nằm dọc trục loa
function cuLoa(v, khop, L, [mau, mau2], { dai = .36, S = 22 } = {}) { const R = L.R, q = R * .43, o = { at: L.P, xoay: xoayY(L.n), meo: .01 };
  v.tienTam(khop, mau, [[.24 * R, -dai * .62], [q * .92, -dai * .5], [q * 1.02, -q * .35], [q * 1.02, 0], [q * .96, q * .24]], S, 6, { ...o, bong: .45 });
  v.tienTam(khop, mau2, [[0, -dai], [.17 * R, -dai], [.27 * R, -dai * .94], [.31 * R, -dai * .78], [.31 * R, -dai * .5], [.27 * R, -dai * .4]], S - 2, 7, { ...o, bong: .5 });
  v.bong(khop, que(L.P, cong(L.P, L.n, -dai * .75), q, .26 * R)); }
// ống loa nhỏ giữa lòng làm miệng: vành tròn dày, lỗ sâu
const mieng = (v, L, [x, y, w], [a, b], lo, sau, [vanh, trong], o = {}) => { const at = L.F(x, y, w), xoay = xoayY(L.n), dep = b / a, h = sau; // lo: bán kính lỗ
  const kh = o.khop || 'mom', S = o.S || 20; v.tienTam(kh, vanh, [[a * .5, -h], [a * .62, -h * .5], [a * .9, -.03], [a, .012], [a * .93, .042], [(a + lo) / 2, .05], [lo * 1.06, .02], [lo * .97, -.03], [lo * .9, -.075]], S, 9, { at, xoay, dep, meo: .01, non: .003, bong: .55, ao: .3, ...o }); v.tienTam(kh, trong, [[0, -(o.day || .062)], [lo * .5, -(o.day || .062) + .001], [lo * .97, -(o.day || .062) + .004]], S - 2, 2, { at, xoay, dep, dao: 1, meo: .01, non: 0, bong: .3, vet: 0, ao: .35 }); };

/* mắt trong lòng loa. p: tâm, r: góc xoay, E: ba bán kính, mau {trang, den, hoc, mi}, k: bên (1 trái, -1 phải), dx dy: con ngươi lệch, q: cỡ con ngươi
   mi: {len: mép mí cao bao nhiêu phần, doc: độ dốc (dương là thấp dần vào giữa mặt)} mí trên sụp */
function conMat(v, k, p, r, E, { trang = 'trang', den = 'muc', hoc = 'long2', mi = 'long', dx = 0, dy = 0, q = .6, lid, sang = .06, S = 20 }) {
  const w = (a, b, G = E) => G[2] * sqrt(max(0, 1 - (a / G[0]) ** 2 - (b / G[1]) ** 2)), tren = (a, b, rr, mau, o = {}) => { const z = w(a, b) + (o.e || 0), n = chuan([a / E[0] ** 2, b / E[1] ** 2, z / E[2] ** 2]); v.bau('mat', mau, cong(p, xm([a, b, z], r)), rr, xoayTheo(chuan(xm(n, r))), { nua: -25, bong: .95, H: 4, ...o }); };
  v.tienTam('dau', hoc, [[.015, -E[2] * 1.55], [E[0] * .3, -E[2] * 1.4], [E[0] * .6, -E[2] * 1.0], [E[0] * .98, -E[2] * .5], [E[0] * 1.15, -E[2] * .12], [E[0] * 1.08, E[2] * .16], [E[0] * .9, E[2] * .18]], S, 6, { at: p, xoay: xoayY(xm([0, 0, 1], r)), dep: E[1] / E[0], non: 0, meo: 0, bong: .35, ao: .22 }); // hốc mắt: chén đất sẫm mọc từ lòng loa
  v.bau('mat', trang, p, E, r, { nua: -14, S, H: 5, bong: .9, sang });
  const X = -k * dx; tren(X, dy, [E[0] * q, E[1] * q, E[2] * .3], den, { S: 16 }); tren(X - E[0] * q * .36, dy + E[1] * q * .42, [E[0] * q * .36, E[1] * q * .36, E[2] * .2], 'sang', { sang: .25, e: E[2] * .16, S: 9, H: 3 });
  if (lid) { const G = E.map(t => t * 1.09), a = lid.doc * k; v.bau('mat', mi, p, G, r, { truc: [-90, 0, 0], nua: 0, S: 1, H: 1, ...{}, ...(() => { const nz = a; return { truc: xoayTheo(chuan([-sin(nz * D), cos(nz * D), .05])), nua: asin(lid.len) / D, S: 20, H: 4 }; })(), bong: .4, vet: 1 });
    const n2 = [-sin(a * D), cos(a * D)], P = []; for (let i = -3; i <= 3; i++) { const t = i / 3 * .93, s = [cos(a * D), sin(a * D)], x = (s[0] * t + n2[0] * lid.len) * G[0], y = (s[1] * t + n2[1] * lid.len) * G[1]; P.push(cong(p, xm([x, y, w(x, y, G) + .004], r))); } v.ong('mat', 'muc', P, [.6, .9, 1, 1, 1, .9, .6].map(t => t * E[0] * .17), { n: 2, K: 5, vet: 0 }); }
  const N = [E[0] * 1.12, E[1] * 1.05, E[2] * 1.34]; v.bau('nham', mi, p, N, r, { nua: -14, S, H: 5, bong: .4, vet: 1 }); // mí khép
  v.ong('nham', 'muc', [-1, -.5, 0, .5, 1].map(t => { const a = t * N[0] * .78, b = -N[1] * (.12 + .26 * (1 - t * t)); return cong(p, xm([a, b, w(a, b, N) + .003], r)); }), [.55, .9, 1, .9, .55].map(t => t * E[0] * .17), { n: 2, K: 5, vet: 0 });
}
const khung = (m, { than, dau, mat, mom, tayT, tayP, chan, chaP = 'than' }) => m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', than).khop('dau', 'than', dau).khop('mat', 'dau', mat).khop('nham', 'dau', mat).khop('mom', 'dau', mom).khop('tayT', 'than', tayT).khop('tayP', chaP, tayP).khop('chanT', 'goc', chan).khop('chanP', 'goc', lat(chan));
const giua = p => [0, p[1], p[2]];

// ===================== Loa Con =====================
async function lamLoa() {
  const m = new Mo('loa', { mau: { non: '#8fa3b0', vanh: '#9db1bd', cu: '#647685', long2: '#3a4956', long: '#46586a', vang: '#f7c52e', day: '#2b3440', phich: '#d9cdb8', do: '#e4574c', hong: '#3a1a1c', trang: '#fffbe8', sang: '#ffffff', muc: '#1f1720', thep: '#6f7f8c' }, o: .03, k: .03, non: .005, bong: .4, sai: .0035 }), v = doNghe(m), { ong, bau } = v;
  const R = .56, n = huongLen(17), C = [0, .85, .19], P = cong(C, n, -.72 * R), xz = xoayTheo(n), F = (a, b, c) => cong(C, xm([a, b, c], xz));
  const EM = [.2, .1, -.085], MM = [0, -.185, -.07], TAY = [.15, .6, -.38], RA = F(0, .43, -.2);
  khung(m, { than: [0, .5, -.12], dau: P, mat: giua(F(...EM)), mom: F(...MM), tayT: TAY, tayP: RA, chaP: 'dau', chan: [.2, .4, -.08] });
  m.khop('phich', 'tayT', [.7, .72, -.3]);
  const L = chuong(m, v, 'dau', { C, n, R, mau: ['non', 'vanh', 'long'] }); cuLoa(v, 'than', L, ['cu', 'long2'], { dai: .4 });
  { const q = cong(P, n, -.4), sau = n.map(t => -t), e = p => cong(q, xm(p, xoayTheo(sau))); v.ong('than', 'thep', Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 2 * PI; return e([cos(a) * .118, sin(a) * .118, -.012]); }), .026, { kin: 1, K: 5 }); bau('than', 'do', e([0, 0, -.012]), [.085, .085, .06], xoayTheo(sau), { nua: -10, S: 16, H: 5, bong: .6 }); } // nút đỏ ở đít củ loa
  // bốn con ốc ép trên vành, hai dải vàng ôm hai bên mép vành (vạch sóng tiếng của hình vẽ)
  for (const a of [40, 140, 220, 320]) bau('dau', 'long2', F(cos(a * D) * R * .925, sin(a * D) * R * .925, R * .066), [.042, .042, .024], xz, { nua: -10, S: 10, H: 3 });
  haiBen(k => ong('dau', 'vang', [-30, -18, -6, 6, 18, 30].map(a => F(k * cos(a * D) * R * 1.05, sin(a * D) * R * 1.05, -R * .055)), [.026, .04, .046, .046, .04, .026], { K: 6, n: 2, bong: .55 }));
  // mắt, miệng
  haiBen(k => conMat(v, k, F(k * EM[0], EM[1], EM[2]), xoayTheo(chuan(cong(n, [k * .1, .05, 0]))), [.142, .148, .115], { dx: .03, dy: -.008, q: .62, mi: 'cu' }));
  mieng(v, L, MM, [.152, .138], .078, .17, ['vanh', 'hong']);
  // đuôi dây điện: từ củ loa vòng xuống rồi vểnh lên, đầu dây là phích cắm hai chấu
  const Q = [[.1, .6, -.4], [.3, .46, -.45], [.52, .39, -.4], [.67, .48, -.34], [.7, .63, -.31], [.7, .74, -.3]], tr = { khop2: 'phich', tron: (x, y) => em(.5, .72, y) * em(.5, .66, x) };
  ong('tayT', 'day', Q, .052, { n: 4, K: 7, ...tr }); v.bong('tayT', day(Q, .05, { n: 2 }));
  m.mieng('phich', 'phich', [hop([.7, .885, -.3], [.13, .105, .085], .05), que([.7, .78, -.3], [.7, .82, -.3], .075, .1)], { o: .03, k: .05, sai: .003 });
  for (const s of [1, -1]) ong('phich', 'thep', [[.7 + s * .062, .94, -.3], [.7 + s * .062, 1.12, -.3]], .03, { thang: 1, K: 7, bong: .7, vet: 0 });
  ong('phich', 'day', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const a = i / 10 * 2 * PI; return [.7 + cos(a) * .092, .775, -.3 + sin(a) * .092]; }), .026, { kin: 1, K: 5 });
  // cần ăng ten trên gáy, đầu bi đỏ
  { const Q = []; for (let i = 0; i <= 12; i++) { const a = (-12 + 204 * i / 12) * D, q = i === 0 || i === 12 ? .3 : i === 1 || i === 11 ? .39 : .425; Q.push(F(cos(a) * q, sin(a) * q, -.2)); } ong('dau', 'cu', Q, Q.map((_, i) => i % 12 ? .05 : .06), { K: 8, n: 2, bong: .5 }); haiBen(k => bau('dau', 'long2', F(k * .435, .03, -.2), [.06, .06, .05], xoayTheo(xm([k, 0, 0], xz)), { S: 12, H: 4 })); } // quai sắt vòng qua gáy, hai đầu bắt ốc vào vành
  const up = chuan([0, 1, -.12]); bau('dau', 'cu', RA, [.12, .1, .075], xoayTheo(up), { S: 16, H: 6, bong: .4, vet: 1 }); v.bong('dau', cau(RA, .1));
  ong('tayP', 'cu', [cong(RA, up, .0), cong(RA, up, .12), cong(RA, up, .3)], [.062, .05, .044], { K: 8, n: 2, bong: .5 }); bau('tayP', 'long2', cong(RA, up, .085), [.078, .078, .04], xoayTheo(up), { S: 12, H: 4 }); bau('tayP', 'do', cong(RA, up, .345), [.085, .085, .08], xoayTheo(up), { S: 20, H: 8, bong: .8, sang: .12 });
  // chân ngắn, ủng sẫm mũi tròn
  haiBen((k, h) => { const x = k * .21, z = -.04; ong('chan' + h, 'cu', [[k * .09, .6, -.19], [k * .17, .44, -.1], [x, .28, z], [x, .1, z]], .08, { K: 9, n: 2 }); v.bong('chan' + h, que([x, .1, z], [x, .4, z], .075));
    m.mieng('chan' + h, 'long2', [que([x, .095, z - .02], [x + k * .045, .085, z + .15], .125, .118), dat0], { o: .032, k: .04, sai: .004 }); ong('chan' + h, 'long2', Array.from({ length: 10 }, (_, i) => { const a = i / 10 * 2 * PI; return [x + cos(a) * .092, .215, z - .015 + sin(a) * .092]; }), .03, { kin: 1, K: 5 }); });
  m.diem = { cao: 1.6, tam: [0, .78, 0], mieng: F(MM[0], MM[1], .05).map(t => +t.toFixed(3)), tay: [.7, 1.12, -.3], beo: .52 };
  return xuat(m);
}

// ===================== Loa Phường =====================
async function lamPhuong() {
  const m = new Mo('loa1', { mau: { non: '#8fa3b0', vanh: '#9db1bd', cu: '#647685', long2: '#3a4956', long: '#46586a', vang: '#f7c52e', day: '#2b3440', cot: '#c9c2b2', cot2: '#958d7c', go: '#8a5f38', go2: '#5f3f22', su: '#efeade', giay: '#fff6df', do: '#c8362c', hong: '#3a1a1c', trang: '#ffe58a', sang: '#ffffff', muc: '#1f1720', roi: '#7c8c99' }, o: .034, k: .03, non: .006, bong: .4, sai: .0038 }), v = doNghe(m), { ong, bau, tienTam, tam } = v;
  const R = .49, n = huongLen(13), C = [0, 1.0, .24], P = cong(C, n, -.72 * R), xz = xoayTheo(n), F = (a, b, c) => cong(C, xm([a, b, c], xz)), CZ = -.24;
  const EM = [.168, .088, -.07], MM = [0, -.155, -.045], VAI = [.2, .97, -.2], RB = .335, nb = huongLen(14, 80), CB = [.655, 1.07, -.1];
  khung(m, { than: [0, .16, CZ], dau: P, mat: giua(F(...EM)), mom: F(...MM), tayT: VAI, tayP: lat(VAI), chan: [.26, .1, -.12] });
  m.khop('to', 'chanT', [.35, .08, .16]).khop('set', 'chanP', [-.34, .1, .06]);
  // cột bê tông, hai đai nổi, sau lưng có hộp điện
  tienTam('than', 'cot', [[.0, .02], [.2, .03], [.185, .3], [.165, .8], [.14, 1.4], [.128, 1.78], [.1, 1.85], [.0, 1.865]], 20, 12, { at: [0, 0, CZ], non: .012, bong: .2 }); v.bong('than', tien([0, 0, CZ], [[0, 0], [.19, .03], [.16, .8], [.125, 1.78], [0, 1.84]], .01));
  for (const [y, q] of [[.3, .19], [.54, .182]]) tienTam('than', 'cot2', [[q - .02, y - .035], [q + .012, y - .025], [q + .014, y + .025], [q - .02, y + .035]], 20, 3, { at: [0, 0, CZ], bong: .2 });
  m.mieng('than', 'cu', [hop([0, 1.32, CZ - .155], [.105, .12, .06], .035)], { o: .04, sai: .005, non: .004 }); // hộp điện, dây hai bên cắm vào
  { const S = [[.02, .075], [-.035, -.012], [.028, .002], [-.018, -.08]]; ong('than', 'vang', S.map(([x, y]) => [x, 1.32 + y, CZ - .22]), [.012, .021, .021, .009], { thang: 1, K: 5, bong: .6 }); }
  // xà gỗ ngang, bốn quả sứ, dây điện võng qua đầu cột rồi vòng ra sau
  m.mieng('than', 'go', [hop([0, 1.62, CZ], [.7, .075, .09], .035)], { o: .06, sai: .008, non: .009, bong: .25 }); for (const k of [1, -1]) tienTam('than', 'go2', [[.0, -.018], [.05, -.018], [.066, -.004], [.05, .012], [.0, .014]], 12, 5, { at: [k * .69, 1.62, CZ], xoay: [0, 0, -k * 90], bong: .25 });
  for (const k of [1, -1]) ong('than', 'day', [[-.165, -.105, 0], [-.145, -.092, .085], [-.09, -.055, .135], [0, 0, .16], [.09, .055, .135], [.145, .092, .085], [.165, .105, 0], [.145, .092, -.085], [.09, .055, -.135], [0, 0, -.16], [-.09, -.055, -.135], [-.145, -.092, -.085]].map(([x, y, z]) => [x * k, 1.62 + y, CZ + z * (k > 0 ? 1 : 1.12)]), .022, { kin: 1, K: 5 }); // dây buộc chéo xà vào cột
  const SU = [.57, .3]; haiBen((k, h) => { for (const x of SU) tienTam('than', 'su', [[.035, -.05], [.036, .0], [.075, .02], [.078, .05], [.045, .075], [.07, .1], [.066, .135], [.0, .165]], 11, 8, { at: [k * x, 1.7, CZ], bong: .85, vet: .3, non: .002 });
    ong('than', 'day', [[k * .3, 1.79, CZ + .065], [k * .16, 1.86, CZ + .05], [0, 1.9, CZ + .03]], .022, { n: 4, K: 5 }); ong('than', 'day', [[k * .3, 1.79, CZ + .062], [k * .43, 1.76, CZ + .075], [k * .57, 1.79, CZ + .062], [k * .7, 1.74, CZ + .02], [k * .74, 1.6, CZ - .1], [k * .62, 1.46, CZ - .18], [k * .3, 1.34, CZ - .2], [k * .07, 1.33, CZ - .16]], .022, { n: 3, K: 5 }); });
  // loa giữa là mặt
  const L = chuong(m, v, 'dau', { C, n, R, mau: ['non', 'vanh', 'long'], S: 34, sl: 28, nv: [6, 8, 6] }); cuLoa(v, 'than', L, ['cu', 'long2'], { dai: .22, S: 18 });
  haiBen(k => conMat(v, k, F(k * EM[0], EM[1], EM[2]), xoayTheo(chuan(cong(n, [k * .1, .06, 0]))), [.122, .118, .1], { dx: .02, dy: -.016, q: .58, mi: 'long2', lid: { len: .34, doc: 27 }, sang: .1, S: 16 }));
  { // miệng quát: ống loa bầu ngang, cửa miệng nửa vầng trăng
    const at = F(...MM), loc = (a, b, c) => cong(at, xm([a, b, c], xz)), M = mtx(xz), vao = (x, y, z) => { x -= at[0]; y -= at[1]; z -= at[2]; return [M[0] * x + M[3] * y + M[6] * z, M[1] * x + M[4] * y + M[7] * z, M[2] * x + M[5] * y + M[8] * z]; };
    const lo = (e, sau) => tuy((x, y, z) => { const [a, b, c] = vao(x, y, z), q = (hypot(a / (.118 + e), (b - .035) / (.115 + e)) - 1) * (.115 + e), t = b - .035 - e; return max(q, t, -c - sau, c - .3); }, at.map(t => t - .3), at.map(t => t + .3), .015);
    m.mieng('mom', 'vanh', [cau(at, [.185, .14, .085], { xoay: xz }), que(loc(0, 0, -.02), loc(0, .03, -.2), .12, .08), khoet(lo(0, .05))], { o: .024, k: .05, sai: .0034, non: .002, bong: .55 });
    m.mieng('mom', 'hong', [tuy((x, y, z) => { const [a, b, c] = vao(x, y, z); return max((hypot(a / .135, (b - .035) / .132) - 1) * .13, b - .05, abs(c - .0) - .024 + (b + .02) * .1); }, at.map(t => t - .2), at.map(t => t + .2))], { o: .022, k: 0, non: 0, vet: 0, bong: .3, sai: .003 });
  }
  // hai loa hai bên, xoay được quanh vai; giữa lòng là nút vàng
  haiBen((k, h, f) => { const nk = f(nb), c = f(CB), B = chuong(m, v, 'tay' + h, { C: c, n: nk, R: RB, mau: ['non', 'long2', 'long'], S: 24, sl: 20, nv: [6, 7, 6] }); tienTam('tay' + h, 'vang', [[.045, -.2], [.05, -.1], [.066, -.03], [.052, .025], [.0, .045]], 14, 6, { at: cong(c, nk, -.02), xoay: xoayY(nk), non: 0, bong: .7, sang: .08, vet: 0 });
    ong('tay' + h, 'cu', [cong(f(VAI), nk, -.02), cong(B.P, nk, .03)], [.12, .125], { thang: 1, K: 12, bong: .45 }); v.bong('tay' + h, que(f(VAI), B.P, .12)); });
  // cuộn dây rối quấn quanh cột
  for (const [y, ng, q, r, lech] of [[.68, .05, .215, .032, 0], [.63, -.07, .225, .034, 1.2], [.73, .08, .21, .028, 2.4], [.66, .02, .24, .026, 4]]) ong('than', 'roi', Array.from({ length: 16 }, (_, i) => { const a = i / 16 * 2 * PI; return [sin(a) * q * 1.02, y + sin(a + lech) * ng + .014 * sin(a * 3 + lech), CZ + cos(a) * q]; }), r, { kin: 1, K: 5, n: 1, bong: .5 });
  ong('than', 'roi', [[.12, .66, CZ + .2], [.2, .5, CZ + .2], [.27, .46, CZ + .1], [.25, .58, CZ - .02], [.2, .66, CZ - .05]], .027, { n: 4, K: 5 });
  // hai ụ bê tông hai bên gốc cột làm bàn chân
  haiBen((k, h) => { m.mieng('chan' + h, 'cot2', [que([k * .2, .13, CZ + .06], [k * .25, .1, .02], .17, .15), que([k * .24, .08, CZ + .12], [k * .37, .085, .09], .13, .125), dat0], { o: .046, k: .08, sai: .006, non: .012, bong: .2 }); });
  // tờ thông báo dán tựa vào ụ bên trái, chỉ có vạch mực
  { const g = [-20, 14, 5], at = [.36, .275, .172], RO = .17, CA = .195, cong_ = (a, b) => -.05 * (a / RO) ** 2 - .035 * max(0, b / CA) ** 2, tr = (a, b, c) => cong(at, xm([a, b, c + cong_(a, b)], g)), to = d => (u, w) => { const a = u * 2 - 1, b = w * 2 - 1, k = d * .024 * sqrt(max(0, 1 - max(abs(a), abs(b)) ** 6)); return tr(a * RO * (1 - .08 * b * b), b * CA * (1 - .06 * a * a), k); };
    tam('to', 'giay', 9, 9, to(1), { non: .002, bong: .25 }); tam('to', 'giay', 9, 9, to(-1), { non: .002, bong: .25, dao: 1 }); v.bong('to', cau(at, [.15, .17, .03], { xoay: g }));
    for (const [b, a1, a2] of [[.085, -.1, .1], [-.005, -.1, .1], [-.095, -.1, .04]]) ong('to', 'do', [0, 1, 2, 3].map(i => tr(a1 + (a2 - a1) * i / 3, b, .022)), .021, { K: 5, n: 1, bong: .3 }); bau('to', 'vang', tr(0, .155, .022), [.03, .03, .022], g, { S: 10, H: 3 }); }
  // tia sét cắm trên ụ bên phải
  { const S = [[.0, .2], [.13, .2], [.055, .045], [.13, .045], [-.075, -.22], [-.02, -.03], [-.1, -.03]], at = [-.37, .37, .07], g = [-8, -16, 8], M = mtx(g), k = 1.05; m.mieng('set', 'vang', [tuy((x, y, z) => { x -= at[0]; y -= at[1]; z -= at[2]; const X = (M[0] * x + M[3] * y + M[6] * z) / k, Y = (M[1] * x + M[4] * y + M[7] * z) / k, Z = M[2] * x + M[5] * y + M[8] * z; let d = 1e9, s = 1; for (let i = 0, j = S.length - 1; i < S.length; j = i++) { const [ax, ay] = S[i], ex = S[j][0] - ax, ey = S[j][1] - ay, wx = X - ax, wy = Y - ay, t = kep((wx * ex + wy * ey) / (ex * ex + ey * ey), 0, 1), qx = wx - ex * t, qy = wy - ey * t; d = min(d, qx * qx + qy * qy); const c1 = Y >= ay, c2 = Y < S[j][1], c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s; } const a = s * sqrt(d) * k + .004, b = abs(Z) - .024; return min(max(a, b), 0) + hypot(max(a, 0), max(b, 0)) - .02; }, at.map(t => t - .3), at.map(t => t + .3))], { o: .026, k: 0, non: .003, sai: .003, bong: .6, sang: .12 }); }
  m.diem = { cao: 1.88, tam: [0, .92, 0], mieng: F(MM[0], MM[1], .05).map(t => +t.toFixed(3)), tay: [.7, 1.08, -.09], beo: .56 };
  return xuat(m);
}

// ===================== Loa Rao Đêm =====================
async function lamDem() {
  const m = new Mo('loa2', { mau: { non: '#566a93', vanh: '#7f97c4', cu: '#455680', tay: '#465a8a', long2: '#33425e', long: '#465880', vang: '#f7c52e', thung: '#cfa25a', thung2: '#8a6126', vai: '#f6f1e4', vai2: '#d6cdb6', banh: '#7aa84e', banh2: '#4e7a30', la: '#e8c98a', la2: '#a87f3a', la3: '#b98f48', do: '#d5402b', nau: '#5d4536', nau2: '#46342a', hong: '#12182a', trang: '#ffe9a6', sang: '#ffffff', muc: '#1b1622', trangxanh: '#46618c', trangvang: '#fbe6a0' }, o: .034, k: .03, non: .006, bong: .4, sai: .0038 }), v = doNghe(m), { ong, bau, tienTam, tam } = v;
  const R = .43, n = huongLen(17), C = [0, 1.29, .23], P = cong(C, n, -.72 * R), xz = xoayTheo(n), F = (a, b, c) => cong(C, xm([a, b, c], xz));
  const EM = [.142, .07, -.06], MM = [0, -.145, -.045], VAI = [.57, .54, .08], NO = [0, 1.63, -.05], gn = [-17, 0, 0], N_ = (a, b, c) => cong(NO, xm([a, b, c], gn)), BR = .57;
  khung(m, { than: [0, .2, 0], dau: P, mat: giua(F(...EM)), mom: F(...MM), tayT: VAI, tayP: lat(VAI), chan: [.27, .18, .06] });
  m.khop('non', 'dau', NO).khop('trang', 'non', N_(.5, .04, -.12)).khop('banhT', 'than', [.44, .74, .2]).khop('banhP', 'than', [-.44, .74, .2]).khop('banhS', 'than', [.06, .74, -.42]);
  // thúng tre: lòng phồng, nan ngang nan dọc
  const TH = [[.0, .1], [.24, .1], [.37, .13], [.51, .26], [.595, .42], [.625, .6], [.6, .72]]; tienTam('than', 'thung', TH, 28, 7, { non: .01, bong: .3 }); v.bong('than', tien([0, 0, 0], [...TH, [0, .72]], .001));
  const Q = congQua(TH, 8), rad = y => { let k = 1; while (k < Q.length - 1 && Q[k][1] < y) k++; const t = kep((y - Q[k - 1][1]) / (Q[k][1] - Q[k - 1][1] || 1), 0, 1); return Q[k - 1][0] + (Q[k][0] - Q[k - 1][0]) * t; };
  for (const y of [.21, .34, .48]) ong('than', 'thung2', Array.from({ length: 24 }, (_, i) => { const a = i / 24 * 2 * PI, q = rad(y) + .004 + .008 * cos(a * 7); return [sin(a) * q, y, cos(a) * q]; }), .022, { kin: 1, K: 4, bong: .3 });
  for (let i = 0; i < 12; i++) { const a = (i + .5) / 12 * 2 * PI; ong('than', 'thung2', [.13, .21, .34, .48, .61].map((y, j) => { const q = j ? rad(y) + .006 + (j % 2 ^ i % 2 ? .012 : -.004) : .32; return [sin(a) * q, y, cos(a) * q]; }), .021, { thang: 1, K: 4, bong: .3 }); }
  // khăn vải trắng phủ kín bánh, mép lượn sóng, dưới khăn gồ lên mấy cái bánh
  const CU = [[.38, -.24, .18], [-.38, -.22, .18], [-.3, .4, .06], [.3, .4, .06]], VA = congQua([[0, .82], [.2, .825], [.4, .82], [.56, .8], [.645, .745], [.665, .68], [.655, .615]], 8), vai = (u, w) => { const a = u * 2 * PI, l = w * (VA.length - 1), i = min(VA.length - 2, l | 0), t = l - i, q0 = VA[i][0] + (VA[i + 1][0] - VA[i][0]) * t, y0 = VA[i][1] + (VA[i + 1][1] - VA[i][1]) * t, s = em(.6, 1, w), q = q0 + .014 * s * cos(a * 11 + .5), x = sin(a) * q, z = cos(a) * q; let y = y0 - s * .06 * (.5 + .5 * cos(a * 11)); for (const [cx, cz, h] of CU) y += h * .42 * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / .03) * (1 - s); return [x, y, z]; };
  tam('than', 'vai', 55, 7, (u, w) => vai(u, 1 - w), { kin: 1, non: .008, bong: .2 }); v.bong('than', tien([0, 0, 0], [[0, .62], [.64, .62], [.645, .745], [.56, .8], [.4, .82], [0, .82]], .005)); ong('than', 'vai2', Array.from({ length: 55 }, (_, i) => vai(i / 55, .985)), .026, { kin: 1, K: 4, bong: .2 });
  // bánh khúc xanh trên mặt khăn: hai cái trước, một cái sau gáy
  for (const [t, p, r] of [['banhT', [.45, .89, .2], .145], ['banhP', [-.45, .89, .2], .145], ['banhS', [.04, .88, -.46], .135]]) { tienTam(t, 'banh', [[0, -.8], [.6, -.75], [.98, -.2], [.9, .35], [.55, .72], [0, .84]].map(q => q.map(e => e * r)), 15, 7, { at: p, meo: .03, non: .009, bong: .6 }); v.bong(t, cau(p, r * .9)); for (const [a, b] of [[-.5, .55], [.25, .72], [.75, .3], [.1, -.4]]) { const d = chuan([a, .55, b]); bau(t, 'vai', cong(p, d, r * .8), [.026, .017, .016], xoayTheo(d, a * 90), { S: 7, H: 2, nua: -10, bong: .5 }); } }
  // cổ, loa làm mặt, củ loa sau gáy
  tienTam('than', 'cu', [[.2, .76], [.15, .88], [.14, 1.0], [.13, 1.13]], 16, 4, { at: [0, 0, P[2] + .03], bong: .45 }); v.bong('than', que([0, .8, P[2] + .03], [0, 1.05, P[2] + .03], .13));
  const L = chuong(m, v, 'dau', { C, n, R, mau: ['non', 'vanh', 'long'], S: 30, sl: 26, nv: [6, 8, 7] }); cuLoa(v, 'than', L, ['cu', 'long2'], { dai: .3, S: 18 });
  haiBen(k => conMat(v, k, F(k * EM[0], EM[1], EM[2]), xoayTheo(chuan(cong(n, [k * .1, .04, 0]))), [.107, .107, .09], { dx: .012, dy: -.02, q: .56, mi: 'non', lid: { len: .3, doc: -9 }, sang: .14, S: 16 }));
  mieng(v, L, MM, [.112, .118], .068, .12, ['vang', 'hong'], { S: 18, day: .044 });
  // nón lá hất ra sau, có gân lá, lòng nón sẫm
  const NH = .34, NC = t => [BR * (1 - t), NH * t ** 1.06]; tienTam('non', 'la', [[BR, 0], [BR * .8, NH * .18], [BR * .55, NH * .42], [BR * .28, NH * .7], [.03, NH * .985], [0, NH]], 30, 6, { at: NO, xoay: gn, non: .008, bong: .3, meo: .008, ao: .4 }); tienTam('non', 'la3', [[BR - .01, -.012], [BR * .55, NH * .36], [0, NH * .85]], 26, 3, { at: NO, xoay: gn, dao: 1, non: .003, bong: .15, meo: .008 }); v.bong('non', tien(NO, [[BR, 0], [0, NH], [0, NH - .06], [BR - .08, 0]], .005, { xoay: gn }));
  const vongN = (t, r, mau, S, K) => { const [q, y] = NC(t); ong('non', mau, Array.from({ length: S }, (_, i) => { const a = i / S * 2 * PI; return N_(sin(a) * q, y, cos(a) * q); }), r, { kin: 1, K, bong: .3 }); }; vongN(0, .028, 'la2', 32, 6); vongN(.3, .014, 'la2', 22, 3); vongN(.56, .014, 'la2', 16, 3); vongN(.78, .013, 'la2', 11, 3);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; ong('non', 'la2', [.02, .5, .93].map(t => { const [q, y] = NC(t); return N_(sin(a) * q, y + .002, cos(a) * q); }), [.017, .014, .009], { thang: 1, K: 3, bong: .3 }); } bau('non', 'la2', N_(0, NH, 0), [.04, .04, .035], [-90 - 17, 0, 0], { S: 10, H: 4 });
  // quai nón đỏ vòng qua cằm loa
  { const Q = []; for (let i = 0; i <= 14; i++) { const a = (205 + 130 * i / 14) * D; Q.push(F(cos(a) * R * 1.065, sin(a) * R * 1.065, -.045)); } const T_ = k => [N_(k * .5, -.005, .02), cong(N_(k * .47, -.13, .04), [0, 0, .03])]; const [a0, a1] = T_(-1), [b0, b1] = T_(1); ong('dau', 'do', [a0, a1, ...Q, b1, b0], .024, { K: 5, n: 1, bong: .5 }); }
  // vầng trăng khuyết gài bên vành nón
  { const at = N_(.535, .17, -.12), g = [-10, 14, 0], M = mtx(g), t2 = (x, y, z) => { x -= at[0]; y -= at[1]; z -= at[2]; return [M[0] * x + M[3] * y + M[6] * z, M[1] * x + M[4] * y + M[7] * z, M[2] * x + M[5] * y + M[8] * z]; }, dia = (cx, cy, r, h) => tuy((x, y, z) => { const [a, b, c] = t2(x, y, z), p = hypot(a - cx, b - cy) - r + .02, q = abs(c) - h + .02; return min(max(p, q), 0) + hypot(max(p, 0), max(q, 0)) - .02; }, at.map(t => t - .3), at.map(t => t + .3));
    m.mieng('trang', 'trangxanh', [dia(.0, .0, .178, .03)], { o: .03, k: 0, non: .003, sai: .004 }); m.mieng('trang', 'trangvang', [dia(0, 0, .185, .048), khoet(dia(.12, .085, .165, .3))], { o: .026, k: .02, non: .002, sai: .0035, sang: .2, bong: .5 }); }
  // tay cong ôm hông thúng, chân guốc nâu
  haiBen((k, h, f) => { const Y = [[.53, .54, .08], [.7, .56, .13], [.77, .46, .18], [.755, .34, .22]].map(f); ong('tay' + h, 'tay', Y, [.088, .076, .07, .066], { K: 9, n: 4, bong: .5 }); bau('tay' + h, 'tay', f([.752, .31, .225]), [.088, .088, .088], [0, 0, 0], { S: 14, H: 6, bong: .5 }); bau('tay' + h, 'tay', f([.69, .325, .275]), [.036, .05, .036], [0, 0, k * 25], { S: 9, H: 4, bong: .5 }); v.bong('tay' + h, day(Y, .07, { n: 2 }));
    m.mieng('chan' + h, 'nau', [que([k * .26, .22, .04], [k * .27, .12, .06], .12, .13), que([k * .27, .1, .08], [k * .31, .09, .26], .13, .12), dat0], { o: .04, k: .05, sai: .005, bong: .3 }); });
  m.phong = .96; m.diem = { cao: 1.95, tam: [0, .85, 0], mieng: F(MM[0], MM[1], .05).map(t => +t.toFixed(3)), tay: [.755, .3, .24], beo: .6 };
  return xuat(m);
}

const LAM = { loa: lamLoa, loa1: lamPhuong, loa2: lamDem }, chon = process.argv.slice(2); for (const k of Object.keys(LAM)) if (!chon.length || chon.includes(k)) await LAM[k]();
