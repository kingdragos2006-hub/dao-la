// ===== Bộ sưu tập giúp gì cho trận đánh: thân mật, duyên đôi, hội, sức vùng; và hành trang mang vào trận: quà quê, bảo vật làng =====
// Duyên, hội, vùng chỉ xét con nào ĐÃ CÓ (con ngồi nhà cũng tính), nhưng lợi ích chỉ rơi vào đúng con đó: duyên cho hai con của duyên, hội cho thành viên, sức vùng cho con quê ở vùng đó.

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
};
const D_IDS = Object.keys(DUYEN), duyenCua = id => D_IDS.filter(k => DUYEN[k].c.includes(id));

// Hội: đếm số con ĐÃ CÓ trong hội. Ba mức: 3 con, 5 con, đủ cả hội (hội nhỏ: 2, 3, đủ)
for (const [k, h] of Object.entries({ bep: [4, 7, 11], ben: [6, 11, 16], dinh: [7, 13, 20], trua: [7, 12, 18], thi: [6, 10, 15], vuon: [2, 3, 4], amy: [2, 4, 6], leo: [7, 13, 20], ngoai: [3, 6, 9] })) HOI[k].h = h;
const hoiMoc = k => { const n = HOI[k].tv.length; return n < 5 ? [2, 3, n] : [3, 5, n]; };
const hoiMo = (k, m) => HK[HOI[k].k](so(HOI[k].h[m - 1]));

// Sức vùng: mỗi vùng một sức, mạnh theo số thú quê ở vùng đó đã có, và chỉ giúp con quê ở vùng đó. Con nào vào trận thì tự có sức của quê nó
const VUNG = [
  { ten: 'Sương Che Lối', ic: 'v_suong', moc: [4, 8, 12], h: [14, 22, 30], mo: v => 'Trong 2 vòng đầu, ăn đòn nhẹ hơn ' + so(v) + '%', ngan: v => '2 vòng đầu nhẹ đòn ' + so(v) + '%' },
  { ten: 'Hơi Nước Mát', ic: 'v_nuoc', moc: [3, 6, 10], h: [6, 10, 13], mo: v => 'Đầu các vòng 3, 6, 9 tự hồi ' + so(v) + '% máu tối đa', ngan: v => 'Vòng 3, 6, 9 hồi ' + so(v) + '% máu' },
  { ten: 'Sấm Gọi Tên', ic: 'v_sam', moc: [2, 5, 8], h: [5, 9, 13], mo: v => 'Đầu các vòng 2, 5, 8 gọi sét đánh địch nhiều máu nhất, mất ' + so(v) + '% máu', ngan: v => 'Vòng 2, 5, 8 gọi sét ' + so(v) + '% máu' },
];
// quê của từng con: vùng đầu tiên nó chịu ra chơi; thú câu đố có quê riêng
const QUE = { gieng: 1, voi: 1, phoi: 1, rom: 2, phich: 2, tivi: 2 };
STAGES.forEach(st => [...st.foe.map(f => f[0]), ...(st.them || [])].forEach(id => { if (QUE[id] == null) QUE[id] = st.a; }));
const dongHuong = a => SP_IDS.filter(id => QUE[id] === a);

// Quà quê: mang tối đa 3 món vào trận, mỗi lượt ăn được một món, ăn không mất lượt. gia: giá xu ở gánh hàng
// to: a một con mình, A cả đội mình, e một con địch, E cả đám địch, g một con mình đã gục
const QUA = {
  q_khoai: { ten: 'Khoai Lùi Tro', to: 'a', hoi: 28, gia: 25, w: 10, ta: 'Bới từ bếp ra, vừa thổi vừa ăn.' },
  q_che:   { ten: 'Chè Đậu Ván', to: 'a', khien: 22, gia: 25, w: 9, ta: 'Sánh tới mức cắm thìa đứng được.' },
  q_omai:  { ten: 'Ô Mai Gừng', to: 'a', no: 35, gia: 30, w: 9, ta: 'Cay lên tới mũi, tỉnh cả buổi chiều.' },
  q_ot:    { ten: 'Bánh Đa Ớt', to: 'a', cho: [['hang', 2]], gia: 30, w: 8, ta: 'Cắn một miếng cả xóm nghe thấy.' },
  q_voi:   { ten: 'Nước Vối Đá', to: 'A', sach: 1, hoi: 6, gia: 30, w: 8, ta: 'Một ca to, chuyền tay nhau uống.' },
  q_nha:   { ten: 'Kẹo Mạch Nha', to: 'e', gay: [['cham', 2]], day: 1, gia: 30, w: 8, ta: 'Dính răng, dính tay, dính luôn cả ý định.' },
  q_bong:  { ten: 'Bỏng Gạo Nổ', to: 'E', mat: 7, gia: 35, w: 8, ta: 'Bịt tai lại rồi hẵng mở nắp.' },
  q_chao:  { ten: 'Cháo Hành', to: 'g', dung: 25, gia: 70, w: 3, ta: 'Bát cháo làm người ta muốn đứng dậy sống tiếp.' },
};
const Q_IDS = Object.keys(QUA), SO_O = 3, QUA_CAP = 99;
// món mê của từng con: cho ăn đúng món thì thân nhanh gấp đôi
const ME = { cualo: 'q_khoai', culi: 'q_ot', nieu: 'q_che', den: 'q_omai', phich: 'q_omai', thoiloi: 'q_bong', ngheo: 'q_voi', thung: 'q_bong', muc: 'q_omai', gieng: 'q_voi', mang: 'q_voi', chung: 'q_nha', chuoi: 'q_che', trau: 'q_voi', rom: 'q_bong', vere: 'q_nha', de: 'q_ot', loa: 'q_nha', coc: 'q_che', tivi: 'q_bong', nghe: 'q_khoai', rua: 'q_che', heo: 'q_khoai', coi: 'q_khoai', voi: 'q_nha', dieu: 'q_ot', co: 'q_voi', mocau: 'q_omai', lac: 'q_bong', phoi: 'q_ot' };

