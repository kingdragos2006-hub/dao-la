// Hai dáng tiến hoá của Măng: mang1 Tre Già (ống tre cụt, râu bạc, chống gậy) và mang2 Cây Nêu (ống tre mọc trên ụ đất, ngọn cong treo vòng khánh, lưng cắm cờ hội).
// Nặn theo hình vẽ mang() trong gamenow/art.js và art3.js. Chạy: node models/mang_tien.mjs [mang1 mang2]
// Khớp chung với dáng gốc: ngon = túm lá / ngọn cong, beT beP = hai mo nang khô ốp hai bên hông (vạt áo), tayT tayP. Riêng mang1: gay (gậy, con của tayT, trục ở nắm tay). Riêng mang2: treo (vòng khánh, con của ngon), co (cờ, con của than).
import { Mo, xuat, cau, que, hop, tien, vong, day, la as laTho, tuy, khoet, guong, congQua, chi } from '../tools/nan.mjs';
const { hypot, abs, min, max, atan2, asin, sin, cos, sqrt, round, PI } = Math, D = PI / 180, kep = (v, a, b) => v < a ? a : v > b ? b : v, em = (a, b, v) => { v = kep((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
const chay = process.argv.slice(2), can = k => !chay.length || chay.includes(k);
const nhat = h => '#' + [1, 3, 5].map(i => round(255 * (parseInt(h.slice(i, i + 2), 16) / 255) ** .72).toString(16).padStart(2, '0')).join(''); // màu hình vẽ nâng sáng cho hợp đèn của sân, như dáng gốc
const mau = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, nhat(v)]));

