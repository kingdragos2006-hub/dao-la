// ===== Niêu Con: niêu cơm đất nung đội vung lệch, đít ám muội, ngồi trên cái rế tre, tay cầm đôi đũa =====
// Theo hình vẽ goc/art2.js nieu(a, 0): ô 200 đổi ra 3D bằng x = (X - 100) * 0.0092, y = (186 - Y) * 0.0092
import { Mo, xuat, cau, que, tien, day, khoet, tuy, mtx } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, atan2 } = Math, D = PI / 180;
const m = new Mo('nieu', { mau: { dat: '#ba7056', dam: '#7d4637', muoi: '#453330', com: '#fdf8e6', tre: '#e0ba78', tre2: '#b08444', muc: '#2a1820', cam: '#e06f42', trang: '#ffffff', ma: '#e07c70', mieng: '#6a2220', luoi: '#c25648' }, o: .038, k: .05, non: .007, bong: .32, sai: .0045 });

// ---- mấy phép dùng riêng ----
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; };
const gop = (ds, k) => tuy((x, y, z) => { let d = 1e9; for (const p of ds) d = d > 1e8 ? p.d(x, y, z) : smin(d, p.d(x, y, z), p.k == null ? k : p.k); return d; }, [0, 1, 2].map(i => min(...ds.map(p => p.lo[i])) - k * .3), [0, 1, 2].map(i => max(...ds.map(p => p.hi[i])) + k * .3));
const cat = (p, q, k = .02) => tuy((x, y, z) => -smin(-p.d(x, y, z), q.d(x, y, z), k), p.lo, p.hi); // p bỏ đi q
const sieu = (at, [a, b, c], p) => tuy((x, y, z) => { x = abs(x - at[0]) / a; y = abs(y - at[1]) / b; z = abs(z - at[2]) / c; const k = (x ** p + y ** p + z ** p) ** (1 / p); if (k < .3) return -.2; const g = k ** (1 - p); return (k - 1) / hypot(g * x ** (p - 1) / a, g * y ** (p - 1) / b, g * z ** (p - 1) / c); }, [at[0] - a, at[1] - b, at[2] - c], [at[0] + a, at[1] + b, at[2] + c]); // bầu dục hơi vuông
const huong = (f, p) => { const e = .004, n = [0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); }), l = hypot(...n); return n.map(v => v / l); };
const cham = (f, o, h, xa = 1.2) => { const l = hypot(...h); h = h.map(v => v / l); let t = xa; for (let i = 0; i < 120; i++) { const d = f.d(...o.map((v, j) => v + h[j] * t)); if (d < .0005) break; t -= d * .7; } const p = o.map((v, j) => v + h[j] * t); return { p, n: huong(f, p) }; }; // đi từ ngoài vào, chạm mặt đất ở đâu
const ra = (p, n, k) => p.map((v, i) => v + n[i] * k);
const chuan = v => { const l = hypot(...v); return v.map(t => t / l); };
const xoayTheo = (n, z = 0) => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, z];
const san = khoet(tuy((x, y) => y, [-1, -1, -1], [1, 0, 1], .03)); // cắt phẳng dưới chân

