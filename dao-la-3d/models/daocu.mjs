// ===== Đạo cụ đất nặn v2.5: 5 mẫu từ daocu.html (bo, tauchuoi, nguagiay, chimlac, vochuoi) + 8 đạo cụ nặn thêm =====
// Chạy: node dao-la-3d/models/daocu.mjs [tên...]
import { fileURLToPath } from 'url';
import path from 'path';
import { Mo, xuat, cau, que, hop, tru, vong, tien, day, xoan, la, tuy, khoet, chi, vo, guong, congQua, nhieu } from '../tools/nan.mjs';
const LUOI_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../luoi') + path.sep;
const { hypot, abs, min, max, sin, cos, asin, atan2, sqrt, PI } = Math, D = PI / 180;
const CHI = process.argv.slice(2), lam = id => !CHI.length || CHI.includes(id);

const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; };
const smax = (a, b, k) => -smin(-a, -b, k);
const em = (a, b, v) => { v = min(1, max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
const gop = (ds, k) => tuy((x, y, z) => { let d = 1e9; for (const p of ds) d = d > 1e8 ? p.d(x, y, z) : smin(d, p.d(x, y, z), p.k == null ? k : p.k); return d; }, [0, 1, 2].map(i => min(...ds.map(p => p.lo[i])) - k * .3), [0, 1, 2].map(i => max(...ds.map(p => p.hi[i])) + k * .3));
const phu = (f, dy, cat, k = .03) => tuy((x, y, z) => smax(f.d(x, y, z) - dy, cat(x, y, z), k), f.lo.map(v => v - dy), f.hi.map(v => v + dy));
const sieu = (at, [a, b, c], p) => tuy((x, y, z) => { x = abs(x - at[0]) / a; y = abs(y - at[1]) / b; z = abs(z - at[2]) / c; const k = (x ** p + y ** p + z ** p) ** (1 / p); if (k < .3) return -.2; const g = k ** (1 - p); return (k - 1) / hypot(g * x ** (p - 1) / a, g * y ** (p - 1) / b, g * z ** (p - 1) / c); }, [at[0] - a, at[1] - b, at[2] - c], [at[0] + a, at[1] + b, at[2] + c]);
const chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); };
const huong = (f, p) => { const e = .006; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.3) => { h = chuan(h); let t = xa; for (let i = 0; i < 140; i++) { const d = f.d(...o.map((v, j) => v + h[j] * t)); if (d < .0005) break; t -= d * .7; } const p = o.map((v, j) => v + h[j] * t); return { p, n: huong(f, p) }; };
const ra = (p, n, k) => p.map((v, i) => v + n[i] * k);
const xoayTheo = (n, z = 0) => [-asin(min(1, max(-1, n[1]))) / D, atan2(n[0], n[2]) / D, z];
const chom = (nc, tam, n, rx, ry, dy, k = .012) => { n = chuan(n); const s = chuan([n[2], 0, -n[0]]), u = [n[1] * s[2] - n[2] * s[1], n[2] * s[0] - n[0] * s[2], n[0] * s[1] - n[1] * s[0]]; return tuy((x, y, z) => { const a = x - tam[0], b = y - tam[1], c = z - tam[2], t = a * n[0] + b * n[1] + c * n[2], p = a * s[0] + b * s[1] + c * s[2], q = a * u[0] + b * u[1] + c * u[2]; return max(smax(nc.d(x, y, z) - dy, (hypot(p / rx, q / ry) - 1) * min(rx, ry), k), -t); }, nc.lo.map(v => v - dy), nc.hi.map(v => v + dy)); };
const cheo = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mauSo = t => { const n = parseInt(t.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };

function ong(m, khop, mau, pts, r, o = {}) {
  const K = o.K || 6, P0 = pts.map((p, i) => [...p, Array.isArray(r) ? r[i] : r]), Q = o.thang || o.kin ? P0 : congQua(P0, o.n || 3), n = Q.length, H = [], N = []; let e = null;
  const tt = i => chuan([0, 1, 2].map(j => Q[o.kin ? (i + 1) % n : min(n - 1, i + 1)][j] - Q[o.kin ? (i + n - 1) % n : max(0, i - 1)][j]));
  const vongTai = (q, t, rr, dau) => { if (!e) { const u = abs(t[1]) < .8 ? [0, 1, 0] : [1, 0, 0]; e = chuan(cheo(t, u)); } const d = e[0] * t[0] + e[1] * t[1] + e[2] * t[2]; e = chuan(e.map((v, j) => v - t[j] * d)); const f = cheo(t, e), hg = [], nn = []; for (let k = 0; k < K; k++) { const a = k / K * 2 * PI, v = [0, 1, 2].map(j => e[j] * cos(a) + f[j] * sin(a)); hg.push(q.slice(0, 3).map((x, j) => x + v[j] * rr)); nn.push(dau ? chuan(v.map((x, j) => x * .5 + t[j] * dau)) : v); } H.push(hg); N.push(nn); };
  for (let i = 0; i < n; i++) { const t = tt(i), q = Q[i]; if (!o.kin && i === 0) vongTai(ra(q, t, -q[3] * .55), t, q[3] * .5, -1); vongTai(q, t, q[3], 0); if (!o.kin && i === n - 1) vongTai(ra(q, t, q[3] * .55), t, q[3] * .5, 1); }
  if (o.kin) { H.push(H[0]); N.push(N[0]); } (m.them ||= []).push({ khop, mau, H, N, o: { ...o, nap: !o.kin } });
}
function vien(m, khop, mau, p, n, a, b, h, g = 0, o = {}) {
  const u = chuan(cheo(abs(n[1]) < .9 ? [0, 1, 0] : [0, 0, 1], n)), v = cheo(n, u), M = o.M || 12, H = [], N = [];
  for (const [r, e, ng] of [[.02, 1, 0], [.55, .9, .25], [.88, .55, .8], [1, .05, 1.5], [.98, -.7, 1.6]]) {
    const hg = [], nn = [];
    for (let k = 0; k < M; k++) {
      const t = -k / M * 2 * PI, w = 1 + (o.meo ?? .05) * (sin(t * 3 + g) + .8 * sin(t * 5 + g * 2));
      const x = cos(t) * a * r * w, y = sin(t) * b * r * w, G = g * D, X = x * cos(G) - y * sin(G), Y = x * sin(G) + y * cos(G);
      hg.push([0, 1, 2].map(j => p[j] + u[j] * X + v[j] * Y + n[j] * h * e));
      const l = hypot(X, Y) || 1;
      nn.push(chuan([0, 1, 2].map(j => n[j] * cos(ng) + (u[j] * X + v[j] * Y) / l * sin(ng))));
    }
    H.push(hg); N.push(nn);
  }
  (m.them ||= []).push({ khop, mau, H, N, o: { vet: 1, ...o, nap: 0 } });
}
// bỏ các mảnh vụn rời < 20 đỉnh rồi gói lưới
const napThem = m => {
  const g0 = m.goi.bind(m);
  m.goi = (V, T, dem) => {
    for (const { khop, mau, H, N, o } of m.them || []) {
      const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), b = V.length, L = H.length, K = H[0].length, t0 = T.length;
      H.forEach((hg, i) => hg.forEach((q, k) => {
        const h = N[i][k]; let oc = 0;
        for (const [d, w] of [[.025, 1], [.06, .8], [.12, .6], [.22, .42], [.36, .28]]) { const z = min(m.chung(...ra(q, h, d)), q[1] + h[1] * d + .01); oc += min(1, max(0, (d - z) / d)) * w; }
        V.push([...q, ...h, ...c, max(.14, 1 - oc / 3.1 * 1.2) * (o.toi || 1), o.bong ?? .4, o.sang || 0, kh, o.khop2 ? m.ix(o.khop2) : kh, o.khop2 ? o.tr(i / (L - 1)) : 0, o.vet || 0]);
      }));
      for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const k1 = (k + 1) % K, A = b + i * K + k, B = b + i * K + k1, E = A + K, F = B + K; T.push(A, B, E, B, F, E); }
      if (o.nap) for (const [i, dao] of [[0, 1], [L - 1, 0]]) for (let k = 1; k < K - 1; k++) { const a = b + i * K; dao ? T.push(a, a + k + 1, a + k) : T.push(a, a + k, a + k + 1); }
      dem.push([khop + '/' + mau, (T.length - t0) / 3]);
    }
    // lọc bỏ vụn rời < 20 đỉnh
    const n = V.length, par = new Int32Array(n);
    for (let i = 0; i < n; i++) par[i] = i;
    const find = x => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; };
    const uni = (a, b) => { a = find(a); b = find(b); if (a !== b) par[a] = b; };
    for (let i = 0; i < T.length; i += 3) { uni(T[i], T[i + 1]); uni(T[i + 1], T[i + 2]); }
    const cnt = new Map();
    for (let i = 0; i < n; i++) { const r = find(i); cnt.set(r, (cnt.get(r) || 0) + 1); }
    const map = new Int32Array(n).fill(-1), V2 = [], T2 = [];
    for (let i = 0; i < T.length; i += 3) {
      const a = T[i], b = T[i + 1], c = T[i + 2];
      if ((cnt.get(find(a)) || 0) < 20) continue;
      for (const q of [a, b, c]) { if (map[q] < 0) { map[q] = V2.length; V2.push(V[q]); } T2.push(map[q]); }
    }
    return g0(V2.length ? V2 : V, T2.length ? T2 : T, dem);
  };
};
const dat0 = Object.assign(hop([0, -.2, 0], [2, .2, 2], .01), { khoet: 1, k: .02 });
const DOI = [[1, 'T'], [-1, 'P']];
const NEN = { ink: '#2a1a22', trang: '#ffffff', bun: '#845638', bun2: '#5f3a22', beo: '#86b957' };
const CUA_DAU = ['dau', 'mat', 'mom', 'taiT', 'taiP'];

