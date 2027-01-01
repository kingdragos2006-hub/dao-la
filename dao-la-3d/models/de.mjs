// ===== Dê Cuộn và hai nhánh: de (sừng cuộn quấn dây đồng), de1 (Dê Sét sừng dang, vương miện tia chớp), de2 (Dê Bịt Mắt đứng hai chân) =====
// Theo hình vẽ de() trong gamenow/art.js, art3.js. de, de1: bốn chân, tayT, tayP là hai chân trước, chanT, chanP là hai chân sau. de2: hai tay quờ quạng.
// Chạy: node models/de.mjs [de de1 de2]
import { Mo, xuat, cau, que, hop, day, la, tuy, khoet, guong, congQua, nhieu, mtx } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, asin, atan2, sqrt, PI } = Math, D = PI / 180;
const CHI = process.argv.slice(2), lam = id => !CHI.length || CHI.includes(id);

// ---- phép dùng riêng ----
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const em = (a, b, v) => { v = min(1, max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
const gop = (ds, k) => tuy((x, y, z) => { let d = 1e9; for (const p of ds) d = d > 1e8 ? p.d(x, y, z) : smin(d, p.d(x, y, z), p.k == null ? k : p.k); return d; }, [0, 1, 2].map(i => min(...ds.map(p => p.lo[i])) - k * .3), [0, 1, 2].map(i => max(...ds.map(p => p.hi[i])) + k * .3));
const phu = (f, dy, cat, k = .03) => tuy((x, y, z) => smax(f.d(x, y, z) - dy, cat(x, y, z), k), f.lo.map(v => v - dy), f.hi.map(v => v + dy)); // lớp đất đắp lên mặt khối f, chỉ ở chỗ cat < 0
const sieu = (at, [a, b, c], p) => tuy((x, y, z) => { x = abs(x - at[0]) / a; y = abs(y - at[1]) / b; z = abs(z - at[2]) / c; const k = (x ** p + y ** p + z ** p) ** (1 / p); if (k < .3) return -.2; const g = k ** (1 - p); return (k - 1) / hypot(g * x ** (p - 1) / a, g * y ** (p - 1) / b, g * z ** (p - 1) / c); }, [at[0] - a, at[1] - b, at[2] - c], [at[0] + a, at[1] + b, at[2] + c]); // bầu dục hơi vuông
const chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); };
const cheo = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const tru2 = (a, b) => a.map((v, i) => v - b[i]), ra = (p, n, k) => p.map((v, i) => v + n[i] * k);
const huong = (f, p) => { const e = .006; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.3) => { h = chuan(h); let t = xa; for (let i = 0; i < 140; i++) { const d = f.d(...ra(o, h, t)); if (d < .0005) break; t -= d * .7; } const p = ra(o, h, t); return { p, n: huong(f, p) }; }; // đi từ ngoài vào, chạm mặt khối ở đâu
const xoayTheo = (n, z = 0) => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, z];
const mauSo = t => { const n = parseInt(t.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const chom = (nc, tam, n, rx, ry, dy, k = .012) => { n = chuan(n); const s = chuan([n[2], 0, -n[0]]), u = cheo(n, s); return tuy((x, y, z) => { const a = x - tam[0], b = y - tam[1], c = z - tam[2], t = a * n[0] + b * n[1] + c * n[2], p = a * s[0] + b * s[1] + c * s[2], q = a * u[0] + b * u[1] + c * u[2]; return max(smax(nc.d(x, y, z) - dy, (hypot(p / rx, q / ry) - 1) * min(rx, ry), k), -t); }, nc.lo.map(v => v - dy), nc.hi.map(v => v + dy)); }; // miếng tròn dán cong theo mặt khối
// phiến đất cắt theo hình K (đa giác trong mặt XY cục bộ), dày h mỗi bên, bo tròn mép
const phien = (at, K, h, bo, xoay = [0, 0, 0]) => { const m = mtx(xoay), n = K.length, R = max(...K.map(p => hypot(...p))) + bo + h; return tuy((x, y, z) => { x -= at[0]; y -= at[1]; z -= at[2]; const px = m[0] * x + m[3] * y + m[6] * z, py = m[1] * x + m[4] * y + m[7] * z, pz = m[2] * x + m[5] * y + m[8] * z; let d = 1e9, s = 1; for (let i = 0, j = n - 1; i < n; j = i++) { const [ax, ay] = K[i], [bx, by] = K[j], ex = bx - ax, ey = by - ay, wx = px - ax, wy = py - ay, t = min(1, max(0, (wx * ex + wy * ey) / (ex * ex + ey * ey))), qx = wx - ex * t, qy = wy - ey * t; d = min(d, qx * qx + qy * qy); const c1 = py >= ay, c2 = py < by, c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s; } const a = s * sqrt(d), b = abs(pz) - h; return min(max(a, b), 0) + hypot(max(a, 0), max(b, 0)) - bo; }, at.map(v => v - R), at.map(v => v + R)); };
const SET = [[-1, 17], [-10, -1], [-1.5, -1], [-6, -18], [10.5, 5], [2, 5], [8, 17]]; // hình tia sét, y lên
const tia = (at, s, h, bo, xoay) => phien(at, SET.map(([x, y]) => [x * s, y * s]), h, bo, xoay);

// ---- miếng dựng lưới thẳng cho nhẹ ---- m.them: { khop, mau, H: hàng điểm khép vòng, N: hướng từng điểm, o }
// N tự tính từ lưới nếu không cho
const tuN = H => { const L = H.length, K = H[0].length; return H.map((h, i) => h.map((_, k) => { const t = tru2(H[min(L - 1, i + 1)][k], H[max(0, i - 1)][k]); return chuan(cheo(tru2(h[(k + 1) % K], h[(k + K - 1) % K]), t)); })); };
const dan = (m, khop, mau, H, N, o = {}) => (m.them ||= []).push({ khop, mau, H, N: N || tuN(H), o });
// khung chạy dọc đường cong: [điểm, tiếp tuyến, e, f, bán kính]
function khung(Q, kin) { let e = null; const n = Q.length; return Q.map((q, i) => { const t = chuan([0, 1, 2].map(j => Q[kin ? (i + 1) % n : min(n - 1, i + 1)][j] - Q[kin ? (i + n - 1) % n : max(0, i - 1)][j])); if (!e) e = chuan(cheo(t, abs(t[1]) < .8 ? [0, 1, 0] : [1, 0, 0])); const d = e[0] * t[0] + e[1] * t[1] + e[2] * t[2]; e = chuan(e.map((v, j) => v - t[j] * d)); return [q.slice(0, 3), t, e, cheo(t, e), q[3]]; }); }
function ong(m, khop, mau, pts, r, o = {}) {
  const K = o.K || 6, P0 = pts.map((p, i) => [...p, Array.isArray(r) ? r[i] : r]), Q = o.thang || o.kin ? P0 : congQua(P0, o.n || 3), H = [], N = [], F = khung(Q, o.kin);
  const vong = (p, t, e, f, rr, dau) => { const hg = [], nn = []; for (let k = 0; k < K; k++) { const a = k / K * 2 * PI, v = [0, 1, 2].map(j => e[j] * cos(a) + f[j] * sin(a)); hg.push(ra(p, v, rr)); nn.push(dau ? chuan(v.map((x, j) => x * .5 + t[j] * dau)) : v); } H.push(hg); N.push(nn); };
  F.forEach(([p, t, e, f, r1], i) => { if (!o.kin && i === 0) vong(ra(p, t, -r1 * .55), t, e, f, r1 * .5, -1); vong(p, t, e, f, r1, 0); if (!o.kin && i === F.length - 1) vong(ra(p, t, r1 * .55), t, e, f, r1 * .5, 1); });
  if (o.kin) { H.push(H[0]); N.push(N[0]); } dan(m, khop, mau, H, N, { ...o, nap: !o.kin });
}
/* sừng: con đất vê theo S [[x,y,z,r]...] (đã dày điểm), thiết diện hơi dẹt và vặn dần nên xoắn thật; mỗi vòng dây ở giữa hai khoanh đất phồng.
   c: { vong: số vòng dây, dep: độ dẹt, van: số vòng vặn, phong: khoanh phồng, day: độ mập của dây, tu, toi: dây chạy từ đâu tới đâu (0..1) } */
function sung(m, khop, mau, mauDay, S, c) {
  const K = c.K || 11, F = khung(S), n = S.length, L = [0]; for (let i = 1; i < n; i++) L.push(L[i - 1] + hypot(...tru2(S[i], S[i - 1]).slice(0, 3))); const T = L.map(l => l / L[n - 1]);
  const w = t => (t - c.tu) / (c.toi - c.tu) * c.vong, bk = (t, a) => 1 + c.dep * cos(2 * (a - t * c.van * 2 * PI)) + (t > c.tu - .02 && t < c.toi + .03 ? c.phong * (abs(sin(PI * (w(t) - a / 2 / PI))) - .5) : 0);
  const H = F.map(([p, , e, f, r], i) => Array.from({ length: K }, (_, k) => { const a = k / K * 2 * PI, q = [0, 1, 2].map(j => p[j] + (e[j] * cos(a) + f[j] * sin(a)) * r * bk(T[i], a)), h = .012 * nhieu(q[0] * 6 + 3, q[1] * 6, q[2] * 6); return ra(q, chuan(tru2(q, p)), h); }));
  const [pc, tc, , , rc] = F[n - 1]; H.push(H[n - 1].map(q => ra(ra(pc, tru2(q, pc), .55), tc, rc * .7))); dan(m, khop, mau, H, null, { nap: 1, bong: .5, vet: 1 });
  if (!c.day) return F; const tai = t => { let i = 1; while (i < n - 1 && T[i] < t) i++; const k = (t - T[i - 1]) / (T[i] - T[i - 1] || 1), g = j => F[i - 1][j].map((v, q) => v + (F[i][j][q] - v) * k); return [g(0), g(2), g(3), F[i - 1][4] + (F[i][4] - F[i - 1][4]) * k]; };
  const M = c.vong * (c.M || 9) | 0, P = [], R = []; for (let i = 0; i <= M; i++) { const t = c.tu + (c.toi - c.tu) * i / M, a = w(t) * 2 * PI, [p, e, f, r] = tai(t); P.push([0, 1, 2].map(j => p[j] + (e[j] * cos(a) + f[j] * sin(a)) * r * (bk(t, a) + .0))); R.push(c.day * (.62 + .38 * r / S[0][3]) * (.35 + .65 * em(0, .09, min(i / M, 1 - i / M)))); } ong(m, khop, mauDay, P, R, { thang: 1, K: c.Kd || 5, bong: .6 }); return F;
}
// viên đất dẹt ấn lên mặt khối: tâm p, hướng n, bán kính a b, dày h, xoay g độ
function vien(m, khop, mau, p, n, a, b, h, g = 0, o = {}) { const u = chuan(cheo(abs(n[1]) < .9 ? [0, 1, 0] : [0, 0, 1], n)), v = cheo(n, u), M = o.M || 14, H = [], N = []; for (const [r, e, ng] of [[.02, 1, 0], [.55, .9, .25], [.88, .55, .8], [1, .05, 1.5], [.98, -.7, 1.6]]) { const hg = [], nn = []; for (let k = 0; k < M; k++) { const t = -k / M * 2 * PI, w = 1 + (o.meo ?? .05) * (sin(t * 3 + g) + .8 * sin(t * 5 + g * 2)), x = cos(t) * a * r * w, y = sin(t) * b * r * w, G = g * D, X = x * cos(G) - y * sin(G), Y = x * sin(G) + y * cos(G); hg.push([0, 1, 2].map(j => p[j] + u[j] * X + v[j] * Y + n[j] * h * e)); const l = hypot(X, Y) || 1; nn.push(chuan([0, 1, 2].map(j => n[j] * cos(ng) + (u[j] * X + v[j] * Y) / l * sin(ng)))); } H.push(hg); N.push(nn); } dan(m, khop, mau, H, N, { vet: 1, ...o, nap: 0 }); }
const napThem = m => {
  // tối ở khe: bỏ mắt nhắm đang giấu, không thì tròng mắt vàng bị tối đen
  const an = m.ix('nham'); m.chung = (x, y, z, tru = -1) => { let d = 1e9; m.mieng_.forEach((q, i) => { if (i === tru || q.kh === an) return; const b = hypot(max(q.lo[0] - x, 0, x - q.hi[0]), max(q.lo[1] - y, 0, y - q.hi[1]), max(q.lo[2] - z, 0, z - q.hi[2])); if (b < d && b < .5) { const v = q.d(x, y, z); if (v < d) d = v; } }); return d; };
  const g0 = m.goi.bind(m); m.goi = (V, T, dem) => {
    for (const { khop, mau, H, N, o } of m.them || []) {
      const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), b = V.length, L = H.length, K = H[0].length, t0 = T.length;
      H.forEach((hg, i) => hg.forEach((q, k) => { const h = N[i][k]; let oc = 0; for (const [d, w] of [[.025, 1], [.06, .8], [.12, .6], [.22, .42], [.36, .28]]) { const z = min(m.chung(...ra(q, h, d)), q[1] + h[1] * d + .01); oc += min(1, max(0, (d - z) / d)) * w; } V.push([...q, ...h, ...c, max(.14, 1 - oc / 3.1 * 1.2) * (o.toi || 1), o.bong ?? .4, o.sang || 0, kh, kh, 0, o.vet || 0]); }));
      for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const k1 = (k + 1) % K, A = b + i * K + k, B = b + i * K + k1, E = A + K, F = B + K; T.push(A, B, E, B, F, E); }
      if (o.nap) for (const [i, dao] of [[0, 1], [L - 1, 0]]) for (let k = 1; k < K - 1; k++) { const a = b + i * K; dao ? T.push(a, a + k + 1, a + k) : T.push(a, a + k, a + k + 1); }
      dem.push([khop + '/' + mau, (T.length - t0) / 3]);
    } if (process.env.DEM) console.log(dem.map(([i, n]) => (m.mieng_[i] ? i + m.xuong_[m.mieng_[i].kh].ten : i) + ':' + n).join(' ')); return g0(V, T, dem); };
};
const dat0 = Object.assign(hop([0, -.2, 0], [2, .2, 2], .01), { khoet: 1, k: .02 }); // mặt sân cắt phẳng dưới móng
const goc_ = (p, r, S) => [...congQua([[...p, r], S[0], S[1]], 3).slice(0, 3), ...S]; // nối gốc sừng lún vào trong đầu
const DOI = [[1, 'T'], [-1, 'P']], guongX = (q, S) => q > 0 ? S : S.map(([x, ...r]) => [-x, ...r]);
// ngửa khuôn mặt lên một chút quanh trục cổ, vì máy quay nhìn từ trên xuống
function ngua(m, ten, tam, do_) {
  const a = -do_ * D, cA = cos(a), sA = sin(a), xo = ([x, y, z]) => { y -= tam[1]; z -= tam[2]; return [x, tam[1] + y * cA - z * sA, tam[2] + y * sA + z * cA]; };
  for (const q of m.mieng_) if (ten.includes(m.xuong_[q.kh].ten)) { const d = q.d; q.d = (x, y, z) => { y -= tam[1]; z -= tam[2]; return d(x, tam[1] + y * cA + z * sA, tam[2] - y * sA + z * cA); }; const G = [0, 1, 2, 3].map(i => xo([0, i & 1 ? q.hi[1] : q.lo[1], i & 2 ? q.hi[2] : q.lo[2]])); for (const j of [1, 2]) { q.lo[j] = min(...G.map(g => g[j])); q.hi[j] = max(...G.map(g => g[j])); } }
  for (const q of m.them || []) if (ten.includes(q.khop)) { q.H = q.H.map(h => h.map(xo)); q.N = q.N.map(h => h.map(([x, y, z]) => [x, y * cA - z * sA, y * sA + z * cA])); }
  for (const k of m.xuong_) if (ten.includes(k.ten) && k.ten !== 'dau') k.at = xo(k.at).map(v => +v.toFixed(4)); return xo;
}
const tron3 = v => v.map(t => +t.toFixed(3));
const xuatNhe = (m, k) => { for (const q of m.mieng_) q.c.sai *= k; return xuat(m); };
const CUA_DAU = ['dau', 'mat', 'nham', 'taiT', 'taiP', 'rau', 'tiaset', 'vuong', 'khan'];

