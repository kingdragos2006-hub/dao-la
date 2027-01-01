// Hai dáng tiến hoá của Cua Lò: cualo1 Cua Nung (cõng lò nung gốm vòm tròn), cualo2 Cua Bánh Mì (cõng ổ bánh mì vừa ra lò).
// Theo hình vẽ cualo(a, 1) trong art.js và DRAWB.cualo trong art3.js. Cách nặn mượn của models/cualo.mjs; chép tay chứ không import, vì nạp file đó là nó ghi đè luoi/cualo.js.
// node models/cualo_tien.mjs [khoá...]   Khớp trùng tên dáng gốc: lo = lò hoặc ổ bánh, lua = ngọn lửa hoặc hơi nóng, càng to là tayP/kepP.
import { Mo, xuat, cau, que, tru, vong, tien, day, khoet, tuy, chi } from '../tools/nan.mjs';
const { hypot, max, min, abs, sqrt, atan2, cos, sin, PI } = Math;
const TO = 1.04; // cả con to hơn dáng gốc chừng này, phóng lúc xuất
const smax = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return max(a, b) + h * h * k * .25; }, smin = (a, b, k) => -smax(-a, -b, k);
const phong = (p, r) => tuy((x, y, z) => p.d(x, y, z) - r, p.lo.map(v => v - r), p.hi.map(v => v + r), p.k);
const ep = (p, cz, s) => ({ ...p, d: (x, y, z) => p.d(x, y, cz + (z - cz) / s) * min(1, s), lo: [p.lo[0], p.lo[1], cz + (p.lo[2] - cz) * s], hi: [p.hi[0], p.hi[1], cz + (p.hi[2] - cz) * s] }); // ép dẹt theo Z
const cat = (p, f) => tuy((x, y, z) => max(p.d(x, y, z), f(x, y, z)), p.lo, p.hi, p.k); // chỉ giữ phần f < 0
const matTruoc = (khoi, x, y) => { let z = 1; for (let i = 0; i < 80; i++) { const d = khoi.d(x, y, z); if (d < 5e-4) break; z -= d * .8; } return z; };
// miếng tròn dán cong theo mặt nhãn cầu
const chom = (nc, tam, n, rx, ry, dy, k = .012) => { const l = hypot(...n); n = n.map(v => v / l); const s = [n[2], 0, -n[0]], ls = hypot(...s); s[0] /= ls; s[2] /= ls; const u = [n[1] * s[2] - n[2] * s[1], n[2] * s[0] - n[0] * s[2], n[0] * s[1] - n[1] * s[0]]; return tuy((x, y, z) => { const a = x - tam[0], b = y - tam[1], c = z - tam[2], t = a * n[0] + b * n[1] + c * n[2], p = a * s[0] + b * s[1] + c * s[2], q = a * u[0] + b * u[1] + c * u[2], e = (hypot(p / rx, q / ry) - 1) * min(rx, ry); return max(smax(nc.d(x, y, z) - dy, e, k), -t); }, nc.lo.map(v => v - dy), nc.hi.map(v => v + dy)); };

const VAI = [.47, .54, .12], LO = [0, .78, -.07], MAT = [.2, .58, .392], HONG = [[.46, .40, .21], [.50, .43, .0], [.43, .46, -.23]];
const CH = [[[.40, .39, .19], [.565, .42, .27], [.655, .27, .33], [.65, .046, .335]], [[.44, .42, .0], [.68, .49, .0], [.79, .30, .02], [.79, .046, .03]], [[.38, .45, -.22], [.63, .54, -.31], [.745, .32, -.37], [.745, .046, -.37]]];
const KEP = [.625, 1.09], KHUYU = [.765, .70]; // gốc ngón kẹp và khuỷu tay của càng to dáng gốc; càng các dáng sau phóng to thu nhỏ quanh khuỷu

