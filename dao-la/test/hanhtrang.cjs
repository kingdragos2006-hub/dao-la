// Màn Hành trang vẽ được với từng bảo vật và từng món quà đang mang, không lỗi. node test/hanhtrang.cjs
const env = require('./env.cjs'), fs = require('fs'), path = require('path'); let n = 0, sai = 0;
(async () => {
  for (const [w, h] of [[780, 360], [1000, 625]]) {
    const e = env({ w, h, dpr: 1, nhe: 1, seed: 7, save: JSON.parse(fs.readFileSync(path.join(__dirname, 'v4/save_het.json'))) }), X = e.X; await e.tick(400); if (e.daXem) e.daXem(); X._ev('modals.length=0;S.opt.b3=0');
    for (const [loai, ds] of [['b', X._ev('B_IDS')], ['q', X._ev('Q_IDS')]]) for (const k of ds) {
      const cu = e.errs.length; X._ev(loai === 'b' ? `S.ht.b='${k}'` : `S.qua['${k}']=1;S.ht.q[0]='${k}'`); X.go(X._ev('new MapScr(4)')); await e.tick(700); X.go(X._ev('new HanhScr()')); await e.tick(700);
      n++; if (e.errs.length > cu || X.scr.name !== 'hanh') { sai++; console.log('HỎNG', w, k, String(e.errs[cu]).split('\n')[0]); }
    }
  }
  console.log('hành trang:', n, 'lần mở,', sai, 'lỗi'); process.exit(sai ? 1 : 0);
})();
