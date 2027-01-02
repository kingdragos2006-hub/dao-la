/* ===== Bộ kỹ năng v2.6 "Gió Nổi Sân Đình": 36 loài, dạng gốc và hai nhánh tiến hoá =====
   Mỗi loài: y [lối chơi dạng gốc, nhánh 1, nhánh 2], b / n1 / n2 bốn mã theo ô (ô 4 là chiêu cuối), p1 bị động nhánh 1 [tên, lời], dg tên hai dáng nếu có.
   kn: mỗi mã { ten, t: vế đầu của lời kể (cũng là lời tả cảnh diễn), g: mã gốc mà nó lớn lên từ đó, ... số liệu như đầu skills.js }
   truc [gốc, nhánh 1, nhánh 2]: trục chỉ số của cả dạng, ví dụ 'cong50 mau50'. MỌI đòn đánh, hồi máu, khiên của dạng đó đều ăn đúng một công thức này, napKit26 đổi ra hệ số (xem theoTu). Hai dạng khác trục không được dùng chung một mã chiêu (test/dongnhat.cjs soát).
   hoiS, khienS, hoiMS (hồi bản thân), hoiYS (hồi đồng đội ít máu nhất), hoiAS (đòn đánh kèm hồi cả đội): phần trăm của trục, cùng đơn vị với suc.
   them: phần cộng thẳng theo máu hay khiên cho hợp lối chơi: mat máu đã mất của mình, khien khiên đang có, mauD máu tối đa của mục tiêu, matD máu đã mất của mục tiêu.
   Ô mới của v2.6: hoiT, khienT { chỉ số: % } cộng thẳng theo chỉ số của mình · keo kéo dài hiệu ứng xấu · no_xau tiêu hiệu ứng xấu, mỗi cái đau thêm % · lan_xau chép sang địch khác · chuyen ném hiệu ứng xấu của đội mình sang ·
   cuop_tot % cướp hiệu ứng tốt · hen [lượt, đòn nổ sau] · che % chịu thay cho đồng đội 2 lượt · khoa % khoá kỹ năng địch vừa dùng · chep kèm hiệu ứng của đòn đồng đội vừa đánh · rutB rút lượt chờ cho con được nhận */
const KIT26 = {};

KIT26.cualo = { truc: ['cong', 'cong', 'cong50 mau50'], y: ['Làm kẻ địch Bỏng rồi kẹp liên tục vào kẻ đang Bỏng để được rút lượt chờ.', 'Hầm một kẻ cho Bỏng không tắt, rồi dồn đòn nặng lên đúng kẻ đang Bỏng đó.', 'Kẹp cho có lửa rồi chia bánh: đánh trúng là bạn được hồi máu, càng dày máu chia càng nhiều.'],
  b: ['kepthan', 'cangdo', 'monaplo', 'cualo_cuoi'], n1: ['kepthan_1', 'cangdo_1', 'cualo_donthan', 'nungchay'], n2: ['kepthan_2', 'cualo_chiabanh', 'monaplo_2', 'ralo'],
  p1: ['Lò Nung Đỏ Rực', 'Bản thân đánh kẻ địch đang Bỏng (mất máu cuối lượt) thì gây thêm 25% sát thương, và mỗi lượt lần đầu đánh trúng như vậy thì nhận 10 nộ.'],
  kn: {
    kepthan: { ten: 'Kẹp Than', t: 'Thò càng to bên phải ra sau lưng gắp một hòn than hồng trong lò, rồi lao tới dí thẳng hòn than ấy vào người kẻ địch, càng trái co lại giữ thế', k: 'c', suc: 120, to: 'e', gay: [['bong', 50, 2, 7]], khi: ['dich_bong', { rut: 1 }] },
    cangdo: { ten: 'Càng Đỏ', t: 'Thọc cả hai càng vào miệng lò nung cho đỏ rực, rồi nhảy lên bổ càng trái trước, càng phải sau thành hình chữ X', k: 'c', suc: 240, to: 'e', gay: [['bong', 80, 2, 6]], khi: ['dich_bong', { rut: 1 }], cd: 2 },
    monaplo: { ten: 'Lò Khạc Lửa', t: 'Hạ thấp người cho than trong lò sôi sùng sục, rồi chúi lưng về phía trước để miệng lò khạc ra lưỡi lửa dài quét ngang sân', k: 'c', suc: 78, to: 'E', gay: [['bong', 65, 2, 6]], cd: 3 },
    cualo_cuoi: { ten: 'Hầm Than Đỏ', t: 'Cửa lò trước bụng đỏ rực lên, hai càng dồn hết than vào một hòn to bằng cả con cua, lăn ầm ầm tới nổ tung dưới chân một kẻ', k: 'c', suc: 624, to: 'e', gay: [['bong', 70, 2, 6]], tu: [['hang', 2, 25]] },
    cangdo_1: { ten: 'Càng Đỏ Hầm Lâu', g: 'cangdo', t: 'Nung hai càng tới trắng nóng rồi ôm vòng từ hai bên, hầm kẻ địch ở giữa cho tới khi bung ra', k: 'c', suc: 175, to: 'e', gay: [['bong', 90, 2, 7]], keo: 1, khi: ['dich_bong', { rut: 1 }], cd: 2 },
    cualo_donthan: { ten: 'Dồn Than', g: 'monaplo', t: 'Dồn hết than trong bụng dọc theo cánh tay phải, cho càng phải phình to như búa tạ, rồi đấm một cú nổ tung bằng chính càng đó', k: 'c', suc: 375, to: 'e', neu: ['bong', 25], cd: 3 },
    nungchay: { ten: 'Nung Chảy', t: 'Nhảy lên cao, chúc miệng lò xuống rót dòng đất nung chảy trùm kín kẻ địch từ đầu tới chân, đất nguội thì nứt toác', k: 'c', suc: 655, to: 'e', gay: [['nut', 100, 2, 32]], neu: ['bong', 25] },
    kepthan_2: { ten: 'Kẹp Than Ấm', g: 'kepthan', t: 'Càng phải gắp viên than quệt ngang một vệt vào kẻ địch, xong lùi về, càng trái giơ ổ bánh lên trên viên than hơ vàng rồi tung cho bạn', k: 'c', suc: 111, to: 'e', gay: [['bong', 50, 2, 5]], hoiYS: 83 },
    cualo_chiabanh: { ten: 'Chia Bánh Nóng', g: 'cangdo', t: 'Hai càng cùng thò vào ổ bánh trên lưng lôi ra một ổ nhỏ vàng ruộm, bẻ đôi rồi tung tận tay', to: 'a', hoiS: 233, rutB: 1, cd: 3 },
    monaplo_2: { ten: 'Mẻ Lửa Sáng Sớm', g: 'monaplo', t: 'Hít một hơi căng bụng rồi thổi phù qua khe ổ bánh trên lưng, lửa sà xuống đất chạy thành hàng dọc chân cả đám', k: 'c', suc: 123, to: 'E', gay: [['bong', 65, 2, 5]], neu: ['bong', 20], cd: 3 },
    ralo: { ten: 'Mẻ Bánh Ra Lò', t: 'Ổ bánh trên lưng căng phồng rồi bung ra cả mẻ bánh nhỏ thơm lừng, bánh bay thành vòng trên trời rồi rơi đều xuống tay từng người', to: 'A', hoiS: 313, sach: 1 },
    kepthan_1: { ten: 'Kẹp Than Đượm', g: 'kepthan', t: 'Thổi hòn than cho đượm tới trắng lõi rồi gắp dí thẳng vào người, hơi nóng bám mãi không tắt', k: 'c', suc: 120, to: 'e', gay: [['bong', 75, 3, 7]], khi: ['dich_bong', { rut: 1, suc: 20 }] },
  } };

KIT26.thoiloi = { truc: ['cong60 toc40', 'cong60 toc40', 'cong'], y: ['Nối đúng thứ tự Quẫy Bùn, Phóng Vây, Nhảy Triều, càng nhanh thì cú vồ cuối càng đau.', 'Giữ Lộng gió để lướt qua cả ba kẻ địch, hiệu ứng xấu lan ra cả đám.', 'Quăng lưới cho kẻ địch Chậm rồi dồn sức vồ kẻ đang mắc lưới, con càng ì ạch càng đau.'],
  b: ['quaybun', 'phongvay', 'nhaytrieu', 'thoiloi_cuoi'], n1: ['quaybun_1', 'phongvay_1', 'thoiloi_luotsong', 'songbuom'], n2: ['quaybun_2', 'thoiloi_giangvo', 'nhaytrieu_2', 'quangluoi'],
  p1: ['Lướt Gió Qua Bãi', 'Lần đầu tiên trong trận bản thân còn dưới 50% máu thì nhận Né (tránh hoàn toàn 1 đòn kế tiếp, giữ tối đa 2 lượt). Mỗi lần bản thân Né được, mọi kẻ địch bị Ướt 2 lượt (dập tắt Bỏng, chịu thêm 30% sát thương hệ Điện).'],
  kn: {
    quaybun: { ten: 'Quẫy Bùn', t: 'Quật đuôi hất mảng bùn non bay thẳng vào mặt', k: 'c', suc: 94, to: 'e', gay: [['cay', 35, 1, 20]] },
    phongvay: { ten: 'Phóng Vây', t: 'Gồng vây ngực phóng vút qua mặt bùn, xé nước làm đôi', k: 'c', suc: 120, to: 'e', gay: [['uot', 100, 2]], sau: ['quaybun', { suc: 27, gay: [['cham', 70, 2, 36]] }], cd: 2 },
    nhaytrieu: { ten: 'Nhảy Triều', t: 'Cưỡi con nước triều bật lên cao rồi vồ xuống', k: 'c', suc: 148, to: 'e', sau: ['phongvay', { suc: 72 }], cd: 3 },
    thoiloi_cuoi: { ten: 'Lao Bãi Bùn', t: 'Trượt dài trên bãi sình quật đuôi hai cú liên tiếp', k: 'c', suc: 130, to: 'e', lan: 2, gay: [['uot', 80, 2]], tu: [['nhanh', 2, 20]] },
    quaybun_1: { ten: 'Quẫy Bùn Lan', g: 'quaybun', t: 'Xoay tròn cái đuôi, bùn văng thành vòng loang ra cả đám', k: 'c', suc: 69, to: 'e', gay: [['cay', 55, 2, 29]], lan_xau: 1 },
    thoiloi_luotsong: { ten: 'Lướt Sóng Buồm', g: 'nhaytrieu', t: 'Dựng vây lưng làm buồm, lướt một vệt sóng trắng qua trước mặt cả đám', k: 'c', suc: 63, to: 'E', gay: [['uot', 70, 2], ['cay', 35, 1, 29]], tu: [['nhanh', 2, 14]], sau: ['phongvay', { suc: 35 }], cd: 3 },
    songbuom: { ten: 'Sóng Dựng Buồm', t: 'Gọi bức tường nước cao quá đầu, cưỡi trên ngọn rồi đổ ụp xuống', k: 'c', suc: 157, to: 'E', gay: [['uot', 100, 3], ['cay', 100, 2, 29]], tu: [['ne', 2]] },
    quaybun_2: { ten: 'Quẫy Bùn Dày', g: 'quaybun', t: 'Vốc bùn đặc vắt thành một tảng to bằng mình rồi quăng thẳng', k: 'c', suc: 89, to: 'e', gay: [['cham', 35, 1, 35]] },
    thoiloi_giangvo: { ten: 'Giăng Vó Ngầm', g: 'phongvay', t: 'Thả chiếc vó lớn chìm dưới chân, bốn góc phao nổi lập lờ', k: 'c', suc: 63, to: 'e', gay: [['cham', 80, 2, 35]], hen: [2, { suc: 55, gay: [['cham', 100, 1, 35]] }], cd: 2 },
    nhaytrieu_2: { ten: 'Nhảy Triều Vồ', g: 'nhaytrieu', t: 'Nhún trên tấm lưới đánh cá căng rồi bật vồ từ trên đầu', k: 'c', suc: 151, to: 'e', sau: ['thoiloi_giangvo', { suc: 68 }], cd: 3 },
    quangluoi: { ten: 'Quăng Lưới', t: 'Vung tay quăng tấm lưới chài xoè tròn phủ kín sân', k: 'c', suc: 117, to: 'E', gay: [['cham', 100, 2, 35]] },
    phongvay_1: { ten: 'Phóng Vây Vượt Sóng', g: 'phongvay', t: 'Xoè vây lưng hứng gió phóng vút qua mặt bùn, xé nước làm đôi rồi mượn đà lướt tiếp', k: 'c', suc: 120, to: 'e', gay: [['uot', 100, 2]], tu: [['nhanh', 2, 14]], sau: ['quaybun', { suc: 27, gay: [['cham', 70, 2, 36]] }], cd: 2 },
  } };

KIT26.mang = { truc: ['phep', 'phep50 giap50', 'phep'], y: ['Nhú mầm nuôi bạn, đứng càng lâu Phép càng cao thì hồi càng nhiều.', 'Vá máu và dựng luỹ cho cả đội, khiên dày dần theo từng lượt.', 'Dồn hiệu ứng xấu lên một kẻ, càng nhiều xui xẻo thì kẻ đó càng đau.'],
  b: ['bemang', 'requan', 'nhumam', 'mang_cuoi'], n1: ['bemang_1', 'requan_1', 'nhumam_1', 'luytre'], n2: ['mang_vutneu', 'requan_2', 'mang_treobua', 'dungneu'],
  p1: ['Gốc Tre Bền Rễ', 'Từ lượt thứ 2 của bản thân, đầu mỗi lượt Phép tăng thêm 6% và khiên bản thân nhận được dày thêm 8%, cộng dồn tối đa 5 lần.'],
  kn: {
    bemang: { ten: 'Bẹ Măng', t: 'Bóc lớp bẹ cứng quật mạnh rồi ôm bẹ che thân', k: 'p', suc: 115, to: 'e' },
    requan: { ten: 'Rễ Quấn', t: 'Cắm rễ xuống đất cho chùm rễ trồi lên quấn chặt chân', k: 'p', suc: 101, to: 'e', gay: [['cham', 75, 2, 25]] },
    nhumam: { ten: 'Nhú Mầm', t: 'Gõ nhẹ xuống đất cho mầm xanh nhú lên truyền nhựa sống', to: 'a', hoiS: 130 },
    mang_cuoi: { ten: 'Đâm Chồi Vượt Đất', t: 'Chui xuống đất rồi đâm ngọn măng khổng lồ vọt lên dưới chân', k: 'p', suc: 230, to: 'e', hoiYS: 156 },
    bemang_1: { ten: 'Thân Tre Gãy Đòn', g: 'bemang', t: 'Ngả thân tre đặc ruột quất ngang, đốt tre khép lại thành khiên', k: 'p', suc: 154, to: 'e', khienS: 18 },
    requan_1: { ten: 'Rễ Tre Quấn', g: 'requan', t: 'Cắm rễ xuống đất cho chùm rễ trồi lên quấn chặt chân', k: 'p', suc: 123, to: 'e', gay: [['cham', 90, 2, 27]], hoiYS: 15 },
    nhumam_1: { ten: 'Nhú Mầm Che Chở', g: 'nhumam', t: 'Dựng bụi tre non ôm quanh một người bạn', to: 'a', hoiS: 203, khienS: 24, cd: 2 },
    luytre: { ten: 'Luỹ Tre', t: 'Gọi cả luỹ tre làng mọc rào rào vây quanh đội', to: 'A', hoiS: 232, khienS: 120 },
    mang_vutneu: { ten: 'Vút Thân Nêu', g: 'bemang', t: 'Uốn cong cây nêu rồi vút ngọn quét vận xui sang phía địch', k: 'p', suc: 159, to: 'e', chuyen: 1 },
    requan_2: { ten: 'Rễ Quấn Siết', g: 'requan', t: 'Cho rễ leo từ chân tới vai rồi siết mạnh', k: 'p', suc: 139, to: 'e', gay: [['cham', 75, 2, 22]], khi: ['dich_dinh_xau', { suc: 37 }] },
    mang_treobua: { ten: 'Treo Bùa Nêu', g: 'nhumam', t: 'Rung chuông khánh, thả lá bùa đỏ cháy tàn bay phủ quanh', k: 'p', suc: 162, to: 'e', gay: [['cay', 75, 2, 18]], keo: 1, cd: 2 },
    dungneu: { ten: 'Dựng Nêu', t: 'Nhảy vút lên trời rồi cắm thẳng cây nêu xuống giữa sân', k: 'p', suc: 399, to: 'e', no_xau: 25 },
  } };

KIT26.vere = { truc: ['phep', 'phep70 toc30', 'phep'], y: ['Tích nộ bằng Rè Rè rồi đốt nộ để kêu liên tục, không cần đợi lượt chờ.', 'Gom nộ bắn các đòn sét dễ chí mạng vào một kẻ, chí mạng thì làm Tê.', 'Khoá tay khoá miệng cả phe địch bằng Chậm, Khoá chiêu và Niêm Phong.'],
  b: ['rere', 'nhieusong', 'ranhe', 'vere_cuoi'], n1: ['rere_1', 'nhieusong_1', 'vere_setngon', 'samdau'], n2: ['rere_2', 'vere_keodinh', 'ranhe_2', 'hatkhuya'],
  p1: ['Sấm Rền Nối Đuôi', 'Bản thân dùng kỹ năng hệ Điện đánh một kẻ địch thì một kẻ địch khác ngẫu nhiên chịu lây 30% sát thương đó. Nếu đòn chính chí mạng thì có 35% khả năng gây Tê 1 lượt cho chính kẻ địch bị đánh trúng (mất lượt kế tiếp, sau đó miễn Tê và Ngủ gật 2 lượt).'],
  kn: {
    rere: { ten: 'Rè Rè', t: 'Bay tới sát tai rung đôi cánh mỏng, xoáy cả người như mũi khoan', k: 'p', suc: 118, to: 'e', noM: 12 },
    nhieusong: { ten: 'Nhiễu Sóng', t: 'Chập hai cánh bắn chùm sóng điện gãy khúc', k: 'p', suc: 137, to: 'e', gay: [['te', 15, 1]], gia: { no: 30 } },
    ranhe: { ten: 'Ran Hè', t: 'Bò lên bám thân cây cổ thụ kêu ran, vòng âm chồng vòng âm lan khắp sân', k: 'p', suc: 155, to: 'E', gia: { no: 40 } },
    vere_cuoi: { ten: 'Rền Vang Bụi Phượng', t: 'Bám thân cây phượng lắc rung cả tán, cánh hoa đỏ cuốn theo sóng âm ập xuống', k: 'p', suc: 210, to: 'E' },
    rere_1: { ten: 'Rè Rè Dồn Hơi', g: 'rere', t: 'Phồng bụng nén hơi rồi xì một luồng rè đanh như dùi điện', k: 'p', suc: 164, to: 'e', chi: 15, noM: 10 },
    nhieusong_1: { ten: 'Nhiễu Sóng Xuyên', g: 'nhieusong', t: 'Ghép hai cánh thành ăng ten sắt, phóng tia sóng lạ xuyên thẳng qua giáp', k: 'p', suc: 167, to: 'e', chi: 25, xuyen: 50, cd: 3 },
    vere_setngon: { ten: 'Sét Rút Ngọn', g: 'ranhe', t: 'Trèo lên ngọn cây rút liền hai tia sét phóng xuống như phóng lao', k: 'p', suc: 66, to: 'e', lan: 2, chi: 30, gia: { no: 40 } },
    samdau: { ten: 'Sấm Đầu Mùa', t: 'Bay vào đám mây đen rồi kéo cột sấm đầu mùa giáng thẳng đỉnh đầu', k: 'p', suc: 448, to: 'e', chi: 35 },
    rere_2: { ten: 'Rè Rè Lan Xóm', g: 'rere', t: 'Vặn loa kẹo kéo, tiếng rè vọng từ nhà này sang nhà khác', k: 'p', suc: 103, to: 'e', gay: [['cham', 40, 2, 34]], noM: 8, lan_xau: 1 },
    vere_keodinh: { ten: 'Hú Micro', g: 'nhieusong', t: 'Dí micro sát loa cho hú rít, vòng âm gai góc dồn vào một kẻ địch rồi quất dây micro cái chát', k: 'p', suc: 137, to: 'e', gay: [['cham', 80, 2, 34]], khoa: 50, gia: { no: 30 } },
    ranhe_2: { ten: 'Ran Hè Râm Ran', g: 'ranhe', t: 'Bắt nhịp hát karaoke giữa trưa, nốt nhạc bay ra dán kín cả đám', k: 'p', suc: 63, to: 'E', gay: [['nghen', 70, 2]], gia: { no: 40 } },
    hatkhuya: { ten: 'Hát Tới Khuya', t: 'Ngồi trên loa kéo hát tới khuya, quả cầu đèn màu quay tít, cả xóm mờ mắt buồn ngủ', k: 'p', suc: 90, to: 'E', gay: [['cay', 100, 2, 31], ['ngu', 40, 1]] },
  } };

