// ===== Giếng Làng (gieng): thành giếng gạch, vành đá, nước ngậm bóng trăng, giàn ròng rọc treo gàu =====
// Theo hình vẽ gieng() trong gamenow/art3.js: x = (X-100)*.0095, y = (198-Y)*.0095, kéo cao thêm một chút. Lưng, lòng giếng là tự nghĩ. Chạy: node models/gieng.mjs
/* Khớp riêng: nuoc (mặt nước, dâng bằng p y, sóng sánh bằng r x z), gon (vòng gợn, con của nuoc, loang bằng s x z), trang (bóng trăng, con của nuoc, nhấc hẳn lên được),
   gian (giàn gỗ), rong (bánh ròng rọc, quay quanh z), gau (gàu kèm dây, trục ở đáy bánh ròng rọc, đung đưa x z), day (sợi dây, con của gau).
   Thả gàu xuống d: gau p [0, -d, 0], day p [0, d, 0] s [1, 1 + d / .14, 1]; gàu chạm nước ở d = .3 */
import { Mo, xuat, cau, que, hop, tru, tien, tuy, mtx, congQua, nhieu } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, atan2, sqrt, sign, floor } = Math, D = PI / 180;

// ---- đồ nghề nhỏ ----
const kep = (v, a, b) => min(b, max(a, v)), em = (a, b, v) => { v = kep((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const cong = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); }, tich = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], cham3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const quanh = (g, r, y) => [sin(g * D) * r, y, cos(g * D) * r]; // điểm quanh trục đứng: g độ, 0 là trước mặt, 90 là bên +X
const phong = (p, r) => tuy((x, y, z) => p.d(x, y, z) - r, p.lo.map(v => v - r), p.hi.map(v => v + r), p.k);
const huong = (f, p) => { const e = .005; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.2) => { h = chuan(h); let t = xa; for (let i = 0; i < 160; i++) { const d = f.d(...cong(o, h, t)); if (d < .0005) break; t -= d * .7; } const p = cong(o, h, t); return { p, n: huong(f, p) }; }; // từ ngoài đi vào, chạm mặt khối ở đâu
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const khung = (n, g = 0) => mtx([-asin(n[1]) / D, atan2(n[0], n[2]) / D, g]), trong = (M, at, p) => [0, 1, 2].map(j => at[j] + M[j * 3] * p[0] + M[j * 3 + 1] * p[1] + M[j * 3 + 2] * p[2]);
const deu = (pts, n) => { const Q = congQua(pts.map(p => [...p]), 8), L = [0]; for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + hypot(...Q[i].map((v, j) => v - Q[i - 1][j]))); return Array.from({ length: n + 1 }, (_, i) => { const l = i / n * L[L.length - 1]; let k = 1; while (k < L.length - 1 && L[k] < l) k++; const t = (l - L[k - 1]) / (L[k] - L[k - 1] || 1); return Q[k - 1].map((v, j) => v + (Q[k][j] - v) * t); }); }; // chia đều đường cong thành n đoạn

/* Bàn nặn tay: miếng đất dựng thẳng bằng các vòng điểm, mỏng mịn mà nhẹ. dung: khớp đứng yên (in bóng tối lên nhau); khớp khác chỉ tự in lên mình.
   vongs(khop, mau, H, o): H là các vòng điểm nối nhau; o.dau, o.cuoi: bịt đầu; o.kin: vòng cuối nối về vòng đầu; o.lat: lật mặt vào trong; o.toi(i, k): tối thêm */
