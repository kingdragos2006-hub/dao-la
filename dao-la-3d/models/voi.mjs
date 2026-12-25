// ===== Ông Bình Vôi: bình vôi men ngọc già tuổi, quai vòng trên đầu, miệng bình đóng cục vôi trắng, mày râu bạc, cầm que vôi =====
// Theo hình vẽ voi() trong gamenow/art3.js. Thú câu đố, chỉ một dáng. Lưng không có trong hình: dán lá trầu quả cau nổi như bình vôi thật.
// Cả cái bình là dau (trục ngang vai nên gật, lắc được mà tay chân đứng yên). Khớp riêng: rau (chòm râu, đung đưa x, z), riaT, riaP (hai vế ria, vểnh bằng z), que (que vôi trong tay trái, xoay x, z), voi (cục vôi ở miệng bình, co giãn)
import { Mo, xuat, cau, que, hop, tien, day, khoet, tuy, mtx, nhieu } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, atan2, sqrt, floor, round } = Math, D = PI / 180;
const MAU = { men: '#a9c0a2', men2: '#6c8a72', men3: '#d3e3cc', men4: '#54755c', ran: '#5f7d66', dat: '#8a6248', voi: '#fffdf3', voi2: '#e4decb', lo: '#3b2a2c', muc: '#2a1820', go: '#c9a052', go2: '#8f6a2e', do: '#c8322b', ma: '#cf9d84' };

// ---- đồ nghề nhỏ (như trong models/rom.mjs, models/mocau.mjs) ----
const em = (a, b, v) => { v = min(1, max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); }, tron = (a, b, t) => a + (b - a) * t;
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; };
const chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); }, ra = (p, n, k) => p.map((v, i) => v + n[i] * k), tich = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, dayDeu = (n, a = 0, b = 1) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
const huong = (f, p) => { const e = .004; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.2) => { h = chuan(h); let t = xa; for (let i = 0; i < 140; i++) { const d = f.d(...o.map((v, j) => v + h[j] * t)); if (d < .0004) break; t -= d * .75; } const p = ra(o, h, t); return { p, n: huong(f, p) }; }; // đi từ ngoài vào theo hướng h, chạm mặt khối ở đâu
const xoayTheo = n => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, 0];
const cong = (P, t) => { const x = min(.99999, max(0, t)) * (P.length - 1), i = floor(x), f = x - i, a = P[max(0, i - 1)], b = P[i], c = P[i + 1], d = P[min(P.length - 1, i + 2)]; return b.map((v, k) => .5 * (2 * v + (c[k] - a[k]) * f + (2 * a[k] - 5 * v + 4 * c[k] - d[k]) * f * f + (3 * v - a[k] - 3 * c[k] + d[k]) * f * f * f)); }; // đường cong mềm qua các điểm

