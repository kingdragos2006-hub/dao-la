// ===== Nghé Đầm và hai nhánh: ngheo (nghé con đằm bùn), ngheo1 (Trâu Đầm đội lá sen), ngheo2 (Trâu Cày đeo ách kéo cày) =====
// Theo hình vẽ ngheo() trong gamenow/art.js, art3.js. Bốn chân ngắn mập: tayT, tayP là hai chân trước, chanT, chanP là hai chân sau, đều gắn vào goc.
import { Mo, xuat, cau, que, hop, day, la, tuy, khoet, guong, congQua, nhieu } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, asin, atan2, sqrt, PI } = Math, D = PI / 180;
const CHI = process.argv.slice(2), lam = id => !CHI.length || CHI.includes(id);

// ---- phép dùng riêng ----
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const em = (a, b, v) => { v = min(1, max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
const gop = (ds, k) => tuy((x, y, z) => { let d = 1e9; for (const p of ds) d = d > 1e8 ? p.d(x, y, z) : smin(d, p.d(x, y, z), p.k == null ? k : p.k); return d; }, [0, 1, 2].map(i => min(...ds.map(p => p.lo[i])) - k * .3), [0, 1, 2].map(i => max(...ds.map(p => p.hi[i])) + k * .3));
const phu = (f, dy, cat, k = .03) => tuy((x, y, z) => smax(f.d(x, y, z) - dy, cat(x, y, z), k), f.lo.map(v => v - dy), f.hi.map(v => v + dy)); // lớp đất đắp lên mặt khối f, chỉ ở chỗ cat < 0
const sieu = (at, [a, b, c], p) => tuy((x, y, z) => { x = abs(x - at[0]) / a; y = abs(y - at[1]) / b; z = abs(z - at[2]) / c; const k = (x ** p + y ** p + z ** p) ** (1 / p); if (k < .3) return -.2; const g = k ** (1 - p); return (k - 1) / hypot(g * x ** (p - 1) / a, g * y ** (p - 1) / b, g * z ** (p - 1) / c); }, [at[0] - a, at[1] - b, at[2] - c], [at[0] + a, at[1] + b, at[2] + c]); // bầu dục hơi vuông
const chuan = v => { const l = hypot(...v); return v.map(t => t / l); };
const huong = (f, p) => { const e = .006; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.3) => { h = chuan(h); let t = xa; for (let i = 0; i < 140; i++) { const d = f.d(...o.map((v, j) => v + h[j] * t)); if (d < .0005) break; t -= d * .7; } const p = o.map((v, j) => v + h[j] * t); return { p, n: huong(f, p) }; }; // đi từ ngoài vào theo hướng -h, chạm mặt khối ở đâu
const ra = (p, n, k) => p.map((v, i) => v + n[i] * k);
const xoayTheo = (n, z = 0) => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, z];
const chom = (nc, tam, n, rx, ry, dy, k = .012) => { n = chuan(n); const s = chuan([n[2], 0, -n[0]]), u = [n[1] * s[2] - n[2] * s[1], n[2] * s[0] - n[0] * s[2], n[0] * s[1] - n[1] * s[0]]; return tuy((x, y, z) => { const a = x - tam[0], b = y - tam[1], c = z - tam[2], t = a * n[0] + b * n[1] + c * n[2], p = a * s[0] + b * s[1] + c * s[2], q = a * u[0] + b * u[1] + c * u[2]; return max(smax(nc.d(x, y, z) - dy, (hypot(p / rx, q / ry) - 1) * min(rx, ry), k), -t); }, nc.lo.map(v => v - dy), nc.hi.map(v => v + dy)); }; // miếng tròn dán cong theo mặt khối
// ---- miếng dựng lưới thẳng cho mỏng mịn mà nhẹ: lá sen, vòng sừng, dây ---- m.them: { khop, mau, H: hàng điểm, N: hướng từng điểm, o }
const cheo = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], mauSo = t => { const n = parseInt(t.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
// ống tròn chạy qua các điểm; r: số hoặc mảng; o.kin: khép vòng; o.K: số cạnh; o.n: số đoạn giữa hai điểm
function ong(m, khop, mau, pts, r, o = {}) {
  const K = o.K || 6, P0 = pts.map((p, i) => [...p, Array.isArray(r) ? r[i] : r]), Q = o.thang || o.kin ? P0 : congQua(P0, o.n || 3), n = Q.length, H = [], N = []; let e = null;
  const tt = i => chuan([0, 1, 2].map(j => Q[o.kin ? (i + 1) % n : min(n - 1, i + 1)][j] - Q[o.kin ? (i + n - 1) % n : max(0, i - 1)][j]));
  const vongTai = (q, t, rr, dau) => { if (!e) { const u = abs(t[1]) < .8 ? [0, 1, 0] : [1, 0, 0]; e = chuan(cheo(t, u)); } const d = e[0] * t[0] + e[1] * t[1] + e[2] * t[2]; e = chuan(e.map((v, j) => v - t[j] * d)); const f = cheo(t, e), hg = [], nn = []; for (let k = 0; k < K; k++) { const a = k / K * 2 * PI, v = [0, 1, 2].map(j => e[j] * cos(a) + f[j] * sin(a)); hg.push(q.slice(0, 3).map((x, j) => x + v[j] * rr)); nn.push(dau ? chuan(v.map((x, j) => x * .5 + t[j] * dau)) : v); } H.push(hg); N.push(nn); };
  for (let i = 0; i < n; i++) { const t = tt(i), q = Q[i]; if (!o.kin && i === 0) vongTai(ra(q, t, -q[3] * .55), t, q[3] * .5, -1); vongTai(q, t, q[3], 0); if (!o.kin && i === n - 1) vongTai(ra(q, t, q[3] * .55), t, q[3] * .5, 1); }
  if (o.kin) { H.push(H[0]); N.push(N[0]); } (m.them ||= []).push({ khop, mau, H, N, o: { ...o, nap: !o.kin } });
}
// viên đất dẹt ấn lên mặt khối: tâm p, hướng n, bán kính a b, dày h, xoay g độ
function vien(m, khop, mau, p, n, a, b, h, g = 0, o = {}) { const u = chuan(cheo(abs(n[1]) < .9 ? [0, 1, 0] : [0, 0, 1], n)), v = cheo(n, u), M = o.M || 14, H = [], N = []; for (const [r, e, ng] of [[.02, 1, 0], [.55, .9, .25], [.88, .55, .8], [1, .05, 1.5], [.98, -.7, 1.6]]) { const hg = [], nn = []; for (let k = 0; k < M; k++) { const t = -k / M * 2 * PI, w = 1 + (o.meo ?? .05) * (sin(t * 3 + g) + .8 * sin(t * 5 + g * 2)), x = cos(t) * a * r * w, y = sin(t) * b * r * w, G = g * D, X = x * cos(G) - y * sin(G), Y = x * sin(G) + y * cos(G); hg.push([0, 1, 2].map(j => p[j] + u[j] * X + v[j] * Y + n[j] * h * e)); const l = hypot(X, Y) || 1; nn.push(chuan([0, 1, 2].map(j => n[j] * cos(ng) + (u[j] * X + v[j] * Y) / l * sin(ng)))); } H.push(hg); N.push(nn); } (m.them ||= []).push({ khop, mau, H, N, o: { vet: 1, ...o, nap: 0 } }); }
const napThem = m => { const g0 = m.goi.bind(m); m.goi = (V, T, dem) => {
  for (const { khop, mau, H, N, o } of m.them || []) {
    const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), b = V.length, L = H.length, K = H[0].length, t0 = T.length;
    H.forEach((hg, i) => hg.forEach((q, k) => { const h = N[i][k]; let oc = 0; for (const [d, w] of [[.025, 1], [.06, .8], [.12, .6], [.22, .42], [.36, .28]]) { const z = min(m.chung(...ra(q, h, d)), q[1] + h[1] * d + .01); oc += min(1, max(0, (d - z) / d)) * w; } V.push([...q, ...h, ...c, max(.14, 1 - oc / 3.1 * 1.2) * (o.toi || 1), o.bong ?? .4, o.sang || 0, kh, o.khop2 ? m.ix(o.khop2) : kh, o.khop2 ? o.tr(i / (L - 1)) : 0, o.vet || 0]); }));
    for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const k1 = (k + 1) % K, A = b + i * K + k, B = b + i * K + k1, E = A + K, F = B + K; T.push(A, B, E, B, F, E); }
    if (o.nap) for (const [i, dao] of [[0, 1], [L - 1, 0]]) for (let k = 1; k < K - 1; k++) { const a = b + i * K; dao ? T.push(a, a + k + 1, a + k) : T.push(a, a + k, a + k + 1); }
    dem.push([khop + '/' + mau, (T.length - t0) / 3]);
  } return g0(V, T, dem); }; };
