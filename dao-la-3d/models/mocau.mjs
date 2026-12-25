// ===== Mo Cau: bẹ mo cau dựng đứng ôm lấy cái mặt, tàu cau xoè làm tóc. Nhánh 1 Quạt Mo cưỡi lốc, nhánh 2 Mo Áo Tơi đội nón mê =====
// Theo hình vẽ mocau() trong gamenow/art2.js, art3.js: ô 200 đổi ra 3D bằng x = (X - 100) * S, y = (Yđất - Y) * S
import { Mo, xuat, cau, que, hop, tru, tien, day, khoet, tuy, chi, mtx, nhieu } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, tan, PI, asin, atan2, sqrt, floor } = Math, D = PI / 180, LAM = process.argv.slice(2), lam = k => !LAM.length || LAM.includes(k);
const MAU = { mo: '#dcb27a', mo2: '#a87a45', gan: '#c0935c', kem: '#f3dcae', vat: '#ecca98', la: '#7d9a4c', la2: '#50702f', la3: '#a9bd62', gio: '#7fd0c2', gio2: '#4fa79b', trang: '#fffdf4', muc: '#2a1820', vienMat: '#4a2c22', ngoc: '#6fc4b4', ma: '#ea9482', mieng: '#5a1d1c', luoi: '#c8604e', do: '#a32c26',
  toi: '#a98a4a', toi2: '#6e5628', toi3: '#d6bb7a', da: '#f6e3b4', da2: '#c9a866', non: '#d9bb78', non2: '#8a6a30', lot: '#a07f3e', giay: '#6a4a30', can: '#8a5a35', thep: '#a9bac2', sat: '#5d6b70', kinh: '#ffd66e', lua: '#f2832b' };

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
  const m = new Mo(id, { mau: MAU, o: .036, k: .05, non: .006, bong: .32, sai: .0042, ...o }), VE = [], GIA = []; let nay = null;
  const ten = p => m.xuong_[p.kh].ten, boQua = (a, b) => b === 'nham' && a !== 'nham' || a === 'nham' && b === 'mat' || (m.roi || []).some(r => r.test(b) && !r.test(a));
  m.chung = (x, y, z) => { let d = 1e9; for (const q of [...m.mieng_, ...GIA]) { const bx = max(q.lo[0] - x, 0, x - q.hi[0]), by = max(q.lo[1] - y, 0, y - q.hi[1]), bz = max(q.lo[2] - z, 0, z - q.hi[2]), b = hypot(bx, by, bz); if (b >= d || b >= .5 || (nay && boQua(nay, q.ten || (q.ten = ten(q)))) || q.tru && q.tru === m.dangVe) continue; const v = q.d(x, y, z) + (q.them || 0); if (v < d) d = v; } return d; };
  m.bongGia = (khop, p, o = {}) => GIA.push({ ...p, ten: khop, ...o });
  const toi = (p, n) => { let oc = 0; for (const [h, w] of [[.025, 1], [.06, .8], [.12, .6], [.22, .42], [.36, .28]]) { const d = min(m.chung(...ra(p, n, h)), p[1] + n[1] * h + .01); oc += min(1, max(0, (h - d) / h)) * w; } return min(1, max(.12, 1 - oc / 3.1 * 1.25)); };
  const cho = (khop, mau, o) => { const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), k2 = o.khop2 ? m.ix(o.khop2) : kh; return (V, p, n, s) => { V.push([...p, ...n, ...c, s, o.bong ?? .3, o.sang || 0, kh, k2, o.khop2 ? min(1, max(0, o.tron(...p))) : 0, o.vet ?? 1]); }; };
  m.tam = (khop, mau, U, W, f, o = {}) => VE.push((V, T) => { nay = khop; m.dangVe = o.nhom; const dat = cho(khop, mau, o), b0 = V.length, nu = U.length, e = .003, lat = o.lat || 1;
    for (const v of W) for (const u of U) { const p = f(u, v), d = (a, b) => a.map((t, i) => t - b[i]), u1 = o.kin ? u + e : min(U[nu - 1], u + e), u0 = o.kin ? u - e : max(U[0], u - e), v1 = min(W[W.length - 1], v + e), v0 = max(W[0], v - e); let n = chuan(tich(d(f(u1, v), f(u0, v)), d(f(u, v1), f(u, v0))).map(t => t * lat)); if (o.phap) n = o.phap(u, v, n); dat(V, p, n, max(typeof o.ao === 'function' ? o.ao(u, v) : o.ao || .12, toi(p, n) * (o.toi ? o.toi(u, v) : 1))); }
    const nk = o.kin ? nu : nu - 1; for (let j = 0; j < W.length - 1; j++) for (let i = 0; i < nk; i++) { const a = b0 + j * nu + i, b = b0 + j * nu + (i + 1) % nu, c = a + nu, g = b + nu; lat > 0 ? T.push(a, b, c, b, g, c) : T.push(a, c, b, b, c, g); } });
  // P: [điểm, hướng mặt, nửa bề ngang]
  m.ong = (khop, mau, P, o = {}) => VE.push((V, T) => { nay = khop; m.dangVe = o.nhom; const dat = cho(khop, mau, o), K = o.canh || 4, mo = (o.mo || 100) * D, b0 = V.length, L = P.length;
    P.forEach(([p, n, r], i) => { const a = P[o.kin && i === 0 ? L - 2 : max(0, i - 1)][0], b = P[o.kin && i === L - 1 ? 1 : min(L - 1, i + 1)][0], t = chuan(b.map((v, j) => v - a[j])), g = chuan(tich(t, n)), n1 = tich(g, t), dau = o.kin ? 0 : i === 0 ? -1 : i === L - 1 ? 1 : 0;
      for (let k = 0; k <= K; k++) { const w = -mo + 2 * mo * k / K, x = sin(w), y = cos(w), q = p.map((v, j) => v + (g[j] * x + n1[j] * y * (o.cao || 1)) * r), h = chuan([0, 1, 2].map(j => g[j] * x + n1[j] * y + t[j] * dau * .8)); dat(V, q, h, o.toi ? toi(q, h) * o.toi : max(o.ao || .3, toi(q, h)) * (mo > 2 ? 1 : .66 + .34 * max(0, y))); } });
    for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const a = b0 + i * (K + 1) + k, b = a + K + 1; T.push(a, a + 1, b, a + 1, b + 1, b); }
    if (!o.kin && !o.ho) for (const [i, dao] of [[0, 0], [L - 1, 1]]) for (let k = 1; k < K; k++) { const a = b0 + i * (K + 1); dao ? T.push(a, a + k, a + k + 1) : T.push(a, a + k + 1, a + k); } });
  m.vien = (khop, mau, f, p, n, rx, ry, h, o = {}) => { const M = mtx(xoayTheo(n)), g0 = o.goc || 0, A = dayDeu(o.canh || 20).slice(0, -1), R = o.vong || [1.05, .97, .8, .45, .001];
    m.tam(khop, mau, A, [...R].reverse(), (u, q) => { const a = u * 2 * PI, q1 = min(q, 1), x0 = cos(a) * rx * q1, y0 = sin(a) * ry * q1, x = x0 * cos(g0) - y0 * sin(g0), y = x0 * sin(g0) + y0 * cos(g0), w = cham(f, p.map((v, j) => v + M[j * 3] * x + M[j * 3 + 1] * y), n, .5).p, nen = (o.nen || []).reduce((s, [dx, dy, a2, b2, h2]) => s + h2 * sqrt(max(0, 1 - ((x + dx) / a2) ** 2 - ((y + dy) / b2) ** 2)), 0); return ra(w, n, nen + (q > 1 ? -.02 : h * sqrt(max(0, 1 - q * q)))); },
      { kin: 1, lat: -1, vet: 0, ...o, phap: (u, q, k) => { if (q < .01) return n; if (q <= 1) return k; const a = u * 2 * PI + g0, x = cos(a), y = sin(a) * rx / ry; return chuan(n.map((v, j) => v * .5 + M[j * 3] * x + M[j * 3 + 1] * y)); } }); };
  // mảng đất dẹt trên mặt khối, giữa hai mép tren(x) và duoi(x), x từ a tới b
  m.mang = (khop, mau, f, a, b, tren_, duoi, h, o = {}) => m.tam(khop, mau, dayDeu(o.nu || 14, 0, 1), [-.12, 0, .12, .5, .88, 1, 1.12], (u, v) => { const x = tron(a, b, u), c = min(1, max(0, v)), y = tron(duoi(x), tren_(x), c), q = cham(f, [x, y, 0], [0, 0, 1]); return ra(q.p, q.n, v < 0 || v > 1 ? -.015 : h * (.35 + .65 * sin(PI * c) ** .5)); }, { vet: 0, phap: (u, v, k) => v < 0 ? [0, -.8, .6] : v > 1 ? [0, .8, .6] : k, ...o });
  const goiCu = m.goi.bind(m); m.goi = (V, T, dem) => { for (const f of VE) f(V, T); nay = null; if (m.xoaySau) for (const v of V) { const r = m.xoaySau(m.xuong_[v[12]].ten, v); if (r) for (let i = 0; i < 6; i++) v[i] = r[i]; } return goiCu(V, T, dem); };
  m.xong = async () => { for (const p of m.mieng_) { const c = p.c; Object.defineProperty(p, 'c', { get() { nay = ten(p); return c; } }); } return xuat(m); };
  return m;
}

