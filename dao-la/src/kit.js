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
    kepthan: 'Cua Lò vung chiếc càng nung đỏ kẹp mạnh một địch, gây {suc} Công và {gay.bong} làm Bỏng trong {luot.bong} lượt. Nếu mục tiêu đang Bỏng sẵn, cú kẹp thổi bùng than lò giúp rút 1 lượt chờ cho kỹ năng đang chờ lâu nhất.',
    cangdo: 'Đôi càng rực lửa siết chặt kẻ địch gây {suc} Công và {gay.bong} làm Bỏng trong {luot.bong} lượt, chờ {cd} lượt. Đánh trúng mục tiêu đang Bỏng sẽ rút 1 lượt chờ cho kỹ năng đang chờ lâu nhất.',
    monaplo: 'Cua Lò bật tung nắp lò trên lưng để luồng hơi nóng cuồn cuộn phả khắp sân địch, gây {suc} Công lên mọi địch và {gay.bong} làm Bỏng trong {luot.bong} lượt. Chiêu cần ủ nhiệt rất lâu với {cd} lượt chờ.',
    nungchay: 'Cua Lò dồn toàn bộ sức nóng trong bụng kẹp nghiến một kẻ địch, gây {suc} Công và chắc chắn làm Nứt giáp trong {luot.nut} lượt. Vỏ cứng đến mấy gặp cú nung này cũng rạn vỡ.',
    ralo: 'Nắp lò bật mở toả mùi bánh nướng thơm lừng, hồi {hoi} máu tối đa cho cả đội và tiếp thêm Hăng trong 2 lượt. Ăn xong mẻ bánh nóng, cả đội đánh hăng hơn hẳn.'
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
    quaybun: 'Thòi Lòi đập đuôi hất bùn non vào mặt một địch, gây {suc} Công và {gay.cay} làm Cay mắt trong {luot.cay} lượt. Đây là bước mở đà gọn gàng để bắt đầu chuỗi vồ mồi.',
    phongvay: 'Thòi Lòi bật vây sắc vẩy nước tạt trúng một địch, gây {suc} Công và chắc chắn làm Ướt trong {luot.uot} lượt, chờ {cd} lượt. Nếu dùng ngay sau Quẫy Bùn, đòn đánh mạnh thêm 35% Công và có 70% làm Chậm 2 lượt.',
    nhaytrieu: 'Thòi Lòi lấy đà nhảy vọt theo con nước lao bổ vào một địch, gây {suc} Công với {cd} lượt chờ. Nếu nối ngay sau Phóng Vây ở lượt trước, cú vồ tăng vọt thêm 110% Công.',
    songbuom: 'Thòi Lòi dựng cao vây lưng đón gió cuốn thành con sóng lớn tạt qua mọi địch, gây {suc} Công và chắc chắn làm Ướt trong {luot.uot} lượt. Cả đội địch ướt sũng ngay lập tức.',
    quangluoi: 'Thòi Lòi tung tấm lưới đan kín mặt bãi quét qua mọi địch, gây {suc} Công và chắc chắn làm Chậm trong {luot.cham} lượt. Không con nào kịp chạy thoát khỏi mớ lưới rối.'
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
    bemang: 'Măng hất chiếc bẹ cứng đập vào một địch gây {suc} Phép, đồng thời tự bọc cho mình lớp khiên bằng {khien} máu tối đa. Kỹ năng không phải chờ, dùng lúc nào cũng tiện.',
    requan: 'Những sợi rễ non trồi lên từ mặt đất quấn chặt chân một địch, gây {suc} Phép và {gay.cham} làm Chậm trong {luot.cham} lượt. Chiêu không có lượt chờ, dễ kìm chân kẻ địch chạy nhanh.',
    nhumam: 'Măng truyền nhựa sống xanh mướt giúp một đồng đội nhú mầm khoẻ lại, hồi {hoi} máu tối đa. Không phải chờ lượt, có thể chăm đội đều tay bất cứ lúc nào.',
    luytre: 'Cả bụi tre vươn thân đan kín thành luỹ làng che chở mọi đồng đội, hồi {hoi} máu tối đa và dựng khiên {khien} máu tối đa cho cả đội. Đứng sau luỹ tre, cả nhà yên tâm trụ vững.',
    dungneu: 'Cây nêu cao vút giáng thẳng xuống một kẻ địch khiến bùa khánh rung vang, gây {suc} Phép và {gay.te} làm Tê trong {luot.te} lượt. Kẻ dính nhiều vận xui càng chịu đòn nặng nề.'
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
    rere: 'Ve Rè rung cánh phát ra tiếng rè khó chịu xoáy vào một địch, gây {suc} Phép và {gay.cham} làm Chậm trong {luot.cham} lượt. Đòn đánh không tốn nộ hay lượt chờ, giúp tích nộ đều đặn.',
    nhieusong: 'Ve Rè tốn 30 nộ để phóng xung âm chói tai vào một địch không cần chờ lượt, gây {suc} Phép và {gay.te} làm Tê trong {luot.te} lượt. Càng dư nộ càng dễ khoá chân mục tiêu liên tiếp.',
    ranhe: 'Ve Rè tiêu 40 nộ để kéo giọng kêu ran khắp trưa hè không cần chờ lượt, gây {suc} Phép lên mọi địch. Đốt nộ thả chiêu này liên tục sẽ khiến chiêu cuối đến chậm hơn.',
    samdau: 'Một tia sét đầu mùa giáng thẳng từ đôi cánh ve xuống một địch, gây {suc} Phép và {gay.te} làm Tê trong {luot.te} lượt. Tiếng sấm nổ vang khiến cả xóm giật mình.',
    hatkhuya: 'Ve Rè ngân bài hát kéo dài suốt đêm quấy nhiễu mọi địch, gây {suc} Phép và {gay.cay} làm Cay mắt trong {luot.cay} lượt. Đám địch mất ngủ đâm ra đánh yếu hẳn đi.'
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
    cangom: 'Nghê Con ngoạm thẳng bộ hàm gốm cứng vào một địch, gây {suc} Công và {gay.nut} làm Nứt giáp trong {luot.nut} lượt. Đòn đánh thẳng thắn, không phải chờ lượt.',
    trungmat: 'Nghê tự dựng khiên {khien} máu tối đa, bật Chắn đòn 2 lượt và gài bẫy lườm giữ 2 lượt với {cd} lượt chờ. Kẻ nào đánh vào Nghê liền bị húc trả 110% Công và chắc chắn Nứt giáp 2 lượt; hết hạn chưa ai dám đánh thì Nghê nhận 15 nộ.',
    giamsan: 'Nghê giậm mạnh bốn chân làm rung chuyển cả sân đình, gây {suc} Công lên mọi địch và {gay.nut} làm Nứt giáp trong {luot.nut} lượt. Kỹ năng cần {cd} lượt chờ.',
    giucua: 'Nghê đứng sừng sững trước cổng đình dựng khiên {khien} máu tối đa cho cả đội và tự bật Chắn đòn 2 lượt. Mọi đòn đơn của địch đều bị kéo thẳng về phía nó.',
    menran: 'Nghê dồn sức húc nứt lớp men xanh vào một kẻ địch, gây {suc} Công và chắc chắn làm Nứt giáp trong {luot.nut} lượt. Vết rạn sâu khiến mục tiêu chịu đòn sau đau điếng.'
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
    quetduoi: 'Diều Sáo liệng thấp quệt đuôi dài qua một địch, gây {suc} Phép với thêm 15% tỉ lệ chí mạng. Nếu đồng đội vừa đánh trúng cùng mục tiêu đó, cú quệt nương đà mạnh thêm 30% Phép.',
    thoidat: 'Diều giật cánh tạo luồng gió xoáy thổi dạt một địch gây {suc} Phép và đẩy lùi lượt đi của nó, chờ {cd} lượt. Nếu mục tiêu đang dính hiệu ứng xấu, luồng gió càng rát và đau thêm 45% Phép.',
    tiengsao: 'Tiếng sáo diều vi vu giữa trời cao hồi {hoi} máu tối đa, ban Lộng gió trong 2 lượt và tiếp {no} nộ cho cả đội. Cả đội nhẹ gót hơn sau mỗi {cd} lượt chờ.',
    baove: 'Diều gọi cơn gió bão cuốn phăng mọi địch gây {suc} Phép và đẩy lùi lượt đi của cả đội địch. Thế trận bị xáo trộn ngay trong nháy mắt.',
    phonggiay: 'Diều gấp gọn thân giấy thành mũi tên nhọn phóng thẳng vào một địch, gây {suc} Phép và bỏ qua 40% Kháng của mục tiêu. Mũi giấy mỏng tang mà xuyên thủng cả phòng tuyến.'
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
    nemtan: 'Culi Than khẽ vẩy nắm tàn đỏ vào một địch, gây {suc} Phép và {gay.bong} làm Bỏng trong {luot.bong} lượt. Đòn đánh không tốn máu hay lượt chờ để giữ nhịp an toàn.',
    vongkhoi: 'Culi tự chịu bỏng mất 8% máu tối đa (không tự gục và không kích bị động) để thổi vòng khói đặc vào một địch không cần chờ lượt. Đòn gây {suc} Phép và {gay.cay} làm Cay mắt trong {luot.cay} lượt.',
    omthan: 'Culi ôm chặt cục than nóng vào ngực, tự mất 10% máu tối đa (không tự gục và không kích bị động) mà không phải chờ lượt. Đổi lại nó bùng Hăng trong 2 lượt và nhận ngay {noM} nộ.',
    demruc: 'Đôi mắt Culi bừng sáng thổi bùng màn lửa đỏ rực trùm lên mọi địch, gây {suc} Phép và {gay.bong} làm Bỏng trong {luot.bong} lượt. Cả bãi chiến trường nóng rát như lò than đêm.',
    khoimu: 'Culi xả làn khói đen kịt phủ mù trời che mắt mọi địch, gây {suc} Phép và {gay.cay} làm Cay mắt trong {luot.cay} lượt. Địch chìm trong khói không tài nào đánh chuẩn nổi.'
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
    hucnhe: 'Ở dáng Đằm, Nghé húc một địch gây {suc} Công và tự hồi 5% máu tối đa. Khi chuyển sang dáng Cày, cú húc sắc hơn gây 150% Công và 30% làm Nứt giáp trong 2 lượt.',
    dambun: 'Ở dáng Đằm, Nghé vùng dậy sang dáng Cày nhận Hăng 2 lượt và {noM} nộ, chờ {cd} lượt. Ở dáng Cày, Nghé rúc lại xuống bùn về dáng Đằm, dựng khiên 15% máu tối đa, bật Chắn đòn 1 lượt và nhận {noM} nộ.',
    nuocmat: 'Ở dáng Đằm, Nghé té làn nước mát hồi {hoi} máu tối đa và gỡ sạch hiệu ứng xấu cho cả đội, chờ {cd} lượt. Ở dáng Cày, kỹ năng hoá đòn càn bùn nước gây 145% Công lên mọi địch và 50% làm Nứt giáp 2 lượt.',
    trauve: 'Trâu cúi sừng lao thẳng về làng húc văng một địch gây {suc} Công, đồng thời tự dựng khiên {khien} máu tối đa. Vừa húc mạnh vừa che thân chắc nịch.',
    cayruong: 'Trâu gầm lên cày tung cả thửa ruộng quét qua mọi địch, gây {suc} Công và {gay.nut} làm Nứt giáp trong {luot.nut} lượt. Lớp đất cứng lẫn giáp địch đều vỡ vụn.'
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
    huccuon: 'Dê Cuộn co người húc xoáy vào một địch gây {suc} Công, cộng thêm 15% tỉ lệ chí mạng và tích 1 dấu Điện vào cặp sừng. Dấu Điện giữ được tối đa 5 lớp.',
    vachda: 'Dê nhảy vọt từ vách đá húc bổ vào một địch gây {suc} Công với 35% tỉ lệ chí mạng, chờ {cd} lượt. Cú phóng xả sạch mọi dấu Điện đang giữ, mỗi dấu cộng thêm 35% Công.',
    napsung: 'Dê cọ mạnh hai sừng tóe lửa điện để tự bọc khiên {khien} máu tối đa, nhận Hăng 2 lượt, {noM} nộ và tích ngay 2 dấu Điện. Chiêu cần {cd} lượt chờ trước khi nạp tiếp.',
    setsung: 'Hai nhánh sét phóng thẳng từ cặp sừng giật trúng 2 kẻ địch, gây {suc} Công và {gay.te} làm Tê trong {luot.te} lượt. Đứng gần nhau thì khó tránh cùng giật nảy.',
    batduoc: 'Dê bịt mắt húc bừa liên tiếp 4 cú ngẫu nhiên vào đội hình địch, mỗi cú gây {suc} Công. Đánh loạn xạ mà cú nào trúng cũng đau điếng.'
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
    mo: 'Cò Nón thò chiếc mỏ dài mổ nhanh vào một địch, gây {suc} Công và cộng thêm 20% tỉ lệ chí mạng. Đòn đánh gọn nhẹ, không phải chờ lượt.',
    saicanh: 'Cò tung đôi cánh rộng lao xẹt qua một địch gây {suc} Công với 30% tỉ lệ chí mạng, chờ {cd} lượt. Cú sải cánh sắc gọn rất dễ chém trúng điểm yếu.',
    nghiengnon: 'Cò nghiêng vành nón che mặt nhận Né 2 lượt và đặt bẫy rình giữ 2 lượt, chờ {cd} lượt. Kẻ nào đánh vào Cò sẽ đánh hụt rồi ăn cú mổ phản 180% Công với 35% chí mạng; hết hạn chưa nổ thì Cò nhận 15 nộ.',
    muathao: 'Cò xoay vành nón quai thao múa tít tung 3 đòn ngẫu nhiên vào phe địch, mỗi đòn gây {suc} Công và cộng thêm 15% tỉ lệ chí mạng. Dải lụa bay phấp phới mà đòn nào cũng hiểm.',
    ganhgao: 'Cò tất tả gánh đôi thúng gạo đầy về cho cả đội, hồi {hoi} máu tối đa và dựng khiên {khien} máu tối đa cho mọi đồng đội. Đủ cơm no áo ấm để cả nhà đánh tiếp.'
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
    lanvuong: 'Bé Chưng lăn ục ịch húc cạnh bánh vào một địch gây {suc} Công, đồng thời tự bọc thêm lớp khiên {khien} máu tối đa. Đòn mở đầu chắc chắn, không phải chờ lượt.',
    buoclat: 'Bé Chưng quăng sợi lạt giang siết chặt một địch gây {suc} Công và {gay.te} làm Tê trong {luot.te} lượt. Cần {cd} lượt chờ để chuẩn bị sợi lạt mới.',
    goila: 'Bé Chưng khéo léo gói lớp lá dong xanh mướt cho một đồng đội, dựng khiên {khien} máu tối đa và gỡ sạch mọi hiệu ứng xấu. Kỹ năng có {cd} lượt chờ.',
    mobanh: 'Lạt giang bật mở để hương nếp đỗ thịt thơm lừng toả khắp đội, hồi {hoi} máu tối đa và tiếp Hăng 2 lượt cho cả đội. Ăn miếng bánh chưng là lại căng sức ngay.',
    catkhoanh: 'Anh Tét dùng dây lạt cắt xoẹt liên tiếp 3 khoanh vào một địch, mỗi nhát gây {suc} Công và {gay.nghen} làm Nghẹn trong {luot.nghen} lượt. Cắt dứt khoát không cho địch kịp thở.'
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
    dapmai: 'Rùa Bia rướn mình đập tấm mai đá nặng vào một địch, gây {suc} Công và {gay.nut} làm Nứt giáp trong {luot.nut} lượt. Đòn đánh không phải chờ lượt, tạo đà rất tốt cho cú đè sau.',
    khacten: 'Rùa khắc chữ lên lưng rồi dựng thân làm tấm bia chắn, nhận khiên {khien} máu tối đa, bật Chắn đòn 1 lượt và rút 1 lượt chờ cho kỹ năng đang chờ lâu nhất. Chỉ cần {cd} lượt chờ để dựng lại.',
    biado: 'Tấm bia đá khổng lồ nghiêng mình đổ ập xuống một kẻ địch gây {suc} Công và {gay.cham} làm Chậm trong {luot.cham} lượt. Sức nặng ngàn cân đòi hỏi tới {cd} lượt chờ nếu không tự khắc bia rút ngắn.',
    bangvang: 'Tấm bảng vàng toả ánh hào quang che chắn cả đội bằng khiên {khien} máu tối đa, tiếp Hăng 2 lượt và bơm {no} nộ cho mọi đồng đội. Đứng dưới bảng vàng, ai cũng thấy hên hơn hẳn.',
    congthap: 'Rùa gồng lưng cõng cả ngọn tháp cổ bảo vệ mọi đồng đội, hồi {hoi} máu tối đa, dựng khiên {khien} máu tối đa cho cả đội và tự bật Chắn đòn 2 lượt. Bức tường đá gần như bất khả xâm phạm.'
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
    govung: 'Niêu Con gõ chiếc vung đất vang lanh canh dội vào một địch gây {suc} Phép, đồng thời giúp đồng đội yếu máu nhất hồi 5% máu tối đa. Đòn đánh không phải chờ lượt, vừa gõ địch vừa san sẻ cho nhà.',
    phahoi: 'Niêu hé vung phà luồng hơi cơm nóng rát thẳng vào mặt một địch, gây {suc} Phép và {gay.bong} làm Bỏng trong {luot.bong} lượt. Cần {cd} lượt chờ để niêu sôi lại đủ hơi.',
    xoicom: 'Niêu xới một bát cơm nóng cho một đồng đội, hồi {hoi} máu tối đa, gỡ sạch mọi hiệu ứng xấu và tiếp {no} nộ cho cả đội. Kỹ năng có sẵn 2 suất dùng liên tiếp, cứ mỗi 2 lượt lại nấu nạp thêm 1 suất.',
    daynieu: 'Cơm trong niêu đầy ắp thơm lừng chia đều cho mọi đồng đội, hồi {hoi} máu tối đa và ban Hồi trong 2 lượt cho cả đội. Ăn no bụng, cả nhà bền sức hơn hẳn.',
    gionrum: 'Lớp cơm cháy vàng rộm dưới đáy niêu hất mạnh vào một địch gây {suc} Phép và chắc chắn làm Nghẹn trong {luot.nghen} lượt. Miếng cháy khô cứng khiến kẻ trúng đòn nghẹn ứ không tung nổi chiêu mạnh.'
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
    xepgiay: 'Đèn Xếp quất góc giấy tẩm dầu lửa vào một địch, gây {suc} Phép và {gay.bong} làm Bỏng trong {luot.bong} lượt. Nếu lượt trước vừa dùng kỹ năng khác ô này, đòn đánh mạnh thêm 25% Phép và thưởng 5 nộ cho bản thân.',
    bongngua: 'Bóng ngựa giấy xoay tròn vung lửa táp trúng 2 kẻ địch gây {suc} Phép và {gay.bong} làm Bỏng trong {luot.bong} lượt, chờ {cd} lượt. Dùng nối sau kỹ năng khác ô này sẽ tăng thêm 20% Phép và cộng 5 nộ cho cả đội.',
    thapnen: 'Đèn châm ngọn nến ấm dựng khiên {khien} máu tối đa, ban Hăng 2 lượt cho một đồng đội và bơm {no} nộ cho cả đội, chờ {cd} lượt. Nếu nối sau kỹ năng khác ô này, khiên dày thêm 5% máu tối đa và cả đội nhận thêm 5 nộ.',
    demram: 'Ánh đèn rằm rực sáng bắn 3 tia lửa ngẫu nhiên vào phe địch, mỗi tia gây {suc} Phép và {gay.bong} làm Bỏng trong {luot.bong} lượt. Ngọn lửa xoay tít thắp đỏ cả sân đấu.',
    lenden: 'Cả dãy đèn lồng đồng loạt bừng sáng hồi {hoi} máu tối đa, dựng khiên {khien} máu tối đa, ban Hăng 2 lượt và tiếp {no} nộ cho cả đội. Đêm tối sáng trưng tiếp thêm khí thế cho mọi đồng đội.'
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
    maicheo: 'Ở dáng Ngửa, Thúng Chai vung mái chèo đập một địch gây {suc} Công và {gay.uot} làm Ướt trong {luot.uot} lượt. Khi đang ở dáng Úp, đòn thò chèo gõ gây 120% Công và tự bọc khiên 7% máu tối đa.',
    upthung: 'Ở dáng Ngửa, Thúng lật úp che gió dựng khiên {khien} máu tối đa cho cả đội rồi chuyển sang dáng Úp, chờ {cd} lượt. Khi đang ở dáng Úp, kỹ năng lật ngửa thúng lại, ban Lộng gió 2 lượt và tiếp 6 nộ cho cả đội.',
    lacthung: 'Ở dáng Ngửa, Thúng lắc mạnh hất nước sông văng khắp sân địch gây {suc} Công lên mọi địch và chắc chắn làm Ướt trong {luot.uot} lượt, chờ {cd} lượt. Ở dáng Úp, nó thu cả đội vào gầm thúng dựng khiên 12% máu tối đa và gỡ sạch hiệu ứng xấu.',
    matthuyen: 'Đôi mắt vẽ đầu mũi thuyền mở trừng rồi húc thẳng vào một địch gây {suc} Công và chắc chắn làm Ướt trong {luot.uot} lượt. Thúng cũng tự bọc lớp khiên {khien} máu tối đa vững như mạn gỗ.',
    chonoi: 'Chiếc ghe dựng sào treo đầy hàng hoá chia cho cả đội, hồi {hoi} máu tối đa, dựng khiên {khien} máu tối đa và tiếp {no} nộ cho mọi đồng đội. Cả đội đủ đầy như vừa họp xong phiên chợ nổi.'
  }
};