function trau(id, c) {
  const m = new Mo(id, { mau: { ...NEN, ...c.mau }, o: .038, k: .05, non: .006, bong: .4, sai: .0095 }), { C, s } = c;
  const h = (x, y, z) => [x * s, C[1] + y * s, C[2] + z * s], hr = r => Array.isArray(r) ? r.map(v => v * s) : r * s;
  const than = gop(c.than, c.kThan || .16);
  const dau = gop([cau(h(0, .1, -.03), hr([.375, .35, .325])), cau(h(0, -.13, .07), hr([.325, .27, .29]))], .16), MO = h(0, -.265, .265), mom = gop([cau(MO, hr([.335, .2, .225])), cau(h(0, -.21, .2), hr([.3, .19, .2]))], .1);
  const truoc = (f, x, y) => cham(f, h(x, y, 0), [0, 0, 1], 1.1);
  const EX = .205, EY = .03, e0 = truoc(dau, EX, EY);
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', c.truc).khop('dau', 'than', h(0, -.1, -.22)).khop('mat', 'dau', [0, e0.p[1], e0.p[2]]).khop('mom', 'dau', h(0, -.2, .1));
  m.khop('taiT', 'dau', h(.34, -.02, -.02)).khop('taiP', 'dau', h(-.34, -.02, -.02)).khop('duoi', 'than', c.duoi[0]);
  const L = c.chan; m.khop('tayT', 'goc', [L.x, L.h, L.z1]).khop('tayP', 'goc', [-L.x, L.h, L.z1]).khop('chanT', 'goc', [L.x, L.h, L.z2]).khop('chanP', 'goc', [-L.x, L.h, L.z2]);

  m.mieng('than', 'da', [than], { o: .046, sai: .011 });
  { const P = c.duoi, n = P.length; m.mieng('duoi', 'da', [day(P, P.map((_, i) => c.rDuoi * (1 - .35 * i / (n - 1))), { n: 4 })], { o: .03, k: .02, sai: .011, non: .004 }); }
  for (const [t, x, z] of [['tayT', L.x, L.z1], ['tayP', -L.x, L.z1], ['chanT', L.x, L.z2], ['chanP', -L.x, L.z2]]) {
    const cot = gop([que([x, .12, z], [x, L.h, z], L.r, L.r * 1.06)], .02), mong = gop([sieu([x, .1, z + .015], [L.r * 1.1, .13, L.r * 1.13], 3)], .01), F = z + .015 + L.r * 1.13;
    m.mieng(t, 'da', [cot, dat0], { o: .04, sai: .012 });
    const che = (dx, cao) => Object.assign(que([x + dx, -.02, F + .005], [x + dx, cao, F + .005], .017 * L.r / .15, .014), { khoet: 1, k: .015 });
    m.mieng(t, 'dam', [mong, dat0, che(0, .13)], { o: .03, sai: .008 });
  }
  m.mieng('dau', 'da', [dau], { o: .038, sai: .009, non: .005 });
  const lo = [1, -1].map(q => truoc(mom, .13 * q, -.235));
  m.mieng('mom', 'mom', [mom, ...lo.map(p => khoet(cau(ra(p.p, p.n, .03 * s), hr([.075, .09, .05]), { xoay: xoayTheo(p.n) })))], { o: .032, k: .05, sai: .008, non: .003 });
  lo.forEach((p, i) => vien(m, 'mom', 'lo', ra(p.p, p.n, -.013 * s), p.n, .046 * s, .062 * s, .012, 0, { M: 10, vet: 0, bong: .3, meo: .02 }));
  ong(m, 'mom', 'ink', c.mieng.map(([x, y]) => { const p = truoc(mom, x, y); return ra(p.p, p.n, .004); }), c.mieng.map((_, i, a) => (i === 0 || i === a.length - 1 ? .012 : .0175) * s), { n: 2, K: 5 });
  for (const q of [1, -1]) {
    const e = truoc(dau, EX * q, EY), n = chuan([e.n[0] * .75, e.n[1] * .6 + .05, e.n[2]]), X = xoayTheo(n), p = ra(e.p, n, -.012 * s), R = hr([.104, .125, .06]), ball = cau(p, R, { xoay: X }), ngang = chuan([n[2], 0, -n[0]]), len = [n[1] * ngang[2] - n[2] * ngang[1], n[2] * ngang[0] - n[0] * ngang[2], n[0] * ngang[1] - n[1] * ngang[0]], o_ = (u, v) => p.map((t, i) => t + ngang[i] * u * s + len[i] * v * s);
    const M = { k: 0, bong: 1, vet: 0, non: 0, o: .014, sai: .0035 };
    m.mieng('mat', 'ink', [ball], { ...M, o: .022, sai: .005 });
    m.mieng('mat', 'mat', [chom(ball, o_(0, -.058), n, .062 * s, .044 * s, .005)], { ...M, bong: .8 });
    m.mieng('mat', 'trang', [chom(ball, o_(-.034, .046), n, .037 * s, .039 * s, .007)], { ...M, sang: .25 });
  }
  for (const [q, T] of DOI) {
    const g = p => q > 0 ? p : guong(p), A = h(.28, -.03, -.03), B = h(c.tai[0], c.tai[1], c.tai[2]), ph = [.12, .3, 1];
    m.mieng('tai' + T, 'da', [g(la(A, B, .13 * s, .042 * s, { phap: ph, cong: -.025 * s })), g(cau(h(.36, -.025, -.03), hr([.1, .085, .06])))], { o: .034, k: .05, sai: .02, non: .004 });
    const u = (t, dz) => A.map((v, i) => v + (B[i] - v) * t + (i === 2 ? dz : 0));
    m.mieng('tai' + T, 'tai', [g(la(u(.34, .036 * s), u(.9, .03 * s), .075 * s, .022 * s, { phap: ph, cong: -.012 * s }))], { o: .026, non: .001, sai: .018 });
    const S = c.sung.map(([x, y, z, r]) => [...h(x, y, z), r * s]), P = S.map(p => p.slice(0, 3)), R = S.map(p => p[3]);
    m.mieng('dau', 'sung', [g(day(P, R, { n: 5 }))], { o: .032, k: .02, non: .005, bong: .5, sai: .018 });
  }
  return { m, than, dau, mom, h, hr, truoc, MO };
}
function ngua(m, ten, tam, do_) {
  const a = -do_ * D, cA = cos(a), sA = sin(a), xo = ([x, y, z]) => { y -= tam[1]; z -= tam[2]; return [x, tam[1] + y * cA - z * sA, tam[2] + y * sA + z * cA]; };
  for (const q of m.mieng_) if (ten.includes(m.xuong_[q.kh].ten)) { const d = q.d; q.d = (x, y, z) => { y -= tam[1]; z -= tam[2]; return d(x, tam[1] + y * cA + z * sA, tam[2] - y * sA + z * cA); }; const G = [0, 1, 2, 3].map(i => xo([0, i & 1 ? q.hi[1] : q.lo[1], i & 2 ? q.hi[2] : q.lo[2]])); for (const j of [1, 2]) { q.lo[j] = min(...G.map(g => g[j])); q.hi[j] = max(...G.map(g => g[j])); } }
  for (const q of m.them || []) if (ten.includes(q.khop)) { const g = v => { const [x, y, z] = v; return [x, y * cA - z * sA, y * sA + z * cA]; }; const L = q.H.length; q.H = q.H.map((h, i) => { const w = q.o.khop2 ? q.o.tr(i / (L - 1)) : 0; return h.map(p => { const b = xo(p); return w ? b.map((v, j) => v + (p[j] - v) * w) : b; }); }); q.N = q.N.map(h => h.map(g)); }
  for (const k of m.xuong_) if (ten.includes(k.ten) && k.ten !== 'dau') k.at = xo(k.at).map(v => +v.toFixed(4));
  return xo;
}