/* Mo có thêm mấy kiểu miếng dựng lưới thẳng: tam (tấm theo hàm f(u, v)), ong (con đất dán theo đường), vien (viên dẹt ấn lên mặt khối), mang (mảng giữa hai mép), bongGia (khối chỉ để tính chỗ tối) */
function dung(id, o = {}) {
  const m = new Mo(id, { mau: MAU, o: .036, k: .05, non: .006, bong: .3, sai: .0042, ...o }), VE = [], GIA = []; let nay = null;
  const ten = p => m.xuong_[p.kh].ten, boQua = (a, b) => b === 'nham' && a !== 'nham' || a === 'nham' && b === 'mat' || (m.roi || []).some(r => r.test(b) && !r.test(a));
  m.chung = (x, y, z) => { let d = 1e9; for (const q of [...m.mieng_, ...GIA]) { const b = hypot(max(q.lo[0] - x, 0, x - q.hi[0]), max(q.lo[1] - y, 0, y - q.hi[1]), max(q.lo[2] - z, 0, z - q.hi[2])); if (b >= d || b >= .5 || (nay && boQua(nay, q.ten || (q.ten = ten(q)))) || q.tru && q.tru === m.dangVe) continue; const v = q.d(x, y, z) + (q.them || 0); if (v < d) d = v; } return d; };
  m.bongGia = (khop, p, o = {}) => GIA.push({ ...p, ten: khop, ...o });
  const toi = (p, n) => { let oc = 0; for (const [h, w] of [[.025, 1], [.06, .8], [.12, .6], [.22, .42], [.36, .28]]) { const d = min(m.chung(...ra(p, n, h)), p[1] + n[1] * h + .01); oc += min(1, max(0, (h - d) / h)) * w; } return min(1, max(.12, 1 - oc / 3.1 * 1.25)); };
  const cho = (khop, mau, o) => { const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), k2 = o.khop2 ? m.ix(o.khop2) : kh; return (V, p, n, s, c2) => { V.push([...p, ...n, ...(c2 || c), s, o.bong ?? .3, o.sang || 0, kh, k2, o.khop2 ? min(1, max(0, o.tron(...p))) : 0, o.vet ?? 1]); }; };
  m.tam = (khop, mau, U, W, f, o = {}) => VE.push((V, T) => { nay = khop; m.dangVe = o.nhom; const dat = cho(khop, mau, o), b0 = V.length, nu = U.length, e = o.e || .003, lat = o.lat || 1;
    for (const v of W) for (const u of U) { const p = f(u, v), d = (a, b) => a.map((t, i) => t - b[i]), u1 = o.kin ? u + e : min(U[nu - 1], u + e), u0 = o.kin ? u - e : max(U[0], u - e), v1 = min(W[W.length - 1], v + e), v0 = max(W[0], v - e); let n = chuan(tich(d(f(u1, v), f(u0, v)), d(f(u, v1), f(u, v0))).map(t => t * lat)); if (o.phap) n = o.phap(u, v, n); dat(V, p, n, max(typeof o.ao === 'function' ? o.ao(u, v) : o.ao || .12, toi(p, n) * (o.toi ? o.toi(u, v) : 1)), o.son && o.son(u, v)); }
    const nk = o.kin ? nu : nu - 1; for (let j = 0; j < W.length - 1; j++) for (let i = 0; i < nk; i++) { const a = b0 + j * nu + i, b = b0 + j * nu + (i + 1) % nu, c = a + nu, g = b + nu; lat > 0 ? T.push(a, b, c, b, g, c) : T.push(a, c, b, b, c, g); } });
  // P: [điểm, hướng mặt, nửa bề ngang]
  m.ong = (khop, mau, P, o = {}) => VE.push((V, T) => { nay = khop; m.dangVe = o.nhom; const dat = cho(khop, mau, o), K = o.canh || 4, mo = (o.mo || 100) * D, b0 = V.length, L = P.length;
    P.forEach(([p, n, r], i) => { const a = P[o.kin && i === 0 ? L - 2 : max(0, i - 1)][0], b = P[o.kin && i === L - 1 ? 1 : min(L - 1, i + 1)][0], t = chuan(b.map((v, j) => v - a[j])), g = chuan(tich(t, n)), n1 = tich(g, t), dau = o.kin ? 0 : i === 0 ? -1 : i === L - 1 ? 1 : 0;
      for (let k = 0; k <= K; k++) { const w = -mo + 2 * mo * k / K, x = sin(w), y = cos(w), q = p.map((v, j) => v + (g[j] * x + n1[j] * y * (o.cao || 1)) * r), h = chuan([0, 1, 2].map(j => g[j] * x + n1[j] * y + t[j] * dau * .8)); dat(V, q, h, max(o.ao || .3, toi(q, h)) * (mo > 2 ? 1 : .66 + .34 * max(0, y))); } });
    for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const a = b0 + i * (K + 1) + k, b = a + K + 1; T.push(a, a + 1, b, a + 1, b + 1, b); }
    if (!o.kin && !o.ho) for (const [i, dao] of [[0, 0], [L - 1, 1]]) for (let k = 1; k < K; k++) { const a = b0 + i * (K + 1); dao ? T.push(a, a + k, a + k + 1) : T.push(a, a + k + 1, a + k); } });
  m.vien = (khop, mau, f, p, n, rx, ry, h, o = {}) => { const M = mtx(xoayTheo(n)), g0 = o.goc || 0, A = dayDeu(o.canh || 20).slice(0, -1), R = o.vong || [1.05, .97, .8, .45, .001];
    m.tam(khop, mau, A, [...R].reverse(), (u, q) => { const a = u * 2 * PI, q1 = min(q, 1), x0 = cos(a) * rx * q1, y0 = sin(a) * ry * q1, x = x0 * cos(g0) - y0 * sin(g0), y = x0 * sin(g0) + y0 * cos(g0), w = cham(f, p.map((v, j) => v + M[j * 3] * x + M[j * 3 + 1] * y), n, .5).p; return ra(w, n, q > 1 ? -.02 : h * sqrt(max(0, 1 - q * q))); },
      { kin: 1, lat: -1, vet: 0, ...o, phap: (u, q, k) => { if (q < .01) return n; if (q <= 1) return k; const a = u * 2 * PI + g0, x = cos(a), y = sin(a) * rx / ry; return chuan(n.map((v, j) => v * .5 + M[j * 3] * x + M[j * 3 + 1] * y)); } }); };
  m.mang = (khop, mau, f, a, b, tren_, duoi, h, o = {}) => m.tam(khop, mau, dayDeu(o.nu || 14, 0, 1), [-.12, 0, .12, .5, .88, 1, 1.12], (u, v) => { const x = tron(a, b, u), c = min(1, max(0, v)), y = tron(duoi(x), tren_(x), c), q = cham(f, [x, y, 0], [0, 0, 1]); return ra(q.p, q.n, v < 0 || v > 1 ? -.015 : h * (.35 + .65 * sin(PI * c) ** .5)); }, { vet: 0, phap: (u, v, k) => v < 0 ? [0, -.8, .6] : v > 1 ? [0, .8, .6] : k, ...o });
  const goiCu = m.goi.bind(m); m.goi = (V, T, dem) => { let c = T.length; VE.forEach((f, i) => { f(V, T); dem.push(['v' + i, (T.length - c) / 3]); c = T.length; }); nay = null; if (process.env.DEM) { const g = {}; T.forEach((t, i) => { if (i % 3 === 0) { const k = m.xuong_[V[t][12]].ten; g[k] = (g[k] || 0) + 1; } }); console.log(JSON.stringify(g)); } if (m.xoaySau) for (const v of V) { const r = m.xoaySau(m.xuong_[v[12]].ten, v); if (r) for (let i = 0; i < 6; i++) v[i] = r[i]; } return goiCu(V, T, dem); };
  m.xong = async () => { for (const p of m.mieng_) { const c = p.c; Object.defineProperty(p, 'c', { get() { nay = ten(p); return c; } }); } return xuat(m); };
  return m;
}
const conDat = (m, khop, mau, f, P, r, o = {}) => m.ong(khop, mau, dayDeu(o.n || 8).map(t => { const [x, y] = typeof P === 'function' ? P(t) : cong(P, t), q = cham(f, [x, y, 0], [0, 0, 1]); return [ra(q.p, q.n, o.nhoi || 0), q.n, r * (1 - (o.thon ?? .45) * abs(2 * t - 1) ** 3)]; }), { ao: .6, ...o });
const tronMau = (a, b, t, k = 1) => a.map((v, i) => min(255, max(0, round((v + (b[i] - v) * t) * k))));

