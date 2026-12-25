// ===== Thúng Chai và hai nhánh: thung (thuyền thúng đan), thung1 (Thuyền Mắt), thung2 (Ghe Chợ Nổi) =====
// Theo hình vẽ gamenow/art2.js thung(a, 0|1) và art3.js thung(a). Hình chỉ có mặt trước: lòng thúng, sàn thuyền, lưng thuyền là tự nghĩ.
// Thúng và ghe đứng phơi mạn, Thuyền Mắt đứng chĩa mũi về +Z. Cả ba ngồi trên một vòng sóng: hai nửa sóng trái phải là chanT, chanP.
// Chạy: node models/thung.mjs [thung thung1 thung2]
import { Mo, xuat, cau, que, hop, vong, tien, day, khoet, tuy, mtx, nhieu, congQua } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, atan2, sqrt, sign } = Math, D = PI / 180;

// ---- mấy phép dùng riêng ----
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const phong = (p, r) => tuy((x, y, z) => p.d(x, y, z) - r, p.lo.map(v => v - r), p.hi.map(v => v + r), p.k);
const chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); }, cong = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), tron2 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const tich = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const huong = (f, p) => { const e = .004; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.2) => { h = chuan(h); let t = xa; for (let i = 0; i < 160; i++) { const d = f.d(...cong(o, h, t)); if (d < .0005) break; t -= d * .7; } const p = cong(o, h, t); return { p, n: huong(f, p) }; }; // từ ngoài đi vào, chạm mặt đất ở đâu
const xoayTheo = (n, z = 0) => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, z];
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const noi = (B, v) => { const l = min(1, max(0, v)) * (B.length - 1), i = min(B.length - 2, l | 0); return B[i] + (B[i + 1] - B[i]) * (l - i); };
const ngat = (a, b, v) => { const t = max(0, min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

// thêm cho mô hình m hai kiểu dán mỏng nhẹ: ong (con đất nửa tròn chạy theo đường) và vien (miếng dẹt ấn lên mặt khối)
function doNghe(m) {
  const viec = [], ma = [], goiCu = m.goi.bind(m), NHOM = t => /^tay/.test(t) ? t : /^(chong|cot|sao|treo|duoi)/.test(t) ? t : /^ca$/.test(t) ? 'ca' : t === 'nham' ? 'nham' : /^chan/.test(t) || t === 'goc' ? 'nuoc' : 'minh';
  let nay = 'minh'; const cuaKhop = i => NHOM(m.xuong_[i].ten);
  // tối ở khe: bỏ mắt nhắm đang giấu, bỏ những phần còn đi chỗ khác (tay, cột, chong chóng) để không in vệt tối lên thân
  m.chung = (x, y, z) => { let d = 1e9; for (const q of [...m.mieng_, ...ma]) { const g = q.nhom_ || (q.nhom_ = cuaKhop(q.kh)); if (g !== nay && (g === 'nham' || !/^(minh|nuoc)$/.test(g))) continue; const b = hypot(max(q.lo[0] - x, 0, x - q.hi[0]), max(q.lo[1] - y, 0, y - q.hi[1]), max(q.lo[2] - z, 0, z - q.hi[2])); if (b < d && b < .5) d = min(d, q.d(x, y, z)); } return d; };
  const nuongCu = m.nuong.bind(m); m.nuong = () => { m.mieng_.forEach(p => { const c = p.c; Object.defineProperty(p, 'c', { get() { nay = cuaKhop(p.kh); return c; } }); }); return nuongCu(); };
  const toi = (q, h) => { let oc = 0; for (const [d, w] of [[.03, 1], [.07, .8], [.14, .6], [.25, .4]]) { const z = min(m.chung(...cong(q, h, d)), q[1] + h[1] * d + .01); oc += min(1, max(0, (d - z) / d)) * w; } return oc / 2.8; };
  // khối chỉ để tính bóng tối ở khe, không ra lưới (mặt thật do tam dựng)
  const bong = (khop, ...ds) => ds.flat().forEach(p => ma.push({ ...p, kh: m.ix(khop) }));
  // tấm đất dựng thẳng bằng lưới nu x nv: f(u, v) -> điểm; kin: u khép vòng; non: độ gồ ghề; dao: lật mặt
  const tam = (khop, mau, nu, nv, f, o = {}) => viec.push((V, T) => {
    const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), b0 = V.length, W = o.kin ? nu : nu + 1, e = .004, g = o.dao ? -1 : 1; nay = o.nhom || cuaKhop(kh);
    const N0 = (u, v) => { let a = cong(f(u + (o.kin ? e : min(e, 1 - u)), v), f(u - (o.kin ? e : min(e, u)), v), -1); if (hypot(...a) < 2e-4) { v += v > .5 ? -.03 : .03; a = cong(f(u + e, v), f(u - e, v), -1); } const b = cong(f(u, min(1, v + e)), f(u, max(0, v - e)), -1); return chuan(tich(a, b).map(t => t * g)); };
    const F = (u, v) => { const p = f(u, v), n = N0(u, v), h = (o.non ?? .007) * (nhieu(p[0] * 3.1 + b0, p[1] * 3.1, p[2] * 3.1) * .65 + nhieu(p[0] * 7.3, p[1] * 7.3 + b0, p[2] * 7.3) * .35); return [cong(p, n, -h), n]; };
    for (let j = 0; j <= nv; j++) for (let i = 0; i < W; i++) { const u = i / nu, v = j / nv, d = .02, [p, n0] = F(u, v), a = cong(F(o.kin ? u + d : min(1, u + d), v)[0], F(o.kin ? u - d : max(0, u - d), v)[0], -1), b = cong(F(u, min(1, v + d))[0], F(u, max(0, v - d))[0], -1); let n = chuan(tich(a, b).map(t => t * g)); if (hypot(...a) < .004 || !(n[0] * n0[0] + n[1] * n0[1] + n[2] * n0[2] > .2)) n = n0; V.push([...p, ...n, ...c, max(o.ao || .15, 1 - toi(p, n)), o.bong ?? .3, 0, kh, kh, 0, o.vet ?? 1]); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = b0 + j * W + i, b = b0 + j * W + (i + 1) % W, d = a + W, e2 = b + W; g > 0 ? T.push(a, b, d, b, e2, d) : T.push(a, d, b, b, d, e2); }
  });
  // mặt tiện tròn quanh trục Y theo đường [[bán kính, y]...] đi từ dưới lên ở mặt ngoài
  const tienTam = (khop, mau, pts, nu, nv, o = {}) => { const Q = congQua(pts.map(p => [...p]), 8), L = [0]; for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); const at = o.at || [0, 0, 0], M = o.xoay && mtx(o.xoay); tam(khop, mau, nu, nv, (u, v) => { const l = v * L[L.length - 1]; let k = 1; while (k < L.length - 1 && L[k] < l) k++; const t = (l - L[k - 1]) / (L[k] - L[k - 1] || 1), r = Q[k - 1][0] + (Q[k][0] - Q[k - 1][0]) * t, y = Q[k - 1][1] + (Q[k][1] - Q[k - 1][1]) * t, p = [sin(u * 2 * PI) * r, y, cos(u * 2 * PI) * r]; return M ? [0, 1, 2].map(i => at[i] + M[i * 3] * p[0] + M[i * 3 + 1] * p[1] + M[i * 3 + 2] * p[2]) : cong(p, at); }, { kin: 1, ...o }); };
  // phiến đất dẹt theo viền K (các điểm trong mặt phẳng e1, e2 quanh at), dày dy mỗi bên
  const phien = (khop, mau, at, e1, e2, K, dy, o = {}) => viec.push((V, T) => {
    const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), n = chuan(tich(e1, e2)), N = K.length; if (K.reduce((q, p, i) => q + p[0] * K[(i + 1) % N][1] - p[1] * K[(i + 1) % N][0], 0) < 0) K = [...K].reverse(); nay = cuaKhop(kh); const tl = [0, 1].map(j => K.reduce((q, p) => q + p[j], 0) / N);
    const dinh = (i, q, h) => cong(cong(cong(at, e1, tl[0] + (K[i][0] - tl[0]) * q), e2, tl[1] + (K[i][1] - tl[1]) * q), n, h), them = (p, h) => V.push([...p, ...chuan(h), ...c, max(.3, 1 - toi(p, chuan(h)) * .8), o.bong ?? .35, 0, kh, kh, 0, o.vet || 0]);
    const ra = K.map(([a, b]) => cong(e1.map(t => t * (a - tl[0])), e2, b - tl[1])).map(chuan);
    for (const g of [1, -1]) { const b0 = V.length; for (let i = 0; i < N; i++) them(dinh(i, 1, 0), cong(ra[i], n, g * .35)); for (let i = 0; i < N; i++) them(dinh(i, .8, g * dy), cong(n.map(t => t * g), ra[i], .35)); them(cong(cong(cong(at, e1, tl[0]), e2, tl[1]), n, g * dy * 1.15), n.map(t => t * g));
      for (let i = 0; i < N; i++) { const a = b0 + i, b = b0 + (i + 1) % N, d = a + N, e = b + N, z = b0 + 2 * N; g > 0 ? T.push(a, b, d, b, e, d, d, e, z) : T.push(a, d, b, b, d, e, d, z, e); } }
  });
  // chiếc lá mập nhọn đầu từ a tới b, phap: hướng mặt lá, cg: độ võng
  const laDat = (khop, mau, a, b, rong, dy, phap, cg = 0, o = {}) => { const u0 = cong(b, a, -1), L = hypot(...u0), t0 = chuan(u0), e = chuan(tich(phap, t0)), n = tich(t0, e); tam(khop, mau, 6, o.nv || 4, (u, v) => { const g = u * 2 * PI, w = v > .985 ? .05 : (.42 + .58 * sin(PI * min(1, v * .75 + .22)) ** .8) * (1 - v ** 4), c = cg * v * v; return cong(cong(cong(cong(a, u0, v), e, cos(g) * rong * w), n, sin(g) * dy * (w * .7 + .3 * (1 - v))), n, c); }, { kin: 1, non: .002, vet: 0, bong: .4, ...o }); };
  // vòng tròn mập nằm ngang
  const vanh = (khop, mau, [cx, cy, cz], R, r, nu, nv, o = {}) => tam(khop, mau, nu, nv, (u, v) => { const a = u * 2 * PI, g = v * 2 * PI + PI, q = R + r * cos(g); return [cx + sin(a) * q, cy + r * sin(g) * (o.det || 1), cz + cos(a) * q * (o.dai || 1)]; }, { kin: 1, dao: 0, ...o });
  // P: [điểm, hướng mặt, nửa bề ngang]
  const ong = (khop, mau, P, o = {}) => viec.push((V, T) => {
    const K = o.canh || 4, mo = (o.mo || 105) * D, c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), b0 = V.length, L = P.length; nay = cuaKhop(kh);
    P.forEach(([p, n, r], i) => { const a = P[o.kin && i === 0 ? L - 2 : max(0, i - 1)][0], b = P[o.kin && i === L - 1 ? 1 : min(L - 1, i + 1)][0], t = chuan(cong(b, a, -1)), e = chuan(tich(t, n)), n2 = tich(e, t), dau = o.kin ? 0 : i === 0 ? -1 : i === L - 1 ? 1 : 0;
      for (let k = 0; k <= K; k++) { const g = -mo + 2 * mo * k / K, x = sin(g), y = cos(g), q = p.map((v, j) => v + (e[j] * x + n2[j] * y * (o.cao || 1)) * r), h = chuan([0, 1, 2].map(j => e[j] * x * (o.cao || 1) + n2[j] * y + t[j] * dau * .8)); V.push([...q, ...h, ...c, max(o.ao || .2, 1 - toi(q, h) * .9) * (.66 + .34 * max(0, mo > 2.5 ? 1 : y)), o.bong ?? .3, o.sang || 0, kh, kh, 0, o.vet || 0]); } });
    for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const a = b0 + i * (K + 1) + k, b = a + K + 1; T.push(a, a + 1, b, a + 1, b + 1, b); }
    if (!o.kin) for (const [i, dao] of [[0, 0], [L - 1, 1]]) for (let k = 1; k < K; k++) { const a = b0 + i * (K + 1); dao ? T.push(a, a + k, a + k + 1) : T.push(a, a + k + 1, a + k); }
  });
  // hinh(góc) -> [x, y] viền miếng; cao(x, y): mặt cong chung; h: gờ nổi thêm; nằm ở at trên khối f, hướng n
  const vien = (khop, mau, f, at, n, hinh, o = {}) => viec.push((V, T) => {
    const S = o.canh || 22, vg = o.vong || [1.04, 1, .9, .6, .3], c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), M = mtx(xoayTheo(n)), b0 = V.length, h = o.h ?? .01, cao = o.cao || (() => 0); nay = cuaKhop(kh);
    const diem = (a, q) => { const [hx, hy] = hinh(a), x = hx * q, y = hy * q, w = cham(f, [0, 1, 2].map(j => at[j] + M[j * 3] * x + M[j * 3 + 1] * y), n, .5); return cong(w.p, n, q > 1 ? -(o.vay ?? .03) : cao(x, y) + h * sqrt(max(0, 1 - q ** 4))); };
    const mat = (a, q) => { q = min(q, 1); const e = .02, u = diem(a + e, q), v = diem(a - e, q), g = diem(a, min(q + e, 1)), l = diem(a, min(q, .98) - e), N = chuan(tich(cong(g, l, -1), cong(u, v, -1))), s = N[0] * n[0] + N[1] * n[1] + N[2] * n[2]; return s < 0 ? N.map(t => -t) : N; };
    const them = (q, h2, k) => V.push([...q, ...h2, ...c, k * max(.45, 1 - toi(q, h2) * .6), o.bong ?? .3, o.sang || 0, kh, kh, 0, o.vet || 0]);
    vg.forEach((q, i) => { for (let k = 0; k < S; k++) { const a = k / S * 2 * PI; them(diem(a, q), mat(a, q), i === 0 ? .6 : i === 1 ? .85 : 1); } }); if (!o.rong) them(diem(0, 0), n, 1);
    for (let i = 0; i < vg.length; i++) for (let k = 0; k < S; k++) { const a = b0 + i * S + k, b = b0 + i * S + (k + 1) % S, c2 = a + S, d = b + S; if (o.rong && i === vg.length - 1) break; i === vg.length - 1 ? T.push(a, b, b0 + vg.length * S) : T.push(a, b, c2, b, d, c2); }
  });
  m.goi = (V, T, dem) => { let c = T.length; viec.forEach((f, i) => { f(V, T); dem.push(['v' + i, (T.length - c) / 3]); c = T.length; }); if (process.env.DEM) console.log(dem.map(([i, n]) => (m.mieng_[i] ? i + m.xuong_[m.mieng_[i].kh].ten : i) + ':' + n).join(' ')); return goiCu(V, T, dem); };
  return { ong, vien, phien, laDat, tam, tienTam, vanh, bong };
}
const bau = (rx, ry) => a => [cos(a) * rx, sin(a) * ry];
// mắt lá dăm: s 1 là mắt trái (+X), khoé ngoài hơi trễ xuống; tu < 1 thì khoé trong tù
const hinhMat = (s, w, h, ng, tu = 0) => a => { const c = cos(a), v = sin(a), mu = tu && c * s < 0 ? 1 - .75 * tu : 1.55, x = c * w, y = sign(v) * abs(v) ** mu * h, g = -s * ng * D; return [x * cos(g) - y * sin(g), x * sin(g) + y * cos(g)]; };

