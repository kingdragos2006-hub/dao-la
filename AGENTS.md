# Đảo Lá: đọc hết trang này trước khi sửa gì

Đảo Lá là game web đánh lượt 3 đấu 3, tiếng Việt, màn ngang, chơi trên điện thoại Oppo Find X7 và máy tính bảng. JavaScript thuần, không framework, tất cả vẽ bằng mã trên canvas, trận đấu là 3D (three.js). Có 24 loài thường (mỗi loài một dạng gốc, hai nhánh tiến hoá) và 6 thú câu đố.

Hai AI cùng làm kho này: **Antigravity thêm thú mới và đang giữ phần âm thanh. Claude lo luật trận, 3D và giao diện.** Chủ kho quyết mọi chuyện còn lại. Nói chuyện với chủ kho bằng tiếng Việt, ngắn, đi thẳng vào việc.

## Luật không được phá

1. **Mọi thứ đều tự nghĩ.** Tên, thú, hình, nhạc, tiếng, kỹ năng, lời kể đều là của riêng game này, lấy cảm hứng từ đồ vật và chuyện quê Việt Nam. Không dùng, không nhái, không vẽ lại nhân vật của game, phim, hãng nào (kể cả Pokémon và các game nhái nó). Không tải hình, mô hình, phông chữ từ trên mạng về. Âm thanh thì chủ kho cho dùng tiếng thu thật bản quyền CC0, chỉ bên đang giữ âm thanh thêm, nguồn từng tệp ghi ở `dao-la/am-thu/NGUON.md`; không lấy tiếng từ game, phim, nhãn hàng nào. Vẽ xong mà thấy giống nhân vật có sẵn thì đổi cho khác hẳn.
2. **Không có độ hiếm, mọi con mạnh ngang nhau.** Dạng nào cũng đúng 340 điểm chỉ số (máu tính 5 ăn 1), giá tiến hoá như nhau, tỉ lệ thắng quanh 50%.
3. **Mỗi con đúng 4 kỹ năng chủ động và 1 bị động.**
4. **Lời kể kỹ năng là một đoạn văn liền mạch chừng hai câu**, rõ, đủ số, dễ hiểu, không gạch đầu dòng.
5. **Duyên chỉ cộng cho đúng hai con của duyên đó.** Hội chỉ cộng cho thành viên, sức vùng chỉ cho con quê ở vùng đó.
6. Không điểm danh, không thể lực, không nhiệm vụ ngày, không rút thăm.
7. **Bản lưu cũ phải mở được.** Không đổi mã (`id`) của thú, kỹ năng, món đồ đã có, không xoá thú.
8. Không đưa lên kho: khoá, mật khẩu, email, bản lưu thật của người chơi, tài liệu về game khác. Kho phải để riêng tư.
9. Không tự đăng game đi đâu. Bản đang chạy do Claude đăng sau khi đã ghép và thử.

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

## Ai giữ tệp nào

| Antigravity | Claude |
|---|---|
| `dao-la/src/data.js`, `data2.js`, `data3.js`: phần thú, nhánh, quê, món mê, hội, duyên | `dao-la/src/engine.js`, `progress.js`, `battle.js`, `noi.js`, `save.js` |
| `dao-la/src/skills.js`: bảng `KN` và `NET` | `dao-la/src/skills.js`: phần mã còn lại |
| `dao-la/src/van_*.js`: lời kể của thú mới | `dao-la/src/ui.js`, `cards.js`, `fab.js`, `icons*.js` cũ |
| **từ 20:03 ngày 25/12/2026**, tới khi chủ kho đổi lại: `dao-la/src/am.js`, `tiengthu.js`, `tieng.js`, `nhac.js`, `dao-la/tieng/`, `dao-la/am-thu/`, `dao-la/test/am/` | lời gọi `sfx()` và `snd` nằm trong các màn, bảng `NUT_KEU` ở `ui.js` |
| `dao-la/src/art4.js`: hình và biểu tượng của thú mới | `dao-la/src/nap.js`, `mo3d.js`, `dao-la/3d/`, cả `dao-la-3d/` |
| `THEM-THU.md` | mọi màn còn lại (`menu`, `thu`, `trang`, `map`, `bat`, `hanh`, `duyen`...), `build.py`, `thu.cjs`, `AGENTS.md` |

Thêm một con thú vẫn phải chạm vài tệp của Claude, mỗi tệp một dòng: `engine.js`, `bat.js`, `tieng.js` và `test/net.cjs`. Được phép, nhưng **chỉ thêm dòng mới của riêng mình đúng chỗ `THEM-THU.md` chỉ, không sửa dòng đang có, không định dạng lại tệp**. Nhiều dòng trong mã này rất dài, hai bên cùng sửa một dòng là chắc chắn đụng nhau. Cần sửa gì khác trong tệp của bên kia thì viết vào mô tả PR, đừng tự sửa.

## Nhánh và gộp