// con đất dán: ống nửa tròn chạy theo đường, dựng lưới thẳng cho gọn và mịn. P: [điểm, hướng mặt, nửa bề ngang]
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, ONG = [];
const ong = (khop, mau, P, o = {}) => ONG.push({ khop, mau, P, o });
// viên đất dẹt ấn lên mặt khối f: tâm at, hướng n, bán kính rx ry, phồng cao h
const VIEN = [], vien = (khop, mau, f, at, n, rx, ry, h, o = {}) => VIEN.push({ khop, mau, f, at, n, rx, ry, h, o });
const TAM = [], tam = (khop, mau, nu, nv, f, o = {}) => TAM.push({ khop, mau, nu, nv, f, o });
const goiCu = m.goi.bind(m);
m.goi = (V, T, dem) => {
  for (const { khop, mau, P, o } of ONG) {
    const K = o.canh || 5, mo = (o.mo || 105) * D, c = mauSo(m.mau[mau]), kh = m.ix(khop), b0 = V.length, L = P.length;
    P.forEach(([p, n, r], i) => { const a = P[o.kin && i === 0 ? L - 2 : max(0, i - 1)][0], b = P[o.kin && i === L - 1 ? 1 : min(L - 1, i + 1)][0], t = chuan(b.map((v, j) => v - a[j])), e = chuan([t[1] * n[2] - t[2] * n[1], t[2] * n[0] - t[0] * n[2], t[0] * n[1] - t[1] * n[0]]), dau = o.kin ? 0 : i === 0 ? -1 : i === L - 1 ? 1 : 0;
      for (let k = 0; k <= K; k++) { const g = -mo + 2 * mo * k / K, x = sin(g), y = cos(g), q = p.map((v, j) => v + (e[j] * x + n[j] * y * (o.cao || 1)) * r), h = chuan([0, 1, 2].map(j => e[j] * x + n[j] * y + t[j] * dau * .8)); let oc = 0;
        for (const [d, w] of [[.03, 1], [.07, .8], [.14, .6], [.25, .4]]) { const z = min(m.chung(...ra(q, h, d)), q[1] + h[1] * d + .01); oc += min(1, max(0, (d - z) / d)) * w; }
        V.push([...q, ...h, ...c, max(o.ao || .2, 1 - oc / 2.8 * .9) * (.62 + .38 * max(0, y)), o.bong ?? .3, o.sang || 0, kh, kh, 0, 0]); } });
    for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const a = b0 + i * (K + 1) + k, b = a + K + 1; T.push(a, a + 1, b, a + 1, b + 1, b); }
    if (!o.kin) for (const [i, dao] of [[0, 0], [L - 1, 1]]) for (let k = 1; k < K; k++) { const a = b0 + i * (K + 1); dao ? T.push(a, a + k, a + k + 1) : T.push(a, a + k + 1, a + k); }
  }
  for (const { khop, mau, f, at, n, rx, ry, h, o } of VIEN) { const S = o.canh || 22, vg = o.vong || [1.06, .97, .8, .5], c = mauSo(m.mau[mau]), kh = m.ix(khop), M = mtx(xoayTheo(n)), b0 = V.length, diem = (a, q) => { const [hx, hy] = o.hinh ? o.hinh(a) : [cos(a) * rx, sin(a) * ry], x = hx * q, y = hy * q, v = [M[0] * x + M[1] * y, M[3] * x + M[4] * y, M[6] * x + M[7] * y], w = cham(f, at.map((u, j) => u + v[j]), n, .5), them = (o.nen || []).reduce((s, [dx, dy, a2, b2, h2]) => s + h2 * Math.sqrt(max(0, 1 - ((x + dx) / a2) ** 2 - ((y + dy) / b2) ** 2)), 0); return ra(w.p, n, them + (q > 1 ? -.02 : h * Math.sqrt(max(0, 1 - q * q)))); };
    const day = (a, q) => { if (q > 1) q = 1.0; const e = .02, u = diem(a + e, min(q, .995)), v = diem(a - e, min(q, .995)), g = diem(a, min(q + e, .999)), l = diem(a, min(q, .97) - e), A = u.map((t, j) => t - v[j]), B = g.map((t, j) => t - l[j]), N = chuan([B[1] * A[2] - B[2] * A[1], B[2] * A[0] - B[0] * A[2], B[0] * A[1] - B[1] * A[0]]); return N[0] * n[0] + N[1] * n[1] + N[2] * n[2] < 0 ? N.map(t => -t) : N; };
    const them = (q, h2, toi) => V.push([...q, ...h2, ...c, toi, o.bong ?? .3, o.sang || 0, kh, kh, 0, o.vet || 0]);
    vg.forEach((q, i) => { for (let k = 0; k < S; k++) { const a = k / S * 2 * PI; them(diem(a, q), day(a, q), i === 0 ? .55 : i === 1 ? .8 : 1); } }); { const q = diem(0, 0); them(q, n, 1); }
    for (let i = 0; i < vg.length; i++) for (let k = 0; k < S; k++) { const a = b0 + i * S + k, b = b0 + i * S + (k + 1) % S, c2 = a + S, d = b + S; i === vg.length - 1 ? T.push(a, b, b0 + vg.length * S) : T.push(a, b, c2, b, d, c2); }
  }
  // tấm đất phủ quanh thân: f(u, v) -> điểm, u khép vòng
  for (const { khop, mau, nu, nv, f, o } of TAM) { const c = mauSo(m.mau[mau]), kh = m.ix(khop), b0 = V.length; for (let j = 0; j <= nv; j++) for (let i = 0; i < nu; i++) { const u = i / nu, v = j / nv, e = .004, p = f(u, v), a = f(u + e, v).map((t, k) => t - f(u - e, v)[k]), b = f(u, min(1, v + e)).map((t, k) => t - f(u, max(0, v - e))[k]), n = chuan([a[2] * b[1] - a[1] * b[2], a[0] * b[2] - a[2] * b[0], a[1] * b[0] - a[0] * b[1]].map(t => t * (o.lat || 1))); let oc = 0; for (const [d, w] of [[.03, 1], [.07, .8], [.14, .6], [.25, .4]]) { const z = min(m.chung(...ra(p, n, d)), p[1] + n[1] * d + .01); oc += min(1, max(0, (d - z) / d)) * w; } V.push([...p, ...n, ...c, max(.2, 1 - oc / 2.8), o.bong ?? .3, 0, kh, kh, 0, 1]); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = b0 + j * nu + i, b = b0 + j * nu + (i + 1) % nu, d = a + nu, e = b + nu; (o.lat || 1) > 0 ? T.push(a, d, b, b, d, e) : T.push(a, b, d, b, e, d); } }
  return goiCu(V, T, dem);
};