KIT26.nghe = { truc: ['cong50 giap50', 'giap', 'cong60 khang40'], y: ['Đứng ra Chắn đòn, ai đánh vào thì bị cắn trả và Nứt giáp.', 'Dồn hết vào Giáp để che cả đội, kẻ nào đánh vào cổng thì bị phản lại.', 'Lớp men chặn đòn Phép, lấy Kháng làm sức húc và cướp hiệu ứng tốt.'],
  b: ['cangom', 'trungmat', 'giamsan', 'nghe_cuoi'], n1: ['cangom_1', 'trungmat_1', 'nghe_gaccong', 'giucua'], n2: ['cangom_2', 'nghe_ranmen', 'giamsan_2', 'menran'],
  p1: ['Trấn Cổng Ngôi Đình', 'Khi bản thân đang Chắn đòn (hút mọi đòn đơn về phía mình), sát thương nhận vào giảm 25%. Mỗi lượt lần đầu bản thân bị đánh trúng, đồng đội ít máu nhất (gồm cả bản thân) nhận khiên 5% máu tối đa.'],
  kn: {
    cangom: { ten: 'Cắn Gốm', t: 'Há hàm gốm ngoạm một miếng rồi lắc mạnh', k: 'c', suc: 115, to: 'e', gay: [['nut', 35, 2, 28]] },
    trungmat: { ten: 'Lườm Kẻ Lạ', t: 'Ngồi xổm trừng mắt, bóng nghê đá hiện ra sau lưng', to: 's', khienS: 116, tu: [['gong', 2]], bay: { khi: 'bi_danh', giu: 2, lam: { k: 'c', suc: 129, gay: [['nut', 100, 2, 28]] }, hut_han: { noM: 15 } }, cd: 3 },
    giamsan: { ten: 'Giậm Sân Đình', t: 'Chồm lên giậm bốn chân, gạch sân đình bật tung từng hàng', k: 'c', suc: 76, to: 'E', gay: [['nut', 55, 2, 28]], cd: 3 },
    nghe_cuoi: { ten: 'Hú Vang Sân Gạch', t: 'Ngửa cổ hú vang, sóng âm đẩy lùi cả chân tường rồi lao húc', k: 'c', suc: 162, to: 'e', lan: 2, day: 1, tu: [['gong', 2]] },
    cangom_1: { ten: 'Cắn Gốm Gác Cổng', g: 'cangom', t: 'Há hàm gốm ngoạm một miếng rồi lắc mạnh', k: 'c', suc: 166, to: 'e', gay: [['nut', 40, 2, 26]], khienS: 18 },
    trungmat_1: { ten: 'Lườm Kẻ Lạ Trấn Ải', g: 'trungmat', t: 'Hoá thành nghê đá trấn cổng, hai mắt rực sáng rình từng bước chân', to: 's', khienS: 51, tu: [['gong', 2]], bay: { khi: 'bi_danh', giu: 2, lam: { k: 'c', suc: 61, gay: [['nut', 100, 2, 26]], day: 1 }, hut_han: { noM: 15 } }, cd: 3 },
    nghe_gaccong: { ten: 'Gác Cổng Đình', g: 'giamsan', t: 'Nhảy lên chắn trước mặt bạn, hai cánh cổng đình sập lại', to: 'a', khienS: 53, che: 50, tu: [['gong', 2]], cd: 3 },
    giucua: { ten: 'Giữ Cửa', t: 'Dựng nguyên cánh cổng tam quan giữa sân che chở cả đội', to: 'A', khienS: 64, tu: [['gong', 2]] },
    cangom_2: { ten: 'Cắn Gốm Sắc', g: 'cangom', t: 'Nghiến răng men sắc lẹm đúng vào vết nứt cũ', k: 'c', suc: 204, to: 'e', gay: [['nut', 35, 2, 35]], neu: ['nut', 25] },
    nghe_ranmen: { ten: 'Rạn Men Phản Phép', g: 'trungmat', t: 'Xoáy lớp men xanh quanh thân rồi lao sượt qua, hút ánh phép về mình', k: 'c', suc: 282, to: 'e', cuop_tot: 100, cd: 2 },
    giamsan_2: { ten: 'Giậm Sân Đình Vang', g: 'giamsan', t: 'Dồn men lam xuống bốn chân giậm một cú, vết rạn xanh chạy khắp nền gạch', k: 'c', suc: 132, to: 'E', gay: [['nut', 65, 2, 35]], khienS: 40, cd: 3 },
    menran: { ten: 'Men Rạn', t: 'Cuộn tròn thành quả cầu men lam, húc vỡ tung vạn mảnh gốm', k: 'c', suc: 624, to: 'e', gay: [['nut', 100, 3, 35]], pha: 1 },
  } };

KIT26.dieu = { truc: ['phep60 toc40', 'phep60 toc40', 'phep50 toc50'], y: ['Thổi sáo cho cả đội Lộng gió đi trước, rồi tự mình lao theo.', 'Cưỡi Lộng gió thổi kẻ địch xuống cuối hàng chờ, kẻ bị đẩy còn mất nộ.', 'Gõ trống giục cả đội chạy, rồi lượn theo lặp lại đòn bạn vừa đánh.'],
  b: ['quetduoi', 'thoidat', 'tiengsao', 'dieu_cuoi'], n1: ['quetduoi_1', 'thoidat_1', 'dieu_gioxoay', 'baove'], n2: ['quetduoi_2', 'dieu_noinhip', 'tiengsao_2', 'phonggiay'],
  p1: ['Mắt Bão Cuốn Ngang', 'Khi bản thân đang Lộng gió (tăng Tốc), mọi đòn đánh ra gây thêm 20% sát thương. Mỗi kẻ địch bị bản thân đẩy xuống cuối hàng chờ mất thêm 12 nộ.'],
  kn: {
    quetduoi: { ten: 'Quệt Đuôi', t: 'Liệng thấp sát đất quệt dải đuôi dài qua mặt', k: 'p', suc: 48, to: 'e', chi: 15, khi: ['minh_nhanh', { suc: 13 }] },
    thoidat: { ten: 'Thổi Dạt', t: 'Giật dây dựng thân hứng gió rồi thổi bạt đi', k: 'p', suc: 43, to: 'e', khi: ['minh_nhanh', { suc: 15 }], cd: 3 },
    tiengsao: { ten: 'Tiếng Sáo', t: 'Lượn vòng trên đầu đội, ba ống sáo ngân từng dải gió xanh', to: 'A', cho: [['nhanh', 3, 30]], no: 20, cd: 3 },
    dieu_cuoi: { ten: 'No Gió Lên Cao', t: 'Căng no gió bay vút lên trời rồi bổ nhào như mũi tên', k: 'p', suc: 91, to: 'e', tu: [['nhanh', 2, 35]], no: 20 },
    thoidat_1: { ten: 'Thổi Dạt Trơ Cành', g: 'thoidat', t: 'Xoè cánh bão quạt một luồng thổi tróc mọi thứ đang bám trên người', k: 'p', suc: 62, to: 'e', tan: 1, day: 1, khi: ['minh_nhanh', { suc: 18 }], cd: 3 },
    dieu_gioxoay: { ten: 'Gió Xoáy Trời', g: 'tiengsao', t: 'Xoay tít quanh mình dựng cột lốc hút cả đám vào giữa', k: 'p', suc: 43, to: 'E', gay: [['cham', 60, 2, 25]], tu: [['nhanh', 1, 20]], cd: 3 },
    baove: { ten: 'Bão Về', t: 'Kéo cả đám mây bão sà xuống, gió giật sấm rền cuốn phăng phe địch', k: 'p', suc: 84, to: 'E', day: 1 },
    quetduoi_2: { ten: 'Quệt Đuôi Lượn', g: 'quetduoi', t: 'Gập cánh giấy chao nghiêng, dải đuôi quất xong thì thân đã lẩn đi', k: 'p', suc: 33, to: 'e', khi: ['ban_vua_danh_cung_dich', { suc: 17, tu: [['ne', 1]] }] },
    dieu_noinhip: { ten: 'Lượn Nối Nhịp', g: 'thoidat', t: 'Lượn theo đường bạn vừa đánh, nét bút chì vẽ lại đúng đòn đó', k: 'p', suc: 48, to: 'e', chep: 1, cd: 2, no: 8 },
    tiengsao_2: { ten: 'Tiếng Trống Giờ Ra Chơi', g: 'tiengsao', t: 'Rải trang vở bay quanh, tiếng trống trường giục cả đội chạy', to: 'A', cho: [['nhanh', 2, 30]], sach: 1, no: 16, cd: 2 },
    phonggiay: { ten: 'Gấp Rồi Phóng', t: 'Tự gấp mình thành máy bay giấy khổng lồ, xé gió đâm xuyên qua', k: 'p', suc: 120, to: 'e', xuyen: 100, tu: [['ne', 2]] },
    quetduoi_1: { ten: 'Quệt Đuôi Gió Giật', g: 'quetduoi', t: 'Liệng thấp sát đất, dải đuôi cuốn theo gió giật quệt ngang mặt làm đối thủ mất đà', k: 'p', suc: 48, to: 'e', chi: 20, cuop: 6, khi: ['minh_nhanh', { suc: 16 }] },
  } };

KIT26.culi = { truc: ['phep', 'phep', 'phep'], y: ['Trả máu để nhả khói và ôm than, rồi úp chậu than hút máu lại.', 'Trả máu mình để phun lửa vào cả đám, đốt Bỏng lan khắp phe địch.', 'Ẩn trong khói để Né, rải Cay mắt lan dần rồi cho khói hẹn giờ nổ, khói cũng che đội trước chiêu đánh lan.'],
  b: ['nemtan', 'vongkhoi', 'omthan', 'culi_cuoi'], n1: ['nemtan_1', 'culi_phunthan', 'omthan_1', 'demruc'], n2: ['nemtan_2', 'vongkhoi_2', 'culi_lankhoi', 'khoimu'],
  p1: ['Mắt Than Cháy Sáng', 'Bản thân đánh kẻ địch vừa đi lượt gần đây nhất thì gây thêm 25% sát thương. Mỗi lượt lần đầu đánh trúng kẻ địch đang Bỏng (mất máu cuối lượt), bản thân hồi 5% máu tối đa.'],
  kn: {
    nemtan: { ten: 'Ném Tàn', t: 'Vốc nắm tàn đỏ ném rào rào', k: 'p', suc: 148, to: 'e', gay: [['bong', 35, 2, 6]] },
    vongkhoi: { ten: 'Vòng Khói', t: 'Rít một hơi dài rồi nhả vòng khói tròn chụp xuống đầu', k: 'p', suc: 185, to: 'e', gay: [['cay', 70, 2, 22]], gia: { mau: 8 } },
    omthan: { ten: 'Ôm Than', t: 'Ôm cục than nóng vào lòng cho cả người đỏ bừng', to: 's', tu: [['hang', 2, 25]], noM: 12, gia: { mau: 10 } },
    culi_cuoi: { ten: 'Hắt Chậu Than', t: 'Nhấc bổng chậu than quá đầu rồi úp cả chậu lên người', k: 'p', suc: 374, to: 'e', gay: [['bong', 80, 2, 6]], hut: 30 },
    nemtan_1: { ten: 'Ném Tàn Cháy Lớn', g: 'nemtan', t: 'Thổi tàn bùng thành quả cầu lửa rồi ném vòng cung', k: 'p', suc: 202, to: 'e', gay: [['bong', 60, 2, 7]], lan_xau: 1 },
    culi_phunthan: { ten: 'Phun Than Hồng', g: 'vongkhoi', t: 'Ngậm đầy than hồng rồi phun dải lửa quét ngang', k: 'p', suc: 175, to: '2', gay: [['bong', 50, 2, 7]], gia: { mau: 10 } },
    omthan_1: { ten: 'Ôm Than Chạy', g: 'omthan', t: 'Nuốt cục than đỏ, chân bốc lửa chạy vòng quanh sân', to: 's', tu: [['hang', 2, 20], ['nhanh', 2, 15]], noM: 10, gia: { mau: 10 } },
    demruc: { ten: 'Đêm Rực', t: 'Giậm chân gọi lửa trồi lên từ lòng đất, cả màn đêm đỏ rực', k: 'p', suc: 305, to: 'E', gay: [['bong', 65, 2, 7]] },
    nemtan_2: { ten: 'Ném Tàn Khói', g: 'nemtan', t: 'Ném viên than ướt nổ bụp thành cụm khói xám', k: 'p', suc: 100, to: 'e', gay: [['cay', 60, 2, 35]], neu: ['cay', 25] },
    vongkhoi_2: { ten: 'Vòng Khói Nối', g: 'vongkhoi', t: 'Nhả chuỗi vòng khói lồng nhau trôi từ người này sang người kia', k: 'p', suc: 110, to: 'e', gay: [['cay', 100, 2, 35]], lan_xau: 1, cd: 2, khoa: 40 },
    culi_lankhoi: { ten: 'Lẩn Vào Khói', g: 'omthan', t: 'Tan thành cột khói luồn ra sau, để lại đốm than âm ỉ trên vai từng kẻ', k: 'p', suc: 48, to: 'E', hen: [2, { suc: 39, gay: [['cay', 100, 1, 35], ['nghen', 40, 1]] }], tu: [['ne', 2]], cd: 3 },
    khoimu: { ten: 'Khói Mù Trời', t: 'Há miệng nhả khói đen đặc nuốt trọn nửa sân, chỉ còn đôi mắt than sáng', k: 'p', suc: 100, to: 'E', gay: [['cay', 100, 2, 35], ['nghen', 50, 2]], tu: [['ne', 2]] },
  } };

KIT26.ngheo = { dg: ['Đằm', 'Cày'], truc: ['cong50 mau50', 'mau', 'cong'], y: ['Lật dáng để Chắn đòn, té nước dựng khiên cho cả đội.', 'Dồn hết vào máu: lớp bùn vừa là khiên che bạn, vừa Chắn đòn thay.', 'Vừa đánh vừa đổi dáng: húc vỡ khiên kẻ địch rồi hút máu bù lại cho mình.'],
  b: ['hucnhe', 'dambun', 'nuocmat', 'ngheo_cuoi'], n1: ['hucnhe_1', 'dambun_1', 'ngheo_chanbo', 'trauve'], n2: ['hucnhe_2', 'ngheo_phabo', 'nuocmat_2', 'cayruong'],
  p1: ['Bùn Dày Khó Lủng', 'Cuối lượt của bản thân, tự hồi 7% máu tối đa. Phần máu hồi bị dư hoá thành khiên cho bản thân.'],
  kn: {
    hucnhe: { ten: 'Húc Nhẹ', t: ['Cúi đầu húc nhẹ một cái rồi vẩy bùn mát lên lưng', 'Lấy đà cày móng xuống đất rồi húc thốc lên'], k: 'c', suc: 284, to: 'e', dang2: { k: 'c', suc: 246, to: 'e', gay: [['nut', 30, 2, 28]] } },
    dambun: { ten: 'Đằm Bùn', t: ['Đứng bật dậy khỏi vũng bùn, rũ sạch lưng, mắt đỏ lên', 'Nằm phịch xuống vũng bùn mát, bùn phủ kín lưng'], to: 's', dang: 1, tu: [['gong', 1]], noM: 10, cd: 1, dang2: { to: 's', dang: 1, khienS: 284, tu: [['gong', 2]], noM: 10, cd: 1 } },
    nuocmat: { ten: 'Nước Mát', t: ['Quẫy mình té làn nước mát lên khắp bạn bè', 'Chạy rầm rập cày tung bùn nước'], to: 'A', sach: 1, cd: 3, dang2: { k: 'c', suc: 220, to: 'E', gay: [['nut', 50, 2, 28]], cd: 3 }, khienS: 93 },
    ngheo_cuoi: { ten: 'Lội Bùn Húc Ngang', t: 'Lội ào qua ruộng bùn húc ngang hai kẻ đứng chắn', k: 'c', suc: 349, to: '2', khienS: 278, tu: [['gong', 2]] },
    hucnhe_1: { ten: 'Húc Đằm Lưng', g: 'hucnhe', t: ['Tựa cả tấm lưng bùn nặng trịch xô tới', 'Lao tới với bộ giáp bùn khô cứng'], k: 'c', suc: 261, to: 'e', khienS: 104, dang2: { k: 'c', suc: 237, to: 'e', hoiMS: 104, gay: [['nut', 24, 2, 24]] } },
    dambun_1: { ten: 'Đằm Bùn Dày', g: 'dambun', t: ['Đứng bật dậy khỏi vũng bùn, rũ sạch lưng, mắt đỏ lên', 'Nằm phịch xuống vũng bùn mát, bùn phủ kín lưng'], to: 's', dang: 1, sach: 1, tu: [['gong', 2]], noM: 10, cd: 2, dang2: { to: 's', dang: 1, khienS: 239, tu: [['gong', 2]], noM: 10, cd: 1 } },
    ngheo_chanbo: { ten: 'Chắn Bờ Đầm', g: 'nuocmat', t: ['Nằm chắn ngang bờ, tấm lưng to che kín người bạn phía sau', 'Giẫm đất gồng mình rồi hất sừng trả miếng'], to: 'a', khienS: 374, che: 50, cd: 2, dang2: { k: 'c', suc: 361, to: 'e', hoiMS: 152, cd: 2 } },
    trauve: { ten: 'Trâu Về', t: 'Lùi ra tận bờ ruộng rồi chạy rầm rập về húc bay lên trời', k: 'c', suc: 688, to: 'e', khienS: 287, gay: [['nut', 55, 2, 24]] },
    hucnhe_2: { ten: 'Húc Gãy Ách', g: 'hucnhe', t: ['Cúi đầu húc nhẹ một cái rồi vẩy bùn mát lên lưng', 'Lấy đà cày móng xuống đất rồi húc thốc lên'], k: 'c', suc: 224, to: 'e', hut: 25, dang2: { k: 'c', suc: 201, to: 'e', gay: [['nut', 40, 2, 32]] } },
    ngheo_phabo: { ten: 'Húc Phá Bờ', g: 'dambun', t: ['Vừa bật dậy vừa húc tung bờ đất', 'Húc xong trượt dài vào vũng bùn'], k: 'c', suc: 227, to: 'e', pha: 1, dang: 1, cd: 1, dang2: { k: 'c', suc: 218, to: 'e', dang: 1, hut: 25, cd: 1 } },
    nuocmat_2: { ten: 'Nước Ruộng Cày', g: 'nuocmat', t: ['Kéo cày qua mương, nước ruộng bắn lên khắp đội', 'Kéo lưỡi cày sắt xé một đường qua cả đám'], to: 'A', cho: [['hang', 2, 12]], cd: 3, dang2: { k: 'c', suc: 289, to: 'E', cd: 3 } },
    cayruong: { ten: 'Cày Vỡ Ruộng', t: 'Kéo lưỡi cày khổng lồ lật tung cả thửa ruộng dưới chân địch', k: 'c', suc: 238, to: 'E', gay: [['nut', 60, 2, 32]] },
  } };