const NEN = { ink: '#2a1820', trang: '#ffffff', F: '#f3ead6', F2: '#cdbfa6', D: '#4a3b45', C: '#d98a3a', C2: '#9c5820', Y: '#f7cf3c', tai: '#e2a596', mui: '#8a5560', ma: '#e8978c' };

/* áo lông: khối E phủ xuống tới gấu, gấu xẻ thành n lọn nhọn, mỗi lọn hơi phồng, khe giữa hai lọn hơi lõm.
   gau: độ cao mũi lọn, sau: độ dài lọn, zc: tâm để chia lọn, tren: độ cao khe mờ hẳn */
const aoLong = (E, { n, gau, sau, zc, tren, phong: ph = .03, lech = 0, meo = .8 }) => tuy((x, y, z) => { const a = atan2(x, (z - zc) * meo), u = abs(cos(a * n / 2 + lech)), w = .75 + .25 * sin(a * 3 + 1.7), m = 1 - em(gau + sau, tren, y); return smax(E.d(x, y, z) - ph * (u ** .8 - .5) * m, gau + sau * w * (1 - u ** 1.15) - y, .035) * .9; }, E.lo.map(v => v - ph), E.hi.map(v => v + ph));

/* đầu dê: trán tròn, mặt dài thuôn xuống cằm. h: toạ độ đầu (gốc ở giữa hai mắt) ra toạ độ con */
function dauDe(m, c) {
  const { C, s } = c, h = (x, y, z) => [x * s, C[1] + y * s, C[2] + z * s], hr = r => Array.isArray(r) ? r.map(v => v * s) : r * s;
  const dau = gop([cau(h(0, .045, -.05), hr([.325, .315, .305])), que(h(0, -.08, .03), h(0, -.375, .15), .25 * s, .15 * s)], .15);
  const truoc = (x, y) => cham(dau, h(x, y, 0), [0, 0, 1], 1.1);
  return { h, hr, dau, truoc };
}
// tai lá: gốc trong đầu, chĩa ngang ra hơi cụp, lót hồng
function taiDe(m, { h, hr }, s, B, da = 'F') {
  for (const [q, T] of DOI) { const g = p => q > 0 ? p : guong(p), A = h(.24, -.03, -.05), E = h(...B), ph = [.1, .38, 1], u = (t, dz) => A.map((v, i) => v + (E[i] - v) * t + (i === 2 ? dz : 0));
    m.mieng('tai' + T, da, [g(la(A, E, .115 * s, .04 * s, { phap: ph, cong: -.03 * s }))], { o: .027, k: .05, sai: .0036, non: .004 });
    m.mieng('tai' + T, 'tai', [g(la(u(.36, .034 * s), u(.9, .028 * s), .066 * s, .02 * s, { phap: ph, cong: -.014 * s }))], { o: .02, non: .001, sai: .003 }); }
}
/* mắt vàng, mí trên sụp. DM: [mí ngang đâu, độ chéo] tính theo bán kính, dương là phía tai cao hơn; da: màu mí */
function matDe(m, { hr, truoc }, s, { EX, EY, r, DM, da, vang, hl = .14 }) {
  for (const q of [1, -1]) {
    const e = truoc(EX * q, EY), n = chuan([e.n[0] * .7, e.n[1] * .5 + .12, e.n[2]]), X = xoayTheo(n), p = ra(e.p, n, -.004 * s), ball = cau(p, hr([r, r, r * .6]), { xoay: X }), ngang = chuan([n[2], 0, -n[0]]), len = cheo(n, ngang), o_ = (u, v) => p.map((t, i) => t + ngang[i] * u * s + len[i] * v * s), M = { k: 0, bong: 1, vet: 0, non: 0, o: .0125, sai: .0013 };
    m.mieng('mat', 'ink', [cau(ra(p, n, -.02 * s), hr([r * 1.2, r * 1.2, r * .62]), { xoay: X })], { ...M, o: .026, sai: .0034, bong: .5 }); m.mieng('mat', vang, [ball], { ...M, o: .021, sai: .0026, sang: .14 });
    m.mieng('mat', 'ink', [chom(ball, o_(-.13 * r * q, -.1 * r), n, .56 * r * s, .6 * r * s, .005)], M); m.mieng('mat', 'trang', [chom(ball, o_(-.13 * r * q - .22 * r * (hl < .1 ? -q : 1), hl * r), n, .19 * r * s, .19 * r * s, .012)], { ...M, sang: .25 });
    const cat = (u, v) => (DM[0] + DM[1] * u * q / (r * s)) * r * s - v, loc = (x, y, z) => { const a = tru2([x, y, z], p); return [a[0] * ngang[0] + a[1] * ngang[1] + a[2] * ngang[2], a[0] * len[0] + a[1] * len[1] + a[2] * len[2]]; }, rm = [r * 1.16, r * 1.18, r * .74];
    m.mieng('mat', da, [phu(cau(ra(p, n, -.004), hr(rm), { xoay: X }), 0, (x, y, z) => cat(...loc(x, y, z)), .012)], { o: .02, non: .001, sai: .002 });
    ong(m, 'mat', 'ink', [-1.3, -.72, 0, .72, 1.3].map(t => { const u = t * r * q, v = (DM[0] + DM[1] * t) * r, w = sqrt(max(.02, 1 - (u / rm[0]) ** 2 - (v / rm[1]) ** 2)) * rm[2]; return ra(o_(u, v), n, w * s - .003); }), [.016, .022, .024, .022, .016].map(v => v * s), { n: 2, K: 6 });
    // mắt nhắm: mí che kín, một nét cong
    const mn = [r * 1.26, r * 1.26, r * .8]; m.mieng('nham', da, [cau(p, hr(mn), { xoay: X })], { o: .028, non: 0, sai: .0044 });
    ong(m, 'nham', da === 'D' ? 'Y' : 'ink', [-1, -.5, 0, .5, 1].map(t => { const u = t * r * .84, v = -r * .3 - r * .26 * (1 - t * t); return ra(o_(u, v), n, (mn[2] * sqrt(max(0, 1 - (u / mn[0]) ** 2 - (v / mn[1]) ** 2)) + .003) * s); }), [.011, .016, .019, .016, .011].map(v => v * s), { n: 2, K: 5 });
  }
}
// mũi nửa vầng trăng, nét nhân trung và miệng trễ xuống
function muiDe(m, { dau, h, truoc }, s) {
  const y0 = -.285; m.mieng('dau', 'mui', [phu(dau, .018 * s, (x, y, z) => { x /= s; y = (y - h(0, 0, 0)[1]) / s; return z < h(0, 0, .05)[2] ? .2 : max((hypot(x / .1, (y - y0) / .085) - 1) * .085, y - y0 - .012 + 2.2 * x * x) * s; }, .025)], { o: .019, non: .002, bong: .7, sai: .0022 });
  const net = (P, R) => ong(m, 'dau', 'ink', P.map(([x, y]) => { const p = truoc(x, y); return ra(p.p, p.n, .003); }), R.map(v => v * s), { n: 2, K: 5 });
  net([[0, -.36], [0, -.39], [0, -.418]], [.014, .014, .014]); net([[-.085, -.448], [-.045, -.426], [0, -.416], [.045, -.426], [.085, -.452]], [.011, .016, .017, .016, .011]);
}
/* bờm sống lưng: dải lông mép răng cưa, mỗi răng là một chùm lông chỉ về sau, càng về mũi càng rộng và dày. doc(y, z): 0 ở gáy tới 1 ở mông, n răng, r: nửa bề rộng, ngoai(y, z) > 0 thì cắt bỏ */
function bomDe(m, E, mau, { doc, n, r, ngoai, day: dy = .034, o = .026 }) {
  const f = tuy((x, y, z) => { const t = doc(y, z), v = t * n + abs(x) * 1.6, p = v - Math.floor(v), q = p < .8 ? p / .8 : (1 - p) / .2, w = r * (.42 + .58 * q) * (1 - .35 * em(.5, 1, t)); return smax(E.d(x, y, z) - dy * (.35 + .65 * q), max(abs(x) - w, ngoai(y, z)), .03) * .8; }, E.lo.map(v => v - dy), E.hi.map(v => v + dy));
  f.lo[0] = -r - .05; f.hi[0] = r + .05; m.mieng('than', mau, [f], { o, k: .02, sai: .004, non: .006 });
}
// bốn chân ngắn: ống chân sẫm hơn lông, móng đen chẻ đôi
function chanDe(m, L) {
  for (const [t, x, z] of [['tayT', L.x, L.z1], ['tayP', -L.x, L.z1], ['chanT', L.x2 || L.x, L.z2], ['chanP', -(L.x2 || L.x), L.z2]]) mongDe(m, t, x, z, L.r, L.h, L.mau || 'F2');
}
function mongDe(m, t, x, z, r, cao, mau) {
  const hm = r * 1.05, F = z + .015 + r * 1.2; m.mieng(t, mau, [que([x, hm, z], [x, cao, z], r * .8, r * .95)], { o: .034, sai: .005 });
  m.mieng(t, 'D', [tuy((X, y, Z) => { const k = 1.13 - .16 * em(0, hm * 1.3, y); return sieu([x, hm * .55, z + .012], [r * 1.12, hm * .72, r * 1.16], 3.6).d(x + (X - x) / k, y, z + .012 + (Z - z - .012) / k) * .95; }, [x - r * 1.35, 0, z - r * 1.4], [x + r * 1.35, hm * 1.35, z + r * 1.45]), dat0, { ...que([x, -.02, F + .01], [x, hm * .95, F - .01], .02, .012), khoet: 1, k: .02 }], { o: .026, non: .004, bong: .6, sai: .003 });
}

