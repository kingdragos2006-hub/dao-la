// Cua Lò: con cua đất đỏ cõng cái lò than bằng đất nung. Nặn theo hình vẽ cualo() trong goc/art.js.
// Đổi từ hình vẽ sang 3D: X = (x-100)*0.0105, Y = (181-y)*0.0105. Càng to là càng PHẢI của nó (-X).
import { Mo, xuat, cau, que, hop, tru, vong, tien, day, khoet, guong, tuy, chi } from '../tools/nan.mjs';
const { hypot, max, min, abs, sqrt, atan2, cos, sin, PI } = Math;
const m = new Mo('cualo', { non: .006, sai: .0042, mau: { do: '#db5c49', doDam: '#ab433b', bung: '#ffab6e', dat: '#edae7c', datDam: '#cc8c5c', datKhe: '#c07c52', toi: '#3b1716', than: '#ffae3e', lua: '#f0901c', lua2: '#fbc95a', lua3: '#fbd566', trang: '#fffaf0', den: '#2a1820', ma: '#f39488', muc: '#4a1a18', tro: '#b9aca2', cui: '#5a4240', hong: '#ff8a36' } });

// ---- khớp ----
const VAI = [.47, .54, .12], LO = [0, .78, -.07], LUA = [0, 1.27, -.07], MAT = [.2, .58, .392];
m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .3, 0]).khop('dau', 'than', [0, .46, .04]).khop('mat', 'dau', [0, MAT[1], MAT[2]]).khop('nham', 'dau', [0, MAT[1], MAT[2]]);
m.khop('lo', 'than', LO).khop('lua', 'lo', LUA);
const NAP = [.41, 1.325, -.07]; m.khop('nap', 'lo', NAP); // nắp lò: bản lề bên trái, lúc thường mở toang dựa sang bên; quay z +NAP_MO độ là đậy kín

m.khop('tayT', 'than', VAI).khop('tayP', 'than', [-VAI[0], VAI[1], VAI[2]]);
const KEP = { P: [-.625, 1.09, .2], T: [.612, .965, .2] };
m.khop('kepT', 'tayT', KEP.T).khop('kepP', 'tayP', KEP.P);
// chân: 1 trước, 2 giữa, 3 sau
const HONG = [[.46, .40, .21], [.50, .43, .0], [.43, .46, -.23]];
HONG.forEach((h, i) => m.khop('chanT' + (i + 1), 'goc', h)); HONG.forEach((h, i) => m.khop('chanP' + (i + 1), 'goc', [-h[0], h[1], h[2]]));

// ---- đồ nghề nhỏ ----
const smax = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return max(a, b) + h * h * k * .25; };
const TB = [0, .505, 0], RB = [.61, .335, .47]; // tâm và bán kính mình cua
const M1 = cau(TB, RB), M2 = cau([0, .435, .06], [.5, .215, .405]); // mai trên và bụng dưới phồng ra trước
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; };
const minh = tuy((x, y, z) => smin(M1.d(x, y, z), M2.d(x, y, z), .12), [-.65, .13, -.51], [.65, .87, .51]);
const matTruoc = (x, y, khoi = minh) => { let z = 1; for (let i = 0; i < 60; i++) { const d = khoi.d(x, y, z); if (d < 5e-4) break; z -= d * .8; } return z; }; // điểm trên mặt trước
const len = (x, y, them = 0) => [x, y, matTruoc(x, y) + them];
const phong = (p, r) => tuy((x, y, z) => p.d(x, y, z) - r, p.lo.map(v => v - r), p.hi.map(v => v + r), p.k);
// miếng tròn dán cong theo mặt nhãn cầu: n là hướng nhìn, r bán kính miếng, day độ nổi
const chom = (nc, tam, n, rx, ry, dy, k = .012) => { const l = hypot(...n); n = n.map(v => v / l); const s = [n[2], 0, -n[0]], ls = hypot(...s); s[0] /= ls; s[2] /= ls; const u = [n[1] * s[2] - n[2] * s[1], n[2] * s[0] - n[0] * s[2], n[0] * s[1] - n[1] * s[0]]; return tuy((x, y, z) => { const a = x - tam[0], b = y - tam[1], c = z - tam[2]; const t = a * n[0] + b * n[1] + c * n[2]; const p = a * s[0] + b * s[1] + c * s[2], q = a * u[0] + b * u[1] + c * u[2]; const e = (hypot(p / rx, q / ry) - 1) * min(rx, ry); return max(smax(nc.d(x, y, z) - dy, e, k), -t); }, nc.lo.map(v => v - dy), nc.hi.map(v => v + dy)); };
const ep = (p, cz, s) => ({ ...p, d: (x, y, z) => p.d(x, y, cz + (z - cz) / s) * min(1, s), lo: [p.lo[0], p.lo[1], cz + (p.lo[2] - cz) * s], hi: [p.hi[0], p.hi[1], cz + (p.hi[2] - cz) * s] }); // ép dẹt theo Z

