// ===== Đèn Xếp: đèn giấy xếp nếp đỏ cam. Nhánh 1 Đèn Kéo Quân sáu mặt, trong có lồng hình kỵ sĩ quay. Nhánh 2 Đèn Phố, đèn lụa vàng treo cành cùng hai đèn em =====
// Theo hình vẽ den() trong gamenow/art2.js, art3.js. Hình chỉ có mặt trước: lưng, đỉnh nắp, đáy, lồng quay là tự nghĩ.
// Chạy: node models/den.mjs [den den1 den2]
import { Mo, xuat, cau, que, tien, day, khoet, hop, tuy, mtx, nhieu, congQua } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, atan2, sqrt, floor, sign } = Math, D = PI / 180, LAM = process.argv.slice(2), lam = k => !LAM.length || LAM.includes(k);
const MAU = { do: '#e0452c', do2: '#a32a1e', vang: '#ffd75e', cam: '#f3a32c', cam2: '#e07a24', dong: '#f0b42e', dong2: '#b97a18', go: '#6b3d22', go2: '#4d2a1a', den: '#33191c', tre: '#b98a4a', tre2: '#8d6230', lua: '#f2a22c', loi: '#ffe27a', muc: '#2a1820', trang: '#fffdf4', ma: '#ea6a34', mat: '#c8562a',
  to: '#f6b53c', to2: '#cf7c1d', to3: '#ffe7a0', hong: '#e2607a', hong2: '#f3a3b4', luc: '#46a596', luc2: '#a5ddcf', la: '#6db04c', la2: '#4c8a34', tua: '#d5402b', tua2: '#8e2320', mieng: '#7c2417', huyet: '#8c1d10', doi: '#f7b53c' };

// ---- đồ nghề nhỏ ----
const em = (a, b, v) => { v = min(1, max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); }, tron = (a, b, t) => a + (b - a) * t;
const chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); }, ra = (p, n, k) => p.map((v, i) => v + n[i] * k), tich = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, dayDeu = (n, a = 0, b = 1) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
const huong = (f, p) => { const e = .004; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.2) => { h = chuan(h); let t = xa; for (let i = 0; i < 140; i++) { const d = f.d(...o.map((v, j) => v + h[j] * t)); if (d < .0004) break; t -= d * .75; } const p = ra(o, h, t); return { p, n: huong(f, p) }; };
const phong = (p, r) => tuy((x, y, z) => p.d(x, y, z) - r, p.lo.map(v => v - r), p.hi.map(v => v + r));
const xoayTheo = n => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, 0];
const giua = (P, t) => { const x = min(.99999, max(0, t)) * (P.length - 1), i = floor(x), a = P[i], b = P[i + 1]; return a.map((v, j) => v + (b[j] - v) * (x - i)); };
const meo = ([x, y, z], k = .009) => [x + k * nhieu(x * 2.4, y * 2.4 + 5, z * 2.4), y + k * nhieu(x * 2.4 + 9, y * 2.4, z * 2.4), z + k * nhieu(x * 2.4, y * 2.4, z * 2.4 + 3)]; // vuốt tay hơi lệch

/* Mo thêm mấy kiểu dựng lưới thẳng cho gọn, vẫn tính chỗ tối ở khe. tam: tấm đất theo f(u, v); nan: con đất vê mập ốm theo đường; tien2: tiện tròn; vien: viên dẹt ấn lên mặt khối
   o.sang, o.toi nhận hàm (u, v); o.bo(u, v) đúng thì bỏ ô đó (nằm khuất); o.mau2 + o.pha(u, v): ngả dần sang màu ánh nến hắt từ trong ra */