KIT.muc = {
  kieu: 4,
  y: 'Chấm mực cướp nộ của địch rồi tiêu chính nộ đó vẽ chiêu liên tục không cần chờ lượt.',
  kn: {
    chammuc: { ten: 'Chấm Mực', k: 'p', suc: 145, to: 'e', cuop: 10 },
    xinchu: { ten: 'Xin Chữ', k: 'p', suc: 205, to: 'e', ket: 25, gia: { no: 25 } },
    vaymuc: { ten: 'Vẩy Mực', k: 'p', suc: 135, to: 'E', gay: [['cay', 60, 2]], gia: { no: 35 } },
    muabut: { ten: 'Múa Bút', k: 'p', suc: 465, to: 'e', ket: 35, ult: 1 },
    nuongmuc: { ten: 'Nướng Thơm Lừng', k: 'p', suc: 345, to: 'E', noM: 20, ult: 1 }
  },
  bidong: null,
  bidong2: null,
  ke: {
    chammuc: 'Mực Nghiên quẹt ngòi bút vào một địch gây {suc} Phép, đồng thời hút lấy 10 nộ của nó về cho mình. Đòn đánh không tốn nộ hay lượt chờ, giúp bơm mực đều tay cho các nét sau.',
    xinchu: 'Mực tiêu 25 nộ để vung một nét chữ sắc lẹm lên một địch không cần chờ lượt, gây {suc} Phép. Nếu mục tiêu còn dưới nửa máu, nét bút chém sâu hơn và đau thêm 25%.',
    vaymuc: 'Mực tốn 35 nộ vẩy mạnh cả nghiên mực đen kịt ra khắp sân địch không cần chờ lượt, gây {suc} Phép lên mọi địch và {gay.cay} làm Cay mắt trong {luot.cay} lượt. Đổi lại thanh nộ vơi đi khiến chiêu cuối đến chậm hơn.',
    muabut: 'Ngòi bút lông múa tít phóng nét mực chí mạng vào một địch gây {suc} Phép. Mục tiêu còn dưới nửa máu sẽ gánh thêm 35% sát thương để chốt sổ gọn gàng.',
    nuongmuc: 'Mực đặt lên bếp than hồng toả khói thơm lừng thiêu đốt mọi địch gây {suc} Phép, đồng thời tự nạp ngay {noM} nộ. Vừa xả xong là đã sẵn đà gom tiếp mẻ nộ mới.'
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
    nemvo: 'Bắp Chuối ném mảnh vỏ bằm vào chân một địch gây {suc} Công và {gay.cham} làm Chậm trong {luot.cham} lượt. Đòn đánh không tốn máu hay lượt chờ để giữ sức khi máu đã mỏng.',
    votron: 'Bắp Chuối tự bóc lớp vỏ ngoài mất 8% máu tối đa (không tự gục và không kích bị động) để trải bẫy trơn dưới chân một địch không cần chờ lượt. Đòn gây {suc} Công và {gay.cham} làm Chậm trong {luot.cham} lượt.',
    quatla: 'Bắp Chuối xé toạc tàu lá lớn mất 16% máu tối đa (không tự gục và không kích bị động) rồi quật ngang khắp sân địch không cần chờ lượt. Mọi kẻ địch đều lãnh trọn {suc} Công từ cú quật mạnh bạo.',
    rungbuong: 'Cả buồng chuối nặng trĩu trút 3 cú đập ngẫu nhiên vào phe địch, mỗi cú gây {suc} Công và hút lại 35% lượng sát thương thành máu cho bản thân. Càng đánh trúng nhiều càng hồi lại máu đã tiêu.',
    tebuot: 'Làn hơi lạnh từ que kem chuối phủ trắng khắp sân địch gây {suc} Công lên mọi địch và {gay.cham} làm Chậm trong {luot.cham} lượt. Cả đội địch buốt răng đứng khựng lại.'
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
    quetvoi: 'Trầu Têm quệt vệt vôi trắng lên một địch gây {suc} Phép và hút lại 25% sát thương thành máu. Nếu mục tiêu đang dính hiệu ứng xấu, vết vôi ăn rát hơn và tăng thêm 25% Phép.',
    caymoi: 'Vị trầu cay nồng đánh thẳng vào một địch gây {suc} Phép và hút lại 45% sát thương thành máu, chờ {cd} lượt. Khi địch đang dính hiệu ứng xấu, đòn mạnh thêm 40% Phép và có 60% làm Cay mắt trong 2 lượt.',
    moitrau: 'Trầu tém miếng trầu têm cánh phượng mời một đồng đội, hồi {hoi} máu tối đa và ban Hăng 2 lượt với {cd} lượt chờ. Nếu đồng đội vừa hồi máu trước đó, miếng trầu hồi thêm 8% máu tối đa và tiếp 10 nộ cho cả đội.',
    canhphuong: 'Lá trầu tỉa cánh phượng tung bay chăm sóc cả đội, hồi {hoi} máu tối đa, dựng khiên {khien} máu tối đa và ban Lộng gió 2 lượt cho mọi đồng đội. Đẹp mắt mà cả nhà đều khoẻ.',
    quettrau: 'Cụ Trầu giáng một cú quết trầu đỏ thẫm vào một địch gây {suc} Phép và hút lại 45% lượng sát thương thành máu. Cú đánh đậm vị vừa đau vừa giữ cụ đứng bền.'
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
    aloalo: 'Loa Con thử tiếng vang dội vào một địch gây {suc} Phép, đồng thời tiếp {no} nộ cho cả đội. Đây là đòn đánh duy nhất trong ba ô thường và không phải chờ lượt.',
    tiendien: 'Loa bắc giọng đọc tên giục đóng tiền khiến một địch mất hẳn 35 nộ chuyển sang cho Loa và bị đẩy lùi lượt đi, chờ {cd} lượt. Chiêu không gây sát thương nhưng cắt đứt nhịp tung chiêu cuối của đối thủ.',
    namgio: 'Tiếng loa tập thể dục buổi sớm vang khắp xóm ban Lộng gió trong 2 lượt, gỡ sạch hiệu ứng xấu và bơm {no} nộ cho cả đội. Cả nhà tỉnh táo hẳn sau mỗi {cd} lượt chờ.',
    caphuong: 'Loa vặn hết cỡ gọi vang cả phường làm chói tai mọi địch, gây {suc} Phép và {gay.te} làm Tê trong {luot.te} lượt. Không ai chịu nổi thứ âm lượng rền vang ấy.',
    banhkhuc: 'Tiếng rao bánh khúc nóng quen thuộc vang lên giữa đêm khuya hồi {hoi} máu tối đa và bơm {no} nộ cho cả đội. Ấm bụng lại đầy nộ để tiếp tục chiến đấu.'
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
    luoidai: 'Cóc Tía phóng chiếc lưỡi dài quất trúng một địch gây {suc} Công và {gay.uot} làm Ướt trong {luot.uot} lượt. Đòn đánh không tốn máu hay lượt chờ, giúp mồi Ướt gọn gàng.',
    nghienrang: 'Cóc nghiến răng ken két tự chịu mất 8% máu tối đa (không tự gục và không kích bị động) mà không cần chờ lượt. Đổi lại nó dựng khiên {khien} máu tối đa, bật Dội đòn 2 lượt và nhận {noM} nộ.',
    trongtroi: 'Cóc liều mình mất 12% máu tối đa (không tự gục và không kích bị động) để nện mạnh mặt trống trời không cần chờ lượt. Sóng sét lan khắp sân địch gây {suc} Công lên mọi địch và {gay.te} làm Tê trong {luot.te} lượt.',
    kientroi: 'Cậu Ông Trời nhảy lên gọi một tia thiên lôi giáng thẳng xuống một địch gây {suc} Công và {gay.te} làm Tê trong {luot.te} lượt. Kẻ bị kiện khó lòng đứng vững sau cơn thịnh nộ này.',
    muatrut: 'Cóc gọi cơn mưa rào trút nước ngập sân địch gây {suc} Công lên mọi địch và chắc chắn làm Ướt trong {luot.uot} lượt, đồng thời tự bọc khiên {khien} máu tối đa. Cả đám địch ướt sũng sẵn sàng đón sét.'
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
    uimom: 'Heo Đất ủi chiếc mõm đất nung vào một địch gây {suc} Công, {gay.nut} làm Nứt giáp trong {luot.nut} lượt và bỏ thêm 1 dấu Xu vào bụng. Dấu Xu cất được tối đa 5 lớp.',
    boong: 'Heo ngồi yên đút tiền kêu lách cách để tự dựng khiên {khien} máu tối đa, nhận {noM} nộ và tích ngay 2 dấu Xu. Kỹ năng cần {cd} lượt chờ trước khi bỏ ống tiếp.',
    lanlongloc: 'Heo Đất co tròn người lăn ầm ầm qua mọi địch gây {suc} Công và {gay.nut} làm Nứt giáp trong {luot.nut} lượt, chờ {cd} lượt. Cú lăn xả sạch toàn bộ dấu Xu đang giữ, mỗi dấu cộng thêm 25% Công lên cả đám địch.',
    dapheo: 'Heo Đất đập vỡ lớp vỏ căng đầy khiến mảnh đất và tiền xu văng khắp sân địch gây {suc} Công lên mọi địch, đồng thời tự nhận lại {noM} nộ. Tích bao lâu nay đến lúc đập một lần thật đã.',
    xuban: 'Đồng xu từ bụng heo bắn ra 4 phát ngẫu nhiên vào phe địch, mỗi phát gây {suc} Công và cộng {no} nộ cho cả đội. Tiền rơi tới đâu là địch kêu trời tới đó.'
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
    nghienhat: 'Cối Đá nghiến kèn kẹt vào một địch gây {suc} Công và đau thêm 20% nếu mục tiêu dưới nửa máu. Đây là nhịp mở đầu không phải chờ lượt để khoá chặt mục tiêu.',
    xayhai: 'Cối xoay hai vòng liên tiếp nghiền một địch, mỗi vòng gây {suc} Công với {cd} lượt chờ. Nếu nối ngay sau Nghiến Hạt vào cùng mục tiêu đó, mỗi vòng mạnh thêm 25% Công và xuyên 20% Giáp.',
    dethot: 'Thớt đá nặng trịch giáng thẳng xuống một địch gây {suc} Công và {gay.cham} làm Chậm trong {luot.cham} lượt, chờ {cd} lượt. Nếu nối ngay sau Nghiến Hạt vào cùng mục tiêu, cú đè đau thêm 55% Công và có 75% làm Nứt giáp 2 lượt.',
    xaytoiben: 'Cối quay hết tốc lực nghiền liên tiếp 4 vòng vào một mục tiêu duy nhất, mỗi vòng gây {suc} Công. Bị kẹp giữa hai thớt đá thì khó con nào còn nguyên vẹn.',
    giatoi: 'Chày gỗ nện liền 2 nhát chắc nịch vào một địch, mỗi nhát gây {suc} Công và {gay.nut} làm Nứt giáp trong {luot.nut} lượt. Tiếng giã gạo đều đặn vang tới tận khuya.'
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
  bidong: { ten: 'Phú Ông Xin Đổi', mo: 'Đầu mỗi lượt của mình, 35% nhận gió thuận giúp kỹ năng tung ra trong lượt đó tăng 25% sát thương, hồi máu hoặc khiên.' },
  bidong2: null,
  ke: {
    phephay: 'Mo Cau phe phẩy làn gió mát rượi ru một địch gây {suc} Phép và {gay.ngu} làm Ngủ gật trong {luot.ngu} lượt. Chiêu không có lượt chờ, dễ chọc giấc ngủ bất cứ lúc nào.',
    quatnguoc: 'Mo Cau hất ngược chiều gió quật vào một địch gây {suc} Phép, phá vỡ ngay lớp khiên và xoá sạch hiệu ứng tốt trên người nó. Không phải chờ lượt nên trị đội hình bọc khiên rất ngọt.',
    keomo: 'Mo Cau kéo một đồng đội lên phía trước, hồi {hoi} máu tối đa, dựng khiên {khien} máu tối đa và đẩy sớm lượt đi cho người đó. Không có lượt chờ, tiện xoay nhịp cứu nguy liên tục.',
    chintrau: 'Làn gió quạt mo hoá thành sức nặng của ba bò chín trâu quét qua mọi địch gây {suc} Phép, đồng thời tự nạp {noM} nộ. Một cái quạt nhỏ mà thổi bay cả đội hình.',
    chemua: 'Tấm áo tơi lá cau xoè rộng che chở cả đội, dựng khiên {khien} máu tối đa, gỡ sạch hiệu ứng xấu cho mọi đồng đội và tự bật Chắn đòn 2 lượt. Mưa gió bên ngoài cứ để Mo gánh hết.'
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
    modong: 'Lạc Non lao tới mổ thẳng chiếc mỏ đồng sáng loáng vào một địch gây {suc} Công với thêm 10% tỉ lệ chí mạng. Đòn đánh gọn gàng, không phải chờ lượt.',
    luonvong: 'Lạc sải cánh lượn một vòng đẹp mắt chém qua một địch gây {suc} Công và tự nhận Lộng gió trong 2 lượt. Kỹ năng cần {cd} lượt chờ trước khi lượn tiếp.',
    trongdong: 'Tiếng trống đồng ngân vang thúc giục cả đội, dựng khiên {khien} máu tối đa và ban Hăng trong 2 lượt cho mọi đồng đội. Cứ mỗi {cd} lượt chờ lại nổi trống giữ khí thế.',
    danchim: 'Cả đàn chim lạc sà xuống mổ 4 phát ngẫu nhiên vào phe địch, mỗi phát gây {suc} Công với 15% tỉ lệ chí mạng. Bầu trời rợp bóng cánh, địch không biết đỡ hướng nào.',
    rangno: 'Hạt lạc rang nóng giòn nổ tung bắn 5 phát ngẫu nhiên vào phe địch, mỗi phát gây {suc} Công và {gay.nghen} làm Nghẹn trong {luot.nghen} lượt. Tiếng nổ lách tách làm rối loạn cả đội hình địch.'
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
    votivi: 'Tivi Lồi rung vỏ vỗ bộp một cái phát luồng sóng rù rì vào một địch gây {suc} Phép và {gay.ngu} làm Ngủ gật trong {luot.ngu} lượt. Không phải chờ lượt nên rất dễ chọc địch gục xuống giữa trận.',
    nhieuhat: 'Màn hình lồi loé sáng tuyết trắng phóng tia nhiễu vào một địch gây {suc} Phép và {gay.te} làm Tê trong {luot.te} lượt. Chiêu không có lượt chờ, tiện ép đối thủ mất lượt liên tiếp.',
    anten: 'Hai râu ăng ten xoay tít bắt sóng mượt mà dựng khiên {khien} máu tối đa, ban Lộng gió 2 lượt và tiếp {no} nộ cho cả đội. Có thể xoay bất cứ lúc nào mà không cần chờ lượt.',
    dutsong: 'Màn hình bỗng phụt tắt rồi phóng luồng điện đứt sóng thẳng vào một địch gây {suc} Phép và {gay.te} làm Tê trong {luot.te} lượt. Kẻ dính đòn tê cứng ngay giữa lúc phim đang hay.'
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
    gonap: 'Ông Bình Vôi gõ chiếc nắp sành côm cốp dội sóng vào một địch gây {suc} Phép, {gay.nut} làm Nứt giáp trong {luot.nut} lượt và đóng thêm 1 lớp dấu Vôi. Lớp vôi tích được tối đa 5 dấu.',
    voianda: 'Bình hất cục vôi nồng bám chặt vào một địch gây {suc} Phép và chắc chắn làm Nứt giáp trong {luot.nut} lượt, chờ {cd} lượt. Chiêu xả sạch mọi dấu Vôi đang giữ, mỗi dấu cộng thêm 20% Phép và kéo dài Nứt giáp thêm 1 lượt.',
    mimmieng: 'Ông Bình Vôi mím chặt miệng bình giữ lớp vôi đặc bên trong, tự bọc khiên {khien} máu tối đa, nhận {noM} nộ và tích ngay 2 dấu Vôi. Kỹ năng cần {cd} lượt chờ.',
    dovoi: 'Cả bình vôi nghiêng mình trút lớp vôi trắng xoá phủ khắp sân địch gây {suc} Phép lên mọi địch và {gay.nghen} làm Nghẹn trong {luot.nghen} lượt. Bụi vôi bít kín khiến phe địch nghẹn họng không tung nổi chiêu mạnh.'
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
    mo: 'Cả {ta} dùng chung một thanh nộ tối đa 100. Nộ cho cả {ta} chỉ cộng một lần vào thanh chung; con nào cũng có thể rút từ đó để dùng chiêu.'
  },
  bidong2: {
    ten: 'Chuyến Cuối Tăng Ga', ap: 'minh',
    mo: 'Cả {ta} dùng chung một thanh nộ tối đa 150 (nộ cho cả {ta} chỉ cộng một lần). Khi thanh nộ chung trên 80, cả {ta} gây thêm 12% sát thương.'
  },
  ke: {
    taudien_chuong: 'Tàu Leng Keng rung quả chuông đồng vang dội đánh vào một địch gây {suc} Phép, đồng thời nạp thêm {no} nộ vào thanh nộ chung. Đòn không tốn nộ hay lượt chờ, giúp cả chuyến gom điện đều tay.',
    taudien_xetdien: 'Tàu rút 35 nộ từ thanh nộ chung để quẹt cần tiếp điện tóe tia sét trúng 2 địch không cần chờ lượt, gây {suc} Phép và {gay.te} làm Tê trong {luot.te} lượt. Xài liên tay sẽ làm chiêu cuối cả đội đến muộn hơn.',
    taudien_lenben: 'Tàu tiêu 25 nộ từ thanh nộ chung để mở cửa đón một đồng đội lên toa không cần chờ lượt, bọc khiên {khien} máu tối đa, ban Hăng 2 lượt và kéo đồng đội đó đi sớm hơn. Rất lợi để nhường nhịp cho chủ lực.',
    taudien_chayngang: 'Tàu kéo hồi chuông dài chạy dọc hàng ngũ dựng khiên {khien} máu tối đa, ban Lộng gió và Hăng trong 2 lượt cho cả đội, đồng thời hồi lại {no} nộ vào thanh nộ chung. Cả đoàn tàu rầm rập tiến tới.',
    taudien_luongdien: 'Cần tiếp điện trên nóc bùng sáng phóng luồng sét dọc đường ray quét qua mọi địch gây {suc} Phép và {gay.te} làm Tê trong {luot.te} lượt. Cả tuyến phố rung lên giữa màn tia lửa điện.'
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
    batnut: 'Phích Hoa bật chiếc nút bần bắn phụt tia nước nóng vào một địch gây {suc} Phép và {gay.bong} làm Bỏng trong {luot.bong} lượt. Đòn đánh không cần chờ, dùng lúc phích đang cạn suất.',
    rotnuoc: 'Phích nghiêng cổ rót dòng nước sôi sùng sục vào một địch gây {suc} Phép và chắc chắn làm Bỏng trong {luot.bong} lượt. Ruột phích trữ sẵn 3 suất để rót liên tiếp, cứ mỗi 4 lượt mới nạp lại được 1 suất.',
    giunhiet: 'Phích đóng kín nắp toả hơi ấm đều khắp đội, dựng khiên {khien} máu tối đa và ban Hồi trong 2 lượt cho mọi đồng đội. Kỹ năng cần {cd} lượt chờ.',
    soiuc: 'Nước trong phích sôi trào bật tung nắp phun mù mịt khắp sân địch gây {suc} Phép lên mọi địch và {gay.bong} làm Bỏng trong {luot.bong} lượt. Đám địch dính hơi nóng bỏng rát suốt mấy lượt liền.'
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
    kepphoi: 'Dây Phơi bật chiếc kẹp gỗ kẹp phập vào một địch gây {suc} Công với 10% tỉ lệ chí mạng. Đòn đánh không phải chờ lượt, dùng đều tay khi đang chờ nạp suất quất.',
    tayao: 'Hai ống tay áo phất phần phật quất liền 2 nhát vào một địch, mỗi nhát gây {suc} Công với 15% tỉ lệ chí mạng. Chiêu có sẵn 2 suất để xả dồn ngay mấy lượt đầu, nhưng cần tới 5 lượt mới nạp lại 1 suất.',
    giatkep: 'Gió giật mạnh làm dây phơi chao đảo lên cao, tự dựng khiên {khien} máu tối đa, nhận Né trong 2 lượt và nạp {noM} nộ. Kỹ năng có {cd} lượt chờ.',
    bayday: 'Cơn gió lớn cuốn cả dây quần áo quật 4 cú ngẫu nhiên vào đội hình địch, mỗi cú gây {suc} Công và phá tan khiên trên mục tiêu. Mắc phải dây phơi lúc trời nổi gió thì chẳng lớp khiên nào chịu nổi.'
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
    mo: 'Cứ mỗi 2 lượt của con này, trời đổ tối tới lượt kế của nó: lượt của cả {ta} tới nhanh hơn 15%. Hai bên cùng có thì xét Tốc như thường.'
  },
  bidong2: {
    ten: 'Đèn Sân Khấu Tắt', ap: 'minh',
    mo: 'Cứ mỗi 2 lượt của con này, trời đổ tối tới lượt kế của nó: lượt của cả {ta} tới nhanh hơn 15%, còn kỹ năng của Mặt Nạ gây thêm 25% sát thương.'
  },
  ke: {
    matna_cuoimim: 'Ở dáng Mặt Cười, Mặt Nạ lướt qua trêu một địch gây {suc} Phép và tiếp {no} nộ cho cả đội. Khi lật sang dáng Mặt Dữ, đòn hù đánh rát hơn gây 155% Phép và 35% làm Cay mắt trong 2 lượt.',
    matna_latmat: 'Từ dáng Mặt Cười, Mặt Nạ xoay phắt sang dáng Mặt Dữ để nhận Hăng 2 lượt và {noM} nộ, chờ {cd} lượt. Từ dáng Mặt Dữ lật về Mặt Cười sẽ nhận Né 1 lượt và tiếp 10 nộ cho cả đội.',
    matna_muadem: 'Ở dáng Mặt Cười, điệu múa đêm ban Hăng 2 lượt và bơm {no} nộ cho cả đội với {cd} lượt chờ. Khi ở dáng Mặt Dữ, chiêu hoá đòn quét phép gây 150% Phép lên mọi địch và 45% làm Nghẹn trong 2 lượt.',
    matna_hoadia: 'Mặt Nạ Ông Địa phe phẩy quạt giấy gọi trống hội rộn ràng, hồi {hoi} máu tối đa, ban Hăng và Lộng gió trong 2 lượt cùng {no} nộ cho cả đội. Không khí đêm rằm tiếp lửa cho từng đồng đội.',
    matna_tuongco: 'Mặt Nạ Tuồng phóng lớn giữa bóng đêm trợn trừng đôi mắt vẽ mực vào một địch gây {suc} Phép và chắc chắn làm Nghẹn trong {luot.nghen} lượt. Ánh nhìn lạnh gáy khiến đối thủ cứng họng.'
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
    mo: 'Đòn đánh đơn của {dich} có 20% bị Rối Nước giật dây chệch hướng trúng sang một con khác bên {dich}, tối đa 1 lần sau mỗi lượt của Rối.'
  },
  bidong2: {
    ten: 'Rối Loạn Mặt Ao', ap: 'dich',
    mo: 'Đòn đánh đơn của {dich} có 20% bị giật dây trúng sang một con khác bên {dich} (tối đa 1 lần sau mỗi lượt của Rối), và kẻ vừa bị giật dây còn bị Ướt trong 2 lượt.'
  },
  ke: {
    roinuoc_quatnuoc: 'Rối Nước khua tay quạt một làn nước ao vào một địch gây {suc} Phép và {gay.uot} làm Ướt trong {luot.uot} lượt. Đòn đánh gọn nhẹ, không phải chờ lượt.',
    roinuoc_giatday: 'Rối tự bọc khiên {khien} máu tối đa và thả dây ngầm gài bẫy giữ 2 lượt, chờ {cd} lượt. Khi một địch định tung chiêu cuối, sợi dây giật phắt cướp ngay 35 nộ khiến chiêu cuối bị chặn hụt; hết hạn chưa nổ thì Rối nhận 15 nộ.',
    roinuoc_teucuoi: 'Chú Tễu nhảy tớn lên trêu ghẹo một địch gây {suc} Phép, {gay.cay} làm Cay mắt trong {luot.cay} lượt và đẩy lùi lượt đi của nó. Kỹ năng cần {cd} lượt chờ.',
    roinuoc_haoman: 'Tấm mành tre thuỷ đình sập mạnh xuống một kẻ địch gây {suc} Phép, cướp 30 nộ của nó và chắc chắn làm Nghẹn trong {luot.nghen} lượt. Chưa kịp diễn xong vai thì địch đã bị kéo vào hậu trường.',
    roinuoc_rongphun: 'Rối Rồng ưỡn cổ phun trào luồng nước lớn trùm lên mọi địch gây {suc} Phép và chắc chắn làm Ướt trong {luot.uot} lượt. Mặt sân ngập nước mở đường cho cả đội tung đòn tiếp theo.'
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
    rutrom: 'Cây Rơm rút một nắm rơm khô quẹt vào mặt một địch gây {suc} Công và {gay.cay} làm Cay mắt trong {luot.cay} lượt. Đòn đánh không phải chờ lượt để giữ nhịp suốt trận.',
    ramrom: 'Cây Rơm dồn bó rơm khô rát quất cực mạnh vào một địch gây {suc} Công và chắc chắn làm Cay mắt trong {luot.cay} lượt. Chiêu sẵn sàng ngay từ đầu trận nhưng có tới {cd} lượt chờ, cực đau khi đợi nắng từ vòng 4 trở đi.',
    trumrom: 'Cây Rơm xù lớp rơm dày che kín thân dựng khiên {khien} máu tối đa, bật Chắn đòn 2 lượt và nạp {noM} nộ. Kỹ năng có {cd} lượt chờ giúp trụ vững qua những lượt đầu.',
    ngarom: 'Cả cây rơm cao ngất đổ rầm xuống phủ kín mọi địch gây {suc} Công và {gay.ngu} làm Ngủ gật trong {luot.ngu} lượt. Vừa nặng vừa êm đến mức đám địch dễ lăn ra ngủ khì.'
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
    mo: 'Hồi máu dư từ kỹ năng của Siêu Thuốc hoá thành 1 lớp Độc 2 lượt lên một con ngẫu nhiên bên {dich}, mỗi lượt tối đa 1 lớp, hiệu ứng Hồi cuối lượt không tính.'
  },
  bidong2: {
    ten: 'Sắc Cạn Còn Bã', ap: 'dich',
    mo: 'Hồi máu dư từ kỹ năng của cả {ta} hoá thành 1 lớp Độc 2 lượt lên một con bên {dich} (mỗi lượt tối đa 1 lớp, Hồi cuối lượt không tính), và mỗi lớp Độc làm {dich} nhận thêm 5% sát thương.'
  },
  ke: {
    sieuthuoc_rotnuoc: 'Siêu Thuốc nghiêng vòi rót một chén nước đắng vào một địch gây {suc} Phép và {gay.doc} gây Độc trong {luot.doc} lượt. Nếu mục tiêu đang dính hiệu ứng xấu sẵn, chén thuốc chắc chắn gieo Độc trong 2 lượt.',
    sieuthuoc_hamthuoc: 'Siêu rót bát thuốc bổ nóng cho một đồng đội, hồi {hoi} máu tối đa và gỡ sạch hiệu ứng xấu, chờ {cd} lượt. Nếu đồng đội đó vừa được hồi máu trước đấy, bát thuốc hồi thêm 12% máu tối đa rất dễ kích hồi dư hoá Độc.',
    sieuthuoc_xonghoi: 'Làn hơi thảo mộc lan khắp đội hồi {hoi} máu tối đa và ban Hồi trong 2 lượt cho mọi đồng đội, chờ {cd} lượt. Khi Siêu Thuốc còn dưới nửa máu, chiêu hồi thêm 6% máu tối đa và dựng khiên 8% cho cả đội.',
    sieuthuoc_sacba: 'Mẻ thuốc quý sắc kỹ được chia đều cho cả đội, hồi {hoi} máu tối đa và ban Hồi trong 2 lượt cho mọi đồng đội. Cả nhà đầy ắp sức sống còn phần thuốc dư biến thành Độc dội ngược sang phe địch.',
    sieuthuoc_doba: 'Siêu hất cả mẻ bã thuốc đắng ngắt phủ khắp sân địch gây {suc} Phép lên mọi địch và chắc chắn gieo Độc trong {luot.doc} lượt. Khói đắng ám lâu bào mòn dần từng con địch.'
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
    thagau: 'Giếng Làng thả chiếc gàu gỗ hất nước trúng một địch gây {suc} Phép và {gay.uot} làm Ướt trong {luot.uot} lượt. Đây là đòn gây sát thương duy nhất trong ba ô thường và không cần chờ lượt.',
    gautrong: 'Giếng múc lên một gàu nước mát trong vắt cho một đồng đội, hồi {hoi} máu tối đa và rửa sạch mọi hiệu ứng xấu. Kỹ năng có {cd} lượt chờ.',
    tiengvong: 'Tiếng nước vang vọng từ đáy giếng sâu không gây sát thương mà ban Hồi trong 2 lượt và tiếp ngay {no} nộ cho cả đội. Cứ mỗi {cd} lượt chờ lại giúp đồng đội gom chiêu cuối cực nhanh.',
    vottrang: 'Mặt nước giếng ánh lên vầng trăng tròn toả mát khắp đội, hồi {hoi} máu tối đa, dựng khiên {khien} máu tối đa và bơm {no} nộ cho mọi đồng đội. Đứng cạnh giếng làng, cả đội chẳng bao giờ cạn sức.'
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
    mo: 'Mọi đòn đánh đơn của {dich} trúng vào bất kỳ đồng đội nào đều được chia đều sát thương cho tất cả các con còn đứng bên {ta}.'
  },
  bidong2: {
    ten: 'Đất Sành Chịu Nung', ap: 'minh',
    mo: 'Đòn đánh đơn của {dich} trúng đồng đội được giảm 15% tổng sát thương rồi chia đều cho các con còn đứng bên {ta}.'
  },
  ke: {
    phongdat_vovai: 'Phỗng Đất bước tới vỗ mạnh bàn tay đất vào một địch gây {suc} Công, đồng thời tự đắp khiên {khien} máu tối đa. Đây là kỹ năng gây sát thương duy nhất trong ba ô thường và không phải chờ lượt.',
    phongdat_dungtan: 'Phỗng Đất ghìm thân xuống tấn chắc nịch không gây sát thương mà dựng khiên {khien} máu tối đa cho cả đội, chờ {cd} lượt. Khiên đều cả ba con giúp triệt tiêu rất tốt những đòn đơn đã chia nhỏ.',
    phongdat_daptay: 'Phỗng Đất nặn từng nắm đất mát đắp vá cho mọi đồng đội, hồi {hoi} máu tối đa và ban Dội đòn trong 2 lượt cho cả đội. Cả nhà bền bỉ phản đòn sau mỗi {cd} lượt chờ.',
    phongdat_tuongdat: 'Phỗng Đất dang rộng vòng tay gọi thành đất dày bao bọc cả đội, dựng khiên {khien} máu tối đa và gỡ sạch mọi hiệu ứng xấu cho mọi đồng đội. Đòn mạnh mấy chạm tường đất cũng hoá nhẹ tênh.',
    phongdat_quyenphap: 'Phỗng Sành tung cú đấm đất nung nặng trịch vào một địch gây {suc} Công, {gay.nut} làm Nứt giáp trong {luot.nut} lượt và tự dựng khiên {khien} máu tối đa. Cú quyền mộc mạc mà cứng như gạch nung.'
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
    mo: 'Khi còn Thùng Kem Dạo trên sân, con bên {dich} đang bị Chậm sẽ không được giảm lượt chờ kỹ năng và không nạp lại suất dùng.'
  },
  bidong2: {
    ten: 'Đá Muối Lạnh Sâu', ap: 'dich',
    mo: 'Con bên {dich} đang bị Chậm vẫn bị đóng băng lượt chờ và suất nạp, đồng thời cuối mỗi lượt còn mất thêm 5% máu tối đa vì rét buốt.'
  },
  ke: {
    kemdao_bopken: 'Thùng Kem Dạo bóp kèn te te phóng luồng gió lạnh vào một địch gây {suc} Phép và {gay.cham} làm Chậm trong {luot.cham} lượt. Đòn đánh không phải chờ lượt, dùng đều tay để giữ địch đóng băng nhịp.',
    kemdao_phahoi: 'Thùng bật nắp xả thẳng luồng hơi đá trắng xoá vào một địch gây {suc} Phép và chắc chắn làm Chậm trong {luot.cham} lượt. Kỹ năng có {cd} lượt chờ, khoá gọn kỹ năng mạnh của mục tiêu.',
    kemdao_giolanh: 'Cơn gió mang hơi kem mát lạnh thổi lùa qua mọi địch gây {suc} Phép và {gay.cham} làm Chậm trong {luot.cham} lượt. Sau mỗi {cd} lượt chờ lại có thể làm chậm đồng loạt cả đội hình địch.',
    kemdao_dongthung: 'Cả thùng đá bào đổ ập xuống phủ trắng sân địch gây {suc} Phép lên mọi địch, chắc chắn làm Chậm trong {luot.cham} lượt và đẩy lùi lượt đi của chúng. Phe địch vừa đi sau vừa bị khoá cứng lượt chờ.',
    kemdao_kemong: 'Xe Kem rút ống đá muối lạnh buốt phóng thẳng vào một địch gây {suc} Phép. Nếu mục tiêu đang bị Chậm sẵn, cú đập băng buốt tận xương gây thêm 25% sát thương.'
  }
};
