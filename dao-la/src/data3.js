// ===== Bộ sưu tập giúp gì cho trận đánh: thân mật, duyên đôi, sưu tập; và hành trang mang vào trận: quà quê, bảo vật làng =====
// Duyên đôi giúp hai con của duyên (ngồi nhà cũng tính bậc). Sưu tập: mỗi loài đang có cộng thẳng cho mọi thú của người chơi, kể cả ban đêm, cộng sau phần trăm.

// Thân mật: điểm tích từ chơi chung, đủ mốc thì thêm một trái tim
const THAN_MOC = [6, 16, 32, 55, 85];
const THAN_TEN = ['Còn lạ', 'Quen mặt', 'Chịu cho xoa đầu', 'Đi theo khắp đảo', 'Giận cũng không bỏ về', 'Như ruột thịt'];
const THAN_DUOC = { thang: 2, thua: 1, qua: 2, up: 3, thoat: 1, an: 4, me: 9 }; // thắng, thua trận; ăn quà trong trận; úp được, chạy thoát khi trốn tìm; cho ăn ở nhà, món mê

// Duyên đôi. t: thuộc tính hai con phải cùng nâng; bậc tính theo con thấp hơn. h: trị từng bậc
const DK = {
  cap:  { ten: 'Cấp', ic: 'sao', moc: [0, 8, 15, 24], doc: m => 'cấp ' + m, so: v => 'Cấp ' + v },
  than: { ten: 'Thân mật', ic: 'tim', moc: [0, 1, 3, 5], doc: m => m + ' tim', so: v => v + ' tim' },
  lon:  { ten: 'Tiến hoá', ic: 'ho', moc: [0, 1], doc: () => 'tiến hoá', so: v => v ? 'Đã lớn' : 'Chưa lớn' },
};
const DUYEN = {
  congl: { ten: 'Cổng Làng', c: ['mang', 'nghe'], t: 'cap', k: 'thu', h: [9, 17, 25, 34], ta: 'Luỹ tre bên trái, con nghê bên phải. Người lạ đi qua tự nhiên nói nhỏ lại.' },
  cua:   { ten: 'Cơm Dẻo Canh Cua', c: ['cualo', 'nieu'], t: 'than', k: 'mau', h: [5, 9, 14, 19], ta: 'Một đứa nổi lửa, một đứa thổi cơm. Bữa nào cũng dư đúng một bát.' },
  dinho: { ten: 'Đi Nhờ Thúng', c: ['thoiloi', 'thung'], t: 'cap', k: 'mau', h: [4, 8, 12, 17], ta: 'Cá mà sợ nước sâu nên xin ngồi nhờ. Thúng xoay vòng, nó tưởng đang đi xa.' },
  dongca: { ten: 'Dàn Đồng Ca', c: ['vere', 'loa'], t: 'lon', k: 'cong', h: [3, 8], ta: 'Một đứa rè, một đứa to. Hát chung thì cả đảo tỉnh ngủ mà không ai dám chê.' },
  day:   { ten: 'Diều Mắc Dây Phơi', c: ['dieu', 'phoi'], t: 'than', k: 'giam', h: [4, 7, 11, 15], ta: 'Lần đầu là tai nạn. Từ lần thứ hai trở đi thì nó cố tình.' },
  daucau: { ten: 'Cò Đậu Lưng Trâu', c: ['co', 'ngheo'], t: 'lon', k: 'cong', h: [4, 12], ta: 'Trâu có người gãi lưng, cò có chỗ ngắm ruộng. Không ai trả tiền ai.' },
  gaomoi: { ten: 'Gạo Mới Gói Bánh', c: ['coi', 'chung'], t: 'cap', k: 'mau', h: [4, 8, 12, 17], ta: 'Cối giã cả buổi, Bé Chưng ngồi chờ, thỉnh thoảng hỏi đã xong chưa.' },
  trau:  { ten: 'Trầu Phải Có Cau', c: ['trau', 'mocau'], t: 'than', k: 'hoi', h: [2, 3, 4, 6], ta: 'Thiếu một đứa là câu chuyện không mở đầu được.' },
  thamvoi: { ten: 'Quệt Tí Vôi', c: ['trau', 'voi'], t: 'cap', k: 'khien', h: [6, 11, 16, 21], ta: 'Ông keo với cả làng, riêng với Trầu thì lúc nào cũng còn.' },
  densach: { ten: 'Đèn Sách', c: ['den', 'muc'], t: 'lon', k: 'nang', h: [12, 33], ta: 'Đèn soi, mực viết. Chữ vẫn xấu nhưng xấu có ánh sáng.' },
  chotv: { ten: 'Cả Xóm Xem Nhờ', c: ['loa', 'tivi'], t: 'cap', k: 'nang', h: [10, 16, 22, 28], ta: 'Loa rao một câu, bảy nhà bê ghế sang. Tivi giả vờ nhiễu cho đỡ ngại.' },
  dongda: { ten: 'Bia Đá Trống Đồng', c: ['rua', 'lac'], t: 'lon', k: 'thu', h: [7, 17], ta: 'Một đứa nhớ tên người, một đứa nhớ đường bay. Cộng tuổi lại thì đừng hỏi.' },
  thantro: { ten: 'Ủ Than Qua Đêm', c: ['culi', 'phich'], t: 'cap', k: 'cong', h: [3, 6, 9, 12], ta: 'Đứa giữ lửa, đứa giữ nước sôi. Sáng ra ai cũng có trà.' },
  trom:  { ten: 'Dê Trộm Lá Chuối', c: ['de', 'chuoi'], t: 'than', k: 'khien', h: [7, 14, 21, 28], ta: 'Bị gặm mãi thành quen. Hôm nào dê không tới, chuối lại ngóng.' },
  caumuc: { ten: 'Câu Mực Đêm Rằm', c: ['thung', 'muc'], t: 'lon', k: 'chi', h: [9, 26], ta: 'Thúng thả đèn, mực bơi lên. Không ai câu ai, chỉ ngồi ngắm trăng.' },
  miengg: { ten: 'Cóc Ngồi Miệng Giếng', c: ['coc', 'gieng'], t: 'than', k: 'hoi', h: [2, 3, 4, 6], ta: 'Họ hàng nó ngồi dưới đáy. Nó ngồi trên miệng cho biết trời rộng cỡ nào.' },
  nhairom: { ten: 'Trâu Rút Trộm Rơm', c: ['ngheo', 'rom'], t: 'than', k: 'giam', h: [3, 5, 7, 10], ta: 'Rút mỗi ngày một cọng. Cây rơm biết, chỉ đếm cho vui.' },
  dedanh: { ten: 'Để Dành Mua Tivi', c: ['heo', 'tivi'], t: 'cap', k: 'chi', h: [6, 11, 17, 24], ta: 'Để dành ba năm mới đủ. Mua về rồi heo vẫn ngồi canh, sợ tivi đi mất.' },
  phoco:  { ten: 'Tiếng Phố Cổ', c: ['taudien', 'loa'], t: 'cap', k: 'nang', h: [10, 16, 22, 28], ta: 'Một đứa leng keng trên đường ray, một đứa ra rả trên cột điện, đi cùng nhau là cả góc phố rộn ràng.' },
  hophap: { ten: 'Đôi Hộ Pháp Làng', c: ['phongdat', 'nghe'], t: 'lon', k: 'thu', h: [7, 17], ta: 'Nghê đá gác cổng đình còn phỗng đất giữ chân bàn thờ, hai đứa đứng chung là tường thành khó lay.' },
  benao:  { ten: 'Trên Bến Dưới Ao', c: ['roinuoc', 'thung'], t: 'than', k: 'mau', h: [5, 9, 14, 19], ta: 'Một đứa chèo thúng giữa sông, một đứa múa rối trong thuỷ đình, cứ có nước là bày trò ngay.' },
  beplua: { ten: 'Góc Bếp Lửa Hồng', c: ['sieuthuoc', 'nieu'], t: 'than', k: 'hoi', h: [2, 3, 4, 6], ta: 'Niêu đất nấu cơm còn siêu đất sắc thuốc, đứng chung bếp là cả nhà vừa no bụng vừa khỏi ốm.' },
  quavat: { ten: 'Quà Vặt Trưa Hè', c: ['kemdao', 'chuoi'], t: 'cap', k: 'toc', h: [4, 7, 11, 15], ta: 'Bắp chuối hoá kem chuối gặp thùng kem dạo bấm kèn te te, cả xóm trẻ con chạy ùa ra ngõ.' },
  hoidem: { ten: 'Hội Đêm Trung Thu', c: ['matna', 'den'], t: 'lon', k: 'cong', h: [4, 12], ta: 'Đèn lồng thắp sáng lối đi còn mặt nạ giấy bồi dẫn đầu đoàn múa, gặp nhau là rước hội thâu đêm.' },
};
const D_IDS = Object.keys(DUYEN), duyenCua = id => D_IDS.filter(k => DUYEN[k].c.includes(id));

