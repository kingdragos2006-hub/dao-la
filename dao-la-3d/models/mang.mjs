// Măng: một mụt măng khoác áo bẹ. Lõi tiện tròn, bẹ là những tấm đất dày dán chồng quanh lõi: bẹ dưới ôm ngoài bẹ trên, chóp bẹ chĩa lên như măng thật.
// Góc phi: 0 là trước mặt (+Z), 90 là bên trái nó (+X), 180 là sau lưng.
import { Mo, xuat, cau, que, hop, tien, day, la, tuy, khoet, guong, congQua, chi } from '../tools/nan.mjs';
const { hypot, abs, min, max, atan2, asin, sin, cos, sqrt, floor, PI } = Math, D = PI / 180, kep = (v, a, b) => v < a ? a : v > b ? b : v, em = (a, b, v) => { v = kep((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };

// ---- lõi: [bán kính, cao] ----
const VIEN = [[0, .155], [.12, .16], [.22, .185], [.3, .235], [.347, .3], [.378, .385], [.396, .48], [.4, .59], [.388, .72], [.362, .86], [.33, .99], [.297, 1.11], [.257, 1.24], [.2, 1.39], [.128, 1.53], [.057, 1.645], [.022, 1.69], [0, 1.7]];
const L0 = congQua(VIEN, 5).map(([r, y]) => [max(0, r), y]), khoiLoi = tien([0, 0, 0], L0, 0);
// tra bảng cho nhanh
const BO = .0125, NR = 90, NY = 200, Y0 = -.4, B = new Float32Array(NR * NY); for (let j = 0; j < NY; j++) for (let i = 0; i < NR; i++) B[i + j * NR] = khoiLoi.d(i * BO, Y0 + j * BO, 0);
const loi2 = (r, y) => { let u = r / BO, v = (y - Y0) / BO; u = kep(u, 0, NR - 1.001); v = kep(v, 0, NY - 1.001); const i = floor(u), j = floor(v), a = u - i, b = v - j, o = i + j * NR; return (B[o] * (1 - a) + B[o + 1] * a) * (1 - b) + (B[o + NR] * (1 - a) + B[o + NR + 1] * a) * b; };
const loi = (x, y, z) => loi2(hypot(x, z), y);
const bk = y => { for (let i = 3; i < L0.length - 1; i++) if (L0[i + 1][1] >= y) { const [a, b] = L0[i], [c, d] = L0[i + 1]; return a + (c - a) * kep((y - b) / (d - b || 1), 0, 1); } return 0; }, bkq = y => max(.16, bk(y));
// điểm trên vỏ cách lõi một đoạn e, và hướng mặt ở đó
function diem(phi, y, e = 0) { let r = bk(y) + e; for (let i = 0; i < 6; i++) r -= loi2(r, y) - e; return [sin(phi * D) * r, y, cos(phi * D) * r]; }
function huong([x, y, z]) { const h = .01, a = loi(x + h, y, z) - loi(x - h, y, z), b = loi(x, y + h, z) - loi(x, y - h, z), c = loi(x, y, z + h) - loi(x, y, z - h), l = hypot(a, b, c); return [a / l, b / l, c / l]; }
const xoayTheo = ([a, b, c]) => [-asin(b) / D, atan2(a, c) / D, 0];
// một tấm bẹ: vien = viền khép kín [[góc lệch so với phi, cao]...], ra: mặt ngoài cách lõi (số hoặc hàm (y, góc)), d: dày, sau: ăn sâu vào trong (mặc định bằng d), venh: mép nhấc lên, lo: lỗ khoét
function kcv(P, px, py) { let d = 1e9, s = 1; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const ax = P[i][0], ay = P[i][1], bx = P[j][0], by = P[j][1], ex = bx - ax, ey = by - ay, wx = px - ax, wy = py - ay, t = kep((wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9), 0, 1), qx = wx - ex * t, qy = wy - ey * t; d = min(d, qx * qx + qy * qy); const c1 = py >= ay, c2 = py < by, c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s; } return s * sqrt(d); }
function be(phi, vien, o) {
  const f = typeof o.ra === 'function' ? o.ra : () => o.ra, d = o.d || .036, sau = o.sau || d, bo = o.bo || (sau > .06 ? .024 : d * .48), venh = o.venh == null ? .01 : o.venh, sw = ([g, y]) => [g * D * bkq(y), y], P = vien.map(sw), H = o.lo && o.lo.map(sw);
  const F = (x, y, z) => { let g = atan2(x, z) / D - phi; g = ((g + 180) % 360 + 360) % 360 - 180; const s = g * D * bkq(y); let e = kcv(P, s, y); if (H) e = max(e, -kcv(H, s, y)); const n = loi(x, y, z) - f(y, g) - venh * em(-.09, 0, e), a = e + bo, b = max(n, -n - sau) + bo; return (min(max(a, b), 0) + hypot(max(a, 0), max(b, 0)) - bo) * .92; };
  const gs = vien.map(v => v[0]), ys = vien.map(v => v[1]), lo = [9, 9, 9], hi = [-9, -9, -9]; for (let g = min(...gs); ; g += 6) { g = min(g, max(...gs)); for (let y = min(...ys); ; y += .05) { y = min(y, max(...ys)); for (const e of [f(y, g) + venh, f(y, g) - sau]) { const q = diem(phi + g, y, max(e, -.12)); for (let i = 0; i < 3; i++) { lo[i] = min(lo[i], q[i]); hi[i] = max(hi[i], q[i]); } } if (y >= max(...ys)) break; } if (g >= max(...gs)) break; }
  return tuy(F, lo.map(v => v - .02), hi.map(v => v + .02));
}
// viền bẹ nhọn: rộng wT/wP độ về hai phía, từ y0 lên chóp y1, chóp lệch dc độ; p: chỗ bắt đầu thon, q: độ nhọn
function chop(wP, wT, y0, y1, o = {}) { const { p = 2.2, q = 1.15, dc = 0, n = 12, day = .82 } = o, A = [], C = []; for (let i = 0; i <= n; i++) { const t = i / n, w = (1 - t ** p) ** q * (day + (1 - day) * min(1, t * 3)), y = y0 + (y1 - y0) * t, g = dc * t * t; A.push([g + wT * w, y]); if (i < n) C.push([g - wP * w, y]); } return [...A, ...C.reverse()]; }
const doi = ds => [...ds, ...ds.slice().reverse().filter(([g]) => g > .01).map(([g, y]) => [-g, y])]; // nửa viền bên trái, tự soi sang phải
const muot = ds => congQua(ds.map(([a, b]) => [a, b, 0]), 4).map(([a, b]) => [a, b]);

const m = new Mo('mang', { mau: { la: '#9ac47a', la2: '#6b9a5a', be: '#d0ab7a', be2: '#a8845a', sang: '#e4c592', kem: '#fff5d8', den: '#2a1a22', trang: '#ffffff', mat: '#a4d47a', ma: '#ffcabb', gan: '#d3ab74', gan2: '#8a6640', gan3: '#bb925e' }, non: .005, sai: .0032 });
m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .2, 0]).khop('dau', 'than', [0, .46, 0]).khop('mat', 'dau', [0, .485, .42]).khop('nham', 'dau', [0, .485, .42]).khop('ngon', 'dau', [0, 1.1, 0]);
m.khop('beT', 'than', [.43, .2, -.08]).khop('beP', 'than', [-.43, .2, -.08]).khop('tayT', 'than', [.42, .45, .17]).khop('tayP', 'than', [-.42, .45, .17]).khop('chanT', 'goc', [.18, .15, .02]).khop('chanP', 'goc', [-.18, .15, .02]);

