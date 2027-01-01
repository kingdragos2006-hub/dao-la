// ===== Cây phượng vĩ nặn theo ảnh cây thật (trang cây của NParks Singapore và Wikipedia, chỉ nhìn để nặn): thân xám trơn gốc bạnh, cành khúc khuỷu vươn ngang,
// lá kép lông chim hai lần, hoa 5 cánh (4 cánh đỏ cam thắt cuống, 1 cánh dựng trắng vàng vệt đỏ), nhị dài cong, quả dẹt như lưỡi đao =====
// Chạy: node dao-la-3d/models/phuong.mjs [tên...]
import fs from 'fs';
import { Mo, xuat, cau, que, day, tuy } from '../tools/nan.mjs';
const { sin, cos, abs, max, min, hypot, PI, round } = Math, CHI = process.argv.slice(2), N = (n, f) => Array.from({ length: n }, (_, i) => f(i, i / n * 2 * PI));
const lam = async (id, o, f) => { if (CHI.length && !CHI.includes(id)) return; const m = new Mo(id, { nen: 0, ...o }); m.khop('goc', null, [0, 0, 0]); f((c, l, q) => m.mieng('goc', c, l, q)); await xuat(m); };
const K = new Function(fs.readFileSync(new URL('../src/cayphuong.js', import.meta.url), 'utf8').split('\n// ---- tán')[0] + ';return phuongKhung()')();
await lam('dc_phuongthan', { o: .06, sai: .013, non: .012, bong: .22 }, p => {
  const V = '#8f877c', V2 = '#6f675f'; p(V, [day([[0, 0, 0], [.1, .8, .04], [-.06, 1.5, -.02], [.02, 2.3, -.02]], [.46, .34, .31, .3]), ...N(7, (i, a) => day([[cos(a) * .22, .75, sin(a) * .22], [cos(a + .1) * .55, .24, sin(a + .1) * .55], [cos(a + .2) * (1.05 + .2 * (i % 2)), .02, sin(a + .2) * (1.05 + .2 * (i % 2))]], [.2, .15, .06])), ...K.canh.map(([P, W]) => day(P, W, { n: 3 }))], { k: .07 });
  p(V2, [...N(5, (i, a) => cau([cos(a * 2.1) * .33, .7 + i * .3, sin(a * 2.1) * .33], [.07, .035, .07])), ...N(6, (i, a) => day([[cos(a) * .42, .28, sin(a) * .42], [cos(a) * .36 + .06, .8, sin(a) * .36]], [.03, .02]))], { k: .02, o: .05 });
  // quả dẹt dài, cong như lưỡi đao, treo dưới cành
  const dao = (x, y, z, g, L) => tuy((a, b, c) => { a -= x; b = y - b; c -= z; const u = a * cos(g) + c * sin(g), v = -a * sin(g) + c * cos(g), t = b / L, w = .085 * Math.pow(max(0, sin(min(1, max(0, t)) * PI)), .5) + .012; return max(hypot(max(abs(u - .2 * L * t * t) - w, 0), v * 2) - .04, -b, b - L) * .7; }, [x - .5, y - L, z - .5], [x + .5, y, z + .5]);
  p('#4a2f20', K.dinh.filter((_, i) => i % 3 === 1).flatMap(({ p: [x, y, z], h }, i) => [dao(x * .86, y - .02, z * .86, h, .8), dao(x * .8 + .12, y + .02, z * .8 - .1, h + 1.2, .66)]), { k: 0, o: .045 }); });
// lá kép hai lần: cuống dọc +Z dài 1, hai bên mười cặp nhánh, mép nhánh khía thành lá chét; đầu lá rủ
await lam('do_laphuong', { o: .024, sai: .015, non: .006, bong: .35 }, p => {
  const rong = z => .46 * Math.pow(max(0, sin(min(1, max(0, z * .86 + .12)) * PI)), .62), bc = .112, vg = (x, z) => -.3 * z * z - .22 * x * x;
  p('#ffffff', [tuy((x, y, z) => { const u = abs(x), z0 = z - u * .42, i = min(8, max(0, round((z0 - .1) / bc))), zi = .1 + i * bc, L = rong(zi), d = abs(z0 - zi) * .92, kh = .62 + .38 * abs(sin(u * PI / .084)), hw = .044 * kh * min(1, max(.1, (L - u) * 9 + .25)), canh = max(d - hw, u - L), song = max(u - .016, z - 1.02, -z); return max(min(canh, song), abs(y - vg(x, z)) - .014) * .62; }, [-.56, -.42, -.03], [.56, .05, 1.22])], { k: 0 }); });
// bông phượng ngửa lên +Y, rộng chừng 1
await lam('do_hoaphuong', { o: .04, sai: .015, non: .012, bong: .4 }, p => {
  const canh = (a, c, cao) => p(c, [que([cos(a) * .05, 0, sin(a) * .05], [cos(a) * .24, .07, sin(a) * .24], .035, .045), ...[-.34, 0, .34].map(t => cau([cos(a + t) * .4, cao + .03 * abs(t), sin(a + t) * .4], [.13, .045, .13]))], { k: .05 }); [.7, 1.95, 4.33, 5.58].forEach((a, i) => canh(a, i % 2 ? '#f0401f' : '#e62a17', .09 - .05 * (i % 2)));
  p('#ffe9b0', [que([-.04, .03, 0], [-.14, .15, 0], .035, .045), cau([-.19, .25, 0], [.05, .12, .1])], { k: .04 }); p('#e62a17', [-.075, 0, .075].map(z => que([-.1, .14, z * .5], [-.19, .37, z], .018, .03)), { k: .02, o: .035 });
  p('#c81e1a', N(4, i => day([[0, .02, 0], [.08 + i * .02, .2, (i - 1.5) * .05], [.24, .36 + i * .02, (i - 1.5) * .11]], [.022, .018, .018])), { k: .01, o: .035 }); p('#ffd25a', N(4, i => cau([.25, .37 + i * .02, (i - 1.5) * .11], .035)), { k: 0, o: .04 }); p('#7fa83c', [cau([0, -.03, 0], [.1, .06, .1])], { k: .02 }); });
// một cánh hoa rụng: cuống thắt mảnh, phiến tròn hơi lòng thìa
await lam('do_canhphuong', { o: .05, sai: .014, non: .014, bong: .4 }, p => p('#ffffff', [que([-.5, .02, 0], [-.1, 0, 0], .035, .07), tuy((x, y, z) => { const r = hypot((x - .2) / 1.05, z), h = .32 * r * r + .03 * sin(Math.atan2(z, x - .2) * 7) * r * 2; return hypot(max(r - .29, 0), max(abs(y - h) - .012, 0)) - .028; }, [-.2, -.1, -.38], [.6, .2, .38], .05)], { k: .05 }));
