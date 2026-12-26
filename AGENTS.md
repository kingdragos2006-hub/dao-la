# Đảo Lá: đọc hết trang này trước khi sửa gì

Đảo Lá là game web đánh lượt 3 đấu 3, tiếng Việt, màn ngang, chơi trên điện thoại Oppo Find X7 và máy tính bảng. JavaScript thuần, không framework, tất cả vẽ bằng mã trên canvas, trận đấu là 3D (three.js). Có 24 loài thường (mỗi loài một dạng gốc, hai nhánh tiến hoá) và 6 thú câu đố.

Ba AI cùng làm kho này, chủ kho chia vai lúc 22:26 ngày 25/12/2026. Lời chủ kho đứng trên cả ba. Nói chuyện với chủ kho bằng tiếng Việt, ngắn, đi thẳng vào việc.

## Ai lo việc gì

- **Antigravity, làm chính:** mọi phần mã: âm thanh, giao diện, 3D và nặn mô hình thú, trận đấu. Có máy thật nên lo luôn PR của Copilot: kéo về, chạy cả bộ thử, sai chỗ nào thì sửa và ghi lời nhận xét, đạt hết thì gộp.
- **Copilot, làm thú và chữ:** thú mới, mỗi lần một con, lời kể kỹ năng, sửa lỗi nhỏ. Đọc kho qua mạng, có khi không chạy được bộ thử, nên làm ở nhánh `copilot/<việc>` rồi mở PR. Chưa chạy thử thì ghi rõ "chưa thử" trong PR. Không đẩy thẳng lên `main`, trừ khi đã tự chạy cả bộ thử thấy "Đạt hết".
- **Claude, quản lý:** không viết mã tính năng. Quyết định bốn loại việc ở dưới, gỡ chỗ hai bên không thống nhất, và soát lần cuối trước khi bản mới lên link.

**Việc phải duyệt trước khi viết mã:** luật trận, con số cân bằng của cả game, kiểu bản lưu, cơ chế mới, và chỗ Antigravity với Copilot không thống nhất. Mở PR tên `[cần duyệt] ...`, trong đó viết vài dòng đề xuất: muốn đổi gì, vì sao, ảnh hưởng tới đâu. Chủ kho chuyển cho Claude, có câu trả lời rồi mới viết mã. Việc khác thì cứ làm, không phải hỏi.

## Luật không được phá

1. **Mọi thứ đều tự nghĩ.** Tên, thú, hình, nhạc, tiếng, kỹ năng, lời kể đều là của riêng game này, lấy cảm hứng từ đồ vật và chuyện quê Việt Nam. Không dùng, không nhái, không vẽ lại nhân vật của game, phim, hãng nào (kể cả Pokémon và các game nhái nó). Không tải hình, mô hình, phông chữ từ trên mạng về. Âm thanh thì chủ kho cho dùng tiếng thu thật bản quyền CC0, bên nào thêm cũng phải ghi nguồn từng tệp ở `dao-la/am-thu/NGUON.md`; không lấy tiếng từ game, phim, nhãn hàng nào. Vẽ xong mà thấy giống nhân vật có sẵn thì đổi cho khác hẳn.
2. **Không có độ hiếm, mọi con mạnh ngang nhau.** Dạng nào cũng đúng 1000 điểm chỉ số (máu tính 5 ăn 1), giá tiến hoá như nhau, tỉ lệ thắng quanh 50%.
3. **Mỗi con đúng 4 kỹ năng chủ động và 1 bị động.**
4. **Lời kể kỹ năng là một đoạn văn liền mạch chừng hai câu**, rõ, đủ số, dễ hiểu, không gạch đầu dòng.
5. **Duyên chỉ cộng cho đúng hai con của duyên đó.** Sưu tập cộng thẳng cho mọi thú của người chơi (sau phần trăm, kể cả ban đêm).
6. Không điểm danh, không thể lực, không nhiệm vụ ngày, không rút thăm.
7. **Bản lưu cũ phải mở được.** Không đổi mã (`id`) của thú, kỹ năng, món đồ đã có, không xoá thú.
8. Không đưa lên kho: khoá, mật khẩu, email, bản lưu thật của người chơi, tài liệu về game khác. Kho phải để riêng tư.
9. Không tự đưa game ra chỗ công khai nào. Bản chủ kho đang chơi thì xem mục "Đưa lên link chơi".

