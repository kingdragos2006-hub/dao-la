// ===== Trầu Têm và hai nhánh: trau (quả cau quấn lá trầu), trau1 (Trầu Phượng, trầu têm cánh phượng), trau2 (Cụ Trầu, khăn mỏ quạ, răng đen, bê tráp trầu) =====
// Theo hình vẽ trau() trong gamenow/art2.js, art3.js: ô 200 đổi ra 3D bằng x = (X - 100) * S, y = (Yđất - Y) * S. Chạy: node models/trau.mjs [trau trau1 trau2]
import { Mo, xuat, cau, que, hop, tien, day, khoet, tuy, mtx } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, atan2, sqrt, floor, sign } = Math, D = PI / 180, LAM = process.argv.slice(2), lam = k => !LAM.length || LAM.includes(k);
const MAU = { la: '#66ab4e', la2: '#356f35', la3: '#a5cf74', la4: '#3f8439', cau: '#e9a13a', cau2: '#b56a1c', dai: '#c9a26a', dai2: '#8f6a3a', do: '#cf2f3a', do2: '#8e1f2b', voi: '#fff6e4', dinh: '#6b3d22', muc: '#2a1820', trang: '#ffffff', tinh: '#c8562a', ma: '#dd6a40', nau: '#5a1d1c', vienMat: '#3a1c1c',
  da: '#eca04a', khan: '#463a44', khan2: '#8a768f', khan3: '#85708a', may: '#a08f93', ao: '#4f9a45', ao2: '#2c622f', ao3: '#a9d67c', son: '#c8322b', son2: '#8e2320', vang: '#f0b42e', go: '#8a5a35', go2: '#6a4226', rang: '#2b2029', hong: '#7d1c22' };

// ---- đồ nghề nhỏ ----
const em = (a, b, v) => { v = min(1, max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); }, tron = (a, b, t) => a + (b - a) * t;
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); }, ra = (p, n, k) => p.map((v, i) => v + n[i] * k), tich = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, dayDeu = (n, a = 0, b = 1) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
const gop = (ds, k) => tuy((x, y, z) => { let d = 1e9; for (const p of ds) d = d > 1e8 ? p.d(x, y, z) : smin(d, p.d(x, y, z), p.k ?? k); return d; }, [0, 1, 2].map(i => min(...ds.map(p => p.lo[i])) - k * .3), [0, 1, 2].map(i => max(...ds.map(p => p.hi[i])) + k * .3));
const huong = (f, p) => { const e = .004; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.2) => { h = chuan(h); let t = xa; for (let i = 0; i < 140; i++) { const d = f.d(...o.map((v, j) => v + h[j] * t)); if (d < .0004) break; t -= d * .75; } const p = ra(o, h, t); return { p, n: huong(f, p) }; }; // đi từ ngoài vào theo hướng h, chạm mặt khối ở đâu
const xoayTheo = n => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, 0];
const giua = (P, t) => { const x = min(.99999, max(0, t)) * (P.length - 1), i = floor(x), a = P[i], b = P[i + 1]; return a.map((v, j) => v + (b[j] - v) * (x - i)); };

/* Mo có thêm mấy kiểu miếng dựng lưới thẳng (gọn hơn nướng khối), vẫn tính chỗ tối ở khe như miếng thường:
   tam: tấm đất theo hàm f(u, v); ong: con đất nửa tròn dán theo đường; vien: viên dẹt ấn lên mặt khối; bong(): khối chỉ để tính chỗ tối; xoaySau: nghiêng cả nhóm khớp sau khi nặn */