function banNan(m, dung) {
  const viec = [], ma = []; let nay = '';
  const ten = q => m.xuong_[q.kh].ten;
  m.chung = (x, y, z) => { let d = 1e9; for (const q of [...m.mieng_, ...ma]) { const g = q.ten_ || (q.ten_ = ten(q)); if (g !== nay && (!dung.test(g) || q.rieng)) continue; const b = hypot(max(q.lo[0] - x, 0, x - q.hi[0]), max(q.lo[1] - y, 0, y - q.hi[1]), max(q.lo[2] - z, 0, z - q.hi[2])); if (b < d && b < .5) d = min(d, q.d(x, y, z)); } return d; };
  const nuongCu = m.nuong.bind(m); m.nuong = () => { m.mieng_.forEach(p => { const c = p.c, t = ten(p); Object.defineProperty(p, 'c', { get() { nay = t; return c; } }); }); return nuongCu(); };
  const toi = (q, h) => { let oc = 0; for (const [d, w] of [[.03, 1], [.07, .8], [.14, .6], [.25, .4]]) { const z = min(m.chung(...cong(q, h, d)), q[1] + h[1] * d + .01); oc += kep((d - z) / d, 0, 1) * w; } return oc / 2.8; };
  const bong = (khop, ...ds) => ds.flat().forEach(p => ma.push({ ...p, kh: m.ix(khop) })); // khối chỉ để tính bóng ở khe
  const vongs = (khop, mau, H, o = {}) => viec.push([khop + '/' + mau, (V, T) => {
    const K = H[0].length, L = H.length, P = H.flat().map(p => [...p]), F = [], tb = h => h.reduce((a, p) => cong(a, p), [0, 0, 0]).map(v => v / K), c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), b0 = V.length, seed = b0 * .37;
    for (let i = 0; i < (o.kin ? L : L - 1); i++) for (let k = 0; k < K - (o.ho ? 1 : 0); k++) { const a = i * K + k, b = i * K + (k + 1) % K, i2 = (i + 1) % L * K, d = i2 + k, e = i2 + (k + 1) % K; F.push([a, b, d], [b, e, d]); }
    if (o.dau) { const z = P.push(Array.isArray(o.dau) ? o.dau : tb(H[0])) - 1; for (let k = 0; k < K; k++) F.push([z, (k + 1) % K, k]); }
    if (o.cuoi) { const z = P.push(Array.isArray(o.cuoi) ? o.cuoi : tb(H[L - 1])) - 1, b = (L - 1) * K; for (let k = 0; k < K; k++) F.push([z, b + k, b + (k + 1) % K]); }
    const g = o.goc || tb(P.length ? P : H[0]).map((_, j) => P.reduce((a, p) => a + p[j], 0) / P.length); let s = 0; const mat = ([a, b, d]) => tich(cong(P[b], P[a], -1), cong(P[d], P[a], -1));
    for (const f of F) s += cham3(mat(f), cong(P[f[0]], g, -1)); if ((s < 0) !== !!o.lat) F.forEach(f => f.reverse());
    const huongs = () => { const N = P.map(() => [0, 0, 0]); for (const f of F) { const n = mat(f); for (const i of f) for (let j = 0; j < 3; j++) N[i][j] += n[j]; } return N.map(chuan); };
    let N = huongs(); const nz = o.non ?? .005; if (nz) { P.forEach((p, i) => { const h = nz * (nhieu(p[0] * 3.1 + seed, p[1] * 3.1, p[2] * 3.1) * .65 + nhieu(p[0] * 7.3, p[1] * 7.3 + seed, p[2] * 7.3) * .35); P[i] = cong(p, N[i], h); }); N = huongs(); }
    nay = khop; P.forEach((p, i) => { const r = i < L * K ? i / K | 0 : i - L * K ? L : -1, k2 = o.khop2 ? m.ix(o.khop2) : kh; V.push([...p, ...N[i], ...c, max(o.ao ?? .16, 1 - toi(p, N[i]) * (o.kAo ?? 1)) * (o.toi ? o.toi(r, i % K) : 1), o.bong ?? .32, o.sang || 0, kh, k2, o.khop2 ? o.tron(p) : 0, o.vet ?? 1]); });
    for (const f of F) T.push(...f.map(i => b0 + i));
  }]);
  // tiện tròn quanh trục: đường [[bán kính, cao]...], nu: số cạnh, nv: số khúc (0: giữ nguyên các điểm); bán kính đầu cuối bằng 0 thì tự bịt
  const tienO = (khop, mau, pts, nu, nv, o = {}) => { let Q = nv ? deu(pts, nv) : pts; const M = o.xoay ? mtx(o.xoay) : [1, 0, 0, 0, 1, 0, 0, 0, 1], at = o.at || [0, 0, 0], [sx, sz] = o.ep || [1, 1], q = ([r, y], u) => trong(M, at, [sin(u) * r * sx, y, cos(u) * r * sz]), e = {}; if (Q[0][0] < .004) { e.dau = q(Q[0], 0); Q = Q.slice(1); } if (Q[Q.length - 1][0] < .004) { e.cuoi = q(Q[Q.length - 1], 0); Q = Q.slice(0, -1); } vongs(khop, mau, Q.map(p => Array.from({ length: nu }, (_, i) => q(p, i / nu * 2 * PI))), { ...e, ...o }); };
  const cauO = (khop, mau, at, r, nu = 12, nv = 6, o = {}) => { const [a, b, c] = Array.isArray(r) ? r : [r, r, r]; tienO(khop, mau, Array.from({ length: nv + 1 }, (_, i) => { const t = -PI / 2 + i / nv * PI; return [cos(t) * (i % nv ? 1 : 0), sin(t) * b]; }), nu, 0, { at, ep: [a, c], ...o }); };
  // con đất vê tròn chạy qua các điểm. r: số hoặc mảng; o.K: số cạnh, o.n: số đoạn giữa hai điểm, o.kin: khép vòng, o.det: [hướng, tỉ lệ] ép dẹt
  const ongO = (khop, mau, pts, r, o = {}) => {
    const K = o.K || 6, P0 = pts.map((p, i) => [...p, Array.isArray(r) ? r[i] : r]), Q = o.thang || o.kin ? P0 : congQua(P0, o.n || 3), n = Q.length, H = []; let e = null; const dt = o.det && chuan(o.det[0]);
    const them = (q, t, rr) => { if (!e) e = chuan(tich(t, abs(t[1]) < .8 ? [0, 1, 0] : [1, 0, 0])); e = chuan(cong(e, t, -cham3(e, t))); const f = tich(t, e); H.push(Array.from({ length: K }, (_, k) => { const a = (k + (o.lech || 0)) / K * 2 * PI; let v = [0, 1, 2].map(j => (e[j] * cos(a) + f[j] * sin(a)) * rr); if (dt) v = cong(v, dt, cham3(v, dt) * (o.det[1] - 1)); return cong(q, v); })); };
    for (let i = 0; i < n; i++) { const q = Q[i].slice(0, 3), a = Q[o.kin ? (i + n - 1) % n : max(0, i - 1)], b = Q[o.kin ? (i + 1) % n : min(n - 1, i + 1)], t = chuan([0, 1, 2].map(j => b[j] - a[j])), R = Q[i][3]; if (!o.kin && i === 0 && !o.cut) them(cong(q, t, -R * .55), t, R * .62); them(q, t, R); if (!o.kin && i === n - 1 && !o.cut) them(cong(q, t, R * .55), t, R * .62); }
    const T0 = !o.kin && { dau: cong(H[0].reduce((a, p) => cong(a, p, 1 / K), [0, 0, 0]), chuan(cong(Q[0].slice(0, 3), Q[1].slice(0, 3), -1)), o.cut ? 0 : Q[0][3] * .22), cuoi: cong(H[H.length - 1].reduce((a, p) => cong(a, p, 1 / K), [0, 0, 0]), chuan(cong(Q[n - 1].slice(0, 3), Q[n - 2].slice(0, 3), -1)), o.cut ? 0 : Q[n - 1][3] * .22) }; vongs(khop, mau, H, { kin: o.kin, ...T0, vet: 0, non: .003, ...o, ...(o.kin ? { lat: 0 } : {}) }); };
  // miếng đất ấn lên một mặt: dat(x, y, h) -> điểm; vien(góc) -> [x, y] đường viền; o.h: độ dày, o.cao(x, y): phồng thêm, o.vong: [[tỉ lệ, phần độ dày]...] từ ngoài vào
  const an = (khop, mau, dat, vien, o = {}) => { const K = o.K || 14, h = o.h ?? .014, cao = o.cao || (() => 0), W = o.vong || [[1.03, -1], [1, .35], [.86, .92], [.5, 1]], q = (x, y, w, k) => dat(x, y, w < 0 ? w * (o.vay ?? .02) : cao(x, y) + w * h); vongs(khop, mau, W.map(([k, w]) => Array.from({ length: K }, (_, i) => { const [x, y] = vien(i / K * 2 * PI); return q(x * k, y * k, w); })), { cuoi: q(0, 0, 1), toi: r => r === 0 ? (o.vienToi ?? .6) : r === 1 ? .5 + .5 * (o.vienToi ?? .6) : 1, ...o }); };
  const tren = (f, at, n, g = 0, xa = .5) => { const M = khung(n, g); return (x, y, h) => { const c = cham(f, trong(M, at, [x, y, 0]), n, xa); return cong(c.p, n, h); }; }; // đặt lên khối f, nhìn theo hướng n
  // lá mập nhọn đầu từ a tới b; phap: hướng mặt lá, cg: độ võng, hinh(v): bề ngang theo chiều dài
  const laO = (khop, mau, a, b, rong, dy, phap, cg = 0, o = {}) => { const u = cong(b, a, -1), t = chuan(u), e = chuan(tich(phap, t)), n = tich(t, e), nv = o.nv || 5, K = o.K || 8, hinh = o.hinh || (v => sin(PI * min(1, v * .72 + .24)) ** .8), S = v => cong(cong(a, u, v), n, cg * 4 * v * (1 - v) + (o.quan || 0) * v * v); vongs(khop, mau, Array.from({ length: nv }, (_, i) => { const v = i / nv, w = rong * hinh(v); return Array.from({ length: K }, (_, k) => { const g = k / K * 2 * PI, x = cos(g), y = sin(g); return cong(cong(S(v), e, x * w), n, y * dy * (.55 + .45 * (1 - v)) + (o.mang || 0) * x * x * w); }); }), { dau: S(-.03), cuoi: S(1), vet: 0, non: .003, bong: .4, ...o }); if (o.gan) ongO(khop, o.gan, [.04, .35, .65, .9].map(v => cong(S(v), n, dy * (.8 - .3 * v))), [.02, .017, .013, .007].map(r => r * (o.rGan || 1)), { K: 4, n: 1, kAo: .4, khop2: o.khop2, tron: o.tron }); return S; };
  m.goi = (g0 => (V, T, dem) => { for (const [nhan, f] of viec) { const c = T.length; f(V, T); dem.push([nhan, (T.length - c) / 3]); } if (process.env.DEM) { const S = {}; for (const [i, n] of dem) { const k = m.mieng_[i] ? 'm:' + ten(m.mieng_[i]) + i : i; S[k] = (S[k] || 0) + n; } console.log(Object.entries(S).sort((a, b) => b[1] - a[1]).map(e => e.join(' ')).join(' | ')); } return g0(V, T, dem); })(m.goi.bind(m));
  return { bong, vongs, tienO, cauO, ongO, an, tren, laO };
}
const bau = (rx, ry = rx) => a => [cos(a) * rx, sin(a) * ry], vuong = (w, h, p = 4) => a => { const c = cos(a), s = sin(a); return [sign(c) * abs(c) ** (2 / p) * w, sign(s) * abs(s) ** (2 / p) * h]; }; // viền bầu dục, viền chữ nhật bo góc

