// ===== Cảnh đêm trăng Bắc Bộ dùng chung: bụi tre, cây cau, nhà tranh có đèn dầu =====
// Nhìn theo: Commons "Vuoncaucuvn" (vườn cau: thân thẳng có khoang, tán tám chín tàu cong rủ, lá chét rủ xuống), ảnh bụi tre làng (gốc túm, ngọn vút cong gục ra ngoài, lá thành chùm ở nửa trên).
// Chạy: node dao-la-3d/models/daocu_dem.mjs [tên...]
import { fileURLToPath } from 'url';
import path from 'path';
import { Mo, xuat, cau, que, hop, tru, day, la, tien } from '../tools/nan.mjs';
const D = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../luoi') + path.sep, CHI = process.argv.slice(2), { sin, cos, PI } = Math;
let s = 91; const R = (a, b) => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return a + (b - a) * s / 4294967296; };
const lam = async (id, mau, o, f) => { if (CHI.length && !CHI.includes(id)) return; const m = new Mo('dc_' + id, { mau, o: o.o || .05, k: o.k ?? .02, non: o.non ?? .006, bong: o.bong ?? .3, sai: o.sai || .02, nen: 0 }); m.khop('goc', null, [0, 0, 0]); f((c, l, q) => m.mieng('goc', c, l, { ...q })); await xuat(m, D); };
// bụi tre: mười một cây túm gốc, ngọn cong gục ra; cao chừng 4.6
await lam('buitre_dem', { than: '#5f8a4a', than2: '#78a052', la: '#3f6e42', la2: '#5a8a4c' }, { o: .07, sai: .03 }, p => {
  for (let i = 0; i < 11; i++) { const g = i / 11 * 2 * PI + R(-.2, .2), r0 = R(.05, .34), n = R(.35, 1), cao = R(3.3, 4.5), x = cos(g), z = sin(g) * .7, P = [[x * r0, 0, z * r0], [x * (r0 + .12 * n), cao * .45, z * (r0 + .12 * n)], [x * (r0 + .5 * n), cao * .82, z * (r0 + .5 * n)], [x * (r0 + 1.15 * n), cao, z * (r0 + 1.15 * n)], [x * (r0 + 1.6 * n), cao * .93, z * (r0 + 1.6 * n)]];
    p(i % 2 ? 'than' : 'than2', [day(P, [.07, .065, .05, .03, .015])], { k: 0 });
    const L = []; for (let j = 0; j < 9; j++) { const t = .42 + .58 * j / 8, q = t * 4, a = Math.min(3, q | 0), f = q - a, c = P[a].map((v, k) => v + (P[a + 1][k] - v) * f), h = R(0, 6.28), d = R(.4, .62); L.push(la(c, [c[0] + cos(h) * d * .8 + x * .1, c[1] - R(.18, .42), c[2] + sin(h) * d * .8], .1, .03, { phap: [0, 1, .3] }), la(c, [c[0] + cos(h + 2.4) * d * .7, c[1] - R(.1, .3), c[2] + sin(h + 2.4) * d * .7], .09, .03, { phap: [0, 1, -.3] })); } p(i % 3 ? 'la' : 'la2', L, { k: 0 }); }
});
// cây cau: thân mảnh thẳng có khoang, bẹ xanh ở cổ, chín tàu lá cong rủ, lá chét hai bên; cao chừng 5
await lam('caycau_dem', { than: '#8d8468', khoang: '#6c644e', be: '#7ea552', song: '#6c9648', la: '#3d7044', qua: '#a8b848' }, { o: .055, sai: .02 }, p => {
  p('than', [day([[0, 0, 0], [.05, 1.3, 0], [.0, 2.6, .03], [.04, 3.8, 0]], [.12, .085, .075, .07])], { k: 0 }); p('khoang', Array.from({ length: 11 }, (_, i) => tru([.03 * sin(i), .3 + i * .32, 0], .096 - i * .0015, .016, .01)), { k: 0 }); p('be', [que([.04, 3.75, 0], [.05, 4.35, 0], .11, .06)], { k: 0 }); p('qua', Array.from({ length: 9 }, (_, i) => cau([.04 + cos(i * 2.4) * .17, 3.62 - (i % 3) * .07, sin(i * 2.4) * .17], [.05, .065, .05])), { k: .01 });
  for (let i = 0; i < 9; i++) { const g = i * 2.4, up = i < 2 ? 1 : 0, x = cos(g), z = sin(g), L = up ? 1.1 : R(1.25, 1.5), P = t => [.05 + x * L * t * (up ? .55 : 1), 4.25 + (up ? 1.05 * t - .25 * t * t : .62 * Math.sin(t * 1.9) - .95 * t * t * t), z * L * t * (up ? .55 : 1)]; p('song', [day([0, .33, .66, 1].map(P), [.035, .03, .02, .01])], { k: 0 }); const F = []; for (let j = 1; j < 9; j++) { const t = .12 + j * .105, c = P(t), d = .46 * Math.sin(Math.min(1, t * 1.15) * 2.6) + .1; for (const s1 of [1, -1]) F.push(la(c, [c[0] + x * .2 - z * s1 * d * .75, c[1] - d * .62, c[2] + z * .2 + x * s1 * d * .75], .055, .026, { phap: [0, 1, 0] })); } p('la', F, { k: 0 }); }
});
// nhà tranh ba gian: mái rạ dày dốc hai bên trùm thấp, vách đất, cửa giữa và hai cửa sổ hắt ánh đèn dầu. Rộng chừng 3.6, mặt nhìn +Z
await lam('nhatranh_dem', { rom: '#8a7248', rom2: '#6f5a38', vach: '#8c7558', go: '#5a4230', den: '#ffc45a', den2: '#ffe9a8' }, { o: .06, sai: .016, k: .03 }, p => {
  p('vach', [hop([0, .55, 0], [1.5, .55, .7], .04)], { k: 0 }); p('rom', [hop([0, 1.35, .52], [1.95, .1, .78], .08, { xoay: [38, 0, 0] }), hop([0, 1.35, -.52], [1.95, .1, .78], .08, { xoay: [-38, 0, 0] })], { k: .06 }); p('rom2', [que([-1.95, 1.84, 0], [1.95, 1.84, 0], .14, .14), ...Array.from({ length: 15 }, (_, i) => que([-1.82 + i * .26, 1.66, .24], [-1.84 + i * .26, .9, 1.16], .045, .03))], { k: .03 });
  p('go', [-1.48, -.55, .55, 1.48].map(x => que([x, 0, .78], [x, 1.02, .78], .05, .05)).concat([hop([0, 1.0, .78], [1.55, .05, .05], .02)]), { k: 0 }); p('den', [hop([0, .45, .7], [.3, .44, .03], .02), hop([-1.02, .62, .7], [.24, .22, .03], .02), hop([1.02, .62, .7], [.24, .22, .03], .02)], { k: 0, sang: 1 }); p('go', [-1.02, 1.02].flatMap(x => [que([x, .4, .74], [x, .84, .74], .02, .02), que([x - .24, .62, .74], [x + .24, .62, .74], .02, .02)]), { k: 0 }); p('den2', [cau([.1, .5, .74], [.06, .1, .04])], { k: 0, sang: 1 });
});
// trăng rằm: nhìn theo ảnh chụp trăng tròn (Commons "FullMoon2010"): mặt sáng ngà, các "biển" xám liền nhau ở nửa trên, hố Tycho sáng có tia toả ở nửa dưới. Đĩa vồng như nắm đất ấn dẹt, mặt ngửa lên trời (+y), đỉnh ảnh là -z
await lam('trang', { nga: '#fff6d8', bien: '#c9c3ae', bien2: '#b4b0a2', sang: '#fffdf2' }, { o: .034, k: .02, sai: .006, bong: .12 }, p => {
  const Y = (x, z) => .3 * Math.sqrt(Math.max(.02, 1 - (x * x + z * z) / 1.0)) + .0, B = (x, y, r, t = 1) => cau([x, Y(x, y) - .012, -y], [r, .034, r * t]);
  p('nga', [cau([0, 0, 0], [1, .3, 1])], { sang: .95 });
  p('bien', [B(-.52, .46, .27), B(-.2, .7, .2, .8), B(-.3, .32, .2), B(-.68, .12, .16, 1.3), B(-.16, -.08, .15), B(-.48, -.2, .12), B(.02, .5, .14)], { k: .1, sang: .8 });
  p('bien2', [B(.42, .46, .18), B(.58, .2, .17), B(.3, .2, .1), B(.55, -.02, .1, 1.3)], { k: .09, sang: .8 }); p('bien2', [B(.85, .1, .075, 1.3)], { sang: .8 });
  p('sang', [B(-.24, -.56, .07), ...[0, .7, 1.5, 2.3, 3.1, 4, 4.8, 5.6].map((a, i) => { const l = i % 2 ? .3 : .42, c = [-.24 + cos(a) * .1, -.56 + sin(a) * .1], d = [-.24 + cos(a) * l, -.56 + sin(a) * l]; return day([[c[0], Y(...c) - .004, -c[1]], [d[0], Y(...d) - .01, -d[1]]], [.02, .008]); })], { k: .01, sang: 1 });
});