// chỗ tối ở khe: bỏ cái vung ra, để lúc vung bật lên cơm bên dưới vẫn trắng
m.chung = (x, y, z) => { const v = m.ix('vung'); let d = 1e9; for (const q of m.mieng_) { if (q.kh === v) continue; const b = hypot(max(q.lo[0] - x, 0, x - q.hi[0]), max(q.lo[1] - y, 0, y - q.hi[1]), max(q.lo[2] - z, 0, z - q.hi[2])); if (b < d && b < .5) d = min(d, q.d(x, y, z)); } return d; };

// ---- khớp ----
const VAI = .585, BAN = [-.33, .5]; // vai ở hai bên hông niêu
m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .3, 0]).khop('dau', 'than', [0, .63, 0]).khop('mat', 'dau', [0, .695, .6]).khop('nham', 'dau', [0, .695, .6])
  .khop('com', 'than', [0, 1.06, 0]).khop('vung', 'than', [.48, 1.15, 0]).khop('khoi', 'than', [0, 1.3, 0])
  .khop('tayT', 'than', [.56, .61, .1]).khop('tayP', 'than', [-.56, .61, .1]).khop('dua', 'tayP', [-.775, .4, .25]).khop('chanT', 'goc', [.22, .15, .14]).khop('chanP', 'goc', [-.22, .15, .14]);

// ---- bụng niêu tròn, cổ thắt, miệng loe dày ----
const bung = sieu([0, .63, 0], [.645, .46, .63], 2.4);
m.mieng('than', 'dat', [bung], { o: .042, sai: .003 });
m.mieng('than', 'dat', [tien([0, 0, 0], [[.31, .96], [.44, .96], [.5, 1.03], [.5, 1.11], [.465, 1.145], [.41, 1.14], [.36, 1.07], [.31, 1.0]], .02)], { o: .034, k: .02, sai: .003 });
m.mieng('than', 'dam', [tien([0, 0, 0], [[0, .97], [.38, .97], [.38, 1.02], [0, 1.02]], .01)], { o: .06, non: 0 });
// muội bếp ám dưới đít, mép lượn sóng
const song = a => .395 + .115 * abs(cos(4.5 * a)) ** .8, tuBung = (a, y, d) => { const q = cham(bung, [0, y, 0], [sin(a), 0, cos(a)]); return ra(q.p, q.n, d); };
tam('than', 'muoi', 108, 5, (u, v) => { const a = u * 2 * PI, y0 = song(a); return v < .1 ? tuBung(a, y0 + .006, -.014 + v / .1 * .02) : tuBung(a, y0 - (y0 - .2) * ((v - .1) / .9) ** 1.5, .006 + .009 * min(1, (v - .1) / .25)); }, { bong: .12 });

// ---- rế tre: vành đan loe, nan quấn chéo, hai con thừng ----
const re = tien([0, 0, 0], [[.34, .07], [.41, .07], [.485, .22], [.43, .24]], .02);
m.mieng('than', 'tre', [re], { o: .036, non: .004 });
{ const mat = (a, t) => { const r = .433 + (.507 - .433) * t, y = .075 + .145 * t; return [[sin(a) * r, y, cos(a) * r], chuan([sin(a), -.45, cos(a)])]; };
  for (let i = 0; i < 20; i++) { const a0 = i / 20 * 2 * PI, P = []; for (let j = 0; j <= 4; j++) { const [p, n] = mat(a0 + (j / 4 - .5) * .2, j / 4); P.push([ra(p, n, -.004), n, .026]); } ong('than', 'tre2', P, { canh: 3, cao: .7 }); }
  for (const [r, y, w] of [[.505, .235, .034], [.42, .065, .032]]) { const P = []; for (let i = 0; i <= 80; i++) { const a = i / 80 * 2 * PI; P.push([[sin(a) * r, y, cos(a) * r], chuan([sin(a), y > .2 ? .5 : -.1, cos(a)]), w * (.86 + .2 * abs(sin(a * 20)))]); } ong('than', 'tre', P, { canh: 5, mo: 150, kin: 1 }); } }

