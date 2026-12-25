// Diều Sáo và hai nhánh: dieu (Diều Sáo), dieu1 (Diều Bão), dieu2 (Diều Giấy Vở). Theo hình vẽ dieu() trong gamenow/art.js và art3.js.
// Cánh diều là một tấm đất dày, uốn cong như cánh buồm (hai cánh vuốt ra sau), lưng có khung tre nổi. Người lơ lửng cách đất chừng 0.27, đuôi lụa hoặc xích giấy chạm đất.
// Chạy: node models/dieu.mjs [khoá...]
import { Mo, xuat, cau, que, tru, vong, day, xoan, tuy, khoet, congQua } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, sqrt, asin, atan2, PI } = Math, D = PI / 180;
const em = (a, b, v) => { v = min(1, max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
const smax = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return max(a, b) + h * h * k * .25; };
const chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); }, xoayTheo = ([a, b, c]) => [-asin(max(-1, min(1, b))) / D, atan2(a, c) / D, 0];
const cong = (p, q, k = 1) => p.map((v, i) => v + q[i] * k);
const cheo = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const MAU = { kem: '#f9ebcd', ngoc: '#4fb3a5', ngoc2: '#2f8077', ngoc3: '#9adccd', do: '#dd4a35', do2: '#a93226', tre: '#dfae5c', tre2: '#b98440', nau: '#7a4a25', nau2: '#4a2a18', den: '#2a1820', trang: '#ffffff', ngocM: '#66c4b4', ma: '#f0988a', mieng: '#93342c', vang: '#f7bb35', mat: '#ffe07a', luc: '#41a295', may: '#1f5650', giay: '#fffcf2', giay2: '#d5dff2', ke: '#8fb2e6', le: '#f0908f', lam: '#4a70c8', lam2: '#33529f', hongG: '#ea6a86', lamG: '#6f94e0' };

// ---- hình phẳng: đường viền bezier bậc hai, đo khoảng cách sẵn vào một lưới cho nhanh ----
const vien = (d, fx, fy) => { const T = d.match(/[MQLZ]|-?[\d.]+/g), P = []; let i = 0, c = '', x = 0, y = 0; const so = () => +T[i++]; while (i < T.length) { if (/[A-Z]/.test(T[i])) c = T[i++]; if (c === 'Z') break; if (c === 'Q') { const a = so(), b = so(), u = so(), v = so(); for (let k = 1; k <= 12; k++) { const t = k / 12, s = 1 - t; P.push([s * s * x + 2 * s * t * a + t * t * u, s * s * y + 2 * s * t * b + t * t * v]); } x = u; y = v; } else { x = so(); y = so(); P.push([x, y]); } } return P.map(([a, b]) => [fx(a), fy(b)]); };
const phang = P => { // khoảng cách có dấu tới đa giác, tra lưới
  const h = .012, R = .2, lo = [0, 1].map(i => min(...P.map(p => p[i])) - R), hi = [0, 1].map(i => max(...P.map(p => p[i])) + R), nx = Math.ceil((hi[0] - lo[0]) / h) + 2, ny = Math.ceil((hi[1] - lo[1]) / h) + 2, F = new Float32Array(nx * ny);
  const f = (x, y) => { let d = 1e9, s = 1; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, ay] = P[i], [bx, by] = P[j], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay, t = min(1, max(0, (wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9))); d = min(d, (wx - ex * t) ** 2 + (wy - ey * t) ** 2); const a = y >= ay, b = y < by, c = ex * wy > ey * wx; if ((a && b && c) || (!a && !b && !c)) s = -s; } return s * sqrt(d); };
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[i + j * nx] = f(lo[0] + i * h, lo[1] + j * h);
  const S = (x, y) => { let a = (x - lo[0]) / h, b = (y - lo[1]) / h; const ra = a < 0 ? -a : a > nx - 1.01 ? a - nx + 1.01 : 0, rb = b < 0 ? -b : b > ny - 1.01 ? b - ny + 1.01 : 0; a = min(nx - 1.01, max(0, a)); b = min(ny - 1.01, max(0, b)); const i = a | 0, j = b | 0, u = a - i, v = b - j, o = i + j * nx; return (F[o] * (1 - u) + F[o + 1] * u) * (1 - v) + (F[o + nx] * (1 - u) + F[o + nx + 1] * u) * v + hypot(ra, rb) * h; };
  return { S, lo: lo.map(v => v + R), hi: hi.map(v => v - R) };
};
// tấm đất dày uốn cong: hình phẳng P, w: bề rộng mép vê tròn, t(x,y): nửa bề dày, zc(x,y): mặt giữa
const tam = (P, w, t, zc) => {
  const { S, lo, hi } = phang(P), Z = []; for (let i = 0; i <= 24; i++) for (let j = 0; j <= 24; j++) { const x = lo[0] + (hi[0] - lo[0]) * i / 24, y = lo[1] + (hi[1] - lo[1]) * j / 24; Z.push(zc(x, y) - t(x, y), zc(x, y) + t(x, y)); }
  const d = (x, y, z) => { const e = max(S(x, y) + w, 0) / w, q = t(x, y); return (hypot(e, (z - zc(x, y)) / q) - 1) * min(w, q) * .86; };
  const nua = (x, y) => t(x, y) * sqrt(max(0, 1 - (max(S(x, y) + w, 0) / w) ** 2));
  const o = { S, d, lo: [...lo, min(...Z)], hi: [...hi, max(...Z)], zc, truoc: (x, y, e = 0) => [x, y, zc(x, y) + nua(x, y) + e], sau: (x, y, e = 0) => [x, y, zc(x, y) - nua(x, y) - e] };
  o.phap = (x, y, s = 1) => { const f = s > 0 ? o.truoc : o.sau, h = .012, a = f(x + h, y), b = f(x - h, y), c = f(x, y + h), g = f(x, y - h); return chuan(cheo(cong(a, b, -1), cong(c, g, -1))).map(v => v * s); };
  // phần của tấm nằm trong vùng r(x,y,z) < 0, nhô thêm e
  o.phan = (r, e = 0, k = .012, bao = {}) => tuy((x, y, z) => smax(d(x, y, z) - e, r(x, y, z), k), [0, 1, 2].map(i => max(o.lo[i] - e, (bao.lo || [])[i] ?? -9)), [0, 1, 2].map(i => min(o.hi[i] + e, (bao.hi || [])[i] ?? 9)));
  return o;
};
// dải lụa: con đất vê dẹt theo bề ngang X (rong lần bề dày)
const dai = (pts, r, rong) => { const p = day(pts.map(([x, y, z]) => [x / rong, y, z]), r, { n: 6 }); return tuy((x, y, z) => p.d(x / rong, y, z), [p.lo[0] * rong, p.lo[1], p.lo[2]], [p.hi[0] * rong, p.hi[1], p.hi[2]]); };
const lat = P => P.map(([x, ...r]) => [-x, ...r]);
const theoY = ds => y => { if (y <= ds[0][0]) return ds[0][1]; for (let i = 1; i < ds.length; i++) if (y <= ds[i][0]) { const [a, u] = ds[i - 1], [b, v] = ds[i]; return u + (v - u) * em(a, b, y); } return ds[ds.length - 1][1]; };

