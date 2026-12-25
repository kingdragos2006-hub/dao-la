# Đảo Lá
Game đánh lượt 3 đấu 3 màn ngang, tiếng Việt, một trang web duy nhất. Tên, 30 con thú, hình, kỹ năng, ải đều làm riêng cho game này.

- `dist/index.html` và `dist/3d/`: trang đã ghép, đăng cả hai, giữ nguyên đường dẫn. `python3 build.py` để ghép lại sau khi sửa `src/`.
- Trận 3D: `src/nap.js` và thư mục `3d/` chép nguyên từ `dao-la-3d/ghep/ra/`, đừng sửa tay ở đây. `Fight3` kế thừa `Fight` trong `battle.js`, chỉ thay phần nhìn và chạm; `Fight` đổi tên hàm nào thì xem `GHEP.md` bên đó. Tắt ở Cài đặt (`S.opt.b3 = 0`), máy không mở được 3D thì tự đánh 2D. Thử: trong `dao-la-3d`, `xvfb-run -a node test/ghep.cjs tran 1` (cần gói `gl` bản 10).
- Mô hình 3D ở mục Thú: `src/mo3d.js` (`Thu3D`). Dùng lại mô hình, vật liệu, cử động đứng chờ của trận. Trang từng con là mô hình sống (kéo để xoay, chạm để quay mặt lại, chừng 30 hình một giây, rời trang thì trả bộ nhớ); thẻ và mặt nhỏ là ảnh tĩnh `3d/anh/0..2.js` chụp từ chính mô hình, cùng góc máy. `drawArt` tự hỏi `Thu3D.hinh`, chỉ ở các màn trong `Thu3D.MAN`; muốn màn khác cũng dùng ảnh 3D thì thêm tên màn vào đó. Tắt Hình 3D ở Cài đặt, máy không có WebGL2 hay tải hỏng thì về hình vẽ.
- Mô hình đổi thì chụp lại ảnh: `xvfb-run -a node test/chup3d.cjs` rồi `python3 test/goianh.py` rồi `python3 build.py`. Bộ thử riêng: `test/thu3.cjs` trong `dao-la-3d`: xem, vong, hong, mat, loan, doc, menu, that, evo.
- `src/noi.js`: `NOI` dựng trận, ghi sổ, chia thưởng; `LOI` là chữ và phép tính chung cho mọi màn đánh. `src/van.js`, `van_<hệ>.js`: lời kể kỹ năng và bị động, số điền từ KN và FX.
- `src/data.js`, `data2.js`: hệ, thú, nhánh tiến hoá, hội, đồ, ải, đảo đêm (DEM), thú câu đố (CAU_DO).
- `src/data3.js`: thân mật, 18 duyên (DUYEN), mốc hội, sức vùng (VUNG), 8 món quà quê (QUA), 5 bảo vật làng (BAU). Chữ mô tả bảo vật, vùng cũng sinh từ số liệu.
- `src/skills.js`: 144 kỹ năng (KN) và 54 bị động (NET). Chữ ngắn trên thẻ sinh từ số liệu, đoạn văn thì ở `van_<hệ>.js`, sửa số thì chữ đổi theo.
- `src/engine.js`: luật trận, bị động chạy ở `NET_HK`, mỗi dòng nhật ký ghi bằng `ghi()`. `src/progress.js`: thưởng, lên cấp, đồ, bản lưu (k:6), phần số liệu của trốn tìm, phần cộng từ duyên, hội, vùng và hành trang (`sucBo`, `hoTro`).
- `src/battle.js`: màn trận và nhật ký. `src/hanh.js`: màn Duyên, hội và vùng, màn Hành trang, cho ăn. `src/bat.js`: chế độ Trốn Tìm. `src/menu.js`: các màn còn lại. `src/ui.js`, `cards.js`: khung vẽ, nút, thẻ. `src/save.js`: lưu.
- Tiếng và nhạc: mọi thứ tổng hợp bằng mã lúc chơi, không có tệp âm thanh nào. `src/am.js` (`DSP`, `NHAC_CU` 19 nhạc cụ, `Am`: đường tiếng, kho mẫu, luồng phụ làm mẫu, chốt chặn không vỡ). `src/nhac.js` (`BAI` 14 bài viết bằng số bậc âm, `Nhac` chọn bài theo màn ở `can()`, lớp `cang` bật lúc nguy cấp). `src/tieng.js` (`taoTieng`: bảng `T` tiếng chung, `KEU` tiếng kêu 30 con, `KN` 144 kỹ năng, mỗi dòng là một công thức chất liệu như `'gom*1.2:.5+nuoc@.1'`; `TG.kien(e)` đổi sự kiện trận thành tiếng cho cả 2D lẫn 3D; `sfx(tên)` cho nút). Thêm kỹ năng hay thú mới thì thêm một dòng vào `KN` hoặc `KEU`. Ba hàm `taoDSP`, `taoNhacCu`, `taoTieng` chạy cả ở luồng phụ nên không được dùng gì bên ngoài. Mức to nhỏ nằm ở `S.opt.nh`, `S.opt.tg` (0 tới 10). Mẫu làm ở 44100, còn điện thoại phần lớn chạy 48000: `AudioBufferSourceNode` tự đổi tốc độ, nhưng bộ vang thì không, đệm của nó phải đúng `ac.sampleRate`, sai là trình duyệt báo lỗi. Vài giây sau lần chạm đầu, `Am.soi()` đo xem nhạc có ra loa thật không rồi ghi một dòng vào `S.nk.am`; người chơi báo im tiếng thì đọc dòng đó trước.
- `src/art*.js`, `icons*.js`, `scenes.js`: mọi hình đều vẽ bằng mã.

