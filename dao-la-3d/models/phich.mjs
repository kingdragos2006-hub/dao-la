// ===== Phích Hoa (phich): phích nước vỏ sắt in hoa, vai nhôm, nút bấc, quai chống nạnh làm tay =====
// Theo hình vẽ phich() trong gamenow/art3.js: x = (X-100)*.0096, y = (192-Y)*.0096. Cành hoa sau lưng, miệng phích dưới nút là tự nghĩ; hoa năm cánh vẽ theo hình của game. Chạy: node models/phich.mjs
/* Khớp riêng: nut (nút bấc, bật lên bằng p y, nghiêng r x z; dưới nút là miệng phích có nước sôi), khoiT, khoiP (hai cuộn hơi hai bên nút: lắc r x z, thu phóng s, về 0 là tắt).
   tayT là quai: r z dương thì quai rời hông giơ ra như cánh tay. dau: ngả nửa trên, vỏ tự uốn mềm theo */
import { Mo, xuat, cau, que, hop, tru, tien, tuy, mtx, congQua, nhieu } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, atan2, sqrt, sign, floor } = Math, D = PI / 180;

// ---- đồ nghề nhỏ ----
const kep = (v, a, b) => min(b, max(a, v)), em = (a, b, v) => { v = kep((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const cong = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); }, tich = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], cham3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const quanh = (g, r, y) => [sin(g * D) * r, y, cos(g * D) * r]; // điểm quanh trục đứng: g độ, 0 là trước mặt, 90 là bên +X
const phong = (p, r) => tuy((x, y, z) => p.d(x, y, z) - r, p.lo.map(v => v - r), p.hi.map(v => v + r), p.k);
const huong = (f, p) => { const e = .005; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.2) => { h = chuan(h); let t = xa; for (let i = 0; i < 160; i++) { const d = f.d(...cong(o, h, t)); if (d < .0005) break; t -= d * .7; } const p = cong(o, h, t); return { p, n: huong(f, p) }; }; // từ ngoài đi vào, chạm mặt khối ở đâu
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const khung = (n, g = 0) => mtx([-asin(n[1]) / D, atan2(n[0], n[2]) / D, g]), trong = (M, at, p) => [0, 1, 2].map(j => at[j] + M[j * 3] * p[0] + M[j * 3 + 1] * p[1] + M[j * 3 + 2] * p[2]);
const deu = (pts, n) => { const Q = congQua(pts.map(p => [...p]), 8), L = [0]; for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + hypot(...Q[i].map((v, j) => v - Q[i - 1][j]))); return Array.from({ length: n + 1 }, (_, i) => { const l = i / n * L[L.length - 1]; let k = 1; while (k < L.length - 1 && L[k] < l) k++; const t = (l - L[k - 1]) / (L[k] - L[k - 1] || 1); return Q[k - 1].map((v, j) => v + (Q[k][j] - v) * t); }); }; // chia đều đường cong thành n đoạn

/* Bàn nặn tay: miếng đất dựng thẳng bằng các vòng điểm, mỏng mịn mà nhẹ. dung: khớp đứng yên (in bóng tối lên nhau); khớp khác chỉ tự in lên mình.
   vongs(khop, mau, H, o): H là các vòng điểm nối nhau; o.dau, o.cuoi: bịt đầu; o.kin: vòng cuối nối về vòng đầu; o.lat: lật mặt vào trong; o.toi(i, k): tối thêm */
