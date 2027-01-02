// Lời kể kỹ năng hệ lua. Cách viết: xem van.js
Object.assign(VAN, {
  // Cua Lò
  kepthan: 'Dí hòn than đỏ vào một địch, gây {suc} sát thương. Mục tiêu có {gay.bong} khả năng bị Bỏng {luot.bong}, cuối mỗi lượt mất {fx.bong} máu tối đa.',
  cangdo: 'Cặp càng nung đỏ kẹp chặt một địch với sát thương {suc}. Có {gay.bong} tỉ lệ làm kẻ địch Bỏng {luot.bong}, cứ cuối lượt lại mất {fx.bong} máu tối đa.',
  monaplo: 'Chúi miệng lò khạc lửa lên cả ba kẻ địch, gây {suc} cho từng mục tiêu. Mỗi địch có {gay.bong} khả năng bị Bỏng {luot.bong}, mất {fx.bong} máu tối đa cuối lượt.',
  nungchay: 'Trút cả bếp than nóng rực lên một địch, gây sát thương {suc}. Địch chắc chắn bị Nứt giáp {luot.nut}, giảm {fx.nut} cả Giáp lẫn Kháng.',
  ralo: 'Chia mẻ bánh mì nóng, hồi {hoi} máu tối đa cho cả đội. Mọi đồng đội còn nhận Hăng {luot.hang}, đánh đau thêm {fx.hang}.',
  // Culi Than
  nemtan: 'Thong thả ném mẩu tàn đỏ vào một địch, gây sát thương {suc}. Tàn lửa có {gay.bong} khả năng gây Bỏng {luot.bong}, cuối lượt địch mất {fx.bong} máu tối đa.',
  vongkhoi: 'Thổi vòng khói chụp lên đầu một địch, gây {suc}. Mục tiêu có {gay.cay} khả năng bị Cay mắt {luot.cay}, sát thương đánh ra giảm {fx.cay}.',
  omthan: 'Ôm cục than ấm, tự tạo khiên bằng {khien} máu tối đa đỡ đòn thay máu và nhận {noM} nộ. Bản thân còn được Hăng {luot.hang}, đánh đau thêm {fx.hang}.',
  demruc: 'Rải mưa tàn than đỏ rực xuống cả ba kẻ địch, gây {suc} lên mỗi mục tiêu. Từng địch có {gay.bong} khả năng dính Bỏng {luot.bong}, mất {fx.bong} máu tối đa khi hết lượt.',
  khoimu: 'Hoá thành làn khói dày phủ kín cả ba kẻ địch với sát thương {suc} mỗi mục tiêu. Từng địch có {gay.cay} tỉ lệ bị Cay mắt {luot.cay}, sát thương gây ra giảm {fx.cay}.',
  // Niêu Con
  govung: 'Gõ nắp vung vào đầu một địch, gây sát thương {suc}. Đồng thời hồi {hoiY} máu tối đa cho đồng đội ít máu nhất (tính cả chính nó).',
  phahoi: 'Phà luồng hơi cơm sôi thẳng vào một địch, gây sát thương {suc}. Có {gay.bong} khả năng khiến địch Bỏng {luot.bong}, hết mỗi lượt mất {fx.bong} máu tối đa.',
  xoicom: 'Xới bát cơm nóng cho một đồng đội (hoặc chính mình), hồi {hoi} máu tối đa và +{no} nộ. Đồng thời gỡ sạch mọi hiệu ứng xấu trên người đó.',
  daynieu: 'Múc cơm đầy niêu chia cho cả đội, mỗi đồng đội hồi ngay {hoi} máu tối đa. Cả đội còn nhận Hồi {luot.hoi}, cuối mỗi lượt tự hồi thêm {fx.hoi} máu tối đa.',
  gionrum: 'Ném miếng cơm cháy giòn thẳng vào một địch, gây sát thương {suc}. Địch chắc chắn bị Niêm Phong {luot.nghen}, tạm khoá kỹ năng hai và ba.',
  // Đèn Xếp
  xepgiay: 'Gấp mỏng mép giấy quẹt vào một địch, gây sát thương {suc}. Lửa đèn có {gay.bong} khả năng làm địch Bỏng {luot.bong}, hao {fx.bong} máu tối đa sau mỗi lượt.',
  bongngua: 'Đoàn ngựa giấy phi qua hai địch ngẫu nhiên, đánh mỗi mục tiêu {suc}. Mỗi địch có {gay.bong} khả năng bị Bỏng {luot.bong}, cuối lượt mất {fx.bong} máu tối đa.',
  thapnen: 'Thắp nến sáng cho một đồng đội (hoặc chính mình), tạo khiên bằng {khien} máu tối đa và +{no} nộ. Con đó còn nhận Hăng {luot.hang}, đánh đau thêm {fx.hang}.',
  demram: 'Xoay tít văng {lan} đốm lửa vào địch ngẫu nhiên (có thể trúng trùng mục tiêu), mỗi đốm gây sát thương {suc}. Mỗi đốm có {gay.bong} khả năng gây Bỏng {luot.bong}, cuối lượt địch mất {fx.bong} máu tối đa.',
  lenden: 'Bật sáng cả phố, giúp cả đội hồi {hoi} máu tối đa, nhận khiên bằng {khien} máu tối đa và thêm {no} nộ. Mọi đồng đội còn được Hăng {luot.hang}, sát thương đánh ra tăng {fx.hang}.',
  // Phích Hoa
  batnut: 'Bật nút phích bắn trúng trán một địch, gây sát thương {suc}. Hơi nóng có {gay.bong} khả năng gây Bỏng {luot.bong}, hết lượt địch mất {fx.bong} máu tối đa.',
  rotnuoc: 'Rót dòng nước sôi lên một địch, gây sát thương {suc}. Nước nóng có {gay.bong} khả năng làm địch Bỏng suốt {luot.bong}, cuối lượt mất {fx.bong} máu tối đa.',
  giunhiet: 'Chia hơi ấm cho cả đội, bọc mỗi đồng đội lớp khiên bằng {khien} máu tối đa. Cả đội còn nhận Hồi {luot.hoi}, cuối mỗi lượt lấy lại {fx.hoi} máu tối đa.',
  soiuc: 'Nước sôi bật nắp văng khắp cả ba kẻ địch, gây {suc} mỗi mục tiêu. Ai dính nước cũng có {gay.bong} khả năng bị Bỏng {luot.bong}, cuối lượt mất {fx.bong} máu tối đa.',
});
Object.assign(VAN_NET, {
  cualo: 'Lò than gặp mùi khét càng cháy bùng. Khi đánh vào địch đang Bỏng (mất máu cuối lượt), Cua Lò gây thêm 25% sát thương.',
  cualo2: 'Mỗi lần dùng kỹ năng đánh trúng địch, Cua Bánh Mì chia bánh hồi 6% máu tối đa cho đồng đội ít máu nhất (tính cả chính nó).',
  culi: 'Thong thả quan sát chờ đối thủ sơ hở. Kẻ địch nào vừa đi lượt gần đây nhất thì chịu thêm 30% sát thương từ bản thân.',
  culi2: 'Cuối mỗi lượt, Culi Khói có 30% khả năng tan vào khói và nhận Né, tránh hẳn 1 đòn (giữ tối đa 2 lượt). Khói còn giăng thì địch đang Cay mắt tung chiêu từ hai mục tiêu trở lên yếu thêm 40%.',
  nieu: 'Niêu cơm vét hoài vẫn còn. Đầu lượt của bản thân, con ít máu nhất trong đội (tính cả bản thân) tự hồi 6% máu tối đa.',
  nieu2: 'Thành niêu cháy cạnh nóng rẫy. Mỗi khi bị địch đánh trúng, có 45% khả năng làm kẻ đó Bỏng 2 lượt, cuối lượt mất 7% máu tối đa.',
  den: 'Tàn lửa trong bụng đèn hay văng ra ngoài. Đầu lượt của bản thân, có 50% khả năng làm một kẻ địch ngẫu nhiên bị Bỏng 2 lượt, cuối lượt mất 5% máu tối đa.',
  den2: 'Đèn này mồi lửa cho đèn kia. Mỗi khi Đèn Phố dùng kỹ năng lên một đồng đội hoặc cả đội, cả đội đều +10 nộ.',
  phich: 'Nước giữ nhiệt ba ngày vẫn sôi sùng sục. Chừng nào Phích Hoa còn đứng trên sân, địch bị Bỏng mất thêm 3% máu tối đa mỗi lượt.',
});
