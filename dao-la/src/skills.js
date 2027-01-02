// ===== Kỹ năng: mỗi con đúng 4 kỹ năng chủ động và 1 bị động. Chữ mô tả sinh thẳng từ số liệu nên luôn khớp với luật =====
/* to: e một địch, E mọi địch, 2 hai địch khác nhau, r3 r4 r5 số lần đánh ngẫu nhiên, a một đồng đội, A cả đội, s bản thân
   suc: phần trăm chỉ số, k: c Công (trừ theo Giáp) hay p Phép (trừ theo Kháng), n: không tính hệ, lan: số nhát
   gay: [[hiệu ứng, tỉ lệ, số lượt]] lên địch trúng đòn, cho: [[hiệu ứng, số lượt]] cho đồng đội, tu: như cho nhưng cho bản thân
   hoi, khien: phần trăm máu tối đa cho mục tiêu là đồng đội; với đòn đánh: khien cho bản thân, hoiM hồi bản thân, hoiY hồi đồng đội ít máu nhất, hoiA hồi cả đội
   no: nộ cho cả đội (hoặc cho mục tiêu nếu to là a), noM: nộ cho bản thân, cuop: lấy nộ của địch, hut: hút máu, ket: địch dưới nửa máu thì đau thêm
   neu: [hiệu ứng, phần trăm đau thêm], xuyen: bỏ qua phần trăm Giáp hoặc Kháng, pha: phá khiên, tan: xoá hiệu ứng tốt, day: đẩy lượt, nhanh: kéo lượt, sach: gỡ xấu, chi: chí mạng cộng thêm, cd: số lượt hồi */