// Sưu tập: mỗi loài cố định một loại thưởng phẳng, quay vòng theo thứ tự SP_IDS: Máu +5, Công và Phép +1, Giáp và Kháng +1, Tốc +1
const SUU_LOAI = [
  { k: 'mau',  v: 5, ten: 'Máu +5',           ngan: 'Máu +5',       bh: 'Máu +5' },
  { k: 'cong', v: 1, ten: 'Công và Phép +1',  ngan: 'Công/Phép +1', bh: 'Công/Phép +1' },
  { k: 'thu',  v: 1, ten: 'Giáp và Kháng +1', ngan: 'Giáp/Kháng +1', bh: 'Giáp/Kháng +1' },
  { k: 'toc',  v: 1, ten: 'Tốc +1',           ngan: 'Tốc +1',       bh: 'Tốc +1' },
];
const suuCua = id => { const i = SP_IDS.indexOf(id); return SUU_LOAI[(i < 0 ? 0 : i) % 4]; };
function suuTong(S) {
  const t = { n: 0, mau: 0, cong: 0, thu: 0, toc: 0 };
  if (!S || !S.own) return t;
  for (const id of SP_IDS) if (S.own[id]) { const s = suuCua(id); t.n++; t[s.k] += s.v; }
  return t;
}
function moSuu(t) {
  if (!t) return 'chưa có gì';
  const l = [];
  if (t.mau) l.push('Máu +' + t.mau);
  if (t.cong) l.push('Công và Phép +' + t.cong);
  if (t.thu) l.push('Giáp và Kháng +' + t.thu);
  if (t.toc) l.push('Tốc +' + t.toc);
  return l.join(', ') || 'chưa có gì';
}
// quê của từng con: vùng đầu tiên nó chịu ra chơi; thú câu đố có quê riêng (dùng để lọc và ghi nguồn gốc)
const QUE = { gieng: 1, voi: 1, phoi: 1, rom: 2, phich: 2, tivi: 2 };
STAGES.forEach(st => [...st.foe.map(f => f[0]), ...(st.them || [])].forEach(id => { if (QUE[id] == null) QUE[id] = st.a; }));