// mắt tròn đen hiền: hai đốm sáng, vệt màu dưới đáy; kèm mí nhắm. x, y: chỗ đặt trên khối f; r: [ngang, dọc, phồng]
function doiMat(m, { an, tren, ongO }, f, x, y, r, { day, mi, len = .05 }) {
  for (const s of [1, -1]) {
    const c = cham(f, [s * x, y, 0], [0, 0, 1]), n = chuan([c.n[0] * .8, c.n[1] * .5 + len, c.n[2]]), [a, b, h] = r, dat = tren(f, c.p, n), vom = (u, v) => h * sqrt(max(0, 1.02 - (u / a) ** 2 - (v / b) ** 2)), lui = (dx, dy) => (u, v, w) => dat(u + dx, v + dy, w), T = { vet: 0, non: 0, vienToi: 1 };
    an('mat', 'muc', dat, bau(a, b), { ...T, h: .008, cao: vom, bong: 1, K: 20, vong: [[1.03, -1], [1, 0], [.93, .8], [.75, 1], [.42, 1]] });
    an('mat', day, lui(0, -b * .46), bau(a * .6, b * .36), { ...T, h: .012, vay: -.002, cao: (u, v) => vom(u, v - b * .46) + .004, bong: .8, K: 14, vong: [[1.06, 0], [.94, .9], [.5, 1]] });
    an('mat', 'trang', lui(-a * .3, b * .4), bau(a * .37, b * .34), { ...T, h: .014, vay: -.002, cao: (u, v) => vom(u - a * .3, v + b * .4) + .004, bong: 1, K: 12, vong: [[1.08, 0], [.92, .9], [.45, 1]], sang: .12 });
    an('mat', 'trang', lui(a * .36, -b * .02), bau(a * .13, b * .12), { ...T, h: .012, vay: -.002, cao: (u, v) => vom(u + a * .36, v - b * .02) + .004, bong: 1, K: 7, vong: [[1.1, 0], [.8, 1]] });
    const vm = (u, v) => (h + .015) * sqrt(max(0, 1 - (u / a / 1.07) ** 2 * .94 - (v / b / 1.07) ** 2 * .94));
    an('nham', mi, dat, bau(a * 1.07, b * 1.07), { h: .008, cao: vm, K: 16, vong: [[1.04, -1], [1, .1], [.72, 1]] });
    ongO('nham', 'muc', [-1, -.55, 0, .55, 1].map(t => { const u = t * a * .74, v = -b * .3 + t * t * b * .32; return dat(u, v, vm(u, v) + .008); }), [.013, .02, .022, .02, .013], { K: 5, n: 2, bong: .5 });
  }
}