function dung(id, roi, o = {}) {
  const m = new Mo(id, { mau: MAU, o: .034, k: .04, non: .005, bong: .32, sai: .0042, ...o }), VE = [], GIA = []; let nay = null;
  const ten = p => m.xuong_[p.kh].ten, boQua = (a, b) => b === 'nham' && a !== 'nham' || a === 'nham' && b === 'mat' || a === 'long' && b !== 'long' || roi.test(b) && a !== b; // roi: phần hay đi chỗ khác thì không in bóng lên phần còn lại
  m.chung = (x, y, z) => { let d = 1e9; for (const q of [...m.mieng_, ...GIA]) { const bx = max(q.lo[0] - x, 0, x - q.hi[0]), by = max(q.lo[1] - y, 0, y - q.hi[1]), bz = max(q.lo[2] - z, 0, z - q.hi[2]), b = hypot(bx, by, bz); if (b >= d || b >= .5 || (nay && boQua(nay, q.ten || (q.ten = ten(q))))) continue; const v = q.d(x, y, z); if (v < d) d = v; } return d; };
  m.bongGia = (khop, ...ds) => ds.flat().forEach(p => GIA.push({ ...p, ten: khop })); // khối chỉ để tính chỗ tối
  const khe = (p, n) => { let oc = 0; for (const [h, w] of [[.025, 1], [.06, .8], [.12, .6], [.22, .42], [.36, .28]]) { const d = min(m.chung(...ra(p, n, h)), p[1] + n[1] * h + .01); oc += min(1, max(0, (h - d) / h)) * w; } return min(1, max(.12, 1 - oc / 3.1 * 1.25)); };
  const so = (v, ...a) => typeof v === 'function' ? v(...a) : v;
  m.tam = (khop, mau, U, W, f, o = {}) => VE.push((V, T) => { nay = khop; const c = mauSo(m.mau[mau] || mau), c2 = mauSo(m.mau[o.mau2] || o.mau2 || '#ffffff'), kh = m.ix(khop), k2 = o.khop2 ? m.ix(o.khop2) : kh, nu = U.length, e = .003, lat = o.lat || 1, nk = o.kin ? nu : nu - 1, ds = [], so_ = new Int32Array(nu * W.length).fill(-1), bo = o.bo && W.map(v => U.map(u => o.bo(u, v)));
    for (let j = 0; j < W.length - 1; j++) for (let i = 0; i < nk; i++) { const i2 = (i + 1) % nu; if (bo && bo[j][i] && bo[j][i2] && bo[j + 1][i] && bo[j + 1][i2]) continue; const a = j * nu + i, b = j * nu + i2; ds.push(lat > 0 ? [a, b, a + nu, b, b + nu, a + nu] : [a, a + nu, b, b, a + nu, b + nu]); }
    const dinh = i => { if (so_[i] >= 0) return so_[i]; const u = U[i % nu], v = W[floor(i / nu)], p = f(u, v), d = (a, b) => a.map((t, i) => t - b[i]), u1 = o.kin ? u + e : min(U[nu - 1], u + e), u0 = o.kin ? u - e : max(U[0], u - e), v1 = min(W[W.length - 1], v + e), v0 = max(W[0], v - e); let g = d(f(u1, v), f(u0, v)); if (hypot(...g) < 2e-5) { const w = v > (W[0] + W[W.length - 1]) / 2 ? v - .02 : v + .02; g = d(f(u1, w), f(u0, w)); } let n = chuan(tich(g, d(f(u, v1), f(u, v0))).map(t => t * lat)); if (hypot(...n) < .5) { const w = tron(v, (W[0] + W[W.length - 1]) / 2, .3), x = o.kin ? u : tron(u, (U[0] + U[nu - 1]) / 2, .12), q = .01 * (W[W.length - 1] - W[0]), h = .01 * (U[nu - 1] - U[0]); n = chuan(tich(d(f(x + h, w), f(x - h, w)), d(f(x, w + q), f(x, w - q))).map(t => t * lat)); } if (o.phap) n = o.phap(u, v, n); // chỗ các điểm chụm lại thì mượn hướng mặt của điểm nằm trong
      const w_ = o.pha ? min(1, max(0, o.pha(u, v))) : 0; V.push([...p, ...n, ...(w_ ? c.map((t, i) => Math.round(t + (c2[i] - t) * w_)) : c), max(o.ao || .15, khe(p, n) * (o.toi == null ? 1 : so(o.toi, u, v))), o.bong ?? .3, o.sang == null ? 0 : min(.29, so(o.sang, u, v)), kh, k2, o.khop2 ? min(1, max(0, o.tron(...p))) : 0, o.vet ?? 1]); return so_[i] = V.length - 1; };
    for (const q of ds) for (const i of q) T.push(dinh(i)); });
  // con đất vê: P các điểm, R bán kính theo điểm, dep: dẹt theo hướng len
  m.nan = (khop, mau, P, R, o = {}) => { const Q = o.thang ? P : congQua(P.map((p, i) => [...p, Array.isArray(R) ? R[i] : R]), o.n || 5), L = [0]; if (o.thang) Q.forEach((q, i) => Q[i] = [...q.slice(0, 3), Array.isArray(R) ? R[i] : R]); for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1], Q[i][2] - Q[i - 1][2]));
    const LL = L[L.length - 1], o_ = v => { const l = min(LL * .99999, max(0, v) * LL); let k = 1; while (k < L.length - 1 && L[k] < l) k++; const t = (l - L[k - 1]) / (L[k] - L[k - 1] || 1); return Q[k - 1].map((q, j) => q + (Q[k][j] - q) * t); }, len = o.len || [0, 1, .01], nv = o.nv || 6, W = o.kin ? (o.thang ? L.map(l => l / L[L.length - 1]) : dayDeu(nv)) : [0, .012, ...dayDeu(nv).slice(1, -1), .988, 1];
    m.tam(khop, mau, dayDeu(o.nu || 7).slice(0, -1), W, (u, v) => { const c = o_(v), h = .02, w = o.kin ? t => (t + 1) % 1 : t => min(1, max(0, t)), a = o_(w(v + h)), b = o_(w(v - h)), t = chuan([a[0] - b[0], a[1] - b[1], a[2] - b[2]]), e1 = chuan(tich(len, t)), e2 = tich(t, e1), g = u * 2 * PI, r = !o.kin && (v < .001 || v > .999) ? c[3] * .05 : !o.kin && (v < .02 || v > .98) ? c[3] * .72 : c[3]; return [0, 1, 2].map(i => c[i] + (e1[i] * cos(g) + e2[i] * sin(g) * (o.dep || 1)) * r); }, { kin: 1, ...o }); };
  // tiện tròn theo P [[bán kính, y]...] đi từ dưới lên ở mặt ngoài; ranh: gợn theo góc
  m.tien2 = (khop, mau, P, nu, o = {}) => { const at = o.at || [0, 0, 0], M = o.xoay && mtx(o.xoay), n = P.length - 1; m.tam(khop, mau, dayDeu(nu).slice(0, -1), dayDeu(n), (u, v) => { const [r0, y] = giua(P, v), g = (u + (o.lech || 0)) * 2 * PI, r = r0 * (o.ranh ? 1 + o.ranh(g, v) : 1), p = [sin(g) * r, y, cos(g) * r * (o.det || 1)]; return M ? [0, 1, 2].map(i => at[i] + M[i * 3] * p[0] + M[i * 3 + 1] * p[1] + M[i * 3 + 2] * p[2]) : p.map((t, i) => t + at[i]); }, { kin: 1, ...o }); };
  m.vien = (khop, mau, f, p, n, rx, ry, h, o = {}) => { const M = o.M || mtx(xoayTheo(n)), A = dayDeu(o.canh || 20).slice(0, -1), R = o.vong || [1.05, .97, .8, .45, .001];
    m.tam(khop, mau, A, [...R].reverse(), (u, q) => { const a = u * 2 * PI, q1 = min(q, 1), x = cos(a) * rx * q1, y = sin(a) * ry * q1, w = cham(f, p.map((v, j) => v + M[j * 3] * x + M[j * 3 + 1] * y), n, .5).p, nen = (o.nen || []).reduce((s, [dx, dy, a2, b2, h2]) => s + h2 * sqrt(max(0, 1 - ((x + dx) / a2) ** 2 - ((y + dy) / b2) ** 2)), 0); return ra(w, n, nen + (q > 1 ? -.02 : h * sqrt(max(0, 1 - q * q)))); },
      { kin: 1, lat: -1, vet: 0, ...o, phap: (u, q, k) => { if (q < .01) return n; if (q <= 1) return k; const a = u * 2 * PI, x = cos(a), y = sin(a) * rx / ry; return chuan(n.map((v, j) => v * .5 + M[j * 3] * x + M[j * 3 + 1] * y)); } }); };
  // con đất nửa tròn dán theo đường P: [điểm, hướng mặt, nửa bề ngang]
  m.ong = (khop, mau, P, o = {}) => VE.push((V, T) => { nay = khop; const c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), k2 = o.khop2 ? m.ix(o.khop2) : kh, K = o.canh || 4, mo = (o.mo || 100) * D, b0 = V.length, L = P.length;
    P.forEach(([p, n, r], i) => { const a = P[max(0, i - 1)][0], b = P[min(L - 1, i + 1)][0], t = chuan(b.map((v, j) => v - a[j])), g = chuan(tich(t, n)), n1 = tich(g, t), dau = i === 0 ? -1 : i === L - 1 ? 1 : 0;
      for (let k = 0; k <= K; k++) { const w = -mo + 2 * mo * k / K, x = sin(w), y = cos(w), q = p.map((v, j) => v + (g[j] * x + n1[j] * y * (o.cao || 1)) * r), h = chuan([0, 1, 2].map(j => g[j] * x + n1[j] * y + t[j] * dau * .8)); V.push([...q, ...h, ...c, max(o.ao || .3, khe(q, h)) * (.66 + .34 * max(0, y)), o.bong ?? .3, o.sang || 0, kh, k2, o.khop2 ? min(1, max(0, o.tron(...q))) : 0, o.vet ?? 0]); } });
    for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const a = b0 + i * (K + 1) + k, b = a + K + 1; T.push(a, a + 1, b, a + 1, b + 1, b); }
    for (const [i, dao] of [[0, 0], [L - 1, 1]]) for (let k = 1; k < K; k++) { const a = b0 + i * (K + 1); dao ? T.push(a, a + k, a + k + 1) : T.push(a, a + k + 1, a + k); } });
  const goiCu = m.goi.bind(m); m.goi = (V, T, dem) => { VE.forEach((f, i) => { const c = T.length; f(V, T); dem.push(['v' + i, (T.length - c) / 3]); }); nay = null; if (process.env.DEM) console.log(dem.map(([i, n]) => i + ':' + n).join(' ')); return goiCu(V, T, dem); };
  m.xong = async () => { for (const p of m.mieng_) { const c = p.c; Object.defineProperty(p, 'c', { get() { nay = ten(p); return c; } }); } return xuat(m); };
  return m;
}

// ---- mặt ----
const khung = (f, x, y, bot = 1, xoay = 0) => { const q = cham(f, [x, y, 0], [0, 0, 1]), n = chuan([q.n[0] * bot, q.n[1] * bot, q.n[2]]), M0 = mtx(xoayTheo(n)), c = cos(xoay * D), s = sin(xoay * D), M = [...M0]; for (let j = 0; j < 3; j++) { M[j * 3] = M0[j * 3] * c + M0[j * 3 + 1] * s; M[j * 3 + 1] = -M0[j * 3] * s + M0[j * 3 + 1] * c; }
  return { p: q.p, n, M, dat: (u, v) => q.p.map((t, j) => t + M[j * 3] * u + M[j * 3 + 1] * v), len: (u, v, h) => ra(cham(f, q.p.map((t, j) => t + M[j * 3] * u + M[j * 3 + 1] * v), n, .5).p, n, h) }; };
