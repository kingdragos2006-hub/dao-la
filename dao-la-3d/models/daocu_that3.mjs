// ===== Đạo cụ nặn lại theo ảnh thật (nhánh 3): thỏi vàng, trống đồng đứng, bếp kiềng với chảo, xẻng đảo, nhân lạc, nửa vỏ lạc, tấm áo tơi, mái tơi có cán, ghế đẩu =====
// Ảnh thật chỉ để nhìn tỉ lệ và cách dùng, xem bảng trong that/*.md; lưới nặn mới hoàn toàn. Chạy: node dao-la-3d/models/daocu_that3.mjs [tên...]
import { fileURLToPath } from 'url';
import path from 'path';
import { Mo, xuat, cau, que, hop, tru, vong, tien, day, la, tuy, khoet } from '../tools/nan.mjs';
const LUOI_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../luoi') + path.sep;
const CHI = process.argv.slice(2), { sin, cos, PI, hypot, max, min, abs, sqrt } = Math;
const lam = async (id, mau, o, f) => { if (CHI.length && !CHI.includes(id)) return; const m = new Mo('dc_' + id, { mau, o: o.o || .04, k: o.k ?? .03, non: o.non ?? .006, bong: o.bong ?? .4, sai: o.sai || .014, nen: o.nen ?? 0 }); m.khop('goc', null, [0, 0, 0]); f((c, l, q) => m.mieng('goc', c, l, { sang: o.sang || 0, ...q })); await xuat(m, LUOI_DIR); };
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i, i / n * 2 * PI)), hai = f => [-1, 1].flatMap(s => f(s));
// thỏi vàng đúc: khối hình thang, mặt trên lõm có dấu đóng, dựng đứng theo trục Y để tuột đầu nhỏ vào khe. Gốc ở giữa, dài 1
await lam('thoivang', { vang: '#ffce3a', vang2: '#e09a18', sang: '#fff0a0' }, { o: .035, sai: .008, non: .008, bong: .95 }, p => {
  p('vang', [tuy((x, y, z) => max(abs(y) - .5 + .12 * (z + .11), abs(x) - .24 + .3 * (z + .11), abs(z) - .11) * .9 - .0, [-.3, -.56, -.16], [.3, .56, .16])], { k: 0 });
  p('vang2', [hop([0, 0, .115], [.13, .33, .012], .01)], { k: 0 }); p('sang', [-.2, 0, .2].map(y => hop([0, y, .13], [.085, .045, .03], .01)), { k: 0, o: .025, non: 0 });
});
// trống đồng Đông Sơn đứng trên chân: mặt phẳng nằm ngang chờm ra ngoài tang phình, eo thắt, chân choãi, bốn quai kép. Đáy y=0, mặt y=.8, mặt rộng 1.24
await lam('trongdat', { dong: '#3f7d6c', dong2: '#2c5a50', vang: '#e0a23e', sang: '#ffe09a', nau: '#8a5526' }, { o: .045, sai: .009, non: .006, bong: .65 }, p => {
  p('dong', [tien([0, 0, 0], [[0, 0], [.56, 0], [.55, .06], [.43, .24], [.41, .42], [.5, .52], [.6, .62], [.6, .7], [.55, .76], [0, .76]], .02)], { k: 0 });
  p('dong2', [tru([0, .775, 0], .62, .028, .015)], { k: 0 }); p('vang', [vong([0, .035, 0], .57, .03), vong([0, .25, 0], .435, .022), vong([0, .44, 0], .43, .022), vong([0, .72, 0], .585, .022), vong([0, .81, 0], .585, .03), vong([0, .81, 0], .43, .022), vong([0, .81, 0], .25, .022)], { k: 0, o: .035 });
  p('sang', [cau([0, .82, 0], [.085, .04, .085]), ...N(12, (i, a) => day([[cos(a) * .05, .815, sin(a) * .05], [cos(a) * .15, .815, sin(a) * .15], [cos(a) * .235, .81, sin(a) * .235]], [.034, .026, .008]))], { k: 0, o: .03 }); // mặt trời mười bốn tia giữa mặt trống
  p('vang', N(12, (i, a) => day([[cos(a) * .32, .815, sin(a) * .32], [cos(a + .12) * .36, .82, sin(a + .12) * .36], [cos(a + .26) * .31, .815, sin(a + .26) * .31]], [.02, .036, .014])), { k: 0, o: .03 }); p('sang', N(20, (i, a) => cau([cos(a) * .508, .81, sin(a) * .508], .034)), { k: 0, o: .035 });
  p('nau', N(4, (i, a) => { const q = a + PI / 4; return [-.07, .07].map(s => day([[cos(q + s) * .6, .6, sin(q + s) * .6], [cos(q + s) * .7, .52, sin(q + s) * .7], [cos(q + s) * .62, .36, sin(q + s) * .62], [cos(q + s) * .45, .36, sin(q + s) * .45]], .028)); }).flat(), { k: 0 });
  p('vang', N(10, (i, a) => que([cos(a) * .435, .27, sin(a) * .435], [cos(a) * .425, .42, sin(a) * .425], .014)), { k: 0, o: .035 });
});
// chảo gang đặt trên kiềng ba chân, củi cháy dở nằm dưới. Rang khô: lạc chất đầy lòng chảo, vỏ lụa nâu đỏ chỗ sém chỗ nứt vàng, muối rang trắng lẫn bên dưới (ảnh lạc rang muối ở vtcnews.vn, 16/10/2025). Đáy y=0, mặt lạc y=.9, miệng y=1.1, rộng 3.1 cả quai
await lam('chaobep', { gang: '#3b3a40', sat: '#5a565c', muoi: '#efe6d2', lac: '#e0a05c', vo: '#b5532f', sem: '#6e2f1e', cui: '#7d4f28', than: '#ff8a2a' }, { o: .06, sai: .013, non: .01, bong: .55 }, p => {
  const H = .42; p('gang', [tien([0, H, 0], [[0, 0], [.5, .02], [.92, .24], [1.16, .66], [1.06, .68], [.84, .34], [.45, .14], [0, .12]], .02), vong([0, H + .66, 0], 1.14, .07)], { k: .02 });
  p('gang', hai(s => [day([[s * 1.14, H + .66, -.3], [s * 1.46, H + .78, -.22], [s * 1.46, H + .78, .22], [s * 1.14, H + .66, .3]], .07)]), { k: .02 });
  p('muoi', [cau([0, H + .31, 0], [.9, .1, .9]), ...N(9, (i, a) => cau([cos(a * 1.7) * (.2 + .06 * i), H + .37, sin(a * 1.7) * (.2 + .06 * i)], [.17, .06, .15]))], { k: .06, non: .03 });
  for (let i = 0; i < 74; i++) { const g = i * 2.39996, r = .9 * Math.sqrt((i + .6) / 74), dot = .5 + .5 * Math.sin(i * 7.3), y = H + .4 + .1 * (1 - r * r) + .05 * Math.sin(i * 3.1); if (i % 9 === 4) continue; /* hở chỗ này chỗ kia cho thấy muối */ p(i % 7 === 3 ? 'sem' : i % 4 === 1 ? 'lac' : 'vo', [cau([cos(g) * r, y, sin(g) * r], [.125 + .02 * dot, .075, .078], { xoay: [20 * Math.sin(i), i * 67, 24 * Math.cos(i * 1.9)] })], { k: 0, o: .045 }); }
  p('sat', [vong([0, H + .16, 0], .84, .055), ...N(3, (i, a) => day([[cos(a + .5) * .84, H + .16, sin(a + .5) * .84], [cos(a + .5) * .98, .3, sin(a + .5) * .98], [cos(a + .5) * 1.06, .05, sin(a + .5) * 1.06]], .06))], { k: .03 });
  p('cui', N(5, (i, a) => que([cos(a) * .78, .1 + (i % 2) * .06, sin(a) * .78], [cos(a + .5) * .12, .16, sin(a + .5) * .12], .085, .07)), { k: 0 }); p('than', N(5, (i, a) => cau([cos(a + .4) * .26, .2, sin(a + .4) * .26], [.14, .1, .14])), { k: .03, sang: .5 });
});
// xẻng đảo lạc: cán gỗ dài, lưỡi sắt dẹt vểnh hai mép. Nắm ở gốc (0,0,0), lưỡi chúc xuống -Y, mép lưỡi y=-1.5
await lam('xengdao', { go: '#b87840', go2: '#8a5526', sat: '#9aa8b6' }, { o: .04, sai: .01, non: .006, bong: .55 }, p => {
  p('go', [que([0, .22, 0], [0, -.95, 0], .055, .045)], { k: 0 }); p('go2', [cau([0, .25, 0], .075), vong([0, -.9, 0], .05, .025)], { k: 0 });
  p('sat', [que([0, -.9, 0], [0, -1.08, 0], .045, .04), tuy((x, y, z) => max(abs(z - .5 * x * x) * .9 - .028, abs(x) - .2 - .06 * (-y - 1.05), abs(y + 1.28) - .22) * .85, [-.34, -1.56, -.08], [.34, -1.02, .16])], { k: .03 });
});
// nhân lạc: vỏ lụa đỏ nâu, một đầu có mỏ trắng. Dài .5 theo Y, gốc ở giữa
await lam('nhanlac', { do: '#c8553a', do2: '#9c3a28', trang: '#ffe9c4' }, { o: .03, sai: .006, non: .008, bong: .6 }, p => { p('do', [cau([0, -.04, 0], [.155, .19, .15]), cau([0, .08, 0], [.13, .16, .125])], { k: .08 }); p('trang', [cau([.02, .22, .03], [.05, .05, .045])], { k: 0 }); p('do2', N(5, (i, a) => day([[cos(a) * .09, .18, sin(a) * .09], [cos(a) * .15, -.02, sin(a) * .15], [cos(a) * .09, -.19, sin(a) * .09]], .01)), { k: 0 }); });
// nửa vỏ lạc: hai khoang phồng, lòng rỗng hở ra +Z, mép vỏ là đường nứt. Dài 1 theo Y
await lam('volac', { vo: '#d9a860', vo2: '#b9854a', long: '#f4dcae' }, { o: .035, sai: .008, non: .01, bong: .3 }, p => {
  const cat = khoet(hop([0, 0, .5], [.5, .8, .5], .01)), r = [khoet(cau([0, .24, .01], [.2, .21, .19])), khoet(cau([0, -.24, .01], [.22, .23, .21]))]; p('vo', [cau([0, .24, 0], [.25, .26, .24]), cau([0, -.24, 0], [.27, .28, .26]), cat, ...r], { k: .1 }); p('long', [cau([0, .24, -.03], [.2, .2, .18]), cau([0, -.24, -.03], [.22, .22, .2]), khoet(hop([0, 0, .46], [.5, .8, .5], .01)), khoet(cau([0, .24, .06], [.18, .19, .2])), khoet(cau([0, -.24, .06], [.2, .21, .22]))], { k: .03 });
  p('vo2', [-.16, 0, .16].map(x => day([[x * .5, .46, -.06], [x * 1.2, .24, -.2], [x, 0, -.14], [x * 1.3, -.24, -.21], [x * .5, -.48, -.06]], .014)), { k: 0 });
});
// tấm áo tơi Hà Tĩnh: lá cọ xếp lớp như lợp ngói, may bằng năm đường mây, khum theo lưng, cổ dày có dây. Cổ ở gốc (0,0,0), buông xuống -Y dài 1.3, mặt ngoài +Z
await lam('tamtoi', { la: '#b8964e', la2: '#d6bb7a', la3: '#8f7234', may: '#7a5a2c', day: '#e8cf9a' }, { o: .045, sai: .01, non: .008, bong: .25 }, p => {
  const R = .62, P = (g, y, r = 0) => [sin(g) * (R + r), y, cos(g) * (R + r) - R + .06]; for (let h = 4; h >= 0; h--) { const y0 = -.02 - h * .24, n = 8 + (h % 2), mo = .82 + h * .05; for (let i = 0; i < n; i++) { const g = -mo + (i + .5) / n * 2 * mo; p(['la', 'la2', 'la3'][(i * 2 + h) % 3], [la(P(g, y0 + .03, .03 - .006 * h), P(g * 1.06, y0 - .36, .05 + .03 * (i % 2)), .115, .02, { phap: [sin(g), 0, cos(g)] })], { k: 0 }); } }
  p('may', [0, 1, 2, 3, 4].map(h => day([-1, -.5, 0, .5, 1].map(t => P(t * (.8 + h * .05), -.1 - h * .24, .075)), .014)), { k: 0 }); p('la2', [day([-1, -.5, 0, .5, 1].map(t => P(t * .8, .02, .03)), .06)], { k: 0 }); p('day', hai(s => [day([P(s * .8, .02, .04), [s * .62, .06, -.1 - .1], [s * .4, .0, -.28]], .025)]), { k: 0 });
});
// mái tơi: áo tơi xoè rộng như mái đình, ba tầng lá cọ chồng lên nhau, sườn tre toả từ ngù, cán tre chống giữa. Chân cán y=0, mép mái y=.98, đỉnh y=1.42, bán kính 1.4
await lam('maitoi', { la: '#b8964e', la2: '#d6bb7a', la3: '#8f7234', tre: '#c9a25a', tre2: '#8a6a34', do: '#c9261c' }, { o: .06, sai: .013, non: .01, bong: .25 }, p => {
  const Y = r => 1.4 - .3 * r + .07 * (r / 1.4) ** 4; for (const [r0, r1, n, w, d] of [[.92, 1.42, 26, .17, 0], [.5, 1.06, 20, .165, .035], [.04, .64, 14, .15, .07]]) for (let i = 0; i < n; i++) { const a = (i + (n % 4 ? .5 : 0)) / n * 2 * PI, k = r1 - (i % 2) * .05; p(['la', 'la2', 'la3'][i % 3], [la([cos(a) * r0, Y(r0) + d, sin(a) * r0], [cos(a) * k, Y(k) + d - .02, sin(a) * k], w, .024, { phap: [0, 1, 0] })], { k: 0 }); }
  p('la3', [tien([0, 0, 0], [[0, 1.36], [.5, 1.2], [1.2, 1.0], [1.2, .97], [.5, 1.16], [0, 1.31]], .012)], { k: 0 }); p('tre2', N(8, (i, a) => day([[cos(a) * .05, 1.29, sin(a) * .05], [cos(a) * .7, 1.11, sin(a) * .7], [cos(a) * 1.24, .96, sin(a) * 1.24]], .022)).concat([vong([0, 1.0, 0], 1.12, .025)]), { k: 0 });
  p('tre', [que([0, .02, 0], [0, 1.34, 0], .045, .04), ...[.3, .62, .94].map(y => vong([0, y, 0], .045, .016))], { k: 0 }); p('do', [cau([0, 1.5, 0], [.09, .08, .09]), vong([0, 1.44, 0], .1, .03)], { k: .02 });
});
// ghế đẩu gỗ để phích đứng cho vững: mặt tròn dày, bốn chân choãi, giằng ngang. Mặt y=1, rộng 1.3
await lam('ghedau', { go: '#a9683a', go2: '#7d4826', dinh: '#e8c27a' }, { o: .05, sai: .011, non: .01, bong: .4 }, p => {
  p('go', [tru([0, .93, 0], .65, .07, .04)], { k: 0 }); p('go2', [vong([0, .93, 0], .64, .035), ...N(4, (i, a) => que([cos(a + .78) * .4, .88, sin(a + .78) * .4], [cos(a + .78) * .66, .05, sin(a + .78) * .66], .085, .07)), ...N(4, (i, a) => que([cos(a + .78) * .56, .4, sin(a + .78) * .56], [cos(a + 2.35) * .56, .4, sin(a + 2.35) * .56], .045))], { k: .02 }); p('dinh', N(4, (i, a) => cau([cos(a + .78) * .4, 1, sin(a + .78) * .4], [.05, .02, .05])), { k: 0, o: .035 });
});