// ===== phần chung: mình, chân, mắt, càng =====
function cua(id, { mau, RB, LUA, RM, cang, chan, mieng, nhanMat, ho = [] }) {
  const m = new Mo(id, { non: .005, sai: .0067, mau });
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .3, 0]).khop('dau', 'than', [0, .46, .04]).khop('mat', 'dau', [0, MAT[1], MAT[2]]).khop('nham', 'dau', [0, MAT[1], MAT[2]]).khop('lo', 'than', LO).khop('lua', 'lo', LUA);
  const kep = s => { const c = cang[s < 0 ? 'P' : 'T']; return [s * (KHUYU[0] + c.dx + (KEP[0] - KHUYU[0]) * c.k), KHUYU[1] + c.dy + (KEP[1] - KHUYU[1]) * c.k, c.z]; };
  m.khop('tayT', 'than', VAI).khop('tayP', 'than', [-VAI[0], VAI[1], VAI[2]]).khop('kepT', 'tayT', kep(1)).khop('kepP', 'tayP', kep(-1));
  HONG.forEach((h, i) => m.khop('chanT' + (i + 1), 'goc', h)); HONG.forEach((h, i) => m.khop('chanP' + (i + 1), 'goc', [-h[0], h[1], h[2]]));
  // mình
  const M1 = cau([0, .505, 0], RB), M2 = cau([0, .435, .06], [RB[0] - .11, .215, RB[2] - .065]), minh = tuy((x, y, z) => smin(M1.d(x, y, z), M2.d(x, y, z), .12), [-RB[0] - .04, .13, -RB[2] - .04], [RB[0] + .04, .88, RB[2] + .04]);
  const len = (x, y, t = 0) => [x, y, matTruoc(minh, x, y) + t], MEM = { khop2: 'dau', tron: (x, y, z) => { const t = max(0, min(1, (z - .02) / .34)); return t * t * (3 - 2 * t); } };
  const XM = s => ({ xoay: [-5, s * 17, 0] }), cauMat = (s, t = 0) => cau([s * MAT[0], MAT[1], MAT[2]], RM.map(v => v + t), XM(s)), o = { m, minh, len, MEM, cauMat, XM, RM };
  const ho_ = mieng ? [khoet(Object.assign(mieng(o), { k: .012 }))] : []; // miệng há: khoét lõm vào mình
  m.mieng('than', 'do', [minh, ...ho, khoet(cauMat(1, .006)), khoet(cauMat(-1, .006)), ...ho_], { k: .06, o: .038, non: .003, sai: .0066, ...MEM });
  const mep = (x, z) => .392 + .24 * x * x + (z < 0 ? z * .10 : 0);
  m.mieng('than', 'bung', [tuy((x, y, z) => smax(minh.d(x, y, z) - .015, (y - mep(x, z)) * .94, .022), [-RB[0] - .05, .15, -.54], [RB[0] + .05, .54, .54]), ...ho_], { o: .038, non: .003, ...MEM });
  // mắt: phần chìm trong mình không ai thấy thì gọt bớt
  const noi = p => cat(p, (x, y, z) => -minh.d(x, y, z) - .035); o.noi = noi; m.mieng('mat', 'trang', [cauMat(1), cauMat(-1)].map(noi), { k: 0, bong: .8, vet: 0, o: .024, non: 0, sai: .0036 }); nhanMat(o);
  m.mieng('nham', 'do', [1, -1].map(s => cau([s * MAT[0], MAT[1], MAT[2]], [RM[0] + .007, RM[1] + .005, RM[2] + .024], XM(s))).map(noi), { k: 0, o: .027, non: .002 });
  m.mieng('nham', 'muc', [1, -1].map(s => day([-1, -.5, 0, .5, 1].map(t => { const x = s * MAT[0] + t * RM[0] * .67, y = MAT[1] - .045 + t * t * .05; return [x, y, matTruoc(cau([s * MAT[0], MAT[1], MAT[2]], [RM[0] + .007, RM[1] + .005, RM[2] + .024], XM(s)), x, y) + .002]; }), [.012, .016, .017, .016, .012], { n: 4 })), { k: 0, o: .0135, non: 0, vet: 0 });
  // càng
  for (const s of [-1, 1]) {
    const S = s < 0 ? 'P' : 'T', { k, dx, dy, z, dau } = cang[S], q = (x, y, z1 = z) => [s * (KHUYU[0] + dx + (x - KHUYU[0]) * k), KHUYU[1] + dy + (y - KHUYU[1]) * k, z1], r = l => l.map(v => v * k), kx = cang.tay || .078;
    m.mieng('tay' + S, 'doDam', [cau([s * .45, .54, .115], .105), day([[s * .40, .54, .10], [s * .56, .53, .15], [s * (.70 + dx * .8), .585 + dy * .3, (z + .18) / 2], q(.765, .70), q(.765, .86)], kx, { n: 4 })], { k: .05, o: .03 });
    const ban = ep(cau(q(.755, 1.03), r([.235, .245, .235])), z, .74), ngon = ep(day([q(.84, 1.05), q(.905, 1.22), q(.875, 1.39), q(.765, 1.545)], r([.17, .13, .085, .016])), z, .82), nho = ep(day([[s * 0, 0, 0].map((_, i) => kep(s)[i]), q(.555, 1.2), q(.535, 1.33), q(.545, 1.455)], r([.118, .102, .066, .015])), z, .86);
    if (!dau) { m.mieng('tay' + S, 'do', [ban, ngon], { k: .09 * k, o: .032, non: .007 }); m.mieng('kep' + S, 'do', [nho], { o: .028, non: .005 }); }
    else { // đầu càng ám khói: cắt ngón đỏ, dán mũi đen dày hơn một chút, mép lượn
      const y1 = q(0, 1.335)[1], y2 = q(0, 1.29)[1], w = (x, z) => .012 * sin(x * 30) + .01 * sin(z * 34);
      m.mieng('tay' + S, 'do', [cat(ban, () => -1), cat(ngon, (x, y) => (y - y1 - .03))], { k: .09 * k, o: .032, non: .007 }); m.mieng('kep' + S, 'do', [cat(nho, (x, y) => y - y2 - .03)], { o: .028, non: .005 });
      m.mieng('tay' + S, dau, [cat(phong(ngon, .009), (x, y, z) => y1 + w(x, z) - y)], { o: .024, non: .004, bong: .5 }); m.mieng('kep' + S, dau, [cat(phong(nho, .009), (x, y, z) => y2 + w(x, z) - y)], { o: .022, non: .003, bong: .5 });
    }
  }
  // chân
  for (const [S, s] of [['T', 1], ['P', -1]]) CH.forEach((c, i) => m.mieng(`chan${S}${i + 1}`, 'doDam', [day(c.map(([x, y, z], j) => [s * (x + (i === 1 ? .004 * s : 0)), y + (j === 3 ? .005 : 0), z + .006 * s * (j > 1)]), [.07, .064, .057, .05].map(v => v * chan), { n: 3 })], { o: .031, non: .003 }));
  return o;
}
// xuất: tối ở khe chỉ tính giữa các phần không rời nhau (như dáng gốc), rồi phóng to cả con
async function ra(m, diem) {
  const het = m.mieng_, nhom = p => { const t = m.xuong_[p.kh].ten; return /^(tay|kep)/.test(t) ? 'tay' : t === 'lo' && p.c.sang > .4 ? 'ruc' : t === 'nap' || t === 'lo' || t === 'lua' || t === 'nham' ? t : 'minh'; }, KY = { nap: ['tay', 'lo', 'lua', 'ruc', 'minh', 'nham'], tay: ['lo', 'lua', 'ruc'], lo: ['tay', 'lua', 'ruc'], ruc: ['tay', 'lua', 'lo', 'minh', 'nham'], lua: ['tay', 'lo', 'ruc'], minh: ['lua', 'nham', 'ruc', 'nap'], nham: ['lua', 'ruc'] }, chungGoc = m.chung; // ruc: than lửa trong lò tự sáng, không bị lòng lò làm tối
  let nay = 'minh'; const nh = het.map(nhom), ds = Object.fromEntries(Object.entries(KY).map(([k, bo]) => [k, het.filter((p, i) => !bo.includes(nh[i]))])); het.forEach((p, i) => { const c = p.c; Object.defineProperty(p, 'c', { get() { nay = nh[i]; return c; } }); });
  m.chung = function (x, y, z) { this.mieng_ = ds[nay]; const d = chungGoc.call(this, x, y, z); this.mieng_ = het; return d; };
  const goi = m.goi, tron = v => +(v * TO).toFixed(4); m.goi = function (V, T, dem) { for (const v of V) for (let i = 0; i < 3; i++) v[i] *= TO; this.xuong_.forEach(x => { x.at = x.at.map(tron); }); return goi.call(this, V, T, dem); };
  if (process.env.DEM) { const nu = m.nuong; m.nuong = async function () { const g = await nu.call(this); console.log(g.dem.map(([i, n]) => `${i} ${this.xuong_[het[i].kh].ten}: ${n}`).join(', ')); return g; }; }
  m.diem = Object.fromEntries(Object.entries(diem).map(([k, v]) => [k, Array.isArray(v) ? v.map(tron) : tron(v)])); await xuat(m);
}
const MAU = { do: '#db5c49', doDam: '#ab433b', bung: '#ffab6e', dat: '#edae7c', datDam: '#c5855a', datKhe: '#bd7a50', toi: '#3b1716', lua: '#f0901c', lua2: '#fbc95a', lua3: '#fbd566', trang: '#fffaf0', trangNga: '#fff3d6', den: '#2a1820', ma: '#f39488', muc: '#4a1a18', nut: '#ff9a34', khoi: '#4b2c2e' };

