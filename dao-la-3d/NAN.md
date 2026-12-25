# Nặn một loài thú, đủ ba dáng (đọc sau BRIEF.md)

Mỗi loài có dáng gốc và hai nhánh tiến hoá: `shots/ref_<id>.png` (trái: gốc, giữa: nhánh 1, phải: nhánh 2; dưới hình có tên). Mã vẽ trong `dao-la/src/art.js, art2.js, art3.js` (tìm theo id; lấy đúng màu và tỉ lệ). Mẫu đã làm: `models/cualo.mjs`, `models/nieu.mjs`, `models/heo.mjs`.

- File của bạn: `models/<id>.mjs`, chạy ra ba lưới `luoi/<id>.js`, `luoi/<id>1.js`, `luoi/<id>2.js` (tên trong `new Mo('<id>1', ...)` là khoá). Phần chung giữa ba dáng viết thành hàm có tham số. Làm dáng gốc cho đẹp trước, rồi mới tới hai nhánh. Chạy với `node models/<id>.mjs [khoá...]` thì chỉ nặn khoá đó cho nhanh.
- 8 tới 12 nghìn tam giác một dáng, file dưới 280 KB. Không đặt MIN. Nặng quá thì tăng ô lưới `o` của miếng to và phẳng, bớt miếng vụn.
- Bộ khớp bắt buộc như BRIEF.md, cả ba dáng cùng tên khớp chung (`goc than dau mat nham tayT tayP chanT chanP`, thêm khớp riêng nếu hợp: cánh `canhT canhP`, đuôi `duoi`, hàm `ham`, vây, buồm, nón...). Con không có tay thì cho `tayT`, `tayP` vào bộ phận thay tay (cánh, vây, lá). `m.diem` đủ và đúng cho từng dáng.
- Dáng tiến hoá to hơn dáng gốc một chút (cao 1.6 tới 1.95), nhìn vào biết ngay là con đó lớn lên, và khác nhau rõ.
- **Nhìn từ góc máy của game**: máy chéo từ trên cao, thấy cả sau lưng lẫn mặt. Lưng, đỉnh đầu và hai bên phải được nặn tử tế chứ không chỉ mặt trước; hình vẽ chỉ có mặt trước thì tự nghĩ lưng cho hợp. Từ xa (cao cỡ 90 px) vẫn nhận ra ngay con gì: khối lớn rõ, màu tương phản, chi tiết nhỏ thì to lên một chút.
- `src/nghi_<id>.js`: cử động lúc đứng chờ, chỉ một khối `NGHI.<id> = (c, t, q) => {...}` (xem `src/dien_cualo.js`, `src/dien_nieu.js` và hàm `buoc` của lớp Con trong `src/san3.js`): một hai cử động rất riêng của con đó, nhẹ, chạy đúng với cả ba dáng (khớp nào không có thì `c.set` tự bỏ qua). Không khai gì khác ra ngoài.
- Soi: `node tools/xem.cjs <khoá> 520 -35,0,35,120,180 '{}' 14` và góc cao `30`; các tư thế thử ở cuối BRIEF.md. Đặt cạnh hình vẽ mà so. Hỏi thêm: nó có đang giống nhân vật có sẵn nào (phim, game, hãng, đồ chơi) không? Giống thì đổi tỉ lệ, mắt, dáng, và ghi vào báo cáo.
- Báo cáo cuối ngắn: ba khoá, số tam giác và KB từng file, khớp riêng và chiều xoay, chỗ chưa ưng, nghi giống ai không.