// tàu cau: sống lá cong, hai mép xẻ răng như lá chét, mặt trên sáng mặt dưới sẫm. az: hướng quay quanh đầu (0 trước, 90 bên trái nó), e0, e1: ngước lúc đầu và lúc cuối
function tauLa(m, khop, at, az, e0, e1, L, w, o = {}) {
  const S = [Math.cos(az * D), 0, -Math.sin(az * D)], H = [sin(az * D), 0, cos(az * D)], N = 16, C = [[...at]]; for (let i = 0; i < N; i++) { const e = tron(e0, e1, ((i + .5) / N) ** (o.mu || .8)) * D, p = C[i]; C.push([p[0] + H[0] * cos(e) * L / N, p[1] + sin(e) * L / N, p[2] + H[2] * cos(e) * L / N]); }
  const len = t => { const e = tron(e0, e1, max(0, t) ** (o.mu || .8)) * D; return [-H[0] * sin(e), cos(e), -H[2] * sin(e)]; }, NT = o.rang ?? 5, dep = o.dep ?? .34, th = o.day || .017, van = o.van || 0;
  const be = t => { const q = min(1, max(0, t)), k = q * NT, r = k - floor(k + 1e-6); return w * (sin(PI * min(1, q * .92 + .06) ** .72) ** .75) * (NT ? 1 - dep * (1 - r) : 1) + .012 * (1 - q); };
  const W = NT ? [0, ...Array.from({ length: NT }, (_, i) => [i + .02, i + .5, i + .985]).flat().map(v => v / NT)] : dayDeu(8); W[W.length - 1] = 1; const U = [-1, -.5, 0, .5, 1];
  const diem = (s, t, k) => { const a = abs(s), t1 = min(1, t + a * (o.vuot ?? .07) * (1 - t)), c = giua(C, t1), n = len(t1), b = be(t), g = van * sin(t * 9 + az) * a; return c.map((v, j) => v + S[j] * s * b + n[j] * ((o.gap ?? -.34) * a * b + g + k * th * sqrt(max(0, 1 - a * a * .92)) * (1 - t * .5))); };
  m.tam(khop, o.mau || 'la', U, W, (s, t) => diem(s, t, 1), { lat: -1, nhom: khop + az, toi: (s, t) => .8 + .2 * min(1, t * 2.4) });
  m.tam(khop, o.mau2 || 'la2', U, W, (s, t) => diem(s, t, -1), { nhom: khop + az });
  m.ong(khop, o.song || 'la2', dayDeu(7, 0, .93).map(t => [diem(0, t, .8), len(t), tron(.021, .008, t) * (o.r || 1)]), { canh: 3, cao: 1.1, ao: .55, nhom: khop + az });
}