function dung(id, o = {}) {
  const m = new Mo(id, { mau: MAU, o: .036, k: .05, non: .006, bong: .32, sai: .0042, ...o }), VE = [], GIA = [], ten_ = (t, f) => { f.ten = t; return f; }; let nay = null;
  const ten = p => m.xuong_[p.kh].ten, boQua = (a, b) => b === 'nham' && a !== 'nham' || a === 'nham' && b === 'mat' || (m.roi || []).some(r => r.test(b) && !r.test(a));
  m.chung = (x, y, z) => { let d = 1e9; for (const q of [...m.mieng_, ...GIA]) { const bx = max(q.lo[0] - x, 0, x - q.hi[0]), by = max(q.lo[1] - y, 0, y - q.hi[1]), bz = max(q.lo[2] - z, 0, z - q.hi[2]), b = hypot(bx, by, bz); if (b >= d || b >= .5 || (nay && boQua(nay, q.ten || (q.ten = ten(q)))) || q.tru && q.tru === m.dangVe) continue; const v = q.d(x, y, z) + (q.them || 0); if (v < d) d = v; } return d; };
  m.bongGia = (khop, p, o = {}) => GIA.push({ ...p, ten: khop, ...o });
  const toi = (p, n) => { let oc = 0; for (const [h, w] of [[.025, 1], [.06, .8], [.12, .6], [.22, .42], [.36, .28]]) { const d = min(m.chung(...ra(p, n, h)), p[1] + n[1] * h + .01); oc += min(1, max(0, (h - d) / h)) * w; } return min(1, max(.12, 1 - oc / 3.1 * 1.25)); };
  const cho = (khop, mau, o) => { const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), k2 = o.khop2 ? m.ix(o.khop2) : kh; return (V, p, n, s) => { V.push([...p, ...n, ...c, s, o.bong ?? .3, o.sang || 0, kh, k2, o.khop2 ? min(1, max(0, o.tron(...p))) : 0, o.vet ?? 1]); }; };
  m.tam = (khop, mau, U, W, f, o = {}) => VE.push(ten_('tam ' + mau, (V, T) => { nay = khop; m.dangVe = o.nhom; const dat = cho(khop, mau, o), b0 = V.length, nu = U.length, e = .003, lat = o.lat || 1;
    for (const v of W) for (const u of U) { const p = f(u, v), d = (a, b) => a.map((t, i) => t - b[i]), u1 = o.kin ? u + e : min(U[nu - 1], u + e), u0 = o.kin ? u - e : max(U[0], u - e), v1 = min(W[W.length - 1], v + e), v0 = max(W[0], v - e); let n = chuan(tich(d(f(u1, v), f(u0, v)), d(f(u, v1), f(u, v0))).map(t => t * lat)); if (o.phap) n = o.phap(u, v, n); dat(V, p, n, max(typeof o.ao === 'function' ? o.ao(u, v) : o.ao || .12, toi(p, n) * (o.toi ? o.toi(u, v) : 1))); }
    const nk = o.kin ? nu : nu - 1; for (let j = 0; j < W.length - 1; j++) for (let i = 0; i < nk; i++) { const a = b0 + j * nu + i, b = b0 + j * nu + (i + 1) % nu, c = a + nu, g = b + nu; lat > 0 ? T.push(a, b, c, b, g, c) : T.push(a, c, b, b, c, g); } }));
  // P: [điểm, hướng mặt, nửa bề ngang]
  m.ong = (khop, mau, P, o = {}) => VE.push(ten_('ong ' + mau, (V, T) => { nay = khop; m.dangVe = o.nhom; const dat = cho(khop, mau, o), K = o.canh || 4, mo = (o.mo || 100) * D, b0 = V.length, L = P.length;
    P.forEach(([p, n, r], i) => { const a = P[o.kin && i === 0 ? L - 2 : max(0, i - 1)][0], b = P[o.kin && i === L - 1 ? 1 : min(L - 1, i + 1)][0], t = chuan(b.map((v, j) => v - a[j])), g = chuan(tich(t, n)), n1 = tich(g, t), dau = o.kin ? 0 : i === 0 ? -1 : i === L - 1 ? 1 : 0;
      for (let k = 0; k <= K; k++) { const w = -mo + 2 * mo * k / K, x = sin(w), y = cos(w), q = p.map((v, j) => v + (g[j] * x + n1[j] * y * (o.cao || 1)) * r), h = chuan([0, 1, 2].map(j => g[j] * x + n1[j] * y + t[j] * dau * .8)); dat(V, q, h, o.toi ? toi(q, h) * o.toi : max(o.ao || .3, toi(q, h)) * (mo > 2 ? 1 : .66 + .34 * max(0, y))); } });
    for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const a = b0 + i * (K + 1) + k, b = a + K + 1; T.push(a, a + 1, b, a + 1, b + 1, b); }
    if (!o.kin && !o.ho) for (const [i, dao] of [[0, 0], [L - 1, 1]]) for (let k = 1; k < K; k++) { const a = b0 + i * (K + 1); dao ? T.push(a, a + k, a + k + 1) : T.push(a, a + k + 1, a + k); } }));
  m.vien = (khop, mau, f, p, n, rx, ry, h, o = {}) => { const M = mtx(xoayTheo(n)), g0 = o.goc || 0, A = dayDeu(o.canh || 20).slice(0, -1), R = o.vong || [1.05, .97, .8, .45, .001];
    m.tam(khop, mau, A, [...R].reverse(), (u, q) => { const a = u * 2 * PI, q1 = min(q, 1), x0 = cos(a) * rx * q1, y0 = sin(a) * ry * q1, x = x0 * cos(g0) - y0 * sin(g0), y = x0 * sin(g0) + y0 * cos(g0), w = cham(f, p.map((v, j) => v + M[j * 3] * x + M[j * 3 + 1] * y), n, .5).p, nen = (o.nen || []).reduce((s, [dx, dy, a2, b2, h2]) => s + h2 * sqrt(max(0, 1 - ((x + dx) / a2) ** 2 - ((y + dy) / b2) ** 2)), 0); return ra(w, n, nen + (q > 1 ? -.02 : h * sqrt(max(0, 1 - q * q)))); },
      { kin: 1, lat: -1, vet: 0, ...o, phap: (u, q, k) => { if (q < .01) return n; if (q <= 1) return k; const a = u * 2 * PI + g0, x = cos(a), y = sin(a) * rx / ry; return chuan(n.map((v, j) => v * .5 + M[j * 3] * x + M[j * 3 + 1] * y)); } }); };
  // mảng đất dẹt trên mặt khối, giữa hai mép tren(x) và duoi(x), x từ a tới b
  m.mang = (khop, mau, f, a, b, tren_, duoi, h, o = {}) => m.tam(khop, mau, dayDeu(o.nu || 14, 0, 1), [-.12, 0, .12, .5, .88, 1, 1.12], (u, v) => { const x = tron(a, b, u), c = min(1, max(0, v)), y = tron(duoi(x), tren_(x), c), q = cham(f, [x, y, 0], [0, 0, 1]); return ra(q.p, q.n, v < 0 || v > 1 ? -.015 : h * (.35 + .65 * sin(PI * c) ** .5)); }, { vet: 0, phap: (u, v, k) => v < 0 ? [0, -.8, .6] : v > 1 ? [0, .8, .6] : k, ...o });
  const goiCu = m.goi.bind(m); m.goi = (V, T, dem) => { for (const f of VE) { const n = T.length; f(V, T); dem.push([nay + '/' + f.ten, (T.length - n) / 3]); } if (process.env.DEM) { const G = {}; for (const [k, n] of dem) { const t = typeof k === 'number' ? 'mieng ' + ten(m.mieng_[k]) + ' ' + m.mieng_[k].mau : k; G[t] = (G[t] || 0) + n; } console.log(Object.entries(G).sort((a, b) => b[1] - a[1]).map(x => x.join('=')).join('  ')); } nay = null; if (m.xoaySau) for (const v of V) { const r = m.xoaySau(m.xuong_[v[12]].ten, v); if (r) for (let i = 0; i < 6; i++) v[i] = r[i]; } return goiCu(V, T, dem); };
  m.xong = async () => { for (const p of m.mieng_) { const c = p.c; Object.defineProperty(p, 'c', { get() { nay = ten(p); return c; } }); } return xuat(m); };
  return m;
}
// ---- mắt ---- (sang giữ dưới .3: trên mức đó vật liệu đất coi là lửa và làm rung)
const khung = (f, x, y, bot = 1) => { const q = cham(f, [x, y, 0], [0, 0, 1]), n = chuan([q.n[0] * bot, q.n[1] * bot, q.n[2]]), M = mtx(xoayTheo(n)); return { p: q.p, n, M, dat: (u, v) => q.p.map((t, j) => t + M[j * 3] * u + M[j * 3 + 1] * v), len: (u, v, h) => ra(cham(f, q.p.map((t, j) => t + M[j * 3] * u + M[j * 3 + 1] * v), n, .5).p, n, h) }; };
const vom = (u, v, a, b, h) => h * sqrt(max(0, 1 - (u / a) ** 2 - (v / b) ** 2));
function matNham(m, k, f, da, rx, ry, h, vo = -.25) { // mí khép: vòm da che hết mắt, một nét cong
  m.vien('nham', da, f, k.p, k.n, rx, ry, h, { canh: 16, vong: [1.04, .95, .75, .4, .001], vet: 1, ao: .72 });
  m.ong('nham', 'muc', dayDeu(10, -1, 1).map(t => { const u = t * rx * .8, v = ry * (vo - .26 + .52 * t * t); return [k.len(u, v, vom(u, v, rx, ry, h) - .001), chuan(k.n.map((q, j) => q + k.M[j * 3] * u * 3 + k.M[j * 3 + 1] * v * 3)), .019 - abs(t) * .008]; }), { canh: 4, bong: .4, vet: 0 });
}
const conDat = (m, khop, mau, f, D2, r, o = {}) => { const P = dayDeu(o.n || 8).map(t => { const [x, y] = o.cong ? o.cong(t) : giua(D2, t), q = cham(f, [x, y, 0], [0, 0, o.sau ? -1 : 1]); return [ra(q.p, q.n, o.nhoi || 0), q.n, typeof r === 'function' ? r(t) : r * (1 - .45 * abs(2 * t - 1) ** 3)]; }); m.ong(khop, mau, P, { ao: .6, ...o }); };
const bac2 = (a, b, c) => t => a.map((v, i) => (1 - t) ** 2 * v + 2 * t * (1 - t) * b[i] + t * t * c[i]);

// ---- lá trầu ----
/* tấm lá đứng rời: f(u, v) là mặt giữa lá, day là nửa bề dày, mép tự vuốt mỏng về 0. mau mặt ngoài (phía pháp tuyến), mau2 mặt trong.
   gan: các đường gân [[u, v]...] nổi trên mặt ngoài; ganTrong: nổi trên mặt trong */
