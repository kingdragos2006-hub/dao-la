// ===== Cây Rơm: đống rơm xếp tầng ngồi giữa sân, đội cái nồi đất thủng, cọc tre lòi qua lỗ thủng; có gà con nép bên, sau lưng có ổ trứng gà đẻ nhờ =====
// Theo hình vẽ rom() trong gamenow/art3.js. Thú câu đố, chỉ một dáng.
// Khớp riêng: lop1..lop5 (năm tầng rơm, xoay y vài độ cho xào xạc), noi (nồi, lắc x, z), cong (cọng rơm ở miệng), ga (gà con), gadau (đầu gà)
import { Mo, xuat, cau, que, hop, tien, khoet, tuy, mtx } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, atan2, sqrt, floor, round } = Math, D = PI / 180;
const MAU = { rom: '#e9ba52', rom2: '#ad7a2a', rom3: '#f8da90', rom4: '#dca445', rom5: '#f1cb74', loi: '#94681f', kem: '#fbe7a2', noi: '#8d4e37', noi2: '#4f2a20', noi3: '#b06a4e', muoi: '#33201f', toi: '#1c1114', coc: '#8a5a35', coc2: '#c08a55', muc: '#2a1820', ma: '#ec9478', mieng: '#5a1d1c', luoi: '#c9604c', ga: '#fbd23f', ga2: '#eab02c', mo: '#e58a2e', trung: '#fff0cd', trung2: '#efc496' };

// ---- đồ nghề nhỏ (chép từ models/mocau.mjs) ----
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
let sd = 23; const R = (a = 0, b = 1) => a + (b - a) * ((sd = sd * 16807 % 2147483647) / 2147483647), chon = a => a[floor(R() * a.length * .9999)];

// ============ khớp ============
const m = dung('rom'), DAU = [0, .62, 0], MAT = [0, .735, .66], VAI = [.47, .69, .06], NOI = [0, 1.17, 0], GA = [.565, 0, .6], MIENG = [.115, .578, .7];
m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .22, 0]).khop('dau', 'than', DAU).khop('mat', 'dau', MAT).khop('nham', 'dau', MAT).khop('tayT', 'than', VAI).khop('tayP', 'than', [-VAI[0], VAI[1], VAI[2]]).khop('chanT', 'goc', [.24, .1, .55]).khop('chanP', 'goc', [-.24, .1, .55]);
m.khop('lop1', 'dau', [0, 1.1, 0]).khop('lop2', 'dau', [0, .9, 0]).khop('lop3', 'dau', [0, .7, 0]).khop('lop4', 'than', [0, .5, 0]).khop('lop5', 'goc', [0, .3, 0]).khop('noi', 'dau', NOI).khop('cong', 'dau', MIENG).khop('ga', 'goc', GA).khop('gadau', 'ga', [GA[0], .19, GA[2]]);
m.roi = [/^ga/, /^tay/, /^cong$/];

