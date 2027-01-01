// ===== Miếng đất cho hiệu ứng trận đánh: mỗi hình một file luoi/do_*.js, src/hieu.js gọi ra hàng loạt =====
// Miếng trắng thì được nhuộm màu lúc chạy; miếng có màu sẵn thì giữ nguyên màu đất.
import { Mo, xuat, cau, que, hop, tien, vong, day, la, khoet, chi, vo, tuy } from '../tools/nan.mjs';
const { sin, cos, PI, hypot, abs, max } = Math, D = PI / 180;
const chay = process.argv.slice(2); // node models/do.mjs lua tre: chỉ nướng lại mấy cái đó
const bep = (p, kz) => tuy((x, y, z) => p.d(x, y, z / kz) * kz * 1.15, [p.lo[0], p.lo[1], p.lo[2] * kz], [p.hi[0], p.hi[1], p.hi[2] * kz], p.k); // ép dẹt theo Z
const doi = (p, [a, b, c]) => tuy((x, y, z) => p.d(x - a, y - b, z - c), [p.lo[0] + a, p.lo[1] + b, p.lo[2] + c], [p.hi[0] + a, p.hi[1] + b, p.hi[2] + c], p.k);
const lam = async (ten, o, f) => { if (chay.length && !chay.includes(ten)) return; const m = new Mo('do_' + ten, { nen: 0, ...o }); m.khop('goc', null, [0, 0, 0]); f(m); await xuat(m); };
const T = '#ffffff';

// ---- vụn nhỏ, bán kính cỡ .5 ----
await lam('vien', { o: .09, sai: .024, non: .05, bong: .45 }, m => m.mieng('goc', T, [cau([0, 0, 0], [.46, .4, .43]), cau([.2, .14, .1], .28)], { k: .2 }));
await lam('hat', { o: .08, sai: .02, non: .02, bong: .6 }, m => m.mieng('goc', T, [cau([-.12, 0, 0], [.36, .2, .2]), cau([.16, .03, 0], [.34, .18, .18])], { k: .1 }));
await lam('giot', { o: .08, sai: .018, non: .012, bong: 1 }, m => m.mieng('goc', T, [cau([0, -.14, 0], .33), que([0, 0, 0], [.03, .5, 0], .22, .02)], { k: .22 }));
await lam('la', { o: .045, sai: .009, non: .012, bong: .5 }, m => m.mieng('goc', T, [la([-.52, 0, 0], [.5, .04, 0], .2, .036, { cong: .1, lech: .15 }), khoet(day([[-.5, .06, 0], [0, .16, 0], [.34, .11, 0]], [.03, .028, .012]))], { k: .02 }));
await lam('manh', { o: .055, sai: .018, non: .014, bong: .15 }, m => { const V = [[-.46, -.3], [.1, -.44], [.5, -.02], [.18, .42], [-.36, .32]], lang = tuy((x, y, z) => { let d = -9; V.forEach(([a, b], i) => { const [c, e] = V[(i + 1) % 5], l = hypot(c - a, e - b); d = max(d, ((x - a) * (e - b) - (z - b) * (c - a)) / l); }); return d; }, [-.6, -.4, -.6], [.6, .4, .6]);
  m.mieng('goc', T, [chi(vo(cau([0, -.72, 0], .8), .065), lang)], { k: 0 }); });
await lam('com', { o: .055, sai: .02, non: .006, bong: .6, vet: 0 }, m => { const hd = nao => { const P = [], n = 17, R = .33; for (let i = 0; i < n; i++) { if ((i % 3 === 0) !== nao) continue; const y = 1 - (i + .5) / n * 2, r = Math.sqrt(1 - y * y), a = i * 2.4, c = [cos(a) * r, y, sin(a) * r], g = i * i * 1.3; const u = [-sin(a), 0, cos(a)], v = [-y * cos(a), r, -y * sin(a)], d = u.map((q, j) => (q * cos(g) + v[j] * sin(g)) * .11); P.push(que(c.map((q, j) => q * R - d[j]), c.map((q, j) => q * R + d[j]), .135, .11)); } return P; };
  m.mieng('goc', '#ffffff', [cau([0, 0, 0], .36), ...hd(false)], { k: .012 }); m.mieng('goc', '#fff1cc', hd(true), { k: 0 }); });
