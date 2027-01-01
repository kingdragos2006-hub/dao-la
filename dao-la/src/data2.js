// ===== Đợt ba: nhánh tiến hoá thứ hai, thú câu đố, đảo đêm =====
Object.assign(FX, {});
// st: chỉ số thẳng của nhánh hai, cũng đúng DIEM_ST điểm như dạng gốc: [Máu, Công, Phép, Giáp, Kháng, Tốc]
const NHANH = {
  cualo:   { ten: 'Cua Bánh Mì', st: [1045, 188, 127, 188, 156, 132], ult: 'ralo', vai: ['Dồn một đòn thật đau', 'Vừa đánh vừa nuôi đội'], ta: 'Bỏ nung gốm, chuyển sang nướng bánh. Sáu giờ sáng cả bãi thơm mùi bơ.' },
  culi:    { ten: 'Culi Khói', st: [840, 132, 224, 144, 173, 159], ult: 'khoimu', vai: ['Đốt cả đám địch', 'Phủ khói làm yếu đòn địch'], ta: 'Than tàn thì thành khói. Vẫn chậm, nhưng giờ chẳng ai nhìn thấy nó chậm.' },
  nieu:    { ten: 'Niêu Cháy', st: [1000, 120, 212, 171, 171, 126], ult: 'gionrum', vai: ['Nuôi cả đội', 'Đánh đau, chạm vào là bỏng'], ta: 'Quên tắt bếp có một lần mà nổi tiếng luôn. Miếng cháy là miếng ngon nhất.' },
  den:     { ten: 'Đèn Phố', st: [955, 106, 221, 144, 162, 176], ult: 'lenden', vai: ['Đốt nhiều đòn liên tiếp', 'Hồi máu và bơm nộ cho đội'], ta: 'Rủ thêm hai đứa em ra treo đầu ngõ. Có nó là cả phố khỏi lạc đường.' },
  thoiloi: { ten: 'Thòi Lưới', st: [925, 209, 121, 153, 150, 182], ult: 'quangluoi', vai: ['Tạt ướt cả đám địch', 'Kìm chân rồi mới đánh'], ta: 'Bị mắc lưới một lần, từ đó đi đâu cũng vác lưới theo để mắc người khác.' },
  ngheo:   { ten: 'Trâu Cày', st: [1060, 206, 123, 179, 168, 112], ult: 'cayruong', vai: ['Đứng chắn, sống dai', 'Càng đau càng húc mạnh'], ta: 'Đi trước, cái cày theo sau. Xong ruộng nhà thì cày hộ ruộng người ta.' },
  thung:   { ten: 'Ghe Chợ Nổi', st: [1075, 168, 118, 185, 176, 138], ult: 'chonoi', vai: ['Đỡ đòn rồi húc lại', 'Phát đồ cho cả đội'], ta: 'Bán gì thì treo cái đó lên cây sào. Hôm nay treo dứa, mai chưa biết.' },
  muc:     { ten: 'Mực Một Nắng', st: [855, 123, 221, 138, 179, 168], bo: ['quatnan', 'loakinh', 'gioman'], ult: 'nuongmuc', vai: ['Kết liễu đối phương yếu máu', 'Tung chiêu cuối liên tục'], ta: 'Phơi đúng một nắng, thiếu thì ươn, thừa thì dai. Nó canh giờ kỹ lắm.' },
  mang:    { ten: 'Cây Nêu', st: [940, 112, 218, 162, 170, 150], ult: 'dungneu', vai: ['Che chắn và hồi máu', 'Phạt con dính hiệu ứng xấu'], ta: 'Đứng giữa sân từ hai ba tháng Chạp. Chuông khánh kêu là xui xẻo tự tránh đường.' },
  chung:   { ten: 'Anh Tét', st: [1090, 197, 123, 173, 168, 121], ult: 'catkhoanh', vai: ['Lì đòn, tiếp sức cả đội', 'Lăn nhanh, hạ xong đi tiếp'], ta: 'Bà con phương Nam của Bé Chưng. Tròn nên lăn được, lăn được nên tới trước.' },
  chuoi:   { ten: 'Kem Chuối', st: [970, 197, 132, 162, 159, 156], ult: 'tebuot', vai: ['Đánh dồn và hút máu', 'Làm cả đám địch chậm lại'], ta: 'Ngủ quên trong ngăn đá một đêm, dậy thấy mình dính đầy lạc rang và nước cốt dừa.' },
  trau:    { ten: 'Cụ Trầu', st: [925, 117, 218, 150, 168, 162], ult: 'quettrau', vai: ['Nuôi đội, gỡ hiệu ứng xấu', 'Đánh cay mắt và hút máu'], ta: 'Răng đen nhánh, chuyện gì cũng biết. Hỏi một câu là ngồi nghe hết buổi.' },
  vere:    { ten: 'Ve Kẹo Kéo', st: [895, 127, 206, 141, 156, 191], ult: 'hatkhuya', vai: ['Giật đau một đối phương', 'Quấy cho cả đội địch yếu đi'], ta: 'Sắm cái loa kéo, đi hát dạo khắp đảo. Hàng xóm góp tiền xin nó nghỉ.' },
  de:      { ten: 'Dê Bịt Mắt', st: [885, 212, 135, 150, 144, 182], ult: 'batduoc', vai: ['Hai đòn sét, hay làm tê', 'Đánh bừa mà trúng nhiều'], ta: 'Chơi bịt mắt với tụi trẻ rồi quên cởi khăn. Húc đâu cũng kêu bắt được rồi.' },
  loa:     { ten: 'Loa Rao Đêm', st: [955, 103, 218, 150, 162, 176], ult: 'banhkhuc', vai: ['Đánh cả đám, hay làm tê', 'Hồi máu, moi nộ của địch'], ta: 'Mười giờ đêm vẫn rao. Nghe thì đói, chạy ra tới cửa thì nó đi mất rồi.' },
  coc:     { ten: 'Cóc Cầu Mưa', st: [1090, 191, 121, 176, 171, 123], ult: 'muatrut', vai: ['Kiện một đối phương tới cùng', 'Tạt ướt rồi giật cả phe địch'], ta: 'Che lá khoai ngồi nghiến răng. Trời nghe quen, chưa kịp gọi đã mưa.' },
  nghe:    { ten: 'Nghê Men Lam', st: [940, 206, 121, 182, 179, 124], ult: 'menran', vai: ['Giữ cửa cho cả đội', 'Đánh đau, chịu phép giỏi'], ta: 'Vào lò thêm lần nữa, ra thành đồ quý. Từ đó đi đứng nhẹ hẳn, sợ mẻ.' },
  rua:     { ten: 'Rùa Cõng Tháp', st: [1075, 171, 138, 215, 179, 82], ult: 'congthap', vai: ['Tiếp lửa cho đội đánh', 'Bức tường của cả đội'], ta: 'Ngủ giữa hồ lâu quá, dậy thấy trên lưng có cái tháp. Thôi cõng luôn.' },
  heo:     { ten: 'Heo Dán Keo', st: [1045, 194, 126, 182, 165, 124], ult: 'xuban', vai: ['Để dành rồi đập một lần', 'Bắn nhiều đòn, đau là ra nộ'], ta: 'Bị đập hồi cuối năm, tự dán lại bằng băng keo. Từ đó nói gì cũng sặc ra xu.' },
  coi:     { ten: 'Cối Giã Gạo', st: [1000, 206, 111, 212, 159, 112], ult: 'giatoi', vai: ['Bám một đối phương mà nghiền', 'Lì đòn, miễn nhiễm khống chế'], ta: 'Hai cái chày thay nhau giã. Cãi nhau với nó thì mệt, nó cãi tới sáng.' },
  dieu:    { ten: 'Diều Giấy Vở', st: [825, 106, 215, 132, 159, 223], ult: 'phonggiay', vai: ['Thổi dạt cả phe địch', 'Lượn né, phóng đau một mục tiêu'], ta: 'Gấp từ trang vở bị điểm kém. Bay cao tới mức cô giáo cũng khen.' },
  co:      { ten: 'Cò Gánh Gạo', st: [865, 200, 124, 141, 153, 209], ult: 'ganhgao', vai: ['Đánh nhanh, chí mạng cao', 'Vừa đánh vừa chăm đội'], ta: 'Lặn lội bờ sông từ mờ sáng. Hai đầu gánh lúc nào cũng cân nhau.' },
  mocau:   { ten: 'Mo Áo Tơi', st: [940, 123, 182, 168, 174, 165], ult: 'chemua', vai: ['Quạt cả đám, xoay kỹ năng nhanh', 'Đứng chắn cho cả đội'], ta: 'Khâu thêm mấy lớp lá cọ là thành áo tơi. Mưa bão cỡ nào cũng đứng ngoài đồng.' },
  lac:     { ten: 'Lạc Rang', st: [870, 203, 135, 150, 150, 188], ult: 'rangno', vai: ['Dẫn cả đội đánh mạnh', 'Càng đau càng nổ to'], ta: 'Có người nghe chữ lạc rồi hiểu nhầm. Nó cũng nhầm theo, giờ mặn và giòn.' },
};
for (const id in NHANH) { const s = SPECIES[id], n = NHANH[id]; s.ten[2] = n.ten; s.ult2 = n.ult; s.ta2 = n.ta; s.vai = n.vai; s.st2 = n.st; if (n.bo) s.bo2 = n.bo; }