function toLa(m, khop, U, W, f, o = {}) {
  const L = o.lat || 1, T = o.day || .02, e = .004, uA = U[0], uB = U[U.length - 1], vA = W[0], vB = W[W.length - 1], mep = o.mep || (() => 1), nhom = o.nhom || khop + VE_SO++;
  const ph = (u, v, lan) => { const u1 = min(uB, u + e), u0 = max(uA, u - e), v1 = min(vB, v + e), v0 = max(vA, v - e), d = (a, b) => a.map((t, i) => t - b[i]), n = tich(d(f(u1, v), f(u0, v)), d(f(u, v1), f(u, v0))); return hypot(...n) < 1e-7 && !lan ? ph(u, v - (vB - vA) * .04, 1) : chuan(n.map(t => t * L)); };
  const vien = (u, v) => (o.hoU || (u > uA + 1e-6 && u < uB - 1e-6)) && (o.hoV0 || v > vA + 1e-6) && v < vB - 1e-6 ? 1 : 0, dy = (u, v) => T * vien(u, v) * mep(u, v);
  const c = { vet: 1, ao: .3, ...o, nhom };
  if (!o.rong) m.tam(khop, o.mau || 'la', U, W, (u, v) => ra(f(u, v), ph(u, v), dy(u, v)), { ...c, lat: L, phap: (u, v, n) => chuan(cong3(n, ph(u, v), .8)) });
  if (!o.rong) m.tam(khop, o.mau2 || 'la2', U, W, (u, v) => ra(f(u, v), ph(u, v), -dy(u, v)), { ...c, lat: -L, phap: (u, v, n) => chuan(cong3(n, ph(u, v), -.8)) });
  for (const [g, d, mau] of [[o.gan, 1, o.mauGan || 'la3'], [o.ganTrong, -1, o.mauGan2 || o.mauGan || 'la3']]) for (const [P, r] of g || []) m.ong(khop, mau, P.map(([u, v], i) => { const n = ph(u, v); return [ra(f(u, v), n, d * (T * mep(u, v) - .002)), n.map(t => t * d), typeof r === 'function' ? r(i / (P.length - 1)) : r * (1 - .6 * i / (P.length - 1))]; }), { canh: 3, cao: .9, ao: .55, vet: 0, nhom });
}
let VE_SO = 0; const cong3 = (a, b, k = 1) => a.map((v, i) => v + b[i] * k);
// hình trái tim của lá trầu: u ngang -1..1, v từ cuống 0 tới chót 1. Trả về [x, y] với y = 0 ở cuống, âm dần xuống chót
const tim = (W, L, bau = .16) => (u, v) => { const w = v < .2 ? .9 + .1 * sin(PI / 2 * v / .2) : max(0, cos(PI / 2 * ((v - .2) / .8) ** 1.35)) ** .85; return [u * W * w, -L * v + bau * (1 - v) ** 3 * sin(PI * min(1, abs(u) * .97)) ** .7]; };
// gân lá trầu: sống giữa, rồi từng cặp gân cong cùng toả ra từ cuống
const ganTim = (r, o = {}) => { const G = [[dayDeu(o.n || 8, .02, .95).map(t => [0, t]), r]]; for (const [ue, ve, k] of o.cap || [[.8, .13, .8], [.86, .42, .85], [.74, .72, .8]]) for (const s of [1, -1]) G.push([dayDeu(o.n || 9).map(t => [s * ue * sin(t * PI / 2) ** 1.15, .03 + (ve - .03) * t ** (ve < .2 ? 1 : 1.25)]), r * k]); return G; };
/* lá trầu dán ôm mặt khối f: az hướng giữa lá (độ), R bán kính đổi bề ngang ra góc, y0 cao độ cuống, day bề dày nổi lên, h2 hàm trái tim */
function laDan(m, khop, f, o) {
  const H = o.hinh, h = o.day || .03, P = (u, v, k) => { const [x, y] = H(u, v), a = o.az * D + x / o.R, q = cham(f, [0, o.y0 + y, o.z0 || 0], [sin(a), o.ngoc || 0, cos(a)], o.xa || 1.2); return [ra(q.p, q.n, k), q.n]; }, kep1 = (v, a, b) => min(b, max(a, v));
  const U = o.U || [-1.1, -1, -.92, -.75, -.52, -.26, 0, .26, .52, .75, .92, 1, 1.1], W = o.W || [-.1, 0, .06, .2, .36, .54, .72, .88, 1, 1.1], nhom = khop + VE_SO++;
  const ngoai = (u, v) => u < -1 || u > 1 || v < 0 || v > 1, nho = (u, v) => .7 + .3 * min(1, (1 - abs(u)) * 5) * min(1, v * 8 + .1);
  m.tam(khop, o.mau || 'la', U, W, (u, v) => { const u1 = kep1(u, -1, 1), v1 = kep1(v, 0, 1); return P(u1, v1, ngoai(u, v) ? -.015 : h * nho(u1, v1) + (o.gon ? o.gon(u1, v1) : 0))[0]; }, { lat: -1, vet: 1, ao: .3, nhom, phap: (u, v, n) => { if (!ngoai(u, v) && v < 1 && abs(u) < 1) return n; const u1 = kep1(u, -1, 1), v1 = kep1(v, 0, 1), [p, q] = P(u1, v1, 0), p2 = P(u1 * .9, v1 + (v1 < .1 ? .1 : v1 > .9 ? -.1 : 0), 0)[0], t = chuan(p.map((c, i) => c - p2[i])), k = ngoai(u, v) ? 1.6 : .5; return chuan(q.map((c, i) => c + t[i] * k)); } });
  for (const [G, r] of o.gan || []) m.ong(khop, o.mauGan || 'la3', G.map(([u, v], i) => { const [p, n] = P(u, v, h * nho(u, v) - .003 + (o.gon ? o.gon(u, v) : 0)); return [p, n, r * (1 - .55 * i / (G.length - 1))]; }), { canh: 3, cao: .85, ao: .55, vet: 0, nhom });
}
// mắt tròn đen láy: con mắt, vệt màu phía dưới, đốm sáng
function matTron(m, k, f, RX, RY, H, tinh) {
  m.vien('mat', 'muc', f, k.p, k.n, RX, RY, H, { canh: 24, bong: .95 });
  m.vien('mat', tinh, f, k.dat(0, -RY * .46), k.n, RX * .6, RY * .36, .008, { canh: 16, vong: [1.04, .9, .5, .001], bong: .8, sang: .12, nen: [[0, -RY * .46, RX, RY, H]] });
  m.vien('mat', 'trang', f, k.dat(-RX * .3, RY * .37), k.n, RX * .35, RY * .32, .008, { canh: 14, vong: [1.04, .9, .001], bong: .9, sang: .28, nen: [[-RX * .3, RY * .37, RX, RY, H]] });
}
// ngửa cả đầu ra sau do_ độ quanh điểm tam cho máy quay trên cao thấy mặt. Gọi trước khi khai khớp trong đầu, trả về hàm đổi điểm
function nguaDau(m, NHOM, tam, do_) { const c = cos(-do_ * D), s = sin(-do_ * D), H = ([x, y, z]) => [x, y * c - z * s, y * s + z * c], P = p => cong3(H(cong3(p, tam, -1)), tam, 1).map(v => +v.toFixed(4)); m.xoaySau = (t, v) => NHOM.includes(t) ? [...P(v), ...H(v.slice(3, 6))] : null; return P; }
// mắt xếch: lòng trắng, con ngươi nâu đỏ, mí trên sụp chéo xech độ về phía sống mũi
function matXech(m, k0, f, { r, h, da, mi, xech, nx, ny }) {
  const nen = [0, 0, r, r, h]; m.vien('mat', 'vienMat', f, k0.p, k0.n, r * 1.14, r * 1.14, .016, { canh: 18, vong: [1.04, .95, .8] }); m.vien('mat', 'voi', f, k0.p, k0.n, r, r, h, { canh: 18, vong: [1.04, .95, .7, .001], bong: .8, sang: .06 });
  const px = nx * r, py = ny * r, pr = r * .56; m.vien('mat', 'nau', f, k0.dat(px, py), k0.n, pr, pr, .008, { canh: 16, vong: [1.04, .95, .7, .001], bong: .95, nen: [[px, py, r * 1.02, r * 1.02, h]] }); const gx = px - pr * .34, gy = py + pr * .02; m.vien('mat', 'trang', f, k0.dat(gx, gy), k0.n, pr * .3, pr * .32, .009, { canh: 10, vong: [1.04, .9, .001], bong: .9, sang: .28, nen: [[gx, gy, r * 1.02, r * 1.02, h], [gx - px, gy - py, pr, pr, .008]] });
  const c = cos(xech * D), s = sin(xech * D), len = (x, y, d) => k0.len(x * c - y * s, x * s + y * c, d), huongM = (x, y) => [0, 1, 2].map(j => k0.M[j * 3] * (x * c - y * s) + k0.M[j * 3 + 1] * (x * s + y * c)), B = r * 1.12, H = h + .024, yl = mi * r, a0 = asin(yl / B);
  m.tam('mat', da, dayDeu(12, a0, PI - a0), [-.3, 0, .15, .45, .8, 1, 1.1], (a, v) => { const x = cos(a) * B, q = min(1, max(0, v)), y = tron(yl, sin(a) * B, q); return len(x * .999, y, v < 0 ? .004 : v > 1 ? -.02 : vom(x, y, B * 1.001, B * 1.001, H)); }, { lat: -1, vet: 1, ao: .55, phap: (a, v, n) => v < 0 || v > 1 ? chuan(cong3(huongM(v > 1 ? cos(a) : 0, v > 1 ? sin(a) : -1), k0.n, .5)) : n });
  m.ong('mat', 'vienMat', dayDeu(8, -1, 1).map(t => { const x = t * B * .99, y = yl - .004; return [len(x, y, vom(x, y, B, B, H) - .004), chuan(cong3(k0.n, huongM(0, -1), .5)), .015 - .005 * abs(t)]; }), { canh: 4, bong: .5, vet: 0, ao: .8 });
}