// ---- đầu: lõi kem có mặt, rồi các bẹ trên ----
const KH = muot([[0, .83], [7, .795], [22, .71], [38, .61], [47, .51], [49, .42], [44, .335], [32, .275], [16, .252], [0, .247]]), MAT = .062; // viền khuôn mặt
m.mieng('dau', 'kem', [tien([0, 0, 0], [...L0.filter(p => p[1] < 1.08), [0, 1.12]], 0), be(0, doi(muot([[0, .86], [20, .76], [44, .62], [56, .47], [51, .31], [30, .22], [0, .2]])), { ra: MAT, sau: .12, venh: -.03, bo: .03 })], { k: .03, o: .034, non: .003, sang: .17 });
// bẹ trên cùng ôm chóp xanh
m.mieng('dau', 'be', [be(180, chop(80, 80, .95, 1.27), { ra: .014, sau: .09 })], { o: .02 });
const co = s => { const o = [...muot([[-96, .82], [-88, 1.03], [-60, 1.17], [-28, 1.245], [0, 1.285]]), ...muot([[0, 1.285], [30, 1.245], [62, 1.185], [90, 1.12], [108, 1.02], [116, .82]])]; return s > 0 ? o.map(([g, y]) => [-g, y]) : o; }; // cổ áo: hai bẹ bắt chéo trước ngực áo
m.mieng('dau', 'be', [be(90, co(1), { ra: .032, sau: .09 })], { o: .02 });
m.mieng('dau', 'be', [be(-90, co(-1), { ra: .044, sau: .1 })], { o: .02 });
// lớp giữa: sau, phải (sáng), trái (nếp sẫm), trước
const vatTr = s => { const o = [...muot([[0, 1.11], [22, 1.0], [44, .82], [56, .66], [62, .4]]), ...muot([[-34, .4], [-36, .62], [-52, .84], [-24, 1.0], [0, 1.11]].map(v => v))].map(([g, y]) => [-g * 1, y]); return s > 0 ? o.map(([g, y]) => [-g, y]) : o; };
const giua = b => y => b - .012 * em(.75, 1.1, y);
m.mieng('dau', 'sang', [be(180, chop(78, 78, .45, 1.13), { ra: giua(.06), sau: .12 })], { o: .021, sai: .0036 });
m.mieng('dau', 'sang', [be(-85, vatTr(-1), { ra: giua(.066), sau: .12 })], { o: .021 });
m.mieng('dau', 'be2', [be(85, vatTr(1), { ra: giua(.066), sau: .12 })], { o: .021 });
m.mieng('dau', 'sang', [be(0, [...muot([[0, 1.105], [10, 1.055], [25, .98], [37, .85], [44, .72], [48, .645]]), ...muot([[48, .645], [24, .775], [0, .87], [-24, .775], [-46, .655], [-60, .53]]), ...muot([[-60, .53], [-53, .72], [-43, .88], [-28, .99], [-10, 1.055], [0, 1.105]])], { ra: giua(.082), sau: .1 })], { o: .02 });
// vành quanh mặt
m.mieng('dau', 'be', [be(0, doi([...muot([[0, .93], [10, .88], [28, .775], [46, .69], [62, .62], [76, .54], [86, .42]]), [84, .3], [76, .24], [50, .17], [0, .165]]), { ra: .1, sau: .11, lo: doi(KH), venh: .006 })], { o: .021, sai: .0036 });