// Thú trong câu đố: chỉ có một dạng, sinh ra đã đủ lớn. Giải được câu đố thì được gặp
Object.assign(SPECIES, {
  gieng: { ten: ['Giếng Làng', 'Giếng Làng', 'Giếng Làng'], el: 'nuoc', vt: ['chamdan'], mot: 1, st: [1105, 118, 191, 182, 182, 106], bo: ['thagau', 'gautrong', 'tiengvong'], ult: 'vottrang', vai: ['Hồi máu, bơm nộ cho cả đội'], ta: 'Miệng lúc nào cũng há mà không nói câu nào. Đêm rằm giữ hộ cả làng mặt trăng.' },
  phich: { ten: ['Phích Hoa', 'Phích Hoa', 'Phích Hoa'], el: 'lua', vt: ['quetsan'], mot: 1, st: [940, 112, 223, 153, 165, 159], bo: ['batnut', 'rotnuoc', 'giunhiet'], ult: 'soiuc', vai: ['Làm cả đám địch bỏng nặng hơn'], ta: 'Ngoài thì hoa lá, trong thì sôi sùng sục. Ba ngày sau rót ra vẫn còn nóng.' },
  rom:   { ten: ['Cây Rơm', 'Cây Rơm', 'Cây Rơm'], el: 'co', vt: ['lachan'], mot: 1, st: [1060, 209, 120, 179, 162, 118], bo: ['rutrom', 'ramrom', 'trumrom'], ult: 'ngarom', vai: ['Trận càng dài càng mạnh'], ta: 'Đội cái nồi thủng ngồi góc sân. Gà vào ngủ nhờ, trẻ con vào trốn tìm, ai nó cũng giấu.' },
  voi:   { ten: ['Ông Bình Vôi', 'Ông Bình Vôi', 'Ông Bình Vôi'], el: 'dat', vt: ['muinhon'], mot: 1, st: [1090, 106, 212, 191, 176, 97], bo: ['gonap', 'voianda', 'mimmieng'], ult: 'dovoi', vai: ['Đòn mở đầu mà vẫn đau'], ta: 'Càng nhiều tuổi miệng càng bé lại. Hỏi xin tí vôi cũng phải ngồi nói chuyện nửa buổi.' },
  tivi:  { ten: ['Tivi Lồi', 'Tivi Lồi', 'Tivi Lồi'], el: 'dien', vt: ['phadam'], mot: 1, st: [895, 112, 209, 147, 174, 179], bo: ['votivi', 'nhieuhat', 'anten'], ult: 'dutsong', vai: ['Làm địch mất lượt'], ta: 'Cả xóm từng ngồi trước mặt nó. Muốn nét thì xoay ăng ten, muốn nữa thì vỗ một cái.' },
  phoi:  { ten: ['Dây Phơi', 'Dây Phơi', 'Dây Phơi'], el: 'gio', vt: ['muinhon'], mot: 1, st: [865, 218, 106, 135, 147, 221], bo: ['kepphoi', 'tayao', 'giatkep'], ult: 'bayday', vai: ['Ra tay trước, đánh nhiều nhát'], ta: 'Cái áo kẻ sọc bỏ quên trên dây từ hè trước. Gió lên là múa, gió tắt là ngủ.' },
});
SP_IDS.push('gieng', 'phich', 'rom', 'voi', 'tivi', 'phoi');
// Sáu thú song hệ mới (v2.5 mục 3.2): mỗi con ba dạng, hai hệ, đúng một vô hiệu, 1000 điểm chỉ số
Object.assign(SPECIES, {
  taudien: {
    ten: ['Tàu Leng Keng', 'Tàu Sắt Bờ Hồ', 'Tàu Đêm Sáng Đèn'], el: 'sat', el2: 'dien', vt: ['tieplua', 'quetsan'],
    st: [1050, 115, 185, 195, 165, 130], st2: [930, 134, 195, 170, 159, 156],
    bo: ['taudien_chuong', 'taudien_xetdien', 'taudien_lenben'], ult: 'taudien_chayngang', ult2: 'taudien_luongdien',
    vai: ['Tiếp lửa, xoay nộ chung và kéo lượt cho đội.', 'Tích thanh nộ chung dài hơn để đánh điện mạnh và nhanh.'],
    ta: 'Chiếc toa tàu điện cổ chạy dọc phố xưa, tiếng chuông leng keng gọi cả đội gom chung một bầu khí thế.',
    ta2: 'Chuyến tàu đêm cuối ngày bật sáng đèn pha vàng rực, gom đầy điện trên đường ray để phóng nhanh xé gió.',
  },
  phongdat: {
    ten: ['Phỗng Đất', 'Phỗng Đất Làng Hồ', 'Phỗng Sành Đứng Thế'], el: 'vo', el2: 'dat', vt: ['lachan', 'lachan'],
    st: [1040, 126, 165, 192, 194, 115], st2: [990, 132, 174, 194, 190, 112],
    bo: ['phongdat_vovai', 'phongdat_dungtan', 'phongdat_daptay'], ult: 'phongdat_tuongdat', ult2: 'phongdat_quyenphap',
    vai: ['Lá chắn, chia đều sát thương đơn và bọc khiên cả đội.', 'Chia sát thương có giảm trừ, phản đòn và tung quyền đất nung.'],
    ta: 'Bức tượng phỗng đất nặn tay bụng tròn thế đứng vững, sẵn sàng dang tay san sẻ từng cú đòn cho đồng đội.',
    ta2: 'Phỗng đất qua lửa nung hoá lớp da sành đanh cứng, đứng tấn ngay ngắn giữa trận mà đòn địch đánh vào chẳng ăn thua.',
  },
  roinuoc: {
    ten: ['Rối Nước', 'Chú Tễu Thuỷ Đình', 'Rối Rồng Phun Nước'], el: 'via', el2: 'nuoc', vt: ['phadam', 'quetsan'],
    st: [860, 144, 181, 140, 175, 188], st2: [890, 138, 192, 146, 168, 178],
    bo: ['roinuoc_quatnuoc', 'roinuoc_giatday', 'roinuoc_teucuoi'], ult: 'roinuoc_haoman', ult2: 'roinuoc_rongphun',
    vai: ['Phá đám, giật dây phá chiêu cuối và đẩy lùi nhịp địch.', 'Tạt ướt cả đám kết hợp giật dây gây rối loạn đội hình địch.'],
    ta: 'Con rối gỗ sung sơn mài nổi nửa thân trên mặt nước, lúc nào cũng giấu sợi dây ngầm chọc phá đối thủ.',
    ta2: 'Đầu rối rồng sơn son thếp vàng lượn sóng trên mặt ao, phun nước xối xả làm rối tung cả thuỷ đình.',
  },
  sieuthuoc: {
    ten: ['Siêu Thuốc', 'Siêu Sắc Thuốc Bắc', 'Siêu Bã Đắng'], el: 'doc', el2: 'dat', vt: ['chamdan', 'quetsan'],
    st: [1020, 106, 195, 175, 190, 130], st2: [940, 134, 192, 162, 182, 142],
    bo: ['sieuthuoc_rotnuoc', 'sieuthuoc_hamthuoc', 'sieuthuoc_xonghoi'], ult: 'sieuthuoc_sacba', ult2: 'sieuthuoc_doba',
    vai: ['Chăm đàn, phối hợp hồi máu dư để hoá Độc bào địch.', 'Khuếch đại hồi dư cả đội thành Độc và bào mòn địch dính xấu.'],
    ta: 'Chiếc siêu đất nung lúc nào cũng sôi lục bục trên bếp than, thuốc bổ cho nhà mà hơi đắng lại hoá độc cho địch.',
    ta2: 'Siêu thuốc sắc cạn đặc quánh mùi thảo mộc nồng gắt, chỉ một giọt bã rơi ra cũng làm đối thủ bủn rủn.',
  },
  kemdao: {
    ten: ['Thùng Kem Dạo', 'Thùng Kem Mút Chiều', 'Xe Kem Ống Đá Muối'], el: 'bang', el2: 'gio', vt: ['phadam', 'muinhon'],
    st: [885, 130, 192, 150, 165, 186], st2: [855, 128, 206, 145, 162, 188],
    bo: ['kemdao_bopken', 'kemdao_phahoi', 'kemdao_giolanh'], ult: 'kemdao_dongthung', ult2: 'kemdao_kemong',
    vai: ['Phá đám, giữ Chậm để khoá chặt lượt chờ kỹ năng địch.', 'Đóng băng nhịp địch và dồn sát thương lạnh lên kẻ đang Chậm.'],
    ta: 'Chiếc thùng xốp trắng bọc băng dính chạy khắp ngõ quê, tiếng kèn bóp te te vừa vang là hơi lạnh làm địch khựng lại.',
    ta2: 'Thùng kem ống bọc tôn đựng đầy đá muối rét buốt, hễ ai dính chậm là vừa kẹt chiêu vừa lạnh thấu xương.',
  },
  matna: {
    ten: ['Mặt Nạ Giấy Bồi', 'Mặt Nạ Ông Địa', 'Mặt Nạ Tuồng Đêm'], el: 'dem', el2: 'via', vt: ['tieplua', 'muinhon'],
    st: [920, 106, 205, 145, 185, 175], st2: [860, 143, 195, 138, 172, 180],
    vai: ['Tiếp lửa, lật mặt giữa hỗ trợ nộ và quấy phép theo nhịp đêm.', 'Tận dụng lúc trời tối đi trước để lật Mặt Dữ dồn phép chí tử.'],
    bo: ['matna_cuoimim', 'matna_latmat', 'matna_muadem'], ult: 'matna_hoadia', ult2: 'matna_tuongco',
    ta: 'Chiếc mặt nạ bồi từ nhiều lớp giấy báo phết hồ nếp, cứ đêm xuống lại bay lơ lửng dẫn hội đi trước.',
    ta2: 'Mặt nạ vẽ nét tuồng cổ sắc lẹm, hễ đèn tắt trời tối là lộ đôi mắt trợn đầy uy lực trên sân khấu.',
  },
});
SP_IDS.push('taudien', 'phongdat', 'roinuoc', 'sieuthuoc', 'kemdao', 'matna');
const DO_IDS = SP_IDS.filter(i => SPECIES[i].mot);
const HE_CO = heCo();
// Câu đố tự đặt. xet: xem nhật ký một trận thắng (tk) để biết đã giải chưa
const CAU_DO = {
  gieng: { manh: 0.71, hpm: 2.39, do: 'Miệng tròn mà chẳng nói năng, ngày soi mây trắng, đêm rằm ngậm trăng.', goi: 'Giếng thích lúc nào cũng đầy tới miệng. Thắng một trận khi có ít nhất 2 đồng đội đang đầy 100 nộ.', xet: t => t.day >= 2 },
  phich: { manh: 1.07, hpm: 2.35, do: 'Áo thì in cả vườn hoa, bụng thì sôi mãi mà da vẫn lành.', goi: 'Nó mê hơi nóng. Trong một trận thắng, hạ ít nhất 2 địch lúc chúng đang Bỏng.', xet: t => t.koBong >= 2 },
  rom:   { manh: 0.95, hpm: 2.43, do: 'Nắng càng to nó càng vui, chân không mà đội nồi ngồi giữa sân.', goi: 'Nó đợi tới lúc nắng gắt nhất. Thắng một trận kéo dài tới lượt 40 trở đi, đếm cả lượt của hai bên.', xet: t => t.vong >= HOT },
  voi:   { manh: 0.7, hpm: 2.35, do: 'Tuổi cao thì miệng nhỏ dần, cho ai một chút, tiếc thân nửa ngày.', goi: 'Nó keo lắm. Thắng một trận mà cả đội không tung chiêu cuối lần nào.', xet: t => !t.cuoi },
  tivi:  { manh: 1.28, hpm: 2.84, do: 'Không chân mà kể chuyện xa, hễ mà nhiễu hạt, vỗ ra vài lần.', goi: 'Nó hay đứng hình. Trong một trận thắng, làm địch mất lượt vì Tê ít nhất 2 lần.', xet: t => t.te >= 2 },
  phoi:  { manh: 1.33, hpm: 2.75, do: 'Có tay mà chẳng có người, gió lên thì múa, gió ngồi thì treo.', goi: 'Nó thích nhanh gọn. Thắng một trận trước lượt thứ 18, đếm cả lượt của hai bên.', xet: t => t.vong < 18 },
};