// ---- hai bàn chân: cục đất vuông vức, đáy phẳng, ba kẽ ngón ----
for (const [s, t] of [[1, 'T'], [-1, 'P']]) m.mieng('chan' + t, 'dam', [sieu([s * .225, .06, .33], [.125, .1, .17], 3.2), que([s * .22, .09, .2], [s * .2, .17, .1], .1, .1), ...[-.042, .042].map(d => khoet(que([s * .225 + d, .1, .54], [s * .225 + d, .0, .52], .014))), san], { k: .05, o: .026, sai: .005 });

// ---- hai tay như quai niêu ----
for (const [s, t] of [[1, 'T'], [-1, 'P']]) m.mieng('tay' + t, 'dam', [day([[s * .52, .61, .08], [s * .67, .62, .13], [s * .765, .53, .19], [s * .775, .4, .24]], [.078, .068, .066, .07], { n: 4 }), cau([s * .775, .385, .245], [.078, .08, .078]), ...(s < 0 ? [que([-.87, .39, .285], [-.74, .385, .345], .036, .034), que([-.86, .455, .28], [-.735, .455, .33], .034, .032)] : [])], { k: .04, o: .028 });
// đôi đũa tre xuyên qua nắm tay
{ const N = [0, 0, 1]; for (const [a, b] of [[[-.9, .12, .33], [-.65, .84, .25]], [[-.73, .08, .34], [-.72, .82, .23]]]) { const P = []; for (let i = 0; i <= 5; i++) { const t = i / 5; P.push([a.map((v, j) => v + (b[j] - v) * t), N, .021 + .012 * t]); } ong('dua', 'tre', P, { canh: 8, mo: 180, bong: .4 }); } }

// ---- cơm trắng lấp ló ----
const com = gop([cau([0, 1.06, 0], [.43, .16, .43]), cau([-.16, 1.16, .15], [.22, .13, .2]), cau([.12, 1.13, .2], [.2, .11, .17]), cau([-.12, 1.14, -.12], [.24, .12, .22])], .08);
m.mieng('com', 'com', [com], { o: .036, non: .008, bong: .25, sang: .12 });
{ let sd = 7; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 34; i++) { const a = R() * 2 * PI, r = .1 + .32 * Math.sqrt(R()), q = cham(com, [sin(a) * r, 1.0, cos(a) * r], [0, 1, 0], .5), t = R() * PI, n = q.n, e = chuan([cos(t) - n[0] * (cos(t) * n[0] + sin(t) * n[2]), -n[1] * (cos(t) * n[0] + sin(t) * n[2]), sin(t) - n[2] * (cos(t) * n[0] + sin(t) * n[2])]); ong('com', 'com', [-1, 0, 1].map(k => [ra(q.p.map((v, j) => v + e[j] * k * .03), n, .003), n, k ? .01 : .019]), { canh: 4, bong: .4, sang: .12, ao: .85 }); } }

// ---- vung: chỏm úp, núm tròn, đội lệch ----
const VX = [-13, 0, -18], VT = [.075, 1.255, -.02], MV = mtx(VX), vg = p => [0, 1, 2].map(i => VT[i] + MV[i * 3] * p[0] + MV[i * 3 + 1] * p[1] + MV[i * 3 + 2] * p[2]);
m.mieng('vung', 'dat', [tien(VT, [[0, .215], [.17, .195], [.32, .12], [.43, -.02], [.42, -.05], [.38, -.045], [.28, .05], [0, .13]], .022, { xoay: VX })], { o: .03, sai: .002 });
m.mieng('vung', 'dam', [cau(vg([0, .29, 0]), [.095, .075, .095], { xoay: VX }), que(vg([0, .19, 0]), vg([0, .27, 0]), .075, .06)], { k: .03, o: .028 });

// ---- hơi nước ----
for (const [x, y, z, s, c] of [[-.42, 1.46, .08, 1, 1], [-.1, 1.6, -.1, 1, .95], [.33, 1.46, -.05, -1, .9]]) { const P = []; for (let i = 0; i <= 12; i++) { const t = i / 12; P.push([[x - s * .055 * sin(t * PI * 1.5 + .2), y + t * .22 * c, z], [0, 0, 1], .034 * c * (.22 + .78 * sin(PI * min(1, .12 + t * .86)))]); } ong('khoi', 'trang', P, { canh: 7, mo: 180, bong: .2, sang: .4 }); }

