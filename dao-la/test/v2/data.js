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
  gai:   { ten: 'Dội đòn', mo: 'Ai đánh trúng thì dội lại 30%' },
};

/* Thẻ. cost: nắng. k: 'c' = Công đấu Giáp, 'p' = Phép đấu Kháng. pow: sức mạnh %.
   to: 'e' một địch, 'E' mọi địch, 'r2'/'r3' nhiều đòn vào địch ngẫu nhiên, 'a' một bạn, 'A' cả đội, 's' bản thân.
   fx: [mã, tỉ lệ %, số lượt], fxs: hiệu ứng lên bản thân, heal/shield: % máu tối đa, sun: thêm nắng, day: đẩy lượt.
   n: 1 = thẻ không hệ.
   lan: đánh nhiều nhát vào một con, hut: % sát thương đổi thành máu, trom: lấy nắng của địch, sach: gỡ hiệu ứng xấu,
   ket: % đau thêm khi địch dưới nửa máu, pha: phá khiên trước khi đánh, keo: bạn đó được đi ngay sau. */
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
  setsung:  { ten: 'Sét Hai Sừng', cost: 3, k: 'c', pow: 118, to: 'r2', fx: ['te', 25, 1], ult: 1 },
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
  // Niêu Con
  govung:   { ten: 'Gõ Vung', cost: 0, k: 'p', pow: 54, to: 'e', n: 1 },
  xoicom:   { ten: 'Xới Cơm', cost: 1, to: 'a', heal: 24, sach: 1 },
  phahoi:   { ten: 'Phà Hơi', cost: 1, k: 'p', pow: 82, to: 'e', fx: ['bong', 70, 2] },
  daynieu:  { ten: 'Đầy Niêu', cost: 3, to: 'A', heal: 24, fx: ['hoi', 100, 2], ult: 1 },
  // Đèn Xếp
  xepgiay:  { ten: 'Xếp Giấy', cost: 0, k: 'p', pow: 58, to: 'e', n: 1 },
  bongngua: { ten: 'Bóng Ngựa', cost: 1, k: 'p', pow: 52, to: 'r2', fx: ['bong', 35, 2] },
  thapnen:  { ten: 'Thắp Nến', cost: 1, to: 'a', fx: ['hang', 100, 2], shield: 10 },
  demram:   { ten: 'Đêm Rằm', cost: 3, k: 'p', pow: 82, to: 'r3', fx: ['bong', 60, 2], ult: 1 },
  // Thúng Chai
  maicheo:  { ten: 'Gõ Mái Chèo', cost: 0, k: 'c', pow: 58, to: 'e', n: 1 },
  upthung:  { ten: 'Úp Thúng', cost: 1, to: 'A', shield: 13 },
  lacthung: { ten: 'Lắc Thúng', cost: 2, k: 'c', pow: 72, to: 'E', fx: ['uot', 100, 3] },
  matthuyen:{ ten: 'Mắt Thuyền Mở', cost: 3, k: 'c', pow: 160, to: 'e', fx: ['uot', 100, 3], shield: 24, ult: 1 },
  // Mực Nghiên
  chammuc:  { ten: 'Chấm Mực', cost: 0, k: 'p', pow: 58, to: 'e', n: 1 },
  xinchu:   { ten: 'Xin Chữ', cost: 1, k: 'p', pow: 80, to: 'e', trom: 1 },
  vaymuc:   { ten: 'Vẩy Mực', cost: 2, k: 'p', pow: 72, to: 'E', fx: ['cay', 40, 2] },
  muabut:   { ten: 'Múa Bút', cost: 3, k: 'p', pow: 180, to: 'e', ket: 40, ult: 1 },
  // Bắp Chuối
  nemvo:    { ten: 'Ném Vỏ', cost: 0, k: 'c', pow: 58, to: 'e', n: 1 },
  votron:   { ten: 'Vỏ Trơn', cost: 1, k: 'c', pow: 86, to: 'e', fx: ['cham', 80, 2] },
  quatla:   { ten: 'Quật Tàu Lá', cost: 2, k: 'c', pow: 76, to: 'E' },
  rungbuong:{ ten: 'Rụng Cả Buồng', cost: 3, k: 'c', pow: 78, to: 'r3', hut: 35, ult: 1 },
  // Trầu Têm
  quetvoi:  { ten: 'Quệt Vôi', cost: 0, k: 'p', pow: 56, to: 'e', n: 1 },
  moitrau:  { ten: 'Mời Trầu', cost: 1, to: 'a', heal: 18, fx: ['hang', 100, 2] },
  caymoi:   { ten: 'Cay Môi', cost: 1, k: 'p', pow: 80, to: 'e', hut: 50 },
  canhphuong:{ ten: 'Cánh Phượng', cost: 3, to: 'A', heal: 18, shield: 14, fx: ['nhanh', 100, 2], ult: 1 },
  // Loa Con
  aloalo:   { ten: 'A Lô A Lô', cost: 0, k: 'p', pow: 56, to: 'e', n: 1 },
  tiendien: { ten: 'Thu Tiền Điện', cost: 1, k: 'p', pow: 76, to: 'e', trom: 1 },
  namgio:   { ten: 'Năm Giờ Sáng', cost: 1, to: 'A', fx: ['nhanh', 100, 2], sach: 1 },
  caphuong: { ten: 'Cả Phường Ơi', cost: 3, k: 'p', pow: 84, to: 'E', fx: ['te', 22, 1], ult: 1 },
  // Cóc Tía
  luoidai:  { ten: 'Lưỡi Dài', cost: 0, k: 'c', pow: 58, to: 'e', n: 1 },
  nghienrang:{ ten: 'Nghiến Răng', cost: 1, to: 's', fxs: ['gai', 3], shield: 20 },
  trongtroi:{ ten: 'Gõ Trống Trời', cost: 2, k: 'c', pow: 74, to: 'E', fx: ['te', 15, 1] },
  kientroi: { ten: 'Kiện Trời', cost: 3, k: 'c', pow: 178, to: 'e', fx: ['te', 60, 1], ult: 1 },
  // Heo Đất
  uimom:    { ten: 'Ủi Mõm', cost: 0, k: 'c', pow: 58, to: 'e', n: 1 },
  boong:    { ten: 'Bỏ Ống', cost: 0, to: 's', shield: 12, sun: 1 },
  lanlongloc:{ ten: 'Lăn Lông Lốc', cost: 2, k: 'c', pow: 134, to: 'e', fx: ['nut', 50, 2] },
  dapheo:   { ten: 'Đập Heo', cost: 3, k: 'c', pow: 104, to: 'E', sun: 2, ult: 1 },
  // Cối Đá
  nghienhat:{ ten: 'Nghiến Hạt', cost: 0, k: 'c', pow: 58, to: 'e', n: 1 },
  xayhai:   { ten: 'Xay Hai Vòng', cost: 1, k: 'c', pow: 45, to: 'e', lan: 2 },
  dethot:   { ten: 'Đè Thớt', cost: 2, k: 'c', pow: 128, to: 'e', fx: ['cham', 60, 2] },
  xaytoiben:{ ten: 'Xay Tới Bến', cost: 3, k: 'c', pow: 46, to: 'e', lan: 4, ult: 1 },
  // Mo Cau
  phephay:  { ten: 'Phe Phẩy', cost: 0, k: 'p', pow: 56, to: 'e', n: 1 },
  quatnguoc:{ ten: 'Quạt Ngược', cost: 1, k: 'p', pow: 88, to: 'e', pha: 1 },
  keomo:    { ten: 'Kéo Mo', cost: 1, to: 'a', heal: 16, shield: 14, keo: 1 },
  chintrau: { ten: 'Ba Bò Chín Trâu', cost: 3, k: 'p', pow: 104, to: 'E', sun: 1, ult: 1 },
  // Lạc Non
  modong:   { ten: 'Mỏ Đồng', cost: 0, k: 'c', pow: 58, to: 'e', n: 1 },
  luonvong: { ten: 'Lượn Vòng', cost: 1, k: 'c', pow: 84, to: 'e', fxs: ['nhanh', 2] },
  trongdong:{ ten: 'Nhịp Trống', cost: 2, to: 'A', fx: ['hang', 100, 2], shield: 10 },
  danchim:  { ten: 'Đàn Chim Về', cost: 3, k: 'c', pow: 66, to: 'r4', crit: 15, ult: 1 },
};

