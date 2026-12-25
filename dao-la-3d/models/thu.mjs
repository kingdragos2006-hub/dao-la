import { Mo, xuat, cau, que, hop, tru, vong, tien, day, xoan, la, khoet, guong } from '../tools/nan.mjs';
const m = new Mo('thu', { mau: { do: '#c8412c', nau: '#cf8d58', kem: '#f6e6bd', den: '#2a1a22', la: '#6db04c' } });
m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .5, 0]).khop('mat', 'than', [0, .7, .5]);
m.mieng('than', 'do', [cau([0, .5, 0], [.55, .42, .45])]);
m.mieng('than', 'nau', [tien([0, 1.05, 0], [[0, -.2], [.25, -.2], [.4, .2], [.3, .2], [.2, -.1], [0, -.1]], .03)]);
m.mieng('mat', 'kem', [cau([.2, .62, .4], .12), cau([-.2, .62, .4], .12)], { k: 0, bong: .8, vet: 0, o: .02 }); m.mieng('mat', 'den', [cau([.2, .62, .48], .07), cau([-.2, .62, .48], .07)], { k: 0, bong: 1, vet: 0, o: .015 });
m.mieng('than', 'la', [la([.3, 1.2, 0], [1, 1.5, 0], .16, .03, { cong: .08 })], { o: .025 }); m.mieng('than', 'nau', [xoan([-.7, .9, .1], .25, 2, .05), vong([.7, .5, 0], .2, .06, { xoay: [90, 0, 0] })], { o: .02 });
await xuat(m);