// ---- mắt, miệng, má ----
const dat = (phi, y, e) => { const p = diem(phi, y, e); return [p, xoayTheo(huong(p))]; };
const MR = [.08, .1, .042], xm = (v, [a, b]) => { a *= D; b *= D; const y1 = v[1] * cos(a) - v[2] * sin(a), z1 = v[1] * sin(a) + v[2] * cos(a); return [v[0] * cos(b) + z1 * sin(b), y1, -v[0] * sin(b) + z1 * cos(b)]; };
for (const s of [1, -1]) { const [p, r] = dat(21.5 * s, .485, MAT - .004); r[0] *= .6;
  const tren = (u, v, rr, mau, o) => { const w = MR[2] * sqrt(1 - (u / MR[0]) ** 2 - (v / MR[1]) ** 2), n = [u / MR[0] ** 2, v / MR[1] ** 2, w / MR[2] ** 2], l = hypot(...n), q = xm([u, v, w], r), nw = xm(n.map(k => k / l), r); m.mieng('mat', mau, [cau(p.map((k, i) => k + q[i]), rr, { xoay: xoayTheo(nw) })], Object.assign({ k: 0, bong: .9, vet: 0, non: 0, o: .0095, sai: .0008 }, o)); };
  m.mieng('mat', 'den', [cau(p, MR, { xoay: r })], { k: 0, bong: .95, vet: 0, non: 0, o: .018, sai: .0014 }); tren(.004 * s, -.05, [.047, .032, .01], 'mat', { bong: .6, sai: .0013 }); tren(s > 0 ? -.03 : -.014, .038, [.029, .031, .013], 'trang', { sang: .25 });
  const [q, t] = dat(35 * s, .355, MAT - .003); m.mieng('dau', 'ma', [cau(q, [.066, .043, .019], { xoay: t })], { k: 0, o: .014, non: .001, sang: .12, sai: .0014 });
  const mi = [.088, .052, .05], gn = [-1.05, -.6, 0, .6, 1.05].map(k => { const u = k * .078, v = -.018 - .022 * (1 - k * k * .9), w = mi[2] * sqrt(max(0, 1 - (u / mi[0]) ** 2 - (v / mi[1]) ** 2)) + .003, q = xm([u, v, w], r); return p.map((c, i) => c + q[i]); }); // mi mắt khép: một cục kem nhỏ che kín mắt đã bóp dẹt, dán nét cong lên trên
  m.mieng('nham', 'kem', [cau(p, mi, { xoay: r })], { o: .02, non: .001, sang: .17 }); m.mieng('nham', 'den', [day(gn, [.01, .015, .017, .015, .01], { k: 0 })], { o: .013, vet: 0, non: 0, sai: .0014 }); }
m.mieng('dau', 'den', [day([-8.5, -5, 0, 5, 8.5].map((g, i) => diem(g, .36 - [0, .024, .034, .024, 0][i], MAT + .003)), .0135, { k: 0 })], { o: .012, vet: 0, non: 0, sai: .0014 });

