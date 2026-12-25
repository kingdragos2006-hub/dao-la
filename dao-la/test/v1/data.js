// ===== Đảo Lá: dữ liệu (hệ, thẻ, thú, trang bị, ải) =====
// Vòng khắc: mỗi hệ đánh đau hệ đứng ngay sau nó.
const RING = ['nuoc', 'lua', 'co', 'dat', 'dien', 'gio'];
const EL = {
  nuoc: { ten: 'Nước', c: '#2f7fb8', d: '#174a73', l: '#a9d8ea', vi: 'Nước dập Lửa' },
  lua:  { ten: 'Lửa',  c: '#dd4a2a', d: '#8c2415', l: '#f9c089', vi: 'Lửa đốt Cỏ' },
  co:   { ten: 'Cỏ',   c: '#4a9a45', d: '#24592c', l: '#c4e09a', vi: 'Cỏ giữ Đất' },
  dat:  { ten: 'Đất',  c: '#a86a3a', d: '#623a1f', l: '#e6c497', vi: 'Đất hút Điện' },
  dien: { ten: 'Điện', c: '#e3a512', d: '#8a5a06', l: '#fbe58d', vi: 'Điện giật Gió' },
  gio:  { ten: 'Gió',  c: '#4fa79b', d: '#236058', l: '#c9ece0', vi: 'Gió hong Nước' },
};
const STRONG = 1.5, WEAK = 0.7;
const beats = e => RING[(RING.indexOf(e) + 1) % 6];
const elMul = (a, d) => !a ? 1 : beats(a) === d ? STRONG : beats(d) === a ? WEAK : 1;

// Hiệu ứng
const FX = {
  bong:  { ten: 'Bỏng',   xau: 1, mo: 'Mất 6% máu cuối lượt' },
  uot:   { ten: 'Ướt',    xau: 1, mo: 'Ăn thêm 30% từ thẻ Điện, dập tắt Bỏng' },
  te:    { ten: 'Tê',     xau: 1, mo: 'Mất lượt kế tiếp' },
  cham:  { ten: 'Chậm',   xau: 1, mo: 'Tốc giảm 35%' },
  nut:   { ten: 'Nứt giáp', xau: 1, mo: 'Giáp và Kháng giảm 30%' },
  cay:   { ten: 'Cay mắt', xau: 1, mo: 'Gây ít hơn 25%' },
  hang:  { ten: 'Hăng',   mo: 'Gây thêm 30%' },
  nhanh: { ten: 'Lộng gió', mo: 'Tốc tăng 30%' },
  gong:  { ten: 'Chắn đòn', mo: 'Địch phải đánh con này trước' },
  ne:    { ten: 'Né',     mo: 'Tránh hẳn đòn kế tiếp' },
  hoi:   { ten: 'Hồi',    mo: 'Hồi 8% máu cuối lượt' },
};

/* Thẻ. cost: nắng. k: 'c' = Công đấu Giáp, 'p' = Phép đấu Kháng. pow: sức mạnh %.
   to: 'e' một địch, 'E' mọi địch, 'r2'/'r3' nhiều đòn vào địch ngẫu nhiên, 'a' một bạn, 'A' cả đội, 's' bản thân.
   fx: [mã, tỉ lệ %, số lượt], fxs: hiệu ứng lên bản thân, heal/shield: % máu tối đa, sun: thêm nắng, day: đẩy lượt.
   n: 1 = thẻ không hệ. */