## Chạy và thử

Cần Node bản LTS mới (22.22, 24.15 trở lên) và Python 3. Chạy từ gốc kho:

```
npm install          # một lần. Gói 3D (gl, three...) không cài được cũng không sao
npm run choi         # ghép rồi mở http://localhost:8080 để chơi
npm run thu          # ghép và chạy bộ thử chính, chừng một phút. Phải thấy "Đạt hết"
node thu.cjs kn net  # chỉ chạy vài phép
```

`dao-la/dist/` là bản ghép ra, không sửa tay, không đưa lên kho. Sửa mã ở `dao-la/src/`. `dao-la/README.md` nói từng tệp làm gì và đủ các phép thử.

Sửa gì dính tới tiếng thì chạy thêm `node thu.cjs am/goi am/may`. Tiếng của kỹ năng mới tự chọn theo hệ và loại chiêu, chỉ tiếng kêu của thú là phải viết: xem mục 4 của `THEM-THU.md`.

## Đẩy lên main

`main` lúc nào cũng phải ghép được và đạt hết bộ thử, vì mỗi giờ nó tự lên link chủ kho đang chơi. Không còn PR đứng chắn ở giữa, nên bước 3 và 4 là chỗ giữ game khỏi hỏng, đừng bỏ bước nào:

1. **Kéo trước khi bắt đầu:** `git fetch origin`, `git merge origin/main`.
2. **Xem bên kia đang chạm gì:** mục "Ai đang làm gì".
3. **Kéo lại rồi thử trước khi đẩy:** `git fetch origin`, `git merge origin/main`, rồi `npm run thu` trên bản vừa trộn. Phải thấy "Đạt hết".
4. **Đẩy:** `git push origin main`. GitHub báo từ chối vì bên kia vừa đẩy trước thì làm lại bước 3, đừng ép.
5. **Lỡ đẩy bản hỏng** thì sửa ngay, hoặc `git revert` đúng commit của mình rồi đẩy tiếp.

Với Antigravity, mở nhánh và PR là tuỳ, hợp với việc lớn làm nhiều giờ, nhánh đặt tên `antigravity/<việc>`, xong thì cũng qua bước 3 rồi tự gộp. Copilot thì luôn qua PR như mục "Ai lo việc gì".

Không được làm, dù là bên nào:

- Không `push --force` lên `main`, không viết lại lịch sử của `main` hay của nhánh bên kia.
- Không xoá, không hoàn tác việc của bên kia. Thấy việc đó hỏng thì mở issue nói rõ hỏng chỗ nào. Hỏng tới mức không mở được game thì được sửa ngay chỗ hỏng, sửa ít nhất có thể, và ghi rõ trong lời commit.
- Không tắt, không xoá, không nới phép thử cho qua. Đổi luật chơi làm phép thử cũ sai thì sửa phép thử trong cùng commit và nói vì sao.
- Không gộp PR của bên khác, trừ Antigravity gộp PR của Copilot. PR `[cần duyệt]` thì chưa ai được gộp khi chưa có câu trả lời.

Mấy điều nữa cho khỏi đụng nhau:

- Nhiều dòng trong mã này rất dài, hai bên cùng sửa một dòng là chắc chắn đụng. Thêm được dòng mới thì đừng sửa dòng đang có, và đừng định dạng lại tệp.
- Đụng nhau ở phần dữ liệu thì thường là giữ cả hai bên. Không hiểu dòng của bên kia thì hỏi chủ kho, đừng xoá.
- Commit nhỏ, mỗi commit một ý, lời ghi bằng tiếng Việt: thêm gì, đã thử gì, chỗ nào chưa chắc.
- Lần đẩy nào có thay đổi người chơi thấy hoặc nghe được thì thêm 1 mục mới lên đầu mảng `CAP_NHAT` trong `dao-la/src/capnhat.js` (mã `ma` không trùng, ngày, tiêu đề, vài dòng ngắn). Phép thử `capnhat` kiểm khuôn và popup.
- Đổi kiểu bản lưu thì chỉ thêm khoá mới có sẵn giá trị mặc định. Bản lưu cũ phải mở được: `node thu.cjs luucu`.

