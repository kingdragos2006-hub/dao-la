# Đề xuất cơ chế mới sau v2.4 (chờ duyệt)

> Lưu ý: PR này **chỉ là bản đề xuất**, chưa viết mã trận đấu hay đổi bản lưu. Ba cơ chế dưới đây bổ trợ trực tiếp cho nhau để trận đánh có nhịp đọc tình huống, có lý do xếp chỗ đứng, và có lý do nuôi nhiều con thú khác nhau.

---

## 1. Trùm báo trước đòn lớn một vòng

### Vấn đề hiện tại
Trùm (cuối mỗi vùng, Chủ cành Cây Đa, Đảo đêm, Thú câu đố) hiện đánh theo cùng một quy tắc với quái thường: người chơi khó đoán trước thời điểm trùm sắp tung chiêu mạnh, nên các kỹ năng phòng thủ (Chắn đòn, Né, tạo khiên, gỡ hiệu ứng, cướp nộ, Tê/Ngủ gật) khó phát huy giá trị chiến thuật đúng lúc.

### Đề xuất luật
- Khi trùm bước vào vòng chuẩn bị tung **đòn lớn** (chiêu cuối khi đủ nộ, hoặc đòn đặc biệt theo nhịp 3 vòng/lần), trùm **báo trước ngay từ đầu vòng** (trạng thái `tich` / `bao`):
  - Hiện biểu tượng cảnh báo rõ trên đầu trùm và trên thẻ/sân 3D (kèm mục tiêu dự kiến: 1 con ở ô nào, hay cả 3 con).
  - Chạm vào biểu tượng cảnh báo (hoặc trong nhật ký) đọc được đúng tên đòn sắp đánh và cách hóa giải.
- Người chơi có **trọn 1 vòng** để phản ứng:
  - Dựng khiên / bật Chắn đòn / giữ Né / hồi đầy máu trước khi đòn giáng xuống.
  - Phá nhịp bằng Phá Đám: gây **Tê**, **Ngủ gật**, **đẩy xuống cuối vòng**, hoặc **cướp nộ** làm trùm mất điều kiện ra đòn (tùy đòn: hoãn sang vòng sau hoặc giảm 35% sát thương nếu là đòn không thể ngắt hẳn).
  - Dùng quà quê đúng thời điểm (Chè Đậu Ván, Kẹo Mạch Nha, Nước Vối Đá).
- **Giới hạn an toàn**: Không áp cho trùm ải 1–3 để người mới dễ làm quen; bắt đầu từ trùm ải 4 (Ao Làng) trở đi, Chủ cành Cây Đa, Đảo đêm và Thú câu đố.

### Điểm cần Claude chốt
1. Nên để **ngắt hẳn** khi dính Tê/Ngủ gật/tụt nộ (trùm mất nhịp, vòng sau tích lại) hay **chỉ trì hoãn 1 vòng** để tránh đội 3 Phá Đám khóa chết trùm?
2. Có nên cho trùm có thêm 1 đòn lớn riêng (theo chu kỳ vòng 3, 6, 9) hay dùng ngay **chiêu cuối** đang có sẵn + báo trước khi trùm sắp đủ nộ?

---

## 2. Tác dụng cho ba chỗ đứng (Trái — Giữa — Phải)

### Vấn đề hiện tại
`S.team` đã lưu đúng thứ tự `[0: Bên trái, 1: Ở giữa, 2: Bên phải]` và màn Xếp chỗ (`choSheet`, kéo thả đổi chỗ) đã hoàn thiện, nhưng trong `engine.js` hiện ghi rõ `cho` chưa ảnh hưởng gì tới trận đấu.

### Đề xuất luật (gọn, dễ nhớ trong 1 câu mỗi ô)
Ba vị trí tạo ra ba vai trò tự nhiên ngay trên sân (áp dụng cân xứng cho cả hai bên, trùm đứng 1 mình luôn ở Giữa và không hưởng chồng):
- **Bên trái (Mũi tiên phong)**: Đòn đầu tiên đánh ra ở mỗi vòng hoặc đòn đánh đơn được **+8% sát thương** (hoặc **+6% Tốc** trong 2 vòng đầu để tranh lượt mở màn).
- **Ở giữa (Trụ cột)**: Giảm **8% sát thương nhận vào** và là mục tiêu ưu tiên khi địch AI chọn ngẫu nhiên nếu không có con nào bật Chắn đòn (tăng nhẹ xác suất hút đòn đơn). Hợp tự nhiên với **Lá Chắn**.
- **Bên phải (Hậu phương)**: Hồi máu / tạo khiên hiệu quả hơn **+10%** (hoặc cuối mỗi vòng nhận thêm **+5 nộ**). Hợp tự nhiên với **Chăm Đàn** và **Tiếp Lửa**.