await lam('khoi', { o: .08, sai: .02, non: .02, bong: .08 }, m => m.mieng('goc', T, [cau([0, 0, 0], .3), cau([.24, .06, .05], .23), cau([-.24, .02, .08], .25), cau([.04, .24, 0], .24), cau([-.05, -.08, .24], .22), cau([.03, .02, -.24], .24), khoet(day([[-.1, -.02, .48], [.06, .12, .47], [.16, 0, .44], [.05, -.06, .48]], .035))], { k: .07 }));
// con đất vê dọc trục Y, dài 1, dày 1: kéo dài và làm mảnh tuỳ chỗ dùng
await lam('con', { o: .1, sai: .024, non: .02, bong: .5 }, m => m.mieng('goc', T, [tien([0, 0, 0], [[0, -.5], [.24, -.475], [.41, -.39], [.49, -.24], [.5, .24], [.41, .39], [.24, .475], [0, .5]], 0)], { k: 0 }));
// đồng xu lỗ vuông, nằm ngang
await lam('xu', { o: .045, sai: .015, non: .008, bong: .85 }, m => { m.mieng('goc', '#eba824', [tien([0, 0, 0], [[0, -.05], [.42, -.05], [.42, .05], [0, .05]], .02), khoet(hop([0, 0, 0], [.13, .3, .13], .02))], { k: .02 }); m.mieng('goc', '#ffd564', [vong([0, 0, 0], .43, .075), khoet(hop([0, 0, 0], [.2, .3, .2], .02))], { k: .02 }); });
// lưỡi lửa: ba miếng đất đỏ, cam, vàng dán chồng, gốc ở y=0
await lam('lua', { o: .05, sai: .012, non: .01, bong: .4 }, m => {
  const lo = (s, y0) => day([[0, y0 + .2 * s, 0], [.06 * s, y0 + .44 * s, 0], [-.07 * s, y0 + .72 * s, 0], [.1 * s, y0 + 1.06 * s, 0]], [.24 * s, .235 * s, .13 * s, .012]);
  m.mieng('goc', '#e2401c', [bep(lo(1, 0), .62), bep(day([[.16, .2, 0], [.28, .42, 0], [.25, .64, 0]], [.14, .1, .01]), .62), bep(day([[-.15, .16, 0], [-.3, .34, 0], [-.31, .52, 0]], [.14, .09, .01]), .62)], { k: .07, sang: .36 });
  m.mieng('goc', '#fb8f20', [bep(lo(.86, .03), .92)], { sang: .42, k: 0 });
  m.mieng('goc', '#ffe05c', [bep(lo(.58, .06), 1.55)], { sang: .5, k: 0 });
});
// vết quệt cong: lưỡi liềm đứng, mặt về +Z
await lam('vet', { o: .045, sai: .013, non: .008, bong: .5 }, m => { const cg = (R, a0, a1, w, kz) => { const P = [], r = []; for (let i = 0; i <= 10; i++) { const t = i / 10, a = (a0 + (a1 - a0) * t) * D; P.push([cos(a) * R - .5, sin(a) * R, 0]); r.push(.008 + w * Math.pow(sin(PI * Math.pow(t, .7)), 1.1)); } return bep(day(P, r, { n: 2 }), kz); };
  m.mieng('goc', '#bdbdbd', [cg(.8, -96, 96, .115, .55)], { k: 0 }); m.mieng('goc', T, [cg(.83, -66, 70, .062, 1.3)], { k: 0 }); });
