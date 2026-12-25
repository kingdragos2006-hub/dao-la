// ===== Dây Phơi (thú canh, một dáng): hai cọc tre căng dây, cái áo kẻ xanh có mắt miệng treo bằng hai kẹp gỗ, hai chiếc tất =====
// Theo hình vẽ phoi() trong gamenow/art3.js: x = (X - 100) * .0097, y = (190 - Y) * .0097. Lưng áo, lòng áo, miếng vá sau lưng, ụ đất chân cọc là tự nghĩ.
// Khớp: than mang hai cọc với dây; ao (trục ngay trên dây) mang cả cái áo, dau nằm trong ao cùng trục; tayT, tayP là hai tay áo; vat: nửa dưới áo (uốn mềm theo dau). Riêng: tatT, tatP hai chiếc tất (trục trên dây), noT, noP dải vải buộc cọc; chanT, chanP là hai ụ đất.
import { Mo, xuat, cau, que, hop, tien, khoet, tuy, chi, mtx, nhieu, congQua } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, atan2, sqrt, floor, round, sign } = Math, D = PI / 180;
const MAU = { vai: '#f7f2e4', lot: '#cdd5d8', xanh: '#5f93cf', dam: '#3b629a', tre: '#8fae4e', tre2: '#5c7a2c', tre3: '#d9d08c', la: '#6f9a3c', day: '#e8cf9a', co: '#fffdf3', do: '#e4574c', luc: '#57a99a', trang: '#fffdf4', muc: '#2a1820', kep: '#f0b42e', kep2: '#a96a14', bac: '#c9d2d6', mieng: '#5a1a1c', luoi: '#e4707a', ma: '#eb9a90', gio: '#a7e3d6', gio2: '#79c7b8', dat: '#a9794a', dat2: '#7d5632', co2: '#7fa845' };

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

// ---- mắt ---- (sang giữ dưới .3: trên mức đó vật liệu đất coi là lửa và làm rung)
const khung = (f, x, y, bot = 1) => { const q = cham(f, [x, y, 0], [0, 0, 1]), n = chuan([q.n[0] * bot, q.n[1] * bot, q.n[2]]), M = mtx(xoayTheo(n)); return { p: q.p, n, M, dat: (u, v) => q.p.map((t, j) => t + M[j * 3] * u + M[j * 3 + 1] * v), len: (u, v, h) => ra(cham(f, q.p.map((t, j) => t + M[j * 3] * u + M[j * 3 + 1] * v), n, .5).p, n, h) }; };
const vom = (u, v, a, b, h) => h * sqrt(max(0, 1 - (u / a) ** 2 - (v / b) ** 2));
function matNham(m, k, f, da, rx, ry, h, vo = -.25) { // mí khép: vòm da che hết mắt, một nét cong
  m.vien('nham', da, f, k.p, k.n, rx, ry, h, { canh: 16, vong: [1.04, .95, .7, .001], vet: 1, ao: .72 });
  m.ong('nham', 'muc', dayDeu(10, -1, 1).map(t => { const u = t * rx * .8, v = ry * (vo - .26 + .52 * t * t); return [k.len(u, v, vom(u, v, rx, ry, h) - .001), chuan(k.n.map((q, j) => q + k.M[j * 3] * u * 3 + k.M[j * 3 + 1] * v * 3)), .019 - abs(t) * .008]; }), { canh: 4, bong: .4, vet: 0 });
}
const conDat = (m, khop, mau, f, D2, r, o = {}) => { const P = dayDeu(o.n || 8).map(t => { const [x, y] = o.cong ? o.cong(t) : giua(D2, t), q = cham(f, [x, y, 0], [0, 0, o.sau ? -1 : 1]); return [ra(q.p, q.n, o.nhoi || 0), q.n, typeof r === 'function' ? r(t) : r * (1 - .45 * abs(2 * t - 1) ** 3)]; }); m.ong(khop, mau, P, { ao: .6, ...o }); };
const bac2 = (a, b, c) => t => a.map((v, i) => (1 - t) ** 2 * v + 2 * t * (1 - t) * b[i] + t * t * c[i]);