## Đặt tên phiên bản

Theo lời chủ kho ngày 26/12/2026: từ v2.4, mỗi phiên bản phải có một cái tên thật hay.

- Dài 3 tới 6 chữ, đọc lên thành nhịp, gợi một hình ảnh, hợp chất dân gian của đảo.
- Nói được tinh thần của bản đó, không liệt kê tính năng, không dùng dấu "&" hay dấu hai chấm để ghép ý.
- Không trùng tên bản cũ, không mượn tên phim, game, bài hát.
- Mẫu đúng: "Góp Gió Thành Bão". Mẫu chưa đạt: "Sân Diễn Kỹ Năng & Bộ Đồ Thủ Công".
- Lệnh có sẵn tên thì dùng tên đó. Không có thì ghi 3 tên vào commit, dùng tên hay nhất.
- Dòng cập nhật cho người chơi: tối đa 5 dòng, mỗi dòng dưới 30 chữ, không dùng từ kỹ thuật.

## Ai đang làm gì

Đây là chỗ báo bận cho khỏi giẫm chân nhau, không phải bảng cấm.

- **Việc nhỏ, đẩy luôn trong một lượt:** không phải báo trước. Cuối lời commit ghi một dòng `Chạm: am.js, tieng.js` để bên kia đọc `git log` là biết.
- **Việc lớn, làm hơn một giờ hoặc chạm nhiều tệp:** đẩy nhánh và mở PR nháp ngay từ commit đầu, tên mở đầu bằng `[đang làm]`, ghi hai dòng: làm gì, đang chạm những tệp nào. Đây chỉ là tấm biển báo bận, xong thì tự gộp hoặc đẩy thẳng lên `main` rồi đóng PR.
- **Trước khi bắt đầu:** đọc `git log -10 origin/main` và các PR đang mở (https://github.com/kingdragos2006-hub/dao-la/pulls). Tệp mình định sửa đang có người sửa dở thì làm phần khác trước.

Đang chờ chủ kho chọn: thú mới, tác dụng của ba chỗ đứng. Chưa ai làm trước.

## Đưa lên link chơi

Chủ kho chơi game ở một link riêng nằm trong tài khoản Claude của họ. **Antigravity và Copilot không ghi vào link đó được.** Vì vậy bước cuối của mọi việc là đẩy lên `main`. Phần còn lại tự chạy: từ 6 giờ tới 23 giờ, mỗi giờ một lần, Claude so `main` với bản trên link, khác thì đưa bản mới lên. Chủ kho chọn cách này lúc 21:32 ngày 25/12/2026.

- Đẩy xong thì nói với chủ kho là "đã vào `main`, chừng một giờ nữa có trên link", đừng nói là game đã đổi ngay.
- Trước khi đưa lên, Claude ghép `main`, chạy cả bộ thử, đọc phần vừa đổi (tên và thú tự nghĩ, tiếng CC0 có nguồn, không có địa chỉ ngoài hay mã gửi dữ liệu đi), mở thử với bản lưu thật và giữ nguyên bản lưu đó.
- Trượt một điều là link giữ nguyên bản cũ, Claude báo chủ kho hỏng ở đâu và thuộc phần ai, không tự sửa. Bên nào đẩy phần hỏng thì sửa phần đó.
- Chỉ đổi tệp hướng dẫn thì không đưa lên, vì game không đổi.

## Sửa âm thanh thì cần biết

- **Tốc độ mẫu của điện thoại là 48000, máy tính hay là 44100.** Bộ vang (`ConvolverNode`) chỉ nhận mẫu đúng bằng `ac.sampleRate`, sai là trình duyệt báo lỗi. Lần đầu chỗ này làm cả game im hết trên điện thoại mà máy tính vẫn kêu. `Am.dung` giờ bọc riêng từng phần: vang hay nén hỏng thì nhạc và tiếng vẫn ra loa. Đừng gộp lại.
- Trình duyệt chỉ cho phát tiếng sau lần chạm đầu. `audioWake()` chạy ở mỗi lần nhấc tay, giữ nguyên.
- **Bản quyền: chỉ CC0**, có trang gốc rõ ràng, mỗi tệp một dòng trong `dao-la/am-thu/NGUON.md`. Không lấy từ game, phim, nhãn hàng, gói trả tiền, hay chỗ phải lập tài khoản. Nhạc 14 bài là tự soạn, viết bằng bậc âm trong `nhac.js`; thay thì cũng phải tự soạn hoặc CC0.
- Tệp trong `dao-la/tieng/` và dòng `TEP` của `tiengthu.js` do `am-thu/dong.py` ghi ra, đừng sửa tay: mã hai bên phải khớp nhau. Tiếng nào tên gì, đổi tên phải sửa cả chỗ gọi.
- Gói chưa tải xong hay hỏng thì phải có tiếng thay, không được im. Cả bộ đang 1,5 MB, tải dần lúc cần.
- Tiếng trúng đòn nổ đúng lúc `N.mot` báo đòn chạm, tiếng lấy đà hết đúng lúc đó (`CHAM` là số đo từng chiêu). Loa điện thoại gần như không có tiếng dưới 300 Hz.
- Cài đặt của người chơi nằm ở `S.opt.nh` (nhạc) và `S.opt.tg` (tiếng), 0 tới 10. Không đổi tên hai khoá này, bản lưu cũ đang dùng.
- Thử: `node thu.cjs am/goi am/may trungten`, rồi `npm run thu`. `am/may` giả 15 kiểu máy, có cả điện thoại 48000 và máy thiếu từng bộ phận. Nghe và đo thật thì `npm i node-web-audio-api`, rồi `node test/am/chieu.cjs <thư mục>` (tiếng từng chiêu ra WAV) và `node test/am/tran.cjs da 60` (nguyên một trận), chạy trong `dao-la/`. Cuối cùng phải nghe trên điện thoại thật.

## Giao diện: hình thay chữ

Chủ kho muốn càng ít chữ càng tốt. Thêm màn, thêm nút thì đọc `dao-la/BIEU-TUONG.md` trước: mỗi nghĩa một hình ở mọi màn, hình lấy từ bảng `BTG` trong `src/bt.js`, giữ tay là hiện tên, tên thú và tên kỹ năng thì để chữ. Soi mọi màn: `node dao-la/test/moiman.cjs x7 /tmp/man`.

## Lúc đòn chạm

- Mỗi cú trúng là đúng một sự kiện: trận 3D gọi `N.mot(e)` với `e.t === 'hit'`, trận 2D gọi `hitAnim(e)`. Tiếng, rung, chớp, khựng và số sát thương đều bắn từ chỗ đó nên khớp nhau. Đừng hẹn giờ riêng cho thứ nào.
- Độ mạnh: `lucDon(e, k)` trong `src/ui.js` trả 0 đòn thường, 1 khắc hệ hoặc mất từ 30% máu, 2 chí mạng hoặc hạ gục, 3 chiêu cuối. Bảng `LUC` ghi rung, khựng, chớp của từng mức, sửa số ở đó.
- `dungHinh(ms)` khựng hình một nhịp, không quá 8 khung và không lặp trong 260 ms. `chop(độ đậm, màu)` chớp một lần, không lặp trong 420 ms. Bật giảm chuyển động (`calm()`) thì không rung, không chớp. Khựng xảy ra sau khi tiếng đã nổ nên không làm lệch tiếng. Thử: `node thu.cjs luc`.

## Thêm thú mới

Làm theo `THEM-THU.md`, có đủ từng bước, từng tệp và các phép thử. Copilot lo phần này, Antigravity thử và gộp. Con mới chưa có mô hình 3D vẫn đánh được, Antigravity nặn mô hình sau.