KIT26.de = { truc: ['cong', 'cong', 'cong60 toc40'], y: ['Tích dấu Điện rồi xả hết trong một cú phóng dễ chí mạng.', 'Giữ máu cao để dễ chí mạng, mỗi nhát chí mạng lại thêm dấu Điện để xả tiếp.', 'Chạy thật nhanh rồi húc bừa, mỗi lượt trúng thật nhiều nhát.'],
  b: ['huccuon', 'vachda', 'napsung', 'de_cuoi'], n1: ['huccuon_1', 'vachda_1', 'napsung_1', 'setsung'], n2: ['huccuon_2', 'de_laomu', 'de_chayloan', 'batduoc'],
  p1: ['Đỉnh Núi Hút Sét', 'Khi bản thân còn trên 60% máu, tỉ lệ chí mạng tăng thêm 25%. Mỗi nhát chí mạng giúp bản thân tích thêm 1 dấu Điện (tối đa 5 dấu).'],
  kn: {
    huccuon: { ten: 'Húc Cuộn', t: 'Cuộn cặp sừng như lò xo rồi bung ra húc', k: 'c', suc: 165, to: 'e', chi: 15, tich: ['dien', 1] },
    vachda: { ten: 'Phóng Vách Đá', t: 'Phóng lên vách đá dựng đứng, sừng cọ toé điện rồi lao xuống', k: 'c', suc: 110, to: 'e', chi: 30, xa: ['dien', 30], cd: 2 },
    napsung: { ten: 'Nạp Sừng', t: 'Cọ hai sừng vào đá toé tia lửa điện', to: 's', khienS: 71, tu: [['hang', 2, 30]], noM: 15, tich: ['dien', 2], cd: 3 },
    de_cuoi: { ten: 'Húc Bung Đá Tảng', t: 'Hất tung tảng đá lên rồi húc tảng đá vỡ vụn vào mặt', k: 'c', suc: 236, to: 'e', pha: 1, xa: ['dien', 39] },
    vachda_1: { ten: 'Phóng Vách Giật Sét', g: 'vachda', t: 'Đạp mây trên đỉnh vách, sét bám đầy sừng rồi lao xuống', k: 'c', suc: 127, to: 'e', chi: 30, gay: [['te', 30, 1]], xa: ['dien', 31], cd: 2 },
    napsung_1: { ten: 'Nạp Sừng Đỉnh Núi', g: 'napsung', t: 'Chĩa sừng lên trời hứng trọn một tia chớp', to: 's', tu: [['hang', 2, 40]], noM: 15, tich: ['dien', 3], cd: 2 },
    setsung: { ten: 'Sét Hai Sừng', t: 'Hai sừng nối thành cung điện, tia sét chập lại thành con rồng vút lên trời, khựng lại ngó địch rồi bổ xuống đớp từng kẻ một', k: 'c', suc: 202, to: '2', gay: [['te', 30, 1]], chi: 30 },
    huccuon_2: { ten: 'Húc Cuộn Quờ Trúng', g: 'huccuon', t: 'Khăn bịt mắt phất phơ, quờ sừng móc luôn món hay trên người địch', k: 'c', suc: 110, to: 'e', cuop_tot: 50, tich: ['dien', 1] },
    de_laomu: { ten: 'Lao Mù Quáng', g: 'vachda', t: 'Nhắm mắt lao zíc zắc đụng đâu húc đó', k: 'c', suc: 76, to: 'r3', xa: ['dien', 12], cd: 2 },
    de_chayloan: { ten: 'Bịt Mắt Chạy Loạn', g: 'napsung', t: 'Chạy loạn vòng tròn, khăn kéo thành vệt điện', to: 's', tu: [['ne', 2], ['nhanh', 2, 25]], noM: 15, tich: ['dien', 2], cd: 3 },
    batduoc: { ten: 'Bắt Được Rồi', t: 'Vừa nhảy vừa reo, vồ ôm lên đầu từng đứa như chơi bịt mắt bắt dê', k: 'c', suc: 138, to: 'r4', tu: [['nhanh', 2, 25]] },
    huccuon_1: { ten: 'Húc Cuộn Toé Điện', g: 'huccuon', t: 'Cuộn cặp sừng như lò xo cho tia điện chạy quanh rồi bung ra húc', k: 'c', suc: 165, to: 'e', chi: 20, tich: ['dien', 2] },
  } };

KIT26.co = { truc: ['cong60 toc40', 'toc', 'cong'], y: ['Né một đòn rồi mổ trả thật đau, đòn nào cũng dễ chí mạng.', 'Dồn hết vào Tốc: chí mạng làm mình nhanh hơn, nhanh hơn thì chém đau hơn, có bạn Lộng gió bên cạnh là bay nhất.', 'Vừa đánh vừa chia thóc nuôi đội, Công càng cao thì đòn và máu hồi càng nhiều.'],
  b: ['mo', 'saicanh', 'nghiengnon', 'co_cuoi'], n1: ['mo_1', 'saicanh_1', 'nghiengnon_1', 'muathao'], n2: ['co_mothoc', 'co_ganhdo', 'nghiengnon_2', 'ganhgao'],
  p1: ['Múa Nón Thoát Thân', 'Vào trận, bản thân có sẵn Né (tránh hoàn toàn 1 đòn đầu tiên, giữ tối đa 2 lượt). Mỗi nhát chí mạng giúp bản thân tăng 9% Tốc tới hết trận, tối đa 3 lần. Khi có đồng đội khác đang Lộng gió (tăng Tốc) thì mọi đòn của bản thân gây thêm 50% sát thương, nhiều đồng đội cũng chỉ tính một lần.'],
  kn: {
    mo: { ten: 'Mổ Tép', t: 'Rướn cổ mổ liền tay như mổ tép dưới ruộng', k: 'c', suc: 94, to: 'e', chi: 20 },
    saicanh: { ten: 'Sải Cánh', t: 'Sải cánh lướt là là mặt nước chém xẹt qua', k: 'c', suc: 132, to: 'e', chi: 30, cd: 2 },
    nghiengnon: { ten: 'Nghiêng Nón', t: 'Nghiêng vành nón che mặt, một chân co chờ sẵn', to: 's', tu: [['ne', 2]], bay: { khi: 'bi_danh', giu: 2, lam: { k: 'c', suc: 127, chi: 35 }, hut_han: { noM: 15 } }, cd: 3 },
    co_cuoi: { ten: 'Sà Cánh Gắp Mồi', t: 'Bay vút qua mặt trời rồi sà xuống gắp bổng lên thả rơi', k: 'c', suc: 278, to: 'e', chi: 25, tu: [['ne', 2]] },
    mo_1: { ten: 'Mổ Tép Múa Nón', g: 'mo', t: 'Xoay nón quai thao lấy đà rồi mổ hai nhịp theo điệu múa', k: 'c', suc: 34, to: 'e', lan: 2, chi: 15 },
    saicanh_1: { ten: 'Sải Cánh Quan Họ', g: 'saicanh', t: 'Áo mớ ba xoè rộng, lướt qua để lại vệt lụa chém', k: 'c', suc: 94, to: 'e', chi: 30, tu: [['nhanh', 2, 22]], cd: 1 },
    nghiengnon_1: { ten: 'Nghiêng Nón Quai Thao', g: 'nghiengnon', t: 'Nghiêng vành nón che mặt, một chân co chờ sẵn', to: 's', tu: [['ne', 2], ['nhanh', 1, 8]], bay: { khi: 'bi_danh', giu: 2, lam: { k: 'c', suc: 125, chi: 35 }, hut_han: { noM: 15 } }, cd: 3 },
    muathao: { ten: 'Múa Quai Thao', t: 'Tung nón quai thao xoay tít, nón bay vòng chém khắp sân rồi về tay', k: 'c', suc: 99, to: 'r3', chi: 20 },
    co_mothoc: { ten: 'Mổ Thóc Chia Đều', g: 'mo', t: 'Mổ một cái, hạt thóc vàng bắn về phía bạn đói nhất', k: 'c', suc: 84, to: 'e', hoiYS: 45, no: 4 },
    co_ganhdo: { ten: 'Sàng Sảy Đầu Mùa', g: 'saicanh', t: 'Tung cái sàng tre xoay tít trên đầu cánh, trấu thốc thành luồng vào mặt cả đám, gạo trắng rơi lại cho bạn đói nhất', k: 'c', suc: 54, to: 'E', gay: [['cay', 40, 2, 21]], hoiYS: 54, cd: 2 },
    nghiengnon_2: { ten: 'Nghiêng Nón Che Thóc', g: 'nghiengnon', t: 'Nghiêng vành nón che mặt, một chân co chờ sẵn', to: 's', khienS: 60, tu: [['ne', 2]], bay: { khi: 'bi_danh', giu: 2, lam: { k: 'c', suc: 134, chi: 20 }, hut_han: { noM: 15 } }, cd: 3 },
    ganhgao: { ten: 'Cánh Đồng Gọi Cò', t: 'Ngửa cổ cất tiếng gọi, đàn cò trắng kéo về rợp trời, sà xuống mổ khắp sân địch rồi thả bông lúa vàng cho cả đội', k: 'c', suc: 73, to: 'E', hoiAS: 87 },
  } };

KIT26.chung = { truc: ['cong50 mau50', 'mau', 'cong'], y: ['Gói lá dựng khiên và chịu thay cho bạn, buộc lạt giữ chân kẻ địch.', 'Chồng khiên lên người mình thật dày để đỡ thay bạn, khiên vỡ thì bạn lại có khiên.', 'Canh kẻ sắp gục hay vừa được hồi máu mà cắt, hạ được thì đi thêm một lượt ngay.'],
  b: ['lanvuong', 'buoclat', 'goila', 'chung_cuoi'], n1: ['lanvuong_1', 'chung_dapla', 'goila_1', 'mobanh'], n2: ['lanvuong_2', 'buoclat_2', 'chung_cuontron', 'catkhoanh'],
  p1: ['Lá Dong Nhiều Tầng', 'Mọi khiên bản thân nhận được đều dày thêm 95%. Mỗi lượt lần đầu khiên của bản thân bị đánh vỡ, các đồng đội khác nhận khiên 8% máu tối đa.'],
  kn: {
    lanvuong: { ten: 'Lăn Vuông', t: 'Lật mình lăn lộc cộc bốn góc rồi thúc cạnh bánh', k: 'c', suc: 227, to: 'e', khienS: 89 },
    buoclat: { ten: 'Buộc Lạt', t: 'Quăng sợi lạt giang trói chéo chữ thập', k: 'c', suc: 227, to: 'e', gay: [['cham', 70, 2, 28]], cd: 2 },
    goila: { ten: 'Gói Lá', t: 'Trải lá dong gói kín người bạn, buộc lạt thật chắc', to: 'a', khienS: 399, sach: 1, cd: 2, che: 30 },
    chung_cuoi: { ten: 'Ép Khuôn Vuông Vắn', t: 'Úp chiếc khuôn gỗ xuống ép bạn vuông vức như bánh mới', to: 'a', hoiS: 274, khienS: 302, rutB: 2 },
    lanvuong_1: { ten: 'Lăn Vuông Nặng Lá', g: 'lanvuong', t: 'Lật mình lăn lộc cộc bốn góc rồi thúc cạnh bánh', k: 'c', suc: 143, to: 'e', khienS: 111, them: { khien: 21 } },
    chung_dapla: { ten: 'Đập Bụng Lá', g: 'buoclat', t: 'Nhảy vọt lên nằm sấp giữa trời rồi thả cả cái bụng bọc lá dày đập xuống', k: 'c', suc: 193, to: 'e', gay: [['cham', 70, 2, 32]], them: { khien: 73 }, cd: 2 },
    goila_1: { ten: 'Gói Lá Chung Nồi', g: 'goila', t: 'Cuộn bạn vào cùng lớp lá, lưng áp lưng như hai bánh chung nồi', to: 'a', khienS: 482, che: 50, cd: 2 },
    mobanh: { ten: 'Mở Bánh', t: 'Kéo lạt mở bung chiếc bánh khổng lồ, nhân vàng toả khói mời cả đội', to: 'A', hoiS: 319, khienS: 277, no: 10 },
    lanvuong_2: { ten: 'Lăn Tròn', g: 'lanvuong', t: 'Nằm ngang lăn tít như ống tre xuống dốc', k: 'c', suc: 142, to: 'e', khi: ['dich_duoi_nua', { suc: 105 }] },
    buoclat_2: { ten: 'Buộc Lạt Giật Ngược', g: 'buoclat', t: 'Tròng dây lạt vào cổ chân rồi giật ngã ngửa', k: 'c', suc: 194, to: 'e', day: 1, cd: 2 },
    chung_cuontron: { ten: 'Cuốn Tròn Lấy Đà', g: 'goila', t: 'Cuộn tròn xoay tại chỗ, lá xanh bắn tung thành vòng gió', to: 's', tu: [['nhanh', 2, 15], ['hang', 2, 40]], rut: 1, cd: 3 },
    catkhoanh: { ten: 'Cắt Khoanh', t: 'Thít sợi lạt cắt phăng ba khoanh trên mình, khoanh nào cũng lăn như bánh xe cưa tới', k: 'c', suc: 133, to: 'e', lan: 3, them: { matD: 13 } },
  } };

KIT26.rua = { truc: ['cong50 giap50', 'cong50 giap50', 'giap'], y: ['Khắc bia lấy khiên rồi Chắn đòn cho cả đội, đủ dày thì xô bia trả đòn.', 'Chiêu nào cũng bơm nộ, khắc tên cả đội cho Hăng để bạn tung chiêu cuối sớm.', 'Dồn hết vào Giáp, đứng cuối hàng chờ làm bức tường chịu đòn cho cả đội.'],
  b: ['dapmai', 'khacten', 'biado', 'rua_cuoi'], n1: ['rua_ghidanh', 'khacten_1', 'biado_1', 'bangvang'], n2: ['dapmai_2', 'rua_congban', 'biado_2', 'congthap'],
  p1: ['Đề Tên Khoa Bảng', 'Vào trận, cả {ta} có sẵn 25 nộ. Mỗi khi đồng đội của {ta} (gồm cả bản thân) tung chiêu cuối, mọi kỹ năng đang chờ của bản thân được rút 1 lượt chờ.'],
  kn: {
    dapmai: { ten: 'Đập Mai', t: 'Rụt đầu xoay người đập cạnh mai đá', k: 'c', suc: 145, to: 'e', gay: [['nut', 40, 2, 28]] },
    khacten: { ten: 'Khắc Tên', t: 'Đứng yên cho mũi đục vô hình khắc chữ vàng lên bia', to: 's', khienS: 155, tu: [['gong', 2]], rut: 1, cd: 1 },
    biado: { ten: 'Bia Đổ', t: 'Nghiêng mai cho tấm bia đá ngàn cân đổ ập xuống', k: 'c', suc: 425, to: 'e', gay: [['cham', 80, 2, 28]], cd: 4 },
    rua_cuoi: { ten: 'Đội Bia Qua Sân', t: 'Cõng bia bò ầm ầm qua sân, càng bò càng lớn, tới nơi giẫm bẹp địch mà bò qua', k: 'c', suc: 425, to: 'e', gay: [['nut', 80, 2, 28]], rut: 1, tu: [['gong', 2]] },
    rua_ghidanh: { ten: 'Ghi Danh Bảng Vàng', g: 'dapmai', t: 'Đóng con triện đỏ lên trán kẻ địch, tên hiện trên bảng vàng', k: 'c', suc: 146, to: 'e', gay: [['nut', 40, 2, 25]], no: 16 },
    khacten_1: { ten: 'Khắc Tên Cả Đội', g: 'khacten', t: 'Từng nét chữ vàng bay ra khỏi bia đậu lên trán bạn bè', to: 'A', khienS: 69, no: 10, cd: 3, cho: [['hang', 2, 25]] },
    biado_1: { ten: 'Bia Đổ Rạng Danh', g: 'biado', t: 'Tấm bia sơn son thếp vàng đổ xuống, chữ bay tung toé', k: 'c', suc: 350, to: 'e', gay: [['cham', 80, 2, 25]], no: 20, cd: 3 },
    bangvang: { ten: 'Bảng Vàng', t: 'Trải tấm bảng vàng khổng lồ trên trời, gọi tên từng người trong đội', to: 'A', khienS: 136, cho: [['hang', 3, 30]], no: 30 },
    dapmai_2: { ten: 'Đập Chân Tháp', g: 'dapmai', t: 'Kiễng hai chân trước rồi dập chân tháp xuống', k: 'c', suc: 433, to: 'e', gay: [['nut', 60, 2, 24]], khienS: 70 },
    rua_congban: { ten: 'Cõng Nặng Thay Bạn', g: 'khacten', t: 'Ghé lưng cho bạn trèo lên tháp ngồi, mình đứng chịu trận', to: 'a', khienS: 235, che: 50, rut: 1, cd: 1, tu: [['gong', 1]] },
    biado_2: { ten: 'Tháp Nghiêng', g: 'biado', t: 'Ngọn tháp trên lưng nghiêng hẳn sang, ngói rơi rào rào rồi bật về', k: 'c', suc: 456, to: 'e', gay: [['cham', 80, 2, 25]], khienS: 221, cd: 3 },
    congthap: { ten: 'Cõng Cả Tháp', t: 'Tháp mọc thêm tầng cao vút, ánh đèn tháp phủ xuống che cả đội', to: 'A', khienS: 619, tu: [['gong', 2]] },
  } };