const m = new Mo('gieng', { o: .032, k: .03, non: .005, bong: .3, sai: .004, mau: { gach: '#bd7556', gach2: '#a65f45', gach3: '#cd8a69', vua: '#ecc09c', toi: '#5d2f27', da: '#9aa79f', da2: '#86948c', da3: '#afbab0', damDa2: '#75827a', gonM: '#5aa6d6', damDa: '#5a665f', la: '#6b9a45', la2: '#4f7c35', gan: '#a5c974', reu: '#7f9c4c', nuoc: '#2f78a8', nuoc2: '#174a72', gon: '#a9dcf0', trang: '#ffffff', trangR: '#fff0b8', trangS: '#fffdf0', trangT: '#ecd48c', go: '#8a5a35', go2: '#6d4326', thot: '#d9b27a', rong: '#b98a4a', rong2: '#7f5a22', day: '#e8cf9a', gau: '#c9a25f', gau2: '#8a6126', muc: '#2a1820', mieng: '#3a1a1c', luoi: '#c4574f', ma: '#d8705f' } });
const DO = 1.74, NUOC = .885, VAI = 63; // độ cao đòn ngang, mặt nước; góc hai chiếc lá tay
m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .16, 0]).khop('dau', 'than', [0, .3, 0]).khop('mat', 'dau', [0, .6, .7]).khop('nham', 'dau', [0, .6, .7]);
const v0 = quanh(VAI, .68, .88); m.khop('tayT', 'dau', v0).khop('tayP', 'dau', [-v0[0], v0[1], v0[2]]).khop('chanT', 'goc', [.4, .08, 0]).khop('chanP', 'goc', [-.4, .08, 0]);
m.khop('nuoc', 'dau', [0, NUOC, 0]).khop('gon', 'nuoc', [0, NUOC, 0]).khop('trang', 'nuoc', [0, NUOC + .01, .02]).khop('gian', 'dau', [0, 1.1, 0]).khop('rong', 'gian', [0, DO, 0]).khop('gau', 'gian', [0, DO - .13, 0]).khop('day', 'gau', [0, DO - .13, 0]);
const nan = banNan(m, /^(than|dau|nuoc|gian|chan)/), { bong, vongs, tienO, cauO, ongO, an, tren, laO } = nan;