const DAO_CU = {
  // 1. Bò vàng chạy đàn (mẫu từ daocu.html, sai x6 để về ~4.500 tam giác)
  bo() {
    const C = [0, 1.06, .4], s = 1.06, { m, than, dau, h, truoc } = trau('dc_bo', {
      mau: { da: '#d08a45', dam: '#8a4c29', mom: '#f0c3a8', lo: '#6b332c', sung: '#f1e4c4', sung2: '#c9a877', tai: '#eba79c', mat: '#7a4a22', kem: '#fbe9c6', do: '#c93f30', vang: '#f0b52e', vang2: '#b9791b', ma: '#e58d74' }, C, s, truc: [0, .46, -.2],
      than: [cau([0, .7, -.26], [.5, .4, .56]), cau([0, .78, .06], [.42, .4, .32]), cau([0, 1.06, -.02], [.2, .17, .22]), cau([0, .72, -.56], [.45, .39, .3])], kThan: .17,
      chan: { x: .3, z1: .16, z2: -.6, r: .145, h: .44 }, mat: 'be', tai: [.72, -.05, -.06],
      sung: [[.2, .27, -.03, .095], [.34, .35, -.05, .088], [.43, .48, -.03, .066], [.44, .62, .04, .016]],
      mieng: [[-.13, -.335], [-.07, -.378], [0, -.39], [.07, -.378], [.13, -.335]],
      duoi: [[0, .92, -.82], [.1, .86, -1], [.2, .62, -1.08], [.24, .42, -1.05]], rDuoi: .052,
    });
    const loang = (x, y, z, t) => nhieu(x * 2.3 + t, y * 2.3 + 4, z * 2.3 + t * 2);
    m.mieng('than', 'dam', [phu(than, .013, (x, y, z) => .11 - loang(x, y, z, 3.1) + max(0, .6 - y) * 1.4 + max(0, z - .1) * 2, .03)], { o: .034, non: .008, sai: .022 });
    m.mieng('than', 'kem', [phu(than, .016, (x, y, z) => y - .5 - .05 * sin(z * 9 + 1) - .03 * sin(x * 17), .035)], { o: .036, non: .008, sai: .022 });
    m.mieng('dau', 'kem', [phu(dau, .012, (x, y, z) => max(abs(x) - .075 - .05 * em(.0, -.18, (y - C[1]) / s) + .012 * sin(y * 40), -z + C[2]), .02)], { o: .028, sai: .018, non: .003 });
    m.mieng('dau', 'dam', [cau(h(-.08, .42, .1), [.09, .07, .1]), cau(h(.07, .43, .08), [.09, .075, .1])], { o: .03, k: .03, sai: .018 });
    for (const q of [1, -1]) { const p = truoc(dau, .315 * q, -.085); vien(m, 'dau', 'ma', ra(p.p, p.n, -.004), p.n, .06, .04, .016, 0, { M: 10 }); }
    m.mieng('duoi', 'dam', [gop([cau([.25, .36, -1.04], [.085, .11, .08]), que([.25, .34, -1.05], [.2, .17, -1.08], .06, .014), que([.26, .34, -1.03], [.29, .16, -1], .055, .014)], .035)], { o: .028, non: .006, sai: .02 });
    { const T = [0, .8, .2], V = []; for (let k = 0; k <= 14; k++) { const a = k / 14 * 2 * PI; V.push(cham(than, [T[0], T[1] - .07 * cos(a), T[2] + .03], [sin(a), -cos(a) * .95, .55 * cos(a)], .9)); }
      m.mieng('than', 'do', [day(V.map(p => ra(p.p, p.n, .012)), .05, { n: 2 })], { o: .032, k: .02, sai: .02 });
      const c = ra(V[0].p, V[0].n, .02), B = [c[0], c[1] - .13, c[2] + .05];
      m.mieng('than', 'vang', [gop([cau([B[0], B[1] + .02, B[2]], [.085, .09, .085]), cau([B[0], B[1] - .05, B[2]], [.105, .035, .105])], .04)], { o: .024, k: .01, bong: .95, sai: .015 }); }
    napThem(m); ngua(m, CUA_DAU, C, 6);
    return m;
  },
  // 2. Tàu lá chuối rách mép
  tauchuoi() {
    const m = new Mo('dc_tauchuoi', { mau: { la: '#4c9a3f', la2: '#69b34c', gan: '#d5e38f', heo: '#b98a45', song: '#3c7f36', nuoc: '#a9e2ee' }, non: .005, bong: .5, o: .028, sai: .012 });
    m.khop('goc', null, [0, 0, 0]);
    const S = [[0, .1, -.3], [0, .34, .05], [0, .56, .6], [0, .56, 1.15], [0, .34, 1.62]], Q = congQua(S, 12), tam = t => { const u = t * (Q.length - 1), i = min(Q.length - 2, u | 0), f = u - i; return Q[i].map((v, k) => v + (Q[i + 1][k] - v) * f); };
    const BZ = Array.from({ length: 201 }, (_, i) => { const z = -.3 + i * 1.92 / 200; let a = 0, b = 1; for (let k = 0; k < 16; k++) { const c = (a + b) / 2; tam(c)[2] < z ? a = c : b = c; } return a; }), tim = z => { const u = min(199.99, max(0, (z + .3) / 1.92 * 200)), i = u | 0; return BZ[i] + (BZ[i + 1] - BZ[i]) * (u - i); };
    const rong = t => t < .14 ? 0 : .5 * Math.pow(max(0, sin(PI * min(1, (t - .14) / .9))), .55), RACH = [[1, .34], [1, .55], [1, .74], [-1, .43], [-1, .64], [-1, .84]].map(([k, t]) => [k, tam(t)[2]]);
    const phien = q => tuy((x, y, z) => { const X = x * q, zz = z - X * .38, t = tim(zz), p = tam(t), mat = p[1] + .05 * sin(min(1, X / .12) * PI / 2) - .75 * X * X + .012 * sin(t * 95) * min(1, X * 6), day_ = abs(y - mat) * .8 - .02; let bien = (X - rong(t)) * .75; for (const [k, tr] of RACH) if (k === q) { const w = .055 * max(0, (X - .1) / .35); bien = max(bien, (w - abs(zz - tr)) * .8); } return max(day_, bien, -X - .01, (-.12 - zz) * .8); }, [q > 0 ? -.03 : -.56, -.05, -.35], [q > 0 ? .56 : .03, .75, 1.95]);
    for (const q of [1, -1]) {
      const f = phien(q); m.mieng('goc', q > 0 ? 'la2' : 'la', [f], { o: .028, sai: .014 });
      for (let i = 0; i < 8; i++) { const t = .24 + i * .085, r = rong(t) * .82, p = tam(t); ong(m, 'goc', 'song', [.06, .35, .7, 1].map(k => { const X = r * k; return [q * X, p[1] + .05 * sin(min(1, X / .12) * PI / 2) - .75 * X * X + .022, p[2] + X * .38]; }), [.009, .008, .006, .003], { n: 2, K: 4 }); }
    }
    m.mieng('goc', 'gan', [day(S.map(p => [p[0], p[1] + .03, p[2]]), [.055, .05, .038, .026, .012], { n: 5 })], { o: .026, sai: .012 });
    napThem(m);
    return m;
  },
  // 3. Ngựa giấy đèn kéo quân
  nguagiay() {
    const C = [0, 1.24, .44], s = .95;
    const m = new Mo('dc_nguagiay', { mau: { ...NEN, da: '#d84535', dam: '#9d2520', kem: '#fbf0d4', mom: '#f6d9b8', lo: '#6d2a24', vang: '#f4bf36', xanh: '#2d7c8e', tai: '#f2a49b', ma: '#f28f85', mat: '#5c2f18' }, o: .042, k: .045, non: .006, bong: .42, sai: .02 });
    const h = (x, y, z) => [x * s, C[1] + y * s, C[2] + z * s], hr = r => Array.isArray(r) ? r.map(v => v * s) : r * s;
    const than = gop([cau([0, .68, -.16], [.35, .31, .47]), cau([0, .75, .17], [.31, .3, .27]), cau([0, .72, -.45], [.34, .31, .28]), day([[0, .76, .2], [0, .96, .28], [0, 1.16, .35]], [.25, .195, .165], { n: 4 })], .14);
    const dau = gop([cau(h(0, .06, -.03), hr([.265, .265, .265])), cau(h(0, -.06, .06), hr([.245, .225, .245]))], .13);
    const mom = gop([cau(h(0, -.14, .29), hr([.195, .17, .225])), cau(h(0, -.09, .18), hr([.205, .18, .18]))], .09);
    const truoc = (f, x, y, dx = .32) => cham(f, h(x, y, 0), [x * dx, .05, 1], 1.1);
    m.khop('goc', null, [0, 0, 0]);
    m.mieng('goc', 'da', [than], { o: .048, sai: .022 });
    m.mieng('goc', 'xanh', [phu(than, .022, (x, y, z) => max(abs(z + .16) - .27, .56 - y), .026)], { o: .034, sai: .018 });
    m.mieng('goc', 'vang', [phu(than, .034, (x, y, z) => max(abs(z + .16) - .185, .71 - y), .024), cau([0, .99, .01], [.16, .065, .075]), cau([0, 1.0, -.33], [.17, .075, .075])], { o: .03, k: .03, bong: .55, sai: .016 });
    for (const [x, z, buoc] of [[.21, .21, .04], [-.21, .21, -.02], [.21, -.47, -.03], [-.21, -.47, .03]]) {
      m.mieng('goc', 'da', [que([x, .11, z + buoc], [x, .47, z], .092, .112), dat0], { o: .038, sai: .02 });
      m.mieng('goc', 'vang', [sieu([x, .085, z + buoc + .014], [.11, .105, .118], 3), dat0], { o: .032, bong: .6, sai: .016 });
    }
    m.mieng('goc', 'da', [dau], { o: .038, sai: .018 });
    m.mieng('goc', 'mom', [mom], { o: .034, sai: .018 });
    for (const q of [1, -1]) {
      const e = truoc(dau, .16 * q, .045, 1.6), n = chuan([e.n[0] * .82, e.n[1] * .55 + .06, e.n[2]]), X = xoayTheo(n), p = ra(e.p, n, -.01 * s);
      m.mieng('goc', 'ink', [cau(p, hr([.084, .104, .052]), { xoay: X })], { o: .024, sai: .012, bong: 1, vet: 0 });
      const g = f => q > 0 ? f : guong(f);
      m.mieng('goc', 'da', [g(la(h(.14, .18, -.05), h(.24, .44, -.09), .095 * s, .034 * s, { phap: [.25, .15, 1], cong: -.02 * s }))], { o: .028, sai: .015 });
    }
    const bomDs = [[[0, 1.44, .42], [0, 1.58, .48], [0, 1.62, .38], [.085, .072, .03]], [[0, 1.38, .31], [0, 1.54, .24], [0, 1.52, .12], [.095, .08, .032]], [[0, 1.25, .24], [0, 1.38, .12], [0, 1.33, .02], [.095, .082, .034]], [[0, 1.10, .18], [0, 1.21, .06], [0, 1.15, -.04], [.095, .08, .032]]];
    m.mieng('goc', 'vang', bomDs.map(([a, b, c, r]) => day([a, b, c], r, { n: 4 })), { o: .032, k: .035, sai: .018 });
    m.mieng('goc', 'vang', [day([[0, .86, -.74], [0, .94, -.94], [0, .74, -1.1], [0, .48, -1.04]], [.078, .105, .088, .032], { n: 5 }), day([[0, .86, -.74], [.12, .88, -.92], [.16, .66, -1.04]], [.062, .082, .04], { n: 4 }), day([[0, .86, -.74], [-.12, .88, -.92], [-.16, .66, -1.04]], [.062, .082, .04], { n: 4 })], { o: .032, k: .045, sai: .018 });
    m.mieng('goc', 'vang', [cau([0, .65, .49], .08)], { o: .022, bong: .9, sai: .014 });
    napThem(m);
    return m;
  },
  // 4. Chim lạc đang bay
  chimlac() {
    const C = [0, .74, .46];
    const m = new Mo('dc_chimlac', { mau: { ...NEN, dong: '#e2a83c', dong2: '#ae7020', ngoc: '#42a894', kem: '#fbf0cc', do: '#da5038' }, o: .038, k: .04, non: .005, bong: .48, sai: .018 });
    const than = gop([cau([0, .46, -.04], [.235, .215, .38]), cau([0, .48, .21], [.215, .205, .22]), day([[0, .52, .25], [0, .63, .36], [0, .72, .45]], [.155, .13, .12], { n: 4 })], .1);
    const dau = cau(C, [.19, .18, .2]);
    m.khop('goc', null, [0, 0, 0]);
    m.mieng('goc', 'dong', [than, dau], { o: .038, sai: .018 });
    m.mieng('goc', 'ngoc', [phu(than, .017, (x, y, z) => max(.55 - y, abs(z + .04) - .24, abs(x) - .19), .024)], { o: .03, sai: .016 });
    m.mieng('goc', 'dong2', [day([[0, .72, .61], [0, .72, .82], [0, .7, 1.04]], [.082, .052, .017], { n: 4 })], { o: .026, bong: .6, sai: .014 });
    m.mieng('goc', 'ngoc', [day([[0, .89, .46], [0, 1.05, .3], [0, 1.01, .06], [0, 1.09, -.18]], [.058, .048, .036, .024], { n: 5 })], { o: .028, sai: .014 });
    m.mieng('goc', 'do', [day([[0, .9, .5], [0, 1.13, .36], [0, 1.19, .14]], [.042, .032, .018], { n: 4 })], { o: .026, sai: .014 });
    const phC = [-.16, .98, -.04];
    const canhT = gop([la([.14, .54, .12], [.88, .72, .04], .155, .034, { phap: phC, cong: .08, lech: .22 }), la([.16, .52, .04], [.82, .65, -.12], .135, .03, { phap: phC, cong: .065, lech: .18 }), la([.16, .5, -.04], [.68, .58, -.25], .12, .028, { phap: phC, cong: .05, lech: .15 })], .038);
    for (const q of [1, -1]) {
      const f = q > 0 ? canhT : guong(canhT);
      m.mieng('goc', 'dong', [f], { o: .032, sai: .016 });
      m.mieng('goc', 'ngoc', [phu(f, .015, (x, y, z) => max(abs(x) - .54, -.16 - z, .52 - y), .024)], { o: .03, sai: .016 });
    }
    m.mieng('goc', 'ngoc', [la([.05, .45, -.34], [.36, .43, -.96], .12, .026, { phap: [0, 1, .08], cong: .04 }), la([-.05, .45, -.34], [-.36, .43, -.96], .12, .026, { phap: [0, 1, .08], cong: .04 })], { o: .03, sai: .016 });
    m.mieng('goc', 'do', [la([0, .5, -.35], [0, .52, -.74], .085, .022, { phap: [0, 1, .08], cong: .025 })], { o: .028, sai: .016 });
    napThem(m);
    return m;
  },
  // 5. Vỏ chuối bẹp dưới đất
  vochuoi() {
    const m = new Mo('dc_vochuoi', { mau: { ...NEN, vang: '#f4c834', kem: '#fdf3d2', xanh: '#73ab3c', nau: '#5e381e' }, o: .032, k: .035, non: .005, bong: .52, sai: .014 });
    m.khop('goc', null, [0, 0, 0]);
    const CANH = [{ a: .24, L: .74, W: .175, curl: .18, tilt: .08 }, { a: 1.74, L: .69, W: .165, curl: .13, tilt: -.07 }, { a: 3.32, L: .76, W: .178, curl: .21, tilt: .09 }, { a: 4.84, L: .66, W: .16, curl: .15, tilt: -.08 }];
    const ym = (c, t) => .23 * (1 - em(0, .5, t)) + .05 * em(0, .5, t) + c.curl * em(.58, 1, t) * em(.58, 1, t);
    const rw = (c, t) => .09 * (1 - t) + c.W * sin(t * PI) + .028 * t;
    const taoCanh = c => {
      const ca = cos(c.a), sa = sin(c.a), bo = .028;
      const pts = [[0, -c.W], [0, c.W], [c.L + .05, -c.W], [c.L + .05, c.W]].map(([r, s]) => [r * ca - s * sa, r * sa + s * ca]);
      const xs = pts.map(p => p[0]), zs = pts.map(p => p[1]);
      return tuy((x, y, z) => { const r = x * ca + z * sa, s = -x * sa + z * ca, t = min(1, max(0, r / c.L)), w = rw(c, t), th = .044 * (1 - .32 * t); const cup = .024 * min(1.3, (s / max(.045, w)) ** 2) * em(.15, .55, t) + c.tilt * s * em(.25, .8, t); const a = max(-r - .05, r - c.L) + bo, b = abs(s) - w + bo, h = abs(y - (ym(c, t) + cup)) - th + bo; return (hypot(max(a, 0), max(b, 0), max(h, 0)) + min(max(a, b, h), 0) - bo) * .72; }, [min(...xs) - .1, -.04, min(...zs) - .1], [max(...xs) + .1, .34 + c.curl, max(...zs) + .1]);
    };
    const canhF = CANH.map(taoCanh), tongVo = gop([cau([0, .23, 0], [.145, .105, .145]), ...canhF], .045);
    m.mieng('goc', 'vang', [tongVo, dat0], { o: .034, sai: .016 });
    CANH.forEach((c, idx) => {
      const f = canhF[idx], ca = cos(c.a), sa = sin(c.a);
      m.mieng('goc', 'kem', [phu(f, .013, (x, y, z) => { const r = x * ca + z * sa, s = -x * sa + z * ca, t = min(1, max(0, r / c.L)), w = rw(c, t); return max(ym(c, t) + .005 - y, abs(s) - (w - .03), .15 - r, r - (c.L - .07)); }, .018), dat0], { o: .028, sai: .014 });
      m.mieng('goc', 'nau', [phu(f, .009, (x, y, z) => (c.L - .072) - (x * ca + z * sa), .016)], { o: .024, sai: .014 });
    });
    m.mieng('goc', 'xanh', [day([[0, .2, 0], [.01, .34, -.01], [.045, .48, -.035], [.085, .56, -.055]], [.078, .062, .052, .048], { n: 5 })], { o: .026, sai: .014 });
    napThem(m);
    return m;
  },
  // 6. Tấm lưới chài (Quăng Lưới)
  luoi() {
    const m = new Mo('dc_luoi', { mau: { day: '#d8c59a', day2: '#9a8054', chi: '#4a5562', phao: '#c94c34' }, o: .03, non: .004, bong: .35, sai: .014 });
    m.khop('goc', null, [0, 0, 0]);
    const R = 1.15;
    // vành lưới + phao đỏ + chì xám
    const vien = []; for (let i = 0; i < 20; i++) { const a = i / 20 * 2 * PI; vien.push([cos(a) * R, .1 + .05 * sin(a * 4), sin(a) * R]); }
    ong(m, 'goc', 'day2', vien, .034, { kin: 1, K: 6 });
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * 2 * PI, b = (i + .5) / 10 * 2 * PI;
      m.mieng('goc', 'chi', [cau([cos(a) * R, .09, sin(a) * R], [.05, .045, .05])], { o: .024, sai: .012 });
      m.mieng('goc', 'phao', [cau([cos(b) * R * .72, .38, sin(b) * R * .72], [.055, .042, .055])], { o: .024, sai: .012 });
    }
    // 10 nan chóp hội tụ lên đỉnh + 3 vòng đồng tâm tạo mắt lưới đất nặn thật
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * 2 * PI;
      ong(m, 'goc', 'day', [[0, .86, 0], [cos(a) * R * .45, .64, sin(a) * R * .45], [cos(a) * R * .82, .34, sin(a) * R * .82], [cos(a) * R, .1, sin(a) * R]], .02, { n: 2, K: 5 });
    }
    for (const [k, y] of [[.36, .68], [.68, .42], [.9, .2]]) {
      const vg = []; for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI; vg.push([cos(a) * R * k, y, sin(a) * R * k]); }
      ong(m, 'goc', 'day', vg, .017, { kin: 1, K: 5 });
    }
    m.mieng('goc', 'day2', [cau([0, .88, 0], [.09, .08, .09])], { o: .024, sai: .012 });
    napThem(m);
    return m;
  },
  // 7. Cây nến sáp (Thắp Nến)
  nen() {
    const m = new Mo('dc_nen', { mau: { sap: '#d9483b', chay: '#f7c582', dia: '#b07b42', lua: '#ffae24', loi: '#fff7cc' }, o: .026, non: .004, bong: .55, sai: .012 });
    m.khop('goc', null, [0, 0, 0]);
    m.mieng('goc', 'dia', [tru([0, .06, 0], .34, .06, .02, { r2: .28 }), dat0], { o: .024, sai: .012 });
    m.mieng('goc', 'sap', [tru([0, .42, 0], .14, .34, .03, { r2: .13 }), cau([.12, .56, .04], [.045, .09, .045]), cau([-.11, .48, -.05], [.04, .08, .04])], { o: .024, k: .03, sai: .012 });
    m.mieng('goc', 'lua', [cau([0, .92, 0], [.075, .14, .075])], { o: .02, sang: .9, sai: .01 });
    m.mieng('goc', 'loi', [cau([0, .88, 0], [.042, .07, .042])], { o: .016, sang: 1, sai: .01 });
    napThem(m);
    return m;
  },
  // 8. Nốt nhạc đất nặn (Hát Tới Khuya)
  notnhac() {
    const m = new Mo('dc_notnhac', { mau: { chinh: '#f2b82e', vien: '#c94430', sang: '#fff4c4' }, o: .026, non: .004, bong: .55, sai: .012 });
    m.khop('goc', null, [0, 0, 0]);
    m.mieng('goc', 'chinh', [
      cau([-.18, .18, 0], [.22, .16, .12], { xoay: [0, 0, 22] }),
      que([-.02, .22, 0], [-.02, 1.02, 0], .055, .05),
      day([[-.02, 1.0, 0], [.22, .96, 0], [.42, .76, 0], [.36, .52, 0]], [.06, .07, .055, .03], { n: 4 }),
    ], { o: .026, k: .03, sang: .35, sai: .012 });
    m.mieng('goc', 'sang', [cau([-.22, .22, .08], [.08, .05, .05])], { o: .018, sang: .8, sai: .01 });
    napThem(m);
    return m;
  },
  // 9. Vòng lạt giang (Buộc Lạt)
  lat() {
    const m = new Mo('dc_lat', { mau: { tre: '#d8b462', dam: '#a37b36' }, o: .026, non: .004, bong: .42, sai: .012 });
    m.khop('goc', null, [0, 0, 0]);
    for (const [y, r, g] of [[.14, .48, 0], [.3, .45, 1.1], [.46, .47, 2.2]]) {
      const pts = []; for (let i = 0; i < 18; i++) { const a = i / 18 * 2 * PI; pts.push([cos(a) * r, y + .04 * sin(a * 2 + g), sin(a) * r]); }
      ong(m, 'goc', 'tre', pts, .038, { kin: 1, K: 6 });
    }
    ong(m, 'goc', 'dam', [[.46, .28, 0], [.62, .34, .18], [.74, .22, .28]], [.04, .032, .018], { n: 3, K: 5 });
    napThem(m);
    return m;
  },
  // 10. Tảng vách đá (Phóng Vách Đá)
  vachda() {
    const m = new Mo('dc_vachda', { mau: { da: '#8f7a68', dam: '#5c4d42', reu: '#648f48' }, o: .042, k: .04, non: .02, bong: .28, sai: .02 });
    m.khop('goc', null, [0, 0, 0]);
    const k1 = gop([sieu([0, .65, 0], [.78, .72, .54], 3.2), sieu([.48, .42, .12], [.45, .48, .42], 3), sieu([-.5, .36, -.08], [.48, .42, .4], 2.8), cau([.08, 1.32, -.04], [.52, .34, .36])], .08);
    m.mieng('goc', 'da', [k1, dat0], { o: .044, sai: .02 });
    m.mieng('goc', 'reu', [phu(k1, .018, (x, y, z) => 1.15 - y + .12 * sin(x * 7 + z * 5), .03)], { o: .032, sai: .018 });
    napThem(m);
    return m;
  },
  // 11. Tờ giấy báo tiền điện (Thu Tiền Điện)
  togiay() {
    const m = new Mo('dc_togiay', { mau: { giay: '#fbf0d4', do: '#cc3a2b', chu: '#42363a' }, o: .024, non: .003, bong: .35, sai: .012 });
    m.khop('goc', null, [0, 0, 0]);
    m.mieng('goc', 'giay', [hop([0, .42, 0], [.32, .42, .032], .015)], { o: .024, sai: .012 });
    m.mieng('goc', 'do', [hop([0, .7, .025], [.24, .055, .016], .008), cau([.14, .18, .028], [.08, .08, .016])], { o: .02, sai: .012 });
    m.mieng('goc', 'chu', [hop([-.03, .52, .024], [.2, .022, .012], .006), hop([-.05, .39, .024], [.18, .022, .012], .006)], { o: .018, sai: .012 });
    napThem(m);
    return m;
  },
  // 12. Cây sáo trúc (Tiếng Sáo)
  sao() {
    const m = new Mo('dc_sao', { mau: { tre: '#d8b468', dot: '#8f692b', lo: '#2e1d18', tua: '#d43c2c' }, o: .022, non: .003, bong: .48, sai: .01 });
    m.khop('goc', null, [0, 0, 0]);
    m.mieng('goc', 'tre', [que([-.65, .14, 0], [.65, .14, 0], .062, .058)], { o: .022, sai: .01 });
    for (const x of [-.32, .04, .38]) m.mieng('goc', 'dot', [vong([x, .14, 0], .063, .014, { xoay: [0, 0, 90] })], { o: .018, sai: .01 });
    for (const x of [-.18, -.06, .16, .28, .48]) m.mieng('goc', 'lo', [cau([x, .195, .02], .02)], { o: .014, sai: .008 });
    m.mieng('goc', 'tua', [day([[.62, .14, 0], [.68, .02, .03], [.72, -.12, .05]], [.024, .042, .022], { n: 3 })], { o: .02, sai: .01 });
    napThem(m);
    return m;
  },
  // 13. Cục than hồng (Ôm Than)
  than() {
    const m = new Mo('dc_than', { mau: { den: '#2e2226', hong: '#ff5218', vang: '#ffd44a' }, o: .026, non: .014, bong: .3, sai: .012 });
    m.khop('goc', null, [0, 0, 0]);
    const k0 = gop([sieu([0, .28, 0], [.32, .25, .28], 2.8), cau([.16, .24, .1], [.16, .15, .14]), cau([-.16, .22, -.08], [.17, .14, .16])], .06);
    m.mieng('goc', 'den', [k0, dat0], { o: .026, sai: .012 });
    m.mieng('goc', 'hong', [phu(k0, .012, (x, y, z) => .28 - y + .08 * sin(x * 16) * cos(z * 16), .02)], { o: .024, sang: .9, sai: .012 });
    m.mieng('goc', 'vang', [cau([0, .36, .08], [.08, .06, .07]), cau([-.1, .31, -.04], [.06, .05, .06])], { o: .02, sang: 1, sai: .01 });
    napThem(m);
    return m;
  },
};

for (const [k, f] of Object.entries(DAO_CU)) {
  if (!lam(k)) continue;
  await xuat(f(), LUOI_DIR);
}