// Quà quê: mang tối đa 3 món vào trận, mỗi lượt ăn được một món, ăn không mất lượt. gia: giá xu ở gánh hàng
// to: a một con mình, A cả đội mình, e một con địch, E cả đám địch, g một con mình đã gục
const QUA = {
  q_khoai: { ten: 'Khoai Lùi Tro', ap: 'dong', to: 'a', hoi: 28, gia: 25, w: 10, ta: 'Bới từ bếp ra, vừa thổi vừa ăn.' },
  q_che:   { ten: 'Chè Đậu Ván', ap: 'dong', to: 'a', khien: 22, gia: 25, w: 9, ta: 'Sánh tới mức cắm thìa đứng được.' },
  q_omai:  { ten: 'Ô Mai Gừng', ap: 'dong', to: 'a', no: 35, gia: 30, w: 9, ta: 'Cay lên tới mũi, tỉnh cả buổi chiều.' },
  q_ot:    { ten: 'Bánh Đa Ớt', ap: 'dong', to: 'a', cho: [['hang', 2]], gia: 30, w: 8, ta: 'Cắn một miếng cả xóm nghe thấy.' },
  q_voi:   { ten: 'Nước Vối Đá', ap: 'minh', to: 'A', sach: 1, hoi: 6, gia: 30, w: 8, ta: 'Một ca to, chuyền tay nhau uống.' },
  q_nha:   { ten: 'Kẹo Mạch Nha', ap: 'dich', to: 'e', gay: [['cham', 2], ['nut', 2]], day: 1, gia: 30, w: 8, ta: 'Dính răng, dính tay, dính luôn cả ý định.' },
  q_bong:  { ten: 'Bỏng Gạo Nổ', ap: 'dich', to: 'E', mat: 7, gia: 35, w: 8, ta: 'Bịt tai lại rồi hẵng mở nắp.' },
  q_chao:  { ten: 'Cháo Hành', ap: 'dong', to: 'g', dung: 25, gia: 70, w: 3, ta: 'Bát cháo làm người ta muốn đứng dậy sống tiếp.' },
};
const Q_IDS = Object.keys(QUA), SO_O = 3, QUA_CAP = 99;
// món mê của từng con: cho ăn đúng món thì thân nhanh gấp đôi
const ME = { cualo: 'q_khoai', culi: 'q_ot', nieu: 'q_che', den: 'q_omai', phich: 'q_omai', thoiloi: 'q_bong', ngheo: 'q_voi', thung: 'q_bong', muc: 'q_omai', gieng: 'q_voi', mang: 'q_voi', chung: 'q_nha', chuoi: 'q_che', trau: 'q_voi', rom: 'q_bong', vere: 'q_nha', de: 'q_ot', loa: 'q_nha', coc: 'q_che', tivi: 'q_bong', nghe: 'q_khoai', rua: 'q_che', heo: 'q_khoai', coi: 'q_khoai', voi: 'q_nha', dieu: 'q_ot', co: 'q_voi', mocau: 'q_omai', lac: 'q_bong', phoi: 'q_ot', taudien: 'q_omai', phongdat: 'q_khoai', roinuoc: 'q_che', sieuthuoc: 'q_voi', kemdao: 'q_nha', matna: 'q_bong' };