function banNan(m, dung) {
  const viec = [], ma = []; let nay = '';
  const ten = q => m.xuong_[q.kh].ten;
  m.chung = (x, y, z) => { let d = 1e9; for (const q of [...m.mieng_, ...ma]) { const g = q.ten_ || (q.ten_ = ten(q)); if (g !== nay && (!dung.test(g) || q.rieng)) continue; const b = hypot(max(q.lo[0] - x, 0, x - q.hi[0]), max(q.lo[1] - y, 0, y - q.hi[1]), max(q.lo[2] - z, 0, z - q.hi[2])); if (b < d && b < .5) d = min(d, q.d(x, y, z)); } return d; };
  const nuongCu = m.nuong.bind(m); m.nuong = () => { m.mieng_.forEach(p => { const c = p.c, t = ten(p); Object.defineProperty(p, 'c', { get() { nay = t; return c; } }); }); return nuongCu(); };
  const toi = (q, h) => { let oc = 0; for (const [d, w] of [[.03, 1], [.07, .8], [.14, .6], [.25, .4]]) { const z = min(m.chung(...cong(q, h, d)), q[1] + h[1] * d + .01); oc += kep((d - z) / d, 0, 1) * w; } return oc / 2.8; };
  const bong = (khop, ...ds) => ds.flat().forEach(p => ma.push({ ...p, kh: m.ix(khop) })); // khối chỉ để tính bóng ở khe
  const vongs = (khop, mau, H, o = {}) => viec.push([khop + '/' + mau, (V, T) => {
    const K = H[0].length, L = H.length, P = H.flat().map(p => [...p]), F = [], tb = h => h.reduce((a, p) => cong(a, p), [0, 0, 0]).map(v => v / K), c = mauSo(m.mau[mau] || mau), kh = m.ix(khop), b0 = V.length, seed = b0 * .37;
    for (let i = 0; i < (o.kin ? L : L - 1); i++) for (let k = 0; k < K - (o.ho ? 1 : 0); k++) { const a = i * K + k, b = i * K + (k + 1) % K, i2 = (i + 1) % L * K, d = i2 + k, e = i2 + (k + 1) % K; F.push([a, b, d], [b, e, d]); }
    if (o.dau) { const z = P.push(Array.isArray(o.dau) ? o.dau : tb(H[0])) - 1; for (let k = 0; k < K; k++) F.push([z, (k + 1) % K, k]); }
    if (o.cuoi) { const z = P.push(Array.isArray(o.cuoi) ? o.cuoi : tb(H[L - 1])) - 1, b = (L - 1) * K; for (let k = 0; k < K; k++) F.push([z, b + k, b + (k + 1) % K]); }
    const g = o.goc || tb(P.length ? P : H[0]).map((_, j) => P.reduce((a, p) => a + p[j], 0) / P.length); let s = 0; const mat = ([a, b, d]) => tich(cong(P[b], P[a], -1), cong(P[d], P[a], -1));
    for (const f of F) s += cham3(mat(f), cong(P[f[0]], g, -1)); if ((s < 0) !== !!o.lat) F.forEach(f => f.reverse());
    const huongs = () => { const N = P.map(() => [0, 0, 0]); for (const f of F) { const n = mat(f); for (const i of f) for (let j = 0; j < 3; j++) N[i][j] += n[j]; } return N.map(chuan); };
    let N = huongs(); const nz = o.non ?? .005; if (nz) { P.forEach((p, i) => { const h = nz * (nhieu(p[0] * 3.1 + seed, p[1] * 3.1, p[2] * 3.1) * .65 + nhieu(p[0] * 7.3, p[1] * 7.3 + seed, p[2] * 7.3) * .35); P[i] = cong(p, N[i], h); }); N = huongs(); }
    nay = khop; P.forEach((p, i) => { const r = i < L * K ? i / K | 0 : i - L * K ? L : -1, k2 = o.khop2 ? m.ix(o.khop2) : kh; V.push([...p, ...N[i], ...c, max(o.ao ?? .16, 1 - toi(p, N[i]) * (o.kAo ?? 1)) * (o.toi ? o.toi(r, i % K) : 1), o.bong ?? .32, o.sang || 0, kh, k2, o.khop2 ? o.tron(p) : 0, o.vet ?? 1]); });
    for (const f of F) T.push(...f.map(i => b0 + i));
  }]);
  // tiện tròn quanh trục: đường [[bán kính, cao]...], nu: số cạnh, nv: số khúc (0: giữ nguyên các điểm); bán kính đầu cuối bằng 0 thì tự bịt
  const tienO = (khop, mau, pts, nu, nv, o = {}) => { let Q = nv ? deu(pts, nv) : pts; const M = o.xoay ? mtx(o.xoay) : [1, 0, 0, 0, 1, 0, 0, 0, 1], at = o.at || [0, 0, 0], [sx, sz] = o.ep || [1, 1], q = ([r, y], u) => trong(M, at, [sin(u) * r * sx, y, cos(u) * r * sz]), e = {}; if (Q[0][0] < .004) { e.dau = q(Q[0], 0); Q = Q.slice(1); } if (Q[Q.length - 1][0] < .004) { e.cuoi = q(Q[Q.length - 1], 0); Q = Q.slice(0, -1); } vongs(khop, mau, Q.map(p => Array.from({ length: nu }, (_, i) => q(p, i / nu * 2 * PI))), { ...e, ...o }); };
  const cauO = (khop, mau, at, r, nu = 12, nv = 6, o = {}) => { const [a, b, c] = Array.isArray(r) ? r : [r, r, r]; tienO(khop, mau, Array.from({ length: nv + 1 }, (_, i) => { const t = -PI / 2 + i / nv * PI; return [cos(t) * (i % nv ? 1 : 0), sin(t) * b]; }), nu, 0, { at, ep: [a, c], ...o }); };
  // con đất vê tròn chạy qua các điểm. r: số hoặc mảng; o.K: số cạnh, o.n: số đoạn giữa hai điểm, o.kin: khép vòng, o.det: [hướng, tỉ lệ] ép dẹt
  const ongO = (khop, mau, pts, r, o = {}) => {
    const K = o.K || 6, P0 = pts.map((p, i) => [...p, Array.isArray(r) ? r[i] : r]), Q = o.thang || o.kin ? P0 : congQua(P0, o.n || 3), n = Q.length, H = []; let e = null; const dt = o.det && chuan(o.det[0]);
    const them = (q, t, rr) => { if (!e) e = chuan(tich(t, abs(t[1]) < .8 ? [0, 1, 0] : [1, 0, 0])); e = chuan(cong(e, t, -cham3(e, t))); const f = tich(t, e); H.push(Array.from({ length: K }, (_, k) => { const a = (k + (o.lech || 0)) / K * 2 * PI; let v = [0, 1, 2].map(j => (e[j] * cos(a) + f[j] * sin(a)) * rr); if (dt) v = cong(v, dt, cham3(v, dt) * (o.det[1] - 1)); return cong(q, v); })); };
    for (let i = 0; i < n; i++) { const q = Q[i].slice(0, 3), a = Q[o.kin ? (i + n - 1) % n : max(0, i - 1)], b = Q[o.kin ? (i + 1) % n : min(n - 1, i + 1)], t = chuan([0, 1, 2].map(j => b[j] - a[j])), R = Q[i][3]; if (!o.kin && i === 0 && !o.cut) them(cong(q, t, -R * .55), t, R * .62); them(q, t, R); if (!o.kin && i === n - 1 && !o.cut) them(cong(q, t, R * .55), t, R * .62); }
    const T0 = !o.kin && { dau: cong(H[0].reduce((a, p) => cong(a, p, 1 / K), [0, 0, 0]), chuan(cong(Q[0].slice(0, 3), Q[1].slice(0, 3), -1)), o.cut ? 0 : Q[0][3] * .22), cuoi: cong(H[H.length - 1].reduce((a, p) => cong(a, p, 1 / K), [0, 0, 0]), chuan(cong(Q[n - 1].slice(0, 3), Q[n - 2].slice(0, 3), -1)), o.cut ? 0 : Q[n - 1][3] * .22) }; vongs(khop, mau, H, { kin: o.kin, ...T0, vet: 0, non: .003, ...o, ...(o.kin ? { lat: 0 } : {}) }); };
  // miếng đất ấn lên một mặt: dat(x, y, h) -> điểm; vien(góc) -> [x, y] đường viền; o.h: độ dày, o.cao(x, y): phồng thêm, o.vong: [[tỉ lệ, phần độ dày]...] từ ngoài vào
  const an = (khop, mau, dat, vien, o = {}) => { const K = o.K || 14, h = o.h ?? .014, cao = o.cao || (() => 0), W = o.vong || [[1.03, -1], [1, .35], [.86, .92], [.5, 1]], q = (x, y, w, k) => dat(x, y, w < 0 ? w * (o.vay ?? .02) : cao(x, y) + w * h); vongs(khop, mau, W.map(([k, w]) => Array.from({ length: K }, (_, i) => { const [x, y] = vien(i / K * 2 * PI); return q(x * k, y * k, w); })), { cuoi: q(0, 0, 1), toi: r => r === 0 ? (o.vienToi ?? .6) : r === 1 ? .5 + .5 * (o.vienToi ?? .6) : 1, ...o }); };
  const tren = (f, at, n, g = 0, xa = .5) => { const M = khung(n, g); return (x, y, h) => { const c = cham(f, trong(M, at, [x, y, 0]), n, xa); return cong(c.p, n, h); }; }; // đặt lên khối f, nhìn theo hướng n
  // lá mập nhọn đầu từ a tới b; phap: hướng mặt lá, cg: độ võng, hinh(v): bề ngang theo chiều dài
  const laO = (khop, mau, a, b, rong, dy, phap, cg = 0, o = {}) => { const u = cong(b, a, -1), t = chuan(u), e = chuan(tich(phap, t)), n = tich(t, e), nv = o.nv || 5, K = o.K || 8, hinh = o.hinh || (v => sin(PI * min(1, v * .72 + .24)) ** .8), S = v => cong(cong(a, u, v), n, cg * 4 * v * (1 - v) + (o.quan || 0) * v * v); vongs(khop, mau, Array.from({ length: nv }, (_, i) => { const v = i / nv, w = rong * hinh(v); return Array.from({ length: K }, (_, k) => { const g = k / K * 2 * PI, x = cos(g), y = sin(g); return cong(cong(S(v), e, x * w), n, y * dy * (.55 + .45 * (1 - v)) + (o.mang || 0) * x * x * w); }); }), { dau: S(-.03), cuoi: S(1), vet: 0, non: .003, bong: .4, ...o }); if (o.gan) ongO(khop, o.gan, [.04, .35, .65, .9].map(v => cong(S(v), n, dy * (.8 - .3 * v))), [.02, .017, .013, .007].map(r => r * (o.rGan || 1)), { K: 4, n: 1, kAo: .4, khop2: o.khop2, tron: o.tron }); return S; };
  m.goi = (g0 => (V, T, dem) => { for (const [nhan, f] of viec) { const c = T.length; f(V, T); dem.push([nhan, (T.length - c) / 3]); } if (process.env.DEM) { const S = {}; for (const [i, n] of dem) { const k = m.mieng_[i] ? 'm:' + ten(m.mieng_[i]) + i : i; S[k] = (S[k] || 0) + n; } console.log(Object.entries(S).sort((a, b) => b[1] - a[1]).map(e => e.join(' ')).join(' | ')); } return g0(V, T, dem); })(m.goi.bind(m));
  return { bong, vongs, tienO, cauO, ongO, an, tren, laO };
}
const bau = (rx, ry = rx) => a => [cos(a) * rx, sin(a) * ry], vuong = (w, h, p = 4) => a => { const c = cos(a), s = sin(a); return [sign(c) * abs(c) ** (2 / p) * w, sign(s) * abs(s) ** (2 / p) * h]; }; // viền bầu dục, viền chữ nhật bo góc

