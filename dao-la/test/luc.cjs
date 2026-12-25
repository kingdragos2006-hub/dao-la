// Lực của đòn: mức nào ra mức đó, lúc khựng thì mọi chuyển động đứng yên, máy đặt giảm chuyển động thì không rung không chớp. node test/luc.cjs
const env = require('./env.cjs'); let hong = 0; const T = (n, d, x = '') => { if (!d) hong++; console.log(d ? 'đạt ' : 'HỎNG', n, x); };
(async () => {
  const e = env({ w: 926, h: 412, dpr: 1, nhe: 1, seed: 4 }), X = e.X, ev = X._ev; await e.tick(300);
  const u = { max: 400 }, d = (o, k = 'quetduoi') => ev('lucDon')(Object.assign({ real: 40, d: 40, sh: 0, v: u, hp: 200, mul: 1 }, o), k), ult = Object.keys(ev('KN')).find(k => ev('KN')[k].ult && ev('KN')[k].suc);
  T('đòn thường không có lực', d({}) === 0); T('đòn vô hiệu không có lực', d({ mul: 0, real: 0, d: 0 }) === 0); T('khắc hệ mức 1', d({ mul: 1.25 }) === 1 && d({ mul: 2 }) === 1); T('mất nhiều máu mức 1', d({ real: 130, d: 130 }) === 1); T('chí mạng mức 2', d({ crit: true }) === 2); T('hạ gục mức 2', d({ hp: 0 }) === 2); T('chiêu cuối mức 3', d({ real: 120 }, ult) === 3); T('khiên đỡ hết thì nhẹ', d({ real: 0, sh: 40, crit: true, big: true }) === 1);
  const L = ev('LUC'); for (const k of ['rung', 'rung3', 'khung', 'chop']) T('lực tăng dần: ' + k, L.every((l, i) => !i || l[k] >= L[i - 1][k]) && L[3][k] > L[0][k], L.map(l => l[k]).join(' ')); T('khựng không quá 8 khung hình', L[3].khung <= 134);
  // khựng: tw đứng yên đúng ngần ấy ms rồi chạy tiếp tới hết
  let k = 0, xong = 0; ev('tw')(200, x => { k = x; }, 'lin').then(() => { xong = 1; }); await e.tick(48); const k0 = k; ev('dungHinh(120)'); await e.tick(96); T('lúc khựng thì chuyển động đứng yên', Math.abs(k - k0) < .01, k0.toFixed(2) + ' ' + k.toFixed(2)); await e.tick(260); T('khựng xong chạy tiếp tới hết', xong === 1 && k === 1);
  ev('dungHinh(120)'); const a = ev('dungMs'); await e.tick(150); ev('dungHinh(120)'); T('hai cú khựng sát nhau thì bỏ cú sau', a > 0 && ev('dungMs') === 0, a + ' ' + ev('dungMs'));
  // chớp: không lặp dồn dập
  ev('chop(.3)'); const c1 = ev('chopS'); await e.tick(100); ev('chop(.3)'); T('chớp không lặp trong 0,4 giây', ev('chopS') === c1);
  // trận thật: có đòn nặng thì có khựng, trận vẫn đánh tới hết
  { const f = env({ w: 926, h: 412, dpr: 1, nhe: 1, seed: 8, save: JSON.parse(require('fs').readFileSync(__dirname + '/v4/save_het.json')) }); f.daXem(); const Y = f.X; Y.S.opt.b3 = 0; let kh = 0, ch = 0; await f.tick(300); Y.S.opt.auto = 1; Y.S.opt.spd = 1.9; Y.go(new Y.Fight(7)); const t0 = Date.now(); for (let i = 0; i < 9000 && Y.scr.name !== 'kq' && Y.scr.name !== 'ket'; i++) { await f.tick(16); if (Y._ev('dungMs') > 0) kh++; if (Y._ev('chopS')) ch++; if (Y.scr.constructor.name === 'Result') break; } T('trận tự đánh vẫn tới hết', Y.scr.constructor.name === 'Result', Y.scr.name); T('có khựng và có chớp', kh > 3 && ch > 3, kh + ' ' + ch); T('rời trận là hết chớp, hết khựng', Y._ev('chopS') === null && Y._ev('dungMs') === 0); T('không lỗi', !f.errs.length, f.errs[0] || ''); }
  // máy đặt giảm chuyển động
  { const f = env({ w: 926, h: 412, dpr: 1, nhe: 1, seed: 8, diu: 1 }); await f.tick(200); f.X._ev('chop(.3)'); T('giảm chuyển động thì không chớp', f.X._ev('chopS') === null && f.X._ev('calm()') === true); }
  console.log(hong ? hong + ' HỎNG' : 'đạt hết'); process.exit(hong ? 1 : 0);
})().catch(x => { console.error(x); process.exit(1); });