/* Đảo đêm: mỗi ải có một luật riêng, cấp đội bị ép về tran. foe: [thú, nhánh, hệ số máu]. vong: thắng trong chừng này lượt đi của cả hai bên thì được ấn thứ ba */
const DEM = [
  { luat: { ten: 'Hụt hơi', ap: 'ca2', mo: 'Cả hai bên chỉ nhận một nửa lượng nộ', it: 0.5, ic: 'no' }, day: 1.57, lv: 9, foe: [['mocau', 1], ['dieu', 1], ['loa', 2]] },
  { luat: { ten: 'Đất khát', ap: 'ca2', mo: 'Mọi hiệu ứng hồi máu của cả hai bên đều vô hiệu', hoi: 0, ic: 'tim' }, day: 0.92, lv: 10, foe: [['cualo', 1], ['co', 1], ['thoiloi', 2]] },
  { luat: { ten: 'Cổng khoá', ap: 'dich', mo: 'Vào trận và cứ sau 6 lượt đi, lần lượt một đối phương nhận Chắn đòn (hút mọi đòn đơn về bản thân)', khoa: 1, ic: 'khoa' }, day: 1.1, lv: 10, foe: [['nghe', 1], ['coi', 2], ['chuoi', 1]] },
  { luat: { ten: 'Nước dâng', ap: 'ca2', mo: 'Đầu lượt của bản thân, mỗi thú ở cả hai bên bị Ướt 2 lượt (dập tắt Bỏng, chịu thêm 30% sát thương hệ Điện)', uot: 1, ic: 'nuoc' }, day: 0.94, lv: 11, foe: [['vere', 1], ['coc', 2, 1.3], ['thung', 1]] },
  { luat: { ten: 'Lún chân', ap: 'ca2', mo: 'Thú ở cả hai bên dùng kỹ năng 2, 3 hoặc chiêu cuối xong sẽ tự bị Chậm 2 lượt (giảm 35% Tốc)', lun: 1, ic: 'requan' }, day: 0.68, lv: 13, foe: [['ngheo', 2], ['coi', 1], ['heo', 2]] },
  { luat: { ten: 'Trăng tròn', ap: 'ca2', mo: 'Cả hai bên: kỹ năng dùng Phép tăng 35% sát thương, kỹ năng dùng Công giảm 35% sát thương', k: 'p', ic: 'phep' }, day: 0.72, lv: 14, foe: [['trau', 1], ['muc', 1], ['culi', 2]] },
  { luat: { ten: 'Đêm hội', ap: 'ca2', mo: 'Cả hai bên: kỹ năng mở đầu (ô 1) chỉ còn 35% sát thương', nau: 0.35, ic: 'net' }, day: 1.03, lv: 14, foe: [['nghe', 2], ['den', 2], ['lac', 1]] },
  { luat: { ten: 'Gió ngược', ap: 'ca2', mo: 'Cả hai bên: thú có Tốc thấp hơn sẽ đi trước và đi nhiều lượt hơn', nguoc: 1, ic: 'gio' }, day: 0.47, lv: 15, foe: [['rua', 1], ['ngheo', 1, 1.12], ['chung', 1]] },
  { luat: { ten: 'Trăng khuyết', ap: 'ca2', mo: 'Cả hai bên: kỹ năng dùng Công tăng 35% sát thương, kỹ năng dùng Phép giảm 35% sát thương', k: 'c', ic: 'cong' }, day: 0.94, lv: 18, foe: [['de', 2], ['chung', 2], ['co', 1]] },
  { luat: { ten: 'Cháy rừng', ap: 'loc', apT: 'Mọi thú không thuộc hệ Lửa hay Nước, cả hai bên', mo: 'Đầu lượt của bản thân, mọi thú không thuộc hệ Lửa hay Nước ở cả hai bên bị Bỏng 1 lượt (cuối lượt mất 6% máu tối đa)', chay: 1, ic: 'lua' }, day: 0.64, lv: 19, foe: [['culi', 1], ['den', 1], ['nieu', 2]] },
  { luat: { ten: 'Mây dày', ap: 'ca2', mo: 'Cả hai bên: kỹ năng 2 và 3 phải chờ hồi thêm 2 lượt', cham: 2, ic: 'la' }, day: 1.05, lv: 19, foe: [['lac', 2], ['dieu', 2], ['mocau', 1]] },
  { luat: { ten: 'Sét tìm người', ap: 'ca2', mo: 'Vào trận và cứ sau 6 lượt đi, thú nhiều máu nhất của mỗi bên mất 14% máu tối đa (không thể bị hạ gục bởi luật này)', set: 14, ic: 'dien' }, day: 1.05, lv: 20, foe: [['loa', 1], ['coc', 1, 1.25], ['vere', 2]] },
];
const MEO_DEM = [
  'Nộ lên rất chậm nên hãy chọn thú có kỹ năng 2 và 3 mạnh. Phe địch có hai thú hệ Gió, đem hệ Điện khắc chế sẽ rất lợi.',
  'Hồi máu bị vô hiệu hoàn toàn. Hãy ưu tiên đội đánh nhanh hoặc chống chịu bằng khiên và Né.',
  'Đòn đánh cả 3 đối phương hoặc đánh ngẫu nhiên không bị Chắn đòn cản lại, hãy đem thú có các kỹ năng đó.',
  'Cả sân đều bị Ướt nên đòn Điện gây thêm 30% sát thương, mà phe địch có hai thú hệ Điện. Đem hệ Đất vừa vô hiệu Điện vừa khắc chế địch.',
  'Dùng chiêu lớn sẽ tự bị Chậm (giảm 35% Tốc). Hãy đánh bằng kỹ năng mở đầu và giữ chiêu mạnh cho lúc dứt điểm; phe địch nhiều Đất nên hệ Cỏ rất hợp.',
  'Ưu tiên thú đánh Phép và có chỉ số Kháng cao để vừa gây sát thương lớn vừa trụ lâu.',
  'Kỹ năng mở đầu rất yếu, hãy căn lượt hồi của kỹ năng 2 và 3, đồng thời mang thú khắc hệ địch.',
  'Tốc càng thấp càng đi trước: Rùa, Cụ Trầu, Mo Áo Tơi rất mạnh. Lưu ý đừng làm đối phương Chậm vì sẽ giúp đối phương đi sớm hơn.',
  'Ưu tiên thú đánh Công và có chỉ số Giáp cao để vừa gây sát thương lớn vừa đứng vững.',
  'Thú hệ Nước vừa miễn Bỏng ở ải này vừa khắc chế hệ Lửa của địch, càng đem nhiều càng lợi.',
  'Kỹ năng 2 và 3 hồi lâu nên kỹ năng mở đầu và chiêu cuối gánh sát thương. Phe địch toàn Gió, hệ Điện rất dễ thắng.',
  'Sét luôn đánh thú nhiều máu nhất, hãy bọc khiên sớm cho đồng đội đó. Phe địch toàn Điện nên hệ Đất vừa miễn nhiễm Điện vừa gây sát thương lớn.',
];
DEM.forEach((d, i) => { d.meo = MEO_DEM[i]; d.vong = STAGES[i].boss ? 32 : 25; d.tran = d.lv + 1; [d.dq, d.dc, d.dlv] = [[1, 2, 4], [2, 3, 6], [2, 6, 9]][STAGES[i].a]; }); // dq, dc: bậc và cấp đồ địch đeo; dlv: trần cấp đồ của mình
const AN = ['Thắng trận', 'Không đồng đội nào gục', 'Thắng nhanh'];