// chiếc lá mập nhọn đầu từ a tới b, phap: hướng mặt lá, cg: độ võng
const la3 = (khop, mau, a, b, rong, phap, cg = 0) => { const u0 = b.map((v, i) => v - a[i]), t0 = chuan(u0), e = chuan(tich(phap, t0)), n = tich(t0, e); m.tam(khop, mau, dayDeu(5).slice(0, -1), [0, .3, .65, 1], (u, v) => { const g = u * 2 * PI, w = v > .98 ? .06 : .45 + .55 * sin(PI * min(1, v * .8 + .2)); return a.map((q, i) => q + u0[i] * v + e[i] * cos(g) * rong * w + n[i] * (sin(g) * .012 * w + cg * v * v)); }, { kin: 1, vet: 0, ao: .5 }); };

const m = dung('phoi', { k: .03, bong: .22 }), YD = x => 1.475 + .085 * (x / .85) ** 2, CO = .843, VAI = [.34, 1.25, 0], MY = .885; // YD: độ cao dây; CO: chỗ hai cọc
m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .14, 0]).khop('ao', 'than', [0, 1.475, 0]).khop('dau', 'ao', [0, 1.475, 0]).khop('mat', 'dau', [0, MY, .24]).khop('nham', 'dau', [0, MY, .24]).khop('vat', 'dau', [0, .56, 0]);
m.khop('tayT', 'dau', VAI).khop('tayP', 'dau', [-VAI[0], VAI[1], VAI[2]]).khop('tatT', 'than', [.61, YD(.61), 0]).khop('tatP', 'than', [-.61, YD(.61), 0]).khop('noT', 'than', [CO, .5, 0]).khop('noP', 'than', [-CO, .44, 0]).khop('chanT', 'goc', [CO - .04, .06, 0]).khop('chanP', 'goc', [-CO + .04, .06, 0]);
m.roi = [/^(tay|tat|no)/, /^(ao|dau|vat|tay|tat)/]; // không in bóng khe của thứ sẽ đung đưa đi chỗ khác

