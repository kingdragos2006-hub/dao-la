# Dàn động tác cho từng con (đọc sau BRIEF.md)

Mỗi con có một file `src/dien_<id>.js` (script thường, chạy sau `src/san3.js`), khai:
```js
NGHI.cualo = (c, t, q) => { c.set('lua', [0, 0, Math.sin(t * 5) * 4], null, [1, 1 + Math.sin(t * 9) * .08, 1]); }; // cử động riêng lúc đứng chờ, chạy mỗi khung, thật nhẹ
DIEN.cualo = {
  async kepthan(c) { const { a, q, H, cam } = c; ... await c.trung(); ... await a.veNha(300, .3); },
  ...
};
```
Đọc kỹ `src/san3.js` (lớp `Con`, `May`, hàm `dienKN`, `mot`) và phần API ở đầu mỗi hàm trong `src/hieu.js`. Ý chính:

`c` (một lần dùng kỹ năng): `a` con đánh, `ds` các con bị nhắm (không trùng), `q` = ds[0], `d` dữ liệu kỹ năng (KN[...]), `H` hiệu ứng (lớp Hieu), `cam` máy quay, `S` = SAN, `lon` là chiêu cuối, `chet` những con sẽ gục vì đòn này, `va`: đặt `c.va = false` trước khi gọi `trung` nếu tự lo miếng văng khi chạm.
**`await c.trung()`** đúng lúc chạm: lúc đó sân mới hiện số, thanh máu, con bị đánh giật lùi, hiệu ứng, gục. Đòn nhiều mục tiêu: có thể gọi `c.trung(0)`, `c.trung(1)`, `c.trung(2)` theo thứ tự `ds`, hoặc một lần cho tất cả. Quên gọi thì cuối màn diễn sân tự gọi, nhưng sẽ lệch nhịp. Trong lúc `trung` đang chạy, con đánh vẫn cử động được (đừng await nếu muốn chồng nhịp, nhưng phải await trước khi hàm kết thúc).

`a` (lớp Con): `a.dong({khop: {r:[độ], p:[dời], s: co giãn}, ...}, ms, ease)` đưa khớp tới tư thế (số ghi là so với lúc đứng yên, không cộng dồn; khớp nào không nhắc thì giữ nguyên), `a.dat(...)` đặt ngay, `a.ve(ms)` mọi khớp về tư thế đứng, `a.nhun(k, ms)` bẹp hoặc vươn, `a.di({x,z,y,yaw}, ms, {cao, ease})`, `a.aoSat(q, cách, ms, cao)` lao tới sát trước mặt, `a.veNha(ms, cao)`, `a.huongToi(q)`, `a.noi('mieng'|'tay'|'tam'|'dinh'|'chan'|tên khớp|[x,y,z])` ra vị trí thật (Vector3), `a.nhuom(màu, k, ms)`, `a.loe(k, ms)`, `a.nham(1|0)`, `a.nhay(cao, ms)`, `a.ng` = [ngả x, y, z] cả con, `a.s` = 1 nếu địch ở phía +x, -1 nếu ở -x, `a.nha` chỗ đứng.
Khớp của từng con và chiều xoay đúng: ở đầu `models/<id>.mjs` và phần giao việc.
Thời gian: chỉ dùng `await wait(ms)` và `tw(ms, k => ..., ease)` (ease: out io lin in back bounce), không `setTimeout`.
Camera (đọc phần đầu lớp `May` trong `src/san3.js`). Người chơi tự chọn góc nhìn, mặc định chéo từ trên xuống (goc -62, cao 30), đội mình dưới trái, địch trên phải.
- Kỹ năng thường: đứng yên ở góc người chơi, hoặc nhích rất nhẹ bằng `cam.nhich({ve: q, k: .3, gan: 1.12, goc: 6, cao: -3}, 350)` (mọi số đều tính từ góc người chơi đang chọn), rồi `cam.ve(420)`. KHÔNG dùng `cam.canh` với goc tuyệt đối cho kỹ năng thường: người chơi đang nhìn từ bên này mà máy văng sang bên kia là chóng mặt.
- Chiêu cuối (`lon`): `cam.canh({con: a, xa: 4.8, goc: 20, cao: 9}, 380)` là góc tuyệt đối (0 nhìn từ phía +z, âm là từ bên trái). Cho mục tiêu là một con thì máy tự lách sang góc gần nhất không bị con khác đứng chắn; muốn vài con cùng được nằm trong khung thì ghi thêm `bo: [a, ...c.ds]`; ngắm một điểm thì `cam.canh({nhin: [x,y,z], bo: [các con được nằm trong khung], ...})` cũng tự lách. Đội mình đánh: cận mặt nó thường ở goc 10 tới 60 (nó quay mặt về yaw 60), lúc trúng địch thì goc -60 tới -10. Địch đánh: cận mặt goc -110 tới -60 (nó quay mặt về yaw -100). Mỗi chiêu cuối nhiều nhất ba lần đổi góc, tổng quãng xoay dưới 150 độ, rồi `cam.ve(480)` về góc người chơi. `S.toi(.7)` tối sân, `S.chamLai(.2, 120)` khựng một nhịp, `cam.rung(.12)`.
Con thú và hiệu ứng phải thấy rõ, không bị thanh trên (36 px) và ô kỹ năng dưới (khoảng 115 px trong 418) che: vùng thoáng là khoảng giữa.