const CARDS = {
  // Cua Lò
  kepthan:  { ten: 'Kẹp Than', cost: 0, k: 'c', pow: 60, to: 'e', n: 1 },
  cangdo:   { ten: 'Càng Đỏ', cost: 1, k: 'c', pow: 92, to: 'e', fx: ['bong', 50, 2] },
  monaplo:  { ten: 'Mở Nắp Lò', cost: 2, k: 'c', pow: 74, to: 'E', fx: ['bong', 35, 2] },
  nungchay: { ten: 'Nung Chảy', cost: 3, k: 'c', pow: 205, to: 'e', fx: ['nut', 100, 2], ult: 1 },
  // Culi Than
  nemtan:   { ten: 'Ném Tàn', cost: 0, k: 'p', pow: 58, to: 'e', n: 1 },
  vongkhoi: { ten: 'Vòng Khói', cost: 1, k: 'p', pow: 84, to: 'e', fx: ['cay', 70, 2] },
  omthan:   { ten: 'Ôm Than', cost: 1, to: 's', fxs: ['hang', 3], shield: 14 },
  demruc:   { ten: 'Đêm Rực', cost: 3, k: 'p', pow: 118, to: 'E', fx: ['bong', 60, 2], ult: 1 },
  // Thòi Lòi
  quaybun:  { ten: 'Quẫy Bùn', cost: 0, k: 'c', pow: 58, to: 'e', n: 1 },
  phongvay: { ten: 'Phóng Vây', cost: 1, k: 'c', pow: 88, to: 'e', fx: ['uot', 100, 3] },
  nhaytrieu:{ ten: 'Nhảy Triều', cost: 2, k: 'c', pow: 136, to: 'e', fx: ['uot', 100, 3] },
  songbuom: { ten: 'Sóng Dựng Buồm', cost: 3, k: 'c', pow: 112, to: 'E', fx: ['uot', 100, 3], ult: 1 },
  // Nghé Đầm
  hucnhe:   { ten: 'Húc Nhẹ', cost: 0, k: 'c', pow: 58, to: 'e', n: 1 },
  dambun:   { ten: 'Đằm Bùn', cost: 1, to: 's', fxs: ['gong', 2], shield: 24 },
  nuocmat:  { ten: 'Nước Mát', cost: 2, to: 'A', heal: 16 },
  trauve:   { ten: 'Trâu Về', cost: 3, k: 'c', pow: 175, to: 'e', shield: 20, ult: 1 },
  // Măng
  bemang:   { ten: 'Bẹ Măng', cost: 0, k: 'p', pow: 58, to: 'e', n: 1 },
  nhumam:   { ten: 'Nhú Mầm', cost: 1, to: 'a', heal: 26, fx: ['hoi', 100, 2] },
  requan:   { ten: 'Rễ Quấn', cost: 1, k: 'p', pow: 86, to: 'e', fx: ['cham', 80, 2] },
  luytre:   { ten: 'Luỹ Tre', cost: 3, to: 'A', shield: 20, heal: 14, ult: 1 },
  // Bé Chưng
  lanvuong: { ten: 'Lăn Vuông', cost: 0, k: 'c', pow: 56, to: 'e', n: 1 },
  buoclat:  { ten: 'Buộc Lạt', cost: 1, k: 'c', pow: 74, to: 'e', fx: ['te', 30, 1] },
  goila:    { ten: 'Gói Lá', cost: 1, to: 'a', shield: 30 },
  mobanh:   { ten: 'Mở Bánh', cost: 3, to: 'A', heal: 26, fx: ['hang', 100, 2], ult: 1 },
  // Ve Rè
  rere:     { ten: 'Rè Rè', cost: 0, k: 'p', pow: 54, to: 'e', n: 1 },
  nhieusong:{ ten: 'Nhiễu Sóng', cost: 1, k: 'p', pow: 80, to: 'e', fx: ['te', 25, 1] },
  ranhe:    { ten: 'Ran Hè', cost: 2, k: 'p', pow: 72, to: 'E' },
  samdau:   { ten: 'Sấm Đầu Mùa', cost: 3, k: 'p', pow: 190, to: 'e', fx: ['te', 50, 1], ult: 1 },
  // Dê Cuộn
  huccuon:  { ten: 'Húc Cuộn', cost: 0, k: 'c', pow: 60, to: 'e', n: 1 },
  napsung:  { ten: 'Nạp Sừng', cost: 0, to: 's', fxs: ['hang', 2], sun: 1 },
  vachda:   { ten: 'Phóng Vách Đá', cost: 2, k: 'c', pow: 136, to: 'e' },
  setsung:  { ten: 'Sét Hai Sừng', cost: 3, k: 'c', pow: 112, to: 'r2', fx: ['te', 25, 1], ult: 1 },
  // Nghê Con
  cangom:   { ten: 'Cắn Gốm', cost: 0, k: 'c', pow: 58, to: 'e', n: 1 },
  trungmat: { ten: 'Trừng Mắt', cost: 1, to: 's', fxs: ['gong', 2], shield: 22 },
  giamsan:  { ten: 'Giậm Sân Đình', cost: 2, k: 'c', pow: 76, to: 'E', fx: ['nut', 40, 2] },
  giucua:   { ten: 'Giữ Cửa', cost: 3, to: 'A', shield: 28, fxs: ['gong', 2], ult: 1 },
  // Rùa Bia
  dapmai:   { ten: 'Đập Mai', cost: 0, k: 'c', pow: 56, to: 'e', n: 1 },
  khacten:  { ten: 'Khắc Tên', cost: 1, k: 'c', pow: 70, to: 'e', fx: ['nut', 100, 3] },
  biado:    { ten: 'Bia Đổ', cost: 2, k: 'c', pow: 132, to: 'e', fx: ['cham', 60, 2] },
  bangvang: { ten: 'Bảng Vàng', cost: 3, to: 'A', shield: 18, fx: ['hang', 100, 3], sun: 1, ult: 1 },
  // Diều Sáo
  quetduoi: { ten: 'Quệt Đuôi', cost: 0, k: 'p', pow: 54, to: 'e', n: 1 },
  thoidat:  { ten: 'Thổi Dạt', cost: 1, k: 'p', pow: 90, to: 'e', day: 1 },
  tiengsao: { ten: 'Tiếng Sáo', cost: 1, to: 'A', fx: ['nhanh', 100, 2], heal: 10 },
  baove:    { ten: 'Bão Về', cost: 3, k: 'p', pow: 112, to: 'E', day: 1, ult: 1 },
  // Cò Nón
  mo:       { ten: 'Mổ', cost: 0, k: 'c', pow: 56, to: 'e', crit: 20, n: 1 },
  nghiengnon:{ ten: 'Nghiêng Nón', cost: 1, to: 's', fxs: ['ne', 2], shield: 10 },
  saicanh:  { ten: 'Sải Cánh', cost: 2, k: 'c', pow: 130, to: 'e', crit: 30 },
  muathao:  { ten: 'Múa Quai Thao', cost: 3, k: 'c', pow: 84, to: 'r3', crit: 15, ult: 1 },
};