// ---- đường kẻ mảnh dán trên mặt: dựng lưới thẳng cho nhẹ (3 mặt), đi theo hai khớp như mọi miếng ----
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const themKe = m => { const DS = [], goi = m.goi.bind(m); if (process.env.SOI) { const cu = m.nuong.bind(m); m.nuong = async () => { const g = await cu(); console.log(g.dem.map(([i, n]) => i + (i === 'ke' ? '' : ':' + m.xuong_[m.mieng_[i].kh].ten) + ' ' + n).join(' | ')); return g; }; } m.ke = (khop, mau, P, r, o = {}) => DS.push({ khop, mau, P, r, o });
  m.goi = (V, T, dem) => { let n0 = T.length; for (const { khop, mau, P, r, o } of DS) { const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), k2 = o.khop2 ? m.ix(o.khop2) : kh, b0 = V.length, L = P.length, G = [-100, -38, 38, 100];
      P.forEach(([p, n], i) => { const t = chuan(cong(P[min(L - 1, i + 1)][0], P[max(0, i - 1)][0], -1)), e = chuan(cheo(t, n)), co = i === 0 || i === L - 1 ? .45 : 1; for (const g of G) { const x = sin(g * D), y = cos(g * D), q = p.map((v, j) => v + (e[j] * x + n[j] * y * (o.cao || .8)) * r * co), h = chuan(e.map((v, j) => v * x + n[j] * y)); V.push([...q, ...h, ...c, .92 - .3 * abs(x), o.bong ?? .3, 0, kh, k2, o.tron ? min(1, max(0, o.tron(...p))) : 0, 0]); } });
      for (let i = 0; i < L - 1; i++) for (let k = 0; k < 3; k++) { const a = b0 + i * 4 + k, b = a + 4, A = V[a], B = V[a + 1], C = V[b], f = cheo([B[0] - A[0], B[1] - A[1], B[2] - A[2]], [C[0] - A[0], C[1] - A[1], C[2] - A[2]]); f[0] * (A[3] + B[3]) + f[1] * (A[4] + B[4]) + f[2] * (A[5] + B[5]) > 0 ? T.push(a, a + 1, b, a + 1, b + 1, b) : T.push(a, b, a + 1, a + 1, b, b + 1); } }
    dem.push(['ke', (T.length - n0) / 3]); return goi(V, T, dem); }; };