// ngôi sao va chạm: đất ấn dẹt, cánh dài ngắn không đều, mặt về +Z
await lam('sao', { o: .04, sai: .008, non: .008, bong: .4 }, m => m.mieng('goc', T, [cau([0, 0, 0], [.2, .2, .1]), ...[.52, .36, .48, .33, .54, .38, .46, .35, .5].map((l, i) => { const a = (i * 40 + (i * 53 % 12) - 6) * D; return bep(que([cos(a) * .1, sin(a) * .1, 0], [cos(a) * l, sin(a) * l, 0], .085, .006), .6); })], { k: .03 }));
// tia sét gãy khúc cao 3.6, mũi nhọn chạm đất ở gốc; ba lớp cam, vàng, kem
await lam('set', { o: .06, sai: .012, non: .012, bong: .5 }, m => { const P = [[.46, 3.6], [-.3, 2.5], [.3, 2.36], [-.26, 1.36], [.24, 1.24], [0, 0]], lo = (r, kz, b = 0) => { const q = P.map(([x, y]) => [x, y, 0]); if (b) { q[0] = [.42, 3.5, 0]; q[5] = [.03, .16, 0]; } return bep(day(q, r, { thang: 1 }), kz); };
  m.mieng('goc', '#f09a16', [lo([.24, .215, .2, .175, .16, .05], .58)], { k: 0, sang: .3 }); m.mieng('goc', '#ffd23a', [lo([.185, .165, .15, .13, .115, .03], 1.0, 1)], { k: 0, sang: .5 }); m.mieng('goc', '#fff8dc', [lo([.1, .09, .08, .07, .06, .02], 2.5, 1)], { k: 0, sang: .6 }); });
// ---- miếng của từng chiêu ----
// bẹ măng: phiến nhọn khum, gân dọc, chóp xanh; quay quanh trục Y
await lam('be', { o: .04, sai: .011, non: .01, bong: .3 }, m => {
  m.mieng('goc', '#8f5c36', [la([-.78, 0, 0], [.6, .04, 0], .34, .05, { cong: .12, lech: .5 }), khoet(hop([-.86, 0, 0], [.26, .4, .5], .03))], { k: .03 });
  m.mieng('goc', '#f0d9a6', [day([[-.52, .14, .15], [-.1, .19, .11], [.24, .18, .04]], [.035, .034, .02], { n: 3 }), day([[-.52, .14, -.15], [-.1, .19, -.11], [.24, .18, -.04]], [.035, .034, .02], { n: 3 }), day([[-.55, .02, 0], [-.1, .06, 0], [.3, .05, 0]], [.04, .045, .02], { n: 3 })], { k: 0 });
  m.mieng('goc', '#7fc948', [la([.18, .1, 0], [.95, .22, 0], .14, .06, { cong: -.04 })], { k: .02 }); });
