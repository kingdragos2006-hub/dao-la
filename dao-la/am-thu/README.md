# Xưởng tiếng thu

Tiếng nút bấm và chiêu thức cắt ghép từ tiếng thu ngoài đời, bản quyền CC0. Thư mục này là chỗ dựng, trang không tải gì ở đây.

- `mon.py`: 141 tiếng, mỗi tiếng một hàm trộn vài lớp thu. Tên gói đi kèm: mỗi hệ một gói (`lua nuoc co dat dien gio`), `tran` (tiếng chung trong trận), `ky` (tiếng riêng của chiêu có vật thật), `nut` (nút bấm), `tron` (Trốn Tìm và tiến hoá).
- `xuong.py`: cắt, lọc, trộn, cân độ to cho cả tai nghe lẫn loa điện thoại, chặn đỉnh.
- `dong.py`: dựng hết, nén mp3 48000, ghi ra `../tieng/<gói>.js`, bảng `TEP` trong `../src/tiengthu.js` và `goc.json` (tiếng nào dùng tệp thu nào).
- `NGUON.md`: từng bộ tiếng gốc, người làm, bản quyền, đã soát ở trang gốc chưa.

Muốn dựng lại: cần Python với `numpy`, `scipy`, có `ffmpeg`, và các bộ ghi trong `NGUON.md` kéo từ kho gương `zuujis-cc0` về `KHO_THU` (thư mục chứa các kho con `opengameart-...`). Rồi `KHO_THU=... python3 dong.py`. Không cần dựng lại thì `tieng/` đã có đủ.

Quy ước tên: `tu_<hệ>` lấy đà, `trung_<hệ>1..3` trúng thường, `trung_<hệ>_to1..2` trúng nặng, `cuoi_<hệ>` chiêu cuối, `ky_...` tiếng riêng. Thêm tiếng mới thì chỉ dùng tệp CC0 có trang gốc rõ ràng, ghi vào `NGUON.md`, không lấy từ game, phim hay nhãn hàng nào.