const vom = (u, v, a, b, h) => h * sqrt(max(0, 1 - (u / a) ** 2 - (v / b) ** 2));
function matTron(m, k, f, RX, RY, H) { // mắt mực tròn, vành cam ben dưới, đốm sáng
  m.vien('mat', 'muc', f, k.p, k.n, RX, RY, H, { canh: 24, bong: .95 }); m.vien('mat', 'mat', f, k.dat(0, -RY * .46), k.n, RX * .6, RY * .34, .008, { canh: 16, vong: [1.04, .9, .5, .001], bong: .8, sang: .15, nen: [[0, -RY * .46, RX, RY, H]] });
  m.vien('mat', 'trang', f, k.dat(-RX * .3, RY * .36), k.n, RX * .36, RX * .37, .008, { canh: 14, vong: [1.04, .9, .001], bong: .9, sang: .28, nen: [[-RX * .3, RY * .36, RX, RY, H]] });
}
function matNham(m, k, da, f, rx, ry, h, o = {}) { // mí khép: vòm da che hết mắt, một nét cong
  m.vien('nham', da, f, k.p, k.n, rx, ry, h, { canh: 20, vong: [1.04, .95, .75, .4, .001], vet: 1, ao: .72, sang: o.sang || 0 });
  m.ong('nham', 'muc', dayDeu(8, -1, 1).map(t => { const u = t * rx * .8, v = ry * (-.3 + .5 * t * t * (o.len ? -1 : 1) + (o.len ? .3 : 0)); return [k.len(u, v, vom(u, v, rx, ry, h) - .001), chuan(k.n.map((q, j) => q + k.M[j * 3] * u * 3 + k.M[j * 3 + 1] * v * 3)), .021 - abs(t) * .008]; }), { canh: 4, bong: .4 });
}
const net = (m, khop, f, ds, r, o = {}) => { const Q = congQua(ds.map(p => [...p]), o.n || 4); m.ong(khop, o.mau || 'muc', Q.map(([x, y], i) => { const q = cham(f, [x, y, 0], [0, 0, 1]), t = i / (Q.length - 1); return [ra(q.p, q.n, o.nhoi || 0), q.n, r * (1 - (o.thon ?? .45) * abs(2 * t - 1) ** 3)]; }), { ao: .6, canh: 4, ...o }); };
// mảng dẹt giữa hai mép tren(x), duoi(x)
const mang = (m, khop, mau, f, a, b, tren, duoi, h, o = {}) => m.tam(khop, mau, dayDeu(o.nu || 12), [-.12, 0, .12, .5, .88, 1, 1.12], (u, v) => { const x = tron(a, b, u), c = min(1, max(0, v)), q = cham(f, [x, tron(duoi(x), tren(x), c), 0], [0, 0, 1]); return ra(q.p, q.n, v < 0 || v > 1 ? -.015 : h * (.35 + .65 * sin(PI * c) ** .5)); }, { vet: 0, phap: (u, v, k) => v < 0 ? [0, -.8, .6] : v > 1 ? [0, .8, .6] : k, ...o });

// ---- đồ treo ----
// đường viền tròn xoay theo chiều dài cung: at(v) cho bán kính, độ cao, hướng mặt
function duongVien(P) { const Q = congQua(P.map(p => [...p]), 8), L = [0]; for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); const LL = L[L.length - 1], p = v => { const l = min(1, max(0, v)) * LL; let k = 1; while (k < L.length - 1 && L[k] < l) k++; const t = (l - L[k - 1]) / (L[k] - L[k - 1] || 1); return [Q[k - 1][0] + (Q[k][0] - Q[k - 1][0]) * t, Q[k - 1][1] + (Q[k][1] - Q[k - 1][1]) * t]; };
  const at = v => { const [r, y] = p(v), a = p(v + .02), b = p(v - .02), dr = a[0] - b[0], dy = a[1] - b[1], l = hypot(dr, dy) || 1; return { r, y, nr: dy / l, ny: -dr / l }; }, tim = y => { let a = 0, b = 1; for (let i = 0; i < 24; i++) { const c = (a + b) / 2; p(c)[1] < y ? a = c : b = c; } return (a + b) / 2; };
  return { at, tim, khoi: tien([0, 0, 0], [[0, Q[0][1]], ...Q.filter((_, i) => i % 3 === 0 || i === Q.length - 1).map(q => [q[0], q[1]]), [0, Q[Q.length - 1][1]]], .001) }; }
// ngọn lửa nặn: giọt đất ngọn vểnh; nghieng: ngọn ngả về [x, z]
function ngonLua(m, khop, at, h, r, o = {}) { const [ex, ez] = o.nghieng || [.35, 0], P = [[0, .0], [.02, .1], [0, .28], [-.12, .5], [-.05, .72], [.35, .9], [.8, 1]].map(([x, y]) => [at[0] + ex * x * r * 2, at[1] + y * h, at[2] + ez * x * r * 2]);
  m.nan(khop, o.mau || 'lua', P, [.45, .86, 1, .74, .46, .24, .06].map(v => v * r), { nu: o.nu || 9, nv: 9, sang: .29, vet: 0, bong: .4, ao: .75, len: [0, 0, 1] });
  for (const [x, z] of o.loi || [[0, 1]]) m.nan(khop, 'loi', [[0, .06], [.0, .22], [-.05, .42], [.05, .6]].map(([u, y]) => [at[0] + u * r + x * r * .5, at[1] + y * h, at[2] + z * r * .6]), [.34, .66, .46, .06].map(v => v * r), { nu: 7, nv: 5, sang: .29, vet: 0, bong: .4, ao: .85, len: [0, 0, 1] }); }
// quả tua: dây, nút, chùm sợi xoè
function quaTua(m, khop, at, day_, L, r0, r1, o = {}) { const [x, y, z] = at; if (day_) m.nan(khop, o.day || 'go2', [[x, y, z], [x, y - day_, z]], .017, { nu: 5, nv: 2, vet: 0, len: [0, 0, 1] }); const y1 = y - day_;
  m.tien2(khop, o.mau || 'dong', [[.001, -L], [r1 * .75, -L * .99], [r1, -L * .93], [tron(r0, r1, .55), -L * .5], [r0, -L * .14], [r0 * .92, -L * .07], [r0 * .5, .012], [.001, .02]], o.nu || 14, { at: [x, y1, z], ranh: (g, v) => -.13 * (v < .72 ? 1 : .2) * (.5 + .5 * cos(g * 7)), toi: (u, v) => v < .72 ? .62 + .38 * (.5 - .5 * cos(u * 14 * PI)) : 1, vet: 0, ao: .3 });
  m.nan(khop, o.buoc || 'dong2', dayDeu(8).map(t => [x + sin(t * 2 * PI) * r0 * .98, y1 - L * .17, z + cos(t * 2 * PI) * r0 * .98]), .015, { kin: 1, nu: 4, nv: 8, vet: 0, thang: 1 }); }
const chanDep = (m, khop, mau, [cx, cy, cz], [a, b, c], ong_) => m.mieng(khop, mau, [tuy((x, y, z) => { x = abs(x - cx) / a; y = abs(y - cy) / b; z = abs(z - cz) / c; return ((x ** 3 + y ** 3 + z ** 3) ** (1 / 3) - 1) * min(a, b, c); }, [cx - a, cy - b, cz - c], [cx + a, cy + b, cz + c]), ...ong_, khoet(hop([cx, -.2, cz], [.5, .2, .6], .01))], { o: .032, k: .06, sai: .0045 });
const nap = (m, khop, mau, P, nu = 26, o = {}) => m.tien2(khop, mau, P, nu, { ao: .3, ...o });