KIT26.nieu = { truc: ['phep', 'phep60 mau40', 'phep'], y: ['Xới cơm theo suất cho bạn ít máu, đòn nào cũng kèm một miếng cơm.', 'Niêu càng to cơm càng nhiều: chiêu nào cũng hồi máu, đồng đội không lúc nào đói.', 'Đốt Bỏng rồi lật đáy niêu cho nổ, nổ xong lại đốt tiếp.'],
  b: ['govung', 'phahoi', 'xoicom', 'nieu_cuoi'], n1: ['govung_1', 'nieu_comnong', 'xoicom_1', 'daynieu'], n2: ['govung_2', 'phahoi_2', 'nieu_khetday', 'gionrum'],
  p1: ['Cơm Nóng Quanh Năm', 'Đầu lượt của bản thân, đồng đội ít máu nhất của {ta} (gồm cả bản thân) hồi 6% máu tối đa và nhận khiên 4% máu tối đa.'],
  kn: {
    govung: { ten: 'Gõ Vung', t: 'Gõ vung coong coong, tiếng ngân dội thẳng vào tai', k: 'p', suc: 112, to: 'e', hoiYS: 43 },
    phahoi: { ten: 'Phà Hơi', t: 'Hé vung cho luồng hơi cơm sôi phụt ra', k: 'p', suc: 141, to: 'e', gay: [['bong', 70, 2, 5]], chuyen: 1, cd: 2 },
    xoicom: { ten: 'Xới Cơm', t: 'Xới bát cơm trắng đầy ụ đưa tận tay', to: 'a', hoiS: 130, sach: 1, suat: { co: 2, nap: 2 } },
    nieu_cuoi: { ten: 'Đậy Vung Giữ Hơi', t: 'Úp chiếc vung khổng lồ trùm lên cả đội, hơi nóng quẩn bên trong', to: 'A', khienS: 93, cho: [['hoi', 2, 8]], sach: 1 },
    govung_1: { ten: 'Gõ Vung Gọi Cơm', g: 'govung', t: 'Gõ vung coong coong, tiếng ngân dội thẳng vào tai', k: 'p', suc: 109, to: 'e', hoiYS: 45, no: 4 },
    nieu_comnong: { ten: 'Cơm Nóng Đưa Hơi', g: 'phahoi', t: 'Mở vung cho hơi gạo mới toả thành dải ấm quấn quanh đội', to: 'A', hoiS: 37, cho: [['hoi', 2, 9]], cd: 3 },
    xoicom_1: { ten: 'Xới Cơm Đầy Bát', g: 'xoicom', t: 'Xới cơm thành ngọn núi nhỏ, úp thêm chiếc bát che ngoài', to: 'a', hoiS: 91, khienS: 37, sach: 1, suat: { co: 2, nap: 2 } },
    daynieu: { ten: 'Đầy Niêu', t: 'Cơm trong niêu nở trào thành suối hạt trắng chảy tới từng người', to: 'A', hoiS: 121, cho: [['hoi', 2, 9]] },
    govung_2: { ten: 'Gõ Vung Cháy', g: 'govung', t: 'Dùng đũa cả nện cạnh vung đỏ lửa', k: 'p', suc: 168, to: 'e', gay: [['bong', 35, 2, 7]], neu: ['bong', 30] },
    phahoi_2: { ten: 'Phà Khói Khét', g: 'phahoi', t: 'Bật vung, khói khét đen quyện lửa táp tới', k: 'p', suc: 237, to: 'e', gay: [['bong', 90, 2, 7], ['cay', 40, 2, 20]], cd: 2 },
    nieu_khetday: { ten: 'Khét Đáy Niêu', g: 'xoicom', t: 'Lật ngửa niêu, đáy đỏ rực úp chụp lên đầu', k: 'p', suc: 214, to: 'e', no_xau: 35, suat: { co: 2, nap: 3 } },
    gionrum: { ten: 'Giòn Rụm', t: 'Cạy cả mảng cơm cháy to như cái mâm phóng đi, vỡ giòn tan', k: 'p', suc: 506, to: 'e', gay: [['bong', 100, 2, 7]], neu: ['bong', 30] },
  } };

KIT26.den = { truc: ['phep', 'phep', 'phep'], y: ['Mỗi lượt đổi sang một kỹ năng khác để được thưởng thêm.', 'Xoay vòng ba kỹ năng, kỹ năng nào cũng châm thêm Bỏng cho phe địch.', 'Thắp đèn cho bạn để cả đội đầy nộ, rồi lặp lại đòn bạn vừa đánh.'],
  b: ['xepgiay', 'bongngua', 'thapnen', 'den_cuoi'], n1: ['xepgiay_1', 'bongngua_1', 'den_xoaybong', 'demram'], n2: ['xepgiay_2', 'den_treoden', 'thapnen_2', 'lenden'],
  p1: ['Bóng Ngựa Không Dừng', 'Đầu lượt của bản thân, có 60% khả năng gây Bỏng 2 lượt lên một kẻ địch ngẫu nhiên (cuối lượt mất 6% máu tối đa). Kỹ năng nào được thưởng nối chuỗi thì gây thêm 15% sát thương.'],
  kn: {
    xepgiay: { ten: 'Xếp Giấy', t: 'Gập bẹp thân giấy rồi bung như lò xo, đập thẳng vào người địch', k: 'p', suc: 95, to: 'e', gay: [['bong', 30, 2, 5]], sau: ['khac', { suc: 21, noM: 5 }] },
    bongngua: { ten: 'Bóng Ngựa', t: 'Xoay lồng đèn cho bóng ngựa lửa phi ra từ vách giấy', k: 'p', suc: 110, to: '2', gay: [['bong', 40, 2, 6]], sau: ['khac', { suc: 21, no: 5 }], cd: 1 },
    thapnen: { ten: 'Thắp Nến', t: 'Châm lửa sang hoa đăng của bạn, sáu chiếc khác bén theo nổi thành vành quanh người', to: 'a', cho: [['hang', 2, 20]], no: 10, sau: ['khac', { no: 5 }], cd: 2 },
    den_cuoi: { ten: 'Xoay Đèn Thắp Bấc', t: 'Xoay tít cho bấc nến vẽ hai vòng lửa ném ra hai phía', k: 'p', suc: 196, to: '2', gay: [['bong', 70, 2, 6]], no: 12 },
    xepgiay_1: { ten: 'Xếp Giấy Ngậm Lửa', g: 'xepgiay', t: 'Nhả dải giấy gập nếp có lửa bên trong, quấn lấy địch rồi kẹp cho cháy bùng', k: 'p', suc: 90, to: 'e', gay: [['bong', 40, 2, 6]], sau: ['khac', { suc: 16, keo: 1 }] },
    den_xoaybong: { ten: 'Xoay Bóng Lửa', g: 'thapnen', t: 'Cả đoàn quân bóng giấy chạy vòng quanh, mỗi bóng phóng một mũi lửa', k: 'p', suc: 56, to: 'r3', gay: [['bong', 40, 2, 6]], sau: ['khac', { suc: 17 }], cd: 2 },
    demram: { ten: 'Đêm Rằm', t: 'Cả đoàn rước đèn kéo qua dưới trăng, lửa bay như đom đóm lao xuống', k: 'p', suc: 112, to: 'r4', gay: [['bong', 55, 2, 6]], neu: ['bong', 21] },
    den_treoden: { ten: 'Treo Đèn Nối Nhịp', g: 'bongngua', t: 'Treo ba chiếc đèn lồng, ánh đèn hắt lại đúng đòn bạn vừa đánh', k: 'p', suc: 123, to: 'e', chep: 1, sau: ['khac', { no: 6 }], cd: 1, no: 6 },
    thapnen_2: { ten: 'Thắp Nến Đầu Ngõ', g: 'thapnen', t: 'Treo đèn lên đầu bạn, quầng sáng ấm khép quanh người', to: 'a', hoiS: 31, cho: [['hang', 2, 40]], no: 16, sau: ['khac', { khienS: 43, no: 5 }], cd: 2 },
    lenden: { ten: 'Cả Phố Lên Đèn', t: 'Dây đèn lồng bật sáng dọc cả con phố rồi cùng rực lên một lượt, tiếp sức cho cả đội', to: 'A', hoiS: 51, khienS: 31, cho: [['hang', 3, 30]], no: 25 },
    bongngua_1: { ten: 'Bóng Ngựa Nối Đuôi', g: 'bongngua', t: 'Xoay lồng đèn thật nhanh cho cả đoàn bóng ngựa lửa nối đuôi nhau phi ra từ vách giấy', k: 'p', suc: 110, to: '2', gay: [['bong', 55, 2, 6]], neu: ['bong', 20], sau: ['khac', { suc: 21, no: 5 }], cd: 1 },
    xepgiay_2: { ten: 'Xếp Giấy Truyền Đèn', g: 'xepgiay', t: 'Gập bẹp thân giấy rồi bung như lò xo đập vào địch, đốm lửa bắn ngược về thắp cho cả đội', k: 'p', suc: 95, to: 'e', gay: [['bong', 30, 2, 5]], no: 4, sau: ['khac', { suc: 21, noM: 5 }] },
  } };

KIT26.thung = { dg: ['Ngửa', 'Úp'], truc: ['cong50 giap50', 'cong50 giap50', 'mau'], y: ['Úp thúng che cả đội, lật ngửa đưa bạn đi nhanh, chiêu cuối thì đứng ra Chắn đòn.', 'Giữ khiên cho cả đội rồi lấy chính lớp khiên trên người mà húc trả.', 'Ghe càng to chở càng nhiều: bơm nộ, Hăng và Lộng gió cho cả đội.'],
  b: ['maicheo', 'upthung', 'lacthung', 'thung_cuoi'], n1: ['maicheo_1', 'upthung_1', 'thung_matthuyen', 'matthuyen'], n2: ['thung_raohang', 'upthung_2', 'lacthung_2', 'chonoi'],
  p1: ['Mắt Thuyền Rẽ Sóng', 'Vào trận, cả {ta} có sẵn khiên bằng 8% máu tối đa của từng đồng đội. Khi bản thân còn khiên, mọi đòn đánh ra gây thêm 20% sát thương.'],
  kn: {
    maicheo: { ten: 'Gõ Mái Chèo', t: ['Vung mái chèo bổ xuống, nước bắn tung', 'Thò mái chèo ra khỏi thúng quạt ngang chân'], k: 'c', suc: 177, to: 'e', gay: [['uot', 50, 2]], dang2: { k: 'c', suc: 139, to: 'e', khienS: 83 } },
    upthung: { ten: 'Úp Thúng', t: ['Lật úp chiếc thúng che kín đầu cả đội', 'Lật ngửa thúng lên, gió biển lùa qua cả đội'], to: 'A', dang: 1, khienS: 77, cd: 1, dang2: { to: 'A', dang: 1, cho: [['nhanh', 2, 15]], no: 6, cd: 1 } },
    lacthung: { ten: 'Lắc Thúng', t: ['Lắc thúng tròng trành hất sóng ra bốn phía', 'Gõ đáy thúng cho nước rửa trôi bụi bẩn trên người bạn'], k: 'c', suc: 114, to: 'E', gay: [['uot', 100, 3]], cd: 3, dang2: { to: 'A', khienS: 162, sach: 1, cd: 3 } },
    thung_cuoi: { ten: 'Lướt Sóng Bãi Ngang', t: 'Cưỡi thúng lao từ ngọn sóng xuống, xoay tít va vào hai kẻ', k: 'c', suc: 240, to: '2', gay: [['uot', 80, 2]], khienS: 174, tu: [['gong', 2]] },
    maicheo_1: { ten: 'Chèo Lái Mũi Thuyền', g: 'maicheo', t: ['Chèo hai nhịp lấy đà rồi thúc mũi thuyền', 'Áp cả mạn thuyền bọc khiên đẩy tới'], k: 'c', suc: 195, to: 'e', gay: [['uot', 50, 2]], them: { khien: 20 }, dang2: { k: 'c', suc: 155, to: 'e', khienS: 72 } },
    thung_matthuyen: { ten: 'Mắt Thuyền Cản Sóng', g: 'lacthung', t: ['Mắt thuyền loé sáng, húc toác lớp khiên trước mặt', 'Quay ngang thân thuyền chắn sóng, mắt thuyền rình kẻ đánh trộm'], k: 'c', suc: 228, to: 'e', gay: [['uot', 100, 2]], pha: 1, them: { khien: 30 }, cd: 3, dang2: { to: 's', khienS: 153, tu: [['gong', 2]], bay: { khi: 'bi_danh', giu: 2, lam: { k: 'c', suc: 245, gay: [['uot', 100, 2]] }, hut_han: { noM: 15 } }, cd: 3 } },
    matthuyen: { ten: 'Mắt Thuyền Mở', t: 'Đôi mắt thuyền mở to, rẽ đôi biển lao thẳng mũi sơn đỏ', k: 'c', suc: 370, to: 'e', gay: [['uot', 100, 3]], them: { khien: 60 }, khienS: 175 },
    thung_raohang: { ten: 'Rao Hàng Trên Sông', g: 'maicheo', t: ['Chìa cây sào bẹo hàng ra móc đồ của khách', 'Ghé mạn dúi cho bạn trái dứa chín'], k: 'c', suc: 145, to: 'e', cuop_tot: 50, dang2: { to: 'a', no: 18 }, no: 10 },
    upthung_2: { ten: 'Úp Ghe Trú Mưa', g: 'upthung', t: ['Kéo mui ghe che mưa, bếp dầu đỏ lửa', 'Dựng lại mui, gió chướng đẩy ghe đi'], to: 'A', dang: 1, khienS: 46, hoiS: 16, cd: 1, dang2: { to: 'A', dang: 1, cho: [['nhanh', 2, 30]], no: 12, cd: 1 } },
    lacthung_2: { ten: 'Lắc Ghe Chợ Sớm', g: 'lacthung', t: ['Lắc ghe cho dừa dứa lăn ầm ầm xuống đầu cả đám', 'Chuyền từng rổ nước ngọt rửa mặt cho cả đội'], k: 'c', suc: 108, to: 'E', gay: [['uot', 100, 2]], cd: 2, dang2: { to: 'A', khienS: 41, sach: 1, no: 16, cd: 2 }, no: 10 },
    chonoi: { ten: 'Chợ Nổi Họp', t: 'Cả chục chiếc ghe cập lại họp chợ, trái cây bay tới tấp vào tay từng người', to: 'A', hoiS: 73, khienS: 56, no: 30, cho: [['hang', 2, 35], ['nhanh', 2, 30]] },
    upthung_1: { ten: 'Úp Thúng Mắt Thần', g: 'upthung', t: ['Lật úp chiếc thúng che kín đầu cả đội, hai mắt thuyền trừng ra canh sóng', 'Lật ngửa thúng lên, gió biển lùa qua cả đội, vành thúng còn che ngang ngực'], to: 'A', dang: 1, khienS: 77, tu: [['gong', 1]], cd: 1, dang2: { to: 'A', dang: 1, khienS: 30, cho: [['nhanh', 2, 15]], no: 6, cd: 1 } },
  } };

KIT26.muc = { truc: ['phep', 'phep', 'phep60 khang40'], y: ['Cướp nộ bằng Chấm Mực rồi tiêu nộ viết chữ thật đau, cạn lại cướp tiếp.', 'Bôi Cay mắt thật dai, gom nộ cho Múa Bút đâm xuyên gần hết Kháng của kẻ địch.', 'Phơi nắng gom nộ thật nhanh để dùng chiêu cuối nhiều lần trong trận.'],
  b: ['chammuc', 'xinchu', 'vaymuc', 'muc_cuoi'], n1: ['chammuc_1', 'xinchu_1', 'muc_habut', 'muabut'], n2: ['quatnan', 'loakinh', 'gioman', 'nuongmuc'],
  p1: ['Mực Đen Sắc Nét', 'Khi bản thân bị đánh trúng, có 40% khả năng gây Cay mắt 2 lượt lên kẻ vừa ra đòn (giảm 25% sát thương đánh ra). Bản thân đánh kẻ địch đang Cay mắt thì gây thêm 20% sát thương.'],
  kn: {
    chammuc: { ten: 'Chấm Mực', t: 'Nhúng bút vào nghiên rồi chấm một nét lên trán', k: 'p', suc: 142, to: 'e', cuop: 10 },
    xinchu: { ten: 'Xin Chữ', t: 'Viết chữ lớn giữa không trung rồi đẩy chữ bay tới', k: 'p', suc: 244, to: 'e', gia: { no: 25 } },
    vaymuc: { ten: 'Vẩy Mực', t: 'Hất cả nghiên mực thành màn mưa đen', k: 'p', suc: 41, to: 'E', gay: [['cay', 60, 2, 20]], gia: { no: 35 } },
    muc_cuoi: { ten: 'Mài Mực Chấm Đậm', t: 'Mài mực xoáy thành vũng đen hút kẻ địch xuống', k: 'p', suc: 414, to: 'e', cuop: 25 },
    chammuc_1: { ten: 'Chấm Mực Sắc', g: 'chammuc', t: 'Đè ngòi bút lông đặc mực đâm thẳng một nét sổ', k: 'p', suc: 130, to: 'e', gay: [['cay', 45, 2, 28]], noM: 8 },
    xinchu_1: { ten: 'Xin Chữ Thầy Đồ', g: 'xinchu', t: 'Trải giấy đỏ viết chữ rồng bay, con chữ há miệng lao tới', k: 'p', suc: 195, chi: 20, to: 'e', gia: { no: 25 } },
    muc_habut: { ten: 'Hạ Bút Đề Thơ', g: 'vaymuc', t: 'Đề liền bốn câu thơ lên bốn tờ điều dựng quanh địch, chấm hết là bốn tờ khép lại nổ tung mực', k: 'p', suc: 215, to: 'e', gay: [['cay', 100, 2, 28]], keo: 1, gia: { no: 35 } },
    muabut: { ten: 'Múa Bút', t: 'Cầm bút to bằng người múa vòng, nét mực hoá rồng lao xuống', k: 'p', suc: 342, to: 'e', xuyen: 60, neu: ['cay', 25] },
    quatnan: { ten: 'Phẩy Quạt Nan', t: 'Phẩy chiếc quạt nan, hơi nóng bếp than bay tạt', k: 'p', suc: 111, to: 'e', noM: 12 },
    loakinh: { ten: 'Loá Kính Phơi Nắng', t: 'Kéo cặp kính râm xuống, nắng dội ngược vào mắt', k: 'p', suc: 134, to: 'e', gay: [['cay', 50, 2, 16]], hen: [2, { suc: 50, gay: [['bong', 100, 1, 5]] }], noM: 10, cd: 2 },
    gioman: { ten: 'Gió Mặn Phơi Giàn', t: 'Rung giàn phơi cho gió muối quét qua cả đám', k: 'p', suc: 127, to: 'E', noM: 10, cd: 3 },
    nuongmuc: { ten: 'Nướng Thơm Lừng', t: 'Tự nằm lên vỉ than, khói thơm cuộn thành sóng nóng ập tới', k: 'p', suc: 262, to: 'E', gay: [['cay', 30, 2, 16]], noM: 20 },
  } };

