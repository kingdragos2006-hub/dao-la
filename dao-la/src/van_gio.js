// Lời kể kỹ năng hệ gio. Cách viết: xem van.js
Object.assign(VAN, {
  // Diều Sáo
  quetduoi: 'Cái đuôi dài lướt qua như đùa mà quệt trúng một địch thì đau bằng {suc}. Tỉ lệ chí mạng được cộng thêm {chi}, mà đã chí mạng thì đau gấp rưỡi.',
  thoidat: 'Dồn một hơi thật dài, con diều thổi bay một địch, gây sát thương bằng {suc}. Địch đang chờ tới lượt thì bị dạt xuống đi cuối vòng, còn đã đi rồi thì vòng sau phải đi cuối.',
  tiengsao: 'Gió lên, sáo kêu vi vu, cả đội mỗi con hồi {hoi} máu tối đa và thêm {no} nộ. Ai nghe cũng được Lộng gió trong {luot.nhanh}, Tốc tăng {fx.nhanh} nên từ vòng sau dễ tới lượt sớm hơn.',
  baove: 'Trời đang yên thì bão kéo về, quật cả ba con địch, mỗi con chịu sát thương bằng {suc}. Con nào trúng bão cũng bị cuốn xuống cuối vòng, lỡ đi rồi thì sang vòng sau mới phải đi cuối.',
  phonggiay: 'Gấp góc, vuốt mũi cho thật nhọn rồi phóng thẳng vào một địch, gây sát thương bằng {suc}. Mũi nhọn xuyên qua {xuyen} Kháng, nghĩa là địch chỉ đỡ được bằng phần Kháng còn lại.',
  // Cò Nón
  mo: 'Nhanh như gắp tép dưới ruộng, con cò mổ một địch, gây sát thương bằng {suc}. Mắt nó rất tinh nên tỉ lệ chí mạng tăng thêm {chi}, trúng chỗ hiểm là đau gấp rưỡi.',
  saicanh: 'Đôi cánh sải rộng, con cò lao vút qua một địch với sát thương bằng {suc}. Cú lao nhắm thẳng chỗ hiểm, tỉ lệ chí mạng cộng hẳn {chi}, mà đòn chí mạng đau gấp rưỡi đòn thường.',
  nghiengnon: 'Nghiêng vành nón che mặt, con cò đứng im re, có khiên bằng {khien} máu tối đa và thêm {noM} nộ. Nó được Né, nhát đánh kế tiếp vào nó trượt hẳn, chưa ai đánh thì giữ được {luot.ne}.',
  muathao: 'Tưởng đang múa hội mà quai thao quật xuống {lan} nhát, mỗi nhát trúng ngẫu nhiên một con địch, gây sát thương bằng {suc}. Nhát nào cũng thêm {chi} tỉ lệ chí mạng, quật trúng chỗ hiểm thì đau gấp rưỡi.',
  ganhgao: 'Gánh gạo về tới nơi, cả đội được chia phần, mỗi con hồi {hoi} máu tối đa. Ăn no rồi, ai cũng có thêm lớp khiên bằng {khien} máu tối đa để đỡ đòn thay máu.',
  // Mo Cau
  phephay: 'Gió quạt nghe thì mát, vậy mà một địch phải chịu sát thương bằng {suc}. Địch có {gay.ngu} khả năng lim dim rồi Ngủ gật {luot.ngu}, đang ngủ thì mất lượt nhưng hễ bị đánh là tỉnh ngay.',
  quatnguoc: 'Lật ngược quạt, nó tạt gió vào một địch, phá sạch khiên và cuốn bay mọi hiệu ứng tốt như Hăng hay Hồi. Hết che chắn rồi địch mới chịu sát thương bằng {suc}, chỉ con đang Né là tránh được cả.',
  keomo: 'Nó kéo một đồng đội ngồi trên mo, cho hồi {hoi} máu tối đa và khiên bằng {khien} máu tối đa. Con đó được đi ngay sau lượt này, hoặc đi đầu vòng sau nếu đã đi rồi, trừ khi nó tự kéo chính mình.',
  chintrau: 'Quạt một cái, ba bò chín trâu chạy ào qua giẫm lên cả ba con địch, mỗi con chịu sát thương bằng {suc}. Đàn trâu đi khỏi, nó còn giữ lại {noM} nộ cho lần tung chiêu cuối sau.',
  chemua: 'Áo tơi xoè rộng che cả đội, gỡ sạch mọi hiệu ứng xấu và cho mỗi con lớp khiên bằng {khien} máu tối đa. Riêng nó đứng ra Chắn đòn {luot.gong}, địch muốn đánh một con thì phải đánh nó trước.',
  // Lạc Non
  modong: 'Keng một tiếng, một địch bị mỏ đồng gõ thẳng vào đầu, chịu sát thương bằng {suc}. Mỏ cứng nên có thêm {chi} tỉ lệ chí mạng, gõ trúng chỗ hiểm thì đau gấp rưỡi.',
  luonvong: 'Lượn mấy vòng cho địch chóng mặt, nó bổ nhào xuống một địch, cú bổ đau bằng {suc}. Sẵn đà bay, nó được Lộng gió {luot.nhanh}, Tốc tăng {fx.nhanh}, từ vòng sau dễ được đi trước.',
  trongdong: 'Tiếng trống vang lên, cả đội Hăng trong {luot.hang}, nghĩa là đòn nào đánh ra cũng đau thêm {fx.hang}. Nhịp trống còn phủ lên mỗi con một lớp khiên mỏng bằng {khien} máu tối đa.',
  danchim: 'Cả đàn chim trên mặt trống bay về, sà xuống {lan} lần, mỗi lần mổ ngẫu nhiên một con địch với sát thương bằng {suc}. Tỉ lệ chí mạng của từng nhát tăng {chi}, đã chí mạng là đau gấp rưỡi.',
  rangno: 'Lạc rang nổ lách tách, {lan} hạt văng tứ tung, mỗi hạt trúng ngẫu nhiên một con địch, gây sát thương bằng {suc}. Hạt nào cũng có {gay.nghen} khả năng làm địch Nghẹn {luot.nghen}, chỉ còn dùng được kỹ năng đầu và chiêu cuối.',
  // Dây Phơi
  kepphoi: 'Cái kẹp gỗ bé tí bập vào mũi một địch, gây sát thương bằng {suc}. Kẹp trúng chỗ mềm thì thành chí mạng, đau gấp rưỡi, tỉ lệ này được cộng thêm {chi}.',
  tayao: 'Tay áo trống không quất chan chát vào một địch, trái rồi phải đủ {lan} nhát, mỗi nhát đau bằng {suc}. Địch đang Né cũng chỉ tránh được một nhát, nhát kia vẫn trúng.',
  giatkep: 'Kẹp bung tanh tách, dây áo cuộn lại thành khiên bằng {khien} máu tối đa, gió giật còn cho nó thêm {noM} nộ. Nó được Né trong {luot.ne}, ai đánh tới thì nhát đầu tiên trượt hẳn.',
  bayday: 'Phựt một cái, dây đứt, quần áo bay loạn xạ quất bừa {lan} nhát vào đám địch, mỗi nhát gây sát thương bằng {suc}. Nhát nào chạm tới cũng phá sạch khiên của con đó trước rồi mới tính vào máu.',
});
Object.assign(VAN_NET, {
  dieu: 'Diều mà gặp gió thì khác hẳn. Hễ đang Lộng gió, tức là Tốc được tăng 30%, thì mọi đòn nó đánh ra đau thêm 20%.',
  dieu2: 'Người bằng giấy nên đòn vừa tới đã chao theo gió. Mỗi nhát đánh vào nó có 30% khả năng chỉ trúng sượt, gây được một nửa sát thương.',
  co: 'Vừa vào trận, nó đứng im giả bù nhìn nên có sẵn Né, nhát đầu tiên đánh vào nó sẽ trượt hẳn. Chưa ai đánh thì Né giữ được tối đa 2 lượt của nó.',
  co2: 'Tới lượt mình, chưa làm gì nó đã sẻ phần gạo, hồi 6% máu tối đa cho đồng đội còn ít máu nhất. Nếu chính nó yếu nhất thì nó tự ăn phần đó.',
  mocau: 'Phú ông cứ nài đổi, nó cứ lắc. Đầu mỗi lượt của nó, có 35% khả năng một kỹ năng đang chờ hồi được dùng lại ngay trong lượt đó.',
  mocau2: 'Áo tơi khâu mấy lớp lá, cơn mưa đầu chẳng thấm vào đâu. Mỗi vòng, nhát đầu tiên trúng nó giảm 35% sát thương, từ nhát sau thì đau như thường.',
  lac: 'Có con dẫn đầu thì đàn bay khoẻ hơn, cả đội được tăng 7% Công và Phép suốt trận. Nó có gục giữa chừng thì phần tăng đó vẫn còn nguyên.',
  lac2: 'Lạc phải nứt vỏ rồi mới giòn. Lần đầu tiên bị đánh tụt xuống dưới 50% máu, nó bung vỏ, tăng 25% cả Công lẫn Tốc tới hết trận.',
  phoi: 'Gió vừa nổi là nó đã bay, vòng 1 và vòng 2 luôn đi trước mọi con khác. Chỉ khi bị đẩy xuống cuối vòng hoặc có con được kéo lên đầu, nó mới phải nhường.',
});