// ================= dáng gốc: Dê Cuộn =================
if (lam('de')) {
  const m = new Mo('de', { mau: { ...NEN, vang: '#ffe48a' }, o: .038, k: .05, non: .006, bong: .38, sai: .0036 }), C = [0, .97, .31], s = 1, H = dauDe(m, { C, s }), { h, dau, truoc } = H, e0 = truoc(.165, 0);
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .38, -.15]).khop('dau', 'than', h(0, -.16, -.2)).khop('mat', 'dau', [0, e0.p[1], e0.p[2]]).khop('nham', 'dau', [0, e0.p[1], e0.p[2]]).khop('taiT', 'dau', h(.29, -.03, -.05)).khop('taiP', 'dau', h(-.29, -.03, -.05)).khop('rau', 'dau', h(0, -.47, .13)).khop('tiaset', 'dau', h(0, .38, .03)).khop('duoi', 'than', [0, .66, -.58]);
  const L = { x: .235, x2: .25, z1: .13, z2: -.42, r: .115, h: .32 }; m.khop('tayT', 'goc', [L.x, L.h, L.z1]).khop('tayP', 'goc', [-L.x, L.h, L.z1]).khop('chanT', 'goc', [L.x2, L.h, L.z2]).khop('chanP', 'goc', [-L.x2, L.h, L.z2]);
  // thân: bụng sẫm nằm trong, áo lông trùm ngoài
  m.mieng('than', 'F2', [cau([0, .42, -.15], [.36, .22, .42])], { o: .05, sai: .006 });
  const E = gop([sieu([0, .46, -.16], [.445, .36, .5], 2.5), que([0, .6, .05], [0, .82, .16], .27, .2)], .14); m.mieng('than', 'F', [aoLong(E, { n: 12, gau: .175, sau: .18, zc: -.15, tren: .84, phong: .06 })], { o: .035, sai: .0046 });
  m.mieng('duoi', 'F', [day([[0, .62, -.56], [0, .7, -.68], [0, .84, -.74], [0, .95, -.7]], [.07, .09, .07, .022], { n: 4 })], { o: .028, sai: .004 });
  bomDe(m, E, 'F2', { doc: (y, z) => (.04 - z) / .66, n: 4, r: .16, ngoai: (y, z) => max(z - .04, .6 - y) });
  chanDe(m, L);
  // đầu
  m.mieng('dau', 'F', [dau], { o: .036, sai: .003, non: .004 }); taiDe(m, H, s, [.66, -.085, -.1]); muiDe(m, H, s);
  matDe(m, H, s, { EX: .165, EY: 0, r: .104, DM: [.42, .1], da: 'F', vang: 'vang' });
  for (const q of [1, -1]) { const p = truoc(.225 * q, -.2); vien(m, 'dau', 'ma', ra(p.p, p.n, -.006), p.n, .062, .04, .018); }
  // chỏm tóc giọt nước rủ trước trán, tia sét con cắm trên chỏm
  m.mieng('dau', 'F', [gop([cau(h(0, .4, .05), [.085, .1, .09]), que(h(0, .38, .12), h(0, .235, .245), .07, .025)], .05)], { o: .024, sai: .003 });
  m.mieng('tiaset', 'Y', [tia(h(.0, .61, .03), .0096, .024, .015, [0, 0, -6])], { o: .02, non: .002, bong: .8, sang: .2, vet: 0, sai: .0016 });
  // râu
  m.mieng('rau', 'F2', [day([h(0, -.42, .1), h(0, -.54, .13), h(0, -.66, .12), h(0, -.77, .09)], [.1, .098, .066, .018], { n: 4 })], { o: .026, sai: .003, non: .008 });
  m.khop('sungT', 'dau', h(.13, .05, 0)).khop('sungP', 'dau', h(-.13, .05, 0));
  // sừng cuộn: gốc ở trước đỉnh đầu, vòng lên, ra sau, xuống, rồi cuộn vào trong, tâm nhô ra ngoài
  for (const [q] of DOI) { const S = [], N = 33, g = 34 * D, O = h(.475, .3, -.04), e1 = [cos(g), 0, -sin(g)], n = [sin(g), .06, cos(g)]; for (let i = 0; i <= N; i++) { const t = i / N, a = (192 - 540 * t) * D, R = .245 * (1 - t) ** .8 + .045, w = -.05 + .24 * t ** 1.5; S.push([...[0, 1, 2].map(j => O[j] + (e1[j] * cos(a) + (j === 1) * sin(a)) * R + n[j] * w), .122 * (1 - t) ** .55 + .03]); }
    sung(m, q > 0 ? 'sungT' : 'sungP', 'C', 'C2', guongX(q, goc_(h(.13, .05, .0), .135, S)), { vong: 8, tu: .17, toi: .93, dep: .05, van: 1.5, phong: .1, day: .027, K: 10, M: 8, Kd: 4 }); }
  napThem(m); const xo = ngua(m, CUA_DAU, h(0, -.16, -.2), 6);
  m.diem = { cao: 1.76, tam: [0, .58, -.05], mieng: tron3(xo(h(0, -.4, .36))), tay: [.235, .08, .3], beo: .46 };
  await xuatNhe(m, 1.35);
}