// ---- thành giếng: lõi vữa, bốn hàng gạch ấn lên ----
const VACH = deu([[.575, .04], [.62, .2], [.675, .42], [.705, .66], [.715, .97]], 24), R = y => { let k = 1; while (k < 24 && VACH[k][1] < y) k++; const [a, b] = VACH[k - 1], [c, d] = VACH[k]; return a + (c - a) * kep((y - b) / (d - b), 0, 1); };
const loi = tien([0, 0, 0], [[0, .04], ...[0, 6, 12, 18, 24].map(i => VACH[i]), [0, .97]], .001), tuong = phong(loi, .024), RT = 1.135, RD = .945; // RT, RD: mặt trên, mặt dưới vành đá
bong('than', tien([0, 0, 0], [[.45, .04], ...[0, 6, 12, 18, 24].map(i => VACH[i]), [.85, RD], [.86, RT], [.6, RT], [.59, .7], [.45, .7]], .008));
const UON = { khop2: 'dau', tron: p => em(.05, .36, p[1]) }; // chân thành đứng yên, từ mặt trở lên ngả theo đầu
tienO('than', 'vua', VACH, 40, 5, { ...UON, dau: [0, .04, 0], non: .008, bong: .15 });
{ const N = 10, H = .213, Y0 = .092, MAU = ['gach', 'gach3', 'gach', 'gach2', 'gach', 'gach', 'gach2', 'gach3', 'gach', 'gach']; let q = 0;
  for (let h = 0; h < 4; h++) for (let i = 0; i < N; i++) {
    const g = (i + (h % 2 ? 0 : .5)) * 36 + sin(q * 5.3) * .8, y = Y0 + H * (h + .5), r0 = R(y), w = 18 * D * r0 - .02 + sin(q * 3.1) * .005, hh = H / 2 - .017 + sin(q * 2.3) * .003, ng = sin(q * 7.7) * .025, mau = MAU[(q * 7 + h * 3) % 10]; q++;
    an('than', mau, (x, y2, z) => { const yy = y + y2 + x * ng, a = g * D + x / r0, r = R(yy) + z; return [sin(a) * r, yy, cos(a) * r]; }, vuong(w, hh, 4.5), { ...UON, K: 12, h: .03, vay: .012, non: .012, bong: .28, toi: r => r ? 1 : .5, vong: [[1.03, -.5], [.89, .95]] });
  } }

// ---- vành đá: mười tảng, khe sẫm; vách trong bằng gạch tối ----
tienO('dau', 'damDa', [[.7, RD + .012], [.8, RD + .035], [.803, RT - .045], [.72, RT - .034], [.632, RT - .05], [.612, RD - .03]], 32, 0, { non: 0, bong: .1 });
for (let i = 0; i < 10; i++) {
  const g0 = i * 36 + 1.5 + sin(i * 9) * .5, g1 = (i + 1) * 36 - 1.5 + sin(i * 5 + 2) * .5, cao = sin(i * 4.1) * .012, ra = sin(i * 2.7) * .012, L = 5;
  vongs('dau', ['da', 'da3', 'da', 'da2', 'da', 'da3', 'da2', 'da', 'da', 'da2'][i], Array.from({ length: L + 1 }, (_, j) => { const t = j / L, k = j === 0 || j === L ? .8 : 1, g = g0 + (g1 - g0) * (j === 0 ? 0 : j === L ? 1 : .07 + .86 * (j - 1) / (L - 2)); return Array.from({ length: 10 }, (_, q) => { const [x, y] = vuong(.128, .1, 3.2)((q + .5) / 10 * 2 * PI); return quanh(g, .725 + ra + x * k, (RT + RD) / 2 + cao * .6 + y * k); }); }), { dau: 1, cuoi: 1, non: .012, bong: .34 });
}
tienO('dau', 'toi', [[.6, .8], [.602, .88], [.6, RD + .04]], 30, 0, { lat: 1, non: .01, bong: .3, kAo: .8 });