// Bảo vật làng: mang một món, nạp dần trong trận, đầy thì tự nổi lên cho cả đội rồi nạp lại từ đầu
const BAU = {
  b_mo:    { ten: 'Mõ Cá Gỗ', ap: 'minh', nap: 'kn', du: 4, cach: 'Mỗi lần một đồng đội dùng 1 kỹ năng, mõ nạp thêm 1 tiếng', dv: 'tiếng', to: 'A', no: 25, mo: 2, ta: 'Treo ở đầu đình, bụng rỗng nên kêu to.' },
  b_am:    { ten: 'Ấm Chè Đầu Đình', ap: 'minh', nap: 'trung', du: 6, cach: 'Mỗi lần một đồng đội bị đối phương đánh trúng, ấm nạp thêm 1 lần', dv: 'lần', to: 'A', hoi: 10, sach: 1, mo: 4, ta: 'Ai đi qua cũng được mời một chén, không cần quen.' },
  b_duoc:  { ten: 'Bó Đuốc Rước Đêm', ap: 'dich', nap: 'khac', du: 3, cach: 'Mỗi lần một đồng đội đánh trúng đòn khắc hệ, đuốc nạp thêm 1 nhánh', dv: 'nhánh', to: 'E', mat: 8, gay: [['cay', 2]], mo: 8, ta: 'Rước một vòng quanh đảo, tới sáng mới tàn.' },
  b_khanh: { ten: 'Khánh Đá', ap: 'minh', nap: 'luot', du: 2, cach: 'Vào trận và cứ sau 6 lượt đi của cả trận, khánh tự nạp thêm 1 tiếng', dv: 'tiếng', to: 'A', khien: 12, mo: 12, ta: 'Đá mà biết hát, gõ nhẹ thôi là đủ.' },
  b_kieu:  { ten: 'Kiệu Rước Làng', ap: 'minh', nap: 'guc', du: 1, cach: 'Mỗi khi có 1 thú bị hạ gục (bên nào cũng tính), kiệu nạp thêm 1 đoạn', dv: 'đoạn', to: 'A', cho: [['hang', 2]], no: 15, canh: 10, ta: 'Tám người khiêng, cả làng đi theo hò.' },
};
const B_IDS = Object.keys(BAU);
// chữ mô tả sinh thẳng từ số liệu nên không lệch với luật được
const FX_NGAN = {
  bong: 'cuối lượt mất 6% máu tối đa', uot: 'dập tắt Bỏng, chịu thêm 30% sát thương hệ Điện',
  te: 'mất lượt kế tiếp, sau đó miễn Tê và Ngủ gật 2 lượt', ngu: 'mất lượt, bị đánh trúng sẽ tỉnh ngay',
  cham: 'giảm 35% Tốc', nut: 'giảm 30% Giáp và Kháng', cay: 'giảm 25% sát thương đánh ra',
  nghen: 'tạm khoá kỹ năng 2 và 3', hang: 'tăng 30% sát thương đánh ra', nhanh: 'tăng 30% Tốc',
  gong: 'hút mọi đòn đơn của địch về mình', ne: 'tránh hoàn toàn 1 đòn đánh kế tiếp',
  hoi: 'cuối lượt hồi 8% máu tối đa', gai: 'phản lại 30% sát thương cho kẻ đánh trúng',
  doc: 'cuối lượt mất 4% máu tối đa mỗi lớp, tối đa 3 lớp',
  khoa: 'không dùng lại được kỹ năng vừa dùng', hen: 'hết lượt đếm thì nổ thêm một đòn', che: 'một phần sát thương chuyển sang người che',
};
function moHT(d) {
  const ai = { a: 'Một đồng đội', A: 'Cả đội mình', e: 'Một đối phương', E: 'Cả phe địch', g: 'Một đồng đội đã gục' }[d.to], l = [];
  if (d.sach) l.push('được gỡ hết hiệu ứng xấu'); if (d.hoi) l.push('hồi ' + d.hoi + '% máu tối đa'); if (d.khien) l.push('nhận khiên ' + d.khien + '% máu tối đa'); if (d.no) l.push('nhận +' + d.no + ' nộ'); if (d.mat) l.push('mất ' + d.mat + '% máu tối đa');
  for (const [f, n] of d.cho || []) l.push('nhận ' + FX[f].ten + ' ' + n + ' lượt' + (FX_NGAN[f] ? ' (' + FX_NGAN[f] + ')' : ''));
  for (const [f, n] of d.gay || []) l.push('bị ' + FX[f].ten + ' ' + n + ' lượt' + (FX_NGAN[f] ? ' (' + FX_NGAN[f] + ')' : ''));
  if (d.day) l.push('bị đẩy xuống cuối hàng chờ'); if (d.dung) l.push('đứng dậy với ' + d.dung + '% máu tối đa');
  return ai + ' ' + (l.length > 1 ? l.slice(0, -1).join(', ') + ' và ' + l[l.length - 1] : l[0]);
}

