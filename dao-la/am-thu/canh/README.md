# Xưởng tiếng cảnh chiêu

Mỗi chiêu 3D có bảng tiếng riêng, móc vào đúng việc cảnh đang làm (lao tới, đồ đáp xuống, đòn chạm, nước trào), nên cảnh đổi nhịp thì tiếng tự đi theo. Mã chạy trong game là `src/tiengcanh.js`, bọc ngoài `TiengThu`, `TG` và sân 3D, không sửa ba chỗ đó.

Sửa tiếng của một chiêu: mở `bang.js`, mỗi dòng một chiêu, cú pháp ghi ở đầu tệp, rồi chạy bước 3 và `node test/am/canh.cjs`. Sửa cách ghép một tiếng: mở `mon.py`.

1. `dung.py 0 4` tới `dung.py 3 4`: dựng 231 tiếng ra wav từ kho CC0 (`KHO_CANH`, xem `kho.py`), ghi vào `$TAM/ra`.
2. `nen.py`: nén mp3, chọn số bản thu theo mức dùng, ghi `$TAM/mp3`.
3. `node dong_canh.cjs <thư mục mốc> $TAM/mp3`: dịch `bang.js` ra `src/tiengcanh_bang.js`, chia 40 gói `tieng/canh_*.js`. Mốc đang dùng nằm ở `moc/`.
4. Cảnh 3D đổi nhiều thì đo lại mốc: `node chay.cjs 0 4 a.json` (tới `3 4`) diễn hết 365 chiêu trong trận giả, rồi `node lay_moc.cjs moc/0moc.json a.json ...`, rồi làm lại bước 3.
5. Cân to nhỏ: `node giai.cjs`, `python3 tron.py do.json a.json` trộn lại qua đúng đường tiếng của game rồi đo, `python3 muc.py do.json` ghi `muc.json`, rồi bước 3.

`NGUON.md` do `nguon.py` ghi: từng tiếng ghép từ tệp nào, của ai, bằng chứng CC0. `nhan.json`: tên tiếng Việt của từng tiếng, trang nghe thử dùng.
