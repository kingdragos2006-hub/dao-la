// ===== Đạo cụ thêm trong lượt soát 1/1/2027: mô tả nói tới thứ gì thì trên sân phải có thứ đó =====
// Chạy: node dao-la-3d/models/daocu_soat.mjs [tên...]
import { fileURLToPath } from 'url';
import path from 'path';
import { Mo, xuat, cau, que, hop, tru, vong, tien, day, xoan, la, tuy, khoet } from '../tools/nan.mjs';
const LUOI_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../luoi') + path.sep;
const CHI = process.argv.slice(2), { sin, cos, PI, hypot, max, min, abs, sqrt } = Math;
const lam = async (id, mau, o, f) => { if (CHI.length && !CHI.includes(id)) return; const m = new Mo('dc_' + id, { mau, o: o.o || .04, k: o.k ?? .03, non: o.non ?? .006, bong: o.bong ?? .4, sai: o.sai || .014, nen: o.nen ?? 0 }); m.khop('goc', null, [0, 0, 0]); f((c, l, q) => m.mieng('goc', c, l, q)); await xuat(m, LUOI_DIR); };
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i, i / n * 2 * PI));
const bx = { xoay: [0, 0, 90] }; // vòng đứng, trục theo X
// xe đạp rao đêm: khung xanh, ghi đông cong, yên, baga sau. Đầu xe nhìn +Z, bánh chạm y=0, dài chừng 3
await lam('xedap', { khung: '#2f7f8c', bac: '#c9ced6', lop: '#33302f', yen: '#7a4a2a', do: '#d8402c' }, { o: .055, sai: .012, non: .008, bong: .55 }, p => {
  for (const z of [-1, 1]) { p('lop', [vong([0, .62, z], .54, .075, bx)], { k: 0 }); p('bac', [vong([0, .62, z], .46, .03, bx), cau([0, .62, z], [.1, .08, .08]), ...N(6, (i, a) => que([0, .62, z], [0, .62 + sin(a) * .46, z + cos(a) * .46], .02))], { k: .01 }); }
  p('khung', [que([0, .62, -1], [0, .58, -.12], .05), que([0, .62, -1], [0, 1.28, -.32], .045), que([0, .58, -.12], [0, 1.5, -.38], .06), que([0, .58, -.12], [0, 1.3, .72], .06), que([0, 1.28, -.32], [0, 1.4, .68], .055), que([0, 1.62, .62], [0, .62, 1], .055)], { k: .03 });
  p('yen', [cau([0, 1.58, -.42], [.17, .08, .27])], { k: 0 }); p('bac', [day([[-.48, 1.72, .32], [-.34, 1.78, .6], [0, 1.66, .64], [.34, 1.78, .6], [.48, 1.72, .32]], .035), que([-.2, .58, -.12], [.2, .58, -.12], .035), que([0, 1.12, -.75], [0, 1.14, -1.35], .035), hop([0, 1.16, -1.02], [.26, .03, .38], .02)], { k: .01 }); p('lop', [-1, 1].map(s => que([s * .46, 1.72, .36], [s * .5, 1.71, .2], .055)), { k: 0 }); p('do', [cau([0, 1.02, -1.46], .07), vong([0, .58, -.12], .16, .035, bx)], { k: 0 }); });
// cánh cửa gỗ nhà người nợ: khung cửa, hai cánh ván có then, vòng gõ đồng, số nhà. Chân y=0, mặt nhìn +Z, cao chừng 2.6
await lam('canhcua', { khung: '#7a4526', van: '#b87440', van2: '#a5622f', dong: '#e0ac3a', bien: '#2f62b8', trang: '#ffffff', da: '#9a958c' }, { o: .06, sai: .013, non: .012, bong: .3 }, p => {
  p('khung', [hop([-.95, 1.3, 0], [.12, 1.3, .15], .04), hop([.95, 1.3, 0], [.12, 1.3, .15], .04), hop([0, 2.62, 0], [1.14, .13, .19], .04)], { k: .02 }); p('da', [hop([0, .05, .05], [1.15, .07, .28], .04)], { k: 0 });
  for (const s of [-1, 1]) { p(s < 0 ? 'van' : 'van2', [0, 1, 2].map(i => hop([s * (.14 + i * .27), 1.3, 0], [.13, 1.18, .06], .035)), { k: .01 }); p('khung', [.55, 2].map(y => hop([s * .42, y, .07], [.38, .07, .03], .02)), { k: 0 }); p('dong', [cau([s * .16, 1.4, .1], .07), vong([s * .16, 1.27, .12], .11, .03, { xoay: [90, 0, 0] })], { k: 0 }); }
  p('bien', [hop([0, 2.63, .2], [.26, .1, .03], .02)], { k: 0 }); p('trang', [que([-.1, 2.57, .24], [-.1, 2.69, .24], .02), vong([.07, 2.63, .24], .045, .018, { xoay: [90, 0, 0] })], { k: 0, o: .04 }); });
// tờ hoá đơn tiền điện to: kẻ dòng, ô số, dấu đỏ, mép dưới răng cưa. Đứng theo Y, mặt nhìn +Z
await lam('hoadon', { giay: '#fffaf0', xanh: '#3f72b8', den: '#4a4650', do: '#dc3a2a', vang: '#ffce3a' }, { o: .045, sai: .01, non: .004, bong: .2 }, p => {
  const c = y => .08 * sin(y * 2); p('giay', [tuy((x, y, z) => max(abs(x) - .6, y - 1, -y - 1 + .07 * abs(sin(x * 16)), abs(z - c(y)) - .03) * .8, [-.65, -1.02, -.2], [.65, 1.02, .2])], { k: 0 });
  const V = (a, b, y, r = .028) => que([a, y, c(y) + .045], [b, y, c(y) + .045], r); p('xanh', [hop([0, .8, c(.8) + .03], [.5, .09, .025], .02)], { k: 0 }); p('den', [.52, .34, .16, -.02].flatMap(y => [V(-.46, .02, y), V(.2, .46, y)]), { k: 0 }); p('vang', [la([.06, .9, c(.8) + .07], [-.06, .7, c(.8) + .07], .06, .02, { phap: [0, 0, 1] })], { k: 0 });
  p('do', [vong([.24, -.5, c(-.5) + .05], .2, .035, { xoay: [90, 0, 0] }), V(.12, .36, -.5, .035), V(-.46, -.08, -.3, .04)], { k: 0 }); });