// con mắt: viền mực, tròng trắng phồng, con ngươi, đốm sáng; kèm mí nhắm
function conMat(m, { vien, ong }, f, s, at, n, { w, h, ng, r, r2, dx = 0, dy = 0, mi, tu = 0, H = .045 }) {
  const g = s * ng * D, dome = (x, y) => { const u = x * cos(g) - y * sin(g), v = x * sin(g) + y * cos(g); return H * sqrt(max(0, 1.08 - (u / w) ** 2 - (v / h) ** 2)); }, M = mtx(xoayTheo(n)), dat = (x, y) => [0, 1, 2].map(j => at[j] + M[j * 3] * x + M[j * 3 + 1] * y), hm = hinhMat(s, w, h, ng, tu);
  vien('mat', 'muc', f, at, n, hinhMat(s, w * 1.13, h * 1.2, ng, tu), { h: .012, bong: .45, vong: [1.03, 1, .8], vay: .05, rong: 1 });
  vien('mat', 'trang', f, at, n, hm, { h: .01, cao: (x, y) => .004 + dome(x, y), bong: .85, canh: 22, vong: [1.04, 1, .75, .4], sang: .06 });
  const xn = -s * dx, k = (a, b) => (x, y) => .012 + dome(x + a, y + b);
  vien('mat', 'muc', f, dat(xn, dy), n, bau(r, r2), { h: .01, cao: k(xn, dy), bong: 1, canh: 18, vong: [1.03, 1, .72] });
  vien('mat', 'trang', f, dat(xn - r * .33, dy + r2 * .36), n, bau(r * .37, r * .37), { h: .01, cao: (x, y) => .008 + k(xn - r * .33, dy + r2 * .36)(x, y), bong: 1, canh: 10, vong: [1.04, 1], sang: .25 });
  // mắt nhắm: mí cùng màu thân phồng che kín, một nét cong
  const W = w * 1.08, Hm = h * 1.1, mc = (x, y) => (H + .012) * sqrt(max(0, 1 - (x / W) ** 2 * .82 - (y / Hm) ** 2 * .82));
  vien('nham', mi, f, at, n, bau(W, Hm), { h: .012, cao: mc, canh: 18, vong: [1.05, 1, .8, .45], vet: 1, vay: .05 });
  ong('nham', 'muc', [-1, -.66, -.33, 0, .33, .66, 1].map(t => { const x = t * w * .86, y = -.02 - h * .3 * (1 - t * t) + h * .12, q = cham(f, dat(x, y), n, .5); return [cong(q.p, n, mc(x, y) + .008), n, .024 - .009 * t * t]; }), { canh: 4, bong: .4 });
}