// Thú. st: máu, công, phép, giáp, kháng, tốc (mốc cấp 10). bo: bộ thẻ khi chưa tiến hoá; ult thay 1 thẻ khi tiến hoá.
const RAR = { 1: { ten: 'Thường', c: '#6d7f86', bat: 0.52, hp: 3 }, 2: { ten: 'Hiếm', c: '#2f7fb8', bat: 0.34, hp: 5 }, 3: { ten: 'Cực hiếm', c: '#c8362c', bat: 0.2, hp: 6 } };
const SPECIES = {
  cualo:   { ten: ['Cua Lò', 'Cua Nung'], el: 'lua', rar: 1, st: [308, 64, 40, 58, 46, 42], bo: ['kepthan', 'cangdo', 'monaplo'], ult: 'nungchay', starter: 1,
    ta: 'Cõng cái bếp than trên lưng đi khắp bãi. Trời lạnh ai cũng muốn làm bạn, trời nóng thì không.' },
  thoiloi: { ten: ['Thòi Lòi', 'Thòi Buồm'], el: 'nuoc', rar: 1, st: [300, 64, 46, 50, 50, 60], bo: ['quaybun', 'phongvay', 'nhaytrieu'], ult: 'songbuom', starter: 1,
    ta: 'Cá mà thích đi bộ. Mắt thò lên trời để canh ai lại gần, thấy là lặn mất.' },
  mang:    { ten: ['Măng', 'Tre Già'], el: 'co', rar: 1, st: [312, 40, 64, 54, 58, 46], bo: ['bemang', 'requan', 'nhumam'], ult: 'luytre', starter: 1,
    ta: 'Mọc sau một đêm mưa. Tre già măng mọc, nên nó cứ chờ tới lượt mình.' },
  vere:    { ten: ['Ve Rè', 'Ve Sấm'], el: 'dien', rar: 1, st: [262, 38, 66, 42, 48, 64], bo: ['rere', 'nhieusong', 'ranhe'], ult: 'samdau', starter: 1,
    ta: 'Kêu rè rè như loa hỏng. Hè tới là cả đảo khỏi ngủ trưa.' },
  nghe:    { ten: ['Nghê Con', 'Nghê Đình'], el: 'dat', rar: 1, st: [338, 62, 38, 65, 57, 39], bo: ['cangom', 'trungmat', 'giamsan'], ult: 'giucua', starter: 1,
    ta: 'Tượng đất nung giữ cổng, chán đứng yên nên đi chơi. Tối vẫn về đúng giờ.' },
  dieu:    { ten: ['Diều Sáo', 'Diều Bão'], el: 'gio', rar: 1, st: [290, 40, 68, 48, 56, 68], bo: ['quetduoi', 'thoidat', 'tiengsao'], ult: 'baove', starter: 1,
    ta: 'Đứt dây từ mùa hè năm nào, đậu lại đảo này. Gió lên là sáo tự kêu.' },
  culi:    { ten: ['Culi Than', 'Culi Hoả'], el: 'lua', rar: 2, st: [284, 42, 73, 48, 54, 50], bo: ['nemtan', 'vongkhoi', 'omthan'], ult: 'demruc',
    ta: 'Đi rất chậm, nhìn rất lâu. Ôm cục than cả ngày cho đỡ buồn tay.' },
  ngheo:   { ten: ['Nghé Đầm', 'Trâu Đầm'], el: 'nuoc', rar: 2, st: [366, 60, 42, 60, 58, 36], bo: ['hucnhe', 'dambun', 'nuocmat'], ult: 'trauve',
    ta: 'Đằm một buổi là nước ao đầy lên một gang. Không ai biết vì sao.' },
  de:      { ten: ['Dê Cuộn', 'Dê Sét'], el: 'dien', rar: 2, st: [276, 68, 42, 48, 46, 60], bo: ['huccuon', 'vachda', 'napsung'], ult: 'setsung',
    ta: 'Sừng quấn như cuộn dây đồng. Leo vách càng cao thì sừng càng nổ lách tách.' },
  co:      { ten: ['Cò Nón', 'Cò Quai Thao'], el: 'gio', rar: 2, st: [268, 69, 44, 46, 50, 70], bo: ['mo', 'saicanh', 'nghiengnon'], ult: 'muathao',
    ta: 'Đội nón đứng một chân giữa ruộng, tưởng bù nhìn. Tới gần mới biết nó đang nhìn mình.' },
  chung:   { ten: ['Bé Chưng', 'Cụ Chưng'], el: 'co', rar: 3, st: [384, 63, 50, 66, 64, 36], bo: ['lanvuong', 'buoclat', 'goila'], ult: 'mobanh',
    ta: 'Vuông vức, buộc bốn dây, thơm mùi lá. Rất ghét bị rủ đi luộc.' },
  rua:     { ten: ['Rùa Bia', 'Rùa Bảng Vàng'], el: 'dat', rar: 3, st: [372, 64, 48, 72, 60, 32], bo: ['dapmai', 'khacten', 'biado'], ult: 'bangvang',
    ta: 'Đội tấm bia ghi tên người đỗ. Mùa thi được xoa đầu nhiều tới mòn cả trán.' },
};
const SP_IDS = Object.keys(SPECIES);
const EVO_LV = 8, LV_CAP = 20, EVO_MUL = 1.2;
// Bộ 6 thẻ: thẻ gốc x3 (x2 sau tiến hoá), hai thẻ còn lại, và thẻ lớn sau tiến hoá
const deckOf = (id, evo) => { const s = SPECIES[id], [a, b, c] = s.bo; return evo ? [a, a, b, b, c, s.ult] : [a, a, a, b, b, c]; };