KIT26.chuoi = { truc: ['cong', 'cong60 mau40', 'cong'], y: ['Trả máu để ra đòn mạnh, rồi hút lại đúng chỗ máu vừa trả.', 'Hút máu từ nhiều kẻ cùng lúc, có gục cũng mọc lại đánh tiếp.', 'Làm cả đám Chậm để chúng hồi máu chỉ được một nửa, phần bị cản hoá khiên cho đội mình, rồi ép đá Khoá chiêu.'],
  b: ['nemvo', 'votron', 'quatla', 'chuoi_cuoi'], n1: ['nemvo_1', 'chuoi_raichuoi', 'quatla_1', 'rungbuong'], n2: ['nemvo_2', 'votron_2', 'chuoi_epda', 'tebuot'],
  p1: ['Nảy Mầm Sai Buồng', 'Lần đầu bản thân bị đánh gục, lập tức đứng dậy với 35% máu tối đa, xoá sạch mọi hiệu ứng và nhận Hăng 2 lượt (tăng 35% sát thương đánh ra).'],
  kn: {
    nemvo: { ten: 'Ném Vỏ', t: 'Ăn xong quẳng vỏ xuống đúng chân cho trượt ngã', k: 'c', suc: 118, to: 'e' },
    votron: { ten: 'Vỏ Trơn', t: 'Tự lột một lớp vỏ trải thành đường trượt dài', k: 'c', suc: 150, to: 'e', gay: [['cham', 80, 2, 25]], hut: 20, gia: { mau: 8 } },
    quatla: { ten: 'Quật Tàu Lá', t: 'Xé tàu lá to trên đầu vung quật một vòng', k: 'c', suc: 154, to: 'E', hut: 10, gia: { mau: 14 } },
    chuoi_cuoi: { ten: 'Tước Bẹ Chuối Non', t: 'Tước bẹ chuối thành hai roi dài, quấn siết hai kẻ rồi hút nhựa', k: 'c', suc: 227, to: '2', gay: [['cham', 80, 2, 25]], hut: 40 },
    nemvo_1: { ten: 'Ném Trái Chín', g: 'nemvo', t: 'Bẻ trái chín ném bẹp, nhựa ngọt kéo sợi về mình', k: 'c', suc: 151, to: 'e', hut: 10 },
    chuoi_raichuoi: { ten: 'Rải Chuối Xanh', g: 'votron', t: 'Quăng nải chuối xanh xoay như bu mê răng chém qua hai người', k: 'c', suc: 145, to: '2', hut: 16, gia: { mau: 8 } },
    quatla_1: { ten: 'Quật Buồng Lá', g: 'quatla', t: 'Dùng cả thân cây làm cán, quật hai tàu lá chéo nhau', k: 'c', suc: 140, to: 'E', gay: [['nut', 25, 1, 15]], hut: 13, gia: { mau: 14 } },
    rungbuong: { ten: 'Rụng Cả Buồng', t: 'Rung mạnh thân cây, chuối chín rụng như mưa đá', k: 'c', suc: 119, to: 'r4', hut: 20 },
    nemvo_2: { ten: 'Ném Que Kem', g: 'nemvo', t: 'Phi que kem chuối đông cứng cắm phập', k: 'c', suc: 52, to: 'e', gay: [['cham', 40, 2, 38]], neu: ['cham', 10] },
    votron_2: { ten: 'Vỏ Trơn Đóng Băng', g: 'votron', t: 'Lột vỏ trải ra, hơi lạnh làm mặt sân đóng băng lan sang bên cạnh', k: 'c', suc: 52, to: 'e', gay: [['cham', 90, 2, 38]], lan_xau: 1, cd: 2 },
    chuoi_epda: { ten: 'Ép Đá Cứng', g: 'quatla', t: 'Ép hai tảng đá lạnh kẹp bẹp vào giữa', k: 'c', suc: 63, to: 'e', khoa: 70, khi: ['dich_cham', { suc: 9, khoa: 100 }], cd: 2 },
    tebuot: { ten: 'Mát Tê Răng', t: 'Cả ngăn đá mở tung, bão tuyết dừa nạo lạc rang phủ trắng sân', k: 'c', suc: 74, to: 'E', gay: [['cham', 100, 2, 38], ['te', 20, 1]], neu: ['cham', 10] },
  } };

KIT26.trau = { truc: ['phep', 'phep', 'phep'], y: ['Mời trầu hồi máu cho bạn, tự hút máu kẻ đang dính hiệu ứng xấu để đứng lâu.', 'Gỡ hiệu ứng xấu khỏi bạn rồi thả sang địch, mỗi lần gỡ lại hồi thêm.', 'Xát vôi cho Cay mắt rồi hút máu tay đôi, đau nhất với kẻ đang được đồng đội nó tiếp sức.'],
  b: ['quetvoi', 'caymoi', 'moitrau', 'trau_cuoi'], n1: ['quetvoi_1', 'trau_temcanh', 'moitrau_1', 'canhphuong'], n2: ['quetvoi_2', 'caymoi_2', 'trau_nhaicot', 'quettrau'],
  p1: ['Khay Trầu Kết Duyên', 'Đồng đội của {ta} được bản thân hồi máu hoặc cho khiên sẽ được gỡ sạch hiệu ứng xấu, mỗi hiệu ứng được gỡ hồi thêm 3% máu tối đa.'],
  kn: {
    quetvoi: { ten: 'Quệt Vôi', t: 'Quệt vệt vôi trắng nóng rát lên má', k: 'p', suc: 110, to: 'e', hut: 25, khi: ['dich_dinh_xau', { suc: 28 }] },
    caymoi: { ten: 'Cay Môi', t: 'Nhai miếng trầu cay rồi phả hơi đỏ vào mặt', k: 'p', suc: 165, to: 'e', gay: [['cay', 60, 2, 22]], hut: 35, khi: ['dich_dinh_xau', { suc: 42 }], cd: 2 },
    moitrau: { ten: 'Mời Trầu', t: 'Nâng khay trầu têm cánh phượng mời bạn một miếng', to: 'a', hoiS: 120, khi: ['ban_vua_hoi', { hoiS: 38, no: 10 }], cd: 3 },
    trau_cuoi: { ten: 'Miếng Trầu Đầu Bữa', t: 'Cưỡi lá trầu lượn quanh bạn rồi têm miếng trầu khổng lồ mời tận miệng, bạn ăn xong hăng hái xông lên', to: 'a', hoiS: 201, nhanh: 1 },
    trau_temcanh: { ten: 'Têm Cánh Phượng', g: 'caymoi', t: 'Lá trầu hoá cánh phượng bay qua bạn gắp xui xẻo thả vào địch', k: 'p', suc: 71, to: 'e', chuyen: 1, hoiYS: 49, cd: 2 },
    moitrau_1: { ten: 'Mời Trầu Tươi', g: 'moitrau', t: 'Phượng nhỏ tha miếng trầu tươi bay thẳng tới tay bạn', to: 'a', hoiS: 90, sach: 1, khi: ['ban_vua_hoi', { hoiS: 34, no: 10 }], cd: 2 },
    canhphuong: { ten: 'Cánh Phượng', t: 'Trầu cau xoè thành đôi cánh phượng đỏ ôm trọn cả đội', to: 'A', hoiS: 126, khienS: 34 },
    quetvoi_2: { ten: 'Quệt Vôi Xát Mắt', g: 'quetvoi', t: 'Ngón tay dính vôi dí thẳng vào mắt', k: 'p', suc: 140, to: 'e', hut: 21, khi: ['dich_cay', { suc: 25 }] },
    trau_nhaicot: { ten: 'Nhai Cốt Trầu', g: 'moitrau', t: 'Nhai bỏm bẻm tới phồng hai má rồi nhổ toẹt bãi cốt trầu đỏ to ụp lên đầu', k: 'p', suc: 150, to: 'e', hut: 30, cd: 3 },
    quettrau: { ten: 'Quết Trầu Đỏ', t: 'Cối giã trầu khổng lồ giã ba nhịp, nước đỏ bắn tung về nuôi mình', k: 'p', suc: 344, to: 'e', gay: [['cay', 100, 2, 21]], hut: 30 },
    quetvoi_1: { ten: 'Quệt Vôi Mát Tay', g: 'quetvoi', t: 'Quệt vệt vôi trắng nóng rát lên má địch, tay kia đưa miếng trầu mát cho bạn', k: 'p', suc: 110, to: 'e', hut: 25, hoiYS: 28, khi: ['dich_dinh_xau', { suc: 28 }] },
    caymoi_2: { ten: 'Cay Môi Đỏ Mắt', g: 'caymoi', t: 'Nhai dập miếng trầu cay cho đỏ bừng rồi phả cả luồng hơi đỏ quạch vào mắt', k: 'p', suc: 165, to: 'e', gay: [['cay', 80, 2, 26]], keo: 1, hut: 35, khi: ['dich_dinh_xau', { suc: 42 }], cd: 2 },
  } };

KIT26.loa = { truc: ['phep', 'phep50 toc50', 'phep'], y: ['Cướp nộ của địch, bơm nộ và Lộng gió cho đội mình.', 'Bật Lộng gió và bơm nộ cho đội chạy trước, ai nhanh hơn địch thì đánh đau hơn.', 'Đòn nào cũng cướp nộ, gom đủ thì phát bánh khúc nuôi cả đội.'],
  b: ['aloalo', 'tiendien', 'namgio', 'loa_cuoi'], n1: ['aloalo_1', 'loa_thongbao', 'namgio_1', 'caphuong'], n2: ['aloalo_2', 'tiendien_2', 'loa_raovang', 'banhkhuc'],
  p1: ['Bản Tin Sáng Sớm', 'Cả {ta} tăng 8% Tốc suốt trận. Đồng đội nào của {ta} (gồm cả bản thân) đang có Tốc cao hơn mục tiêu thì gây thêm 10% sát thương lên mục tiêu đó.'],
  kn: {
    aloalo: { ten: 'A Lô A Lô', t: 'Gõ loa thử tiếng, chữ A LÔ bay thẳng vào tai', k: 'p', suc: 78, to: 'e', no: 8 },
    tiendien: { ten: 'Thu Tiền Điện', t: 'Chìa tờ hoá đơn dài ngoằng gọi đúng tên người nợ', to: 'e', cuop: 20, day: 1, cd: 2 },
    namgio: { ten: 'Năm Giờ Sáng', t: 'Nhạc thể dục năm giờ sáng bật to, mặt trời nhảy lên khỏi mái nhà', to: 'A', cho: [['nhanh', 2, 25]], sach: 1, no: 16, cd: 3 },
    loa_cuoi: { ten: 'Phát Thanh Đầu Ngõ', t: 'Chĩa loa hai hướng phát cùng lúc, sóng âm đẩy văng hai kẻ', k: 'p', suc: 105, to: '2', no: 28 },
    aloalo_1: { ten: 'A Lô Rè Điện', g: 'aloalo', t: 'Loa rè chập điện, tiếng A LÔ kéo theo tia giật', k: 'p', suc: 30, to: 'e', no: 10, khi: ['nhanh_hon', { suc: 8 }] },
    loa_thongbao: { ten: 'Thông Báo Khẩn', g: 'tiendien', t: 'Còi hụ đỏ xoay, thông báo khẩn dội từng đợt qua cả phe địch', k: 'p', suc: 21, to: 'E', cd: 2, no: 14 },
    namgio_1: { ten: 'Năm Giờ Kém Năm', g: 'namgio', t: 'Dựng cả phường dậy sớm năm phút, chăn chiếu bay tung', to: 'A', cho: [['nhanh', 3, 30], ['hang', 1, 6]], sach: 1, no: 14, cd: 3 },
    caphuong: { ten: 'Cả Phường Ơi', t: 'Cột loa khắp phường đồng loạt hướng về sân phát hết cỡ', k: 'p', suc: 31, to: 'E', khi: ['nhanh_hon', { suc: 10 }], no: 20 },
    aloalo_2: { ten: 'Rao Khẽ Đầu Hẻm', g: 'aloalo', t: 'Đạp xe chầm chậm, tiếng rao khẽ mà dai', k: 'p', suc: 119, to: 'e', cuop: 12 },
    tiendien_2: { ten: 'Thu Tiền Tận Cửa', g: 'tiendien', t: 'Gõ cửa từng nhà, thu tiền xong cầm luôn món đồ', to: 'e', cuop: 30, cuop_tot: 100, day: 1, cd: 2 },
    loa_raovang: { ten: 'Rao Vang Ngõ Nhỏ', g: 'namgio', t: 'Loa ghi âm đòn của bạn rồi bật lại vang khắp ngõ', k: 'p', suc: 147, to: 'e', chep: 1, cuop: 16, cd: 2 },
    banhkhuc: { ten: 'Bánh Khúc Đây', t: 'Mở nồi bánh khúc nghi ngút, xe đạp chạy một vòng phát tận tay', to: 'A', hoiS: 77, no: 20 },
  } };

KIT26.coc = { truc: ['cong50 mau50', 'cong50 mau50', 'cong'], y: ['Mọc gai cho kẻ địch tự đau, lấy máu mình đổi lấy tiếng trống giáng khắp sân.', 'Liều máu dồn hết vào một kẻ, máu mình càng cạn thì Kiện Trời càng nặng.', 'Gọi mưa làm Ướt cả sân rồi cho sét đánh kẻ đang Ướt.'],
  b: ['luoidai', 'nghienrang', 'trongtroi', 'coc_cuoi'], n1: ['luoidai_1', 'nghienrang_1', 'coc_donkien', 'kientroi'], n2: ['luoidai_2', 'coc_goimay', 'trongtroi_2', 'muatrut'],
  p1: ['Oai Cậu Ông Trời', 'Khi bản thân bị đánh mất máu, sét giật lại kẻ vừa ra đòn bằng 25% số máu vừa mất. Mỗi lần bản thân tự trả máu để dùng kỹ năng, 25% số máu đó giật vào một kẻ địch ngẫu nhiên.'],
  kn: {
    luoidai: { ten: 'Lưỡi Dài', t: 'Phóng chiếc lưỡi dài dính nhớp quất trúng rồi cuộn về', k: 'c', suc: 250, to: 'e' },
    nghienrang: { ten: 'Nghiến Răng', t: 'Phồng má nghiến răng ken két, mụn cóc dựng thành gai', to: 's', khienS: 122, tu: [['gai', 2, 30]], noM: 10, gia: { mau: 8 } },
    trongtroi: { ten: 'Gõ Trống Trời', t: 'Nhảy lên mặt trống trời giậm ba hồi, sấm dội xuống', k: 'c', suc: 176, to: 'E', gia: { mau: 12 } },
    coc_cuoi: { ten: 'Nghiến Răng Kêu Sấm', t: 'Nghiến răng gọi mây giông, vọt lên tận mây phình to gấp đôi rồi giậm xuống, hai cột sét giáng theo', k: 'c', suc: 351, to: '2', tu: [['gai', 2, 30]] },
    nghienrang_1: { ten: 'Nghiến Răng Hầu Toà', g: 'nghienrang', t: 'Đội mũ cánh chuồn ngồi chễm chệ, ai đụng vào là sét đánh', to: 's', tu: [['gai', 2]], noM: 12, bay: { khi: 'bi_danh', giu: 2, lam: { k: 'c', suc: 180, gay: [['te', 32, 1]] }, hut_han: { noM: 10 } }, cd: 3 },
    coc_donkien: { ten: 'Đập Đơn Kiện', g: 'trongtroi', t: 'Vung cuộn đơn kiện to bằng cột đình đập thẳng mặt bị cáo', k: 'c', suc: 371, to: 'e', gia: { mau: 10 } },
    kientroi: { ten: 'Kiện Trời', t: 'Nhảy lên tận cửa trời đánh trống kêu oan, thiên lôi vung búa xuống', k: 'c', suc: 555, to: 'e', them: { mat: 22 }, hen: [1, { suc: 186, gay: [['te', 100, 1]] }] },
    luoidai_2: { ten: 'Lưỡi Dài Liếm Mưa', g: 'luoidai', t: 'Che lá khoai, thè lưỡi hứng mưa rồi quất', k: 'c', suc: 191, to: 'e', gay: [['uot', 70, 2]], khi: ['dich_uot', { noM: 10 }] },
    coc_goimay: { ten: 'Gọi Mây Đen', g: 'nghienrang', t: 'Ngửa cổ gọi, trên đầu mỗi kẻ địch hiện một đám mây đen', k: 'c', suc: 114, to: 'E', gay: [['uot', 100, 2]], hen: [2, { suc: 91, gay: [['te', 30, 1]] }], cd: 3 },
    trongtroi_2: { ten: 'Gõ Trống Cầu Mưa', g: 'trongtroi', t: 'Gõ trống bằng hai tàu lá khoai gọi mây giông kéo kín trời, mưa vừa xuống thì sét giáng cả đám', k: 'c', suc: 196, to: 'E', neu: ['uot', 15], cd: 2 },
    muatrut: { ten: 'Mưa Như Trút', t: 'Gõ trống gọi cả trời mưa đổ xuống, nước dâng ngập tới cổ', k: 'c', suc: 296, to: 'E', gay: [['uot', 100, 3]] },
    luoidai_1: { ten: 'Lưỡi Dài Liều Mạng', g: 'luoidai', t: 'Phóng chiếc lưỡi dài dính nhớp quất trúng rồi giật mạnh về, càng bị dồn càng quất đau', k: 'c', suc: 250, to: 'e', khi: ['minh_duoi_nua', { suc: 70 }] },
  } };

KIT26.heo = { truc: ['cong60 giap40', 'cong60 giap40', 'cong50 mau50'], y: ['Bỏ Xu vào ống cho dày, rồi lăn một vòng xả hết lên cả đám.', 'Ôm càng nhiều Xu càng khó chết, chờ đúng lúc đổ sạch lên cả đám.', 'Quấn băng keo đứng chịu đòn, Xu rơi ra thành nộ cho cả đội.'],
  b: ['uimom', 'boong', 'lanlongloc', 'heo_cuoi'], n1: ['uimom_1', 'boong_1', 'heo_dosach', 'dapheo'], n2: ['uimom_2', 'heo_dankeo', 'lanlongloc_2', 'xuban'],
  p1: ['Ống Tiền Đầy Ắp', 'Cuối lượt của bản thân, nhận thêm 18 nộ. Mỗi dấu Xu đang giữ giảm 6% sát thương bản thân nhận vào, tối đa 30%. Nếu ở đội mình, thắng trận được thêm 25% xu.'],
  kn: {
    uimom: { ten: 'Ủi Mõm', t: 'Cúi mõm ủi tung đất, xu kêu leng keng trong bụng', k: 'c', suc: 185, to: 'e', gay: [['nut', 25, 2, 22]], tich: ['xu', 1] },
    boong: { ten: 'Bỏ Ống', t: 'Bỏ từng đồng xu vào khe lưng, thân heo căng bóng', to: 's', khienS: 168, noM: 18, tich: ['xu', 2], cd: 2 },
    lanlongloc: { ten: 'Lăn Lông Lốc', t: 'Cuộn tròn lăn lông lốc cán qua cả đám, xu văng dọc đường', k: 'c', suc: 211, to: 'E', xa: ['xu', 30], cd: 3 },
    heo_cuoi: { ten: 'Lắc Bụng Rung Xu', t: 'Nhảy lắc bụng rầm rầm, phồng to gấp đôi giữa trời rồi ngồi phịch xuống, xu văng vào hai kẻ gần nhất', k: 'c', suc: 334, to: '2', tich: ['xu', 2] },
    boong_1: { ten: 'Bỏ Ống Vàng', g: 'boong', t: 'Thả thỏi vàng vào lưng, lớp men vàng chạy khắp thân', to: 's', khienS: 126, noM: 20, sach: 1, tich: ['xu', 3], cd: 2 },
    heo_dosach: { ten: 'Đổ Sạch Ống', g: 'lanlongloc', t: 'Dốc ngược thân, dòng xu vàng đổ như thác tràn khắp sân', k: 'c', suc: 272, to: 'E', xa: ['xu', 29], cd: 3 },
    dapheo: { ten: 'Đập Heo', t: 'Chiếc búa gỗ khổng lồ nện xuống, heo vỡ tung cơn bão xu rồi ghép lại', k: 'c', suc: 268, to: 'E', tich: ['xu', 2], noM: 15 },
    uimom_2: { ten: 'Ủi Mõm Hai Nhát', g: 'uimom', t: 'Ủi trái ủi phải, băng keo kêu xoèn xoẹt', k: 'c', suc: 96, to: 'e', lan: 2, tich: ['xu', 1] },
    heo_dankeo: { ten: 'Dán Băng Keo', g: 'boong', t: 'Quấn băng keo kín người, vẫy tay khiêu khích', to: 's', khienS: 262, tu: [['gong', 2]], tich: ['xu', 2], cd: 2 },
    lanlongloc_2: { ten: 'Lăn Rơi Xu', g: 'lanlongloc', t: 'Lăn tới đâu đường keo bung tới đó, xu nảy sang cả đội mình', k: 'c', suc: 97, to: 'E', no: 8, xa: ['xu', 23], cd: 3 },
    xuban: { ten: 'Xu Bắn Tứ Tung', t: 'Băng keo bục ra, từng loạt xu bắn như súng liên thanh', k: 'c', suc: 150, to: 'r5', no: 10 },
    uimom_1: { ten: 'Ủi Mõm Hốt Vàng', g: 'uimom', t: 'Cúi mõm ủi tung đất hốt lên cả vốc xu vàng, xu kêu leng keng trong bụng', k: 'c', suc: 185, to: 'e', gay: [['nut', 25, 2, 22]], tich: ['xu', 2] },
  } };