const dat0 = Object.assign(hop([0, -.2, 0], [2, .2, 2], .01), { khoet: 1, k: .02 }); // mặt sân cắt phẳng dưới móng
const DOI = [[1, 'T'], [-1, 'P']];

const NEN = { ink: '#2a1a22', trang: '#ffffff', bun: '#845638', bun2: '#5f3a22', beo: '#86b957' };
const XANH = { da: '#6a7c94', dam: '#435268', mom: '#c9b3a6', lo: '#4a2d33', sung: '#e9d8b4', sung2: '#c4a676', tai: '#d99a94', nuoc: '#6cc3e0', nuoc2: '#d6f2f6' };

/* phần chung ba dáng. c: { mau, than: [khối], kThan, chan: {x, z1, z2, r, h}, C: tâm đầu, s: cỡ đầu, sung: [[x,y,z,r]...] theo toạ độ đầu, khia: các đoạn vân sừng, mat: 'be' | 'du', tinh: màu con ngươi, trong: màu lòng mắt, duoi: [[x,y,z]...], tuaDuoi } */
function trau(id, c) {
  const m = new Mo(id, { mau: { ...NEN, ...c.mau }, o: .038, k: .05, non: .006, bong: .4, sai: .0038 }), { C, s } = c;
  const h = (x, y, z) => [x * s, C[1] + y * s, C[2] + z * s], hr = r => Array.isArray(r) ? r.map(v => v * s) : r * s;
  // khối nền của thân, đầu, mõm: mọi thứ khác dán lên mặt các khối này
  const than = gop(c.than, c.kThan || .16);
  const dau = gop([cau(h(0, .1, -.03), hr([.375, .35, .325])), cau(h(0, -.13, .07), hr([.325, .27, .29]))], .16), MO = h(0, -.265, .265), mom = gop([cau(MO, hr([.335, .2, .225])), cau(h(0, -.21, .2), hr([.3, .19, .2]))], .1);
  const truoc = (f, x, y) => cham(f, h(x, y, 0), [0, 0, 1], 1.1);
  const EX = c.mat === 'be' ? .205 : .2, EY = .03, e0 = truoc(dau, EX, EY);
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', c.truc).khop('dau', 'than', h(0, -.1, -.22)).khop('mat', 'dau', [0, e0.p[1], e0.p[2]]).khop('nham', 'dau', [0, e0.p[1], e0.p[2]]).khop('mom', 'dau', h(0, -.2, .1));
  m.khop('taiT', 'dau', h(.34, -.02, -.02)).khop('taiP', 'dau', h(-.34, -.02, -.02)).khop('duoi', 'than', c.duoi[0]);
  const L = c.chan; m.khop('tayT', 'goc', [L.x, L.h, L.z1]).khop('tayP', 'goc', [-L.x, L.h, L.z1]).khop('chanT', 'goc', [L.x, L.h, L.z2]).khop('chanP', 'goc', [-L.x, L.h, L.z2]);

  // ---- thân, đuôi ----
  m.mieng('than', 'da', [than], { o: .046, sai: .0042 });
  { const P = c.duoi, n = P.length; m.mieng('duoi', 'da', [day(P, P.map((_, i) => c.rDuoi * (1 - .35 * i / (n - 1))), { n: 4 })], { o: .028, k: .02, sai: .0045, non: .004 }); }

  // ---- bốn chân: cột đất mập, móng chẻ đôi ----
  for (const [t, x, z] of [['tayT', L.x, L.z1], ['tayP', -L.x, L.z1], ['chanT', L.x, L.z2], ['chanP', -L.x, L.z2]]) {
    const cot = gop([que([x, .12, z], [x, L.h, z], L.r, L.r * 1.06)], .02), mong = gop([sieu([x, .1, z + .015], [L.r * 1.1, .13, L.r * 1.13], 3)], .01), F = z + .015 + L.r * 1.13;
    m.mieng(t, 'da', [cot, dat0], { o: .038, sai: .005 });
    const che = (dx, cao) => Object.assign(que([x + dx, -.02, F + .005], [x + dx, cao, F + .005], .017 * L.r / .15, .014), { khoet: 1, k: .015 });
    if (c.bun) { m.mieng(t, 'bun', [phu(gop([sieu([x, .13, z + .01], [L.r * 1.12, .19, L.r * 1.14], 3.2)], .01), 0, (X, y, Z) => { const a = atan2(X - x, Z - z); return y - (.25 + .032 * sin(a * 4 + x * 9) + .02 * sin(a * 7 + z * 20)); }, .03), dat0, che(-.055, .1), che(.055, .1)], { o: .027, non: .009, bong: .55 }); m.mieng(t, 'bun2', [sieu([x, .045, z + .012], [L.r * 1.18, .05, L.r * 1.2], 3.2), dat0, che(-.055, .1), che(.055, .1)], { o: .027, bong: .5 }); }
    else m.mieng(t, 'dam', [mong, dat0, ...(c.ngon === 3 ? [che(-.06, .12), che(.06, .12)] : [che(0, .13)])], { o: .028, sai: c.saiMong || .003 });
  }

  // ---- đầu, mõm, mũi, miệng ----
  m.mieng('dau', 'da', [dau], { o: .038, sai: .0036, non: .005 });
  const lo = [1, -1].map(q => truoc(mom, .13 * q, -.235)); m.mieng('mom', 'mom', [mom, ...lo.map(p => khoet(cau(ra(p.p, p.n, .03 * s), hr([.075, .09, .05]), { xoay: xoayTheo(p.n) })))], { o: .03, k: .05, sai: .0034, non: .003 });
  lo.forEach((p, i) => vien(m, 'mom', 'lo', ra(p.p, p.n, -.013 * s), p.n, .046 * s, .062 * s, .012, (c.nghiengMui || 0) * (i ? 1 : -1), { M: 16, vet: 0, bong: .3, meo: .02 })); // lỗ mũi: ấn lõm rồi dán viên đất sẫm
  ong(m, 'mom', 'ink', c.mieng.map(([x, y]) => { const p = truoc(mom, x, y); return ra(p.p, p.n, .004); }), c.mieng.map((_, i, a) => (i === 0 || i === a.length - 1 ? .012 : .0175) * s), { n: 2, K: 6 });

  // ---- mắt ----
  for (const q of [1, -1]) {
    const e = truoc(dau, EX * q, EY), n = chuan([e.n[0] * .75, e.n[1] * .6 + (c.mat === 'be' ? .05 : .16), e.n[2]]), X = xoayTheo(n), be = c.mat === 'be', p = ra(e.p, n, (be ? -.012 : -.002) * s), R = hr(be ? [.104, .125, .06] : [.106, .106, .062]), ball = cau(p, R, { xoay: X }), ngang = chuan([n[2], 0, -n[0]]), len = [n[1] * ngang[2] - n[2] * ngang[1], n[2] * ngang[0] - n[0] * ngang[2], n[0] * ngang[1] - n[1] * ngang[0]], o_ = (u, v) => p.map((t, i) => t + ngang[i] * u * s + len[i] * v * s);
    const M = { k: 0, bong: 1, vet: 0, non: 0, o: .0125, sai: .0011 };
    if (be) {
      m.mieng('mat', 'ink', [ball], { ...M, o: .021, sai: .0022 });
      m.mieng('mat', 'mat', [chom(ball, o_(0, -.058), n, .062 * s, .044 * s, .005)], { ...M, bong: .8 }); m.mieng('mat', 'trang', [chom(ball, o_(-.034, .046), n, .037 * s, .039 * s, .007)], { ...M, sang: .25 });
    } else {
      m.mieng('mat', 'ink', [cau(ra(p, n, -.018 * s), hr([.124, .124, .062]), { xoay: X })], { ...M, o: .026, sai: .0034, bong: .5 }); m.mieng('mat', 'trong', [ball], { ...M, o: .022, sai: .0026, sang: .12 });
      const d = o_(-.018 * q, -.012); m.mieng('mat', 'mat', [chom(ball, d, n, .066 * s, .068 * s, .004)], M); if (c.mau.mat !== NEN.ink) m.mieng('mat', 'ink', [chom(ball, o_(-.02 * q, -.014), n, .036 * s, .038 * s, .008)], M); m.mieng('mat', 'trang', [chom(ball, o_(-.018 * q - .022, .012), n, .017 * s, .018 * s, .012)], { ...M, sang: .25 });
      // mí trên sụp chéo: phía sống mũi thấp, phía tai cao, nhìn cau có
      const DM = [.5, .34], cat = (u, v) => { const t = u * q / (.106 * s); return (DM[0] + DM[1] * t) * .106 * s - v; }, loc = (x, y, z) => { const a = [x - p[0], y - p[1], z - p[2]]; return [a[0] * ngang[0] + a[1] * ngang[1] + a[2] * ngang[2], a[0] * len[0] + a[1] * len[1] + a[2] * len[2]]; };
      const mi = cau(ra(p, n, -.004), hr([.122, .124, .076]), { xoay: X }); m.mieng('mat', 'da', [phu(mi, 0, (x, y, z) => cat(...loc(x, y, z)), .012)], { o: .02, non: .001, sai: .002 });
      ong(m, 'mat', 'ink', [-1.25, -.7, 0, .7, 1.2].map(t => { const u = t * .106 * q, v = (DM[0] + DM[1] * t) * .106, w = sqrt(max(.02, 1 - (u / .122) ** 2 - (v / .124) ** 2)) * .076; return ra(o_(u, v), n, w * s - .004); }), [.012, .021, .024, .022, .014].map(v => v * s), { n: 2, K: 6 });
    }
    // mắt nhắm: mí da che kín, một nét cong
    const mn = cau(p, hr(be ? [.115, .13, .068] : [.133, .133, .082]), { xoay: X }), rm = be ? [.115, .13, .068] : [.133, .133, .082]; m.mieng('nham', 'da', [mn], { o: .028, non: 0, sai: .0044 });
    ong(m, 'nham', 'ink', [-1, -.5, 0, .5, 1].map(t => { const u = t * .085, v = (be ? -.03 : -.035) - .025 * (1 - t * t) + (be ? 0 : .02 * t * q); return ra(o_(u, v), n, (rm[2] * sqrt(max(0, 1 - (u / rm[0]) ** 2 - (v / rm[1]) ** 2)) + .003) * s); }), [.011, .016, .019, .016, .011].map(v => v * s), { n: 2, K: 5 });
  }

  // ---- tai lót hồng, sừng ----
  for (const [q, T] of DOI) {
    const g = p => q > 0 ? p : guong(p), A = h(.28, -.03, -.03), B = h(c.tai[0], c.tai[1], c.tai[2]), ph = [.12, .3, 1];
    m.mieng('tai' + T, 'da', [g(la(A, B, .13 * s, .042 * s, { phap: ph, cong: -.025 * s })), g(cau(h(.36, -.025, -.03), hr([.1, .085, .06])))], { o: .028, k: .05, sai: .0036, non: .004 });
    const u = (t, dz) => A.map((v, i) => v + (B[i] - v) * t + (i === 2 ? dz : 0)); m.mieng('tai' + T, 'tai', [g(la(u(.34, .036 * s), u(.9, .03 * s), .075 * s, .022 * s, { phap: ph, cong: -.012 * s }))], { o: .02, non: .001, sai: .003 });
    const S = c.sung.map(([x, y, z, r]) => [...h(x, y, z), r * s]), P = S.map(p => p.slice(0, 3)), R = S.map(p => p[3]);
    m.mieng('dau', 'sung', [g(day(P, R, { n: 5 }))], { o: .028, k: .02, non: .005, bong: .5, sai: .003 });
    // vân sừng: những vòng đất sẫm ôm quanh
    if (c.khia) { const Q = congQua(S, 8), W = v => q > 0 ? v : [-v[0], v[1], v[2]]; for (const t of c.khia) { const i = Math.round(t * 8), a = Q[i], n = chuan([0, 1, 2].map(j => Q[i + 1][j] - Q[i - 1][j])), e = chuan(cheo(n, [0, 1, 0])), f = cheo(n, e), V = [], M = 13; for (let k = 0; k < M; k++) { const g2 = k / M * 2 * PI * -q; V.push(W([0, 1, 2].map(j => a[j] + (e[j] * cos(g2) + f[j] * sin(g2)) * (a[3] - .001)))); } ong(m, 'dau', 'sung2', V, .016 * s * (.7 + .3 * a[3] / S[0][3]), { kin: 1, K: 5, bong: .35 }); } }
  }
  return { m, than, dau, mom, h, hr, truoc, MO };
}
// vết bùn: đĩa đất dẹt ép lên mặt khối
const bet = (m, khop, f, ds) => { for (const [o, hg, r] of ds) { const p = cham(f, o, hg, 1.4); vien(m, khop, 'bun', ra(p.p, p.n, -.002), p.n, r, r * .8, .022, r * 1900, { meo: .07, M: 18, bong: .55 }); } };
// ngửa khuôn mặt lên một chút quanh trục cổ, vì máy quay nhìn từ trên xuống
function ngua(m, ten, tam, do_) {
  const a = -do_ * D, cA = cos(a), sA = sin(a), xo = ([x, y, z]) => { y -= tam[1]; z -= tam[2]; return [x, tam[1] + y * cA - z * sA, tam[2] + y * sA + z * cA]; };
  for (const q of m.mieng_) if (ten.includes(m.xuong_[q.kh].ten)) { const d = q.d; q.d = (x, y, z) => { y -= tam[1]; z -= tam[2]; return d(x, tam[1] + y * cA + z * sA, tam[2] - y * sA + z * cA); }; const G = [0, 1, 2, 3].map(i => xo([0, i & 1 ? q.hi[1] : q.lo[1], i & 2 ? q.hi[2] : q.lo[2]])); for (const j of [1, 2]) { q.lo[j] = min(...G.map(g => g[j])); q.hi[j] = max(...G.map(g => g[j])); } }
  for (const q of m.them || []) if (ten.includes(q.khop)) { const g = v => { const [x, y, z] = v; return [x, y * cA - z * sA, y * sA + z * cA]; }; const L = q.H.length; q.H = q.H.map((h, i) => { const w = q.o.khop2 ? q.o.tr(i / (L - 1)) : 0; return h.map(p => { const b = xo(p); return w ? b.map((v, j) => v + (p[j] - v) * w) : b; }); }); q.N = q.N.map(h => h.map(g)); }
  for (const k of m.xuong_) if (ten.includes(k.ten) && k.ten !== 'dau') k.at = xo(k.at).map(v => +v.toFixed(4)); return xo;
}
// giọt nước: bụng tròn, chóp nhọn
const giot = (p, r, cao, ng = [0, 0]) => gop([cau(p, r), day([0, .3, .62, 1].map(t => [p[0] + ng[0] * t * t, p[1] + r * .25 + (cao - r * .25) * t, p[2] + ng[1] * t * t]), [r * .9, r * .62, r * .3, r * .08], { n: 4 })], r * .5);
const tron3 = v => v.map(t => +t.toFixed(3));
const xuatNhe = (m, k) => { for (const q of m.mieng_) q.c.sai *= k; return xuat(m); }; // nới sai số chung cho vừa số tam giác
const CUA_DAU = ['dau', 'mat', 'nham', 'mom', 'taiT', 'taiP', 'giot', 'lasen', 'khoen'];