// ---- mắt ---- (sang giữ dưới .3: trên mức đó vật liệu đất coi là lửa và làm rung)
const khung = (f, x, y, bot = 1) => { const q = cham(f, [x, y, 0], [0, 0, 1]), n = chuan([q.n[0] * bot, q.n[1] * bot, q.n[2]]), M = mtx(xoayTheo(n)); return { p: q.p, n, M, dat: (u, v) => q.p.map((t, j) => t + M[j * 3] * u + M[j * 3 + 1] * v), len: (u, v, h) => ra(cham(f, q.p.map((t, j) => t + M[j * 3] * u + M[j * 3 + 1] * v), n, .5).p, n, h) }; };
const vom = (u, v, a, b, h) => h * sqrt(max(0, 1 - (u / a) ** 2 - (v / b) ** 2));
function matNham(m, k, f, da, rx, ry, h, vo = -.25) { // mí khép: vòm da che hết mắt, một nét cong
  m.vien('nham', da, f, k.p, k.n, rx, ry, h, { canh: 20, vong: [1.04, .95, .75, .4, .001], vet: 1, ao: .72 });
  m.ong('nham', 'muc', dayDeu(10, -1, 1).map(t => { const u = t * rx * .8, v = ry * (vo - .26 + .52 * t * t); return [k.len(u, v, vom(u, v, rx, ry, h) - .001), chuan(k.n.map((q, j) => q + k.M[j * 3] * u * 3 + k.M[j * 3 + 1] * v * 3)), .019 - abs(t) * .008]; }), { canh: 4, bong: .4, vet: 0 });
}
function matLim(m, k, f, { rx, ry, h = .035, da, mi = .25, nx = 0, ny = 0, co = .62, sang = 0 }) { // mắt lim dim: lòng trắng, con ngươi, mí da sụp xuống tới độ cao mi * ry
  const nen = [0, 0, rx, ry, h]; m.vien('mat', 'vienMat', f, k.p, k.n, rx * 1.13, ry * 1.13, .017, { canh: 24, vong: [1.04, .95, .8] }); m.vien('mat', 'trang', f, k.p, k.n, rx, ry, h, { canh: 24, bong: .8, sang: .06 });
  const px = nx * rx, py = ny * ry, pr = rx * co; m.vien('mat', 'muc', f, k.dat(px, py), k.n, pr, pr * ry / rx, .008, { canh: 20, bong: .95, nen: [[px, py, rx * 1.02, ry * 1.02, h]] }); const gx = px - pr * .36, gy = py + pr * .06; m.vien('mat', 'trang', f, k.dat(gx, gy), k.n, pr * .34, pr * .36, .009, { canh: 12, vong: [1.04, .9, .001], bong: .9, sang: .28, nen: [[gx, gy, rx * 1.02, ry * 1.02, h], [gx - px, gy - py, pr, pr * ry / rx, .008]] });
  const A = rx * 1.12, B = ry * 1.12, H = h + .024, yl = mi * ry, a0 = asin(yl / B); // vòm mí, cắt ngang ở yl
  m.tam('mat', da, dayDeu(16, a0, PI - a0), [-.3, 0, .15, .45, .8, 1, 1.1], (a, v) => { const x = cos(a) * A, c = min(1, max(0, v)), y = tron(yl, sin(a) * B, c); return k.len(x * .999, y, v < 0 ? .004 : v > 1 ? -.02 : vom(x, y, A * 1.001, B * 1.001, H)); }, { lat: -1, vet: 1, ao: .55, sang, phap: (a, v, n) => v < 0 || v > 1 ? chuan(k.n.map((t, j) => t * .5 + k.M[j * 3] * (v > 1 ? cos(a) : 0) + k.M[j * 3 + 1] * (v > 1 ? sin(a) : -1))) : n });
  m.ong('mat', 'muc', dayDeu(10, -1, 1).map(t => { const x = t * A * .99, y = yl - .004; return [k.len(x, y, vom(x, y, A, B, H) - .004), chuan(k.n.map((q, j) => q - k.M[j * 3 + 1] * .5)), .0165 - .004 * abs(t)]; }), { canh: 4, bong: .5, vet: 0, ao: .8 });
}
const conDat = (m, khop, mau, f, D2, r, o = {}) => { const P = dayDeu(o.n || 8).map(t => { const [x, y] = o.cong ? o.cong(t) : giua(D2, t), q = cham(f, [x, y, 0], [0, 0, o.sau ? -1 : 1]); return [ra(q.p, q.n, o.nhoi || 0), q.n, typeof r === 'function' ? r(t) : r * (1 - .45 * abs(2 * t - 1) ** 3)]; }); m.ong(khop, mau, P, { ao: .6, ...o }); };
const bac2 = (a, b, c) => t => a.map((v, i) => (1 - t) ** 2 * v + 2 * t * (1 - t) * b[i] + t * t * c[i]);