// ============ năm tầng rơm ============
// mỗi tầng là một vòng sợi vê tay, sợi to sợi nhỏ, ba bốn sợi túm thành một bó, bó dài bó ngắn; đuôi bó xoè ra ngoài
const mat = tuy((x, y, z) => cau([0, .665, .26], [.455, .285, .375], { xoay: [-14, 0, 0] }).d(x, y, z), [-.5, .3, -.2], [.5, 1, .75]);
const quanhMat = (x, y) => (1 - em(.74, 1, hypot(x / .455, (y - .67) / .29))) * em(.42, .53, y) * (1 - .7 * em(.3, .43, abs(x))); // chỗ có mặt thì rơm lặn vào trong
const SM = ['rom', 'rom', 'rom', 'rom5', 'rom4'].map(k => mauSo(MAU[k])), RIENG = ['rom2', 'rom3', 'rom4', 'rom5'].map(k => mauSo(MAU[k])), tronMau = (a, b, t, k) => a.map((v, i) => min(255, max(0, round((v + (b[i] - v) * t) * k))));
const THEO = { khop2: 'than', tron: (x, y) => em(.1, .4, y) }, theo = kh => kh === 'lop5' ? THEO : {}; // tầng cuối: gấu ở lại mặt đất, phần trên nghiêng theo thân để không hở khe
function tang(kh, y0, y1, r0, r1, N, o = {}) {
  const S = Array.from({ length: N }, () => ({ w: R(.7, 1.3), l: R(), h: R() })), nb = o.bo || round(N / 6), B = [];
  for (let b = 0, i = 0; b < nb; b++) { const n = round((N - i) / (nb - b) + (b < nb - 1 ? R(-.9, .9) : 0)), q = { l: R(), h: R(), ng: R(-1, 1), n, c: chon(SM) }; for (let j = 0; j < n; j++) { const x = S[i + j]; x.b = q; x.j = j; x.c = tronMau(q.c, chon(RIENG), R() < .3 ? .75 : R(0, .3), R(.93, 1.05)); } i += n; }
  const tong = S.reduce((s, x) => s + x.w, 0); let a = 0; for (const s of S) { s.u = a / tong; a += s.w; s.d = s.w / tong; }
  const tim = u => { u = (u % 1 + 1) % 1; let i = N - 1; while (i > 0 && S[i].u > u) i--; const s = S[i], w = min(1, (u - s.u) / s.d); return [s, w, (s.j + w) / s.b.n]; };
  // u: quanh vòng, v: 0 gốc bó .. 1 đuôi bó, quá 1 là gập vào trong
  const f = (u, v) => { const [s, w, bw] = tim(u), c = 1 - (2 * w - 1) ** 2, bx = 2 * bw - 1, bb = 1 - bx * bx, k = min(1, v), q = k * (1.1 - .3 * abs(bx) ** 1.4 * em(.2, 1, k) - .15 * s.l * em(.3, 1, k) - .1 * s.b.l - .09 * (1 - c) * em(.55, 1, k)); let y = tron(y0, y1, q), r = tron(r0, r1, q ** .92) + (o.xoe ?? .085) * em(.5, 1.05, q) * (.35 + .65 * bb) * (.7 + .6 * s.b.h) + (.014 + .012 * s.h) * sqrt(max(0, c)) + .055 * bb * em(-.1, .45, k); if (v > 1) { const t = min(1, (v - 1) / .1); r -= .028 * t + (v > 1.1 ? .12 : 0); y += v > 1.1 ? .12 : -.004 * t; }
    const an = (u + (o.le || 0)) * 2 * PI + .07 * s.b.ng * k; let x = sin(an) * r, z = cos(an) * r * (o.dz || .95); if (z > 0) { const g = quanhMat(x, y) * (o.lan ?? .3); x *= 1 - g * .3; z -= g * z; } return [x, max(.012, y), z]; };
  const U = S.flatMap(s => [s.u + s.d * .02, s.u + s.d * .3, s.u + s.d * .72]);
  m.tam(kh, 'rom', U, o.W || [0, .52, 1, 1.1, 1.5], f, { ...theo(kh), kin: 1, lat: -1, nhom: kh, bong: .34, e: .0012, son: u => tim(u)[0].c, toi: (u, v) => { const [, w, bw] = tim(u), c = 1 - (2 * w - 1) ** 2; return (.55 + .45 * em(0, .6, c)) * (.5 + .5 * em(0, .45, 1 - (2 * bw - 1) ** 2)) * (v > 1.05 ? .7 : 1); }, ao: (u, v) => v > 1.05 ? .3 : .16, phap: (u, v, n) => { if (v < 1.05) return n; const g = (u + (o.le || 0)) * 2 * PI, c = v < 1.2 ? .3 : -.6; return chuan([sin(g) * c, -1, cos(g) * c]); } });
  m.bongGia(kh, tien([0, 0, 0], [[0, y1 + .1], [r1 - .02, y1 + .08], [r0, y0], [0, y0]], .01), { tru: kh });
  return f;
}
m.mieng('than', 'loi', [tien([0, 0, 0], [[0, .1], [.56, .12], [.47, .42], [.36, .6], [.2, .72], [0, .76]], .02)], { o: .1, sai: .02, non: 0 }); m.mieng('dau', 'loi', [tien([0, 0, 0], [[0, .52], [.34, .54], [.26, .85], [.17, 1.14], [0, 1.14]], .02)], { o: .09, sai: .02, non: 0 });
const F5 = tang('lop5', .47, .035, .54, .7, 47, { bo: 11 }), F4 = tang('lop4', .69, .235, .44, .63, 44, { bo: 10, le: .03 }), F3 = tang('lop3', .89, .45, .34, .545, 38, { bo: 9, le: .055 }), F2 = tang('lop2', 1.06, .69, .245, .445, 32, { bo: 8, le: .02, lan: 0 }), F1 = tang('lop1', 1.21, .88, .18, .35, 24, { bo: 6, le: .04 });