// Thú. st: máu, công, phép, giáp, kháng, tốc (mốc cấp 10). bo: bộ thẻ khi chưa tiến hoá; ult thay 1 thẻ khi tiến hoá.
const RAR = { 1: { ten: 'Thường', c: '#6d7f86', bat: 0.52, hp: 3 }, 2: { ten: 'Hiếm', c: '#2f7fb8', bat: 0.34, hp: 5 }, 3: { ten: 'Cực hiếm', c: '#c8362c', bat: 0.2, hp: 6 } };
const SPECIES = {
  cualo:   { ten: ['Cua Lò', 'Cua Nung'], el: 'lua', rar: 1, st: [308, 64, 40, 58, 46, 42], bo: ['kepthan', 'cangdo', 'monaplo'], ult: 'nungchay', starter: 1,
    ta: 'Cõng cái bếp than trên lưng đi khắp bãi. Trời lạnh ai cũng muốn làm bạn, trời nóng thì không.' },
  thoiloi: { ten: ['Thòi Lòi', 'Thòi Buồm'], el: 'nuoc', rar: 1, st: [300, 64, 46, 50, 50, 60], bo: ['quaybun', 'phongvay', 'nhaytrieu'], ult: 'songbuom', starter: 1,
    ta: 'Cá mà thích đi bộ. Mắt thò lên trời để canh ai lại gần, thấy là lặn mất.' },
  mang:    { ten: ['Măng', 'Tre Già'], el: 'co', rar: 1, st: [322, 40, 66, 54, 58, 46], bo: ['bemang', 'requan', 'nhumam'], ult: 'luytre', starter: 1,
    ta: 'Mọc sau một đêm mưa. Tre già măng mọc, nên nó cứ chờ tới lượt mình.' },
  vere:    { ten: ['Ve Rè', 'Ve Sấm'], el: 'dien', rar: 1, st: [266, 38, 68, 42, 48, 64], bo: ['rere', 'nhieusong', 'ranhe'], ult: 'samdau', starter: 1,
    ta: 'Kêu rè rè như loa hỏng. Hè tới là cả đảo khỏi ngủ trưa.' },
  nghe:    { ten: ['Nghê Con', 'Nghê Đình'], el: 'dat', rar: 1, st: [346, 65, 38, 65, 57, 40], bo: ['cangom', 'trungmat', 'giamsan'], ult: 'giucua', starter: 1,
    ta: 'Tượng đất nung giữ cổng, chán đứng yên nên đi chơi. Tối vẫn về đúng giờ.' },
  dieu:    { ten: ['Diều Sáo', 'Diều Bão'], el: 'gio', rar: 1, st: [290, 40, 68, 48, 56, 68], bo: ['quetduoi', 'thoidat', 'tiengsao'], ult: 'baove', starter: 1,
    ta: 'Đứt dây từ mùa hè năm nào, đậu lại đảo này. Gió lên là sáo tự kêu.' },
  culi:    { ten: ['Culi Than', 'Culi Hoả'], el: 'lua', rar: 2, st: [284, 42, 73, 48, 54, 50], bo: ['nemtan', 'vongkhoi', 'omthan'], ult: 'demruc',
    ta: 'Đi rất chậm, nhìn rất lâu. Ôm cục than cả ngày cho đỡ buồn tay.' },
  ngheo:   { ten: ['Nghé Đầm', 'Trâu Đầm'], el: 'nuoc', rar: 2, st: [366, 60, 42, 60, 58, 36], bo: ['hucnhe', 'dambun', 'nuocmat'], ult: 'trauve',
    ta: 'Đằm một buổi là nước ao đầy lên một gang. Không ai biết vì sao.' },
  de:      { ten: ['Dê Cuộn', 'Dê Sét'], el: 'dien', rar: 2, st: [276, 68, 42, 48, 46, 60], bo: ['huccuon', 'vachda', 'napsung'], ult: 'setsung',
    ta: 'Sừng quấn như cuộn dây đồng. Leo vách càng cao thì sừng càng nổ lách tách.' },
  co:      { ten: ['Cò Nón', 'Cò Quai Thao'], el: 'gio', rar: 2, st: [268, 67, 44, 46, 50, 70], bo: ['mo', 'saicanh', 'nghiengnon'], ult: 'muathao',
    ta: 'Đội nón đứng một chân giữa ruộng, tưởng bù nhìn. Tới gần mới biết nó đang nhìn mình.' },
  chung:   { ten: ['Bé Chưng', 'Cụ Chưng'], el: 'co', rar: 3, st: [396, 66, 50, 66, 64, 38], bo: ['lanvuong', 'buoclat', 'goila'], ult: 'mobanh',
    ta: 'Vuông vức, buộc bốn dây, thơm mùi lá. Rất ghét bị rủ đi luộc.' },
  rua:     { ten: ['Rùa Bia', 'Rùa Bảng Vàng'], el: 'dat', rar: 3, st: [372, 64, 48, 72, 60, 32], bo: ['dapmai', 'khacten', 'biado'], ult: 'bangvang',
    ta: 'Đội tấm bia ghi tên người đỗ. Mùa thi được xoa đầu nhiều tới mòn cả trán.' },
  nieu:    { ten: ['Niêu Con', 'Niêu Đầy'], el: 'lua', rar: 2, st: [326, 40, 62, 56, 58, 44], bo: ['govung', 'phahoi', 'xoicom'], ult: 'daynieu',
    ta: 'Niêu cơm bằng nắm tay mà ăn mãi không hết. Lúc nào cũng hỏi đã ăn gì chưa.' },
  den:     { ten: ['Đèn Xếp', 'Đèn Kéo Quân'], el: 'lua', rar: 3, st: [296, 44, 76, 48, 56, 60], bo: ['xepgiay', 'bongngua', 'thapnen'], ult: 'demram',
    ta: 'Gấp lại thì mỏng dính, thắp lên là cả đoàn quân chạy vòng vòng trong bụng.' },
  thung:   { ten: ['Thúng Chai', 'Thuyền Mắt'], el: 'nuoc', rar: 1, st: [350, 58, 40, 62, 56, 42], bo: ['maicheo', 'upthung', 'lacthung'], ult: 'matthuyen',
    ta: 'Thuyền tròn nên đi đâu cũng xoay vòng. Vẽ thêm đôi mắt vào thì biết đường về.' },
  muc:     { ten: ['Mực Nghiên', 'Mực Ông Đồ'], el: 'nuoc', rar: 3, st: [298, 42, 74, 48, 60, 54], bo: ['chammuc', 'xinchu', 'vaymuc'], ult: 'muabut',
    ta: 'Mười cái tua cầm mười cây bút mà chữ vẫn xấu. Tết nào cũng ngồi vỉa hè cho chữ.' },
  chuoi:   { ten: ['Bắp Chuối', 'Buồng Chuối'], el: 'co', rar: 1, st: [300, 62, 42, 50, 50, 52], bo: ['nemvo', 'votron', 'quatla'], ult: 'rungbuong',
    ta: 'Chúi đầu xuống đất từ lúc sinh ra. Chặt hôm trước, hôm sau lại nhú.' },
  trau:    { ten: ['Trầu Têm', 'Trầu Phượng'], el: 'co', rar: 2, st: [318, 40, 69, 50, 58, 58], bo: ['quetvoi', 'caymoi', 'moitrau'], ult: 'canhphuong',
    ta: 'Mở lời hộ mọi câu chuyện. Môi lúc nào cũng đỏ mà nhất quyết không nhận là tô son.' },
  loa:     { ten: ['Loa Con', 'Loa Phường'], el: 'dien', rar: 2, st: [294, 40, 68, 50, 54, 62], bo: ['aloalo', 'tiendien', 'namgio'], ult: 'caphuong',
    ta: 'Đúng 5 giờ sáng là cả xóm biết tên nó. Chưa ai tìm ra công tắc.' },
  coc:     { ten: ['Cóc Tía', 'Cậu Ông Trời'], el: 'dien', rar: 3, st: [356, 66, 46, 60, 58, 40], bo: ['luoidai', 'nghienrang', 'trongtroi'], ult: 'kientroi',
    ta: 'Nghiến răng một cái là trời mưa. Đừng đánh nó, người nhà nó ở trên cao.' },
  heo:     { ten: ['Heo Đất', 'Heo Vàng'], el: 'dat', rar: 2, st: [366, 64, 40, 62, 58, 40], bo: ['uimom', 'boong', 'lanlongloc'], ult: 'dapheo',
    ta: 'Bụng kêu leng keng. Ai cũng hứa cuối năm mới đập, chưa ai giữ lời.' },
  coi:     { ten: ['Cối Đá', 'Cối Đại'], el: 'dat', rar: 1, st: [336, 66, 36, 66, 50, 36], bo: ['nghienhat', 'xayhai', 'dethot'], ult: 'xaytoiben',
    ta: 'Nhai chậm, nhai kỹ, nhai cả ngày. Cho đậu vào là ra sữa đậu.' },
  mocau:   { ten: ['Mo Cau', 'Quạt Mo'], el: 'gio', rar: 1, st: [302, 40, 68, 50, 54, 66], bo: ['phephay', 'quatnguoc', 'keomo'], ult: 'chintrau',
    ta: 'Hồi bé làm xe kéo, lớn lên làm quạt. Phú ông xin đổi ba bò chín trâu, nó lắc.' },
  lac:     { ten: ['Lạc Non', 'Chim Lạc'], el: 'gio', rar: 3, st: [284, 66, 48, 50, 52, 68], bo: ['modong', 'luonvong', 'trongdong'], ult: 'danchim',
    ta: 'Bay ra từ mặt trống đồng, quên đường về. Đi tới đâu đồng kêu tới đó.' },
};
const SP_IDS = Object.keys(SPECIES);
const EVO_LV = 8, LV_CAP = 30, EVO_MUL = 1.2;
// Bộ 6 thẻ: thẻ gốc x3 (x2 sau tiến hoá), hai thẻ còn lại, và thẻ lớn sau tiến hoá
const deckOf = (id, evo) => { const s = SPECIES[id], [a, b, c] = s.bo; return evo ? [a, a, b, b, c, s.ult] : [a, a, a, b, b, c]; };