// ---- cái áo: ống vải rỗng, phồng gió, càng xuống gấu càng nhiều nếp ----
const P2 = 2.5, bac = (B, y) => { for (let i = 1; i < B.length; i++) if (y >= B[i][0] || i === B.length - 1) { const [a, u] = B[i - 1], [b, v] = B[i]; return u + (v - u) * em(0, 1, (y - a) / (b - a)); } };
const RONG = [[1.5, .33], [1.25, .4], [.95, .395], [.65, .42], [.2, .505]], SAU = [[1.5, .055], [1.36, .1], [1.15, .185], [.85, .225], [.5, .235], [.2, .265]], LZ = y => .045 * em(.7, .15, y) + .012 * em(1.4, 1, y), LX = y => .03 * em(.7, .1, y);
const nep = (g, y) => (.074 * (.55 + .45 * sin(g) ** 2) * em(.86, .12, y) * (cos(7 * g + 1.1 * y + .9) * .85 + cos(4 * g + 2) * .25) + .004 * em(.95, 1.25, y) * cos(9 * g)) / hypot(bac(RONG, y) * cos(g), bac(SAU, y) * sin(g)); // nếp gấp tính theo bề dày thật để hai bên hông không bị xé
const vai = x => 1.485 - max(0, abs(x) - .265) * .98, gau = g => .2 + .034 * cos(7 * g + 1.3) + .016 * cos(3 * g);
const tho = (x, y, z, day = 0) => { const W = bac(RONG, y), S = bac(SAU, y), X = (x - LX(y)) / W, Z = (z - LZ(y)) / S; return (abs(X) ** P2 + abs(Z) ** P2) ** (1 / P2) - 1 - nep(atan2(Z, X), y) + (day ? day / hypot(W * X, S * Z) * hypot(X, Z) : 0); };
const ong_ = (x, y, z, day) => { const e = .012, v = tho(x, y, z, day), g = hypot(tho(x + e, y, z, day) - v, tho(x, y + e, z, day) - v, tho(x, y, z + e, day) - v) / e; return [v / max(g, 1.6) * .95, atan2((z - LZ(y)) / bac(SAU, y), (x - LX(y)) / bac(RONG, y))]; }; // chia cho độ dốc để vải dày đều ở mọi nếp
const AOD = tuy((x, y, z) => smax(ong_(x, y, z)[0], (y - vai(x)) * .75, .05), [-.6, .1, -.38], [.6, 1.5, .4]); // áo đặc, để dán đồ lên
const LO = (x, y, z) => { const t = em(-.05, .05, z), h = tron(.1, .22, t), a = x / .235, b = (y - 1.485) / h; return (hypot(a, b) - 1) * h * .8; }; // lỗ cổ
const AOV = tuy((x, y, z) => { const [d, g] = ong_(x, y, z), ngoai = smax(d, (y - vai(x)) * .75, .05), trong = smax(ong_(x, y, z, .09)[0], (y - vai(x) + .06) * .75, .04); return smax(smax(smax(ngoai, -trong, .03), (gau(g) - y) * .85, .035), -LO(x, y, z), .03); }, AOD.lo, AOD.hi);
const VAT = { khop2: 'vat', tron: (x, y) => min(1, max(0, (.65 - y) / .55)) };
m.mieng('dau', 'vai', [AOV], { o: .033, non: .003, sai: .0034, ...VAT });
// điểm trên mặt áo theo góc quanh áo g và độ cao y
const tren = (g, y) => { const W = bac(RONG, y), S = bac(SAU, y), c = cos(g), s = sin(g), k = (1 + nep(g, y)) / (abs(c) ** P2 + abs(s) ** P2) ** (1 / P2), p = [LX(y) + W * c * k, y, LZ(y) + S * s * k]; return { p, n: huong(AOD, p) }; };
// sọc xanh: con đất dẹt chạy dọc từ cổ, vai xuống gấu
for (let i = 0; i < 18; i++) { const g = (i + .5) / 18 * 2 * PI; let y = 1.44; for (; y > .5; y -= .01) { const { p } = tren(g, y); if (y < vai(p[0]) - .035 && LO(...p) > .06 && !(abs(p[0]) > .335 && y > .93)) break; } const y1 = gau(g) + .014, sau = sin(g) > 0 && abs(tren(g, .6).p[0]) < .13; // sọc nào chạy sau miệng thì cắt làm hai khúc
  for (const [a, b, k] of sau ? [[y, .645, 5], [.545, y1, 5]] : [[y, y1, 8]]) m.ong('dau', 'xanh', dayDeu(k).map(t => { const { p, n } = tren(g, tron(a, b, t ** 1.25)); return [ra(p, n, .003), n, .026]; }), { canh: 3, cao: .5, ao: .5, ...VAT }); }