// Bảo vật làng: mang một món, nạp dần trong trận, đầy thì tự nổi lên cho cả đội rồi nạp lại từ đầu
const BAU = {
  b_mo:    { ten: 'Mõ Cá Gỗ', nap: 'kn', du: 9, cach: 'Mỗi lần đồng đội dùng 1 kỹ năng, mõ nạp thêm 1 tiếng', dv: 'tiếng', to: 'A', no: 25, mo: 2, ta: 'Treo ở đầu đình, bụng rỗng nên kêu to.' },
  b_am:    { ten: 'Ấm Chè Đầu Đình', nap: 'trung', du: 10, cach: 'Mỗi lần đồng đội bị địch đánh trúng, ấm nạp thêm 1 lần', dv: 'lần', to: 'A', hoi: 10, sach: 1, mo: 4, ta: 'Ai đi qua cũng được mời một chén, không cần quen.' },
  b_duoc:  { ten: 'Bó Đuốc Rước Đêm', nap: 'khac', du: 5, cach: 'Mỗi lần đồng đội đánh trúng đòn khắc hệ, đuốc nạp thêm 1 nhánh', dv: 'nhánh', to: 'E', mat: 8, gay: [['cay', 2]], mo: 8, ta: 'Rước một vòng quanh đảo, tới sáng mới tàn.' },
  b_khanh: { ten: 'Khánh Đá', nap: 'vong', du: 3, cach: 'Cứ qua mỗi vòng đấu, khánh tự nạp thêm 1 tiếng', dv: 'tiếng', to: 'A', khien: 12, mo: 12, ta: 'Đá mà biết hát, gõ nhẹ thôi là đủ.' },
  b_kieu:  { ten: 'Kiệu Rước Làng', nap: 'guc', du: 2, cach: 'Mỗi khi có 1 con bị hạ gục (bên nào cũng tính), kiệu nạp thêm 1 đoạn', dv: 'đoạn', to: 'A', cho: [['hang', 2]], no: 15, canh: 10, ta: 'Tám người khiêng, cả làng đi theo hò.' },
};
const B_IDS = Object.keys(BAU);
// chữ mô tả sinh thẳng từ số liệu nên không lệch với luật được
function moHT(d) {
  const ai = { a: 'Một con đội mình', A: 'Cả đội', e: 'Một con địch', E: 'Cả đám địch', g: 'Một con đã gục' }[d.to], l = [];
  if (d.sach) l.push('được gỡ hết hiệu ứng xấu'); if (d.hoi) l.push('hồi ' + d.hoi + '% máu'); if (d.khien) l.push('nhận khiên ' + d.khien + '% máu'); if (d.no) l.push('+' + d.no + ' nộ'); if (d.mat) l.push('mất ' + d.mat + '% máu');
  for (const [f, n] of d.cho || []) l.push(FX[f].ten + ' ' + n + ' lượt'); for (const [f, n] of d.gay || []) l.push('bị ' + FX[f].ten + ' ' + n + ' lượt'); if (d.day) l.push('phải đi cuối vòng'); if (d.dung) l.push('đứng dậy với ' + d.dung + '% máu');
  return ai + ' ' + (l.length > 1 ? l.slice(0, -1).join(', ') + ' và ' + l[l.length - 1] : l[0]);
}
