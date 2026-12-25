# Đảo Lá: đọc hết trang này trước khi sửa gì

Đảo Lá là game web đánh lượt 3 đấu 3, tiếng Việt, màn ngang, chơi trên điện thoại Oppo Find X7 và máy tính bảng. JavaScript thuần, không framework, tất cả vẽ bằng mã trên canvas, trận đấu là 3D (three.js). Có 24 loài thường (mỗi loài một dạng gốc, hai nhánh tiến hoá) và 6 thú câu đố.

Hai AI cùng làm kho này: Antigravity và Claude. **Cả hai có quyền như nhau: sửa tệp nào cũng được, tự gộp việc của mình vào `main`, không phải chờ bên kia soát.** Đổi lại là phải giữ đúng mục "Nhánh và gộp". Chủ kho cho phép vậy lúc 21:31 ngày 25/12/2026, và quyết mọi chuyện còn lại. Nói chuyện với chủ kho bằng tiếng Việt, ngắn, đi thẳng vào việc.

## Luật không được phá

1. **Mọi thứ đều tự nghĩ.** Tên, thú, hình, nhạc, tiếng, kỹ năng, lời kể đều là của riêng game này, lấy cảm hứng từ đồ vật và chuyện quê Việt Nam. Không dùng, không nhái, không vẽ lại nhân vật của game, phim, hãng nào (kể cả Pokémon và các game nhái nó). Không tải hình, mô hình, phông chữ từ trên mạng về. Âm thanh thì chủ kho cho dùng tiếng thu thật bản quyền CC0, bên nào thêm cũng phải ghi nguồn từng tệp ở `dao-la/am-thu/NGUON.md`; không lấy tiếng từ game, phim, nhãn hàng nào. Vẽ xong mà thấy giống nhân vật có sẵn thì đổi cho khác hẳn.
2. **Không có độ hiếm, mọi con mạnh ngang nhau.** Dạng nào cũng đúng 340 điểm chỉ số (máu tính 5 ăn 1), giá tiến hoá như nhau, tỉ lệ thắng quanh 50%.
3. **Mỗi con đúng 4 kỹ năng chủ động và 1 bị động.**
4. **Lời kể kỹ năng là một đoạn văn liền mạch chừng hai câu**, rõ, đủ số, dễ hiểu, không gạch đầu dòng.
5. **Duyên chỉ cộng cho đúng hai con của duyên đó.** Hội chỉ cộng cho thành viên, sức vùng chỉ cho con quê ở vùng đó.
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

## Nhánh và gộp

`main` lúc nào cũng phải ghép được và đạt hết bộ thử. Bên nào cũng tự gộp PR của mình, miễn đủ các bước sau, theo đúng thứ tự:

1. **Kéo trước khi bắt đầu:** `git fetch origin` rồi tách nhánh từ `origin/main` mới nhất. Antigravity đặt tên `antigravity/<việc>`, Claude đặt `claude/<việc>`. Mỗi việc một nhánh, một PR.
2. **Báo trước là mình đang chạm gì:** xem mục "Ai đang làm gì".
3. **Kéo lại trước khi gộp:** `git fetch origin`, `git merge origin/main`, rồi `npm run thu` trên bản vừa trộn. Phải thấy "Đạt hết". Bên kia vừa gộp thêm gì trong lúc đó thì kéo và thử lại lần nữa.
4. **Tự gộp PR** bằng nút Merge (tạo merge commit), rồi xoá nhánh của mình.

Không được làm, dù là bên nào:

- Không `push --force` lên `main`, không viết lại lịch sử của `main` hay của nhánh bên kia, không đẩy thẳng lên `main` mà bỏ qua PR.
- Không xoá, không hoàn tác việc của bên kia. Thấy việc đó hỏng thì viết vào PR của nó hoặc mở issue nói rõ hỏng chỗ nào. Hỏng tới mức không mở được game thì được sửa ngay chỗ hỏng, sửa ít nhất có thể, và ghi lại trong PR.
- Không tắt, không xoá, không nới phép thử cho qua. Đổi luật chơi làm phép thử cũ sai thì sửa phép thử trong cùng PR và nói vì sao.
- Không gộp PR của bên kia hộ, trừ khi chủ kho bảo.