// ============ mặt ============
m.mieng('dau', 'kem', [mat, khoet(hop([0, .6, -.25], [.6, .6, .45], .02))], { o: .038, sai: .004, non: .004, bong: .35 });
for (const s of [1, -1]) {
  conDat(m, 'mat', 'muc', mat, t => { const x = tron(-.1, .1, t); return [s * .195 + x, .705 + .075 * (1 - (x / .1) ** 2)]; }, .027, { n: 10, canh: 5, vet: 0, bong: .5, thon: .3 });
  conDat(m, 'nham', 'muc', mat, t => { const x = tron(-.095, .095, t); return [s * .195 + x, .735 - .03 * (1 - (x / .095) ** 2)]; }, .021, { n: 8, canh: 4, vet: 0, bong: .5 });
  const q = cham(mat, [s * .315, .605, 0], [0, 0, 1]); m.vien('dau', 'ma', mat, q.p, q.n, .07, .045, .012, { canh: 16, vet: 1, ao: .6, vong: [1.04, .9, .5, .001] });
}
{ const A = .135, tr = x => .628 + .018 * (x / A) ** 2, du = x => tr(x) - .12 * sqrt(max(0, 1 - abs(x / A) ** 2.2)); m.mang('dau', 'mieng', mat, -A, A, tr, du, .006, { nu: 14, bong: .5 });
  { const q = cham(mat, [-.01, .545, 0], [0, 0, 1]); m.vien('dau', 'luoi', mat, q.p, q.n, .068, .028, .016, { canh: 14, vong: [1.03, .8, .001], bong: .5 }); }
  conDat(m, 'dau', 'muc', mat, t => { const x = tron(-A - .012, A + .012, t); return [x, tr(x) + .004]; }, .016, { n: 10, canh: 4, vet: 0 }); }
// cọng rơm ngậm ở khoé miệng, đầu cọng còn mấy hạt lúa lép
{ const P = [[.09, .578, .66], [.17, .56, .75], [.27, .535, .82], [.37, .525, .855]]; m.ong('cong', 'rom2', dayDeu(7).map(t => [cong(P, t), [0, 1, .2], .019 - .004 * t]), { canh: 5, mo: 180, ao: .7, vet: 0 });
  [[.62, .35], [.76, -.4], [.88, .4], [1, 0]].forEach(([t, g], i) => { const a = cong(P, t), b = [a[0] + .055, a[1] - .012 + g * .06, a[2] + .012 - g * .03]; m.ong('cong', 'rom5', [a, a.map((v, j) => tron(v, b[j], .5)), b].map((p, k) => [p, [0, 1, .3], [.012, .02, .006][k]]), { canh: 5, mo: 180, ao: .75, vet: 0 }); }); }