// cổ áo: vành vải trắng vòng từ kẹp này sang kẹp kia, trước trễ sau cao
m.ong('dau', 'co', dayDeu(26).map(t => { const a = t * 2 * PI, s = sin(a), x = .25 * cos(a), h = s > 0 ? .245 : .115, y = 1.468 - h * abs(s) ** 1.0, q = cham(AOD, [x, min(y, vai(x) - .012), 0], [0, 0, s >= 0 ? 1 : -1], .5), n = chuan([cos(a) * .5, .25, (s > 0 ? 1 : -1) * min(1, abs(s) * 3)]); return [ra([x, y, abs(s) < .02 ? 0 : q.p[2] * min(1, abs(s) * 4)], n, .0), n, .052]; }), { canh: 6, mo: 180, kin: 1, cao: .75, ao: .5 });
// tay áo
for (const [t, s] of [['T', 1], ['P', -1]]) {
  const A = [.225, 1.335, 0], u = chuan([.69, -.72, .05]), w = [-u[1], u[0], 0].map(v => v / hypot(u[0], u[1])), nz = tich(u, w), L = .615, R = q => tron(.155, .122, q), Z = q => tron(.13, .098, q);
  const cb = (x, y, z) => { x = x * s - A[0]; y -= A[1]; z -= A[2]; const l = x * u[0] + y * u[1] + z * u[2], v = x * w[0] + y * w[1], h = x * nz[0] + y * nz[1] + z * nz[2], q = min(1, max(0, l / L)), a = abs(v) / R(q), b = abs(h) / Z(q), r = max(1e-4, (a ** 2.3 + b ** 2.3) ** (1 / 2.3)), g = atan2(h / Z(q), v / R(q)); return [(r - 1 - .06 * q * cos(5 * g + 1) - .035 * (1 - q) * cos(4 * g)) * .1, l]; };
  const lo = s > 0 ? [.1, .74, -.2] : [-.8, .74, -.2], hi = s > 0 ? [.8, 1.52, .22] : [-.1, 1.52, .22];
  const DAC = tuy((x, y, z) => { const [d, l] = cb(x, y, z); return smax(d, max(-l, l - L), .05); }, lo, hi), ONG = tuy((x, y, z) => { const [d, l] = cb(x, y, z); return smax(smax(d, max(-l, l - L), .035), -smax(d + .052, .3 - l, .04), .025); }, lo, hi);
  m.mieng('tay' + t, 'vai', [ONG], { o: .034, non: .003, sai: .005 });
  const mat = (g, l) => { const h = [0, 1, 2].map(i => (w[i] * cos(g) + nz[i] * sin(g)) * (i ? 1 : s)), o = [(A[0] + u[0] * l) * s, A[1] + u[1] * l, A[2] + u[2] * l], q = cham(DAC, o, h, .3); return q; };
  for (let i = 0; i < 7; i++) { const g = (i + .5) / 7 * 2 * PI, P = []; for (const l of dayDeu(5, .06, .53)) { const q = mat(g, l); if (AOD.d(...q.p) > -.01 || P.length) P.push([ra(q.p, q.n, -.003), q.n, .024]); } if (P.length > 2) m.ong('tay' + t, 'xanh', P, { canh: 2, cao: .55, ao: .5 }); }
  m.ong('tay' + t, 'dam', dayDeu(16).map(k => { const q = mat(k * 2 * PI, .565), n = q.n; return [ra(q.p, n, -.012), n, .046]; }), { canh: 4, mo: 95, kin: 1, cao: .75, ao: .5 });
}

// ---- mặt mũi trên ngực áo ----
for (const s of [1, -1]) {
  const k = khung(AOD, s * .175, MY, .7), R = .128, H = .036, nx = s > 0 ? -.012 : .024; m.vien('mat', 'muc', AOD, k.p, k.n, R * 1.16, R * 1.18, .018, { canh: 20, vong: [1.05, .96, .8] }); m.vien('mat', 'trang', AOD, k.p, k.n, R, R * 1.02, H, { canh: 20, vong: [1.04, .95, .75, .4, .001], bong: .85, sang: .05 });
  m.vien('mat', 'muc', AOD, k.dat(nx, -.002), k.n, .072, .08, .009, { canh: 16, vong: [1.04, .92, .5, .001], bong: .95, nen: [[nx, 0, R * 1.02, R * 1.04, H]] }); m.vien('mat', 'trang', AOD, k.dat(nx - .024, .03), k.n, .025, .026, .009, { canh: 10, vong: [1.04, .9, .001], bong: .9, sang: .25, nen: [[nx - .024, .03, R * 1.02, R * 1.04, H], [-.024, .03, .072, .08, .009]] });
  matNham(m, k, AOD, 'vai', .152, .15, .062, -.15); const q = khung(AOD, s * .325, .7, .8); m.vien('dau', 'ma', AOD, q.p, q.n, .07, .043, .012, { canh: 14, vong: [1.05, .9, .5, .001], ao: .7, ...VAT });
}
{ const tr = x => .672 + .02 * (x / .14) ** 2, du = x => .672 - .148 * sqrt(max(0, 1 - (x / .146) ** 2)) + .02 * (x / .14) ** 2; m.mang('dau', 'mieng', AOD, -.14, .14, tr, du, .019, { nu: 12, bong: .5, ...VAT });
  const q = khung(AOD, 0, .567, 1); m.vien('dau', 'luoi', AOD, q.p, q.n, 0.076, .036, .031, { canh: 14, vong: [1.03, .8, .4, .001], bong: .5, ...VAT });
  m.ong('dau', 'muc', dayDeu(24).map(t => { const a = t * 2 * PI, x = .146 * cos(a), y = sin(a) > 0 ? tr(x) + .004 : du(x) - .004, q = cham(AOD, [x, y, 0], [0, 0, 1]); return [ra(q.p, q.n, .008), q.n, .018]; }), { canh: 3, kin: 1, vet: 0, ao: .7, ...VAT }); }