// ============ khớp ============
const m = dung('voi'), DAU = [0, .56, 0], MAT = [0, .705, .67], VT = [.6, .56, .12], VP = [-.6, .56, .12], TAY = [.735, .6, .42], RAU = [0, .5, .71], MB = [0, 1.155, .27];
m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .2, 0]).khop('dau', 'than', DAU).khop('mat', 'dau', MAT).khop('nham', 'dau', MAT).khop('tayT', 'than', VT).khop('tayP', 'than', VP).khop('chanT', 'goc', [.26, .17, .05]).khop('chanP', 'goc', [-.26, .17, .05]);
m.khop('rau', 'dau', RAU).khop('riaT', 'dau', [.03, .52, .7]).khop('riaP', 'dau', [-.03, .52, .7]).khop('que', 'tayT', TAY).khop('voi', 'dau', MB);
m.roi = [/^tay/, /^que$/];

// ============ bình: cốt men đậm, ngoài phủ một lớp men ngọc chảy loang, đọng thành giọt gần đáy ============
const BINH = [[.0, .12], [.33, .12], [.48, .18], [.62, .33], [.69, .54], [.69, .74], [.635, .94], [.52, 1.09], [.36, 1.19], [.17, 1.24], [0, 1.25]], PB = dayDeu(48).map(t => cong(BINH, t)), binh = tien([0, 0, 0], PB.map(([r, y]) => [max(0, r), y]), .008);
const G1 = mauSo(MAU.men), G2 = mauSo(MAU.men2), G3 = mauSo(MAU.men3), G4 = mauSo(MAU.men4);
const meo = (a, y) => 1 + .006 * sin(a * 2 + 1) * sin(y * 5) + .004 * sin(a * 5 + y * 7), matB = (u, y, h = 0) => { const a = u * 2 * PI, q = cham(binh, [0, y, 0], [sin(a), 0, cos(a)]), p = ra(q.p, q.n, h), k = meo(a, y); return [[p[0] * k, p[1], p[2] * k], q.n]; }, bk = v => cong(BINH, tron(.1, 1, v));
const diemB = (u, v, h) => { const [r, y] = bk(v), [r1, y1] = bk(max(0, v - .01)), [r2, y2] = bk(min(1, v + .01)), l = hypot(r2 - r1, y2 - y1) || 1, a = u * 2 * PI, q = max(0, r + (y2 - y1) / l * h) * meo(a, y); return [sin(a) * q, y - (r2 - r1) / l * h, cos(a) * q]; };
m.tam('dau', 'men2', dayDeu(36).slice(0, -1), [0, .06, .13, .2, .27, .34, .42], (u, v) => diemB(u, v, 0), { kin: 1, bong: .75, nhom: 'binh', son: (u, v) => tronMau(G2, G4, .6 * em(.3, .05, v)) });
// mép dưới lớp men: chảy thành từng giọt dài ngắn, đầu giọt tròn phồng
const GIOT = [[.03, .1, .032], [.115, .055, .026], [.19, .12, .03], [.275, .06, .034], [.35, .1, .028], [.43, .13, .034], [.525, .06, .03], [.6, .115, .03], [.68, .05, .028], [.755, .125, .034], [.84, .07, .03], [.925, .11, .028]], chay = u => { u = (u % 1 + 1) % 1; let q = 0; for (const [c, l, w] of GIOT) { const d = abs((u - c + 1.5) % 1 - .5) / w; if (d < 1) q = max(q, l * sqrt(1 - d * d) ** .7); } return .3 - q; };
const UG = GIOT.flatMap(([c, , w]) => [-1, -.72, -.25, .25, .72].map(t => c + t * w)).concat(1 - .036).map(u => (u % 1 + 1) % 1).sort((a, b) => a - b);
const vMen = (u, k) => k < .21 ? tron(chay(u), .42, k / .21) : tron(.42, .9995, (k - .21) / .79);
const loang = (x, y, z) => .62 * nhieu(x * 2.3 + 4, y * 2.9, z * 2.3) + .38 * nhieu(x * 5.1, y * 4.3 + 9, z * 5.1);
m.tam('dau', 'men', UG, [0, .012, .05, .12, .21, .31, .41, .51, .61, .71, .81, .91, 1], (u, k) => diemB(u, vMen(u, k), k === 0 ? -.012 : .014 + .014 * em(.14, .02, k)), { kin: 1, bong: .8, nhom: 'binh', ao: .3, son: (u, k) => { const p = diemB(u, vMen(u, k), 0), g = loang(...p) + .4 * em(1.22, 1.02, p[1]) * nhieu(sin(u * 2 * PI) * 5 + 3, p[1] * 1.1, cos(u * 2 * PI) * 5), truoc = 1 - .7 * em(.2, .6, p[2]); let c = tronMau(G1, G2, .8 * em(.02, .42, g) * truoc); c = tronMau(c, G3, .75 * em(0, .38, -g)); c = tronMau(c, G3, .4 * em(.3, .6, p[2]) * em(.5, .62, p[1])); return tronMau(c, G2, .7 * em(.14, .0, k)); } }); // men loang chỗ đậm chỗ nhạt, đọng đậm ở đầu giọt; mặt để sáng cho rõ nét
m.bongGia('dau', binh, { tru: 'binh' });
m.ong('dau', 'dat', dayDeu(30).map(u => { const a = u * 2 * PI; return [[sin(a) * .36, .125, cos(a) * .36], [sin(a), -.5, cos(a)], .035]; }), { canh: 4, kin: 1, mo: 120, bong: .1 }); // vòng chân để mộc
m.tam('dau', 'dat', dayDeu(18).slice(0, -1), [0, 1], (u, v) => { const a = u * 2 * PI, r = tron(.001, .365, v); return [sin(a) * r, tron(.15, .125, v), cos(a) * r]; }, { kin: 1, bong: .1, ao: .45, phap: () => [0, -1, 0] }); // đáy bình, thấy khi đổ kềnh
for (const y of [.56, .485]) m.ong('dau', 'men4', dayDeu(48).map(u => { const [p, n] = matB(u, y, .017); return [p, n, .011]; }), { canh: 3, kin: 1, cao: .6, bong: .5, ao: .5, vet: 0, nhom: 'binh' }); // hai đường chỉ quanh bụng
// vết rạn
const ran = (P, r = .009) => m.ong('dau', 'ran', P.map(([g, y], i) => { const [p, n] = matB(g / 360, y, .014); return [p, n, r * [.6, 1, 1, .8, .5][min(4, i)]]; }), { canh: 3, cao: .6, bong: .3, ao: .7, vet: 0, nhom: 'binh' });
ran([[-47, 1.06], [-41, .98], [-49, .9], [-44, .84]], .012); ran([[-41, .98], [-33, .95]], .008); ran([[58, .62], [50, .68], [59, .75]], .011); ran([[118, .98], [126, .9], [119, .8], [130, .7]], .011); ran([[126, .9], [138, .88]], .008); ran([[-128, .62], [-137, .7], [-127, .8], [-133, .88]], .011);