// ============ nồi đất úp, thủng đít, mẻ miệng ============
const NN = -5, NG = -5, NUT = .1, MN = mtx([NG, 0, NN]), dn = v => [MN[0] * v[0] + MN[1] * v[1] + MN[2] * v[2], MN[3] * v[0] + MN[4] * v[1] + MN[5] * v[2], MN[6] * v[0] + MN[7] * v[1] + MN[8] * v[2]];
m.xoaySau = (t, v) => t === 'noi' ? [...dn([v[0] - NOI[0], v[1] - NOI[1], v[2] - NOI[2]]).map((x, i) => x + NOI[i]), ...dn(v.slice(3, 6))] : null; // cả nồi đội lệch
const VN = [[.35, .005], [.44, -.05], [.482, -.045], [.484, -.012], [.43, .03], [.376, .068], [.366, .1], [.39, .15], [.43, .225], [.436, .3], [.408, .38], [.335, .45], [.235, .49], [.13, .5]].map(([r, y]) => [r, y + NOI[1]]);
const meo = (u, h) => 1 + .013 * sin(u * 4 * PI + 1) + .008 * sin(u * 10 * PI + h * 9), me = u => { const d = abs(((u - NUT + .5) % 1 + 1) % 1 - .5); return max(0, 1 - d / .035); };
const noiF = (u, v, h = 0) => { let [r, y] = cong(VN, v), [r2, y2] = cong(VN, min(1, v + .01)), [r1, y1] = cong(VN, max(0, v - .01)); const l = hypot(r2 - r1, y2 - y1) || 1, k = me(u) * (1 - em(.2, .42, v)); r = (r + (y2 - y1) / l * h) * meo(u, y) - k * .05; y += -(r2 - r1) / l * h + k * .085 + (v > .97 ? .02 * sin(u * 2 * PI * 7) : 0); const a = u * 2 * PI; return [sin(a) * r, y, cos(a) * r]; };
const UN = [...dayDeu(35).slice(0, -1).filter(u => abs(u - NUT) > .036), NUT - .036, NUT - .012, NUT + .012, NUT + .036].sort((a, b) => a - b);
m.tam('noi', 'noi', UN, [0, .1, .17, .24, .32, .4, .46, .54, .62, .7, .78, .86, .94, 1], (u, v) => noiF(u, v), { kin: 1, bong: .34, nhom: 'noi', ao: .2, son: (u, v) => tronMau(mauSo(MAU.noi), mauSo(MAU.noi2), .9 * em(.6, .98, v + .07 * sin(u * 2 * PI * 3 + 1) + .05 * sin(u * 2 * PI * 7)), 1) }); // càng gần đít nồi càng ám khói
m.tam('noi', 'toi', dayDeu(14).slice(0, -1), [0, 1, 2, 3], (u, v) => { const a = u * 2 * PI, i = min(2, floor(v)), L = [[.001, .39], [.085, .41], [.13, .474], [.262, .474]], r = tron(L[i][0], L[i + 1][0], v - i); return [sin(a) * r, NOI[1] + tron(L[i][1], L[i + 1][1], v - i), cos(a) * r]; }, { kin: 1, lat: -1, nhom: 'noi', bong: 0, ao: .5, phap: () => [0, 1, 0] }); // lòng nồi tối thấy qua lỗ thủng
m.tam('noi', 'toi', dayDeu(20).slice(0, -1), [0, 1], (u, v) => { const a = u * 2 * PI, r = tron(.12, .38, v); return [sin(a) * r, NOI[1] - .01, cos(a) * r]; }, { kin: 1, nhom: 'noi', bong: 0, ao: .3, phap: () => [0, -1, 0] });
m.tam('noi', 'toi', UN, [.85, .93, 1], (u, v) => noiF(u, v, -.005), { kin: 1, lat: -1, nhom: 'noi', bong: 0, ao: .5 }); // mặt trong của mép thủng
m.bongGia('noi', tien([0, 0, 0], VN.map(([r, y]) => [max(0, r - .015), y]).concat([[0, NOI[1] + .5], [0, NOI[1]]]), .005), { tru: 'noi' });
{ const VT = [[0, .32], [.02, .42], [-.016, .5], [.026, .58], [.002, .66], [.034, .75]], P = []; VT.forEach(([du, v], i) => { for (const t of i < VT.length - 1 ? [0, .5] : [0]) { const [d2, v2] = VT[i + 1] || [du, v], u = NUT + tron(du, d2, t), w = tron(v, v2, t), a = noiF(u, w, 0), b = noiF(u, w, .1); P.push([noiF(u, w, .0), chuan(b.map((x, j) => x - a[j])), tron(.017, .008, w)]); } }); m.ong('noi', 'toi', P, { canh: 4, bong: .2, vet: 0, ao: .9, nhom: 'noi', cao: .55 }); } // vết nứt
for (const v of [.64]) m.ong('noi', 'noi2', dayDeu(32).map(u => { const a = noiF(u, v), b = noiF(u, v, .1); return [noiF(u, v, -.003), chuan(b.map((x, j) => x - a[j])), .009]; }), { canh: 2, kin: 1, bong: .2, cao: .6, ao: .6, nhom: 'noi' }); // đường chỉ vạch quanh bụng nồi
m.ong('noi', 'noi3', dayDeu(9).map(t => { const u = tron(-.17, -.08, t), v = tron(.6, .74, sin(t * PI * .5)), a = noiF(u, v), b = noiF(u, v, .1); return [noiF(u, v, -.002), chuan(b.map((x, j) => x - a[j])), .024 * sin(PI * (t * .86 + .07)) ** .6]; }), { canh: 3, bong: .6, cao: .3, ao: .8, nhom: 'noi' }); // vệt miết sáng
// cọc tre lòi qua lỗ thủng
m.ong('dau', 'coc', [[1.4, .066], [1.58, .066], [1.69, .064], [1.7, .073], [1.722, .073], [1.732, .064], [1.8, .062], [1.818, .048]].map(([y, r]) => [[-.012 + (y - 1.7) * .1, y, -.035], [0, 0, 1], r]), { canh: 9, mo: 180, bong: .4, ao: .5 });
m.ong('dau', 'coc2', [[1.817, .047], [1.822, .038], [1.816, .02], [1.805, .001]].map(([y, r]) => [[.003, y, -.035], [0, 0, 1], r]), { canh: 9, mo: 180, bong: .3, ao: .8, vet: 0, ho: 1 });