// ---- vòng sóng dưới chân: nền nước sẫm, tám ngọn sóng cuộn ra ngoài (bốn ngọn mỗi bên), bọt trên đầu sóng ----
function song(m, { ong, tam, bong }, { rx, rz, cao = [.24, .3, .35, .37], thap = .13 }) {
  tam('goc', 'nuoc2', 40, 4, (u, v) => { const a = u * 2 * PI, q = noi([1.0, .985, .93, .8, .3], v) * (1 + .022 * cos(8 * a + PI)), y = noi([.0, .045, .07, .075, .075], v); return [sin(a) * (rx + .205) * q, y, cos(a) * (rz + .205) * q]; }, { kin: 1, non: 0, bong: .6, vet: 0 });
  // mặt cắt ngọn sóng: [lệch ra ngoài, phần chiều cao], đi từ chân ngoài lên mép cuộn rồi xuống phía trong
  const C = congQua([[.15, 0], [.085, .22], [.065, .5], [.105, .78], [.085, .97], [.0, 1.0], [-.08, .8], [-.13, .4], [-.15, .1]], 6), cat = v => { const l = v * (C.length - 1), i = min(C.length - 2, l | 0), t = l - i; return [C[i][0] + (C[i + 1][0] - C[i][0]) * t, C[i][1] + (C[i + 1][1] - C[i][1]) * t]; };
  const diem = (s, w, v) => { const k = min(3, w | 0), t = w - k, a = w * 45 * D, b = sin(PI * t) ** .62, h = thap + (cao[k] - thap) * b, [q, y] = cat(v), n = chuan([sin(a) / rx, 0, cos(a) / rz]), g = q * (.72 + .5 * b); return [s * (sin(a) * rx + n[0] * g), y * h, cos(a) * rz + n[2] * g]; };
  for (const [S, s] of [['T', 1], ['P', -1]]) {
    bong('chan' + S, [0, 1, 2, 3].map(k => { const a = (22.5 + k * 45) * D; return cau([s * sin(a) * rx, cao[k] * .4, cos(a) * rz], [.24, cao[k] * .58, .12], { xoay: [0, s * atan2(sin(a) / rx, cos(a) / rz) / D, 0] }); }));
    const tan = w => { const k = min(3, w | 0), t = w - k; return k + t - .07 * sin(2 * PI * t); }; // dồn điểm về hai khe
    tam('chan' + S, 'nuoc', 32, 8, (u, v) => diem(s, tan(u * 4), v), { dao: s < 0 ? 1 : 0, non: .004, bong: .6, vet: 0, nhom: 'nuoc' });
    for (let k = 0; k < 4; k++) { const P = []; for (let i = 0; i <= 6; i++) { const t = .2 + .6 * i / 6, w = k + t, p = diem(s, w, .53), a = cong(diem(s, w + .01, .53), diem(s, w - .01, .53), -1), b = cong(diem(s, w, .55), diem(s, w, .51), -1), n = chuan(tich(a, b).map(q => q * s)); P.push([cong(p, n, .0), n, .042 - .03 * abs(i / 3 - 1) ** 1.6]); } ong('chan' + S, 'bot', P, { bong: .6, ao: .8, cao: .7 }); }
  }
}
// bộ khớp chung
const khung = (m, { than, dau, mat, tayT, tayP, chan }) => m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', than).khop('dau', 'than', dau).khop('mat', 'dau', mat).khop('nham', 'dau', mat).khop('tayT', 'than', tayT).khop('tayP', 'than', tayP).khop('chanT', 'goc', chan).khop('chanP', 'goc', [-chan[0], chan[1], chan[2]]);
// mái chèo: cán từ a tới b, lưỡi dẹt từ b tới c, mặt lưỡi hướng n
function cheo(m, { ong }, khop, a, b, c, { r = .036, rong = .125, dy = .042, n = [0, 0, 1] }) {
  const u = chuan(cong(c, b, -1)), L = hypot(...cong(c, b, -1)), e = chuan(tich(u, n)), w = tich(e, u);
  const luoi = tuy((x, y, z) => { const p = [x - b[0], y - b[1], z - b[2]], t = (p[0] * u[0] + p[1] * u[1] + p[2] * u[2]) / L, v = p[0] * e[0] + p[1] * e[1] + p[2] * e[2], h = p[0] * w[0] + p[1] * w[1] + p[2] * w[2], q = min(1, max(0, t)), bw = rong * (.34 + .66 * sin(PI * min(1, (q * .86 + .07)) ** 1.25)); return smax(smax(abs(v) - bw, abs(h) - dy * (1 - .35 * (v / rong) ** 2), .05), max(-t - .02, t - 1) * L, .08) * .85; }, [0, 1, 2].map(i => min(b[i], c[i]) - rong), [0, 1, 2].map(i => max(b[i], c[i]) + rong));
  m.mieng(khop, 'go', [luoi], { o: .034, non: .005, sai: .005 });
  m.mieng(khop, 'go2', [que(a, tron2(b, c, .3), r), cau(a, r * 1.45)], { o: .03, non: .003, k: .03, sai: .005 });
  for (const s of [1, -1]) ong(khop, 'go2', [.02, .3, .6, .88].map((t, i) => [cong(tron2(b, c, t), w, s * (dy - .006)), w.map(v => v * s), .033 - i * .008]), { canh: 3, cao: .62 }); // sống giữa lưỡi chèo
}
const vongDay = (ong, khop, mau, tam, u, v, R, r, o = {}) => { const P = [], N = o.n || 14; for (let i = 0; i <= N; i++) { const a = i / N * 2 * PI, h = cong(u.map(t => t * cos(a)), v, sin(a)); P.push([cong(tam, h, R), h, r]); } ong(khop, mau, P, { mo: 180, canh: 5, kin: 1, ...o }); }; // vòng dây buộc