// ---- mình ---- (khoảng mặt uốn mềm theo khớp dau để gật đầu được)
const MEM = { khop2: 'dau', tron: (x, y, z) => { const t = max(0, min(1, (z - .02) / .34)); return t * t * (3 - 2 * t); } };
const RM = [.142, .15, .084], XM = s => ({ xoay: [-5, s * 17, 0] }), cauMat = s => cau([s * MAT[0], MAT[1], MAT[2]], RM, XM(s));
m.mieng('than', 'do', [minh, vong([LO[0], .775, LO[2]], .285, .04, { k: .05 }), khoet(phong(cauMat(1), .006)), khoet(phong(cauMat(-1), .006))], { k: .06, non: .004, ...MEM });
const mep = (x, z) => .392 + .24 * x * x + (z < 0 ? z * .10 : 0); // mép yếm: giữa thấp, hai bên cao
m.mieng('than', 'bung', [tuy((x, y, z) => smax(minh.d(x, y, z) - .015, (y - mep(x, z)) * .94, .022), [-.64, .15, -.5], [.64, .52, .5])], { non: .003, ...MEM });
m.mieng('dau', 'ma', [1, -1].map(s => { const p = len(s * .36, .455); return cau(p, [.088, .058, .024], { xoay: [4, s * 38, 0] }); }), { k: 0, o: .017, non: .002 });
m.mieng('dau', 'muc', [day([[-.088, .455], [-.05, .42], [0, .408], [.05, .42], [.088, .455]].map(([x, y]) => len(x, y, .002)), [.013, .0155, .0165, .0155, .013])], { o: .0125, non: 0, vet: 0 });

// ---- mắt ----
m.mieng('mat', 'trang', [cauMat(1), cauMat(-1)], { k: 0, bong: .8, vet: 0, o: .02, non: 0, sai: .0022 });
const nhin = s => [s * .13, .09, 1]; // hướng nhìn: thẳng, hơi ngước lên
m.mieng('mat', 'den', [1, -1].map(s => chom(cauMat(s), [s * (MAT[0] - .004), MAT[1], MAT[2]], nhin(s), .08, .087, .008)), { k: 0, bong: 1, vet: 0, o: .014, non: 0, sai: .0008 });
m.mieng('mat', 'trang', [1, -1].map(s => chom(cauMat(s), [s * (MAT[0] - .004) - .03, MAT[1] + .038, MAT[2]], nhin(s), .028, .028, .015, .01)), { k: 0, bong: 1, vet: 0, o: .01, non: 0, sang: .25, sai: .0008 });
// mắt nhắm: mí đất đỏ phồng lên che nhãn cầu, thêm một nét cong
const mi = s => cau([s * MAT[0], MAT[1], MAT[2]], [.149, .155, .108], XM(s));
m.mieng('nham', 'do', [mi(1), mi(-1)], { k: 0, o: .024, non: .002 });
m.mieng('nham', 'muc', [1, -1].map(s => day([-1, -.5, 0, .5, 1].map(t => { const x = s * MAT[0] + t * .095, y = MAT[1] - .05 + t * t * .05; return [x, y, matTruoc(x, y, mi(s)) + .002]; }), [.012, .016, .017, .016, .012])), { k: 0, o: .0125, non: 0, vet: 0 });

// ---- lò đất ----
const [, LY, LZ] = LO, bk = y => .298 + (y - .74) * .24; // bán kính ngoài của lò theo độ cao
const cua = (them, z0, z1) => { const w = .108 + them, yb = .74 - them, yt = .915; return tuy((x, y, z) => { const e = y > yt ? hypot(x, (y - yt) * .92) - w : max(abs(x) - w, yb - y); return smax(e, max(z - z1, z0 - z), .01); }, [-w, yb, z0], [w, yt + w * 1.1, z1]); }; // miệng lò hình vòm
m.mieng('lo', 'dat', [tien([0, 0, LZ], [[0, .70], [bk(.70), .70], [bk(1.24), 1.24], [.30, 1.24], [.27, 1.10], [0, 1.10]], .012),
  tien([0, 0, LZ], [[.36, 1.225], [.468, 1.215], [.488, 1.31], [.35, 1.315]], .022, { k: .018 }), khoet(cua(0, .02, .5)), khoet(vong([0, .985, LZ], bk(.985) + .012, .012, { k: .012 }))], { k: .02, o: .03, non: .009 });