// Trang bị
const SLOT = {
  vong: { ten: 'Vòng', mains: ['cong'] },
  ao:   { ten: 'Áo', mains: ['mau', 'thu'] },
  guoc: { ten: 'Guốc', mains: ['toc'] },
};
const LINE = {
  cong: { ten: 'Công và Phép', b: 6, up: 1.5 }, mau: { ten: 'Máu', b: 7, up: 1.7 }, thu: { ten: 'Giáp và Kháng', b: 8, up: 1.9 },
  toc: { ten: 'Tốc', b: 5, up: 1.1 }, chi: { ten: 'Chí mạng', b: 5, up: 0 },
};
const SETS = {
  rom: { ten: 'Lửa Rơm', c: '#dd4a2a', h2: 'Gây thêm 8%', h3: '2 vòng đầu gây thêm 20%' },
  gom: { ten: 'Gốm Cổ', c: '#a86a3a', h2: 'Máu +10%', h3: 'Vào trận có khiên 18% máu' },
  bac: { ten: 'Gió Bấc', c: '#4fa79b', h2: 'Tốc +8%', h3: 'Chí mạng +15%' },
};
const QUAL = { 1: { ten: 'Thường', c: '#7d8a8c' }, 2: { ten: 'Tốt', c: '#2f7fb8' }, 3: { ten: 'Xịn', c: '#d99a12' } };
const GEAR_CAP = 6, BAG_CAP = 30;