const NO_MAX = 100, NO_DUNG = 25, NO_BI = 10, KN_MO = [1, 2, 5, 1];
const KN = {
  // Cua Lò: làm địch Bỏng rồi đánh con đang Bỏng
  kepthan: { ten: 'Kẹp Than', k: 'c', suc: 155, to: 'e', gay: [['bong', 25, 2]] },
  cangdo: { ten: 'Càng Đỏ', k: 'c', suc: 215, to: 'e', gay: [['bong', 60, 2]], cd: 2 },
  monaplo: { ten: 'Lò Khạc Lửa', k: 'c', suc: 160, to: 'E', gay: [['bong', 35, 2]], cd: 3 },
  nungchay: { ten: 'Nung Chảy', k: 'c', suc: 510, to: 'e', gay: [['nut', 100, 2]] },
  ralo: { ten: 'Mẻ Bánh Ra Lò', to: 'A', hoi: 32, cho: [['hang', 2]] },
  // Thòi Lòi
  quaybun: { ten: 'Quẫy Bùn', k: 'c', suc: 175, to: 'e', gay: [['cay', 25, 1]] },
  phongvay: { ten: 'Phóng Vây', k: 'c', suc: 230, to: 'e', gay: [['uot', 100, 3]], cd: 2 },
  nhaytrieu: { ten: 'Nhảy Triều', k: 'c', suc: 270, to: 'e', neu: ['uot', 30], cd: 3 },
  songbuom: { ten: 'Sóng Dựng Buồm', k: 'c', suc: 235, to: 'E', gay: [['uot', 100, 3]] },
  quangluoi: { ten: 'Quăng Lưới', k: 'c', suc: 290, to: 'E', gay: [['cham', 100, 2]] },
  // Măng
  bemang: { ten: 'Bẹ Măng', k: 'p', suc: 145, to: 'e', khien: 6 },
  requan: { ten: 'Rễ Quấn', k: 'p', suc: 205, to: 'e', gay: [['cham', 80, 2]], cd: 2 },
  nhumam: { ten: 'Nhú Mầm', to: 'a', hoi: 28, cho: [['hoi', 2]], cd: 3 },
  luytre: { ten: 'Luỹ Tre', to: 'A', hoi: 18, khien: 24 },
  dungneu: { ten: 'Dựng Nêu', k: 'p', suc: 490, to: 'e', gay: [['te', 40, 1]] },
  // Ve Rè
  rere: { ten: 'Rè Rè', k: 'p', suc: 135, to: 'e', gay: [['cham', 25, 2]] },
  nhieusong: { ten: 'Nhiễu Sóng', k: 'p', suc: 210, to: 'e', gay: [['te', 30, 1]], cd: 2 },
  ranhe: { ten: 'Ran Hè', k: 'p', suc: 180, to: 'E', cd: 3 },
  samdau: { ten: 'Sấm Đầu Mùa', k: 'p', suc: 480, to: 'e', gay: [['te', 50, 1]] },
  hatkhuya: { ten: 'Hát Tới Khuya', k: 'p', suc: 250, to: 'E', gay: [['cay', 70, 2]] },
  // Nghê Con
  cangom: { ten: 'Cắn Gốm', k: 'c', suc: 130, to: 'e', gay: [['nut', 25, 2]] },
  trungmat: { ten: 'Lườm Kẻ Lạ', to: 's', khien: 21, tu: [['gong', 1]], noM: 15, cd: 3 },
  giamsan: { ten: 'Giậm Sân Đình', k: 'c', suc: 205, to: 'E', gay: [['nut', 50, 2]], cd: 3 },
  giucua: { ten: 'Giữ Cửa', to: 'A', khien: 32, tu: [['gong', 2]] },
  menran: { ten: 'Men Rạn', k: 'c', suc: 400, to: 'e', gay: [['nut', 100, 3]] },
  // Diều Sáo
  quetduoi: { ten: 'Quệt Đuôi', k: 'p', suc: 165, to: 'e', chi: 15 },
  thoidat: { ten: 'Thổi Dạt', k: 'p', suc: 235, to: 'e', day: 1, cd: 2 },
  tiengsao: { ten: 'Tiếng Sáo', to: 'A', hoi: 8, cho: [['nhanh', 3]], no: 8, cd: 3 },
  baove: { ten: 'Bão Về', k: 'p', suc: 262, to: 'E', day: 1 },
  phonggiay: { ten: 'Gấp Rồi Phóng', k: 'p', suc: 405, to: 'e', xuyen: 40 },
  // Culi Than
  nemtan: { ten: 'Ném Tàn', k: 'p', suc: 148, to: 'e', gay: [['bong', 25, 2]] },
  vongkhoi: { ten: 'Vòng Khói', k: 'p', suc: 215, to: 'e', gay: [['cay', 70, 2]], cd: 2 },
  omthan: { ten: 'Ôm Than', to: 's', khien: 16, tu: [['hang', 3]], noM: 25, cd: 3 },
  demruc: { ten: 'Đêm Rực', k: 'p', suc: 305, to: 'E', gay: [['bong', 60, 2]] },
  khoimu: { ten: 'Khói Mù Trời', k: 'p', suc: 235, to: 'E', gay: [['cay', 80, 2]] },
  // Nghé Đầm
  hucnhe: { ten: 'Húc Nhẹ', k: 'c', suc: 120, to: 'e', hoiM: 4 },
  dambun: { ten: 'Đằm Bùn', to: 's', khien: 20, tu: [['gong', 1]], noM: 15, cd: 3 },
  nuocmat: { ten: 'Nước Mát', to: 'A', hoi: 17, sach: 1, cd: 3 },
  trauve: { ten: 'Trâu Về', k: 'c', suc: 415, to: 'e', khien: 22 },
  cayruong: { ten: 'Cày Vỡ Ruộng', k: 'c', suc: 245, to: 'E', gay: [['nut', 60, 2]] },
  // Dê Cuộn
  huccuon: { ten: 'Húc Cuộn', k: 'c', suc: 140, to: 'e', chi: 15 },
  vachda: { ten: 'Phóng Vách Đá', k: 'c', suc: 230, to: 'e', chi: 20, cd: 2 },
  napsung: { ten: 'Nạp Sừng', to: 's', khien: 10, tu: [['hang', 3]], noM: 25, cd: 3 },
  setsung: { ten: 'Sét Hai Sừng', k: 'c', suc: 365, to: '2', gay: [['te', 30, 1]] },
  batduoc: { ten: 'Bắt Được Rồi', k: 'c', suc: 155, to: 'r4' },
  // Cò Nón
  mo: { ten: 'Mổ Tép', k: 'c', suc: 130, to: 'e', chi: 20 },
  saicanh: { ten: 'Sải Cánh', k: 'c', suc: 240, to: 'e', chi: 30, cd: 2 },
  nghiengnon: { ten: 'Nghiêng Nón', to: 's', khien: 16, tu: [['ne', 2]], noM: 25, cd: 3 },
  muathao: { ten: 'Múa Quai Thao', k: 'c', suc: 235, to: 'r3', chi: 15 },
  ganhgao: { ten: 'Gánh Gạo Về', to: 'A', hoi: 27, khien: 18 },
  // Bé Chưng
  lanvuong: { ten: 'Lăn Vuông', k: 'c', suc: 140, to: 'e', khien: 6 },
  buoclat: { ten: 'Buộc Lạt', k: 'c', suc: 200, to: 'e', gay: [['te', 35, 1]], cd: 2 },
  goila: { ten: 'Gói Lá', to: 'a', khien: 36, sach: 1, cd: 3 },
  mobanh: { ten: 'Mở Bánh', to: 'A', hoi: 35, cho: [['hang', 2]] },
  catkhoanh: { ten: 'Cắt Khoanh', k: 'c', suc: 125, to: 'e', lan: 3, gay: [['nghen', 30, 2]] },
  // Rùa Bia
  dapmai: { ten: 'Đập Mai', k: 'c', suc: 160, to: 'e', khien: 6 },
  khacten: { ten: 'Khắc Tên', k: 'c', suc: 195, to: 'e', gay: [['nut', 100, 3]], cd: 2 },
  biado: { ten: 'Bia Đổ', k: 'c', suc: 250, to: 'e', gay: [['cham', 60, 2]], cd: 3 },
  bangvang: { ten: 'Bảng Vàng', to: 'A', khien: 24, cho: [['hang', 3]], no: 15 },
  congthap: { ten: 'Cõng Cả Tháp', to: 'A', hoi: 15, khien: 22, tu: [['gong', 2]] },
  // Niêu Con
  govung: { ten: 'Gõ Vung', k: 'p', suc: 125, to: 'e', hoiY: 5 },
  phahoi: { ten: 'Phà Hơi', k: 'p', suc: 195, to: 'e', gay: [['bong', 70, 2]], cd: 2 },
  xoicom: { ten: 'Xới Cơm', to: 'a', hoi: 33, sach: 1, no: 15, cd: 3 },
  daynieu: { ten: 'Đầy Niêu', to: 'A', hoi: 28, cho: [['hoi', 2]] },
  gionrum: { ten: 'Giòn Rụm', k: 'p', suc: 445, to: 'e', gay: [['nghen', 100, 2]] },
  // Đèn Xếp
  xepgiay: { ten: 'Xếp Giấy', k: 'p', suc: 135, to: 'e', gay: [['bong', 25, 2]] },
  bongngua: { ten: 'Bóng Ngựa', k: 'p', suc: 140, to: '2', gay: [['bong', 40, 2]], cd: 2 },
  thapnen: { ten: 'Thắp Nến', to: 'a', khien: 20, cho: [['hang', 3]], no: 20, cd: 3 },
  demram: { ten: 'Đêm Rằm', k: 'p', suc: 225, to: 'r3', gay: [['bong', 60, 2]] },
  lenden: { ten: 'Cả Phố Lên Đèn', to: 'A', hoi: 30, khien: 15, cho: [['hang', 2]], no: 15 },
  // Thúng Chai
  maicheo: { ten: 'Gõ Mái Chèo', k: 'c', suc: 145, to: 'e', gay: [['uot', 35, 2]] },
  upthung: { ten: 'Úp Thúng', to: 'A', khien: 17, cd: 3 },
  lacthung: { ten: 'Lắc Thúng', k: 'c', suc: 185, to: 'E', gay: [['uot', 100, 3]], cd: 3 },
  matthuyen: { ten: 'Mắt Thuyền Mở', k: 'c', suc: 410, to: 'e', gay: [['uot', 100, 3]], khien: 26 },
  chonoi: { ten: 'Chợ Nổi Họp', to: 'A', hoi: 24, khien: 18, no: 25 },
  // Mực Nghiên & Mực Ông Đồ / Mực Một Nắng (bộ riêng cho nhánh 2)
  chammuc: { ten: 'Chấm Mực', k: 'p', suc: 145, to: 'e', cuop: 8 },
  xinchu: { ten: 'Xin Chữ', k: 'p', suc: 215, to: 'e', cuop: 20, cd: 2 },
  vaymuc: { ten: 'Vẩy Mực', k: 'p', suc: 135, to: 'E', gay: [['cay', 40, 2]], cd: 3 },
  muabut: { ten: 'Múa Bút', k: 'p', suc: 400, to: 'e', ket: 40 },
  quatnan: { ten: 'Phẩy Quạt Nan', k: 'p', suc: 135, to: 'e', noM: 8 },
  loakinh: { ten: 'Loá Kính Phơi Nắng', k: 'p', suc: 185, to: 'e', gay: [['cay', 75, 2]], noM: 10, cd: 2 },
  gioman: { ten: 'Gió Mặn Phơi Giàn', k: 'p', suc: 135, to: 'E', gay: [['uot', 80, 2]], cd: 3 },
  nuongmuc: { ten: 'Nướng Thơm Lừng', k: 'p', suc: 225, to: 'E', noM: 20 },
  // Bắp Chuối
  nemvo: { ten: 'Ném Vỏ', k: 'c', suc: 155, to: 'e', gay: [['cham', 25, 2]] },
  votron: { ten: 'Vỏ Trơn', k: 'c', suc: 210, to: 'e', gay: [['cham', 80, 2]], cd: 2 },
  quatla: { ten: 'Quật Tàu Lá', k: 'c', suc: 185, to: 'E', cd: 3 },
  rungbuong: { ten: 'Rụng Cả Buồng', k: 'c', suc: 160, to: 'r3', hut: 35 },
  tebuot: { ten: 'Mát Tê Răng', k: 'c', suc: 285, to: 'E', gay: [['cham', 80, 2]] },
  // Trầu Têm
  quetvoi: { ten: 'Quệt Vôi', k: 'p', suc: 145, to: 'e', hut: 25 },
  caymoi: { ten: 'Cay Môi', k: 'p', suc: 205, to: 'e', hut: 50, cd: 2 },
  moitrau: { ten: 'Mời Trầu', to: 'a', hoi: 24, cho: [['hang', 2]], cd: 3 },
  canhphuong: { ten: 'Cánh Phượng', to: 'A', hoi: 30, khien: 18, cho: [['nhanh', 2]] },
  quettrau: { ten: 'Quết Trầu Đỏ', k: 'p', suc: 435, to: 'e', hut: 50 },
  // Loa Con
  aloalo: { ten: 'A Lô A Lô', k: 'p', suc: 125, to: 'e', no: 5 },
  tiendien: { ten: 'Thu Tiền Điện', k: 'p', suc: 215, to: 'e', cuop: 20, cd: 2 },
  namgio: { ten: 'Năm Giờ Sáng', to: 'A', cho: [['nhanh', 3]], sach: 1, no: 15, cd: 3 },
  caphuong: { ten: 'Cả Phường Ơi', k: 'p', suc: 250, to: 'E', gay: [['te', 30, 1]] },
  banhkhuc: { ten: 'Bánh Khúc Đây', to: 'A', hoi: 34, no: 25 },
  // Cóc Tía
  luoidai: { ten: 'Lưỡi Dài', k: 'c', suc: 165, to: 'e', gay: [['uot', 35, 2]] },
  nghienrang: { ten: 'Nghiến Răng', to: 's', khien: 29, tu: [['gai', 3]], noM: 15, cd: 3 },
  trongtroi: { ten: 'Gõ Trống Trời', k: 'c', suc: 130, to: 'E', gay: [['te', 15, 1]], cd: 3 },
  kientroi: { ten: 'Kiện Trời', k: 'c', suc: 430, to: 'e', gay: [['te', 60, 1]] },
  muatrut: { ten: 'Mưa Như Trút', k: 'c', suc: 220, to: 'E', gay: [['uot', 100, 3]], khien: 16 },
  // Heo Đất
  uimom: { ten: 'Ủi Mõm', k: 'c', suc: 175, to: 'e', gay: [['nut', 20, 2]] },
  boong: { ten: 'Bỏ Ống', to: 's', khien: 23, noM: 30, cd: 3 },
  lanlongloc: { ten: 'Lăn Lông Lốc', k: 'c', suc: 315, to: 'e', gay: [['nut', 50, 2]], cd: 3 },
  dapheo: { ten: 'Đập Heo', k: 'c', suc: 305, to: 'E', noM: 25 },
  xuban: { ten: 'Xu Bắn Tứ Tung', k: 'c', suc: 145, to: 'r4', no: 10 },
  // Cối Đá
  nghienhat: { ten: 'Nghiến Hạt', k: 'c', suc: 160, to: 'e', ket: 20 },
  xayhai: { ten: 'Xay Hai Vòng', k: 'c', suc: 115, to: 'e', lan: 2, cd: 2 },
  dethot: { ten: 'Đè Thớt', k: 'c', suc: 245, to: 'e', gay: [['cham', 60, 2]], cd: 3 },
  xaytoiben: { ten: 'Xay Tới Bến', k: 'c', suc: 110, to: 'e', lan: 4 },
  giatoi: { ten: 'Giã Tới Khuya', k: 'c', suc: 220, to: 'e', lan: 2, gay: [['nut', 60, 2]] },
  // Mo Cau
  phephay: { ten: 'Phe Phẩy', k: 'p', suc: 150, to: 'e', gay: [['ngu', 15, 1]] },
  quatnguoc: { ten: 'Quạt Ngược', k: 'p', suc: 210, to: 'e', pha: 1, tan: 1, cd: 2 },
  keomo: { ten: 'Kéo Mo', to: 'a', hoi: 18, khien: 18, nhanh: 1, cd: 3 },
  chintrau: { ten: 'Ba Bò Chín Trâu', k: 'p', suc: 315, to: 'E', noM: 25 },
  chemua: { ten: 'Che Mưa Che Gió', to: 'A', khien: 28, sach: 1, tu: [['gong', 2]] },
  // Lạc Non
  modong: { ten: 'Mỏ Đồng', k: 'c', suc: 152, to: 'e', chi: 10 },
  luonvong: { ten: 'Lượn Vòng', k: 'c', suc: 195, to: 'e', tu: [['nhanh', 2]], cd: 2 },
  trongdong: { ten: 'Nhịp Trống', to: 'A', khien: 3, cho: [['hang', 2]], cd: 4 },
  danchim: { ten: 'Đàn Chim Về', k: 'c', suc: 115, to: 'r4', chi: 15 },
  rangno: { ten: 'Nổ Lách Tách', k: 'c', suc: 130, to: 'r5', gay: [['nghen', 20, 2]] },
  // Giếng Làng
  thagau: { ten: 'Thả Gàu', k: 'p', suc: 140, to: 'e', gay: [['uot', 35, 2]] },
  gautrong: { ten: 'Gàu Nước Trong', to: 'a', hoi: 26, sach: 1, cd: 2 },
  tiengvong: { ten: 'Tiếng Vọng', k: 'p', suc: 175, to: 'E', gay: [['uot', 100, 3]], cd: 3 },
  vottrang: { ten: 'Vớt Trăng', to: 'A', hoi: 28, khien: 14, no: 15 },
  // Phích Hoa
  batnut: { ten: 'Bật Nút', k: 'p', suc: 150, to: 'e', gay: [['bong', 35, 2]] },
  rotnuoc: { ten: 'Rót Nước Sôi', k: 'p', suc: 220, to: 'e', gay: [['bong', 80, 3]], cd: 2 },
  giunhiet: { ten: 'Giữ Nhiệt', to: 'A', khien: 8, cho: [['hoi', 2]], cd: 3 },
  soiuc: { ten: 'Sôi Ùng Ục', k: 'p', suc: 280, to: 'E', gay: [['bong', 70, 2]] },
  // Cây Rơm
  rutrom: { ten: 'Rút Rơm', k: 'c', suc: 132, to: 'e', gay: [['cay', 20, 1]] },
  ramrom: { ten: 'Rơm Rặm', k: 'c', suc: 190, to: 'e', gay: [['cay', 70, 2]], cd: 2 },
  trumrom: { ten: 'Trùm Rơm', to: 's', khien: 26, tu: [['gong', 2]], noM: 15, cd: 3 },
  ngarom: { ten: 'Đổ Cả Cây Rơm', k: 'c', suc: 250, to: 'E', gay: [['ngu', 25, 1]] },
  // Ông Bình Vôi
  gonap: { ten: 'Gõ Nắp', k: 'p', suc: 155, to: 'e', gay: [['nut', 25, 2]] },
  voianda: { ten: 'Vôi Ăn Da', k: 'p', suc: 220, to: 'e', gay: [['nut', 80, 2]], cd: 2 },
  mimmieng: { ten: 'Mím Miệng', to: 's', khien: 28, noM: 30, cd: 3 },
  dovoi: { ten: 'Đổ Vôi', k: 'p', suc: 290, to: 'E', gay: [['nghen', 60, 2]] },
  // Tivi Lồi
  votivi: { ten: 'Vỗ Một Cái', k: 'p', suc: 140, to: 'e', gay: [['ngu', 15, 1]] },
  nhieuhat: { ten: 'Nhiễu Hạt', k: 'p', suc: 190, to: 'e', gay: [['te', 35, 1]], cd: 2 },
  anten: { ten: 'Xoay Ăng Ten', to: 'A', khien: 10, cho: [['nhanh', 3]], no: 8, cd: 3 },
  dutsong: { ten: 'Đứt Sóng', k: 'p', suc: 425, to: 'e', gay: [['te', 80, 1]] },
  // Dây Phơi
  kepphoi: { ten: 'Kẹp Phơi', k: 'c', suc: 155, to: 'e', chi: 10 },
  tayao: { ten: 'Tay Áo Quất', k: 'c', suc: 115, to: 'e', lan: 2, cd: 2 },
  giatkep: { ten: 'Gió Giật Kẹp', to: 's', khien: 12, tu: [['ne', 2]], noM: 20, cd: 3 },
  bayday: { ten: 'Bay Cả Dây', k: 'c', suc: 160, to: 'r4', pha: 1 },
  // Tàu Leng Keng (Sắt/Điện)
  taudien_chuong: { ten: 'Gõ Chuông Leng Keng', k: 'p', suc: 135, to: 'e', no: 10 },
  taudien_xetdien: { ten: 'Xẹt Dây Điện', k: 'p', suc: 145, to: '2', gay: [['te', 20, 1]], gia: { no: 35 } },
  taudien_lenben: { ten: 'Đón Lên Toa', to: 'a', khien: 14, cho: [['hang', 2]], nhanh: 1, gia: { no: 25 } },
  taudien_chayngang: { ten: 'Chạy Qua Phố Cổ', to: 'A', khien: 15, cho: [['nhanh', 2], ['hang', 2]], no: 15 },
  taudien_luongdien: { ten: 'Toàn Tuyến Chập Điện', k: 'p', suc: 195, to: 'E', gay: [['te', 25, 1]] },
  // Phỗng Đất (Võ/Đất)
  phongdat_vovai: { ten: 'Vỗ Vai Đỡ Đòn', k: 'c', suc: 80, to: 'e', khien: 4 },
  phongdat_dungtan: { ten: 'Đứng Tấn Vững', to: 'A', khien: 6, cd: 3 },
  phongdat_daptay: { ten: 'Đắp Thêm Đất', to: 'A', hoi: 6, cho: [['gai', 2]], cd: 4 },
  phongdat_tuongdat: { ten: 'Bức Tường Phỗng Đất', to: 'A', khien: 13, sach: 1 },
  phongdat_quyenphap: { ten: 'Quyền Đất Nung', k: 'c', suc: 185, to: 'e', khien: 8, gay: [['nut', 50, 2]] },
  // Rối Nước (Vía/Nước)
  roinuoc_quatnuoc: { ten: 'Quạt Nước', k: 'p', suc: 105, to: 'e', gay: [['uot', 35, 2]] },
  roinuoc_giatday: { ten: 'Giăng Dây Ngầm', to: 's', khien: 9, bay: { khi: 'dich_cuoi', giu: 2, lam: { cuop: 35, chan_cuoi: 1 }, hut_han: { noM: 15 } }, cd: 4 },
  roinuoc_teucuoi: { ten: 'Chú Tễu Trêu', k: 'p', suc: 110, to: 'e', gay: [['cay', 50, 2]], day: 1, cd: 3 },
  roinuoc_haoman: { ten: 'Hạ Màn Thuỷ Đình', k: 'p', suc: 305, to: 'e', cuop: 30, gay: [['nghen', 100, 2]] },
  roinuoc_rongphun: { ten: 'Rồng Phun Nước', k: 'p', suc: 195, to: 'E', gay: [['uot', 100, 3]] },
  // Siêu Thuốc (Độc/Đất)
  sieuthuoc_rotnuoc: { ten: 'Rót Chén Đắng', k: 'p', suc: 135, to: 'e', gay: [['doc', 40, 2]], khi: ['dich_dinh_xau', { gay: [['doc', 100, 2]] }] },
  sieuthuoc_hamthuoc: { ten: 'Hầm Thêm Lửa', to: 'a', hoi: 19, sach: 1, khi: ['ban_vua_hoi', { hoi: 12 }], cd: 2 },
  sieuthuoc_xonghoi: { ten: 'Xông Hơi Thảo Mộc', to: 'A', hoi: 10, cho: [['hoi', 2]], khi: ['minh_duoi_nua', { hoi: 6, khien: 8 }], cd: 3 },
  sieuthuoc_sacba: { ten: 'Sắc Ba Bát Còn Một', to: 'A', hoi: 39, cho: [['hoi', 2]] },
  sieuthuoc_doba: { ten: 'Đổ Bã Thuốc', k: 'p', suc: 165, to: 'E', gay: [['doc', 100, 3]] },
  // Thùng Kem Dạo (Băng/Gió)
  kemdao_bopken: { ten: 'Bóp Kèn Te Te', k: 'p', suc: 125, to: 'e', gay: [['cham', 40, 2]] },
  kemdao_phahoi: { ten: 'Mở Nắp Hơi Đá', k: 'p', suc: 155, to: 'e', gay: [['cham', 100, 2]], cd: 2 },
  kemdao_giolanh: { ten: 'Gió Kem Lùa Ngõ', k: 'p', suc: 120, to: 'E', gay: [['cham', 65, 2]], cd: 3 },
  kemdao_dongthung: { ten: 'Đổ Thùng Đá Bào', k: 'p', suc: 215, to: 'E', gay: [['cham', 100, 2]], day: 1 },
  kemdao_kemong: { ten: 'Kem Ống Đập Đá', k: 'p', suc: 355, to: 'e', neu: ['cham', 25] },
  // Mặt Nạ Giấy Bồi (Đêm/Vía)
  matna_cuoimim: { ten: 'Cười Mỉm', k: 'p', suc: 135, to: 'e', no: 6, dang2: { k: 'p', suc: 155, to: 'e', gay: [['cay', 35, 2]] } },
  matna_latmat: { ten: 'Lật Mặt', to: 's', dang: 1, tu: [['hang', 2]], noM: 10, cd: 1, dang2: { to: 's', dang: 1, tu: [['ne', 1]], noM: 10, cd: 1 } },
  matna_muadem: { ten: 'Múa Đêm Rằm', to: 'A', cho: [['hang', 2]], no: 12, cd: 3, doi: 1, dang2: { k: 'p', suc: 150, to: 'E', gay: [['nghen', 45, 2]], cd: 3 } },
  matna_hoadia: { ten: 'Ông Địa Mở Hội', to: 'A', hoi: 18, cho: [['hang', 2], ['nhanh', 2]], no: 15 },
  matna_tuongco: { ten: 'Trợn Mắt Tuồng Cổ', k: 'p', suc: 355, to: 'e', gay: [['nghen', 100, 2]] },
};
for (const id of SP_IDS) { const s = SPECIES[id]; KN[s.bo[0]].n = 1; if (s.bo2 && KN[s.bo2[0]]) KN[s.bo2[0]].n = 1; for (const k of [s.ult, s.ult2]) if (k) KN[k].ult = 1; }
/* ---- Chỉ số góp vào kỹ năng (v2.6) ----
   theo: { cong: .6, toc: .7 } nghĩa là sức đánh gộp 0.6 lần Công với 0.7 lần Tốc. Không ghi thì k 'c' ăn Công, 'p' ăn Phép như cũ.
   suc vẫn là một con số chung: mỗi chỉ số góp suc × hệ số phần trăm của nó, nên mọi phần cộng thêm suc (nối chuỗi, xả dấu...) tự chia đúng tỉ lệ.
   hoiT, khienT: { phep: 40 } cộng thẳng 40% Phép của con dùng kỹ năng vào phần hồi máu, phần khiên */