const taoMo = id => { const m = new Mo(id, { mau: { ...MAU }, o: .036, k: .03, non: .005, bong: .34, sai: .0036 }); themKe(m);
  // mí mắt nhắm (đang giấu) không được làm tối mặt
  m.chung = (x, y, z) => { const v = m.ix('nham'); let d = 1e9; for (const q of m.mieng_) { if (q.kh === v) continue; const b = hypot(max(q.lo[0] - x, 0, x - q.hi[0]), max(q.lo[1] - y, 0, y - q.hi[1]), max(q.lo[2] - z, 0, z - q.hi[2])); if (b < d && b < .5) d = min(d, q.d(x, y, z)); } return d; }; return m; };

// ---- mắt: hạt đất dẹt ấn lên mặt diều ----
const NHO = { k: 0, vet: 0, non: 0 };
const dat3 = (p, n) => { const r = xoayTheo(n), [a, b] = [r[0] * D, r[1] * D]; return { r, di: (u, v, w = 0) => { const y1 = v * cos(a) - w * sin(a), z1 = v * sin(a) + w * cos(a); return cong(p, [u * cos(b) + z1 * sin(b), y1, -u * sin(b) + z1 * cos(b)]); },
  vao: q => { const [x, y, z] = cong(q, p, -1), u = x * cos(b) - z * sin(b), z1 = x * sin(b) + z * cos(b); return [u, y * cos(a) + z1 * sin(a), -y * sin(a) + z1 * cos(a)]; } }; }; // di: từ chỗ dán ra ngoài, vao: ngược lại
const bau = (R, u, v) => R[2] * sqrt(max(0, 1 - (u / R[0]) ** 2 - (v / R[1]) ** 2));
const matHat = (m, F, x, y, R, mauDuoi, o = {}) => { const H = dat3(F.truoc(x, y, -.006), F.phap(x, y)), tren = (u, v, rr, mau, q) => m.mieng('mat', mau, [cau(H.di(u, v, bau(R, u, v)), rr, { xoay: xoayTheo(chuan(cong(H.di(u / R[0] ** 2, v / R[1] ** 2, bau(R, u, v) / R[2] ** 2), H.di(0, 0, 0), -1))) })], { ...NHO, bong: .9, o: .011, sai: .0011, ...q });
  m.mieng('mat', 'den', [cau(H.di(0, 0), R, { xoay: H.r })], { ...NHO, bong: .95, o: .02, sai: .0014 }); tren(0, -R[1] * .47, [R[0] * .54, R[1] * .31, .011], mauDuoi, { bong: .6 }); tren(-R[0] * .34, R[1] * .4, [R[0] * .34, R[1] * .3, .015], 'trang', { sang: .25 }); };
const matNham = (m, F, x, y, w, mau, doc = .0) => { const H = dat3(F.truoc(x, y, -.006), F.phap(x, y)), R = [w * 1.08, w * .62, .056]; m.mieng('nham', mau, [cau(H.di(0, 0), R, { xoay: H.r })], { ...NHO, o: .022 }); m.mieng('nham', 'den', [day([-1, -.5, 0, .5, 1].map(k => { const u = k * w * .92, v = -.012 - w * .3 * (1 - k * k) + doc * k * Math.sign(x) * w; return H.di(u, v, bau(R, u, v) + .003); }), [.012, .017, .019, .017, .012])], { ...NHO, o: .014, sai: .0014 }); };

// ---- ống sáo tre nằm ngang: thân tre, hai đốt, hai đầu bịt gỗ nâu khoét lõm, lỗ sáo trước và sau ----
const ongSao = (m, y, z, hw, r) => { const nam = { xoay: [0, 0, 90] };
  m.mieng('sao', 'tre', [tru([0, y, z], r, hw, .012, nam), ...[-.42, .42].map(k => vong([k * hw, y, z], r - .004, .017, { ...nam, k: .02 }))], { o: .03, non: .003, sai: .0034 });
  for (const s of [1, -1]) m.mieng('sao', 'nau', [tru([s * hw, y, z], r + .018, .036, .016, nam), khoet(cau([s * (hw + .056), y, z], [.045, r * .7, r * .7]))], { o: .024, k: .014, non: .002, sai: .003 });
  m.mieng('sao', 'nau2', [24, 150].map(g => cau([0, y + sin(g * D) * (r + .008), z + cos(g * D) * (r + .008)], [.05, .038, .02], { xoay: [-g, 0, 0] })), { ...NHO, o: .015, bong: .15, sai: .002 }); };