// ============ dáng gốc: Mo Cau ============
if (lam('mocau')) {
  const m = dung('mocau'), VAI = [.34, .84, .2], NGON = [0, 1.18, -.05], MY = .655;
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .32, 0]).khop('dau', 'than', [0, .55, .08]).khop('mat', 'dau', [0, MY, .47]).khop('nham', 'dau', [0, MY, .47]).khop('toc', 'dau', NGON);
  for (const s of ['T', 'P']) m.khop('la' + s, 'toc', NGON); m.khop('laS', 'toc', NGON).khop('bup', 'toc', NGON);
  m.khop('tayT', 'than', VAI).khop('tayP', 'than', [-VAI[0], VAI[1], VAI[2]]).khop('chanT', 'goc', [.22, .16, .04]).khop('chanP', 'goc', [-.22, .16, .04]);
  // bẹ mo: bụng bầu, trên thắt thành cuống, dưới nhọn như mũi thuyền
  const be = gop([cau([0, .57, -.04], [.565, .5, .47]), que([0, .96, -.05], [0, 1.18, -.05], .25, .125), que([0, .3, 0], [0, .1, .06], .3, .1)], .2), mat = gop([cau([0, .545, .1], [.375, .43, .405]), que([0, .82, .16], [0, 1.03, .1], .2, .05)], .14);
  const THEO = { khop2: 'dau', tron: (x, y) => em(.72, 1.1, y) };
  m.mieng('than', 'mo', [be], { o: .042, sai: .004, ...THEO });
  m.mieng('dau', 'kem', [mat, khoet(hop([0, .5, -.5], [.6, .6, .55], .02))], { o: .034, sai: .003, non: .003 });
  // gân mo chạy dọc lưng từ cuống xuống mũi
  for (const az of [180, 154, 128, 102, 76]) for (const s of az === 180 ? [1] : [1, -1]) { const a0 = az * D * s, P = dayDeu(9).map(t => { const y = tron(1.2, az < 90 ? .8 : .13, t), a = a0, q = cham(be, [0, y, -.04], [sin(a), 0, cos(a)]); return [ra(q.p, q.n, -.002), q.n, (az === 180 ? .026 : .017) * (.4 + .6 * sin(PI * (t * .85 + .1)))]; }); m.ong('than', 'mo2', P, { canh: 3, cao: .8, ao: .55, ...THEO }); }
  // hai mép mo cuốn vào ôm lấy mặt: cũng là hai tay
  const ngoai = (x, y, z) => smin(be.d(x, y, z), mat.d(x, y, z), .03), DV = dayDeu(10).map(t => { const p = bac2([.2, 1.0], [.66, .56], [.045, .1])(t); return [p[0], p[1], .016 + .1 * sin(PI * t ** .96) ** .85]; });
  const e2 = (x, y) => { let d = 1e9; for (let i = 0; i < DV.length - 1; i++) { const [ax, ay, r1] = DV[i], [bx, by, r2] = DV[i + 1], ex = bx - ax, ey = by - ay, h = min(1, max(0, ((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey))); d = min(d, hypot(x - ax - ex * h, y - ay - ey * h) - r1 - (r2 - r1) * h); } return d; };
  for (const [t, s] of [['T', 1], ['P', -1]]) {
    m.mieng('tay' + t, 'vat', [tuy((x, y, z) => z < 0 ? .2 : smax(abs(ngoai(x, y, z) - .022) - .042, e2(x * s, y), .06), s > 0 ? [0, .04, .05] : [-.62, .04, .05], s > 0 ? [.62, 1.0, .62] : [0, 1.0, .62]), cau([(VAI[0] - .03) * s, VAI[1] - .03, VAI[2] - .06], [.075, .09, .09])], { o: .026, k: .04, sai: .003, non: .004 });
    m.ong('tay' + t, 'mo2', dayDeu(9, .14, .9).map(k => { const [x, y, r] = giua(DV, k), [x1, y1] = giua(DV, k + .02), l = hypot(x1 - x, y1 - y), u = x - (y1 - y) / l * r * .62, v = y + (x1 - x) / l * r * .62, q = cham({ d: (a, b, c) => ngoai(a, b, c) - .062 }, [u * s, v, 0], [u * s * .8, 0, 1]); return [q.p, q.n, (.004 + .015 * sin(PI * (k - .14) / .76))]; }), { canh: 3, ao: .6 });
    m.mieng('chan' + t, 'mo2', [tuy((x, y, z) => { x = abs(x - s * .235) / .135; y = abs(y - .075) / .1; z = abs(z - .1) / .185; const k = (x ** 3 + y ** 3 + z ** 3) ** (1 / 3); return (k - 1) * .11; }, [s * .235 - .14, -.03, -.09], [s * .235 + .14, .18, .29]), que([s * .22, .1, .05], [s * .2, .24, .02], .1, .1), khoet(hop([s * .2, -.2, 0], [.5, .2, .6], .01))], { o: .03, k: .05, sai: .004 });
  }
  // tàu cau xoè tròn quanh ngọn: vòng dưới rũ, vòng trên vươn
  const at = (az, r = .05) => [NGON[0] + sin(az * D) * r, NGON[1] - .01, NGON[2] + cos(az * D) * r];
  for (const [az, e0, e1, L, w] of [[72, 34, -42, .7, .105], [114, 26, -52, .74, .11], [38, 62, -6, .56, .09]]) for (const [t, s] of [['T', 1], ['P', -1]]) tauLa(m, 'la' + t, at(az * s), az * s, e0 + (s > 0 ? 3 : -2), e1, L * (s > 0 ? 1 : .96), w);
  for (const [az, e0, e1, L, w] of [[156, 22, -56, .7, .108], [-158, 26, -52, .74, .108], [180, 60, -4, .62, .095]]) tauLa(m, 'laS', at(az), az, e0, e1, L, w);
  for (const [az, e0, e1, L, w] of [[82, 74, 34, .52, .075], [-96, 76, 40, .5, .075]]) tauLa(m, 'bup', at(az, .02), az, e0, e1, L, w, { rang: 4, mau: 'la3', mau2: 'la' });
  m.ong('bup', 'la3', dayDeu(6).map(t => [[.02 * sin(t * 3), 1.14 + t * .46, -.05 - .03 * t], [0, 0, 1], tron(.05, .006, t ** 1.4)]), { canh: 6, mo: 180 });
  m.mieng('toc', 'la2', [tien([0, 1.24, -.05], [[0, -.08], [.13, -.08], [.12, .0], [.07, .06], [0, .08]], .02)], { o: .03, sai: .004 });
  // mặt
  for (const s of [1, -1]) {
    const k = khung(mat, s * .152, MY, .75), RX = .1, RY = .115, H = .036; m.vien('mat', 'muc', mat, k.p, k.n, RX, RY, H, { canh: 24, bong: .95 });
    m.vien('mat', 'ngoc', mat, k.dat(0, -RY * .46), k.n, RX * .6, RY * .36, .008, { canh: 16, vong: [1.04, .9, .5, .001], bong: .8, sang: .12, nen: [[0, -RY * .46, RX, RY, H]] }); m.vien('mat', 'trang', mat, k.dat(-.03, .042), k.n, .034, .036, .008, { canh: 14, vong: [1.04, .9, .001], bong: .9, sang: .28, nen: [[-.03, .042, RX, RY, H]] });
    matNham(m, k, mat, 'kem', .118, .112, .064); const q = khung(mat, s * .222, .505, 1); m.vien('dau', 'ma', mat, q.p, q.n, .056, .04, .01, { canh: 16, vet: 1, ao: .6 });
  }
  const tr = x => .5 + .5 * (x / .094) ** 2 * .06 - .03, du = x => .5 - .105 * sqrt(max(0, 1 - (x / .097) ** 2)) * .98 + .03 * (x / .094) ** 2; m.mang('dau', 'mieng', mat, -.094, .094, tr, du, .006, { nu: 12, bong: .5 });
  { const q = khung(mat, 0, .425, 1); m.vien('dau', 'luoi', mat, q.p, q.n, .046, .024, .014, { canh: 12, vong: [1.03, .8, .001], bong: .5 }); }
  conDat(m, 'dau', 'muc', mat, null, .0125, { cong: t => { const x = tron(-.106, .106, t); return [x, tr(x) + .004]; }, n: 8, canh: 3, vet: 0 });
  m.diem = { cao: 1.55, tam: [0, .58, 0], mieng: [0, .46, .52], tay: [.42, .35, .45], beo: .5 };
  await m.xong();
}