// ---- đồ nghề ----
const noi = V => y => { if (y <= V[0][1]) return V[0][0]; for (let i = 1; i < V.length; i++) if (V[i][1] >= y) { const [a, b] = V[i - 1], [c, d] = V[i]; return a + (c - a) * (y - b) / (d - b || 1); } return V[V.length - 1][0]; }; // bán kính ống theo độ cao
const tren = (R, phi, y, e = 0) => { const r = R(y) + e; return [sin(phi * D) * r, y, cos(phi * D) * r]; }; // điểm trên vỏ ống
const muot = ds => congQua(ds.map(([a, b]) => [a, b, 0]), 4).map(([a, b]) => [a, b]);
function kcv(P, px, py) { let d = 1e9, s = 1; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const ax = P[i][0], ay = P[i][1], bx = P[j][0], by = P[j][1], ex = bx - ax, ey = by - ay, wx = px - ax, wy = py - ay, t = kep((wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9), 0, 1), qx = wx - ex * t, qy = wy - ey * t; d = min(d, qx * qx + qy * qy); const c1 = py >= ay, c2 = py < by, c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s; } return s * sqrt(d); }
// tấm đất uốn quanh ống tre: P = viền [[dài theo cung, cao]...], ra: mặt ngoài cách vỏ ống (số hoặc hàm (y, s)), sau: ăn vào trong, venh: mép nhấc lên
function dan(R, phi, P, o = {}) {
  const f = typeof o.ra === 'function' ? o.ra : () => o.ra, sau = o.sau || .05, bo = o.bo || .02, venh = o.venh || 0, R0 = o.R0 || .42;
  const F = (x, y, z) => { let g = atan2(x, z) / D - phi; g = ((g + 180) % 360 + 360) % 360 - 180; const s = g * D * R0, e = kcv(P, s, y), n = hypot(x, z) - R(y) - f(y, s) - venh * em(-.09, 0, e), a = e + bo, b = max(n, -n - sau) + bo; return (min(max(a, b), 0) + hypot(max(a, 0), max(b, 0)) - bo) * .92; };
  const lo = [9, 9, 9], hi = [-9, -9, -9], ss = P.map(p => p[0]), ys = P.map(p => p[1]), s0 = min(...ss), s1 = max(...ss), y0 = min(...ys), y1 = max(...ys);
  for (let i = 0; i <= 12; i++) for (let j = 0; j <= 12; j++) { const s = s0 + (s1 - s0) * i / 12, y = y0 + (y1 - y0) * j / 12; for (const e of [f(y, s) + venh, f(y, s) - sau]) { const q = tren(R, phi + s / R0 / D, y, e); for (let k = 0; k < 3; k++) { lo[k] = min(lo[k], q[k]); hi[k] = max(hi[k], q[k]); } } }
  return tuy(F, lo.map(v => v - .03), hi.map(v => v + .03));
}
// viền mo nang: đáy rộng wP | wT, thon lên chóp y1, chóp lệch dc
function chop(wP, wT, y0, y1, o = {}) { const { p = 2.3, q = 1.1, dc = 0, n = 10, day = .84 } = o, A = [], C = []; for (let i = 0; i <= n; i++) { const t = i / n, w = (1 - t ** p) ** q * (day + (1 - day) * min(1, t * 3)), y = y0 + (y1 - y0) * t, g = dc * t * t; A.push([g + wT * w, y]); if (i < n) C.push([g - wP * w, y]); } return [...A, ...C.reverse()]; }
const truoc = (x, y, k, z0 = 1.2) => { let z = z0; for (let i = 0; i < 90; i++) { const d = k.d(x, y, z); if (d < 4e-4) break; z -= d * .8; } return z; }; // dò mặt trước của một khối
const gop = (ds, k) => ({ d: (x, y, z) => { let a = 1e9; for (const p of ds) { const b = p.d(x, y, z), h = max(k - abs(a - b), 0) / k; a = min(a, b) - h * h * k * .25; } return a; } });
const xm = (v, [a, b]) => { a *= D; b *= D; const y1 = v[1] * cos(a) - v[2] * sin(a), z1 = v[1] * sin(a) + v[2] * cos(a); return [v[0] * cos(b) + z1 * sin(b), y1, -v[0] * sin(b) + z1 * cos(b)]; }, xoayTheo = ([a, b, c]) => [-asin(b) / D, atan2(a, c) / D, 0], cong = (p, q) => p.map((v, i) => v + q[i]);
// một cục mắt bầu dục RM đặt ở p, xoay r: trả về hàm dán cục nhỏ lên mặt nó
const lenMat = (p, r, RM) => (u, v, nho, them = 0) => { const w = RM[2] * sqrt(max(.02, 1 - (u / RM[0]) ** 2 - (v / RM[1]) ** 2)) + them, n = [u / RM[0] ** 2, v / RM[1] ** 2, w / RM[2] ** 2], l = hypot(...n), at = cong(p, xm([u, v, w], r)); return nho ? cau(at, nho, { xoay: xoayTheo(xm(n.map(k => k / l), r)) }) : at; };
const thoDoc = (R, phi, y0, y1, ra, g = 0, r = .016) => day([0, .33, .67, 1].map(t => { const y = y0 + (y1 - y0) * t; return tren(R, phi + g * t, y, (typeof ra === 'function' ? ra(y) : ra) - .005); }), [r * .75, r, r, r * .7], { k: 0, n: 3 });
const la = (a, b, w, dy, o = {}) => { const p = laTho(a, b, w, dy, o), u = b.map((v, i) => v - a[i]), L = hypot(...u), t0 = L - dy * .55; return { ...p, d: (x, y, z) => { const t = ((x - a[0]) * u[0] + (y - a[1]) * u[1] + (z - a[2]) * u[2]) / L; return max(p.d(x, y, z), t - t0, -t - dy); } }; }; // lá có xén vụn ở hai đầu
const NHO = { non: 0, vet: 0, k: 0 }, RIENG = { khop2: 'dau', tron: () => 0 }, /* tròng mắt: tách nhóm để không bị khoét lỗ dưới con ngươi */ MO = { be: '#d0ab7a', be2: '#a8845a', sang: '#e4c592', gan: '#a87f50' }; // mo nang khô: đúng màu bẹ của dáng gốc