// ============ quai: vòng cao từ vai này sang vai kia, ba mấu ============
const PQ = [[.42, .93, -.04], [.5, 1.2, -.055], [.485, 1.4, -.06], [.36, 1.6, -.06], [.17, 1.7, -.06], [0, 1.725, -.06], [-.17, 1.7, -.06], [-.36, 1.6, -.06], [-.485, 1.4, -.06], [-.5, 1.2, -.055], [-.42, .93, -.04]];
{ const N = 26, khung = q => { const h = chuan(cong(PQ, min(1, q + .01)).map((v, i) => v - cong(PQ, max(0, q - .01))[i])), b = [0, 0, 1], a = chuan(tich(h, b)); return [a, tich(a, h).map(v => -v)]; };
  m.tam('dau', 'men', dayDeu(10).slice(0, -1), dayDeu(N), (u, q) => { const [a, b] = khung(q), g = u * 2 * PI, r = (.078 + .05 * max(em(.16, 0.02, q), em(.84, .98, q)) + .006 * sin(q * 40)), p = cong(PQ, q); return p.map((v, j) => v + a[j] * cos(g) * r * .92 + b[j] * sin(g) * r * 1.12); }, { kin: 1, bong: .75, nhom: 'quai', son: (u, q) => { const p = cong(PQ, q), g = loang(p[0] * 1.4, p[1] * 1.4, u * .8); return tronMau(tronMau(G1, G2, .6 * em(0, .4, g)), G3, .6 * em(0, .35, -g)); } });
  m.bongGia('dau', day(PQ, .065, { n: 3 }), { tru: 'quai' });
  for (const q of [.27, .5, .73]) { const p = cong(PQ, q), [a] = khung(q), g = atan2(-a[0], a[1]) / D; m.mieng('dau', 'men2', [cau(p.map((v, j) => v + a[j] * .012), [.106, .092, .118], { xoay: [0, 0, -g] })], { o: .036, sai: .004, non: .003, bong: .7 }); } }