// mắt tròn đen hiền: hai đốm sáng, vệt màu dưới đáy; kèm mí nhắm. x, y: chỗ đặt trên khối f; r: [ngang, dọc, phồng]
function doiMat(m, { an, tren, ongO }, f, x, y, r, { day, mi, len = .05 }) {
  for (const s of [1, -1]) {
    const c = cham(f, [s * x, y, 0], [0, 0, 1]), n = chuan([c.n[0] * .8, c.n[1] * .5 + len, c.n[2]]), [a, b, h] = r, dat = tren(f, c.p, n), vom = (u, v) => h * sqrt(max(0, 1.02 - (u / a) ** 2 - (v / b) ** 2)), lui = (dx, dy) => (u, v, w) => dat(u + dx, v + dy, w), T = { vet: 0, non: 0, vienToi: 1 };
    an('mat', 'muc', dat, bau(a, b), { ...T, h: .008, cao: vom, bong: 1, K: 20, vong: [[1.03, -1], [1, 0], [.93, .8], [.75, 1], [.42, 1]] });
    an('mat', day, lui(0, -b * .46), bau(a * .6, b * .36), { ...T, h: .012, vay: -.002, cao: (u, v) => vom(u, v - b * .46) + .004, bong: .8, K: 14, vong: [[1.06, 0], [.94, .9], [.5, 1]] });
    an('mat', 'trang', lui(-a * .3, b * .4), bau(a * .37, b * .34), { ...T, h: .014, vay: -.002, cao: (u, v) => vom(u - a * .3, v + b * .4) + .004, bong: 1, K: 12, vong: [[1.08, 0], [.92, .9], [.45, 1]], sang: .12 });
    an('mat', 'trang', lui(a * .36, -b * .02), bau(a * .13, b * .12), { ...T, h: .012, vay: -.002, cao: (u, v) => vom(u + a * .36, v - b * .02) + .004, bong: 1, K: 7, vong: [[1.1, 0], [.8, 1]] });
    const vm = (u, v) => (h + .015) * sqrt(max(0, 1 - (u / a / 1.07) ** 2 * .94 - (v / b / 1.07) ** 2 * .94));
    an('nham', mi, dat, bau(a * 1.07, b * 1.07), { h: .008, cao: vm, K: 16, vong: [[1.04, -1], [1, .1], [.72, 1]] });
    ongO('nham', 'muc', [-1, -.55, 0, .55, 1].map(t => { const u = t * a * .74, v = -b * .3 + t * t * b * .32; return dat(u, v, vm(u, v) + .008); }), [.013, .02, .022, .02, .013], { K: 5, n: 2, bong: .5 });
  }
}

