# Sân cho từng vùng (đọc sau BRIEF.md)

Game có ba vùng, mỗi vùng một sân 3D bằng đất nặn, cộng sân gốc đa đã có (`da`: `models/san.mjs`, `src/canh.js`, dùng cho Cây Đa và lúc giải đố).
- `suong` Bãi Sương: bãi cỏ sáng sớm có sương, cổng gạch mái ngói đỏ, đồi thấp xanh nhạt, ao nước hẹp. Hình trong game: `shots/ref_san_suong.png`, đêm `ref_san_suong_d.png`.
- `nom` Vịnh Nồm: vịnh nước xanh ngọc có đảo đá, thuyền buồm nâu đỏ, sen. `ref_san_nom.png`, đêm `ref_san_nom_d.png`.
- `sam` Đỉnh Sấm Khan: cao nguyên đá đỏ tím lúc hoàng hôn, mây giông tím, cỏ khô cam. `ref_san_sam.png`, đêm `ref_san_sam_d.png`.
Mã vẽ cảnh gốc: `dao-la/src/scenes.js` (lấy màu ở đó). Tự nghĩ thêm chi tiết của làng, biển, núi Việt Nam cho sân có hồn. Không nhái đấu trường, sân đấu, vạch sân hay cảnh của game nào.

## File của mỗi vùng
`models/san_<vung>.mjs` (nặn và nướng bằng bộ `tools/nan_san.mjs`, xem `models/san.mjs` làm mẫu, nhớ `datHat` riêng) → `luoi/san_<vung>_*.js`. `src/canh_<vung>.js` khai `SAN_VUNG.<vung> = (scene, o = {}) => ({...})`, chép khung từ `src/canh.js` rồi sửa; mọi thứ nằm trong hàm hoặc khối `{ }`, không khai tên chung ra ngoài. `o.dem` là 1 khi đánh ban đêm.
Trả về: `{ nhom, vat, den, capNhat(t, dt), datChat(k), toi(k), gach(x, z, luc), huy() }`. `vat`: vật cản cao `[x, z, bán kính, cao]` để máy cận cảnh lách. `den`: `{ troi: [màu trời, màu đất, độ sáng], nang: [màu, độ sáng], lung: [màu, độ sáng], phoi: độ phơi sáng }` cho ngày hoặc đêm (hướng nắng giữ nguyên như `denSan` vì bóng đã nướng theo hướng đó; ban đêm thì coi là trăng). `gach`: đất dưới chân nhún khi giậm mạnh (nền không phải gạch thì cho mặt đất, sóng cỏ hoặc ván sàn nhún). `huy()` gỡ khỏi scene và bỏ hết lưới, vật liệu.

## Chỗ đánh và tầm nhìn
Thú đứng trong khoảng |x| < 3, |z| < 2.7 và chạy nhảy tới |x| < 5, |z| < 4: khoảng đó phẳng ở y = 0, trống, sáng, màu nhã và ít hoạ tiết hơn xung quanh để thú nổi lên; mép chỗ đánh nhìn ra được (bờ cỏ, ván, đá) nhưng không kẻ vạch.
Máy quay thường: xoay từ -84 độ (nhìn từ bên trái, từ x âm) qua 0 (nhìn từ z dương) tới 58 độ, ngước 17 tới 58 độ, cách tâm 9 tới 15 đơn vị; mặc định xoay -62, ngước 30. Máy cận cảnh chiêu cuối: xoay -100 tới 80, ngước 5 tới 25, cách con thú 4 tới 10. Vậy nên: phía sau (z âm), bên phải (x dương), bên trái (x âm) đều phải có cảnh tới tận chân trời; phía trước (z dương) chỉ thấy đất tới khoảng z = 14. Không đặt gì cao hơn 1 đơn vị trong vùng máy đứng (z > -3 và cách tâm dưới 15, ở mọi hướng máy quay được tới); vật cao để ở z < -4.5 hoặc x > 8 với z < 0. Góc mặc định nhìn về phía x dương, z âm: đó là chỗ đẹp nhất, dồn công vào đó, rồi tới phía sau.
Kiểm: `node tools/goc.cjs` (thêm biến `VUNG=<vung>`, `DEM=1`) chụp nhiều góc một lần, tham số ở đầu file.

## Độ nặng
Cả sân dưới 45 nghìn tam giác, tối đa 5 lượt vẽ, file lưới cộng lại dưới 800 KB. Mức Nhẹ (`datChat('nhe')`) giấu bớt đồ lặt vặt và chuyển động. Chuyển động nhẹ, làm trong bộ đổ màu: sương trôi, cỏ lay, nước lấp lánh, buồm rung, chớp xa. Ban đêm: trăng, đom đóm hoặc đèn, vẫn phải thấy rõ thú.