// ============ dáng gốc: Đèn Xếp ============
if (lam('den')) {
  const m = dung('den', /^(tay|tua|que|lua)/), CY = .775, EY = .81, N = 9, A = .078;
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .3, 0]).khop('dau', 'than', [0, .42, 0]).khop('mat', 'dau', [0, EY, .57]).khop('nham', 'dau', [0, EY, .57]).khop('lua', 'dau', [0, 1.33, .02]).khop('que', 'dau', [0, 1.37, -.17]);
  for (const [t, s] of [['T', 1], ['P', -1]]) m.khop('tay' + t, 'than', [.5 * s, .56, .06]).khop('tua' + t, 'than', [.27 * s, .27, 0]); m.khop('chanT', 'goc', [.15, .24, 0]).khop('chanP', 'goc', [-.15, .24, 0]);
  const THEO = { khop2: 'dau', tron: (x, y) => em(.33, .6, y) };
  // thân giấy xếp: chín nếp chồng nhau, mép nếp phồng, khe nếp gắt; quanh mặt nếp nông bớt cho mặt phẳng
  const B = duongVien([[.21, .3], [.36, .335], [.5, .45], [.572, .62], [.585, .775], [.572, .93], [.5, 1.1], [.36, 1.215], [.21, 1.25]]);
  const nep = v => { const f = v * N - floor(v * N), h = 1 - abs(2 * f - 1); return h < .8 ? h * 1.06 : .848 + .1 * sin((h - .8) / .2 * PI / 2); }, bau = (x, y, a, b) => hypot(x / a, (y - CY) / b);
  const P = (az, v, off = 0) => { const v2 = v + .008 * sin(az * 2 + v * N * 1.7) * sin(PI * v), { r, y, nr, ny } = B.at(v2), e = bau(r * sin(az), y, .4, .35), k = cos(az) > 0 ? tron(.2, 1, em(.82, 1.12, e)) : 1, d = A * (nep(v) - .55) * k * (.45 + .55 * sin(PI * v) ** .5) + off; return meo([sin(az) * (r + nr * d), y + ny * d, cos(az) * (r + nr * d)]); };
  const HANG = [0].concat(...Array.from({ length: N }, (_, i) => [i + .045, i + .365, i + .5, i + .635, i + .955]), N).map(v => v / N), toi = (u, v) => .36 + .64 * min(1, nep(v) * 1.25), am = v => sin(PI * min(1, max(0, v)));
  m.bongGia('than', B.khoi);
  m.tam('than', 'do', dayDeu(44).slice(0, -1), HANG, (u, v) => P(u * 2 * PI, v), { kin: 1, ...THEO, toi, ao: .24, sang: (u, v) => .06 + .2 * am(v) * nep(v), bong: .22, mau2: '#ff8f2e', pha: (u, v) => .34 * am(v) ** 2 * (.35 + .65 * nep(v)), bo: (u, v) => { const az = u * 2 * PI, { r, y } = B.at(v); return cos(az) > 0 && bau(r * sin(az), y, .4, .345) < .8; } });
  // hai vầng sáng của ngọn nến hắt lên giấy: mỗi vầng một lớp đất dán theo nếp
  const vang = (mau, rx, ry, cy, h, sang, n) => { const v0 = B.tim(cy - ry), v1 = B.tim(cy + ry), W = [v0, v0 + .006, v0 + .02, ...HANG.filter(v => v > v0 + .032 && v < v1 - .032), v1 - .02, v1 - .006, v1], U = [-1.03, -1, -.92, ...dayDeu(n, -.75, .75), .92, 1, 1.03]; m.tam('than', mau, U, W, (u, v) => { const { r, y } = B.at(v), q = sqrt(max(.0004, 1 - ((y - cy) / ry) ** 2)), x = max(-1, min(1, u)) * rx * q; return P(asin(x / r), v, abs(u) > 1 ? -.02 : h * min(1, .72 + 2.2 * (1 - abs(u))) * min(1, .5 + q)); }, { ...THEO, ao: .62, toi: (u, v) => .7 + .3 * nep(v), sang: (u, v) => sang * (1 - .25 * abs(u)), bong: .22, phap: (u, v, k) => { if (abs(u) < 1) return k; const { r, y } = B.at(v), a = asin(sign(u) * rx * sqrt(max(.0004, 1 - ((y - cy) / ry) ** 2)) / r), g = sign(u) * .7; return chuan([sin(a) + cos(a) * g, .1, cos(a) - sin(a) * g]); } }); };
  vang('cam', .415, .36, CY + .002, .016, .24, 6); vang('vang', .315, .27, CY + .02, .034, .29, 6);
  // nắp trên loe miệng, lòng nắp hắt sáng; đế dưới
  nap(m, 'dau', 'den', [[.12, 1.2], [.225, 1.205], [.245, 1.22], [.285, 1.36], [.28, 1.385], [.25, 1.392], [.225, 1.375], [.2, 1.31], [.05, 1.305]]); m.bongGia('dau', tien([0, 0, 0], [[0, 1.2], [.24, 1.21], [.28, 1.38], [.23, 1.38], [.2, 1.31], [0, 1.31]], .005));
  m.tien2('dau', 'cam', [[.21, 1.315], [.12, 1.335], [.001, 1.34]], 16, { sang: .29, vet: 0, ao: .8 });
  nap(m, 'than', 'den', [[.001, .195], [.25, .195], [.272, .205], [.275, .225], [.24, .335], [.215, .35], [.1, .352]]); m.bongGia('than', tien([0, 0, 0], [[0, .2], [.27, .205], [.24, .34], [0, .34]], .005));
  ngonLua(m, 'lua', [0, 1.325, .02], .34, .105, { loi: [[0, 1], [0, -1]], nu: 10 });
  // cành tre xách đèn: ngọn buộc vào mép nắp sau, thân cong về sau ben phải
  { const C = [[.03, 1.5, -.2], [-.13, 1.575, -.25], [-.34, 1.585, -.32], [-.55, 1.5, -.4], [-.7, 1.33, -.46]]; m.nan('que', 'tre', C, [.024, .028, .032, .036, .038], { nu: 7, nv: 9 }); m.nan('que', 'go2', [[0, 1.35, -.255], [.0, 1.44, -.25], [-.005, 1.53, -.215]], .02, { nu: 6, nv: 3, vet: 0, len: [0, 0, 1] });
    for (const t of [.3, .62]) { const a = giua(congQua(C, 6), t), b = giua(congQua(C, 6), t + .035); m.nan('que', 'tre2', [a, b], .043, { nu: 7, nv: 2, vet: 0, thang: 1 }); } const e = giua(congQua(C, 6), .93), g = giua(congQua(C, 6), 1); m.nan('que', 'do2', [e, g.map((v, i) => v + (g[i] - e[i]) * .15)], .048, { nu: 7, nv: 2, vet: 0, thang: 1 }); }
  // mặt
  const mat = phong(B.khoi, .036);
  for (const s of [1, -1]) {
    const k = khung(mat, s * .155, EY, .8); matTron(m, k, mat, .088, .102, .03); matNham(m, k, 'vang', mat, .106, .108, .056, { sang: .22 });
    const q = khung(phong(B.khoi, .028), s * .305, .672, 1); m.vien('dau', 'ma', phong(B.khoi, .026), q.p, q.n, .062, .038, .012, { canh: 16, sang: .1, ao: .6 });
  }
  net(m, 'dau', mat, [[-.078, .672], [-.045, .645], [0, .634], [.045, .645], [.078, .672]], .019, { nhoi: -.003 });
  // tay, chân, tua
  for (const [t, s] of [['T', 1], ['P', -1]]) {
    m.nan('tay' + t, 'do2', [[.46, .59, .03], [.57, .575, .07], [.65, .5, .12], [.68, .41, .16]].map(p => [p[0] * s, p[1], p[2]]), [.055, .05, .046, .044], { nu: 8, nv: 6, khop2: 'dau', tron: x => .9 * em(.6, .5, abs(x)), len: [0, 0, 1] });
    m.tien2('tay' + t, 'vang', [[.001, -.082], [.045, -.07], [.075, -.035], [.084, .002], [.074, .04], [.045, .07], [.001, .082]], 12, { at: [.69 * s, .37, .175], sang: .16 });
    chanDep(m, 'chan' + t, 'go', [s * .175, .07, .06], [.105, .085, .155], [que([s * .15, .1, .02], [s * .14, .26, 0], .075, .07)]);
    quaTua(m, 'tua' + t, [s * .345, .235, -.02], .05, .15, .045, .07); m.nan('tua' + t, 'go2', [[s * .24, .27, 0], [s * .31, .272, -.01], [s * .345, .235, -.02]], .018, { nu: 5, nv: 3, vet: 0, len: [0, 0, 1] });
  }
  m.diem = { cao: 1.66, tam: [0, .77, 0], mieng: [0, .66, .66], tay: [.69, .37, .24], beo: .5, lua: [0, 1.5, .02] };
  await m.xong();
}

