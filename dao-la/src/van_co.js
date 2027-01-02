// Lời kể kỹ năng hệ co. Cách viết: xem van.js
Object.assign(VAN, {
  // Măng, Tre Già, Cây Nêu
  bemang: 'Tước lớp bẹ cứng quất vào một địch, gây sát thương {suc}. Quất xong tự bọc lớp khiên bằng {khien} máu tối đa để đỡ đòn thay máu.',
  requan: 'Gọi rễ cây trồi lên siết chân một địch với sát thương {suc}. Bị níu chân, mục tiêu có {gay.cham} khả năng bị Chậm {luot.cham}, giảm {fx.cham} Tốc.',
  nhumam: 'Gọi mầm xanh cho một đồng đội (hoặc chính mình), hồi ngay {hoi} máu tối đa. Con đó còn nhận Hồi {luot.hoi}, cuối mỗi lượt hồi thêm {fx.hoi} máu tối đa.',
  luytre: 'Dựng luỹ tre xanh bảo vệ, hồi {hoi} máu tối đa cho cả đội. Tất cả còn được bọc lớp khiên bằng {khien} máu tối đa để hứng đòn.',
  dungneu: 'Bổ cây nêu ngày Tết xuống một địch, gây sát thương {suc}. Tiếng khánh có {gay.te} khả năng làm địch Tê {luot.te} (mất lượt tới), sau đó miễn Tê và Ngủ gật {fx.te}.',
  // Bé Chưng, Cụ Chưng, Anh Tét
  lanvuong: 'Lăn cả thân bánh vuông húc vào một địch, gây sát thương {suc}. Sau cú húc tự gói thêm lớp khiên bằng {khien} máu tối đa đỡ đòn.',
  buoclat: 'Quăng sợi lạt thít chặt một địch với sát thương {suc}. Kẻ trúng đòn có {gay.te} khả năng bị Tê {luot.te} (mất lượt tới), rồi miễn Tê và Ngủ gật {fx.te}.',
  goila: 'Gói gọn một đồng đội (hoặc chính mình) trong lớp lá, gỡ sạch mọi hiệu ứng xấu. Con đó còn nhận lớp khiên bằng {khien} máu tối đa.',
  mobanh: 'Cởi lạt chia bánh cho cả đội, mỗi đồng đội hồi {hoi} máu tối đa. Cả đội còn nhận Hăng {luot.hang}, mọi đòn đánh ra đau thêm {fx.hang}.',
  catkhoanh: 'Cắt bánh ném liên tiếp {lan} khoanh dẻo vào một địch, mỗi khoanh gây sát thương {suc}. Mỗi khoanh có {gay.nghen} khả năng gây Niêm Phong {luot.nghen}, khoá kỹ năng hai và ba.',
  // Bắp Chuối, Buồng Chuối, Kem Chuối
  nemvo: 'Ném vỏ chuối thẳng vào một địch, gây {suc} sát thương. Kẻ địch có {gay.cham} tỉ lệ trượt chân bị Chậm {luot.cham}, Tốc giảm mất {fx.cham}.',
  votron: 'Rải vỏ chuối dưới chân làm một địch ngã nhào, gây sát thương {suc}. Con đó có {gay.cham} khả năng dính Chậm {luot.cham}, giảm {fx.cham} Tốc.',
  quatla: 'Quật ngang tàu lá chuối dài quét qua cả ba kẻ địch. Cả phe địch đều trúng đòn, từng mục tiêu chịu sát thương {suc}.',
  rungbuong: 'Rung rơi {lan} quả chuối trúng địch ngẫu nhiên (có thể trùng mục tiêu), mỗi quả gây sát thương {suc}. Bản thân hút lại {hut} số máu địch mất để tự hồi.',
  tebuot: 'Phả hơi lạnh nước cốt dừa lên cả ba địch, toàn phe địch hứng {suc}. Từng địch có {gay.cham} khả năng bị Chậm {luot.cham}, giảm {fx.cham} Tốc.',
  // Trầu Têm, Trầu Phượng, Cụ Trầu
  quetvoi: 'Quệt vệt vôi cay lên một địch, gây sát thương {suc}. Đồng thời hút {hut} lượng máu địch vừa mất để hồi cho bản thân.',
  caymoi: 'Dúi miếng trầu cay vào một địch, gây sát thương {suc}. Bản thân hút lại {hut} số máu địch vừa mất để hồi sức.',
  moitrau: 'Mời một đồng đội (hoặc chính mình) miếng trầu têm, hồi {hoi} máu tối đa. Con đó còn nhận Hăng {luot.hang}, sát thương đánh ra tăng {fx.hang}.',
  canhphuong: 'Xoè lá trầu cánh phượng giúp cả đội hồi {hoi} máu tối đa và nhận khiên bằng {khien} máu tối đa. Cả đội còn được Lộng gió {luot.nhanh}, tăng {fx.nhanh} Tốc.',
  quettrau: 'Quết một vệt trầu đỏ thẫm lên một địch, gây sát thương {suc}. Cụ hút về {hut} số máu địch vừa mất để tự hồi cho mình.',
  // Cây Rơm
  rutrom: 'Rút nắm rơm phang tung bụi vào một địch, gây sát thương {suc}. Bụi rơm có {gay.cay} khả năng gây Cay mắt {luot.cay}, làm địch đánh yếu đi {fx.cay}.',
  ramrom: 'Chà cả ôm rơm rặm lên một địch, gây sát thương {suc}. Ngứa rát có {gay.cay} khả năng làm địch Cay mắt {luot.cay}, giảm {fx.cay} sát thương gây ra.',
  trumrom: 'Trùm lớp rơm dày làm khiên bằng {khien} máu tối đa và nhận {noM} nộ. Bản thân còn Chắn đòn {luot.gong}, buộc đòn đơn mục tiêu của địch phải đánh vào mình.',
  ngarom: 'Đổ ụp cả cây rơm vùi lên cả ba kẻ địch, gây {suc} mỗi mục tiêu. Mỗi địch có {gay.ngu} khả năng Ngủ gật {luot.ngu} và mất lượt, nhưng bị đánh trúng sẽ tỉnh ngay.',
});
Object.assign(VAN_NET, {
  mang: 'Tre măng gặp mưa lớn nhanh như thổi. Từ lượt thứ 2 của mình, đầu mỗi lượt Phép tăng thêm 6%, cộng dồn tối đa 5 lần.',
  mang2: 'Địch càng dính nhiều bất lợi càng dễ bị phạt nặng. Mỗi hiệu ứng xấu trên mục tiêu làm sát thương bản thân đánh vào mục tiêu đó tăng thêm 16%.',
  chung: 'Gói nhiều lớp lá bánh mới chắc tay. Mọi lớp khiên bản thân nhận được (tự tạo hay đồng đội cho) đều dày thêm 60%.',
  chung2: 'Tự tay hạ gục một kẻ địch thì bản thân lăn thêm ngay một lượt, lượt thêm đó không cho thêm nữa. Địch nào vừa được hồi máu thì ăn nhát cắt đau thêm 40%.',
  chuoi: 'Chặt hôm trước, hôm sau gốc lại nhú. Lần đầu bị hạ gục trong trận, bản thân đứng dậy ngay với 20% máu tối đa và xoá sạch mọi hiệu ứng.',
  chuoi2: 'Mỗi nhát trúng có 45% khả năng gây Chậm 2 lượt, giảm 30% Tốc. Địch đang Chậm chỉ hồi được nửa máu, 25% phần bị cản hoá khiên cho đồng đội yếu máu nhất.',
  trau: 'Miếng trầu mở đầu cho mọi chuyện êm đẹp. Đồng đội nào được bản thân hồi máu hoặc bọc khiên sẽ được gỡ sạch hiệu ứng xấu.',
  trau2: 'Hơi trầu cay nồng, nhát nào trúng cũng có 30% khả năng làm địch Cay mắt 2 lượt, giảm 20% sát thương. Địch đang có Hăng, Lộng gió, Hồi, Dội đòn hay hiệu ứng tốt khác thì ăn đòn đau thêm 35%.',
  rom: 'Rơm được phơi nắng càng lâu càng giòn. Từ lượt thứ 4 của mình tới hết trận, mọi đòn Cây Rơm đánh ra đều tăng 25% sát thương.',
});