const m = new Mo('phich', { o: .032, k: .03, non: .005, bong: .5, sai: .004, mau: { do: '#e2543f', do2: '#a5322b', kem: '#fbeedd', kem2: '#e8d2b4', bac: '#c9d2d6', bac2: '#86949b', bac3: '#5f6d75', bac4: '#e6ecee', hong: '#f08aa0', hong2: '#d9607c', hong3: '#f9bcc6', vang: '#f7cf5a', vang2: '#d99a2e', la: '#5f9a4a', la2: '#3f7436', gan: '#9cc77c', bac_: '#dcb27c', bac_2: '#a87845', hoi: '#fffaf0', nuoc: '#8fcfdc', nuocS: '#e4f6f6', muc: '#2a1820', trang: '#ffffff', cam: '#e0673a', mieng: '#5a1d1c', luoi: '#e2705c', ma: '#ec8876' } });
const YV = 1.12, YC = .375, MIENG = 1.545; // mép trên, mép dưới vỏ hoa; miệng phích
m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .2, 0]).khop('dau', 'than', [0, .42, 0]).khop('mat', 'dau', [0, .84, .48]).khop('nham', 'dau', [0, .84, .48]);
m.khop('tayT', 'dau', [.42, 1.18, 0]).khop('tayP', 'dau', [-.43, .8, .06]).khop('chanT', 'goc', [.25, .15, .02]).khop('chanP', 'goc', [-.25, .15, .02]).khop('nut', 'dau', [0, MIENG - .02, 0]).khop('khoiT', 'dau', quanh(58, .25, MIENG - .01)).khop('khoiP', 'dau', quanh(-112, .25, MIENG - .01));
const nan = banNan(m, /^(than|dau|nut|chan)/), { bong, vongs, tienO, cauO, ongO, an, tren, laO } = nan;
const UON = { khop2: 'dau', tron: p => em(.36, .62, p[1]) }; // đáy đứng yên, nửa trên ngả theo đầu