m.mieng('lo', 'datKhe', [vong([0, 1.115, LZ], bk(1.115) + .007, .018)], { non: .006, o: .018 });
m.mieng('lo', 'toi', [tuy((x, y, z) => max(cua(.02, .02, .5).d(x, y, z), hypot(x, z - LZ) - bk(y) + .05), [-.12, .72, .02], [.12, 1.06, .4])], { o: .022, non: 0, bong: .15 });
// vành miệng lò: con đất vê dán quanh vòm
const vom = []; for (let i = 0; i <= 10; i++) { const t = i / 10, a = PI * (t * 1.0); vom.push([-cos(a) * .118, .915 + sin(a) * .122]); } vom.unshift([-.122, .80]); vom.push([.122, .80]);
m.mieng('lo', 'datDam', [day(vom.map(([x, y]) => [x, y, LZ + sqrt(bk(y) ** 2 - x * x) + .002]), .021, { n: 2 })], { o: .016, non: .003 });
m.mieng('lo', 'than', [cau([-.035, .805, .2], [.056, .06, .048]), cau([.04, .80, .205], [.052, .05, .044]), que([.005, .83, .2], [.012, .91, .192], .046, .012)], { k: .03, o: .016, non: .004, sang: .29, vet: 0 });
// tro và than trong lòng lò
m.mieng('lo', 'tro', [cau([0, 1.215, LZ], [.335, .055, .335])], { o: .035, non: .012, bong: .05 });
const cuc = []; for (let i = 0; i < 9; i++) { const a = i * 2.4 + .5, r = i % 3 ? .235 : .15; cuc.push([cos(a) * r, 1.265 + (i % 2) * .012, LZ + sin(a) * r, .052 + (i * 37 % 5) * .005, i]); }
const vien = ([x, y, z, r, i]) => cau([x, y, z], [r * 1.15, r * .8, r], { xoay: [i * 40, i * 77, i * 23] });
m.mieng('lo', 'cui', cuc.filter((_, i) => i % 2).map(vien), { k: .01, o: .022, non: .006 });
m.mieng('lo', 'hong', cuc.filter((_, i) => !(i % 2)).map(vien), { k: .01, o: .022, non: .006, sang: .29 });

// ---- nắp lò ---- (nặn sẵn ở thế mở 112 độ)
{ const A = -112, a = A * PI / 180, R = (x, y) => [NAP[0] + x * cos(a) - y * sin(a), NAP[1] + x * sin(a) + y * cos(a)], P = (x, y, z = 0) => [...R(x, y), LZ + z], X = { xoay: [0, 0, A] };
  m.mieng('nap', 'dat', [tru(P(-.41, .03), .425, .034, .03, X), cau(P(-.41, .07), [.36, .085, .36], X)], { k: .04, o: .032, non: .009 }); m.mieng('nap', 'datKhe', [vong(P(-.41, .055), .405, .024, X), vong(P(-.41, .12), .2, .018, X)], { o: .022, non: .004 });
  m.mieng('nap', 'cui', [tru(P(-.41, -.02), .34, .03, .02, X)], { o: .03, non: .01, bong: .1 }); m.mieng('nap', 'datKhe', [vong(P(-.41, -.035), .36, .022, X)], { o: .024, non: .004 }); m.mieng('nap', 'datDam', [que(P(-.41, .14), P(-.41, .21), .055, .05), cau(P(-.41, .25), [.1, .07, .1], X), que(P(0, 0, -.11), P(0, 0, .11), .045)], { k: .03, o: .022, non: .004 }); }

// ---- lửa ----
const [, FY, FZ] = LUA;
const L_ = (p, r) => day(p.map(([x, y, z]) => [x, FY + y, FZ + z]), r, { n: 5 }); // lưỡi lửa: con đất vê nhọn đầu
m.mieng('lua', 'lua', [L_([[.02, 0, 0], [.035, .12, 0], [.075, .25, -.01], [.03, .39, -.01], [.03, .55, 0]], [.14, .165, .115, .05, .01]), L_([[-.09, .02, .0], [-.165, .11, .01], [-.175, .21, .01], [-.125, .32, .01]], [.09, .078, .045, .01]), L_([[.08, 0, -.07], [.15, .1, -.1], [.185, .2, -.1], [.165, .28, -.09]], [.08, .066, .036, .01])], { k: .035, o: .024, non: .004, sang: .62, vet: 0 });
m.mieng('lua', 'lua2', [L_([[.02, .02, .08], [.04, .11, .095], [.07, .22, .075], [.035, .37, .05]], [.1, .11, .07, .01]), L_([[-.1, .02, .05], [-.16, .1, .045], [-.15, .2, .035]], [.06, .056, .01]), L_([[.02, .0, -.1], [.06, .1, -.115], [.08, .28, -.07]], [.08, .085, .01])], { k: .02, o: .02, non: .002, sang: .7, vet: 0 });
m.mieng('lua', 'lua3', [L_([[.015, .0, .13], [.025, .08, .155], [.045, .21, .125]], [.07, .072, .01])], { k: .02, o: .02, non: .002, sang: .8, vet: 0 });