// ============ mang1: Tre Già ============
if (can('mang1')) {
  const m = new Mo('mang1', { non: .0036, sai: .0064, mau: { ...mau({ tre: '#a9bf55', tre2: '#6d8a34', dot: '#c9d478', vach: '#d3df8c', la: '#7fae4a', la2: '#4f7d33', rau: '#eef0c8', ranh: '#a9b276', kem: '#efd9a0', long: '#b8954f', gay: '#b58a4e', gay2: '#86602f' }), ...MO, den: '#2a1a22', trang: '#ffffff', mt: '#fffbe6' } });
  const VAI = [.37, .85, .06], TM = [.72, .72, .45];
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .2, 0]).khop('dau', 'than', [0, .97, 0]).khop('mat', 'dau', [0, 1.31, .38]).khop('nham', 'dau', [0, 1.31, .38]).khop('ngon', 'dau', [0, 1.6, 0]);
  m.khop('beT', 'than', [.43, .2, -.08]).khop('beP', 'than', [-.43, .2, -.08]).khop('tayT', 'than', VAI).khop('tayP', 'than', [-VAI[0], VAI[1], VAI[2]]).khop('chanT', 'goc', [.2, .16, .02]).khop('chanP', 'goc', [-.2, .16, .02]).khop('gay', 'tayT', TM);
  const VT = [[.33, .1], [.385, .15], [.412, .3], [.41, .5], [.4, .57], [.41, .66], [.415, .8], [.4, .97]], VD = [[.37, .97], [.392, 1.08], [.408, 1.25], [.412, 1.45], [.402, 1.7], [.4, 2.1]], RT = noi(VT), RD = noi(VD);
  // miệng ống cắt vát: cao về phía tay trái và phía sau để nhìn từ trước vẫn thấy lòng ống
  const nl = hypot(.21, 1, .24), N = [-.21 / nl, 1 / nl, .24 / nl], Y0 = 1.7, cat = (x, y, z) => N[0] * x + N[1] * (y - Y0) + N[2] * z, lat = (a, b, r, bo = .022) => tuy((x, y, z) => { const c = cat(x, y, z), p = max(c - b, a - c) + bo, q = hypot(x, z) - r + bo; return min(max(p, q), 0) + hypot(max(p, 0), max(q, 0)) - bo; }, [-r, 1.3, -r], [r, 2.05, r]);
  const nut = khoet(tuy((x, y, z) => { const t = kep((y - 1.36) / .5, 0, 1), c = sin(2.52), s = cos(2.52), u = x * s - z * c - .02 * sin(y * 16); return max(abs(u) - .004 - .036 * t, -(x * c + z * s) + .3, 1.36 - y); }, [0, 1.36, -.5], [.5, 2, 0], .012)); // vết nứt già sau gáy
  m.mieng('dau', 'tre', [chi(tien([0, 0, 0], [[0, .6], [.17, .635], [.3, .75], ...VD, [0, 2.1]], 0), tuy((x, y, z) => cat(x, y, z) + .08, [-.5, .5, -.5], [.5, 1.9, .5])), nut], { k: .02, o: .034 });
  m.mieng('dau', 'kem', [lat(-.105, .014, .42), khoet(lat(-.055, .3, .305)), nut], { k: .035, o: .03, sang: .1 });
  m.mieng('dau', 'long', [lat(-.16, -.044, .335, .01)], { o: .04, non: .008 });
  // thân dưới và hai mắt tre
  m.mieng('than', 'tre', [tien([0, 0, 0], [[0, .1], ...VT, [0, .97]], .004)], { o: .036 });
  m.mieng('than', 'dot', [tien([0, 0, 0], [[0, .915], [.4, .915], [.446, 1.01], [0, 1.0]], .018)], { o: .025, sai: .005 });
  m.mieng('than', 'dot', [tien([0, 0, 0], [[.3, .535], [.41, .535], [.434, .615], [.3, .62]], .016)], { o: .024, sai: .005 });
  // vạch sáng dọc ống
  for (const [k, R, phi, a, b] of [['dau', RD, -84, 1.1, 1.5], ['dau', RD, 118, 1.1, 1.6], ['than', RT, -30, .67, .84], ['than', RT, -30, .22, .48]]) m.mieng(k, 'vach', [thoDoc(R, phi, a, b, 0, 0, .024)], { o: .02, ...NHO, bong: .5 });

  // ---- mặt: mắt lim dim, lông mày bạc, râu ----
  const RM = [.112, .114, .072];
  for (const s of [1, -1]) {
    const p = tren(RD, 24.5 * s, 1.295, -.012), r = [0, 14 * s, 0], L = lenMat(p, r, RM), mi = (them, c) => { const q = cau(p, RM.map(v => v + them), { xoay: r }); const tr = cau(p, RM.map(v => v - .02), { xoay: r }); return { ...q, d: (x, y, z) => max(q.d(x, y, z), -tr.d(x, y, z), p[1] + c - .13 * s * (x - p[0]) - y) }; };
    m.mieng('mat', 'mt', [cau(p, RM, { xoay: r })], { ...NHO, o: .022, bong: .85, sai: .0018, sang: .55, ...RIENG });
    m.mieng('mat', 'den', [L(-.006 * s, -.022, [.048, .055, .013])], { ...NHO, o: .0105, bong: .95, sai: .0008 });
    m.mieng('mat', 'trang', [L(-.006 * s - .02, .0, [.019, .02, .012], .008)], { ...NHO, o: .0095, bong: .9, sang: .25, sai: .001 });
    m.mieng('mat', 'tre', [mi(.018, .034)], { ...NHO, o: .017, non: .001, sai: .0024 });
    const nep = (v, t) => [-1, -.5, 0, .5, 1].map(k => lenMat(p, r, RM.map(c => c + t))(k * .104, v - .0135 * k * s));
    m.mieng('mat', 'den', [day(nep(.034, .014), [.008, .012, .013, .012, .008], { n: 3 })], { ...NHO, o: .0125, sai: .0014 });
    m.mieng('nham', 'tre', [cau(p, RM.map(v => v + .021), { xoay: r })], { ...NHO, o: .022, non: .002 }); m.mieng('nham', 'den', [day([-1, -.5, 0, .5, 1].map(k => lenMat(p, r, RM.map(c => c + .018))(k * .09, -.03 - .022 * (1 - k * k))), [.01, .015, .017, .015, .01], { n: 3 })], { ...NHO, o: .0125, sai: .0014 });
    // lông mày: túm lá bạc rủ ra hai bên
    m.mieng('dau', 'rau', [la([.035 * s, 1.475, .43], [.5 * s, 1.36, .27], .082, .042, { phap: [.35 * s, .3, 1], cong: .05, lech: .1 }), la([.25 * s, 1.44, .36], [.54 * s, 1.27, .2], .05, .03, { phap: [.7 * s, .2, 1], cong: .03 })], { k: .02, o: .02, sang: .08 });
  }
  const ria = [1, -1].map(s => day([[.0, 1.13, .435], [.1 * s, 1.145, .44], [.22 * s, 1.105, .39], [.33 * s, 1.03, .31], [.375 * s, .985, .265]], [.05, .066, .056, .034, .014], { n: 3, k: .015 }));
  const loc = [[0, .135, .8], [-1, .115, .92], [1, .115, .92]].map(([s, r, k]) => day([[.085 * s, 1.07, .4], [.09 * s, .93, .435], [.052 * s, .79, .47], [.012 * s, .64 + .03 * abs(s), .5]], [r * .72, r * .68, r * .5, .02], { n: 3, k: .022 }));
  const rauMem = { khop2: 'than', tron: (x, y) => .75 * em(1.02, .7, y) };
  m.mieng('dau', 'rau', [...ria, ...loc], { o: .021, k: .022, sang: .08, ...rauMem });
  const kr = gop([...ria, ...loc], .022), tr = (x, y, e = 0) => [x, y, truoc(x, y, kr) + e];
  m.mieng('dau', 'ranh', [[-.058, .97, .8], [.058, .97, .8], [0, .97, .73]].map(([x, a, b]) => day([0, .5, 1].map(t => { const y = a + (b - a) * t; return tr(x * (1 - t * .4), y, -.004); }), [.009, .012, .008], { n: 3 })), { ...NHO, o: .013, sai: .0022, ...rauMem });
  m.mieng('dau', 'den', [day([-.06, -.032, 0, .032, .06].map((x, i) => tr(x, 1.095 - [0, .022, .03, .022, 0][i], .002)), .0125, { n: 3 })], { ...NHO, o: .012, sai: .0014 });

  // ---- lá quanh miệng ống ----
  const LA = [[[.33, 1.62, .02], [.76, 1.93, .06], .125, 'la', [0, -.3, 1]], [[.33, 1.54, .0], [.77, 1.5, .1], .11, 'la2', [0, .5, 1]]];
  for (const [a, b, w, c, n] of LA) { const l = la(a, b, w, .032, { phap: n, cong: .04, lech: .2 }); m.mieng('ngon', c, [l], { o: .024 }); m.mieng('ngon', c, [guong(l)], { o: .024 }); }
  // nhánh con mọc từ mắt tre sau lưng
  m.mieng('dau', 'tre2', [day([[-.12, 1.0, -.38], [-.15, 1.12, -.455], [-.13, 1.24, -.47]], [.045, .034, .026], { n: 3 })], { o: .022 });
  m.mieng('dau', 'la', [la([-.13, 1.2, -.465], [.0, 1.54, -.53], .095, .028, { phap: [.1, .2, -1], cong: .03, lech: .2 }), la([-.14, 1.13, -.46], [-.46, 1.28, -.5], .085, .028, { phap: [-.4, .1, -1], cong: .04, lech: .2 })], { o: .021, k: 0 }); m.mieng('dau', 'la2', [la([-.14, 1.19, -.46], [-.31, 1.52, -.47], .085, .028, { phap: [-.3, .1, -1], cong: .03, lech: .2 })], { o: .024 });

  // ---- tay, gậy, chân ----
  m.mieng('tayP', 'tre', [day([[-.3, .85, .05], [-.5, .845, .07], [-.655, .72, .11], [-.71, .47, .17]], [.085, .08, .075, .07], { n: 3 }), cau([-.715, .4, .185], .108)], { o: .026, k: .02 });
  m.mieng('tayP', 'dot', [que([-.603, .785, .092], [-.628, .757, .1], .09, .09)], { o: .022, k: 0 });
  m.mieng('tayT', 'tre', [day([[.3, .85, .05], [.5, .8, .1], [.65, .73, .24], TM], [.085, .08, .075, .07], { n: 3 }), cau(TM, .112)], { o: .026, k: .02 });
  m.mieng('tayT', 'dot', [que([.565, .77, .145], [.59, .757, .17], .09, .09)], { o: .022, k: 0 });
  const [gx, , gz] = TM, G = y => [gx + (y - TM[1]) * .2 + .016 * sin(y * 5), y, gz + .012 * cos(y * 6)];
  m.mieng('gay', 'gay', [day([.05, .3, .55, .8, 1.03].map(G), [.05, .046, .046, .046, .05], { n: 3 })], { o: .022, sai: .0048 });
  m.mieng('gay', 'gay2', [.24, .55, .94].map(y => { const p = G(y); return tien([p[0], y, p[2]], [[0, -.014], [.052, -.014], [.052, .014], [0, .014]], .008); }), { o: .017, k: 0, non: .002 });
  m.mieng('gay', 'la', [la([gx + .06, .99, gz], [gx + .3, 1.24, gz + .02], .1, .03, { phap: [0, -.2, 1], cong: .03, lech: .15 })], { o: .02 }); m.mieng('gay', 'la2', [la([gx + .06, .98, gz + .02], [gx + .02, 1.29, gz + .05], .092, .03, { phap: [.2, -.2, 1], cong: .03, lech: .15 })], { o: .02 });
  const CH = [cau([.215, .085, .11], [.15, .115, .235]), que([.2, .12, .02], [.18, .3, 0], .12, .11), khoet(hop([.2, -.2, .1], [.4, .2, .5], .012))];
  m.mieng('chanT', 'tre2', CH, { o: .028, k: .06 }); m.mieng('chanP', 'tre2', guong(CH), { o: .028, k: .06 });

  // ---- áo mo nang: tấm lưng dán vào thân, hai vạt hông mở được ----
  const lung = y => .062 - .012 * em(.5, .95, y), vat = y => .078 - .02 * em(.45, .85, y);
  m.mieng('than', 'sang', [dan(RT, 180, chop(.33, .33, .13, .9), { ra: lung, sau: .06, venh: .012 })], { o: .026 });
  for (const s of [1, -1]) { const k = s > 0 ? 'beT' : 'beP'; m.mieng(k, s > 0 ? 'be' : 'be2', [dan(RT, 112 * s, chop(s > 0 ? .26 : .3, s > 0 ? .3 : .26, .15, .8, { dc: .05 * s }), { ra: vat, sau: .055, venh: .014 })], { o: .025 }); for (const g of [-14, 12]) m.mieng(k, 'gan', [thoDoc(RT, 112 * s + g, .3, .56, vat, 5 * s)], { ...NHO, o: .015, sai: .005 }); }
  for (const g of [-18, 0, 18]) m.mieng('than', 'gan', [thoDoc(RT, 180 + g, .32, g ? .58 : .72, lung, -g * .2)], { ...NHO, o: .015, sai: .005 });
  m.diem = { cao: 1.9, tam: [0, .92, 0], mieng: [0, 1.06, .5], tay: [TM[0], TM[1], TM[2] + .1], beo: .42 };
  await xuat(m);
}