// ============ dáng có cánh cong: Diều Sáo và Diều Bão ============
function dieuCong(b) { // b = 0 gốc, 1 bão
  const m = taoMo(b ? 'dieu1' : 'dieu'), kx = b ? .0091 : .0093, ky = b ? .0094 : .0104, Y0 = b ? 137 : 136, day0 = b ? .575 : .30, X = v => (v - 100) * kx, Y = v => day0 + (Y0 - v) * ky;
  const P = vien(b ? 'M100 62Q150 58 198 30Q196 104 142 130Q100 148 58 130Q4 104 2 30Q50 58 100 62Z' : 'M100 68Q148 66 190 48Q182 108 138 128Q100 144 62 128Q18 108 10 48Q52 66 100 68Z', X, Y);
  const YM = Y(98), vuot = b ? .36 : .30, nga = .13, zc = (x, y) => .085 - vuot * x * x - nga * (y - YM) - .16 * (y - YM) ** 2;
  const F = tam(P, .085, (x, y) => .058 + .082 * Math.exp(-((x / .42) ** 2) - ((y - YM) / .42) ** 2), zc);
  const VAI = X(142), yv = Y(b ? 78 : 84);
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, day0 + .16, 0]).khop('dau', 'than', [0, YM, zc(0, YM)]).khop('mat', 'dau', F.truoc(X(120), YM, 0).map((v, i) => i ? v : 0)).khop('nham', 'dau', F.truoc(X(120), YM, 0).map((v, i) => i ? v : 0)).khop('ham', 'dau', F.truoc(0, Y(116), 0));
  m.khop('tayT', 'than', [VAI, yv, zc(VAI, yv)]).khop('tayP', 'than', [-VAI, yv, zc(VAI, yv)]);
  const ySao = Y(b ? 62 : 68); m.khop('sao', 'dau', [0, ySao, zc(0, ySao)]);
  const HONG = b ? [.2, day0 + .02, .1] : [.165, day0 + .03, .11]; m.khop('chanT', 'goc', HONG).khop('chanP', 'goc', [-HONG[0], HONG[1], HONG[2]]);
  if (b) m.khop('duoi', 'than', [0, day0 + .05, -.02]);
  // trọng số uốn: giữa mặt theo dau, ra cánh theo tay
  const VD = { khop2: 'dau', tron: (x, y) => em(.42, .28, abs(x)) * em(day0 + .02, day0 + .24, y) }, VT = s => ({ khop2: s > 0 ? 'tayT' : 'tayP', tron: x => em(VAI - .07, VAI + .27, abs(x)) });

  // ---- cánh diều ----
  const sx = theoY([[Y(130), 43 * kx], [Y(94), 38 * kx], [Y(58), b ? 48 * kx : 47 * kx]]), tx = theoY([[Y(122), 60 * kx], [Y(90), (b ? 61 : 57) * kx], [Y(b ? 52 : 60), 46 * kx]]);
  m.mieng('than', 'kem', [F.phan((x, y) => abs(x) - sx(y), 0, .004)], { o: .038, sang: .05, sai: .003, ...VD });
  for (const s of [1, -1]) {
    const gh = s > 0 ? { lo: [.2] } : { hi: [-.2] };
    m.mieng('than', 'kem', [F.phan((x, y) => max(sx(y) - s * x, s * x - tx(y) - .035), 0, .004, gh)], { o: .034, sang: .05, ...VT(s) });
    m.mieng('than', b ? 'luc' : 'ngoc', [F.phan((x, y) => tx(y) - s * x, .017, .022, gh)], { o: .03, ...VT(s) });
    m.mieng('than', 'do', [F.phan((x, y) => abs(s * x - sx(y)) - .027, .017, .02, gh)], { o: .02, non: .002, sai: .0034, ...VT(s) });
  }

  // ---- khung tre sau lưng: xương dọc, cánh cung ngang, dây buộc đỏ thắt nơ ----
  const yc = x => Y(b ? 86 : 90) + (Y(b ? 52 : 62) - Y(b ? 86 : 90)) * (abs(x) / X(b ? 182 : 176)) ** 1.8, SAU = (x, e = .012) => F.sau(x, yc(x), e), cung = (a, c, n) => Array.from({ length: n + 1 }, (_, i) => SAU(a + (c - a) * i / n));
  m.mieng('than', 'tre', [day(cung(-VAI + .02, VAI - .02, 6), .03, { n: 3 })], { o: .022, non: .002, ...VD });
  for (const s of [1, -1]) m.mieng('than', 'tre', [day(cung(s * (VAI - .05), s * X(b ? 182 : 174), 5), [.03, .03, .028, .026, .024, .022], { n: 3 })], { o: .022, non: .002, ...VT(s) });
  m.mieng('than', 'tre', [day([Y(b ? 134 : 132) - .05, Y(118), Y(100), Y(84), ySao + .02].map((y, i) => i ? F.sau(0, y, .012) : [0, y, zc(0, y) - .06]), .033, { n: 3 })], { o: .024, non: .002, ...VD });
  { const q = SAU(0, .045), n = F.phap(0, q[1], -1), H = dat3(q, n), w = (u, v, k = 0) => H.di(u, v, k); // nơ dây đỏ
    m.mieng('dau', 'do', [cau(q, [.05, .045, .035], { xoay: H.r }), ...[1, -1].flatMap(s => [day([w(0, 0), w(s * .07, .055, .012), w(s * .135, .035, .012), w(s * .12, -.02, .012), w(0, 0)], .021, { n: 4 }), day([w(0, 0, 0), w(s * .045, -.07, .01), w(s * .075, -.15, -.004)], [.022, .021, .024], { n: 4 })])], { o: .018, k: .012, non: .002, sai: .003 }); }

  // ---- ống sáo ----
  const cocCao = b ? .60 : .46, zs = y => zc(0, ySao) - .02 - (y - ySao) * .16; m.mieng('sao', 'tre2', [que([0, ySao - .1, zs(ySao - .1)], [0, ySao + cocCao, zs(ySao + cocCao)], .028)], { o: .022, non: .002 });
  if (b) { ongSao(m, ySao + .085, zs(ySao + .085), .35, .088); ongSao(m, ySao + .265, zs(ySao + .265), .275, .082); ongSao(m, ySao + .435, zs(ySao + .435), .195, .076); }
  else { ongSao(m, ySao + .09, zs(ySao + .09), .31, .092); ongSao(m, ySao + .285, zs(ySao + .285), .235, .085); }

  // ---- mặt ----
  if (!b) {
    for (const s of [1, -1]) { matHat(m, F, s * .188, YM, [.103, .122, .05], 'ngocM'); matNham(m, F, s * .188, YM, .1, 'kem'); }
    const pM = F.truoc(0, Y(117)), nM = F.phap(0, Y(117)), r = xoayTheo(nM); m.mieng('ham', 'den', [cau(cong(pM, nM, -.004), [.062, .074, .024], { xoay: r })], { ...NHO, o: .016, bong: .5 }); m.mieng('ham', 'mieng', [cau(cong(pM, nM, .008), [.04, .05, .022], { xoay: r })], { ...NHO, o: .013, bong: .4 });
    m.mieng('than', 'ma', [1, -1].map(s => cau(F.truoc(s * .315, Y(112), -.004), [.07, .047, .018], { xoay: xoayTheo(F.phap(s * .315, Y(112))) })), { ...NHO, o: .017, sai: .002, sang: .06, ...VD });
  }

  // ---- đuôi lụa đỏ, chạm đất ----
  const lua = (s, pts, r, rong, kh = s > 0 ? 'chanT' : 'chanP', mau = 'do') => { const p = s > 0 ? pts : lat(pts); m.mieng(kh, mau, [dai(p, r, rong)], { o: .021, non: .003, sai: .0034, ...(kh === 'duoi' ? {} : { khop2: 'than', tron: (x, y) => em(day0 * .35, day0 * 1.02, y) }) }); };
  if (!b) for (const s of [1, -1]) lua(s, [[.155, .38, .10], [.17, .29, .125], [.23, .195, .05], [.23, .11, -.03], [.29, .045, -.13], [.33, .032, -.27], [.40, .09, -.39], [.45, .036, -.53], [.50, .03, -.62]], [.026, .026, .026, .026, .025, .025, .025, .025, .02], 3.3);
  if (b) {
    for (const s of [1, -1]) { const x = s * .195, y = YM + .005, H = dat3(F.truoc(x, y, -.006), F.phap(x, y)), R = [.118, .125, .05], R2 = [.142, .15, .036], md = u => .046 + s * u * .3; // md: đường mí xếch, ngoài cao trong thấp
      const duoiMi = (kh, k) => tuy((a, c, z) => { const q = H.vao([a, c, z]); return smax(kh.d(a, c, z), (q[1] - md(q[0]) - k) * .95, .006); }, kh.lo, kh.hi);
      m.mieng('mat', 'den', [duoiMi(cau(H.di(0, 0), R2, { xoay: H.r }), 0)], { ...NHO, o: .02, bong: .7, sai: .002 }); m.mieng('mat', 'mat', [duoiMi(cau(H.di(0, 0), R, { xoay: H.r }), 0)], { ...NHO, o: .018, bong: .85, sai: .0018, sang: .1 });
      const u0 = -s * .02, v0 = -.008; m.mieng('mat', 'den', [duoiMi(cau(H.di(u0, v0, bau(R, u0, v0) - .012), [.066, .076, .026], { xoay: H.r }), 0)], { ...NHO, o: .014, bong: .95, sai: .0014 }); m.mieng('mat', 'trang', [cau(H.di(u0 - .026, .005, bau(R, .03, .005) + .012), [.02, .018, .012], { xoay: H.r })], { ...NHO, o: .01, bong: .9, sang: .25, sai: .001 });
      m.mieng('dau', 'may', [day([-1, -.4, .3, 1].map(k => { const u = k * .165; return H.di(u, md(u) + .012, .046 - .03 * k * k); }), [.024, .033, .034, .024])], { ...NHO, o: .018, vet: 1, sai: .002 }); matNham(m, F, x, y - .02, .118, 'kem'); }
    const pB = F.truoc(0, Y(113)), q = (u, v, w) => [u, pB[1] + v, pB[2] + w]; m.mieng('ham', 'do', [cau(q(0, 0, 0), [.088, .058, .062]), que(q(0, -.01, .03), q(0, -.105, .075), .05, .016)], { k: .05, o: .018, non: .001, bong: .45, sai: .002 });
    // mây cuộn kem trên hai cánh, cả trước lẫn sau
    for (const s of [1, -1]) for (const [f, x0, y0, R, g] of [[F.truoc, 72, 80, .108, 1], [F.sau, 70, 95, .092, -1]]) m.ke('than', 'kem', Array.from({ length: 19 }, (_, i) => { const t = i / 18, a = t * 1.45 * 2 * PI - .6, q = R * (.16 + .84 * t), x = s * (x0 * kx + cos(a) * q), y = Y(y0) + sin(a) * q; return [f(x, y, .004), F.phap(x, y, g)]; }), .023, { cao: 1.1, ...VT(s) });
    // cánh đuôi én bên dưới, xoè ra sau
    const FD = tam(vien('M100 150Q46 150 22 176Q26 134 70 118L130 118Q174 134 178 176Q154 150 100 150Z', X, Y), .06, () => .055, (x, y) => -.015 - (Y(126) - y) * .62 - .12 * x * x);
    m.mieng('duoi', 'ngoc2', [FD.phan(() => -1)], { o: .032, sai: .003 }); for (const g of [1, -1]) m.ke('duoi', 'ngoc3', Array.from({ length: 15 }, (_, i) => { const u = -1 + i / 7, x = u * 60 * kx, y = Y(135 + 21 * u * u); return [(g > 0 ? FD.truoc : FD.sau)(x, y, 0), FD.phap(x, y, g)]; }), .034, { cao: .42 });
    for (const s of [1, -1]) { lua(s, [[.05, .56, -.05], [.055, .45, -.09], [.075, .34, -.16], [.05, .24, -.17], [.09, .14, -.27], [.11, .13, -.36]], .024, 2.2, 'duoi', 'vang');
      lua(s, [[.185, .655, .10], [.21, .50, .125], [.30, .35, .06], [.26, .21, -.05], [.35, .10, -.10], [.40, .032, -.26], [.48, .10, -.39], [.53, .034, -.53], [.60, .03, -.64]], [.027, .027, .027, .027, .026, .026, .026, .026, .021], 3.1); }
  }
  m.diem = b ? { cao: 1.87, tam: [0, YM, 0], mieng: F.truoc(0, Y(116), .06), tay: F.truoc(X(190), Y(48)), beo: .52 } : { cao: 1.46, tam: [0, .63, 0], mieng: F.truoc(0, Y(117), .04), tay: F.truoc(X(180), Y(62)), beo: .46 };
  for (const k in m.diem) if (Array.isArray(m.diem[k])) m.diem[k] = m.diem[k].map(v => +v.toFixed(3));
  return m;
}

