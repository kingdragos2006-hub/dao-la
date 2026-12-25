// Kiểm tra hệ thống 18 hệ & song hệ: đủ 324 cặp, tổng 51 khắc / 61 kháng / 8 vô hiệu,
// các ca song hệ ×2 / ×0.5 / ×1 / ×0, đòn ×0 gây 0 sát thương & không hiệu ứng xấu, đòn không hệ (d.n) vẫn trúng,
// máy tự đánh tránh đòn ×0, bỏ RING/beats, hệ trống ẩn khỏi bộ lọc/bắt thú và chỉ hiện mờ trong Bảng khắc hệ.
const X = require('./sim.cjs'), env = require('./env.cjs'), fs = require('fs');
let ok = 0, bad = 0;
const T = (ten, dung, ct = '') => {
  if (dung) ok++;
  else { bad++; console.log('HỎNG:', ten, ct ? '| ' + ct : ''); }
};

const CHUAN = {
  thuong: { ten: 'Thường', khac: [], khang: ['da', 'sat'], vo: ['via'] },
  lua:    { ten: 'Lửa',    khac: ['co', 'bang', 'bo', 'sat'], khang: ['lua', 'nuoc', 'da', 'rong'], vo: [] },
  nuoc:   { ten: 'Nước',   khac: ['lua', 'dat', 'da'], khang: ['nuoc', 'co', 'rong'], vo: [] },
  dien:   { ten: 'Điện',   khac: ['nuoc', 'gio'], khang: ['dien', 'co', 'rong'], vo: ['dat'] },
  co:     { ten: 'Cỏ',     khac: ['nuoc', 'dat', 'da'], khang: ['lua', 'co', 'doc', 'gio', 'bo', 'rong', 'sat'], vo: [] },
  bang:   { ten: 'Băng',   khac: ['co', 'dat', 'gio', 'rong'], khang: ['lua', 'nuoc', 'bang', 'sat'], vo: [] },
  vo:     { ten: 'Võ',     khac: ['thuong', 'bang', 'da', 'dem', 'sat'], khang: ['doc', 'gio', 'tri', 'bo', 'tien'], vo: ['via'] },
  doc:    { ten: 'Độc',    khac: ['co', 'tien'], khang: ['doc', 'dat', 'da', 'via'], vo: ['sat'] },
  dat:    { ten: 'Đất',    khac: ['lua', 'dien', 'doc', 'da', 'sat'], khang: ['co', 'bo'], vo: ['gio'] },
  gio:    { ten: 'Gió',    khac: ['co', 'vo', 'bo'], khang: ['dien', 'da', 'sat'], vo: [] },
  tri:    { ten: 'Trí',    khac: ['vo', 'doc'], khang: ['tri', 'sat'], vo: ['dem'] },
  bo:     { ten: 'Bọ',     khac: ['co', 'tri', 'dem'], khang: ['lua', 'vo', 'doc', 'gio', 'via', 'sat', 'tien'], vo: [] },
  da:     { ten: 'Đá',     khac: ['lua', 'bang', 'gio', 'bo'], khang: ['vo', 'dat', 'sat'], vo: [] },
  via:    { ten: 'Vía',    khac: ['tri', 'via'], khang: ['dem'], vo: ['thuong'] },
  rong:   { ten: 'Rồng',   khac: ['rong'], khang: ['sat'], vo: ['tien'] },
  dem:    { ten: 'Đêm',    khac: ['tri', 'via'], khang: ['vo', 'dem', 'tien'], vo: [] },
  sat:    { ten: 'Sắt',    khac: ['bang', 'da', 'tien'], khang: ['lua', 'nuoc', 'dien', 'sat'], vo: [] },
  tien:   { ten: 'Tiên',   khac: ['vo', 'rong', 'dem'], khang: ['lua', 'doc', 'sat'], vo: [] },
};