Mấy điều nữa cho khỏi đụng nhau:

- Nhiều dòng trong mã này rất dài, hai bên cùng sửa một dòng là chắc chắn đụng. Thêm được dòng mới thì đừng sửa dòng đang có, và đừng định dạng lại tệp.
- Đụng nhau ở phần dữ liệu thì thường là giữ cả hai bên. Không hiểu dòng của bên kia thì hỏi chủ kho, đừng xoá.
- Commit nhỏ, mỗi commit một ý, lời ghi bằng tiếng Việt. PR ghi: thêm gì, đã thử gì, chỗ nào chưa chắc.
- PR nào có thay đổi người chơi thấy hoặc nghe được thì thêm 1 mục mới lên đầu mảng `CAP_NHAT` trong `dao-la/src/capnhat.js` (mã `ma` không trùng, ngày, tiêu đề, vài dòng ngắn). Phép thử `capnhat` kiểm khuôn và popup.
- Đổi kiểu bản lưu thì chỉ thêm khoá mới có sẵn giá trị mặc định. Bản lưu cũ phải mở được: `node thu.cjs luucu`.

## Ai đang làm gì

Đây là bảng báo bận cho khỏi giẫm chân nhau, không phải bảng cấm. Bảng sống là danh sách PR đang mở: https://github.com/kingdragos2006-hub/dao-la/pulls

- Bắt đầu việc nào thì đẩy nhánh và mở PR ngay từ commit đầu, tên mở đầu bằng `[đang làm]`, ví dụ `[đang làm] Thú mới: Nồi Đất`. Mô tả ghi hai dòng: làm gì, đang chạm những tệp nào.
- Trước khi bắt đầu thì đọc các PR đang mở. Tệp mình định sửa đang có người sửa dở thì làm phần khác trước, hoặc viết vào PR đó để chờ nó gộp xong.
- Xong và thử đạt hết thì bỏ chữ `[đang làm]` rồi tự gộp. Bỏ dở thì đóng PR, đừng để treo.

Tình hình lúc 22:35 ngày 25/12/2026, ai làm phần nào nhiều nhất và quen tay nhất:

| Bên | Đang bận ở | Quen tay |
|---|---|---|
| Antigravity | âm thanh: `am.js`, `tieng.js`, `tiengthu.js`, `nhac.js`, `tieng/`, `am-thu/`, `test/am/`; tờ báo cập nhật `capnhat.js` | thú mới: `data*.js`, bảng `KN` và `NET` ở `skills.js`, `van_*.js`, `art4.js` |
| Claude | không sửa dở tệp nào, giao diện bằng hình đã vào `main` | luật trận, bản lưu, trận 3D và mô hình 3D |

Đang chờ chủ kho chọn: thú mới, tác dụng của ba chỗ đứng. Chưa ai làm trước.

## Đưa lên link chơi

Chủ kho chơi game ở một link riêng nằm trong tài khoản Claude của họ. **Antigravity không ghi vào link đó được.** Vì vậy với cả hai bên, bước cuối của mọi việc là gộp vào `main`. Phần còn lại tự chạy: từ 6 giờ tới 23 giờ, mỗi giờ một lần, Claude so `main` với bản trên link, khác thì đưa bản mới lên. Chủ kho chọn cách này lúc 21:32 ngày 25/12/2026.

- Gộp xong thì nói với chủ kho là "đã vào `main`, chừng một giờ nữa có trên link", đừng nói là game đã đổi ngay.
- Trước khi đưa lên, Claude ghép `main`, chạy cả bộ thử, đọc phần vừa đổi (tên và thú tự nghĩ, tiếng CC0 có nguồn, không có địa chỉ ngoài hay mã gửi dữ liệu đi), mở thử với bản lưu thật và giữ nguyên bản lưu đó.
- Trượt một điều là link giữ nguyên bản cũ, Claude báo chủ kho hỏng ở đâu. Bên nào gộp phần hỏng thì sửa phần đó.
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

Làm theo `THEM-THU.md`, có đủ từng bước, từng tệp và các phép thử. Bên nào thêm cũng được. Con mới chưa có mô hình 3D vẫn đánh được, Claude nặn mô hình sau.