// ---- mặt nước: rìa sẫm, lòng sáng, trăng nằm giữa, vòng gợn ----
tienO('nuoc', 'nuoc2', [[.6, NUOC - .1], [.612, NUOC - .01], [.55, NUOC], [.4, NUOC - .002], [0, NUOC - .002]], 30, 0, { non: .012, bong: .5, vet: 0, kAo: .75 });
an('nuoc', 'nuoc', (x, y, z) => [x, NUOC + z, y], a => { const r = .485 + .02 * sin(a * 3 + 1) + .016 * sin(a * 5); return [cos(a) * r, sin(a) * r]; }, { K: 26, h: .014, vay: .01, non: .016, bong: .5, vet: 0, kAo: .55, vienToi: .9, vong: [[1.02, -1], [1, .2], [.93, 1], [.5, 1]] });
for (const [g0, g1, r] of [[28, 78, .395], [150, 205, .4], [262, 318, .385], [96, 130, .46]]) ongO('nuoc', 'gon', [0, .25, .5, .75, 1].map(t => quanh(g0 + (g1 - g0) * t, r, NUOC + .014)), [.006, .013, .015, .013, .006], { K: 4, n: 1, cut: 1, bong: .9, kAo: .4 });
ongO('gon', 'gon', Array.from({ length: 18 }, (_, i) => quanh(i * 20, .28 + .006 * sin(i * 1.9), NUOC + .012)), .012, { K: 4, kin: 1, bong: .9, kAo: .4 });
cauO('trang', 'trangR', [0, NUOC + .018, .02], [.205, .042, .195], 20, 6, { sang: .16, bong: .7, non: .008, kAo: .3 });
{ const M = (cx, cz) => (x, y, z) => { const X = cx + x, Z = cz + y; return [X, NUOC + .018 + .042 * sqrt(max(0, 1 - (X / .205) ** 2 - ((Z - .02) / .195) ** 2)) + z, Z]; };
  an('trang', 'trangS', M(.045, -.03), a => [cos(a) * .105, sin(a) * .085], { K: 14, h: .01, vay: .006, sang: .2, bong: .7, vet: 0, non: .002, kAo: .3, vienToi: .95 });
  for (const [x, z, r] of [[-.095, .06, .034], [-.03, .125, .022], [-.115, -.04, .02]]) an('trang', 'trangT', M(x, z), bau(r), { K: 9, h: .006, vay: .006, bong: .5, vet: 0, non: 0, kAo: .3, vienToi: .9, vong: [[1.02, -1], [.95, 1]] }); }

// ---- giàn: hai cột cắm qua vành, đòn ngang, ròng rọc, cuộn dây quấn cột ----
for (const s of [1, -1]) {
  ongO('gian', 'go', [[s * .725, .98, 0], [s * .735, 1.3, .006], [s * .722, 1.6, -.004], [s * .728, 1.83, 0]], [.072, .066, .062, .066], { K: 8, n: 2, vet: 1, non: .012 });
  bong('gian', que([s * .725, 1, 0], [s * .728, 1.83, 0], .066));
  for (const [y, g] of [[-.025, 32], [.025, -32]]) ongO('gian', 'day', Array.from({ length: 10 }, (_, i) => { const a = i / 10 * 2 * PI, c = cos(a), q = sin(a); return [s * .728 + c * .078 + 0, DO + y + c * .078 * Math.tan(g * D) * .9, .0 + q * (.128 - .02 * abs(c)) * 1]; }), .021, { K: 5, kin: 1 });
}
ongO('gian', 'go', [[-.86, DO - .008, .055], [-.4, DO + .008, .05], [0, DO, .0], [.4, DO + .006, .05], [.86, DO - .01, .055]].map(([x, y, z]) => [x, y, z * .6]), [.06, .056, .052, .056, .06], { K: 8, n: 3, vet: 1, non: .01, cut: 1 }); bong('gian', que([-.86, DO, .03], [.86, DO, .03], .056));
for (const s of [1, -1]) an('gian', 'thot', (x, y, z) => [s * (.86 + z), DO - .009 + y, .033 + x], bau(.054), { K: 10, h: .012, vay: .01, bong: .2, vong: [[1.08, -1], [1.02, .4], [.8, 1]] });
// bánh ròng rọc: hai má gỗ, rãnh quấn dây, trục
{ const at = [0, DO, 0], T = { at, xoay: [90, 0, 0] };
  tienO('rong', 'rong', [[0, -.078], [.118, -.07], [.138, -.052], [.128, -.03], [.1, -.02], [.1, .02], [.128, .03], [.138, .052], [.118, .07], [0, .078]], 18, 0, { ...T, non: .006, vet: 1 });
  ongO('rong', 'day', Array.from({ length: 16 }, (_, i) => { const a = i / 16 * 2 * PI; return [cos(a) * .112, DO + sin(a) * .112, 0]; }), .024, { K: 5, kin: 1 });
  for (const s of [1, -1]) { for (const g of [0, 60, 120]) { const d = [cos(g * D), sin(g * D)]; ongO('rong', 'rong2', [-.098, 0, .098].map(t => [d[0] * t, DO + d[1] * t, s * (.074 - abs(t) * .06)]), .0125, { K: 4, n: 1, cut: 1 }); } an('rong', 'go2', (x, y, z) => [x, DO + y, s * (.074 + z)], bau(.036), { K: 10, h: .022, vay: .01 }); }
  bong('rong', tru(at, .1, .05, .01)); }
