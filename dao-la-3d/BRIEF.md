# Đảo Lá 3D (đọc hết trước khi làm)

Một trang web riêng, một trận 3 đấu 3, màn ngang, chạm trên Oppo Find X7 và Oppo Pad 4 Pro. Người chơi muốn xem Đảo Lá (game tự làm của họ) lên 3D có đẹp và mượt không. Mọi thứ nhìn như **đất nặn bằng tay**: khối tròn, mềm, hơi méo, miếng nọ dán lên miếng kia, có vân tay.
Thư mục làm việc: `dao-la-3d`. Chữ hiện cho người chơi: tiếng Việt thân mật. Chú thích trong mã: tiếng Việt ngắn, như mã sẵn có.

## Bắt buộc: tự làm, không nhái
Originality holds for the whole job. Model these creatures from this game's own drawings, in code, with no downloaded models, textures or sounds. No Pokémon or Poke Đại Chiến characters, props, arena, camera set-up, effects or layout, and nothing that looks like a known character once it is in 3D. Look at each model from several angles and compare it with the drawing and with known characters. The arena is a place in this game's own world, such as a village yard under the banyan tree. Give the models a hand-kneaded clay look, which suits the game and keeps the shapes simple.
Nếu thấy cái gì ra 3D mà giống nhân vật có sẵn (phim, game, hãng nào cũng vậy), sửa cho khác và ghi vào báo cáo.

## Luật chung
- Chỉ ghi vào file được giao. Không sửa file của người khác, không sửa `tools/`, `goc/` (bản chép nguyên của game gốc), `dao-la/`. Cần đổi gì ở phần chung thì ghi vào báo cáo.
- Không cài thêm gói, không tải gì về, không mở trình duyệt, không đăng gì, không gọi công cụ `mcp__*` nào.
- Máy có 4 nhân, nhiều người cùng làm: lệnh nào cũng nên xong dưới một phút.
- Nhìn hình thật: chụp bằng `tools/xem.cjs` hoặc `tools/may.cjs`, mở file PNG bằng Read và tự soi, sửa ít nhất 3 vòng. Đừng báo xong khi chưa nhìn.
- Báo cáo cuối: ngắn, gồm file đã làm, số tam giác, cái gì chưa ưng, tên khớp/hàm nếu khác bản này.

## Bộ nặn `tools/nan.mjs`
Xem đầu file và `models/thu.mjs` (ví dụ chạy được). Mô hình = `new Mo(id, {mau})`, khai khớp bằng `.khop(ten, cha, [x,y,z])`, dán từng miếng đất một màu bằng `.mieng(khop, mau, [khối...], {k, o, non, bong, sang, vet, khop2, tron})`, xong `await xuat(m)` ghi ra `luoi/<id>.js`.
Khối: `cau que hop tru vong tien day xoan la tuy`, phép `khoet chi vo guong`. Màu khác nhau thì là miếng khác nhau, dán chồng vào nhau như đất thật (đừng vẽ màu lên mặt).
Đơn vị: thú cao cỡ 1.4 tới 1.8, đứng trên y=0, mặt nhìn về +Z, tay trái của nó ở +X (hậu tố `T`), tay phải ở -X (hậu tố `P`).
Ô lưới `o`: thân 0.035, chi tiết 0.015 tới 0.02. Mục tiêu 9 nghìn tới 15 nghìn tam giác một con (in ra khi chạy).
Nét viền đen trong hình vẽ KHÔNG mang sang 3D: bóng ở khe và khối đã lo. Miệng cười, lông mày, vết khắc thì làm bằng con đất mảnh (`day`) hoặc `khoet` lõm xuống.
Soi: `node tools/xem.cjs <id> [cỡ] [góc] [tư thế JSON] [độ cao camera] [hậu tố]`, ví dụ `node tools/xem.cjs cualo 520 -35,0,35,120 '{"tayT":{"r":[0,0,40]}}' 14 _tay`. Hình vẽ gốc: `shots/ref_<id>.png` (nguồn trong `goc/art*.js`, lấy đúng mã màu từ đó).

## Khớp bắt buộc của mỗi con (để dùng chung một bộ chuyển động)
`goc` ở [0,0,0] (co giãn cả con từ mặt đất) → `than` (trục ở bụng dưới, ngả nghiêng) → `dau` (cổ; con nào đầu liền thân thì vẫn khai, đặt giữa mặt) → `mat` (cả hai mắt mở, trục ở giữa hai mắt; chớp mắt bằng cách bóp dẹt theo Y) và `nham` (hai mắt nhắm, vài nét cong bằng đất, cùng chỗ; mặc định thu về 0). `than` → `tayT`, `tayP` (trục ở vai). `goc` → `chanT`, `chanP` (hoặc `chanT1..3`): chân gắn vào `goc` để thân nhún mà chân đứng yên. Có đuôi thì `duoi`, có hàm mở được thì `ham`. Khớp riêng của từng con ghi ở phần giao việc.
Chỗ nối phải lấp kín khi khớp xoay tới 60 độ: cho đầu tay lún sâu vào thân.
`m.diem = { cao, tam:[x,y,z] giữa thân, mieng:[x,y,z] chỗ phun hoặc cắn, tay:[x,y,z] đầu tay đánh, beo: bán kính chân đế }`.
Thử tối thiểu các tư thế: đứng yên; tay giơ 60 độ; đầu cúi 25 độ; mắt nhắm (`"mat":{"s":[1,0.05,1]},"nham":{"s":[1,1,1]}`); cả con nghiêng.

## Đợt 2 (từ 14:00 ngày 25/12): trận 3D vào game chính
Người chơi đã ưng bản thử và muốn mọi trận trong game chính là 3D. Khác với đợt 1:
- **Góc máy mới**: nhìn chéo từ trên cao xuống (chếch bên trái 62 độ, ngước 30 độ). Đội mình ở góc dưới bên trái và quay lưng chếch về máy, địch ở góc trên bên phải và quay mặt chếch về máy. Người chơi kéo để xoay (từ -92 tới 58 độ), ngước (17 tới 58 độ), chụm để phóng (0.82 tới 2.8 lần). Vậy nên mọi thứ trên sân phải nhìn được từ mọi phía trong khoảng đó, không chỉ từ trước mặt.
- **Ba chỗ đứng mỗi bên** (`CHO` trong `src/san3.js`): 0 cánh trái, 1 giữa (nhô lên), 2 cánh phải. Con nào cũng có thể đứng chỗ nào, nên đừng viết cứng theo một chỗ. Một trùm đứng một mình thì ở chỗ giữa.
- **Độ nặng**: 78 dáng thú, không thể nhét chung một trang. Mỗi dáng một file lưới riêng, chỉ nạp khi trận cần. Dáng mới: **8 nghìn tới 12 nghìn tam giác, file dưới 280 KB** (chạy node models/<id>.mjs mặc định, KHÔNG đặt MIN).
- **Dáng tiến hoá**: mỗi loài có dáng gốc và hai nhánh. Tên lưới: `cualo`, `cualo1`, `cualo2` (thú câu đố chỉ có một dáng). Hình vẽ ba dáng: `shots/ref_<id>.png`.
- Mã nguồn game chính bản mới nhất: `dao-la/src` (chỉ đọc). `goc/` là bản cũ mà trang thử đang dùng.
- Bốn nhân dùng chung cho hơn chục người: đừng chạy hai lệnh vẽ cùng lúc, đừng để lệnh chạy quá một phút, đừng quét thư mục lớn.