// ================= dáng gốc: Nghé Đầm =================
if (lam('ngheo')) {
  const C = [0, .92, .3], s = 1, { m, than, dau, mom, h, truoc, MO } = trau('ngheo', {
    mau: { ...XANH, mat: '#5fb4d6', ma: '#bd7f88' }, C, s, truc: [0, .4, -.18],
    than: [cau([0, .53, -.22], [.465, .36, .48]), cau([0, .57, .06], [.4, .35, .3]), cau([0, .55, -.44], [.43, .36, .31])],
    chan: { x: .285, z1: .12, z2: -.5, r: .145, h: .34 }, mat: 'be', tai: [.75, .02, -.08],
    sung: [[.22, .27, -.02, .11], [.4, .275, -.09, .108], [.55, .33, -.18, .083], [.64, .44, -.23, .052], [.655, .56, -.2, .014]],
    mieng: [[-.11, -.345], [-.06, -.378], [0, -.388], [.06, -.378], [.11, -.345]],
    duoi: [[.08, .62, -.66], [.26, .54, -.82], [.47, .56, -.86], [.6, .72, -.82], [.62, .86, -.78]], rDuoi: .052,
  });
  m.khop('giot', 'dau', h(0, .42, -.05));
  // chỏm tóc sẫm rủ ba lọn xuống trán, giọt nước đậu trên đỉnh đầu
  m.mieng('dau', 'dam', [phu(dau, .017, (x, y, z) => { const r = hypot(x / .95, z - .27), a = atan2(x, z - .27); return r - .135 - .05 * cos(a * 3) - .045 * em(-.2, .9, cos(a)); }, .035)], { o: .026, sai: .003 });
  m.mieng('giot', 'nuoc', [giot(h(0, .5, -.05), .112, .27)], { o: .024, k: .03, non: 0, bong: .95, sang: .1, vet: 0, sai: .0026 });
  { const n = chuan([-.5, .16, .85]); vien(m, 'giot', 'nuoc2', ra(h(0, .5, -.05), n, .108), n, .026, .042, .008, -14, { M: 12, vet: 0, bong: 1, sang: .3, meo: 0 }); }
  m.mieng('duoi', 'nuoc', [giot([.62, .93, -.775], .08, .2)], { o: .023, k: .03, non: 0, bong: .95, sang: .1, vet: 0, sai: .0026 });
  for (const q of [1, -1]) { const p = truoc(dau, .318 * q, -.085); vien(m, 'dau', 'ma', ra(p.p, p.n, -.004), p.n, .064, .042, .018); }
  // bùn đằm: đắp trên lưng, chảy thành giọt xuống hai sườn, dính vài cánh bèo
  m.mieng('than', 'bun', [phu(than, .024, (x, y, z) => { const a = atan2(x, .001 + z + .2); const b = em(-.4, -.6, z), chay = (.5 + .5 * sin(z * 15 + (x > 0 ? 1.4 : 0))) ** 1.6 * (.7 + .3 * sin(z * 6 + x * 3)) * (1 - b) + (.5 + .5 * sin(a * 6 + .6)) ** 1.6 * .7 * b; return .735 - .19 * chay - y; }, .04)], { o: .028, non: .009, bong: .62, sai: .0036 });
  for (const [o, g, r] of [[[.16, .6, -.3], [.35, 1, -.05], .06], [[-.2, .6, -.42], [-.3, 1, -.2], .066], [[-.12, .6, -.36], [-.1, 1, .1], .046], [[.05, .6, -.55], [.1, 1, -.5], .056], [[-.3, .6, -.12], [-.8, 1, 0], .05], [[.3, .55, -.5], [.9, .8, -.3], .05]]) { const p = cham(than, o, g); vien(m, 'than', 'beo', ra(p.p, p.n, .026), p.n, r, r * .84, .02, r * 1500, { meo: .025 }); }
  napThem(m); const xo = ngua(m, CUA_DAU, C, 7);
  m.diem = { cao: 1.66, tam: [0, .6, -.05], mieng: tron3(xo([0, MO[1] - .08, MO[2] + .24])), tay: [.285, .08, .3], beo: .5 };
  await xuatNhe(m, 1.1);
}