// ============ dáng gốc: Trầu Têm ============
if (lam('trau')) {
  const m = dung('trau'), C = [0, .93, 0], MY = .885;
  const P = nguaDau(m, ['dau', 'mat', 'nham', 'moi', 'cuong'], [0, .62, 0], 5);
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .26, 0]).khop('dau', 'than', [0, .62, 0]).khop('mat', 'dau', P([0, MY, .4])).khop('nham', 'dau', P([0, MY, .4])).khop('moi', 'dau', P([0, .7, .36])).khop('cuong', 'dau', P([0, 1.45, 0]));
  m.khop('la', 'than', [0, .62, -.3]).khop('duoi', 'la', [0, .4, -.42]).khop('tayT', 'than', [.24, .5, .1]).khop('tayP', 'than', [-.24, .5, .1]).khop('chanT', 'goc', [.15, .2, .02]).khop('chanP', 'goc', [-.15, .2, .02]); m.roi = [/^(tay|la|duoi)/];
  // ---- đầu: quả cau, tai cau nâu ba cánh ngoài đè ba cánh trong, cuống ----
  const qua = gop([cau(C, [.425, .425, .41]), cau([0, .8, 0], [.36, .28, .35])], .12);
  m.mieng('dau', 'cau', [qua], { o: .04, sai: .0032, non: .005, bong: .5 });
  const canhTai = (a0, y0, tha, dy, sau) => tuy((x, y, z) => { const a = atan2(x, z) - a0 * D, c = abs(cos(1.5 * a)), r = hypot(x, z); return smax(qua.d(x, y, z) - dy * (.6 + .4 * c ** .5), (y0 - tha * sqrt(c * c * .85 + .02) - y) * .85, .03); }, [-.5, .85, -.5], [.5, 1.45, .5]);
  m.mieng('dau', 'dai2', [canhTai(60, 1.23, .15, .036)], { o: .03, sai: .0035, non: .003 });
  m.mieng('dau', 'dai', [canhTai(0, 1.31, .2, .066), que([0, 1.33, 0], [0, 1.47, 0], .13, .072), ...[60, 180, 300].map(g => khoet(day([[0, 1.42, .19], [0, 1.36, .31], [0, 1.27, .42], [0, 1.16, .5]].map(([, y, z]) => [sin(g * D) * z, y, cos(g * D) * z]), [.004, .014, .024, .03], { k: .05, n: 3 })))], { o: .028, k: .09, sai: .0032, non: .003 });
  m.mieng('cuong', 'dai2', [day([[0, 1.42, 0], [.004, 1.55, -.005], [.022, 1.67, -.015]], [.058, .05, .056], { n: 3 })], { o: .026, sai: .003 });
  // ---- thân: miếng trầu cuốn tổ sâu, mép lá chồng chéo trước ngực ----
  const r0 = y => .222 + .115 * em(.12, .64, y), mepL = y => (-28 + (y - .14) * 150) * D, cuon = tuy((x, y, z) => smax((hypot(x, z) - r0(y) - .022) * .85, max(.13 - y, y - .66), .05), [-.42, .1, -.42], [.42, .7, .42]);
  m.mieng('than', 'la3', [cuon], { o: .03, k: .02, sai: .003, non: .004 });
  m.tam('than', 'la3', [-.02, 0, .04, .2, .45, .7, 1], [-.08, 0, .15, .4, .65, .9, 1, 1.06], (u, v) => { const u1 = max(0, u), v1 = min(1, max(0, v)), y = tron(.15, .645, v1), a = mepL(y) + u1 * 1.75, q = cham(cuon, [0, y, 0], [sin(a), 0, cos(a)], .7); return ra(q.p, [sin(a), 0, cos(a)], u < 0 || v !== v1 ? -.02 : .042 * (1 - u1) ** .8 - .004 * u1); }, { lat: 1, ao: .4, phap: (u, v, n) => { const a = mepL(tron(.15, .645, min(1, max(0, v)))) + max(0, u) * 1.75; return u <= 0 ? chuan([sin(a) * .7 - cos(a), .25, cos(a) * .7 + sin(a)]) : v < 0 || v > 1 ? [sin(a) * .5, sign(v - .5), cos(a) * .5] : n; } });
  for (let i = 0; i < 7; i++) { const a0 = (18 + i * 50) * D, G = [[], []]; let phia = -1; for (const t of dayDeu(8)) { const y = .6 - .42 * t, a = a0 + t * 1.05, q = cham(cuon, [0, y, 0], [sin(a), 0, cos(a)], .6); let k = (a - mepL(y)) / 1.75; k -= floor(k * 1.75 / 2 / PI) * 2 * PI / 1.75; const tren_ = k < 1 ? 1 : 0; if (phia >= 0 && phia !== tren_ && G[phia].length < 3) G[phia] = []; phia = tren_; G[tren_].push([ra(q.p, q.n, tren_ ? .042 * (1 - k) ** .8 - .002 : -.002), chuan([sin(a), .1, cos(a)]), .017 * sin(PI * (.08 + .88 * t)) ** .6]); } for (const g of G) if (g.length > 2) m.ong('than', 'la', g, { canh: 3, ao: .55, vet: 0 }); }
  // nụ đinh hương cài ngang giữ mép lá
  { const A = [-.125, .3, .285], B = [.13, .44, .322]; m.mieng('than', 'dinh', [que(A, B, .021, .028), cau(cong3(B, [.02, .012, .005], 1), .046), ...[0, 1, 2, 3].map(i => { const g = i * PI / 2 + .5, u = chuan([-.5, .86, 0]), w = [0, 0, 1]; const e = u.map((v, j) => v * cos(g) + w[j] * sin(g)); return que(cong3(B, e, .03), cong3(cong3(B, e, .07), [.04, .023, .01], 1), .02, .009); })], { o: .017, k: .015, sai: .002, non: .002 }); }
  // ---- áo lá: lá trầu lớn khoác sau lưng, hai thuỳ tròn ló hai bên đầu, chót cong ra sau ----
  { const H = tim(.86, 1.13, .22), y0 = 1.13, f = (u, v) => { const [x, y] = H(u, v), a = x / .66, yy = y0 + y, k = em(.35, 0, yy), lv = .035 * sin(u * 5 + v * 4) * abs(u), R = .57 + .06 * em(.8, 1.3, yy) - .07 * k + lv + .05 * em(.75, 1, abs(u)); return [sin(a) * R * 1.03, yy + .02 * sin(u * 7) * abs(u) + .06 * k * k, .1 - cos(a) * R * (.98 - .14 * em(.6, .2, yy)) - .16 * em(.72, 1, v) ** 1.5]; };
    toLa(m, 'la', [-1, -.95, -.84, -.7, -.52, -.34, -.16, 0, .16, .34, .52, .7, .84, .95, 1], [0, .04, .11, .2, .31, .43, .55, .67, .78, .88, .95, 1], f, { lat: 1, day: .024, gan: ganTim(.026), ganTrong: ganTim(.03), mau: 'la', mau2: 'la2', mauGan2: 'la4', khop2: 'duoi', tron: (x, y) => em(.5, .15, y) });
    m.mieng('la', 'la', [day([[0, 1.1, -.46], [0, 1.2, -.56], [.02, 1.33, -.63]], [.034, .03, .036], { n: 3 })], { o: .026, sai: .003 }); }
  // ---- tay: hai mép lá cuộn cong lên ----
  for (const [t, s] of [['T', 1], ['P', -1]]) {
    m.mieng('tay' + t, 'la', [day([[.2, .5, .1], [.34, .47, .18], [.46, .53, .24], [.51, .65, .26]].map(([x, y, z]) => [x * s, y, z]), [.08, .074, .07, .064], { n: 4 }), cau([.515 * s, .665, .262], [.082, .085, .078])], { o: .027, k: .04, sai: .0028 });
    m.mieng('chan' + t, 'dai2', [que([.15 * s, .22, .0], [.16 * s, .1, .02], .085, .09), cau([.165 * s, .075, .085], [.125, .095, .17]), khoet(hop([.16 * s, -.2, 0], [.5, .2, .6], .01))], { o: .03, k: .05, sai: .0035 });
  }
  // ---- mặt ----
  for (const s of [1, -1]) {
    const k = khung(qua, s * .165, MY, .75); matTron(m, k, qua, .105, .12, .038, 'tinh'); matNham(m, k, qua, 'cau', .122, .118, .064);
    const q = khung(qua, s * .285, .765, 1); m.vien('dau', 'ma', qua, q.p, q.n, .066, .045, .011, { canh: 16, vet: 1, ao: .6 });
  }
  { const A = .095, tr = x => .755 + .026 * sin(PI * min(1, abs(x) / A)) ** .8, du = x => .755 - .1 * sqrt(max(0, 1 - (x / (A * 1.03)) ** 2)); m.mang('moi', 'do', qua, -A, A, tr, du, .034, { nu: 14, bong: .75 }); conDat(m, 'moi', 'do2', qua, null, .008, { cong: t => { const x = tron(-.088, .088, t); return [x, .727 - .016 * cos(x / .088 * PI / 2) + .008 * cos(x / .03) * em(.06, 0, abs(x))]; }, n: 8, canh: 3, vet: 0, nhoi: .031 }); }
  m.diem = { cao: 1.7, tam: [0, .7, 0], mieng: P([0, .72, .45]), tay: [.52, .66, .3], beo: .5 };
  await m.xong();
}