// ---- vỏ: đáy đỏ, đai nhôm, áo kem in hoa, đai đỏ, vai nhôm vòm lên miệng phích ----
const RK = y => .488 + .014 * sin(PI * kep((y - YC) / (YV - YC), 0, 1)), ao = tien([0, 0, 0], [[0, .3], [.488, .3], [.497, .55], [.502, .75], [.497, .95], [.488, 1.2], [0, 1.2]], .001);
bong('than', ao, tien([0, 0, 0], [[0, .09], [.4, .09], [.47, .16], [.5, .25], [.5, .37], [0, .37]], .01));
bong('dau', tien([0, 0, 0], [[0, 1.1], [.5, 1.12], [.495, 1.26], [.46, 1.3], [.4, 1.42], [.28, 1.51], [.23, MIENG], [0, MIENG]], .005));
tienO('than', 'do', [[0, .085], [.33, .085], [.42, .1], [.475, .16], [.492, .235]], 30, 0, { non: .008, bong: .7 });
tienO('than', 'bac', [[.47, .222], [.512, .232], [.524, .255], [.524, .345], [.512, .368], [.47, .38]], 34, 0, { non: .008, bong: .75 });
ongO('than', 'bac2', Array.from({ length: 30 }, (_, i) => quanh(i * 12, .5, .222)), .014, { K: 4, kin: 1, bong: .5 });
tienO('than', 'kem', [[.484, .355], ...[0, .12, .28, .5, .72, .88, 1].map(t => { const y = YC + (YV - YC) * t; return [RK(y), y]; })], 34, 0, { ...UON, non: .009, bong: .6 });
tienO('dau', 'do', [[.47, 1.1], [.512, 1.108], [.522, 1.13], [.519, 1.215], [.508, 1.238], [.46, 1.262]], 34, 0, { non: .008, bong: .7 });
tienO('dau', 'bac', [[.462, 1.235], [.482, 1.252], [.484, 1.285], [.47, 1.34], [.425, 1.415], [.35, 1.475], [.27, 1.51], [.243, 1.52], [.246, MIENG - .005], [.232, MIENG + .008], [.206, MIENG], [.2, 1.5], [.198, 1.46]], 32, 0, { non: .008, bong: .85 });
ongO('dau', 'bac2', Array.from({ length: 28 }, (_, i) => quanh(i / 28 * 360, .474, 1.25)), .014, { K: 4, kin: 1, bong: .5 });
// nước sôi trong miệng phích
tienO('dau', 'nuoc', [[.205, 1.45], [.2, 1.488], [.1, 1.496], [0, 1.498]], 16, 0, { non: 0, vet: 0, bong: .95, kAo: .5 });
for (const [x, z, r] of [[.07, .05, .045], [-.08, .03, .035], [.0, -.09, .04], [-.05, .11, .025]]) an('dau', 'nuocS', (u, v, h) => [x + u, 1.493 + h, z + v], bau(r), { K: 8, h: .02, vay: .01, vong: [[1.03, -1], [.8, .7]], vet: 0, non: 0, bong: .95, kAo: .3 });

