// Bộ kỹ năng 36 thú v2.5. Chỉ là dữ liệu, luật máy ở LENH.md mục 3.1
const KIT = {};

KIT.cualo = {
  kieu: 8,
  y: 'Mồi Bỏng rồi đánh vào địch đang Bỏng để rút lượt chờ, dồn Mở Nắp Lò xả hơi nóng cực đau.',
  kn: {
    kepthan: { ten: 'Kẹp Than', k: 'c', suc: 110, to: 'e', gay: [['bong', 50, 2]], khi: ['dich_bong', { rut: 1 }] },
    cangdo: { ten: 'Càng Đỏ', k: 'c', suc: 145, to: 'e', gay: [['bong', 80, 2]], khi: ['dich_bong', { rut: 1 }], cd: 2 },
    monaplo: { ten: 'Mở Nắp Lò', k: 'c', suc: 175, to: 'E', gay: [['bong', 65, 2]], cd: 5 },
    nungchay: { ten: 'Nung Chảy', k: 'c', suc: 440, to: 'e', gay: [['nut', 100, 2]], ult: 1 },
    ralo: { ten: 'Mẻ Bánh Ra Lò', to: 'A', hoi: 26, cho: [['hang', 2]], ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    kepthan: 'Cua Lò vung càng nung đỏ kẹp một địch, gây {suc} và có {gay.bong} khả năng gây Bỏng {luot.bong} (cuối mỗi lượt mất {fx.bong} máu tối đa). Nếu mục tiêu đang bị Bỏng, rút 1 lượt chờ cho kỹ năng đang chờ lâu nhất.',
    cangdo: 'Đôi càng rực lửa siết chặt một địch, gây {suc} và có {gay.bong} khả năng gây Bỏng {luot.bong} (cuối mỗi lượt mất {fx.bong} máu tối đa). Nếu mục tiêu đang bị Bỏng, rút 1 lượt chờ cho kỹ năng đang chờ lâu nhất.',
    monaplo: 'Cua Lò bật nắp lò phả hơi nóng lên mọi địch, gây {suc} và có {gay.bong} khả năng gây Bỏng {luot.bong} (cuối mỗi lượt mất {fx.bong} máu tối đa).',
    nungchay: 'Cua Lò dồn sức nóng kẹp nghiến một địch, gây {suc} và chắc chắn gây Nứt giáp {luot.nut} (giảm {fx.nut} Giáp và Kháng).',
    ralo: 'Nắp lò bật mở toả mùi bánh nướng, hồi {hoi} máu tối đa và cho cả đội Hăng 2 lượt (tăng {fx.hang} sát thương đánh ra).'
  }
};

KIT.thoiloi = {
  kieu: 9,
  y: 'Nối đúng chuỗi ba bước Quẫy Bùn, Phóng Vây rồi Nhảy Triều để tung cú vồ chốt cực đau.',
  kn: {
    quaybun: { ten: 'Quẫy Bùn', k: 'c', suc: 135, to: 'e', gay: [['cay', 35, 1]] },
    phongvay: { ten: 'Phóng Vây', k: 'c', suc: 155, to: 'e', gay: [['uot', 100, 3]], sau: ['quaybun', { suc: 35, gay: [['cham', 70, 2]] }], cd: 2 },
    nhaytrieu: { ten: 'Nhảy Triều', k: 'c', suc: 210, to: 'e', sau: ['phongvay', { suc: 110 }], cd: 3 },
    songbuom: { ten: 'Sóng Dựng Buồm', k: 'c', suc: 240, to: 'E', gay: [['uot', 100, 3]], ult: 1 },
    quangluoi: { ten: 'Quăng Lưới', k: 'c', suc: 275, to: 'E', gay: [['cham', 100, 2]], ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    quaybun: 'Thòi Lòi đập đuôi hất bùn non vào một địch, gây {suc} và có {gay.cay} khả năng gây Cay mắt {luot.cay} (giảm {fx.cay} sát thương đánh ra).',
    phongvay: 'Thòi Lòi bật vây vẩy nước trúng một địch, gây {suc} và chắc chắn gây Ướt {luot.uot} (dập tắt Bỏng, chịu thêm {fx.uot} sát thương hệ Điện). Nếu dùng ngay sau Quẫy Bùn, sát thương tăng lên 190% Công và có 70% khả năng gây Chậm 2 lượt (giảm {fx.cham} Tốc).',
    nhaytrieu: 'Thòi Lòi nhảy vọt theo con nước lao bổ vào một địch, gây {suc}. Nếu dùng ngay sau Phóng Vây ở lượt trước, sát thương tăng lên 320% Công.',
    songbuom: 'Thòi Lòi dựng vây lưng cuốn sóng lớn tạt qua mọi địch, gây {suc} và chắc chắn gây Ướt {luot.uot} (dập tắt Bỏng, chịu thêm {fx.uot} sát thương hệ Điện).',
    quangluoi: 'Thòi Lòi tung tấm lưới quét qua mọi địch, gây {suc} và chắc chắn gây Chậm {luot.cham} (giảm {fx.cham} Tốc).'
  }
};

KIT.mang = {
  kieu: 1,
  y: 'Ba ô đều không phải chờ, xoay tay linh hoạt giữa đánh bọc khiên, trói làm chậm và hồi máu đồng đội.',
  kn: {
    bemang: { ten: 'Bẹ Măng', k: 'p', suc: 170, to: 'e', khien: 7 },
    requan: { ten: 'Rễ Quấn', k: 'p', suc: 150, to: 'e', gay: [['cham', 75, 2]] },
    nhumam: { ten: 'Nhú Mầm', to: 'a', hoi: 13 },
    luytre: { ten: 'Luỹ Tre', to: 'A', hoi: 19, khien: 24, ult: 1 },
    dungneu: { ten: 'Dựng Nêu', k: 'p', suc: 435, to: 'e', gay: [['te', 40, 1]], ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    bemang: 'Măng hất chiếc bẹ cứng đập vào một địch gây {suc}, đồng thời tự dựng khiên {khien} máu tối đa.',
    requan: 'Những sợi rễ non trồi lên quấn chân một địch, gây {suc} và có {gay.cham} khả năng gây Chậm {luot.cham} (giảm {fx.cham} Tốc).',
    nhumam: 'Măng truyền nhựa sống giúp một đồng đội hồi {hoi} máu tối đa.',
    luytre: 'Cả bụi tre đan thành luỹ làng che chở cả đội, hồi {hoi} máu tối đa và dựng khiên {khien} máu tối đa cho mọi đồng đội.',
    dungneu: 'Cây nêu giáng thẳng xuống một địch, gây {suc} và có {gay.te} khả năng gây Tê {luot.te} (mất lượt kế tiếp, sau đó miễn Tê và Ngủ gật {fx.te}).'
  }
};

KIT.vere = {
  kieu: 4,
  y: 'Đốt nộ thay lượt chờ để rền vang gây Tê và quét cả đám liên tục, đổi lại chiêu cuối tới muộn hơn.',
  kn: {
    rere: { ten: 'Rè Rè', k: 'p', suc: 160, to: 'e', gay: [['cham', 30, 2]] },
    nhieusong: { ten: 'Nhiễu Sóng', k: 'p', suc: 195, to: 'e', gay: [['te', 30, 1]], gia: { no: 30 } },
    ranhe: { ten: 'Ran Hè', k: 'p', suc: 180, to: 'E', gia: { no: 40 } },
    samdau: { ten: 'Sấm Đầu Mùa', k: 'p', suc: 730, to: 'e', gay: [['te', 50, 1]], ult: 1 },
    hatkhuya: { ten: 'Hát Tới Khuya', k: 'p', suc: 115, to: 'E', gay: [['cay', 70, 2]], ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    rere: 'Ve Rè rung cánh phát tiếng rè xoáy vào một địch, gây {suc} và có {gay.cham} khả năng gây Chậm {luot.cham} (giảm {fx.cham} Tốc).',
    nhieusong: 'Ve Rè tốn 30 nộ phóng xung âm chói tai vào một địch, gây {suc} và có {gay.te} khả năng gây Tê {luot.te} (mất lượt kế tiếp, sau đó miễn Tê và Ngủ gật {fx.te}).',
    ranhe: 'Ve Rè tốn 40 nộ kéo giọng kêu ran khắp trưa hè, gây {suc} lên mọi địch.',
    samdau: 'Một tia sét đầu mùa giáng từ đôi cánh ve xuống một địch, gây {suc} và có {gay.te} khả năng gây Tê {luot.te} (mất lượt kế tiếp, sau đó miễn Tê và Ngủ gật {fx.te}).',
    hatkhuya: 'Ve Rè ngân bài hát suốt đêm quấy nhiễu mọi địch, gây {suc} và có {gay.cay} khả năng gây Cay mắt {luot.cay} (giảm {fx.cay} sát thương đánh ra).'
  }
};

KIT.nghe = {
  kieu: 7,
  y: 'Bật Chắn đòn gài bẫy rình kẻ dám đánh mình để phạt Nứt giáp, địch né không đánh thì thu 15 nộ.',
  kn: {
    cangom: { ten: 'Cắn Gốm', k: 'c', suc: 120, to: 'e', gay: [['nut', 35, 2]] },
    trungmat: { ten: 'Lườm Kẻ Lạ', to: 's', khien: 15, tu: [['gong', 2]], bay: { khi: 'bi_danh', giu: 2, lam: { k: 'c', suc: 110, gay: [['nut', 100, 2]] }, hut_han: { noM: 15 } }, cd: 3 },
    giamsan: { ten: 'Giậm Sân Đình', k: 'c', suc: 125, to: 'E', gay: [['nut', 55, 2]], cd: 3 },
    giucua: { ten: 'Giữ Cửa', to: 'A', khien: 26, tu: [['gong', 2]], ult: 1 },
    menran: { ten: 'Men Rạn', k: 'c', suc: 425, to: 'e', gay: [['nut', 100, 3]], ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    cangom: 'Nghê Con ngoạm hàm gốm cứng vào một địch, gây {suc} và có {gay.nut} khả năng gây Nứt giáp {luot.nut} (giảm {fx.nut} Giáp và Kháng).',
    trungmat: 'Nghê tự dựng khiên {khien} máu tối đa, bật Chắn đòn 2 lượt (hút mọi đòn đơn của địch về mình) và gài bẫy lườm giữ 2 lượt. Kẻ nào đánh vào Nghê sẽ bị húc trả 110% Công và chắc chắn chịu Nứt giáp 2 lượt (giảm {fx.nut} Giáp và Kháng); hết hạn chưa ai đánh thì Nghê nhận 15 nộ.',
    giamsan: 'Nghê giậm bốn chân rung chuyển sân đình, gây {suc} lên mọi địch và có {gay.nut} khả năng gây Nứt giáp {luot.nut} (giảm {fx.nut} Giáp và Kháng).',
    giucua: 'Nghê đứng trấn cổng đình dựng khiên {khien} máu tối đa cho cả đội và tự bật Chắn đòn 2 lượt (hút mọi đòn đơn của địch về mình).',
    menran: 'Nghê húc nứt lớp men xanh vào một địch, gây {suc} và chắc chắn gây Nứt giáp {luot.nut} (giảm {fx.nut} Giáp và Kháng).'
  }
};

KIT.dieu = {
  kieu: 10,
  y: 'Nương theo nhịp đồng đội để quệt đau cùng mục tiêu và đẩy lùi sâu hơn những địch đang dính xấu.',
  kn: {
    quetduoi: { ten: 'Quệt Đuôi', k: 'p', suc: 80, to: 'e', chi: 15, khi: ['ban_vua_danh_cung_dich', { suc: 30 }] },
    thoidat: { ten: 'Thổi Dạt', k: 'p', suc: 95, to: 'e', day: 1, khi: ['dich_dinh_xau', { suc: 45 }], cd: 2 },
    tiengsao: { ten: 'Tiếng Sáo', to: 'A', hoi: 5, cho: [['nhanh', 2]], no: 10, cd: 3 },
    baove: { ten: 'Bão Về', k: 'p', suc: 190, to: 'E', day: 1, ult: 1 },
    phonggiay: { ten: 'Gấp Rồi Phóng', k: 'p', suc: 355, to: 'e', xuyen: 40, ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    quetduoi: 'Diều Sáo liệng thấp quệt đuôi qua một địch, gây {suc} với thêm 15% tỉ lệ chí mạng. Nếu đồng đội vừa đánh trúng cùng mục tiêu đó, sát thương tăng lên 110% Phép.',
    thoidat: 'Diều giật cánh tạo gió xoáy thổi dạt một địch, gây {suc} và đẩy nó xuống cuối hàng chờ. Nếu mục tiêu đang dính hiệu ứng xấu, sát thương tăng lên 140% Phép.',
    tiengsao: 'Tiếng sáo diều vi vu hồi {hoi} máu tối đa, cho cả đội Lộng gió 2 lượt (tăng {fx.nhanh} Tốc) và cộng {no} nộ.',
    baove: 'Diều gọi cơn gió bão cuốn qua mọi địch, gây {suc} và đẩy cả đội địch xuống cuối hàng chờ.',
    phonggiay: 'Diều gấp thân giấy thành mũi tên nhọn phóng vào một địch, gây {suc} và bỏ qua 40% Kháng của mục tiêu.'
  }
};

KIT.culi = {
  kieu: 3,
  y: 'Tự đốt máu mình để thả vòng khói và ôm than nạp nộ không cần chờ, đánh liều để bùng lửa sớm.',
  kn: {
    nemtan: { ten: 'Ném Tàn', k: 'p', suc: 175, to: 'e', gay: [['bong', 35, 2]] },
    vongkhoi: { ten: 'Vòng Khói', k: 'p', suc: 200, to: 'e', gay: [['cay', 70, 2]], gia: { mau: 8 } },
    omthan: { ten: 'Ôm Than', to: 's', tu: [['hang', 2]], noM: 10, gia: { mau: 10 } },
    demruc: { ten: 'Đêm Rực', k: 'p', suc: 275, to: 'E', gay: [['bong', 65, 2]], ult: 1 },
    khoimu: { ten: 'Khói Mù Trời', k: 'p', suc: 200, to: 'E', gay: [['cay', 80, 2]], ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    nemtan: 'Culi Than vẩy nắm tàn đỏ vào một địch, gây {suc} và có {gay.bong} khả năng gây Bỏng {luot.bong} (cuối mỗi lượt mất {fx.bong} máu tối đa).',
    vongkhoi: 'Culi tự mất 8% máu tối đa (không tự gục, không kích bị động) để thổi vòng khói đặc vào một địch, gây {suc} và có {gay.cay} khả năng gây Cay mắt {luot.cay} (giảm {fx.cay} sát thương đánh ra).',
    omthan: 'Culi ôm cục than nóng, tự mất 10% máu tối đa (không tự gục, không kích bị động) để nhận Hăng 2 lượt (tăng {fx.hang} sát thương đánh ra) và {noM} nộ.',
    demruc: 'Culi thổi bùng màn lửa đỏ rực trùm lên mọi địch, gây {suc} và có {gay.bong} khả năng gây Bỏng {luot.bong} (cuối mỗi lượt mất {fx.bong} máu tối đa).',
    khoimu: 'Culi xả làn khói đen phủ khắp mọi địch, gây {suc} và có {gay.cay} khả năng gây Cay mắt {luot.cay} (giảm {fx.cay} sát thương đánh ra).'
  }
};

KIT.ngheo = {
  kieu: 6,
  y: 'Đổi qua lại giữa dáng Đằm dựng khiên hồi đội và dáng Cày húc đau phá giáp.',
  kn: {
    hucnhe: { ten: 'Húc Nhẹ', k: 'c', suc: 205, to: 'e', hoiM: 5, dang2: { k: 'c', suc: 150, to: 'e', gay: [['nut', 30, 2]] } },
    dambun: { ten: 'Đằm Bùn', to: 's', dang: 1, tu: [['hang', 2]], noM: 10, cd: 1, dang2: { to: 's', dang: 1, khien: 15, tu: [['gong', 1]], noM: 10, cd: 1 } },
    nuocmat: { ten: 'Nước Mát', to: 'A', hoi: 18, sach: 1, cd: 3, doi: 1, dang2: { k: 'c', suc: 145, to: 'E', gay: [['nut', 50, 2]], cd: 3 } },
    trauve: { ten: 'Trâu Về', k: 'c', suc: 580, to: 'e', khien: 31, ult: 1 },
    cayruong: { ten: 'Cày Vỡ Ruộng', k: 'c', suc: 190, to: 'E', gay: [['nut', 60, 2]], ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    hucnhe: 'Ở dáng Đằm, Nghé húc một địch gây {suc} và tự hồi 5% máu tối đa. Ở dáng Cày, cú húc gây 150% Công và có 30% khả năng gây Nứt giáp 2 lượt (giảm {fx.nut} Giáp và Kháng).',
    dambun: 'Ở dáng Đằm, Nghé chuyển sang dáng Cày, nhận Hăng 2 lượt (tăng {fx.hang} sát thương đánh ra) và {noM} nộ. Ở dáng Cày, Nghé về dáng Đằm, tự dựng khiên 15% máu tối đa, bật Chắn đòn 1 lượt (hút mọi đòn đơn của địch về mình) và nhận {noM} nộ.',
    nuocmat: 'Ở dáng Đằm, Nghé té nước mát hồi {hoi} máu tối đa và gỡ sạch hiệu ứng xấu cho cả đội. Ở dáng Cày, càn bùn nước gây 145% Công lên mọi địch và có 50% khả năng gây Nứt giáp 2 lượt (giảm {fx.nut} Giáp và Kháng).',
    trauve: 'Trâu cúi sừng húc văng một địch gây {suc}, đồng thời tự dựng khiên {khien} máu tối đa.',
    cayruong: 'Trâu cày tung thửa ruộng quét qua mọi địch, gây {suc} và có {gay.nut} khả năng gây Nứt giáp {luot.nut} (giảm {fx.nut} Giáp và Kháng).'
  }
};

KIT.de = {
  kieu: 2,
  y: 'Húc và nạp sừng tích dấu điện rồi xả toàn bộ vào một mục tiêu bằng cú phóng dễ chí mạng.',
  kn: {
    huccuon: { ten: 'Húc Cuộn', k: 'c', suc: 120, to: 'e', chi: 15, tich: ['dien', 1] },
    vachda: { ten: 'Phóng Vách Đá', k: 'c', suc: 145, to: 'e', chi: 35, xa: ['dien', 35], cd: 2 },
    napsung: { ten: 'Nạp Sừng', to: 's', khien: 11, tu: [['hang', 2]], noM: 15, tich: ['dien', 2], cd: 3 },
    setsung: { ten: 'Sét Hai Sừng', k: 'c', suc: 330, to: '2', gay: [['te', 30, 1]], ult: 1 },
    batduoc: { ten: 'Bắt Được Rồi', k: 'c', suc: 120, to: 'r4', ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    huccuon: 'Dê Cuộn húc xoáy vào một địch gây {suc}, cộng thêm 15% tỉ lệ chí mạng và tích 1 dấu Điện (tối đa 5 dấu).',
    vachda: 'Dê phóng từ vách đá húc bổ một địch gây {suc} với thêm 35% tỉ lệ chí mạng, xả toàn bộ dấu Điện đang giữ để tăng thêm 35% Công cho mỗi dấu.',
    napsung: 'Dê cọ hai sừng tóe lửa điện, tự dựng khiên {khien} máu tối đa, nhận Hăng 2 lượt (tăng {fx.hang} sát thương đánh ra), nhận {noM} nộ và tích 2 dấu Điện.',
    setsung: 'Hai nhánh sét phóng từ cặp sừng giật trúng 2 địch, gây {suc} và có {gay.te} khả năng gây Tê {luot.te} (mất lượt kế tiếp, sau đó miễn Tê và Ngủ gật {fx.te}).',
    batduoc: 'Dê bịt mắt húc bừa liên tiếp 4 cú ngẫu nhiên vào phe địch, mỗi cú gây {suc}.'
  }
};

KIT.co = {
  kieu: 7,
  y: 'Nghiêng nón dựng Né gài bẫy rình kẻ đánh mình để né trọn rồi mổ phản chí mạng.',
  kn: {
    mo: { ten: 'Mổ Tép', k: 'c', suc: 130, to: 'e', chi: 20 },
    saicanh: { ten: 'Sải Cánh', k: 'c', suc: 180, to: 'e', chi: 30, cd: 2 },
    nghiengnon: { ten: 'Nghiêng Nón', to: 's', tu: [['ne', 2]], bay: { khi: 'bi_danh', giu: 2, lam: { k: 'c', suc: 180, chi: 35 }, hut_han: { noM: 15 } }, cd: 3 },
    muathao: { ten: 'Múa Quai Thao', k: 'c', suc: 210, to: 'r3', chi: 15, ult: 1 },
    ganhgao: { ten: 'Gánh Gạo Về', to: 'A', hoi: 14, khien: 9, ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    mo: 'Cò Nón thò mỏ mổ nhanh vào một địch, gây {suc} với thêm 20% tỉ lệ chí mạng.',
    saicanh: 'Cò tung cánh lao xẹt qua một địch, gây {suc} với thêm 30% tỉ lệ chí mạng.',
    nghiengnon: 'Cò nghiêng vành nón nhận Né 2 lượt (tránh hoàn toàn 1 đòn đánh kế tiếp) và gài bẫy rình giữ 2 lượt. Kẻ nào đánh vào Cò sẽ bị mổ phản 180% Công với thêm 35% tỉ lệ chí mạng; hết hạn chưa nổ thì Cò nhận 15 nộ.',
    muathao: 'Cò xoay nón quai thao tung 3 đòn ngẫu nhiên vào phe địch, mỗi đòn gây {suc} với thêm 15% tỉ lệ chí mạng.',
    ganhgao: 'Cò gánh đôi thúng gạo về cho cả đội, hồi {hoi} máu tối đa và dựng khiên {khien} máu tối đa cho mọi đồng đội.'
  }
};

KIT.chung = {
  kieu: 12,
  y: 'Giữ nhịp khung chuẩn quen thuộc: đánh bọc khiên, buộc lạt gây Tê và gói lá che chắn gỡ xấu.',
  kn: {
    lanvuong: { ten: 'Lăn Vuông', k: 'c', suc: 170, to: 'e', khien: 8 },
    buoclat: { ten: 'Buộc Lạt', k: 'c', suc: 190, to: 'e', gay: [['te', 30, 1]], cd: 2 },
    goila: { ten: 'Gói Lá', to: 'a', khien: 32, sach: 1, cd: 3 },
    mobanh: { ten: 'Mở Bánh', to: 'A', hoi: 37, cho: [['hang', 2]], ult: 1 },
    catkhoanh: { ten: 'Cắt Khoanh', k: 'c', suc: 110, to: 'e', lan: 3, gay: [['nghen', 30, 2]], ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    lanvuong: 'Bé Chưng lăn húc cạnh bánh vào một địch gây {suc}, đồng thời tự dựng khiên {khien} máu tối đa.',
    buoclat: 'Bé Chưng quăng sợi lạt giang siết một địch, gây {suc} và có {gay.te} khả năng gây Tê {luot.te} (mất lượt kế tiếp, sau đó miễn Tê và Ngủ gật {fx.te}).',
    goila: 'Bé Chưng gói lớp lá dong cho một đồng đội, dựng khiên {khien} máu tối đa và gỡ sạch mọi hiệu ứng xấu.',
    mobanh: 'Lạt giang bật mở chia bánh cho cả đội, hồi {hoi} máu tối đa và cho mọi đồng đội Hăng 2 lượt (tăng {fx.hang} sát thương đánh ra).',
    catkhoanh: 'Anh Tét dùng dây lạt cắt liên tiếp 3 khoanh vào một địch, mỗi nhát gây {suc} và có {gay.nghen} khả năng gây Nghẹn {luot.nghen} (tạm khoá kỹ năng 2 và 3).'
  }
};

KIT.rua = {
  kieu: 8,
  y: 'Tự khắc tên hoá thành tấm bia Chắn đòn để rút lượt chờ, dồn cú Bia Đổ nặng nề đè nát địch.',
  kn: {
    dapmai: { ten: 'Đập Mai', k: 'c', suc: 120, to: 'e', gay: [['nut', 40, 2]] },
    khacten: { ten: 'Khắc Tên', to: 's', khien: 11, tu: [['gong', 1]], rut: 1, cd: 1, doi: 1 },
    biado: { ten: 'Bia Đổ', k: 'c', suc: 330, to: 'e', gay: [['cham', 80, 2]], cd: 5 },
    bangvang: { ten: 'Bảng Vàng', to: 'A', khien: 21, cho: [['hang', 2]], no: 18, ult: 1 },
    congthap: { ten: 'Cõng Cả Tháp', to: 'A', hoi: 17, khien: 26, tu: [['gong', 2]], ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    dapmai: 'Rùa Bia đập tấm mai đá vào một địch, gây {suc} và có {gay.nut} khả năng gây Nứt giáp {luot.nut} (giảm {fx.nut} Giáp và Kháng).',
    khacten: 'Rùa khắc chữ dựng thân làm bia chắn, tự dựng khiên {khien} máu tối đa, bật Chắn đòn 1 lượt (hút mọi đòn đơn của địch về mình) và rút 1 lượt chờ cho kỹ năng đang chờ lâu nhất.',
    biado: 'Tấm bia đá đổ ập xuống một địch, gây {suc} và có {gay.cham} khả năng gây Chậm {luot.cham} (giảm {fx.cham} Tốc).',
    bangvang: 'Tấm bảng vàng toả sáng dựng khiên {khien} máu tối đa, cho cả đội Hăng 2 lượt (tăng {fx.hang} sát thương đánh ra) và cộng {no} nộ.',
    congthap: 'Rùa cõng ngọn tháp cổ bảo vệ cả đội, hồi {hoi} máu tối đa, dựng khiên {khien} máu tối đa cho mọi đồng đội và tự bật Chắn đòn 2 lượt (hút mọi đòn đơn của địch về mình).'
  }
};

KIT.nieu = {
  kieu: 5,
  y: 'Trữ hai suất Xới Cơm để cứu đội kịp lúc rồi nạp đều từng suất sau mỗi hai lượt.',
  kn: {
    govung: { ten: 'Gõ Vung', k: 'p', suc: 140, to: 'e', hoiY: 5 },
    phahoi: { ten: 'Phà Hơi', k: 'p', suc: 190, to: 'e', gay: [['bong', 70, 2]], cd: 2 },
    xoicom: { ten: 'Xới Cơm', to: 'a', hoi: 18, sach: 1, no: 10, suat: { co: 2, nap: 2 } },
    daynieu: { ten: 'Đầy Niêu', to: 'A', hoi: 22, cho: [['hoi', 2]], ult: 1 },
    gionrum: { ten: 'Giòn Rụm', k: 'p', suc: 450, to: 'e', gay: [['nghen', 100, 2]], ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    govung: 'Niêu Con gõ chiếc vung đất dội vào một địch gây {suc}, đồng thời giúp đồng đội yếu máu nhất hồi 5% máu tối đa.',
    phahoi: 'Niêu hé vung phà hơi cơm nóng vào một địch, gây {suc} và có {gay.bong} khả năng gây Bỏng {luot.bong} (cuối mỗi lượt mất {fx.bong} máu tối đa).',
    xoicom: 'Niêu xới bát cơm nóng cho một đồng đội, hồi {hoi} máu tối đa, gỡ sạch hiệu ứng xấu và cộng {no} nộ cho người đó. Có sẵn 2 suất dùng liên tiếp, mỗi 2 lượt nạp lại 1 suất.',
    daynieu: 'Cơm trong niêu chia đều cho cả đội, hồi {hoi} máu tối đa và cho mọi đồng đội Hồi 2 lượt (cuối mỗi lượt hồi {fx.hoi} máu tối đa).',
    gionrum: 'Lớp cơm cháy giòn hất mạnh vào một địch, gây {suc} và chắc chắn gây Nghẹn {luot.nghen} (tạm khoá kỹ năng 2 và 3).'
  }
};

KIT.den = {
  kieu: 9,
  y: 'Xoay vòng liên tục như đèn kéo quân, chỉ cần không lặp ô vừa dùng là được thưởng nhẹ nối mãi không dứt.',
  kn: {
    xepgiay: { ten: 'Xếp Giấy', k: 'p', suc: 130, to: 'e', gay: [['bong', 30, 2]], sau: ['khac', { suc: 25, noM: 5 }] },
    bongngua: { ten: 'Bóng Ngựa', k: 'p', suc: 115, to: '2', gay: [['bong', 40, 2]], sau: ['khac', { suc: 20, no: 5 }], cd: 1 },
    thapnen: { ten: 'Thắp Nến', to: 'a', khien: 14, cho: [['hang', 2]], no: 10, sau: ['khac', { khien: 5, no: 5 }], cd: 2 },
    demram: { ten: 'Đêm Rằm', k: 'p', suc: 165, to: 'r3', gay: [['bong', 55, 2]], ult: 1 },
    lenden: { ten: 'Cả Phố Lên Đèn', to: 'A', hoi: 16, khien: 10, cho: [['hang', 2]], no: 10, ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    xepgiay: 'Đèn Xếp quất góc giấy tẩm dầu lửa vào một địch, gây {suc} và có {gay.bong} khả năng gây Bỏng {luot.bong} (cuối mỗi lượt mất {fx.bong} máu tối đa). Nếu lượt trước dùng kỹ năng khác ô này, sát thương tăng lên 155% Phép và tự nhận 5 nộ.',
    bongngua: 'Bóng ngựa giấy vung lửa táp trúng 2 địch, gây {suc} và có {gay.bong} khả năng gây Bỏng {luot.bong} (cuối mỗi lượt mất {fx.bong} máu tối đa). Nếu lượt trước dùng kỹ năng khác ô này, sát thương tăng lên 135% Phép và cộng 5 nộ cho cả đội.',
    thapnen: 'Đèn châm nến dựng khiên {khien} máu tối đa, cho Hăng 2 lượt (tăng {fx.hang} sát thương đánh ra) và cộng {no} nộ cho một đồng đội. Nếu lượt trước dùng kỹ năng khác ô này, khiên tăng lên 19% máu tối đa và lượng nộ cộng tăng lên 15 nộ.',
    demram: 'Ánh đèn rằm bắn 3 tia lửa ngẫu nhiên vào phe địch, mỗi tia gây {suc} và có {gay.bong} khả năng gây Bỏng {luot.bong} (cuối mỗi lượt mất {fx.bong} máu tối đa).',
    lenden: 'Cả dãy đèn lồng bừng sáng hồi {hoi} máu tối đa, dựng khiên {khien} máu tối đa, cho cả đội Hăng 2 lượt (tăng {fx.hang} sát thương đánh ra) và cộng {no} nộ.'
  }
};

KIT.thung = {
  kieu: 6,
  y: 'Lật giữa dáng Ngửa chèo lắc tạt ướt cả đám và dáng Úp che khiên gỡ xấu cho cả đội.',
  kn: {
    maicheo: { ten: 'Gõ Mái Chèo', k: 'c', suc: 180, to: 'e', gay: [['uot', 50, 2]], dang2: { k: 'c', suc: 120, to: 'e', khien: 7 } },
    upthung: { ten: 'Úp Thúng', to: 'A', dang: 1, khien: 9, cd: 1, dang2: { to: 'A', dang: 1, cho: [['nhanh', 2]], no: 6, cd: 1 } },
    lacthung: { ten: 'Lắc Thúng', k: 'c', suc: 185, to: 'E', gay: [['uot', 100, 3]], cd: 3, doi: 1, dang2: { to: 'A', khien: 12, sach: 1, cd: 3 } },
    matthuyen: { ten: 'Mắt Thuyền Mở', k: 'c', suc: 450, to: 'e', gay: [['uot', 100, 3]], khien: 25, ult: 1 },
    chonoi: { ten: 'Chợ Nổi Họp', to: 'A', hoi: 22, khien: 15, no: 15, ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    maicheo: 'Ở dáng Ngửa, Thúng Chai vung mái chèo đập một địch gây {suc} và có {gay.uot} khả năng gây Ướt {luot.uot} (dập tắt Bỏng, chịu thêm {fx.uot} sát thương hệ Điện). Ở dáng Úp, đòn gõ gây 120% Công và tự dựng khiên 7% máu tối đa.',
    upthung: 'Ở dáng Ngửa, Thúng lật sang dáng Úp và dựng khiên {khien} máu tối đa cho cả đội. Ở dáng Úp, lật về dáng Ngửa, cho cả đội Lộng gió 2 lượt (tăng {fx.nhanh} Tốc) và cộng 6 nộ.',
    lacthung: 'Ở dáng Ngửa, Thúng hất nước sông gây {suc} lên mọi địch và chắc chắn gây Ướt {luot.uot} (dập tắt Bỏng, chịu thêm {fx.uot} sát thương hệ Điện). Ở dáng Úp, dựng khiên 12% máu tối đa và gỡ sạch hiệu ứng xấu cho cả đội.',
    matthuyen: 'Đôi mắt mũi thuyền húc thẳng vào một địch gây {suc}, chắc chắn gây Ướt {luot.uot} (dập tắt Bỏng, chịu thêm {fx.uot} sát thương hệ Điện) và tự dựng khiên {khien} máu tối đa.',
    chonoi: 'Chiếc ghe họp chợ chia cho cả đội, hồi {hoi} máu tối đa, dựng khiên {khien} máu tối đa và cộng {no} nộ cho mọi đồng đội.'
  }
};

KIT.muc = {
  kieu: 4,
  y: 'Mực Nghiên và Ông Đồ cướp nộ rồi tiêu nộ phóng chiêu liên tục; Mực Một Nắng phẩy quạt đón nắng nạp nộ nhanh để nướng cả sân.',
  kn: {
    chammuc: { ten: 'Chấm Mực', k: 'p', suc: 145, to: 'e', cuop: 10 },
    xinchu: { ten: 'Xin Chữ', k: 'p', suc: 205, to: 'e', ket: 25, gia: { no: 25 } },
    vaymuc: { ten: 'Vẩy Mực', k: 'p', suc: 135, to: 'E', gay: [['cay', 60, 2]], gia: { no: 35 } },
    muabut: { ten: 'Múa Bút', k: 'p', suc: 465, to: 'e', ket: 35, ult: 1 },
    quatnan: { ten: 'Phẩy Quạt Nan', k: 'p', suc: 135, to: 'e', noM: 8 },
    loakinh: { ten: 'Loá Kính Phơi Nắng', k: 'p', suc: 185, to: 'e', gay: [['cay', 75, 2]], noM: 10, cd: 2 },
    gioman: { ten: 'Gió Mặn Phơi Giàn', k: 'p', suc: 135, to: 'E', gay: [['uot', 80, 2]], cd: 3 },
    nuongmuc: { ten: 'Nướng Thơm Lừng', k: 'p', suc: 225, to: 'E', noM: 20, ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    chammuc: 'Mực Nghiên quẹt ngòi bút vào một địch gây {suc}, đồng thời cướp 10 nộ của mục tiêu.',
    xinchu: 'Mực tốn 25 nộ vung nét chữ lên một địch, gây {suc}. Nếu mục tiêu còn dưới nửa máu, gây thêm 25% sát thương.',
    vaymuc: 'Mực tốn 35 nộ vẩy nghiên mực lên mọi địch, gây {suc} và có {gay.cay} khả năng gây Cay mắt {luot.cay} (giảm {fx.cay} sát thương đánh ra).',
    muabut: 'Ngòi bút lông múa tít phóng nét mực vào một địch gây {suc}. Nếu mục tiêu còn dưới nửa máu, gây thêm 35% sát thương.',
    quatnan: 'Mực Một Nắng phẩy chiếc quạt nan thổi luồng gió biển vào một địch gây {suc}. Nhịp quạt mát tay giúp bản thân nhận thêm {noM} nộ.',
    loakinh: 'Đôi kính râm phản chiếu ánh mặt trời loá thẳng vào một địch gây {suc} và tăng cho bản thân {noM} nộ. Ánh nắng chói có {gay.cay} khả năng khiến địch Cay mắt {luot.cay}, giảm {fx.cay} sát thương đánh ra.',
    gioman: 'Rung giàn phơi rồi phất quạt nan tung làn gió muối biển quét khắp cả ba đối phương, gây {suc}. Cơn sóng mặn có {gay.uot} khả năng làm địch Ướt {luot.uot}, chịu thêm {fx.uot} sát thương hệ Điện.',
    nuongmuc: 'Mực toả khói nướng thiêu đốt mọi địch gây {suc}, đồng thời tự nhận {noM} nộ.'
  }
};

KIT.chuoi = {
  kieu: 3,
  y: 'Tự lột vỏ mất máu để quật chậm và quét cả đám không cần chờ, dùng hút máu bù lại phần tiêu hao.',
  kn: {
    nemvo: { ten: 'Ném Vỏ', k: 'c', suc: 185, to: 'e', gay: [['cham', 30, 2]] },
    votron: { ten: 'Vỏ Trơn', k: 'c', suc: 200, to: 'e', gay: [['cham', 80, 2]], gia: { mau: 8 } },
    quatla: { ten: 'Quật Tàu Lá', k: 'c', suc: 175, to: 'E', gia: { mau: 16 } },
    rungbuong: { ten: 'Rụng Cả Buồng', k: 'c', suc: 145, to: 'r3', hut: 35, ult: 1 },
    tebuot: { ten: 'Mát Tê Răng', k: 'c', suc: 365, to: 'E', gay: [['cham', 80, 2]], ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    nemvo: 'Bắp Chuối ném mảnh vỏ vào chân một địch, gây {suc} và có {gay.cham} khả năng gây Chậm {luot.cham} (giảm {fx.cham} Tốc).',
    votron: 'Bắp Chuối tự mất 8% máu tối đa (không tự gục, không kích bị động) để trải bẫy vỏ trơn dưới chân một địch, gây {suc} và có {gay.cham} khả năng gây Chậm {luot.cham} (giảm {fx.cham} Tốc).',
    quatla: 'Bắp Chuối tự mất 16% máu tối đa (không tự gục, không kích bị động) xé tàu lá quật khắp sân địch, gây {suc} lên mọi địch.',
    rungbuong: 'Cả buồng chuối trút 3 cú đập ngẫu nhiên vào phe địch, mỗi cú gây {suc} và hút 35% sát thương thành máu cho bản thân.',
    tebuot: 'Hơi lạnh kem chuối phủ khắp sân địch, gây {suc} lên mọi địch và có {gay.cham} khả năng gây Chậm {luot.cham} (giảm {fx.cham} Tốc).'
  }
};

KIT.trau = {
  kieu: 10,
  y: 'Đánh hút máu mạnh hơn vào địch đang dính hiệu ứng xấu, mời trầu thưởng thêm khi đồng đội vừa hồi máu.',
  kn: {
    quetvoi: { ten: 'Quệt Vôi', k: 'p', suc: 115, to: 'e', hut: 25, khi: ['dich_dinh_xau', { suc: 25 }] },
    caymoi: { ten: 'Cay Môi', k: 'p', suc: 160, to: 'e', hut: 45, khi: ['dich_dinh_xau', { suc: 40, gay: [['cay', 60, 2]] }], cd: 2 },
    moitrau: { ten: 'Mời Trầu', to: 'a', hoi: 19, cho: [['hang', 2]], khi: ['ban_vua_hoi', { hoi: 8, no: 10 }], cd: 3 },
    canhphuong: { ten: 'Cánh Phượng', to: 'A', hoi: 21, khien: 12, cho: [['nhanh', 2]], ult: 1 },
    quettrau: { ten: 'Quết Trầu Đỏ', k: 'p', suc: 380, to: 'e', hut: 45, ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    quetvoi: 'Trầu Têm quệt vệt vôi lên một địch gây {suc} và hút 25% sát thương thành máu. Nếu mục tiêu đang dính hiệu ứng xấu, sát thương tăng lên 140% Phép.',
    caymoi: 'Vị trầu cay đánh vào một địch gây {suc} và hút 45% sát thương thành máu. Nếu mục tiêu đang dính hiệu ứng xấu, sát thương tăng lên 200% Phép và có 60% khả năng gây Cay mắt 2 lượt (giảm {fx.cay} sát thương đánh ra).',
    moitrau: 'Trầu mời một đồng đội miếng trầu têm, hồi {hoi} máu tối đa và cho Hăng 2 lượt (tăng {fx.hang} sát thương đánh ra). Nếu đồng đội đó vừa được hồi máu trước đó, lượng hồi tăng lên 27% máu tối đa và cộng thêm 10 nộ cho người đó.',
    canhphuong: 'Lá trầu cánh phượng chăm sóc cả đội, hồi {hoi} máu tối đa, dựng khiên {khien} máu tối đa và cho mọi đồng đội Lộng gió 2 lượt (tăng {fx.nhanh} Tốc).',
    quettrau: 'Cụ Trầu giáng cú quết trầu đỏ vào một địch, gây {suc} và hút 45% sát thương thành máu.'
  }
};

KIT.loa = {
  kieu: 11,
  y: 'Chỉ một ô đánh nhẹ, hai ô còn lại không gây sát thương mà chuyên moi nộ, đẩy lượt địch và kéo nhịp cả đội.',
  kn: {
    aloalo: { ten: 'A Lô A Lô', k: 'p', suc: 95, to: 'e', no: 6 },
    tiendien: { ten: 'Thu Tiền Điện', to: 'e', cuop: 35, day: 1, cd: 2, doi: 1 },
    namgio: { ten: 'Năm Giờ Sáng', to: 'A', cho: [['nhanh', 2]], sach: 1, no: 18, cd: 3 },
    caphuong: { ten: 'Cả Phường Ơi', k: 'p', suc: 165, to: 'E', gay: [['te', 30, 1]], ult: 1 },
    banhkhuc: { ten: 'Bánh Khúc Đây', to: 'A', hoi: 39, no: 20, ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    aloalo: 'Loa Con thử tiếng vang vào một địch gây {suc}, đồng thời cộng {no} nộ cho cả đội.',
    tiendien: 'Loa réo tên thu tiền, cướp 35 nộ của một địch và đẩy nó xuống cuối hàng chờ.',
    namgio: 'Tiếng loa buổi sớm vang khắp xóm, cho cả đội Lộng gió 2 lượt (tăng {fx.nhanh} Tốc), gỡ sạch hiệu ứng xấu và cộng {no} nộ.',
    caphuong: 'Loa vặn hết cỡ quét âm thanh lên mọi địch, gây {suc} và có {gay.te} khả năng gây Tê {luot.te} (mất lượt kế tiếp, sau đó miễn Tê và Ngủ gật {fx.te}).',
    banhkhuc: 'Tiếng rao bánh khúc nóng vang lên, hồi {hoi} máu tối đa và cộng {no} nộ cho cả đội.'
  }
};

KIT.coc = {
  kieu: 3,
  y: 'Trả bằng máu của mình để dựng khiên gai phản đòn và gõ trống giật sét liên tục không cần chờ.',
  kn: {
    luoidai: { ten: 'Lưỡi Dài', k: 'c', suc: 200, to: 'e', gay: [['uot', 40, 2]] },
    nghienrang: { ten: 'Nghiến Răng', to: 's', khien: 25, tu: [['gai', 2]], noM: 10, gia: { mau: 8 } },
    trongtroi: { ten: 'Gõ Trống Trời', k: 'c', suc: 135, to: 'E', gay: [['te', 20, 1]], gia: { mau: 12 } },
    kientroi: { ten: 'Kiện Trời', k: 'c', suc: 520, to: 'e', gay: [['te', 50, 1]], ult: 1 },
    muatrut: { ten: 'Mưa Như Trút', k: 'c', suc: 185, to: 'E', gay: [['uot', 100, 3]], khien: 13, ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    luoidai: 'Cóc Tía phóng lưỡi dài quất một địch, gây {suc} và có {gay.uot} khả năng gây Ướt {luot.uot} (dập tắt Bỏng, chịu thêm {fx.uot} sát thương hệ Điện).',
    nghienrang: 'Cóc tự mất 8% máu tối đa (không tự gục, không kích bị động) để tự dựng khiên {khien} máu tối đa, bật Dội đòn 2 lượt (phản lại {fx.gai} sát thương cho kẻ đánh trúng) và nhận {noM} nộ.',
    trongtroi: 'Cóc tự mất 12% máu tối đa (không tự gục, không kích bị động) nện mặt trống trời, gây {suc} lên mọi địch và có {gay.te} khả năng gây Tê {luot.te} (mất lượt kế tiếp, sau đó miễn Tê và Ngủ gật {fx.te}).',
    kientroi: 'Cậu Ông Trời gọi tia thiên lôi giáng xuống một địch, gây {suc} và có {gay.te} khả năng gây Tê {luot.te} (mất lượt kế tiếp, sau đó miễn Tê và Ngủ gật {fx.te}).',
    muatrut: 'Cóc gọi cơn mưa rào trút xuống mọi địch gây {suc}, chắc chắn gây Ướt {luot.uot} (dập tắt Bỏng, chịu thêm {fx.uot} sát thương hệ Điện) và tự dựng khiên {khien} máu tối đa.'
  }
};

KIT.heo = {
  kieu: 2,
  y: 'Ủi mõm và bỏ ống để dành dấu Xu trong bụng rồi lăn lông lốc xả sạch xu quét cả đám địch.',
  kn: {
    uimom: { ten: 'Ủi Mõm', k: 'c', suc: 190, to: 'e', gay: [['nut', 25, 2]], tich: ['xu', 1] },
    boong: { ten: 'Bỏ Ống', to: 's', khien: 27, noM: 20, tich: ['xu', 2], cd: 2 },
    lanlongloc: { ten: 'Lăn Lông Lốc', k: 'c', suc: 165, to: 'E', gay: [['nut', 45, 2]], xa: ['xu', 25], cd: 3 },
    dapheo: { ten: 'Đập Heo', k: 'c', suc: 295, to: 'E', noM: 20, ult: 1 },
    xuban: { ten: 'Xu Bắn Tứ Tung', k: 'c', suc: 160, to: 'r4', no: 10, ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    uimom: 'Heo Đất ủi mõm vào một địch gây {suc}, có {gay.nut} khả năng gây Nứt giáp {luot.nut} (giảm {fx.nut} Giáp và Kháng) và tích 1 dấu Xu (tối đa 5 dấu).',
    boong: 'Heo đút tiền vào bụng, tự dựng khiên {khien} máu tối đa, nhận {noM} nộ và tích 2 dấu Xu.',
    lanlongloc: 'Heo Đất cuộn tròn lăn qua mọi địch gây {suc} và có {gay.nut} khả năng gây Nứt giáp {luot.nut} (giảm {fx.nut} Giáp và Kháng). Xả toàn bộ dấu Xu đang giữ, tăng thêm 25% Công cho mỗi dấu.',
    dapheo: 'Heo Đất đập vỡ vỏ văng tiền xu khắp sân địch gây {suc} lên mọi địch, đồng thời tự nhận {noM} nộ.',
    xuban: 'Đồng xu từ bụng heo bắn ra 4 phát ngẫu nhiên vào phe địch, mỗi phát gây {suc}, đồng thời cộng {no} nộ cho cả đội.'
  }
};

KIT.coi = {
  kieu: 9,
  y: 'Nối nhịp hai bước từ Nghiến Hạt sang Xay Hai Vòng hoặc Đè Thớt vào cùng một mục tiêu để nghiền nát.',
  kn: {
    nghienhat: { ten: 'Nghiến Hạt', k: 'c', suc: 165, to: 'e', ket: 20 },
    xayhai: { ten: 'Xay Hai Vòng', k: 'c', suc: 110, to: 'e', lan: 2, sau: ['nghienhat', { suc: 25, xuyen: 20, cung_dich: 1 }], cd: 2 },
    dethot: { ten: 'Đè Thớt', k: 'c', suc: 235, to: 'e', gay: [['cham', 60, 2]], sau: ['nghienhat', { suc: 55, gay: [['nut', 75, 2]], cung_dich: 1 }], cd: 3 },
    xaytoiben: { ten: 'Xay Tới Bến', k: 'c', suc: 125, to: 'e', lan: 4, ult: 1 },
    giatoi: { ten: 'Giã Tới Khuya', k: 'c', suc: 240, to: 'e', lan: 2, gay: [['nut', 70, 2]], ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    nghienhat: 'Cối Đá nghiến vào một địch gây {suc}. Nếu mục tiêu còn dưới nửa máu, gây thêm 20% sát thương.',
    xayhai: 'Cối xoay hai vòng liên tiếp nghiền một địch, mỗi vòng gây {suc}. Nếu dùng ngay sau Nghiến Hạt vào cùng mục tiêu, mỗi vòng tăng lên 135% Công và xuyên 20% Giáp.',
    dethot: 'Thớt đá giáng thẳng xuống một địch gây {suc} và có {gay.cham} khả năng gây Chậm {luot.cham} (giảm {fx.cham} Tốc). Nếu dùng ngay sau Nghiến Hạt vào cùng mục tiêu, sát thương tăng lên 290% Công và có 75% khả năng gây Nứt giáp 2 lượt (giảm {fx.nut} Giáp và Kháng).',
    xaytoiben: 'Cối quay nghiền liên tiếp 4 vòng vào một địch, mỗi vòng gây {suc}.',
    giatoi: 'Chày gỗ nện liền 2 nhát vào một địch, mỗi nhát gây {suc} và có {gay.nut} khả năng gây Nứt giáp {luot.nut} (giảm {fx.nut} Giáp và Kháng).'
  }
};

KIT.mocau = {
  kieu: 1,
  y: 'Ba ô đều không phải chờ, xoay tay linh hoạt giữa ru ngủ, phá khiên xoá phép và kéo lượt cứu đội.',
  kn: {
    phephay: { ten: 'Phe Phẩy', k: 'p', suc: 155, to: 'e', gay: [['ngu', 15, 1]] },
    quatnguoc: { ten: 'Quạt Ngược', k: 'p', suc: 165, to: 'e', pha: 1, tan: 1 },
    keomo: { ten: 'Kéo Mo', to: 'a', hoi: 6, khien: 6, nhanh: 1 },
    chintrau: { ten: 'Ba Bò Chín Trâu', k: 'p', suc: 205, to: 'E', noM: 20, ult: 1 },
    chemua: { ten: 'Che Mưa Che Gió', to: 'A', khien: 34, sach: 1, tu: [['gong', 2]], ult: 1 }
  },
  bidong: { ten: 'Phú Ông Xin Đổi', mo: 'Đầu mỗi lượt của mình, có 35% khả năng nhận gió thuận giúp kỹ năng dùng trong lượt đó tăng 25% sát thương, lượng hồi máu hoặc lượng khiên.' },
  bidong2: null,
  ke: {
    phephay: 'Mo Cau phe phẩy làn gió ru một địch, gây {suc} và có {gay.ngu} khả năng gây Ngủ gật {luot.ngu} (mất lượt, bị đánh trúng sẽ tỉnh ngay).',
    quatnguoc: 'Mo Cau hất ngược gió quật một địch gây {suc}, phá sạch khiên và xoá hết hiệu ứng tốt trên mục tiêu.',
    keomo: 'Mo Cau kéo một đồng đội lên trước, hồi {hoi} máu tối đa, dựng khiên {khien} máu tối đa và cho đồng đội đó đi ngay lượt kế tiếp.',
    chintrau: 'Làn gió quạt mo hoá đàn ba bò chín trâu quét qua mọi địch gây {suc}, đồng thời tự nhận {noM} nộ.',
    chemua: 'Tấm áo tơi lá cau xoè che cả đội, dựng khiên {khien} máu tối đa, gỡ sạch hiệu ứng xấu cho mọi đồng đội và tự bật Chắn đòn 2 lượt (hút mọi đòn đơn của địch về mình).'
  }
};

KIT.lac = {
  kieu: 12,
  y: 'Giữ khung chờ chuẩn quen thuộc để đánh chí mạng, tự tăng tốc lượn vòng và gõ trống tiếp Hăng cho đội.',
  kn: {
    modong: { ten: 'Mỏ Đồng', k: 'c', suc: 85, to: 'e', chi: 10 },
    luonvong: { ten: 'Lượn Vòng', k: 'c', suc: 115, to: 'e', tu: [['nhanh', 2]], cd: 2 },
    trongdong: { ten: 'Nhịp Trống', to: 'A', khien: 5, cho: [['hang', 2]], cd: 3 },
    danchim: { ten: 'Đàn Chim Về', k: 'c', suc: 102, to: 'r4', chi: 15, ult: 1 },
    rangno: { ten: 'Nổ Lách Tách', k: 'c', suc: 130, to: 'r5', gay: [['nghen', 25, 2]], ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    modong: 'Lạc Non lao tới mổ mỏ đồng vào một địch, gây {suc} với thêm 10% tỉ lệ chí mạng.',
    luonvong: 'Lạc sải cánh lượn vòng chém qua một địch, gây {suc} và tự nhận Lộng gió 2 lượt (tăng {fx.nhanh} Tốc).',
    trongdong: 'Tiếng trống đồng ngân vang dựng khiên {khien} máu tối đa và cho cả đội Hăng 2 lượt (tăng {fx.hang} sát thương đánh ra).',
    danchim: 'Đàn chim lạc sà xuống mổ 4 phát ngẫu nhiên vào phe địch, mỗi phát gây {suc} với thêm 15% tỉ lệ chí mạng.',
    rangno: 'Hạt lạc rang nổ tung bắn 5 phát ngẫu nhiên vào phe địch, mỗi phát gây {suc} và có {gay.nghen} khả năng gây Nghẹn {luot.nghen} (tạm khoá kỹ năng 2 và 3).'
  }
};

KIT.tivi = {
  kieu: 1,
  y: 'Ba ô đều không phải chờ, xoay kênh liên tục giữa ru ngủ, giật tê và xoay ăng ten tăng tốc đội.',
  kn: {
    votivi: { ten: 'Vỗ Một Cái', k: 'p', suc: 150, to: 'e', gay: [['ngu', 15, 1]] },
    nhieuhat: { ten: 'Nhiễu Hạt', k: 'p', suc: 125, to: 'e', gay: [['te', 20, 1]] },
    anten: { ten: 'Xoay Ăng Ten', to: 'A', khien: 5, cho: [['nhanh', 2]], no: 5 },
    dutsong: { ten: 'Đứt Sóng', k: 'p', suc: 495, to: 'e', gay: [['te', 65, 1]], ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    votivi: 'Tivi Lồi vỗ bộp phát sóng vào một địch, gây {suc} và có {gay.ngu} khả năng gây Ngủ gật {luot.ngu} (mất lượt, bị đánh trúng sẽ tỉnh ngay).',
    nhieuhat: 'Màn hình loé tuyết trắng phóng tia nhiễu vào một địch, gây {suc} và có {gay.te} khả năng gây Tê {luot.te} (mất lượt kế tiếp, sau đó miễn Tê và Ngủ gật {fx.te}).',
    anten: 'Hai râu ăng ten xoay bắt sóng, dựng khiên {khien} máu tối đa, cho cả đội Lộng gió 2 lượt (tăng {fx.nhanh} Tốc) và cộng {no} nộ.',
    dutsong: 'Màn hình phóng luồng điện đứt sóng vào một địch, gây {suc} và có {gay.te} khả năng gây Tê {luot.te} (mất lượt kế tiếp, sau đó miễn Tê và Ngủ gật {fx.te}).'
  }
};

KIT.voi = {
  kieu: 2,
  y: 'Gõ nắp và mím miệng tích lớp cặn vôi rồi xả Vôi Ăn Da để ăn mòn Nứt giáp kéo dài hơn.',
  kn: {
    gonap: { ten: 'Gõ Nắp', k: 'p', suc: 175, to: 'e', gay: [['nut', 30, 2]], tich: ['voi', 1] },
    voianda: { ten: 'Vôi Ăn Da', k: 'p', suc: 215, to: 'e', gay: [['nut', 100, 1]], xa: ['voi', 20], xa_luot: ['nut', 1], cd: 2 },
    mimmieng: { ten: 'Mím Miệng', to: 's', khien: 29, noM: 20, tich: ['voi', 2], cd: 3 },
    dovoi: { ten: 'Đổ Vôi', k: 'p', suc: 285, to: 'E', gay: [['nghen', 60, 2]], ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    gonap: 'Ông Bình Vôi gõ nắp sành dội sóng vào một địch gây {suc}, có {gay.nut} khả năng gây Nứt giáp {luot.nut} (giảm {fx.nut} Giáp và Kháng) và tích 1 dấu Vôi (tối đa 5 dấu).',
    voianda: 'Bình hất cục vôi vào một địch gây {suc} và chắc chắn gây Nứt giáp {luot.nut} (giảm {fx.nut} Giáp và Kháng). Xả toàn bộ dấu Vôi đang giữ, mỗi dấu tăng thêm 20% Phép và kéo dài Nứt giáp thêm 1 lượt (tối đa thêm 3 lượt).',
    mimmieng: 'Ông Bình Vôi mím chặt miệng bình, tự dựng khiên {khien} máu tối đa, nhận {noM} nộ và tích 2 dấu Vôi.',
    dovoi: 'Cả bình vôi nghiêng mình trút lớp vôi khắp sân địch, gây {suc} lên mọi địch và có {gay.nghen} khả năng gây Nghẹn {luot.nghen} (tạm khoá kỹ năng 2 và 3).'
  }
};

KIT.taudien = {
  kieu: 4,
  y: 'Rút trực tiếp từ thanh nộ chung của cả đội để giật điện hai địch hoặc đón đồng đội lên toa đi trước không cần chờ.',
  ten: ['Tàu Leng Keng', 'Tàu Sắt Bờ Hồ'],
  ten2: 'Tàu Đêm Sáng Đèn',
  el: ['sat', 'dien'],
  st: [1050, 115, 185, 195, 165, 130],
  st2: [950, 110, 215, 175, 160, 150],
  vai: ['Tiếp lửa, xoay nộ chung và kéo lượt cho đội.', 'Tích thanh nộ chung dài hơn để đánh điện mạnh và nhanh.'],
  ta: 'Chiếc toa tàu điện cổ chạy dọc phố xưa, tiếng chuông leng keng gọi cả đội gom chung một bầu khí thế.',
  ta2: 'Chuyến tàu đêm cuối ngày bật sáng đèn pha vàng rực, gom đầy điện trên đường ray để phóng nhanh xé gió.',
  duyen: {
    voi: 'loa',
    ten: 'Tiếng Phố Cổ',
    ta: 'Một đứa leng keng trên đường ray, một đứa ra rả trên cột điện, đi cùng nhau là cả góc phố rộn ràng.'
  },
  keu: 'Leng keng... keng!',
  hinh: {
    goc: 'Khối hộp chữ nhật bo tròn góc kiểu toa tàu điện mini đặt trên bốn bánh sắt ngắn, nóc gắn cần tiếp điện hình chữ V nhỏ. Mặt nằm ngay kính lái phía trước với hai đèn pha tròn làm mắt và khe gió làm miệng cười, chất liệu tôn sơn cũ hơi bóng, nhận ra từ xa nhờ quả chuông đồng treo dưới gầm mũi.',
    nhanh1: 'Thân toa dài và vững hơn với mái cong hai tầng, viền đồng dày quanh cửa sổ, bánh sắt to chắc nịch và biển tuyến số cổ đặt ngay trên trán.',
    nhanh2: 'Dáng thon gọn nghiêng nhẹ về trước như đang tăng tốc, đèn pha trước phồng lớn toả sáng vàng đậm, hai bên sườn gắn thêm dải dây điện phát tia xanh dương.',
    mau: 'Đỏ gạch sơn cũ phối nóc kem ngà, viền đồng thau và tia điện xanh lam sáng.',
    di: 'Lắc lư nhịp nhàng qua lại trên hai thanh ray ngắn tự hiện dưới bánh, chuông trước mũi đung đưa.',
    danh: 'Nhướn mũi toa lắc mạnh làm chuông reo vang hoặc phóng tia điện tách tách từ cần tiếp điện trên nóc.',
    cuoi: 'Đèn pha loé rực, cả toa lướt vèo một vòng kéo theo vệt ray sáng và chùm tia sét chạy dọc thân tàu.'
  },
  kn: {
    taudien_chuong: { ten: 'Gõ Chuông Leng Keng', k: 'p', suc: 135, to: 'e', no: 10 },
    taudien_xetdien: { ten: 'Xẹt Dây Điện', k: 'p', suc: 145, to: '2', gay: [['te', 20, 1]], gia: { no: 35 } },
    taudien_lenben: { ten: 'Đón Lên Toa', to: 'a', khien: 14, cho: [['hang', 2]], nhanh: 1, gia: { no: 25 } },
    taudien_chayngang: { ten: 'Chạy Qua Phố Cổ', to: 'A', khien: 15, cho: [['nhanh', 2], ['hang', 2]], no: 15, ult: 1 },
    taudien_luongdien: { ten: 'Toàn Tuyến Chập Điện', k: 'p', suc: 195, to: 'E', gay: [['te', 25, 1]], ult: 1 }
  },
  bidong: {
    ten: 'Chung Một Chuyến', ap: 'minh',
    mo: 'Cả {ta} dùng chung một thanh nộ tối đa 100. Lượng nộ cộng cho cả {ta} chỉ tính một lần vào thanh chung; đồng đội nào cũng có thể rút từ đó để dùng chiêu.'
  },
  bidong2: {
    ten: 'Chuyến Cuối Tăng Ga', ap: 'minh',
    mo: 'Cả {ta} dùng chung một thanh nộ tối đa 150 (nộ cho cả {ta} chỉ tính một lần). Khi thanh nộ chung trên 80, cả {ta} gây thêm 12% sát thương.'
  },
  ke: {
    taudien_chuong: 'Tàu Leng Keng rung chuông đồng đánh một địch gây {suc}, đồng thời cộng {no} nộ vào thanh nộ chung.',
    taudien_xetdien: 'Tàu tốn 35 nộ từ thanh nộ chung quẹt điện trúng 2 địch, gây {suc} và có {gay.te} khả năng gây Tê {luot.te} (mất lượt kế tiếp, sau đó miễn Tê và Ngủ gật {fx.te}).',
    taudien_lenben: 'Tàu tốn 25 nộ từ thanh nộ chung đón một đồng đội lên toa, dựng khiên {khien} máu tối đa, cho Hăng 2 lượt (tăng {fx.hang} sát thương đánh ra) và cho đồng đội đó đi ngay lượt kế tiếp.',
    taudien_chayngang: 'Tàu kéo chuông chạy dọc hàng ngũ dựng khiên {khien} máu tối đa, cho cả đội Lộng gió 2 lượt (tăng {fx.nhanh} Tốc) cùng Hăng 2 lượt (tăng {fx.hang} sát thương đánh ra), đồng thời cộng {no} nộ vào thanh nộ chung.',
    taudien_luongdien: 'Cần tiếp điện phóng luồng sét dọc đường ray quét qua mọi địch, gây {suc} và có {gay.te} khả năng gây Tê {luot.te} (mất lượt kế tiếp, sau đó miễn Tê và Ngủ gật {fx.te}).'
  }
};

KIT.phich = {
  kieu: 5,
  y: 'Trữ sẵn 3 suất Rót Nước Sôi để dội Bỏng liên tiếp rồi chờ ruột phích đun nạp lại chậm rãi.',
  kn: {
    batnut: { ten: 'Bật Nút', k: 'p', suc: 125, to: 'e', gay: [['bong', 35, 2]] },
    rotnuoc: { ten: 'Rót Nước Sôi', k: 'p', suc: 160, to: 'e', gay: [['bong', 100, 3]], suat: { co: 3, nap: 4 } },
    giunhiet: { ten: 'Giữ Nhiệt', to: 'A', khien: 6, cho: [['hoi', 2]], cd: 3 },
    soiuc: { ten: 'Sôi Ùng Ục', k: 'p', suc: 230, to: 'E', gay: [['bong', 75, 2]], ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    batnut: 'Phích Hoa bật nút bần bắn tia nước nóng vào một địch, gây {suc} và có {gay.bong} khả năng gây Bỏng {luot.bong} (cuối mỗi lượt mất {fx.bong} máu tối đa).',
    rotnuoc: 'Phích rót dòng nước sôi vào một địch, gây {suc} và chắc chắn gây Bỏng {luot.bong} (cuối mỗi lượt mất {fx.bong} máu tối đa). Có sẵn 3 suất dùng liên tiếp, mỗi 4 lượt nạp lại 1 suất.',
    giunhiet: 'Phích toả hơi ấm đều khắp đội, dựng khiên {khien} máu tối đa và cho mọi đồng đội Hồi 2 lượt (cuối mỗi lượt hồi {fx.hoi} máu tối đa).',
    soiuc: 'Nước sôi bật nắp phun khắp sân địch, gây {suc} lên mọi địch và có {gay.bong} khả năng gây Bỏng {luot.bong} (cuối mỗi lượt mất {fx.bong} máu tối đa).'
  }
};

KIT.phoi = {
  kieu: 5,
  y: 'Tận dụng đi đầu tiên lúc vào trận để xả hết 2 suất Tay Áo Quất thật sớm rồi chờ gió nạp rất lâu.',
  kn: {
    kepphoi: { ten: 'Kẹp Phơi', k: 'c', suc: 80, to: 'e', chi: 10 },
    tayao: { ten: 'Tay Áo Quất', k: 'c', suc: 65, to: 'e', lan: 2, chi: 15, suat: { co: 2, nap: 5 } },
    giatkep: { ten: 'Gió Giật Kẹp', to: 's', khien: 7, tu: [['ne', 2]], noM: 15, cd: 3 },
    bayday: { ten: 'Bay Cả Dây', k: 'c', suc: 95, to: 'r4', pha: 1, ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    kepphoi: 'Dây Phơi bật kẹp gỗ kẹp vào một địch, gây {suc} với thêm 10% tỉ lệ chí mạng.',
    tayao: 'Hai ống tay áo quất liền 2 nhát vào một địch, mỗi nhát gây {suc} với thêm 15% tỉ lệ chí mạng. Có sẵn 2 suất dùng liên tiếp, mỗi 5 lượt nạp lại 1 suất.',
    giatkep: 'Gió giật mạnh làm dây phơi chao lên cao, tự dựng khiên {khien} máu tối đa, nhận Né 2 lượt (tránh hoàn toàn 1 đòn đánh kế tiếp) và nhận {noM} nộ.',
    bayday: 'Cơn gió cuốn cả dây quần áo quật 4 cú ngẫu nhiên vào phe địch, mỗi cú gây {suc} và phá sạch khiên mục tiêu.'
  }
};

KIT.matna = {
  kieu: 6,
  y: 'Lật qua lại giữa Mặt Cười tiếp lửa đội và Mặt Dữ đánh phép, canh đúng lúc trời tối đi trước.',
  ten: ['Mặt Nạ Giấy Bồi', 'Mặt Nạ Ông Địa'],
  ten2: 'Mặt Nạ Tuồng Đêm',
  el: ['dem', 'via'],
  st: [920, 106, 205, 145, 185, 175],
  st2: [860, 108, 225, 135, 175, 185],
  vai: ['Tiếp lửa, lật mặt giữa hỗ trợ nộ và quấy phép theo nhịp đêm.', 'Tận dụng lúc trời tối đi trước để lật Mặt Dữ dồn phép chí tử.'],
  ta: 'Chiếc mặt nạ bồi từ nhiều lớp giấy báo phết hồ nếp, cứ đêm xuống lại bay lơ lửng dẫn hội đi trước.',
  ta2: 'Mặt nạ vẽ nét tuồng cổ sắc lẹm, hễ đèn tắt trời tối là lộ đôi mắt trợn đầy uy lực trên sân khấu.',
  duyen: {
    voi: 'den',
    ten: 'Hội Đêm Trung Thu',
    ta: 'Đèn lồng thắp sáng lối đi còn mặt nạ giấy bồi dẫn đầu đoàn múa, gặp nhau là rước hội thâu đêm.'
  },
  keu: 'Hì hì... hừ!',
  hinh: {
    goc: 'Khối bán cầu dẹt hình mặt nạ tròn hơi bầu lơ lửng không chân, hai bên buộc hai dải dây vải đỏ bay nhẹ. Chính bề mặt trước là khuôn mặt vẽ nét bút lông mộc mạc, chất liệu giấy bồi sần nhẹ phết sơn mờ, nhìn từ xa nổi bật bởi đôi má tròn đỏ chót và viền giấy hơi nhăn.',
    nhanh1: 'Khuôn mặt phúng phính rộng ngang hơn, đầu đội chiếc khăn vấn xanh gọn gàng, miệng cười ngoác rộng và cầm thêm chiếc quạt giấy nhỏ lơ lửng bên cạnh.',
    nhanh2: 'Dáng mặt nạ dài và góc cạnh hơn với chỏm mũ tuồng gắn hai cọng lông trĩ cong vút vươn cao, hai bên mặt chia rõ mảng trắng đen sắc nét.',
    mau: 'Trắng phấn giấy bồi phối đỏ son, viền đen mực tàu và điểm vàng nghệ.',
    di: 'Bồng bềnh lướt nhẹ trong không trung, lúc vui thì nghiêng đầu lắc lư theo nhịp trống.',
    danh: 'Lao vòng cung về trước rồi xoay phắt mặt nạ phát ra luồng khói mực hoặc ánh sáng đêm.',
    cuoi: 'Lơ lửng lên cao xoay tít đổi liên tiếp nhiều biểu cảm trong ánh trăng mờ rồi hạ xuống giáng sóng phép.'
  },
  kn: {
    matna_cuoimim: { ten: 'Cười Mỉm', k: 'p', suc: 135, to: 'e', no: 6, dang2: { k: 'p', suc: 155, to: 'e', gay: [['cay', 35, 2]] } },
    matna_latmat: { ten: 'Lật Mặt', to: 's', dang: 1, tu: [['hang', 2]], noM: 10, cd: 1, dang2: { to: 's', dang: 1, tu: [['ne', 1]], no: 10, cd: 1 } },
    matna_muadem: { ten: 'Múa Đêm Rằm', to: 'A', cho: [['hang', 2]], no: 12, cd: 3, doi: 1, dang2: { k: 'p', suc: 150, to: 'E', gay: [['nghen', 45, 2]], cd: 3 } },
    matna_hoadia: { ten: 'Ông Địa Mở Hội', to: 'A', hoi: 18, cho: [['hang', 2], ['nhanh', 2]], no: 15, ult: 1 },
    matna_tuongco: { ten: 'Trợn Mắt Tuồng Cổ', k: 'p', suc: 355, to: 'e', gay: [['nghen', 100, 2]], ult: 1 }
  },
  bidong: {
    ten: 'Trống Lân Nửa Đêm', ap: 'minh',
    mo: 'Cứ mỗi 2 lượt của bản thân, trời đổ tối cho đến lượt tiếp theo của mình: lượt của cả {ta} tới nhanh hơn 15%. Nếu hai bên cùng có thì xét Tốc như bình thường.'
  },
  bidong2: {
    ten: 'Đèn Sân Khấu Tắt', ap: 'minh',
    mo: 'Cứ mỗi 2 lượt của bản thân, trời đổ tối cho đến lượt tiếp theo của mình: lượt của cả {ta} tới nhanh hơn 15%, còn kỹ năng của Mặt Nạ gây thêm 25% sát thương.'
  },
  ke: {
    matna_cuoimim: 'Ở dáng Mặt Cười, Mặt Nạ trêu một địch gây {suc} và cộng {no} nộ cho cả đội. Ở dáng Mặt Dữ, gây 155% Phép và có 35% khả năng gây Cay mắt 2 lượt (giảm {fx.cay} sát thương đánh ra).',
    matna_latmat: 'Từ dáng Mặt Cười, lật sang dáng Mặt Dữ để nhận Hăng 2 lượt (tăng {fx.hang} sát thương đánh ra) và {noM} nộ. Từ dáng Mặt Dữ, lật về Mặt Cười để nhận Né 1 lượt (tránh hoàn toàn 1 đòn đánh kế tiếp) và cộng 10 nộ cho cả đội.',
    matna_muadem: 'Ở dáng Mặt Cười, cho cả đội Hăng 2 lượt (tăng {fx.hang} sát thương đánh ra) và cộng {no} nộ. Ở dáng Mặt Dữ, quét phép gây 150% Phép lên mọi địch và có 45% khả năng gây Nghẹn 2 lượt (tạm khoá kỹ năng 2 và 3).',
    matna_hoadia: 'Mặt Nạ Ông Địa phe phẩy quạt gọi hội, hồi {hoi} máu tối đa, cho cả đội Hăng 2 lượt (tăng {fx.hang} sát thương đánh ra), Lộng gió 2 lượt (tăng {fx.nhanh} Tốc) và cộng {no} nộ.',
    matna_tuongco: 'Mặt Nạ Tuồng phóng lớn trợn mắt vào một địch, gây {suc} và chắc chắn gây Nghẹn {luot.nghen} (tạm khoá kỹ năng 2 và 3).'
  }
};

KIT.roinuoc = {
  kieu: 7,
  y: 'Giăng dây ngầm dưới mặt nước gài bẫy rình chiêu cuối của địch để cướp nộ chặn ngay trước khi kịp tung.',
  ten: ['Rối Nước', 'Chú Tễu Thuỷ Đình'],
  ten2: 'Rối Rồng Phun Nước',
  el: ['via', 'nuoc'],
  st: [890, 107, 200, 145, 180, 190],
  st2: [940, 107, 210, 150, 170, 175],
  vai: ['Phá đám, giật dây phá chiêu cuối và đẩy lùi nhịp địch.', 'Tạt ướt cả đám kết hợp giật dây gây rối loạn đội hình địch.'],
  ta: 'Con rối gỗ sung sơn mài nổi nửa thân trên mặt nước, lúc nào cũng giấu sợi dây ngầm chọc phá đối thủ.',
  ta2: 'Đầu rối rồng sơn son thếp vàng lượn sóng trên mặt ao, phun nước xối xả làm rối tung cả thuỷ đình.',
  duyen: {
    voi: 'thung',
    ten: 'Trên Bến Dưới Ao',
    ta: 'Một đứa chèo thúng giữa sông, một đứa múa rối trong thuỷ đình, cứ có nước là bày trò ngay.'
  },
  keu: 'Tùng... tùng... tếu!',
  hinh: {
    goc: 'Khối thân bầu tròn bằng gỗ tạc nổi trên một vòng nước nhỏ gợn sóng, hai tay rời gắn khớp gỗ vung vẩy và hai chỏm tóc đào hai bên đầu. Mặt sơn mài bóng đặt ngay phần đầu tròn với đôi má hây hây cười lém, dễ nhận ra từ xa nhờ chiếc khố đỏ và mặt nước tròn ôm sát chân đế.',
    nhanh1: 'Thân tròn đầy hơn, đội mũ cánh chuồn nhỏ màu vàng, tay cầm thêm chiếc quạt nan đỏ và phần nước quanh đế có thêm vài cánh sen nhỏ nổi bồng bềnh.',
    nhanh2: 'Đổi hẳn sang dáng thân rồng gỗ uốn cong hình chữ S nổi trên mặt sóng, đầu rồng có bờm dựng sơn vàng và râu dài vắt ngược ra sau.',
    mau: 'Gỗ sơn mài bóng màu da ấm, đỏ son, vàng kim trên nền nước xanh ngọc.',
    di: 'Trượt lướt nhẹ trên mặt nước tự mang theo, thân lắc giật cục vui mắt như có sào đẩy bên dưới.',
    danh: 'Vung mạnh hai cánh tay gỗ hoặc xoay thân tạt bắn từng tia nước ngọc về phía trước.',
    cuoi: 'Mặt nước dưới chân sủi bọt dâng cao, sợi dây ánh sáng bật lên trói giật hoặc phun cột nước lớn cuốn ngang sân.'
  },
  kn: {
    roinuoc_quatnuoc: { ten: 'Quạt Nước', k: 'p', suc: 105, to: 'e', gay: [['uot', 35, 2]] },
    roinuoc_giatday: { ten: 'Giăng Dây Ngầm', to: 's', khien: 9, bay: { khi: 'dich_cuoi', giu: 2, lam: { cuop: 35, chan_cuoi: 1 }, hut_han: { noM: 15 } }, cd: 4 },
    roinuoc_teucuoi: { ten: 'Chú Tễu Trêu', k: 'p', suc: 110, to: 'e', gay: [['cay', 50, 2]], day: 1, cd: 3 },
    roinuoc_haoman: { ten: 'Hạ Màn Thuỷ Đình', k: 'p', suc: 305, to: 'e', cuop: 30, gay: [['nghen', 100, 2]], ult: 1 },
    roinuoc_rongphun: { ten: 'Rồng Phun Nước', k: 'p', suc: 195, to: 'E', gay: [['uot', 100, 3]], ult: 1 }
  },
  bidong: {
    ten: 'Giật Dây Ngầm', ap: 'dich',
    mo: 'Đòn đánh đơn của {dich} có 20% khả năng bị Rối Nước giật dây chệch hướng trúng sang một đối phương khác bên {dich}, tối đa 1 lần sau mỗi lượt của bản thân.'
  },
  bidong2: {
    ten: 'Rối Loạn Mặt Ao', ap: 'dich',
    mo: 'Đòn đánh đơn của {dich} có 20% khả năng bị giật dây chệch trúng sang một đối phương khác bên {dich} (tối đa 1 lần sau mỗi lượt của bản thân), đồng thời kẻ vừa đánh bị Ướt 2 lượt (dập tắt Bỏng, chịu thêm 30% sát thương hệ Điện).'
  },
  ke: {
    roinuoc_quatnuoc: 'Rối Nước quạt làn nước ao vào một địch, gây {suc} và có {gay.uot} khả năng gây Ướt {luot.uot} (dập tắt Bỏng, chịu thêm {fx.uot} sát thương hệ Điện).',
    roinuoc_giatday: 'Rối tự dựng khiên {khien} máu tối đa và gài bẫy dây ngầm giữ 2 lượt. Khi một địch định tung chiêu cuối, cướp ngay 35 nộ và chặn đứng chiêu cuối đó (với trùm chỉ giảm một nửa sát thương); hết hạn chưa nổ thì Rối nhận 15 nộ.',
    roinuoc_teucuoi: 'Chú Tễu nhảy lên trêu một địch, gây {suc}, có {gay.cay} khả năng gây Cay mắt {luot.cay} (giảm {fx.cay} sát thương đánh ra) và đẩy nó xuống cuối hàng chờ.',
    roinuoc_haoman: 'Tấm mành tre thuỷ đình sập xuống một địch, gây {suc}, cướp 30 nộ và chắc chắn gây Nghẹn {luot.nghen} (tạm khoá kỹ năng 2 và 3).',
    roinuoc_rongphun: 'Rối Rồng phun luồng nước lớn trùm lên mọi địch, gây {suc} và chắc chắn gây Ướt {luot.uot} (dập tắt Bỏng, chịu thêm {fx.uot} sát thương hệ Điện).'
  }
};

KIT.rom = {
  kieu: 8,
  y: 'Không rút lượt chờ mà dồn sẵn cú Rơm Rặm chờ 4 lượt đã mở từ đầu trận, canh đúng lượt thứ 4 bùng sát thương.',
  kn: {
    rutrom: { ten: 'Rút Rơm', k: 'c', suc: 120, to: 'e', gay: [['cay', 30, 1]] },
    ramrom: { ten: 'Rơm Rặm', k: 'c', suc: 250, to: 'e', gay: [['cay', 100, 2]], cd: 4 },
    trumrom: { ten: 'Trùm Rơm', to: 's', khien: 18, tu: [['gong', 2]], noM: 15, cd: 3 },
    ngarom: { ten: 'Đổ Cả Cây Rơm', k: 'c', suc: 220, to: 'E', gay: [['ngu', 25, 1]], ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    rutrom: 'Cây Rơm rút nắm rơm khô quẹt vào mặt một địch, gây {suc} và có {gay.cay} khả năng gây Cay mắt {luot.cay} (giảm {fx.cay} sát thương đánh ra).',
    ramrom: 'Cây Rơm dồn bó rơm khô quất mạnh vào một địch, gây {suc} và chắc chắn gây Cay mắt {luot.cay} (giảm {fx.cay} sát thương đánh ra).',
    trumrom: 'Cây Rơm xù lớp rơm dày che thân, tự dựng khiên {khien} máu tối đa, bật Chắn đòn 2 lượt (hút mọi đòn đơn của địch về mình) và nhận {noM} nộ.',
    ngarom: 'Cả cây rơm đổ rầm phủ kín mọi địch, gây {suc} và có {gay.ngu} khả năng gây Ngủ gật {luot.ngu} (mất lượt, bị đánh trúng sẽ tỉnh ngay).'
  }
};

KIT.sieuthuoc = {
  kieu: 10,
  y: 'Hồi dồi dào hơn khi đồng đội vừa hồi để ép hồi dư hoá Độc, đồng thời thả Độc chắc chắn vào địch đang dính xấu.',
  ten: ['Siêu Thuốc', 'Siêu Sắc Thuốc Bắc'],
  ten2: 'Siêu Bã Đắng',
  el: ['doc', 'dat'],
  st: [1020, 106, 195, 175, 190, 130],
  st2: [960, 108, 215, 165, 180, 140],
  vai: ['Chăm đàn, phối hợp hồi máu dư để hoá Độc bào địch.', 'Khuếch đại hồi dư cả đội thành Độc và bào mòn địch dính xấu.'],
  ta: 'Chiếc siêu đất nung lúc nào cũng sôi lục bục trên bếp than, thuốc bổ cho nhà mà hơi đắng lại hoá độc cho địch.',
  ta2: 'Siêu thuốc sắc cạn đặc quánh mùi thảo mộc nồng gắt, chỉ một giọt bã rơi ra cũng làm đối thủ bủn rủn.',
  duyen: {
    voi: 'nieu',
    ten: 'Góc Bếp Lửa Hồng',
    ta: 'Niêu đất nấu cơm còn siêu đất sắc thuốc, đứng chung bếp là cả nhà vừa no bụng vừa khỏi ốm.'
  },
  keu: 'Lục... bục... xì!',
  hinh: {
    goc: 'Khối bầu tròn mập mạp hình ấm siêu đất nung có một vòi rót ngắn vểnh lên và tay cầm ngang bên hông, trên đỉnh đậy nắp đất nhỏ có lỗ thoát hơi. Mặt nằm ngay bụng ấm với đôi mắt lim dim hiền lành và vòi rót như cái mũi nhô ra, chất liệu đất nung nhám mịn, dễ nhận ra từ xa nhờ cụm lá thuốc xanh ló ra dưới nắp.',
    nhanh1: 'Thân siêu đầy đặn hơn đặt trên chiếc bếp lò đất nhỏ có ánh than hồng bên dưới, quanh cổ ấm buộc thêm sợi dây lạt và bó thang thuốc giấy đỏ.',
    nhanh2: 'Dáng siêu nghiêng gù thấp hơn, đất nung sẫm màu ám khói đen, nắp ấm kênh lên để lộ làn khói thuốc xanh tím cuồn cuộn bay ra quanh vòi.',
    mau: 'Nâu đất nung ấm, ánh than cam nhạt phối làn hơi thuốc xanh lá ngả tím.',
    di: 'Nhảy bước ngắn lạch cạch theo nhịp nắp ấm rung lên, thỉnh thoảng phì một làn hơi thơm.',
    danh: 'Nghiêng thân rướn vòi phun tia nước thuốc đắng sẫm màu hoặc phà làn khói thảo mộc về phía mục tiêu.',
    cuoi: 'Nắp siêu bật tung khi nước thuốc sôi trào, toả vòng hơi ấm vàng xanh cho đội hoặc trút làn bã thuốc tím đặc phủ khắp sân.'
  },
  kn: {
    sieuthuoc_rotnuoc: { ten: 'Rót Chén Đắng', k: 'p', suc: 135, to: 'e', gay: [['doc', 40, 2]], khi: ['dich_dinh_xau', { gay: [['doc', 100, 2]] }] },
    sieuthuoc_hamthuoc: { ten: 'Hầm Thêm Lửa', to: 'a', hoi: 19, sach: 1, khi: ['ban_vua_hoi', { hoi: 12 }], cd: 2 },
    sieuthuoc_xonghoi: { ten: 'Xông Hơi Thảo Mộc', to: 'A', hoi: 10, cho: [['hoi', 2]], khi: ['minh_duoi_nua', { hoi: 6, khien: 8 }], cd: 3 },
    sieuthuoc_sacba: { ten: 'Sắc Ba Bát Còn Một', to: 'A', hoi: 39, cho: [['hoi', 2]], ult: 1 },
    sieuthuoc_doba: { ten: 'Đổ Bã Thuốc', k: 'p', suc: 165, to: 'E', gay: [['doc', 100, 3]], ult: 1 }
  },
  bidong: {
    ten: 'Thuốc Đắng Giã Tật', ap: 'dich',
    mo: 'Phần hồi máu vượt quá máu tối đa từ kỹ năng của Siêu Thuốc hoá thành 1 lớp Độc 2 lượt lên một đối phương ngẫu nhiên bên {dich} (cuối lượt mất 4% máu tối đa mỗi lớp, tối đa 3 lớp). Mỗi lượt tối đa 1 lớp, không tính hiệu ứng Hồi cuối lượt.'
  },
  bidong2: {
    ten: 'Sắc Cạn Còn Bã', ap: 'dich',
    mo: 'Phần hồi máu vượt quá máu tối đa từ kỹ năng của cả {ta} hoá thành 1 lớp Độc 2 lượt lên một đối phương bên {dich} (cuối lượt mất 4% máu tối đa mỗi lớp, tối đa 3 lớp; mỗi lượt tối đa 1 lớp, không tính Hồi cuối lượt), và mỗi lớp Độc khiến {dich} chịu thêm 5% sát thương.'
  },
  ke: {
    sieuthuoc_rotnuoc: 'Siêu Thuốc nghiêng vòi rót chén nước đắng vào một địch, gây {suc} và có {gay.doc} khả năng gây Độc {luot.doc} (cuối mỗi lượt mất {fx.doc} máu tối đa mỗi lớp, tối đa 3 lớp). Nếu mục tiêu đang dính hiệu ứng xấu, chắc chắn gây Độc 2 lượt.',
    sieuthuoc_hamthuoc: 'Siêu rót bát thuốc nóng cho một đồng đội, hồi {hoi} máu tối đa và gỡ sạch hiệu ứng xấu. Nếu đồng đội đó vừa được hồi máu trước đó, lượng hồi tăng lên 31% máu tối đa.',
    sieuthuoc_xonghoi: 'Làn hơi thảo mộc hồi {hoi} máu tối đa và cho cả đội Hồi 2 lượt (cuối mỗi lượt hồi {fx.hoi} máu tối đa). Khi Siêu Thuốc còn dưới nửa máu, lượng hồi tăng lên 16% máu tối đa và dựng thêm khiên 8% máu tối đa cho cả đội.',
    sieuthuoc_sacba: 'Mẻ thuốc sắc kỹ chia đều cho cả đội, hồi {hoi} máu tối đa và cho mọi đồng đội Hồi 2 lượt (cuối mỗi lượt hồi {fx.hoi} máu tối đa).',
    sieuthuoc_doba: 'Siêu hất mẻ bã thuốc đắng phủ khắp sân địch, gây {suc} lên mọi địch và chắc chắn gây Độc {luot.doc} (cuối mỗi lượt mất {fx.doc} máu tối đa mỗi lớp, tối đa 3 lớp).'
  }
};

KIT.gieng = {
  kieu: 11,
  y: 'Chỉ một ô thả gàu đánh nhẹ, hai ô còn lại không gây sát thương mà chuyên hồi sạch và vang vọng bơm nộ.',
  kn: {
    thagau: { ten: 'Thả Gàu', k: 'p', suc: 170, to: 'e', gay: [['uot', 45, 2]] },
    gautrong: { ten: 'Gàu Nước Trong', to: 'a', hoi: 24, sach: 1, cd: 2 },
    tiengvong: { ten: 'Tiếng Vọng', to: 'A', cho: [['hoi', 2]], no: 20, cd: 3, doi: 1 },
    vottrang: { ten: 'Vớt Trăng', to: 'A', hoi: 27, khien: 13, no: 15, ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    thagau: 'Giếng Làng thả chiếc gàu gỗ hất nước trúng một địch, gây {suc} và có {gay.uot} khả năng gây Ướt {luot.uot} (dập tắt Bỏng, chịu thêm {fx.uot} sát thương hệ Điện).',
    gautrong: 'Giếng múc gàu nước mát cho một đồng đội, hồi {hoi} máu tối đa và gỡ sạch mọi hiệu ứng xấu.',
    tiengvong: 'Tiếng nước vang vọng từ đáy giếng cho cả đội Hồi 2 lượt (cuối mỗi lượt hồi {fx.hoi} máu tối đa) và cộng {no} nộ.',
    vottrang: 'Mặt nước giếng ánh vầng trăng toả mát khắp đội, hồi {hoi} máu tối đa, dựng khiên {khien} máu tối đa và cộng {no} nộ cho mọi đồng đội.'
  }
};

KIT.phongdat = {
  kieu: 11,
  y: 'Một ô vỗ vai nhẹ, hai ô kia chuyên dựng khiên và đắp máu cả đội để gánh đòn đơn được chia đều.',
  ten: ['Phỗng Đất', 'Phỗng Đất Làng Hồ'],
  ten2: 'Phỗng Sành Đứng Thế',
  el: ['vo', 'dat'],
  st: [1140, 142, 105, 215, 205, 105],
  st2: [1100, 165, 105, 220, 190, 100],
  vai: ['Lá chắn, chia đều sát thương đơn và bọc khiên cả đội.', 'Chia sát thương có giảm trừ, phản đòn và tung quyền đất nung.'],
  ta: 'Bức tượng phỗng đất nặn tay bụng tròn thế đứng vững, sẵn sàng dang tay san sẻ từng cú đòn cho đồng đội.',
  ta2: 'Phỗng đất qua lửa nung hoá lớp da sành đanh cứng, đứng tấn ngay ngắn giữa trận mà đòn địch đánh vào chẳng ăn thua.',
  duyen: {
    voi: 'nghe',
    ten: 'Đôi Hộ Pháp Làng',
    ta: 'Nghê đá gác cổng đình còn phỗng đất giữ chân bàn thờ, hai đứa đứng chung là tường thành khó lay.'
  },
  keu: 'Hự... vững nào!',
  hinh: {
    goc: 'Khối tượng nặn tay hình quả lê ngồi bệt vững chãi, bụng tròn nung núc, hai tay ngắn chắp trước ngực và đầu tròn đội chỏm tóc nhỏ. Khuôn mặt bầu bĩnh đặt phía trên khối thân với mắt híp hiền hậu và đôi tai dài, chất liệu đất sét mộc sơn vôi trắng pha nét vẽ màu giản dị, nhận ra từ xa nhờ dáng phỗng lật đật nặng đáy.',
    nhanh1: 'Thân rộng và cao bề thế hơn, khoác dải áo choàng vải đỏ vẽ hoa văn cuộn mây bằng nét mực đen, hai tay dang nhẹ như đang ôm che cả sân.',
    nhanh2: 'Đứng thẳng xuống tấn trung bình với hai chân tách vững, da đất chuyển màu nâu sành bóng cứng có các vết nung lấm tấm, hai nắm đấm đất to khoanh thế võ.',
    mau: 'Nâu đất sét ấm phối trắng vôi, viền đỏ gạch và nét mực đen dân gian.',
    di: 'Lắc lư nhịp nhàng từ bên này sang bên kia như con lật đật nặng đáy nhưng không bao giờ ngã.',
    danh: 'Nghiêng người vỗ mạnh bàn tay đất dày cộp hoặc giậm chân dựng vách đất thấp che trước mặt.',
    cuoi: 'Hai tay ấn mạnh xuống sân làm mặt đất nứt nhẹ, dựng lên bức tường phỗng đất khổng lồ bọc quanh đội hoặc dồn quyền nung giáng thẳng xuống địch.'
  },
  kn: {
    phongdat_vovai: { ten: 'Vỗ Vai Đỡ Đòn', k: 'c', suc: 80, to: 'e', khien: 4 },
    phongdat_dungtan: { ten: 'Đứng Tấn Vững', to: 'A', khien: 6, cd: 3 },
    phongdat_daptay: { ten: 'Đắp Thêm Đất', to: 'A', hoi: 6, cho: [['gai', 2]], cd: 4 },
    phongdat_tuongdat: { ten: 'Bức Tường Phỗng Đất', to: 'A', khien: 13, sach: 1, ult: 1 },
    phongdat_quyenphap: { ten: 'Quyền Đất Nung', k: 'c', suc: 185, to: 'e', khien: 8, gay: [['nut', 50, 2]], ult: 1 }
  },
  bidong: {
    ten: 'Chia Ngọt Sẻ Bùi', ap: 'minh',
    mo: 'Mọi đòn đánh đơn của {dich} trúng vào bất kỳ đồng đội nào đều được chia đều sát thương cho toàn bộ thành viên còn đứng bên {ta}.'
  },
  bidong2: {
    ten: 'Đất Sành Chịu Nung', ap: 'minh',
    mo: 'Đòn đánh đơn của {dich} trúng đồng đội được giảm 15% tổng sát thương rồi chia đều cho toàn bộ thành viên còn đứng bên {ta}.'
  },
  ke: {
    phongdat_vovai: 'Phỗng Đất vỗ bàn tay đất vào một địch gây {suc}, đồng thời tự dựng khiên {khien} máu tối đa.',
    phongdat_dungtan: 'Phỗng Đất ghìm thân xuống tấn, dựng khiên {khien} máu tối đa cho cả đội.',
    phongdat_daptay: 'Phỗng Đất nặn nắm đất mát đắp vá cho cả đội, hồi {hoi} máu tối đa và cho mọi đồng đội Dội đòn 2 lượt (phản lại {fx.gai} sát thương cho kẻ đánh trúng).',
    phongdat_tuongdat: 'Phỗng Đất gọi thành đất bao bọc cả đội, dựng khiên {khien} máu tối đa và gỡ sạch mọi hiệu ứng xấu cho mọi đồng đội.',
    phongdat_quyenphap: 'Phỗng Sành tung cú đấm đất nung vào một địch gây {suc}, có {gay.nut} khả năng gây Nứt giáp {luot.nut} (giảm {fx.nut} Giáp và Kháng) và tự dựng khiên {khien} máu tối đa.'
  }
};

KIT.kemdao = {
  kieu: 12,
  y: 'Giữ khung chờ chuẩn xoay quanh rải Chậm, đóng băng hoàn toàn lượt chờ và suất nạp kỹ năng của địch.',
  ten: ['Thùng Kem Dạo', 'Thùng Kem Mút Chiều'],
  ten2: 'Xe Kem Ống Đá Muối',
  el: ['bang', 'gio'],
  st: [900, 110, 200, 155, 165, 190],
  st2: [860, 108, 220, 145, 160, 195],
  vai: ['Phá đám, giữ Chậm để khoá chặt lượt chờ kỹ năng địch.', 'Đóng băng nhịp địch và dồn sát thương lạnh lên kẻ đang Chậm.'],
  ta: 'Chiếc thùng xốp trắng bọc băng dính chạy khắp ngõ quê, tiếng kèn bóp te te vừa vang là hơi lạnh làm địch khựng lại.',
  ta2: 'Thùng kem ống bọc tôn đựng đầy đá muối rét buốt, hễ ai dính chậm là vừa kẹt chiêu vừa lạnh thấu xương.',
  duyen: {
    voi: 'chuoi',
    ten: 'Quà Vặt Trưa Hè',
    ta: 'Bắp chuối hoá kem chuối gặp thùng kem dạo bấm kèn te te, cả xóm trẻ con chạy ùa ra ngõ.'
  },
  keu: 'Te... te... kem đây!',
  hinh: {
    goc: 'Khối hộp chữ nhật hơi phồng hình thùng kem xốp có nắp bật trên đỉnh và hai bánh xe đạp mini gắn dưới đáy, bên hông buộc chiếc kèn cao su bóp tay. Mặt nằm ngay mặt trước thùng với đôi mắt tròn vẽ bằng bút lông xanh và hai má ửng tuyết, chất liệu xốp trắng lấm tấm hạt bóng nhẹ, nhận ra từ xa nhờ quả bóng kèn đỏ và hơi lạnh trắng bay quanh nắp.',
    nhanh1: 'Thùng xốp vuông vức hơn có dây đai vải xanh quấn chặt, trên nắp bật hé lộ mấy que kem màu cốm, dâu, đậu xanh và chiếc chuông kèn lớn gắn ngay phía trước.',
    nhanh2: 'Đổi sang dáng thùng trụ tròn bọc tôn thiếc lạnh đặt trên khung giá ba bánh thấp, miệng thùng nhô lên nhiều ống kem inox lấp lánh phủ lớp băng muối trắng.',
    mau: 'Trắng xốp tuyết phối xanh băng mát, điểm đỏ quả kèn cao su và ánh bạc inox.',
    di: 'Lăn bánh nhanh thoăn thoắt, thân thùng nhún nhảy làm nắp bật lạch cạch phà hơi lạnh.',
    danh: 'Bóp mạnh quả kèn cao su phát sóng âm lạnh hoặc bật nắp thổi luồng gió đá bay thẳng về phía địch.',
    cuoi: 'Nắp thùng bật tung hất cả cơn lốc đá bào hoặc phóng những ống kem lạnh buốt lao vút xuyên qua sân địch.'
  },
  kn: {
    kemdao_bopken: { ten: 'Bóp Kèn Te Te', k: 'p', suc: 125, to: 'e', gay: [['cham', 40, 2]] },
    kemdao_phahoi: { ten: 'Mở Nắp Hơi Đá', k: 'p', suc: 155, to: 'e', gay: [['cham', 100, 2]], cd: 2 },
    kemdao_giolanh: { ten: 'Gió Kem Lùa Ngõ', k: 'p', suc: 120, to: 'E', gay: [['cham', 65, 2]], cd: 3 },
    kemdao_dongthung: { ten: 'Đổ Thùng Đá Bào', k: 'p', suc: 215, to: 'E', gay: [['cham', 100, 2]], day: 1, ult: 1 },
    kemdao_kemong: { ten: 'Kem Ống Đập Đá', k: 'p', suc: 355, to: 'e', neu: ['cham', 25], ult: 1 }
  },
  bidong: {
    ten: 'Đông Cứng Nhịp Đánh', ap: 'dich',
    mo: 'Khi bản thân còn đứng trên sân, đối phương bên {dich} đang bị Chậm (giảm 35% Tốc) sẽ không được giảm lượt chờ hồi kỹ năng và không nạp lại suất dùng.'
  },
  bidong2: {
    ten: 'Đá Muối Lạnh Sâu', ap: 'dich',
    mo: 'Đối phương bên {dich} đang bị Chậm (giảm 35% Tốc) bị đóng băng lượt chờ hồi lẫn suất nạp, đồng thời cuối mỗi lượt còn mất thêm 5% máu tối đa vì rét buốt.'
  },
  ke: {
    kemdao_bopken: 'Thùng Kem Dạo bóp kèn phóng luồng gió lạnh vào một địch, gây {suc} và có {gay.cham} khả năng gây Chậm {luot.cham} (giảm {fx.cham} Tốc).',
    kemdao_phahoi: 'Thùng bật nắp xả luồng hơi đá vào một địch, gây {suc} và chắc chắn gây Chậm {luot.cham} (giảm {fx.cham} Tốc).',
    kemdao_giolanh: 'Cơn gió kem thổi lùa qua mọi địch, gây {suc} và có {gay.cham} khả năng gây Chậm {luot.cham} (giảm {fx.cham} Tốc).',
    kemdao_dongthung: 'Cả thùng đá bào đổ ập lên mọi địch gây {suc}, chắc chắn gây Chậm {luot.cham} (giảm {fx.cham} Tốc) và đẩy cả đội địch xuống cuối hàng chờ.',
    kemdao_kemong: 'Xe Kem phóng ống đá muối vào một địch gây {suc}. Nếu mục tiêu đang bị Chậm, gây thêm 25% sát thương.'
  }
};
