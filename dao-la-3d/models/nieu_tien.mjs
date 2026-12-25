// Hai dáng tiến hoá của Niêu Con: nieu1 Niêu Đầy (cơm đầy ụ, trứng ốp la, khăn đỏ, muôi gỗ, vung làm khiên), nieu2 Niêu Cháy (vành cơm cháy xù như bờm, than hồng trong kẽ nứt).
// Theo hình vẽ nieu(a, 1) trong art2.js và DRAWB.nieu trong art3.js. Cách nặn mượn của models/nieu.mjs; chép tay chứ không import, vì nạp file đó là nó ghi đè luoi/nieu.js.
// node models/nieu_tien.mjs [khoá...]   Khớp trùng tên VÀ trùng thứ tự dáng gốc (dien_nieu.js tra vị trí khớp theo số thứ tự). dua: đồ cầm ở tay phải (muôi, miếng cháy).
// Niêu Đầy cầm muôi tay phải, vung bên trái (ngược tay so với hình vẽ) để chiêu gõ vung, xới cơm của dáng gốc chạy đúng: khớp dua nằm trên tayP. Vung gắn vào than, dựa hông, nên bật tung lên được.
import { Mo, xuat, cau, que, tien, day, khoet, tuy, mtx } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, atan2, sqrt } = Math, D = PI / 180;

// ===== mấy phép dùng riêng (chép từ nieu.mjs) =====
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const gop = (ds, k) => tuy((x, y, z) => { let d = 1e9; for (const p of ds) d = d > 1e8 ? p.d(x, y, z) : smin(d, p.d(x, y, z), p.k == null ? k : p.k); return d; }, [0, 1, 2].map(i => min(...ds.map(p => p.lo[i])) - k * .3), [0, 1, 2].map(i => max(...ds.map(p => p.hi[i])) + k * .3));
const sieu = (at, [a, b, c], p) => tuy((x, y, z) => { x = abs(x - at[0]) / a; y = abs(y - at[1]) / b; z = abs(z - at[2]) / c; const k = (x ** p + y ** p + z ** p) ** (1 / p); if (k < .3) return -.2; const g = k ** (1 - p); return (k - 1) / hypot(g * x ** (p - 1) / a, g * y ** (p - 1) / b, g * z ** (p - 1) / c); }, [at[0] - a, at[1] - b, at[2] - c], [at[0] + a, at[1] + b, at[2] + c]); // bầu dục hơi vuông
const cat = (p, f) => tuy((x, y, z) => max(p.d(x, y, z), f(x, y, z)), p.lo, p.hi, p.k); // chỉ giữ phần f < 0
const chuan = v => { const l = hypot(...v) || 1; return v.map(t => t / l); };
const huong = (f, p) => { const e = .004; return chuan([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); })); };
const cham = (f, o, h, xa = 1.2) => { h = chuan(h); let t = xa; for (let i = 0; i < 120; i++) { const d = f.d(...o.map((v, j) => v + h[j] * t)); if (d < .0005) break; t -= d * .7; } const p = o.map((v, j) => v + h[j] * t); return { p, n: huong(f, p) }; }; // đi từ ngoài vào, chạm mặt đất ở đâu
const ra = (p, n, k) => p.map((v, i) => v + n[i] * k);
const xoayTheo = (n, z = 0) => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, z];
const san = khoet(tuy((x, y) => y, [-1, -1, -1], [1, 0, 1], .03)); // cắt phẳng dưới chân
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const tiepXuc = (n, a) => { const h = chuan([cos(a), .13, sin(a)]), c = h[0] * n[0] + h[1] * n[1] + h[2] * n[2]; return chuan(h.map((v, i) => v - n[i] * c)); }; // một hướng nằm sát mặt đất
const ngau = sd => () => (sd = sd * 16807 % 2147483647) / 2147483647;
// đa giác lồi quanh tâm -> bán kính theo góc (cho viên đất có hình riêng)
const daGiac = K => a => { let t = 9, r = [0, 0]; const c = cos(a), s = sin(a); for (let i = 0; i < K.length; i++) { const A = K[i], B = K[(i + 1) % K.length], ex = B[0] - A[0], ey = B[1] - A[1], dt = c * ey - s * ex; if (abs(dt) < 1e-9) continue; const k = (A[0] * ey - A[1] * ex) / dt, u = (A[0] * s - A[1] * c) / dt; if (k > 0 && u >= -.001 && u <= 1.001 && k < t) { t = k; r = [c * k, s * k]; } } return r; };