// cánh sen: gốc y=0, ngọn y=1, lòng cánh quay về -Z
await lam('sen', { o: .045, sai: .009, non: .01, bong: .55 }, m => { m.mieng('goc', '#d2d2d2', [la([0, 0, 0], [0, 1, -.04], .32, .05, { phap: [0, 0, 1], cong: .15, lech: -.1 })], { k: .02 }); m.mieng('goc', T, [la([0, .1, .045], [0, .84, .02], .17, .035, { phap: [0, 0, 1], cong: .15 })], { k: .02 }); });
await lam('gai', { o: .055, sai: .016, non: .014, bong: .5 }, m => { m.mieng('goc', T, [day([[0, 0, 0], [0, .28, .01], [.015, .62, .05]], [.2, .15, .03], { n: 3 })], { k: 0 }); m.mieng('goc', '#b98a56', [vong([0, .02, 0], .19, .07)], { k: 0 }); });
await lam('mam', { o: .035, sai: .009, non: .008, bong: .5 }, m => { m.mieng('goc', '#d5eb9c', [day([[0, -.04, 0], [.02, .12, 0], [0, .26, 0]], [.075, .055, .06])]); m.mieng('goc', '#7cc84a', [la([.0, .2, 0], [.4, .56, .05], .19, .045, { phap: [-.8, .8, .75], cong: .03, lech: -.25 }), la([0, .2, 0], [-.37, .5, .05], .18, .045, { phap: [.8, .8, .75], cong: .03, lech: -.25 })], { k: .03 }); });
// một đốt rễ tre: từ y=0 tới y=1
await lam('re', { o: .07, sai: .013, non: .02, bong: .3 }, m => { m.mieng('goc', '#d8ac6c', [que([0, .06, 0], [.02, .96, 0], .2, .185), cau([.17, .34, .06], [.12, .07, .07], { xoay: [0, 0, 35] })], { k: .1 }); m.mieng('goc', '#9b6636', [vong([0, .04, 0], .17, .085)], { k: 0 }); });
// cây tre cả lá, cao 2.4
await lam('tre', { o: .04, sai: .015, non: .008, bong: .5 }, m => {
  const Y = [0, .42, .84, 1.24, 1.62, 1.98, 2.3], X = y => .1 * sin(y * 1.15), S = [], N = [], L1 = [], L2 = [];
  for (let i = 0; i < 6; i++) S.push(que([X(Y[i]), Y[i], 0], [X(Y[i + 1]), Y[i + 1] - .02, 0], .115 - i * .009, .1 - i * .009, { k: .012 }));
  for (let i = 1; i < 6; i++) N.push(vong([X(Y[i]), Y[i] - .01, 0], .098 - i * .008, .036));
  const chum = (i, g, l, ds) => { const y = Y[i], x = X(y), a = g * D, r = .24, bx = x + cos(a) * r, bz = sin(a) * r; S.push(day([[x, y, 0], [x + cos(a) * .12, y + .06, sin(a) * .12], [bx, y + .1, bz]], .025, { n: 3 })); [[0, -.02, 1], [38, .14, .85], [-40, -.16, .8]].forEach(([dg, dy, k]) => { const b = a + dg * D; ds.push(la([bx, y + .1, bz], [bx + cos(b) * l * k * 1.12, y + .08 + dy, bz + sin(b) * l * k * 1.12], .1, .028, { cong: .06 })); }); };
  chum(3, 25, .44, L1); chum(4, 200, .46, L2); chum(5, 75, .42, L1); chum(5, 310, .4, L2); L1.push(la([X(2.24), 2.24, 0], [X(2.24) + .3, 2.62, .05], .085, .028, { cong: .05, phap: [-1, 1, 0] })); L2.push(la([X(2.24), 2.2, 0], [X(2.24) - .22, 2.56, -.05], .08, .028, { cong: .05, phap: [1, 1, 0] }));
  m.mieng('goc', '#86b84c', S, { k: .02 }); m.mieng('goc', '#d4e6a0', N, { k: 0 }); m.mieng('goc', '#4e9a3a', L1, { k: .015, o: .032 }); m.mieng('goc', '#74c04a', L2, { k: .015, o: .032 });
});
// trụ cổng làng: gạch xây từng hàng, cao 2
await lam('tru', { o: .04, sai: .008, non: .01, bong: .2, nen: 1 }, m => {
  const A = [], B = [], C = [cau([0, 1, 0], .001)]; const h = .2, n = 8; for (let i = 0; i < n; i++) { const y = .3 + i * h, w = .27 + (i * 37 % 5 - 2) * .006; const r = [hop([0, y, 0], [w, h * .42, w], .035)]; const kh = i % 2 ? [[.0, 1]] : [[-.13, 0], [.13, 0]]; for (const [d] of kh) for (const s of [-1, 1]) r.push(khoet(que([d, y - .12, s * .29], [d, y + .12, s * .29], .022)), khoet(que([s * .29, y - .12, d], [s * .29, y + .12, d], .022))); (i % 3 === 1 ? B : A).push(r); }
  m.mieng('goc', '#e6d3ab', [hop([0, 1, 0], [.245, .86, .245], .02)], { k: 0, o: .06 }); m.mieng('goc', '#b9502f', A, { k: .012 }); m.mieng('goc', '#d0713f', B, { k: .012 });
  m.mieng('goc', '#b7a78c', [hop([0, .1, 0], [.35, .11, .35], .05), hop([0, 1.93, 0], [.34, .07, .34], .04)], { k: 0, bong: .25 });
});
// mái cổng: xà, bảng trơn, mái ngói cong; đặt lên đầu trụ, đáy ở y=0, hai trụ cách nhau 2.3
await lam('mai', { o: .045, sai: .016, non: .01, bong: .3 }, m => {
  const W = 1.62, ng = [], ng2 = [], cong = x => .2 * Math.pow(abs(x) / W, 3), n = 13; for (let i = 0; i < n; i++) { const x = -W + .1 + i * (2 * W - .2) / (n - 1), c = cong(x), p = [[x * .97, .88 + c * .5, .02], [x, .65 + c * .7, .32], [x * 1.02, .47 + c * 1.1, .6]]; (i % 2 ? ng2 : ng).push(day(p, .09, { n: 2 }), day(p.map(([a, b, z]) => [a, b, -z]), .09, { n: 2 })); }
  const tam = []; for (let i = 0; i < 6; i++) { const x = i * .3, c = cong(x); tam.push(tuy((X, y, z) => { X = abs(abs(X) - x) - .17; const f = .817 * (y - c * .75) + .577 * abs(z); return max(X, f - .7, .58 - f, abs(z) - .58) * .9; }, [-x - .2, .3, -.6], [x + .2, 1.1, .6])); }
  m.mieng('goc', '#8e3c26', [...tam], { k: .02, o: .06 });
  m.mieng('goc', '#c9552f', ng, { k: 0 }); m.mieng('goc', '#dd7440', ng2, { k: 0 });
  m.mieng('goc', '#f0d9a6', [day([[-W - .12, 1.24, 0], [-W * .82, 1, 0], [-.6, .92, 0], [0, .91, 0], [.6, .92, 0], [W * .82, 1, 0], [W + .12, 1.24, 0]], [.05, .085, .09, .095, .09, .085, .05], { n: 3 })], { k: 0 });
  m.mieng('goc', '#8a5530', [hop([0, .16, 0], [1.5, .13, .2], .05), hop([0, .4, 0], [1.38, .1, .15], .04)], { k: 0, o: .06 }); m.mieng('goc', '#f3c14a', [hop([0, .3, 0], [.42, .17, .26], .05)], { k: 0, o: .06 }); m.mieng('goc', '#b5402a', [hop([0, .3, 0], [.33, .1, .29], .04)], { k: 0 });
});
// cánh cổng gỗ: bản lề ở x=0, rộng .98, cao 1.25; hai mặt như nhau
await lam('canh', { o: .04, sai: .009, non: .012, bong: .3 }, m => {
  const A = [], B = [], G = [], C = []; for (let i = 0; i < 4; i++) { const x = .13 + i * .24, h = [.6, .64, .61, .57][i]; (i % 2 ? A : B).push(hop([x, .06 + h, 0], [.112, h, .05], .035)); }
  for (const y of [.34, .92]) { G.push(hop([.49, y, 0], [.47, .07, .085], .03)); for (const x of [.13, .37, .61, .85]) for (const s of [-1, 1]) C.push(cau([x, y, s * .085], [.04, .04, .03])); }
  m.mieng('goc', '#a86a3a', A, { k: 0 }); m.mieng('goc', '#bd7d47', B, { k: 0 }); m.mieng('goc', '#74452a', G, { k: 0 }); m.mieng('goc', '#f0bd48', C, { k: 0, bong: .8, o: .03, sai: .012 });
});
// nấm độc mọc trên mình con dính Độc: thân cong, mũ tím úp, đốm xanh nõn. Gốc y=0, cao chừng 1
await lam('nam', { o: .05, sai: .012, non: .012, bong: .7 }, m => {
  m.mieng('goc', '#e9dcc2', [day([[0, -.06, 0], [.05, .2, 0], [.02, .52, 0]], [.15, .11, .1]), vong([.04, .3, 0], .1, .03)], { k: .04 });
  m.mieng('goc', '#8a2fc4', [tien([.02, .5, 0], [[0, -.02], [.3, -.07], [.44, -.02], [.4, .16], [.24, .32], [0, .39]], .03)], { k: .03 });
  m.mieng('goc', '#c6ff4e', [cau([.02, .87, .05], [.1, .05, .1]), cau([.27, .7, .2], .07), cau([-.24, .72, .2], .085), cau([.1, .68, .34], .06), cau([-.1, .74, -.26], .08), cau([.3, .68, -.14], .065)], { sang: .35, k: 0 });
});
// ---- vụn đất nhẹ: bay hàng trăm miếng một lúc nên mỗi miếng chỉ vài chục tam giác (HX dùng). Cạnh dài cỡ 1 ----
const nhe = { non: .012, vet: 0, sai: .03 };
await lam('v_dom', { ...nhe, o: .2, bong: .5 }, m => m.mieng('goc', T, [cau([0, 0, 0], [.48, .42, .45])], { k: 0 }));
await lam('v_vet', { ...nhe, o: .17, bong: .5 }, m => m.mieng('goc', T, [que([0, -.3, 0], [0, .42, 0], .2, .08)], { k: 0 }));
await lam('v_sao', { ...nhe, o: .13, sai: .02, bong: .5 }, m => m.mieng('goc', T, [0, 1, 2, 3, 4].map(i => { const a = i * 72 * D; return bep(que([0, 0, 0], [-sin(a) * .42, cos(a) * .42, 0], .2, .05), .6); }), { k: .08 }));
await lam('v_la', { ...nhe, o: .12, sai: .02, bong: .5 }, m => m.mieng('goc', T, [la([0, -.5, 0], [0, .5, 0], .2, .06, { phap: [0, 0, 1], cong: .1 })], { k: 0 }));
await lam('v_giay', { ...nhe, o: .11, sai: .015, bong: .25 }, m => m.mieng('goc', T, [hop([0, 0, 0], [.36, .48, .08], .03)], { k: 0 }));
await lam('v_may', { ...nhe, o: .19, sai: .035, bong: .1 }, m => m.mieng('goc', T, [cau([-.2, -.04, 0], .27), cau([.2, -.06, .03], .25), cau([.01, .13, 0], .29)], { k: .08 }));
await lam('v_not', { ...nhe, o: .08, sai: .02, bong: .5 }, m => m.mieng('goc', T, [cau([-.16, -.34, 0], [.19, .14, .12]), que([0, -.3, 0], [0, .42, 0], .055), que([0, .42, 0], [.26, .2, 0], .09, .04)], { k: .03 }));
await lam('v_vong', { ...nhe, o: .15, sai: .025, bong: .6 }, m => m.mieng('goc', T, [Object.assign(vong([0, 0, 0], .36, .11))], { k: 0 }));