// ============ miệng bình: vôi quệt bao năm đóng thành cục, lỗ còn bé tí ============
{ const n = chuan([0, .84, .54]), X = [1, 0, 0], Z = tich(X, n), q = (a, r, h) => MB.map((v, i) => v + X[i] * sin(a * D) * r + Z[i] * cos(a * D) * r * .92 + n[i] * h); // góc 0 là phía trước (xuống trán)
  const cuc = [], M = [90 - asin(n[1]) / D, 0, 0], CO = .8; // CO: cỡ cả cục vôi
  for (const [a, r, h, s] of [[-8, .23, .02, .115], [30, .25, .035, .125], [68, .3, .03, .11], [105, .25, .05, .135], [150, .2, .06, .12], [192, .22, .045, .13], [236, .24, .06, .115], [272, .31, .025, .115], [318, .26, .045, .125], [10, .14, .1, .07], [70, .15, .12, .085], [135, .14, .13, .07], [190, .15, .115, .08], [248, .145, .135, .075], [310, .14, .11, .08]]) cuc.push(cau(q(a, r * CO, h * .9), [s * .86, s * .74, s * .86]));
  cuc.push(cau(q(0, 0, 0), [.21, .195, .115], { xoay: M }));
  // vôi trào xuống trán: dải to dải nhỏ, đầu dải tròn
  const chayV = [[-22, 1.03, .052], [-10, .985, .046], [1, .945, .06], [13, 1.005, .044], [23, .97, .052], [35, 1.045, .044]].map(([g, y, r]) => { const P = [1.15, tron(1.15, y, .5), y].map(t => matB(g / 360, t, .012)[0]); return [que(P[0], P[1], r * 1.25, r * .95), que(P[1], P[2], r * .95, r)]; });
  m.mieng('voi', 'voi', [cuc, chayV.flat(), khoet(que(q(0, 0, .05), q(0, 0, .4), .058, .085))], { o: .036, k: .05, sai: .0042, non: .018, bong: .14 });
  // lớp vôi cũ đã ngả màu, cứng cục, chìa ra dưới lớp vôi mới
  m.mieng('voi', 'voi2', [[-24, .29, .01, 25], [26, .33, -.01, -20], [66, .335, .0, 50], [100, .35, .01, 10], [140, .315, .03, -35], [186, .3, .03, 20], [228, .325, .02, 60], [262, .355, .0, -10], [300, .33, .0, 40]].map(([a, r, h, g], i) => hop(q(a, r * CO, h), [.088 + .017 * (i % 3), .05, .066 + .013 * (i % 2)], .032, { xoay: [M[0] - 90 + 8 * (i % 3), g, 12 - 9 * (i % 4)] })), { o: .04, k: .015, sai: .006, non: .026, bong: .08 });
  m.mieng('voi', 'lo', [cau(q(0, 0, .085), [.088, .088, .045], { xoay: M })], { o: .035, sai: .006, non: 0, bong: .05, vet: 0 });
  // vôi văng: mấy vệt trên vai và lưng bình
  for (const [g, y, rx, ry] of [[78, 1.0, .05, .035], [95, .9, .028, .022], [205, 1.05, .06, .04], [160, 1.08, .035, .028], [-100, .96, .04, .03]]) { const [p, k] = matB(g / 360, y, 0); m.vien('dau', 'voi', binh, p, k, rx, ry, .03, { canh: 10, vong: [1.05, .85, .001], bong: .15, ao: .5 }); }
}