Chất đất nặn: động tác có lấy đà (bẹp, ngả ra sau), vung nhanh, khựng ở điểm chạm, rồi nảy về mềm. Phóng đại vừa đủ, vui, mỗi kỹ năng nhìn ra ngay là gì dù tắt chữ. Đòn thường xong trong 0.9 tới 1.4 giây kể cả đi về, đòn cả đám tới 1.7 giây, chiêu cuối 2.2 tới 3.2 giây. Con đánh phải về đúng chỗ, mọi khớp về tư thế đứng, không để lại gì trên sân.
Không nhái chiêu, dáng đánh hay góc máy đặc trưng của game khác.

Chụp: `node tools/chup.cjs <id> <kỹ năng> [số ô] [cách ms] [rộng ô] [tỉ lệ] [hậu tố]`, ví dụ `node tools/chup.cjs cualo cangdo 12 90 520`. Biến môi trường: `MAU=0.3` để mục tiêu còn 30% máu (xem cảnh gục), `DICH=1` chọn mục tiêu thứ hai. Kỹ năng hỗ trợ cũng xem được. Cuối lệnh in ra thời lượng, và báo `CHƯA VỀ CHỖ` nếu còn khớp hay vị trí lệch. Xem kỹ bằng Read, soi từng ô; phóng to (rộng 900, ít ô) cho các khoảnh khắc chính. Thanh tên máu do người khác làm song song, chưa thấy trong ảnh cũng không sao.

Đợt 2: thử mỗi kỹ năng với con đánh ở cả ba chỗ (`CHO=0`, `CHO=1`, `CHO=2`) và ba mục tiêu (`DICH=0|1|2`), thêm một góc người chơi khác (`GOC="55,-8,1.3"` là xoay thêm 55 độ, hạ 8 độ, phóng 1.3 lần; `GOC="-28,18,1"`). `a.s` vẫn là 1 khi địch ở phía +x, nhưng địch giờ nằm chéo cả theo z: hướng tới mục tiêu thì dùng `a.huongToi(q)`, `a.truoc(q, cách)`, khoảng cách thì đo thật (`q.nha.x - a.nha.x`, `q.nha.z - a.nha.z`), đừng giả sử lệch thuần theo x. Hai đội cách nhau 3.8 tới 6.8 đơn vị. Đội địch là hình quay 180 độ quanh giữa sân nên với chúng "bên trái" đổi dấu cả x lẫn z.