KIT26.coi = { truc: ['cong60 giap40', 'cong60 giap40', 'giap'], y: ['Bám một kẻ mà nghiền: Nghiến Hạt trước, xay hoặc đè tiếp lên đúng kẻ đó.', 'Nghiền mãi một kẻ không buông, kẻ càng nhiều máu thì Xay Tới Bến càng ngấm.', 'Dồn hết vào Giáp, không hiệu ứng nào làm ngưng tay, vừa giã vừa tự hồi máu.'],
  b: ['nghienhat', 'xayhai', 'dethot', 'coi_cuoi'], n1: ['nghienhat_1', 'xayhai_1', 'dethot_1', 'xaytoiben'], n2: ['nghienhat_2', 'coi_giadeu', 'coi_dapchay', 'giatoi'],
  p1: ['Nghiền Không Buông', 'Bản thân đánh liên tục cùng một mục tiêu, mỗi nhát sau gây thêm 11% sát thương, tối đa 33%. Khi đủ 3 nấc, đòn đánh bỏ qua 20% Giáp của mục tiêu đó. Đổi mục tiêu thì tính lại.'],
  kn: {
    nghienhat: { ten: 'Nghiến Hạt', t: 'Xoay thớt trên một vòng nghiến rào rạo', k: 'c', suc: 285, to: 'e' },
    xayhai: { ten: 'Xay Hai Vòng', t: 'Kẹp mục tiêu giữa hai thớt đá xay đủ hai vòng', k: 'c', suc: 115, to: 'e', lan: 2, sau: ['nghienhat', { suc: 41, cung_dich: 1 }], cd: 2 },
    dethot: { ten: 'Đè Thớt', t: 'Nhấc thớt đá lên cao rồi buông rơi đè bẹp', k: 'c', suc: 247, to: 'e', gay: [['cham', 60, 2, 28]], sau: ['nghienhat', { suc: 57, gay: [['nut', 75, 2, 32]], cung_dich: 1 }], cd: 3 },
    coi_cuoi: { ten: 'Nghiền Chặt Thớt Trên', t: 'Thớt trên phình to dựng đứng như bánh xe, Cối đứng trên đỉnh lăn cán qua mục tiêu rồi cán ngược lại', k: 'c', suc: 460, to: 'e', gay: [['cham', 80, 2, 28]] },
    xayhai_1: { ten: 'Xay Hai Vòng Kỹ', g: 'xayhai', t: 'Xay ngược rồi xay xuôi, bột trắng bám đầy vết thương', k: 'c', suc: 158, to: 'e', lan: 2, sau: ['nghienhat', { suc: 31, keo: 1, cung_dich: 1 }], cd: 2 },
    dethot_1: { ten: 'Đè Thớt Cứng Họng', g: 'dethot', t: 'Ngồi cả cối lên, đè cho không nhúc nhích nổi', k: 'c', suc: 383, to: 'e', gay: [['cham', 60, 2, 28]], sau: ['nghienhat', { suc: 68, khoa: 100, cung_dich: 1 }], cd: 3 },
    xaytoiben: { ten: 'Xay Tới Bến', t: 'Tay quay quay tít thành lốc đá, nghiền bốn vòng không nghỉ', k: 'c', suc: 149, to: 'e', lan: 4, them: { mauD: 3 } },
    nghienhat_2: { ten: 'Giã Nhịp Đơn', g: 'nghienhat', t: 'Chày trái giã một nhịp chắc nịch', k: 'c', suc: 207, to: 'e', gay: [['nut', 30, 2, 28]] },
    coi_giadeu: { ten: 'Giã Đều Tay', g: 'xayhai', t: 'Cối nhảy tới nghiêng miệng xúc gọn địch vào lòng, hai chày thay nhau giã cắc cùm cum rồi trút ra', k: 'c', suc: 238, to: 'e', hoiMS: 42, tu: [['hang', 1, 15]], cd: 2 },
    coi_dapchay: { ten: 'Đập Chày Vang', g: 'dethot', t: 'Hai chày gõ ngang vào nhau rồi gõ thành cối, tiếng vang hoá sóng đất xé nền', k: 'c', suc: 260, to: '2', gay: [['nut', 60, 2, 28]], cd: 3 },
    giatoi: { ten: 'Giã Tới Khuya', t: 'Trăng lên, hai chày khổng lồ giã thình thịch tới khuya', k: 'c', suc: 286, to: 'e', lan: 2, gay: [['nut', 70, 2, 28]], hoiMS: 60 },
    nghienhat_1: { ten: 'Nghiến Hạt Kỹ Càng', g: 'nghienhat', t: 'Xoay thớt trên nghiến rào rạo đi nghiến lại, lớp vỏ cứng mấy cũng rạn', k: 'c', suc: 285, to: 'e', gay: [['nut', 40, 2, 22]] },
  } };

KIT26.mocau = { truc: ['phep', 'phep60 toc40', 'khang'], y: ['Quạt Chậm, ru ngủ, thổi bay khiên và hiệu ứng tốt của địch.', 'Xếp lại hàng chờ: đẩy kẻ địch xuống cuối, kéo bạn mình lên đầu.', 'Dồn hết vào Kháng để khoác áo tơi che bạn, áo càng dày quất càng đau.'],
  b: ['phephay', 'quatnguoc', 'keomo', 'mocau_cuoi'], n1: ['phephay_1', 'mocau_quatbat', 'keomo_1', 'chintrau'], n2: ['mocau_khoactoi', 'quatnguoc_2', 'keomo_2', 'chemua'],
  p1: ['Quạt Đổi Ba Bò', 'Đầu lượt của bản thân, có 30% khả năng được gió thuận: lượt đó sát thương, máu hồi và khiên tăng 25%, đồng thời cả {ta} +6 nộ.'],
  kn: {
    phephay: { ten: 'Phe Phẩy', t: 'Phe phẩy quạt mo ru ngủ', k: 'p', suc: 79, to: 'e', gay: [['ngu', 28, 1]] },
    quatnguoc: { ten: 'Quạt Ngược', t: 'Xúc chiếc quạt mo to từ dưới hất ngược lên, địch bay vọt, lớp áo ngoài bay sạch', k: 'p', suc: 90, to: 'e', pha: 1, tan: 1, gay: [['cham', 100, 2, 30]] },
    keomo: { ten: 'Kéo Mo', t: 'Đặt bạn ngồi lên tàu mo cau rồi kéo vù đi', to: 'a', nhanh: 1 },
    mocau_cuoi: { ten: 'Quạt Mát Bờ Tre', t: 'Quạt cho rặng tre ngả rạp, gió mát cuốn phăng rồi ru ngủ', k: 'p', suc: 169, to: 'e', gay: [['ngu', 70, 1]], tan: 1 },
    phephay_1: { ten: 'Phe Phẩy Gom Gió', g: 'phephay', t: 'Gom gió vào lòng quạt rồi phẩy một luồng gọn', k: 'p', suc: 72, to: 'e', gay: [['cham', 35, 2, 35]], noM: 8 },
    mocau_quatbat: { ten: 'Quạt Bạt Cả Sân', g: 'quatnguoc', t: 'Cầm quạt hai tay quạt rát mặt, hai kẻ lộn nhào về sau', k: 'p', suc: 40, to: '2', day: 1, pha: 1, cd: 3 },
    keomo_1: { ten: 'Kéo Mo Xuống Dốc', g: 'keomo', t: 'Đẩy bạn trượt dốc mo cau băng băng, gió rít hai tai', to: 'a', nhanh: 1, rutB: 1, cd: 2 },
    chintrau: { ten: 'Ba Bò Chín Trâu', t: 'Quạt gọi về đúng ba con bò chín con trâu chạy rầm rập qua sân', k: 'p', suc: 85, to: 'E', day: 1, noM: 20 },
    mocau_khoactoi: { ten: 'Khoác Tơi Đỡ Mưa', g: 'phephay', t: 'Cởi áo tơi khoác lên vai bạn rồi đứng chắn phía trước', to: 'a', khienS: 38, che: 30 },
    quatnguoc_2: { ten: 'Phất Tà Áo Tơi', g: 'quatnguoc', t: 'Xoay người phất tà áo lá quét ngang rồi khép lại che thân', k: 'p', suc: 111, to: 'e', pha: 1, tan: 1, khienS: 23 },
    keomo_2: { ten: 'Dắt Bạn Qua Mưa', g: 'keomo', t: 'Kẹp bạn dưới tà áo chạy băng qua màn mưa', to: 'a', hoiS: 49, khienS: 30, nhanh: 1, cd: 1 },
    chemua: { ten: 'Che Mưa Che Gió', t: 'Áo tơi xoè to bằng mái đình, mưa gió dạt hết ra ngoài', to: 'A', khienS: 122, sach: 1, tu: [['gong', 2]] },
  } };

KIT26.lac = { truc: ['cong60 toc40', 'cong60 toc40', 'cong'], y: ['Gõ trống cho cả đội Hăng rồi dẫn đàn lao vào đánh.', 'Gõ trống bơm nộ, rồi bay theo làm lại y hệt đòn của bạn.', 'Trả máu tự rang mình cho nóng để có Hăng, rồi nổ tung khắp sân.'],
  b: ['modong', 'luonvong', 'trongdong', 'lac_cuoi'], n1: ['modong_1', 'lac_theodan', 'trongdong_1', 'danchim'], n2: ['modong_2', 'luonvong_2', 'lac_rangnong', 'rangno'],
  p1: ['Cánh Chim Dẫn Lối', 'Cả {ta} tăng 10% Công và Phép suốt trận. Đồng đội nào của {ta} (gồm cả bản thân) đang Hăng (tăng sát thương đánh ra) thì tỉ lệ chí mạng tăng thêm 15%.'],
  kn: {
    modong: { ten: 'Mỏ Đồng', t: 'Vọt lên cao rồi khép cánh bổ nhào, mổ chiếc mỏ đồng kêu boong', k: 'c', suc: 60, to: 'e', chi: 15, no: 4 },
    luonvong: { ten: 'Lượn Vòng', t: 'Lượn một vòng rộng quanh sân rồi chém cánh từ phía sau', k: 'c', suc: 80, to: 'e', tu: [['nhanh', 2, 20]], cd: 2 },
    trongdong: { ten: 'Nhịp Trống', t: 'Đậu trên mặt trống đồng giậm nhịp, đàn chim trên hoa văn bay ra che cho cả đội', to: 'A', khienS: 19, cho: [['hang', 2, 30]], cd: 3, no: 10 },
    lac_cuoi: { ten: 'Cất Cánh Đầu Mùa', t: 'Bay vút lên giữa mặt trời rồi dẫn cả đàn bổ nhào chém qua hai kẻ', k: 'c', suc: 120, to: '2', chi: 25, tu: [['nhanh', 2, 20]], no: 12 },
    lac_theodan: { ten: 'Bay Theo Đàn', g: 'luonvong', t: 'Bay nối đuôi, làm lại y hệt đường đánh của bạn phía trước', k: 'c', suc: 64, to: 'e', chep: 1, tu: [['nhanh', 2, 22]], cd: 2 },
    trongdong_1: { ten: 'Nhịp Trống Hội', g: 'trongdong', t: 'Người trên mặt trống bước ra nhảy múa quanh cả đội', to: 'A', khienS: 12, hoiS: 5, cho: [['hang', 2, 38]], no: 14, cd: 3 },
    danchim: { ten: 'Đàn Chim Về', t: 'Cả đàn chim đồng bay ra từ mặt trống, lao xuống theo đội hình mũi tên', k: 'c', suc: 54, to: 'r5', chi: 15 },
    modong_2: { ten: 'Bắn Hạt Lạc', g: 'modong', t: 'Bóp vỏ cho hạt lạc nóng bắn như đạn', k: 'c', suc: 110, to: 'e' },
    luonvong_2: { ten: 'Lăn Chảo Nóng', g: 'luonvong', t: 'Trượt quanh lòng chảo lấy đà rồi văng ra', k: 'c', suc: 119, to: 'e', gay: [['bong', 50, 2, 6]], tu: [['nhanh', 2, 15]], cd: 1 },
    lac_rangnong: { ten: 'Rang Nóng Bật Vỏ', g: 'trongdong', t: 'Tự nhảy vào chảo rang, vỏ nóng nổ lộp bộp ra khắp nơi', k: 'c', suc: 118, to: 'E', tu: [['hang', 2, 40]], gia: { mau: 14 }, cd: 3 },
    rangno: { ten: 'Nổ Lách Tách', t: 'Cả chảo lạc phồng lên rồi nổ tung, hạt bay lách tách kín trời', k: 'c', suc: 124, to: 'r6' },
    modong_1: { ten: 'Mỏ Đồng Theo Đàn', g: 'modong', t: 'Vọt lên cao rồi khép cánh bổ nhào đúng chỗ bạn vừa đánh, mỏ đồng kêu boong', k: 'c', suc: 60, to: 'e', chi: 15, no: 4, khi: ['ban_vua_danh_cung_dich', { suc: 16 }] },
  } };

KIT26.taudien = { truc: ['phep50 giap50', 'phep50 giap50', 'phep'], y: ['Gõ chuông góp nộ chung, rồi tiêu nộ đón bạn lên toa đi trước.', 'Nộ tiêu ra được hoàn lại, nên đón bạn lên toa liên tục mà không cạn.', 'Để dành nộ chung trên 80 rồi cho điện giật cả đám.'],
  b: ['taudien_chuong', 'taudien_xetdien', 'taudien_lenben', 'taudien_cuoi'], n1: ['taudien_chuong_1', 'taudien_noichuyen', 'taudien_lenben_1', 'taudien_chayngang'], n2: ['taudien_chuong_2', 'taudien_xetdien_2', 'taudien_batpha', 'taudien_luongdien'],
  p1: ['Đường Ray Trơn Tru', 'Cả {ta} dùng chung một thanh nộ tối đa 100 (nộ cho cả {ta} chỉ tính một lần). Mỗi lần cả {ta} tiêu nộ từ thanh chung, 20% số nộ đó được hoàn lại ngay.'],
  kn: {
    taudien_chuong: { ten: 'Gõ Chuông Leng Keng', t: 'Giật dây chuông leng keng rồi ủi mũi tàu cho dạt khỏi đường ray', k: 'p', suc: 143, to: 'e', no: 12 },
    taudien_xetdien: { ten: 'Xẹt Dây Điện', t: 'Cần vẹt cọ dây điện toé lửa, tia điện nhảy sang hai kẻ', k: 'p', suc: 149, to: '2', gia: { no: 35 } },
    taudien_lenben: { ten: 'Đón Lên Toa', t: 'Mở cửa toa đón bạn lên rồi phóng đi trước', to: 'a', khienS: 74, cho: [['hang', 3, 35]], nhanh: 1, gia: { no: 25 } },
    taudien_cuoi: { ten: 'Kéo Còi Vào Ga', t: 'Kéo hồi còi dài, đoàn tàu trượt vào ga quét ngang hai kẻ đứng trên ray', k: 'p', suc: 273, to: '2', no: 45 },
    taudien_chuong_1: { ten: 'Chuông Sớm Bờ Hồ', g: 'taudien_chuong', t: 'Chuông ngân trong sương sớm, mũi tàu sắt thúc nhẹ', k: 'p', suc: 84, to: 'e', khienS: 22, no: 12 },
    taudien_noichuyen: { ten: 'Chạy Nối Chuyến', g: 'taudien_xetdien', t: 'Nối thêm toa, chạy lại đúng chuyến bạn vừa đi', k: 'p', suc: 117, to: 'e', chep: 1, gia: { no: 30 } },
    taudien_lenben_1: { ten: 'Đón Lên Toa Giường', g: 'taudien_lenben', t: 'Đón bạn lên toa có nệm êm, bụi đường phủi sạch', to: 'a', khienS: 47, cho: [['hang', 2, 39]], sach: 1, nhanh: 1, gia: { no: 25 } },
    taudien_chayngang: { ten: 'Chạy Qua Phố Cổ', t: 'Đoàn tàu chạy xuyên phố cổ, mái ngói hàng cây lùi vun vút, cả đội bám cửa toa', to: 'A', khienS: 42, cho: [['nhanh', 2, 23], ['hang', 2, 23]], no: 15 },
    taudien_chuong_2: { ten: 'Chuông Tàu Khuya', g: 'taudien_chuong', t: 'Chuông khuya vọng dài, bánh tàu nghiến toé lửa xanh', k: 'p', suc: 116, to: 'e', gay: [['uot', 60, 2]], no: 10 },
    taudien_xetdien_2: { ten: 'Xẹt Dây Tàu Khuya', g: 'taudien_xetdien', t: 'Cần vẹt cọ dây điện toé lửa, tia điện nhảy sang hai kẻ', k: 'p', suc: 154, to: '2', gay: [['te', 15, 1]], gia: { no: 35 } },
    taudien_batpha: { ten: 'Bật Pha Cao Áp', g: 'taudien_lenben', t: 'Bật đèn pha cao áp quét trắng xoá cả sân', k: 'p', suc: 164, to: 'E', pha: 1, gia: { no: 40 } },
    taudien_luongdien: { ten: 'Toàn Tuyến Chập Điện', t: 'Dây điện cả tuyến chập nổ đứt tung, cột điện mất dây giằng đổ sập lên đầu cả đám', k: 'p', suc: 245, to: 'E' },
  } };