// ---- mảnh văng riêng của từng con (v2.6): đánh ra thứ gì thì văng ra thứ đó ----
await lam('oc', { o: .09, sai: .02, non: .004, bong: .9 }, m => m.mieng('goc', T, [tuy((x, y, z) => { const r = max(abs(x) * .866 + abs(z) * .5, abs(z)); return max(r - .4, abs(y) - .17, .17 - hypot(x, z)); }, [-.5, -.2, -.5], [.5, .2, .5])], { k: 0 }));
await lam('giay', { o: .08, sai: .014, non: .0, bong: .15 }, m => { m.mieng('goc', T, [la([-.48, 0, 0], [.48, .1, 0], .36, .045, { cong: .18 })], { k: 0 }); });
await lam('ngoi', { o: .08, sai: .018, non: .008, bong: .4 }, m => { m.mieng('goc', T, [tuy((x, y, z) => max(abs(hypot(x, y + .3) - .46) - .06, -y - .08, abs(z) - .4 + .1 * abs(x)), [-.56, -.15, -.45], [.56, .3, .45])], { k: 0 }); });
await lam('bang', { o: .09, sai: .018, non: .006, bong: 1 }, m => m.mieng('goc', T, [hop([0, 0, 0], [.34, .3, .32], .05, { xoay: [12, 20, 8] }), hop([.2, .2, .08], [.17, .16, .18], .03, { xoay: [30, 10, 40] })], { k: .02 }));
await lam('rom', { o: .07, sai: .016, non: .004, bong: .35 }, m => m.mieng('goc', T, [day([[-.52, 0, 0], [0, .06, .03], [.5, -.02, 0]], [.05, .07, .04]), day([[-.44, .02, .12], [.05, .0, -.04], [.48, .1, -.14]], [.04, .06, .03]), day([[-.48, -.03, -.1], [0, .08, .05], [.42, .0, .16]], [.04, .05, .03])], { k: .02 }));
await lam('than', { o: .085, sai: .02, non: .02, bong: .25 }, m => { m.mieng('goc', '#3b2d30', [cau([0, 0, 0], [.42, .34, .38]), cau([.18, .14, .1], .25), cau([-.2, -.06, .14], .24)], { k: .05 }); m.mieng('goc', '#ff7a26', [cau([.06, .24, .2], [.17, .1, .13]), cau([-.24, .1, -.2], [.12, .12, .1]), cau([.3, -.08, -.12], [.11, .13, .13])], { k: 0, sang: .6 }); });
await lam('nan', { o: .07, sai: .015, non: .006, bong: .45 }, m => m.mieng('goc', T, [hop([0, 0, 0], [.5, .04, .1], .02, { xoay: [0, 0, 6] }), hop([.02, .05, 0], [.1, .04, .32], .02)], { k: 0 }));
await lam('kep', { o: .07, sai: .015, non: .004, bong: .4 }, m => m.mieng('goc', T, [hop([0, .09, 0], [.46, .06, .1], .03, { xoay: [0, 0, 5] }), hop([0, -.09, 0], [.46, .06, .1], .03, { xoay: [0, 0, -5] }), vong([.05, 0, 0], .13, .04, { xoay: [90, 0, 0] })], { k: 0 }));
await lam('bun', { o: .09, sai: .022, non: .03, bong: .85 }, m => m.mieng('goc', T, [cau([0, 0, 0], [.34, .28, .3]), cau([-.3, -.08, .05], .15), cau([.26, .12, -.1], .17), que([.1, .1, .1], [.34, .4, .2], .1, .03)], { k: .1 }));