// Nết: tính riêng của từng con, luôn có sẵn. Phần chạy nằm trong engine.js (NET_HK)
const NET = {
  cualo:   { ten: 'Lò Không Tắt', mo: 'Đánh con đang Bỏng thì đau hơn 25%' },
  culi:    { ten: 'Nhìn Rất Lâu', mo: 'Đánh con đã đi trong vòng này thì đau hơn 20%' },
  nieu:    { ten: 'Ăn Mãi Không Hết', mo: 'Đầu mỗi vòng, bạn yếu máu nhất hồi 6% máu' },
  den:     { ten: 'Đèn Trong Bụng', mo: 'Đầu mỗi vòng, 50% làm một địch bị Bỏng' },
  thoiloi: { ten: 'Lặn Mất', mo: 'Lần đầu còn dưới 40% máu thì Né đòn kế tiếp' },
  ngheo:   { ten: 'Đằm Bùn Cả Ngày', mo: 'Cuối lượt của mình hồi 4% máu' },
  thung:   { ten: 'Chở Cả Nhà', mo: 'Cả đội vào trận với khiên 8% máu', doi: 1 },
  muc:     { ten: 'Phun Mực', mo: 'Ai đánh trúng thì 35% bị Cay mắt' },
  mang:    { ten: 'Lớn Như Thổi', mo: 'Mỗi vòng Phép tăng 6%, tối đa 5 lần' },
  chung:   { ten: 'Gói Kỹ Mấy Lớp', mo: 'Khiên nhận được dày thêm 35%' },
  chuoi:   { ten: 'Chặt Lại Mọc', mo: 'Lần đầu bị hạ thì gượng dậy với 20% máu' },
  trau:    { ten: 'Đầu Câu Chuyện', mo: 'Bạn được nó hồi máu hay cho khiên thì sạch hiệu ứng xấu' },
  vere:    { ten: 'Vang Cả Xóm', mo: 'Đòn hệ Điện vào một địch văng 25% sang con bên cạnh' },
  de:      { ten: 'Thích Leo Cao', mo: 'Còn trên 70% máu thì chí mạng +20%' },
  loa:     { ten: 'Gọi Dậy Đúng Giờ', mo: 'Cả đội Tốc +8%', doi: 1 },
  coc:     { ten: 'Người Nhà Trời', mo: 'Ai đánh trúng thì bị sét giật lại 20% chỗ máu vừa mất' },
  nghe:    { ten: 'Gác Cổng', mo: 'Đang Chắn đòn thì ăn đòn nhẹ hơn 20%' },
  rua:     { ten: 'Xoa Đầu Lấy Hên', mo: 'Vào trận đội có thêm 2 nắng', doi: 1 },
  heo:     { ten: 'Để Dành', mo: 'Gom nắng được 2 nắng, thắng trận thêm 25% xu', doi: 1 },
  coi:     { ten: 'Nhai Kỹ', mo: 'Đánh mãi một con, mỗi nhát đau thêm 10%, tối đa 30%' },
  dieu:    { ten: 'Gặp Gió', mo: 'Đang Lộng gió thì đòn đau hơn 20%' },
  co:      { ten: 'Giả Bù Nhìn', mo: 'Vào trận đã Né sẵn đòn đầu tiên' },
  mocau:   { ten: 'Phú Ông Xin Đổi', mo: 'Đầu lượt của mình, 35% được thêm 1 nắng' },
  lac:     { ten: 'Bay Đầu Đàn', mo: 'Cả đội Công và Phép +7%', doi: 1 },
};
// Hội: xếp chung 2 hoặc 3 con cùng hội thì cả đội được thưởng. h: mức 2 con, mức 3 con
const HK = { mau: v => 'Máu +' + v + '%', thu: v => 'Giáp và Kháng +' + v + '%', toc: v => 'Tốc +' + v + '%', cong: v => 'Công và Phép +' + v + '%', chi: v => 'Chí mạng +' + v + '%',
  khien: v => 'Vào trận có khiên ' + v + '% máu', nang: v => 'Vào trận thêm ' + v + ' nắng', hoi: v => 'Hồi máu mạnh hơn ' + v + '%', giam: v => 'Ăn đòn nhẹ hơn ' + v + '%' };