KIT26.phongdat = { truc: ['giap50 khang50', 'giap50 khang50', 'giap'], y: ['Cả đội chia nhau mọi đòn đơn, mình lo bọc khiên và mọc gai cho tất cả.', 'Khiên gối lên khiên: đòn chia vào người có khiên thì cả đội lại hồi máu.', 'Nung da thành sành, khoanh tay chờ đòn rồi tung quyền đập vỡ khiên địch.'],
  b: ['phongdat_vovai', 'phongdat_dungtan', 'phongdat_daptay', 'phongdat_cuoi'], n1: ['phongdat_vovai_1', 'phongdat_dungtan_1', 'phongdat_daptay_1', 'phongdat_tuongdat'], n2: ['phongdat_vovai_2', 'phongdat_nungsanh', 'phongdat_thequyen', 'phongdat_quyenphap'],
  p1: ['Đất Dẻo Nương Nhau', 'Đòn đơn của {dich} trúng bất kỳ đồng đội nào của {ta} được chia đều sát thương cho toàn bộ thành viên còn đứng bên {ta}. Mỗi lượt lần đầu phần chia đó trúng đồng đội đang có khiên, cả {ta} hồi 1% máu tối đa.'],
  kn: {
    phongdat_vovai: { ten: 'Vỗ Vai Đỡ Đòn', t: 'Vỗ vai bồm bộp bằng bàn tay đất nung còn nóng hơi lò rồi đẩy lùi', k: 'c', suc: 140, to: 'e', khienS: 24 },
    phongdat_dungtan: { ten: 'Đứng Tấn Vững', t: 'Xuống tấn, đất dưới chân cả đội nhô lên thành bệ', to: 'A', khienS: 41, cd: 3 },
    phongdat_daptay: { ten: 'Đắp Thêm Đất', t: 'Vốc đất dẻo đắp vá khắp người bạn bè, gai đất nhú lên', to: 'A', hoiS: 42, cho: [['gai', 2, 30]], cd: 4 },
    phongdat_cuoi: { ten: 'Chụm Vai Giữ Thế', t: 'Kéo cả đội chụm vai thành vòng tròn đất nung', to: 'A', khienS: 83, cho: [['gai', 2, 30]], rutB: 1 },
    phongdat_dungtan_1: { ten: 'Đứng Tấn Làng Hồ', g: 'phongdat_dungtan', t: 'Đánh trống con, đứng tấn theo nhịp trống tranh làng Hồ', to: 'A', khienS: 22, no: 4, cd: 3 },
    phongdat_daptay_1: { ten: 'Đắp Đất Tô Màu', g: 'phongdat_daptay', t: 'Vừa đắp vừa quệt màu điệp vàng lên vết nứt', to: 'A', hoiS: 21, cho: [['gai', 2, 38]], sach: 1, cd: 4 },
    phongdat_tuongdat: { ten: 'Bức Tường Phỗng Đất', t: 'Hàng chục phỗng đất nhỏ chồng lên nhau thành bức tường cười', to: 'A', hoiS: 15, khienS: 37, sach: 1 },
    phongdat_vovai_2: { ten: 'Chưởng Sành', g: 'phongdat_vovai', t: 'Xoè bàn tay sành đẩy một chưởng khô khốc', k: 'c', suc: 139, to: 'e', khienS: 26, tu: [['gai', 1, 20]] },
    phongdat_nungsanh: { ten: 'Nung Sành Phản Quyền', g: 'phongdat_dungtan', t: 'Lửa lò bọc quanh người, da hoá sành đỏ au, khoanh tay chờ đòn', to: 's', khienS: 84, tu: [['gai', 2, 24], ['gong', 1]], noM: 12, cd: 3 },
    phongdat_thequyen: { ten: 'Thế Quyền Đập Sành', g: 'phongdat_daptay', t: 'Vặn mình móc ngược hất địch lên trời rồi giáng nắm đấm dộng xuống, mảnh sành bay tung toé', k: 'c', suc: 237, to: 'e', pha: 1, gay: [['nut', 75, 2, 24]], cd: 2 },
    phongdat_quyenphap: { ten: 'Quyền Đất Nung', t: 'Nắm đấm phình to như quả núi đất nung, giáng từ trên trời', k: 'c', suc: 292, to: 'e', khienS: 68, gay: [['nut', 85, 2, 24]] },
    phongdat_vovai_1: { ten: 'Vỗ Vai Chia Hơi Ấm', g: 'phongdat_vovai', t: 'Vỗ vai bồm bộp bằng bàn tay đất nung rồi đẩy lùi, hơi lò còn nóng truyền sang cho bạn', k: 'c', suc: 140, to: 'e', khienS: 24, hoiYS: 9 },
  } };

KIT26.roinuoc = { truc: ['phep60 khang40', 'phep60 khang40', 'phep'], y: ['Giăng dây rình chiêu cuối, trêu cho kẻ địch lỡ lượt.', 'Giăng dây liên tục và móc túi, kẻ địch không lúc nào đủ nộ.', 'Làm Ướt cả sân rồi phun nước liên tục, lặn để Né khi bị nhắm.'],
  b: ['roinuoc_quatnuoc', 'roinuoc_giatday', 'roinuoc_teucuoi', 'roinuoc_cuoi'], n1: ['roinuoc_quatnuoc_1', 'roinuoc_giatday_1', 'roinuoc_teucuoi_1', 'roinuoc_haoman'], n2: ['roinuoc_quatnuoc_2', 'roinuoc_giatday_2', 'roinuoc_vayduoi', 'roinuoc_rongphun'],
  p1: ['Dây Ngầm Bắt Nhịp', 'Đòn đơn của {dich} có 25% khả năng bị giật dây chệch trúng sang một kẻ khác bên {dich}, tối đa 1 lần sau mỗi lượt của bản thân. Mỗi lần giật dây hoặc bẫy của bản thân nổ, bản thân cướp 15 nộ của kẻ ra đòn.'],
  kn: {
    roinuoc_quatnuoc: { ten: 'Quạt Nước', t: 'Khoát tay gỗ quạt làn nước ao', k: 'p', suc: 90, to: 'e', cuop: 10 },
    roinuoc_giatday: { ten: 'Giăng Dây Ngầm', t: 'Lặn xuống giăng sợi dây trong suốt dưới mặt nước', to: 's', khienS: 40, bay: { khi: 'dich_cuoi', giu: 2, lam: { cuop: 35, chan_cuoi: 1 }, hut_han: { noM: 15 } }, cd: 4 },
    roinuoc_teucuoi: { ten: 'Chú Tễu Trêu', t: 'Chú Tễu trồi lên lè lưỡi trêu cho tức điên', k: 'p', suc: 59, to: 'e', gay: [['cay', 50, 2, 32]], day: 1, cd: 3 },
    roinuoc_cuoi: { ten: 'Kéo Sào Sân Ao', t: 'Cây sào dưới nước nhấc bổng kẻ địch lên xoay rồi thả', k: 'p', suc: 133, to: 'e', day: 1, cuop: 25 },
    roinuoc_giatday_1: { ten: 'Giăng Dây Liên Hoàn', g: 'roinuoc_giatday', t: 'Giăng liền mấy sợi dây chéo nhau như mạng nhện', to: 's', khienS: 34, noM: 8, bay: { khi: 'dich_cuoi', giu: 2, lam: { cuop: 35, chan_cuoi: 1 }, hut_han: { noM: 20 } }, cd: 2 },
    roinuoc_teucuoi_1: { ten: 'Chú Tễu Móc Túi', g: 'roinuoc_teucuoi', t: 'Chú Tễu vừa hát trêu vừa thò tay móc túi', k: 'p', suc: 41, to: 'e', gay: [['cay', 50, 2, 28]], day: 1, cuop: 20, cd: 3 },
    roinuoc_haoman: { ten: 'Hạ Màn Thuỷ Đình', t: 'Mành tre thuỷ đình sập xuống nhốt kẻ địch, trống chiêng dồn dập', k: 'p', suc: 96, to: 'e', cuop: 30, gay: [['nghen', 100, 2]] },
    roinuoc_quatnuoc_2: { ten: 'Rồng Con Phì Nước', g: 'roinuoc_quatnuoc', t: 'Rồng con ngóc đầu phì tia nước, bọt văng sang bên cạnh', k: 'p', suc: 97, to: 'e', gay: [['uot', 60, 2]], lan_xau: 1 },
    roinuoc_giatday_2: { ten: 'Lặn Giăng Dây', g: 'roinuoc_giatday', t: 'Rồng lặn mất tăm, chỉ còn sợi dây rung trên mặt nước', to: 's', tu: [['ne', 2]], bay: { khi: 'dich_cuoi', giu: 2, lam: { cuop: 30, chan_cuoi: 1 }, hut_han: { noM: 15 } }, cd: 4 },
    roinuoc_vayduoi: { ten: 'Vẩy Đuôi Rồng', g: 'roinuoc_teucuoi', t: 'Đuôi rồng quẫy tung mặt ao, hất rong rêu sang hai kẻ', k: 'p', suc: 117, to: '2', gay: [['uot', 80, 2]], cd: 2 },
    roinuoc_rongphun: { ten: 'Rồng Phun Nước', t: 'Rồng sơn son vọt khỏi mặt ao uốn ba khúc, phun cột nước quét sạch sân', k: 'p', suc: 189, to: 'E', gay: [['uot', 100, 3]] },
    roinuoc_quatnuoc_1: { ten: 'Quạt Nước Móc Lộc', g: 'roinuoc_quatnuoc', t: 'Khoát tay gỗ quạt làn nước ao ướt sũng, tay kia nhanh nhẹn móc túi', k: 'p', suc: 90, to: 'e', cuop: 14, gay: [['uot', 60, 2]] },
  } };

KIT26.sieuthuoc = { truc: ['phep60 khang40', 'phep60 khang40', 'phep'], y: ['Hồi máu cho bạn thật đầy, phần hồi dư hoá thành Độc đổ lên địch.', 'Sắc thuốc thật đặc: hồi dư bao nhiêu thì bạn được thêm khiên, địch thêm Độc.', 'Chồng Độc lan khắp phe địch rồi ép nổ một lần.'],
  b: ['sieuthuoc_rotnuoc', 'sieuthuoc_hamthuoc', 'sieuthuoc_xonghoi', 'sieuthuoc_cuoi'], n1: ['sieuthuoc_rotnuoc_1', 'sieuthuoc_hamthuoc_1', 'sieuthuoc_xonghoi_1', 'sieuthuoc_sacba'], n2: ['sieuthuoc_rotnuoc_2', 'sieuthuoc_tanba', 'sieuthuoc_epno', 'sieuthuoc_doba'],
  p1: ['Bổ Thang Tích Vị', 'Phần hồi máu vượt quá máu tối đa từ kỹ năng của bản thân hoá thành 1 lớp Độc 2 lượt lên một kẻ địch ngẫu nhiên (mất 4% máu cuối lượt, tối đa 1 lớp mỗi lượt), đồng thời đồng đội vừa hồi dư nhận khiên bằng nửa phần dư đó.'],
  kn: {
    sieuthuoc_rotnuoc: { ten: 'Rót Chén Đắng', t: 'Nghiêng vòi rót chén thuốc đắng ép uống', k: 'p', suc: 140, to: 'e', gay: [['doc', 40, 2]], khi: ['dich_dinh_xau', { gay: [['doc', 100, 2]] }] },
    sieuthuoc_hamthuoc: { ten: 'Hầm Thêm Lửa', t: 'Quạt lửa cho siêu sôi rồi rót bát thuốc nóng mời bạn', to: 'a', hoiS: 120, sach: 1, khi: ['ban_vua_hoi', { hoiS: 66 }], cd: 2 },
    sieuthuoc_xonghoi: { ten: 'Xông Hơi Thảo Mộc', t: 'Mở nắp siêu cho hơi lá xông quấn quanh cả đội', to: 'A', hoiS: 84, cho: [['hoi', 2, 8]], cd: 3 },
    sieuthuoc_cuoi: { ten: 'Nước Thuốc Đầu Nồi', t: 'Hắt cả nồi nước đầu đặc quánh, phần thơm nhất bay về phía bạn', k: 'p', suc: 221, to: 'e', gay: [['doc', 100, 3]], hoiYS: 181 },
    sieuthuoc_hamthuoc_1: { ten: 'Hầm Thuốc Bắc', g: 'sieuthuoc_hamthuoc', t: 'Bốc mười vị thuốc thả vào siêu, hầm đặc rồi mời bạn', to: 'a', hoiS: 141, sach: 1, cd: 2 },
    sieuthuoc_xonghoi_1: { ten: 'Xông Hơi Gừng Sả', g: 'sieuthuoc_xonghoi', t: 'Trùm chăn xông gừng sả, mồ hôi bay hết mệt', to: 'A', hoiS: 75, cho: [['hoi', 2, 6]], sach: 1, cd: 3 },
    sieuthuoc_sacba: { ten: 'Sắc Ba Bát Còn Một', t: 'Ba bát nước xoáy cạn thành một giọt vàng óng, giọt vỡ ra thành mưa thuốc', to: 'A', hoiS: 198, cho: [['hoi', 2, 6]], sach: 1 },
    sieuthuoc_rotnuoc_2: { ten: 'Rót Bã Đắng', g: 'sieuthuoc_rotnuoc', t: 'Dốc cặn thuốc đen sệt, cặn bò lan sang bên cạnh', k: 'p', suc: 186, to: 'e', gay: [['doc', 60, 2]], lan_xau: 1 },
    sieuthuoc_tanba: { ten: 'Tán Bã Đắng', g: 'sieuthuoc_hamthuoc', t: 'Lăn thuyền tán nghiền bã thành bụi xanh thổi phủ kín cả đám', k: 'p', suc: 147, to: 'E', gay: [['doc', 75, 2]], cd: 3 },
    sieuthuoc_epno: { ten: 'Ép Nổ Độc Dược', g: 'sieuthuoc_xonghoi', t: 'Bịt vòi cho siêu rung bần bật rồi nổ tung ngay cạnh', k: 'p', suc: 266, to: 'e', no_xau: 35, cd: 2 },
    sieuthuoc_doba: { ten: 'Đổ Bã Thuốc', t: 'Lật úp siêu khổng lồ, lũ bã thuốc xanh đen tràn ngập sân địch', k: 'p', suc: 272, to: 'E', xkhien: 1, gay: [['doc', 100, 3]], keo: 1 },
    sieuthuoc_rotnuoc_1: { ten: 'Rót Chén Thuốc Đặc', g: 'sieuthuoc_rotnuoc', t: 'Nghiêng vòi rót chén thuốc đặc quánh ép địch uống, phần nước nhất để dành cho bạn', k: 'p', suc: 140, to: 'e', gay: [['doc', 40, 2]], hoiYS: 30, khi: ['dich_dinh_xau', { gay: [['doc', 100, 2]] }] },
  } };

KIT26.kemdao = { truc: ['phep', 'phep', 'phep70 toc30'], y: ['Giữ kẻ địch Chậm để lượt chờ của chúng không nhích được lượt nào.', 'Kẻ đang Chậm bị đẩy lượt, cướp nộ và đứng chờ mãi.', 'Ướp lạnh kẻ địch cho rét ngấm dần rồi đập kẻ đang Chậm.'],
  b: ['kemdao_bopken', 'kemdao_phahoi', 'kemdao_giolanh', 'kemdao_cuoi'], n1: ['kemdao_bopken_1', 'kemdao_phahoi_1', 'kemdao_rungchuong', 'kemdao_dongthung'], n2: ['kemdao_bopken_2', 'kemdao_uopmuoi', 'kemdao_giolanh_2', 'kemdao_kemong'],
  p1: ['Kẻng Kem Chiều Muộn', 'Khi bản thân còn đứng trên sân, kẻ địch đang Chậm (giảm Tốc) không được giảm lượt chờ và không nạp lại suất dùng. Mỗi lượt lần đầu bản thân đánh trúng kẻ địch đang Chậm thì nhận 10 nộ.'],
  kn: {
    kemdao_bopken: { ten: 'Bóp Kèn Te Te', t: 'Bóp kèn te te sát tai cho giật bắn mình', k: 'p', suc: 100, to: 'e', khoa: 25, gay: [['cham', 25, 1, 40]] },
    kemdao_phahoi: { ten: 'Mở Nắp Hơi Đá', t: 'Mở nắp thùng cho hơi đá trắng tràn ra bó chân', k: 'p', suc: 88, to: 'e', gay: [['cham', 100, 2, 35]], cd: 2 },
    kemdao_giolanh: { ten: 'Gió Kem Lùa Ngõ', t: 'Đạp xe vù qua ngõ kéo theo luồng gió kem', k: 'p', suc: 59, to: 'E', gay: [['cham', 80, 2, 35]], cd: 3 },
    kemdao_cuoi: { ten: 'Rắc Đá Lạnh Ngõ', t: 'Xúc từng xẻng đá vụn hất rào rào vào hai kẻ', k: 'p', suc: 127, to: '2', gay: [['cham', 100, 2, 35], ['te', 20, 1]] },
    kemdao_phahoi_1: { ten: 'Mở Nắp Đẩy Xe', g: 'kemdao_phahoi', t: 'Bật nắp cho hơi đá rồi đẩy cả thùng xe trượt tới', k: 'p', suc: 52, to: 'e', gay: [['cham', 100, 2, 37]], day: 1, cd: 2 },
    kemdao_rungchuong: { ten: 'Rung Chuông Đóng Băng', g: 'kemdao_giolanh', t: 'Rung chuông kem, hai cột băng mọc lên giam chân hai đứa mê kem', k: 'p', suc: 48, to: '2', gay: [['cham', 80, 2, 37]], cuop: 10, cd: 3 },
    kemdao_dongthung: { ten: 'Đổ Thùng Đá Bào', t: 'Cả xe đá bào đổ ập như tuyết lở, xi rô đỏ chảy dài', k: 'p', suc: 74, to: 'E', gay: [['cham', 100, 2, 37]], cuop: 10 },
    kemdao_bopken_2: { ten: 'Bóp Kèn Buốt Óc', g: 'kemdao_bopken', t: 'Tiếng kèn đóng thành vòng băng chụp lên trán', k: 'p', suc: 101, to: 'e', gay: [['cham', 40, 2, 37]], neu: ['cham', 35] },
    kemdao_uopmuoi: { ten: 'Ướp Muối Rét Sâu', g: 'kemdao_phahoi', t: 'Vùi kẻ địch trong đống đá muối, chờ lạnh ngấm tới xương', k: 'p', suc: 82, to: 'e', hen: [2, { suc: 82, gay: [['cham', 100, 2, 37]] }], cd: 2 },
    kemdao_giolanh_2: { ten: 'Gió Muối Lùa Ngõ', g: 'kemdao_giolanh', t: 'Quạt tung bụi đá muối lùa dọc ngõ', k: 'p', suc: 45, to: 'E', gay: [['cham', 70, 2, 37]], neu: ['cham', 20], cd: 2 },
    kemdao_kemong: { ten: 'Kem Ống Đập Đá', t: 'Cột kem ống cao như cột điện dựng đứng rồi đổ sập, vỡ vụn', k: 'p', suc: 286, to: 'e', gay: [['cham', 100, 2, 37]], neu: ['cham', 30] },
    kemdao_bopken_1: { ten: 'Bóp Kèn Lạnh Gáy', g: 'kemdao_bopken', t: 'Bóp kèn te te sát tai, hơi lạnh trong thùng kem phả theo làm rụt cả cổ', k: 'p', suc: 100, to: 'e', khoa: 25, gay: [['cham', 45, 2, 40]], khi: ['dich_cham', { suc: 18 }] },
  } };