// ================= nhánh 1: Dê Sét, sừng dang đầu bi vàng, vương miện tia chớp, râu đen đeo tia sét =================
if (lam('de1')) {
  const m = new Mo('de1', { mau: { ...NEN, kem: '#fff3b0' }, o: .04, k: .05, non: .006, bong: .4, sai: .004 }), C = [0, 1.08, .36], s = 1.1, H = dauDe(m, { C, s }), { h, dau, truoc } = H, e0 = truoc(.165, 0);
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .43, -.18]).khop('dau', 'than', h(0, -.16, -.2)).khop('mat', 'dau', [0, e0.p[1], e0.p[2]]).khop('nham', 'dau', [0, e0.p[1], e0.p[2]]).khop('taiT', 'dau', h(.29, -.05, -.05)).khop('taiP', 'dau', h(-.29, -.05, -.05)).khop('rau', 'dau', h(0, -.47, .13)).khop('vuong', 'dau', h(0, .2, -.12)).khop('duoi', 'than', [0, .78, -.68]);
  const L = { x: .28, x2: .3, z1: .15, z2: -.5, r: .14, h: .38 }; m.khop('tayT', 'goc', [L.x, L.h, L.z1]).khop('tayP', 'goc', [-L.x, L.h, L.z1]).khop('chanT', 'goc', [L.x2, L.h, L.z2]).khop('chanP', 'goc', [-L.x2, L.h, L.z2]);
  m.mieng('than', 'F2', [cau([0, .5, -.18], [.43, .27, .5])], { o: .055, sai: .007 });
  const E = gop([sieu([0, .55, -.19], [.53, .42, .59], 2.5), que([0, .7, .06], [0, .95, .18], .33, .24)], .16); m.mieng('than', 'F', [aoLong(E, { n: 12, gau: .19, sau: .21, zc: -.18, tren: .98, phong: .07, meo: .85 })], { o: .038, sai: .0046 });
  bomDe(m, E, 'D', { doc: (y, z) => (.04 - z) / .72, n: 4, r: .23, ngoai: (y, z) => max(z - .04, .82 - y), day: .04 });
  m.mieng('duoi', 'F', [day([[0, .74, -.68], [0, .84, -.82], [0, .95, -.88]], [.085, .105, .088], { n: 4 })], { o: .03, sai: .004 }); m.mieng('duoi', 'D', [day([[0, .94, -.88], [0, 1.0, -.89], [0, 1.1, -.875], [0, 1.2, -.8]], [.085, .102, .075, .02], { n: 4 })], { o: .028, sai: .004 });
  chanDe(m, L);
  m.mieng('dau', 'F', [dau], { o: .038, sai: .003, non: .004 }); taiDe(m, H, s, [.655, -.1, -.1]); muiDe(m, H, s);
  // mặt nạ sẫm quanh hai mắt, vắt ra tới gốc tai
  m.mieng('dau', 'D', [phu(dau, .014, (x, y, z) => { const u = abs(x) / s, v = (y - C[1]) / s, tr = .085 + 1.15 * u * u, du = -.055 - .115 * em(.03, .13, u) * (1 - em(.24, .36, u)); return max(v - tr, du - v, (C[2] - .02 * s - z) / s) * s * .8; }, .03)], { o: .024, sai: .0028, non: .002 });
  matDe(m, H, s, { EX: .165, EY: 0, r: .112, DM: [.3, .34], da: 'D', vang: 'Y', hl: .02 });
  m.mieng('dau', 'D', [gop([cau(h(0, .385, .06), [.095, .125, .1]), que(h(0, .36, .13), h(0, .2, .27), .085, .025)], .05)], { o: .026, sai: .003 }); // chỏm tóc đen
  // vương miện năm nhánh nhọn mọc sau trán
  { const NH = [[-78, .3], [-62, .66], [-46, .42], [-31, .6], [-16, .4], [0, .64], [16, .4], [31, .6], [46, .42], [62, .66], [78, .3]], bk = g => { let i = 1; while (i < NH.length - 1 && NH[i][0] < g) i++; const [a, b] = NH[i - 1], [c, d] = NH[i]; return b + (d - b) * (g - a) / (c - a); };
    const lop = (mau, k, dy, gm, o) => { const G = []; for (let i = 0; i < NH.length; i++) { if (abs(NH[i][0]) > gm) continue; G.push(NH[i][0]); if (i < NH.length - 1 && abs(NH[i + 1][0]) <= gm) G.push((NH[i][0] + NH[i + 1][0]) / 2); }
      const dt = (g, R, z) => h(sin(g * D) * R, .03 + cos(g * D) * R, -.1 - .42 * (R - .3) + z); const Hg = G.map(g => { const R0 = .24, R1 = R0 + (bk(g) - R0) * k, Rm = (R0 + R1) / 2; return [dt(g, R1, dy * .32), dt(g, Rm, dy), dt(g, R0, dy), dt(g, R0, -dy), dt(g, Rm, -dy), dt(g, R1, -dy * .32)]; }); dan(m, 'vuong', mau, Hg, null, { nap: 1, ...o }); };
    lop('kem', 1, .042, 90, { bong: .6, sang: .1 }); lop('Y', .78, .062, 90, { bong: .8, sang: .16 }); }
  // râu đen, tia sét vàng nổi trên râu
  { const R = day([h(0, -.45, .06), h(0, -.555, .115), h(0, -.7, .14), h(0, -.86, .1)], [.15, .175, .145, .03], { n: 4 }); m.mieng('rau', 'D', [R], { o: .03, sai: .003, non: .006 }); const p = cham(R, h(0, -.64, 0), [0, 0, 1]), n = chuan([0, p.n[1] - .1, p.n[2]]); m.mieng('rau', 'Y', [tia(ra(p.p, n, .002), .0084, .024, .014, xoayTheo(n, -4))], { o: .021, non: .001, bong: .85, sang: .22, vet: 0, sai: .0013 }); }
  m.khop('sungT', 'dau', h(.12, .1, 0)).khop('sungP', 'dau', h(-.12, .1, 0));
  // sừng dang: ngang ra, ngả sau, vút lên rồi chụm vào; vặn xoắn, quấn dây đồng, chót gắn bi vàng
  const SG = congQua([[.12, .1, .0, .14], [.33, .12, -.08, .148], [.525, .2, -.17, .135], [.612, .38, -.18, .116], [.575, .56, -.08, .096], [.47, .645, .04, .08]].map(([x, y, z, r]) => [...h(x, y, z), r * s]), 6);
  for (const [q] of DOI) { sung(m, q > 0 ? 'sungT' : 'sungP', 'C', 'C2', guongX(q, SG), { vong: 6, tu: .27, toi: .92, dep: .1, van: 1.4, phong: .13, day: .03, K: 10, M: 9, Kd: 4 }); const [x, y, z] = SG[SG.length - 1]; m.mieng(q > 0 ? 'sungT' : 'sungP', 'Y', [cau([q * (x - .02), y + .03, z + .035], .108)], { o: .028, non: .002, bong: .9, sang: .2, vet: 0, sai: .0026 }); }
  napThem(m); const xo = ngua(m, CUA_DAU, h(0, -.16, -.2), 6);
  m.diem = { cao: 1.94, tam: [0, .68, -.05], mieng: tron3(xo(h(0, -.4, .37))), tay: [.28, .1, .36], beo: .56 };
  await xuatNhe(m, 1.7);
}