// hình sáu cạnh: mặt phẳng quay về +Z, góc nhọn ở hai ben ±X. ap: nửa khoảng cách hai mặt; g: góc quanh trục (độ)
const gap6 = g => { g = ((g + 30) % 60 + 60) % 60 - 30; return g; }, luc = (ap, g, bo = .97) => ap * min(1 / cos(gap6(g) * D), bo / cos(30 * D)), vong6 = ds => [0, 1, 2, 3, 4, 5].flatMap(k => ds.map(d => (k * 60 + d) / 360)); // vong6: các góc chia theo sáu mặt, ds từ -30 (góc nhọn) tới dưới 30, 0 là giữa mặt
const goc6 = (R, k) => [sin((30 + 60 * k) * D) * R, cos((30 + 60 * k) * D) * R];

// ============ nhánh 1: Đèn Kéo Quân ============
if (lam('den1')) {
  const m = dung('den1', /^(tay|tua|lua)/), EY = .765, RC = .535, AP = RC * cos(30 * D), DAY = .315, DINH = 1.09;
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .2, 0]).khop('dau', 'than', [0, .36, 0]).khop('mat', 'dau', [0, EY, .5]).khop('nham', 'dau', [0, EY, .5]).khop('long', 'dau', [0, .7, 0]).khop('lua', 'dau', [0, 1.56, 0]);
  const THEO = { khop2: 'dau', tron: (x, y) => em(.33, .6, y) };
  // chân, mâm đỏ sáu cạnh, chỉ vàng
  for (const [t, s] of [['T', 1], ['P', -1]]) { m.khop('chan' + t, 'goc', [.3 * s, .17, 0]); for (const z of [1, -1]) m.nan('chan' + t, 'go', [[s * .29, .2, z * .22], [s * .33, .11, z * .26], [s * .365, .03, z * .29]], [.072, .068, .078], { nu: 8, nv: 4, len: [0, 0, 1] }); }
  const mam = (khop, mau, P, o = {}) => m.tam(khop, mau, vong6([-30, -25, 0, 25]), dayDeu(P.length - 1), (u, v) => { const [ap, y] = giua(P, v), g = u * 360, r = luc(ap, g); return meo([sin(g * D) * r, y, cos(g * D) * r], .006); }, { kin: 1, ...o });
  mam('than', 'do2', [[.001, .15], [.44, .15], [.485, .158]]); mam('than', 'do', [[.485, .158], [.5, .175], [.56, .29], [.555, .315], [.53, .325], [.001, .325]]);
  m.bongGia('than', tien([0, 0, 0], [[0, .16], [.53, .16], [.6, .31], [0, .31]], .005));
  m.nan('than', 'vang', dayDeu(24).map(t => { const g = t * 360 + 30, r = luc(.538, g); return [sin(g * D) * r, .24, cos(g * D) * r]; }), .02, { kin: 1, nu: 5, nv: 24, thang: 1, vet: 0 });
  // khung gỗ: sáu cột, hai vòng đà
  const cot = k => goc6(RC, k); for (let k = 0; k < 6; k++) { const [x, z] = cot(k), f = k === 0 || k === 5; m.nan('than', 'go', dayDeu(5).map(t => [x, tron(DAY - .01, DINH + .02, t), z]), f ? .05 : .046, { nu: 7, nv: 6, thang: 1, ...THEO, len: [0, 0, 1] }); m.bongGia('dau', que([x, DAY, z], [x, DINH, z], .045)); }
  for (const [y, r] of [[DAY + .035, .042], [DINH - .035, .05]]) m.nan('than', 'go', dayDeu(18).map(t => { const g = t * 360 + 30, q = luc(AP, g); return [sin(g * D) * q, y, cos(g * D) * q]; }), r, { kin: 1, nu: 6, nv: 18, thang: 1, ...THEO });
  // lồng giấy quay: trụ giấy cam sáng, dải đồi, sáu kỵ sĩ phi vòng quanh, mỗi ô cửa một người
  const RL = .385; m.tam('long', 'cam', dayDeu(30).slice(0, -1), [0, .3, .7, 1], (u, v) => { const g = u * 2 * PI; return [sin(g) * RL, tron(.34, 1.07, v), cos(g) * RL]; }, { kin: 1, sang: (u, v) => .2 + .09 * sin(PI * v), bong: .2, ao: .8, mau2: 'vang', pha: (u, v) => .16 * sin(PI * v) });
  m.tam('long', 'cam2', dayDeu(40).slice(0, -1), [0, .8, 1, 1.1], (u, v) => { const g = u * 2 * PI, h = .465 + .035 * sin(g * 5 + 1) + .014 * sin(g * 8); return [sin(g) * (RL + (v > 1 ? -.01 : .016 * (v < 1 ? 1 : .6))), tron(.33, h, min(1, v)), cos(g) * (RL + (v > 1 ? -.01 : .016 * (v < 1 ? 1 : .6)))]; }, { kin: 1, sang: .16, bong: .2, ao: .8, phap: (u, v, k) => v < 1 ? k : [sin(u * 2 * PI) * .6, .8, cos(u * 2 * PI) * .6] });
  for (let i = 0; i < 6; i++) { const g0 = i * 60, S = .0084, nhun = i % 2 ? .012 : 0, R1 = RL + .014, q = (x, y, w = 0) => { const a = g0 * D + (x - 11) * S / R1, r = R1 + w; return [sin(a) * r, .445 + nhun + (139 - y) * S, cos(a) * r]; }, r = v => max(.0165, v * S), Q = (x, y, a, x2, y2, b, k) => que(q(x, y), q(x2, y2), r(a), r(b), { k });
    // ngựa sải bốn vó, cổ vươn, đuôi bay; người ngồi thẳng giơ cờ đuôi nheo
    m.mieng('long', 'den', [Q(3, 119, 4.6, 11, 121, 4), Q(11, 121, 4, 19, 118.5, 4.5), Q(20.5, 116, 3.6, 25.5, 106, 2.4), Q(25.5, 105, 2.6, 31.5, 109, 1.7), Q(20, 121, 2.4, 27, 126, 1.7), Q(27, 126, 1.7, 26, 133, 1.6), Q(18, 122, 2.2, 20, 130, 1.6), Q(20, 130, 1.6, 26, 135.5, 1.6), Q(2, 121, 2.8, -3, 128, 1.8), Q(-3, 128, 1.8, -8, 134, 1.6), Q(4, 122, 2.4, 5, 130, 1.7), Q(5, 130, 1.7, 0, 137, 1.6), Q(-1, 116.5, 1.9, -8, 120, 1.9), Q(-8, 120, 1.9, -11, 126, 1.5),
      Q(9.5, 116, 3.2, 10.5, 104, 2.9), Q(10.5, 104, 2.9, 10.5, 98, 1.7), cau(q(11, 94, .004), 4.2 * S), Q(11, 104, 1.8, 17.5, 101, 1.7), Q(17, 108, 1.7, 19.5, 82, 1.6)], { o: .0225, k: .008, non: 0, sai: .0085, bong: .25, vet: 0 });
    m.mieng('long', 'do', [Q(20, 86, 3.6, 29, 87.5, 1.5)], { o: .026, k: .01, non: 0, sai: .008, vet: 0 }); }
  // tấm mặt giấy vàng phía trước
  const zm = (x, y) => AP - .012 + .05 * (1 - min(1, abs(x) / .25) ** 2.4) * (1 - min(1, abs(y - .7) / .39) ** 4), mat = tuy((x, y, z) => (z - zm(x, y)) * .9, [-.3, .3, 0], [.3, 1.1, .6]);
  m.tam('than', 'vang', dayDeu(8, -.245, .245), dayDeu(8, .33, 1.075), (x, y) => meo([x, y, zm(x, y)], .006), { ...THEO, sang: (x, y) => .27 - .12 * abs(x) / .25, bong: .22, ao: .5 }); m.bongGia('dau', hop([0, .7, AP - .02], [.24, .37, .035], .01));
  mang(m, 'than', 'doi', mat, -.215, .215, x => .455 + .045 * (1 - (x / .21) ** 2), () => .365, .014, { nu: 10, ...THEO, sang: .2, ao: .5 });
  // mặt: mắt trắng, mí xếch, miệng há
  for (const s of [1, -1]) {
    const k0 = khung(mat, s * .104, EY, .4), k = khung(mat, s * .104, EY, .4, s * 15), RX = .092, RY = .098, H = .034, nen = [0, 0, RX, RY, H];
    m.vien('mat', 'muc', mat, k0.p, k0.n, RX * 1.17, RY * 1.17, .016, { canh: 24, vong: [1.04, .95, .8] }); m.vien('mat', 'trang', mat, k0.p, k0.n, RX, RY, H, { canh: 24, bong: .8, sang: .1 });
    const px = -s * .012, py = -.018, pr = .054; m.vien('mat', 'huyet', mat, k0.dat(px, py), k0.n, pr, pr * 1.05, .008, { canh: 18, bong: .95, sang: .12, nen: [[px, py, RX * 1.02, RY * 1.02, H]] }); m.vien('mat', 'trang', mat, k0.dat(px - pr * .36, py + pr * .3), k0.n, pr * .34, pr * .34, .009, { canh: 12, vong: [1.04, .9, .001], bong: .9, sang: .28, nen: [[px - pr * .36, py + pr * .3, RX * 1.02, RY * 1.02, H], [-pr * .36, pr * .3, pr, pr * 1.05, .008]] });
    // mí trên xếch: vòm vàng cắt theo đường chéo
    const A1 = RX * 1.2, B1 = RY * 1.2, H1 = H + .015, yl = .2 * RY, a0 = asin(yl / B1);
    m.tam('mat', 'vang', dayDeu(16, a0, PI - a0), [-.3, 0, .15, .45, .8, 1, 1.1], (a, v) => { const x = cos(a) * A1, c = min(1, max(0, v)), y = tron(yl, sin(a) * B1, c); return k.len(x * .999, y, v < 0 ? .004 : v > 1 ? -.02 : vom(x, y, A1 * 1.001, B1 * 1.001, H1)); }, { lat: -1, vet: 1, ao: .6, sang: .2, phap: (a, v, n) => v < 0 || v > 1 ? chuan(k.n.map((t, j) => t * .5 + k.M[j * 3] * (v > 1 ? cos(a) : 0) + k.M[j * 3 + 1] * (v > 1 ? sin(a) : -1))) : n });
    m.ong('mat', 'muc', dayDeu(8, -1, 1).map(t => { const x = t * A1 * .99, y = yl - .004; return [k.len(x, y, vom(x, y, A1, B1, H1) - .003), chuan(k.n.map((q, j) => q - k.M[j * 3 + 1] * .5)), .02 - .005 * abs(t)]; }), { canh: 4, bong: .5, ao: .8 });
    matNham(m, k0, 'vang', mat, .106, .11, .058, { sang: .2 });
    net(m, 'dau', mat, [[s * .185, .925], [s * .13, .905], [s * .07, .87]], .022, { nhoi: -.002 });
  }
  { const W = .088, tr = x => .635, du = x => .635 - .115 * sqrt(max(0, 1 - (x / W) ** 2)) ** 1.1; mang(m, 'dau', 'huyet', mat, -W, W, tr, du, .008, { nu: 12, bong: .5 }); net(m, 'dau', mat, [[-W - .012, .637], [0, .637], [W + .012, .637]], .016, { n: 3 }); net(m, 'dau', mat, dayDeu(8).map(t => { const a = PI * t, x = -cos(a) * (W + .004); return [x, .637 - .12 * sin(a)]; }), .013, { n: 1, thon: .2 }); }
  // mái đỏ cong: diềm hất ở góc, chóp phồng
  const Pm = congQua([[.655, 1.115], [.55, 1.155], [.44, 1.23], [.34, 1.33], [.24, 1.43], [.13, 1.505], [.03, 1.53]], 4), mai = (u, v, them = 0) => { const [ap, y] = giua(Pm, v), g = u * 360, c = (abs(gap6(g)) / 30) ** 2.1, k = (ap / .655) ** 2.2; const r = luc(ap, g, 1) * (1 + .07 * c * k); return meo([sin(g * D) * r, y + .085 * c * k + them - .02 * (1 - c) * k, cos(g * D) * r], .008); };
  m.tam('dau', 'do', vong6([-30, -25.5, -15, 0, 15, 25.5]), [0, .1, .23, .37, .52, .67, .82, 1], (u, v) => mai(u, v), { kin: 1, sang: .05, bong: .35 });
  m.tam('dau', 'do2', vong6([-30, -20, 0, 20]), [0, .62, 1], (u, v) => { const g = u * 360, r = luc(max(.001, .655 * v), g, 1), e = mai(u, 0); return v > .99 ? [e[0], e[1] - .05, e[2]] : [sin(g * D) * r, 1.075 - .015 * v, cos(g * D) * r]; }, { kin: 1, ao: .8, sang: .1, phap: () => [0, -1, 0] });
  m.nan('dau', 'do2', [...vong6([-30, -25.5, -15, 0, 15, 25.5]), 11 / 12].map(t => { const p = mai(t, 0); return [p[0] * .995, p[1] - .022, p[2] * .995]; }), .036, { kin: 1, nu: 6, nv: 36, thang: 1, bong: .35 });
  m.bongGia('dau', tien([0, 0, 0], [[0, 1.09], [.64, 1.09], [.5, 1.17], [.32, 1.33], [.13, 1.5], [0, 1.52]], .01));
  for (let k = 0; k < 6; k++) { const u = (30 + 60 * k) / 360; m.nan('dau', 'vang', [.93, .75, .56, .38, .2, .06, -.001].map((v, i) => { const p = mai(u, max(0, v), .008); return v < 0 ? [p[0] * 1.02, p[1] + .055, p[2] * 1.02] : p; }), [.018, .024, .026, .028, .03, .032, .02], { nu: 6, nv: 8, vet: 0, sang: .08 }); }
  m.tien2('dau', 'vang', [[.09, 1.495], [.115, 1.525], [.1, 1.56], [.05, 1.585], [.001, 1.59]], 12, { ao: .5, vet: 0 }); ngonLua(m, 'lua', [0, 1.565, 0], .25, .078, { loi: [], mau: 'vang', nghieng: [.3, 0] });
  // tua sáu góc mái
  for (let k = 0; k < 6; k++) { const ten = k === 1 ? 'tuaT' : k === 4 ? 'tuaP' : 'tua' + [1, 0, 2, 3, 0, 4][k], p = mai((30 + 60 * k) / 360, 0), at = [p[0] * .985, p[1] - .045, p[2] * .985], ben = k === 1 || k === 4, truoc = k === 0 || k === 5; /* hai góc trước tua ngắn cho khỏi che mặt */ m.khop(ten, 'dau', at.map(v => +v.toFixed(4))); quaTua(m, ten, at, ben ? .09 : truoc ? .02 : .06, ben ? .16 : truoc ? .085 : .14, ben ? .044 : truoc ? .03 : .04, ben ? .066 : truoc ? .04 : .058, { nu: 11 }); }
  // tay gỗ cong, bàn tay là ngọn lửa
  for (const [t, s] of [['T', 1], ['P', -1]]) { m.khop('tay' + t, 'than', [.5 * s, .62, .06]); m.nan('tay' + t, 'go', [[.44, .6, .06], [.56, .63, .1], [.67, .58, .16], [.71, .47, .2]].map(p => [p[0] * s, p[1], p[2]]), [.06, .056, .052, .048], { nu: 8, nv: 7, khop2: 'dau', tron: x => em(.6, .5, abs(x)), len: [0, 0, 1] });
    ngonLua(m, 'tay' + t, [.72 * s, .335, .235], .33, .086, { nghieng: [.25 * s, .3], loi: [[0, 1]] }); }
  m.diem = { cao: 1.8, tam: [0, .72, 0], mieng: [0, .58, .58], tay: [.74, .45, .32], beo: .55, lua: [0, 1.68, 0] };
  await m.xong();
}