// ============ tay: ba dúm rơm bện thừng, ba ngón rơm xoè ============
for (const [t, s] of [['T', 1], ['P', -1]]) {
  const P = [[.3, .74, 0], [.5, .665, .06], [.665, .7, .13], [.735, .83, .175], [.735, .985, .19]].map(([x, y, z]) => [x * s, y, z]), tam_ = q => cong(P, q), tt = q => chuan(cong(P, min(1, q + .02)).map((v, i) => v - cong(P, max(0, q - .02))[i]));
  { const C3 = ['rom', 'rom4', 'rom5'].map(k => mauSo(MAU[k])), khung = q => { const h = tt(q), a = chuan(tich(h, [0, 0, 1])); return [h, a, tich(h, a)]; };
    m.tam('tay' + t, 'rom', [0, 1, 2].flatMap(i => [.03, .3, .7].map(w => (i + w) / 3)), dayDeu(12), (u, q) => { const [, a, b] = khung(q), w = (u * 3 % 1 + 1) % 1, g = u * 2 * PI + q * 1.5 * 2 * PI * s, r = tron(.088, .062, q) * (.68 + .4 * sqrt(max(0, 1 - (2 * w - 1) ** 2))); return tam_(q).map((v, j) => v + (a[j] * cos(g) + b[j] * sin(g)) * r); }, { kin: 1, ao: .35, nhom: 'tay' + t, son: u => C3[floor((u % 1 + 1) % 1 * 3)], toi: u => .6 + .4 * em(0, .3, 1 - abs(2 * (u * 3 % 1) - 1)) }); }
  m.bongGia('tay' + t, que(P[2], P[4], .05), { tru: 'tay' + t });
  const c = P[4]; m.ong('tay' + t, 'rom2', dayDeu(10).map(q => { const a = q * 2 * PI, n = [sin(a), 0, cos(a)]; return [[c[0] + n[0] * .055, c[1] + .0, c[2] + n[2] * .055], n, .021]; }), { canh: 4, mo: 130, kin: 1, ao: .5 }); // lạt buộc cổ tay
  for (const [gx, gz, L, r, mau] of [[-.62, .1, .15, .036, 'rom5'], [.04, .22, .185, .04, 'rom'], [.62, .02, .15, .036, 'rom4'], [.1, -.35, .12, .03, 'rom']]) { const h = chuan([gx * s, 1, gz]); m.ong('tay' + t, mau, [0, .3, .65, .92, 1].map((q, i) => [[c[0] + h[0] * L * q + gx * s * .02 * q * q, c[1] + .005 + h[1] * L * q, c[2] + h[2] * L * q], [0, 0, 1], r * [.8, 1, .92, .62, .25][i]]), { canh: 5, mo: 180, ao: .5 }); }
}