// ---- chóp xanh và mầm ----
const T0 = L0.filter(p => p[1] > 1.1);
m.mieng('ngon', 'la', [tien([0, 0, 0], [[0, .98], [.16, 1.0], [.255, 1.06], ...T0], 0)], { o: .026 });
m.mieng('ngon', 'la2', [be(78, chop(46, 74, 1.17, 1.6, { p: 1.8, q: 1.1, dc: -30, day: 1 }), { ra: .015, sau: .06, venh: .004 })], { o: .02 });
m.mieng('ngon', 'la2', [day([[0, 1.63, 0], [-.004, 1.72, 0], [.012, 1.795, .004], [.062, 1.82, .01], [.098, 1.785, .014], [.083, 1.75, .014]], [.05, .029, .025, .023, .021, .019])], { o: .015, non: .002 });

// ---- thân: tô bẹ dưới, bẹ sau, hai vạt áo ----
m.mieng('than', 'be', [be(0, [...doi(muot([[0, .205], [30, .22], [50, .275], [64, .37], [77, .48], [95, .54], [130, .54], [179.5, .5]])).slice(0, 29), [179.5, .08], [-179.5, .08], ...doi(muot([[0, .205], [30, .22], [50, .275], [64, .37], [77, .48], [95, .54], [130, .54], [179.5, .5]])).slice(29)], { ra: .122, sau: .3, venh: .004, bo: .026 })], { o: .032, sai: .005, non: .004 });
m.mieng('than', 'sang', [be(180, chop(62, 62, .16, .87), { ra: y => .142 - .018 * em(.5, .87, y), sau: .045 })], { o: .024, sai: .004 });
const vatR = y => .156 - .05 * em(.42, .84, y);
for (const s of [1, -1]) m.mieng(s > 0 ? 'beT' : 'beP', s > 0 ? 'be' : 'sang', [be(100 * s, chop(s > 0 ? 25 : 45, s > 0 ? 45 : 25, .19, .82, { p: 2.6, day: .85 }), { ra: vatR, d: .05 })], { o: .021 });

// ---- tay lá, chân ----
const cat = p => chi(p, hop([.5, .4, .2], [.337, .3, .3], .01)); // xén vụn ở chót lá
const TAY = [cat(la([.36, .47, .16], [.84, .32, .25], .135, .036, { phap: [0, .25, 1], cong: .03, lech: .2 })), que([.36, .455, .15], [.5, .43, .19], .05, .04)], TAY2 = cat(la([.42, .425, .215], [.815, .32, .275], .062, .02, { phap: [0, .3, 1], cong: .03, lech: .2 }));
const CH = [cau([.2, .08, .16], [.135, .105, .2]), que([.19, .1, .05], [.17, .28, 0], .11, .11), khoet(hop([.18, -.2, .1], [.4, .2, .4], .012))];
for (const [t, c, f] of [['tayT', 'chanT', a => a], ['tayP', 'chanP', guong]]) { m.mieng(t, 'la', f(TAY), { o: .02 }); m.mieng(t, 'la2', [f(TAY2)], { o: .016 }); m.mieng(c, 'kem', f(CH), { o: .026, k: .05, sang: .08 }); }

// ---- thớ măng: con đất mảnh ép vào mặt bẹ (ra: mặt ngoài của bẹ đó) ----
const tho = (kh, mau, phi, y0, y1, ra, g = 0, r = .017) => m.mieng(kh, mau, [day([0, .33, .67, 1].map(t => { const y = y0 + (y1 - y0) * t; return diem(phi + g * t, y, (typeof ra === 'function' ? ra(y) : ra) - .006); }), [r * .75, r, r, r * .7], { k: 0 })], { o: .014, non: 0, vet: 0, sai: .0036 });
const g1 = giua(.082), g2 = giua(.066), g3 = giua(.06), saR = y => .142 - .018 * em(.5, .87, y);
tho('dau', 'gan', -36, .68, .93, g1, 7); tho('dau', 'gan', -20, .84, 1.0, g1, 6);
tho('dau', 'gan', -100, .74, .99, g2, 5); tho('dau', 'gan', -76, .74, .97, g2, 0); tho('dau', 'gan2', 62, .7, .97, g2, 6); tho('dau', 'gan2', 96, .76, .99, g2, -2);
tho('dau', 'gan', 172, .92, 1.05, g3, 2); tho('than', 'gan', 160, .4, .66, saR, 6); tho('than', 'gan', 180, .5, .76, saR); tho('than', 'gan', 200, .4, .66, saR, -6);
for (const [k, s] of [['beT', 1], ['beP', -1]]) { tho(k, s > 0 ? 'gan3' : 'gan', 94 * s, .33, .62, vatR, 2 * s); tho(k, s > 0 ? 'gan3' : 'gan', 118 * s, .3, .56, vatR, -6 * s); }

m.diem = { cao: 1.82, tam: [0, .74, 0], mieng: [0, .345, .46], tay: [.8, .33, .25], beo: .34 };
await xuat(m);