// mấy chỗ tróc men lộ sắt, đồ dùng lâu năm
for (const [k, R0, g, y, a, b, x] of [['dau', .518, -24, 1.215, .05, .024, 0], ['dau', .52, -14, 1.135, .026, .02, 1], ['dau', .52, 152, 1.13, .055, .024, 2], ['dau', .518, 101, 1.21, .03, .022, 3], ['than', .522, 20, .352, .04, .018, 1.5], ['than', .522, -160, .27, .045, .02, 2.5]]) an(k, k === 'dau' ? 'bac3' : 'bac2', (u, v, h) => { const t = g * D + u / R0, q = R0 + h; return [sin(t) * q, y + v, cos(t) * q]; }, t => { const w = 1 + .22 * sin(3 * t + x) + .12 * sin(5 * t + x * 2); return [cos(t) * a * w, sin(t) * b * w]; }, { K: 11, h: .005, vay: .02, non: 0, bong: .35, kAo: .5, vong: [[1.05, -1], [.85, 1]] });

// ---- nút bấc ----
tienO('nut', 'bac_', [[0, MIENG - .11], [.15, MIENG - .11], [.178, MIENG - .08], [.196, MIENG + .006], [.214, MIENG + .014], [.226, MIENG + .05], [.232, MIENG + .12], [.226, MIENG + .165], [.196, MIENG + .195], [.12, MIENG + .212], [0, MIENG + .217]], 24, 0, { non: .02, bong: .12 });
bong('nut', tien([0, 0, 0], [[0, MIENG - .1], [.18, MIENG - .08], [.22, MIENG + .03], [.226, MIENG + .16], [.18, MIENG + .195], [0, MIENG + .208]], .004));
{ const f = tien([0, 0, 0], [[0, 1.4], [.214, 1.4], [.226, MIENG + .05], [.232, MIENG + .12], [.226, MIENG + .165], [.196, MIENG + .195], [.12, MIENG + .212], [0, MIENG + .217]], .002);
  for (const [g, y, a, b, x] of [[14, .11, .034, .011, 12], [-22, .06, .022, .01, -20], [-48, .13, .03, .012, 8], [62, .07, .036, .011, -8], [104, .13, .028, .012, 15], [140, .07, .034, .011, 0], [178, .12, .03, .012, -14], [-140, .06, .026, .011, 10], [-105, .12, .036, .011, 5], [-75, .06, .022, .01, 0], [30, .6, .034, .012, 70], [-95, .75, .03, .012, 20], [165, .8, .034, .011, -40], [80, .35, .022, .011, 0]]) { const top = y > .2, n = top ? [0, 1, 0] : quanh(g, 1, 0), c = cham(f, top ? quanh(g, y * .19, 1.6) : [0, MIENG + y, 0], n, .5); an('nut', 'bac_2', tren(f, c.p, c.n, x), bau(a, b), { K: 7, h: .003, vay: .012, non: 0, bong: .08, kAo: .5, vong: [[1.05, -1], [.8, 1]] }); } }

// ---- hai đám hơi xì ra ở kẽ nút: mây đất, mấy cục tròn ép vào nhau ----
for (const [t, g, ds] of [['T', 58, [[0, .3, .06, .115], [-28, .29, .015, .086], [25, .285, .01, .082], [8, .355, .168, .086], [-6, .395, .262, .054]]], ['P', -112, [[0, .292, .05, .1], [-26, .282, .012, .074], [22, .28, .01, .07], [-8, .342, .146, .073], [6, .372, .224, .045]]]])
  ds.forEach(([dg, q, y, r], i) => cauO('khoi' + t, 'hoi', quanh(g + dg, q, MIENG + y), [r * 1.05, r * .96, r * 1.05], i > 3 ? 8 : 11, i > 3 ? 5 : 7, { non: .008, bong: .2, kAo: .4, ao: .5 }));