// ---- mặt: mắt tròn đen, vệt cam dưới, hai đốm sáng, má hồng, miệng cười ----
const MX = .172, MY = .695;
for (const s of [1, -1]) { const q = cham(bung, [s * MX, MY, 0], [0, 0, 1]), p = q.p, n = chuan([q.n[0] * .8, q.n[1] * .8, q.n[2]]), M = mtx(xoayTheo(n)), dat = (x, y) => p.map((v, j) => v + M[j * 3] * x + M[j * 3 + 1] * y), RX = .1, RY = .11, H1 = .034, nk = (x, y) => [x, y, RX, RY, H1];
  vien('mat', 'muc', bung, p, n, RX, RY, H1, { bong: .95, canh: 24, vong: [1.03, .97, .85, .55] });
  vien('mat', 'cam', bung, dat(0, -RY * .44), n, RX * .58, RY * .36, .008, { bong: .8, canh: 16, vong: [1.04, .9, .5], nen: [nk(0, -RY * .44)] });
  vien('mat', 'trang', bung, dat(-.028, .04), n, .031, .033, .008, { bong: .9, canh: 14, vong: [1.04, .9], nen: [nk(-.028, .04)], sang: .25 });
  // mắt nhắm
  const LX = .118, LY = .1, HL = .045; vien('nham', 'dat', bung, p, n, LX, LY, HL, { canh: 20, vong: [1.04, .95, .75, .4], vet: 1 });
  ong('nham', 'muc', [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(i => { const x = i * .0175, y = -.03 + .055 * cos(i / 5 * PI / 2), g = cham(bung, dat(x, y), n, .5), c = HL * Math.sqrt(max(0, 1 - (x / LX) ** 2 - (y / LY) ** 2)); return [ra(g.p, n, c - .002), chuan(n.map((v, j) => v + M[j * 3] * x * 3 + M[j * 3 + 1] * y * 3)), .019 - abs(i) * .0014]; }), { canh: 4, bong: .4 });
  // má hồng
  { const g = cham(bung, [s * .318, .575, 0], [s * .35, 0, 1]); vien('dau', 'ma', bung, g.p, g.n, .076, .05, .009, { canh: 18, vong: [1.05, .9, .5], vet: 1 }); } }
{ const q = cham(bung, [0, .53, 0], [0, 0, 1]), W = .1, tren = x => .036 + .045 * (x / W) ** 2 - .02, duoi = x => .061 - .125 * Math.sqrt(max(0, 1 - (x / W) ** 2)), K = [];
  for (let i = 0; i <= 10; i++) { const x = -W + 2 * W * i / 10; K.push([x, duoi(x)]); } for (let i = 1; i < 10; i++) { const x = W - 2 * W * i / 10; K.push([x, tren(x)]); }
  const hinh = a => { let t = 9, r = [0, 0]; const c = cos(a), s = sin(a); for (let i = 0; i < K.length; i++) { const A = K[i], B = K[(i + 1) % K.length], ex = B[0] - A[0], ey = B[1] - A[1], dt = c * ey - s * ex; if (abs(dt) < 1e-9) continue; const k = (A[0] * ey - A[1] * ex) / dt, u = (A[0] * s - A[1] * c) / dt; if (k > 0 && u >= -.001 && u <= 1.001 && k < t) { t = k; r = [c * k, s * k]; } } return r; };
  vien('dau', 'mieng', bung, q.p, q.n, 1, 1, .003, { canh: 32, vong: [1, .9, .5], bong: .5, hinh });
  vien('dau', 'luoi', bung, q.p.map((v, i) => v + [0, -.035, 0][i]), q.n, .05, .024, .008, { canh: 14, vong: [1.02, .8], bong: .5, nen: [] });
  const P = K.map(([x, y]) => { const g = cham(bung, [x, .53 + y, 0], [0, 0, 1]); return [ra(g.p, g.n, .001), g.n, .013]; }); P.push(P[0]); ong('dau', 'dam', P, { canh: 4, cao: 1, kin: 1 }); }
// hột cơm dính mép
{ const g = cham(bung, [.205, .55, 0], [.1, 0, 1]), n = g.n; ong('dau', 'com', [-1, 0, 1].map(k => [ra([g.p[0] + k * .022, g.p[1] - k * .012, g.p[2]], n, .004), n, k ? .012 : .019]), { canh: 6, bong: .5, ao: .9 }); }

m.diem = { cao: 1.62, tam: [0, .65, 0], mieng: [0, .53, .66], tay: [-.8, .39, .32], beo: .55 }; // cao tính tới núm vung, hơi nước lên tới 1.81
await xuat(m);