// ============ nhánh 1: Quạt Mo ============
if (lam('mocau1')) {
  const m = dung('mocau1'), NG = -7, CAN = [0, .5, 0], MY = 1.17, VAI = [.36, .66, .04], NAM = [.68, .64, .2], QN = 28; // NG: ngả mặt quạt ra sau cho dễ nhìn từ trên; NAM: nắm tay; QN: quạt con ngả ra ngoài
  const quay = (at, g) => p => { const y = p[1] - at[1], z = p[2] - at[2], c = cos(g * D), s = sin(g * D); return [p[0], at[1] + y * c - z * s, at[2] + y * s + z * c]; }, ngua = quay(CAN, NG), nguaH = quay([0, 0, 0], NG), K = p => ngua(p).map(v => +v.toFixed(4));
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .34, 0]).khop('dau', 'than', CAN).khop('mat', 'dau', K([0, MY, .27])).khop('nham', 'dau', K([0, MY, .27])).khop('toc', 'dau', K([0, 1.74, 0])).khop('khan', 'dau', K([0, 1.45, -.24]));
  for (const [t, s] of [['T', 1], ['P', -1]]) m.khop('tay' + t, 'than', [VAI[0] * s, VAI[1], VAI[2]]).khop('quat' + t, 'tay' + t, [NAM[0] * s, NAM[1], NAM[2]]); m.khop('gio', 'goc', [0, 0, 0]).khop('chanT', 'goc', [.36, .1, .1]).khop('chanP', 'goc', [-.36, .1, .1]);
  const NHOM = ['dau', 'mat', 'nham', 'toc', 'khan']; m.xoaySau = (t, v) => NHOM.includes(t) ? [...ngua(v), ...nguaH(v.slice(3, 6))] : null; m.roi = [/^(tay|quat)/];
  // mặt quạt lớn: trên bè dưới thon, dày ở giữa, mỏng dần ra mép
  const dia0 = gop([cau([0, 1.18, 0], [.665, .575, .27]), cau([0, .86, 0], [.44, .4, .22])], .3), dia = tuy((x, y, z) => { const g = atan2(x, y - .52) / D, r = hypot(x, y - .52); return dia0.d(x, y, z) + .013 * em(.5, 1, r) * em(47, 40, abs(g)) * (.5 + .5 * cos(g / 13.5 * 2 * PI)) ** 1.6; }, dia0.lo, dia0.hi); // mép trên lượn múi theo gân
  m.mieng('dau', 'mo', [dia], { o: .042, sai: .0036, non: .005 });
  const vienQ = dayDeu(60).map(t => { const a = t * 2 * PI, h = [sin(a), cos(a), 0], q = cham(dia, [0, 1.05, 0], h); return [ra(q.p, h, -.012), h, .04 + .004 * sin(a * 9)]; }); m.ong('dau', 'mo2', vienQ, { canh: 4, mo: 115, kin: 1, cao: .9 });
  // gân quạt toả từ cán
  const gan = (g, sau) => { const h = [sin(g * D), cos(g * D)], P = []; let L = 0; for (let l = .1; l < 1.35; l += .01) { const x = h[0] * l, y = .52 + h[1] * l; if (dia.d(x, y, 0) > -.035) break; L = l; } for (const t of dayDeu(8)) { const l = tron(.1, L, t), q = cham(dia, [h[0] * l, .52 + h[1] * l, 0], [0, 0, sau ? -1 : 1]); P.push([ra(q.p, q.n, .003), q.n, (sau ? .022 : .014) * (.7 + .3 * t)]); } return P; };
  for (const g of [-40.5, -27, -13.5, 0, 13.5, 27, 40.5]) m.ong('dau', 'mo2', gan(g, 1), { canh: 3, cao: .8, ao: .55 }); for (const g of [-40.5, -27, -13.5, 13.5, 27, 40.5]) m.ong('dau', 'gan', gan(g, 0), { canh: 3, cao: .6, ao: .7 });
  // cán
  m.mieng('than', 'mo2', [que([0, .64, 0], [0, .2, 0], .088, .074)], { o: .032, sai: .004 }); m.mieng('dau', 'mo2', [tien([0, .545, 0], [[0, -.05], [.12, -.05], [.14, .03], [0, .06]], .025)], { o: .03, sai: .004 });
  // dải khăn đỏ vắt ngang trán, thắt nút sau lưng
  { const P = dayDeu(34).map(t => { const a = t * 2 * PI, x = sin(a), z = cos(a), y = 1.58 - .3 * x * x - (z < 0 ? .06 * z * z : 0), q = cham(dia, [0, y, 0], [x * .7, 0, z * .3]), n = chuan([q.n[0], q.n[1] * .3, q.n[2]]); return [ra(q.p, n, .006 + .012 * x ** 8), n, .034]; }); m.ong('dau', 'do', P, { canh: 5, mo: 110, kin: 1, ao: .5 }); }
  { const q = cham(dia, [0, 1.52, 0], [0, 0, -1]), p = ra(q.p, q.n, .03); m.mieng('khan', 'do', [cau(p, [.07, .055, .05])], { o: .026, k: .02 }); for (const [az, L] of [[150, .4], [-155, .34]]) tauLa(m, 'khan', p, az, -28, -82, L, .06, { rang: 0, mau: 'do', mau2: 'do', song: 'do', van: .02, gap: .05, r: .5 }); }
  // mấy chiếc lá non trên đỉnh
  for (const [az, e0, L] of [[74, 62, .38], [-80, 58, .35]]) tauLa(m, 'toc', [0, 1.71, 0], az, e0, 12, L, .095, { rang: 0, day: .022 });
  // mặt mũi
  for (const s of [1, -1]) {
    const k = khung(dia, s * .212, MY, .75); matLim(m, k, dia, { rx: .135, ry: .135, h: .042, da: 'mo', mi: .3, nx: .12, ny: -.12 }); matNham(m, k, dia, 'mo', .152, .142, .082);
    const q = khung(dia, s < 0 ? -.375 : .385, .965, 1); m.vien('dau', 'ma', dia, q.p, q.n, .078, .05, .01, { canh: 16, vet: 1, ao: .6 });
  }
  conDat(m, 'dau', 'muc', dia, null, .024, { cong: bac2([-.345, 1.375], [-.23, 1.45], [-.095, 1.385]), vet: 0 }); conDat(m, 'dau', 'muc', dia, null, .024, { cong: bac2([.1, 1.42], [.235, 1.475], [.35, 1.385]), vet: 0 }); // chân mày: bên cao bên thấp
  { const A = -.2, B = .255, u = x => (x - A) / (B - A), tr = x => .9 - .11 * sin(PI * u(x) ** .95) + .05 * u(x), du = x => tr(x) - .125 * sin(PI * u(x)) ** .7 - .002; m.mang('dau', 'mieng', dia, A, B, tr, du, .017, { nu: 16, bong: .5 }); m.mang('dau', 'trang', dia, A + .02, B - .015, x => tr(x) - .004, x => tron(tr(x), du(x), .46), .03, { nu: 14, bong: .6, sang: .08, ao: .7 }); conDat(m, 'dau', 'muc', dia, null, .015, { cong: t => { const x = tron(A - .015, B + .015, t); return [x, tr(min(B, max(A, x))) + .006 + (x < A || x > B ? .012 : 0)]; }, n: 14, canh: 3, vet: 0, nhoi: .012 }); }
  // hai tay cầm hai quạt con
  for (const [t, s] of [['T', 1], ['P', -1]]) {
    m.mieng('tay' + t, 'mo2', [day([[.24, .7, .0], [.42, .62, .08], [.56, .6, .15], [NAM[0], NAM[1], NAM[2]]].map(([x, y, z]) => [x * s, y, z]), [.085, .07, .06, .06], { n: 4 }), cau([NAM[0] * s, NAM[1], NAM[2]], [.092, .085, .088])], { o: .028, k: .04 });
    const u = [sin(QN * D) * s, cos(QN * D), -.06], g = [cos(QN * D) * s, -sin(QN * D), -.32], n = chuan(tich(g, u).map(v => v * s)), Q = (a, b, c) => [0, 1, 2].map(i => NAM[i] * (i ? 1 : s) + g[i] * a + u[i] * b + n[i] * c); // hệ trục riêng của quạt con
    const w = b => { const k = min(1, max(0, (b - .1) / .52)); return .245 * sqrt(max(0, 1 - ((k - .56) / (k > .56 ? .44 : .58)) ** 2)); }, dy = (a, b) => .03 * sqrt(max(0, 1 - (a / (w(b) + .001)) ** 2)) + .008;
    for (const d of [1, -1]) { m.tam('quat' + t, 'mo', dayDeu(6, -1, 1), dayDeu(8, .1, .62), (a, b) => { const x = a * w(b); return Q(x, b, d * dy(x, b)); }, { lat: d * s, nhom: 'q' + t }); for (const a of [-.62, 0, .62]) m.ong('quat' + t, 'mo2', dayDeu(4, .12, .58).map(b => { const x = a * w(b) * (.45 + .55 * (b - .1) / .52); return [Q(x, b, d * (dy(x, b) - .004)), n.map(v => v * d), .015]; }), { canh: 3, ao: .6, nhom: 'q' + t }); }
    m.ong('quat' + t, 'mo2', dayDeu(22).map(k => { const f = k * 2 * PI, b = .37 - .26 * cos(f), x = (sin(f) > 0 ? 1 : -1) * w(b); return [Q(x, b, 0), chuan(Q(x, b - .0, 0).map((v, i) => v - Q(0, .37, 0)[i])), .024]; }), { canh: 5, mo: 125, kin: 1, nhom: 'q' + t });
    m.ong('quat' + t, 'mo2', [-.13, 0, .1, .3].map((b, i) => [Q(0, b, 0), n, [.034, .034, .034, .02][i]]), { canh: 6, mo: 180, nhom: 'q' + t });
  }
  // cơn lốc nhỏ dưới chân: ba cánh gió xoáy ra từ cán, bên dưới là cái đuôi xoắn chọc xuống đất
  const canh = (i, t) => { const a = i * 120 * D - t * 1.02 * 2 * PI, r = .1 + .5 * t ** .85; return [sin(a) * r, .29 - .1 * t + .05 * em(.7, 1, t), cos(a) * r]; }, map_ = t => (.085 - .025 * t) * min(1, (1.02 - t) * 3.2) + .006;
  m.mieng('gio', 'gio2', [tien([0, 0, 0], [[0, .03], [.1, .05], [.3, .15], [.4, .19], [.3, .23], [.1, .28], [0, .28]], .015)], { o: .045, sai: .005, bong: .5 });
  for (let i = 0; i < 3; i++) { m.ong('gio', 'gio', dayDeu(20).map(t => [canh(i, t), [0, 1, 0], map_(t)]), { canh: 5, mo: 150, cao: .85, bong: .55, sang: .08, vet: 0, ao: .45 }); m.ong('gio', 'trang', dayDeu(9, .4, .86).map((t, j) => { const p = canh(i, t); return [[p[0], p[1] + map_(t) * .8, p[2]], [0, 1, 0], .024 * sin(PI * (j + .5) / 10)]; }), { canh: 3, bong: .6, sang: .25, vet: 0, ao: .8 }); }
  m.ong('gio', 'gio', dayDeu(22).map(t => { const a = -t * 1.7 * 2 * PI, r = tron(.3, .05, t); return [[sin(a) * r, tron(.14, .035, t), cos(a) * r], [0, 1, 0], tron(.03, .045, min(1, t * 2)) * (1 - .3 * t)]; }), { canh: 5, mo: 180, bong: .55, sang: .05, vet: 0 });
  for (const [t, s] of [['T', 1], ['P', -1]]) m.ong('chan' + t, 'gio', dayDeu(18).map(k => { const a = k * 1.5 * 2 * PI + .6, r = tron(.135, .025, k); return [[s * (.4 + cos(a) * r), .055 + .03 * k, .12 + sin(a) * r], [0, 1, 0], tron(.03, .042, min(1, k * 3)) * (1 - .4 * k)]; }), { canh: 6, mo: 180, bong: .55, sang: .08, vet: 0 });
  m.diem = { cao: 1.86, tam: [0, 1.0, 0], mieng: K([.03, .84, .3]), tay: [.82, .95, .24], beo: .55 };
  await m.xong();
}