// miếng vải bốn cạnh khâu lên áo: d 1 trước, -1 sau; q: góc nghiêng
const manh = (mau, c, hx, hy, d, q, h, o = {}) => { const V = [-1.12, -1, -.86, -.3, .3, .86, 1, 1.12], C = cos(q), S = sin(q), diem = (a, b, kh) => { const x0 = a * hx, y0 = b * hy * (o.day && b < 0 ? 1 - .28 * a * a : 1), w = cham(AOD, [c[0] + x0 * C - y0 * S, c[1] + x0 * S + y0 * C, 0], [0, 0, d], .7); return { p: ra(w.p, w.n, kh), n: w.n }; }; const f = (u, v) => { const a = min(1, max(-1, u)), b = min(1, max(-1, v)), bien = abs(u) > 1 || abs(v) > 1; return diem(a, b, bien ? -.015 : h * (max(abs(a), abs(b)) > .95 ? .55 : 1)).p; };
  m.tam('dau', mau, V, V, f, { lat: d, ao: .5, ...VAT, phap: (u, v, n) => { const w = diem(min(1, max(-1, u)), min(1, max(-1, v)), 0).n, e = [C * u * (abs(u) > .95) - S * v * (abs(v) > .95), S * u * (abs(u) > .95) + C * v * (abs(v) > .95), 0]; return chuan(w.map((t, i) => t + e[i] * .8)); } }); return diem; };
{ const p = manh('xanh', [.225, .375], .108, .1, 1, -.04, .024, { day: 1 }); m.ong('dau', 'dam', dayDeu(5, -1, 1).map(a => { const q = p(a * .98, .84, .026); return [q.p, q.n, .021]; }), { canh: 3, ao: .6, ...VAT }); }
{ const p = manh('day', [-.09, .74], .125, .115, -1, .2, .02); const chi_ = (a, b, x, y) => m.ong('dau', 'do', [p(a, b, .016), p((a + x) / 2, (b + y) / 2, .024), p(x, y, .012)].map(q => [q.p, q.n, .012]), { canh: 2, vet: 0, ao: .7, ...VAT }); for (const i of [-.5, .5]) { chi_(i, .8, i + .08, 1.2); chi_(i, -.8, i - .08, -1.2); chi_(.8, i, 1.2, i + .08); chi_(-.8, i, -1.2, i - .08); } }

// ---- kẹp gỗ: hai thanh áp trước sau, lò xo giữa ----
const kep = (kh, x, y, co, dz, g = 0) => { for (const d of [1, -1]) { const X = [-d * 5, 0, g], c = [x, y, d * dz]; m.mieng(kh, 'kep', [hop(c, [.054 * co, .165 * co, .026 * co + .004], .016 * co, { xoay: X }), khoet(hop([x, y + .02 * co, d * (dz + .034 * co)], [.08 * co, .016 * co, .014], .006, { xoay: X }))], { o: .026, k: .01, non: .003, sai: .004, bong: .35 }); if (d > 0) m.ong(kh, 'kep2', [[x, y - .14 * co, dz + .021 * co], [x, y - .02 * co, dz + .028 * co], [x, y + .14 * co, dz + .035 * co]].map(p => [p, [0, 0, 1], .014 * co]), { canh: 3, vet: 0, ao: .6 }); }
  m.ong(kh, 'bac', dayDeu(10).map(t => { const a = t * 2 * PI, s = [cos(a), 0, sin(a)], p = [x + cos(a) * .062 * co, y + .02 * co, sin(a) * (dz + .034 * co)]; return [p, s, .014]; }), { canh: 2, mo: 110, kin: 1, bong: .8, vet: 0, ao: .5 }); };
kep('ao', .262, 1.455, 1, .1, -4); kep('ao', -.262, 1.455, 1, .1, 5);