// ============ mặt: mày râu bạc, mắt cười ============
const lon = (khop, mau, P, o = {}) => m.ong(khop, mau, dayDeu(o.n || 8).map(t => { const q = cong(P, t); return [q.slice(0, 3), chuan([q[0] * .6, .15, 1]), max(.004, q[3])]; }), { canh: 5, mo: 180, ao: .5, bong: .25, ...o });
const len = (x, y, h) => { const q = cham(binh, [x, y, 0], [0, 0, 1]); return ra(q.p, q.n, h); };
for (const s of [1, -1]) {
  conDat(m, 'mat', 'muc', binh, t => { const x = tron(-.112, .112, t); return [s * .235 + x, .672 + .082 * (1 - (x / .112) ** 2)]; }, .031, { n: 10, canh: 5, vet: 0, bong: .5, thon: .3, nhoi: .018 });
  conDat(m, 'nham', 'muc', binh, t => { const x = tron(-.1, .1, t); return [s * .235 + x, .72 - .035 * (1 - (x / .1) ** 2)]; }, .024, { n: 8, canh: 4, vet: 0, bong: .5, nhoi: .018 });
  // mày và ria: từng lọn đất vê nhọn đuôi, dán chồng nhau
  for (const [P, mau] of [[[[.09, .865, .02, .024], [.2, .92, .035, .042], [.32, .905, .04, .036], [.45, .82, .055, .006]], 'voi2'], [[[.085, .845, .03, .034], [.19, .89, .048, .05], [.31, .872, .052, .044], [.455, .8, .06, .008]], 'voi'], [[[.11, .822, .026, .02], [.2, .848, .042, .03], [.3, .832, .046, .027], [.43, .78, .058, .007]], 'voi']]) lon('dau', mau, P.map(([x, y, h, r]) => [...len(s * x, y, h), r]));
  for (const [P, mau] of [[[[.0, .56, .02, .03], [.14, .597, .045, .044], [.29, .555, .055, .038], [.45, .43, .07, .006]], 'voi2'], [[[-.01, .537, .05, .046], [.125, .562, .08, .062], [.27, .51, .085, .049], [.44, .4, .08, .008]], 'voi'], [[[.0, .505, .06, .034], [.12, .5, .095, .048], [.24, .44, .095, .039], [.385, .35, .085, .007]], 'voi']]) lon(s > 0 ? 'riaT' : 'riaP', mau, P.map(([x, y, h, r]) => [...len(s * x, y, h), r]));
  { const [x, y] = [s * .39, .62], q = cham(binh, [x, y, 0], [0, 0, 1]); m.vien('dau', 'ma', binh, q.p, q.n, .06, .036, .026, { canh: 14, vet: 1, ao: .6, vong: [1.04, .9, .5, .001], bong: .6 }); }
}
// miệng nhỏ dưới ria, rồi chòm râu dài: năm lọn chụm nhọn
{ const q = len(0, .478, .085); m.mieng('dau', 'muc', [cau(q, [.07, .036, .04])], { o: .028, sai: .005, non: 0, vet: 0 }); m.mieng('dau', 'do', [cau([q[0], q[1] - .008, q[2] + .014], [.05, .022, .034])], { o: .024, sai: .005, non: 0, vet: 0 });
  for (const [x, y0, r, y1, z, mau] of [[.1, .5, .042, .27, -.05, 'voi2'], [-.1, .5, .042, .25, -.05, 'voi2'], [.062, .455, .05, .17, .0, 'voi'], [-.066, .455, .05, .15, .0, 'voi'], [.0, .44, .056, .06, .035, 'voi']]) lon('rau', mau, [[x * .9, y0, .665 + z, r * .7], [x * 1.12, tron(y0, y1, .28), .75 + z, r * 1.15], [x * .95, tron(y0, y1, .65), .755 + z, r], [x * .5 + .01, y1, .7 + z, .006]], { n: 9 }); }