// ================= nhánh 2: Dê Bịt Mắt, đứng hai chân, hai tay quờ quạng =================
if (lam('de2')) {
  const m = new Mo('de2', { mau: { ...NEN, F: '#f0e6cf', F2: '#c3b28f', D: '#4a3a40', C: '#c47a34', C2: '#7f4818', R: '#d5402b', R2: '#8e2320', hong: '#d9a79c', hong2: '#7c2430', luoi: '#e58a86', V: '#f0b42e', V2: '#b97a18', tai: '#e0a596' }, o: .04, k: .05, non: .006, bong: .4, sai: .004 }), C = [0, 1.2, .1], s = 1.05;
  const h = (x, y, z) => [x * s, C[1] + y * s, C[2] + z * s], hr = r => Array.isArray(r) ? r.map(v => v * s) : r * s, dau = gop([cau(h(0, .03, -.03), hr([.33, .31, .315])), que(h(0, -.1, .07), h(0, -.36, .19), .24 * s, .145 * s)], .15), truoc = (x, y) => cham(dau, h(x, y, 0), [0, 0, 1], 1.1);
  const nut = cham(dau, h(0, .03, -.05), [.86, .02, -.42]);
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .34, 0]).khop('dau', 'than', h(0, -.2, -.1)).khop('mat', 'dau', h(0, 0, .3)).khop('nham', 'dau', h(0, 0, .3)).khop('taiT', 'dau', h(.29, -.09, .02)).khop('taiP', 'dau', h(-.29, -.09, .02)).khop('rau', 'dau', h(0, -.47, .15)).khop('khan', 'dau', nut.p).khop('chuong', 'than', [0, .52, .38]).khop('duoi', 'than', [0, .42, -.36]);
  m.khop('tayT', 'than', [.3, .74, .06]).khop('tayP', 'than', [-.3, .74, .06]).khop('chanT', 'goc', [.2, .34, 0]).khop('chanP', 'goc', [-.2, .34, 0]);
  m.mieng('than', 'F2', [cau([0, .36, -.01], [.35, .2, .31])], { o: .055, sai: .007 });
  const E = gop([cau([0, .44, -.02], [.455, .36, .41]), cau([0, .72, -.01], [.35, .28, .3])], .2); m.mieng('than', 'F', [aoLong(E, { n: 10, gau: .15, sau: .17, zc: -.02, tren: .8, phong: .06, meo: 1 })], { o: .036, sai: .0044 });
  bomDe(m, E, 'F2', { doc: (y, z) => (.98 - y) / .6, n: 4, r: .17, ngoai: (y, z) => max(z + .05, .4 - y) });
  m.mieng('duoi', 'F', [day([[0, .4, -.36], [0, .46, -.5], [0, .6, -.56], [0, .71, -.52]], [.07, .09, .07, .022], { n: 4 })], { o: .028, sai: .004 });
  for (const [q, T] of DOI) mongDe(m, 'chan' + T, .2 * q, .02, .125, .34, 'F');
  // hai tay: một tay với ra trước, một tay giơ cao dò đường; bàn tay là móng chẻ
  for (const [T, P, X] of [['tayT', [[.26, .75, .03], [.46, .62, .16], [.6, .7, .38], [.635, .82, .5]], [38, 20, -12]], ['tayP', [[-.26, .75, .03], [-.5, .64, .1], [-.64, .79, .24], [-.665, .95, .32]], [22, -10, 14]]]) {
    m.mieng(T, 'F', [day(P, [.115, .092, .082, .085], { n: 5 })], { o: .032, sai: .004 }); const M = mtx(X), e = P[3], u = [M[1], M[4], M[7]], t = [M[2], M[5], M[8]], c = ra(e, u, .055);
    m.mieng(T, 'D', [hop(c, [.108, .092, .098], .045, { xoay: X }), { ...que(ra(ra(c, u, .1), t, .13), ra(ra(c, u, .1), t, -.13), .024), khoet: 1, k: .03 }], { o: .026, non: .004, bong: .6, sai: .003 }); }
  // đầu, tai
  const mg = truoc(.012, -.445), hoc = cau(ra(mg.p, mg.n, .02), hr([.086, .062, .1]), { xoay: xoayTheo(mg.n, 8) }); m.mieng('dau', 'F', [dau, khoet(hoc)], { o: .034, sai: .003, non: .004, k: .04 }); taiDe(m, { h: (x, y, z) => h(x, y - .075, z + .07), hr }, s, [.67, -.13, -.1]);
  m.mieng('dau', 'hong2', [cau(ra(mg.p, mg.n, -.075), hr([.1, .078, .05]), { xoay: xoayTheo(mg.n, 8) })], { o: .024, non: 0, sai: .003 }); m.mieng('dau', 'luoi', [cau(ra(ra(mg.p, mg.n, .0), [0, 1, 0], -.04), hr([.05, .028, .06]), { xoay: xoayTheo(mg.n) })], { o: .02, non: 0, bong: .8, sai: .0026 });
  // mõm hồng, hai lỗ mũi xếch
  m.mieng('dau', 'hong', [phu(dau, .03, (x, y, z) => { const a = max(0, abs(x) / s - .05 - .12 * ((y - C[1]) / s + .32)), v = (y - C[1]) / s, b = max(0, abs(v + .315) - .012); return z < C[2] ? .2 : (hypot(a, b) - .066) * s; }, .04)], { o: .024, non: .002, bong: .6, sai: .0026 });
  for (const q of [1, -1]) ong(m, 'dau', 'ink', [[.058, -.282], [.043, -.306], [.033, -.334]].map(([x, y]) => { const p = truoc(x * q, y); return ra(p.p, p.n, .031); }), [.015, .019, .015], { n: 1, K: 6 });
  m.mieng('rau', 'F2', [day([h(0, -.49, .12), h(0, -.59, .15), h(0, -.7, .16), h(0, -.8, .12)], [.1, .105, .075, .016], { n: 4 })], { o: .025, sai: .003, non: .006 });
  // khăn đỏ quấn quanh đầu, mắt đội nhẹ dưới lớp vải; mép dưới sẫm, vài nếp gấp
  { const nen = gop([dau, cau(h(.155, .0, .235), hr([.1, .085, .075])), cau(h(-.155, .0, .235), hr([.1, .085, .075]))], .06), giua = (x, z) => C[1] + s * (.012 + .02 * em(.1, -.35, (z - C[2]) / s)), nep = (x, y, z) => { const a = atan2(x, z - C[2]), v = (y - giua(x, z)) / s; return .008 * sin(v * 42 + 1.2 * sin(a * 3)) + .006 * sin(a * 7 + v * 12); };
    const dai = (lo, hi, dy) => tuy((x, y, z) => { const v = (y - giua(x, z)) / s; return smax(nen.d(x, y, z) - dy - nep(x, y, z), max(v - hi, lo - v) * s, .022) * .9; }, nen.lo.map(v => v - .06), nen.hi.map(v => v + .06));
    const R = dai(-.09, .135, .032), R2 = dai(-.135, -.075, .036); for (const p of [R, R2]) { p.lo[1] = C[1] - .22 * s; p.hi[1] = C[1] + .2 * s; } m.mieng('dau', 'R', [R], { o: .027, sai: .0034, non: .003, bong: .3 }); m.mieng('dau', 'R2', [R2], { o: .024, sai: .0034, non: .003, bong: .3 });
    for (const [x1, x2] of [[-.03, .02], [-.27, -.215], [.27, .215]]) ong(m, 'dau', 'R2', [[x1, .1], [(x1 + x2) / 2, .02], [x2, -.07]].map(([x, y]) => { const p = cham(R, h(x, y, 0), [0, 0, 1], 1.1); return ra(p.p, p.n, .001); }), [.007, .014, .009], { n: 2, K: 5 });
    // nút buộc sau tai trái, hai đuôi khăn bay
    const K = ra(nut.p, nut.n, .045), k = (x, y, z) => [K[0] + x * s, K[1] + y * s, K[2] + z * s];
    m.mieng('khan', 'R', [cau(K, hr([.078, .095, .078]), { xoay: [0, 60, 0] }), que(k(-.05, .05, .05), k(-.05, -.06, .05), .05)], { o: .024, k: .03, sai: .0034, bong: .3 });
    const duoi = (mau, P, W, hg, cuoi) => { const Q = congQua(P.map((p, i) => [...k(...p), W[i] * s]), 4), F = khung(Q), n = Q.length, H = F.map(([p, t, , , w], i) => { const e = chuan(cheo(t, hg)), nn = cheo(e, t), d = (i === n - 1 ? .002 : .02) * s, cg = .03 * sin(i / (n - 1) * PI * 1.5) * s, at = (u, v, l = 0) => [0, 1, 2].map(j => p[j] + e[j] * u * w + nn[j] * (v + cg * u * u) + t[j] * l); const l = i === n - 1 ? cuoi * s : 0; return [at(1, 0, l), at(.7, d), at(0, d * 1.1, -l), at(-.7, d), at(-1, 0, l), at(-.7, -d), at(0, -d * 1.1, -l), at(.7, -d)]; }); dan(m, 'khan', mau, H, null, { nap: 0, bong: .3, vet: 1 }); };
    duoi('R', [[0, .0, .0], [.11, .05, -.05], [.22, .06, -.12], [.34, .0, -.14]], [.03, .075, .105, .115], [0, .35, 1], .055);
    duoi('R2', [[0, -.02, .0], [.08, -.1, -.05], [.12, -.23, -.1], [.17, -.38, -.09]], [.03, .07, .085, .05], [.4, .1, 1], .03);
  }
  // chỏm tóc ba múi
  m.mieng('dau', 'F2', [cau(h(-.075, .335, .05), hr([.07, .075, .075])), cau(h(.0, .37, .06), hr([.075, .095, .08])), cau(h(.08, .335, .045), hr([.068, .07, .075])), que(h(0, .34, .1), h(.02, .24, .24), .06 * s, .022)], { o: .026, k: .03, sai: .003 });
  m.khop('sungT', 'dau', h(.1, .1, .02)).khop('sungP', 'dau', h(-.1, .1, .02));
  // sừng: thuôn nhọn, vặn như mũi khoan, khía sẫm chạy xoắn theo
  const S0 = congQua([[.08, .1, .02, .12], [.24, .225, -.04, .135], [.41, .33, -.11, .122], [.55, .445, -.15, .1], [.625, .575, -.13, .072], [.615, .715, -.06, .02]].map(([x, y, z, r]) => [...h(x, y, z), r * s]), 6), SG = khung(S0).map(([p, , e, f, r], i, A) => { const t = i / (A.length - 1), a = t * 1.8 * 2 * PI + 1.2, w = .042 * s * em(.0, .5, t) * (1 - .5 * t); return [...p.map((v, j) => v + (e[j] * cos(a) + f[j] * sin(a)) * w), r]; });
  for (const [q] of DOI) sung(m, q > 0 ? 'sungT' : 'sungP', 'C', 'C2', guongX(q, SG), { vong: 4.5, tu: .27, toi: .88, dep: .16, van: 1.8, phong: .12, day: .031, K: 11, M: 11, Kd: 4 });
  // dây thừng quanh cổ, lục lạc
  { const N = 18, V = []; for (let i = 0; i < N; i++) { const a = i / N * 2 * PI, d = [sin(a), 0, cos(a)], y = .84 - .33 * (.5 + .5 * cos(a)) ** 1.7, p = cham(E, [0, y, 0], d, .8); V.push(ra(p.p, p.n, .004)); } ong(m, 'than', 'C2', V, .032, { kin: 1, K: 6, bong: .3 }); const p = cham(E, [0, .47, 0], [0, 0, 1], .8).p, c = [0, .415, p[2] + .08], r = .112;
    const B = cau(c, r); m.mieng('chuong', 'V', [B, que([0, c[1] + r * .9, c[2]], [0, c[1] + r + .03, c[2] - .02], .035), { ...que([0, c[1] - .02, c[2] + r * 1.05], [0, c[1] - r * 1.05, c[2] + .02], .026), khoet: 1, k: .01 }, { ...cau([0, c[1] - .012, c[2] + r], .042), khoet: 1, k: .01 }], { o: .022, k: .02, non: .002, bong: .95, vet: 0, sai: .0014 }); m.mieng('chuong', 'ink', [cau([0, c[1] - .02, c[2] + .012], r * .8)], { o: .03, non: 0, sai: .004 });
    const G = []; for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * PI; G.push([sin(a) * (r + .004), c[1] + .03, c[2] + cos(a) * (r + .004)]); } ong(m, 'chuong', 'V2', G, .017, { kin: 1, K: 5, bong: .9 }); }
  napThem(m); const xo = ngua(m, CUA_DAU, h(0, -.2, -.1), 12);
  m.diem = { cao: 1.93, tam: [0, .7, 0], mieng: tron3(xo(h(0, -.42, .38))), tay: [.635, .9, .55], beo: .5 };
  await xuatNhe(m, 1.35);
}