// dây thừa quấn quanh cột bên phải của nó, một đầu thõng xuống
for (const [y, g] of [[1.365, 5], [1.41, -4], [1.455, 4]]) ongO('gian', 'day', Array.from({ length: 11 }, (_, i) => { const a = i / 11 * 2 * PI; return [-.733 + cos(a) * .082, y + cos(a) * .082 * Math.tan(g * D), sin(a) * .082]; }), .026, { K: 5, kin: 1 });
ongO('gian', 'day', [[-.7, 1.37, .078], [-.72, 1.29, .1], [-.75, 1.2, .098], [-.735, 1.165, .13]], [.019, .02, .02, .028], { K: 5, n: 2 });

// ---- gàu gỗ treo dây, trong gàu có nước ----
ongO('day', 'day', [[0, DO - .1, 0], [.004, 1.54, 0], [0, 1.475, 0]], .0165, { K: 6, n: 1 });
{ const Y = 1.2, t = (r, y) => [r, Y + y]; bong('gau', tien([0, 0, 0], [[0, Y], [.105, Y], [.152, Y + .21], [0, Y + .1]], .006));
  tienO('gau', 'gau', [t(0, -.004), t(.095, 0), t(.112, .012), t(.135, .11), t(.156, .205), t(.15, .22), t(.135, .218), t(.127, .19), t(.12, .15)], 16, 0, { non: .006 });
  an('gau', 'nuoc', (x, y, z) => [x, Y + .165 + z, y], bau(.13), { K: 14, h: .008, vay: .004, bong: .95, vet: 0, non: 0, kAo: .5, vong: [[1, 0], [.6, 1]] });
  an('gau', 'gon', (x, y, z) => [x - .03, Y + .172 + z, y + .02], bau(.042, .022), { K: 8, h: .007, vay: .004, bong: .9, vet: 0, non: 0, kAo: .3, vong: [[1.03, -1], [.9, 1]] });
  for (const [y, r] of [[.055, .125], [.165, .149]]) ongO('gau', 'gau2', Array.from({ length: 16 }, (_, i) => quanh(i * 22.5, r, Y + y)), .0135, { K: 4, kin: 1 });
  ongO('gau', 'go2', [[-.158, Y + .165, 0], [-.15, Y + .235, 0], [-.085, Y + .285, 0], [0, Y + .3, 0], [.085, Y + .285, 0], [.15, Y + .235, 0], [.158, Y + .165, 0]], [.022, .015, .014, .015, .014, .015, .022], { K: 5, n: 1 });
  cauO('gau', 'day', [0, Y + .305, 0], [.032, .03, .032], 7, 4); }

// ---- hai chiếc lá khoai mọc từ khe gạch làm tay ----
for (const [s, t] of [[1, 'T'], [-1, 'P']]) {
  const X = p => [s * p[0], p[1], p[2]], q = (g, r, y) => X(quanh(g, r, y)), k = 'tay' + t;
  ongO(k, 'la2', [q(VAI, .6, .86), q(VAI, .74, .885), q(VAI - 1, .84, .9), q(VAI - 2, .9, .87)], [.034, .032, .028, .024], { K: 6, n: 2 });
  const phap = X([sin(VAI * D) * .8, .62, cos(VAI * D) * .8]), hinh = v => v < .16 ? .55 + v * 2.6 : max(.04, (1 - ((v - .16) / .84) ** 1.7) ** .8 * .966);
  laO(k, 'la', q(VAI - 2, .84, .915), q(VAI - 7, .955, .53), .145, .034, phap, .06, { hinh, nv: 7, K: 10, vet: 1, gan: 'gan', rGan: 1 });
  laO(k, 'la2', q(VAI + 4, .84, .92), q(VAI + 12, .905, 1.17), .07, .026, X([sin(VAI * D) * .9, .25, cos(VAI * D) * .9]), .04, { nv: 4, K: 7, gan: 'gan', rGan: .7 });
  bong(k, que(q(VAI, .7, .88), q(VAI, .9, .86), .03));
}