*(Phương án B nhẹ hơn — địa hình đối mặt)*: Giữ chỉ số 3 ô hoàn toàn bằng nhau, nhưng thêm quy tắc **đối diện** (`u.cho === v.cho`): đòn đánh thẳng vào con đứng đối diện được +6% sát thương, giúp màn Xếp chỗ trước trận thành bài toán bắt cặp khắc hệ theo từng cột!

### Điểm cần Claude chốt
1. Chọn **Phương án A** (mỗi ô 1 thưởng nhỏ cố định, dễ hiểu theo nhãn vai trò) hay **Phương án B** (thưởng theo cột đối mặt, đọc đội hình địch trước trận), hay kết hợp nhẹ?
2. Ảnh hưởng của 3 chỗ đứng cần giữ ở mức nhỏ (~5–8%) để không phá cân bằng `cansuc` (mọi con 46–54%) và bản lưu cũ không bị gãy đội hình.

---

## 3. Ải đòi đổi đội để bắt thú có ích

### Vấn đề hiện tại
Người chơi dễ dùng 1 đội 3 con mạnh nhất đi xuyên từ đầu đến cuối (chỉ bắt thú mới để lấy điểm Sưu tập / Duyên). Cần những ải khiến việc có sẵn **nhiều vai trò và nhiều hệ trong kho** trở thành lợi thế thật sự, mà vẫn không ép người chơi phải cày lại từ cấp 1.

### Đề xuất luật
1. **Điều kiện / gợi ý đổi đội theo ải đặc biệt (Đảo Đêm & Cây Đa)**:
   - Một số ải Đảo Đêm / cành Cây Đa có **luật sân rõ ràng** khắc chế kiểu đội một màu:
     - *Sân Khó Hút*: Quái đánh lan rất mạnh -> đòi **Chăm Đàn** hoặc **Lá Chắn** tạo khiên cả đội.
     - *Giáp Dày / Trống Rỗng*: Quái giảm mạnh sát thương vật lý (hoặc phép) -> đòi mang con Công/Phép tương ứng hoặc con có Nứt giáp / Bỏng.
     - *Mắt Bão*: Quái có 2 hệ khắc chặt đội chủ lực -> soi địch rồi đổi 1–2 con khắc hệ từ kho vào.
   - **Ấn phụ khuyến khích đổi đội** (tùy chọn cho ải Đêm, không chặn qua ải): thay vì chỉ có "không ai gục / thắng nhanh", một số ải đêm có ấn thưởng khi mang ít nhất 1 con thuộc hệ/vai trò nhất định (vd. 1 Lá Chắn hoặc 2 hệ khác nhau).
2. **Thử thách nhiều lượt / 2 hiệp (chế độ nâng cao sau khi phá đảo)**:
   - Một mốc đặc biệt (ví dụ mỗi 10 cành Cây Đa hoặc ải Đêm đặc biệt) gồm **2 hiệp liên tiếp dùng 2 đội khác nhau (6 con không trùng)**, hoặc sau mỗi trận 3 con vừa ra sân "nghỉ lấy sức" 1 cành nên người chơi xoay vòng 6–9 con trong kho.
3. **Chống mệt khi nuôi nhiều con**:
   - Đã có sẵn chia 50% kinh nghiệm cho thú ở nhà (`bench` trong `settle`), có thể kèm thêm **Mức sàn cấp ở nhà** (ví dụ thú mới bắt / thú ở nhà không tụt quá xa cấp đội chính, hoặc tăng chia EXP ở nhà lên 65–70%) để người chơi đổi thú từ kho vào đánh được ngay mà không phải cày lại vất vả.

### Điểm cần Claude chốt
1. Ưu tiên áp dụng trước ở **Đảo Đêm** (luật ải rõ + ấn phụ) hay làm **chế độ 2 đội / xoay vòng** ở Cây Đa?
2. Có nên tăng tỷ lệ chia kinh nghiệm cho thú ở nhà (hiện là 50%) để người chơi sẵn sàng thử đổi đội ngay khi cần không?

---

## Ràng buộc khi triển khai (sau khi được duyệt)
- Không đổi định dạng bản lưu cũ (`k: 6` vẫn đọc mượt; trường mới nếu có đều có mặc định sạch trong `cleanSave`).
- Giữ tỷ lệ thắng 54 dạng trong `cansuc` ở khung **46–54%**, giữ `campaign` phá đảo mượt, chạy đủ `npm run thu` đạt hết trước khi đẩy lên `main`.