// ===================== Thúng Chai =====================
async function lamThung() {
  const m = new Mo('thung', { mau: { nan: '#d9a354', nan2: '#a67236', vanh: '#efc27a', go: '#e6b566', go2: '#a06a2c', long: '#4a2f22', nuoc: '#4fa6cc', nuoc2: '#2f7fa8', bot: '#dff3f4', trang: '#fffdf2', muc: '#2a1820', ma: '#e58a62', do: '#e4574c', vang: '#f7cf3c', day: '#f0dcae', bau: '#b7b44e', sao: '#f08a4b', ca: '#6f9fba', ca2: '#e9eff0' }, o: .04, k: .03, non: .007, bong: .3, sai: .004 }), v = doNghe(m), { ong, vien } = v;
  const EY = .635, EX = .27;
  khung(m, { than: [0, .22, 0], dau: [0, EY, .66], mat: [0, EY, .66], tayT: [.7, .95, .06], tayP: [-.68, 1.07, .04], chan: [.4, .08, 0] });
  m.khop('que', 'than', [.2, .7, -.2]).khop('chong', 'que', [.31, 1.47, -.15]).khop('ca', 'than', [-.08, .8, .02]);
  song(m, v, { rx: .72, rz: .7 });
  // thân thúng: đáy bầu, hông gần đứng để mặt không bị vành che khi nhìn từ trên
  const vo = tien([0, 0, 0], [[0, .05], [.36, .05], [.56, .17], [.675, .35], [.71, .52], [.71, .72], [.69, .92], [.61, .92], [.6, .7], [.52, .6], [0, .6]], .02), dac = tien([0, 0, 0], [[0, .05], [.36, .05], [.56, .17], [.675, .35], [.71, .52], [.71, .72], [.69, .92], [0, .92]], .02);
  v.bong('than', vo); v.tienTam('than', 'nan', [[.42, .1], [.56, .17], [.675, .35], [.71, .52], [.71, .72], [.69, .94]].map(([r, y]) => [r + .02, y]), 40, 8, { non: .012 });
  v.tienTam('than', 'long', [[.0, .655], [.3, .655], [.5, .66], [.58, .73], [.6, .84], [.63, .96]], 28, 5, { dao: 1, non: .006, bong: .15 });
  v.vanh('than', 'vanh', [0, .945, 0], .69, .08, 40, 8, { non: .013 }); v.bong('than', vong([0, .945, 0], .69, .078));
  // nan đan chéo: chín con đất mỗi chiều, chỗ trên chỗ dưới
  { const N = 9, W = 1.02, buoc = 2 * PI / N / (2 * W), doc = [[.36, .05], [.56, .17], [.675, .35], [.71, .52], [.71, .72], [.69, .9]].map(([r, y]) => [r + .02, y]), len = [0]; for (let i = 1; i < doc.length; i++) len.push(len[i - 1] + hypot(doc[i][0] - doc[i - 1][0], doc[i][1] - doc[i - 1][1]));
    for (let i = 0; i < N; i++) for (const s of [1, -1]) { const P = []; for (let j = 0; j <= 8; j++) { const t = j / 8, l = (.26 + .74 * t) * len[len.length - 1]; let k = 1; while (k < doc.length - 1 && len[k] < l) k++; const u = (l - len[k - 1]) / (len[k] - len[k - 1]), y = doc[k - 1][1] + (doc[k][1] - doc[k - 1][1]) * u, a = (i + .5) / N * 2 * PI + s * (t - .5) * W, q = cham(dac, [0, y, 0], [sin(a), 0, cos(a)]); P.push([cong(q.p, q.n, -.008 + s * .011 * cos(PI * (t - .5) / buoc)), q.n, .042]); } ong('than', 'nan2', P, { canh: 3, cao: .62, bong: .25 }); } }
  // dây buộc vành
  for (let i = 0; i < 10; i++) { const a = (i + .5) / 10 * 2 * PI, P = []; for (let j = 0; j <= 6; j++) { const g = (-70 + j / 6 * 250) * D, b = a + (j / 6 - .5) * .16, h = [sin(b) * cos(g), sin(g), cos(b) * cos(g)]; P.push([[sin(b) * .69 + h[0] * .08, .945 + h[1] * .08, cos(b) * .69 + h[2] * .08], h, .034]); } ong('than', 'go2', P, { canh: 3, cao: .6 }); }
  // mặt
  const mat = phong(dac, .012);
  for (const s of [1, -1]) { const q = cham(mat, [s * EX, EY, 0], [0, 0, 1]), n = chuan([q.n[0] * .9, .06, q.n[2]]); conMat(m, v, mat, s, q.p, n, { w: .18, h: .126, ng: 14, r: .08, r2: .09, dx: .012, mi: 'nan', H: .04 });
    const g = cham(mat, [s * .47, .465, 0], [s * .6, 0, 1]); vien('than', 'ma', mat, g.p, g.n, bau(.085, .052), { h: .012, canh: 16, vong: [1.05, 1, .6], vet: 1 }); }
  ong('than', 'muc', [-1, -.6, -.2, .2, .6, 1].map(t => { const x = t * .115, q = cham(mat, [x, .455 - .068 * (1 - t * t), 0], [0, 0, 1]); return [cong(q.p, q.n, .008), q.n, .024 - .008 * t * t]; }), { bong: .4 });
  // lòng thúng: cuộn dây chão, mớ cá vừa kéo lên
  const LY = .66; for (const [x, y, z, R, q] of [[-.1, .045, .02, .27, .056], [-.09, .125, .01, .25, .052]]) { v.vanh('than', 'day', [x, LY + y, z], R, q, 20, 6, { non: .008 }); v.bong('than', vong([x, LY + y, z], R, q)); }
  ong('than', 'day', [[.12, .12, .17], [.24, .1, .26], [.37, .05, .24], [.45, .03, .12]].map(([x, y, z]) => [[x, LY + y, z], [0, 1, 0], .046]), { canh: 5, mo: 150, vet: 1 });
  const ca = (khop, tam, xoay, to, o) => { const M = mtx(xoay), f = p => [0, 1, 2].map(i => tam[i] + (M[i * 3] * p[0] + M[i * 3 + 1] * p[1] + M[i * 3 + 2] * p[2]) * to); // cá nục nằm nghiêng, đầu về +Z cục bộ, lưng về +X
    m.mieng(khop, 'ca', [day([[.0, 0, .26], [.012, 0, .13], [.008, 0, -.05], [0, .01, -.22]].map(f), [.034, .082, .072, .03].map(r => r * to), { n: 2 }), que(f([0, .015, -.21]), f([.14, .03, -.36]), .04 * to, .022), que(f([0, .015, -.21]), f([-.14, .03, -.36]), .04 * to, .022), que(f([.06, 0, .07]), f([.13, 0, -.05]), .03 * to, .014)], { k: .035, o: .036, non: .003, bong: .6, sai: o });
    m.mieng(khop, 'ca2', [day([[-.03, .008, .2], [-.042, .012, .1], [-.034, .012, -.05], [-.012, .012, -.17]].map(f), [.026, .064, .055, .02].map(r => r * to), { n: 2 })], { k: .02, o: .036, non: .002, bong: .6, sai: o });
    const g = f([.014, .06, .185]); vien(khop, 'muc', cau(f([.006, 0, .18]), .066 * to), g, [M[1], M[4], M[7]], bau(.024, .024), { canh: 8, vong: [1.1, 1], h: .012, bong: 1 }); };
  ca('ca', [-.1, .87, .1], [-8, 62, 0], 1.2, .005); ca('than', [.36, .75, -.06], [12, 172, 10], .95, .0065); ca('than', [-.22, .8, -.33], [-14, -72, -12], .95, .0065);
  v.phien('than', 'sao', [.28, .7, .34], [1, 0, 0], [0, 0, -1], Array.from({ length: 15 }, (_, i) => { const a = (i + .8) / 15 * 2 * PI, q = i % 3 === 0 ? .075 : .145; return [sin(a) * q, cos(a) * q]; }), .04, { vet: 1 }); // sao biển
  // chong chóng cắm trong thúng: que và bốn cánh (quay quanh Z của khớp chong)
  const HB = [.31, 1.47, -.15]; m.mieng('que', 'go2', [que([.2, .62, -.24], [.305, 1.47, -.205], .034, .028)], { o: .03, non: .003 });
  { const R = .275; for (let i = 0; i < 4; i++) { const a = i * 90 + 45, M = mtx([0, 0, a]), M2 = mtx([22, 0, 0]);
      m.mieng('chong', 'do', [tuy((x, y, z) => { x -= HB[0]; y -= HB[1]; z -= HB[2]; const p = [M[0] * x + M[3] * y, M[1] * x + M[4] * y, z], q = [p[0], M2[4] * p[1] + M2[7] * p[2], M2[5] * p[1] + M2[8] * p[2]]; const u = q[0], w = q[1]; return smax(smax(max(u - R - (w * .28), -u - .01), max(w - .035 - u * .36, -w - .03 - u * .42), .045), abs(q[2]) - .026, .03); }, HB.map(v => v - R * 1.25), HB.map(v => v + R * 1.25))], { o: .034, non: .003, sai: .005, bong: .45 }); } }
  m.mieng('chong', 'vang', [cau([HB[0], HB[1], HB[2] + .02], [.06, .06, .055])], { o: .034, non: .002, bong: .5, sai: .005 });
  // mái chèo gác vành (tayP), phao buộc dây vắt vành (tayT)
  cheo(m, v, 'tayP', [-.5, .78, .06], [-.8, 1.26, .02], [-.99, 1.7, -.02], { rong: .155, n: [-.45, .2, 1] });
  vongDay(ong, 'than', 'day', [-.685, 1.075, .035], [0, 0, 1], chuan([.85, .53, 0]), .056, .026);
  // quả bầu khô đựng nước, treo dây vắt qua vành: tay trái của thúng
  ong('tayT', 'day', congQua([[.6, .9, .05], [.69, 1.045, .055], [.81, 1.0, .063], [.87, .86, .07]], 3).map(p => [p, [0, 0, 1], .033]), { canh: 6, mo: 180 });
  v.tienTam('tayT', 'bau', [[.0, -.3], [.09, -.285], [.135, -.19], [.115, -.09], [.062, -.03], [.075, .03], [.06, .085], [.028, .115], [.0, .12]], 14, 9, { at: [.875, .76, .075], xoay: [0, 0, 7], non: .012 }); v.bong('tayT', cau([.89, .57, .075], .13));
  vongDay(ong, 'tayT', 'do', [.878, .735, .075], [1, 0, 0], [0, 0, 1], .066, .026, { n: 10, canh: 4 });
  m.diem = { cao: 1.72, tam: [0, .58, 0], mieng: [0, .44, .76], tay: [-.96, 1.6, -.01], beo: .8, long: [0, .8, 0] };
  return xuat(m);
}