// ===== Cua Nung =====
async function cuaNung() {
  const LZ = -.09, LUA = [0, 1.53, LZ];
  // vòm lò: bầu dục mập, chân lún vào mai
  const A = .54, C = .44, Y0 = .80, H = .63, vom = tuy((x, y, z) => { const q = hypot(x / A, (z - LZ) / C), p = max(y - Y0, 0) / H; return max(((q ** 2.35 + p ** 2.35) ** (1 / 2.35) - 1) * .46, .66 - y); }, [-A, .66, LZ - C], [A, Y0 + H, LZ + C]);
  const tren = (th, y, t = 0) => { let a = 0, b = .8; const s = sin(th * PI / 180), c = cos(th * PI / 180); for (let i = 0; i < 24; i++) { const r = (a + b) / 2; if (vom.d(s * r, y, LZ + c * r) < t) a = r; else b = r; } return [s * a, y, LZ + c * a]; }; // điểm trên vòm: th 0 là trước mặt, 90 là bên trái con cua
  const gai = [[14, .60, .15], [47, .585, .15], [-14, .47, .12]].flatMap(([t, y, l]) => [1, -1].map(s => { const c = cos(t * PI / 180), q = sin(t * PI / 180); return day([[s * .56 * c, y - .03, -.43 * q], [s * (.63 + l * .35) * c, y, -(.49 + l * .35) * q], [s * (.65 + l) * c, y + .045, -(.51 + l) * q]], [.095, .066, .014], { n: 3, k: .05 }); }));
  const { m, len, cauMat, minh } = cua('cualo1', {
    mau: { ...MAU, cui: '#94624a', cuiCat: '#f0c794', day: '#f3dcb0' }, RB: [.635, .335, .485], LUA, RM: [.13, .137, .08], chan: 1.12, ho: gai,
    cang: { tay: .082, P: { k: 1.04, dx: .02, dy: 0, z: .22, dau: 'khoi' }, T: { k: .95, dx: .01, dy: -.02, z: .22, dau: 'khoi' } },
    nhanMat: ({ m, cauMat, XM, RM, noi }) => {
      const n = s => [-s * .02, .02, 1];
      m.mieng('mat', 'den', [1, -1].map(s => chom(cauMat(s), [s * (MAT[0] - .012), MAT[1] - .008, MAT[2]], n(s), .07, .078, .008)), { k: 0, bong: 1, vet: 0, o: .018, non: 0, sai: .0024 });
      m.mieng('mat', 'trang', [1, -1].map(s => chom(cauMat(s), [s * (MAT[0] - .012) - .024, MAT[1] + .022, MAT[2]], n(s), .023, .023, .015, .01)), { k: 0, bong: 1, vet: 0, o: .0115, non: 0, sang: .25, sai: .0015 });
      // mí trên sụp chéo vào giữa: cau có mà không dữ quá
      const nep = (s, x) => MAT[1] + .052 + (s * x - MAT[0]) * .36; m.mieng('mat', 'do', [1, -1].map(s => cat(cau([s * MAT[0], MAT[1], MAT[2]], [RM[0] + .014, RM[1] + .014, RM[2] + .02], XM(s)), (x, y) => (nep(s, x) - y) * .94)).map(noi), { k: 0, o: .024, non: .002 });
      m.mieng('dau', 'muc', [1, -1].map(s => day([-1, -.4, .3, 1.12].map(t => { const x = s * (MAT[0] + t * .135), y = nep(s, x) + .004; return [x, y, max(matTruoc(cau([s * MAT[0], MAT[1], MAT[2]], [RM[0] + .014, RM[1] + .014, RM[2] + .02], XM(s)), x, y), .40 - abs(x) * .2) + .004]; }), [.02, .026, .026, .017], { n: 4 })), { k: 0, o: .021, non: 0, sai: .005, vet: 0 });
    },
  });
  m.mieng('dau', 'muc', [day([[-.125, .398], [-.066, .432], [0, .442], [.066, .432], [.125, .398]].map(([x, y]) => len(x, y, .004)), [.014, .017, .018, .017, .014], { n: 4 })], { o: .0135, non: 0, vet: 0 });
  m.mieng('dau', 'trang', [day([len(-.05, .428, .012), len(-.052, .39, .014), len(-.05, .35, .012)], [.028, .02, .006], { n: 3 })], { o: .013, non: 0, bong: .7, vet: 0 });

  // vòm và cửa lò
  const cua1 = (t, sau, W = .175, yb = .75, yt = .925) => tuy((x, y, z) => smax(y > yt ? hypot(x, (y - yt) * .95) - W - t : max(abs(x) - W - t, yb - t - y), sau - z, .01), [-W - t, yb - t, sau], [W + t, yt + W + t + .03, .6]), CS = [0, 1.04], cuaSau = t => tuy((x, y, z) => smax(hypot(x - CS[0], y - CS[1]) - .115 - t, z + .32, .01), [-.115 - t, CS[1] - .115 - t, -.7], [.115 + t, CS[1] + .115 + t, -.32]);
  m.mieng('lo', 'dat', [vom, khoet(cua1(0, .1)), khoet(cuaSau(0))], { k: .02, o: .038, non: .010, sang: .07 });
  const dai = (y, r) => tuy((x, yy, z) => hypot(vom.d(x, yy, z), (yy - y) * .9) - r, [-A - r, y - r * 1.2, LZ - C - r], [A + r, y + r * 1.2, LZ + C + r]); // con đất vê vòng quanh vòm
  m.mieng('lo', 'datKhe', [cat(dai(1.14, .022), (x, y, z) => .17 - abs(x)), dai(1.31, .02)], { non: .002, o: .028, k: 0, sai: .0075 });
  m.mieng('lo', 'datDam', [tuy((x, y, z) => { const q = (hypot(x / (A + .012), (z - LZ) / (C + .012)) - 1) * .46; return hypot(q, (y - .745) * .72) - .034; }, [-A - .06, .69, LZ - C - .06], [A + .06, .80, LZ + C + .06])], { non: .004, o: .036, sai: .0075 });
  // ống khói
  m.mieng('lo', 'datDam', [tien([0, 0, LZ], [[.105, 1.34], [.16, 1.34], [.148, 1.5], [.105, 1.5]], .012), tien([0, 0, LZ], [[.108, 1.49], [.18, 1.485], [.185, 1.545], [.108, 1.55]], .014)], { k: .02, o: .03, non: .005 });
  { const Q = [.15, 1.56, LZ], A = -115, a = A * PI / 180, P = (x, y, z = 0) => [Q[0] + x * cos(a) - y * sin(a), Q[1] + x * sin(a) + y * cos(a), LZ + z], X = { xoay: [0, 0, A] }; m.khop('nap', 'lo', Q); // nắp ống khói, mở hất sang bên
    m.mieng('nap', 'datDam', [tru(P(-.16, .025), .185, .024, .02, X), cau(P(-.16, .05), [.15, .06, .15], X), que(P(-.16, .09), P(-.16, .14), .035, .04)], { k: .02, o: .024, non: .006 }); m.mieng('nap', 'datKhe', [vong(P(-.16, .05), .165, .015, X), que(P(0, 0, -.06), P(0, 0, .06), .03)], { k: 0, o: .02, non: .003 }); }
  m.mieng('lo', 'toi', [cau([0, 1.47, LZ], [.125, .05, .125]), cat(phong(vom, -.13), (x, y, z) => max(abs(x) - .22, y - 1.14, .05 - z)), cat(phong(vom, -.075), (x, y, z) => max(hypot(x - CS[0], y - CS[1]) - .15, z + .2))], { k: 0, o: .036, non: 0, bong: .15 });
  // gạch vòm cửa: từng viên đất vuông dán quanh, chừa khe
  const vien = []; for (let i = 0; i < 7; i++) { const a = PI * (i + .5) / 7, x = -cos(a) * .213, y = .925 + sin(a) * .222, z = matTruoc(vom, x, y); vien.push([x, y, z, a]); }
  vien.push([-.213, .825, matTruoc(vom, -.213, .825), 0], [.213, .825, matTruoc(vom, .213, .825), PI]);
  m.mieng('lo', 'datDam', vien.map(([x, y, z, a]) => { const t = a - PI / 2, c = cos(t), s = sin(t), nx = x * .9; return tuy((X, Y, Z) => { const u = X - x, v = Y - y, w = (Z - z) + u * nx * 1.9; const p = u * c - v * s, q = u * s + v * c, e = [abs(p) - .034, abs(q) - .032, abs(w) - .03]; return hypot(max(e[0], 0), max(e[1], 0), max(e[2], 0)) + min(max(...e), 0) - .014; }, [x - .08, y - .08, z - .1], [x + .08, y + .08, z + .1]); }), { k: 0, o: .024, non: .003 });
  // lửa trong cửa lò, than trong lỗ gió sau lưng
  const L_ = (p, r) => day(p, r, { n: 4 });
  m.mieng('lo', 'nut', [L_([[0, .77, .23], [.0, .88, .25], [.012, .99, .225], [-.008, 1.09, .19]], [.14, .125, .08, .014]), L_([[-.115, .77, .22], [-.13, .87, .22], [-.105, .97, .195]], [.06, .052, .012]), L_([[.115, .77, .22], [.135, .89, .22], [.115, 1.0, .19]], [.06, .052, .012])], { k: .03, o: .025, non: .002, sang: .7, vet: 0 });
  m.mieng('lo', 'lua3', [L_([[.005, .79, .31], [.0, .87, .335], [.014, .98, .29]], [.07, .064, .012])], { o: .021, non: .002, sang: .85, vet: 0 });
  m.mieng('lo', 'nut', [cau([-.05, .99, -.40], [.066, .055, .05]), cau([.05, .995, -.40], [.06, .06, .05]), cau([0, 1.07, -.385], [.065, .06, .05])], { k: .02, o: .028, non: .004, sang: .6, vet: 0 });
  m.mieng('lo', 'datDam', [day([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => { const a = i / 10 * 2 * PI, x = cos(a) * .135, y = CS[1] + sin(a) * .135; let z = -1; for (let j = 0; j < 80; j++) { const d = vom.d(x, y, z); if (d < 5e-4) break; z += d * .8; } return [x, y, z - .004]; }), .032, { thang: 1 })], { o: .026, non: .003 });
  // vết nứt đỏ lửa trên vỏ lò
  const nut = (ds, r = .023) => day(ds.map(([t, y]) => tren(t, y, .001)), ds.map((_, i) => i === 0 || i === ds.length - 1 ? r * .55 : r), { thang: 1 });
  m.mieng('lo', 'nut', [[[47, .845], [57, .93], [48, 1.0], [54, 1.08]], [[57, .93], [66, .95]], [[-46, .85], [-55, .92], [-47, 1.01], [-55, 1.09]], [[-47, 1.01], [-38, 1.03]], [[133, .90], [124, .98], [134, 1.05], [127, 1.12]], [[124, .98], [114, 1.0]], [[-126, .89], [-137, .97], [-127, 1.04], [-134, 1.12]]].map(d => nut(d)), { k: .01, o: .022, sai: .004, non: 0, sang: .6, vet: 0 });
  // bó củi buộc ngang sau lưng, chờ đốt lò
  const cui = [[.36, .775, -.535, .062], [.31, .755, -.655, .055], [.33, .868, -.585, .056]], dc = [.012, -.02, .015];
  m.mieng('lo', 'cui', cui.map(([l, y, z, r], i) => que([-l, y - dc[i], z + dc[i]], [l, y + dc[i], z - dc[i]], r, r * .94)).map((p, i) => cat(p, x => abs(x) - cui[i][0])), { k: 0, o: .03, non: .004, sai: .008 });
  m.mieng('lo', 'cuiCat', cui.flatMap(([l, y, z, r], i) => [-1, 1].map(s => { const c = [s * (l + .002), y + s * dc[i], z - s * dc[i]]; return tuy((X, Y, Z) => smax(hypot(Y - c[1], Z - c[2]) - r * .86, abs(X - c[0]) - .012, .008), [c[0] - .014, c[1] - r, c[2] - r], [c[0] + .014, c[1] + r, c[2] + r]); })), { k: 0, o: .025, non: 0, sai: .009, vet: 0 });
  m.mieng('lo', 'day', [-.17, .18].map(x => day([[x, .70, -.60], [x, .72, -.71], [x + .01, .80, -.70], [x, .915, -.62], [x - .01, .91, -.52], [x, .80, -.44]], .02, { n: 2 })), { k: 0, o: .021, non: 0, vet: 0 });

  // lửa ống khói
  const F = p => p.map(([x, y, z]) => [x, LUA[1] + y, LZ + z]), L = (p, r) => day(F(p), r, { n: 4 });
  m.mieng('lua', 'lua', [L([[.01, -.02, 0], [.025, .08, 0], [.055, .18, -.01], [.02, .27, -.01], [.025, .36, 0]], [.105, .125, .088, .04, .01]), L([[-.06, 0, .01], [-.115, .08, .015], [-.125, .15, .015], [-.095, .22, .01]], [.07, .06, .036, .01])], { k: .035, o: .024, non: .003, sang: .62, vet: 0 });
  m.mieng('lua', 'lua2', [L([[.015, .02, .055], [.03, .08, .07], [.05, .16, .055], [.025, .25, .035]], [.075, .082, .052, .01]), L([[.02, 0, -.07], [.045, .08, -.085], [.055, .19, -.055]], [.06, .064, .01])], { k: .02, o: .021, non: .002, sang: .7, vet: 0 });
  m.mieng('lua', 'lua3', [L([[.01, .0, .095], [.02, .06, .115], [.035, .145, .095]], [.05, .05, .01])], { o: .02, non: 0, sang: .8, vet: 0 });
  await ra(m, { cao: 1.86, tam: [0, .56, 0], mieng: [0, .42, .5], tay: [-.7, 1.4, .24], beo: .84, lua: [0, 1.68, LZ], cua: [0, .9, .32] });
}

