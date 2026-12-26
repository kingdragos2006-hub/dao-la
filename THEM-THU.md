# Thêm một loài thú mới

Ví dụ dưới dùng `id` là `noi`. `id` viết thường, không dấu, không trùng con nào, đặt rồi thì không đổi nữa. Khoá của kỹ năng cũng phải là khoá mới. Trước khi viết, xem một con cùng hệ có sẵn (ví dụ `mocau`, hệ Gió) bằng `git grep -nw mocau -- dao-la/src`: con mới cần có mặt ở đúng những chỗ đó.

Mỗi lần chỉ thêm một loài. Copilot làm ở nhánh `copilot/<id>` rồi mở PR, Antigravity thử và gộp. Vai của từng bên ở `AGENTS.md`.

## 1. Chỉ số và ba dạng

- `src/data.js`, cuối bảng `SPECIES`: tên hai dạng đầu, hệ `el` (`nuoc lua co dat dien gio`), `vt` là nhãn vai trò chủ đạo cho hai nhánh (chọn trong `VAI_TRO`: `muinhon`, `quetsan`, `phadam`, `lachan`, `chamdan`, `tieplua`; mảng 2 phần tử `[nhánh1, nhánh2]`, lúc nhỏ dùng nhãn nhánh 1; con không tiến hoá ghi 1 phần tử), `st` là [Máu, Công, Phép, Giáp, Kháng, Tốc], ba kỹ năng `bo`, chiêu cuối `ult`, câu tả `ta`. **Máu / 5 + năm số còn lại phải bằng đúng 1000** (Máu là bội số của 5).
- `src/data2.js`, cuối bảng `NHANH`: dạng ba, `st` riêng cũng đúng 1000 điểm, chiêu cuối riêng, `vai` là câu giải thích lối đánh của hai nhánh (hiện ngay dưới nhãn vai trò).
- `src/data.js`, bảng `STAGES`: thêm `id` vào `them` của một ải để gặp được nó. Vùng của ải đầu tiên có nó sẽ là quê của nó. Phần thưởng Sưu tập tự chia xoay vòng theo thứ tự `SP_IDS`.
- `src/data3.js`, ngay dưới bảng `ME`: thêm một dòng `ME.noi = 'q_khoai';` (món nó mê, chọn trong bảng `QUA`). Muốn có duyên thì thêm một dòng vào `DUYEN`.

## 2. Kỹ năng và bị động

- `src/skills.js`, cuối bảng `KN`: năm kỹ năng. Ba cái trong `bo` theo thứ tự: đòn thường không hồi, rồi hai cái có `cd`. Sau đó là hai chiêu cuối. Nghĩa của từng ô ghi ở đầu tệp. Dùng hiệu ứng sẵn có trong `FX`. Muốn có hiệu ứng hay luật mới thì ghi vào PR để Claude làm.
- `src/skills.js`, đầu bảng `NET`: hai bị động, khoá `noi` (dạng gốc và nhánh một) và `noi2` (nhánh hai).
- `src/engine.js`, ngay dưới dòng `const NET_HK = {`: thêm dòng mới cho `noi` và `noi2`, là phần chạy của bị động. Chú thích ngay trên bảng nói có những móc nào. Chọn cách chạy giống một con có sẵn thì an toàn nhất.
- `src/van_<hệ>.js`, cuối tệp: một khối `Object.assign(VAN, {...});` với năm đoạn kể và `Object.assign(VAN_NET, {...});` với hai đoạn. Con số thì viết `{suc}`, `{cd}`, `{gay.bong}`... để tự lấy từ `KN` (danh sách ở đầu `van.js`), đừng gõ số bằng tay. Riêng bị động thì gõ số.

## 3. Hình

Tất cả ở `src/art4.js`, để khỏi đụng các tệp hình cũ:

```js
Object.assign(DRAW, { noi(a, s) { /* s = 0 dạng gốc, s = 1 nhánh một */ } });
Object.assign(DRAWB, { noi(a) { /* nhánh hai */ } });
Object.assign(MOTIF, { khoakynang: a => { /* biểu tượng, cho cả năm kỹ năng */ } });
```