const CS = { cong: { ten: 'Công', ic: 'cong' }, phep: { ten: 'Phép', ic: 'phep' }, giap: { ten: 'Giáp', ic: 'giap' }, khang: { ten: 'Kháng', ic: 'khang' }, toc: { ten: 'Tốc', ic: 'toc' }, mau: { ten: 'máu tối đa', ic: 'mau' }, mat: { ten: 'máu đã mất', ic: 'mau' }, khien: { ten: 'khiên đang có', ic: 'khien' }, mauD: { ten: 'máu tối đa của mục tiêu', ic: 'mau' }, matD: { ten: 'máu đã mất của mục tiêu', ic: 'mau' } };
// mọi khối tác dụng của một chiêu: chính nó, phần có điều kiện, nối chuỗi, bẫy, hẹn nổ (đang đổi dáng thì thêm cả dáng hai)
// hệ của một chiêu: chiêu có hệ riêng (d.el), không ghi thì theo hệ con dùng nó; elKN cho chỗ vẽ, chỉ biết mã chiêu và hệ của con
const heKN = (d, u) => d.el || (d.n ? null : u.el), elKN = (k, el) => KN[k] && KN[k].el || el;
// các hệ mà một dạng đánh ra (mỗi chiêu có đòn đánh góp một), và dạng đó có từ hai chiêu trở lên khắc con kia không: để gợi ý đội, chọn đối thủ
const heDanh = (id, evo) => knOf(id, evo).filter(k => khoiCua(KN[k]).some(x => x.suc)).map(k => elKN(k, SPECIES[id].el));
const khacTot = (id, evo, f) => { const s = SPECIES[f], l = heDanh(id, evo), n = l.filter(h => elMul(h, s.el, s.el2) > 1).length; return n >= Math.min(2, l.length) && n > 0; };
const khoiCua = (d, hai = 1) => d ? [d, ...(hai && d.dang2 ? khoiCua(d.dang2, 0) : []), d.sau && d.sau[1], d.khi && d.khi[1], d.bay && d.bay.lam, d.hen && d.hen[1]].filter(Boolean) : [];
const fxCua = (d, hai = 1) => [...new Set(khoiCua(d, hai).flatMap(p => [...[...p.gay || [], ...p.cho || [], ...p.tu || []].map(l => l[0]), p.neu && p.neu[0], p.xa_luot && p.xa_luot[0], p.hen && 'hen', p.khoa && 'khoa', p.che && 'che'].filter(Boolean)))];
// chỉ số mà chiêu này dựa vào, mạnh trước yếu sau: lấy cả phần đánh, phần hồi, phần khiên
const csCua = d => { const m = {}, cong = (o, k) => { for (const c in o) m[c] = Math.max(m[c] || 0, o[c] * k); }; if (d.suc) { const t = theoCua(d), x = Math.max(...Object.values(t)); cong(t, 1 / x); } for (const k of ['hoiT', 'khienT']) if (d[k]) { const x = Math.max(...Object.values(d[k])); cong(d[k], .9 / x); } return Object.keys(m).sort((a, b) => m[b] - m[a]); };
const theoCua = d => d.theo || { [d.k === 'c' ? 'cong' : 'phep']: 1 };
// [[chỉ số, phần trăm]], phần trăm luôn là số nguyên đúng như chữ hiện ra
const phanSuc = (d, suc = d.suc) => { const t = theoCua(d); return Object.keys(t).map(c => [c, Math.round(suc * t[c])]); };
const noiChu = l => l.join(' +\u00a0');
const chuSuc = (d, suc = d.suc) => noiChu(phanSuc(d, suc).map(([c, p]) => p + '% ' + CS[c].ten));
// chữ của phần cộng thẳng (them): máu đã mất, khiên của mình thì nói rõ là của bản thân
const chuThem = d => d.them ? ' +\u00a0' + noiChu(Object.keys(d.them).map(c => d.them[c] + '% ' + CS[c].ten + (c === 'mat' || c === 'khien' ? ' của bản thân' : ''))) : '';
const chuCS = o => noiChu(Object.keys(o).map(c => o[c] + '% ' + CS[c].ten));
// bốn kỹ năng của một con, đúng thứ tự ô
const knOf = (id, evo) => [...(SPECIES[id]['bo' + (+evo || '')] || SPECIES[id].bo), ultOf(id, evo)];
// mọi mã kỹ năng của một loài, mỗi mã một lần
const knHet = id => [...new Set([0, 1, 2].flatMap(e => SPECIES[id].mot && e ? [] : knOf(id, e)))];