// ---- mặt ----
doiMat(m, nan, tuong, .228, .655, [.125, .148, .046], { day: 'gonM', mi: 'gach', len: .08 });
{ const f = tuong, rongM = .14, dat = (u, w) => { const x = u * rongM, duoi = .345 + .15 * u * u, tr = .447 + .055 * u * u; const y = tr + (duoi - tr) * w, c = cham(f, [x, y, 0], [0, 0, 1]); return c; };
  const N = 12, H = [0, .12, .5, .88, 1].map((w, j) => Array.from({ length: N + 1 }, (_, i) => { const u = -1 + 2 * i / N, c = dat(u, w); return cong(c.p, c.n, [-.012, .012, .02, .012, -.012][j] * (1 - .8 * u ** 6) - .004 * u ** 6); })); vongs('dau', 'mieng', H, { ho: 1, non: 0, vet: 0, bong: .55 });
  const c = cham(f, [0, .392, 0], [0, 0, 1]); an('dau', 'luoi', tren(f, c.p, c.n), a => [cos(a) * .066, sin(a) * .022], { K: 10, h: .026, vay: -.01, vet: 0, non: 0, bong: .6 });
  for (const s of [1, -1]) { const g = quanh(s * 35, 1, 0), c = cham(f, [0, .5, 0], g); an('dau', 'ma', tren(f, c.p, c.n), bau(.078, .048), { K: 14, h: .014, bong: .25 }); } }

// ---- rêu trên vành, dây leo sau lưng ----
const vanh = tien([0, 0, 0], [[.62, RD + .02], [.83, RD + .02], [.838, RT - .02], [.8, RT + .004], [.65, RT + .004], [.62, RT - .02]], .012);
const reu = (g, ds, o = .03) => { const C = ds.map(([a, y, r, k]) => { const p = quanh(g + a, r, y); return [...p, k]; }), lo = [0, 1, 2].map(i => min(...C.map(c => c[i] - c[3])) - .05), hi = [0, 1, 2].map(i => max(...C.map(c => c[i] + c[3])) + .05); return tuy((x, y, z) => { let d = 9; for (const c of C) d = smin(d, hypot(x - c[0], y - c[1], z - c[2]) - c[3], .05); return max(smax(vanh.d(x, y, z) - .032, d, .05), -vanh.d(x, y, z) - .03); }, lo, hi); };
m.mieng('dau', 'reu', [reu(28, [[0, 1.13, .8, .11], [9, 1.09, .86, .08], [-8, 1.1, .85, .085], [1, 1.02, .87, .07], [11, 1.0, .86, .05]]), reu(158, [[0, 1.12, .8, .12], [10, 1.14, .74, .08], [-9, 1.09, .86, .09], [3, 1.0, .87, .075], [13, 1.05, .86, .06]]), reu(-128, [[0, 1.13, .78, .1], [9, 1.1, .85, .08], [-6, 1.05, .87, .075]])], { k: 0, o: .034, non: .01, bong: .15, sai: .009 });
{ const W = (g, y, h = .03) => quanh(g, R(y) + h, y), D0 = [[196, .1], [190, .28], [199, .44], [190, .6], [178, .72], [172, .86], [160, .93]]; ongO('than', 'la2', D0.map(([g, y]) => W(g, y, .036)), [.022, .02, .019, .018, .017, .016, .012], { ...UON, K: 5, n: 2 }); ongO('than', 'la2', [[197, .42], [208, .5], [214, .62], [224, .7]].map(([g, y]) => W(g, y, .036)), [.017, .016, .014, .01], { ...UON, K: 5, n: 2 });
  for (const [g, y, g2, y2, w, c] of [[192, .26, 176, .2, .062, 0], [197, .36, 212, .3, .066, 1], [193, .52, 176, .5, .07, 0], [184, .68, 196, .8, .064, 1], [173, .8, 156, .74, .066, 0], [168, .9, 178, 1.0, .05, 1], [212, .58, 228, .54, .06, 0], [222, .69, 232, .82, .058, 1]]) { const n = quanh((g + g2) / 2, 1, .35); laO('than', c ? 'la2' : 'la', W(g, y, .045), W(g2, y2, y2 > .92 ? .17 : .085), w, .022, n, .03, { ...UON, nv: 4, K: 6, hinh: v => v < .2 ? .6 + v * 2 : max(.05, 1 - ((v - .2) / .8) ** 1.6), gan: c ? 0 : 'gan', rGan: .7 }); } }

// ---- chân: hai nửa vòng đá kê ----
for (const [s, t] of [[1, 'T'], [-1, 'P']]) [[17, .15, .1], [52, .16, .085], [90, .165, .1], [128, .15, .09], [163, .15, .1]].forEach(([g, w, h], i) => { const c = quanh(s * g, .625, h * .62), k = i + (s > 0 ? 0 : 3); tienO('chan' + t, ['da2', 'da', 'damDa2', 'da3', 'da2'][k % 5], [[0, -h * .62], [.84, -h * .6], [1, -h * .1], [.92, h * .5], [.6, h * .87], [0, h]].map(([r, y]) => [r, y]), 12, 0, { at: c, ep: [w, .15], xoay: [0, s * g + sin(k * 7) * 8, 0], non: .014 }); bong('chan' + t, cau(c, [w, h, .15], { xoay: [0, s * g, 0] })); });

m.diem = { cao: 1.88, tam: [0, .6, 0], mieng: [0, 1.0, .1], tay: [.8, .75, .5], beo: .78, nuoc: [0, NUOC, 0], gau: [0, 1.2, 0] };
await xuat(m);