// ===================== vỏ thuyền dùng chung cho hai nhánh =====================
// w: hướng ngang mạn, l: hướng dọc. Mặt bằng là hai cung tròn chụm nhọn ở mũi: hypot(|w| + d, l * k) = r(y)
function voThuyen({ d, R, k, y0, ky, fl = 0, fl2 = 0, lc = 0, ys, san, day: DV = .09, cat = null, ngang = 0 }) {
  const rr = (y, sf) => y < y0 ? sqrt(max(d * d + .004, R * R - ((y0 - y) * ky) ** 2)) : R + (fl + fl2 * sf * sf) * (y - y0), ra = (w, y, l) => ngang ? [l, y, w] : [w, y, l];
  // t: -1 đuôi .. 1 mũi, off: đẩy ra ngoài (âm: vào trong)
  const pt = (s, t, y, off = 0, tho = 0) => { const sf0 = Math.sin(t * Math.acos(d / R)), r = rr(y, sf0) + off, fm = Math.acos(min(.999, d / r)); let f = t * fm; if (cat != null) { const f0 = asin(max(-1, (cat - off * .9 - lc) * k / r)); f = f0 + (fm - f0) * (t + 1) / 2; } const p = [s * (r * cos(f) - d), y, r * sin(f) / k + lc]; return tho ? p : ra(...p); };
  const l0 = t => pt(1, t, y0, 0, 1)[2];
  const val = (w, y, l) => { const L = (l - lc) * k, q = hypot(abs(w) + d, L); return (y < y0 ? hypot(q, (y0 - y) * ky) - R : q - rr(y, L / q)) * .85; };
  const f = (x, y, z, them = 0) => { const w = ngang ? z : x, l = ngang ? x : z; let v = val(w, y, l); if (cat != null) v = smax(v, cat - l, .03); return v; };
  const dac = tuy((x, y, z) => { const v = f(x, y, z); return max(v, .02 - y); }, [-1.3, 0, -1.3], [1.3, 1.6, 1.3]);
  const ma = tuy((x, y, z) => { const l = ngang ? x : z, v = f(x, y, z), g = max(v, .02 - y, y - ys(l)); return max(g, -max(v + DV, san - y)); }, ngang ? [-1.05, 0, -.55] : [-.8, 0, -.9], ngang ? [1.05, 1.2, .55] : [.8, 1.4, .95]);
  return { pt, l0, dac, ma, ys, ra, rr };
}
// dựng mặt vỏ: duong: [[đẩy ra, y tính từ mép (âm) hoặc y tuyệt đối nếu tuyet]...] từ dưới lên ở mặt ngoài
function matVo(m, { tam }, V, khop, mau, duong, nu, o = {}) {
  const n = duong.length - 1, L = (o.min ? (o.nv || n) : n); const yt = (q, l) => q[2] ? q[1] : V.ys(l) + q[1];
  for (const s of [1, -1]) tam(khop, mau, nu, L, (u, v) => { const t = -1 + 2 * u, l = V.l0(t), i = min(n - 1, v * n | 0), f = v * n - i, a = duong[i], b = duong[i + 1]; return V.pt(s, t, yt(a, l) + (yt(b, l) - yt(a, l)) * f, a[0] + (b[0] - a[0]) * f); }, { dao: (s > 0) !== !!o.lat, ...o });
}