// ============ nhánh 1: Trầu Phượng, trầu têm cánh phượng ============
if (lam('trau1')) {
  const m = dung('trau1'), C = [0, 1.29, .06], MY = 1.27, VAI = [.2, .93, -.02], NH = chuan([0, .74, .67]);
  const P = nguaDau(m, ['dau', 'mat', 'nham', 'ham', 'mao', 'hoa'], [0, 1.04, 0], 10);
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .52, 0]).khop('dau', 'than', [0, 1.04, .02]).khop('mat', 'dau', P([0, MY, .36])).khop('nham', 'dau', P([0, MY, .36])).khop('ham', 'dau', P([0, 1.14, .33])).khop('mao', 'dau', P([0, 1.55, 0])).khop('hoa', 'dau', P([0, 1.5, .16]));
  for (const [t, s] of [['T', 1], ['P', -1]]) m.khop('tay' + t, 'than', [VAI[0] * s, VAI[1], VAI[2]]).khop('canh' + t, 'tay' + t, [VAI[0] * s, VAI[1], VAI[2]]);
  m.khop('chanT', 'goc', [.13, .5, .02]).khop('chanP', 'goc', [-.13, .5, .02]).khop('duoi', 'than', [0, .56, -.16]); m.roi = [/^(tay|canh)/, /^(chan|duoi)/];
  // ---- mình: miếng cau bầu thon xuống chót, vệt vôi trắng hình sóng trước bụng ----
  const minh = gop([cau([0, .82, 0], [.315, .33, .295]), que([0, .7, 0], [0, .47, 0], .2, .085)], .14), dau = gop([cau(C, [.322, .295, .312]), cau([0, 1.39, .03], [.22, .2, .22])], .1);
  m.mieng('than', 'cau', [minh], { o: .04, sai: .0052, non: .005, bong: .45 });
  for (const [y0, b, A] of [[.79, .034, 1.35], [.67, .03, 1.2]]) m.ong('than', 'voi', dayDeu(22, -A, A).map(a => { const q = cham(minh, [0, y0 + b * cos(a / A * PI * 4), 0], [sin(a), 0, cos(a)], .8); return [ra(q.p, q.n, -.002), q.n, .024 * (1 - .5 * abs(a / A) ** 4)]; }), { canh: 3, ao: .6, vet: 0 });
  // lá trầu gập úp sau lưng, chót lá vểnh thành phao câu
  { const H = tim(.62, .66, .12), y0 = 1.02, f = (u, v) => { const [x, y] = H(u, v), a = x / .4, yy = y0 + y, q = cham(minh, [0, max(.5, min(1.05, yy)), 0], [sin(a), 0, -cos(a)], .8).p, h = .035 + .02 * abs(u) ** 3; return [q[0] + sin(a) * h, yy, q[2] - cos(a) * h - .13 * em(.55, 1, v) ** 1.5]; };
    toLa(m, 'than', [-1, -.93, -.75, -.5, -.25, 0, .25, .5, .75, .93, 1], [0, .06, .16, .3, .45, .6, .75, .87, .95, 1], f, { lat: 1, day: .021, gan: ganTim(.021), mau: 'la', mau2: 'la2' }); }
  // ---- cánh: ba lớp lá trầu gập, gân toả từ cuống ra từng răng cắt ----
  const PX = .0092, X = x => (100 - x) * .00855, Y = y => (200 - y) * PX;
  const LOP = [
    { k: 'tay', g: [[84, 96], [84, 124]], up: [58, 38], dn: [62, 116], r: [[9, 19], [3, 35], [4, 52], [9, 68], [16, 82], [26, 95], [38, 106], [53, 116]], z: 0, day: .021, mau: 'la4', mau2: 'la4', gan: 'la3', gan2: 'la3', rg: .016, tu: .42, goc: 'la' },
    { k: 'canh', g: [[87, 98], [87, 119]], up: [66, 58], dn: [72, 114], r: [[35, 45], [30, 60], [34, 75], [42, 88], [53, 100], [66, 109]], z: .055, day: .02, mau: 'la', mau2: 'la', gan: 'la3', gan2: 'la3', rg: .015, tu: .3, goc: 'la3' },
    { k: 'canh', g: [[90, 100], [90, 116]], up: [78, 76], dn: [82, 112], r: [[59, 69], [54, 83], [61, 95], [71, 105], [80, 111]], z: .105, day: .019, mau: 'la3', mau2: 'la3', gan: 'la', gan2: 'la', rg: .012, tu: .15, goc: 'la3' }];
  for (const [t, s] of [['T', 1], ['P', -1]]) for (const L of LOP) {
    const N = L.r.length - 1, diem = (u, v) => { // u: 0 sống lá trên .. N mép dưới, v: 0 gốc .. 1 mép răng
      const i = min(N - 1, floor(u)), g = u - i, a = L.r[i], b = L.r[i + 1], h = u / N, A = [tron(L.g[0][0], L.g[1][0], h), tron(L.g[0][1], L.g[1][1], h)], cat = g < 1e-6 || g > 1 - 1e-6 ? 0 : .17 * min(1, g / .16) * (1 - g) ** .8, w = v * (1 - cat * v ** 4), B = [tron(a[0], b[0], g), tron(a[1], b[1], g)], M = [tron((A[0] + B[0]) / 2, tron(L.up[0], L.dn[0], h), (2 * h - 1) ** 2), tron((A[1] + B[1]) / 2, tron(L.up[1], L.dn[1], h), (2 * h - 1) ** 2)];
      const x = X((1 - w) ** 2 * A[0] + 2 * w * (1 - w) * M[0] + w * w * B[0]), y = Y((1 - w) ** 2 * A[1] + 2 * w * (1 - w) * M[1] + w * w * B[1]), gap = .014 * cos(2 * PI * u) * em(.05, .6, w) + .05 * em(.8, 0, u) * em(.1, .6, w) * (1 - em(.8, 1, w));
      return [x * s, y, L.z - .02 - .3 * (x - .15) + .26 * (x - .15) ** 2 + gap - .1 * (1.2 - y) * em(.1, .7, w)]; };
    const U = []; for (let i = 0; i < N; i++) U.push(i, i + .16, i + .6); U.push(N); const q = [0, .05, ...U.slice(1, -1), N - .05, N];
    const gan = tu => Array.from({ length: N - 1 }, (_, i) => [dayDeu(tu > .2 ? 3 : 4, tu, .92).map(v => [i + 1, v]), t => L.rg * (1.1 - .6 * (tu + (1 - tu) * t))]), song = [[dayDeu(6, 0, .96).map(v => [.07, v]), t => L.day * 2 * (1 - .62 * t)]];
    toLa(m, L.k + t, q, [0, .2, .45, .7, .88, .97, 1], diem, { lat: s, hoV0: 1, day: L.day, mau: L.mau, mau2: L.mau2, mauGan: L.gan, mauGan2: L.gan2, gan: gan(L.tu), ganTrong: L.k === 'tay' ? gan(.1) : [] });
    toLa(m, L.k + t, [0, .1], [0, 1], diem, { lat: s, day: L.day, rong: 1, mauGan: L.goc, mauGan2: L.goc, gan: song, ganTrong: L.k === 'tay' ? song : [] }); // sống lá gập: mép trên cuộn tròn
  }
  for (const [t, s] of [['T', 1], ['P', -1]]) m.mieng('tay' + t, 'la', [cau([.25 * s, .95, -.0], [.115, .15, .12])], { o: .038, sai: .006 });
  // ---- ba dải lá xoắn: hai dải làm chân, một dải làm đuôi ----
  for (const [khop, s, tam, truc, R, goc0, chieu, P0] of [
    ['chanT', 1, [.37, .13, .15], [.93, 0, .36], .135, 58, -1, [[.04, .53, .02], [.14, .51, .06], [.25, .45, .1], [.35, .355, .14]]],
    ['chanP', -1, [-.37, .13, .15], [-.93, 0, .36], .135, 58, -1, [[-.04, .53, .02], [-.14, .51, .06], [-.25, .45, .1], [-.35, .355, .14]]],
    ['duoi', 0, [0, .165, -.58], [0, 0, -1], .17, 58, -1, [[0, .56, -.08], [0, .56, -.27], [0, .52, -.43], [0, .44, -.57]]]]) {
    const LT = 1, n = chuan(tich(truc, [0, 1, 0])), a0 = goc0 * D, Q = dayDeu(6).slice(0, -1).map(t => giua(P0, t)), vg = khop === 'duoi' ? 1.6 : 1.5, N1 = Math.ceil(vg * 12); for (let i = 0; i <= N1; i++) { const t = i / N1, a = a0 + chieu * t * vg * 2 * PI, r = R * (1 - .8 * t); Q.push(cong3(cong3(tam, truc, cos(a) * r), [0, 1, 0], sin(a) * r)); }
    for (let k = 0; k < 2; k++) { const c0 = Q.map(v => v.slice()); for (let i = 1; i < 9; i++) Q[i] = c0[i].map((v, j) => (c0[i - 1][j] + 2 * v + c0[i + 1][j]) / 4); }
    const Z = Q.length - 1, f = (u, v) => { const p = giua(Q, v / Z), h = v / Z, w = tron(.05, .072, em(0, .25, h)) * (khop === 'duoi' ? 1.15 : 1); return cong3(p, n, u * w); };
    toLa(m, khop, [-1, -.78, .78, 1], dayDeu(Z).map(t => t * Z), f, { hoV0: 1, day: .024, lat: LT, mau: 'la4', mau2: 'la2', gan: [[dayDeu(6).map(t => [0, .5 + t * 9]), .013]] });
    // mặt cuộn lá nhạt màu lót giữa các vòng
    m.mieng(khop, 'la3', [tien(tam, [[0, -.045], [R - .042, -.045], [R - .042, .045], [0, .045]], .012, { xoay: [90, atan2(n[0], n[2]) / D, 0] })], { o: .03, sai: .003, non: .002 });
  }
  // ---- đầu, mào lá, bông hồng tỉa ----
  m.mieng('dau', 'cau', [dau], { o: .04, sai: .005, non: .004, bong: .5 });
  for (const [az, e0, e1, L, w, mau, mau2] of [[90, 58, 30, .33, .085, 'la', 'la2'], [-90, 58, 30, .33, .085, 'la', 'la2'], [180, 88, 62, .4, .092, 'la3', 'la'], ]) {
    const S = [cos(az * D), 0, -sin(az * D)], Hh = [sin(az * D), 0, cos(az * D)], B = [Hh[0] * .1, 1.55, Hh[2] * .1 - .02], f = (u, v) => { const e = tron(e0, e1, v) * D, r = L * v, b = w * sin(PI * (.08 + .92 * v) ** .72) ** .8; return [0, 1, 2].map(j => B[j] + Hh[j] * r * cos(e) + (j === 1 ? r * sin(e) : 0) + S[j] * u * b + [-Hh[0] * sin(e), cos(e), -Hh[2] * sin(e)][j] * .35 * abs(u) * b); };
    toLa(m, 'mao', [-1, -.85, 0, .85, 1], dayDeu(7), f, { lat: -1, hoV0: 1, day: .02, mau, mau2, mauGan: mau === 'la3' ? 'la' : 'la3', gan: [[dayDeu(4, .05, .85).map(v => [0, v]), .014]], ganTrong: [[dayDeu(4, .05, .85).map(v => [0, v]), .014]] });
  }
  // lá trầu trùm sau gáy
  { const H = tim(.42, .5, .07), f = (u, v) => { const [x, y] = H(u, v), a = x / .34, yy = 1.5 + y, q = cham(dau, [0, min(1.5, max(1.08, yy)), .03], [sin(a), 0, -cos(a)], .8).p, h = .03; return [q[0] + sin(a) * h, yy, q[2] - cos(a) * h - .09 * em(.6, 1, v)]; }; toLa(m, 'mao', [-1, -.9, -.6, -.3, 0, .3, .6, .9, 1], [0, .08, .22, .4, .58, .76, .9, 1], f, { lat: 1, day: .02, gan: ganTim(.016, { cap: [[.8, .2, .8], [.76, .6, .8]] }), mau: 'la', mau2: 'la2' }); }
  { const n = NH, HOA = ra(cham(dau, C, NH, .9).p, NH, .035), M = mtx(xoayTheo(n)), Q = (a, b, c) => HOA.map((v, j) => v + M[j * 3] * a + M[j * 3 + 1] * b + M[j * 3 + 2] * c - n[j] * .04), canhHoa = (g, r, a, b, c, cao, ng) => { const mm = mtx([0, 0, 0]); return cau(Q(cos(g) * r, sin(g) * r, cao), [a, b, c], { xoay: xoayTheo(chuan(n.map((v, j) => v + (M[j * 3] * cos(g) + M[j * 3 + 1] * sin(g)) * ng))) }); };
    m.mieng('hoa', 'do', [canhHoa(PI - .12, .155, .135, .1, .055, -.02, .5), canhHoa(.12, .155, .135, .1, .055, -.02, .5), canhHoa(PI / 2 + .55, .13, .1, .09, .05, -.03, .5), canhHoa(PI / 2 - .55, .13, .1, .09, .05, -.03, .5), canhHoa(-PI / 2, .09, .09, .07, .05, -.01, .4)], { o: .032, k: .012, sai: .005, non: .004, bong: .5 });
    m.mieng('hoa', 'do', [canhHoa(0, 0, .098, .098, .075, .035, 0)], { o: .03, sai: .004, bong: .5 }); m.ong('hoa', 'do2', dayDeu(15).map(t => { const a = t * 1.7 * 2 * PI + .6, r = .008 + .07 * t; return [Q(cos(a) * r, sin(a) * r, .035 + .075 * sqrt(max(0, 1 - (r / .098) ** 2)) - .001), chuan(cong3(n, [0, 1, 2].map(j => M[j * 3] * cos(a) + M[j * 3 + 1] * sin(a)), r * 6)), .011]; }), { canh: 3, vet: 0, ao: .5 }); }
  // ---- mắt sắc, mỏ đỏ ----
  for (const s of [1, -1]) { const k = khung(dau, s * .148, MY, .8); matXech(m, k, dau, { r: .1, h: .03, da: 'cau', mi: .34, xech: 17 * s, nx: -.12 * s, ny: -.12 }); matNham(m, k, dau, 'cau', .118, .112, .062);
    conDat(m, 'dau', 'cau2', dau, null, .016, { cong: t => [s * tron(.245, .3, t), tron(1.31, 1.36, t)], n: 3, canh: 3, vet: 0 }); }
  m.mieng('dau', 'do', [day([[0, 1.195, .3], [0, 1.18, .385], [0, 1.135, .435], [0, 1.08, .435]], [.082, .068, .045, .014], { n: 4 })], { o: .024, sai: .0028, non: .002, bong: .6 });
  m.mieng('ham', 'do2', [day([[0, 1.115, .32], [0, 1.092, .37], [0, 1.085, .4]], [.05, .036, .014], { n: 3 })], { o: .026, sai: .004, non: 0, bong: .5 });
  m.diem = { cao: 1.86, tam: [0, .85, 0], mieng: P([0, 1.12, .5]), tay: [.62, 1.1, .05], beo: .55 };
  await m.xong();
}

