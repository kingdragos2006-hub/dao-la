# Cắm trận 3D vào Đảo Lá

Bản 25/12 lúc 16:10: đủ 78 dáng (24 loài ba dáng, 6 thú câu đố), bốn sân, 83 file nặng 9,7 MB trong `3d/`, mỗi trận chỉ tải khoảng 1 tới 1,6 MB ngoài `ma.js`. Bản nào chép trước giờ này thì chép lại cả `nap.js` lẫn `3d/`.

Mọi trận (12 ải, ải đêm, Cây Đa, thú câu đố) chuyển sang 3D. Luật, quà, bảo vật, duyên, sức vùng, kết toán, nhật ký vẫn là `Fight` của game; phần này chỉ thay phần nhìn và phần chạm. Chữ, số, tên đều đọc từ dữ liệu của game lúc chạy.

## Việc phải làm trong dao-la/

1. **Chép file** (mỗi lần `ghep/ra` đổi thì chép lại cả hai, vì nap.js nhớ mã của từng file 3D):
   - `ghep/ra/nap.js` → `dao-la/src/nap.js`
   - cả thư mục `ghep/ra/3d/` → `dao-la/dist/3d/` (xoá bản cũ trước khi chép)
2. **build.py**: trong danh sách `F`, thêm `'nap'` ngay sau `'battle'`. Không phải sửa index.tpl.html, khung vẽ 3D do mã tự tạo.
3. **src/menu.js**, hàm `vaoTran`: `go(new Fight(at))` → `go(tranMoi(at))`. Đây là chỗ duy nhất tạo trận.
4. **src/game.js**, hàm `frame`, ngay sau đoạn `if (document.hidden) { last = t; return; }` (và sau `raf(frame)`):
   ```js
   if (scr.nhip3d) return scr.nhip3d(t);
   ```
5. **Cài đặt** (menu.js, `settings`): cao tờ 306 → 356, thêm một dòng ở ô số 6, dời câu lưu máy sang bên phải:
   ```js
   row(6, 'Trận đấu 3D', S.opt.b3 !== 0, () => { S.opt.b3 = S.opt.b3 === 0 ? 1 : 0; commit(); }, Tran3D.chu());
   para(saveNote() + '.', x + 34 + w1, y + 202, w1 - 6, 12.5, '#5d4a48');
   ```
6. **Đăng**: index.html kèm **mọi** file trong `3d/` (danh sách và cỡ ở `ghep/ra/tep.json`), giữ nguyên đường dẫn `3d/ma.js`, `3d/thu/<dáng>.js`, `3d/san/<vùng>.js`. Trang tự tải theo đường dẫn tương đối, không gọi mạng ngoài. File nào đã bỏ thì gỡ khỏi trang.

Bản lưu thêm ba thứ, bản cũ không cần đổi gì: `S.opt.b3` (0 là đánh 2D, không có là 3D), `S.opt.c3` (`dep` hoặc `nhe`, mức hình người chơi chọn), `S.tut.x3` (đã nhắc cách xoay sân).

## Chỗ đứng

Con số `u.i` của `Battle` quyết định chỗ: 0 cánh trái, 1 giữa (đứng nhô lên), 2 cánh phải. Mặc định `i` là thứ tự trong đội; muốn đặt tay thì cho đơn vị `vt` (0, 1, 2) như trùm đi một mình đang dùng `vt: 1`. Màn xếp đội chỉ cần lưu đúng thứ tự `S.team`.

## Phần 3D dựa vào những gì của game

- Đơn vị: `id evo lv side i boss luot el ten nt hp max shield no fx kn cd bo vung`. Lưới lấy theo `id + (evo || '')`, chưa có thì tự dùng hình đất cắt vẽ từ `drawArt`.
- `Battle`: `next play take think thinkQua targets anAi vi viAn calc canNo sorted live log round cur q qua bau luotSo over`, và các sự kiện `card hit miss burn heal shield fx delay keo skip no net dmg clean pha day ko turn round ht bau`. Thêm sự kiện mới thì sân bỏ qua, không hỏng.
- `Fight`: `Fight3` kế thừa lúc chạy và gọi lại `run chay play banner baoBo htAnim finish quit bao pick commit moTui chonQua an tapUnit toggleAuto khac drawTop drawTui drawGiua drawMo drawLog veThe`. Đổi ruột các hàm này thoải mái, đổi tên thì chạy lại phép thử bên dưới.
- Cảnh: `scOf(at)` ra `suong nom sam` (thêm `_d` là đêm) thì vào sân vùng đó, còn lại (Cây Đa, câu đố) là sân gốc đa.
- Hàm vẽ: `tx rr ico gay lines panel btn ibtn zone grad drawArt oKN ganKN bangKN mat bar drawScene drawToast`.

## Khi có gì trục trặc

Không có WebGL2, thiếu `ma.js`, thiếu hết sân, tải quá lâu, hoặc bấm "Đánh 2D luôn": đánh 2D như cũ. Thiếu một sân: dùng sân gốc đa. Thiếu một con: con đó là hình đất cắt. Máy ngắt 3D giữa trận: trận chạy tiếp bằng 2D ở đúng lượt đó, trận sau thử 3D lại; bị hai lần thì ở lại 2D tới khi tải lại trang. File cũ còn trong bộ nhớ đệm thì tự xin lại bằng `?v=`.

## Dựng lại và thử

```
python3 ghep/build_ghep.py                         # gói mọi lưới, mọi file src/dien_*, nghi_*, canh_* đang có; in bảng cỡ
node --expose-internals ghep/soi_ten.cjs           # soi tên không khai
node test/ghep.cjs tran 1                          # một ải; '{"dem":7}', '{"canh":20}', '{"do":"gieng"}'; thêm rộng cao: tran 1 780 340
node test/ghep.cjs qua | bau b_khanh 6 | bo | thieu 1 | thieu 2 | cu | khong3d | mat | yen | xoay | an | lien | thua | cai | tai
node test/ghep.cjs ngaunhien 1 9                   # đội và ải bất kỳ, soi mọi kỹ năng
```
Phép thử ghép với mã nguồn đang có ở `dao-la` (đổi bằng biến `GAME=<thư mục>`), tự vá đúng các chỗ ở mục 3, 4, 5 nếu game chưa sửa, và so bản lưu sau trận với `settle`. Ảnh ra `shots/g3_*.png`. Đây là WebGL phần mềm trong Node, không phải trình duyệt: sau khi cắm vẫn phải chơi thử trên máy thật.