// ===================== Thuyền Mắt =====================
async function lamThuyen() {
  const m = new Mo('thung1', { mau: { xanh: '#2f86c0', xanh2: '#1b567f', do: '#cf3f2b', kem: '#fff3d6', go: '#d9a354', go2: '#a06a2c', go3: '#7a4a24', vang: '#f0b42e', vang2: '#c98412', nuoc: '#4fa6cc', nuoc2: '#2f7fa8', bot: '#dff3f4', trang: '#fffdf2', muc: '#2a1820', co: '#f7cf3c', la: '#6db04c', luoi: '#3f9c86', luoi2: '#2c7466', cam: '#ee9a35', san: '#c08a4c', long: '#4a2f22', vanh: '#efc27a', lop: '#3a3440' }, o: .04, k: .03, non: .006, bong: .35, sai: .005 }), v = doNghe(m), { ong, vien, tam, phien } = v;
  const EY = .655, CZ = -.1, SAN = .8;
  khung(m, { than: [0, .25, 0], dau: [0, EY, .66], mat: [0, EY, .6], tayT: [.7, 1.08, .11], tayP: [-.7, 1.08, .11], chan: [.42, .08, 0] });
  m.khop('cot', 'than', [0, SAN, CZ]).khop('duoi', 'than', [0, .6, -.72]);
  song(m, v, { rx: .7, rz: .76, cao: [.23, .31, .37, .38] });
  const ys = l => l > 0 ? 1.04 + .2 * (l / .79) ** 2.2 : 1.04 + .07 * (l / .7) ** 2;
  const V = voThuyen({ d: .36, R: 1.08, k: 1.15, y0: .6, ky: 1.12, fl: .05, lc: -.1, ys, san: SAN, day: .1, cat: -.68 });
  v.bong('than', V.ma);
  // vỏ xanh, đai đỏ ôm mép, lòng gỗ
  const Y = [.06, .16, .28, .42, .58, .72]; matVo(m, v, V, 'than', 'xanh', [...Y.map(y => [0, y, 1]), [0, -.1]], 22, { non: .012 });
  matVo(m, v, V, 'than', 'do', [[-.006, -.175], [.024, -.155], [.028, -.02], [.004, .018], [-.06, .02], [-.095, -.01]], 22, { non: .006 });
  matVo(m, v, V, 'than', 'go2', [[-.09, 0], [-.1, -.12], [-.1, -.42]], 14, { non: .004, bong: .2 });
  // tấm lái phía sau
  const ZS = -.68, lai = (mau, duong, nu, o = {}) => { const n = duong.length - 1, y1 = q => q[2] ? q[1] : ys(ZS) + q[1]; tam('than', mau, nu, n, (u, w) => { const i = min(n - 1, w * n | 0), f = w * n - i, a = duong[i], b = duong[i + 1], y = y1(a) + (y1(b) - y1(a)) * f, off = a[0] + (b[0] - a[0]) * f, X = V.pt(1, -1, y, min(off, 0) * 1.0)[0] + max(0, off); return [(u * 2 - 1) * X, y, ZS - off * .9]; }, { dao: 1, ...o }); };
  lai('xanh', [...Y.map(y => [0, y, 1]), [0, -.1]], 10, { non: .012 }); lai('do', [[-.006, -.2], [.024, -.175], [.028, -.02], [.004, .018], [-.06, .02], [-.095, -.01]], 10); lai('go2', [[-.09, 0], [-.1, -.12], [-.1, -.42]], 8, { bong: .2 });
  // sọc kem vòng quanh dưới đai đỏ
  for (const s of [1, -1]) { const P = []; for (let i = 0; i <= 14; i++) { const t = -1 + 1.93 * i / 14, l = V.l0(t), p = V.pt(s, t, ys(l) - .205, 0), q = V.pt(s, t, ys(l) - .205, .05); P.push([p, chuan(cong(q, p, -1)), .03 * (i === 14 ? .6 : 1)]); } ong('than', 'kem', P, { canh: 3, cao: .7 }); }
  ong('than', 'kem', [-1, -.5, 0, .5, 1].map(t => [[t * .53, ys(ZS) - .205, ZS], [0, 0, -1], .03]), { canh: 3, cao: .7 });
  // vân sóng kem đắp trên tấm lái
  for (const s of [1, -1]) for (const [x, y, k] of [[.2, .7, 1], [.36, .7, 1], [.28, .58, 1]]) { const P = []; for (let i = 0; i <= 5; i++) { const a = (i / 5) * PI, X = s * (x + cos(a) * .075), Y1 = y + sin(a) * .06, q = cham(V.dac, [X, Y1, CZ], [0, 0, -1]); P.push([q.p, [0, 0, -1], .024 - .01 * abs(i / 2.5 - 1)]); } ong('than', 'kem', P, { canh: 3, cao: .8 }); }
  // sàn ván
  { const X = z => { const q = V.pt(1, 0, SAN, -.09); let a = -1, b = 1; for (let i = 0; i < 20; i++) { const c = (a + b) / 2; V.pt(1, c, SAN, -.09)[2] < z ? a = c : b = c; } return V.pt(1, (a + b) / 2, SAN, -.09)[0]; }, zc = z => -.6 + z * 1.284; tam('than', 'san', 8, 8, (u, w) => { const z = zc(w); return [(u * 2 - 1) * X(z), SAN, z]; }, { dao: 1, non: .01, bong: .25 });
    for (const x of [-.42, -.21, 0, .21, .42]) { let z1 = .6; while (X(z1) < abs(x) + .02) z1 -= .02; ong('than', 'go3', [0, .5, 1].map(t => [[x, SAN - .004, -.58 + (z1 + .58) * t], [0, 1, 0], .016]), { canh: 3, cao: .7 }); } }
  // sống mũi và búp vàng trên mũi
  const mui = y => V.pt(1, .999, y, 0)[2]; { const P = []; for (let i = 0; i <= 8; i++) { const y = .425 + (1.27 - .425) * i / 8; P.push([[0, y, mui(y) - .005], [0, i ? .05 : -.3, 1], .05 - .012 * (1 - i / 8)]); } ong('than', 'go2', P, { canh: 6, mo: 150, vet: 1 }); }
  m.mieng('than', 'vang', [day([[0, 1.2, .8], [0, 1.35, .87], [0, 1.5, .87], [0, 1.7, .78]], [.075, .125, .1, .014], { n: 4 })], { o: .038, non: .006, bong: .5, sai: .003 });
  for (const s of [1, -1]) ong('than', 'vang2', [[1.24, .815, .065], [1.35, .87, .118], [1.47, .875, .1], [1.6, .84, .05]].map(([y, z, r], i) => [[s * r, y, z], [s, 0, 0], .042 - .007 * i]), { canh: 3, cao: .7 });
  // mặt trên hai má mũi
  const mat = phong(V.dac, .008);
  for (const s of [1, -1]) { const q = cham(mat, [s * .35, EY, CZ], [s * .42, 0, 1]), n = chuan([q.n[0], .04, q.n[2]]); conMat(m, v, mat, s, q.p, n, { w: .215, h: .15, ng: 12, r: .1, r2: .112, dx: .02, mi: 'xanh', H: .045 });
    const A = [[.64, .80, .016], [.55, .865, .03], [.43, .89, .037], [.3, .865, .036], [.19, .81, .02]]; ong('dau', 'muc', A.map(([x, y, r]) => { const g = cham(mat, [0, y, CZ], [s * sin(x * 1.75), 0, cos(x * 1.75)]); return [cong(g.p, g.n, .004), g.n, r]; }), { canh: 4, bong: .4 }); }
  // miệng cười vắt qua mũi, cằm sơn đỏ
  const mieng = a => .455 - .085 * (1 - (a / 40) ** 2), tren = (a, y, o) => { const g = cham(mat, [0, y, CZ], [sin(a * D), 0, cos(a * D)]); return [cong(g.p, g.n, o), g.n]; };
  tam('than', 'do', 20, 3, (u, w) => { const a = (u * 2 - 1) * 38; { const y0 = .2 + (mieng(a) - .2) * abs(a / 38) ** 5 * .98; return tren(a, y0 + (mieng(a) - y0) * w, .006)[0]; }; }, { non: .003 });
  { const P = []; for (let i = 0; i <= 12; i++) { const a = -40 + 80 * i / 12, [p, n] = tren(a, mieng(a), .012); P.push([p, n, .031 - .014 * (a / 40) ** 2]); } ong('than', 'muc', P, { canh: 4, bong: .4 }); }
  // cột buồm nhỏ, ba dây cờ
  m.mieng('cot', 'go2', [que([0, SAN - .02, CZ], [0, 1.86, CZ], .05, .038), cau([0, 1.87, CZ], .055)], { o: .036, non: .004, sai: .005 });
  { const DAU = [0, 1.82, CZ], den = [[V.pt(1, -.12, 1.04, -.04), 0], [V.pt(-1, -.12, 1.04, -.04), 1], [[0, 1.11, -.66], 2]], MC = ['do', 'co', 'la'];
    for (const [B, i0] of den) { const g = t => cong(tron2(DAU, B, t), [0, 1, 0], -.10 * 4 * t * (1 - t) * .5), P = []; for (let i = 0; i <= 6; i++) P.push([g(i / 6), [0, 1, 0], .018]); ong('cot', 'kem', P, { canh: 4, mo: 180 });
      const h = chuan([B[0] - DAU[0], 0, B[2] - DAU[2]]); [.22, .5, .78].forEach((t, i) => { const a = g(t - .125), b = g(t + .125), c = cong(g(t + .015), [0, 1, 0], -.3), e1 = h, e2 = [0, 1, 0], o = g(t), f = q => [(q[0] - o[0]) * h[0] + (q[2] - o[2]) * h[2], q[1] - o[1]], bo = (p, q, k = .2) => p.map((x, j) => x + (q[j] - x) * k), [A, C, E] = [a, b, c].map(f); phien('cot', MC[(i + i0) % 3], cong(o, [0, 0, 0]), e1, e2, [bo(A, E, .12), bo(E, A, .13), bo(E, C, .13), bo(C, E, .12), bo(C, A, .1), bo(A, C, .1)], .024, { vet: 1 }); }); } }
  // đồ trên sàn: thúng con úp nghiêng phía lái (con thuyền này từng là cái thúng), lưới xanh phía mũi
  { const at = [.03, SAN + .16, -.42], xoay = [26, 0, -8]; v.tienTam('than', 'go', [[.04, -.15], [.13, -.13], [.19, -.03], [.2, .08]], 18, 4, { at, xoay }); v.tienTam('than', 'long', [[0, -.06], [.12, -.055], [.17, .0], [.185, .08]], 14, 3, { at, xoay, dao: 1, non: .003 }); const M = mtx(xoay); { const P = []; for (let i = 0; i <= 18; i++) { const a = i / 18 * 2 * PI, h = [sin(a), 0, cos(a)], X = p => [0, 1, 2].map(j => M[j * 3] * p[0] + M[j * 3 + 1] * p[1] + M[j * 3 + 2] * p[2]); P.push([cong(at, X([sin(a) * .195, .085, cos(a) * .195])), X([0, 1, 0]), .036]); } ong('than', 'vanh', P, { kin: 1, mo: 180, canh: 5 }); }
    for (let i = 0; i < 7; i++) for (const s of [1, -1]) ong('than', 'go2', [0, .5, 1].map(t => { const a = (i + .5) / 7 * 2 * PI + s * (t - .5) * .7, r = noi([.135, .19, .2], t) + .006, y = noi([-.12, -.03, .06], t), X = p => [0, 1, 2].map(j => M[j * 3] * p[0] + M[j * 3 + 1] * p[1] + M[j * 3 + 2] * p[2]); return [cong(at, X([sin(a) * r, y, cos(a) * r])), X([sin(a), 0, cos(a)]), .017]; }), { canh: 3, cao: .7 }); v.bong('than', cau(at, .17)); }
  { const at = [0, SAN - .02, .27], hh = (a, t) => { const r = (.27 + .03 * sin(3 * a + 1)) * sin(t * PI / 2), y = .17 * cos(t * PI / 2) ** .8 + .018 * sin(5 * a) * sin(t * PI); return [at[0] + sin(a) * r, at[1] + y, at[2] + cos(a) * r * .8]; }; tam('than', 'luoi', 20, 5, (u, w) => hh(u * 2 * PI, 1 - w * .999), { kin: 1, non: .016 }); v.bong('than', cau(at, [.27, .16, .21]));
    for (let i = 0; i < 6; i++) for (const s of [1, -1]) ong('than', 'luoi2', [0, .33, .66, 1].map(t => { const a = (i / 6 + s * t * .13) * 2 * PI, p = hh(a, 1 - t * .85); return [p, chuan([sin(a) * (1 - t), .25 + t, cos(a) * (1 - t)]), .014]; }), { canh: 2, mo: 90 });
    for (const a of [.5, 1.7, 3.1, 4.5, 5.6]) { const p = hh(a, .92), t = [cos(a), 0, -sin(a)]; ong('than', 'cam', [-1, -.5, .5, 1].map(k => [cong(cong(p, t, k * .05), [sin(a), 1, cos(a)], .012), [0, 1, 0], abs(k) === 1 ? .022 : .04]), { canh: 5, mo: 160 }); } }
  // bánh lái (duoi), lốp chống va hai mạn
  m.mieng('duoi', 'go3', [hop([0, .52, -.79], [.03, .26, .085], .028), que([0, .7, -.76], [0, 1.2, -.72], .032, .03), que([0, 1.2, -.72], [0, 1.24, -.5], .03, .026)], { o: .034, non: .004, k: .04, sai: .005 });
  for (const s of [1, -1]) { const t = -.6, p = V.pt(s, t, .7, .035), n = chuan(cong(V.pt(s, t, .7, .1), p, -1)), u = [n[2], 0, -n[0]]; vongDay(ong, 'than', 'lop', p, u, [0, 1, 0], .1, .042, { n: 12, canh: 5 }); const l = V.l0(t); ong('than', 'kem', [[.79, .035], [.95, .035], [ys(l) + .02, .02], [ys(l) + .025, -.08]].map(([y, o]) => [V.pt(s, t, y, o), y > 1.0 && o < .03 ? [0, 1, 0] : n, .017]), { canh: 4, mo: 150 }); }
  // hai mái chèo (tay): chuôi thò vào lòng, lưỡi chúc ra ngoài
  for (const [S, s] of [['T', 1], ['P', -1]]) { cheo(m, v, 'tay' + S, [s * .47, 1.36, .05], [s * .92, .82, .17], [s * 1.12, .49, .24], { rong: .135, n: [s * .75, .5, .6], r: .036 }); vongDay(ong, 'than', 'kem', [s * .7, 1.09, .11], [0, 0, 1], chuan([s * .77, .64, 0]), .056, .026, { n: 10, canh: 4 }); }
  m.diem = { cao: 1.93, tam: [0, .7, 0], mieng: [0, .4, .84], tay: [-1.08, .56, .23], beo: .84, mui: [0, 1.5, .87] };
  return xuat(m);
}