// ============ nhánh 2: Cụ Trầu ============
if (lam('trau2')) {
  const m = dung('trau2', { o: .038 }), C = [0, 1.19, -.02], MY = .985, VAI = [.47, .74, .08], CO = [0, .72, .02], NG = 7;
  const P = nguaDau(m, ['dau', 'mat', 'nham', 'ham', 'khan'], CO, NG);
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .3, 0]).khop('dau', 'than', CO).khop('mat', 'dau', P([0, MY, .45])).khop('nham', 'dau', P([0, MY, .45])).khop('ham', 'dau', P([0, .8, .4])).khop('khan', 'dau', P([0, .9, -.56]));
  m.khop('tayT', 'than', VAI).khop('tayP', 'than', [-VAI[0], VAI[1], VAI[2]]).khop('gay', 'tayT', [.7, .7, .34]).khop('gio', 'tayP', [-.47, .42, .5]).khop('chanT', 'goc', [.2, .14, .06]).khop('chanP', 'goc', [-.2, .14, .06]); m.roi = [/^(tay|gay|gio)/];
  // ---- mình: áo xanh, hai lá trầu lớn ốp trước ốp sau, gân lá là đường may ----
  const minh = gop([cau([0, .46, 0], [.63, .4, .51]), cau([0, .74, -.02], [.46, .24, .37])], .2);
  m.mieng('than', 'ao2', [tuy((x, y, z) => minh.d(x, y, z) + .014, minh.lo, minh.hi), khoet(hop([0, -.13, 0], [1, .2, 1], .01))], { o: .05, sai: .007 });
  for (const [az, y0, W, L] of [[0, .82, .8, .74], [180, .84, .84, .77]]) laDan(m, 'than', minh, { hinh: tim(W, L, .05), az, R: .56, y0, day: .034, mau: 'ao', mauGan: 'ao3', gan: ganTim(.021, { n: 8, cap: [[.84, .22, .85], [.86, .5, .9], [.72, .76, .85]] }) });
  // ---- khăn mỏ quạ: khối đầu có vành khăn vấn bên trong, vải phủ xuống vai, sau lưng thả một góc tam giác ----
  const so = gop([cau(C, [.6, .575, .55]), Object.assign(day(dayDeu(20).map(t => { const a = t * 2 * PI; return [sin(a) * .5, 1.36 + .06 * cos(a), -.02 + cos(a) * .45]; }), .13, { thang: 1 }), { k: .12 }), minh], .16);
  // đường viền ô mặt: chóp nhọn trên trán như mỏ quạ, phình ở má, khép về cằm
  const VM = [[1.52, 0], [1.4, .13], [1.27, .27], [1.12, .395], [1.0, .425], [.88, .41], [.76, .345], [.66, .27], [.56, .21], [.4, .15]], mo = y => { if (y >= VM[0][0]) return -(y - VM[0][0]); for (let i = 0; i < VM.length - 1; i++) if (y >= VM[i + 1][0]) return tron(VM[i][1], VM[i + 1][1], (VM[i][0] - y) / (VM[i][0] - VM[i + 1][0])); return .15; };
  const gau = a => { a = abs(a) / D; return a < 28 ? .6 : a < 50 ? tron(.6, .56, (a - 28) / 22) : a < 95 ? tron(.56, .74, em(50, 95, a)) : tron(.74, .5, em(100, 180, a) ** 1.3); }; // gấu khăn theo hướng nhìn: hai vạt nhọn trước ngực, sau lưng một góc rủ
  const nep = (a, y) => { a = abs(a) / D; return (a < 60 ? 0 : .02 * em(60, 100, a) * cos((180 - a) * D * 8) * em(1.32, .85, y)) + .045 * em(60, 110, a) * em(.86, .66, y); }, dayK = .05;
  const that = (a, y) => .05 * em(50, 120, abs(a) / D) * Math.exp(-(((y - .9) / .1) ** 2)); // chỗ thắt sau gáy
  const khan = tuy((x, y, z) => { const a = atan2(x, z); return smax(smax(so.d(x, y, z) - dayK - nep(a, y) + that(a, y), (gau(a) - y) * .8, .03), z > 0 ? (mo(y) - abs(x)) * .75 : -.5, .03); }, [-.72, .34, -.68], [.72, 1.86, .68]);
  const THEO = { khop2: 'than', tron: (x, y) => em(.86, .58, y) };
  m.mieng('dau', 'khan', [khan], { o: .042, sai: .0047, non: .006, bong: .42, ...THEO });
  const matKhan = { d: (x, y, z) => so.d(x, y, z) - dayK - nep(atan2(x, z), y) + that(atan2(x, z), y) };
  // viền khăn: quanh ô mặt, dọc gấu, đường gấp giữa đỉnh đầu ra sau
  { const G = []; for (const t of dayDeu(26, -1, 1)) { const k = abs(t) * (VM.length - 1.7), y = giua(VM.map(v => [v[0]]), k / (VM.length - 1))[0], x = sign(t) * (mo(y) + .022), q = cham(matKhan, [x, y, 0], [0, 0, 1]); G.push([ra(q.p, q.n, -.006), q.n, .021]); } m.ong('dau', 'khan2', G, { canh: 3, ao: .6, vet: 0, ...THEO });
    m.ong('dau', 'khan2', dayDeu(24, 31, 329).map(g => { const a = (g > 180 ? g - 360 : g) * D, q = cham(matKhan, [0, gau(a) + .035, 0], [sin(a), 0, cos(a)]); return [ra(q.p, q.n, -.006), q.n, .017]; }), { canh: 3, ao: .6, vet: 0, ...THEO });
    // dải thắt ngang gáy, nút buộc, nếp vải túm về nút, hai đuôi khăn
    m.ong('dau', 'khan3', dayDeu(22, 47, 313).map(g => { const a = (g > 180 ? g - 360 : g) * D, q = cham(matKhan, [0, .9 + .06 * em(120, 50, abs(a) / D), 0], [sin(a), 0, cos(a)]); return [ra(q.p, q.n, -.012), q.n, .05 * (.25 + .75 * em(45, 110, abs(a) / D))]; }), { canh: 4, ao: .5, ...THEO });
    const NUT = cham(matKhan, [0, .9, 0], [0, 0, -1]).p; m.mieng('khan', 'khan3', [cau(cong3(NUT, [0, 0, -.02]), [.1, .085, .075]), khoet(que(cong3(NUT, [-.02, .09, -.1]), cong3(NUT, [.02, -.09, -.1]), .014, .014, { k: .02 }))], { o: .03, sai: .004 });
    for (const [a1, y1, r] of [[180, 1.62, .02], [152, 1.5, .017], [-152, 1.5, .017], [126, 1.3, .014], [-126, 1.3, .014]]) m.ong('dau', 'khan3', dayDeu(8).map(t => { const a = tron(180, a1 < 0 ? 360 + a1 : a1, sin(t * PI / 2)) * D, y = tron(.96, y1, t ** 1.15), q = cham(matKhan, [0, y, 0], [sin(a), .25 * t, cos(a)]); return [ra(q.p, q.n, -.004), q.n, r * (1 - .8 * t ** 2)]; }), { canh: 3, ao: .6, vet: 0, ...THEO });
    for (const s of [1, -1]) { const f = (u, v) => { const L = .36, w = .035 + .075 * sin(PI * min(1, v * .95 + .02)) ** .8, a = s * (24 - 8 * v) * D; return [NUT[0] + s * .03 + sin(a) * L * v + cos(a) * u * w, NUT[1] - .03 - cos(a) * L * v + sin(a) * u * w, NUT[2] - .045 - .1 * sin(PI * min(1, v * .75)) + .02 * cos(u * 2.4 + 1) - .015 * sin(v * 6)]; }; toLa(m, 'khan', [-1, -.8, 0, .8, 1], [0, .18, .4, .62, .82, .94, 1], f, { lat: 1, hoV0: 1, day: .02, mau: 'khan3', mau2: 'khan3', mauGan: 'khan2', gan: [[[[0, .1], [.1, .45], [0, .8]], .012]] }); } }
  // ---- mặt: má phính, cằm tròn ----
  const mat = gop([cau([0, 1.03, .06], [.47, .47, .43]), cau([.2, .86, .27], [.17, .14, .18]), cau([-.2, .86, .27], [.17, .14, .18]), cau([0, .72, .25], [.2, .12, .2])], .12);
  m.mieng('dau', 'da', [mat, khoet(hop([0, 1, -.6], [.7, .8, .62], .02))], { o: .038, sai: .0038, non: .004, bong: .42 });
  m.mieng('dau', 'da', [cau([0, .925, .5], [.05, .036, .045])], { o: .026, sai: .004 }); // mũi nhỏ
  for (const s of [1, -1]) {
    // mắt cười tít: bọng mí nhỏ, nét cong lên; chớp mắt thì nét võng xuống
    const k = khung(mat, s * .19, MY, .8), B = [.112, .062, .03]; for (const [kh, c] of [['mat', 1], ['nham', -1]]) { m.vien(kh, 'da', mat, k.dat(0, c > 0 ? -.03 : .012), k.n, ...B, { canh: 14, vong: [1.04, .9, .5, .001], vet: 1, ao: .75 }); m.ong(kh, 'muc', dayDeu(10, -1, 1).map(t => { const u = t * .1, v = c > 0 ? .038 - .062 * t * t : -.028 + .046 * t * t, v0 = v + (c > 0 ? .03 : -.012); return [k.len(u, v, vom(u, v0, ...B) - .001), k.n, .023 - .009 * t * t]; }), { canh: 4, vet: 0, bong: .5, ao: .8 }); }
    conDat(m, 'dau', 'may', mat, null, .021, { cong: bac2([s * .09, 1.1], [s * .2, 1.175], [s * .29, 1.085]), vet: 0, n: 7, canh: 3 }); // chân mày bạc màu
    for (const [x1, y1] of [[.372, .955], [.362, .905]]) conDat(m, 'dau', 'go', mat, null, .009, { cong: t => [s * tron(.315, x1, t), tron(.935, y1, t)], n: 3, canh: 3, vet: 0 }); // vết chân chim
    const q = khung(mat, s * .29, .845, 1); m.vien('dau', 'ma', mat, q.p, q.n, .068, .047, .012, { canh: 16, vong: [1.05, .92, .55, .001], vet: 1, ao: .6 });
  }
  for (const [y, w] of [[1.245, .075], [1.29, .05]]) conDat(m, 'dau', 'go', mat, null, .0095, { cong: bac2([-w, y], [0, y + .028], [w, y]), n: 6, canh: 3, vet: 0 }); // nếp nhăn trán
  // ---- miệng cười móm mém: môi đỏ quết trầu, hàm răng đen nhánh ----
  { const A = .165, tr = x => .822 + .05 * (x / A) ** 2, du = x => .872 - .185 * max(0, cos(x / A * PI / 2)) ** .72; m.mang('ham', 'hong', mat, -A, A, tr, du, .006, { nu: 16, bong: .5 });
    { const q = khung(mat, 0, .735, 1); m.vien('ham', 'do', mat, q.p, q.n, .085, .036, .02, { canh: 16, vong: [1.03, .8, .001], bong: .55 }); }
    const AR = .142, dr = x => .822 + .05 * (x / A) ** 2 - .052 * (1 - .55 * (x / AR) ** 4); m.mang('dau', 'rang', mat, -AR, AR, tr, dr, .024, { nu: 14, bong: 1, ao: .5 });
    for (const x of [-.096, -.058, -.019, .019, .058, .096]) conDat(m, 'dau', 'khan2', mat, null, .0052, { cong: t => [x * (1 - .03 * t), tron(tr(x) - .012, dr(x) + .006, t)], n: 2, canh: 2, vet: 0, nhoi: .022, ao: .8 });
    const vm = []; for (const t of dayDeu(9, -1, 1)) vm.push([t * A * 1.02, tr(t * A) + .004]); for (const t of dayDeu(11, 1, -1).slice(1, -1)) vm.push([t * A, du(t * A) - .004]); vm.push(vm[0]);
    m.ong('ham', 'son', vm.map(([x, y], i) => { const q = cham(mat, [x, y, 0], [0, 0, 1]); return [ra(q.p, q.n, .001), q.n, i > 9 ? .016 - .005 * abs(x / A) ** 3 : .011]; }), { canh: 4, kin: 1, vet: 0, bong: .7, ao: .7 }); }
  // ---- hai tay áo, bàn tay ----
  const tayAo = (t, A, bk) => m.mieng('tay' + t, 'ao', [day(A, bk, { n: 4 })], { o: .036, k: .04, sai: .0036 }), nam = (t, pts, r, them = []) => m.mieng('tay' + t, 'da', [day(pts, r, { n: 3 }), ...them], { o: .028, k: .035, sai: .003 });
  tayAo('T', [[.4, .73, .04], [.55, .66, .1], [.63, .6, .19]], [.14, .135, .125]); nam('T', [[.62, .61, .18], [.67, .64, .27], [.695, .69, .335]], [.075, .066, .07], [cau([.7, .7, .345], [.085, .08, .082]), que([.66, .72, .4], [.71, .725, .42], .032, .03)]);
  tayAo('P', [[-.4, .73, .04], [-.57, .64, .1], [-.63, .54, .22]], [.14, .135, .125]); nam('P', [[-.63, .54, .22], [-.67, .45, .34], [-.68, .37, .45]], [.075, .066, .066], [cau([-.675, .34, .5], [.07, .085, .085])]);
  // ---- gậy tre đầu cong ----
  m.mieng('gay', 'go', [day([[.7, .03, .36], [.705, .4, .35], [.7, .8, .345], [.7, 1.03, .335], [.695, 1.14, .27], [.69, 1.15, .18], [.69, 1.06, .13]], [.044, .038, .038, .04, .042, .042, .046], { n: 3 }), ...[.28, .55, .92].map(y => cau([.703, y, .347], [.052, .024, .052]))], { o: .028, k: .02, sai: .0045, non: .006 });
  // ---- tráp trầu sơn son: viền vàng, hai lá trầu, quả cau ----
  { const G = [-.45, .3, .56], V = [[0, -.13], [.14, -.13], [.18, -.09], [.225, .1], [.19, .1], [.17, .06], [0, .05]]; const W = [[.002, -.14], [.13, -.14], [.165, -.125], [.19, -.06], [.222, .06], [.234, .098], [.226, .12], [.205, .122], [.19, .104], [.18, .05]]; m.bongGia('gio', tien(G, V, .014)); m.tam('gio', 'son', dayDeu(26).slice(0, -1), dayDeu(W.length - 1).map(t => t * (W.length - 1)), (u, v) => { const [r, y] = giua(W, v / (W.length - 1)), a = u * 2 * PI, w = 1 + .012 * sin(a * 3 + y * 9) + .008 * sin(a * 7 + 2); return [G[0] + sin(a) * r * w, G[1] + y + (y > 0 ? .006 * sin(a * 5 + 1) : 0), G[2] + cos(a) * r * w]; }, { kin: 1, lat: 1, bong: .75, nhom: 'traptrau' }); m.mieng('gio', 'hong', [tien(cong3(G, [0, .055, 0]), [[0, -.02], [.17, -.02], [.17, .012], [0, .03]], .008)], { o: .034, sai: .004, non: .008 });
    m.ong('gio', 'vang', dayDeu(24).map(t => { const a = -t * 2 * PI; return [[G[0] + sin(a) * .212, G[1] + .025, G[2] + cos(a) * .212], [sin(a), 0, cos(a)], .021]; }), { canh: 3, kin: 1, bong: .8, ao: .6, vet: 0 });
    for (const [az, e, L, w, mau, mau2, bx] of [[-70, 64, .3, .1, 'ao', 'ao2', -.07], [175, 74, .33, .105, 'ao3', 'ao', .0], [-140, 40, .28, .09, 'ao', 'ao2', -.03]]) { const S = [cos(az * D), 0, -sin(az * D)], Hh = [sin(az * D), 0, cos(az * D)], N = [-Hh[0] * sin(e * D), cos(e * D), -Hh[2] * sin(e * D)], b = v => w * (v < .3 ? sin(PI / 2 * (.3 + .7 * v / .3)) : cos(PI / 2 * ((v - .3) / .7) ** 1.3) ** .85), f = (u, v) => [0, 1, 2].map(j => G[j] + [bx, .06, 0][j] + Hh[j] * L * v * cos(e * D) + (j === 1 ? L * v * sin(e * D) : 0) + S[j] * u * max(0, b(min(1, v))) + N[j] * (.3 * abs(u) * w - .1 * v * v * L));
      const g = [[dayDeu(4, .02, .9).map(v => [0, v]), .012], ...[1, -1].map(s => [dayDeu(4).map(t => [s * .75 * t, .03 + .45 * t]), .008])]; toLa(m, 'gio', [-1, -.85, 0, .85, 1], [0, .12, .3, .5, .7, .88, 1], f, { lat: -1, hoV0: 1, day: .016, mau, mau2, mauGan: mau === 'ao3' ? 'ao' : 'ao3', gan: g, ganTrong: g }); }
    m.mieng('gio', 'da', [cau(cong3(G, [.09, .125, .06]), [.08, .075, .08])], { o: .028, sai: .003 }); m.mieng('gio', 'dai2', [cau(cong3(G, [.1, .187, .065]), [.042, .024, .042]), que(cong3(G, [.1, .19, .065]), cong3(G, [.115, .23, .07]), .015, .012)], { o: .02, sai: .0035 }); }
  // ---- hài đen ----
  for (const [t, s] of [['T', 1], ['P', -1]]) m.mieng('chan' + t, 'khan', [cau([s * .21, .075, .3], [.15, .095, .22]), que([s * .2, .1, .1], [s * .2, .2, .06], .12, .12), khoet(hop([s * .2, -.2, .2], [.5, .2, .6], .01))], { o: .042, k: .05, sai: .006 });
  m.diem = { cao: 1.86, tam: [0, .8, 0], mieng: P([0, .78, .55]), tay: [.7, .7, .42], beo: .62 };
  await m.xong();
}
