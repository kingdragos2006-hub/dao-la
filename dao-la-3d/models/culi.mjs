// ===== Culi Than và hai nhánh: culi (con cu li ôm hòn than hồng), culi1 (Culi Hoả, lửa sau lưng), culi2 (Culi Khói, ngồi trong cuộn khói) =====
// Theo hình vẽ culi() trong gamenow/art.js, art3.js: ô 200 đổi ra 3D bằng x = (X - 100) * .0092, y = (182 - Y) * .0092. Lưng tự nghĩ theo con cu li thật: vệt lông sẫm chạy từ hai mắt, hai tai lên đỉnh đầu rồi dọc sống lưng.
// Khớp riêng: taiT, taiP; hon (hòn than). culi1: luaG, luaT, luaP, luaT2, luaP2, luaS (các cụm lửa). culi2: khan (đuôi khăn khói), soiT, soiP (sợi khói); chanT, chanP là hai nửa cuộn khói.
// node models/culi.mjs [culi culi1 culi2]
import { Mo, xuat, cau, que, hop, day, tuy, khoet, guong, congQua, mtx } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, asin, atan2, sqrt, PI } = Math, D = PI / 180;
const CHI = process.argv.slice(2), lam = id => !CHI.length || CHI.includes(id);

// ---- phép dùng riêng ----
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const em = (a, b, v) => { v = min(1, max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
const gop = (ds, k) => tuy((x, y, z) => { let d = 1e9; for (const p of ds) d = d > 1e8 ? p.d(x, y, z) : smin(d, p.d(x, y, z), p.k == null ? k : p.k); return d; }, [0, 1, 2].map(i => min(...ds.map(p => p.lo[i])) - k * .3), [0, 1, 2].map(i => max(...ds.map(p => p.hi[i])) + k * .3));
const phu = (f, dy, cat, k = .03) => tuy((x, y, z) => smax(f.d(x, y, z) - dy, cat(x, y, z), k), f.lo.map(v => v - dy), f.hi.map(v => v + dy)); // lớp đất đắp lên mặt khối f, chỉ ở chỗ cat < 0
const sieu = (at, [a, b, c], p) => tuy((x, y, z) => { x = abs(x - at[0]) / a; y = abs(y - at[1]) / b; z = abs(z - at[2]) / c; const k = (x ** p + y ** p + z ** p) ** (1 / p); if (k < .3) return -.2; const g = k ** (1 - p); return (k - 1) / hypot(g * x ** (p - 1) / a, g * y ** (p - 1) / b, g * z ** (p - 1) / c); }, [at[0] - a, at[1] - b, at[2] - c], [at[0] + a, at[1] + b, at[2] + c]); // bầu dục hơi vuông
const chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); }, cheo = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], ra = (p, n, k) => p.map((v, i) => v + n[i] * k);
const huong = (f, p) => { const e = .006; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.3) => { h = chuan(h); let t = xa; for (let i = 0; i < 160; i++) { const d = f.d(...o.map((v, j) => v + h[j] * t)); if (d < .0005) break; t -= d * .7; } const p = o.map((v, j) => v + h[j] * t); return { p, n: huong(f, p) }; }; // đi từ ngoài vào theo hướng -h, chạm mặt khối ở đâu
const xoayTheo = (n, z = 0) => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, z];
const chom = (nc, tam, n, rx, ry, dy, k = .012) => { n = chuan(n); const s = chuan([n[2], 0, -n[0]]), u = cheo(n, s); return tuy((x, y, z) => { const a = x - tam[0], b = y - tam[1], c = z - tam[2], t = a * n[0] + b * n[1] + c * n[2], p = a * s[0] + b * s[1] + c * s[2], q = a * u[0] + b * u[1] + c * u[2]; return max(smax(nc.d(x, y, z) - dy, (hypot(p / rx, q / ry) - 1) * min(rx, ry), k), -t); }, nc.lo.map(v => v - dy), nc.hi.map(v => v + dy)); }; // miếng tròn dán cong theo mặt nhãn cầu
const san = Object.assign(hop([0, -.2, 0], [2, .2, 2], .01), { khoet: 1, k: .02 }); // cắt phẳng dưới chân
const DOI = [[1, 'T'], [-1, 'P']], ben = (q, p) => q > 0 ? p : guong(p), tron3 = v => v.map(t => +t.toFixed(3));
const mauSo = t => { const n = parseInt(t.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };

// ---- con đất mảnh dựng lưới thẳng cho nhẹ và mịn ---- r: số hoặc mảng; o.kin: khép vòng, o.K: số cạnh, o.n: số đoạn giữa hai điểm
function ong(m, khop, mau, pts, r, o = {}) {
  const K = o.K || 6, P0 = pts.map((p, i) => [...p, Array.isArray(r) ? r[i] : r]), Q = o.thang || o.kin ? P0 : congQua(P0, o.n || 3), n = Q.length, H = [], N = []; let e = null;
  const tt = i => chuan([0, 1, 2].map(j => Q[o.kin ? (i + 1) % n : min(n - 1, i + 1)][j] - Q[o.kin ? (i + n - 1) % n : max(0, i - 1)][j]));
  const vongTai = (q, t, rr, dau) => { if (!e) { const u = abs(t[1]) < .8 ? [0, 1, 0] : [1, 0, 0]; e = chuan(cheo(t, u)); } const d = e[0] * t[0] + e[1] * t[1] + e[2] * t[2]; e = chuan(e.map((v, j) => v - t[j] * d)); const f = cheo(t, e), hg = [], nn = []; for (let k = 0; k < K; k++) { const a = k / K * 2 * PI, v = [0, 1, 2].map(j => e[j] * cos(a) + f[j] * sin(a)); hg.push(q.slice(0, 3).map((x, j) => x + v[j] * rr)); nn.push(dau ? chuan(v.map((x, j) => x * .5 + t[j] * dau)) : v); } H.push(hg); N.push(nn); };
  for (let i = 0; i < n; i++) { const t = tt(i), q = Q[i]; if (!o.kin && i === 0) vongTai(ra(q, t, -q[3] * .55), t, q[3] * .5, -1); vongTai(q, t, q[3], 0); if (!o.kin && i === n - 1) vongTai(ra(q, t, q[3] * .55), t, q[3] * .5, 1); }
  if (o.kin) { H.push(H[0]); N.push(N[0]); } (m.them ||= []).push({ khop, mau, H, N, o: { ...o, nap: !o.kin } });
}
/* việc cuối trước khi ra lưới: dán các con đất mảnh, tính tối ở khe theo nhóm, phóng cả con lên TO lần.
   Tối ở khe: mí nhắm đang giấu, tay, lửa, khăn còn đi chỗ khác nên không in vệt tối lên mình. */
function hoan(m, TO, sai) {
  const NH = t => t === 'nham' ? 'nham' : /^tay/.test(t) ? t : /^lua/.test(t) ? 'lua' : /^(khan|soi)/.test(t) ? t : 'minh', cua = i => NH(m.xuong_[i].ten); let nay = 'minh';
  m.chung = (x, y, z) => { let d = 1e9; for (const q of m.mieng_) { const g = q.nh ||= cua(q.kh); if (g !== nay && (g === 'nham' || g !== 'minh')) continue; if (nay === 'nham' && g === 'minh' && m.xuong_[q.kh].ten === 'mat') continue; if (nay === 'lua' && g !== 'lua') continue; const b = hypot(max(q.lo[0] - x, 0, x - q.hi[0]), max(q.lo[1] - y, 0, y - q.hi[1]), max(q.lo[2] - z, 0, z - q.hi[2])); if (b < d && b < .5) d = min(d, q.d(x, y, z)); } return d; };
  for (const p of m.mieng_) { const c = p.c; c.sai *= sai; Object.defineProperty(p, 'c', { get() { nay = cua(p.kh); return c; } }); }
  const g0 = m.goi.bind(m); m.goi = (V, T, dem) => {
    for (const { khop, mau, H, N, o } of m.them || []) {
      const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), b = V.length, L = H.length, K = H[0].length, t0 = T.length; nay = cua(kh);
      H.forEach((hg, i) => hg.forEach((q, k) => { const h = N[i][k]; let oc = 0; for (const [d, w] of [[.025, 1], [.06, .8], [.12, .6], [.22, .42], [.36, .28]]) { const z = min(m.chung(...ra(q, h, d)), q[1] + h[1] * d + .01); oc += min(1, max(0, (d - z) / d)) * w; } V.push([...q, ...h, ...c, max(o.ao || .14, 1 - oc / 3.1 * 1.2), o.bong ?? .4, o.sang || 0, kh, kh, 0, o.vet || 0]); }));
      for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const k1 = (k + 1) % K, A = b + i * K + k, B = b + i * K + k1, E = A + K, F = B + K; T.push(A, B, E, B, F, E); }
      if (o.nap) for (const [i, dao] of [[0, 1], [L - 1, 0]]) for (let k = 1; k < K - 1; k++) { const a = b + i * K; dao ? T.push(a, a + k + 1, a + k) : T.push(a, a + k, a + k + 1); }
      dem.push([khop + '/' + mau, (T.length - t0) / 3]);
    }
    for (const v of V) for (let j = 0; j < 3; j++) v[j] *= TO; for (const k of m.xuong_) k.at = k.at.map(v => +(v * TO).toFixed(4)); for (const k in m.diem) m.diem[k] = Array.isArray(m.diem[k]) ? tron3(m.diem[k].map(v => v * TO)) : +(m.diem[k] * TO).toFixed(3);
    if (process.env.DEM) console.log(dem.map(([i, n]) => (m.mieng_[i] ? i + m.xuong_[m.mieng_[i].kh].ten : i) + ':' + n).join(' ')); return g0(V, T, dem);
  };
  return xuat(m);
}
// ngửa khuôn mặt lên một chút quanh trục cổ, vì máy quay nhìn từ trên xuống
function ngua(m, ten, tam, do_) {
  const a = -do_ * D, cA = cos(a), sA = sin(a), xo = ([x, y, z]) => { y -= tam[1]; z -= tam[2]; return [x, tam[1] + y * cA - z * sA, tam[2] + y * sA + z * cA]; };
  for (const q of m.mieng_) if (ten.includes(m.xuong_[q.kh].ten)) { const d = q.d; q.d = (x, y, z) => { y -= tam[1]; z -= tam[2]; return d(x, tam[1] + y * cA + z * sA, tam[2] - y * sA + z * cA); }; const G = [0, 1, 2, 3].map(i => xo([0, i & 1 ? q.hi[1] : q.lo[1], i & 2 ? q.hi[2] : q.lo[2]])); for (const j of [1, 2]) { q.lo[j] = min(...G.map(g => g[j])); q.hi[j] = max(...G.map(g => g[j])); } }
  for (const q of m.them || []) if (ten.includes(q.khop)) { q.H = q.H.map(h => h.map(xo)); q.N = q.N.map(h => h.map(([x, y, z]) => [x, y * cA - z * sA, y * sA + z * cA])); }
  for (const k of m.xuong_) if (ten.includes(k.ten) && k.ten !== 'dau') k.at = xo(k.at); return xo;
}
const CUA_DAU = ['dau', 'mat', 'nham', 'taiT', 'taiP'];

