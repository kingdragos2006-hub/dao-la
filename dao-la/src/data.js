// ===== Đảo Lá: dữ liệu (18 hệ, thẻ, thú, trang bị, ải) =====
// Bảng 18 hệ đọc theo hệ ĐÁNH: khac ×1.25 (khắc cả 2 hệ ×2), khang ×0.8 (bị cả 2 hệ kháng ×0.5), 1 khắc 1 kháng ×1, chỉ cần 1 hệ vô hiệu là ×0.
const BANG_HE = {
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
const HE_IDS = Object.keys(BANG_HE);
const EL = {
  thuong: { ten: 'Thường', c: '#9a9082', d: '#5b5247', l: '#e7dfd0', vi: 'Đánh đều mọi hệ, không đánh trúng Vía' },
  lua:    { ten: 'Lửa',    c: '#dd4a2a', d: '#8c2415', l: '#f9c089', vi: 'Lửa khắc Cỏ, Băng, Bọ, Sắt' },
  nuoc:   { ten: 'Nước',   c: '#2f7fb8', d: '#174a73', l: '#a9d8ea', vi: 'Nước khắc Lửa, Đất, Đá' },
  dien:   { ten: 'Điện',   c: '#e3a512', d: '#8a5a06', l: '#fbe58d', vi: 'Điện khắc Nước, Gió; vô hiệu với Đất' },
  co:     { ten: 'Cỏ',     c: '#4a9a45', d: '#24592c', l: '#c4e09a', vi: 'Cỏ khắc Nước, Đất, Đá' },
  bang:   { ten: 'Băng',   c: '#54b7d6', d: '#236c88', l: '#cdeff8', vi: 'Băng khắc Cỏ, Đất, Gió, Rồng' },
  vo:     { ten: 'Võ',     c: '#bf4337', d: '#73211b', l: '#f2b8ad', vi: 'Võ khắc Thường, Băng, Đá, Đêm, Sắt' },
  doc:    { ten: 'Độc',    c: '#8e49a8', d: '#52226b', l: '#dfb9ef', vi: 'Độc khắc Cỏ, Tiên; vô hiệu với Sắt' },
  dat:    { ten: 'Đất',    c: '#a86a3a', d: '#623a1f', l: '#e6c497', vi: 'Đất khắc Lửa, Điện, Độc, Đá, Sắt' },
  gio:    { ten: 'Gió',    c: '#4fa79b', d: '#236058', l: '#c9ece0', vi: 'Gió khắc Cỏ, Võ, Bọ' },
  tri:    { ten: 'Trí',    c: '#d6518a', d: '#852450', l: '#f7bfd6', vi: 'Trí khắc Võ, Độc; vô hiệu với Đêm' },
  bo:     { ten: 'Bọ',     c: '#8da82e', d: '#4f6215', l: '#dce9a3', vi: 'Bọ khắc Cỏ, Trí, Đêm' },
  da:     { ten: 'Đá',     c: '#9e8b5c', d: '#5d4f2f', l: '#e4d8b5', vi: 'Đá khắc Lửa, Băng, Gió, Bọ' },
  via:    { ten: 'Vía',    c: '#6558a6', d: '#362c68', l: '#cbc4ef', vi: 'Vía khắc Trí, Vía; vô hiệu với Thường' },
  rong:   { ten: 'Rồng',   c: '#4b63c4', d: '#26347a', l: '#bec9f5', vi: 'Rồng khắc Rồng; vô hiệu với Tiên' },
  dem:    { ten: 'Đêm',    c: '#494258', d: '#241f30', l: '#c8c1d4', vi: 'Đêm khắc Trí, Vía' },
  sat:    { ten: 'Sắt',    c: '#6f8596', d: '#3c4c59', l: '#cfdbe3', vi: 'Sắt khắc Băng, Đá, Tiên' },
  tien:   { ten: 'Tiên',   c: '#de78a6', d: '#8f3861', l: '#fad0e3', vi: 'Tiên khắc Võ, Rồng, Đêm' },
};
const el1 = (a, d) => {
  if (!a || !d || !BANG_HE[a]) return 1;
  const b = BANG_HE[a];
  return b.vo.includes(d) ? 0 : b.khac.includes(d) ? 1.25 : b.khang.includes(d) ? 0.8 : 1;
};
const elMul = (a, d1, d2) => {
  if (!a || !d1) return 1;
  const m1 = el1(a, d1), m2 = d2 && d2 !== d1 ? el1(a, d2) : 1;
  if (m1 === 0 || m2 === 0) return 0;
  const k = (m1 > 1 ? 1 : 0) + (m2 > 1 ? 1 : 0), g = (m1 < 1 ? 1 : 0) + (m2 < 1 ? 1 : 0);
  if (k === 2) return 2;
  if (g === 2) return 0.5;
  if (k === 1 && g === 1) return 1;
  return k ? 1.25 : g ? 0.8 : 1;
};
const HE_UU = ['nuoc', 'lua', 'co', 'dat', 'dien', 'gio'];
const heCo = () => {
  const s = new Set();
  for (const id in SPECIES) { const sp = SPECIES[id]; if (sp.el) s.add(sp.el); if (sp.el2) s.add(sp.el2); }
  return [...HE_UU.filter(e => s.has(e)), ...HE_IDS.filter(e => s.has(e) && !HE_UU.includes(e))];
};
const heThu = (d1, d2, ds = HE_IDS) => {
  const o = { khac2: [], khac: [], khang: [], khang2: [], vo: [] };
  for (const a of ds) {
    const m = elMul(a, d1, d2);
    if (m === 0) o.vo.push(a);
    else if (m >= 2) o.khac2.push(a);
    else if (m > 1) o.khac.push(a);
    else if (m <= 0.5) o.khang2.push(a);
    else if (m < 1) o.khang.push(a);
  }
  return o;
};
const heChong = (d1, d2) => heCo().filter(a => elMul(a, d1, d2) > 1).sort((a, b) => elMul(b, d1, d2) - elMul(a, d1, d2));
const heBT = e => 'he_' + e;

// Hiệu ứng
const FX = {
  bong:  { ten: 'Bỏng',     xau: 1, mo: 'Cuối mỗi lượt mất 6% máu tối đa' },
  uot:   { ten: 'Ướt',      xau: 1, mo: 'Dập tắt ngay Bỏng và nhận thêm 30% sát thương từ đòn hệ Điện' },
  te:    { ten: 'Tê',       xau: 1, mo: 'Mất lượt kế tiếp; sau đó miễn Tê và Ngủ gật trong 2 lượt' },
  ngu:   { ten: 'Ngủ gật',  xau: 1, mo: 'Mất lượt đến khi tự tỉnh, nhưng bị đánh trúng là tỉnh ngay' },
  cham:  { ten: 'Chậm',     xau: 1, mo: 'Giảm 35% Tốc, dễ phải đi sau trong vòng' },
  nut:   { ten: 'Nứt giáp', xau: 1, mo: 'Giảm 30% cả Giáp lẫn Kháng, khiến bị đánh đau hơn' },
  cay:   { ten: 'Cay mắt',  xau: 1, mo: 'Giảm 25% sát thương cho mọi đòn đánh ra' },
  nghen: { ten: 'Nghẹn',    xau: 1, mo: 'Tạm khoá kỹ năng 2 và 3 (chỉ dùng được đòn mở đầu và chiêu cuối)' },
  hang:  { ten: 'Hăng',     mo: 'Tăng 30% sát thương cho mọi đòn đánh ra' },
  nhanh: { ten: 'Lộng gió', mo: 'Tăng 30% Tốc, giúp dễ được đi trước trong vòng' },
  gong:  { ten: 'Chắn đòn', mo: 'Hút mọi đòn đánh 1 mục tiêu của địch về phía mình (đòn đánh cả đội vẫn trúng như cũ)' },
  ne:    { ten: 'Né',       mo: 'Tránh hoàn toàn 1 nhát đánh kế tiếp vào mình' },
  hoi:   { ten: 'Hồi',      mo: 'Cuối mỗi lượt tự hồi 8% máu tối đa' },
  gai:   { ten: 'Dội đòn',  mo: 'Phản lại 30% sát thương cho kẻ vừa đánh trúng mình' },
};
const tenThu = (id, evo) => SPECIES[id].ten[+evo || 0];

// Không con nào hơn con nào: mỗi con đúng DIEM_ST điểm chỉ số, máu tính 5 ăn 1, chỉ khác cách chia và cách đánh
const DIEM_ST = 340, diemSt = v => v[0] / 5 + v[1] + v[2] + v[3] + v[4] + v[5];
const SPECIES = {
  cualo:   { ten: ['Cua Lò', 'Cua Nung'], el: 'lua', st: [335, 70, 44, 63, 50, 46], bo: ['kepthan', 'cangdo', 'monaplo'], ult: 'nungchay', starter: 1,
    ta: 'Cõng cái bếp than trên lưng đi khắp bãi. Trời lạnh ai cũng muốn làm bạn, trời nóng thì không.' },
  thoiloi: { ten: ['Thòi Lòi', 'Thòi Buồm'], el: 'nuoc', st: [315, 66, 45, 53, 51, 62], bo: ['quaybun', 'phongvay', 'nhaytrieu'], ult: 'songbuom', starter: 1,
    ta: 'Cá mà thích đi bộ. Mắt thò lên trời để canh ai lại gần, thấy là lặn mất.' },
  mang:    { ten: ['Măng', 'Tre Già'], el: 'co', st: [335, 39, 70, 56, 60, 48], bo: ['bemang', 'requan', 'nhumam'], ult: 'luytre', starter: 1,
    ta: 'Mọc sau một đêm mưa. Tre già măng mọc, nên nó cứ chờ tới lượt mình.' },
  vere:    { ten: ['Ve Rè', 'Ve Sấm'], el: 'dien', st: [285, 43, 71, 47, 53, 69], bo: ['rere', 'nhieusong', 'ranhe'], ult: 'samdau', starter: 1,
    ta: 'Kêu rè rè như loa hỏng. Hè tới là cả đảo khỏi ngủ trưa.' },
  nghe:    { ten: ['Nghê Con', 'Nghê Đình'], el: 'dat', st: [345, 62, 42, 68, 59, 40], bo: ['cangom', 'trungmat', 'giamsan'], ult: 'giucua', starter: 1,
    ta: 'Tượng đất nung giữ cổng, chán đứng yên nên đi chơi. Tối vẫn về đúng giờ.' },
  dieu:    { ten: ['Diều Sáo', 'Diều Bão'], el: 'gio', st: [295, 38, 74, 46, 52, 71], bo: ['quetduoi', 'thoidat', 'tiengsao'], ult: 'baove', starter: 1,
    ta: 'Đứt dây từ mùa hè năm nào, đậu lại đảo này. Gió lên là sáo tự kêu.' },
  culi:    { ten: ['Culi Than', 'Culi Hoả'], el: 'lua', st: [290, 46, 76, 51, 58, 51], bo: ['nemtan', 'vongkhoi', 'omthan'], ult: 'demruc',
    ta: 'Đi rất chậm, nhìn rất lâu. Ôm cục than cả ngày cho đỡ buồn tay.' },
  ngheo:   { ten: ['Nghé Đầm', 'Trâu Đầm'], el: 'nuoc', st: [375, 57, 46, 64, 62, 36], bo: ['hucnhe', 'dambun', 'nuocmat'], ult: 'trauve',
    ta: 'Đằm một buổi là nước ao đầy lên một gang. Không ai biết vì sao.' },
  de:      { ten: ['Dê Cuộn', 'Dê Sét'], el: 'dien', st: [290, 69, 47, 52, 50, 64], bo: ['huccuon', 'vachda', 'napsung'], ult: 'setsung',
    ta: 'Sừng quấn như cuộn dây đồng. Leo vách càng cao thì sừng càng nổ lách tách.' },
  co:      { ten: ['Cò Nón', 'Cò Quai Thao'], el: 'gio', st: [270, 68, 46, 47, 52, 73], bo: ['mo', 'saicanh', 'nghiengnon'], ult: 'muathao',
    ta: 'Đội nón đứng một chân giữa ruộng, tưởng bù nhìn. Tới gần mới biết nó đang nhìn mình.' },
  chung:   { ten: ['Bé Chưng', 'Cụ Chưng'], el: 'co', st: [395, 66, 38, 62, 60, 35], bo: ['lanvuong', 'buoclat', 'goila'], ult: 'mobanh',
    ta: 'Vuông vức, buộc bốn dây, thơm mùi lá. Rất ghét bị rủ đi luộc.' },
  rua:     { ten: ['Rùa Bia', 'Rùa Bảng Vàng'], el: 'dat', st: [360, 62, 47, 70, 58, 31], bo: ['dapmai', 'khacten', 'biado'], ult: 'bangvang',
    ta: 'Đội tấm bia ghi tên người đỗ. Mùa thi được xoa đầu nhiều tới mòn cả trán.' },
  nieu:    { ten: ['Niêu Con', 'Niêu Đầy'], el: 'lua', st: [340, 42, 65, 58, 61, 46], bo: ['govung', 'phahoi', 'xoicom'], ult: 'daynieu',
    ta: 'Niêu cơm bằng nắm tay mà ăn mãi không hết. Lúc nào cũng hỏi đã ăn gì chưa.' },
  den:     { ten: ['Đèn Xếp', 'Đèn Kéo Quân'], el: 'lua', st: [305, 38, 80, 47, 53, 61], bo: ['xepgiay', 'bongngua', 'thapnen'], ult: 'demram',
    ta: 'Gấp lại thì mỏng dính, thắp lên là cả đoàn quân chạy vòng vòng trong bụng.' },
  thung:   { ten: ['Thúng Chai', 'Thuyền Mắt'], el: 'nuoc', st: [365, 60, 41, 64, 58, 44], bo: ['maicheo', 'upthung', 'lacthung'], ult: 'matthuyen',
    ta: 'Thuyền tròn nên đi đâu cũng xoay vòng. Vẽ thêm đôi mắt vào thì biết đường về.' },
  muc:     { ten: ['Mực Nghiên', 'Mực Ông Đồ'], el: 'nuoc', st: [300, 42, 75, 48, 61, 54], bo: ['chammuc', 'xinchu', 'vaymuc'], ult: 'muabut',
    ta: 'Mười cái tua cầm mười cây bút mà chữ vẫn xấu. Tết nào cũng ngồi vỉa hè cho chữ.' },
  chuoi:   { ten: ['Bắp Chuối', 'Buồng Chuối'], el: 'co', st: [320, 63, 48, 55, 54, 56], bo: ['nemvo', 'votron', 'quatla'], ult: 'rungbuong',
    ta: 'Chúi đầu xuống đất từ lúc sinh ra. Chặt hôm trước, hôm sau lại nhú.' },
  trau:    { ten: ['Trầu Têm', 'Trầu Phượng'], el: 'co', st: [330, 36, 74, 50, 57, 57], bo: ['quetvoi', 'caymoi', 'moitrau'], ult: 'canhphuong',
    ta: 'Mở lời hộ mọi câu chuyện. Môi lúc nào cũng đỏ mà nhất quyết không nhận là tô son.' },
  loa:     { ten: ['Loa Con', 'Loa Phường'], el: 'dien', st: [300, 41, 70, 51, 55, 63], bo: ['aloalo', 'tiendien', 'namgio'], ult: 'caphuong',
    ta: 'Đúng 5 giờ sáng là cả xóm biết tên nó. Chưa ai tìm ra công tắc.' },
  coc:     { ten: ['Cóc Tía', 'Cậu Ông Trời'], el: 'dien', st: [355, 65, 46, 60, 58, 40], bo: ['luoidai', 'nghienrang', 'trongtroi'], ult: 'kientroi',
    ta: 'Nghiến răng một cái là trời mưa. Đừng đánh nó, người nhà nó ở trên cao.' },
  heo:     { ten: ['Heo Đất', 'Heo Vàng'], el: 'dat', st: [370, 65, 40, 63, 58, 40], bo: ['uimom', 'boong', 'lanlongloc'], ult: 'dapheo',
    ta: 'Bụng kêu leng keng. Ai cũng hứa cuối năm mới đập, chưa ai giữ lời.' },
  coi:     { ten: ['Cối Đá', 'Cối Đại'], el: 'dat', st: [345, 68, 40, 72, 53, 38], bo: ['nghienhat', 'xayhai', 'dethot'], ult: 'xaytoiben',
    ta: 'Nhai chậm, nhai kỹ, nhai cả ngày. Cho đậu vào là ra sữa đậu.' },
  mocau:   { ten: ['Mo Cau', 'Quạt Mo'], el: 'gio', st: [310, 37, 72, 50, 53, 66], bo: ['phephay', 'quatnguoc', 'keomo'], ult: 'chintrau',
    ta: 'Hồi bé làm xe kéo, lớn lên làm quạt. Phú ông xin đổi ba bò chín trâu, nó lắc.' },
  lac:     { ten: ['Lạc Non', 'Chim Lạc'], el: 'gio', st: [285, 66, 48, 50, 52, 67], bo: ['modong', 'luonvong', 'trongdong'], ult: 'danchim',
    ta: 'Bay ra từ mặt trống đồng, quên đường về. Đi tới đâu đồng kêu tới đó.' },
};
const SP_IDS = Object.keys(SPECIES);
const EVO_LV = 8, LV_CAP = 30, EVO_MUL = 1.2, GIA_LON = 3; // GIA_LON: hổ phách để tiến hoá, con nào cũng vậy
// Bộ 6 thẻ: thẻ gốc x3 (x2 sau tiến hoá), hai thẻ còn lại, và thẻ lớn sau tiến hoá
const ultOf = (id, evo) => evo === 2 && SPECIES[id].ult2 || SPECIES[id].ult;
// Hội: nhóm thú chơi với nhau. Số con phải có và trị từng mức nằm ở data3.js
const HK = { mau: v => 'Máu +' + v + '%', thu: v => 'Giáp và Kháng +' + v + '%', toc: v => 'Tốc +' + v + '%', cong: v => 'Công và Phép +' + v + '%', chi: v => 'Chí mạng +' + v + '%',
  khien: v => 'Vào trận có khiên ' + v + '% máu', nang: v => 'Vào trận có sẵn ' + v + ' nộ', hoi: v => 'Đầu mỗi vòng hồi ' + v + '% máu', giam: v => 'Ăn đòn nhẹ hơn ' + v + '%' };
const HOI = {
  bep:   { ten: 'Hội Nhà Bếp', tv: ['cualo', 'culi', 'nieu', 'chung', 'coi'], k: 'mau', ic: 'lua' },
  ben:   { ten: 'Hội Bến Nước', tv: ['thoiloi', 'ngheo', 'thung', 'muc', 'coc', 'cualo'], k: 'khien', ic: 'nuoc' },
  dinh:  { ten: 'Hội Sân Đình', tv: ['nghe', 'rua', 'den', 'loa', 'lac', 'trau'], k: 'thu', ic: 'khien' },
  trua:  { ten: 'Hội Trốn Ngủ Trưa', tv: ['dieu', 'vere', 'mocau', 'heo', 'ngheo', 'nghe'], k: 'toc', ic: 'toc' },
  thi:   { ten: 'Hội Mùa Thi', tv: ['rua', 'muc', 'vere', 'culi'], k: 'nang', ic: 'no' },
  vuon:  { ten: 'Hội Vườn Sau', tv: ['mang', 'chuoi', 'trau', 'mocau', 'chung'], k: 'hoi', ic: 'co' },
  amy:   { ten: 'Hội Ầm Ĩ', tv: ['vere', 'loa', 'coc', 'dieu', 'lac'], k: 'cong', ic: 'cong' },
  leo:   { ten: 'Hội Leo Trèo', tv: ['de', 'culi', 'thoiloi', 'co', 'chuoi'], k: 'chi', ic: 'sao' },
  ngoai: { ten: 'Hội Đồ Bà Ngoại', tv: ['den', 'coi', 'heo', 'nieu', 'thung'], k: 'giam', ic: 'ao' },
};
const hoiCua = id => Object.keys(HOI).filter(k => HOI[k].tv.includes(id));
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
  rom: { ten: 'Lửa Rơm', c: '#dd4a2a', h2: 'Sát thương đánh ra +8%', h3: 'Trong 2 vòng đầu, sát thương đánh ra +20%', a: 0 },
  gom: { ten: 'Gốm Cổ', c: '#a86a3a', h2: 'Máu tối đa +10%', h3: 'Vào trận có sẵn khiên bằng 18% máu tối đa', a: 0 },
  bac: { ten: 'Gió Bấc', c: '#4fa79b', h2: 'Tốc +8%', h3: 'Tỉ lệ chí mạng +15%', a: 0 },
  luavan: { ten: 'Lụa Vân', c: '#c75f8f', h2: 'Giáp và Kháng +10%', h3: 'Cuối mỗi lượt tự hồi 4% máu tối đa', a: 1 },
  suong: { ten: 'Sương Muối', c: '#6f8fc4', h2: 'Tỉ lệ gây hiệu ứng xấu +15%', h3: 'Đánh địch đang dính hiệu ứng xấu đau thêm 18%', a: 1 },
  dong: { ten: 'Đồng Đen', c: '#5c6b4a', h2: 'Công và Phép +6%', h3: 'Mỗi lần hạ gục một địch, hồi ngay 20% máu tối đa', a: 2 },
};
const QUAL = { 1: { ten: 'Thường', c: '#7d8a8c' }, 2: { ten: 'Tốt', c: '#2f7fb8' }, 3: { ten: 'Xịn', c: '#d99a12' }, 4: { ten: 'Gia Truyền', c: '#c8362c' } };
// GEAR_CAP: cấp cao nhất; từ GEAR_DA trở đi cần đá mài; mỗi GEAR_MOC cấp thì thêm hoặc tăng một dòng phụ
const GEAR_CAP = 12, GEAR_DA = 6, GEAR_MOC = 3, SUB_CAP = 4, BAG_CAP = 60;