// ============ chân: hai túm rơm thò ra dưới tầng cuối ============
for (const [t, s] of [['T', 1], ['P', -1]]) for (let i = 0; i < 5; i++) { const g = (i - 2) * .34, x = s * .24 + (i - 2) * .042; m.ong('chan' + t, ['rom4', 'rom', 'rom5', 'rom', 'rom4'][i], [[0, .6, .4], [.35, .68, 1], [.75, .775, 1], [1, .82 - [.05, 0, .035, -.02, .06][s > 0 ? i : 4 - i], .5]].map(([q, z, r], k) => [[x + g * .09 * q, tron(.085, .034, q), z], [0, 1, 0], .036 * r]), { canh: 4, mo: 150, ao: .3 }); }

// ============ sợi rơm lẻ vắt trên từng tầng: sáng, sẫm ============
const soi = (kh, F, u, v0, v1, mau, r = .015, le = 0) => m.ong(kh, mau, dayDeu(4, v0, v1).map((v, i) => { const e = .004, p = F(u + le * (v - v0), v), a = F(u + e, v), b = F(u - e, v), c = F(u, v + .02), d = F(u, max(0, v - .02)); let n = chuan(tich(a.map((x, j) => x - b[j]), c.map((x, j) => x - d[j])).map(x => -x)); const h = chuan([sin(u * 2 * PI), .35, cos(u * 2 * PI)]); n = chuan(n.map((x, j) => x * .3 + h[j])); return [ra(p, n, .016), n, r * [.6, 1, 1, .95, .4][i]]; }), { ...theo(kh), canh: 3, mo: 120, ao: .45, vet: 0, nhom: kh });
for (const [kh, F, n, a, b] of [['lop5', F5, 8, .45, .98], ['lop4', F4, 8, .42, 1], ['lop3', F3, 7, .4, 1], ['lop2', F2, 6, .35, 1]]) for (let i = 0; i < n; i++) { const u = (i + R(.2, .8)) / n, p = F(u, .8); if (p[2] > 0 && quanhMat(p[0], p[1]) > .02) continue; soi(kh, F, u, a + R(-.05, .12), b, i % 2 ? 'rom2' : 'rom3', R(.012, .018), R(-.03, .03)); }