// ===== khung chung: bộ khớp, ba kiểu miếng dựng lưới thẳng (con đất, viên đất, tấm đất) =====
function dung(id, mau, K) {
  const m = new Mo(id, { mau, o: .038, k: .05, non: .006, bong: .32, sai: .0062 }), ONG = [], VIEN = [], TAM = [];
  // con đất dán: ống nửa tròn chạy theo đường. P: [điểm, hướng mặt, nửa bề ngang]
  const ong = (khop, mau, P, o = {}) => ONG.push({ khop, mau, P, o });
  // viên đất dẹt ấn lên mặt khối f: tâm at, hướng n, bán kính rx ry, phồng cao h
  const vien = (khop, mau, f, at, n, rx, ry, h, o = {}) => VIEN.push({ khop, mau, f, at, n, rx, ry, h, o });
  const tam = (khop, mau, nu, nv, f, o = {}) => TAM.push({ khop, mau, nu, nv, f, o });
  const goiCu = m.goi.bind(m), TOI = [[.03, 1], [.07, .8], [.14, .6], [.25, .4]], khe = (p, n) => { let oc = 0; for (const [d, w] of TOI) { const q = ra(p, n, d), z = min(m.chung(...q), q[1] + .01); oc += min(1, max(0, (d - z) / d)) * w; } return oc / 2.8; };
  m.goi = (V, T, dem) => {
    const n0 = T.length / 3;
    for (const { khop, mau, P, o } of ONG) {
      const K = o.canh || 5, mo = (o.mo || 105) * D, c = mauSo(m.mau[mau]), kh = m.ix(khop), b0 = V.length, L = P.length;
      P.forEach(([p, n, r], i) => { const a = P[o.kin && i === 0 ? L - 2 : max(0, i - 1)][0], b = P[o.kin && i === L - 1 ? 1 : min(L - 1, i + 1)][0], t = chuan(b.map((v, j) => v - a[j])), e = chuan([t[1] * n[2] - t[2] * n[1], t[2] * n[0] - t[0] * n[2], t[0] * n[1] - t[1] * n[0]]), dau = o.kin ? 0 : i === 0 ? -1 : i === L - 1 ? 1 : 0;
        for (let k = 0; k <= K; k++) { const g = -mo + 2 * mo * k / K, x = sin(g), y = cos(g), q = p.map((v, j) => v + (e[j] * x + n[j] * y * (o.cao || 1)) * r), h = chuan([0, 1, 2].map(j => e[j] * x + n[j] * y + t[j] * dau * .8));
          V.push([...q, ...h, ...c, max(o.ao || .2, 1 - khe(q, h) * .9) * (.62 + .38 * max(0, y)), o.bong ?? .3, o.sang || 0, kh, kh, 0, 0]); } });
      for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const a = b0 + i * (K + 1) + k, b = a + K + 1; T.push(a, a + 1, b, a + 1, b + 1, b); }
      if (!o.kin) for (const [i, dao] of [[0, 0], [L - 1, 1]]) for (let k = 1; k < K; k++) { const a = b0 + i * (K + 1); dao ? T.push(a, a + k, a + k + 1) : T.push(a, a + k + 1, a + k); }
    }
    for (const { khop, mau, f, at, n, rx, ry, h, o } of VIEN) {
      const S = o.canh || 22, vg = o.vong || [1.06, .97, .8, .5], c = mauSo(m.mau[mau]), kh = m.ix(khop), M = mtx(xoayTheo(n)), b0 = V.length, diem = (a, q) => { const [hx, hy] = o.hinh ? o.hinh(a) : [cos(a) * rx, sin(a) * ry], x = hx * q, y = hy * q, v = [M[0] * x + M[1] * y, M[3] * x + M[4] * y, M[6] * x + M[7] * y], w = cham(f, at.map((u, j) => u + v[j]), n, .5), them = (o.nen || []).reduce((s, [dx, dy, a2, b2, h2]) => s + h2 * sqrt(max(0, 1 - ((x + dx) / a2) ** 2 - ((y + dy) / b2) ** 2)), 0); return ra(w.p, n, them + (q > 1 ? -.02 : h * sqrt(max(0, 1 - q * q)))); };
      const huong2 = (a, q) => { if (q > 1) q = 1.0; const e = .02, u = diem(a + e, min(q, .995)), v = diem(a - e, min(q, .995)), g = diem(a, min(q + e, .999)), l = diem(a, min(q, .97) - e), A = u.map((t, j) => t - v[j]), B = g.map((t, j) => t - l[j]), N = chuan([B[1] * A[2] - B[2] * A[1], B[2] * A[0] - B[0] * A[2], B[0] * A[1] - B[1] * A[0]]); return N[0] * n[0] + N[1] * n[1] + N[2] * n[2] < 0 ? N.map(t => -t) : N; };
      const them = (q, h2, toi) => V.push([...q, ...h2, ...c, toi, o.bong ?? .3, o.sang || 0, kh, kh, 0, o.vet || 0]);
      vg.forEach((q, i) => { for (let k = 0; k < S; k++) { const a = k / S * 2 * PI; them(diem(a, q), huong2(a, q), i === 0 ? .55 : i === 1 ? .8 : 1); } }); them(diem(0, 0), n, 1);
      for (let i = 0; i < vg.length; i++) for (let k = 0; k < S; k++) { const a = b0 + i * S + k, b = b0 + i * S + (k + 1) % S, c2 = a + S, d = b + S; i === vg.length - 1 ? T.push(a, b, b0 + vg.length * S) : T.push(a, b, c2, b, d, c2); }
    }
    for (const { khop, mau, nu, nv, f, o } of TAM) { const c = mauSo(m.mau[mau]), kh = m.ix(khop), b0 = V.length; // tấm đất phủ quanh thân: f(u, v) -> điểm, u khép vòng
      for (let j = 0; j <= nv; j++) for (let i = 0; i < nu; i++) { const u = i / nu, v = j / nv, e = .004, p = f(u, v), a = f(u + e, v).map((t, k) => t - f(u - e, v)[k]), b = f(u, min(1, v + e)).map((t, k) => t - f(u, max(0, v - e))[k]), n = chuan([a[2] * b[1] - a[1] * b[2], a[0] * b[2] - a[2] * b[0], a[1] * b[0] - a[0] * b[1]].map(t => t * (o.lat || 1))); V.push([...p, ...n, ...c, max(.2, 1 - khe(p, n)), o.bong ?? .3, 0, kh, kh, 0, 1]); }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = b0 + j * nu + i, b = b0 + j * nu + (i + 1) % nu, d = a + nu, e = b + nu; (o.lat || 1) > 0 ? T.push(a, d, b, b, d, e) : T.push(a, b, d, b, e, d); } }
    { const h = V.find(v => v.some(t => !Number.isFinite(t)) || abs(v[0]) > .95 || v[1] > 2.05 || v[1] < -.02); if (h) console.warn(id, 'ĐỈNH HỎNG', h.join(' '), m.xuong_[h[12]].ten); } // soi đỉnh bay ra ngoài
    if (process.env.DEM) console.log(dem.map(([i, n]) => `${i} ${m.xuong_[m.mieng_[i].kh].ten}: ${n}`).join(', '), '| ong, vien, tam:', T.length / 3 - n0);
    return goiCu(V, T, dem);
  };
  // chỗ tối ở khe: bỏ cái vung ra, để lúc vung bật lên phần bên dưới vẫn sáng
  m.chung = (x, y, z) => { const v = m.ix('vung'); let d = 1e9; for (const q of m.mieng_) { if (q.kh === v) continue; const b = hypot(max(q.lo[0] - x, 0, x - q.hi[0]), max(q.lo[1] - y, 0, y - q.hi[1]), max(q.lo[2] - z, 0, z - q.hi[2])); if (b < d && b < .5) d = min(d, q.d(x, y, z)); } return d; };
  // thứ tự khớp giữ y dáng gốc
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .3, 0]).khop('dau', 'than', [0, .63, 0]).khop('mat', 'dau', K.mat).khop('nham', 'dau', K.mat)
    .khop('com', 'than', K.com).khop('vung', 'than', K.vung).khop('khoi', 'than', K.khoi)
    .khop('tayT', 'than', K.vai).khop('tayP', 'than', [-K.vai[0], K.vai[1], K.vai[2]]).khop('dua', 'tayP', K.dua).khop('chanT', 'goc', [K.chan, .15, .14]).khop('chanP', 'goc', [-K.chan, .15, .14]);
  return { m, ong, vien, tam };
}