const HOI = {
  bep:   { ten: 'Hội Nhà Bếp', tv: ['cualo', 'culi', 'nieu', 'chung', 'coi'], k: 'mau', h: [6, 14], ic: 'lua' },
  ben:   { ten: 'Hội Bến Nước', tv: ['thoiloi', 'ngheo', 'thung', 'muc', 'coc', 'cualo'], k: 'khien', h: [6, 15], ic: 'nuoc' },
  dinh:  { ten: 'Hội Sân Đình', tv: ['nghe', 'rua', 'den', 'loa', 'lac', 'trau'], k: 'thu', h: [6, 14], ic: 'khien' },
  trua:  { ten: 'Hội Trốn Ngủ Trưa', tv: ['dieu', 'vere', 'mocau', 'heo', 'ngheo', 'nghe'], k: 'toc', h: [8, 20], ic: 'toc' },
  thi:   { ten: 'Hội Mùa Thi', tv: ['rua', 'muc', 'vere', 'culi'], k: 'nang', h: [1, 2], ic: 'nang' },
  vuon:  { ten: 'Hội Vườn Sau', tv: ['mang', 'chuoi', 'trau', 'mocau', 'chung'], k: 'hoi', h: [25, 65], ic: 'co' },
  amy:   { ten: 'Hội Ầm Ĩ', tv: ['vere', 'loa', 'coc', 'dieu', 'lac'], k: 'cong', h: [4, 9], ic: 'cong' },
  leo:   { ten: 'Hội Leo Trèo', tv: ['de', 'culi', 'thoiloi', 'co', 'chuoi'], k: 'chi', h: [7, 18], ic: 'sao' },
  ngoai: { ten: 'Hội Đồ Bà Ngoại', tv: ['den', 'coi', 'heo', 'nieu', 'thung'], k: 'giam', h: [4, 10], ic: 'ao' },
};
const hoiCua = id => Object.keys(HOI).filter(k => HOI[k].tv.includes(id));
// các hội đang bật của một đội: [[mã hội, số con]]
const hoiBat = ids => Object.keys(HOI).map(k => [k, ids.filter(i => HOI[k].tv.includes(i)).length]).filter(a => a[1] > 1);
const hoiMo = (k, n) => HK[HOI[k].k](HOI[k].h[n > 2 ? 1 : 0]);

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
// a: vùng bắt đầu rơi
const SETS = {
  rom: { ten: 'Lửa Rơm', c: '#dd4a2a', h2: 'Gây thêm 8%', h3: '2 vòng đầu gây thêm 20%', a: 0 },
  gom: { ten: 'Gốm Cổ', c: '#a86a3a', h2: 'Máu +10%', h3: 'Vào trận có khiên 18% máu', a: 0 },
  bac: { ten: 'Gió Bấc', c: '#4fa79b', h2: 'Tốc +8%', h3: 'Chí mạng +15%', a: 0 },
  luavan: { ten: 'Lụa Vân', c: '#c75f8f', h2: 'Giáp và Kháng +10%', h3: 'Cuối lượt hồi 4% máu', a: 1 },
  suong: { ten: 'Sương Muối', c: '#6f8fc4', h2: 'Hiệu ứng xấu dễ dính hơn 15%', h3: 'Đánh con dính hiệu ứng xấu đau hơn 18%', a: 1 },
  dong: { ten: 'Đồng Đen', c: '#5c6b4a', h2: 'Công và Phép +6%', h3: 'Hạ một con thì hồi 20% máu', a: 2 },
};
const QUAL = { 1: { ten: 'Thường', c: '#7d8a8c' }, 2: { ten: 'Tốt', c: '#2f7fb8' }, 3: { ten: 'Xịn', c: '#d99a12' }, 4: { ten: 'Gia Truyền', c: '#c8362c' } };
// GEAR_CAP: cấp cao nhất; từ GEAR_DA trở đi cần đá mài; mỗi GEAR_MOC cấp thì thêm hoặc tăng một dòng phụ
const GEAR_CAP = 12, GEAR_DA = 6, GEAR_MOC = 3, SUB_CAP = 4, BAG_CAP = 60;