/* phần chung ba dáng. c: { mau, C: tâm đầu, len: nhấc cả mình lên bao nhiêu, than: các khối mình, tai: [x, y, z, rx, ry], mat: 'tron' | 'su', mi: [cao, dốc] mí sụp theo bán kính mắt, mieng, tay: màu tay } */
function culi(id, c) {
  const m = new Mo(id, { mau: { muc: '#2a1820', trang: '#ffffff', mui: '#4a2426', tai: '#d88f7c', than: '#3b2224', nong: '#f08a2a', nong2: '#f9bd45', ...c.mau }, o: .036, k: .05, non: .006, bong: .34, sai: .0036 }), C = c.C, L = c.len || 0;
  const h = (x, y, z = 0) => [C[0] + x, C[1] + y, C[2] + z], than = gop(c.than, .16);
  const dau = gop([sieu(h(0, .02, -.02), [.53, .425, .43], 2.35), cau(h(0, -.12, .05), [.49, .3, .39])], .14), MOM = cau(h(0, -.17, .37), [.165, .115, .115]), mat0 = gop([dau, MOM], .1), truoc = (f, x, y) => cham(f, h(x, y), [0, 0, 1], 1.1);
  const EX = c.ex || .25, EY = -.035, e0 = truoc(dau, EX, EY), HT = c.hon;
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .24 + L, -.04]).khop('dau', 'than', h(0, -.32, -.06)).khop('mat', 'dau', [0, e0.p[1], e0.p[2]]).khop('nham', 'dau', [0, e0.p[1], e0.p[2]]);
  m.khop('taiT', 'dau', h(c.tai[0] - .06, c.tai[1] - .1, c.tai[2])).khop('taiP', 'dau', h(-c.tai[0] + .06, c.tai[1] - .1, c.tai[2])).khop('hon', 'than', HT);
  m.khop('tayT', 'than', [c.vai[0], c.vai[1], c.vai[2]]).khop('tayP', 'than', [-c.vai[0], c.vai[1], c.vai[2]]).khop('chanT', 'goc', [.3, c.nChan || .2, .06]).khop('chanP', 'goc', [-.3, c.nChan || .2, .06]);

  // ---- mình: lông nâu, bụng kem, vệt sẫm sống lưng ----
  m.mieng('than', 'long', [than, ...(L ? [] : [san])], { o: .042, sai: .004 });
  m.mieng('than', 'kem', [phu(than, .014, (x, y, z) => z < -.05 ? .1 : (hypot(x / .25, (y - .36 - L) / .33) - 1) * .25, .03)], { o: .032, sai: .0036, non: .002 });
  m.mieng('than', 'sam', [phu(than, .016, (x, y, z) => max(abs(x) - .1 - .02 * sin(y * 17), z + .08), .035)], { o: .034, sai: .004, non: .007 });

  // ---- đầu ----
  m.mieng('dau', 'long', [dau], { o: .038, sai: .0034, non: .005 });
  // mặt kem: má, cằm, mõm, một vệt chạy lên trán giữa hai mắt
  m.mieng('dau', 'kem', [gop([phu(dau, .013, (x, y, z) => { if (z < C[2] + (c.chac === 0 ? .06 : 0)) return .1; x = abs(x); y -= C[1]; return c.kem(x, y); }, .03), MOM], .07)], { o: .028, sai: .0028, non: .003 });
  // vệt chạc: từ hai quầng mắt và hai tai nhập lên đỉnh đầu, chạy xuống gáy
  { const g0 = c.chac === 0 ? 96 : 74, T = [0, 1, 2, 3, 4, 5].map(i => { const a = (g0 + i * (209 - g0) / 5) * D; return cham(dau, C, [0, sin(a), cos(a)]).p; }), day0 = day(T, [.075, .12, .125, .105, .1, .1], { n: 4 }), nh = day([[.3, .12], [.27, .24]].map(([x, y]) => truoc(dau, x, y).p).concat([cham(dau, C, [.2, .95, .22]).p, T[1]]), [.1, .085, .07, .08], { n: 4 });
    m.mieng('dau', 'sam', [phu(dau, .016, (x, y, z) => { x = abs(x); return c.chac === 0 ? day0.d(x, y, z) : smin(day0.d(x, y, z), nh.d(x, y, z), .09); }, .025)], { o: .027, sai: .0032, non: .003 }); }
  const MAT = q => { const e = truoc(dau, EX * q, EY), n = chuan([e.n[0] * .72, e.n[1] * .5 + .06, e.n[2]]); return { p: ra(e.p, n, .004), n, X: xoayTheo(n) }; }, R = c.rMat;
  if (c.quang) m.mieng('dau', c.quang.mau, [...[1, -1].map(q => { const { p, n, X } = MAT(q); return cau(ra(p, n, -.05), [R[0] + .026, R[1] + .026, .1], { xoay: X, k: .04 }); }), phu(dau, .023, (x, y, z) => { if (z < C[2]) return .1; x = abs(x); y -= C[1]; return c.quang.f(x, y); }, .025)], { o: .026, sai: .0028, non: .003 });
  // mũi ướt, miệng
  { const p = truoc(mat0, 0, -.105), q = chuan([0, .35, 1]); m.mieng('dau', 'mui', [gop([cau(ra(p.p, q, -.004), [.078, .046, .048], { xoay: [-14, 0, 0] }), cau(ra([0, p.p[1] - .035, p.p[2]], q, -.004), [.042, .038, .04])], .04)], { o: .017, sai: .0016, non: 0, bong: .9, vet: 0 }); }
  ong(m, 'dau', 'muc', c.mieng.map(([x, y]) => { const p = truoc(mat0, x, y); return ra(p.p, p.n, .006); }), c.mieng.map((_, i, a) => i === 0 || i === a.length - 1 ? .011 : .0155), { n: 2, K: 6 });

  // ---- mắt cu li: hai hòn bi to lồi ra khỏi mặt ----
  for (const q of [1, -1]) {
    const { p, n, X } = MAT(q), bi = cau(p, R, { xoay: X }), ng = chuan([n[2], 0, -n[0]]), len = cheo(n, ng), o_ = (u, v) => p.map((t, i) => t + ng[i] * u + len[i] * v);
    const M = { k: 0, bong: 1, vet: 0, non: 0, o: .0145, sai: .0012 };
    m.mieng('mat', 'long_mat', [bi], { ...M, o: .025, sai: .0024, sang: .08 });
    ong(m, 'mat', c.vien || 'muc', Array.from({ length: 20 }, (_, i) => { const a = i / 20 * 2 * PI * q; return ra(o_(cos(a) * R[0] * .985, sin(a) * R[1] * .985), n, .012); }), c.vien ? .02 : .025, { kin: 1, K: 5, bong: .4, ao: .5 });
    const cn = [-c.liec * q, c.ny || 0]; m.mieng('mat', 'muc', [chom(bi, o_(...cn), n, c.ngươi[0], c.ngươi[1], .006)], M);
    m.mieng('mat', 'trang', [chom(bi, o_(cn[0] - .03, cn[1] + .042), n, .033, .034, .012)], { ...M, sang: .25 });
    if (c.mi) { // mí trên sụp: phía sống mũi thấp, phía tai cao
      const cat = (u, v) => (c.mi[0] + c.mi[1] * u * q / R[0]) * R[1] - v, RM = R.map(v => v + .016), mi = cau(p, RM, { xoay: X }), loc = (x, y, z) => { const a = [x - p[0], y - p[1], z - p[2]]; return [a[0] * ng[0] + a[1] * ng[1] + a[2] * ng[2], a[0] * len[0] + a[1] * len[1] + a[2] * len[2]]; };
      m.mieng('mat', c.mauMi, [phu(mi, 0, (x, y, z) => cat(...loc(x, y, z)), .012)], { o: .024, non: .001, sai: .0022 });
      ong(m, 'mat', 'muc', [-1.03, -.62, 0, .62, 1.03].map(t => { const u = t * R[0] * q, v = (c.mi[0] + c.mi[1] * t) * R[1], w = sqrt(max(.03, 1 - (u / RM[0]) ** 2 - (v / RM[1]) ** 2)) * RM[2]; return ra(o_(u, v), n, w); }), [.012, .021, .024, .021, .012], { n: 2, K: 6 });
    }
    const pn = ra(p, n, -.018), RN = [R[0] + .024, R[1] + .024, R[2] + .012]; m.mieng('nham', c.mauMi || 'long', [cau(pn, RN, { xoay: X })], { o: .032, non: 0, sai: .004 });
    ong(m, 'nham', 'muc', [-1, -.5, 0, .5, 1].map(t => { const u = t * R[0] * .74, v = -.03 - .035 * (1 - t * t); return ra(o_(u, v), n, -.018 + RN[2] * sqrt(max(0, 1 - (u / RN[0]) ** 2 - (v / RN[1]) ** 2)) + .004); }), [.012, .018, .021, .018, .012], { n: 2, K: 5 });
  }

  // ---- tai nhỏ tròn, lòng tai hồng ----
  for (const [q, T] of DOI) { const [x, y, z, rx, ry] = c.tai, X = [-6, 24, -30], M = mtx(X), dat = (a, b, d) => { const p = h(x, y, z); return [0, 1, 2].map(i => p[i] + M[i * 3] * a + M[i * 3 + 1] * b + M[i * 3 + 2] * d); };
    m.mieng('tai' + T, 'long', [ben(q, cau(dat(0, 0, 0), [rx, ry, .07], { xoay: X })), khoet(ben(q, cau(dat(0, .005, .085), [rx * .72, ry * .74, .065], { xoay: X })))], { o: .024, k: .03, sai: .0028, non: .003 });
    m.mieng('tai' + T, 'tai', [ben(q, cau(dat(0, -.005, .022), [rx * .66, ry * .68, .026], { xoay: X }))], { o: .024, k: 0, sai: .003, non: .002 }); }

  // ---- hòn than: cục đa giác bẻ cạnh, giữa hồng rực, khe nứt cháy ----
  { const s = c.toThan || 1, N = [[0, .2, 1, .2], [.8, .3, .55, .205], [-.75, .42, .5, .2], [.55, -.6, .55, .2], [-.6, -.55, .6, .205], [.15, .95, .45, .2], [.05, -1, .15, .19], [1, -.15, -.1, .215], [-1, -.05, 0, .215], [.6, .85, -.2, .205], [-.55, .9, -.15, .2], [0, .1, -1, .18], [.6, -.7, -.4, .19], [-.6, -.7, -.4, .19]].map(v => [...chuan(v.slice(0, 3)), v[3] * s]);
    const da = tuy((x, y, z) => { x -= HT[0]; y -= HT[1]; z -= HT[2]; let d = -1e9; for (const [a, b, e, r] of N) d = d < -1e8 ? x * a + y * b + z * e - r : smax(d, x * a + y * b + z * e - r, .022); return d; }, HT.map(v => v - .28 * s), HT.map(v => v + .28 * s));
    m.mieng('hon', 'than', [da], { o: .025, non: .003, bong: .55, sai: .0016 });
    const g = (x, y) => cham(da, HT, [x, y, 1], .5), J = c.giua.map(([x, y]) => g(x, y).p);
    if (c.long) { const NN = J.map((p, i) => { const b = J[(i + 1) % J.length]; return [p[0], p[1], ...(l => [(b[1] - p[1]) / l, -(b[0] - p[0]) / l])(hypot(b[0] - p[0], b[1] - p[1]))]; }); m.mieng('hon', 'nong', [phu(da, .012, (x, y, z) => { if (z < HT[2] + .05) return .1; let d = -1; for (const [a, b, e, f] of NN) d = max(d, -((x - a) * e + (y - b) * f) * c.long); return d; }, .015)], { o: .019, non: .002, sang: .28, bong: .5, sai: .0018 }); }
    for (const K of c.nut) ong(m, 'hon', K.mau || 'nong2', K.p.map(v => { const w = v.length > 2 ? cham(da, HT, v, .5) : g(...v); return ra(w.p, w.n, .003); }), K.r || .019, { n: 2, K: 5, sang: .29, ao: .6 }); }

  // ---- tay ngắn ôm vòng, bốn ngón bấu vào hòn than ----
  for (const [q, T] of DOI) { const A = c.canhTay, B = A[A.length - 1], w = c.beoTay || 1;
    m.mieng('tay' + T, c.tay || 'long', [ben(q, day(A, [.105, .1, .09, .082].map(v => v * w), { n: 4 })), ben(q, cau([c.vai[0] - .05, c.vai[1], c.vai[2] - .02], .11 * w))], { o: .034, k: .05, sai: .0036, non: .005 });
    m.mieng('tay' + T, c.ban || 'sam', [ben(q, cau([B[0] - .005, B[1], B[2] + .02], [.075 * w, .092 * w, .08 * w])), ...[[.075, .02], [.015, .035], [-.045, .03], [-.1, .005]].map(([dy, dz]) => ben(q, day([[B[0] + .005, B[1] + dy * .8, B[2] + .04], [B[0] - .035, B[1] + dy, B[2] + .085 + dz], [B[0] - .095, B[1] + dy * 1.05, B[2] + .1 + dz]], [.034, .032, .027], { n: 3 })))], { o: .022, k: .02, sai: .0026, non: .002 }); }
  return { m, than, dau, h, truoc, HT, MOM };
}
// chân ngồi xoạc: đùi tròn ở hai hông, bàn chân có ngón cái choãi ra để bám cành
function chan(m, k = 1, x0 = .29) {
  for (const [q, T] of DOI) {
    m.mieng('chan' + T, 'long', [ben(q, cau([x0 + .03, .205 * k, .07], [.2 * k, .2 * k, .235 * k])), san], { o: .038, sai: .004 });
    const z = .33; m.mieng('chan' + T, 'sam', [ben(q, cau([x0, .085, z], [.125 * k, .1, .19 * k])), ...[[-.075, .2], [0, .225], [.075, .195]].map(([dx, dz]) => ben(q, cau([x0 + dx * k + .01, .07, z + dz * k - .03], [.047, .062, .068]))), ben(q, que([x0 - .07, .07, z - .02], [x0 - .155 * k, .058, z + .06], .055, .045)), san], { o: .027, k: .03, sai: .003, non: .003 });
  }
}
const MIENG = { cuoi: [[-.092, -.212], [-.074, -.236], [-.046, -.245], [-.018, -.236], [0, -.217], [.018, -.236], [.046, -.245], [.074, -.236], [.092, -.212]], meu: [[-.085, -.262], [-.045, -.235], [0, -.225], [.045, -.235], [.085, -.262]], nhech: [[-.08, -.225], [-.035, -.246], [.02, -.248], [.08, -.22]] };
const GIUA = [[-.42, .3], [.12, .5], [.42, .02], [-.05, -.4]]; // miếng hồng giữa hòn than, theo hình vẽ
const NUT = [{ p: [[.42, .02], [.75, -.12], [1.15, -.25]] }, { p: [[-.42, .3], [-.8, .42], [-1.3, .4]] }, { p: [[-.05, -.4], [-.12, -.75], [-.2, -1.2]] }, { p: [[.12, .5], [.2, .95, .75], [.32, 1, .1]] }];
// quầng sẫm quanh mắt cu li: tròn dưới, vuốt chéo lên phía tai
const quangCuLi = (r = .19) => (x, y) => smin((hypot((x - .256) / r, (y + .045) / (r * 1.05)) - 1) * r, que([.262, .05, 0], [.29, .2, 0], .13, .08).d(x, y, 0), .05);
const kemMat = (x, y, t = .2) => smin(max((hypot(x / .475, (y + .065) / .315) - 1) * .3, y - .06), (hypot(x / .1, max(0, y - t) / .1) - 1) * .1, .04); // má, cằm và vệt trán