// ===== Luật ải: mỗi ải ngày, đêm và Cây Đa đều có một mặt tốt, một mặt xấu, cả hai bên cùng chịu =====
const LUAT_AI = [
  { ten: 'Cỏ đẫm sương', ic: 'co', icT: 'hoi', icX: 'he_lua', hoiV: 3, elM: { lua: -15 }, tot: 'Đầu lượt của bản thân, mỗi thú ở cả hai bên hồi 3% máu tối đa', xau: 'Cả hai bên: đòn hệ Lửa giảm 15% sát thương' },
  { ten: 'Nắng hanh', ic: 'lua', icT: 'he_lua', icX: 'hoi', elM: { lua: 20 }, hoi: 0.75, tot: 'Cả hai bên: đòn hệ Lửa tăng 20% sát thương', xau: 'Cả hai bên: mọi hiệu ứng hồi máu giảm 25%' },
  { ten: 'Gió lùa cổng', ic: 'gio', icT: 'he_gio', icX: 'khien', elM: { gio: 20 }, khien: 0.75, tot: 'Cả hai bên: đòn hệ Gió tăng 20% sát thương', xau: 'Cả hai bên: mọi hiệu ứng tạo khiên giảm 25%' },
  { ten: 'Nước dâng', ic: 'nuoc', icT: 'hoi', icX: 'he_dien', hoi: 1.2, elM: { dien: 30 }, tot: 'Cả hai bên: mọi hiệu ứng hồi máu tăng 20%', xau: 'Cả hai bên: mọi thú chịu thêm 30% sát thương từ đòn hệ Điện' },
  { ten: 'Bùn níu chân', ic: 'requan', icT: 'giap', icX: 'f_cham', giap: 15, lunU: 1, tot: 'Cả hai bên: Giáp của mọi thú tăng 15%', xau: 'Cả hai bên: dùng chiêu cuối xong sẽ tự bị Chậm 1 lượt (giảm 35% Tốc)' },
  { ten: 'Hương sen', ic: 'no', icT: 'no', icX: 'khang', nang: 8, khang: -15, tot: 'Đầu lượt của bản thân, mỗi thú ở cả hai bên nhận thêm 8 nộ', xau: 'Cả hai bên: Kháng của mọi thú giảm 15%' },
  { ten: 'Trống hội', ic: 'net', icT: 'sat', icX: 'kn_', nau: 1.25, o23: 0.9, tot: 'Cả hai bên: kỹ năng mở đầu (ô 1) tăng 25% sát thương', xau: 'Cả hai bên: kỹ năng ô 2 và ô 3 giảm 10% sát thương' },
  { ten: 'Gió giật', ic: 'gio', icT: 'chi', icX: 'khien', chi: 10, khien: 0.7, tot: 'Cả hai bên: tỉ lệ chí mạng của mọi thú tăng 10%', xau: 'Cả hai bên: mọi hiệu ứng tạo khiên giảm 30%' },
  { ten: 'Đá lở', ic: 'dat', icT: 'he_dat', icX: 'mau', elM: { dat: 20 }, cuoiMat: 6, tot: 'Cả hai bên: đòn hệ Đất tăng 20% sát thương', xau: 'Cứ sau 6 lượt đi của cả trận, thú nhiều máu nhất mỗi bên mất 6% máu tối đa (không thể bị hạ gục bởi luật này)' },
  { ten: 'Tàn lửa', ic: 'lua', icT: 'cong', icX: 'f_bong', cong: 10, chay: 2, tot: 'Cả hai bên: Công và Phép của mọi thú tăng 10%', xau: 'Cứ 2 lượt của bản thân, mọi thú không thuộc hệ Lửa hoặc Nước ở cả hai bên bị Bỏng 1 lượt (cuối lượt mất 6% máu tối đa)' },
  { ten: 'Mây quẩn', ic: 'la', icT: 'luot', icX: 'luot', fxTot: 1, fxXau: 1, tot: 'Cả hai bên: mọi hiệu ứng tốt kéo dài thêm 1 lượt', xau: 'Cả hai bên: mọi hiệu ứng xấu cũng kéo dài thêm 1 lượt' },
  { ten: 'Sấm khan', ic: 'dien', icT: 'he_dien', icX: 'no', elM: { dien: 20 }, setNo: 20, tot: 'Cả hai bên: đòn hệ Điện tăng 20% sát thương', xau: 'Vào trận và cứ sau 6 lượt đi, sét đánh thú nhiều nộ nhất mỗi bên làm mất 20 nộ' },
];
const TOT_DEM = [
  { ten: 'Hụt hơi', icT: 'kn_', icX: 'no', o23: 1.15, tot: 'Cả hai bên: kỹ năng ô 2 và ô 3 tăng 15% sát thương', xau: 'Cả hai bên: mọi lượng nộ nhận được trong trận bị giảm một nửa' },
  { ten: 'Đất khát', icT: 'khien', icX: 'hoi', khien: 1.4, tot: 'Cả hai bên: mọi hiệu ứng tạo khiên tăng 40%', xau: 'Cả hai bên: mọi hiệu ứng hồi máu đều không có tác dụng' },
  { ten: 'Cổng khoá', ap: 'loc', apT: 'Mặt tốt cho cả hai bên, mặt xấu chỉ phe địch được Chắn đòn', icT: 'dich3', icX: 'f_gong', nhieu: 1.25, tot: 'Cả hai bên: đòn trúng nhiều mục tiêu tăng 25% sát thương', xau: 'Vào trận và cứ sau 6 lượt đi, một đối phương luân phiên nhận Chắn đòn (hút mọi đòn đơn mục tiêu về bản thân)' },
  { ten: 'Nước dâng', icT: 'hoi', icX: 'f_uot', hoi: 1.25, tot: 'Cả hai bên: mọi hiệu ứng hồi máu tăng 25%', xau: 'Đầu lượt của bản thân, mỗi thú ở cả hai bên bị Ướt 2 lượt (dập tắt Bỏng, chịu thêm 30% sát thương hệ Điện)' },
  { ten: 'Lún chân', icT: 'giap', icX: 'f_cham', giap: 15, tot: 'Cả hai bên: Giáp của mọi thú tăng 15%', xau: 'Cả hai bên: dùng kỹ năng ô 2, ô 3 hoặc chiêu cuối xong sẽ tự bị Chậm 2 lượt (giảm 35% Tốc)' },
  { ten: 'Trăng tròn', icT: 'phep', icX: 'cong', tot: 'Cả hai bên: kỹ năng dùng Phép tăng 35% sát thương', xau: 'Cả hai bên: kỹ năng dùng Công giảm 35% sát thương' },
  { ten: 'Đêm hội', icT: 'no', icX: 'sat', nang: 10, tot: 'Đầu lượt của bản thân, mỗi thú ở cả hai bên nhận thêm 10 nộ', xau: 'Cả hai bên: kỹ năng mở đầu (ô 1) chỉ còn 35% sát thương bình thường' },
  { ten: 'Gió ngược', icT: 'chi', icX: 'toc', chi: 10, tot: 'Cả hai bên: tỉ lệ chí mạng của mọi thú tăng 10%', xau: 'Cả hai bên: thứ tự đi bị đảo ngược, thú có Tốc thấp hơn sẽ đi trước và đi nhiều lượt hơn' },
  { ten: 'Trăng khuyết', icT: 'cong', icX: 'phep', tot: 'Cả hai bên: kỹ năng dùng Công tăng 35% sát thương', xau: 'Cả hai bên: kỹ năng dùng Phép giảm 35% sát thương' },
  { ten: 'Cháy rừng', ap: 'ca2', icT: 'cong', icX: 'f_bong', cong: 10, tot: 'Cả hai bên: Công và Phép của mọi thú tăng 10%', xau: 'Đầu mỗi lượt của bản thân, mọi thú không thuộc hệ Lửa hoặc Nước ở cả hai bên bị Bỏng 1 lượt (cuối lượt mất 6% máu tối đa)' },
  { ten: 'Mây dày', icT: 'luot', icX: 'khoa', fxTot: 1, tot: 'Cả hai bên: mọi hiệu ứng tốt kéo dài thêm 1 lượt', xau: 'Cả hai bên: kỹ năng ô 2 và ô 3 phải chờ hồi lâu hơn bình thường 2 lượt' },
  { ten: 'Sét tìm người', icT: 'he_dien', icX: 'set', elM: { dien: 20 }, tot: 'Cả hai bên: đòn hệ Điện tăng 20% sát thương', xau: 'Vào trận và cứ sau 6 lượt đi, sét giáng xuống thú nhiều máu nhất mỗi bên làm mất 14% máu tối đa (không thể bị hạ gục bởi luật này)' },
];
const THEM_DA = [
  { ten: 'Trời hanh', icT: 'he_lua', icX: 'hoi', hoi: 0.75, tot: 'Cả hai bên: mọi đòn hệ Lửa tăng 25% sát thương', xau: 'Cả hai bên: mọi hiệu ứng hồi máu giảm 25%' },
  { ten: 'Mưa ngâu', icT: 'he_nuoc', icX: 'he_lua', elM: { lua: -25 }, tot: 'Cả hai bên: mọi đòn hệ Nước tăng 25% sát thương', xau: 'Cả hai bên: đòn hệ Lửa giảm 25% sát thương' },
  { ten: 'Nắng to', icT: 'no', icX: 'mau', matV: 3, tot: 'Đầu lượt của bản thân, mỗi thú ở cả hai bên nhận thêm 10 nộ', xau: 'Đầu lượt của bản thân, mỗi thú ở cả hai bên mất 3% máu tối đa (không thể bị hạ gục bởi luật này)' },
  { ten: 'Gió lùa', icT: 'he_gio', icX: 'khien', khien: 0.7, tot: 'Cả hai bên: mọi đòn hệ Gió tăng 25% sát thương', xau: 'Cả hai bên: mọi hiệu ứng tạo khiên giảm 30%' },
  { ten: 'Đất nứt', icT: 'he_dat', icX: 'f_cham', lunU: 1, tot: 'Cả hai bên: mọi đòn hệ Đất tăng 25% sát thương', xau: 'Cả hai bên: dùng chiêu cuối xong sẽ tự bị Chậm 1 lượt (giảm 35% Tốc)' },
  { ten: 'Trời nồm', icT: 'khien', icX: 'hoi', khien: 1.3, tot: 'Cả hai bên: mọi hiệu ứng tạo khiên tăng 30%', xau: 'Cả hai bên: mọi hiệu ứng hồi máu chỉ còn một nửa' },
  { ten: 'Sấm rền', icT: 'he_dien', icX: 'no', setNo: 15, tot: 'Cả hai bên: mọi đòn hệ Điện tăng 25% sát thương', xau: 'Vào trận và cứ sau 6 lượt đi, thú nhiều nộ nhất mỗi bên mất 15 nộ' },
  { ten: 'Cây ra lá', icT: 'he_co', icX: 'khang', khang: -10, tot: 'Cả hai bên: mọi đòn hệ Cỏ tăng 25% sát thương', xau: 'Cả hai bên: Kháng của mọi thú giảm 10%' },
];
LUAT_AI.forEach((l, i) => { Object.assign(STAGES[i], { luat: Object.assign({ mo: l.tot + '. ' + l.xau }, l) }); });
TOT_DEM.forEach((l, i) => { const cu = DEM[i].luat.ten; Object.assign(DEM[i].luat, l, { ten: cu || l.ten, mo: l.tot + '. ' + l.xau }); });
THEM_DA.forEach((l, i) => { const cu = LUAT[i].ten; Object.assign(LUAT[i], l, { ten: cu || l.ten, mo: l.tot + '. ' + l.xau }); });
// hệ số máu địch bù cho mặt luật mới, để tỉ lệ thắng từng ải gần như trước khi có luật (đo bằng máy đánh thử)
[1.02, 1.1, 1.05, 1.04, 0.95, 1.08, 1.11, 1.02, 1.13, 1.18, 1.0, 0.96].forEach((x, i) => { STAGES[i].day = x; });
[1.117, 0.796, 1.103, 0.985, 0.956, 1.012, 1.026, 0.835, 0.989, 0.926, 0.969, 0.825].forEach((x, i) => { DEM[i].day = Math.round((DEM[i].day || 1) * x * 1000) / 1000; });