KIT26.matna = { dg: ['Mặt Cười', 'Mặt Dữ'], truc: ['phep', 'phep60 khang40', 'phep'], y: ['Mặt Cười bơm Hăng và nộ cho cả đội, Mặt Dữ giữ chân địch.', 'Mở hội cho cả đội: Hăng, Lộng gió và nộ, mặt dữ chỉ để cướp lộc.', 'Đổi mặt ngay giữa đòn đánh, canh lúc trời tối mà dồn sức.'],
  b: ['matna_cuoimim', 'matna_latmat', 'matna_muadem', 'matna_cuoi'], n1: ['matna_cuoimim_1', 'matna_latmat_1', 'matna_muadem_1', 'matna_hoadia'], n2: ['matna_cuoimim_2', 'matna_doivai', 'matna_haman', 'matna_tuongco'],
  p1: ['Rước Đèn Phá Cỗ', 'Cứ mỗi 2 lượt của bản thân, trời đổ tối cho đến lượt kế tiếp của mình, giúp lượt của cả {ta} tới nhanh hơn 15%. Lúc trời vừa tối, cả {ta} nhận 5 nộ và hồi 3% máu tối đa.'],
  kn: {
    matna_cuoimim: { ten: 'Cười Mỉm', t: ['Nghiêng đầu cười mỉm làm địch bối rối', 'Quay ngoắt mặt dữ ra hù một tiếng'], k: 'p', suc: 130, to: 'e', no: 6, dang2: { k: 'p', suc: 140, to: 'e', gay: [['cay', 35, 2, 20]] } },
    matna_latmat: { ten: 'Lật Mặt', t: ['Lật tay một cái, mặt cười hoá mặt dữ', 'Lật mặt lại, nụ cười hiện ra'], to: 's', dang: 1, tu: [['hang', 2, 20]], noM: 10, cd: 1, dang2: { to: 's', dang: 1, tu: [['ne', 1]], no: 10, cd: 1 } },
    matna_muadem: { ten: 'Múa Đêm Rằm', t: ['Múa quanh vòng đèn ông sao, cả đội vỗ tay theo', 'Múa giật cục dưới trăng, bóng đen vươn dài trùm kín cả đám'], to: 'A', cho: [['hang', 2, 30]], no: 12, cd: 3, dang2: { k: 'p', suc: 95, to: 'E', gay: [['nghen', 45, 2]], cd: 3 } },
    matna_cuoi: { ten: 'Trống Chèo Mở Màn', t: 'Trống chèo nổi lên, hai mặt nạ khổng lồ từ màn nhung lao ra', k: 'p', suc: 158, to: '2', gay: [['nghen', 70, 2]], no: 25 },
    matna_cuoimim_1: { ten: 'Cười Ông Địa', g: 'matna_cuoimim', t: ['Phe phẩy quạt mo cười hề hề, lộc rơi về phía bạn', 'Cười lớn một tiếng rồi giật luôn bao lì xì'], k: 'p', suc: 53, to: 'e', no: 9, dang2: { k: 'p', suc: 63, to: 'e', cuop_tot: 50 } },
    matna_muadem_1: { ten: 'Múa Lân Đêm Rằm', g: 'matna_muadem', t: ['Dẫn đoàn lân múa vòng quanh, pháo giấy rơi lên vai cả đội', 'Đầu lân chồm tới hất cả đám ngã dúi'], to: 'A', khienS: 20, cho: [['hang', 2, 32]], no: 12, cd: 3, dang2: { k: 'p', suc: 60, to: 'E', day: 1, cd: 3 } },
    matna_hoadia: { ten: 'Ông Địa Mở Hội', t: 'Ông Địa vỗ bụng mở hội, đèn lồng hoa giấy và lân rồng kéo qua cả sân', to: 'A', hoiS: 26, cho: [['hang', 2, 37], ['nhanh', 2, 27]], no: 15 },
    matna_doivai: { ten: 'Đổi Vai Tốc Biến', g: 'matna_latmat', t: ['Xoay áo choàng, mặt dữ hiện ra ngay trước mũi địch', 'Chém tay áo rộng rồi lùi về nụ cười'], k: 'p', suc: 160, to: 'e', dang: 1, noM: 8, cd: 1, dang2: { k: 'p', suc: 176, to: 'e', dang: 1, khoa: 50, cd: 1 } },
    matna_haman: { ten: 'Hạ Màn Đêm Tối', g: 'matna_muadem', t: ['Kéo màn nhung đen phủ lên đầu, bên trong có đôi mắt mở dần', 'Xé toạc tấm màn, mặt dữ lao ra cắn nuốt bóng tối'], k: 'p', suc: 155, to: 'e', hen: [2, { suc: 171, gay: [['ngu', 40, 1]] }], cd: 2, dang2: { k: 'p', suc: 283, to: 'e', no_xau: 35, cd: 2 } },
    matna_tuongco: { ten: 'Trợn Mắt Tuồng Cổ', t: 'Mặt nạ tuồng phóng to kín trời, lông mày dựng ngược, trợn mắt quát', k: 'p', suc: 432, to: 'e', xkhien: 1, khoa: 100, gay: [['nghen', 100, 1]] },
    matna_latmat_1: { ten: 'Lật Mặt Rước Lộc', g: 'matna_latmat', t: ['Lật tay một cái, mặt cười hoá mặt dữ, tay phất lộc cho cả đội', 'Lật mặt lại, nụ cười hiện ra, lộc rơi lả tả'], to: 's', dang: 1, tu: [['hang', 2, 20]], noM: 10, no: 5, cd: 1, dang2: { to: 's', dang: 1, tu: [['ne', 1]], no: 14, cd: 1 } },
    matna_cuoimim_2: { ten: 'Cười Nửa Miệng', g: 'matna_cuoimim', t: ['Nghiêng đầu nhếch mép cười làm địch lạnh gáy', 'Quay ngoắt mặt dữ ra hù một tiếng giữa bóng tối'], k: 'p', suc: 130, to: 'e', no: 6, khi: ['dich_dinh_xau', { suc: 24 }], dang2: { k: 'p', suc: 140, to: 'e', gay: [['cay', 55, 2, 26]] } },
  } };

KIT26.gieng = { truc: ['mau'], y: ['Múc nước vá máu cho bạn liên tục, lòng giếng càng sâu hồi càng nhiều.'],
  b: ['thagau', 'gautrong', 'tiengvong', 'vottrang'],
  kn: {
    thagau: { ten: 'Thả Gàu', t: 'Thả gàu gỗ tòm xuống rồi kéo lên hất cả gàu nước', k: 'p', suc: 178, to: 'e', gay: [['uot', 45, 2]], no: 5 },
    gautrong: { ten: 'Gàu Nước Trong', t: 'Múc gàu nước trong vắt dội mát cho bạn', to: 'a', hoiS: 303, sach: 1, cd: 1 },
    tiengvong: { ten: 'Tiếng Vọng', t: 'Gọi xuống lòng giếng, tiếng vọng lên thành vòng nước xanh ôm cả đội', to: 'A', cho: [['hoi', 2, 8]], no: 10, rutB: 1, cd: 3 },
    vottrang: { ten: 'Vớt Trăng', t: 'Thả lưới vớt cả vầng trăng dưới đáy giếng, ánh trăng đổ tràn lên đội', to: 'A', hoiS: 356, khienS: 95, rutB: 1 },
  } };

KIT26.phich = { truc: ['phep'], y: ['Giữ cả đám Bỏng thật lâu, cuối lượt nào cũng mất nhiều máu.'],
  b: ['batnut', 'rotnuoc', 'giunhiet', 'soiuc'],
  kn: {
    batnut: { ten: 'Bật Nút', t: 'Nút bần bật bốp, tia nước nóng bắn vọt', k: 'p', suc: 158, to: 'e', gay: [['bong', 35, 2, 7]], neu: ['bong', 20] },
    rotnuoc: { ten: 'Rót Nước Sôi', t: 'Nghiêng phích rót dòng nước sôi kéo dài', k: 'p', suc: 138, to: 'e', gay: [['bong', 100, 3, 7]], suat: { co: 3, nap: 4 } },
    giunhiet: { ten: 'Giữ Nhiệt', t: 'Áp thân phích vào nhau, lớp bạc trong ruột toả hơi ấm', to: 's', khienS: 34, cd: 3, tu: [['hoi', 2, 6]], noM: 20 },
    soiuc: { ten: 'Sôi Ùng Ục', t: 'Phích rung lên bần bật rồi phun cột nước sôi cao tận nóc nhà', k: 'p', suc: 258, to: 'E', gay: [['bong', 75, 2, 7]], keo: 1 },
  } };

KIT26.rom = { truc: ['cong50 mau50'], y: ['Trùm rơm Chắn đòn cho đội, khiên dày lên liên tục, làm Cay mắt kẻ đánh mình.'],
  b: ['rutrom', 'ramrom', 'trumrom', 'ngarom'],
  kn: {
    rutrom: { ten: 'Rút Rơm', t: 'Rút nắm rơm trên người quệt ngang mắt', k: 'c', suc: 166, to: 'e', gay: [['cay', 45, 1, 30]], noM: 5 },
    ramrom: { ten: 'Rơm Rặm', t: 'Bó rơm thành chổi to vụt từ trên đầu xuống như đập lúa, rát cả người', k: 'c', suc: 254, to: 'e', gay: [['cay', 100, 2, 30]], cd: 3 },
    trumrom: { ten: 'Trùm Rơm', t: 'Xù rơm trùm kín từ đầu tới chân, chỉ hở cái nồi thủng', to: 's', khienS: 316, tu: [['gong', 2]], noM: 15, cd: 3 },
    ngarom: { ten: 'Đổ Cả Cây Rơm', t: 'Cây rơm nghiêng dần rồi đổ rầm, rơm vàng ấm áp phủ kín cả đám', k: 'c', suc: 216, to: 'E', gay: [['ngu', 25, 1]], tu: [['gong', 2]] },
  } };

KIT26.voi = { truc: ['phep50 giap50'], y: ['Gõ Nắp và Mím Miệng để tích Vôi, rồi hất Vôi Ăn Da xả hết vào một kẻ.'],
  b: ['gonap', 'voianda', 'mimmieng', 'dovoi'],
  kn: {
    gonap: { ten: 'Gõ Nắp', t: 'Cầm que vôi gõ nắp bình cốp cốp, bụi vôi bay', k: 'p', suc: 263, to: 'e', gay: [['nut', 30, 2, 38]], tich: ['voi', 1] },
    voianda: { ten: 'Vôi Ăn Da', t: 'Hất cục vôi sống sủi bọt ăn mòn lớp giáp', k: 'p', suc: 300, to: 'e', gay: [['nut', 100, 1, 38]], xa: ['voi', 29], xa_luot: ['nut', 1], cd: 2 },
    mimmieng: { ten: 'Mím Miệng', t: 'Mím chặt miệng bình, lớp vôi khô đóng dày quanh người', to: 's', khienS: 205, tich: ['voi', 2], bay: { khi: 'bi_danh', giu: 2, lam: { k: 'p', suc: 159, gay: [['cay', 100, 1, 20]] }, hut_han: { noM: 15 } }, cd: 3 },
    dovoi: { ten: 'Đổ Vôi', t: 'Miệng bình há to, thác vôi trắng đổ xuống đông cứng cả sân', k: 'p', suc: 420, to: 'E', gay: [['nut', 60, 2, 38]] },
  } };

KIT26.tivi = { truc: ['phep'], y: ['Bật nét cho mình đi nhanh, rồi làm kẻ địch Tê và Ngủ gật, lỡ lượt nào mất máu lượt đó.'],
  b: ['votivi', 'nhieuhat', 'anten', 'dutsong'],
  kn: {
    votivi: { ten: 'Vỗ Một Cái', t: 'Tự vỗ bộp vào nóc, hình giật nảy bật ra ngoài màn', k: 'p', suc: 140, to: 'e', gay: [['ngu', 22, 1], ['nghen', 50, 1]], khi: ['dich_dinh_xau', { suc: 45 }] },
    nhieuhat: { ten: 'Nhiễu Hạt', t: 'Màn hình đầy hạt trắng, cả bầy hạt nhiễu bâu lấy', k: 'p', suc: 127, to: 'e', gay: [['te', 32, 1], ['cay', 60, 2, 25]] },
    anten: { ten: 'Xoay Ăng Ten', t: 'Xoay hai râu ăng ten bắt đúng kênh, hình nét căng, thân máy rung lên', to: 's', khienS: 24, cd: 2, tu: [['nhanh', 2, 25]], noM: 15 },
    dutsong: { ten: 'Đứt Sóng', t: 'Bảy sọc màu hiện lên, tiếng tít kéo dài rồi cả thế giới tắt phụt', k: 'p', suc: 306, to: 'e', gay: [['te', 90, 1]], tan: 1 },
  } };

KIT26.phoi = { truc: ['cong50 toc50'], y: ['Đi trước cả trận, quất nhiều nhát dễ chí mạng rồi bay lên Né.'],
  b: ['kepphoi', 'tayao', 'giatkep', 'bayday'],
  kn: {
    kepphoi: { ten: 'Kẹp Phơi', t: 'Bật kẹp gỗ kẹp chặt vào mũi', k: 'c', suc: 71, to: 'e', chi: 20 },
    tayao: { ten: 'Tay Áo Quất', t: 'Gió thổi phồng hai ống tay áo thành nắm đấm quất trái quất phải', k: 'c', suc: 64, to: 'e', lan: 2, chi: 15, suat: { co: 2, nap: 4 } },
    giatkep: { ten: 'Gió Giật Kẹp', t: 'Gió giật cả dây bay lên cao, áo quần phất phới che mắt', to: 's', khienS: 37, tu: [['ne', 2]], noM: 15, cd: 3 },
    bayday: { ten: 'Bay Cả Dây', t: 'Dây phơi đứt tung thành roi dài, áo sơ mi váy hoa bay quật khắp sân', k: 'c', suc: 96, to: 'r4', chi: 15 },
  } };

/* ---- đổi tỉ lệ góp ra hệ số ---- Mỗi chỉ số đem chia cho giá trị gốc của nó ở dạng dùng chiêu rồi nhân với chỉ số đánh chính, nên kiểu góp nào thì ở cấp 14 sức gộp cũng ngang chỉ số đánh chính của con đó.
   Tốc lớn chậm hơn các chỉ số khác nên bù 1.17. mat (máu đã mất) tính như còn nửa máu, khien tính như đang có 25% máu */
function theoTu(th, st) {
  const A = Math.max(st[1], st[2]), V = { cong: st[1], phep: st[2], giap: st[3], khang: st[4], toc: st[5] / 1.17, mau: st[0], mat: st[0] * 0.5, khien: st[0] * 0.25 }, o = {};
  if (!/\d/.test(th)) th += '100';
  for (const m of th.match(/[a-z]+\d+/g)) { const [, c, p] = /([a-z]+)(\d+)/.exec(m), w = +p / 100 * A / V[c]; o[c] = Math.round(w * (w < 0.5 ? 1000 : 100)) / (w < 0.5 ? 1000 : 100); }
  return o;
}
const DANG_TEN = {};
// Hệ của từng chiêu (v2.6): một con được có chiêu thuộc nhiều hệ, chọn theo thứ mà chiêu tả. Chiêu không ghi ở đây mang hệ gốc của con đó.
// Luật: dạng nào cũng còn ít nhất một chiêu hệ gốc, và không để mọi đòn đánh cùng một hệ dễ bị vô hiệu (test/hechieu.cjs soát)
const HE_CHIEU = {
  vo: 'cualo_donthan nhaytrieu_2 nghe_cuoi hucnhe hucnhe_2 trauve huccuon huccuon_1 batduoc mo mo_1 chung_dapla lanvuong_2 dapmai dapmai_2 maicheo maicheo_1 coc_donkien dethot dethot_1 nghienhat_2 votivi tayao quatla_1',
  dat: 'quetvoi_2 nungchay quaybun quaybun_1 quaybun_2 thoiloi_cuoi dambun dambun_1 ngheo_phabo de_cuoi chintrau phongdat_daptay phongdat_cuoi phongdat_daptay_1 phongdat_tuongdat phongdat_quyenphap sieuthuoc_tanba chuoi_raichuoi',
  gio: 'ramrom rere_1 mang_vutneu chung_cuontron upthung_2 quatla canhphuong loa_cuoi caphuong taudien_chayngang kemdao_bopken kemdao_bopken_1 kemdao_giolanh kemdao_giolanh_2 phahoi_2',
  via: 'mang_treobua dungneu ranhe_2 trungmat trungmat_1 nghe_ranmen dieu_noinhip khacten khacten_1 rua_ghidanh bangvang den_xoaybong thung_matthuyen xinchu xinchu_1 trongdong trongdong_1 tiengvong matna_cuoimim matna_cuoimim_2 matna_cuoimim_1 matna_hoadia matna_tuongco nhieusong_1 gonap',
  co: 'vere_cuoi ganhgao xoicom xoicom_1 daynieu gionrum xepgiay xepgiay_2 thung_raohang chonoi banhkhuc coi_giadeu keomo keomo_1 mocau_khoactoi modong_2 kepphoi sieuthuoc_rotnuoc sieuthuoc_rotnuoc_1 sieuthuoc_xonghoi trau_nhaicot',
  dem: 'hatkhuya culi_lankhoi khoimu de_laomu demram muc_cuoi muc_habut aloalo_2 giatoi phephay vottrang dutsong',
  sat: 'cangom_2 govung govung_1 boong boong_1 heo_cuoi heo_dosach xuban modong modong_1 danchim giunhiet mimmieng cayruong',
  doc: 'vongkhoi vongkhoi_2 quetvoi quetvoi_1 voianda',
  lua: 'taudien_batpha quatnan loakinh nuongmuc caymoi caymoi_2 namgio namgio_1 lac_rangnong rangno phongdat_vovai phongdat_vovai_1 phongdat_nungsanh sieuthuoc_hamthuoc sieuthuoc_xonghoi_1 sieuthuoc_epno',
  nuoc: 'luoidai luoidai_1 luoidai_2 coc_goimay muatrut keomo_2 rotnuoc roinuoc_quatnuoc roinuoc_quatnuoc_1 roinuoc_cuoi roinuoc_quatnuoc_2 roinuoc_vayduoi roinuoc_rongphun sieuthuoc_doba',
  bang: 'nemvo_2 chuoi_epda tebuot',
  dien: 'taudien_xetdien taudien_xetdien_2 taudien_luongdien',
};
const HE_KN = {}; for (const h in HE_CHIEU) for (const m of HE_CHIEU[h].split(' ')) HE_KN[m] = h;
function napKit26() {
  for (const id in KIT26) {
    const q = KIT26[id], s = SPECIES[id]; if (!s) continue; if (q.dg) DANG_TEN[id] = q.dg;
    const dung = m => (q.n2 && q.n2.includes(m) && !q.b.includes(m) && !(q.n1 || []).includes(m) ? s.st2 : s.st) || s.st;
    const dangCua = m => q.b.includes(m) ? 0 : (q.n1 || []).includes(m) ? 1 : 2;
    for (const m in q.kn) {
      const d = Object.assign({}, q.kn[m]), st = dung(m), truc = q.truc[dangCua(m)], heSo = theoTu(truc, st); d.chu = id; if (!q.b.includes(m)) d.nh = (q.n1 || []).includes(m) ? 1 : 2;
      const phanT = s => { const o = {}; for (const c in heSo) o[c] = Math.max(1, Math.round(s * heSo[c])); return o; }; // phần hồi, phần khiên ăn đúng công thức của đòn đánh
      const doi = x => {
        if (!x) return x; x = Object.assign({}, x);
        if (x.suc && x.k && truc !== (x.k === 'c' ? 'cong' : 'phep')) x.theo = heSo;
        for (const [a, b, co] of [['hoiS', 'hoiT'], ['khienS', 'khienT'], ['hoiMS', 'hoiT', 'hoiM'], ['hoiYS', 'hoiT', 'hoiY'], ['hoiAS', 'hoiT', 'hoiA']]) if (x[a]) { x[b] = phanT(x[a]); if (co) x[co] = x[co] || 0; delete x[a]; }
        for (const a of ['sau', 'khi', 'hen']) if (x[a]) x[a] = [x[a][0], doi(x[a][1])]; if (x.bay && x.bay.lam) x.bay = Object.assign({}, x.bay, { lam: doi(x.bay.lam) }); if (x.dang2) x.dang2 = doi(x.dang2); return x;
      };
      const e = doi(d);
      for (const x of khoiCua(e)) x.el = HE_KN[m] || s.el;
      KN[m] = e;
    }
    const o = (l, a, b) => { s[a] = l.slice(0, 3); s[b] = l[3]; KN[l[0]].n = 1; KN[l[3]].ult = 1; };
    if (q.n1 && !KN[q.b[3]].g) KN[q.b[3]].muon = q.n1[3]; // chiêu cuối lúc chưa tiến hoá là bản non của chiêu cuối nhánh 1
    o(q.b, 'bo', 'ult'); if (q.n1) { o(q.n1, 'bo1', 'ult1'); o(q.n2, 'bo2', 'ult2'); }
    if (q.p1) { const g = NET[id]; NET[id + '1'] = { ten: q.p1[0], ap: g.ap, apP: g.apP, apT: g.apT, mo: q.p1[1], doi: g.doi }; VAN_NET[id + '1'] = q.p1[1]; }
  }
}
// mã gốc của một chiêu tiến hoá: cảnh diễn, biểu tượng, tiếng chưa có bản riêng thì mượn của gốc; nối chuỗi cũng nhận bản tiến hoá của chiêu được nhắc
const muonKN = k => KN[k] ? KN[k].g || KN[k].muon || k : k;
const gocKN = k => KN[k] && KN[k].g ? KN[k].g : k;