// ================= dáng gốc: Culi Than =================
if (lam('culi')) {
  const C = [0, 1.06, .03], r = culi('culi', {
    mau: { long: '#87604f', sam: '#573a30', kem: '#f3d9b1', long_mat: '#fbe6a4' }, C, hon: [0, .365, .5], vai: [.335, .57, .07],
    than: [cau([0, .36, -.05], [.425, .37, .38]), cau([0, .62, -.04], [.31, .27, .27])], tai: [.445, .33, -.03, .125, .135], rMat: [.158, .164, .1], ngươi: [.08, .088], liec: .014, kem: kemMat, quang: { mau: 'sam', f: quangCuLi() },
    mieng: MIENG.cuoi, giua: GIUA, long: 1, nut: NUT, canhTay: [[.33, .57, .08], [.47, .44, .17], [.415, .345, .36], [.255, .35, .47]],
  });
  chan(r.m); const xo = ngua(r.m, CUA_DAU, C, 9);
  r.m.diem = { cao: 1.56, tam: [0, .6, 0], mieng: xo([0, C[1] - .23, C[2] + .5]), tay: [.26, .35, .56], beo: .48 };
  await hoan(r.m, 1, 1.35);
}

/* ngọn lửa đất: hai lưỡi cong, bẹt theo hướng mặt, lõi vàng ló cả hai phía. at: gốc lửa, U: hướng lên, N: hướng mặt, cao, w: nửa bề ngang, lat: lật trái phải, be: bẹt bao nhiêu */
function lua(at, U, N, cao, w, lat = 1, be = .66) {
  U = chuan(U); let R = chuan(cheo(U, N)); N = cheo(R, U); R = R.map(v => v * lat);
  const loc = (x, y, z) => { x -= at[0]; y -= at[1]; z -= at[2]; return [x * R[0] + y * R[1] + z * R[2], x * U[0] + y * U[1] + z * U[2], x * N[0] + y * N[1] + z * N[2]]; }, D3 = (A, n = 5) => day(A.map(([u, v]) => [u * w, v * cao, 0]), A.map(a => a[2] * w), { n }), rr = w * 1.7;
  const f = gop([D3([[.02, .12, .6], [.24, .32, .64], [.44, .55, .37], [.24, .78, .19], [.32, .97, .075]]), D3([[-.2, .18, .55], [-.58, .36, .33], [-.66, .5, .18], [-.46, .64, .07]])], w * .2), g = gop([D3([[.02, .1, .44], [.2, .26, .46], [.36, .42, .27], [.26, .62, .02]]), D3([[-.18, .13, .36], [-.48, .28, .19], [-.44, .42, .02]])], w * .1);
  const vo = tuy((x, y, z) => { const [u, v, n] = loc(x, y, z); return f.d(u, v, (n - .1 * w * sin(v / cao * 5)) / be) * .8; }, [0, 1, 2].map(i => min(at[i], at[i] + U[i] * cao) - rr), [0, 1, 2].map(i => max(at[i], at[i] + U[i] * cao) + rr));
  return { vo, loi: phu(vo, .017, (x, y, z) => { const [u, v] = loc(x, y, z); return g.d(u, v, 0); }, .02) };
}