// ============ sau lưng: lá trầu, hai quả cau dán nổi ============
{ const la = (g0, y0, dai, rong, ng, mau) => { const f = (u, v) => { const t = v, w = rong * sin(PI * t ** .62) ** .85 * (t > .9 ? (1 - t) * 10 * .35 + .65 * (1 - t) * 10 : 1), a = u * w, l = (t - .5) * dai, c = cos(ng * D), s = sin(ng * D), x = a * c - l * s, y = a * s + l * c, [p, n] = matB((g0 - x / .66 / D) / 360, y0 + y, .012 + .03 * sqrt(max(0, 1 - u * u)) - .012 * em(.25, 0, abs(u))); return p; }; m.tam('dau', mau, [-1, -.6, -.2, 0, .2, .6, 1], dayDeu(8, .02, 1), f, { bong: .7, ao: .4, nhom: 'la', lat: -1 }); };
  la(151, .76, .38, .145, 180 + 30, 'men2'); la(201, .78, .45, .17, 180 - 26, 'men2');
  for (const [g, y, r] of [[170, .7, .064], [183, .665, .06]]) { const [p, n] = matB(g / 360, y, .02); m.mieng('dau', 'men2', [cau(p, [r, r * 1.2, r])], { o: .034, sai: .006, non: .002, bong: .7 }); m.mieng('dau', 'men4', [cau([p[0] + n[0] * .01, p[1] + r * 1.05, p[2] + n[2] * .01], [r * .7, r * .4, r * .7])], { o: .03, sai: .008, non: 0, bong: .5 }); }
  for (const G of [[[.76, 170], [.88, 172], [1.0, 177]], [[.73, 183], [.86, 180], [1.0, 177]], [[.62, 142], [.8, 154], [.93, 166], [1.0, 177]], [[.6, 213], [.8, 199], [.93, 187], [1.0, 177]], [[.98, 176], [1.06, 181]]]) { const cg = G.map(([y, g], i) => [...matB(g / 360, y, 0), i]); m.ong('dau', 'men4', dayDeu(5).map(t => { const [p, n] = matB(cong(G, t)[1] / 360, cong(G, t)[0], G.length > 3 ? tron(.046, .014, em(.55, .8, t)) : .014); return [p, n, G.length > 3 ? tron(.007, .015, t) : .014]; }), { canh: 3, bong: .6, ao: .6, vet: 0 }); } }