// ---- quai làm tay trái: chống nạnh; tay phải thõng xuống, bàn tay tròn có ngón cái ----
{ const P = [[.4, 1.185, 0], [.56, 1.2, 0], [.715, 1.12, 0], [.79, .97, 0], [.8, .81, 0], [.755, .66, 0], [.65, .565, 0], [.555, .545, 0]];
  ongO('tayT', 'bac', P, [.062, .06, .056, .054, .054, .056, .058, .06], { K: 9, n: 2, bong: .8, vet: 1, non: .008, det: [[0, 0, 1], 1.18] }); bong('tayT', que(P[1], P[2], .055), que(P[2], P[4], .055), que(P[4], P[6], .055));
  cauO('tayT', 'bac', [.553, .54, .006], [.062, .088, .09], 12, 6, { bong: .8 }); cauO('tayT', 'bac', [.585, .62, .055], [.034, .052, .034], 8, 4, { bong: .8 });
  for (const [y, k, h] of [[1.187, 'dau', .098], [.54, 'than', .11]]) { const n = [1, 0, 0]; an(k, 'bac3', (u, v, w) => [sqrt(max(.01, (y > 1 ? .52 : .5) ** 2 - u * u)) + w, y + v, u], bau(.082, h * .82), { ...(k === 'than' ? UON : {}), K: 12, h: .022, vay: .01, bong: .6 }); }
  const Q = [[-.4, .79, .05], [-.55, .765, .07], [-.655, .68, .09], [-.695, .57, .11]]; ongO('tayP', 'bac', Q, [.062, .058, .054, .052], { K: 9, n: 2, bong: .8, vet: 1, non: .008 }); bong('tayP', que(Q[0], Q[2], .055), cau([-.705, .49, .12], .09));
  cauO('tayP', 'bac', [-.705, .485, .12], [.092, .1, .092], 14, 8, { bong: .8, non: .01 }); cauO('tayP', 'bac', [-.632, .515, .175], [.038, .055, .038], 8, 4, { bong: .8, xoay: [30, 0, -30] });
  an('dau', 'bac3', tren(ao, [-.49, .8, .05], [-1, 0, .1]), bau(.08, .085), { K: 12, h: .022, vay: .01, bong: .6 }); }

// ---- chân nhôm loe ----
for (const [s, t] of [[1, 'T'], [-1, 'P']]) { const x = s * .255, H = [[0, .175, .205, .03], [.045, .182, .212, .03], [.105, .158, .19, .02], [.15, .14, .175, .01], [.21, .13, .165, 0]].map(([y, w, d, z]) => Array.from({ length: 16 }, (_, k) => { const [a, b] = vuong(w, d, 3.4)(k / 16 * 2 * PI); return [x + a + s * (.17 - y) * .12, y, .04 + z + b]; })); vongs('chan' + t, 'bac2', H, { dau: 1, cuoi: 1, non: .008, bong: .6 }); bong('chan' + t, hop([x, .1, .06], [.15, .1, .18], .04)); }