// ================= nhánh 1: Culi Hoả, lửa phủ kín lưng =================
if (lam('culi1')) {
  const C = [0, 1.1, .05], r = culi('culi1', {
    mau: { long: '#6e4c46', sam: '#452d2c', kem: '#f3d9b1', long_mat: '#ffcf57', lua: '#e0522b', lua2: '#f9b03c' }, C, hon: [0, .385, .54], vai: [.38, .6, .07], beoTay: 1.14, toThan: 1.08,
    than: [cau([0, .38, -.03], [.47, .39, .4]), cau([0, .65, -.03], [.37, .28, .29])], tai: [.455, .315, -.03, .12, .125], rMat: [.152, .158, .1], ngươi: [.072, .08], liec: .02, ny: -.02, kem: (x, y) => kemMat(x, y, .1), quang: { mau: 'sam', f: quangCuLi(.2) }, mi: [.36, .2], mauMi: 'sam',
    mieng: MIENG.meu, giua: GIUA, long: 1, nut: NUT, canhTay: [[.375, .6, .08], [.525, .455, .19], [.455, .36, .4], [.275, .37, .51]],
  }), { m, dau, truoc } = r;
  chan(m, 1.08, .31);
  // khe nứt cháy trên trán và dọc gáy, như vân nứt trên hòn than
  for (const P of [[[0, .235], [.012, .3], [-.008, .36], [.006, .41]], [[.125, .25], [.14, .31], [.165, .375]], [[-.125, .25], [-.14, .31], [-.165, .375]]]) ong(m, 'dau', 'nong2', P.map(([x, y]) => { const w = truoc(dau, x, y); return ra(w.p, w.n, .014); }), P.map((_, i, a) => i === a.length - 1 ? .015 : .024), { n: 3, K: 5, sang: .29, ao: .6 });
  // lửa: ba ngọn cao sau gáy, hai ngọn mỗi bên hông, một chùm thấp giữa lưng
  const cum = (khop, goc, ds) => { m.khop(khop, 'than', goc); const F = ds.map(a => lua(...a)); m.mieng(khop, 'lua', F.map(f => f.vo), { o: .032, k: .05, non: .004, sang: .2, bong: .45, sai: .0036, vet: 1 }); m.mieng(khop, 'lua2', F.map(f => f.loi), { o: .025, k: .01, non: .003, sang: .28, bong: .5, sai: .0032, vet: 0 }); };
  cum('luaG', [0, .7, -.3], [[[0, .62, -.45], [.02, 1, -.2], [0, .1, -1], 1.12, .25, 1], [[.29, .66, -.36], [.3, 1, -.06], [.45, 0, -1], .96, .2, 1], [[-.29, .66, -.36], [-.3, 1, -.06], [-.45, 0, -1], .96, .2, -1]]);
  for (const [q, T] of DOI) { cum('lua' + T, [q * .32, .55, -.22], [[[q * .47, .44, -.21], [q * .3, 1, -.02], [q * .7, 0, -1], .88, .22, q]]); cum('lua' + T + '2', [q * .36, .26, -.2], [[[q * .52, .1, -.15], [q * .28, 1, -.08], [q * .9, 0, -1], .72, .2, q]]); }
  cum('luaS', [0, .3, -.34], [[[.17, .1, -.36], [.05, 1, -.3], [.3, 0, -1], .66, .19, 1], [[-.17, .1, -.36], [-.05, 1, -.3], [-.3, 0, -1], .72, .19, -1]]);
  const xo = ngua(m, CUA_DAU, C, 8);
  m.diem = { cao: 1.72, tam: [0, .62, 0], mieng: xo([0, C[1] - .24, C[2] + .5]), tay: [.28, .37, .6], beo: .52 };
  await hoan(m, 1.1, 2.4);
}