// ============ tay ============
m.mieng('tayT', 'men2', [day([[.52, .57, .06], [.665, .53, .17], [.735, .535, .31], TAY], [.095, .08, .07, .07], { n: 4 }), cau(TAY, [.088, .078, .085]), que([.7, .64, .47], [.775, .645, .485], .034, .03)], { o: .032, k: .04, sai: .0036, bong: .68 });
m.mieng('tayP', 'men2', [day([[-.52, .57, .06], [-.7, .565, .14], [-.785, .46, .21], [-.77, .33, .26]], [.095, .08, .07, .066], { n: 4 }), cau([-.765, .31, .27], [.078, .082, .084]), que([-.71, .33, .31], [-.69, .285, .345], .034, .03)], { o: .032, k: .04, sai: .0036, bong: .68 });
// que vôi: cán tre, đầu quệt một cục vôi
{ const A = [.7, .3, .46], B = [.79, 1.3, .33], q = t => A.map((v, i) => tron(v, B[i], t));
  m.ong('que', 'go', [[0, .02], [.015, .036], [.3, .034], [.31, .041], [.335, .041], [.345, .034], [.72, .032], [.73, .039], [.755, .039], [.765, .032], [1.02, .03]].map(([t, r]) => [q(t), [0, 0, 1], r]), { canh: 7, mo: 180, bong: .4, ao: .5 });
  m.mieng('que', 'voi', [cau(q(1.05), [.092, .115, .09]), que(q(1.1), q(1.22), .074, .026), cau(q(1.0).map((v, i) => v + [.05, 0, .035][i]), .06), cau(q(1.12).map((v, i) => v + [-.045, 0, .03][i]), .058), que(q(.98).map((v, i) => v + [-.02, 0, .035][i]), q(.88).map((v, i) => v + [-.012, 0, .035][i]), .028, .02)], { o: .029, k: .035, sai: .0034, non: .009, bong: .16 }); }

// ============ chân ============
for (const [t, s] of [['T', 1], ['P', -1]]) m.mieng('chan' + t, 'men2', [tien([s * .27, .09, .07], [[0, -.09], [.17, -.09], [.15, .0], [.125, .1], [0, .12]], .012), cau([s * .28, .045, .17], [.14, .05, .13]), que([s * .25, .15, .04], [s * .23, .26, .0], .13, .13), khoet(hop([s * .27, -.2, .05], [.4, .2, .5], .01))], { o: .036, k: .05, sai: .0045, bong: .65 });

m.diem = { cao: 1.8, tam: [0, .7, 0], mieng: [0, 1.24, .4], tay: [.8, 1.42, .32], beo: .64 };
await m.xong();