// ---- Bị động ---- (doi: thưởng cho cả đội ngay khi vào trận)
const NET = {
  cualo:    { ten: 'Lò Không Tắt', ap: 'con', mo: 'Bản thân đánh kẻ địch đang Bỏng thì gây thêm 25% sát thương (Bỏng làm mất máu cuối lượt).' },
  cualo2:   { ten: 'Bẻ Đôi Ổ Bánh', ap: 'dong', mo: 'Mỗi lần bản thân dùng kỹ năng đánh trúng, đồng đội ít máu nhất của {ta} (gồm cả bản thân) hồi 6% máu tối đa.' },
  culi:     { ten: 'Nhìn Rất Lâu', ap: 'con', mo: 'Bản thân đánh kẻ địch vừa đi lượt gần đây nhất thì gây thêm 30% sát thương.' },
  culi2:    { ten: 'Tan Vào Khói', ap: 'loc', mo: 'Cuối lượt của bản thân, có 30% khả năng nhận Né (tránh hoàn toàn 1 đòn kế tiếp, giữ tối đa 2 lượt). Chừng nào bản thân còn đứng, {dich} đang Cay mắt mà dùng chiêu đánh từ hai mục tiêu trở lên thì chiêu đó yếu thêm 40%, có hai Culi Khói cũng không yếu thêm.' },
  nieu:     { ten: 'Ăn Mãi Không Hết', ap: 'dong', mo: 'Đầu lượt của bản thân, đồng đội ít máu nhất của {ta} (gồm cả bản thân) hồi 6% máu tối đa.' },
  nieu2:    { ten: 'Cháy Cạnh', ap: 'loc', apP: 'dich', apT: 'Kẻ địch bên {dich} vừa đánh trúng bản thân', mo: 'Khi bản thân bị đánh trúng, có 45% khả năng gây Bỏng 2 lượt lên kẻ địch vừa ra đòn (cuối lượt mất 7% máu tối đa).' },
  den:      { ten: 'Đèn Trong Bụng', ap: 'dich', mo: 'Đầu lượt của bản thân, có 50% khả năng gây Bỏng 2 lượt lên một kẻ địch ngẫu nhiên (cuối lượt mất 5% máu tối đa).' },
  den2:     { ten: 'Thắp Cho Nhau', ap: 'minh', mo: 'Khi bản thân dùng kỹ năng lên đồng đội hoặc cả {ta}, cả {ta} +10 nộ.' },
  thoiloi:  { ten: 'Lặn Mất', ap: 'con', mo: 'Lần đầu tiên trong trận bản thân còn dưới 40% máu, nhận ngay Né (tránh hoàn toàn 1 đòn kế tiếp, giữ tối đa 2 lượt).' },
  thoiloi2: { ten: 'Mắc Lưới Rồi', ap: 'con', mo: 'Bản thân đánh kẻ địch đang Chậm (giảm Tốc) thì gây thêm 30% sát thương. Nếu lúc đó Tốc của nó còn chưa bằng một nửa Tốc của bản thân thì gây thêm 100% thay cho mức trên.' },
  ngheo:    { ten: 'Đằm Bùn Cả Ngày', ap: 'con', mo: 'Cuối lượt của bản thân, tự hồi 4% máu tối đa.' },
  ngheo2:   { ten: 'Khoẻ Như Trâu', ap: 'con', mo: 'Khi bản thân còn dưới 50% máu, mọi đòn đánh ra gây thêm 35% sát thương. Đánh kẻ địch đang có khiên, hay vừa bị phá khiên trong lượt đó, thì bản thân gây thêm 40% sát thương. Đủ cả hai thì hai phần nhân với nhau.' },
  thung:    { ten: 'Chở Cả Nhà', ap: 'minh', mo: 'Vào trận, cả {ta} có sẵn khiên bằng 8% máu tối đa của từng đồng đội.', doi: 1 },
  thung2:   { ten: 'Cây Sào Treo Hàng', ap: 'minh', mo: 'Vào trận, mỗi đồng đội của {ta} (gồm cả bản thân) nhận ngẫu nhiên 1 hiệu ứng 2 lượt: Hăng (+20% sát thương), Lộng gió (+20% Tốc) hoặc Hồi (cuối lượt hồi 8% máu tối đa).' },
  muc:      { ten: 'Phun Mực', ap: 'loc', apP: 'dich', apT: 'Kẻ địch bên {dich} vừa đánh trúng bản thân', mo: 'Khi bản thân bị đánh trúng, có 35% khả năng gây Cay mắt 1 lượt lên kẻ địch vừa ra đòn (giảm 20% sát thương đánh ra).' },
  muc2:     { ten: 'Một Nắng Là Đủ', ap: 'con', mo: 'Chiêu cuối của bản thân chỉ cần 75 nộ thay vì 100.' },
  mang:     { ten: 'Lớn Như Thổi', ap: 'con', mo: 'Từ lượt thứ 2 của bản thân, đầu mỗi lượt Phép tăng thêm 6%, cộng dồn tối đa 5 lần.' },
  mang2:    { ten: 'Đuổi Vận Xui', ap: 'con', mo: 'Mỗi hiệu ứng xấu đang có trên mục tiêu bên {dich} giúp bản thân gây thêm 16% sát thương lên mục tiêu đó, cộng dồn theo số hiệu ứng xấu khác nhau.' },
  chung:    { ten: 'Gói Kỹ Mấy Lớp', ap: 'con', mo: 'Mọi khiên bản thân nhận được đều dày thêm 60%.' },
  chung2:   { ten: 'Lăn Thêm Vòng Nữa', ap: 'con', mo: 'Bản thân đánh gục một kẻ địch thì được đi thêm một lượt ngay. Lượt đi thêm đó không kích hoạt thêm lượt nữa. Bản thân đánh kẻ địch vừa được hồi máu trong vòng một lượt của cả sân thì gây thêm 40% sát thương.' },
  chuoi:    { ten: 'Chặt Lại Mọc', ap: 'con', mo: 'Lần đầu bản thân bị đánh gục, lập tức đứng dậy với 20% máu tối đa và xoá sạch mọi hiệu ứng.' },
  chuoi2:   { ten: 'Lạnh Buốt', ap: 'loc', mo: 'Mỗi nhát đánh trúng của bản thân có 45% khả năng gây Chậm 2 lượt lên mục tiêu bên {dich} (giảm 30% Tốc). Chừng nào bản thân còn đứng, {dich} đang Chậm mỗi lần hồi máu chỉ được một nửa, và 25% phần bị cản hoá thành khiên cho đồng đội ít máu nhất của bản thân (gồm cả bản thân). Có hai Kem Chuối cũng không tính thêm.' },
  trau:     { ten: 'Đầu Câu Chuyện', ap: 'dong', mo: 'Đồng đội của {ta} được bản thân hồi máu hoặc cho khiên sẽ được gỡ sạch hiệu ứng xấu.' },
  trau2:    { ten: 'Say Trầu', ap: 'trung', mo: 'Mỗi nhát đánh trúng của bản thân có 30% khả năng gây Cay mắt 2 lượt lên mục tiêu bên {dich} (giảm 20% sát thương đánh ra). Bản thân đánh kẻ địch đang có hiệu ứng tốt như Hăng, Lộng gió, Hồi hay Dội đòn thì gây thêm 35% sát thương, có nhiều hiệu ứng cũng chỉ tính một lần.' },
  vere:     { ten: 'Vang Cả Xóm', ap: 'dich', mo: 'Bản thân dùng kỹ năng hệ Điện đánh 1 kẻ địch thì một kẻ địch khác ngẫu nhiên bên {dich} chịu lây 25% sát thương đó.' },
  vere2:    { ten: 'Cả Xóm Mất Ngủ', ap: 'dich', mo: 'Đầu lượt của bản thân, có 35% khả năng gây Chậm 2 lượt lên một kẻ địch ngẫu nhiên (giảm 30% Tốc).' },
  de:       { ten: 'Thích Leo Cao', ap: 'con', mo: 'Khi bản thân còn trên 70% máu, tỉ lệ chí mạng tăng thêm 20%.' },
  de2:      { ten: 'Quờ Quạng', ap: 'dich', mo: 'Bản thân dùng kỹ năng đánh 1 kẻ địch thì có 55% khả năng đánh lan sang một kẻ địch khác, gây 50% sát thương đó.' },
  loa:      { ten: 'Gọi Dậy Đúng Giờ', ap: 'minh', mo: 'Cả {ta} tăng 5% Tốc suốt trận.', doi: 1 },
  loa2:     { ten: 'Rao Khắp Phố', ap: 'trung', mo: 'Mỗi nhát đánh trúng của bản thân có 50% khả năng cướp 15 nộ của mục tiêu bên {dich} về cho bản thân.' },
  coc:      { ten: 'Người Nhà Trời', ap: 'loc', apP: 'dich', apT: 'Kẻ địch bên {dich} vừa đánh mất máu bản thân', mo: 'Khi bản thân bị đánh mất máu, sét giật lại kẻ địch vừa ra đòn, sát thương bằng 20% số máu vừa mất.' },
  coc2:     { ten: 'Gọi Mưa', ap: 'dich', mo: 'Đầu lượt của bản thân, một kẻ địch ngẫu nhiên bị Ướt 2 lượt (dập tắt Bỏng, chịu thêm 30% sát thương hệ Điện).' },
  nghe:     { ten: 'Gác Cổng', ap: 'con', mo: 'Khi bản thân đang Chắn đòn (hút mọi đòn đơn về phía mình), sát thương nhận vào giảm 20%.' },
  nghe2:    { ten: 'Lớp Men Lam', ap: 'con', mo: 'Sát thương bản thân nhận từ kỹ năng dùng Phép giảm 30%.' },
  rua:      { ten: 'Xoa Đầu Lấy Hên', ap: 'minh', mo: 'Vào trận, cả {ta} có sẵn 20 nộ.', doi: 1 },
  rua2:     { ten: 'Chậm Mà Chắc', ap: 'minh', mo: 'Cuối lượt của bản thân, nếu đang có Tốc thấp nhất trên sân thì cả {ta} nhận khiên 5% máu tối đa. Bản thân không bao giờ bị đẩy lượt.' },
  heo:      { ten: 'Để Dành', ap: 'con', mo: 'Cuối lượt của bản thân, nhận thêm 10 nộ. Nếu ở đội mình, thắng trận được thêm 25% xu.' },
  heo2:     { ten: 'Rơi Xu', ap: 'minh', mo: 'Khi bản thân bị đánh trúng, có 25% khả năng cả {ta} +4 nộ.' },
  coi:      { ten: 'Nhai Kỹ', ap: 'con', mo: 'Bản thân đánh liên tục cùng một mục tiêu bên {dich}, mỗi nhát sau gây thêm 10% sát thương, tối đa 30%. Đổi mục tiêu thì tính lại.' },
  coi2:     { ten: 'Cãi Chày Cãi Cối', ap: 'con', mo: 'Bản thân miễn nhiễm hoàn toàn với Tê, Cay mắt và Ngủ gật. Chậm lên bản thân chỉ còn một nửa mức.' },
  dieu:     { ten: 'Gặp Gió', ap: 'con', mo: 'Khi bản thân đang Lộng gió (tăng Tốc), mọi đòn đánh ra gây thêm 20% sát thương.' },
  dieu2:    { ten: 'Nhẹ Như Giấy', ap: 'con', mo: 'Khi bản thân bị đánh, có 30% khả năng lượn theo gió và chỉ nhận một nửa sát thương.' },
  co:       { ten: 'Giả Bù Nhìn', ap: 'con', mo: 'Vào trận, bản thân có sẵn Né (tránh hoàn toàn 1 đòn đầu tiên, giữ tối đa 2 lượt).' },
  co2:      { ten: 'Lặn Lội Sớm Khuya', ap: 'dong', mo: 'Đầu lượt của bản thân, đồng đội ít máu nhất của {ta} (gồm cả bản thân) hồi 6% máu tối đa.' },
  mocau:    { ten: 'Phú Ông Xin Đổi', ap: 'con', mo: 'Đầu lượt của bản thân, có 35% khả năng một kỹ năng đang hồi được dùng lại ngay.' },
  mocau2:   { ten: 'Mưa Gió Mặc Kệ', ap: 'con', mo: 'Đòn đầu tiên bản thân nhận sau mỗi lượt của mình giảm 35% sát thương.' },
  lac:      { ten: 'Bay Đầu Đàn', ap: 'minh', mo: 'Cả {ta} tăng 7% Công và Phép suốt trận.', doi: 1 },
  lac2:     { ten: 'Bung Vỏ', ap: 'con', mo: 'Lần đầu tiên bản thân còn dưới 50% máu, Công và Tốc tăng 25% tới hết trận.' },
  gieng:    { ten: 'Không Bao Giờ Cạn', ap: 'minh', mo: 'Cứ mỗi 2 lượt của bản thân, cả {ta} +13 nộ.' },
  phich:    { ten: 'Nóng Cả Ngày', ap: 'dich', mo: 'Khi bản thân còn đứng trên sân, kẻ địch bị Bỏng mất thêm 3% máu tối đa cuối mỗi lượt.' },
  rom:      { ten: 'Được Nắng', ap: 'con', mo: 'Từ lượt thứ 4 của bản thân trở đi, mọi đòn đánh ra gây thêm 25% sát thương.' },
  voi:      { ten: 'Già Hoá Keo', ap: 'con', mo: 'Kỹ năng mở đầu (ô 1) của bản thân gây thêm 35% sát thương.' },
  tivi:     { ten: 'Phim Dài Tập', ap: 'dich', mo: 'Khi bản thân còn đứng trên sân, kẻ địch mất lượt vì Tê hoặc Ngủ gật sẽ mất thêm 10% máu tối đa.' },
  phoi:     { ten: 'Gió Lên Là Bay', ap: 'con', mo: 'Vào trận, bản thân đi đầu tiên. Trong 4 lượt đầu của mình, lượt kế tiếp tới nhanh hơn 25%.' },
  taudien:  { ten: 'Chung Một Chuyến', ap: 'minh', mo: 'Cả {ta} dùng chung một thanh nộ tối đa 100. Lượng nộ cho cả {ta} chỉ tính một lần vào thanh chung.' },
  taudien2: { ten: 'Chuyến Cuối Tăng Ga', ap: 'minh', mo: 'Cả {ta} dùng chung một thanh nộ tối đa 150 (nộ cho cả {ta} chỉ tính một lần). Khi thanh nộ chung trên 80, cả {ta} gây thêm 12% sát thương.' },
  phongdat: { ten: 'Chia Ngọt Sẻ Bùi', ap: 'minh', mo: 'Đòn đơn của {dich} trúng bất kỳ đồng đội nào của {ta} được chia đều sát thương cho toàn bộ thành viên còn đứng bên {ta}.' },
  phongdat2:{ ten: 'Đất Sành Chịu Nung', ap: 'minh', mo: 'Đòn đơn của {dich} trúng đồng đội được giảm 9% tổng sát thương rồi chia đều cho toàn bộ thành viên còn đứng bên {ta}.' },
  roinuoc:  { ten: 'Giật Dây Ngầm', ap: 'dich', mo: 'Đòn đơn của {dich} có 20% khả năng bị giật dây chệch trúng sang một kẻ địch khác, tối đa 1 lần sau mỗi lượt của bản thân.' },
  roinuoc2: { ten: 'Rối Loạn Mặt Ao', ap: 'dich', mo: 'Đòn đơn của {dich} có 20% khả năng bị giật dây trúng sang một kẻ địch khác (tối đa 1 lần sau mỗi lượt của bản thân) và gây Ướt 2 lượt cho kẻ đánh (chịu thêm 30% sát thương hệ Điện).' },
  sieuthuoc:{ ten: 'Thuốc Đắng Giã Tật', ap: 'dich', mo: 'Phần hồi máu vượt quá máu tối đa từ kỹ năng của bản thân hoá thành 1 lớp Độc 2 lượt lên một kẻ địch ngẫu nhiên (mất 4% máu cuối lượt), tối đa 1 lớp mỗi lượt, không tính Hồi cuối lượt.' },
  sieuthuoc2:{ ten: 'Sắc Cạn Còn Bã', ap: 'dich', mo: 'Phần hồi máu vượt quá máu tối đa từ kỹ năng của cả {ta} hoá thành 1 lớp Độc 2 lượt lên một kẻ địch (mất 4% máu cuối lượt, tối đa 1 lớp mỗi lượt, không tính Hồi cuối lượt) và mỗi lớp Độc khiến {dich} chịu thêm 5% sát thương.' },
  kemdao:   { ten: 'Đông Cứng Nhịp Đánh', ap: 'dich', mo: 'Khi bản thân còn đứng trên sân, kẻ địch đang Chậm (giảm Tốc) sẽ không được giảm lượt chờ hồi kỹ năng và không nạp lại suất dùng.' },
  kemdao2:  { ten: 'Đá Muối Lạnh Sâu', ap: 'dich', mo: 'Kẻ địch bên {dich} đang Chậm (giảm Tốc) bị khoá lượt chờ hồi lẫn suất nạp, đồng thời cuối mỗi lượt mất thêm 5% máu tối đa vì rét buốt.' },
  matna:    { ten: 'Trống Lân Nửa Đêm', ap: 'minh', mo: 'Cứ mỗi 2 lượt của bản thân, trời đổ tối cho đến lượt kế tiếp của mình, giúp lượt của cả {ta} tới nhanh hơn 15%.' },
  matna2:   { ten: 'Đèn Sân Khấu Tắt', ap: 'minh', mo: 'Cứ mỗi 2 lượt của bản thân, trời đổ tối cho đến lượt kế tiếp của mình, giúp lượt cả {ta} tới nhanh hơn 15% và kỹ năng của bản thân gây thêm 25% sát thương.' },
};
const netK = (id, evo) => +evo && NET[id + +evo] ? id + +evo : id;
// khoá luật của bị động: nhánh 1 chạy luật gốc rồi cộng thêm phần của NET1_HK, nên mọi chỗ hỏi u.nt vẫn hỏi khoá gốc
const netLuat = (id, evo) => evo === 2 && NET[id + '2'] ? id + '2' : id;
const netOf = (id, evo) => NET[netK(id, evo)];
const netMo = (id, evo, dich) => netChu(netOf(id, evo).mo + donNet(netK(id, evo)), dich);