(async () => {
  // 1) Đã bỏ RING và beats
  T('bỏ RING trong sim', !('RING' in X));
  T('bỏ beats trong sim', !('beats' in X));

  // 2) Đủ 18 hệ, đủ 324 cặp, tổng đúng 51 khắc / 61 kháng / 8 vô hiệu
  const ks = Object.keys(CHUAN);
  T('đủ 18 hệ', X.HE_IDS.length === 18 && ks.every(k => X.BANG_HE[k] && X.EL[k]));
  let cap = 0, khac = 0, khang = 0, vo = 0, thuong = 0;
  for (const a of ks) {
    T('tên hệ khớp: ' + a, X.BANG_HE[a].ten === CHUAN[a].ten && X.EL[a].ten === CHUAN[a].ten);
    for (const d of ks) {
      cap++;
      const ch = CHUAN[a].vo.includes(d) ? 0 : CHUAN[a].khac.includes(d) ? 1.25 : CHUAN[a].khang.includes(d) ? 0.8 : 1;
      const m1 = X.el1(a, d), m = X.elMul(a, d);
      T(`cặp ${a} -> ${d}`, m1 === ch && m === ch, `ra ${m1}/${m}, phải ${ch}`);
      if (m === 1.25) khac++;
      else if (m === 0.8) khang++;
      else if (m === 0) vo++;
      else if (m === 1) thuong++;
    }
  }
  T('đủ 324 cặp', cap === 324, cap);
  T('đúng 51 khắc', khac === 51, khac);
  T('đúng 61 kháng', khang === 61, khang);
  T('đúng 8 vô hiệu', vo === 8, vo);
  T('đúng 204 trung tính', thuong === 204, thuong);

  // 3) Song hệ (el2): ×2, ×0.5, ×1 (1 khắc 1 kháng), ×0 (chỉ cần 1 hệ vô hiệu), đòn không hệ (null)
  const SONG = [
    ['lua', 'co', 'bang', 2],
    ['vo', 'da', 'sat', 2],
    ['bang', 'co', 'rong', 2],
    ['dat', 'lua', 'dien', 2],
    ['lua', 'nuoc', 'da', 0.5],
    ['co', 'lua', 'sat', 0.5],
    ['bo', 'lua', 'vo', 0.5],
    ['dien', 'co', 'rong', 0.5],
    ['lua', 'co', 'nuoc', 1],
    ['nuoc', 'lua', 'co', 1],
    ['dat', 'lua', 'co', 1],
    ['dien', 'nuoc', 'dat', 0],   // 1 khắc + 1 vô hiệu -> 0
    ['dat', 'lua', 'gio', 0],     // 1 khắc + 1 vô hiệu -> 0
    ['vo', 'thuong', 'via', 0],   // 1 khắc + 1 vô hiệu -> 0
    ['doc', 'co', 'sat', 0],      // 1 khắc + 1 vô hiệu -> 0
    ['tri', 'vo', 'dem', 0],      // 1 khắc + 1 vô hiệu -> 0
    ['via', 'tri', 'thuong', 0],  // 1 khắc + 1 vô hiệu -> 0
    ['rong', 'rong', 'tien', 0],  // 1 khắc + 1 vô hiệu -> 0
    ['thuong', 'da', 'via', 0],   // 1 kháng + 1 vô hiệu -> 0
    [null, 'via', 'dat', 1],      // đòn không hệ (d.n) luôn ×1
    [null, 'thuong', 'gio', 1],
  ];
  for (const [a, d1, d2, du] of SONG) {
    const m = X.elMul(a, d1, d2);
    T(`song hệ ${a || 'không hệ'} -> ${d1}/${d2} = ${du}`, m === du, `ra ${m}`);
  }

  // 4) Trận thật: đòn ×0 gây đúng 0 sát thương, không phá khiên, không gây hiệu ứng xấu, không cướp nộ, không đẩy lượt
  {
    const mk = () => {
      const b = new X.Battle([
        [{ id: 'vere', lv: 20, evo: 1 }], // Điện: slot 0 rere (d.n), slot 1 nhieusong (điện + cay), slot 2 ranhe (điện + cham), slot 3 samdau (điện + te)
        [{ id: 'nghe', lv: 20, evo: 1 }], // Đất: vô hiệu Điện!
      ], X.rngFrom(7));
      const [u, v] = b.units;
      u.no = 100; u.nt = 'khong'; u.nk = {}; v.nt = 'khong'; v.nk = {};
      v.shield = 200; v.no = 50; v.fx = { hang: 2 };
      b.round = 1; b.q = [u, v]; b.log = []; b.ev = [];
      return [b, u, v];
    };
    // Đòn hệ Điện (slot 3 samdau: gây Tê 55%) đánh Đất -> ×0
    for (let s = 0; s < 30; s++) {
      const [b, u, v] = mk(); b.rnd = X.rngFrom(s + 1);
      const hp0 = v.hp;
      b.play(3, v);
      const h = b.log.find(e => e.t === 'hit');
      T('đòn ×0 gây đúng 0 sát thương', h && h.d === 0 && h.real === 0 && v.hp === hp0 && v.shield === 200, h && h.s);
      T('đòn ×0 không gây hiệu ứng xấu và không cộng nộ bị đánh', !v.fx.te && !v.fx.cham && !v.fx.cay && v.no === 50 && v.fx.hang === 2);
    }
    // Đòn phá khiên/xoá buff hệ Đất (nghe -> giamsan hoặc coi -> ...) đánh Gió -> ×0, không phá khiên / không hiệu ứng xấu
    {
      const b = new X.Battle([
        [{ id: 'coi', lv: 20, evo: 1 }], // Đất: slot 1 xayhai (đất + nut), slot 2 dethot (đất + pha khiên + cham)
        [{ id: 'dieu', lv: 20, evo: 1 }], // Gió: vô hiệu Đất!
      ], X.rngFrom(13));
      const [u, v] = b.units; u.nt = 'khong'; u.nk = {}; v.nt = 'khong'; v.nk = {};
      v.shield = 300; v.fx = { hang: 2 }; b.round = 1; b.q = [u, v]; b.log = []; b.ev = [];
      const hp0 = v.hp;
      b.play(2, v);
      const h = b.log.find(e => e.t === 'hit');
      T('đòn Đất đánh Gió: ×0, không phá khiên, không Chậm', h && h.d === 0 && v.hp === hp0 && v.shield === 300 && !v.fx.cham);
    }
    // Đòn không hệ (d.n, slot 0) đánh Đất / Gió / Vía vẫn trúng bình thường!
    {
      const [b, u, v] = mk();
      v.el = 'via'; v.el2 = 'dat'; v.shield = 0;
      const hp0 = v.hp;
      b.play(0, v);
      const h = b.log.find(e => e.t === 'hit');
      T('đòn không hệ (d.n) vẫn trúng Vía/Đất bình thường', h && h.d > 0 && v.hp < hp0 && !h.F.some(f => /vô hiệu/.test(f[0])), h && h.s);
    }
    // Song hệ trong Battle.hit(): ×2 và ×0.5 tính đúng hệ số trong F
    {
      const b = new X.Battle([[{ id: 'cualo', lv: 20, evo: 1 }], [{ id: 'mang', lv: 20, evo: 1 }]], X.rngFrom(5));
      const [u, v] = b.units; u.nt = 'khong'; u.nk = {}; v.nt = 'khong'; v.nk = {}; v.max = v.hp = 50000;
      v.el = 'co'; v.el2 = 'bang'; // Lửa đánh Cỏ/Băng = ×2
      b.round = 1; b.q = [u, v]; b.log = []; b.ev = [];
      b.play(1, v);
      const h2 = b.log.find(e => e.t === 'hit');
      T('trận thật song hệ ×2', h2 && h2.F.some(f => f[1] === 2 && /Lửa khắc Cỏ\/Băng/.test(f[0])), h2 && h2.ct);

      v.el = 'nuoc'; v.el2 = 'da'; // Lửa đánh Nước/Đá = ×0.5
      b.q = [u, v]; b.log = []; u.cd = [0, 0, 0, 0];
      b.play(1, v);
      const h05 = b.log.find(e => e.t === 'hit');
      T('trận thật song hệ ×0.5', h05 && h05.F.some(f => f[1] === 0.5 && /Nước\/Đá kháng Lửa/.test(f[0])), h05 && h05.ct);
    }
    // Máy tự đánh (think) phải tránh đòn ×0!
    for (const noise of [0, 0.3, 0.8]) {
      let dung = 0;
      for (let s = 0; s < 40; s++) {
        const b = new X.Battle([
          [{ id: 'vere', lv: 20, evo: 1 }],
          [{ id: 'nghe', lv: 20, evo: 1 }],
        ], X.rngFrom(100 + s));
        const [u, v] = b.units; u.no = 100; b.round = 1; b.q = [u, v];
        const m = b.think(noise);
        const k = u.kn[m.i], d = X.KN[k];
        if (!d.suc || d.n || X.elMul(u.el, m.v.el, m.v.el2) > 0) dung++;
      }
      T(`AI tránh đòn ×0 (noise=${noise})`, dung === 40, `${dung}/40`);
    }
    // Khi có 1 Đất và 1 Nước, AI hệ Điện chọn đánh Nước thay vì đánh Đất bằng chiêu hệ Điện
    {
      let dung = 0;
      for (let s = 0; s < 30; s++) {
        const b = new X.Battle([
          [{ id: 'vere', lv: 20, evo: 1 }],
          [{ id: 'nghe', lv: 20, evo: 1 }, { id: 'thoiloi', lv: 20, evo: 1 }],
        ], X.rngFrom(300 + s));
        const [u, dat, nuoc] = b.units; u.no = 0; b.round = 1; b.q = [u, dat, nuoc];
        const m = b.think(0);
        const d = X.KN[u.kn[m.i]];
        if (!d.suc || d.n || d.to !== 'e' || m.v !== dat) dung++;
      }
      T('AI chọn mục tiêu không bị ×0', dung === 30, `${dung}/30`);
    }
  }

  // 5) Kiểm tra giao diện: biểu tượng 18 hệ, hệ trống ẩn khỏi bộ lọc/bắt thú, hiện mờ trong Bảng khắc hệ, thẻ thú ghi rõ khắc/kháng/vô hiệu
  {
    const sv = JSON.parse(fs.readFileSync(__dirname + '/v4/save_het.json'));
    const e = env({ w: 800, h: 360, dpr: 1, nhe: 1, seed: 5, save: sv }), Y = e.X;
    await e.tick(300);
    e.daXem();
    T('không còn RING trên window', Y._ev('typeof RING') === 'undefined');
    T('không còn beats trên window', Y._ev('typeof beats') === 'undefined');
    const heCo = Y._ev('heCo()');
    T('chỉ 6 hệ có thú hiện trong heCo', heCo.length === 6 && ['nuoc', 'lua', 'co', 'dat', 'dien', 'gio'].every(k => heCo.includes(k)), heCo.join(','));
    // vẽ thử đủ 18 biểu tượng hệ không lỗi
    for (const k of ks) {
      const c = Y._ev(`icoOf('${k}', 48)`);
      T('biểu tượng hệ ' + k + ' vẽ được', !!c && c.width >= 48);
    }
    // Mục Thú: chỉ 6 nút lọc hệ, 12 hệ trống bị ẩn
    Y.go(new Y.ThuScr());
    await e.tick(500, 40);
    const locHe = Y.zones.filter(z => /^le[a-z]+$/.test(z.id)).map(z => z.id.slice(2));
    T('bộ lọc mục Thú ẩn 12 hệ trống', locHe.length === 6 && locHe.every(k => heCo.includes(k)), locHe.join(','));
    T('mục Thú có nút mở Bảng khắc hệ', !!e.zone('bhe'));

    // Mở Bảng khắc hệ và bấm thử đủ 18 hệ
    let chu = '';
    e.moiChu(s => { chu += ' ' + s; });
    await e.tap('bhe');
    await e.tick(300, 40);
    T('mở được Bảng khắc hệ', Y.modals.length === 1 && /Bảng khắc hệ/.test(Y.modals[0].title));
    for (const k of ks) {
      const z = e.zone('bh_' + k);
      T('Bảng khắc hệ có nút hệ ' + k, !!z);
      if (z) { chu = ''; await e.tap('bh_' + k); await e.tick(60, 40); T('chạm hệ ' + k + ' hiện chi tiết', chu.includes('Hệ ' + CHUAN[k].ten)); }
    }
    await e.tap('mx'); await e.tick(200, 40);

    // Trang chi tiết thú: có ghi rõ Bị khắc, Kháng, Vô hiệu
    chu = '';
    Y.go(new Y.Detail('nghe'));
    await e.tick(500, 40);
    T('thẻ thú ghi rõ Bị khắc / Kháng / Vô hiệu', chu.includes('Bị khắc:') && chu.includes('Kháng:') && chu.includes('Vô hiệu:'), chu.slice(0, 200));
    T('không có lỗi giao diện', !e.errs.length, e.errs[0] || '');
  }

  console.log(`he18: ${ok} đạt, ${bad} sai`);
  process.exit(bad ? 1 : 0);
})().catch(x => { console.error(x); process.exit(2); });