// ================= nhánh 1: Trâu Đầm, đội lá sen, quàng dòng nước =================
if (lam('ngheo1')) {
  const C = [0, 1.06, .42], s = 1.1, { m, than, dau, mom, h, truoc, MO } = trau('ngheo1', {
    mau: { ...XANH, da: '#5f7189', dam: '#3a485f', mat: '#1f5a80', trong: '#e6f6f4', la: '#6fae5a', la2: '#4f8a42', vang: '#e3b23a' }, C, s, truc: [0, .46, -.2],
    than: [cau([0, .66, -.24], [.57, .44, .56]), cau([0, .74, .08], [.5, .45, .36]), cau([0, .68, -.54], [.52, .43, .34])], kThan: .18,
    chan: { x: .35, z1: .2, z2: -.6, r: .185, h: .42 }, ngon: 3, mat: 'du', tai: [.76, -.02, -.1],
    sung: [[.2, .24, -.03, .125], [.42, .235, -.12, .125], [.63, .3, -.25, .1], [.76, .45, -.32, .066], [.8, .63, -.27, .014]], khia: [1.3, 1.9, 2.5],
    mieng: [[-.13, -.392], [-.065, -.412], [0, -.42], [.065, -.412], [.13, -.392]],
    duoi: [[-.06, .8, -.82], [-.18, .74, -.98], [-.36, .56, -1.02], [-.5, .5, -.98]], rDuoi: .062,
  });
  m.khop('lasen', 'dau', h(0, .44, -.14)).khop('khoen', 'mom', h(0, -.27, .46));
  // trán sẫm hình chữ V
  m.mieng('dau', 'dam', [phu(dau, .014, (x, y, z) => { const v = (y - C[1]) / s; return z < C[2] - .1 ? .1 : (abs(x) / s - .19 * em(.02, .4, v) ** .8 + (v < .06 ? .1 : 0)) * .8; }, .035)], { o: .023, sai: .003 });
  // lá sen úp trên đầu, mép lượn, gân toả, cuống cong; mấy hạt nước đọng trên lá
  { const O = h(0, .5, -.15), NG = 15 * D, RX = .5, RZ = .43, cn = cos(NG), sn = sin(NG);
    const loc = (x, y, z) => { x -= O[0]; y -= O[1]; z -= O[2]; return [x, y * cn - z * sn, y * sn + z * cn]; }, nguoc = ([x, y, z]) => [O[0] + x, O[1] + y * cn + z * sn, O[2] - y * sn + z * cn];
    const GAN = a => .5 + .5 * cos((a - .2) * 8), mep = a => 1 + .05 * sin(a * 4 + .6) + .06 * GAN(a) - .03, cao = (u, a) => .04 - .24 * u * u + .06 * u ** 3 * sin(a * 3 + 1) + .035 * u * u * GAN(a) + .012 * nhieu(sin(a) * u * 4 + 9, u * 2, cos(a) * u * 4); // u: từ giữa lá ra mép
    const M = 40, HG = [], diem = (u, a, duoi) => { const k = u * mep(a), p = nguoc([sin(a) * k * RX, cao(u, a) - (duoi ? .034 : 0), cos(a) * k * RZ]); return p; };
    const hang = [[.02, 0], [.3, 0], [.58, 0], [.82, 0], [.975, 0], [1.01, .5], [.96, 1], [.6, 1]]; for (const [u, d] of hang) HG.push(Array.from({ length: M }, (_, k) => { const a = -k / M * 2 * PI; const p = diem(u, a, 0); if (d) p[1] -= .036 * d; return p; }));
    const NN = HG.map((hg, i) => hg.map((_, k) => { const A = HG[max(0, i - 1)][k], B = HG[min(HG.length - 1, i + 1)][k], C1 = hg[(k + 1) % M], D1 = hg[(k + M - 1) % M]; return chuan(cheo(C1.map((v, j) => v - D1[j]), B.map((v, j) => v - A[j]))); })); (m.them ||= []).push({ khop: 'lasen', mau: 'la', H: HG, N: NN, o: { nap: 1, bong: .5, vet: 1 } });
    for (let i = 0; i < 8; i++) { const a = i * PI / 4 + .2; ong(m, 'lasen', 'la2', [.06, .36, .66, .94].map(u => { const p = diem(u, a, 0); p[1] += .004; return p; }), [.024, .021, .016, .009], { thang: 1, K: 5, bong: .4 }); }
    ong(m, 'lasen', 'la2', [[0, .0, 0], [0, .07, 0], [.012, .16, -.01], [-.03, .26, -.03], [-.12, .31, -.05]].map(nguoc), [.05, .036, .03, .028, .034], { n: 2, K: 8 });
    for (const [a, u, r] of [[1.0, .55, .056], [3.75, .5, .066], [5.4, .68, .046], [2.6, .7, .052]]) { const p = diem(u, a, 0), q = diem(u + .08, a, 0), t = chuan(q.map((v, j) => v - p[j])), t2 = chuan(diem(u, a + .1, 0).map((v, j) => v - p[j])); let n = chuan(cheo(t, t2)); if (n[1] < 0) n = n.map(v => -v); vien(m, 'lasen', 'nuoc', ra(p, n, r * .3), n, r, r * .92, r * .75, 0, { M: 12, bong: 1, sang: .14, vet: 0, meo: 0 }); } // hạt nước đọng
  }
  // dòng nước quàng cổ: dải nước dày, mép sóng, nhỏ giọt trước ngực, một sợi bọt trắng chạy quanh
  { const TR = [0, .72, .1], u0 = (x, y, z) => z - .27 + (y - .72) * .55, goc_ = (x, y) => atan2(x, -(y - TR[1])), son = a => .06 * sin(a * 6 + .4) + .018 * sin(a * 11);
    const vai = tuy((x, y, z) => { const a = goc_(x, y), u = u0(x, y, z); return smax(than.d(x, y, z) - .07, (abs(u - .01) - .135 - son(a) * (u > 0 ? -.4 : 1)) * .85, .07); }, [-.68, .2, -.35], [.68, 1.3, .62]);
    const nho = [[0, .3, .5, .07], [.2, .38, .48, .05], [-.23, .36, .47, .055]].map(([x, y, z, r]) => { const p = cham(than, [x, y, 0], [0, 0, 1]); return gop([cau(ra(p.p, p.n, .02), r), que(ra(p.p, p.n, .02), [x * 1.05, y + .2, p.p[2] + .06], r * .85, r * .5)], .04); });
    const nuoc = gop([vai, ...nho], .05); m.mieng('than', 'nuoc', [nuoc], { o: .038, non: .004, bong: .95, sang: .08, vet: 0, sai: .005 });
    const N = 40; for (const [lech, bk] of [[.03, .02]]) { const bot = []; for (let i = 0; i < N; i++) { const a = i / N * 2 * PI, un = lech + .05 * sin(a * 6 + .4), H = [sin(a), -cos(a), 0]; let z = .2, p; for (let k = 0; k < 7; k++) { p = cham(than, [0, TR[1], z], H, .95); z = max(-.4, min(.4, z + (un - u0(...p.p)) * .7)); } bot.push(ra(p.p, p.n, .071)); } for (let k = 0; k < 2; k++) { const c0 = bot.map(v => v.slice()); bot.forEach((v, i) => v.forEach((_, j) => { v[j] = (c0[(i + N - 1) % N][j] + 2 * c0[i][j] + c0[(i + 1) % N][j]) / 4; })); } ong(m, 'than', 'nuoc2', bot, bk, { kin: 1, K: 5, bong: .8, sang: .2 }); }
  }
  // khoen mũi vàng
  { const P = [[-.098, -.25, -.02], [-.092, -.3, .022], [-.055, -.36, .034], [0, -.384, .036], [.055, -.36, .034], [.092, -.3, .022], [.098, -.25, -.02]].map(([x, y, e]) => { const p = truoc(mom, x, max(y, -.33)); const q = ra(p.p, p.n, e); q[1] = C[1] + y * s; return q; }); ong(m, 'khoen', 'vang', P, .021, { n: 2, K: 7, bong: .95 }); }
  // túm lông đuôi, giọt nước ở chót
  m.mieng('duoi', 'dam', [gop([cau([-.56, .49, -.955], [.1, .085, .085]), que([-.56, .48, -.95], [-.7, .55, -.9], .08, .02)], .05)], { o: .026, non: .008, sai: .0034 });
  // lưng đằm bùn, bèo tấm
  m.mieng('than', 'bun', [phu(than, .026, (x, y, z) => { const a = atan2(x, .001 + z + .3), b = em(-.5, -.72, z), chay = (.5 + .5 * sin(z * 12 + (x > 0 ? 2.6 : .3))) ** 1.6 * (1 - b) + (.5 + .5 * sin(a * 6 + .3)) ** 1.6 * .8 * b; return max(.9 - .22 * chay - y, z - .02 + (y - .72) * .55); }, .045)], { o: .031, non: .009, bong: .62, sai: .004 });
  for (const [o, g, r] of [[[.16, .75, -.4], [.4, 1, -.1], .07], [[-.2, .75, -.5], [-.35, 1, -.3], .078], [[-.05, .75, -.4], [-.05, 1, .1], .052], [[.1, .7, -.62], [.15, 1, -.6], .064], [[-.34, .7, -.3], [-.9, 1, 0], .056]]) { const p = cham(than, o, g); vien(m, 'than', 'beo', ra(p.p, p.n, .026), p.n, r, r * .84, .02, r * 1500, { meo: .025 }); }
  napThem(m); const xo = ngua(m, CUA_DAU, C, 6);
  m.diem = { cao: 1.88, tam: [0, .72, -.05], mieng: tron3(xo([0, MO[1] - .08, MO[2] + .27])), tay: [.35, .1, .42], beo: .6 };
  await xuatNhe(m, 1.95);
}

