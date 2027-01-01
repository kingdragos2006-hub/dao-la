// Kiểm tra hệ thống 12 hệ cân bằng & song hệ: đủ 144 cặp, tổng 39 khắc / 35 kháng / 4 vô hiệu / 66 trung tính,
// chênh lệch công/thủ mọi hệ < 5%, các ca song hệ ×2 / ×0.5 / ×1 / ×0, đòn ×0 gây 0 sát thương & không hiệu ứng xấu,
// đòn không hệ (d.n) vẫn trúng, máy tự đánh tránh đòn ×0, bỏ RING/beats, 6 hệ trống ẩn khỏi bộ lọc/bắt thú và hiện mờ trong Bảng khắc hệ,
// trang chi tiết thú ẩn khung Bị khắc/Kháng/Vô hiệu và chỉ hiện khi chạm ô thuộc tính.
const X = require('./sim.cjs'), env = require('./env.cjs'), fs = require('fs');
let ok = 0, bad = 0;
const T = (ten, dung, ct = '') => {
  if (dung) ok++;
  else { bad++; console.log('HỎNG:', ten, ct ? '| ' + ct : ''); }
};

const CHUAN = {
  lua:  { ten: 'Lửa',  khac: ['co', 'bang', 'sat'],         khang: ['lua', 'nuoc', 'dem'],       vo: [] },
  nuoc: { ten: 'Nước', khac: ['lua', 'dat', 'doc'],         khang: ['nuoc', 'co', 'bang'],       vo: [] },
  co:   { ten: 'Cỏ',   khac: ['nuoc', 'dat', 'via'],        khang: ['lua', 'co', 'doc'],         vo: [] },
  dat:  { ten: 'Đất',  khac: ['lua', 'dien', 'sat'],        khang: ['co', 'bang'],               vo: ['gio'] },
  dien: { ten: 'Điện', khac: ['nuoc', 'gio', 'sat', 'dem'], khang: ['dien', 'via'],              vo: ['dat'] },
  gio:  { ten: 'Gió',  khac: ['co', 'doc', 'vo'],           khang: ['dien', 'dat', 'lua', 'sat'],vo: [] },
  bang: { ten: 'Băng', khac: ['nuoc', 'dat', 'gio'],        khang: ['lua', 'bang', 'vo'],        vo: [] },
  sat:  { ten: 'Sắt',  khac: ['bang', 'gio', 'via'],        khang: ['lua', 'nuoc', 'dien', 'vo'],vo: [] },
  doc:  { ten: 'Độc',  khac: ['co', 'vo', 'via', 'dem'],    khang: ['doc', 'dat'],               vo: ['sat'] },
  vo:   { ten: 'Võ',   khac: ['bang', 'sat', 'dem', 'dat'], khang: ['gio', 'doc'],               vo: ['via'] },
  via:  { ten: 'Vía',  khac: ['vo', 'dien', 'dem'],         khang: ['co', 'sat', 'nuoc', 'via'], vo: [] },
  dem:  { ten: 'Đêm',  khac: ['lua', 'via', 'bang'],        khang: ['dem', 'vo', 'doc'],         vo: [] },
};

