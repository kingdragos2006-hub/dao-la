// ===== Đồ của Cối Giã Gạo: cối đạp chân (chày gạo đạp). Ngoài đời: một cây đòn gỗ dài gác ngang trên trụ, đầu trước đóng chày chúc xuống, người giẫm đuôi đòn thì chày ngóc lên, nhấc chân ra thì chày tự rơi xuống giã =====
// Nguồn đã xem: Wikipedia "Rice pounder" (dheki, jeungki, cối đạp Chiang Rai). Chạy: node dao-la-3d/models/daocu_coi.mjs [tên...]
import { fileURLToPath } from 'url';
import path from 'path';
import { Mo, xuat, cau, que, hop, tru, vong, tien, day, la, tuy, khoet } from '../tools/nan.mjs';
const LUOI_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../luoi') + path.sep;
const CHI = process.argv.slice(2), { sin, cos, PI, hypot, max, min, abs, sqrt } = Math;
const lam = async (id, mau, o, f) => { if (CHI.length && !CHI.includes(id)) return; const m = new Mo('dc_' + id, { mau, o: o.o || .04, k: o.k ?? .03, non: o.non ?? .006, bong: o.bong ?? .4, sai: o.sai || .014, nen: o.nen ?? 0 }); m.khop('goc', null, [0, 0, 0]); f((c, l, q) => m.mieng('goc', c, l, { sang: o.sang || 0, ...q })); await xuat(m, LUOI_DIR); };
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i, i / n * 2 * PI)), hai = f => [-1, 1].flatMap(s => f(s));
const GO = { go: '#b57a42', dam: '#7c4f28', sang: '#d9a868', bot: '#efe4c4', day: '#c9a05e' };
// đòn: trục quay ở gốc, đầu trước +Z dài 2.6 mang chày chúc xuống 1.1, đuôi -Z dài 1.9 có chỗ giẫm phẳng
await lam('doncoi', GO, { o: .05, sai: .012, non: .01, bong: .3 }, p => {
  p('go', [que([0, 0, -1.45], [0, 0, 2.75], .15, .17)], { k: .03 }); p('sang', [hop([0, .03, -1.68], [.42, .2, .6], .07)], { k: .03 }); p('dam', [vong([0, 0, 2.75], .13, .05, { xoay: [90, 0, 0] }), vong([0, 0, -1.3], .17, .045, { xoay: [90, 0, 0] })], { k: 0 });
  p('dam', [que([-.3, 0, 0], [.3, 0, 0], .075)], { k: 0 }); // chốt ngang làm trục
  p('sang', [que([0, .32, 2.6], [0, -.45, 2.6], .1, .11), que([0, -.45, 2.6], [0, -.98, 2.6], .13, .2)], { k: .05 }); p('dam', [-.28, -.4].map(y => vong([0, y, 2.6], .14, .035)), { k: 0 }); p('bot', [que([0, -1.0, 2.6], [0, -.985, 2.6], .205, .205)], { k: 0 });
});
// giá đỡ: hai trụ chạc hai bên, xà chân; trục đòn gác ở độ cao 1.9
await lam('giacoi', GO, { o: .05, sai: .012, non: .01, bong: .3 }, p => {
  p('go', hai(s => [que([s * .92, .05, 0], [s * .92, 2.12, 0], .15, .12), que([s * .92, 1.0, 0], [s * .92, .08, .62], .075, .09), que([s * .92, 1.0, 0], [s * .92, .08, -.62], .075, .09)]), { k: .05 }); p('dam', [que([-1.05, 1.9, 0], [1.05, 1.9, 0], .085), ...hai(s => [hop([s * .92, .07, 0], [.34, .14, 1.5], .05), vong([s * .92, 2.02, 0], .13, .04)])], { k: .02 }); p('go', [que([0, .1, 0], [0, 1.9, 0], .12, .1)], { k: 0 }); p('day', hai(s => [vong([s * .92, 1.8, 0], .16, .035), vong([s * .92, 1.72, 0], .16, .035)]), { k: 0 });
});
// cần đẩy cối xay lớn: thanh gỗ dài cắm vào thành thớt, đầu ngoài có tay ngang để tì ngực hoặc nắm mà đẩy vòng (trục dài theo X, đầu cắm ở -X)
await lam('canxay', GO, { o: .035, sai: .008, non: .006, bong: .3 }, p => {
  p('go', [day([[-.95, 0, 0], [0, .06, 0], [.8, 0, 0]], [.1, .085, .08])], { k: .02 }); p('sang', [que([.78, 0, -.42], [.78, 0, .42], .085, .085)], { k: .03 }); p('dam', [vong([-.7, .01, 0], .1, .03, { xoay: [0, 90, 0] }), vong([.66, .01, 0], .09, .03, { xoay: [0, 90, 0] })], { k: 0 });
});