- `main` luôn ghép được và đạt hết bộ thử. Không đẩy thẳng lên `main`.
- Mỗi PR có thay đổi người chơi thấy hoặc nghe được thì thêm 1 mục mới lên đầu mảng `CAP_NHAT` trong `dao-la/src/capnhat.js` (mã `ma` không trùng, ngày, tiêu đề, vài dòng ngắn). Phép thử `capnhat` kiểm khuôn và popup.
- Antigravity làm trên nhánh `antigravity/<tên-con-thú>`, Claude trên nhánh `claude/<việc>`. Mỗi con thú một nhánh, một PR.
- Trước khi bắt đầu và trước khi mở PR: `git fetch origin` rồi `git merge origin/main`, chạy lại `npm run thu`.
- Commit nhỏ, mỗi commit một ý, lời ghi bằng tiếng Việt.
- PR ghi: thêm gì, đã thử gì, chỗ nào chưa chắc. Chỉ gộp khi chủ kho đã gật với đúng PR đó.
- Đụng nhau ở phần dữ liệu thì thường là giữ cả hai bên. Không hiểu dòng của bên kia thì hỏi chủ kho, đừng xoá.

## Ai đang làm gì

Bảng sống là danh sách PR đang mở: https://github.com/kingdragos2006-hub/dao-la/pulls. Không ghi bảng riêng trong tệp, vì tệp chỉ thấy được sau khi gộp nên lúc nào cũng cũ.

- Bắt đầu việc nào thì đẩy nhánh và mở PR ngay từ commit đầu, tên mở đầu bằng `[đang làm]`, ví dụ `[đang làm] Thú mới: Nồi Đất`. Mô tả ghi hai dòng: làm gì, sẽ chạm những tệp nào.
- Trước khi bắt đầu thì đọc các PR đang mở. Tệp mình định sửa đã có người giữ thì làm phần khác trước, hoặc viết vào PR đó.
- Xong và `npm run thu` đạt hết thì bỏ chữ `[đang làm]`: đó là lúc bên kia được soát.
- Bỏ dở thì đóng PR, đừng để treo.

Khi Antigravity mở PR xong, Claude làm lần lượt:

1. Soát theo các luật ở trên, chạy bộ thử và phép cân sức, viết chỗ cần sửa vào PR. Sửa phần thú là việc của Antigravity.
2. Nặn mô hình 3D cho con mới. PR âm thanh thì thử đủ kiểu máy và đo độ to, không sửa hộ.
3. Hỏi chủ kho rồi mới gộp và đưa lên bản đang chạy.

Tình hình lúc 20:05 ngày 25/12/2026: `main` trùng với bản đang chạy, 30 con, đủ nhạc, tiếng thu thật, 3D.

| Ai | Đang làm | Tránh chạm |
|---|---|---|
| Antigravity | sửa lại âm thanh | mọi màn hình, `ui.js`, `cards.js`, `fab.js` |
| Claude | tối ưu giao diện, thay chữ bằng biểu tượng, nhánh `claude/giao-dien` | các tệp âm thanh ở bảng trên |

Đang chờ chủ kho chọn: thú mới, tác dụng của ba chỗ đứng. Chưa ai làm trước.

## Sửa âm thanh thì cần biết

- **Tốc độ mẫu của điện thoại là 48000, máy tính hay là 44100.** Bộ vang (`ConvolverNode`) chỉ nhận mẫu đúng bằng `ac.sampleRate`, sai là trình duyệt báo lỗi. Lần đầu chỗ này làm cả game im hết trên điện thoại mà máy tính vẫn kêu. `Am.dung` giờ bọc riêng từng phần: vang hay nén hỏng thì nhạc và tiếng vẫn ra loa. Đừng gộp lại.
- Trình duyệt chỉ cho phát tiếng sau lần chạm đầu. `audioWake()` chạy ở mỗi lần nhấc tay, giữ nguyên.
- **Bản quyền: chỉ CC0**, có trang gốc rõ ràng, mỗi tệp một dòng trong `dao-la/am-thu/NGUON.md`. Không lấy từ game, phim, nhãn hàng, gói trả tiền, hay chỗ phải lập tài khoản. Nhạc 14 bài là tự soạn, viết bằng bậc âm trong `nhac.js`; thay thì cũng phải tự soạn hoặc CC0.
- Tệp trong `dao-la/tieng/` và dòng `TEP` của `tiengthu.js` do `am-thu/dong.py` ghi ra, đừng sửa tay: mã hai bên phải khớp nhau. Tiếng nào tên gì, đổi tên phải sửa cả chỗ gọi.
- Gói chưa tải xong hay hỏng thì phải có tiếng thay, không được im. Cả bộ đang 1,5 MB, tải dần lúc cần.
- Tiếng trúng đòn nổ đúng lúc `N.mot` báo đòn chạm, tiếng lấy đà hết đúng lúc đó (`CHAM` là số đo từng chiêu). Loa điện thoại gần như không có tiếng dưới 300 Hz.
- Cài đặt của người chơi nằm ở `S.opt.nh` (nhạc) và `S.opt.tg` (tiếng), 0 tới 10. Không đổi tên hai khoá này, bản lưu cũ đang dùng.
- Thử: `node thu.cjs am/goi am/may trungten`, rồi `npm run thu`. `am/may` giả 15 kiểu máy, có cả điện thoại 48000 và máy thiếu từng bộ phận. Nghe và đo thật thì `npm i node-web-audio-api`, rồi `node test/am/chieu.cjs <thư mục>` (tiếng từng chiêu ra WAV) và `node test/am/tran.cjs da 60` (nguyên một trận), chạy trong `dao-la/`. Cuối cùng phải nghe trên điện thoại thật.

## Thêm thú mới

Làm theo `THEM-THU.md`, có đủ từng bước, từng tệp và các phép thử.