// ---- vật nhỏ báo trạng thái (v2.6): nhìn hình là biết đang dính gì ----
await lam('chuz', { o: .07, sai: .014, non: .008, bong: .5 }, m => m.mieng('goc', T, [que([-.34, .38, 0], [.34, .38, 0], .11), que([.32, .36, 0], [-.32, -.36, 0], .1), que([-.34, -.38, 0], [.36, -.38, 0], .11)], { k: .03 }));
await lam('mui', { o: .07, sai: .014, non: .008, bong: .45 }, m => { m.mieng('goc', '#ffd24a', [que([-.32, .0, 0], [0, .42, 0], .1), que([.32, 0, 0], [0, .42, 0], .1)], { k: .04, sang: .2 }); m.mieng('goc', '#e2331e', [que([-.34, -.36, -.03], [0, .06, -.03], .12), que([.34, -.36, -.03], [0, .06, -.03], .12)], { k: .04, sang: .12 }); });
await lam('ocsen', { o: .055, sai: .012, non: .012, bong: .6 }, m => { m.mieng('goc', '#b98ad8', [cau([0, .3, -.06], [.2, .31, .31])], {}); m.mieng('goc', '#7a4aa8', [...[1, -1].map(s => vong([s * .17, .3, -.06], .16, .04, { xoay: [0, 0, 90] })), ...[1, -1].map(s => cau([s * .2, .3, -.06], .07))], { k: 0 }); m.mieng('goc', '#f0d8a8', [day([[0, .06, -.46], [0, .08, 0], [0, .1, .3], [0, .3, .46]], [.06, .12, .11, .1]), que([.05, .36, .46], [.1, .56, .52], .03), que([-.05, .36, .46], [-.1, .56, .52], .03)], { k: .05 }); m.mieng('goc', '#2a2030', [cau([.1, .58, .53], .05), cau([-.1, .58, .53], .05)], { k: 0 }); });
await lam('khoac', { o: .06, sai: .012, non: .008, bong: .8 }, m => { m.mieng('goc', '#8d99a6', [day([[-.2, .05, 0], [-.21, .34, 0], [0, .52, 0], [.21, .34, 0], [.2, .05, 0]], .065)], { k: 0 }); m.mieng('goc', '#e8a92c', [hop([0, -.18, 0], [.34, .28, .13], .07)], { k: 0 }); m.mieng('goc', '#4a2a1a', [cau([0, -.13, .13], [.08, .08, .03]), que([0, -.16, .13], [0, -.3, .13], .035)], { k: .02 }); });
await lam('mxich', { o: .07, sai: .014, non: .006, bong: .85 }, m => m.mieng('goc', '#98a4b0', [day([[-.28, .12, 0], [-.42, 0, 0], [-.28, -.12, 0], [.28, -.12, 0], [.42, 0, 0], [.28, .12, 0], [-.28, .12, 0]], .075)], { k: 0 }));
await lam('khiend', { o: .06, sai: .013, non: .01, bong: .75 }, m => { m.mieng('goc', '#e9a92a', [tuy((x, y, z) => max(hypot(x * (y > 0 ? 1 : 1 - y * .55), y * .92, z * .2) - .46, abs(z + .12 * (x * x + y * y)) - .07), [-.55, -.56, -.25], [.55, .56, .15])], { k: 0 }); m.mieng('goc', '#c9342a', [cau([0, .02, .07], [.22, .22, .05])], { k: 0 }); m.mieng('goc', '#fff0c0', [cau([0, .02, .11], [.09, .09, .05])], { k: 0 }); });
await lam('ot', { o: .05, sai: .011, non: .006, bong: 1 }, m => { m.mieng('goc', '#e0281c', [day([[0, .3, 0], [.04, .05, 0], [-.02, -.24, .03], [-.16, -.46, .06]], [.13, .15, .1, .02])], { k: 0 }); m.mieng('goc', '#4f9a34', [cau([0, .32, 0], [.14, .07, .14]), day([[0, .34, 0], [.03, .46, 0], [.12, .54, .02]], [.04, .035, .03])], { k: .03 }); });
await lam('xuong', { o: .055, sai: .012, non: .006, bong: .5 }, m => m.mieng('goc', '#fbf2de', [que([-.46, 0, 0], [.34, 0, 0], .045), ...[-.26, -.06, .14].flatMap((x, i) => [que([x, 0, 0], [x - .1, .24 - i * .02, 0], .035), que([x, 0, 0], [x - .1, -.24 + i * .02, 0], .035)]), que([-.46, 0, 0], [-.58, .16, 0], .045, .03), que([-.46, 0, 0], [-.58, -.16, 0], .045, .03), cau([.42, 0, 0], [.17, .14, .07])], { k: .03 }));
await lam('canhg', { o: .055, sai: .012, non: .008, bong: .5 }, m => { m.mieng('goc', '#36c9ae', [la([0, 0, 0], [.86, .46, 0], .17, .05, { cong: .1, phap: [0, 0, 1] }), la([.02, -.06, .02], [.74, .12, .02], .15, .045, { cong: .08, phap: [0, 0, 1] })], { k: .02 }); m.mieng('goc', '#dcfff6', [la([.02, -.12, .05], [.54, -.18, .05], .13, .045, { cong: .06, phap: [0, 0, 1] }), day([[.08, .08, .07], [.4, .28, .09], [.72, .42, .06]], .025)], { k: 0 }); });
await lam('bom', { o: .055, sai: .013, non: .014, bong: .5 }, m => { m.mieng('goc', '#3a2b30', [cau([0, 0, 0], [.4, .38, .4]), que([0, .32, 0], [0, .46, 0], .13)], { k: .03 }); m.mieng('goc', '#ff6a1e', [...[[.3, .1, .26], [-.28, -.1, .3], [.05, -.24, .32], [-.1, .2, .32], [.32, -.12, -.2], [-.34, .08, -.16]].map(p => cau(p, .09))], { k: 0, sang: .7 }); m.mieng('goc', '#d8b078', [day([[0, .44, 0], [.04, .6, .02], [.15, .7, .04]], .04)], { k: 0 }); });
