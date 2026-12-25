# Dùng biểu tượng thay chữ

Chủ kho muốn giao diện càng ít chữ càng tốt. Luật chung cho mọi màn, ai thêm màn hay thêm nút cũng theo:

1. **Cắt trước, vẽ sau.** Chữ lặp lại, chữ hiển nhiên, câu chỉ dẫn ai cũng đoán được thì bỏ hẳn, đừng đổi thành hình.
2. **Mỗi nghĩa một hình, ở mọi màn.** Bảng khoá nằm ở `BTG` trong `src/bt.js`. Cần nghĩa mới thì thêm khoá mới, vẽ hình mới ở `src/icons6.js`, đừng mượn hình đang mang nghĩa khác.
3. **Giữ lại bằng lời:** tên thú, tên kỹ năng, tên món đồ, tên ải, đoạn mô tả kỹ năng, câu đố, lời kể, câu hỏi trước khi xoá hay mất đồ. Con số giữ hết.
4. **Hình không có chữ thì phải đọc được tên:** giữ tay 1/3 giây là hiện. `bh()`, `hinh()`, `nutHinh()`, `hangTab()`, `btn({ k })` tự gắn tên; tự vẽ bằng `ico()` thì gọi thêm `goi(x, y, w, h, tên, câu)`.
5. **Mới gặp thì còn kèm tên.** `nhanMoi(khoá)` trả về đúng trong ba lần đầu vào màn có nút đó; `btn({ k })` và `hangTab()` tự lo. Bố cục phải chịu được cả hai dáng: có tên và không tên.
6. **Chỗ bấm từ 44 px thật**, việc chính nằm ở nửa dưới màn, trong tầm hai ngón cái khi cầm ngang.
7. Câu đọc cho người khiếm thị (`say()`), mã nút (`zone id`) giữ nguyên.

| Hàm | Để làm gì |
|---|---|
| `bh('{toc}+7%  {vd}1-2 {nhe}22%', x, y, cỡ, màu, o)` | một dòng chữ lẫn hình, `y` là giữa dòng. `o.max` thu nhỏ cho vừa, `o.al`, `o.cau` câu đầy đủ khi giữ tay |
| `bhDong(s, w, cỡ)`, `bhDoan(s, x, y, w, cỡ, màu, o)` | ngắt dòng ở chỗ có hai dấu cách; `o.n` tối đa mấy dòng, `o.ve = 0` chỉ đo |
| `bhW(s, cỡ)` | bề ngang một dòng |
| `hinh(khoá, x, y, cỡ)` | một hình đứng riêng, có tên khi giữ tay |
| `btn(id, x, y, w, h, 'Tên nút', fn, { k: khoá, so: '{xu}28' })` | nút lớn bằng hình, `so` là dòng nhỏ đứng cạnh |
| `nutHinh(id, x, y, z, khoá, fn, { on, so, cham })` | nút vuông nhỏ |
| `hangTab(x, y, [{ id, k, ten, so, on, fn }], { h, max, deu })` | hàng tab: cái đang mở có tên, cái khác chỉ có hình |
| `nhanCap(x, y, cấp, cỡ)` | nhãn cấp |
| `bhHK[k](v)`, `bhVung[i](v)`, `bhSuc(b)`, `bhKN(k)`, `bhHT(món)`, `bhDo(g)`, `bhBo[bộ]`, `bhGia({ xu, mai, ho, la })` | số liệu thành dòng hình |

| `nutTran(ds, x, y, h, cho)` | hàng nút góc trên của trận, xếp từ phải sang |
| `veTin(t, f, y, vang)` | dòng tin dưới sân, `t` là chuỗi hình của `nkHinh()` |
| `LOIH` | mọi lời nhắc trong trận viết bằng hình: `nhac`, `nhacTui`, `uoc`, `vong`, `fx` |

Trong dòng, `{khoá}` là một khoá của `BTG`, `{f_bong}` là hiệu ứng (tự nằm trong ô vuông đỏ hoặc xanh), `{k_<kỹ năng>}` là hình kỹ năng, `{m0_<thú>_<dạng>}` và `{m1_...}` là mặt thú đội mình và phe địch, `{sang}` là mũi tên theo màu chữ, hoặc thẳng tên hình trong `ICON`.

Nhật ký trận: máy đánh (`battle` trong lõi) vẫn ghi bằng câu chữ, `src/nk.js` đổi từng câu ra dòng hình lúc vẽ. Thêm kiểu câu mới vào nhật ký thì thêm một nhánh trong `nkHinh()`, câu nào chưa có nhánh thì hiện nguyên chữ. Cài đặt có công tắc "Hiện tên cạnh hình" (`S.opt.ten`). Thêm khoá vào `BTG` thì thêm luôn vào `NGHIA` trong `menu.js` để nó có mặt ở bảng "Nghĩa của hình".

Soi mọi màn: `node test/moiman.cjs x7 /tmp/man '^40'` (cỡ `x7`, `day`, `pad`, `phone`; chữ cuối lọc tên ảnh). Ghép ảnh: `python3 test/ghepanh.py ra.png 2 1000 ảnh...`.