// ===== phần chung của hai dáng =====
const datTren = (p, n) => { const M = mtx(xoayTheo(n)); return { M, dat: (x, y) => p.map((v, j) => v + M[j * 3] * x + M[j * 3 + 1] * y) }; };
// mắt tròn trắng ngà, mí sụp chéo vào giữa. o: X, Y chỗ mắt, R bán kính, mi: [cao mí ở giữa mắt, độ dốc], trong: bán kính con ngươi
function mat({ m, ong, vien }, bung, { X, Y, R, mi: [m0, dm], trong, trang, nhin }) {
  for (const s of [1, -1]) {
    const q = cham(bung, [s * X, Y, 0], [0, 0, 1]), p = q.p, n = chuan([q.n[0] * .8, q.n[1] * .8, q.n[2]]), { M, dat } = datTren(p, n), H = .03, V = R + .016;
    vien('mat', 'muc', bung, p, n, V, V, .017, { bong: .5, canh: 22, vong: [1.03, .95] });
    vien('mat', trang, bung, p, n, R, R, H, { bong: .85, canh: 22, vong: [1.02, .95, .7] });
    const px = -s * nhin, py = -.004, nenT = (x, y) => [x, y, R, R, H]; // con ngươi liếc vào giữa
    vien('mat', 'muc', bung, dat(px, py), n, trong, trong * 1.08, .012, { bong: .95, canh: 18, vong: [1.03, .95, .7], nen: [nenT(px, py)] });
    vien('mat', 'sangMat', bung, dat(px - .026, py + .022), n, .021, .021, .008, { bong: .9, canh: 10, vong: [1.04, .85], nen: [nenT(px - .026, py + .022), [-.026, .022, trong, trong * 1.08, .012]], sang: .25 });
    // mí trên: cung tròn phía trên đường chéo, phía mũi thấp hơn
    const RM = V + .006, mep = x => m0 + s * x * dm, HM = .052, cy = m0 + (RM - m0) * .42, E = []; let a0 = 0, a1 = PI; const tren = a => sin(a) * RM - mep(cos(a) * RM); for (let i = 0; i <= 200; i++) { const a = -PI / 2 + i / 200 * PI; if (tren(a) > 0) { a0 = a; break; } } for (let i = 0; i <= 200; i++) { const a = PI * 1.5 - i / 200 * PI; if (tren(a) > 0) { a1 = a; break; } }
    for (let i = 0; i <= 18; i++) { const a = a0 + (a1 - a0) * i / 18; E.push([cos(a) * RM, sin(a) * RM - cy]); } vien('mat', 'dat', bung, dat(0, cy), n, 1, 1, .012, { canh: 24, vong: [1.03, .96, .6], hinh: daGiac(E), nen: [[0, cy, RM * 1.06, RM * 1.06, HM]], vet: 1 });
    const xa = cos(a1) * RM * 1.1, xb = cos(a0) * RM * 1.1, L = []; for (let i = 0; i <= 8; i++) { const x = xa + (xb - xa) * i / 8, y = mep(x) - .004, g = cham(bung, dat(x, y), n, .5), c = HM * sqrt(max(0, 1 - (x / (RM * 1.06)) ** 2 - (y / (RM * 1.06)) ** 2)); L.push([ra(g.p, n, c + .006), chuan(n.map((v, j) => v - M[j * 3 + 1] * .25)), .021 - (abs(i - 4) > 3 ? .006 : 0)]); } ong('mat', 'muc', L, { canh: 5, bong: .4 });
    // mắt nhắm
    const LX = RM, LY = RM * .92, HL = .046; vien('nham', 'dat', bung, p, n, LX, LY, HL, { canh: 18, vong: [1.04, .93, .6], vet: 1 });
    ong('nham', 'muc', [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(i => { const x = i / 4 * LX * .78, y = -.045 + .05 * (i / 4) ** 2 + s * x * .22, g = cham(bung, dat(x, y), n, .5), c = HL * sqrt(max(0, 1 - (x / LX) ** 2 - (y / LY) ** 2)); return [ra(g.p, n, c - .002), chuan(n.map((v, j) => v + M[j * 3] * x * 3 + M[j * 3 + 1] * y * 3)), .019 - abs(i) * .0017]; }), { canh: 4, bong: .4 });
  }
}
const tuBung = (bung, a, y, d) => { const q = cham(bung, [0, y, 0], [sin(a), 0, cos(a)]); return ra(q.p, q.n, d); };
// muội bếp ám dưới đít, mép lượn sóng
const muoi = ({ tam }, bung, song, day, nu = 64) => tam('than', 'muoi', nu, 4, (u, v) => { const a = u * 2 * PI, y0 = song(a); return v < .1 ? tuBung(bung, a, y0 + .006, -.014 + v / .1 * .02) : tuBung(bung, a, y0 - (y0 - day) * ((v - .1) / .9) ** 1.5, .006 + .009 * min(1, (v - .1) / .25)); }, { bong: .12 });
// hạt cơm: con đất ngắn nằm sát mặt f tại điểm q, xoay góc t
const hat = ({ m, ong }, khop, mau, q, t, l = .036, r = .022, o = {}) => { const e = tiepXuc(q.n, t), kh = m.ix(khop), bam = (k, x) => { const p = ra(q.p, e, k * l * 1.05).map((v, j) => v - q.n[j] * .012); return m.mieng_.some(c => c.kh === kh && c.d(...p) < x); }; if (!bam(0, .006) || !bam(1, .006) || !bam(-1, .006)) return; /* chìa ra ngoài mép thì bỏ */ ong(khop, mau, [-1, 0, 1].map(k => [ra(q.p.map((v, j) => v + e[j] * k * l), q.n, k ? -.001 : .004), q.n, k ? r * .6 : r]), { canh: 4, bong: .4, ao: .8, ...o }); };
// làn hơi nước
const hoi = ({ ong }, mau, ds, sang = .28) => { for (const [x, y, z, s, c, g = 0] of ds) { const P = [], u = cos(g * D), w = sin(g * D); for (let i = 0; i <= 8; i++) { const t = i / 8, d = -s * .05 * sin(t * PI * 1.5 + .2); P.push([[x + d * u, y + t * .22 * c, z + d * w], [-w, 0, u], .032 * c * (.22 + .78 * sin(PI * min(1, .12 + t * .86)))]); } ong('khoi', mau, P, { canh: 6, mo: 180, bong: .2, sang }); } };
const ban = ({ m }, X, { r = [.125, .1, .17], z = .33, cao = .17, sau = .1 } = {}) => { for (const [s, t] of [[1, 'T'], [-1, 'P']]) m.mieng('chan' + t, 'dam', [sieu([s * X, r[1] * .6, z], r, 3.2), que([s * X, r[1] * .9, z - .13], [s * X * .9, cao, sau], .105, .11), ...[-.042, .042].map(d => khoet(que([s * X + d, .1, z + .21], [s * X + d, 0, z + .19], .014))), san], { k: .05, o: .029, sai: .0065 }); };

// ===== Niêu Đầy =====
async function nieuDay() {
  const VG = [.655, .47, .315], VAI = [.565, .61, .1], NAM = [-.738, .42, .27], MY = .655, N = chuan([.60, .24, .76]);
  const b = dung('nieu1', { dat: '#ba7056', dam: '#7d4637', muoi: '#453330', com: '#fdf8e6', hat: '#f2e2b2', tre: '#e0ba78', tre2: '#b08444', muc: '#2a1820', sangMat: '#ffffff', nga: '#fff6df', do: '#cf4334', doDam: '#a53328', trung: '#ffffff', trungChay: '#d99a4a', long: '#f3a52a', than: '#ee6d30', rang: '#fffaf0', mieng: '#4a1a1c', hoi: '#ffffff' },
    { mat: [0, MY, .6], com: [0, 1.06, 0], vung: VG, khoi: [0, 1.3, 0], vai: VAI, dua: NAM, chan: .22 }), { m, ong, vien, tam } = b;
  // bụng niêu, cổ thắt, miệng loe dày
  const bung = sieu([0, .62, 0], [.655, .455, .64], 2.45);
  m.mieng('than', 'dat', [bung], { o: .046, non: .004, sai: .006 });
  m.mieng('than', 'dat', [tien([0, 0, 0], [[.40, .955], [.535, .955], [.585, 1.02], [.59, 1.1], [.555, 1.145], [.49, 1.14], [.44, 1.07]], .02)], { o: .038, k: .02, sai: .0055 });
  muoi(b, bung, a => .425 + .115 * abs(cos(4.5 * a)) ** .8, .2);
  // hai vệt than hồng trên lớp muội, bốn phía đều có
  for (const g of [52, -52, 142, -142]) { const P = []; for (let i = 0; i <= 7; i++) { const t = i / 7, a = (g + (t - .5) * 28) * D, y = .305 + .125 * sin(PI * (t * .84 + .08)), q = cham(bung, [0, y, 0], [sin(a), 0, cos(a)]); P.push([ra(q.p, q.n, .014), q.n, .023 * (.45 + .55 * sin(PI * (t * .9 + .05)))]); } ong('than', 'than', P, { canh: 4, sang: .24, ao: .9 }); }

  // rế tre: vành đan loe, nan quấn chéo, hai con thừng
  m.mieng('than', 'tre', [tien([0, 0, 0], [[.36, .07], [.43, .07], [.505, .22], [.45, .24]], .02)], { o: .042, non: .003 });
  { const mt = (a, t) => { const r = .453 + .074 * t, y = .075 + .145 * t; return [[sin(a) * r, y, cos(a) * r], chuan([sin(a), -.45, cos(a)])]; };
    for (let i = 0; i < 16; i++) { const a0 = i / 16 * 2 * PI, P = []; for (let j = 0; j <= 2; j++) { const [p, n] = mt(a0 + (j / 2 - .5) * .2, j / 2); P.push([ra(p, n, -.002), n, .028]); } ong('than', 'tre2', P, { canh: 3, cao: .7 }); }
    for (const [r, y, w] of [[.525, .235, .036], [.44, .065, .033]]) { const P = []; for (let i = 0; i <= 32; i++) { const a = i / 32 * 2 * PI; P.push([[sin(a) * r, y, cos(a) * r], chuan([sin(a), y > .2 ? .5 : -.1, cos(a)]), w * (i % 2 ? 1.05 : .86)]); } ong('than', 'tre', P, { canh: 4, mo: 150, kin: 1 }); } }

  // khăn đỏ thắt ngang trán, nút buộc và hai đuôi khăn sau lưng
  { const vach = [[-.052, -.012], [-.046, .024], [0, .034], [.046, .024], [.052, -.012]], f = (u, v) => { const a = u * 2 * PI, k = min(3.999, v * 4), i = Math.floor(k), t = k - i, dy = vach[i][0] + (vach[i + 1][0] - vach[i][0]) * t, h = vach[i][1] + (vach[i + 1][1] - vach[i][1]) * t; return tuBung(bung, a, .862 - .02 * cos(a) + dy, h); }; tam('than', 'do', 44, 4, f, { lat: -1, bong: .25 }); }
  { const q = cham(bung, [0, .88, 0], [0, 0, -1]), z = q.p[2]; m.mieng('than', 'do', [cau([0, .875, z - .035], [.07, .062, .055])], { o: .026, non: .003 });
    // đuôi khăn rủ sát lưng: dải rộng dần, cuối khoét chữ V, hơi gợn sóng
    m.mieng('than', 'doDam', [[-1, .30, .30], [1, .26, .42]].map(([s, dai, xeo]) => tuy((x, y, zz) => { if (zz > -.1) return .3; const h = .86 - y, l = h / dai, t = s * x - .015 - xeo * h, w = .034 + .045 * l; return smax(abs(bung.d(x, y, zz) - .03 - .014 * sin(h * 26)) - .017, max(abs(t) - w, -h, h - dai + (w - abs(t)) * .55) * .85, .015); }, [s > 0 ? -.05 : -.32, .5, -.78], [s > 0 ? .32 : .05, .9, -.3])), { o: .019, k: .01, non: .002, sai: .005 }); }

  // hai bàn chân, hai tay
  ban(b, .225);
  for (const [s, t] of [[1, 'T'], [-1, 'P']]) m.mieng('tay' + t, 'dam', [day([[s * .53, .61, .08], [s * .655, .625, .13], [s * .735, .55, .2], [s * .735, .43, .255]], [.082, .072, .068, .07], { n: 4 }), cau([s * .735, .415, .262], [.078, .08, .078]), ...(s < 0 ? [que([-.822, .385, .305], [-.70, .38, .365], .035, .033), que([-.818, .45, .3], [-.695, .448, .35], .033, .031)] : [])], { k: .04, o: .03 });
  // muôi gỗ dựng đứng trong nắm tay phải, lòng muôi quay ra trước
  { const TA = [-.718, 1.235, .235], A = [-.735, .24, .285], B = [-.722, 1.06, .235], P = []; for (let i = 0; i <= 4; i++) { const t = i / 4; P.push([A.map((v, j) => v + (B[j] - v) * t), [0, 0, 1], .03 + .006 * t]); } ong('dua', 'tre2', P, { canh: 8, mo: 180, bong: .35 });
    m.mieng('dua', 'tre', [cau(TA, [.125, .17, .06]), que(TA.map((v, i) => v + [0, -.13, 0][i]), B, .05, .042), khoet(cau([TA[0], TA[1] + .008, TA[2] + .075], [.1, .142, .06]))], { k: .04, o: .026, non: .003, sai: .0045 });
    m.mieng('dua', 'tre2', [cau([TA[0], TA[1] + .008, TA[2] + .008], [.09, .13, .032])], { o: .028, non: 0, sai: .004 }); }

  // vung làm khiên: dựng dựa vào hông trái và vành rế, núm quay ra ngoài
  { const X = [90 - asin(N[1]) / D, atan2(N[0], N[2]) / D, 0], at = (h) => ra(VG, N, h); // trục Y của khối tiện quay thành hướng N
    m.mieng('vung', 'dat', [tien(at(0), [[0, .075], [.09, .07], [.17, .045], [.222, -.005], [.225, -.03], [.2, -.035], [.13, .005], [0, .03]], .016, { xoay: X })], { o: .03, non: .004, sai: .005 });
    m.mieng('vung', 'dam', [cau(at(.125), [.062, .045, .062], { xoay: X }), que(at(.07), at(.115), .055, .045)], { k: .03, o: .026 });
    const P = [], M = mtx(X); for (let i = 0; i <= 24; i++) { const a = i / 24 * 2 * PI, l = [sin(a) * .168, .063, cos(a) * .168]; P.push([VG.map((v, j) => v + M[j * 3] * l[0] + M[j * 3 + 1] * l[1] + M[j * 3 + 2] * l[2]), N, .014]); } ong('vung', 'dam', P, { canh: 3, kin: 1 }); }

  // núi cơm: từng vắt tròn chồng lên nhau, tràn cả ra mép
  const V = [], them = (r, y, R, n, g0, w = .86) => { for (let i = 0; i < n; i++) { const a = (g0 + i / n * 360) * D, e = 1 + .09 * sin(i * 2.4 + n); V.push(cau([sin(a) * r * e, y + .02 * cos(i * 3.1), cos(a) * r * e], [R * e, R * w, R * e])); } };
  them(.4, 1.16, .165, 10, 12, .85); them(.27, 1.31, .16, 7, 40, .9); V.push(cau([0, 1.43, 0], [.21, .15, .21]), cau([0, 1.13, 0], [.46, .22, .46]));
  const com = gop(V, .035); m.mieng('com', 'com', [com], { o: .044, non: .006, bong: .25, sang: .1, sai: .0072 });
  // trứng ốp la úp trên ngọn: lòng trắng rủ xuống, viền cháy cạnh, lòng đỏ căng bóng
  const comMem = gop([...V, cau([0, 1.32, .03], [.32, .2, .32])], .16), TR = [.0, .05], bk = a => .25 + .04 * sin(3 * a + .6) + .022 * sin(5 * a + 2), phu = (t, dy, a0, a1) => tuy((x, y, z) => { const u = x - TR[0], w = z - TR[1], r = hypot(u, w), b = bk(atan2(u, w)); return smax(abs(comMem.d(x, y, z) - t) - dy, max(r - b - a1, b + a0 - r) * .85, .022); }, [-.36, 1.15, -.32], [.36, 1.72, .42]);
  m.mieng('com', 'trungChay', [phu(.0, .025, -.045, .03)], { o: .025, non: .002, bong: .5, sai: .0066 }); m.mieng('com', 'trung', [phu(.012, .034, -9, 0)], { o: .032, non: .002, bong: .7, sang: .12, sai: .0066 });
  { const q = cham(comMem, [.0, 1.2, .07], [0, 1, 0], .8); m.mieng('com', 'long', [cau(ra(q.p, [0, 1, 0], .035), [.128, .088, .122], { xoay: [10, 0, -4] })], { o: .026, non: 0, bong: 1, sang: .12, vet: 0, sai: .003 }); }
  // hạt cơm nằm thành cụm
  { const R = ngau(11); let i = 0; for (let c = 0; c < 18; c++) { const a = c * 137.5 + 8, e = 12 + 40 * ((c * .618 + .2) % 1), nh = 3 + (c % 2); for (let k = 0; k < nh; k++) { const g = (a + (R() - .5) * 26) * D, n = (e + (R() - .5) * 17) * D, q = cham(com, [0, 1.1, 0], [sin(g) * cos(n), sin(n), cos(g) * cos(n)], .75), [u, y, w] = q.p; if (y < 1.13 || hypot(u, w) > .56 || hypot(u - TR[0], w - TR[1]) < bk(atan2(u - TR[0], w - TR[1])) + .055) continue; hat(b, 'com', i++ % 3 ? 'hat' : 'com', q, R() * PI, .052, .027, { sang: .12, canh: 3 }); } } }
  // vài hạt vương trên vành niêu
  for (const [g, r, y, t] of [[24, .545, 1.02, .3], [31, .56, 1.02, 1.4], [-118, .55, 1.02, .8], [160, .55, 1.02, 2]]) { const vanh = tien([0, 0, 0], [[.40, .955], [.535, .955], [.585, 1.02], [.59, 1.1], [.555, 1.145], [.49, 1.14], [.44, 1.07]], .02), q = cham(vanh, [sin(g * D) * r, y, cos(g * D) * r], [0, 1, 0], .5); hat(b, 'than', 'com', q, t, .03, .02); }
  hoi(b, 'hoi', [[-.36, 1.5, .02, 1, .95, 20], [.02, 1.66, -.2, 1, .85, 0], [.38, 1.47, -.05, -1, .9, -20]]);

  // mặt: mắt lì, cười nhếch mép
  mat(b, bung, { X: .19, Y: MY, R: .112, mi: [.04, .3], trong: .064, trang: 'nga', nhin: .012 });
  { const Y0 = .475, q = cham(bung, [0, Y0, 0], [0, 0, 1]), W = .118, tren = x => .034 + .05 * (x / W) ** 2 - .03, duoi = x => .054 - .128 * sqrt(max(0, 1 - (x / W) ** 2)), K = []; for (let i = 0; i <= 10; i++) { const x = -W + 2 * W * i / 10; K.push([x, duoi(x)]); } for (let i = 1; i < 10; i++) { const x = W - 2 * W * i / 10; K.push([x, tren(x)]); }
    const f = tuy((x, y, z) => bung.d(x, y, z) - .014, bung.lo.map(v => v - .02), bung.hi.map(v => v + .02));
    vien('dau', 'mieng', f, q.p, q.n, 1, 1, .004, { canh: 28, vong: [1, .9, .5], bong: .5, hinh: daGiac(K) });
    const K2 = []; for (let i = 0; i <= 8; i++) { const x = -.09 + .18 * i / 8; K2.push([x, .024 - .07 * sqrt(max(0, 1 - (x / .092) ** 2))]); } for (let i = 1; i < 8; i++) { const x = .09 - .18 * i / 8; K2.push([x, .006 + .022 * (x / .09) ** 2]); }
    vien('dau', 'rang', f, q.p.map((v, i) => v + [0, -.018, 0][i]), q.n, 1, 1, .012, { canh: 22, vong: [1.02, .85, .4], bong: .7, hinh: daGiac(K2) });
    const P = K.map(([x, y]) => { const g = cham(f, [x, Y0 + y, 0], [0, 0, 1]); return [ra(g.p, g.n, .001), g.n, .011]; }); P.push(P[0]); ong('dau', 'muc', P, { canh: 4, kin: 1 }); }

  m.diem = { cao: 1.7, tam: [0, .65, 0], mieng: [0, .49, .68], tay: [-.74, .42, .33], beo: .58 }; await xuat(m);
}

// ===== Niêu Cháy =====
async function nieuChay() {
  const VG = [.48, 1.15, 0], MY = .645, NAM = [-.745, .50, .27];
  const b = dung('nieu2', { dat: '#9d5e49', dam: '#643a30', muoi: '#3d2b2c', muc: '#2a1820', sangMat: '#ffffff', nga: '#ffe9b0', chay: '#f29e48', chay2: '#ffb05c', chayDen: '#b4672c', chaySem: '#8f4d20', hat: '#ffe6a6', lua: '#f58430', luaSang: '#ffb347', than: '#3a2322', rang: '#fff3cf', hoi: '#fff4e2' },
    { mat: [0, MY, .6], com: [0, 1.06, 0], vung: VG, khoi: [0, 1.3, 0], vai: [.55, .58, .1], dua: NAM, chan: .25 }), { m, ong, vien, tam } = b;
  const bung = sieu([0, .6, 0], [.645, .44, .625], 2.45);
  // kẽ nứt: khoét rãnh gãy khúc trên bụng niêu, dưới rãnh là than hồng. [góc quanh thân, cao]
  const NUT = [[[52, .80], [39, .70], [47, .565]], [[-52, .80], [-39, .70], [-47, .565]], [[180, .83], [168, .73], [181, .64], [172, .545]], [[168, .73], [156, .70]], [[118, .80], [128, .70], [119, .60]], [[-118, .78], [-130, .70], [-121, .575]], [[-130, .70], [-142, .74]]];
  const kheNut = (r, sau) => NUT.map(P => { const Q = []; P.forEach(([g, y], i) => { if (i) { const [g0, y0] = P[i - 1]; Q.push([(g + g0) / 2, (y + y0) / 2]); } Q.push([g, y]); }); return day(Q.map(([g, y]) => tuBung(bung, g * D, y, sau)), Q.map((_, i) => i === 0 || i === Q.length - 1 ? r * .5 : r), { thang: 1 }); });
  m.mieng('than', 'dat', [bung, ...kheNut(.034, .004).map(khoet)], { o: .034, k: .024, non: .004, sai: .0062 });
  m.mieng('than', 'lua', kheNut(.026, -.012), { o: .03, non: 0, sang: .28, vet: 0, k: .01, sai: .006 });
  // miệng niêu dày, mẻ vài chỗ
  const VANH = tien([0, 0, 0], [[.39, .93], [.52, .93], [.572, .995], [.578, 1.08], [.545, 1.125], [.48, 1.12], [.43, 1.05]], .02);
  m.mieng('than', 'dat', [VANH, ...[[28, .06], [-64, .05], [165, .066], [-150, .045]].map(([g, r]) => khoet(cau([sin(g * D) * .59, 1.13, cos(g * D) * .59], [r, r * .8, r])))], { o: .042, k: .03, sai: .0062 });
  muoi(b, bung, a => .40 + .135 * abs(cos(4.5 * a)) ** .8, .2);
  m.mieng('than', 'muoi', [tuy((x, y, z) => max(bung.d(x, y, z) - .016, y - .262), [-.6, .12, -.6], [.6, .27, .6])], { o: .045, non: 0, bong: .12 }); // đít niêu đen kín, lúc gục còn thấy
  { const P = [[-3, .335], [3.5, .285], [-1.5, .255], [3, .2]].map(([g, y], i) => { const q = cham(bung, [0, y, 0], [sin(g * D), 0, cos(g * D)]); return [ra(q.p, q.n, .014), q.n, [.014, .024, .022, .01][i]]; }); ong('than', 'lua', P, { canh: 4, sang: .28, ao: .9 }); }
  ban(b, .25, { r: [.142, .118, .185], z: .3, cao: .22, sau: .1 });

  // vành cháy: hai lớp vỏ cơm cháy loe ra, bóc từ niêu nên còn cong theo niêu, mép vỡ lởm chởm, đầu cháy sém.
  // moc: các đỉnh và khe quanh vành [góc 0..1, cao 0..1]; vo_: vỏ bán kính r0 ở đáy y0, loe lo, cao từ yt tới yt + h
  const moc = (n, sd) => { const R = ngau(sd), P = []; for (let i = 0; i < n; i++) { P.push([(i + (R() - .5) * .42) / n, .62 + .38 * R()], [(i + .5 + (R() - .5) * .26) / n, .28 * R()]); } return P.map(([a, h]) => [(a + 1) % 1, h]).sort((a, b) => a[0] - b[0]); };
  const mepV = P => a => { a = (a / 2 / PI % 1 + 1) % 1; let i = P.findIndex(p => p[0] > a); if (i < 0) i = P.length; const A = i ? P[i - 1] : [P[P.length - 1][0] - 1, P[P.length - 1][1]], B = i < P.length ? P[i] : [P[0][0] + 1, P[0][1]]; return A[1] + (B[1] - A[1]) * (a - A[0]) / (B[0] - A[0]); };
  // phan: 2 lấy cả, 0 lấy phần dưới, 1 lấy phần đầu răng cháy sém (dày hơn một chút), cắt nhau theo đường lượn
  const vanhC = ({ P, r0, y0, lo, yt, h, t, sem }, phan) => { const f = mepV(P), c = 1 / hypot(1, lo), R = r0 + (yt + h - y0) * lo + .07, g = phan === 1 ? .005 : 0; return tuy((x, y, z) => { const r = hypot(x, z), a = atan2(x, z), T = yt + h * f(a), q = min(1, max(0, (y - y0) / (yt + h - y0))), ranh = yt + h * sem + .016 * sin(a * 23 + r0 * 9); return smax(abs(r - r0 - (y - y0) * lo) * c - t * (1 - .5 * q) - g, max((y - T - g) * .6, phan === 2 ? -1 : phan ? (ranh - y) * .8 : (y - ranh - .012) * .8, y0 - y), .016); }, [-R, y0 - .02, -R], [R, yt + h + .04, R]); };
  // mảnh cháy vỡ: tấm đa giác sắc cạnh, hơi cong, một góc chĩa lên trời. C tâm, g hướng mặt quanh trục, nga ngả ra ngoài, R cỡ
  const manh = ([r, g, y, xoay, nga, R, sd]) => { const G = ngau(sd), a = g * D, C = [sin(a) * r, y, cos(a) * r], b = (g + xoay) * D, N = [sin(b) * cos(nga * D), -sin(nga * D), cos(b) * cos(nga * D)], M = mtx(xoayTheo(N)), K = [], n = 5; for (let i = 0; i < n; i++) { const q = PI / 2 + (i + (i ? (G() - .5) * .5 : (G() - .5) * .3)) / n * 2 * PI, l = R * (i ? .74 + .3 * G() : 1.12); K.push([cos(q) * l, sin(q) * l]); }
    const E = K.map((A, i) => { const B = K[(i + 1) % n], ex = B[0] - A[0], ey = B[1] - A[1], l = hypot(ex, ey); return [ey / l, -ex / l, (A[0] * ey - A[1] * ex) / l]; }), T = .038, ranh = C[1] + R * .66, f = phan => tuy((x, y, z) => { x -= C[0]; y -= C[1]; z -= C[2]; const u = M[0] * x + M[3] * y + M[6] * z, v = M[1] * x + M[4] * y + M[7] * z, w = M[2] * x + M[5] * y + M[8] * z + (u * u + v * v) * .7; let q = -1; for (const e of E) q = max(q, u * e[0] + v * e[1] - e[2]); const g = phan === 1 ? .005 : 0, c = y + C[1] - ranh - .012 * sin(u * 60); return max(smax(q - g, abs(w) - T - g, .012), phan === 2 ? -1 : phan ? -c : c - .012) * .85; }, C.map(v => v - R * 1.25), C.map(v => v + R * 1.25));
    return { f, C, N, M, R }; };
  const V1 = { P: moc(10, 101), r0: .43, y0: 1.05, lo: .55, yt: 1.185, h: .32, t: .068, sem: .68 }, VONG2 = [[.3, 20, 1.33, 25, 24, .2, 3], [.29, 78, 1.35, -30, 18, .185, 8], [.3, 140, 1.33, 22, 26, .21, 15], [.29, 196, 1.36, -18, 16, .19, 21], [.3, 255, 1.33, 34, 25, .2, 34], [.28, 318, 1.37, -28, 14, .2, 43]].map(manh), VONG3 = [[.1, 48, 1.55, 30, 8, .175, 5], [.12, 172, 1.51, -24, 14, .165, 12], [.11, 285, 1.52, 38, 12, .175, 27]].map(manh);
  const san1 = cau([0, 1.09, 0], [.5, .165, .5]), san2 = cau([0, 1.17, 0], [.36, .23, .36]), KO = { o: .037, k: .05, non: .012, sai: .0074, bong: .35, sang: .15 }, W1 = gop([vanhC(V1, 2), san1], .05);
  m.mieng('com', 'chay', [vanhC(V1, 0), san1], KO); m.mieng('com', 'chay2', [san2, ...VONG2.map(v => v.f(0))], { ...KO, k: .025, o: .032 }); m.mieng('com', 'chayDen', [vanhC(V1, 1), ...VONG2.map(v => v.f(1))], { ...KO, k: 0, sang: 0, non: .004 });
  // kẽ nứt đỏ than giữa hai lớp vành, nhìn từ trên thấy một vòng gãy khúc
  { const P = []; for (let i = 0; i <= 36; i++) { const a = i / 36 * 2 * PI, r = .405 + (i % 2 ? .02 : -.02), q = cham(san1, [sin(a) * r, 1, cos(a) * r], [0, 1, 0], .5); P.push([ra(q.p, q.n, .008), q.n, i % 3 ? .024 : .015]); } P[36] = P[0]; ong('com', 'lua', P, { canh: 3, kin: 1, sang: .28, ao: .95 }); }

  // ổ than hồng dưới nắp, nắp hé ra là thấy
  { const q = cham(san2, [0, 1.1, 0], [0, 1, 0], .5); vien('com', 'lua', san2, q.p, q.n, .19, .19, .03, { canh: 16, vong: [1.04, .9, .5], sang: .28 }); }

  // nắp cháy ở giữa: miếng cháy úp lên than, nứt đỏ lửa, mọc mấy răng cao nhất
  const nap = cau([0, 1.33, 0], [.29, .165, .29]), NN = [40, 155, 275].map(g => { const u = sin(g * D), w = cos(g * D); return [.1, .15, .2, .25, .285].map((r, i) => { const l = i % 2 ? .022 : -.022, x = u * r + w * l, z = w * r - u * l, q = cham(nap, [x, 1.2, z], [0, 1, 0], .5); return [ra(q.p, q.n, .004), q.n, [.014, .026, .028, .024, .012][i]]; }); });
  m.mieng('vung', 'chay', [cat(nap, (x, y) => 1.27 - y), ...VONG3.map(v => v.f(0))], { ...KO, k: .025, o: .031 }); m.mieng('vung', 'chayDen', VONG3.map(v => v.f(1)), { ...KO, o: .032, sang: 0 });
  for (const P of NN) ong('vung', 'lua', P, { canh: 4, sang: .28, ao: .95 });

  // hai miếng cháy tròn cầm tay làm khiên: mặt vàng, lưng cháy sém
  const khien = s => { const C = [s * .695, .645, .355], N = chuan([s * .5, .28, .82]), M = mtx(xoayTheo(N)), F = 7, tam_ = (R, t, dz) => tuy((x, y, z) => { x -= C[0]; y -= C[1]; z -= C[2]; const u = M[0] * x + M[3] * y + M[6] * z, v = M[1] * x + M[4] * y + M[7] * z, w = M[2] * x + M[5] * y + M[8] * z - dz + (u * u + v * v) * 1.1; let q = -1; for (let i = 0; i < F; i++) { const a = (i + .2 * s + .12 * sin(i * 2.7)) / F * 2 * PI; q = max(q, u * cos(a) + v * sin(a) - R * (1 + .13 * sin(i * 1.9 + s))); } return smax(q, abs(w) - t, .008) * .9; }, C.map(v => v - .23), C.map(v => v + .23)); return { C, N, truoc: tam_(.158, .026, .02), sau: tam_(.166, .02, -.022) }; };
  for (const [s, kh, tay] of [[1, 'tayT', 'tayT'], [-1, 'dua', 'tayP']]) { const K = khien(s); m.mieng(kh, 'chay', [K.truoc], { o: .02, non: .005, bong: .45, sai: .005 }); m.mieng(kh, 'chayDen', [K.sau], { o: .019, non: .005, sai: .006 });
    [[-.07, .06, .4], [.05, .085, 2.2], [.085, -.02, 1], [-.02, -.01, 2.7], [-.085, -.045, 1.6], [.02, -.095, .2]].forEach(([u, v, t], i) => { const M = mtx(xoayTheo(K.N)), q = cham(K.truoc, K.C.map((c, j) => c + M[j * 3] * u + M[j * 3 + 1] * v), K.N, .3); hat(b, kh, i % 3 === 2 ? 'chaySem' : 'hat', q, t, .044, .021); });
    m.mieng(tay, 'dam', [day([[s * .52, .57, .08], [s * .665, .515, .13], [s * .745, .455, .2], [s * .74, .50, .265]], [.084, .074, .07, .07], { n: 4 }), cau([s * .735, .525, .28], [.076, .08, .07])], { k: .04, o: .03 }); }

  // hạt cơm sáng, hạt cháy đen trên vành cháy
  { const R = ngau(31), tat = ({ P, r0, y0, lo, yt, h, t }, W, khop, n) => { const f = mepV(P); for (let i = 0, k = 0; i < n * 3 && k < n; i++) { const a = (i * .618034 % 1) * 2 * PI, T = yt + h * f(a) * .8, y = yt - .06 + (T - yt + .06) * R() ** .55, H = [sin(a), 0, cos(a)], r = r0 + (y - y0) * lo, q = cham(W, [sin(a) * r, y, cos(a) * r], H, .16); if (hypot(...q.p) > 2) continue; hat(b, khop, k++ % 4 === 1 ? 'chaySem' : 'hat', q, .5 + R() * 2.2, .046, .027, { canh: 3 }); } };
    tat(V1, W1, 'com', 25);
    [...VONG2, ...VONG3].forEach((v, i) => [[-.3, .1, 1], [.35, -.05, 1], [.05, .35, 1], [0, .15, -1]].forEach(([a, c, mat], j) => { const K = mtx(xoayTheo(v.N)), o = v.C.map((t, k) => t + (K[k * 3] * a + K[k * 3 + 1] * c) * v.R), q = cham(v.f(2), o, v.N.map(t => t * mat), .14); if (i >= 6 && mat < 0) return; hat(b, i < 6 ? 'com' : 'vung', (i + j) % 4 === 1 ? 'chaySem' : 'hat', q, .4 + R() * 2.3, .042, .026, { canh: 3 }); }));
    for (let i = 0; i < 9; i++) { const a = (i / 9 * 360 + 14) * D, r = .475, q = cham(W1, [sin(a) * r, 1.1, cos(a) * r], [0, 1, 0], .13); hat(b, 'com', i % 4 === 2 ? 'chaySem' : 'hat', q, R() * PI, .042, .025, { canh: 3 }); }
    for (const [g, r] of [[5, .23], [75, .22], [100, .24], [120, .21], [200, .23], [235, .21], [320, .23]]) { const q = cham(nap, [sin(g * D) * r, 1.2, cos(g * D) * r], [0, 1, 0], .5); hat(b, 'vung', g % 4 === 1 ? 'chaySem' : 'hat', q, R() * PI, .044, .026, { canh: 3 }); } }
  hoi(b, 'hoi', [[-.4, 1.5, -.12, 1, .85, 20], [.36, 1.55, -.2, -1, .85, -20]]);

  // mặt: mắt gườm, răng cưa
  mat(b, bung, { X: .2, Y: MY, R: .115, mi: [.02, .5], trong: .062, trang: 'nga', nhin: .016 });
  { const Y0 = .465, f = tuy((x, y, z) => bung.d(x, y, z) - .014, bung.lo.map(v => v - .02), bung.hi.map(v => v + .02)), q = cham(f, [0, Y0, 0], [0, 0, 1]), KT = [[.168, .05], [.092, .004], [.03, .05], [-.03, .05], [-.092, .004], [-.168, .05]], KD = []; for (let i = 0; i <= 8; i++) { const t = -1 + i / 4; KD.push([t * .155, -.005 - .075 * sqrt(max(0, 1 - t * t * .97))]); }
    const K = [...KD, ...KT.slice(0)]; vien('dau', 'rang', f, q.p, q.n, 1, 1, .02, { canh: 32, vong: [1.02, .92, .6], bong: .7, hinh: daGiac(K) });
    const tren = (x, y, k) => { const g = cham(f, [x, Y0 + y, 0], [0, 0, 1]); return ra(g.p, g.n, k); }, n = q.n;
    const P = K.map(([x, y]) => [tren(x, y, .003), n, .014]); P.push(P[0]); ong('dau', 'muc', P, { canh: 4, kin: 1 });
    ong('dau', 'muc', [-4, -2, 0, 2, 4].map(i => [tren(i * .037, -.022 + .003 * abs(i), .015), n, .009]), { canh: 3 }); for (const x of [-.06, .06]) ong('dau', 'muc', [.03, -.022, -.068].map(y => [tren(x, y, .014), n, .007]), { canh: 3 }); }

  m.diem = { cao: 1.72, tam: [0, .64, 0], mieng: [0, .465, .66], tay: [-.70, .64, .38], beo: .56 }; await xuat(m);
}

const chon = process.argv.slice(2), viec = { nieu1: nieuDay, nieu2: nieuChay }; for (const k in viec) if (!chon.length || chon.includes(k)) await viec[k]();