// ============ nhánh 2: Mo Áo Tơi ============
if (lam('mocau2')) {
  const m = dung('mocau2'), ND = [0, 1.37, -.05], NR = .72, NH = .54, NGA = -17, HY = 1.215, MY = 1.2, VAI = [.36, .68, .06], TD = [.8, .8, .28], TL = [-.83, .72, .26]; // ND: tâm vành nón, NGA: nón hất ra sau; TD, TL: nắm tay xách đèn, nắm tay cầm liềm
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .34, 0]).khop('dau', 'than', [0, .95, .02]).khop('mat', 'dau', [0, MY, .37]).khop('nham', 'dau', [0, MY, .37]).khop('non', 'dau', [0, 1.44, -.05]);
  m.khop('tayT', 'than', VAI).khop('tayP', 'than', [-VAI[0], VAI[1], VAI[2]]).khop('den', 'tayT', TD).khop('liem', 'tayP', TL).khop('ao1', 'than', [0, .95, 0]).khop('ao2', 'than', [0, .84, 0]).khop('ao3', 'than', [0, .62, 0]).khop('chanT', 'goc', [.19, .22, .02]).khop('chanP', 'goc', [-.19, .22, .02]);
  m.roi = [/^(den|liem)$/, /^non$/];
  // áo tơi: ba lớp lá xếp chồng, mỗi lớp là một vòng tua nhọn, tua dài tua ngắn
  let sd = 11; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647, DZ = .9;
  const lop = (kh, mau, y0, y1, r0, r1, N, le) => {
    const T_ = Array.from({ length: N }, () => [R(), R()]), f = (u, v) => { const g = (u % 1 + 1) % 1 * N, k = floor(g), w = (g - k) * 2 - 1, [a, b] = T_[k % N], c = min(1, v), n = 1 - w * w, tua = 1 - .4 * abs(w) ** 1.05 * em(.2, 1, c) + .09 * a * n * c, an = (u + le / N) * 2 * PI; let r = tron(r0, r1, c ** .85) + (.036 + .03 * b) * n * em(-.1, .5, c), y = tron(y0, y1, c * tua); if (v > 1) { r -= v > 1.3 ? .075 : .035; y += v > 1.3 ? .16 : .012; } return [sin(an) * r, y, cos(an) * r * DZ]; };
    m.tam(kh, mau, dayDeu(N * 4).slice(0, -1), [0, .22, .48, .74, 1, 1.1, 1.5], f, { kin: 1, lat: -1, nhom: kh, bong: .2, toi: (u, v) => { const w = u * N % 1 * 2 - 1; return (1 - .42 * abs(w) ** 5 * em(0, .3, v)) * (v > 1.05 ? .8 : 1); }, ao: (u, v) => v > 1.05 ? .5 : .25, phap: (u, v, k) => { if (v < 1.05) return k; const a = (u + le / N) * 2 * PI, c = v < 1.3 ? .2 : -.8; return chuan([sin(a) * c, -1, cos(a) * c]); } });
    m.bongGia(kh, tien([0, 0, 0], [[0, y1 + .1], [r1 - .03, y1 + .1], [r0, y0], [0, y0]], .01), { tru: kh });
  };
  lop('ao3', 'toi', .66, .18, .42, .64, 18, 0); lop('ao2', 'toi3', .88, .38, .36, .585, 17, .5); lop('ao1', 'toi', 1.0, .6, .26, .53, 15, .2);
  m.mieng('than', 'toi2', [tien([0, 0, 0], [[0, .26], [.46, .28], [.3, .7], [.2, .98], [0, .98]], .02)], { o: .06, sai: .008, non: 0 });
  m.ong('ao1', 'toi2', dayDeu(26).map(t => { const a = t * 2 * PI; return [[sin(a) * .28, .965, cos(a) * .28 * DZ], [sin(a) * .8, .6, cos(a) * .8], .034 + .005 * sin(a * 13)]; }), { canh: 4, mo: 130, kin: 1 }); // dây chạc buộc cổ áo
  // đầu
  const dau = cau([0, HY, .05], [.375, .345, .36]); m.mieng('dau', 'da', [dau], { o: .04, sai: .0045, non: .004, sang: .14 }); m.mieng('dau', 'gan', [chi(cau([0, HY, .05], [.4, .37, .385]), hop([0, HY + .345, 0], [.5, .17, .5], .035, { xoay: [-10, 0, 0] }))], { o: .045, sai: .008 }); // khăn vấn dưới nón, thấy khi hất nón
  for (const s of [1, -1]) { const k = khung(dau, s * .162, MY, .8); matLim(m, k, dau, { rx: .118, ry: .122, h: .036, da: 'da', mi: .4, nx: -.05 * s, ny: -.06, sang: .14 }); matNham(m, k, dau, 'da', .136, .134, .076); }
  conDat(m, 'dau', 'muc', dau, null, .017, { cong: bac2([-.115, 1.03], [0, .98], [.125, 1.045]), vet: 0 });
  { const q = cham(dau, [.035, 1.0, 0], [.05, 0, 1]), P = [[0, 0, -.02], [.07, .02, .05], [.15, .06, .1], [.21, .12, .12]]; m.ong('dau', 'la', P.map((d, i) => [q.p.map((v, j) => v + d[j]), [0, 1, .3], [.016, .015, .013, .01][i]]), { canh: 5, mo: 180, ao: .7 }); tauLa(m, 'dau', q.p.map((v, j) => v + [.2, .11, .12][j]), 60, 40, -10, .13, .035, { rang: 0, day: .012, r: .5 }); } // cọng cỏ ngậm miệng
  { const P = dayDeu(14, -1, 1).map(t => { const a = t * 100 * D, q = cham(dau, [0, HY, -.02], [sin(a), -cos(a), .12]); return [ra(q.p, q.n, .002), q.n, .017]; }); m.ong('dau', 'do', P, { canh: 4, ao: .5 }); } // quai nón
  // nón mê: chóp lá, ba vành tre, mười hai nan, mép rách mấy chỗ
  const RACH = [[.07, .13], [.31, .17], [.44, .12], [.66, .17], [.88, .12]], mepN = u => { u = (u % 1 + 1) % 1; let r = 1 + .012 * cos(u * 24 * 2 * PI); for (const [a, s] of RACH) { const d = abs(u - a) / .022; if (d < 1) r -= s * (1 - d); } return r; };
  const nonF = (u, v, h = 0, g = 1) => { const a = u * 2 * PI, r = NR * v * (v > .8 ? tron(1, mepN(u), (v - .8) / .2) : 1), y = NH * (1 - v) + .075 * sin(PI * v) - .01 * g * cos(u * 24 * 2 * PI) * v + h; return [ND[0] + sin(a) * r, ND[1] + y, ND[2] + cos(a) * r]; };
  const UN = dayDeu(96).slice(0, -1).filter((_, i) => i % 2 === 0 || RACH.some(([a]) => abs(i / 96 - a) < .03));
  m.tam('non', 'non', UN, [.02, .2, .45, .7, .88, 1], (u, v) => nonF(u, v), { kin: 1, lat: -1, nhom: 'non', bong: .35, toi: (u, v) => .8 + .2 * min(1, v * 3) }); m.tam('non', 'lot', UN, [.02, .5, .9, 1], (u, v) => nonF(u, v, v > .99 ? -.012 : -.035), { kin: 1, nhom: 'non', bong: .2, ao: .4 });
  const nN = (u) => chuan([sin(u * 2 * PI) * NH, NR, cos(u * 2 * PI) * NH]); for (const v of [.36, .64, .9]) m.ong('non', 'non2', dayDeu(36).map(u => [nonF(u, v, .004, 0), nN(u), .015 + v * .006]), { canh: 3, kin: 1, ao: .6, nhom: 'non' }); for (let i = 0; i < 12; i++) { const u = (i + .5) / 12; m.ong('non', 'non2', dayDeu(5, .05, RACH.some(([a]) => abs(a - u) < .03) ? .82 : .95).map(v => [nonF(u, v, .0), nN(u), .013 + v * .006]), { canh: 3, ao: .6, nhom: 'non' }); }
  m.mieng('non', 'non2', [cau([ND[0], ND[1] + NH + .0, ND[2]], [.05, .05, .05])], { o: .024 }); m.bongGia('non', tien(ND, [[0, NH - .02], [NR - .02, 0], [NR - .06, -.03], [0, NH - .09]], .005, { xoay: [NGA, 0, 0] }), { tru: 'non', them: .2 });
  { const c = cos(NGA * D), s = sin(NGA * D), h = (p, o) => { const y = p[1] - o[1], z = p[2] - o[2]; return [p[0], o[1] + y * c - z * s, o[2] + y * s + z * c]; }; m.xoaySau = (t, v) => t === 'non' ? [...h(v, ND), ...h(v.slice(3, 6), [0, 0, 0])] : null; }
  // tay, ủng
  for (const [t, s, N] of [['T', 1, TD], ['P', -1, TL]]) {
    m.mieng('tay' + t, 'da', [day([[.26 * s, .7, .04], [.48 * s, .625, .1], [.68 * s, tron(.63, N[1], .35), .2], N], [.085, .075, .066, .062], { n: 4 }), cau(N, [.082, .086, .086])], { o: .03, k: .04, sai: .004 });
    m.mieng('chan' + t, 'giay', [tuy((x, y, z) => { x = abs(x - s * .195) / .13; y = abs(y - .07) / .095; z = abs(z - .08) / .19; const k = (x ** 3 + y ** 3 + z ** 3) ** (1 / 3); return (k - 1) * .1; }, [s * .195 - .14, -.03, -.12], [s * .195 + .14, .17, .28]), que([s * .19, .1, 0], [s * .17, .34, 0], .105, .1), khoet(hop([s * .2, -.2, 0], [.5, .2, .6], .01))], { o: .04, k: .05, sai: .007 });
  }
  // đèn bão
  const [dx, dy, dz] = TD, KD = tien([dx, dy - .33, dz], [[0, -.13], [.07, -.13], [.115, -.03], [.11, .05], [.07, .13], [0, .13]], .012);
  m.mieng('den', 'sat', [tien([dx, dy - .33, dz], [[0, .125], [.115, .125], [.12, .165], [.07, .2], [.045, .24], [0, .245]], .012), tien([dx, dy - .33, dz], [[0, -.21], [.12, -.21], [.125, -.15], [.09, -.12], [0, -.12]], .012)], { o: .024, k: .01, bong: .6, sai: .003 }); m.mieng('den', 'kinh', [KD], { o: .03, sang: .29, bong: .8, vet: 0, non: 0, sai: .003 });
  m.ong('den', 'sat', dayDeu(8).map(t => { const a = t * PI; return [[dx + cos(a) * .1, dy - .13 + sin(a) * .14, dz], [0, 0, 1], .015]; }), { canh: 5, mo: 180, bong: .5 });
  for (const a of [0, 90, 180, 270]) { const h = [sin(a * D), 0, cos(a * D)]; const T_ = [h[2], 0, -h[0]]; m.tam('den', 'lua', [-1, -.5, 0, .5, 1], dayDeu(6), (u, t) => { const k = cham(KD, [0, 1, 2].map(i => TD[i] + T_[i] * u * (.05 * sin(PI * t ** .55) ** .8 + .001) + (i === 1 ? -.41 + .15 * t : 0) + T_[i] * .012 * sin(t * 5)), h, .5); return ra(k.p, h, .014 * (1 - u * u) - .003); }, { sang: .29, ao: .9, vet: 0 }); const h2 = [sin((a + 45) * D), 0, cos((a + 45) * D)]; m.ong('den', 'sat', [-.14, -.03, .05, .13].map((y, i) => [[dx + h2[0] * [.11, .137, .132, .11][i], dy - .33 + y, dz + h2[2] * [.11, .137, .132, .11][i]], h2, .012]), { canh: 3, mo: 150, bong: .5 }); }
  // cây liềm cán dài
  const [lx, , lz] = TL, LT = 1.5; m.ong('liem', 'can', dayDeu(5).map(t => [[lx + .012 * sin(t * 7), tron(.03, LT, t), lz], [0, 0, 1], .038 - .004 * sin(t * 9)]), { canh: 7, mo: 180 });
  { const H = chuan([-1, 0, .45]), n = chuan(tich(H, [0, 1, 0])), O = [lx, LT - .37, lz], RO = .33, b = (t, k, c) => { const a = tron(100, -14, t) * D, r = RO - k * .125 * (1 - t) ** .6 + .0; return [0, 1, 2].map(i => O[i] + H[i] * cos(a) * r * 1.12 + (i === 1 ? sin(a) * r : 0) + n[i] * c); };
    for (const d of [1, -1]) m.tam('liem', 'thep', dayDeu(12), [0, .3, 1], (t, k) => b(t, k, d * .022 * (k === 1 ? 0 : k > .5 ? .5 : k < .1 ? .5 : 1) * (1 - .5 * t)), { lat: d, bong: .75, vet: 0, nhom: 'luoi' }); m.ong('liem', 'sat', dayDeu(12).map(t => { const p = b(t, 0, 0), a = tron(100, -14, t) * D; return [p, chuan(H.map((v, i) => v * cos(a) + (i === 1 ? sin(a) : 0))), .024 * (1 - .75 * t)]; }), { canh: 4, mo: 120, bong: .6, vet: 0 });
    m.mieng('liem', 'mo2', [que([lx, LT - .14, lz], [lx, LT - .01, lz], .058, .054)], { o: .026, sai: .004 }); }
  m.diem = { cao: 1.93, tam: [0, .72, 0], mieng: [.03, 1.0, .44], tay: [-1.14, 1.2, .4], beo: .62, den: [dx, +(dy - .33).toFixed(3), dz] };
  await m.xong();
}