// ================= nhánh 2: Trâu Cày, vai đeo ách, sau hông treo cái cày =================
if (lam('ngheo2')) {
  const C = [0, 1.1, .47], s = 1.12, GO = '#b98a4a', { m, than, dau, mom, h, truoc, MO } = trau('ngheo2', {
    mau: { da: '#725f62', dam: '#48393d', mom: '#c9a69c', lo: '#33191f', sung: '#e8dcc0', sung2: '#c6b48c', tai: '#c98d86', mat: NEN.ink, trong: '#ffdf8a', go: GO, go2: '#7a4f22', sat: '#9fb0b8', sat2: '#6d7f89', thung: '#e8c07a' }, C, s, truc: [0, .48, -.22],
    than: [sieu([0, .74, -.24], [.61, .5, .62], 2.7), cau([0, 1.02, .02], [.46, .34, .36])], kThan: .2,
    chan: { x: .39, z1: .2, z2: -.63, r: .2, h: .46 }, bun: 1, mat: 'du', nghiengMui: -16, tai: [.75, -.06, -.12],
    sung: [[.2, .23, -.03, .135], [.43, .235, -.13, .135], [.64, .32, -.25, .108], [.76, .49, -.3, .07], [.74, .7, -.2, .015]], khia: [1.3, 1.95, 2.6],
    mieng: [[-.17, -.36], [-.11, -.4], [-.03, -.415], [.06, -.4]],
    duoi: [[-.12, .92, -.8], [-.3, .87, -.97], [-.46, .64, -1.03], [-.54, .46, -1]], rDuoi: .066,
  });
  // chòm lông đen trên trán, dải lông sẫm chạy dọc sống lưng
  m.mieng('dau', 'dam', [cau(h(-.09, .425, .1), [.12, .11, .12]), cau(h(.09, .43, .09), [.125, .115, .12]), cau(h(0, .4, .17), [.1, .1, .09])], { o: .03, k: .035, sai: .002 });
  m.mieng('than', 'dam', [phu(than, .02, (x, y, z) => max(abs(x) - .115 - .03 * sin(z * 19) - .02 * em(0, -.5, z), .62 - y), .035)], { o: .034, non: .01, sai: .005 });
  m.mieng('duoi', 'dam', [gop([cau([-.56, .42, -.985], [.11, .13, .1]), que([-.56, .38, -.98], [-.6, .22, -.95], .085, .02)], .05)], { o: .028, non: .01, sai: .0036 });
  // ách gỗ hình cánh chim vắt qua vai, hai mối dây buộc
  m.khop('cay', 'than', [.18, 1.4, -.1]);
  m.mieng('than', 'go', [day([[-.78, .98, -.02], [-.62, 1.24, -.03], [-.34, 1.41, -.04], [0, 1.375, -.04], [.34, 1.41, -.04], [.62, 1.24, -.03], [.78, .98, -.02]], [.062, .074, .078, .076, .078, .074, .062], { n: 4 })], { o: .032, non: .008, bong: .45 });
  for (const q of [1, -1]) for (const [x, y, nx, ny] of [[.7, 1.12, .53, -.85], [.655, 1.19, .57, -.82]]) { const e = [ny, -nx], V = []; for (let k = 0; k < 10; k++) { const a = k / 10 * 2 * PI * -q; V.push([q * (x + e[0] * cos(a) * .082), y + e[1] * cos(a) * .082, -.03 + sin(a) * .082]); } ong(m, 'than', 'go2', V, .022, { kin: 1, K: 5 }); }
  // cái cày: bắp cày gác từ ách qua lưng, thân cày cong có tay cầm, lưỡi sắt chạm đất
  m.mieng('cay', 'go', [day([[.16, 1.41, -.08], [.34, 1.3, -.36], [.52, 1.12, -.7], [.62, .98, -.92]], [.05, .052, .056, .06], { n: 4 }), day([[.5, 1.3, -1.3], [.5, 1.43, -1.2], [.53, 1.39, -1.07], [.6, 1.16, -.99], [.68, .88, -.95], [.72, .62, -.94], [.72, .42, -.9]], [.045, .055, .056, .06, .066, .07, .06], { n: 3 })], { o: .03, k: .05, non: .007, bong: .45, sai: .004 });
  { const N = [.2, .45, -1], luoiCay = la([.74, 1.02, -1.27], [.82, .02, -.62], .3, .052, { phap: N, cong: .07 }), xien = hop([.7, 1.03, -1.1], [.6, .4, .6], .01, { xoay: [0, 0, 20] }), CAT = { ...xien, khoet: 1, k: .04 };
    m.mieng('cay', 'sat', [luoiCay, CAT], { o: .028, k: .02, non: .003, bong: .85, sai: .003 }); m.mieng('cay', 'sat2', [phu(luoiCay, .009, (x, y) => .8 + (y - .3) * -.09 - x, .015), CAT], { o: .026, k: .02, non: .003, bong: .85, sai: .003 });
    for (const y of [.74, .8]) { const V = []; for (let k = 0; k < 9; k++) { const g = k / 9 * 2 * PI; V.push([.7 - (y - .74) * .3 + cos(g) * .078, y, -.945 + sin(-g) * .078]); } ong(m, 'cay', 'go2', V, .021, { kin: 1, K: 5 }); } }
  // dây chão: từ hai đầu ách chạy dọc sườn ra thân cày
  ong(m, 'than', 'thung', [[.72, 1.07, -.03], [.68, .86, -.3], [.655, .74, -.62], [.7, .7, -.94]], .023, { n: 4, K: 5, bong: .3 });
  ong(m, 'than', 'thung', [[-.72, 1.07, -.03], [-.67, .84, -.3], [-.62, .68, -.68], [-.42, .63, -.87], [0, .6, -.9], [.4, .61, -.9], [.7, .64, -.95]], .023, { n: 4, K: 5, bong: .3 });
  // dây xỏ mũi: luồn dưới lỗ mũi, vắt qua má rồi buộc vào ách; đầu dây đi theo mõm, cuối dây đi theo thân
  { const tm = (x, y, e) => { const p = truoc(mom, x, y); return ra(p.p, p.n, e); }, ben = (x, y, z, e) => { const p = cham(dau, h(0, y, z), [x, 0, 0], .9); return ra(p.p, p.n, e); };
    ong(m, 'mom', 'thung', [tm(-.1, -.24, -.02), tm(-.07, -.3, .023), tm(.03, -.335, .023), tm(.15, -.31, .023), tm(.26, -.25, .025), ben(1, -.17, .2, .03), ben(1, -.17, .02, .04), [.56, 1.02, .14], [.71, 1.12, .03]], .022, { n: 3, K: 6, bong: .35, khop2: 'than', tr: t => em(.62, .98, t) }); }
  // bùn bắn lên sườn, mông và trán
  m.mieng('than', 'bun', [phu(than, .022, (x, y, z) => { const a = atan2(x, z + .24); return y - .43 - .1 * (.5 + .5 * sin(a * 7 + .8)) ** 1.5 - .045 * sin(a * 3 + 1.4); }, .04)], { o: .036, non: .01, bong: .55, sai: .0045 });
  bet(m, 'than', than, [[[.2, .68, -.2], [1, .12, 0], .1], [[.2, .76, -.27], [1, .2, -.06], .06], [[-.2, .7, -.24], [-1, .1, -.1], .105], [[-.2, .8, -.16], [-1, .25, 0], .062], [[-.2, .63, -.14], [-1, .05, .05], .07], [[-.2, .72, -.55], [-1, .3, -.7], .085], [[-.24, .7, -.3], [-.55, 1, -.1], .08], [[-.2, .7, -.38], [-.5, 1, -.25], .05], [[.3, .7, -.45], [.4, .8, -.8], .075]]);
  bet(m, 'dau', dau, [[h(-.1, .1, 0), [-.75, .72, .45], .05]]);
  napThem(m); const xo = ngua(m, CUA_DAU, C, 6);
  m.diem = { cao: 1.87, tam: [0, .78, -.05], mieng: tron3(xo([0, MO[1] - .08, MO[2] + .27])), tay: [.39, .1, .44], beo: .64 };
  await xuatNhe(m, 2.4);
}