Hình thú vẽ trong ô 200 x 200, biểu tượng trong ô 100 x 100. Bút `a` có `p` (mảng màu có viền), `e` (bầu dục), `l` (nét), `t` (nét có viền), `m` (đối xứng hai bên), `eye`, `blush`: xem đầu `src/art.js`. Xem hình: `node test/sheet.cjs noi 230 0,1,2 noi.png`, biểu tượng: `node test/icons.cjs icons.png`, chạy trong `dao-la/`. Mở ảnh ra nhìn, tự hỏi có giống nhân vật có sẵn nào không, sửa ít nhất vài vòng, xong thì xoá ảnh.

## 4. Tiếng

Tiếng chiêu thức không phải thêm gì: game tự chọn tiếng thu thật theo hệ, đòn công hay phép, thường hay chiêu cuối, và trạng thái gây ra. Chỉ cần tiếng kêu của con thú, là một công thức chất liệu, tổng hợp lúc chơi. Mã ở `src/tieng.js`, bảng chất liệu `C` cũng ở đó. `'go*1.4:.7+nuoc@.1'` nghĩa là gõ gỗ cao độ 1,4 to 0,7, rồi 0,1 giây sau thêm tiếng nước.

- `src/bat.js`, dòng mới ngay trên `const CHO_TRON`: `TIENG.noi = 'lộc cộc';` (chữ tiếng nó phát ra lúc trốn tìm)
- `src/tieng.js`, dòng mới ngay trên dòng chú thích `// lúc tung từng kỹ năng`: `KEU.noi = '...';` (tiếng kêu, hợp với chữ ở trên)
- Kỹ năng nào có vật kêu rất rõ (chuông, trống, xu, giấy, nước sôi...) thì gắn thêm tiếng riêng ở bảng `KY`, hoặc ghi vào PR để bên đang làm âm thanh gắn

Bảng cũ là những dòng rất dài, đừng sửa vào trong. Dòng này phải nằm trong hàm `taoTieng` vì nó chạy cả ở luồng phụ. Chủ kho nghe thử rồi chỉnh sau.

## 5. Mô hình 3D: làm sau cũng được

Chưa cần làm gì để đẩy lên. Con chưa có mô hình thì trong trận 3D tự hiện thành tấm đất cắt theo hình vẽ, vẫn đánh được. Ghi trong PR là con này cần nặn 3D, Antigravity nặn sau. Muốn tự nặn thì đọc `dao-la-3d/NAN.md`; đừng sửa tay `nap.js` và `3d/`, hai chỗ đó do `dao-la-3d/ghep/build_ghep.py` ghi ra.

## 6. Thử

1. `test/net.cjs`: thêm bài thử cho hai bị động mới (mỗi cái một mục, viết theo các mục đang có, đặt trên dòng riêng). Chưa có thì phép này báo "chưa có bài thử".
2. `npm run thu` ở gốc kho: phải "Đạt hết".
3. Cân sức, chạy trong `dao-la/`: `node test/cansuc.cjs 60000 1 14`. Mỗi dạng của con mới nên thắng 46 tới 54%. Lệch thì chỉnh số trong `KN`, giữ nguyên 1000 điểm.
4. `npm run choi`, tự chơi một trận có con mới, xem trang của nó đủ ba dạng, và bắt nó trong trốn tìm.

## Bảng kiểm trước khi đẩy lên

- [ ] 1000 điểm ở cả ba dạng, nhãn vai trò `vt` hợp lệ, 5 kỹ năng, 2 bị động, 7 đoạn kể
- [ ] 3 hình, 5 biểu tượng, 1 tiếng kêu
- [ ] có ải, có món mê
- [ ] chỉ thêm dòng mới ở tệp chung, không sửa dòng cũ
- [ ] `npm run thu` đạt hết, cân sức trong 46 tới 54%
