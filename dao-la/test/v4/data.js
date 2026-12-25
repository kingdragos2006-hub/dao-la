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
  bong:  { ten: 'Bỏng',   xau: 1, mo: 'Cuối lượt mất 6% máu tối đa' },
  uot:   { ten: 'Ướt',    xau: 1, mo: 'Nhận thêm 30% sát thương hệ Điện, dập tắt Bỏng' },
  te:    { ten: 'Tê',     xau: 1, mo: 'Mất lượt kế tiếp, sau đó 2 lượt không bị Tê hay Ngủ gật lại' },
  ngu:   { ten: 'Ngủ gật', xau: 1, mo: 'Mất lượt cho tới khi tỉnh, bị đánh thì tỉnh ngay' },
  cham:  { ten: 'Chậm',   xau: 1, mo: 'Tốc −35%' },
  nut:   { ten: 'Nứt giáp', xau: 1, mo: 'Giáp và Kháng −30%' },
  cay:   { ten: 'Cay mắt', xau: 1, mo: 'Sát thương gây ra −25%' },
  nghen: { ten: 'Nghẹn',  xau: 1, mo: 'Không dùng được kỹ năng 2 và 3' },
  hang:  { ten: 'Hăng',   mo: 'Sát thương gây ra +30%' },
  nhanh: { ten: 'Lộng gió', mo: 'Tốc +30%' },
  gong:  { ten: 'Chắn đòn', mo: 'Địch đánh 1 mục tiêu thì phải đánh con này trước' },
  ne:    { ten: 'Né',     mo: 'Tránh hẳn 1 đòn kế tiếp' },
  hoi:   { ten: 'Hồi',    mo: 'Cuối lượt hồi 8% máu tối đa' },
  gai:   { ten: 'Dội đòn', mo: 'Ai đánh trúng thì chịu lại 30% sát thương đó' },
};
const tenThu = (id, evo) => SPECIES[id].ten[+evo || 0];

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
const ultOf = (id, evo) => evo === 2 && SPECIES[id].ult2 || SPECIES[id].ult;
// Hội: xếp chung 2 hoặc 3 con cùng hội thì cả đội được thưởng. h: mức 2 con, mức 3 con
const HK = { mau: v => 'Máu +' + v + '%', thu: v => 'Giáp và Kháng +' + v + '%', toc: v => 'Tốc +' + v + '%', cong: v => 'Công và Phép +' + v + '%', chi: v => 'Chí mạng +' + v + '%',
  khien: v => 'Vào trận có khiên ' + v + '% máu', nang: v => 'Vào trận có sẵn ' + v + ' nộ', hoi: v => 'Hồi máu mạnh hơn ' + v + '%', giam: v => 'Ăn đòn nhẹ hơn ' + v + '%' };
const HOI = {
  bep:   { ten: 'Hội Nhà Bếp', tv: ['cualo', 'culi', 'nieu', 'chung', 'coi'], k: 'mau', h: [6, 14], ic: 'lua' },
  ben:   { ten: 'Hội Bến Nước', tv: ['thoiloi', 'ngheo', 'thung', 'muc', 'coc', 'cualo'], k: 'khien', h: [6, 15], ic: 'nuoc' },
  dinh:  { ten: 'Hội Sân Đình', tv: ['nghe', 'rua', 'den', 'loa', 'lac', 'trau'], k: 'thu', h: [6, 14], ic: 'khien' },
  trua:  { ten: 'Hội Trốn Ngủ Trưa', tv: ['dieu', 'vere', 'mocau', 'heo', 'ngheo', 'nghe'], k: 'toc', h: [8, 20], ic: 'toc' },
  thi:   { ten: 'Hội Mùa Thi', tv: ['rua', 'muc', 'vere', 'culi'], k: 'nang', h: [15, 30], ic: 'no' },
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
  { ten: 'Bãi Sương', tat: 'Bãi Sương', sc: 'suong' }, { ten: 'Vịnh Nồm', tat: 'Vịnh Nồm', sc: 'nom' }, { ten: 'Đỉnh Sấm Khan', tat: 'Sấm Khan', sc: 'sam' },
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
  { ten: 'Vách Dê', a: 2, foe: [['de', 13], ['heo', 13], ['ngheo', 13]], hiem: [['nieu', 40], ['muc', 20]] },
  { ten: 'Rừng Than', a: 2, foe: [['nieu', 14], ['de', 14], ['chuoi', 13, 1]], hiem: [['chung', 25], ['coc', 25]] },
  { ten: 'Đường Mây', a: 2, foe: [['trau', 14], ['co', 14, 1], ['thoiloi', 14, 1]], hiem: [['lac', 25], ['rua', 20], ['den', 15]] },
  { ten: 'Đỉnh Sấm', a: 2, boss: 1, foe: [['rua', 14, 1], ['de', 16, 1, 1.25], ['chung', 14, 1]] },
];
const expNeed = lv => Math.round(16 * Math.pow(lv, 1.35) / 2) * 2;
const LA_GIA = 40; // giá một lá trắng

// Cây Đa: leo không giới hạn, mỗi cành một trận, 5 cành có một chủ cành
const DA_MO = 4; // mở sau khi qua 4 ải
const LUAT = [
  { ten: 'Trời hanh', mo: 'Đòn hệ Lửa đau hơn 25%', el: 'lua' }, { ten: 'Mưa ngâu', mo: 'Đòn hệ Nước đau hơn 25%', el: 'nuoc' }, { ten: 'Nắng to', mo: 'Đầu mỗi vòng ai cũng +10 nộ', nang: 10 },
  { ten: 'Gió lùa', mo: 'Đòn hệ Gió đau hơn 25%', el: 'gio' }, { ten: 'Đất nứt', mo: 'Đòn hệ Đất đau hơn 25%', el: 'dat' }, { ten: 'Trời nồm', mo: 'Hồi máu chỉ còn một nửa', hoi: 0.5 },
  { ten: 'Sấm rền', mo: 'Đòn hệ Điện đau hơn 25%', el: 'dien' }, { ten: 'Cây ra lá', mo: 'Đòn hệ Cỏ đau hơn 25%', el: 'co' },
];