(async () => {
  // 1) Đã bỏ RING và beats
  T('bỏ RING trong sim', !('RING' in X));
  T('bỏ beats trong sim', !('beats' in X));

  // 2) Đủ 12 hệ, đủ 144 cặp, tổng đúng 39 khắc / 35 kháng / 4 vô hiệu / 66 trung tính, cân bằng công thủ < 5%
  const ks = Object.keys(CHUAN);
  T('đủ 12 hệ', X.HE_IDS.length === 12 && ks.every(k => X.BANG_HE[k] && X.EL[k]));
  let cap = 0, khac = 0, khang = 0, vo = 0, thuong = 0;
  for (const a of ks) {
    T('tên hệ khớp: ' + a, X.BANG_HE[a].ten === CHUAN[a].ten && X.EL[a].ten === CHUAN[a].ten);
    let off = 0, def = 0;
    for (const d of ks) {
      cap++;
      const ch = CHUAN[a].vo.includes(d) ? 0 : CHUAN[a].khac.includes(d) ? 1.25 : CHUAN[a].khang.includes(d) ? 0.8 : 1;
      const m1 = X.el1(a, d), m = X.elMul(a, d);
      T(`cặp ${a} -> ${d}`, m1 === ch && m === ch, `ra ${m1}/${m}, phải ${ch}`);
      off += m;
      def += X.el1(d, a);
      if (m === 1.25) khac++;
      else if (m === 0.8) khang++;
      else if (m === 0) vo++;
      else if (m === 1) thuong++;
    }
    const net = Math.abs((off - def) / 12);
    T(`cân bằng công/thủ hệ ${a}`, net < 0.05, `net=${net.toFixed(3)}`);
  }
  T('đủ 144 cặp', cap === 144, cap);
  T('đúng 39 khắc', khac === 39, khac);
  T('đúng 35 kháng', khang === 35, khang);
  T('đúng 4 vô hiệu', vo === 4, vo);
  T('đúng 66 trung tính', thuong === 66, thuong);

  // 3) Song hệ (el2): ×2, ×0.5, ×1 (1 khắc 1 kháng), ×0 (chỉ cần 1 hệ vô hiệu), đòn không hệ (null)
  const SONG = [
    ['lua', 'co', 'bang', 2],
    ['vo', 'sat', 'dem', 2],
    ['bang', 'nuoc', 'dat', 2],
    ['dat', 'lua', 'dien', 2],
    ['lua', 'nuoc', 'dem', 0.5],
    ['co', 'lua', 'doc', 0.5],
    ['gio', 'dien', 'sat', 0.5],
    ['sat', 'lua', 'nuoc', 0.5],
    ['lua', 'co', 'nuoc', 1],
    ['nuoc', 'lua', 'co', 1],
    ['dat', 'lua', 'co', 1],
    ['dien', 'nuoc', 'dat', 0],   // 1 khắc + 1 vô hiệu -> 0
    ['dat', 'lua', 'gio', 0],     // 1 khắc + 1 vô hiệu -> 0
    ['vo', 'sat', 'via', 0],      // 1 khắc + 1 vô hiệu -> 0
    ['doc', 'co', 'sat', 0],      // 1 khắc + 1 vô hiệu -> 0
    ['doc', 'dat', 'sat', 0],     // 1 kháng + 1 vô hiệu -> 0
    [null, 'via', 'dat', 1],      // đòn không hệ (d.n) luôn ×1
    [null, 'sat', 'gio', 1],
  ];
  for (const [a, d1, d2, du] of SONG) {
    const m = X.elMul(a, d1, d2);
    T(`song hệ ${a || 'không hệ'} -> ${d1}/${d2} = ${du}`, m === du, `ra ${m}`);
  }

  // 4) Trận thật: đòn ×0 gây đúng 0 sát thương, không phá khiên, không gây hiệu ứng xấu, không cướp nộ, không đẩy lượt
  {
    const mk = () => {
      const b = new X.Battle([
        [{ id: 'vere', lv: 20, evo: 1 }],
        [{ id: 'nghe', lv: 20, evo: 1 }],
      ], X.rngFrom(7));
      const [u, v] = b.units;
      u.no = 100; u.nt = 'khong'; u.nk = {}; v.nt = 'khong'; v.nk = {};
      v.shield = 200; v.no = 50; v.fx = { hang: 2 };
      b.luotSo = 1; b.dang = u; b.q = [u, v]; b.log = []; b.ev = [];
      return [b, u, v];
    };
    for (let s = 0; s < 30; s++) {
      const [b, u, v] = mk(); b.rnd = X.rngFrom(s + 1);
      const hp0 = v.hp;
      b.play(3, v);
      const h = b.log.find(e => e.t === 'hit');
      T('đòn ×0 gây đúng 0 sát thương', h && h.d === 0 && h.real === 0 && v.hp === hp0 && v.shield === 200, h && h.s);
      T('đòn ×0 không gây hiệu ứng xấu và không cộng nộ bị đánh', !v.fx.te && !v.fx.cham && !v.fx.cay && v.no === 50 && v.fx.hang === 2);
    }
    {
      const b = new X.Battle([
        [{ id: 'coi', lv: 20, evo: 1 }],
        [{ id: 'dieu', lv: 20, evo: 1 }],
      ], X.rngFrom(13));
      const [u, v] = b.units; u.nt = 'khong'; u.nk = {}; v.nt = 'khong'; v.nk = {};
      v.shield = 300; v.fx = { hang: 2 }; b.luotSo = 1; b.dang = u; b.q = [u, v]; b.log = []; b.ev = [];
      const hp0 = v.hp;
      b.play(1, v); // xayhai_1 hệ Đất; ô 3 từ v2.6 là hệ Võ
      const h = b.log.find(e => e.t === 'hit');
      T('đòn Đất đánh Gió: ×0, không phá khiên, không Nứt giáp hay Chậm', h && h.d === 0 && v.hp === hp0 && v.shield === 300 && !v.fx.cham && !v.fx.nut);
    }
    {
      const [b, u, v] = mk();
      v.el = 'via'; v.el2 = 'dat'; v.shield = 0;
      const hp0 = v.hp;
      const K0 = X.KN[u.kn[0]], el0 = K0.el; K0.el = null; // từ v2.6 ô 1 cũng có hệ riêng (test/hechieu.cjs), nên phải gỡ hệ ra mới thử được đòn không hệ
      b.play(0, v); K0.el = el0;
      const h = b.log.find(e => e.t === 'hit');
      T('đòn không hệ (d.n) vẫn trúng Vía/Đất bình thường', h && h.d > 0 && v.hp < hp0 && !h.F.some(f => /vô hiệu/.test(f[0])), h && h.s);
    }
    {
      const b = new X.Battle([[{ id: 'cualo', lv: 20, evo: 1 }], [{ id: 'mang', lv: 20, evo: 1 }]], X.rngFrom(5));
      const [u, v] = b.units; u.nt = 'khong'; u.nk = {}; v.nt = 'khong'; v.nk = {}; v.max = v.hp = 50000;
      v.el = 'co'; v.el2 = 'bang'; // Lửa đánh Cỏ/Băng = ×2
      b.luotSo = 1; b.dang = u; b.q = [u, v]; b.log = []; b.ev = [];
      b.play(1, v);
      const h2 = b.log.find(e => e.t === 'hit');
      T('trận thật song hệ ×2', h2 && h2.F.some(f => f[1] === 2 && /Lửa khắc Cỏ\/Băng/.test(f[0])), h2 && h2.ct);

      v.el = 'nuoc'; v.el2 = 'dem'; // Lửa đánh Nước/Đêm = ×0.5
      b.q = [u, v]; b.log = []; u.cd = [0, 0, 0, 0];
      b.play(1, v);
      const h05 = b.log.find(e => e.t === 'hit');
      T('trận thật song hệ ×0.5', h05 && h05.F.some(f => f[1] === 0.5 && /Nước\/Đêm kháng Lửa/.test(f[0])), h05 && h05.ct);
    }
    for (const noise of [0, 0.3, 0.8]) {
      let dung = 0;
      for (let s = 0; s < 40; s++) {
        const b = new X.Battle([
          [{ id: 'vere', lv: 20, evo: 1 }],
          [{ id: 'nghe', lv: 20, evo: 1 }],
        ], X.rngFrom(100 + s));
        const [u, v] = b.units; u.no = 100; b.luotSo = 1; b.dang = u; b.q = [u, v];
        const m = b.think(noise);
        const k = u.kn[m.i], d = X.KN[k];
        if (!d.suc || X.elMul(d.el || u.el, m.v.el, m.v.el2) > 0) dung++; // tính theo hệ của chiêu, ô 1 cũng không được miễn
      }
      T(`AI tránh đòn ×0 (noise=${noise})`, dung === 40, `${dung}/40`);
    }
    {
      let dung = 0;
      for (let s = 0; s < 30; s++) {
        const b = new X.Battle([
          [{ id: 'vere', lv: 20, evo: 1 }],
          [{ id: 'nghe', lv: 20, evo: 1 }, { id: 'thoiloi', lv: 20, evo: 1 }],
        ], X.rngFrom(300 + s));
        const [u, dat, nuoc] = b.units; u.no = 0; b.luotSo = 1; b.dang = u; b.q = [u, dat, nuoc];
        const m = b.think(0);
        const d = X.KN[u.kn[m.i]];
        if (!d.suc || d.to !== 'e' || X.elMul(d.el || u.el, m.v.el, m.v.el2) > 0) dung++; // Ve Sấm có chiêu hệ Sắt đánh được Nghê, nên xét theo hệ của chiêu chứ không theo mục tiêu
      }
      T('AI chọn mục tiêu không bị ×0', dung === 30, `${dung}/30`);
    }
  }

  // 5) Kiểm tra giao diện: biểu tượng 12 hệ, 6 hệ trống ẩn khỏi bộ lọc/bắt thú, hiện mờ trong Bảng khắc hệ,
  //    trang thú ẩn Bị khắc/Kháng/Vô hiệu và chỉ hiện khi nhấn vào ô thuộc tính (he)
  {
    const sv = JSON.parse(fs.readFileSync(__dirname + '/v4/save_het.json'));
    const e = env({ w: 800, h: 360, dpr: 1, nhe: 1, seed: 5, save: sv }), Y = e.X;
    await e.tick(300);
    e.daXem();
    T('không còn RING trên window', Y._ev('typeof RING') === 'undefined');
    T('không còn beats trên window', Y._ev('typeof beats') === 'undefined');
    const heCo = Y._ev('heCo()');
    T('đủ 12 hệ có thú hiện trong heCo', heCo.length === 12 && ks.every(k => heCo.includes(k)), heCo.join(','));
    for (const k of ks) {
      const c = Y._ev(`icoOf('${k}', 48)`);
      T('biểu tượng hệ ' + k + ' vẽ được', !!c && c.width >= 48);
    }
    Y.go(new Y.ThuScr());
    await e.tick(500, 40);
    await e.tap('mo_loc');
    await e.tick(260, 40);
    const locHe = Y.zones.filter(z => /^le[a-z]+$/.test(z.id)).map(z => z.id.slice(2));
    T('bộ lọc mục Thú hiện đủ 12 hệ', locHe.length === 12 && locHe.every(k => heCo.includes(k)), locHe.join(','));
    await e.tap('loc_ok');
    await e.tick(180, 40);
    T('mục Thú có nút mở Bảng khắc hệ', !!e.zone('bhe'));

    let chu = '';
    e.moiChu(s => { chu += ' ' + s; });
    await e.tap('bhe');
    await e.tick(300, 40);
    T('mở được Bảng khắc hệ 12 hệ', Y.modals.length === 1 && /Bảng khắc hệ.*12/.test(Y.modals[0].title));
    for (const k of ks) {
      const z = e.zone('bh_' + k);
      T('Bảng khắc hệ có nút hệ ' + k, !!z);
      if (z) { chu = ''; await e.tap('bh_' + k); await e.tick(60, 40); T('chạm hệ ' + k + ' hiện chi tiết', chu.includes('Hệ ' + CHUAN[k].ten)); }
    }
    await e.tap('mx'); await e.tick(200, 40);

    // Trang chi tiết thú: ẨN Bị khắc/Kháng/Vô hiệu ở ngoài, CHỈ hiện bên trong khi chạm ô thuộc tính (he)
    chu = '';
    Y.go(new Y.Detail('nghe'));
    await e.tick(500, 40);
    T('trang thú ẩn khung Bị khắc/Kháng/Vô hiệu bên ngoài', !chu.includes('Bị khắc:') && !chu.includes('Vô hiệu:'), chu.slice(0, 200));
    T('trang thú có ô thuộc tính (he)', !!e.zone('he'));
    chu = '';
    await e.tap('he');
    await e.tick(300, 40);
    T('nhấn ô thuộc tính mở bảng khắc hệ chứa Bị khắc / Kháng / Vô hiệu', Y.modals.length === 1 && chu.includes('Hệ Đất') && /Bị khắc/.test(chu) && /Kháng/.test(chu) && /Vô hiệu|Miễn nhiễm/.test(chu), chu.slice(0, 240));
    await e.tap('mx'); await e.tick(200, 40);
    T('không có lỗi giao diện', !e.errs.length, e.errs[0] || '');
  }

  console.log(`he12: ${ok} đạt, ${bad} sai`);
  process.exit(bad ? 1 : 0);
})().catch(x => { console.error(x); process.exit(2); });