// ---- cọc tre, dây, ụ đất ----
for (const [t, s] of [['T', 1], ['P', -1]]) {
  const H = s > 0 ? 1.82 : 1.86, dot = s > 0 ? [.32, .88, 1.38] : [.24, .78, 1.33], tim = y => [s * (CO - .012 + .014 * y), .02 * sin(y * 2.1 + s)], W = [.06, ...dot, H - .012, H];
  const bk = y => { const r = .066 - .004 * y; return y > H - .006 ? r - .01 : r; };
  const f = (u, y) => { const [x, z] = tim(y), a = u * 2 * PI, r = bk(y); return [x + sin(a) * r, y, z + cos(a) * r]; }; m.tam('than', 'tre', dayDeu(10).slice(0, -1), W, f, { kin: 1, bong: .5, ao: .35 }); m.bongGia('than', que([s * CO, 0, 0], [s * CO, H, 0], .06));
  const [hx, hz] = tim(H); m.tam('than', 'tre3', dayDeu(10).slice(0, -1), [1, .62, .5], (u, r) => { const a = u * 2 * PI, R = (bk(H) + .002) * r; return [hx + sin(a) * R, H + (r > .9 ? -.002 : r > .55 ? .008 : -.03), hz + cos(a) * R]; }, { kin: 1, vet: 0, ao: .7 }); m.tam('than', 'tre2', dayDeu(8).slice(0, -1), [.55, .001], (u, r) => { const a = u * 2 * PI, R = bk(H) * r; return [hx + sin(a) * R, H - .012, hz + cos(a) * R]; }, { kin: 1, vet: 0, phap: () => [0, 1, 0], ao: .35 });
  for (const d of dot) { const [x, z] = tim(d); m.ong('than', 'tre2', dayDeu(10).map(k => { const a = k * 2 * PI, n = [sin(a), 0, cos(a)]; return [[x + n[0] * .064, d, z + n[2] * .064], n, .019]; }), { canh: 3, kin: 1, cao: .95, ao: .5 }); }
  // dây quấn hai vòng quanh cọc rồi thắt nút
  { const [x, z] = tim(1.56); m.ong('than', 'day', dayDeu(18).map(k => { const a = k * 4 * PI, n = [sin(a), 0, cos(a)]; return [[x + n[0] * .069, 1.535 + k * .055, z + n[2] * .069], n, .024]; }), { canh: 2, mo: 110, ao: .5 }); m.mieng('than', 'day', [cau([x - s * .075, 1.56, z + .02], [.036, .04, .036]), que([x - s * .06, 1.55, z + .05], [x - s * .07, 1.44, z + .085], .02, .024)], { o: .026, non: .003, sai: .004 }); }
  // ụ đất, cỏ
  m.mieng('chan' + t, 'dat', [cau([s * (CO - .075), 0, 0], [.155, .15, .22]), cau([s * (CO - .1), 0, .13], [.09, .08, .09]), khoet(hop([0, -.2, 0], [2, .2, 2], .001))], { o: .04, k: .05, non: .012, sai: .006, bong: .15 });
  m.mieng('chan' + t, 'bac', [cau([s * (CO + .0), .045, -.17], [.055, .045, .05])], { o: .03, non: .006, sai: .005 });
  for (const [a, z, h] of s > 0 ? [[-.14, .1, .2], [-.12, -.12, .16]] : [[-.15, .08, .19]]) for (const g of [-1, 0, 1]) la3('chan' + t, 'co2', [s * (CO + a), .07, z], [s * (CO + a) + g * .07, .07 + h * (1 - abs(g) * .25), z + .03 * g + .02], .024, [0, 0, 1], .02);
}
m.ong('than', 'day', dayDeu(16, -1, 1).map(t => { const x = t * (CO - .05); return [[x, YD(x), .0], [0, 0, 1], .026]; }), { canh: 6, mo: 180, ao: .5 });
// cành lá tre còn sót trên cọc phải của nó
{ const o = [-CO, 1.73, .04]; m.ong('than', 'tre2', [o, [-CO + .015, 1.785, .11], [-CO + .02, 1.82, .16]].map((p, i) => [p, [1, .3, 0], .018 - i * .003]), { canh: 4, mo: 170 }); for (const [b, r] of [[[-.69, 1.93, .27], .046], [[-.945, 1.89, .29], .042], [[-.8, 1.72, .35], .044]]) la3('than', 'la', [-CO + .02, 1.815, .155], b, r, [0, .7, 1], .03); }