// ============ mang2: Cây Nêu ============
if (can('mang2')) {
  const m = new Mo('mang2', { non: .0042, sai: .0058, mau: { ...mau({ tre: '#92c04f', tre2: '#4f7f2e', vach: '#c3e08c', long: '#a9cf66', do: '#d5402b', do2: '#a52a20', vang: '#f0b42e', xanh: '#4a8f7e', can: '#c99a55', dat: '#b87a48', dat2: '#8f5a34', banh: '#4d9a45', lat: '#f3e2b8', mt: '#4f9a3a' }), ...MO, den: '#2a1a22', trang: '#ffffff', ma: '#f0a088', day: '#5a4238', mieng: '#33491c', luoi: '#e8705a' } });
  const VAI = [.36, .68, .08], CO = [.27, .6, -.345], NG = [-.75, 1.74, .06];
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .2, 0]).khop('dau', 'than', [0, .84, 0]).khop('mat', 'dau', [0, 1.12, .37]).khop('nham', 'dau', [0, 1.12, .37]).khop('ngon', 'dau', [0, 1.36, 0]);
  m.khop('beT', 'than', [.43, .2, -.08]).khop('beP', 'than', [-.43, .2, -.08]).khop('tayT', 'than', VAI).khop('tayP', 'than', [-VAI[0], VAI[1], VAI[2]]).khop('chanT', 'goc', [.2, .1, .02]).khop('chanP', 'goc', [-.2, .1, .02]).khop('treo', 'ngon', NG).khop('co', 'than', CO);
  const VT = [[.36, .1], [.375, .3], [.38, .5], [.372, .84]], VD = [[.355, .84], [.372, .92], [.382, 1.1], [.378, 1.3], [.366, 1.385]], RT = noi(VT), RD = noi(VD);
  // ụ đất, mấy hòn sỏi, chồi cỏ
  m.mieng('goc', 'dat', [tien([0, 0, 0], [[0, 0], [.47, 0], [.525, .05], [.49, .13], [.4, .19], [0, .22]], .012), cau([.3, .08, .3], [.2, .11, .17]), cau([-.36, .07, -.2], [.18, .12, .2]), khoet(hop([0, -.2, 0], [.8, .2, .8], .01))], { k: .08, o: .038, non: .014 });
  m.mieng('goc', 'dat2', [cau([-.36, .15, .3], [.07, .05, .06]), cau([-.27, .15, .37], [.045, .035, .04]), cau([.44, .13, -.2], [.075, .055, .06])], { k: 0, o: .02 });
  m.mieng('goc', 'tre', [la([.36, .13, .32], [.42, .33, .38], .035, .018, { phap: [1, 0, 1] }), la([.37, .13, .31], [.53, .24, .33], .033, .018, { phap: [0, 1, .4] }), la([-.2, .13, -.42], [-.22, .33, -.5], .036, .018, { phap: [0, .3, 1] })], { k: 0, o: .015 });
  // ống tre
  m.mieng('than', 'tre', [tien([0, 0, 0], [[0, .1], ...VT, [0, .84]], .004)], { o: .036 });
  m.mieng('dau', 'tre', [tien([0, 0, 0], [[0, .5], [.17, .53], [.29, .64], ...VD, [.355, 1.4], [0, 1.4]], .012), khoet(tien([0, 0, 0], [[0, 1.36], [.285, 1.36], [.3, 1.6], [0, 1.6]], .01))], { k: .03, o: .034 });
  m.mieng('dau', 'long', [tien([0, 0, 0], [[0, 1.3], [.31, 1.3], [.3, 1.366], [.12, 1.385], [0, 1.385]], .004)], { o: .034 });
  for (const [a, b] of [[.79, .885], [.355, .45]]) m.mieng('than', 'tre2', [tien([0, 0, 0], [[.27, a], [.395, a], [.412, b], [.27, b]], .02)], { o: .025, sai: .005 });
  for (const [k, R, phi, a, b] of [['dau', RD, -52, .95, 1.31], ['dau', RD, 150, .95, 1.31], ['than', RT, -34, .5, .54]].slice(0, 2)) m.mieng(k, 'vach', [thoDoc(R, phi, a, b, 0, 0, .026)], { o: .02, ...NHO, bong: .5 });

  // ---- mặt ----
  const RM = [.092, .108, .044];
  for (const s of [1, -1]) {
    const p = tren(RD, 24.5 * s, 1.125, -.006), r = [0, 16 * s, 0], L = lenMat(p, r, RM), dm = (u, v, nho, mau, o) => m.mieng('mat', mau, [L(u, v, nho)], { ...NHO, o: .0105, bong: .9, sai: .001, ...o });
    m.mieng('mat', 'den', [cau(p, RM, { xoay: r })], { ...NHO, o: .019, bong: .95, sai: .0015, ...RIENG }); dm(.003 * s, -.052, [.053, .036, .011], 'mt', { bong: .6 }); dm(s > 0 ? -.034 : -.018, .042, [.033, .035, .014], 'trang', { sang: .25 });
    m.mieng('nham', 'tre', [cau(p, RM.map(v => v + .012), { xoay: r })], { ...NHO, o: .022, non: .002 }); const L2 = lenMat(p, r, RM.map(v => v + .012)); m.mieng('nham', 'den', [day([-1, -.5, 0, .5, 1].map(k => L2(k * .085, -.022 - .024 * (1 - k * k))), [.01, .015, .017, .015, .01], { n: 3 })], { ...NHO, o: .0125, sai: .0014 });
    const q = tren(RD, 44 * s, 1.0, -.002); m.mieng('dau', 'ma', [cau(q, [.075, .048, .019], { xoay: [0, 44 * s, 0] })], { ...NHO, o: .016, sang: .1, sai: .0016 });
  }
  m.mieng('dau', 'mieng', [dan(RD, 0, [[-.1, 1.034], [0, 1.026], [.1, 1.034], [.09, .99], [.064, .952], [.03, .932], [-.03, .932], [-.064, .952], [-.09, .99]], { ra: .012, sau: .04, bo: .008 })], { ...NHO, o: .013, sai: .0016 });
  m.mieng('dau', 'luoi', [cau(tren(RD, 0, .955, .007), [.042, .018, .012])], { ...NHO, o: .011, sai: .0014 });

  // ---- dải lụa đỏ: quấn ngang, thắt nút trước, nơ sau lưng ----
  m.mieng('than', 'do', [tien([0, 0, 0], [[.27, .575], [.392, .575], [.402, .655], [.392, .735], [.27, .735]], .02), khoet(vong([0, .64, 0], .425, .012, { k: .012 }))], { o: .026, k: .02, sai: .005 });
  const ruy = (phi, P, ra) => dan(RT, phi, P, { ra, sau: .03, bo: .012, venh: .006 });
  m.mieng('than', 'do', [ruy(0, [[-.075, .62], [-.17, .245], [-.045, .325], [.045, .225], [.075, .62]], y => .062 + .02 * em(.5, .28, y)), cau([0, .655, .425], [.085, .08, .05])], { o: .02, k: .015 });
  m.mieng('than', 'do2', [ruy(180, [[-.02, .63], [-.24, .33], [-.1, .34], [-.045, .26], [.05, .63]], y => .065 + .03 * em(.55, .3, y)), ruy(180, [[.02, .63], [.2, .26], [.105, .3], [.03, .22], [-.05, .63]], y => .06 + .03 * em(.55, .3, y))], { o: .021, k: 0 });
  m.mieng('than', 'do', [...[1, -1].map(s => la([.02 * s, .655, -.44], [.29 * s, .74, -.44], .095, .055, { phap: [.25 * s, 0, -1], cong: .05, lech: -.25 })), cau([0, .655, -.455], [.07, .068, .055])], { o: .022, k: .012 });

  // ---- tay lá ----
  const cn = [day([[.28, .69, .05], [.44, .68, .1], [.56, .61, .14], [.62, .5, .17]], [.055, .05, .044, .038], { n: 3 })], lt = la([.575, .56, .15], [.86, .3, .24], .125, .034, { phap: [.1, .35, 1], cong: .03, lech: .2 });
  for (const [t, f] of [['tayT', a => a], ['tayP', guong]]) { m.mieng(t, 'tre2', f(cn), { o: .021, k: .02 }); m.mieng(t, 'tre', [f(lt)], { o: .021 }); m.mieng(t, 'tre2', [f(la([.64, .49, .2], [.82, .33, .255], .05, .018, { phap: [.1, .35, 1], cong: .02, lech: .15 }))], { o: .016 }); }

  // ---- ngọn tre cong và vòng khánh ----
  const NGON = [[0, 1.3, 0], [-.045, 1.5, -.01], [-.15, 1.68, 0], [-.33, 1.82, .02], [-.54, 1.85, .04], [-.7, 1.78, .055], NG], RG = [.08, .072, .064, .057, .051, .046, .042];
  m.mieng('ngon', 'tre', [day(NGON, RG, { n: 4 })], { o: .026, sai: .0048 });
  m.mieng('ngon', 'tre2', [[1, .0], [3, .0], [4, .5]].map(([i, t]) => { const p = NGON[i], q = NGON[i + 1], a = p.map((v, j) => v + (q[j] - v) * t), l = hypot(...q.map((v, j) => v - p[j])), u = q.map((v, j) => (v - p[j]) / l * .012); return que(a.map((v, j) => v - u[j]), a.map((v, j) => v + u[j]), RG[i] + .012); }), { o: .02, k: 0 });
  m.mieng('ngon', 'tre2', [la([-.1, 1.62, 0], [.27, 1.69, -.06], .085, .028, { phap: [0, -.3, 1], cong: .03, lech: .2 }), la([-.23, 1.77, -.01], [-.03, 1.97, -.16], .085, .028, { phap: [.4, 0, 1], cong: .03, lech: .2 })], { o: .02, k: 0 });
  m.mieng('ngon', 'tre', [la([-.42, 1.84, .03], [-.46, 1.98, .24], .07, .026, { phap: [1, .2, .2], cong: .02, lech: .15 }), la([-.45, 1.84, .02], [-.62, 1.95, -.2], .075, .026, { phap: [.6, 1, 0], cong: .03, lech: .15 })], { o: .02, k: 0 });
  const [vx, , vz] = NG, VY = 1.545, vr = .165, CH = [[-.155, .06], [.135, .1], [-.02, -.165]]; // chỗ treo trên vòng: chuông, bánh chưng, cá
  m.mieng('treo', 'vang', [vong([vx, VY, vz], vr, .033)], { o: .02, sai: .0024, bong: .6 });
  m.mieng('treo', 'day', [que([vx, 1.75, vz], [vx, 1.66, vz], .014), ...[[-1, 0], [.5, .87], [.5, -.87]].map(([a, b]) => que([vx, 1.67, vz], [vx + a * vr, VY + .01, vz + b * vr], .012)), ...CH.map(([a, b], i) => que([vx + a, VY, vz + b], [vx + a, [1.38, 1.38, 1.28][i], vz + b], .013))], { ...NHO, o: .0145, sai: .005 });
  const at = i => [vx + CH[i][0], vz + CH[i][1]];
  { const [x, z] = at(0); m.mieng('treo', 'vang', [tien([x, 0, z], [[0, 1.4], [.035, 1.39], [.055, 1.33], [.085, 1.24], [0, 1.24]], .012)], { o: .019, bong: .6 }); }
  { const [x, z] = at(1); m.mieng('treo', 'banh', [hop([x, 1.315, z], [.08, .08, .05], .022, { xoay: [0, 25, 0] })], { o: .02 }); m.mieng('treo', 'lat', [hop([x, 1.315, z], [.0855, .017, .0555], .012, { xoay: [0, 25, 0] }), hop([x, 1.315, z], [.017, .0855, .0555], .012, { xoay: [0, 25, 0] })], { ...NHO, o: .015 }); }
  { const [x, z] = at(2); m.mieng('treo', 'do', [la([x - .125, 1.22, z], [x + .125, 1.22, z], .08, .034, { phap: [0, 0, 1] }), la([x + .09, 1.22, z], [x + .2, 1.29, z], .04, .022, { phap: [0, 0, 1] }), la([x + .09, 1.22, z], [x + .2, 1.15, z], .04, .022, { phap: [0, 0, 1] })], { o: .017, k: .012 }); }

  // ---- cờ hội năm màu sau lưng ----
  const [cx, , cz] = CO, FA = 24 * D, u = (x, z) => (x - cx) * cos(FA) - (z - cz) * sin(FA), v = (x, z) => (x - cx) * sin(FA) + (z - cz) * cos(FA), song = s => .035 * sin(s * 8.5);
  const la5 = (P, dy, bo) => { const F = (x, y, z) => { const s = u(x, z), e = kcv(P, s, y), n = abs(v(x, z) - song(s)) - dy, a = e + bo, b = n + bo; return (min(max(a, b), 0) + hypot(max(a, 0), max(b, 0)) - bo) * .9; }, s0 = min(...P.map(p => p[0])), s1 = max(...P.map(p => p[0])), y0 = min(...P.map(p => p[1])), y1 = max(...P.map(p => p[1])); return tuy(F, [cx + s0 * cos(FA) - .06, y0 - .01, cz - s1 * sin(FA) - .07], [cx + s1 * cos(FA) + .06, y1 + .01, cz - s0 * sin(FA) + .07]); };
  const X0 = .02, X1 = .56, F0 = .95, F1 = 1.53, n = 4, rg = []; // viền răng cưa: trên, phải, dưới
  for (let i = 0; i < n; i++) { const w = (X1 - X0) / n; rg.push([X0 + w * i, F1], [X0 + w * (i + .5), F1 + .075]); } rg.push([X1, F1]); for (let i = 0; i < n; i++) { const h = (F1 - F0) / n; rg.push([X1 + .075, F1 - h * (i + .5)], [X1, F1 - h * (i + 1)]); } for (let i = n - 1; i >= 0; i--) { const w = (X1 - X0) / n; rg.push([X0 + w * (i + .5), F0 - .075], [X0 + w * i, F0]); }
  const o4 = k => [[X0 + k, F0 + k], [X1 - k, F0 + k], [X1 - k, F1 - k], [X0 + k, F1 - k]];
  m.mieng('co', 'do', [la5(rg, .022, .014)], { o: .022, non: .002, sai: .0048 }); m.mieng('co', 'vang', [la5(o4(.055), .029, .01)], { o: .024, non: .002 }); m.mieng('co', 'xanh', [la5(o4(.125), .038, .01)], { o: .022, non: .002 }); m.mieng('co', 'trang', [la5(o4(.2), .047, .01)], { o: .02, non: .002 });
  m.mieng('co', 'can', [que([cx, .5, cz], [cx, 1.68, cz], .036)], { o: .022, sai: .0048 }); m.mieng('co', 'vang', [cau([cx, 1.715, cz], .055)], { o: .021, bong: .6 });

  // ---- hai mo nang dưới gốc ----
  const vat = y => .072 + .02 * em(.55, .8, y);
  for (const s of [1, -1]) { const k = s > 0 ? 'beT' : 'beP'; m.mieng(k, s > 0 ? 'be' : 'sang', [dan(RT, 108 * s, chop(s > 0 ? .22 : .28, s > 0 ? .28 : .22, .14, .8, { dc: -.07 * s, p: 1.5, q: 1.05 }), { ra: vat, sau: .05, venh: .014 })], { o: .024 }); for (const g of [-12, 12]) m.mieng(k, 'gan', [thoDoc(RT, 108 * s + g, .27, .46, vat, 4 * s)], { ...NHO, o: .015, sai: .005 }); }
  m.diem = { cao: 1.95, tam: [0, .78, 0], mieng: [0, .97, .42], tay: [.82, .33, .24], beo: .5 };
  await xuat(m);
}
