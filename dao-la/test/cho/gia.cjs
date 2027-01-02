// Kiểm tra bảng giá Phiên Chợ: đồ Khá đắt >= 4 lần bán lại; Quý/Hiếm/Báu không bán sẵn; không có vòng mua -> bán, mua -> rã, mua -> ghép -> bán, hay mua -> nâng -> bán nào ra lời; không cho bán/rã đồ đang đeo.
// node test/cho/gia.cjs
const env = require('../env.cjs');
const e = env({ w: 926, h: 340, dpr: 1, nhe: 1, seed: 7 }), X = e.X;
const A = k => X.lay(k);
const [SLOT, SETS, QUAL, QUA, Q_IDS, sellOf, raOf, upCost, ghepGia, ghepGear, equip, wornBy, GEAR_CAP] =
  ['SLOT', 'SETS', 'QUAL', 'QUA', 'Q_IDS', 'sellOf', 'raOf', 'upCost', 'ghepGia', 'ghepGear', 'equip', 'wornBy', 'GEAR_CAP'].map(A);
const { choGiaDo, choBoMo, choMuaQua, choMuaDo, choBanNhieu, choRaNhieu } = X;

let ok = 0, bad = 0;
const T = (ten, dk, ct = '') => { if (dk) ok++; else { bad++; console.log('HỎNG:', ten, ct); } };

// 1) Giá đồ theo bậc: chỉ bán bậc 1 và 2; bậc 3/4/5 không bán sẵn; Khá >= 4x bán lại
T('đồ Thường có giá dương', choGiaDo(1) > 0, choGiaDo(1));
T('đồ Khá có giá dương', choGiaDo(2) > 0, choGiaDo(2));
for (const q of [3, 4, 5]) {
  T('bậc ' + q + ' (' + QUAL[q].ten + ') không bán sẵn', choGiaDo(q) === 0, choGiaDo(q));
}
const banKha = sellOf({ q: 2, lv: 0 });
T('đồ Khá đắt hơn tiền bán lại ít nhất 4 lần', choGiaDo(2) >= banKha * 4, choGiaDo(2) + ' vs 4×' + banKha);
const banThuong = sellOf({ q: 1, lv: 0 });
T('đồ Thường đắt hơn tiền bán lại ít nhất 4 lần', choGiaDo(1) >= banThuong * 4, choGiaDo(1) + ' vs 4×' + banThuong);

// 2) Mọi món Quà quê: giá dương, mua trừ đúng xu, không thể bán lấy xu
for (const k of Q_IDS) {
  const S = X.newSave();
  S.xu = 500;
  const q0 = S.qua[k] || 0;
  T('quà ' + k + ' có giá dương', QUA[k].gia > 0, QUA[k].gia);
  T('mua quà ' + k + ' thành công', choMuaQua(S, k) && S.xu === 500 - QUA[k].gia && S.qua[k] === q0 + 1);
  S.xu = QUA[k].gia - 1;
  T('thiếu xu không mua được quà ' + k, !choMuaQua(S, k));
}

// 3) Mọi tổ hợp (ô đeo x bộ x bậc) & kiểm tra mọi vòng mua->bán, mua->rã, mua->ghép->bán, mua->nâng->bán
const r = X.rngFrom(42);
for (const clear of [0, 4, 8, 12]) {
  const S = X.newSave();
  S.clear = clear;
  S.xu = 1e6;
  const mo = choBoMo(S);
  for (const bo of Object.keys(SETS)) {
    const phaiMo = SETS[bo].a <= Math.min(2, Math.floor(clear / 4));
    T('bộ ' + bo + ' mở đúng vùng (clear=' + clear + ')', mo.includes(bo) === phaiMo);
    for (const o of Object.keys(SLOT)) {
      // Không bao giờ mua được bậc 3, 4, 5
      for (const q of [3, 4, 5]) {
        T('chặn mua bậc ' + q + ' (' + o + '/' + bo + ')', choMuaDo(S, o, bo, q, r) === null);
      }
      for (const q of [1, 2]) {
        if (!phaiMo) {
          T('chặn mua bộ chưa mở ' + bo, choMuaDo(S, o, bo, q, r) === null);
          continue;
        }
        const xu0 = S.xu;
        const g = choMuaDo(S, o, bo, q, r);
        T('mua ' + o + '/' + bo + ' q' + q + ' thành công', !!g && g.o === o && g.bo === bo && g.q === q && S.xu === xu0 - choGiaDo(q));
        // Vòng mua -> bán: luôn lỗ xu
        const gia = choGiaDo(q), ban = sellOf(g);
        T('mua->bán ' + o + '/' + bo + ' q' + q + ' không ra lời', ban < gia, ban + ' vs ' + gia);
        const kqBan = choBanNhieu(S, [g.id]);
        T('bán lại hoàn đúng tiền và vẫn lỗ', kqBan.n === 1 && kqBan.xu === ban && S.xu === xu0 - gia + ban && S.xu < xu0);
        // Vòng mua -> rã: mất xu, ra đá mài (không có đường đổi đá mài ra xu)
        const xu1 = S.xu, mai1 = S.mai;
        const g2 = choMuaDo(S, o, bo, q, r);
        const kqRa = choRaNhieu(S, [g2.id]);
        T('mua->rã mất xu và ra đúng đá mài', kqRa.n === 1 && kqRa.mai === raOf(g2) && S.xu === xu1 - gia && S.mai === mai1 + raOf(g2));
        // Vòng mua 3 món -> ghép lên bậc -> bán: luôn lỗ lớn
        const phiGhep = ghepGia({ q }).xu;
        const banSauGhep = sellOf({ q: q + 1, lv: 0 });
        T('mua 3 món -> ghép -> bán không ra lời (q' + q + ')', banSauGhep < gia * 3 + phiGhep, banSauGhep + ' vs ' + (gia * 3 + phiGhep));
        // Vòng mua -> nâng lên mọi cấp -> bán: luôn lỗ
        let phiNang = gia;
        for (let lv = 0; lv < GEAR_CAP; lv++) {
          phiNang += upCost({ q, lv });
          const banLv = sellOf({ q, lv: lv + 1 });
          T('mua -> nâng +' + (lv + 1) + ' -> bán không ra lời (q' + q + ')', banLv < phiNang, banLv + ' vs ' + phiNang);
        }
      }
    }
  }
}

// 4) Không cho bán hoặc rã đồ đang đeo
{
  const S = X.newSave();
  S.clear = 12; S.xu = 1000;
  X.addThu(S, 'mang', 10); X.addThu(S, 'nghe', 10); X.addThu(S, 'dieu', 10);
  S.team = ['mang', 'nghe', 'dieu'];
  const g1 = choMuaDo(S, 'vong', 'rom', 1, r);
  const g2 = choMuaDo(S, 'ao', 'gom', 2, r);
  equip(S, 'mang', g1);
  T('g1 đang được mang đeo', wornBy(S, g1.id) === 'mang');
  const b1 = choBanNhieu(S, [g1.id, g2.id]);
  T('chỉ bán g2, không bán g1 đang đeo', b1.n === 1 && S.bag.some(k => k.id === g1.id) && !S.bag.some(k => k.id === g2.id));
  const r1 = choRaNhieu(S, [g1.id]);
  T('không rã được g1 đang đeo', r1.n === 0 && S.bag.some(k => k.id === g1.id));
}

console.log('giá phiên chợ:', ok, 'đạt,', bad, 'hỏng');
process.exit(bad ? 1 : 0);