## Thử
Cần `npm i @napi-rs/canvas jsdom`, chạy từ gốc. Phép thử nào sai thì in dòng SAI hoặc HỎNG và thoát mã 1; `<cỡ>` là `phone`, `thap`, `x7` hoặc `pad`.

Ghép và mã:
- `python3 build.py && node test/dom.cjs`: mở đúng trang đã ghép trong DOM giả, bấm vào trận.
- `test/trungten.cjs`: tên ở ngoài cùng của các tệp trong `src/` có trùng nhau không.
- `test/fps.cjs [x7|pad|phone]`: bấm nút tròn liên tục, đo mỗi khung vẽ mất bao lâu.

Tiếng và nhạc (cần thêm `npm i node-web-audio-api`, ffmpeg; ra WAV ở `/tmp/wav`):
- `test/am/nhac.cjs <bài|all> <giây>` dựng một bài; `test/am/do.py` và `do2.sh` đo độ to, đỉnh, phần chói; `test/am/cao.cjs` đo đúng cao độ.
- `test/am/tieng.cjs [lọc]` nấu và đo mọi tiếng động; `test/am/lap.cjs` soát chỗ nối và mã luồng phụ; `test/am/khoi.cjs` đo giá lần chạm đầu và lúc máy không cho mở luồng phụ.
- `test/am/may.cjs [nhanh]` (không cần cài gì thêm, nằm trong bộ thử chính): 15 kiểu máy, gồm điện thoại 48000, luồng phụ bị chặn hoặc im, thiếu bộ vang, chưa cho phát, đồng hồ tiếng đứng; máy nào cũng phải ra nhạc. `test/am/may48.cjs <tốc độ>` mở đường tiếng thật ở một tốc độ. `test/am/loa.sh` đo độ to khi loa điện thoại nuốt tiếng trầm.
- `test/am/tran.cjs <tran0..11|da|tron|evo|nut> <giây> [nhac|tieng]` chơi thật rồi ghi lại đúng những gì người chơi nghe; `LOG=1` in tên từng tiếng, `TO=10` mở to hết cỡ, `SR=44100` đổi tốc độ máy (mặc định 48000). `dao-la-3d/test/tieng3d.cjs` in tiếng của trận 3D.

Luật và chữ:
- `test/kn.cjs`: 144 kỹ năng có chạy đúng như chữ mô tả không.
- `test/net.cjs`: 54 bị động có chạy đúng như chữ mô tả không.
- `test/bo.cjs`: duyên, hội, vùng, quà, bảo vật có đúng số đã viết không.
- `test/ria.cjs`: mấy chỗ dễ sai ở rìa của phần cộng riêng.
- `test/vanxuoi.cjs [hệ] [in]`: lời kể kỹ năng đủ số, đúng số, đúng độ dài, không rập khuôn.
- `test/nhatky.cjs [số trận]`: đọc chữ nhật ký rồi tự cộng trừ, so với trận thật.
- `test/dohiem.cjs [chu|luat|man|all] [phone|pad]`: không còn chữ nào về độ hiếm của thú, và con nào cũng dễ gặp, tốn hổ phách, có tổng chỉ số như nhau.

