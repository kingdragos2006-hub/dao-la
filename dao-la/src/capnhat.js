// ===== Thông báo cập nhật (tạm): sau mỗi bản cập nhật, thêm 1 mục mới lên đầu mảng CAP_NHAT =====
// Mỗi mục: { ma (không trùng), ngay, ten, ic (tuỳ chọn), muc: [các dòng ngắn dễ hiểu cho người chơi] }
const CAP_NHAT = [
  {
    ma: '2027-01-02-v2-7-4-thu-tien-hoa-kho-do-phien-cho',
    ngay: '02/01/2027',
    ten: 'v2.7.4 — Tab Tiến Hoá, Kho Đồ & Phiên Chợ Mới',
    ic: 'i_cho',
    muc: [
      'Trang chi tiết Thú: các tab Kỹ năng, Bồi dưỡng, Trang bị và Tiến hoá thu gọn chỉ hiện biểu tượng khi chưa chọn và mở rộng tên khi chạm; bỏ nút Thả chiêu, bỏ nút Đổi chỗ khi xem từng thú và ẩn các biểu tượng hình thái trên sân để chỉ hiện hình thái hiện tại.',
      'Lập tab Tiến hoá riêng để xem trước từng nhánh, so sánh chỉ số sau tiến hoá, đọc bị động và toàn bộ kỹ năng, cùng nút Tiến hoá / Đổi nhánh ngay tại chỗ.',
      'Làm mới giao diện Kho đồ với thanh tab loại đồ, tab trưng bày đủ 6 Bộ đồ, nút Sắp xếp & Lọc; thêm biểu tượng động nội tại cỡ lớn kèm đầy đủ nội dung 2 món và 3 món bằng chữ tiếng Việt.',
      'Mở rộng Phiên Chợ thành 4 gian hàng (Quà quê, Tiệm đồ, Bán & Rã, Lò rèn), mỗi gian đều có tab chia loại đồ, nút Sắp xếp và Bộ lọc chi tiết.',
    ],
  },
  {
    ma: '2027-01-02-v2-7-3-gon-menu-mo-rong-dao',
    ngay: '02/01/2027',
    ten: 'v2.7.3 — Gọn Menu & Mở Rộng Bản Đồ',
    ic: 'non',
    muc: [
      'Gọn nút Menu còn 5 mục: bỏ tab Đồ và Duyên khỏi Menu (vẫn mở thẳng trong trang Thú, Phiên Chợ và Hành trang).',
      'Gộp 3 chế độ Đảo, Cây Đa và Đấu Online vào chung một nút Chiến đấu ngay trong Menu.',
      'Bỏ thanh tiêu đề Đảo Lá / Cây Đa trên cùng để mở rộng toàn bộ bản đồ, thú đi lại và bảng thông tin lên sát mép trên; thu nhỏ nút chuyển Đêm/Ngày cho gọn gàng hơn.',
    ],
  },
  {
    ma: '2027-01-02-v2-7-2-chinh-canh-bieu-tuong',
    ngay: '02/01/2027',
    ten: 'v2.7.2 — Chỉnh Cảnh & Biểu Tượng Chiêu',
    ic: 'trau',
    muc: [
      'Sửa 11 cảnh chiêu 3D bị lệch vị trí, cắt mép hoặc đè lên đồng đội (Bắp Chuối, Nghê Đình, Diều Sáo, Cây Nêu, Thòi Buồm, Thuyền Mắt, Mực Một Nắng, Cóc Cậu, Phổng Đất, Quạt Mo, Cụ Trầu).',
      'Vẽ lại 16 biểu tượng kỹ năng rõ nét và dễ nhận diện hơn (Cua Lò, Dế Sấm, Trâu Đầm, Niêu Cơm, Trầu Cau, Loa Phường, Cối Đá, Rối Nước, Siêu Thuốc, Phổng Đất, Tàu Điện, Mặt Nạ).',
      'Chỉnh thêm khoảng đệm trên cho lưới đồ ở gian Bán/Rã và Lò rèn trong Phiên Chợ để viền khung đồ bậc cao không bị chạm mép trên.',
    ],
  },
  {
    ma: '2027-01-02-v2-7-1-dich-danh-khon',
    ngay: '02/01/2027',
    ten: 'v2.7.1 — Địch Đánh Khôn',
    ic: 'muc',
    muc: [
      'Phe địch từ ải 4 trở đi, ải đêm, Cây Đa và thú câu đố nay biết tính trước nhiều lượt để dứt điểm, phối hợp hiệu ứng và giữ chiêu hợp lý hơn.',
      'Phần tính nước đi của địch được rải đều qua nhiều khung hình ngay trong lúc chờ sẵn có, không làm chậm nhịp trận hay khựng hình.',
      '3 ải đầu, chế độ tự đánh của đội mình và Đấu Online giữ nguyên như cũ; máu địch từ ải 4 và ải đêm được cân lại để độ khó tổng thể vẫn vừa tay.',
    ],
  },
  {
    ma: '2027-01-02-v2-7-0-phien-cho-dau-xuan',
    ngay: '02/01/2027',
    ten: 'v2.7.0 — Phiên Chợ Đầu Xuân',
    ic: 'i_cho',
    muc: [
      'Mở Phiên Chợ 2D ngay trong nút Menu: gom Mua quà và đồ Thường/Khá, Bán & Rã nhiều món cùng lúc, và Lò rèn về một nơi.',
      'Gộp 4 loại tiền còn 3: Xu, Hổ phách và Đá mài. Bỏ lá trắng, mỗi lá cũ tự đổi thành 40 xu; Thổi lá trong Trốn Tìm trừ thẳng 40 xu.',
      'Đồ đổi thành 5 bậc (Thường, Khá, Quý, Hiếm, Báu) và cân lại sức cho cân bằng hơn, không mất món đồ nào đang có.',
      'Vùng 1 rơi tối đa Khá, vùng 2 tối đa Quý, vùng 3/đêm/Cây Đa đủ 5 bậc (trùm +1 bậc); 40 món chưa ra Báu thì món kế chắc chắn ra Báu.',
      'Đánh lại cùng một ải đã qua sẽ giảm thưởng tiền và rơi đồ theo nấc 100%, 60%, 30% (thắng ải khác hồi 1 nấc; kinh nghiệm và quà quê không giảm).',
    ],
  },
  {
    ma: '2027-01-02-v2-6-11-nhe-tua-long-co',
    ngay: '02/01/2027',
    ten: 'v2.6.11 — Nhẹ Tựa Lông Cò',
    ic: 'gio',
    muc: [
      'Tối ưu đổ bóng 3D (chỉ dựng lại bóng khi thú dịch chuyển hoặc theo nhịp êm), giảm 17–31% lượt vẽ và 34–39% số tam giác mỗi khung mà giữ nguyên 100% chất lượng hình ảnh.',
      'Giảm cấp phát bộ nhớ tạm trong vòng lặp 3D, đệm sẵn dữ liệu bảng ải, gradient và ma trận tĩnh trên Bản đồ đảo và Cây Đa, kéo mượt và mát máy hơn rõ rệt.',
    ],
  },
  {
    ma: '2027-01-02-v2-6-10-mua-trum-ca-canh-dong',
    ngay: '02/01/2027',
    ten: 'v2.6.10 — Mưa Trùm Cả Cánh Đồng',
    ic: 'nuoc',
    muc: [
      'Thời tiết trong trận nay phủ kín ra tận đồi ruộng, bến nước và chân trời xung quanh sân đấu, cùng chiều gió và không che máy quay.',
      'Bầu trời và núi xa đổi sắc hài hoà theo mưa ngâu, giông sấm, mây dày, cháy rừng và sương mù, vẫn giữ mượt ở Mức Nhẹ.',
    ],
  },
  {
    ma: '2027-01-02-v2-6-9-tre-gia-them-dot',
    ngay: '02/01/2027',
    ten: 'v2.6.9 — Tre Già Thêm Đốt',
    ic: 'co',
    muc: [
      'Mọi chiêu sau tiến hóa đều được nâng cấp rõ hơn bản gốc: thêm cơ chế, hiệu ứng hoặc đổi nhịp chơi hợp từng nhánh.',
      'Hai cảnh 3D bị lệch (Cả Phố Lên Đèn của Đèn Phố và Hú Vang Sân Gạch của Nghê Con) đã được chỉnh lại gọn, đúng hướng.',
      'Cả 384 kỹ năng của các dạng tiến hóa nay đều có bộ hình riêng vẽ cùng nét, nhìn qua là phân biệt được từng chiêu.',
    ],
  },
  {
    ma: '2027-01-02-v2-6-6-bay-con-bay-ngon-nghe',
    ngay: '02/01/2027',
    ten: 'v2.6.6 — Bảy Con Bảy Ngón Nghề',
    ic: 'i_BAU',
    muc: [
      'Bảy con từng hơi nhạt nay mỗi con có một ngón nghề riêng trong bị động. Bù lại, đòn nền của chúng nhẹ đi 2 tới 18%.',
      'Thòi Lưới đánh kẻ Chậm đau thêm 30%, con nào Tốc chưa bằng nửa nó thì đau gấp đôi. Trâu Cày đánh kẻ có khiên đau thêm 40%.',
      'Anh Tét đánh kẻ vừa được hồi máu đau thêm 40%. Cụ Trầu đánh kẻ đang có hiệu ứng tốt đau thêm 35%.',
      'Cò Quai Thao đau thêm 50% khi có bạn đang Lộng gió. Culi Khói làm chiêu lan của địch Cay mắt yếu thêm 40%.',
      'Kem Chuối lấy 25% phần máu địch bị cản hồi làm khiên cho bạn yếu nhất. Ba con khác được nâng nhẹ cho cân.',
    ],
  },
  {
    ma: '2027-01-02-v2-6-5-phao-no-dau-ngon-da',
    ngay: '02/01/2027',
    ten: 'v2.6.5 — Pháo Nở Đầu Ngọn Đa',
    ic: 'i_tet',
    muc: [
      'Hòn đảo rộng gấp khoảng 12 lần. Nhìn đất là nhận ra tên ải: cầu ngói bắc qua nước ở Cầu Gió, dê đứng vách đá ở Vách Dê, lò than ở Rừng Than. Đất chưa mở nằm dưới biển mây.',
      'Cây Đa 3D: cứ 5 ải là một cành lớn, mỗi ải một nhánh nhỏ. Trời quanh cành đổi theo thời tiết của cành đó.',
      'Trong trận, cả 31 kiểu thời tiết có cảnh 3D: mưa rơi, lá cuốn, đá lăn, mây trôi, cỏ cháy.',
      'Mỗi chiêu có tiếng riêng thu từ đồ thật: than, sành, tre, rơm, đồng, nước... kêu đúng lúc chạm.',
      '13 món trong Hành trang được nặn lại theo đồ thật, có người quay bỏng, rót chè, khiêng kiệu.',
      'Tết về từng màn: đào, mai, quất, nêu, đèn lồng, đêm có pháo hoa.',
      'Muốn bỏ trang trí thì vào Cài đặt, tắt Không khí Tết. Luật và chỉ số không đổi.',
    ],
  },
  {
    ma: '2027-01-02-v2-6-4-rong-cuon-san-trang',
    ngay: '02/01/2027',
    ten: 'v2.6.4 — Rồng Cuộn Sân Trăng',
    ic: 'nuoc',
    muc: [
      'Cả 36 con có động tác và cảnh chiêu mới ở cả ba dạng. Bốn chiêu của một con không còn giống nhau, đồ nghề dùng đúng như ngoài đời.',
      'Năm con rồng được nặn lại theo rồng Việt, thấy rõ đầu, thân, vảy và móng.',
      'Chiêu đứng yên trong sân khi xoay máy quay. Số sát thương nằm hai bên đầu, không đè lên nhau.',
      'Đêm có trăng sáng, trời sao và đom đóm. Các chiêu từng làm giật hình đã nhẹ đi nhiều.',
      'Hiệu ứng khiên, cháy, độc, hồi máu, nứt giáp được làm lại. Nghẹn đổi thành Niêm Phong. Hiệu ứng nào cộng dồn được thì ghi rõ mức tối đa.',
      'Mỗi con chơi đúng vai trò của mình hơn: số của 185 chiêu đã cân lại.',
    ],
  },
  {
    ma: '2027-01-01-v2-6-gio-noi-san-dinh',
    ngay: '01/01/2027',
    ten: 'v2.6 — Gió Nổi Sân Đình',
    ic: 'gio',
    muc: [
      'Cả 36 con có bộ kỹ năng mới. Tiến hoá nhánh nào cũng đổi hẳn chiêu và tuyệt kỹ, hai nhánh chơi khác hẳn nhau.',
      'Chiêu ăn theo bất kỳ chỉ số nào, có khi hai thứ cộng lại như Công và Giáp. Mỗi chiêu có hệ riêng, ghi ngay trên ô kỹ năng.',
      'Ải giờ đánh nhiều đợt, tối đa ba đợt, trùm đứng ở đợt cuối. Máu địch các ải đã chỉnh lại theo bộ kỹ năng mới.',
      'Luật của từng ải hiện thành cảnh trên sân 3D: lửa cháy, nước dâng, mây đen, sét đánh.',
      'Thắng có nút sang ải tiếp và nút đánh lại. Biển tung chiêu gọn còn tên thú và tên chiêu, thú dính bao nhiêu hiệu ứng hiện đủ bấy nhiêu.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-40-dau-online-ban-pick-cong-bang',
    ngay: '31/12/2026',
    ten: 'v2.5.40 — Chế Độ Đấu Online 3v3 Cấm/Chọn (Ban/Pick)',
    ic: 'pvp_dau',
    muc: [
      'Mở chế độ Đấu Online 3v3 ngay từ màn hình chính và bản đồ Đảo Lá: tạo phòng lấy mã 6 ký tự hoặc link mời để thi đấu trực tuyến với bạn bè qua mạng, hoặc bấm Tập Ban/Pick Với Máy để luyện đấu ngay lập tức.',
      'Thể thức Cấm/Chọn (Ban/Pick) chuẩn giải đấu: hai bên luân phiên cấm 2 thú (ABBA) và chọn 3 thú không trùng (ABBAAB) kèm bộ lọc hệ, đồng hồ đếm ngược 30 giây mỗi lượt và xem chi tiết kỹ năng trực tiếp.',
      'Công bằng tuyệt đối — mặc định mở toàn bộ 36/36 thú cấp tối đa 30 (tự do chọn nhánh tiến hoá 1 hoặc 2), trang bị Bậc 4 Gia Truyền +12 với đủ 6 bộ đồ và chỉ số tối đa ngang nhau, Duyên & Sưu tập tối đa cùng kho Hành trang (5 Bảo vật, 8 Quà quê) ngang bằng cho cả hai bên, đồng bộ từng lượt đánh và hoàn toàn không ảnh hưởng bản lưu PvE.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-39-hieu-ung-trang-thai-3d-2d-doc-nhat',
    ngay: '31/12/2026',
    ten: 'v2.5.39 — Hiệu Ứng Trạng Thái 3D & 2D Độc Nhất, Rõ Nét',
    ic: 'fx_nhanh',
    muc: [
      'Thiết kế lại hoàn toàn 15 hiệu ứng trạng thái 3D trên sân đấu để mỗi trạng thái có tạo hình, màu sắc và chuyển động độc nhất, nhìn thoáng qua là nhận ra ngay, không còn trạng thái nào bị mờ nhạt hay trùng lặp.',
      'Nổi bật: Lộng gió (2 dải gió xoắn + đôi cánh ngọc bích vỗ hai bên), Chắn đòn (3 khiên vàng ngũ giác có hồng tâm + tia hút đòn lao từ ngoài vào), Nghẹn (ổ khoá đỏ 3D + dấu gạch chéo X niêm phong), Né (2 bóng ảnh xanh băng lướt trái-phải), Cay mắt (vòng xoáy cay cam + giọt nước mắt xanh 3D), Ngủ gật (3 chữ Z 3D + bong bóng mũi + nhắm mắt), Chậm (cùm tạ xích sắt + mũi tên tím chúc xuống), Nứt giáp (khiên thép vỡ đôi lộ khe nứt cam rực), Hăng (mũi tên chiến đỏ-vàng vút lên), Hồi (dấu cộng ngọc lục bảo 3D bay lên), Dội đòn (vòng vương miện 8 mũi gai đồng ngang thân), Ướt (đám mây mưa 3D rơi xuống vũng nước), Bỏng (than hồng + lửa bùng), Tê (lồng tia sét 3D zigzag) và Độc (bong bóng độc tím-xanh axit sủi bọt).',
      'Vẽ mới 15 biểu tượng 2D riêng biệt cho toàn bộ 15 trạng thái (không còn mượn chung biểu tượng của hệ, chỉ số hay kỹ năng) để hiển thị rõ nét trên thanh máu, thẻ thú và bách khoa.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-38-ban-do-sach-thoang-0-chong-lan',
    ngay: '31/12/2026',
    ten: 'v2.5.38 — Bản Đồ 3D Sạch Thoáng Tuyệt Đối',
    ic: 'v2',
    muc: [
      'Gỡ sạch mọi vật thể chồng lấn, chạm mái, chạm bậc thang và chạm bờ hồ trên toàn đảo: bỏ cổng đèn chắn cầu và sân đình, bỏ cổng núi đè bậc đá Vách Dê, bỏ khối đá trùng bến gỗ tại Ao Làng và Đầm Sen, bỏ cọc đen vách núi lửa và Đỉnh Đồng vướng vách đá.',
      'Chống chồng bậc thang tại toàn bộ các ngã ba (Ruộng Cạn, Cầu Gió, Rừng Than) và cho bậc thang dừng gọn ngoài bệ móng từng công trình, đồng thời nắn nhánh lên Cây Đa tránh mái nhà Ruộng Cạn và mở thoáng lối vào Trốn Tìm.',
      'Nới rộng khoảng thở và giới hạn độ dốc cho mọi cây cối, hoa Tết và mô hình 3D để toàn bộ bản đồ đảo đạt trạng thái sạch đẹp, rõ nét và 0 chồng lấn.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-37-toc-do-luot-tuyen-tinh',
    ngay: '31/12/2026',
    ten: 'v2.5.37 — Tốc Độ & Lượt Tuyến Tính',
    ic: 'toc',
    muc: [
      'Làm lại toàn bộ công thức nhịp lượt theo tỉ lệ tuyến tính trực tiếp với Tốc hiệu dụng: Tốc gấp đôi thì khoảng chờ giảm một nửa và số lượt đi gấp đôi (thay vì căn bậc hai ~41% trước đây).',
      'Hiệu ứng Lộng gió (+30% Tốc) và Chậm (−35% Tốc) tác động trọn vẹn đúng tỉ lệ lên nhịp lượt và cập nhật chuyển động mượt ngay lập tức trên thanh hành động dọc bên trái; luật Gió ngược đảo ngược đối xứng hoàn toàn.',
      'Chuẩn hoá sai số so sánh thời điểm chờ giúp thứ tự dự báo trên thanh hành động khớp 100% với lượt đánh thật kể cả khi các thú chạm cùng thời điểm, đồng thời bảo đảm kỹ năng kéo lượt luôn cho đồng đội đi ngay lập tức.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-36-quy-hoach-dao-chuan-logic',
    ngay: '31/12/2026',
    ten: 'v2.5.36 — Quy Hoạch Đảo Chuẩn Logic, Sạch Chồng Lấn',
    ic: 'v2',
    muc: [
      'Dời Ngọn Hải Đăng ra hẳn Hòn Hải Đăng ngoài khơi phía đông nam (tách biệt hoàn toàn khỏi Cầu Gió và đường tàu buồm), đứng trên đảo đá giữa biển khơi soi sáng luồng thuyền về đêm.',
      'Gỡ bỏ toàn bộ cổng chồng lấn (cổng đèn chắn trước Cổng Gạch Tam Quan, cổng chắn mái Cầu Gió), đặt lại Cổng Núi Torii thẳng hàng trên khoảng đất phẳng trước chân dãy bậc đá lên Vách Dê.',
      'Dọn sạch và quy hoạch lại Chợ Quê, quảng trường Sân Đình, khu dân cư Bãi Sương và dãy núi Đỉnh Sấm Khan: gỡ công trình trùng lắp, tách riêng Chùa Nhiều Tầng, Miếu Hoàng Kim và 3 Tháp Đá Cổ lên các bình nguyên đỉnh núi phẳng.',
      'Áp bộ kiểm tra khoảng trống tự động theo địa hình, độ dốc, đường làng, bậc thang và dấu chân mọi vật thể để bảo đảm 0 chồng lấn trên toàn bản đồ 3D.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-35-dao-la-bach-canh-3d',
    ngay: '31/12/2026',
    ten: 'v2.5.35 — Đảo Lá Bách Cảnh 3D',
    ic: 'v2',
    muc: [
      'Bổ sung thêm 22 bộ mô hình 3D sưu tầm mới phủ kín cả 3 miền đảo, nâng tổng cộng lên hơn 185 chi tiết 3D sống động trên bản đồ.',
      'Vùng Bãi Sương thêm Giếng Làng cổ, ruộng ngô lúa vàng, Chòi nghỉ ven hồ Ao Làng, đụn rơm vàng, xe thồ, cây cổ thụ, chuối quê, bụi tre xanh và khóm nấm rừng quanh gốc Cây Đa.',
      'Vùng Vịnh Nồm thêm Ngọn Hải Đăng sáng đèn ngoài mũi biển, Chòi ngắm Đầm Sen, gian hàng & quầy ẩm thực Chợ Quê chạm khắc, đống lửa trại lễ hội, dừa biển và đàn thiên nga trắng, rùa hồ, cá xanh bơi cùng cá Koi & cá vàng.',
      'Vùng Đỉnh Sấm Khan thêm Miếu Núi Hoàng Kim, 3 Tháp Đá Cổ trên chóp núi, dãy 8 Đèn Đá Cổ dọc lối bậc thang, lửa trại Rừng Than và đàn Chim Hải Âu 3D sải cánh trên bầu trời đảo.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-34-ho-nuoc-tu-nhien-song-dong',
    ngay: '31/12/2026',
    ten: 'v2.5.34 — Hồ Nước Tự Nhiên Sống Động',
    ic: 'b_am',
    muc: [
      'Gỡ bỏ hoàn toàn các tòa nhà giữa mặt hồ Ao Làng và Đầm Sen, mở rộng diện tích hồ với đường bờ cong uốn lượn tự nhiên và mặt nước chuyển sắc nông-sâu có ánh nắng lấp lánh.',
      'Bổ sung trọn bộ mô hình 3D ven hồ sưu tầm mới: bến gỗ dân dã vươn từ bờ, thuyền chèo gỗ bập bềnh, đàn vịt nước bơi lượn, khóm lá súng, hoa sen 3D nở rộ, cỏ lau sậy đung đưa theo gió, đá tảng rêu bờ hồ cùng đàn cá Koi và cá vàng bơi khắp lòng hồ.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-33-dao-rong-phao-hoa-ruc-ro',
    ngay: '31/12/2026',
    ten: 'v2.5.33 — Đảo Rộng Công Trình Lớn, Đêm Hội Pháo Hoa',
    ic: 'sao',
    muc: [
      'Tăng mạnh tỉ lệ toàn đảo và mọi công trình kiến trúc (chùa nhiều tầng, đình phụ, cổng núi, nhà dân, Cây Đa, thuyền buồm) so với sinh vật đi lại trên đảo, cho cảm giác thế giới rộng lớn, hoành tráng và chân thực hơn hẳn.',
      'Lược bỏ nút Hội Xuân 2027 ở sảnh và bản đồ để giao diện gọn gàng, tập trung trọn vẹn vào hòn đảo.',
      'Nâng cấp lớn pháo hoa ban đêm với 8 kiểu dáng riêng biệt (Cúc Đại Đóa, Liễu Vàng Rủ, Hoa Đào 5 Cánh, Nhị Tầng Đồng Tâm, Vòng Sao Thổ, Cọ Vàng Nổ Chùm, Xoắn Ốc Ngân Hà, Trái Tim Xuân), kích thước lớn gấp đôi, có vệt sao đuôi dài rực rỡ và ánh sáng chiếu bừng lên mái đình và mặt biển.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-32-bao-vat-chuan-nhip',
    ngay: '31/12/2026',
    ten: 'v2.5.32 — Bảo Vật Chuẩn Nhịp',
    ic: 'b_kieu',
    muc: [
      'Căn lại toàn bộ vị trí, tỉ lệ và hướng của 5 Bảo vật làng ngay trước đội hình, không còn lơ lửng, chìm bệ hay đâm xuyên qua thú trên sân.',
      'Mõ Cá Gỗ nay treo dưới vòm cổng đình đầu sân kèm đèn lồng, trống lân và chiêng đồng; dùi gỗ vung gõ đúng vào thân mõ khiến mõ đung đưa bật nảy từng nhịp.',
      'Ấm Chè Đầu Đình dựng bàn trà có dù giấy che mát, bày chén trà thẳng hàng trên mặt bàn, ấm quay đúng đầu vòi nghiêng rót dòng trà ngọc vào từng chén rồi mời bay tới từng đồng đội.',
      'Bó Đuốc Rước Đêm thu gọn vòng đá lửa vừa khít phe địch với 6 bó đuốc phun lửa, khói cay mắt đúng từ đầu ngọn đuốc; Khánh Đá ngồi khớp trên bệ bàn và dùi gõ chuẩn giữa mặt đá; Kiệu Rước Làng đi thành hàng dọc đại lộ giữa sân có Đầu Rồng dẫn đầu, hai dù giấy che kiệu, lồng đèn treo cao cùng trống lân và chiêng đồng theo sau.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-31-vach-nui-bac-thang-thu-sinh-dong',
    ngay: '31/12/2026',
    ten: 'v2.5.31 — Vách Núi Bậc Thang, Đảo Thêm Sức Sống',
    ic: 'v2',
    muc: [
      'Dựng lại vách núi và sườn đồi độ dốc cực lớn phân tầng rõ rệt: từ đồng bằng ven biển bật thẳng lên gò Cây Đa, Sân Đình, vách đá Vách Dê, Rừng Than, Đường Mây tới Đỉnh Sấm chọc trời có thớ đá vách dựng sắc nét.',
      'Mọi đoạn đường dốc nay trở thành dãy bậc thang 3D thực thụ bằng đá phiến và đất nung có thành bậc, trụ đá bám khít từng triền núi.',
      'Sửa hẳn tập tính thú trên bản đồ 3D theo đúng địa hình: thú hệ Nước tự do bơi lội tung gợn sóng trong Ao Làng, Đầm Sen và Sông Làng; thú hệ Gió/bay lượn chao cánh vượt vách núi; thú trên cạn tránh vách dựng và nhún nhảy leo từng nấc bậc thang.',
      'Mang trọn bộ mô hình 3D thật đã sưu tầm lên hòn đảo: chùa nhiều tầng, đình phụ, cổng núi, dù giấy Chợ Quê, hộp quà, dưa hấu, đèn cột, đèn lồng, thuyền gỗ ra khơi, mây điêu khắc và đàn cá Koi 3D bơi lượn trong hồ.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-30-ven-may-don-xuan',
    ngay: '31/12/2026',
    ten: 'v2.5.30 — Vén Mây Đón Xuân',
    ic: 'sao',
    muc: [
      'Nâng mạnh chênh lệch độ cao trên đảo 3D đúng từng tên gọi: từ Bờ Cỏ, Bãi Lầy ven biển lên Ruộng Cạn, Sân Đình, Gò Cây Đa tới vách đá Vách Dê, Đường Mây và Đỉnh Sấm chọc trời; bỏ toàn bộ bảng hiệu rườm rà.',
      'Vùng đất, ải đấu và Cây Đa chưa mở khóa nay chìm trọn trong biển mây mù 3D và không thể chạm tới; mỗi khi qua ải mở vùng mới sẽ có hoạt ảnh vén mây, tỏa nắng vàng đầy khí thế.',
      'Đưa không khí Tết 3D trực tiếp lên từng miền đảo và phân biệt rõ ngày – đêm: Hoa Đào, Cây Nêu, mâm Bánh Chưng ở Bãi Sương; Hoa Mai vàng, cổng đèn lồng, dù giấy, trống lân và hoa đăng ở Vịnh Nồm; đèn cột cung đình, cờ phướn, đèn trời và pháo hoa 3D rực rỡ trên Đỉnh Sấm về đêm.',
      'Áp dụng đồng nhất một phiên bản Lễ hội Xuân rực rỡ trên toàn đảo và lược bỏ nút bật tắt trong Cài đặt cho gọn gàng.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-29-hanh-trang-day-song',
    ngay: '31/12/2026',
    ten: 'v2.5.29 — Hành Trang Dậy Sóng',
    ic: 'b_kieu',
    muc: [
      'Tăng tần suất phát động cho toàn bộ 5 Bảo vật trong Hành trang để bùng nổ đều đặn hơn trong trận.',
      'Thêm màn Xem thử ngay trong Hành trang cho đủ 13 Quà quê và Bảo vật, kèm chọn tốc độ và phát lại.',
      'Nâng cấp hiệu ứng sân đấu hoành tráng hơn với thêm 5 đạo cụ 3D mới, cột lửa, vương miện nước và ánh sáng động.',
      'Ải 2 đợt nay chuyển liền mạch: xong đợt 1 quái đợt 2 xuất hiện ngay trên sân, không còn múa thắng hay cắt cảnh rời rạc.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-28-cot-luot-ro-nhip',
    ngay: '31/12/2026',
    ten: 'v2.5.28 — Cột Lượt Rõ Nhịp',
    ic: 'toc',
    muc: [
      'Thanh hành động chuyển thành cột dọc cỡ lớn bên trái sân, phóng to rõ mặt thú đang tới lượt.',
      'Thêm hoạt ảnh vệt sáng, mũi tên và nhãn khi thú được kéo lượt lên hoặc bị đẩy lượt xuống.',
      'Gọn góc phải trong trận: bỏ nút mức hình, gom Nhật ký, Tự đánh và Tốc độ thành nút vuông chỉ hiện biểu tượng.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-27-nho-tang-cay-da',
    ngay: '31/12/2026',
    ten: 'v2.5.27 — Ghi Nhớ Tầng Cây Đa',
    ic: 'da',
    muc: [
      'Cây Đa tự động ghi nhớ cành và cụm cành bạn vừa chọn gần nhất: thoát game vào lại vẫn mở đúng ngay tại tầng đó thay vì nhảy lên tầng cao nhất.',
      'Khi chọn cụm khác bằng mũi tên hoặc xoá dữ liệu chơi lại, vị trí ghi nhớ cũng được cập nhật và làm mới tương ứng.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-26-lam-tron-chi-so-chi-mang-trang-bi',
    ngay: '31/12/2026',
    ten: 'v2.5.26 — Sửa Lỗi Hiển Thị Số Lẻ Chỉ Số Trang Bị',
    ic: 'do',
    muc: [
      'Sửa triệt để lỗi hiển thị số thập phân dài (như 2,9000000000000004% hay 2,89999999%) khi mặc thử, so sánh tỉ lệ chí mạng và các chỉ số trang bị trong Kho đồ.',
      'Chuẩn hóa làm tròn và dấu phẩy thập phân đồng nhất cho mọi chỉ số, duyên ban đêm và bản lưu trang bị cũ.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-25-thu-du-moi-dang-thu-phong-luoi',
    ngay: '31/12/2026',
    ten: 'v2.5.25 — Đủ Mọi Hình Thái, Thu Phóng Lưới Thú',
    ic: 'thu',
    muc: [
      'Tab Thú nay hiển thị trọn bộ tất cả các dạng của từng loài (dạng gốc cùng hai nhánh tiến hóa, đủ 96 hình thái), chạm thẻ nào mở thẳng đúng dạng đó.',
      'Thêm cụm nút thu phóng (− / +) trên thanh lọc để chỉnh kích thước thẻ và số thú mỗi hàng tùy thích, kèm hỗ trợ chụm/tách hai ngón trên điện thoại và Ctrl + cuộn chuột trên máy tính.',
      'Bộ lọc vai trò và sắp xếp theo lực chiến nay tính chính xác theo từng hình thái riêng lẻ.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-24-bau-vat-ra-san-qua-que-khai-tiec',
    ngay: '31/12/2026',
    ten: 'v2.5.24 — Báu Vật Ra Sân, Quà Quê Khai Tiệc',
    ic: 'tui',
    muc: [
      'Đẩy thanh thứ tự hành động gọn sang bên phải sát cụm nút điều khiển ở cả trận 3D và 2D, dễ quan sát giữa sân hơn.',
      'Tất cả tám món Quà Quê nay hiện hình 3D sống động ngay trên sân đấu đúng từng món: khoai lùi bếp than, bát chè đậu ván cắm thìa đứng, bánh đa ớt bùng lửa, ca nước vối chuyền tay, hũ mạch nha dính chặt, ống nổ bỏng gạo bắn rào rào tới bát cháo hành tỏa khói ấm.',
      'Năm Bảo Vật Làng ra sân bằng đại cảnh 3D riêng đầy khí thế: Mõ Cá Gỗ gõ vang cùng đèn lồng và nốt nhạc, Ấm Chè Đầu Đình rót trà vào chén sứ, Bó Đuốc Rước Đêm vây vòng lửa, Khánh Đá ngân sóng ngọc dựng khiên và Kiệu Rước Làng rộn ràng trống chiêng sao vàng.',
      'Đổi biển báo tên vật phẩm lên gọn phía trên khi xuất hiện trên sân 3D để ngắm trọn hiệu ứng không bị che khuất.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-23-phao-hoa-khai-xuan-dao-la',
    ngay: '31/12/2026',
    ten: 'v2.5.23 — Pháo Hoa Khai Xuân Đảo Lá',
    ic: 'sao',
    muc: [
      'Đổi mới sảnh mở đầu đón Năm Mới 2027 với đèn trời bay, hào quang linh thú, nhạc lễ hội mới và chạm trời bắn pháo hoa ngay tại chỗ.',
      'Thay bốn kiểu chuyển cảnh mượt mà theo từng nơi: màn lụa khai xuân, song kiếm vào trận, hoa đăng mở lối và ánh sao khải hoàn.',
      'Thêm nút lồng đèn mở Hội Xuân 2027 để bắn 5 kiểu pháo hoa, thả đèn trời, hái 16 câu đối linh thú và nhận Bao Lì Xì Khai Xuân một lần.',
      'Chỉnh khung hộp thoại triện vàng, ánh kim lướt nút bấm, tia sáng khi chạm và thêm công tắc bật tắt Lễ hội Năm Mới trong Cài đặt.',
    ],
  },
  {
    ma: '2026-12-31-v2-5-22-gio-que-hoa-tau-ngan-thanh',
    ngay: '31/12/2026',
    ten: 'v2.5.22 — Gió Quê Hòa Tấu Ngàn Thanh',
    ic: 'i_nhac',
    muc: [
      'Thêm bộ nhạc Hòa Tấu thu thật cho trọn 14 cảnh từ làng đảo, bến nước, núi đêm tới đấu trùm và khải hoàn.',
      'Bổ sung tiếng chim sáng, dế đêm và ếch đồng ngoài đời khi dạo bản đồ đảo ngày và chuyển sang đảo ban đêm.',
      'Nút đổi nhạc trong Cài đặt nay xoay vòng ba bộ Hòa Tấu, Đông Ấm và Gió Đảo để bạn chọn tùy ý.',
      'Căn lại nhịp ra đòn khớp tiếng cho đủ 30 chiêu thức của sáu linh thú mới, giữ trọn kho tiếng va chạm sắc nét.',
    ],
  },
  {
    ma: '2026-12-30-v2-5-21-non-xanh-ben-nuoc-duong-lang',
    ngay: '30/12/2026',
    ten: 'v2.5.21 — Non Xanh Bến Nước Đường Làng',
    ic: 'map',
    muc: [
      'Làm mịn toàn bộ mặt đảo, bờ cát, thửa ruộng và vách núi, xóa hẳn vết răng cưa cho cảnh quê sắc nét và rực rỡ hơn.',
      'Vẽ lại đường làng đất nện, sân gạch đỏ và bậc đá rêu trên núi liền mạch qua từng cửa ải, hòa tự nhiên vào cỏ cây.',
      'Bổ sung thác nước khe núi đầu nguồn, mặt nước sông hồ gợn nắng trong veo cùng sóng bọt trắng ôm sát bờ đảo.',
      'Đắp lại nền đá ong, bậc hiên sân nhà, thềm đình chùa và gian chợ quê ngay ngắn, không còn chỗ chồng lấn.',
    ],
  },
  {
    ma: '2026-12-30-v2-5-20-so-tay-phep-tinh-ro-rang',
    ngay: '30/12/2026',
    ten: 'v2.5.20 — Sổ Tay Phép Tính Rõ Ràng',
    ic: 'so',
    muc: [
      'Thêm mục Công thức ngay trong Cách chơi, giải thích đủ phép tính sát thương, Giáp/Kháng, chí mạng, khiên, tốc độ và nộ.',
      'Nói rõ các quy tắc dễ nhầm: trần khiên 50% máu, Bỏng và Độc xuyên khiên, chống khống chế liên tiếp, và Đảo Đêm giảm nửa duyên.',
      'Bổ sung chi tiết vào lời giải thích biểu tượng khắp game và mở nhanh bảng Công thức ngay từ tờ 1000 điểm ở mục Thú.',
    ],
  },
  {
    ma: '2026-12-30-v2-5-19-song-but-muc-tau-quat-nang',
    ngay: '30/12/2026',
    ten: 'v2.5.19 — Song Bút Mực Tàu Quạt Nắng',
    ic: 'i_nuoc',
    muc: [
      'Mực Nghiên và Mực Ông Đồ dùng chính bút trên tay để chấm mực và viết nét ngoằn ngoèo, bỏ hẳn bút ảo.',
      'Chiêu Vẩy Mực đổi sang dáng nghiên đá bo tròn dân gian, hất sóng mực tàu đen bóng bám mặt địch gây Cay mắt.',
      'Làm lại chiêu cuối Múa Bút theo thế Thủy Mặc Liên Hoàn: lướt chém ba đường mực quanh câu đối đỏ rồi dựng cột xoáy.',
      'Mực Một Nắng có bộ ba chiêu mới đúng chất phơi nắng: Phẩy Quạt Nan, Loá Kính Phơi Nắng và Gió Mặn Phơi Giàn.',
    ],
  },
  {
    ma: '2026-12-30-v2-5-18-nghieng-nghien-hoa-rong-muc',
    ngay: '30/12/2026',
    ten: 'v2.5.18 — Nghiêng Nghiên Họa Rồng Mực',
    ic: 'i_nuoc',
    muc: [
      'Chiêu Chấm Mực dí thẳng đầu ngòi bút lông 3D đẫm mực vào mặt địch, để lại vết mực bóng rồi rút nộ.',
      'Chiêu Xin Chữ mở cuộn giấy 3D khối thật đắp nổi nét ngoằn ngoèo hai mặt rồi xoay lộn 3D ném vào địch.',
      'Chiêu Vẩy Mực dựng nghiên mực đá 3D hất cả sóng nước mực đen-xanh vô thẳng mặt cả ba địch.',
      'Chiêu cuối Múa Bút dùng một cây đại bút 3D bay liền mạch vẽ sống rồng mực quấn địch rồi hạ bút điểm mắt.',
    ],
  },
  {
    ma: '2026-12-30-v2-5-17-net-muc-ngoan-ngoeo-soi-cham',
    ngay: '30/12/2026',
    ten: 'v2.5.17 — Nét Mực Ngoằn Ngoèo Soi Chậm',
    ic: 'f_cham',
    muc: [
      'Chiêu Xin Chữ của Mực Nghiên đổi sang cuộn nét mực ngoằn ngoèo đúng chất thú, bỏ chữ viết trên giấy.',
      'Thêm nút chỉnh tốc độ ngay trong màn xem trước thú để dễ ngắm từng động tác và hiệu ứng chiêu thức.',
      'Hạ mức tốc độ Chậm xuống 0.35 lần trong cả trận đấu và xem trước để quan sát thật rõ từng chiêu.',
    ],
  },
  {
    ma: '2026-12-30-v2-5-16-khai-but-vay-muc-rang-chu',
    ngay: '30/12/2026',
    ten: 'v2.5.16 — Khai Bút Vẩy Mực Rạng Chữ',
    ic: 'i_nuoc',
    muc: [
      'Làm lại toàn bộ động tác và hiệu ứng 3D cho cả 5 chiêu thức của Mực Nghiên, tách biệt rõ từng chiêu.',
      'Mỗi hình thái Mực Nghiên, Mực Ông Đồ và Mực Một Nắng nay có 12 màn diễn riêng với bút lông, liễn đỏ và quạt nan.',
      'Chiêu cuối Múa Bút dựng rồng mực đóng ấn triện; Nướng Thơm Lừng mở bếp than vỉ nướng tỏa khói thơm cả sân.',
    ],
  },
  {
    ma: '2026-12-30-v2-5-15-gom-loc-gon-mat-xep-luc',
    ngay: '30/12/2026',
    ten: 'v2.5.15 — Gom Lọc Gọn Mắt Xếp Lực',
    ic: 'loc',
    muc: [
      'Gom toàn bộ nút lọc hệ, vai trò, quê và có/chưa vào bên trong nút Lọc thú để lưới thẻ thoáng rộng hơn.',
      'Bảng Lọc thú hỗ trợ chọn nhiều hệ, nhiều vai trò và nhiều quê cùng lúc, báo ngay số thú khớp.',
      'Thêm nút sắp xếp nhanh theo lực chiến cao xuống thấp, thấp lên cao hoặc theo cấp độ ngay trên thanh công cụ.',
    ],
  },
  {
    ma: '2026-12-30-v2-5-14-tron-so-chi-mang-gon-gang',
    ngay: '30/12/2026',
    ten: 'v2.5.14 — Tròn Số Chí Mạng Gọn Gàng',
    ic: 'sao',
    muc: [
      'Sửa lỗi tỉ lệ chí mạng và chỉ số trang bị hiện số lẻ dài kiểu 2,9000000000000004% do sai số cộng số thực.',
      'Làm tròn chuẩn khi cộng chỉ số trong bộ đồ, màn thông tin thú và trong trận đấu.',
      'Giữ nguyên độ chính xác của hệ số tính sát thương và ghi chép trong nhật ký trận.',
    ],
  },
  {
    ma: '2026-12-30-v2-5-13-rang-vien-vang-giu-net-xua',
    ngay: '30/12/2026',
    ten: 'v2.5.13 — Rạng Viền Vàng Giữ Nét Xưa',
    ic: 'no',
    muc: [
      'Chiêu cuối khi sẵn sàng chỉ làm sáng viền và tỏa hào quang, tia sáng, sao băng ra ngoài.',
      'Phần tranh, màu nền và dải tên bên trong ô chiêu cuối giữ nguyên sắc nét như bản cũ.',
    ],
  },
  {
    ma: '2026-12-29-v2-5-12-lung-tua-nui-mat-trong-vinh',
    ngay: '29/12/2026',
    ten: 'v2.5.12 — Lưng Tựa Núi Mặt Trông Vịnh',
    ic: 'i_dat',
    muc: [
      'Dáng đảo mở rộng tự nhiên với vũng vịnh, bán đảo, bãi bồi cửa sông và dãy núi đá ôm lưng.',
      'Phân khu rõ giữa làng quê, bờ vịnh sân đình chợ quê, chùa trên gò cao và không gian thoáng mắt.',
      'Đường làng và đường núi uốn mềm nối thẳng sân trước công trình, tinh gọn biển hiệu vừa mắt.',
      'Sửa triệt để ranh giới đất nước, chống chồng lấn công trình cây cối và giãn cách linh thú 3D.',
    ],
  },
  {
    ma: '2026-12-29-v2-5-11-rop-bong-da-cong-mai-dinh',
    ngay: '29/12/2026',
    ten: 'v2.5.11 — Rợp Bóng Đa Cong Mái Đình',
    ic: 'i_dat',
    muc: [
      'Hòn đảo mở rộng thoáng đãng với núi non trập trùng, sông hồ uốn lượn và thảm cỏ bụi cây.',
      'Cây đa, cây đề có gốc rễ bám đất, rễ phụ buông rủ cùng nhiều bụi tre làng chia đốt.',
      'Mười hai cửa ải hoá thành đình làng, chùa cổ, cổng tam quan, cầu ngói, chợ quê kèm hoành phi.',
      'Linh thú dạo quanh đảo đều hiện tượng đất nặn nổi sống động, nắng ban ngày trong trẻo sắc nét.',
    ],
  },
  {
    ma: '2026-12-29-v2-5-10-chieu-cuoi-rang-vien-rong',
    ngay: '29/12/2026',
    ten: 'v2.5.10 — Chiêu Cuối Rạng Viền Rồng',
    ic: 'no',
    muc: [
      'Chuẩn hoá toàn bộ câu từ sang bản thân, đồng đội, đối phương, rõ nghĩa và gọn gàng hơn.',
      'Chiêu cuối tỏa sáng rực rỡ với viền động vân mây, ngọc đỉnh, sao băng và chớp sáng.',
      'Hiệu ứng chiêu cuối rực rỡ hiển thị cả ở màn xem trước kỹ năng và khi so nhánh tiến hoá.',
    ],
  },
  {
    ma: '2026-12-29-v2-5-9-dung-nhip-chieu-moi-no',
    ngay: '29/12/2026',
    ten: 'v2.5.9 — Đúng Nhịp Chiêu Mới Nở',
    ic: 'khien',
    muc: [
      'Sửa lỗi bật khiên và hào quang trạng thái sớm khi thú chưa tung xong chiêu ở cả xem trước lẫn trong trận.',
      'Đòn vừa đánh vừa tự bọc khiên hoặc hồi máu giờ kích hoạt gọn sau khi thú đánh xong và về thế.',
      'Đồng bộ nhịp nở khiên, hồi máu, đổi dáng và vỡ khiên trên toàn bộ kỹ năng 3D và 2D, bỏ hiệu ứng lặp đôi.',
    ],
  },
  {
    ma: '2026-12-29-v2-5-8-dao-rang-nang-dem-len-den',
    ngay: '29/12/2026',
    ten: 'v2.5.8 — Đảo Rạng Nắng Đêm Lên Đèn',
    ic: 'trang',
    muc: [
      'Bản đồ ngày và đêm tách bạch rõ: ban ngày rực nắng ấm, ban đêm xanh sâu lung linh ánh đèn.',
      'Ba vùng Bãi Sương, Vịnh Nồm, Đỉnh Sấm tách rõ địa hình: suối cầu, tre làng, dừa biển và núi đá bazan.',
      'Thêm hàng loạt vật thể động: cánh diều, guồng nước, thuyền buồm, đàn chim, cờ hội và mây trôi.',
      'Đảo đêm bừng sáng với đèn lồng, cửa sổ ấm, hoa đăng, đèn trời, đom đóm, dung nham và tia sét thật.',
    ],
  },
  {
    ma: '2026-12-29-v2-5-7-du-no-ruc-hao-quang',
    ngay: '29/12/2026',
    ten: 'v2.5.7 — Đủ Nộ Rực Hào Quang',
    ic: 'no',
    muc: [
      'Ô chiêu cuối khi đủ nộ sẽ tỏa hào quang vàng rực, tia sáng xoay và sao lấp lánh.',
      'Hiệu ứng chạy mượt trên cả trận 3D lẫn 2D mà vẫn giữ rõ tên và hình chiêu.',
    ],
  },
  {
    ma: '2026-12-29-v2-5-6-tram-chieu-tram-dang-sang-san',
    ngay: '29/12/2026',
    ten: 'v2.5.6 — Trăm Chiêu Trăm Dáng Sáng Sân',
    ic: 'i_thu',
    muc: [
      'Sáu bạn mới đều có đạo cụ đất nặn và màn ra chiêu riêng sát từng mô tả.',
      'Mặt Nạ, Thúng Chai và Nghé Đầm đổi dáng là biến đổi ngoại hình lẫn chiêu thức rõ rệt.',
      'Thử chiêu đổi dáng ngay trong mục Thú để xoay ngắm cả hai dáng của thú.',
      'Bổ sung đạo cụ và hiệu ứng riêng để cả trăm bảy mươi tư chiêu đều có dấu ấn riêng.',
    ],
  },
  {
    ma: '2026-12-29-v2-5-5-nan-hinh-du-dang-duom-mau',
    ngay: '29/12/2026',
    ten: 'v2.5.5 — Nặn Hình Đủ Dáng Đượm Màu',
    ic: 'i_thu',
    muc: [
      'Sáu bạn mới cùng cả hai nhánh tiến hoá đều đã có tượng đất nặn xoay đủ góc.',
      'Thẻ thú, mục Thú và trận đánh đều hiện tượng nổi sống động thay cho tranh phẳng.',
      'Màu sắc từng chiêu thức của đủ mười hai hệ rõ ràng, nổi bật đúng chất riêng.',
      'Từng cú đánh, đòn hồi máu và lớp khiên đều rạng lên sắc màu đặc trưng của hệ.',
    ],
  },
  {
    ma: '2026-12-29-v2-5-4-dao-noi-giua-bien-troi',
    ngay: '29/12/2026',
    ten: 'v2.5.4 — Đảo Nổi Giữa Biển Trời',
    ic: 'i_dat',
    muc: [
      'Bản đồ giờ là hòn đảo sống: thú của bạn đi lại trên đó, trời đổi sáng tối.',
      'Kéo và phóng to để ngắm đủ mười hai ải, Cây Đa cùng bãi Trốn Tìm ngay trên đảo.',
      'Ải chưa mở có sương phủ, ải nên đánh tiếp hiện mốc vàng nảy lên dễ thấy.',
      'Chạm vào thú đang dạo quanh quê để nghe tiếng kêu, chạm nút trăng để đổi sang đêm.',
      'Tắt Hình 3D trong Cài đặt sẽ quay về bản đồ phẳng như trước.',
    ],
  },
  {
    ma: '2026-12-29-v2-5-3-sau-khach-la-len-dao',
    ngay: '29/12/2026',
    ten: 'v2.5.3 — Sáu Khách Lạ Lên Đảo',
    ic: 'i_thu',
    muc: [
      'Sáu bạn mới lên đảo, mỗi con bẻ một luật của trận đấu.',
      'Tàu Leng Keng gom chung thanh nộ, Phỗng Đất chia đòn đơn cho cả đội.',
      'Rối Nước giật dây làm địch đánh nhầm bạn, Siêu Thuốc biến máu hồi dư thành Độc.',
      'Thùng Kem Dạo đóng băng lượt chờ của địch Chậm, Mặt Nạ gọi đêm tới đi nhanh hơn.',
      'Đủ 12 hệ cùng bộ lọc hai hàng gọn gàng trên màn điện thoại.',
    ],
  },
  {
    ma: '2026-12-26-v2-5-2-ai-nhanh-chan-hon',
    ngay: '26/12/2026',
    ten: 'v2.5.2 — Ai Nhanh Chân Hơn',
    ic: 'toc',
    muc: [
      'Bỏ hẳn vòng đấu. Mỗi con tự chờ tới lượt mình, Tốc càng cao thì đi được càng nhiều lượt.',
      'Hàng hình trên cùng là các lượt sắp tới, một con nhanh có thể hiện nhiều lần.',
      'Chiêu đẩy lượt đưa địch xuống cuối hàng chờ, chiêu kéo lượt cho bạn đi ngay.',
      'Bị động và luật ải trước tính theo vòng nay tính theo lượt, cả đàn được cân lại sức.',
      'Tốc độ đánh có thêm mức Chậm để nhìn kỹ từng chiêu.',
      'Trong trận có nút Cài đặt ở góc trái, Thoát trận nằm trong đó.',
    ],
  },
  {
    ma: '2026-12-26-v2-5-1-dan-cu-vo-moi',
    ngay: '26/12/2026',
    ten: 'v2.5.1 — Đàn Cũ Võ Mới',
    ic: 'i_luc',
    muc: [
      'Cả đàn học lại kỹ năng theo nhiều lối chơi: con không cần chờ, con đốt máu, con gài bẫy, con đổi dáng.',
      'Nhiều ải có hai đợt địch. Thắng đợt 1, đội hồi lại 20% máu rồi gặp ngay đợt 2.',
      'Chọn đồ là thấy ngay cả bộ đang mặc, mặc thử và so hơn kém trước khi đeo.',
      'Tiến hoá, bắt thú và trùm ra sân đều có cảnh 3D riêng. Chạm để bỏ qua.',
      'Hết chiêu dùng được thì có nút Nghỉ để lấy thêm nộ.',
    ],
  },
  {
    ma: '2026-12-26-v2-5-ca-dao-thuc-giac',
    ngay: '26/12/2026',
    ten: 'v2.5 — Cả Đảo Thức Giấc',
    ic: 'i_dep',
    muc: [
      'Mở menu thì cảnh phía sau vẫn sống. Nút nào cũng có tên, bớt nút trùng và chữ thừa.',
      'Luật, thời tiết, bị động, quà và đồ đều ghi rõ áp dụng cho ai.',
      'Ải nào cũng có một luật riêng, một mặt tốt một mặt xấu. Chạm vào hai hình nhỏ để đọc.',
      'Lực chiến hiện trên từng con thú và cả đội, chạm vào số để xem từ đâu mà có.',
      'Chiêu thức diễn lại toàn bộ: mười hai hệ mười hai chất, chiêu cuối có đèn rọi. Nước, gió, mưa ăn khớp với cảnh.',
      'Chiêu nào ra chiêu nấy: gọi ba bò chín trâu là có đủ ba bò chín trâu chạy qua.',
      'Bộ nhạc mới Đông Ấm cho mùa đông. Vào Cài đặt chạm bông tuyết để đổi qua lại với nhạc cũ.',
    ],
  },
  {
    ma: '2026-12-26-v2-4-1-vung-suc-qua-dem',
    ngay: '26/12/2026',
    ten: 'v2.4.1 — Vững Sức Qua Đêm',
    ic: 'i_luc',
    muc: [
      'Số lực đội của bạn giờ giữ nguyên một con số duy nhất khi chuyển giữa ngày, đêm và Cây Đa.',
      'Khi đội vượt mức cấp của ải đêm, thanh lực hiện rõ mức tính của ải và chạm vào xem chi tiết.',
    ],
  },
  {
    ma: '2026-12-26-v2-4-gop-gio-thanh-bao',
    ngay: '26/12/2026',
    ten: 'v2.4 — Góp Gió Thành Bão',
    ic: 'i_suu',
    muc: [
      'Mỗi loài thú bạn có góp cho cả đàn Máu +5 hoặc một chỉ số khác +1, thay cho Hội và Đồng hương.',
      'Xem trước kỹ năng ở mục Thú giờ diễn y như trong trận 3D: đủ hiệu ứng, có bóng, xoay góc nhìn thoải mái.',
      'Mọi con thú cùng lên thang 1000 điểm. Con số to hơn, mạnh yếu giữa các con vẫn ngang nhau.',
      'Mỗi con thú có nhãn vai trò: Mũi Nhọn, Quét Sân, Phá Đám, Lá Chắn, Chăm Đàn, Tiếp Lửa. Lọc và xếp đội nhanh hơn.',
      'Trang bị bớt lấn át, đồ của bạn vẫn còn nguyên. 22 kỹ năng cùng vài món còn yếu được chỉnh lại.',
    ],
  },
  {
    ma: '2026-12-26-v2-3-san-dien-ky-nang-bo-do',
    ngay: '26/12/2026',
    ten: 'v2.3 — Sân Diễn Kỹ Năng & Bộ Đồ Thủ Công',
    ic: 'i_bua',
    muc: [
      'Sửa triệt để lỗi xem trước kỹ năng ở mục Thú: thay thế hẳn 2 động tác chung chung bằng 19 nhóm diễn xuất xương 3D và chuyển động 2D riêng phủ kín toàn bộ 144 kỹ năng — kẹp càng, há hàm cắn, phóng lưỡi cóc, húc sừng, lăn tròn 360 độ, bật nhảy giáng trời, mở nắp lò phun lửa/hơi nóng, quăng sóng lưới, lốc xoáy, sải cánh bổ nhào, bắn loạt nhiều phát, múa bút thư pháp, gọi sấm sét, gõ trống phát loa, thổi sáo rước đèn, trói rễ, hồi máu, dựng luỹ khiên và tụ lực gồng gân.',
      'Thêm hình nhân rơm mục tiêu bên phải sân khấu để nhìn rõ đường đạn bay, vệt chém, tia sét và nhịp trúng đòn ngay khi chạm vào thú hoặc từng ô kỹ năng.',
      'Thiết kế lại toàn bộ trang chi tiết thú: đẩy sân khấu xem thú sang nửa trái màn hình, sắp xếp gọn nửa phải thành 3 tab riêng theo tính năng (Kỹ năng, Bồi dưỡng, Trang bị); bổ sung nút Ẩn/Hiện bảng phải để trượt ẩn bảng thông tin và đẩy thú ra chính giữa toàn màn hình kèm đủ 4 ô thử kỹ năng và đổi 3 dạng tiến hoá.',
      'Vẽ lại hoàn toàn 18 hình trang bị riêng biệt cho đủ 6 bộ đồ (Lửa Rơm, Gốm Cổ, Gió Bấc, Lụa Vân, Sương Muối, Đồng Đen) theo đúng tên gọi và chất liệu dân gian của từng món Vòng, Áo, Guốc.',
      'Nâng cấp hiệu ứng động cho từng bộ đồ và vật phẩm theo bậc: tàn lửa bay ở Lửa Rơm, ánh men ngọc ở Gốm Cổ, làn gió lướt ở Gió Bấc, cánh hoa sen rơi ở Lụa Vân, tinh thể băng lấp lánh ở Sương Muối và hào quang trống đồng xoay ở Đồng Đen.',
    ],
  },
  {
    ma: '2026-12-26-v2-2-dong-am-dao-la',
    ngay: '26/12/2026',
    ten: 'v2.2 — Đông Ấm Đảo Lá: Hội Xuân, 12 Hệ & Thú Sống Động',
    ic: 'i_lon',
    muc: [
      'Khoác áo lễ hội Đông Ấm · Đón Xuân lên toàn bộ giao diện game: nền đảo tuyết rơi, đèn lồng đung đưa, dây đèn lễ hội, phủ tuyết và hoa đào/hoa mai trên các nút và bảng hộp thoại; nút Bắt đầu được đưa ra chính giữa màn hình mở đầu.',
      'Tinh gọn và cân bằng lại bảng thuộc tính xuống còn 12 hệ (Lửa, Nước, Cỏ, Đất, Điện, Gió, Băng, Sắt, Độc, Võ, Vía, Đêm) với 39 khắc, 35 kháng, 4 vô hiệu; phần khắc/bị khắc/kháng/vô hiệu được cất gọn, chỉ hiện chi tiết khi chạm vào ô biểu tượng hệ.',
      'Mỗi con thú và từng nhánh tiến hoá (đủ 78 hình thái) đều có bảng màu đa sắc, chuyển động 2D sống động, hiệu ứng động và hoạ tiết tràn viền riêng không trùng lặp; hai nhánh tiến hoá trái/phải nay ngang nhau về độ rực rỡ và lấp lánh.',
      'Mở rộng khung xem thú trong mục Thú và bổ sung màn Xem thú mở rộng (xem trước cả thú lúc nhỏ lẫn hai nhánh tiến hoá): chạm vào thú để xem nó thả kỹ năng ngẫu nhiên kèm hiệu ứng và âm thanh riêng, hoặc bấm thẳng từng ô kỹ năng để xem trước.',
      'Trong Hành trang, thêm nút Đổi thú (và nút đổi nhanh ở từng vị trí) mở kho thú ngay trước trận để chạm hoặc kéo thả đổi đội hình; nâng cấp viền động, ánh kim và tràn viền theo từng bậc cho trang bị, quà quê, bảo vật làng, ấn son và duyên hội.',
      'Sửa triệt để lỗi không cuộn đọc hết tờ cập nhật và lỗi không xem được các bản cũ: nay vuốt tay hoặc lăn chuột mượt khắp nội dung, bấm "Các bản trước" để xem toàn bộ lịch sử ngay trong hộp thoại (hoặc mở lại từ Cài đặt và màn mở đầu).',
    ],
  },
  {
    ma: '2026-12-26-v2-0-he-thong-18-he',
    ngay: '26/12/2026',
    ten: 'v2.0 — Hệ thống 18 hệ & Song hệ',
    ic: 'i_len',
    muc: [
      'Mở rộng từ vòng 6 hệ sang bảng khắc chế đầy đủ 18 hệ (51 cặp khắc, 61 cặp kháng, 8 cặp vô hiệu) kèm màu sắc và 12 biểu tượng mới tự vẽ riêng cho Đảo Lá.',
      'Hỗ trợ thú song hệ (hệ chính và hệ phụ): khi đánh tính theo hệ chính, khi đỡ tính cả hai hệ — khắc ×1,25 (khắc cả 2 là ×2), kháng ×0,8 (cả 2 là ×0,5), 1 khắc 1 kháng là ×1, chỉ cần 1 hệ vô hiệu là ×0.',
      'Đòn vô hiệu (×0) gây đúng 0 sát thương và không gây hiệu ứng xấu; đòn mở đầu không tính hệ (ô 1) vẫn trúng bình thường; máy tự đánh đã biết tránh đòn ×0.',
      'Thêm màn Bảng khắc hệ 18 hệ gọn cho điện thoại (mở từ mục Thú, Cách chơi hoặc chạm vào biểu tượng hệ trên thẻ thú), hiển thị rõ khắc, bị khắc, kháng, vô hiệu; 12 hệ chưa có thú được ẩn khỏi bộ lọc/bắt thú và hiện mờ trong bảng.',
      'Thẻ chi tiết và hồ sơ thú nay ghi rõ thú bị khắc, kháng và vô hiệu những hệ nào.',
    ],
  },
  {
    ma: '2026-12-26-the-bai-thu-tien-hoa',
    ngay: '26/12/2026',
    ten: 'Thẻ bài thú tiến hoá tràn viền và hiệu ứng động',
    ic: 'i_lon',
    muc: [
      'Thiết kế lại thẻ bài thú trong mục Thú (cùng màn So 2 nhánh và Tiến hoá) theo kiểu thẻ sưu tầm với viền hai lớp, nền chuyển sắc và ruy-băng tên.',
      'Thú càng tiến hoá (nhánh 1, nhánh 2, thú câu đố đã lớn hoặc cấp cao từ 20) càng nổi bật với khung mạ vàng/ánh ngọc, hoa văn theo hệ (lửa, sóng, lá, đá, sét, mây gió) và hình thú phóng to tràn khỏi viền thẻ.',
      'Thêm chuỗi hiệu ứng động lặp mượt cho thẻ: đung đưa lơ lửng, hào quang quay, viền đổi màu, ánh kim shiny quét chéo, sao lấp lánh và bốc khói / tàn lửa / bong bóng / lá bay / tia sét / làn gió theo hệ.',
    ],
  },
  {
    ma: '2026-12-26-am-thanh-144-ky-nang',
    ngay: '26/12/2026',
    ten: 'Âm thanh kỹ năng chuẩn xác, vui nhộn, lực và vang',
    ic: 'i_loa',
    muc: [
      'Bổ sung 28 nhóm tiếng thu thật miễn phí bản quyền (CC0) phủ kín 100% cả 144 kỹ năng: càng cua kẹp, quẫy bùn, sáo diều, ve kêu mùa hè, gõ vung gốm, men rạn, bật nút phích, trượt vỏ chuối, lưỡi cóc táp, đục đá khắc tên, vó ngựa, loa phường, heo đất ủi mõm...',
      'Sửa các chỗ tiếng chưa khớp tên chiêu (loa phường, gõ vung/nắp, múa bút, ve hát...) và tách rõ nhịp ra chiêu với nhịp trúng đòn.',
      'Giữ trọn lực đánh, độ vang sân đình và giữ nguyên nhạc nền game.',
    ],
  },
  {
    ma: '2026-12-26-dong-huong',
    ngay: '26/12/2026',
    ten: 'Đổi tên "Sức vùng" thành "Đồng hương"',
    ic: 'i_vung',
    muc: [
      'Đổi tên "Sức vùng" trên toàn bộ game thành "Đồng hương" cho gần gũi và dễ hiểu hơn (cùng bộ với Duyên và Hội).',
    ],
  },
  {
    ma: '2026-12-26-keo-tha-va-ky-nang-gon',
    ngay: '26/12/2026',
    ten: 'Kéo thả nhanh và ô kỹ năng gọn góc phải',
    ic: 'i_tay',
    muc: [
      'Kéo thả trực tiếp khắp game: kéo thú từ danh sách thả vào 3 ô đội hình (hoặc kéo đổi chỗ giữa 3 con), kéo đồ thả lên mặt thú để đeo nhanh, kéo quà quê/bảo vật vào túi hành trang và kéo món ăn thẳng lên mặt thú để cho ăn.',
      'Trong trận đấu, 4 kỹ năng thu gọn thành bộ icon vuông to rõ ngay góc dưới bên phải, chừa rộng sân đấu và không làm xoay camera 3D.',
      'Chạm icon để chọn đánh nhanh; nhấn giữ lên icon kỹ năng sẽ hiện bảng mô tả chi tiết ngay phía trên kèm nhãn loại kỹ năng chính (Sát thương, Khống chế, Gây bất lợi, Hồi máu, Tạo khiên, Hỗ trợ...).',
    ],
  },
  {
    ma: '2026-12-25-mo-ta-ro-rang',
    ngay: '25/12/2026',
    ten: 'Mô tả kỹ năng và tính năng rõ ràng hơn',
    ic: 'i_sach_',
    muc: [
      'Viết lại toàn bộ gần 200 mô tả kỹ năng và bị động của 30 thú: vẫn giữ nét dân dã gần gũi nhưng bỏ chữ vòng vo, nói rõ mục tiêu, con số và tác dụng hiệu ứng ngay trong câu.',
      'Làm rõ giải thích hiệu ứng (Bỏng, Ướt, Tê, Nứt giáp, Chắn đòn...), bộ trang bị, bảo vật làng, sức vùng, luật Đảo Đêm và thời tiết Cây Đa.',
      'Bổ sung giải thích chi tiết hơn cho bảng Cách chơi, Nghĩa của hình và chú thích khi giữ tay lên biểu tượng.',
    ],
  },
  {
    ma: '2026-12-25-trang-thu-giua',
    ngay: '25/12/2026',
    ten: 'Trang thú: thú đứng giữa màn',
    ic: 'i_thu',
    muc: [
      'Trang chi tiết thú đổi sang bố cục 3 cột cân đối: con thú đứng ngay giữa màn hình (xoay 3D trực tiếp không còn bị nút Cho ăn che đầu).',
      'Bên trái là các tab dạng tiến hoá, bị động và kỹ năng; bên phải là chỉ số, đồ đang đeo, duyên/hội và nút vào đội hoặc tiến hoá.',
    ],
  },
  {
    ma: '2026-12-25-bieu-tuong',
    ngay: '25/12/2026',
    ten: 'Ít chữ hơn, đòn có lực hơn',
    ic: 'i_tay',
    muc: [
      'Mọi màn dùng hình thay cho chữ. Giữ tay lên hình nào là hiện tên hình đó.',
      'Nút mới gặp vẫn kèm tên trong ba lần đầu. Muốn lúc nào cũng có tên thì bật trong Cài đặt.',
      'Chí mạng, hạ gục và chiêu cuối có rung màn, chớp sáng và khựng một nhịp.',
      'Cách chơi gọn lại, có thêm bảng nghĩa của mọi hình.',
    ],
  },
  {
    ma: '2026-12-25-am-thanh-sac-net',
    ngay: '25/12/2026',
    ten: 'Âm thanh sắc nét, vang sân đình',
    ic: 'i_loa',
    muc: [
      'Lọc sạch tiếng đục trầm, nâng độ giòn sắc kiểu game thẻ bài: đòn chém bén, chí mạng và khắc hệ kêu keng nổi bật, đỡ đòn và vỡ khiên tách bạch hẳn.',
      'Mỗi hệ có sắc thái riêng dễ nhận ra ngay giữa trận: lửa rầm rừ kèm tia nổ, nước ríu rít giọt bắn, điện xẹt giòn, đất rung trầm chắc, gió rít bén, cỏ leng keng trong trẻo.',
      'Tăng độ vang sân đình rộng cho chiêu cuối, hồi máu, nhận thưởng và tiếng thú kêu sống động hơn; nút bấm vang gọn nhẹ, nhạc nền giữ nguyên.',
    ],
  },
  {
    ma: '2026-12-25-am-thanh',
    ngay: '25/12/2026',
    ten: 'Âm thanh vang và rõ hơn',
    ic: 'i_loa',
    muc: [
      'Hiệu ứng đòn đánh, chiêu cuối, chí mạng, khắc hệ, hồi máu và nút bấm được làm lại nghe vang, có lực và rõ hơn trên loa điện thoại.',
      'Nhạc nền giữ nguyên.',
      'Từ giờ sau mỗi bản cập nhật, game sẽ tự hiện một tờ thông báo ngắn như thế này để bạn nắm ngay có gì mới.',
    ],
  },
];

// hiển thị tờ "Có gì mới" / "Nhật ký cập nhật": luôn cuộn mượt được hết mọi dòng và chuyển xem bản cũ ngay trong hộp thoại
function moCapNhat(ban = CAP_NHAT[0], xemCu = 0) {
  if (!ban) return;
  const goc = [].concat(ban);
  let xem = !!xemCu;
  const sc = { y: 0, full: 0 };
  const dsCua = () => (xem ? CAP_NHAT : goc);
  const wMax = 560;
  const caoNoiDung = (w, ds) => {
    const rw = w - 64;
    let th = 4;
    for (const b of ds) {
      th += 36;
      for (const s of b.muc) th += lines(s, rw, 14).length * 20 + 7;
      th += 10;
    }
    return th + 12;
  };
  const tinhCao = w => clamp(caoNoiDung(w, dsCua()) + 118, 224, Math.min(480, H - 16));
  const m = sheet(wMax, tinhCao, xem ? 'Nhật ký cập nhật' : 'Có gì mới', (x, y, w, h) => {
    const ds = dsCua(), top = y + 48, vh = h - 114, rw = w - 64;
    const raw = caoNoiDung(w, ds);
    const ve = () => {
      let q = top + 4;
      for (const b of ds) {
        rr(x + 16, q, w - 40, 28, 9, '#fff6dd', GOLD, 2);
        if (b.ic && ICON[b.ic]) ico(G, b.ic, x + 22, q + 4, 20);
        const tx0 = b.ic && ICON[b.ic] ? x + 47 : x + 26;
        tx(b.ten, tx0, q + 14, 14.5, RED, { f: 'd', max: w - 138 });
        tx(b.ngay, x + w - 32, q + 14, 12.2, '#6b5750', { al: 'right', f: 'b' });
        q += 36;
        for (const s of b.muc) {
          G.beginPath(); G.arc(x + 26, q + 8, 3.2, 0, 7); G.fillStyle = RED; G.fill();
          const n = para(s, x + 38, q, rw, 14, INK, { lh: 20 });
          q += n + 7;
        }
        q += 10;
      }
      return q - top;
    };
    // luôn dùng scrollBox với chiều cao thực (không bị cắt ngắn), hỗ trợ vuốt tay và lăn chuột
    scrollBox(sc, x + 6, top, w - 20, vh, Math.max(vh, sc.full || raw), () => { sc.full = ve() + 10; });
    if (sc.max > 2) {
      const k = Math.max(24, vh * vh / (vh + sc.max));
      rr(x + w - 12, top + 2, 5, vh - 4, 2.5, 'rgba(138,106,68,.24)');
      rr(x + w - 12, top + 2 + (vh - 4 - k) * sc.y / sc.max, 5, k, 2.5, '#a06a2e');
      if (sc.y < sc.max - 4) {
        const gd = G.createLinearGradient(0, top + vh - 26, 0, top + vh);
        gd.addColorStop(0, 'rgba(248,236,210,0)'); gd.addColorStop(.82, PAPER);
        G.fillStyle = gd; G.fillRect(x + 8, top + vh - 26, w - 26, 27);
        const cx = x + w / 2, cy = top + vh - 7;
        G.beginPath(); G.moveTo(cx - 9, cy - 5); G.lineTo(cx, cy + 2); G.lineTo(cx + 9, cy - 5);
        G.strokeStyle = RED; G.lineWidth = 3; G.lineCap = G.lineJoin = 'round'; G.stroke();
      }
    }
    const coCu = CAP_NHAT.length > 1;
    if (coCu) {
      const bw = (w - 50) / 2;
      btn('cncu', x + 18, y + h - 56, bw, 44, xem ? 'Chỉ bản mới nhất' : 'Các bản trước', () => {
        xem = !xem; sc.y = 0; sc.full = 0; m.title = xem ? 'Nhật ký cập nhật' : 'Có gì mới'; nudge(400);
      }, { size: 14.5, c: '#2b6a78', k: xem ? 've' : 'nk', chu: 1 });
      btn('cnok', x + 32 + bw, y + h - 56, bw, 44, 'Đã hiểu', closeModal, { size: 16, f: 'd', k: 'tich', chu: 1 });
    } else {
      btn('cnok', x + w / 2 - 115, y + h - 56, 230, 44, 'Đã hiểu', closeModal, { size: 16, f: 'd', k: 'tich', chu: 1 });
    }
  });
  openModal(m);
}

// kiểm tra và tự mở thông báo đúng 1 lần khi vào màn bản đồ chính (bỏ qua người mới tạo đội và tránh chồng lên tờ coGiMoi cũ)
function kiemCapNhat(man, moiTao) {
  const moi = CAP_NHAT[0];
  if (!moi || !S || !S.tut || S.tut.cn === moi.ma) return;
  if (moiTao) { S.tut.cn = moi.ma; commit(); return; }
  if (!S.tut.v9) return; // lần vào này tờ dạy giữ tay (itChu trong kq.js) sắp hiện, để lần vào bản đồ sau mới báo, không bật hai tờ liền nhau
  setTimeout(() => {
    if (scr === man && !trans && !modals.length && S && S.tut.cn !== moi.ma) {
      const i = CAP_NHAT.findIndex(b => b.ma === S.tut.cn), lo = i > 0 ? CAP_NHAT.slice(0, i) : moi; // bỏ lỡ mấy bản thì gộp hết vào một tờ
      S.tut.cn = moi.ma;
      commit();
      moCapNhat(lo);
    }
  }, 750);
}

// gắn vào MapScr mà không cần sửa map.js (giảm đụng mã với nhánh giao diện của Claude)
{
  const MapGoc = MapScr;
  MapScr = class extends MapGoc {
    constructor(sel, dem) {
      // người mới (chưa thắng trận nào, chưa qua ải, chưa chơi trốn tìm) hoặc người đang xem tờ coGiMoi cũ (!v8) thì đánh dấu sẵn để không bật chồng 2 bảng
      const moiTao = S && S.tut && ((!S.tut.v8) || (!S.tut.cn && !S.wins && !S.clear && !(S.bat && S.bat.v)));
      super(sel, dem);
      kiemCapNhat(this, moiTao);
    }
  };
}