// ============ nhánh 2: Đèn Phố ============
if (lam('den2')) {
  const m = dung('den2', /^(tay|canh)/), EY = .885, CY = .83, N = 12;
  const TREO = [[.6, 1.655, -.1], [-.6, 1.6, -.1]]; // chỗ buộc hai đèn em trên cành
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .36, 0]).khop('dau', 'than', [0, .5, 0]).khop('mat', 'dau', [0, EY, .47]).khop('nham', 'dau', [0, EY, .47]).khop('canh', 'dau', [0, 1.4, 0]).khop('tayT', 'canh', TREO[0]).khop('tayP', 'canh', TREO[1]).khop('chanT', 'goc', [.05, .33, 0]).khop('chanP', 'goc', [-.05, .33, 0]);
  const THEO = { khop2: 'dau', tron: (x, y) => em(.42, .7, y) };
  // thân lụa: nan tre dọc nổi lên, lụa căng võng vào giữa hai nan
  const B = duongVien([[.13, .43], [.25, .49], [.37, .6], [.45, .74], [.49, .9], [.468, 1.05], [.37, 1.18], [.24, 1.255], [.14, 1.29]]);
  const bau = (x, y) => hypot(x / .34, (y - CY) / .33), P = (az, v, off = 0) => { const { r, y, nr, ny } = B.at(v), f = az / 2 / PI * N + .5, h = sin(PI * (f - floor(f))), e = bau(r * sin(az), y), k = cos(az) > 0 ? tron(.3, 1, em(.8, 1.15, e)) : 1, d = -.13 * r * h ** .8 * k + off; return meo([sin(az) * (r + nr * d), y + ny * d, cos(az) * (r + nr * d)]); };
  const am = v => sin(PI * min(1, max(0, v))), giuaO = u => { const f = u * N + .5; return sin(PI * (f - floor(f))); };
  m.bongGia('than', B.khoi);
  m.tam('than', 'to', dayDeu(N * 4, .5 / N, 1 + .5 / N).slice(0, -1), [0, .06, .14, .22, .3, .38, .46, .54, .62, .7, .78, .86, .94, 1], (u, v) => P(u * 2 * PI, v), { kin: 1, ...THEO, ao: .55, toi: (u, v) => .86 + .14 * giuaO(u), sang: (u, v) => .15 + .14 * am(v) * (.5 + .5 * giuaO(u)), bong: .4, mau2: 'to3', pha: (u, v) => .3 * am(v) ** 2 * giuaO(u), bo: (u, v) => { const az = u * 2 * PI, { r, y } = B.at(v); return cos(az) > 0 && bau(r * sin(az), y) < .72; } });
  for (let i = 0; i < N; i++) { const az = (i + .5) / N * 2 * PI, W = dayDeu(12, .02, .98), L = []; let nay = []; for (const v of W) { const { r, y } = B.at(v); if (cos(az) > 0 && bau(r * sin(az), y) < .93) { if (nay.length > 1) L.push(nay); nay = []; continue; } const p = P(az, v), n = chuan([sin(az) * B.at(v).nr, B.at(v).ny, cos(az) * B.at(v).nr]); nay.push([ra(p, n, -.004), n, .021]); } if (nay.length > 1) L.push(nay); for (const q of L) m.ong('than', 'to2', q, { canh: 3, ...THEO, ao: .6, cao: 1.1 }); }
  // vầng sáng trước mặt
  { const RX = .315, RY = .3, v0 = B.tim(CY - RY), v1 = B.tim(CY + RY), W = [0, .012, .05, .12, .22, .34, .45, .55, .66, .78, .88, .95, .988, 1].map(t => v0 + (v1 - v0) * t); m.tam('than', 'to3', [-1.03, -1, -.92, ...dayDeu(8, -.76, .76), .92, 1, 1.03], W, (u, v) => { const { r, y } = B.at(v), q = sqrt(max(.0004, 1 - ((y - CY) / RY) ** 2)), x = max(-1, min(1, u)) * RX * q; return P(asin(x / r), v, abs(u) > 1 ? -.02 : .024 * min(1, .7 + 2.2 * (1 - abs(u))) * min(1, .5 + q)); }, { ...THEO, ao: .65, sang: (u, v) => .29 - .08 * abs(u), bong: .3, mau2: 'to', pha: (u, v) => { const { y } = B.at(v), q = (y - CY) / RY; return .75 * max(0, hypot(u * sqrt(max(0, 1 - q * q)), q) - .45) ** 1.5 / .41; }, phap: (u, v, k) => { if (abs(u) < 1) return k; const { r, y } = B.at(v), a = asin(sign(u) * RX * sqrt(max(.0004, 1 - ((y - CY) / RY) ** 2)) / r), g = sign(u) * .7; return chuan([sin(a) + cos(a) * g, .1, cos(a) - sin(a) * g]); } }); }
  // nắp trên, đế dưới
  nap(m, 'dau', 'go', [[.05, 1.255], [.135, 1.262], [.15, 1.275], [.186, 1.385], [.18, 1.405], [.15, 1.412], [.13, 1.395], [.001, 1.385]], 22); m.bongGia('dau', tien([0, 0, 0], [[0, 1.26], [.14, 1.27], [.18, 1.4], [0, 1.4]], .005));
  nap(m, 'than', 'go', [[.001, .315], [.13, .315], [.15, .325], [.153, .345], [.185, .44], [.178, .46], [.1, .475]], 22); m.bongGia('than', tien([0, 0, 0], [[0, .32], [.15, .33], [.18, .45], [0, .46]], .005));
  // chùm tua đỏ làm chân: hai nửa, mỗi nửa một chân
  for (const [t, s] of [['T', 1], ['P', -1]]) { const nua = (u, v) => { const [r, y] = giua([[.001, .006], [.17, .006], [.225, .03], [.215, .07], [.175, .17], [.14, .26], [.12, .34], [.001, .35]], v), w = 1 - .13 * (v < .8 ? 1 : .3) * (.5 + .5 * cos(u / .8 * 5 * 2 * PI)); if (u <= .8) { const g = (-90 + u / .8 * 180) * D; return [s * (cos(g) * r * w - .006), y, sin(g) * r * w * (s > 0 ? -1 : 1) * 1]; } const k = (u - .8) / .2; return [s * -.006, y, r * w * (1 - 2 * k) * (s > 0 ? -1 : 1)]; };
    m.tam('chan' + t, 'tua', [...dayDeu(20, 0, .8), .9], dayDeu(7), nua, { kin: 1, lat: 1, vet: 0, ao: .3, toi: (u, v) => u > .8 ? .7 : .55 + .45 * (.5 - .5 * cos(u / .8 * 10 * PI)) }); m.nan('chan' + t, 'tua2', dayDeu(8).map(k => { const g = (-90 + 180 * k) * D; return [s * (.004 + cos(g) * .137), .245, sin(g) * .137]; }), .02, { nu: 5, nv: 8, thang: 1, vet: 0 }); m.bongGia('chan' + t, que([s * .06, .28, 0], [s * .1, .06, 0], .06, .11)); }
  // mặt
  const mat = phong(B.khoi, .012);
  for (const s of [1, -1]) { const k = khung(mat, s * .142, EY, .8); matTron(m, k, mat, .084, .098, .032); matNham(m, k, 'to3', mat, .1, .106, .056, { sang: .22 }); const q = khung(mat, s * .262, .755, 1); m.vien('dau', 'ma', mat, q.p, q.n, .054, .034, .012, { canh: 16, sang: .1, ao: .6 }); }
  { const W = .08, Y = .765, du = x => Y - .098 * sqrt(max(0, 1 - (x / W) ** 2)); mang(m, 'dau', 'mieng', mat, -W, W, () => Y, du, .008, { nu: 12, bong: .5 }); net(m, 'dau', mat, [[-W - .012, Y + .004], [0, Y], [W + .012, Y + .004]], .014, { n: 4 }); const q = khung(mat, 0, .695, 1); m.vien('dau', 'mat', mat, q.p, q.n, .038, .02, .016, { canh: 12, vong: [1.03, .8, .001], bong: .5 }); }
  // cành tre và lá
  m.nan('canh', 'go2', [[0, 1.38, 0], [0, 1.5, -.04], [0, 1.62, -.1]], [.024, .02, .024], { nu: 6, nv: 4, vet: 0, len: [0, 0, 1] });
  const C = [[-.77, 1.53, -.07], [-.6, 1.605, -.1], [-.32, 1.68, -.11], [0, 1.64, -.11], [.32, 1.605, -.11], [.6, 1.66, -.1], [.76, 1.72, -.07]]; m.nan('canh', 'tre', C, [.044, .042, .04, .04, .037, .032, .026], { nu: 8, nv: 18 });
  for (const t of [.17, .39, .63, .84]) { const Q = congQua(C, 6), a = giua(Q, t - .006), b = giua(Q, t + .006); m.nan('canh', 'tre2', [a, b], .05, { nu: 8, nv: 2, vet: 0, thang: 1 }); }
  const laTre = (a, b, w, cg, phap) => { const u0 = b.map((v, i) => v - a[i]), t = chuan(u0), e = chuan(tich(phap, t)), n = tich(t, e); m.tam('canh', 'la', dayDeu(8).slice(0, -1), [0, .08, .22, .4, .58, .76, .9, 1], (u, v) => { const g = u * 2 * PI, k = v > .99 ? .04 : (.3 + .7 * sin(PI * min(1, v * .8 + .14))) * (1 - v ** 3.2); return [0, 1, 2].map(i => a[i] + u0[i] * v + e[i] * cos(g) * w * k + n[i] * (sin(g) * .017 * (k * .7 + .3) + cg * v * v - abs(cos(g)) * w * k * -.28)); }, { kin: 1, vet: 0, bong: .4 }); m.ong('canh', 'la2', dayDeu(4, .02, .85).map(v => [a.map((q, i) => q + u0[i] * v + n[i] * (.012 + cg * v * v)), n, .012 * (1.1 - v)]), { canh: 3, ao: .6 }); };
  laTre([-.7, 1.57, -.08], [-.78, 1.84, -.03], .07, -.03, [.5, .2, 1]); laTre([.62, 1.68, -.09], [.8, 1.53, .1], .062, -.03, [.3, 1, .4]); laTre([.72, 1.71, -.075], [.8, 1.92, -.02], .062, .03, [-.5, .3, 1]);
  // hai đèn em: hồng và xanh, mắt cười tít
  for (const [t, s, mau, nan_, x] of [['T', 1, 'luc', 'luc2', TREO[0]], ['P', -1, 'hong', 'hong2', TREO[1]]]) {
    const kh = 'tay' + t, cy = s > 0 ? 1.12 : 1.085, X = x[0] + s * .02, Z = x[2] + .02, S = .0078, b = duongVien([[9, -25], [18, -20], [24, -11], [25.5, 0], [22, 12], [15, 22], [7, 28]].map(([r, y]) => [r * S, -y * S]).reverse()), f0 = b.khoi, f = tuy((px, y, z) => f0.d(px - X, y - cy, z - Z) - .004, [X - .25, cy - .3, Z - .25], [X + .25, cy + .3, Z + .25]), n = 8;
    m.nan(kh, 'go2', [x, [(x[0] + X) / 2, (x[1] + cy + .24) / 2, x[2] + .01], [X, cy + .24, Z]], [.022, .017, .02], { nu: 6, nv: 3, vet: 0, len: [0, 0, 1] });
    const pb = (az, v, off = 0) => { const { r, y, nr, ny } = b.at(v), q = az / 2 / PI * n + .5, h = sin(PI * (q - floor(q))), tr = cos(az) > .5 ? .35 : 1, d = -.13 * r * h ** .8 * tr + off; return meo([X + sin(az) * (r + nr * d), cy + y + ny * d, Z + cos(az) * (r + nr * d)], .006); }, gO = u => { const q = u * n + .5; return sin(PI * (q - floor(q))); };
    m.tam(kh, mau, dayDeu(n * 4, .5 / n, 1 + .5 / n).slice(0, -1), [0, .1, .24, .38, .5, .62, .76, .9, 1], (u, v) => pb(u * 2 * PI, v), { kin: 1, ao: .45, sang: (u, v) => .08 + .16 * am(v) * (.5 + .5 * gO(u)), bong: .4 }); m.bongGia(kh, f);
    for (let i = 0; i < n; i++) { const az = (i + .5) / n * 2 * PI, W = cos(az) > .5 ? null : dayDeu(8, .03, .97); if (!W) { for (const [a, c] of [[.03, .24], [.8, .97]]) m.ong(kh, nan_, dayDeu(3, a, c).map(v => { const q = b.at(v), k = chuan([sin(az) * q.nr, q.ny, cos(az) * q.nr]); return [ra(pb(az, v), k, -.003), k, .0125]; }), { canh: 3, ao: .6 }); continue; } m.ong(kh, nan_, W.map(v => { const q = b.at(v), k = chuan([sin(az) * q.nr, q.ny, cos(az) * q.nr]); return [ra(pb(az, v), k, -.003), k, .0125]; }), { canh: 3, ao: .6 }); }
    for (const [y0, y1] of [[.19, .25], [-.265, -.21]]) m.tien2(kh, 'go', [[.001, y0], [.066, y0 + .002], [.078, y0 + .012], [.078, y1 - .012], [.066, y1 - .002], [.001, y1]], 14, { at: [X, cy, Z], vet: 0, ao: .3 });
    quaTua(m, kh, [X, cy - .265, Z], .012, .16, .036, .06, { nu: 12 });
    const net2 = (ds, r) => m.ong(kh, 'muc', congQua(ds.map(p => [...p]), 3).map(([u, v], i, Q) => { const q = cham(f, [X + u, cy + v, Z], [0, 0, 1]), k = i / (Q.length - 1); return [ra(q.p, q.n, 0), q.n, r * (1 - .4 * abs(2 * k - 1) ** 3)]; }), { canh: 4, ao: .7 });
    for (const g of [1, -1]) net2([[g * .078 - .036, .0], [g * .078, .034], [g * .078 + .036, .0]], .0155); net2([[-.036, -.052], [0, -.073], [.036, -.052]], .0135);
  }
  m.diem = { cao: 1.88, tam: [0, .82, 0], mieng: [0, .73, .56], tay: [.62, 1.08, .06], beo: .5 };
  await m.xong();
}