// ================= nhánh 2: Culi Khói, nửa mình chìm trong cuộn khói, quàng khăn khói =================
if (lam('culi2')) {
  const L = .16, C = [0, 1.2, .02], r = culi('culi2', {
    mau: { long: '#93939d', sam: '#5f6070', kem: '#efe6d6', long_mat: '#f2b43c', tai: '#d9a99a', than: '#3a2a30', nong: '#f2832b', nong2: '#f2832b', khoi: '#cdd0da', khoi2: '#a0a5b6', xoay: '#7e8499' }, C, len: L, hon: [0, .44, .5], vai: [.33, .66, .06], toThan: .9,
    than: [cau([0, .5, -.05], [.42, .38, .37]), cau([0, .78, -.04], [.31, .27, .27])], tai: [.43, .33, -.03, .13, .145], rMat: [.152, .158, .1], ngươi: [.078, .086], liec: .014, ny: -.03,
    kem: (x, y) => smin((x / (.075 + .075 * em(.1, .44, y)) - 1) * .09 + max(0, .12 - y) * .5, (hypot((x - .235) / .232, (y + .015) / .235) - 1) * .22, .02), quang: { mau: 'kem', f: () => .1 }, vien: 'sam', chac: 0, mi: [.16, .1], mauMi: 'kem',
    mieng: MIENG.nhech, giua: GIUA, nut: [{ p: [[-.55, .35], [-.2, .02], [-.28, -.5]], r: .022 }, { p: [[.05, .5], [.38, -.12]], r: .022 }, { p: [[.05, .9, .8], [.22, 1, .3]], r: .02 }], tay: 'sam', ban: 'sam', beoTay: .95, canhTay: [[.325, .66, .07], [.45, .52, .16], [.39, .43, .35], [.235, .43, .47]],
  }), { m, than } = r;
  // cuộn khói: nhiều cục tròn dồn vào nhau, nửa trái nửa phải là hai khớp chân
  const CUM = { 1: [[.2, .12, .5, .19], [.47, .17, .32, .235], [.545, .3, .0, .25], [.5, .5, -.22, .19], [.42, .27, -.38, .26], [.06, .34, -.47, .28], [.2, .54, -.42, .18], [.1, .12, 0, .34]], '-1': [[-.06, .14, .52, .2], [-.3, .13, .46, .2], [-.52, .19, .24, .25], [-.545, .33, -.06, .245], [-.47, .5, -.27, .19], [-.36, .26, -.42, .26], [-.1, .16, -.5, .22], [-.21, .45, -.45, .19], [-.28, .13, .2, .22], [-.1, .12, 0, .34]] }, tung = {};
  for (const [q, T] of DOI) { const kh = gop(CUM[q].map(([x, y, z, R]) => cau([x, y, z], [R, R * .92, R])), .07); tung[q] = kh;
    m.mieng('chan' + T, 'khoi', [kh, khoet({ ...san, d: (x, y, z) => san.d(x, y - .07, z), hi: [2, .07, 2] })], { o: .042, non: .006, bong: .3, sai: .0058 });
    m.mieng('chan' + T, 'khoi2', [phu(kh, .015, (x, y, z) => { const a = atan2(x, z); return (y - .15 - .035 * sin(a * 7 + q)) * .9; }, .03), san], { o: .04, non: .004, bong: .3, sai: .0062 }); }
  // vân khói xoáy ốc: hai bên phía trước, hai cái sau lưng
  for (const [q, o, hg, R, lat] of [[1, [.44, .2, .28], [.75, .32, .9], .115, 1], [-1, [-.48, .2, .24], [-.75, .32, .9], .115, -1], [1, [.36, .32, -.36], [.75, .3, -1], .12, -1], [-1, [-.3, .32, -.4], [-.55, .3, -1], .12, 1]]) {
    const n = chuan(hg), u = chuan(cheo([0, 1, 0], n)), v = cheo(n, u), P = []; for (let i = 0; i <= 24; i++) { const t = i / 24, a = t * 1.7 * 2 * PI + 1.2, k = R * (.1 + .9 * t), w = cham(tung[q], [0, 1, 2].map(j => o[j] + u[j] * cos(a) * k * lat + v[j] * sin(a) * k), n, .6); P.push(ra(w.p, w.n, .006)); } ong(m, q > 0 ? 'chanT' : 'chanP', 'xoay', P, P.map((_, i) => i < 2 || i > 22 ? .013 : .021), { thang: 1, K: 4, bong: .3 }); }
  // hai sợi khói bốc lên từ cuộn khói: cục to dưới, cục nhỏ dần lên trên
  m.khop('soiP', 'chanP', [-.52, .5, -.12]).khop('soiT', 'chanT', [.2, .52, -.5]);
  for (const [k, A] of [['soiP', [[-.53, .52, -.12, .13], [-.66, .66, -.09, .1], [-.6, .81, -.05, .085], [-.69, .94, -.02, .066], [-.63, 1.05, .01, .05]]], ['soiT', [[.2, .6, -.48, .14], [.33, .76, -.54, .11], [.24, .92, -.57, .092], [.35, 1.06, -.58, .072], [.29, 1.18, -.57, .054]]]]) m.mieng(k, 'khoi', A.map(([x, y, z, R]) => cau([x, y, z], R)), { o: .028, k: .095, sai: .0032, non: .004, bong: .3 });
  // khăn khói: một vòng dày trễ trước ngực, đuôi khăn vắt qua vai trái rồi cuộn lên
  const VK = i => { const a = i / 14 * 2 * PI; return [sin(a) * .42, .79 - .1 * max(0, cos(a)) + .03 * sin(a * 3), -.0 + cos(a) * .37]; }, P = Array.from({ length: 15 }, (_, i) => VK(i));
  const khan = tuy((x, y, z) => { const a = atan2(x / .42, z / .37), q = VK(a / 2 / PI * 14), d = [x - q[0], y - q[1], z - q[2]], n = d[0] * sin(a) + d[2] * cos(a); return (hypot(n / .8, d[1] / 1.15) - .1 - .008 * sin(a * 5)) * .8; }, [-.6, .5, -.55], [.6, 1, .55]);
  m.mieng('than', 'khoi', [khan], { o: .034, non: .005, bong: .3, sai: .004 }); m.mieng('than', 'khoi2', [phu(khan, .012, (x, y, z) => { const a = atan2(x / .42, z / .37); return (y - VK(a / 2 / PI * 14)[1] + .045 + .02 * sin(a * 4)) * .9; }, .025)], { o: .03, non: .003, bong: .3, sai: .004 });
  m.khop('khan', 'than', [.36, .74, .2]);
  // đuôi khăn dẹt, vắt ra phía trước vai trái, cuộn ngược lên rồi uốn vào
  const DK = [[.26, .73, .25], [.45, .7, .25], [.63, .79, .25], [.695, .98, .25], [.63, 1.14, .25], [.51, 1.16, .25], [.485, 1.05, .25]], RK = [.1, .13, .13, .115, .09, .06, .03];
  const d0 = day(DK, RK, { n: 5 }), duoi = tuy((x, y, z) => d0.d(x, y, .25 + (z - .25 + (x - .4) * .45) / .62) * .72, [d0.lo[0], d0.lo[1], -.1], [d0.hi[0], d0.hi[1], .45]);
  m.mieng('khan', 'khoi', [duoi], { o: .028, k: .01, non: .004, bong: .3, sai: .0036 });
  ong(m, 'khan', 'khoi2', [[.38, .715], [.55, .74], [.675, .87], [.69, 1.02], [.62, 1.14], [.53, 1.155], [.5, 1.1]].map(([x, y]) => { const w = cham(duoi, [x, y, .2], [0, 0, 1], .5); return ra(w.p, w.n, .004); }), [.014, .024, .027, .025, .021, .017, .012], { n: 4, K: 5, bong: .3 });
  const xo = ngua(m, CUA_DAU, C, 7);
  m.diem = { cao: 1.72, tam: [0, .7, 0], mieng: xo([0, C[1] - .24, C[2] + .5]), tay: [.24, .43, .56], beo: .68 };
  await hoan(m, 1.06, 2.25);
}