// Vùng và ải. foe: [thú, cấp, đã tiến hoá, hệ số máu; trên 1 là trùm]; them: [thú, ...] mấy con chịu ra chơi trốn tìm khi tới ải này, ngoài mấy con đứng trong ải
const AREAS = [
  { ten: 'Bãi Sương', tat: 'Bãi Sương', sc: 'suong' }, { ten: 'Vịnh Nồm', tat: 'Vịnh Nồm', sc: 'nom' }, { ten: 'Đỉnh Sấm Khan', tat: 'Sấm Khan', sc: 'sam' },
];
const STAGES = [
  { ten: 'Bờ Cỏ', a: 0, foe: [['mang', 1, 0, 0.7], ['vere', 1, 0, 0.7], ['dieu', 1, 0, 0.7]], them: ['mocau'] },
  { ten: 'Ruộng Cạn', a: 0, foe: [['thoiloi', 2, 0, 0.85], ['nghe', 2, 0, 0.85], ['cualo', 2, 0, 0.85]], them: ['chuoi'] },
  { ten: 'Cổng Gạch', a: 0, foe: [['cualo', 3], ['dieu', 4], ['nghe', 3]], them: ['co', 'coi'] },
  { ten: 'Ao Làng', a: 0, boss: 1, foe: [['thung', 5], ['ngheo', 6, 0, 1.55], ['mang', 4]] },
  { ten: 'Bãi Lầy', a: 1, foe: [['thung', 7], ['co', 7], ['chuoi', 7]], them: ['heo', 'muc'] },
  { ten: 'Đầm Sen', a: 1, foe: [['mang', 9], ['ngheo', 9], ['mocau', 9]], them: ['culi', 'trau'] },
  { ten: 'Sân Đình', a: 1, foe: [['nghe', 9, 1], ['loa', 9], ['coi', 9, 1, 0.96]], them: ['rua', 'den'] },
  { ten: 'Cầu Gió', a: 1, boss: 1, foe: [['dieu', 9, 1, 0.95], ['co', 10, 1, 1.2], ['vere', 9, 1, 0.95]] },
  { ten: 'Vách Dê', a: 2, foe: [['de', 15], ['heo', 15], ['ngheo', 15]], them: ['nieu', 'muc'] },
  { ten: 'Rừng Than', a: 2, foe: [['nieu', 16], ['de', 16], ['chuoi', 15, 1]], them: ['chung', 'coc'] },
  { ten: 'Đường Mây', a: 2, foe: [['trau', 17], ['co', 16, 1], ['thoiloi', 16, 1]], them: ['lac', 'rua', 'den'] },
  { ten: 'Đỉnh Sấm', a: 2, boss: 1, foe: [['rua', 16, 1, 0.94], ['de', 17, 1, 1.25], ['chung', 16, 1, 0.94]] },
];
const expNeed = lv => Math.round(16 * Math.pow(lv, 1.35) / 2) * 2;
const LA_GIA = 40; // giá một lá trắng

// Cây Đa: leo không giới hạn, mỗi cành một trận, 5 cành có một chủ cành
const DA_MO = 4; // mở sau khi qua 4 ải
const LUAT = [
  { ten: 'Trời hanh', mo: 'Mọi đòn hệ Lửa đánh đau thêm 25%', el: 'lua' }, { ten: 'Mưa ngâu', mo: 'Mọi đòn hệ Nước đánh đau thêm 25%', el: 'nuoc' }, { ten: 'Nắng to', mo: 'Đầu mỗi vòng, mọi con hai bên đều +10 nộ', nang: 10 },
  { ten: 'Gió lùa', mo: 'Mọi đòn hệ Gió đánh đau thêm 25%', el: 'gio' }, { ten: 'Đất nứt', mo: 'Mọi đòn hệ Đất đánh đau thêm 25%', el: 'dat' }, { ten: 'Trời nồm', mo: 'Mọi hiệu ứng hồi máu chỉ còn một nửa', hoi: 0.5 },
  { ten: 'Sấm rền', mo: 'Mọi đòn hệ Điện đánh đau thêm 25%', el: 'dien' }, { ten: 'Cây ra lá', mo: 'Mọi đòn hệ Cỏ đánh đau thêm 25%', el: 'co' },
];