Bản lưu:
- `test/luucu.cjs [bản lưu khác...]`: mọi đời bản lưu mở ra không mất gì, hổ phách giá cũ trả đúng một lần, bản hỏng cũng không sập.
- `test/oldsave.cjs v1|v2`: tạo bản lưu bằng đúng mã đời cũ rồi mở bằng mã mới (ghi đè `test/v1`, `v2`).
- `test/cloud.cjs`: lưu theo tài khoản, nhiều máy, mất mạng, hai bản lưu khác nhau.

Màn hình, máy tự bấm:
- `test/play.cjs <cỡ|padthap|xoay> <hạt> <số trận>`: chơi từ đầu bằng chạm, đủ trận, trốn tìm, tiến hoá, đồ, đêm, Cây Đa; `SAVE=giua VER=v4` để chơi tiếp từ bản lưu cũ.
- `test/tron.cjs <gioi|thuong|len|dung|bo|haitay> [số ván] [cỡ]`: chơi trốn tìm theo sáu kiểu người chơi.
- `test/cham.cjs`: đường từ bản đồ vào trận, kẹt tay, xoay máy, lỗi giữa trận.
- `test/nutmenu.cjs [cỡ]`: nút tròn mở hàng mục.
- `test/xemtruoc.cjs [moi|dau|giua|het|that3|all] [cỡ]`: mở và cuộn hết mọi màn, mọi món, soát chữ, số, nhãn, chỗ kiếm, bộ lọc; xem trước không được cho gì.
- `test/trang.cjs vong <cỡ> <bản lưu...>`: chữ trên trang của 30 con, mọi dạng, mọi cấp.
- `test/trang2.cjs [cỡ] [moi|that3|het] [0|1]`: bấm mọi nút trên trang thú, số cuối chọn nửa nào của 30 con.
- `test/xepcho.cjs [cỡ]`: hàng lọc và tờ xếp chỗ đứng ở mục Thú.
- `test/baomoi.cjs [cỡ]`: tờ "Có gì mới" với mọi loại bản lưu.

Cân bằng, chỉ in số để đọc:
- `test/cansuc.cjs`: mọi con có ngang sức không.
- `test/sim3.cjs [cấp] [số trận]`: tỉ lệ thắng của từng dạng lớn (`sim.cjs` là phần dùng chung).
- `test/bocan.cjs loai|du [số trận]`: phần cộng riêng đáng bao nhiêu.
- `test/campaign.cjs`: máy đi hết 12 ải mất mấy trận.
- `test/boss.cjs`: tỉ lệ hạ trùm của mọi đội ba con đầu.
- `test/dem.cjs <từ ải> <đến ải> [số trận]`, `test/dem.cjs do [số trận]`: đảo đêm và thú câu đố.
- `test/tower.cjs [hoi]`: leo Cây Đa sau khi phá đảo, hoặc sức của từng hội.
- `test/that.cjs <bản lưu.json> <ải từ 0> [số trận]`: một bản lưu đánh một ải thì thắng bao nhiêu.

Chụp ảnh để nhìn tận mắt (đặt `OUT=<thư mục>`, không thì ra `/tmp`):
- `test/shots.cjs <cỡ> [bản lưu]`: chụp mọi màn.
- `test/shots7.cjs <cỡ> [bản lưu]`: chụp duyên, hành trang và một trận.
- `test/trang.cjs anh <cỡ> <bản lưu> <thú,dạng,cấp...>`: chụp trang từng con.
- `test/sheet.cjs`, `icons.cjs`, `scenes.cjs`, `scenes2.cjs`: bảng hình thú, biểu tượng, cảnh nền.
- `test/luoi.cjs <ra.png> <số cột> <rộng> <ảnh...>`: ghép nhiều ảnh thành một lưới.

`test/env.cjs` chạy cả game trong Node. `nhe: 1` thì không tô hình, chỉ giữ chữ và chỗ chạm nên nhanh hơn chừng mười lần, hợp với mọi phép thử không chụp ảnh. `SRC=<thư mục>` để thử mã ở chỗ khác (các phép thử màn hình, `luucu`, `dohiem`). `STEP=40` để chạy thưa khung hình cho nhanh.

Bản lưu mẫu nằm ở `test/v1` tới `test/v4` (tạo lại bằng `oldsave.cjs`, `manh.cjs`, `v4/tao.cjs`).

Đã chết theo đời cũ, giữ lại để tham khảo: `shots2.cjs` tới `shots6.cjs` (màn dọc, bài rút, nút không còn).