// Vùng và ải. foe: [thú, cấp, đã tiến hoá, hệ số máu; trên 1 là trùm]; hiem: [thú, tỉ lệ] có thể thay con cuối
const AREAS = [
  { ten: 'Bãi Sương', sc: 'suong' }, { ten: 'Vịnh Nồm', sc: 'nom' }, { ten: 'Đỉnh Sấm Khan', sc: 'sam' },
];
const STAGES = [
  { ten: 'Bờ Cỏ', a: 0, foe: [['mang', 1, 0, 0.72], ['vere', 1, 0, 0.72], ['dieu', 1, 0, 0.72]] },
  { ten: 'Ruộng Cạn', a: 0, foe: [['thoiloi', 2, 0, 0.85], ['nghe', 2, 0, 0.85], ['cualo', 2, 0, 0.85]] },
  { ten: 'Cổng Gạch', a: 0, foe: [['cualo', 3], ['dieu', 4], ['nghe', 3]], hiem: ['co', 35] },
  { ten: 'Ao Làng', a: 0, boss: 1, foe: [['thoiloi', 4], ['ngheo', 6, 0, 1.55], ['mang', 4]] },
  { ten: 'Bãi Lầy', a: 1, foe: [['thoiloi', 6], ['co', 7], ['vere', 6]] },
  { ten: 'Đầm Sen', a: 1, foe: [['mang', 8], ['ngheo', 8], ['dieu', 8]], hiem: ['culi', 45] },
  { ten: 'Sân Đình', a: 1, foe: [['nghe', 9, 1], ['culi', 9], ['cualo', 9, 1]], hiem: ['rua', 40] },
  { ten: 'Cầu Gió', a: 1, boss: 1, foe: [['dieu', 8, 1], ['co', 10, 1, 1.22], ['vere', 8, 1]] },
  { ten: 'Vách Dê', a: 2, foe: [['de', 12], ['culi', 12], ['ngheo', 12]] },
  { ten: 'Rừng Than', a: 2, foe: [['cualo', 13, 1], ['de', 13], ['mang', 13, 1]], hiem: ['chung', 40] },
  { ten: 'Đường Mây', a: 2, foe: [['vere', 13, 1], ['co', 14, 1], ['thoiloi', 13, 1]], hiem: ['rua', 35] },
  { ten: 'Đỉnh Sấm', a: 2, boss: 1, foe: [['rua', 14, 1], ['de', 16, 1, 1.25], ['chung', 14, 1]] },
];
const expNeed = lv => Math.round(16 * Math.pow(lv, 1.35) / 2) * 2;
const LA_GIA = 40; // giá một lá trắng