// Vùng và ải. foe: [thú, cấp, đã tiến hoá, hệ số máu; trên 1 là trùm]; hiem: [[thú, tỉ lệ], ...] có thể thay con cuối
const AREAS = [
  { ten: 'Bãi Sương', sc: 'suong' }, { ten: 'Vịnh Nồm', sc: 'nom' }, { ten: 'Đỉnh Sấm Khan', sc: 'sam' },
];
const STAGES = [
  { ten: 'Bờ Cỏ', a: 0, foe: [['mang', 1, 0, 0.72], ['vere', 1, 0, 0.72], ['dieu', 1, 0, 0.72]], hiem: [['mocau', 25]] },
  { ten: 'Ruộng Cạn', a: 0, foe: [['thoiloi', 2, 0, 0.85], ['nghe', 2, 0, 0.85], ['cualo', 2, 0, 0.85]], hiem: [['chuoi', 30]] },
  { ten: 'Cổng Gạch', a: 0, foe: [['cualo', 3], ['dieu', 4], ['nghe', 3]], hiem: [['co', 30], ['coi', 30]] },
  { ten: 'Ao Làng', a: 0, boss: 1, foe: [['thung', 4], ['ngheo', 6, 0, 1.45], ['mang', 4]] },
  { ten: 'Bãi Lầy', a: 1, foe: [['thung', 6], ['co', 7], ['chuoi', 6]], hiem: [['heo', 35], ['muc', 12]] },
  { ten: 'Đầm Sen', a: 1, foe: [['mang', 8], ['ngheo', 8], ['mocau', 8]], hiem: [['culi', 35], ['trau', 30]] },
  { ten: 'Sân Đình', a: 1, foe: [['nghe', 9, 1], ['loa', 9], ['coi', 9, 1]], hiem: [['rua', 25], ['den', 20]] },
  { ten: 'Cầu Gió', a: 1, boss: 1, foe: [['dieu', 8, 1], ['co', 10, 1, 1.22], ['vere', 8, 1]] },
  { ten: 'Vách Dê', a: 2, foe: [['de', 12], ['heo', 12], ['ngheo', 12]], hiem: [['nieu', 40], ['muc', 20]] },
  { ten: 'Rừng Than', a: 2, foe: [['nieu', 13], ['de', 13], ['chuoi', 13, 1]], hiem: [['chung', 25], ['coc', 25]] },
  { ten: 'Đường Mây', a: 2, foe: [['trau', 13], ['co', 14, 1], ['thoiloi', 13, 1]], hiem: [['lac', 25], ['rua', 20], ['den', 15]] },
  { ten: 'Đỉnh Sấm', a: 2, boss: 1, foe: [['rua', 14, 1], ['de', 16, 1, 1.25], ['chung', 14, 1]] },
];
const expNeed = lv => Math.round(16 * Math.pow(lv, 1.35) / 2) * 2;
const LA_GIA = 40; // giá một lá trắng

// Cây Đa: leo không giới hạn, mỗi cành một trận, 5 cành có một chủ cành
const DA_MO = 4; // mở sau khi qua 4 ải
const LUAT = [
  { ten: 'Trời hanh', mo: 'Đòn hệ Lửa đau hơn 25%', el: 'lua' }, { ten: 'Mưa ngâu', mo: 'Đòn hệ Nước đau hơn 25%', el: 'nuoc' }, { ten: 'Nắng to', mo: 'Mỗi vòng hai bên thêm 1 nắng', nang: 1 },
  { ten: 'Gió lùa', mo: 'Đòn hệ Gió đau hơn 25%', el: 'gio' }, { ten: 'Đất nứt', mo: 'Đòn hệ Đất đau hơn 25%', el: 'dat' }, { ten: 'Trời nồm', mo: 'Hồi máu chỉ còn một nửa', hoi: 0.5 },
  { ten: 'Sấm rền', mo: 'Đòn hệ Điện đau hơn 25%', el: 'dien' }, { ten: 'Cây ra lá', mo: 'Đòn hệ Cỏ đau hơn 25%', el: 'co' },
];