// ===== Cua Bánh Mì =====
async function cuaBanhMi() {
  const BZ = -.1, DAI = .95, LUA = [0, 1.45, BZ], g = x => 1 - min(1.2, abs(x) / DAI) ** 2.1, nen = x => 1.0 + .17 * (x / DAI) ** 2; // g: chỗ nào cũng thon dần về hai đầu; nen: mặt cắt ngang ổ bánh, hai đầu cong lên
  const nua = (x, y, z, ry, rz) => (hypot(y / ry, (z - BZ) / rz) - g(x)) * min(ry, rz) * .86;
  const tren = tuy((x, y, z) => smax(nua(x, y - nen(x), z, .45, .335), nen(x) - y, .05), [-DAI, .97, BZ - .34], [DAI, 1.47, BZ + .34]), duoi = tuy((x, y, z) => smax(nua(x, y - nen(x) + .085, z, .17, .345), y - nen(x) + .085, .035), [-DAI, .73, BZ - .36], [DAI, 1.12, BZ + .36]);
  const goi = t => tuy((x, y, z) => smin(tren.d(x, y, z), duoi.d(x, y, z), .16) - t, [-DAI - .08, .72, BZ - .42], [DAI + .08, 1.54, BZ + .42]); // cả ổ bánh, dày thêm t
  const MOI = '#8f2f2c', { m, len, minh } = cua('cualo2', {
    mau: { ...MAU, do: '#e96b4c', doDam: '#b4483a', bung: '#ffbd90', banh: '#f3b45f', banhDam: '#c98241', ruot: '#ffeec2', xanh: '#8cc653', carot: '#ff9a3e', cucai: '#fff6e6', giay: '#fdf8ec', chu: '#a59c8d', thun: '#e8574a', hoi: '#ffffff', hong: '#e8766c', hongToi: '#5a1a1b' }, RB: [.61, .325, .47], LUA, RM: [.138, .146, .083], chan: 1,
    cang: { P: { k: .82, dx: .045, dy: 0, z: .285 }, T: { k: .77, dx: .045, dy: -.02, z: .285 } },
    mieng: ({ minh }) => tuy((x, y, z) => max(smax(hypot(x / .125, (y - .448) / .115) - 1, (y - .448) / .115, .1) * .1, -minh.d(x, y, z) - .05, .2 - z), [-.13, .32, .2], [.13, .47, .6]),
    nhanMat: ({ m, cauMat }) => {
      const n = s => [s * .10, .1, 1];
      m.mieng('mat', 'den', [1, -1].map(s => chom(cauMat(s), [s * (MAT[0] - .004), MAT[1], MAT[2]], n(s), .078, .085, .008)), { k: 0, bong: 1, vet: 0, o: .018, non: 0, sai: .0024 });
      m.mieng('mat', 'trang', [1, -1].map(s => chom(cauMat(s), [s * (MAT[0] - .004) - .03, MAT[1] + .038, MAT[2]], n(s), .028, .028, .015, .01)), { k: 0, bong: 1, vet: 0, o: .0115, non: 0, sang: .25, sai: .0015 });
    },
  });
  m.mieng('dau', 'hongToi', [cat(phong(minh, -.036), (x, y, z) => max((hypot(x / .14, (y - .448) / .13) - 1) * .1, y - .468, .2 - z))], { o: .02, non: 0, bong: .2, vet: 0 });
  m.mieng('dau', 'hong', [cau(len(0, .362, -.026), [.066, .034, .034])], { o: .016, non: 0, bong: .5, vet: 0 });
  m.mieng('dau', 'ma', [1, -1].map(s => cau(len(s * .355, .45), [.085, .056, .024], { xoay: [4, s * 38, 0] })), { k: 0, o: .019, non: .002 });

  // ổ bánh: nắp trên phồng, đế dưới mỏng, ở giữa kẹp rau và đồ chua
  // vết rạch: theo đường chéo vắt qua sống bánh, từ mặt trước lên nóc rồi xuống sau, nên đứng phía nào cũng thấy
  const rach = [-.44, -.03, .36].map(x0 => { const P = []; for (let i = 0; i <= 8; i++) { const f = (24 + i * 15.5) * PI / 180, x = x0 - .15 + i * .0375, k = g(x); P.push([x, nen(x) + sin(f) * .45 * k, BZ + cos(f) * .335 * k]); } return P; }), ong = r => rach.map(P => day(P, P.map((_, i) => r * (i === 0 || i === 8 ? .55 : i === 1 || i === 7 ? .85 : 1)), { thang: 1 })), O1 = ong(.056), O2 = ong(.094), gan = (O, x, y, z) => { let d = 1e9; for (const o of O) d = min(d, o.d(x, y, z)); return d; };
  const hetBanh = (x, y, z) => x - .60; // phần nằm trong giấy thì bỏ
  m.khop('nap', 'lo', [0, 1.06, BZ - .34]); // nửa ổ bánh trên là cái nắp, bản lề ở mép sau
  m.mieng('lo', 'banh', [cat(duoi, hetBanh)], { k: 0, o: .036, non: .008, bong: .5 }); m.mieng('nap', 'banh', [cat(tren, hetBanh)], { k: 0, o: .036, non: .008, bong: .5 });
  const quanh = (O, t, k) => tuy((x, y, z) => { const d = tren.d(x, y, z); return smax(abs(d - t + .03) - .03, gan(O, x, y, z), k); }, [-.75, 1, BZ - .4], [.62, 1.54, BZ + .4]);
  m.mieng('nap', 'banhDam', [quanh(O2, .014, .012)], { o: .03, non: .002, bong: .45 }); m.mieng('nap', 'ruot', [quanh(O1, .034, .03)], { o: .028, non: .005, sang: .2 });
  // xà lách: một tấm lượn sóng thò ra quanh mép
  m.mieng('lo', 'xanh', [tuy((x, y, z) => { const k = g(x), w = abs(z - BZ), r = w / (.36 * max(k, .05)), song = .034 * sin(x * 21 + (z > BZ ? 0 : 1.7)) * min(1, r * r), e = w - .37 * k - .014 * sin(x * 21 + 1); return smax(e, abs(y - nen(x) + .045 - song + .03 * max(0, r - .8)) - .026, .02) * .75; }, [-.9, .87, BZ - .42], [.62, 1.2, BZ + .42])].map(p => cat(p, hetBanh)), { o: .032, non: 0, bong: .45, sang: .08 });
  // đồ chua: cà rốt, củ cải thái sợi, chĩa ra hai bên
  const soi = (x, s, n, dy = 0) => { const k = g(x), y = nen(x) - .045 + dy; return que([x - n * .5, y + .012, BZ + s * (.27 * k)], [x + n * .5, y - .02, BZ + s * (.355 * k + .055)], .03, .027); };
  m.mieng('lo', 'carot', [soi(-.52, 1, .08), soi(-.1, 1, -.08, .01), soi(.30, 1, .08), soi(-.44, -1, -.08), soi(-.02, -1, .08, .01), soi(.36, -1, -.07)], { k: 0, o: .028, non: 0, bong: .5, sang: .1 });
  m.mieng('lo', 'cucai', [soi(-.31, 1, -.08, .008), soi(.10, 1, .08), soi(.45, 1, -.06), soi(-.62, -1, .06), soi(-.23, -1, .08, .008), soi(.18, -1, -.08)], { k: 0, o: .028, non: 0, bong: .5, sang: .14 });
  // giấy báo gói một đầu, buộc thun đỏ
  const nghieng = (x, y, z) => x - .28 * (y - 1.12) * .6 - .02 * sin(z * 16) , G1 = goi(.026);
  m.mieng('lo', 'giay', [tuy((x, y, z) => smax(G1.d(x, y, z) - .02 * max(0, .62 - nghieng(x, y, z)) / .1, .53 - nghieng(x, y, z), .012), [.42, .74, BZ - .42], [1.03, 1.5, BZ + .42])], { o: .034, non: .011, bong: .15, sang: .16 });
  m.mieng('lo', 'thun', [tuy((x, y, z) => hypot((G1.d(x, y, z) - .009) * 1.1, max(abs(nghieng(x, y, z) - .705) - .022, 0)) - .023, [.55, .76, BZ - .38], [.88, 1.48, BZ + .38])], { o: .026, non: .002, bong: .55 });
  const mat = (x, f) => { const s = sin(f * PI / 180), c = cos(f * PI / 180), y0 = nen(x) + .03; let a = 0, b = .6; for (let i = 0; i < 22; i++) { const r = (a + b) / 2; if (G1.d(x, y0 + s * r, BZ + c * r) < .002) a = r; else b = r; } return [x, y0 + s * a, BZ + c * a]; };
  m.mieng('lo', 'chu', [[.765, .87, 14], [.785, .87, 50], [.80, .88, 88], [.785, .87, 126], [.765, .87, 164], [.545, .63, 10], [.575, .655, 46], [.60, .675, 88], [.575, .655, 130], [.545, .63, 168]].map(([a, b, f]) => day([mat(a, f), mat((a + b) / 2, f + 1), mat(b, f + 1)], .0155, { thang: 1 })), { k: 0, o: .02, non: 0, bong: .1, vet: 0 });

  // hơi nóng: ba con đất trắng uốn cong
  const H = (x, c, h, r, z, goc) => { const y = nen(x) + .45 * g(x) + .055, a = goc * PI / 180, u = cos(a), v = sin(a), q = t => c * .062 * sin(t * 2 * PI * .92 + .5); return day([0, .2, .4, .6, .8, 1].map(t => [x + q(t) * u, y + h * t, BZ + z + q(t) * v]), [r * .8, r, r, r, r * .92, r * .7], { n: 3 }); };
  m.mieng('lua', 'hoi', [H(-.30, 1, .27, .037, .03, 35), H(0, 1, .34, .042, -.03, 35), H(.30, 1, .27, .037, .03, 35)], { k: 0, o: .023, non: 0, sai: .0034, sang: .34, bong: .2, vet: 0 });
  await ra(m, { cao: 1.84, tam: [0, .56, 0], mieng: [0, .41, .48], tay: [-.74, 1.26, .3], beo: .82, lua: [0, 1.62, BZ], cua: [0, 1.0, .26] });
}

const chon = process.argv.slice(2), viec = { cualo1: cuaNung, cualo2: cuaBanhMi }; for (const k in viec) if (!chon.length || chon.includes(k)) await viec[k]();