// ---- càng ----
const tay = (s, big) => { const S = s < 0 ? 'P' : 'T', K = KEP[S], z = .2, X = v => s * v; const R = big ? .078 : .062;
  const canh = big ? [[.40, .54, .10], [.56, .53, .15], [.70, .585, .19], [.765, .70, .2], [.765, .86, .2]] : [[.40, .54, .10], [.54, .53, .15], [.665, .57, .19], [.73, .66, .2], [.735, .80, .2]];
  m.mieng('tay' + S, 'doDam', [cau([X(.45), .54, .115], big ? .105 : .092), day(canh.map(([a, b, c]) => [X(a), b, c]), R)], { k: .05, o: .028 });
  if (big) {
    m.mieng('tay' + S, 'do', [ep(cau([X(.755), 1.03, z], [.235, .245, .235], { k: .1 }), z, .74), ep(day([[X(.84), 1.05, z], [X(.905), 1.22, z], [X(.875), 1.39, z], [X(.765), 1.545, z]], [.17, .13, .085, .016]), z, .82)], { k: .09, o: .03, non: .007 });
    m.mieng('kep' + S, 'do', [ep(day([[K[0], K[1], z], [X(.555), 1.2, z], [X(.535), 1.33, z], [X(.545), 1.455, z]], [.118, .102, .066, .015]), z, .86)], { k: .06, o: .026, non: .005 });
  } else {
    m.mieng('tay' + S, 'do', [ep(cau([X(.725), .925, z], [.175, .18, .175], { k: .08 }), z, .76), ep(day([[X(.79), .94, z], [X(.835), 1.06, z], [X(.815), 1.17, z], [X(.74), 1.275, z]], [.125, .095, .062, .013]), z, .84)], { k: .07, o: .026, non: .006 });
    m.mieng('kep' + S, 'do', [ep(day([[K[0], K[1], z], [X(.56), 1.04, z], [X(.555), 1.13, z], [X(.575), 1.205, z]], [.088, .076, .05, .012]), z, .88)], { k: .05, o: .022, non: .004 });
  } };
tay(-1, 1); tay(1, 0);

// ---- chân ----
const CH = [[[.40, .39, .19], [.565, .42, .27], [.655, .27, .33], [.65, .046, .335]], [[.44, .42, .0], [.68, .49, .0], [.79, .30, .02], [.79, .046, .03]], [[.38, .45, -.22], [.63, .54, -.31], [.745, .32, -.37], [.745, .046, -.37]]];
for (const [S, s] of [['T', 1], ['P', -1]]) CH.forEach((c, i) => m.mieng(`chan${S}${i + 1}`, 'doDam', [day(c.map(([x, y, z], j) => [s * (x + (i === 1 ? .004 * s : 0)), y + (j === 3 ? .005 : 0), z + .006 * s * (j > 1)]), [.07, .064, .057, .05])], { o: .026, non: .004 }));

// tối ở khe chỉ tính giữa các phần không rời nhau: càng giơ sát lò không được in vệt tối lên lò (vì càng còn đi chỗ khác), lửa sáng không làm tối than, mí mắt nhắm (đang giấu) không làm tối tròng mắt
let nay = null; const het = m.mieng_, nhom = p => { const t = m.xuong_[p.kh].ten; return /^(tay|kep)/.test(t) ? 'tay' : t === 'nap' ? 'nap' : t === 'lo' ? 'lo' : t === 'lua' ? 'lua' : t === 'nham' ? 'nham' : 'minh'; }, KY = { tay: ['lo', 'lua', 'nap'], lo: ['tay', 'lua', 'nap'], lua: ['tay', 'lo', 'nap'], nap: ['tay', 'lua', 'lo', 'minh', 'nham'], minh: ['lua', 'nham', 'nap'], nham: ['lua', 'nap'] }, chungGoc = m.chung;
const ds = Object.fromEntries(Object.entries(KY).map(([k, bo]) => [k, het.filter(p => !bo.includes(nhom(p)))]));
het.forEach(p => { const c = p.c; Object.defineProperty(p, 'c', { get() { nay = p; return c; } }); });
m.chung = function (x, y, z) { this.mieng_ = ds[nhom(nay)]; const d = chungGoc.call(this, x, y, z); this.mieng_ = het; return d; };

m.diem = { cao: 1.8, tam: [0, .52, 0], mieng: [0, .42, .49], tay: [-.68, 1.38, .22], beo: .8, lua: [0, 1.5, LZ], cua: [0, .88, .26] };
await xuat(m);