// ============ Diều Giấy Vở: hình thoi gấp từ trang vở, đuôi xích giấy ============
function dieuGiay() {
  const m = taoMo('dieu2'), kx = .0086, ky = .0099, X = v => (v - 100) * kx, Y = v => .25 + (154 - v) * ky, YM = Y(74);
  const F = tam(vien('M100 0L182 74L100 154L18 74Z', X, Y), .07, (x, y) => .052 + .075 * Math.exp(-((x / .4) ** 2) - ((y - YM) / .42) ** 2), (x, y) => .085 - .34 * x * x - .13 * (y - YM) - .10 * (y - YM) ** 2);
  const GOC = [X(178), YM, F.zc(X(178), YM)], DUOI = [0, .27, F.zc(0, .27)];
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .5, 0]).khop('dau', 'than', [0, YM, F.zc(0, YM)]).khop('mat', 'dau', F.truoc(X(120), YM).map((v, i) => i ? v : 0)).khop('nham', 'dau', F.truoc(X(120), YM).map((v, i) => i ? v : 0)).khop('ham', 'dau', F.truoc(0, Y(94)));
  m.khop('tayT', 'than', GOC).khop('tayP', 'than', [-GOC[0], GOC[1], GOC[2]]).khop('duoi', 'goc', DUOI).khop('duoi2', 'duoi', [.42, .06, -.3]).khop('chanT', 'goc', DUOI).khop('chanP', 'goc', DUOI);
  const VD = { khop2: 'dau', tron: (x, y) => em(.56, .3, abs(x)) * em(.36, .72, y) };
  // ---- tờ giấy và góc gấp ----
  const goc = (x, y) => (abs(x) / kx * .85 + abs((Y(17) - y) / ky) - 18.5) * .0075;
  m.mieng('than', 'giay', [F.phan(() => -1)], { o: .038, sai: .003, sang: .05, non: .002, ...VD });
  m.mieng('than', 'giay2', [F.phan((x, y, z) => z > F.zc(x, y) ? goc(x, y) : max(goc(x, y), Y(19) - y), .026, .024, { lo: [-.25, Y(38)], hi: [.25] })], { o: .024, sai: .003, non: .0015, ...VD });
  // ---- dòng kẻ hai mặt, lề đỏ ----
  const trong = (f, n) => { let a = null, c = null; for (let i = 0; i <= 200; i++) { const t = -1 + i / 100; if (f(t) < -.034) { a ??= t; c = t; } } return a == null ? [] : Array.from({ length: n + 1 }, (_, i) => a + (c - a) * i / n); };
  for (const s of [1, -1]) { const f = s > 0 ? F.truoc : F.sau; for (const v of s > 0 ? [44, 60, 76, 92, 108, 124, 138] : [24, 42, 60, 78, 96, 114, 132]) m.ke('than', 'ke', trong(t => F.S(t, Y(v)), 8).map(x => [f(x, Y(v), .003), F.phap(x, Y(v), s)]), .0125, VD);
    m.ke('than', 'le', trong(t => F.S(-.33, YM + t), 9).map(q => [f(-.33, YM + q, .005), F.phap(-.33, YM + q, s)]), .015, VD); }
  // ---- khung tre: sau lưng chữ thập, trước mặt ló ra ở bốn góc ----
  m.mieng('than', 'tre', [day([4, 24, 50, 74, 100, 126, 150].map(v => F.sau(0, Y(v), .012)), .031, { n: 3 })], { o: .024, non: .002, ...VD });
  m.mieng('than', 'tre', [day([-78, -60, -40, -20, 0, 20, 40, 60, 78].map(v => F.sau(v * kx, YM, .014)), .029, { n: 2 })], { o: .024, non: .002, ...VD });
  m.mieng('than', 'tre2', [day([116, 132, 148].map(v => F.truoc(0, Y(v), .002)), .02, { n: 2 }), ...[1, -1].map(s => day([50, 64, 79].map(v => F.truoc(s * v * kx, YM, .002)), .02, { n: 2 }))], { ...NHO, o: .018, vet: 1, sai: .003, ...VD });
  { const q = F.sau(0, YM, .03), H = dat3(q, F.phap(0, YM, -1)); m.mieng('dau', 'do', [cau(q, [.045, .045, .036], { xoay: H.r }), ...[1, -1].map(s => que(H.di(-.075, -.075 * s, -.01), H.di(.075, .075 * s, -.01), .022))], { o: .02, k: .02, non: .002, sai: .003 }); } // dây buộc chéo ở chỗ giao
  // ---- mặt ----
  for (const s of [1, -1]) { matHat(m, F, s * .175, YM + .02, [.1, .124, .05], 'lam'); matNham(m, F, s * .175, YM + .02, .098, 'giay');
    m.mieng('dau', 'lam2', [day([[36, 54], [27, 48.5], [14, 51.5]].map(([u, v]) => F.truoc(s * u * kx, Y(v - 3), .006)), [.02, .027, .021], { n: 4 })], { ...NHO, o: .017, vet: 1, sai: .002 }); }
  { const p = F.truoc(0, Y(91)), H = dat3(p, F.phap(0, Y(91))), E = cau(p, [.11, .118, .024], { xoay: H.r }); m.mieng('ham', 'lam2', [tuy((x, y, z) => smax(E.d(x, y, z), y - p[1], .02), E.lo, E.hi)], { ...NHO, o: .016, bong: .5, sai: .0016 }); }
  m.mieng('than', 'ma', [1, -1].map(s => cau(F.truoc(s * .315, Y(90), -.002), [.07, .045, .018], { xoay: xoayTheo(F.phap(s * .315, Y(90))) })), { ...NHO, o: .017, sai: .002, sang: .06, ...VD });
  m.mieng('than', 'do', [day([[-17, 114], [-8, 124], [11, 105]].map(([u, v]) => F.truoc(u * kx, Y(v), .008)), [.022, .026, .02], { thang: 1 })], { ...NHO, o: .017, vet: 1, sai: .002, ...VD }); // dấu tích đỏ
  // ---- điểm 3 khoanh bút đỏ: một tấm tròn dính ở mép trên bên trái nó ----
  { const c = [.392, Y(26), F.zc(.33, Y(30)) + .01], H = dat3(c, chuan([.12, .1, 1]));
    const dia = tuy((x, y, z) => { const [u, v, w] = H.vao([x, y, z]), a = atan2(v, u); return smax(hypot(u, v) - .143 - .006 * sin(a * 3 + 1), abs(w) - .032, .03); }, c.map(v => v - .165), c.map(v => v + .165));
    m.mieng('dau', 'giay', [dia], { ...NHO, o: .026, sang: .05, sai: .003 });
    const ba = [[-.036, .05], [.034, .05], [-.004, .01], [.034, -.012], [.024, -.046], [-.012, -.055], [-.038, -.04]]; for (const s of [1, -1]) { m.mieng('dau', 'do', [day(ba.map(([u, v]) => H.di(s * u, v, s * .03)), .0155, { n: 3 })], { ...NHO, o: .015, sai: .0026 }); // số 3 nặn dán, vòng bút đỏ khoanh vội không khép kín
      m.ke('dau', 'do', Array.from({ length: 19 }, (_, i) => { const t = i / 18, a = (t * 400 + 60) * D, q = .102 + .018 * t; return [H.di(s * cos(a) * q * 1.05, sin(a) * q * .95, s * .031), H.di(0, 0, s).map((v, j) => v - c[j])]; }), .0145, { cao: 1.1 }); } }
  // ---- que tre hai bên, đầu que treo cờ giấy đuôi nheo ----
  for (const [s, S, mau] of [[1, 'T', 'lamG'], [-1, 'P', 'hongG']]) { const a = [s * X(173), Y(72), F.zc(X(173), YM) - .022], c = [s * X(194), Y(104), a[2] - .06], [x, y, z] = c;
    m.mieng('tay' + S, 'tre2', [que(a, c, .027, .027)], { o: .022, non: .002 }); const Q = tam([[x - .03, y + .05], [x + .03, y + .05], [x + .115, y - .21], [x, y - .145], [x - .115, y - .21]], .035, () => .036, () => z);
    m.mieng('tay' + S, mau, [Q.phan(() => -1)], { o: .022, non: .003, sai: .003 }); }
  // ---- đuôi xích giấy: từ chóp dưới rơi xuống đất, lượn ra sau rồi cong đuôi lên bên trái nó ----
  const XG = [[0, .21, DUOI[2] - .01], [.02, .115, -.02], [.05, .082, -.13], [.12, .08, -.24], [.23, .08, -.31], [.355, .08, -.32], [.47, .092, -.28], [.565, .16, -.23], [.625, .27, -.2], [.62, .385, -.18]], MC = ['hongG', 'vang', 'ngoc', 'lamG'];
  const mat_ = (i, c, kh) => { const t = chuan(cong(XG[min(XG.length - 1, i + 1)], XG[max(0, i - 1)], -1)), n0 = chuan(cheo(t, abs(t[1]) > .8 ? [1, 0, .3] : [0, 1, 0])), n1 = cheo(n0, t), g = (i % 2 ? 48 : -48) * D, n = n0.map((v, j) => v * cos(g) + n1[j] * sin(g)); return tuy((x, y, z) => { x -= c[0]; y -= c[1]; z -= c[2]; const h = x * n[0] + y * n[1] + z * n[2], q = sqrt(max(0, x * x + y * y + z * z - h * h)) - .078; return hypot(q, max(abs(h) - .02, 0)) - .02; }, c.map(v => v - .125), c.map(v => v + .125)); };
  for (let k = 0; k < 4; k++) for (const [kh, a, b] of [['duoi', 0, 6], ['duoi2', 6, 10]]) { const ds = XG.map((c, i) => [i, c]).filter(([i]) => i % 4 === k && i >= a && i < b); if (ds.length) m.mieng(kh, MC[k], ds.map(([i, c]) => mat_(i, c)), { ...NHO, o: .021, vet: 1, sai: .0042, ...(a ? {} : { khop2: 'than', tron: (x, y, z) => [1, .85, .6, .3][ds.reduce((u, v) => hypot(...cong(v[1], [x, y, z], -1)) < hypot(...cong(u[1], [x, y, z], -1)) ? v : u)[0]] || 0 }) }); } // ba mắt đầu đi theo người, càng xa càng nằm yên dưới đất
  m.diem = { cao: 1.8, tam: [0, YM, 0], mieng: F.truoc(0, Y(96), .05), tay: [X(194), Y(120), GOC[2] - .06], beo: .5 }; for (const k in m.diem) if (Array.isArray(m.diem[k])) m.diem[k] = m.diem[k].map(v => +v.toFixed(3));
  return m;
}

const chon = process.argv.slice(2), LAM = { dieu: () => dieuCong(0), dieu1: () => dieuCong(1), dieu2: dieuGiay };
for (const k in LAM) if (!chon.length || chon.includes(k)) { const m = LAM[k](); if (k === 'dieu1') for (const q of m.mieng_) q.c.sai *= /mat|nham/.test(m.xuong_[q.kh].ten) ? 1.25 : 1.45; await xuat(m); } // Diều Bão nhiều miếng nên giảm lưới mạnh tay hơn