// ============ gà con nép bên ============
{ const Y = 22, M = mtx([0, Y, 0]), g = (x, y, z) => [GA[0] + M[0] * x + M[2] * z, y, GA[2] + M[6] * x + M[8] * z], minh = [cau(g(0, .125, -.01), [.15, .125, .155], { xoay: [0, Y, 0] }), cau(g(0, .15, -.13), [.05, .045, .07], { xoay: [-35, Y, 0] })], dauGa = cau(g(0, .235, .035), [.122, .108, .115], { xoay: [0, Y, 0] });
  m.mieng('ga', 'ga', minh, { o: .038, k: .06, sai: .006, non: .003 }); m.mieng('gadau', 'ga', [dauGa], { o: .038, sai: .006, non: .002 });
  for (const s of [1, -1]) { m.mieng('ga', 'ga2', [cau(g(s * .14, .13, -.02), [.03, .062, .09], { xoay: [18, Y, s * -14] })], { o: .03, sai: .005, non: .003 });
    const F = g(0, 0, 1).map((v, i) => v - g(0, 0, 0)[i]), P = dayDeu(6).map(t => { const x = tron(-.034, .034, t), q = cham(dauGa, g(s * .062 + x, .25 + .026 * (1 - (x / .034) ** 2), 0), F, .4); return [q.p, q.n, .0125 * (1 - .3 * abs(2 * t - 1) ** 3)]; }); m.ong('gadau', 'muc', P, { canh: 4, vet: 0, bong: .5, ao: .7 }); }
  m.mieng('gadau', 'mo', [cau(g(0, .222, .15), [.036, .02, .04], { xoay: [-12, Y, 0] })], { o: .022, sai: .008, non: 0, vet: 0 }); m.mieng('gadau', 'mo', [cau(g(0, .195, .142), [.026, .014, .028], { xoay: [22, Y, 0] })], { o: .022, sai: .008, non: 0, vet: 0 });
  m.ong('gadau', 'ga2', [[0, .335, .03, .015], [-.012, .37, .02, .014], [-.002, .4, .02, .012], [.022, .408, .025, .008]].map(([x, y, z, r]) => [g(x, y, z), [0, 0, 1], r]), { canh: 5, mo: 180, ao: .7, vet: 0 });
}

// ============ sau lưng: ổ rơm có ba quả trứng gà đẻ nhờ ============
{ const A = 196 * D, T0 = [sin(A) * .69, .335, cos(A) * .69], X = [cos(A), 0, -sin(A)], H = [sin(A), 0, cos(A)], ng = 20 * D, F = H.map((v, i) => v * cos(ng) - [0, 1, 0][i] * sin(ng) * .5), N = chuan(tich(X, F).map(v => -v)); if (N[1] < 0) N.forEach((v, i) => N[i] = -v); const q = (x, y, z) => T0.map((v, i) => v + X[i] * x + N[i] * y + F[i] * z);
  m.tam('lop5', 'rom4', dayDeu(24).slice(0, -1), [0, 1, 2].flatMap(i => [.03, .35, .68].map(w => (i + w) / 3)).concat(1.01), (u, v) => { const a = u * 2 * PI, w = (v * 3 % 1 + 1) % 1, g = v * 2 * PI + u * 3 * 2 * PI, r = .046 * (.66 + .42 * sqrt(max(0, 1 - (2 * w - 1) ** 2))), l = .152 + cos(g) * r; return q(sin(a) * l * 1.1, sin(g) * r, cos(a) * l); }, { ...THEO, kin: 1, ao: .4, nhom: 'o', son: (u, v) => mauSo(MAU[['rom4', 'rom5', 'rom'][floor(v * 3) % 3]]), toi: (u, v) => .6 + .4 * em(0, .3, 1 - abs(2 * (v * 3 % 1) - 1)) });
  m.mieng('lop5', 'rom2', [cau(q(0, -.03, 0), [.15, .05, .14])], { ...THEO, o: .045, sai: .008 });
  for (const [x, z, mau, g] of [[-.06, .035, 'trung', 20], [.065, .03, 'trung2', -30], [.0, -.05, 'trung', 80]]) m.mieng('lop5', mau, [cau(q(x, .035, z), [.06, .06, .078], { xoay: [0, g, 0] })], { ...THEO, o: .04, sai: .006, non: 0, bong: .6 }); }

m.diem = { cao: 1.85, tam: [0, .78, 0], mieng: [.08, .56, .74], tay: [.74, 1.1, .22], beo: .72 };
await m.xong();