// ---- hai chiếc tất ----
for (const [t, s, mau] of [['T', 1, 'luc'], ['P', -1, 'do']]) { const x = s * .61, y0 = YD(.61) + .015, d = chuan([s * .72, -.12, .7]), got = [x, 1.205, 0], mui = ra(got, d, .13), bx = (a, r, z) => [x, a, 0];
  const chan_ = tuy((X, Y, Z) => { const k = em(1.5, 1.25, Y), a = abs(X - x) - .078 + .045, b = abs(Z) - .058 + .045, c = abs(Y - 1.36) - .16 + .02; return smax(hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - .045 - .006 * k, c - .02, .03); }, [x - .1, 1.18, -.08], [x + .1, 1.54, .08]);
  m.mieng('tat' + t, mau, [chan_, cau(got, [.08, .078, .068]), que(got, mui, .07, .064)], { o: .03, k: .05, non: .004, sai: .0045 });
  const vongTat = (y, r, mau2, k = 0) => m.ong('tat' + t, mau2, dayDeu(14).map(q => { const a = q * 2 * PI, h = [cos(a), 0, sin(a)], w = cham(chan_, [x, y, 0], h, .2); return [ra(w.p, w.n, -.004 + k), w.n, r]; }), { canh: 2, kin: 1, cao: .7, ao: .5 }); vongTat(1.4, .025, 'co'); vongTat(1.31, .025, 'co');
  m.ong('tat' + t, 'co', dayDeu(12).map(q => { const a = q * 2 * PI, c = ra(got, d, .105), e = chuan(tich(d, [0, 1, 0])), f = tich(e, d), h = e.map((v, i) => v * cos(a) + f[i] * sin(a)); return [ra(c, h, .064), h, .026]; }), { canh: 3, kin: 1, cao: .6, ao: .5 });
  kep('tat' + t, x, y0 + .0, .62, .072, s * 6); }

// ---- dải vải màu gió buộc cọc (thay mấy nét gió trong hình vẽ) ----
for (const [kh, s, y, L] of [['noT', 1, .5, .36], ['noT', 1, .5, .27], ['noP', -1, .44, .36], ['noP', -1, .44, .25]]) { const ng = L > .3, o = [s * (CO - .06), y, -.03], d0 = chuan([-s * (ng ? .35 : .62), ng ? .1 : -.42, -1]); const tim = t => { const w = .035 * sin(t * 7 + (ng ? 0 : 2)) * t; return [o[0] + d0[0] * L * t, o[1] + d0[1] * L * t + w - .06 * t * t, o[2] + d0[2] * L * t]; }, r = t => .018 + .034 * em(0, .35, t);
  for (const k of [1, -1]) m.tam(kh, k > 0 ? 'gio' : 'gio2', [-1, 0, 1], dayDeu(8), (u, t) => { const c = tim(t), e = chuan([-d0[2], 0, d0[0]]); return ra(ra(c, e, u * r(t) * (t > .99 ? 1.15 : 1)), [0, 1, 0], k * .009 * (1 - u * u * .9)); }, { lat: s > 0 ? k : k, vet: 0, ao: .6 }); }
for (const [kh, s, y] of [['noT', 1, .5], ['noP', -1, .44]]) { m.ong(kh, 'gio2', dayDeu(12).map(k => { const a = k * 2 * PI, n = [sin(a), 0, cos(a)]; return [[s * (CO - .006) + n[0] * .068, y, n[2] * .068], n, .028]; }), { canh: 3, kin: 1, ao: .5 }); m.mieng(kh, 'gio', [cau([s * (CO - .062), y, -.045], [.036, .04, .036])], { o: .026, non: .002, sai: .004 }); }

m.diem = { cao: 1.86, tam: [0, .85, .02], mieng: [0, .62, .3], tay: [.7, .87, .05], beo: .85 };
await m.xong();
