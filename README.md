# Đảo Lá

Game web đánh lượt 3 đấu 3, tiếng Việt, tự làm từ đầu tới cuối: thú, hình, nhạc, tiếng, luật.

- `dao-la/`: game. Mã ở `src/`, ghép bằng `build.py`, phép thử ở `test/`. Chi tiết ở `dao-la/README.md`.
- `dao-la-3d/`: xưởng nặn mô hình đất và trận 3D, cắm vào game theo `dao-la-3d/ghep/GHEP.md`.
- `AGENTS.md`: luật chung và cách hai AI cùng làm, bên nào cũng được tự đẩy lên `main`. `THEM-THU.md`: cách thêm một con thú.

```
npm install
npm run choi     # chơi thử ở http://localhost:8080
npm run thu      # ghép và chạy bộ thử chính
```

Bản đầu của kho lấy từ mã game ngày 25/12/2026 lúc 18:14, đã có nhạc và tiếng, đúng bản đang chạy lúc đó. Khác duy nhất là thêm `art4.js` còn trống để dành cho thú mới, vài đường dẫn và phép thử sửa cho chạy được trong kho.

`dao-la/test/v4/save_that3.json` là bản lưu mẫu tự dựng, không phải bản lưu của người chơi. Phông chữ (Be Vietnam Pro, Dela Gothic One) và three.js là mã mở, giữ nguyên giấy phép của chúng.
