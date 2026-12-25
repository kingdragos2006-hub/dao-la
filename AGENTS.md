# Đảo Lá: đọc hết trang này trước khi sửa gì

Đảo Lá là game web đánh lượt 3 đấu 3, tiếng Việt, màn ngang, chơi trên điện thoại Oppo Find X7 và máy tính bảng. JavaScript thuần, không framework, tất cả vẽ bằng mã trên canvas, trận đấu là 3D (three.js). Có 24 loài thường (mỗi loài một dạng gốc, hai nhánh tiến hoá) và 6 thú câu đố.

Hai AI cùng làm kho này: **Antigravity thêm thú mới. Claude lo luật trận, 3D, nhạc và tiếng.** Chủ kho quyết mọi chuyện còn lại. Nói chuyện với chủ kho bằng tiếng Việt, ngắn, đi thẳng vào việc.

## Luật không được phá

1. **Mọi thứ đều tự nghĩ.** Tên, thú, hình, nhạc, tiếng, kỹ năng, lời kể đều là của riêng game này, lấy cảm hứng từ đồ vật và chuyện quê Việt Nam. Không dùng, không nhái, không vẽ lại nhân vật của game, phim, hãng nào (kể cả Pokémon và các game nhái nó). Không tải hình, mô hình, phông chữ từ trên mạng về. Âm thanh thì chủ kho cho dùng tiếng thu thật bản quyền CC0, chỉ Claude thêm, nguồn từng tệp ghi ở `dao-la/am-thu/NGUON.md`; không lấy tiếng từ game, phim, nhãn hàng nào. Vẽ xong mà thấy giống nhân vật có sẵn thì đổi cho khác hẳn.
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

## Ai giữ tệp nào

| Antigravity | Claude |
|---|---|
| `dao-la/src/data.js`, `data2.js`, `data3.js`: phần thú, nhánh, quê, món mê, hội, duyên | `dao-la/src/engine.js`, `progress.js`, `battle.js`, `noi.js`, `save.js` |
| `dao-la/src/skills.js`: bảng `KN` và `NET` | `dao-la/src/skills.js`: phần mã còn lại |
| `dao-la/src/van_*.js`: lời kể của thú mới | `dao-la/src/am.js`, `tiengthu.js`, `tieng.js`, `nhac.js`, `dao-la/tieng/`, `dao-la/am-thu/` |
| `dao-la/src/art4.js`: hình và biểu tượng của thú mới | `dao-la/src/nap.js`, `mo3d.js`, `dao-la/3d/`, cả `dao-la-3d/` |
| `THEM-THU.md` | mọi màn còn lại (`menu`, `thu`, `trang`, `map`, `bat`, `hanh`, `duyen`...), `build.py`, `thu.cjs`, `AGENTS.md` |

Thêm một con thú vẫn phải chạm vài tệp của Claude, mỗi tệp một dòng: `engine.js`, `bat.js`, `tieng.js` và `test/net.cjs`. Được phép, nhưng **chỉ thêm dòng mới của riêng mình đúng chỗ `THEM-THU.md` chỉ, không sửa dòng đang có, không định dạng lại tệp**. Nhiều dòng trong mã này rất dài, hai bên cùng sửa một dòng là chắc chắn đụng nhau. Cần sửa gì khác trong tệp của bên kia thì viết vào mô tả PR, đừng tự sửa.

## Nhánh và gộp

- `main` luôn ghép được và đạt hết bộ thử. Không đẩy thẳng lên `main`.
- Antigravity làm trên nhánh `antigravity/<tên-con-thú>`, Claude trên nhánh `claude/<việc>`. Mỗi con thú một nhánh, một PR.
- Trước khi bắt đầu và trước khi mở PR: `git fetch origin` rồi `git merge origin/main`, chạy lại `npm run thu`.
- Commit nhỏ, mỗi commit một ý, lời ghi bằng tiếng Việt.
- PR ghi: thêm gì, đã thử gì, chỗ nào chưa chắc. Không gộp PR của bên kia. Chủ kho hoặc Claude gộp.
- Đụng nhau ở phần dữ liệu thì thường là giữ cả hai bên. Không hiểu dòng của bên kia thì hỏi chủ kho, đừng xoá.

## Thêm thú mới

Làm theo `THEM-THU.md`, có đủ từng bước, từng tệp và các phép thử.
