# Đảo Lá 3D: một trận thử

**Từ 14:00 ngày 25/12 (đợt 2)**: màn trận 3D dùng cho game chính nằm ở `ghep/` (đọc `ghep/GHEP.md`). Đủ 78 dáng ở `luoi/<id><dáng>.js`, nặn theo `NAN.md`, `DOT3.md`; sân từng vùng theo `SAN.md`; động tác theo `CHOREO.md`; kỹ năng chưa có màn riêng dùng `src/dien_chung.js`. `EVO=1 node tools/chup.cjs heo dapheo` chụp chiêu của dáng tiến hoá, `DOI=rua1,loa1,lac1,de2,muc1,den2 VUNG=nom DEM=1 node tools/goc.cjs '[{}]' '' _x` xem sáu dáng bất kỳ trên sân. Không chạy `models/{cualo,mang,nghe,coc,heo,nieu}.mjs` mà thiếu `MIN=.45`: đè mất lưới mịn.
Trang web riêng, một trận 3 đấu 3 bằng 3D kiểu đất nặn, để xem Đảo Lá lên 3D có đẹp và mượt không. Không lưu gì, không đụng tới game chính. Thú, sân, hiệu ứng đều nặn bằng mã từ hình vẽ của Đảo Lá.

- `python3 build.py` ghép ra `dist/index.html` (một file, đem đăng là chạy).
- `goc/`: bản chép nguyên của `dao-la/src` lúc 12:20 ngày 25/12 (luật, kỹ năng, chữ, biểu tượng). Game chính đổi luật thì chép lại.
- `models/*.mjs`: nặn từng con và sân, `tools/nan.mjs` là bộ nặn. `MIN=.45 node models/cualo.mjs` nướng lưới mịn vào `luoi/` (đang dùng mức này cho sáu con).
- `src/dat.js` vật liệu đất, `canh.js` sân gốc đa, `hieu.js` hiệu ứng, `san3.js` thú, camera, chất lượng, đo khung hình, `dien_<con>.js` động tác từng con (xem `CHOREO.md`), `bien.js` thanh tên máu và số, `khung.js`, `tran.js` nút, nhật ký, kết quả, `chay.js` vòng khung hình.
- Soi hình không cần trình duyệt (cần `npm i three@0.186.1 @napi-rs/canvas esbuild jsdom meshoptimizer gl@10.0.0-rc.3`): `node tools/xem.cjs cualo`, `node tools/chup.cjs cualo nungchay`.
- Thử: `node test/trang.cjs choi|tu|nam|ngat|yen|mat|khong3d|ha|nhip|phi|day|dung|anh`, `node test/khung.cjs canbang|so|choi|dung|lien|tai`, `node test/bien.cjs tran`.