// ===================== Ghe Chợ Nổi =====================
async function lamGhe() {
  const m = new Mo('thung2', { mau: { ghe: '#a5633a', ghe2: '#633718', do: '#cf3a2c', do2: '#8e2320', go: '#e0b068', go2: '#a06a2c', tre: '#cfa25e', nuoc: '#5fb4dc', nuoc2: '#2f7fb8', bot: '#e4f6fb', trang: '#ffffff', muc: '#2a1820', ma: '#ee9670', dua: '#4d9a45', dua2: '#2b6330', thom: '#efb033', thom2: '#a96a14', bi: '#ee9335', bi2: '#c56f1e', chuoi: '#f5d14a', la: '#4d9a45', la2: '#2f6a33', nhat: '#8cc665', non: '#f3e3b4', non2: '#cdae6c', day: '#f0dcae', san: '#7a4a28', long: '#d8436a', longx: '#8fbf4a' }, o: .04, k: .03, non: .006, bong: .32, sai: .005 }), v = doNghe(m), { ong, vien, tam, laDat } = v;
  const EY = .605, EX = .265, SAN = .7;
  khung(m, { than: [0, .22, 0], dau: [0, EY, .47], mat: [0, EY, .47], tayT: [.67, 1.06, .3], tayP: [-.67, 1.06, .3], chan: [.45, .08, 0] });
  m.khop('sao', 'than', [.5, .7, -.16]).khop('treo', 'sao', [.84, 1.66, -.02]).khop('treo2', 'sao', [.5, 1.42, -.42]);
  song(m, v, { rx: .84, rz: .56, cao: [.22, .27, .35, .33] });
  const ys = l => .9 + .24 * (abs(l) / .9) ** 2.2, V = voThuyen({ d: .47, R: .96, k: .95, y0: .52, ky: 1.12, fl: .06, fl2: .1, ys, san: SAN, day: .08, ngang: 1 }), LT = { lat: 1 };
  v.bong('than', V.ma);
  matVo(m, v, V, 'than', 'ghe', [[0, .06, 1], [0, .16, 1], [0, .28, 1], [0, .4, 1], [0, .52, 1], [0, -.1]], 24, { non: .012, ...LT });
  matVo(m, v, V, 'than', 'do', [[-.006, -.15], [.024, -.13], [.034, -.03], [.012, .02], [-.05, .025], [-.08, -.01]], 24, { non: .006, ...LT });
  matVo(m, v, V, 'than', 'ghe2', [[-.075, 0], [-.085, -.1], [-.085, -.4]], 14, { non: .003, bong: .2, ...LT });
  { const X = x => { let a = -1, b = 1; for (let i = 0; i < 20; i++) { const c = (a + b) / 2; V.pt(1, c, SAN, -.07)[0] < x ? a = c : b = c; } return V.pt(1, (a + b) / 2, SAN, -.07)[2]; }; tam('than', 'san', 12, 4, (u, w) => { const x = (u * 2 - 1) * .8; return [x, SAN, (1 - 2 * w) * X(x)]; }, { dao: 0, non: .01 }); }
  // nẹp đỏ sậm và đường ván quanh hai mạn; gộc nhọn hai đầu
  for (const s of [1, -1]) for (const [dy, mau, r] of [[-.17, 'do2', .034], [-.31, 'ghe2', .022], [-.49, 'ghe2', .022]]) { const P = []; for (let i = 0; i <= 14; i++) { const t = -.985 + 1.97 * i / 14, y = ys(V.l0(t)) + dy, p = V.pt(s, t, y, 0), q = V.pt(s, t, y, .05); P.push([p, chuan(cong(q, p, -1)), r]); } ong('than', mau, P, { canh: 3, cao: .7 }); }
  for (const s of [1, -1]) { const P = []; for (let i = 0; i <= 6; i++) { const y = .2 + (1.17 - .2) * i / 6; P.push([V.pt(1, s * .998, y, -.012), [s, .1, 0], i === 6 ? .05 : .04 + .02 * i / 6]); } ong('than', 'ghe2', P, { canh: 6, mo: 160, vet: 1 }); }
  // mặt ở mạn trước
  const mat = phong(V.dac, .01);
  for (const s of [1, -1]) { const q = cham(mat, [s * EX, EY, 0], [0, 0, 1]), n = chuan([q.n[0] * .8, .05, q.n[2]]); conMat(m, v, mat, s, q.p, n, { w: .165, h: .135, ng: 6, r: .083, r2: .094, dx: .03, dy: 0, tu: 1, mi: 'ghe', H: .042 });
    const g = cham(mat, [s * .53, .44, 0], [s * .2, 0, 1]); vien('than', 'ma', mat, g.p, g.n, bau(.085, .05), { h: .012, canh: 16, vong: [1.05, 1, .6], vet: 1 }); }
  { const cuoi = (W, H1, H2) => a => { const x = cos(a) * W, y = sin(a) > 0 ? -H1 * (1 - (x / W) ** 2) : -H2 * sqrt(max(0, 1 - (x / W) ** 2)); return [x, y + H2 * .45]; }, q = cham(mat, [0, .375, 0], [0, 0, 1]); vien('than', 'muc', mat, q.p, [0, 0, 1], cuoi(.15, .03, .13), { h: .014, canh: 26, vong: [1.04, 1, .7] }); vien('than', 'trang', mat, q.p, [0, 0, 1], cuoi(.108, .034, .09), { h: .012, cao: () => .014, canh: 22, vong: [1.04, 1, .6], bong: .5 }); }
  // ---- đống trái cây ----
  const quay = (at, xoay) => { const M = mtx(xoay || [0, 0, 0]); return { p: q => [0, 1, 2].map(j => at[j] + M[j * 3] * q[0] + M[j * 3 + 1] * q[1] + M[j * 3 + 2] * q[2]), h: q => [0, 1, 2].map(j => M[j * 3] * q[0] + M[j * 3 + 1] * q[1] + M[j * 3 + 2] * q[2]) }; };
  const dua = (khop, at, xoay, R, mau, mau2, nu, nv, ns, r, o = {}) => { const { p, h } = quay(at, xoay), C = [[0, -.96], [.42, -.88], [.8, -.55], [.98, 0], [.8, .57], [.42, .9], [0, .97]].map(q => q.map(t => t * R)); v.tienTam(khop, mau, C, nu, nv, { at, xoay, non: .006, bong: .5 }); v.bong(khop, cau(at, R * .97)); for (let i = 0; i < ns; i++) ong(khop, mau2, [.1, .26, .42, .58, .74, .9].map((t, j) => { const g = (t - .5) * PI, a = i / ns * 2 * PI + (j % 2 ? .07 : -.07), n = [sin(a) * cos(g), sin(g), cos(a) * cos(g)]; return [p(n.map(q => q * (R * .975))), h(n), r * (1 - 1.3 * abs(t - .5))]; }), { canh: 3, cao: .5, bong: .45 }); if (o.cuong) ong(khop, mau2, [[0, .95, 0], [.03, 1.1, 0], [.1, 1.2, 0]].map((q, i) => [p(q.map(t => t * R)), [0, 0, 1], .024 - i * .003]), { canh: 5, mo: 180 }); };
  const thom = (khop, at, xoay, H, R, nu, nv, ns, nl, o = {}) => { const { p, h } = quay(at, xoay), C = [[0, -1], [.6, -.95], [.93, -.6], [1, 0], [.9, .6], [.55, .95], [0, 1]].map(([a, b]) => [a * R, b * H]), Q = congQua(C, 6), rad = t => { const y = (t * 2 - 1) * H * .96; let k = 1; while (k < Q.length - 1 && Q[k][1] < y) k++; const f = (y - Q[k - 1][1]) / (Q[k][1] - Q[k - 1][1] || 1); return Q[k - 1][0] + (Q[k][0] - Q[k - 1][0]) * f; }; v.tienTam(khop, 'thom', C, nu, nv, { at, xoay, non: .005, bong: .4 }); v.bong(khop, cau(at, [R * .95, H * .95, R * .95], { xoay })); // quả thơm: mắt đan chéo, búi lá
    for (let i = 0; i < ns; i++) for (const s of [1, -1]) { const P = []; for (let j = 0; j <= 6; j++) { const t = .08 + .84 * j / 6, a = i / ns * 2 * PI + s * (t - .5) * 2.3; P.push([p([sin(a) * rad(t) * .995, (t * 2 - 1) * H * .96, cos(a) * rad(t) * .995]), h([sin(a), 0, cos(a)]), o.r || .02]); } ong(khop, 'thom2', P, { canh: 2, mo: 95, cao: .6 }); }
    nl.forEach(([n, len, nga, rong], k) => { for (let i = 0; i < n; i++) { const a = (i + k * .5) / n * 2 * PI + .3, g = nga * D, d = [sin(a) * sin(g), cos(g), cos(a) * sin(g)], b = [sin(a) * R * .22 * (n > 1), H * .86, cos(a) * R * .22 * (n > 1)]; laDat(khop, k % 2 ? 'la2' : 'la', p(b), p(cong(b, d, len)), rong, .028 * (o.d || 1), h([-sin(a) * cos(g), sin(g), -cos(a) * cos(g)]), n > 1 ? -len * .22 : 0, { nv: o.nv || 4 }); } }); };
  dua('than', [-.44, .97, .06], [18, 0, 24], .25, 'dua', 'dua2', 18, 8, 8, .042, { cuong: 1 });
  thom('than', [-.05, 1.05, .1], [5, 0, 4], .27, .19, 16, 8, 6, [[6, .34, 58, .06], [5, .4, 30, .06], [1, .42, 2, .065]], { nv: 3 });
  { const at = [.36, .94, .1], xoay = [10, 0, -12], { p, h } = quay(at, xoay), R = .24, S = 9; tam('than', 'bi', 36, 6, (u, w) => { const a = u * 2 * PI, g = (w * .96 + .02 - .5) * PI, k = 1 - .13 * abs(cos(S * a / 2)) ** 5 * cos(g) ** .5, r = R * cos(g) ** .75 * k; return p([sin(a) * r, sin(g) * R * .8 - .05 * R * (w > .85 ? (w - .85) * 6 : 0), cos(a) * r]); }, { kin: 1, non: .006, bong: .45 }); v.bong('than', cau(at, [R * .95, R * .76, R * .95]));
    for (let i = 0; i < S; i++) ong('than', 'bi2', [.14, .32, .5, .68, .86].map(t => { const a = (i * 2) / S * PI, g = (t - .5) * PI, r = R * cos(g) ** .75 * (1 - .13 * cos(g) ** .5) + .004; return [p([sin(a) * r, sin(g) * R * .8, cos(a) * r]), h([sin(a) * cos(g), sin(g), cos(a) * cos(g)]), .02]; }), { canh: 2, mo: 90, cao: .5 });
    ong('than', 'la', congQua([[0, .75, 0], [.02, .98, 0], [.1, 1.16, .02], [.27, 1.22, .04]], 2).map((q, i) => [p(q.map(t => t * R)), [0, 0, 1], .04 - .002 * i]), { canh: 5, mo: 180, vet: 1 }); }
  // nải chuối phía sau, thanh long kẹp giữa
  for (let i = 0; i < 5; i++) { const x = -.2 + i * .078, g = (i - 2) * .16; ong('than', 'chuoi', congQua([[0, 1.04, -.2, .024], [.12, 1.07, -.265, .046], [.5, 1.01, -.355, .054], [.85, .89, -.375, .042], [1, .82, -.36, .012]], 2).map(([t, y, z, r]) => [[x * (1 + t * .5) + .0, y + .02 * (i % 2), z], [g, .4, -1], r]), { canh: 6, mo: 180, vet: 0, bong: .45 }); } m.mieng('than', 'la2', [que([-.16, 1.03, -.19], [.08, 1.03, -.19], .045)], { o: .036, non: .003 }); v.bong('than', hop([-.04, .9, -.31], [.24, .1, .06]));
  { const at = [.16, .92, .3], xoay = [30, 20, -62]; v.tienTam('than', 'long', [[0, -.11], [.06, -.1], [.088, -.02], [.075, .07], [.0, .12]], 12, 6, { at, xoay, non: .004 }); const { p, h } = quay(at, xoay); for (let i = 0; i < 7; i++) { const a = i * 2.4, y = -.07 + i * .028, r = noi([.075, .088, .07], i / 6); laDat('than', 'longx', p([sin(a) * r * .9, y, cos(a) * r * .9]), p([sin(a) * (r + .045), y + .075, cos(a) * (r + .045)]), .024, .014, h([sin(a), -.4, cos(a)]), 0, { nv: 2 }); } }
  // nón lá treo sau mạn
  { const q = cham(mat, [-.3, .62, 0], [0, 0, -1]), at = cong(q.p, q.n, .02), xoay = [atan2(q.n[2], .18) / D, 0, 0]; const e = xoayTheo(q.n), M = mtx(e), X = a => [0, 1, 2].map(j => M[j * 3] * a[0] + M[j * 3 + 1] * a[1] + M[j * 3 + 2] * a[2]); const non = (R, h) => (u, w) => { const a = u * 2 * PI, r = R * (1 - w * .985); return cong(at, X([cos(a) * r, sin(a) * r, h * w ** 1.08])); }; tam('than', 'non', 20, 4, non(.235, .2), { kin: 1, non: .005 }); for (const w of [0, .28, .56]) { const P = []; for (let i = 0; i <= 14; i++) { const a = i / 14; P.push([non(.235, .2)(a, w), X([cos(a * 2 * PI) * .6, sin(a * 2 * PI) * .6, .8]), w ? .011 : .02]); } ong('than', 'non2', P, { kin: 1, canh: 3 }); } }
  // cây bẹo: sào tre treo hàng
  m.mieng('sao', 'tre', [que([.47, .68, -.15], [.555, 1.8, -.2], .042, .034), ...[.96, 1.22, 1.5, 1.72].map(y => cau([.47 + (y - .68) * .076, y, -.15 - (y - .68) * .045], [.052, .024, .052], { k: .015 }))], { o: .03, non: .003, sai: .005 });
  for (const [a, b] of [[[.5, 1.63, -.215], [.87, 1.665, -.01]], [[.545, 1.45, -.14], [.49, 1.425, -.46]]]) ong('sao', 'go2', [0, .5, 1].map(t => [tron2(a, b, t), [0, 1, 0], .024]), { canh: 5, mo: 180 });
  ong('treo', 'day', [[.84, 1.68, -.02], [.84, 1.56, -.02]].map(p => [p, [0, 0, 1], .013]), { canh: 4, mo: 180 }); thom('treo', [.84, 1.36, -.02], [0, 0, 0], .125, .093, 12, 6, 4, [[5, .13, 48, .03], [1, .15, 0, .03]], { r: .013, d: .7, nv: 3 });
  ong('treo2', 'day', [[.5, 1.44, -.42], [.5, 1.3, -.42]].map(p => [p, [0, 0, 1], .013]), { canh: 4, mo: 180 }); dua('treo2', [.5, 1.2, -.42], [0, 0, 0], .112, 'nhat', 'la2', 12, 6, 5, .022);
  // hai mái chèo ngắn (tay) buộc mép trước
  for (const [S, s] of [['T', 1], ['P', -1]]) { cheo(m, v, 'tay' + S, [s * .58, 1.28, .16], [s * .83, .72, .53], [s * .945, .44, .7], { rong: .115, n: [s * .45, .35, 1], r: .032 }); vongDay(ong, 'than', 'day', [s * .67, 1.07, .3], [1, 0, 0], chuan([0, .55, .83]), .052, .026, { n: 10, canh: 4 }); }
  m.diem = { cao: 1.84, tam: [0, .62, 0], mieng: [0, .4, .55], tay: [-.92, .52, .66], beo: .86, sao: [.555, 1.8, -.2] };
  return xuat(m);
}

const LAM = { thung: lamThung, thung1: lamThuyen, thung2: lamGhe }, chon = process.argv.slice(2); for (const k of Object.keys(LAM)) if (!chon.length || chon.includes(k)) await LAM[k]();