// ---- hoa in trên áo: cánh đất ấn từng miếng ----
const mat0 = (g, y) => (u, v, h) => { const a = g * D + u / .5, r = RK(y + v) + h; return [sin(a) * r, y + v, cos(a) * r]; };
function hoa(g, y, r, mau, mau2, { nghieng = 0, nam = 5 } = {}) {
  const dat = mat0(g, y);
  for (let i = 0; i < nam; i++) { const t = i * 2 * PI / nam + PI / 2 + nghieng, cx = cos(t), cy = sin(t), cao = i % 2 ? .006 : 0; an('than', mau, (u, v, h) => dat(cx * r + u * cx - v * cy, cy * r + u * cy + v * cx, h), a => { const c = cos(a), s = sin(a); return [c * r * .74 - (c > .9 ? r * .1 : 0), s * r * (.66 + .1 * c)]; }, { ...UON, K: 9, h: .024 + cao, vay: .008, non: .003, bong: .5, kAo: .7, vong: [[1.03, -1], [.9, .85], [.4, .8]] });
    if (mau2) an('than', mau2, (u, v, h) => dat(cx * r * .78 + u * cx - v * cy, cy * r * .78 + u * cy + v * cx, h + .021 + cao), bau(r * .34, r * .15), { ...UON, K: 6, h: .008, vay: .004, non: 0, bong: .4, kAo: .4, vong: [[1.02, -1], [.7, 1]] }); }
  an('than', 'vang', dat, bau(r * .52), { ...UON, K: 9, h: .043, vay: 0, non: .003, bong: .5, kAo: .6, vong: [[1, -1], [.9, .8], [.45, 1]] });
}
const laIn = (g, y, dai, rong, goc, mau = 'la') => { const dat = mat0(g, y), c = cos(goc * D), s = sin(goc * D), M = (u, v, h) => dat(u * c - v * s, u * s + v * c, h); an('than', mau, (u, v, h) => M(u + dai / 2, v, h), a => { const x = cos(a), q = sin(a); return [x * dai / 2, sign(q) * abs(q) ** 1.35 * rong * (1 - .25 * x)]; }, { ...UON, K: 10, h: .02, vay: .008, non: .003, bong: .45, kAo: .7, vong: [[1.03, -1], [.82, .85]] }); ongO('than', 'gan', [.08, .5, .85].map(t => M(dai * t, 0, .021)), [.007, .009, .004], { ...UON, K: 4, n: 1, cut: 1, kAo: .4 }); };
const canh = (P, r = .014) => ongO('than', 'la2', P.map(([g, y]) => mat0(g, y)(0, 0, .006)), r, { ...UON, K: 5, n: 2, kAo: .5 });
// trước: ba bông như hình vẽ
laIn(-34, .52, .2, .062, 32); laIn(-55, .56, .17, .055, 150, 'la2'); hoa(-43, .5, .088, 'hong', 'hong2');
laIn(37, .955, .17, .055, 208); laIn(56, .96, .16, .05, -38, 'la2'); hoa(47, .995, .08, 'hong', 'hong2', { nghieng: .3 });
laIn(38, .56, .17, .052, 128); hoa(45, .505, .066, 'do', null, { nghieng: .2 });
// sau lưng: một cành hoa vắt chéo, ba bông, hai nụ
canh([[212, .42], [204, .56], [190, .66], [176, .76], [165, .9], [158, 1.04]], [.018, .017, .016, .015, .013, .01]); canh([[186, .68], [198, .8], [207, .93]], [.014, .012, .009]); canh([[176, .76], [160, .72], [148, .62]], [.013, .011, .009]);
hoa(181, .745, .108, 'hong', 'hong2', { nghieng: .15 }); hoa(150, .55, .078, 'do', null, { nghieng: .5 }); hoa(209, .965, .074, 'hong3', 'hong', { nghieng: .1 });
laIn(200, .56, .2, .06, 158); laIn(208, .5, .17, .055, 20, 'la2'); laIn(166, .9, .17, .055, 160, 'la2'); laIn(163, .93, .16, .05, 35); laIn(197, .8, .14, .045, 150);
for (const [g, y, r] of [[157, 1.045, .036], [135, .8, .03]]) { an('than', 'hong2', mat0(g, y), a => [cos(a) * r, sin(a) * r * 1.25], { ...UON, K: 9, h: .034, vay: .006, bong: .5, non: 0, vong: [[1.03, -1], [.85, .8]] }); }
canh([[159, .715], [148, .765], [136, .79]], [.012, .011, .009]);

// ---- mặt ----
doiMat(m, nan, ao, .178, .845, [.112, .132, .044], { day: 'cam', mi: 'kem', len: .06 });
{ const f = ao, W = .108, dat = (u, w) => { const tr = .672 + .012 * u * u, y = tr + (.565 + .108 * abs(u) ** 2.3 - tr) * w; return cham(f, [u * W, y, 0], [0, 0, 1]); }, N = 12;
  const H = [0, .1, .5, .9, 1].map((w, j) => Array.from({ length: N + 1 }, (_, i) => { const u = -1 + 2 * i / N, c = dat(u, w); return cong(c.p, c.n, [-.012, .012, .018, .012, -.012][j] * (1 - .8 * u ** 6) - .003 * u ** 6); })); vongs('dau', 'mieng', H, { ho: 1, non: 0, vet: 0, bong: .55 });
  const c = cham(f, [0, .603, 0], [0, 0, 1]); an('dau', 'luoi', tren(f, c.p, c.n), a => [cos(a) * .052, sin(a) * .022], { K: 10, h: .025, vay: -.01, vet: 0, non: 0, bong: .6 });
  for (const s of [1, -1]) { const c = cham(f, [0, .7, 0], quanh(s * 43, 1, 0)); an('dau', 'ma', tren(f, c.p, c.n), bau(.066, .042), { K: 14, h: .011, bong: .35 }); } }

m.diem = { cao: 1.86, tam: [0, .75, 0], mieng: [0, MIENG + .03, .05], tay: [-.7, .5, .14], beo: .56, nut: [0, MIENG + .1, 0] };
await xuat(m);