// ---- Chữ mô tả ----
const O_TEN = ['Mở đầu', 'Kỹ năng 2', 'Kỹ năng 3', 'Chiêu cuối'];
const lc = s => /^(Công|Phép|Giáp|Kháng|Tốc)/.test(s) ? s : s[0].toLowerCase() + s.slice(1);
const aiTo = d => ({ e: d.lan ? `1 địch tự chọn, đánh ${d.lan} nhát` : '1 địch tự chọn', E: 'cả 3 địch', 2: '2 địch ngẫu nhiên khác nhau', a: '1 đồng đội tự chọn (chọn bản thân cũng được)', A: 'cả đội', s: 'bản thân' }[d.to] || `địch ngẫu nhiên, đánh ${d.to[1]} nhát, được phép trùng mục tiêu`);
const fxMo = (f, n, m = FX[f] && FX[f].muc) => FX[f] ? `${FX[f].ten} ${n} lượt (${lc(moFx(f, m))}, ${donNgan(f)})` : `${f} ${n} lượt`;
const DK_MO = { dich_dinh_xau: 'Địch đang dính hiệu ứng xấu', dich_bong: 'Địch đang Bỏng', dich_day_no: 'Địch đang đầy nộ', ban_vua_hoi: 'Đồng đội vừa hồi máu', ban_vua_danh_cung_dich: 'Đồng đội vừa đánh trúng cùng địch đó', minh_duoi_nua: 'Bản thân còn dưới nửa máu' };
const BAY_KHI = { bi_danh: 'khi bị đánh trúng', dich_hoi: 'khi địch hồi máu', dich_cuoi: 'khi địch tung chiêu cuối' };
function moBoKN(bo, cs) {
  const t = [];
  if (bo.suc) t.push(`tăng ${bo.suc}% ${cs}`);
  if (bo.hoi) t.push(`hồi thêm ${bo.hoi}% máu tối đa`);
  if (bo.khien) t.push(`khiên thêm ${bo.khien}% máu tối đa`);
  if (bo.no) t.push(`cả đội +${bo.no} nộ`);
  if (bo.noM) t.push(`bản thân +${bo.noM} nộ`);
  if (bo.xuyen) t.push(`bỏ qua ${bo.xuyen}% thủ`);
  if (bo.cuop) t.push(`cướp ${bo.cuop} nộ`);
  if (bo.chan_cuoi) t.push('chặn chiêu cuối khiến địch đánh ô 1 thay (trùm vẫn tung nhưng yếu một nửa)');
  if (bo.rut) t.push(`rút ${bo.rut} lượt chờ cho kỹ năng đang chờ lâu nhất`);
  for (const [f, p, n] of bo.gay || []) t.push(`${p < 100 ? p + '% ' : ''}gây ${FX[f] ? FX[f].ten : f} ${n} lượt`);
  for (const [f, n] of bo.cho || []) t.push(`cho ${FX[f] ? FX[f].ten : f} ${n} lượt`);
  for (const [f, n] of bo.tu || []) t.push(`tự nhận ${FX[f] ? FX[f].ten : f} ${n} lượt`);
  return t.join(', ');
}
/* Mô tả đủ số, mỗi ý một dòng: [[nhãn, chữ]]. x: con đang xem { atk, mag, nt } để tính luôn ra con số */
function dongKN(k, el, o = 0, x) {
  const d = (typeof knEff === 'function' && x && x.dang === 2) ? knEff(k, 2) : KN[k], L = [], ai = d.to === 'a' ? 'đồng đội đó' : d.to === 'A' ? 'mỗi đồng đội' : 'bản thân', cs = d.k === 'c' ? 'Công' : 'Phép';
  if (d.gia) { const g = []; if (d.gia.mau) g.push(`Trả ${d.gia.mau}% máu tối đa (còn ít nhất 1 máu, không kích bị động).`); if (d.gia.no) g.push(`Tốn ${d.gia.no} nộ, thiếu nộ không dùng được.`); if (g.length) L.push(['Giá', g.join(' ')]); }
  L.push(['Mục tiêu', aiTo(d) + '.']);
  if (d.suc) {
    const A = x ? d.k === 'c' ? x.atk : x.mag : 0;
    L.push(['Sát thương', `${d.suc}% ${cs}${d.lan || d.to[0] === 'r' ? ' mỗi nhát' : ''}${A ? ` (${cs} ${A}, gốc ${Math.round(A * d.suc / 100)})` : ''}, trừ theo ${d.k === 'c' ? 'Giáp' : 'Kháng'} của địch. ${d.n && !d.el ? 'Không tính hệ.' : 'Hệ ' + EL[d.el || el].ten + '.'}`]);
    const t = []; if (d.chi) t.push(`Tỉ lệ chí mạng +${d.chi}%.`); if (d.neu) t.push(`Địch đang ${FX[d.neu[0]].ten} thì sát thương +${d.neu[1]}%.`); if (d.ket) t.push(`Địch còn dưới 50% máu thì sát thương +${d.ket}%.`); if (d.xuyen) t.push(`Bỏ qua ${d.xuyen}% ${d.k === 'c' ? 'Giáp' : 'Kháng'}.`); if (d.pha) t.push('Phá hết khiên của địch trước khi đánh.'); if (d.tan) t.push('Xoá hết hiệu ứng tốt của địch.'); if (t.length) L.push(['Khi đánh', t.join(' ')]);
  }
  for (const [f, p, n, m] of d.gay || []) L.push(['Gây', `${p < 100 ? p + '% làm' : 'Chắc chắn làm'} địch trúng đòn bị ${fxMo(f, n, m)}.`]);
  if (!d.suc) { const t = []; if (d.hoi) t.push(`Hồi ${d.hoi}% máu tối đa cho ${ai}.`); if (d.khien) t.push(`Khiên ${d.khien}% máu tối đa cho ${ai}.`); if (d.sach) t.push(`Gỡ hết hiệu ứng xấu của ${ai}.`); if (d.nhanh) t.push('Đồng đội đó được đi ngay sau lượt này.'); if (d.pha) t.push('Phá hết khiên của địch.'); if (d.tan) t.push('Xoá hết hiệu ứng tốt của địch.'); if (d.day) t.push('Đẩy địch xuống cuối hàng chờ (bị đẩy rồi phải đi xong một lượt mới đẩy tiếp được).'); if (t.length) L.push([d.to === 'e' || d.to === 'E' ? 'Tác dụng' : 'Hỗ trợ', t.join(' ')]); for (const [f, n, m] of d.cho || []) L.push(['Cho', `${ai === 'bản thân' ? 'Bản thân' : ai === 'mỗi đồng đội' ? 'Cả đội' : 'Đồng đội đó'} nhận ${fxMo(f, n, m)}.`]); }
  else { const t = []; if (d.hut) t.push(`Hồi cho mình ${d.hut}% số máu địch vừa mất.`); if (d.hoiM) t.push(`Hồi cho mình ${d.hoiM}% máu tối đa.`); if (d.hoiY) t.push(`Đồng đội ít máu nhất hồi ${d.hoiY}% máu tối đa.`); if (d.khien) t.push(`Nhận khiên ${d.khien}% máu tối đa.`); if (d.day) t.push('Đẩy địch trúng đòn xuống cuối hàng chờ (bị đẩy rồi phải đi xong một lượt mới đẩy tiếp được).'); if (t.length) L.push(['Kèm theo', t.join(' ')]); }
  for (const [f, n, m] of d.tu || []) L.push(['Tự nhận', fxMo(f, n, m) + '.']);
  const t = []; if (d.no) t.push(`${d.to === 'a' ? 'Đồng đội đó' : 'Cả đội'} +${d.no} nộ.`); if (d.noM) t.push(`Bản thân +${d.noM} nộ.`); if (d.cuop) t.push(`Lấy ${d.cuop} nộ của địch trúng đòn cho mình.`); if (t.length) L.push(['Nộ', t.join(' ')]);
  const dTen = l => typeof dauTen === 'function' ? dauTen(l) : l;
  if (d.tich) L.push(['Tích dấu', `Tích ${d.tich[1]} dấu ${dTen(d.tich[0])} cho bản thân (tối đa 5).`]);
  if (d.xa) L.push(['Xả dấu', `Tiêu sạch dấu ${dTen(d.xa[0])}, mỗi dấu thêm ${d.xa[1]}% ${cs}${d.xa_luot && FX[d.xa_luot[0]] ? ` và kéo dài ${FX[d.xa_luot[0]].ten} thêm ${d.xa_luot[1]} lượt (tối đa +3)` : ''}.`]);
  if (d.rut) L.push(['Rút chờ', `Kỹ năng đang chờ lâu nhất của bản thân bớt ${d.rut} lượt.`]);
  if (d.dang) L.push(['Đổi dáng', 'Chuyển qua lại giữa dáng 1 và dáng 2, lượt chờ dùng chung.']);
  if (d.bay) { const b = d.bay; L.push(['Gài bẫy', `Giữ ${b.giu} lượt, nổ một lần ${BAY_KHI[b.khi] || 'khi đủ điều kiện'}: ${moBoKN(b.lam || {}, cs)}.${b.hut_han ? ' Hết hạn chưa nổ thì ' + moBoKN(b.hut_han, cs) + '.' : ''}`]); }
  if (d.sau) { const [ma, bo] = d.sau, tr = ma === 'khac' ? 'ô bất kỳ khác ô này' : (KN[ma] ? KN[ma].ten : ma); L.push(['Nối chuỗi', `Nếu lượt trước dùng ${tr}${bo.cung_dich ? ' vào cùng một địch' : ''}: ${moBoKN(bo, cs)}.`]); }
  if (d.khi) { const [dk, bo] = d.khi; L.push(['Điều kiện', `${DK_MO[dk] || dk}: ${moBoKN(bo, cs)}.`]); }
  L.push(['Cách dùng', d.ult ? `Cần đủ ${x && x.nt === 'muc2' ? 75 : 100} nộ, dùng xong nộ về 0${d.noM ? ' rồi mới cộng' : ''}. Không phải chờ hồi.` : `${d.suat ? `Đầu trận có ${d.suat.co} suất, cứ ${d.suat.nap} lượt của nó nạp 1 suất. ` : d.cd ? `Dùng xong phải chờ ${d.cd} lượt của nó mới dùng lại được. ` : 'Lượt nào cũng dùng được. '}Mỗi lần dùng được +${NO_DUNG} nộ.${o && KN_MO[o] > 1 ? ` Mở khi đạt cấp ${KN_MO[o]}.` : ''}`]);
  return L;
}
const moTa = (k, el, o, x) => dongKN(k, el, o, x).map(l => l[0] + ': ' + l[1]).join(' ');
// bản rút gọn cho ô bấm: [biểu tượng, chữ, chữ ngắn hơn khi ô hẹp]
function ganKN(k) {
  const d = KN[k], L = [], ai = { e: '1 địch', E: 'cả 3 địch', 2: '2 địch', a: '1 bạn', A: 'cả đội', s: 'mình' }[d.to] || d.to[1] + ' nhát';
  if (d.suc) L.push([d.k === 'c' ? 'cong' : 'phep', d.suc + '%' + (d.lan ? ' ×' + d.lan : '') + ' ' + ai, d.suc + '%' + (d.lan ? ' ×' + d.lan : '') + ' ' + (d.to === 'E' ? 'cả 3' : ai)]);
  if (d.hoi) L.push(['tim', 'Hồi ' + d.hoi + '% ' + ai]); if (d.khien) L.push(['khien', 'Khiên ' + d.khien + '% ' + (d.suc ? 'mình' : ai), 'Khiên ' + d.khien + '%']);
  for (const [f, p, n] of d.gay || []) L.push([FXI[f], (p < 100 ? p + '% ' : '') + FX[f].ten + ' ' + n + ' lượt', (p < 100 ? p + '% ' : '') + FX[f].ten]); for (const [f, n, m = FX[f].muc] of [...d.cho || [], ...d.tu || []]) L.push([FXI[f], FX[f].ten + (m ? ' +' + m + '%' : '') + ' ' + n + ' lượt', FX[f].ten + (m ? ' +' + m + '%' : '')]);
  if (d.cuop) L.push(['no', 'Lấy ' + d.cuop + ' nộ']); if (d.hut) L.push(['tim', 'Hút ' + d.hut + '%']); if (d.neu) L.push([FXI[d.neu[0]], FX[d.neu[0]].ten + ': +' + d.neu[1] + '%']); if (d.ket) L.push(['sao', 'Dưới nửa máu +' + d.ket + '%', 'Kết liễu +' + d.ket + '%']); if (d.xuyen) L.push(['quatnguoc', d.xuyen > 99 ? 'Bỏ qua hết ' + (d.k === 'c' ? 'Giáp' : 'Kháng') : 'Bỏ qua ' + d.xuyen + '% thủ', 'Xuyên ' + d.xuyen + '%']); if (d.xkhien) L.push(['quatnguoc', 'Xuyên qua khiên', 'Xuyên khiên']);
  if (d.pha) L.push(['quatnguoc', 'Phá khiên']); if (d.day) L.push(['gio', 'Đẩy lượt']); if (d.nhanh) L.push(['keomo', 'Cho đi ngay']); if (d.sach) L.push(['nuocmat', 'Gỡ hiệu ứng xấu', 'Gỡ xấu']); if (d.chi) L.push(['sao', 'Chí mạng +' + d.chi + '%']); if (d.hoiM) L.push(['tim', 'Tự hồi ' + d.hoiM + '%']); if (d.hoiY) L.push(['tim', 'Bạn yếu hồi ' + d.hoiY + '%', 'Bạn hồi ' + d.hoiY + '%']); if (d.no) L.push(['no', (d.to === 'a' ? 'Bạn đó' : 'Đội') + ' +' + d.no + ' nộ']); if (d.noM) L.push(['no', '+' + d.noM + ' nộ']);
  if (d.gia && d.gia.mau) L.push(['tim', 'Trả ' + d.gia.mau + '% máu']);
  if (d.gia && d.gia.no) L.push(['no', 'Tốn ' + d.gia.no + ' nộ']);
  if (d.suat) L.push(['luot', d.suat.co + ' suất, nạp ' + d.suat.nap + ' lượt', d.suat.co + '/' + d.suat.nap]);
  if (d.tich) L.push(['sao', 'Tích ' + d.tich[1] + ' dấu']);
  if (d.xa) L.push(['sao', 'Xả dấu +' + d.xa[1] + '%']);
  if (d.dang) L.push(['doi', 'Đổi dáng']);
  if (d.bay) L.push(['khien', 'Gài bẫy ' + d.bay.giu + ' lượt']);
  if (d.rut) L.push(['luot', 'Rút ' + d.rut + ' lượt chờ']);
  return L;
}
