# Đợt nặn 3: 39 dáng còn lại (đọc BRIEF.md, rồi NAN.md, rồi trang này)

- Mỗi người một việc, chỉ tạo hoặc sửa file của mình: `models/<file của bạn>.mjs`, `luoi/<khoá của bạn>.js`, `src/nghi_<id>.js` của bạn, ảnh `shots/<khoá>_*.png`. Không đụng `src/` khác, `tools/`, `test/`, `ghep/`, `/mnt/project-files`.
- File tạm để riêng trong `/tmp/n3_<id>/`. Không xoá gì ngoài thư mục đó.
- KHÔNG chạy, KHÔNG import `models/{cualo,mang,nghe,coc,heo,nieu}.mjs`: chạy là đè mất lưới mịn đang dùng. Chỉ đọc. Cần hàm trong đó thì chép vào file mình.
- Không cài gì, không mở trình duyệt. Mỗi lệnh dưới khoảng một phút; máy có 4 nhân dùng chung cho 15 người, nên chỉ nặn khoá đang sửa, không chạy ba dáng cùng lúc.
- Mẫu mới và sát nhất để noi theo: `models/cualo_tien.mjs`, `models/thung.mjs`, `models/ngheo.mjs`, `models/mocau.mjs`, cùng `src/nghi_thung.js`, `src/nghi_ngheo.js`.
- `sang` (độ tự sáng) dưới .3, chỉ cho lửa, đèn, mắt sét.
- Dáng nhánh 2 rộng nhất cũng chỉ khoảng 1.7 bề ngang cả tay cả đồ cầm: các ô đứng cách nhau gần 2, rộng hơn là chạm con bên cạnh. Tóm gọn đồ hai bên (câu đối, sào, dây đèn) cho ôm sát thân.
- Hàm `ong()` trong `tools/nan_san.mjs` lật mặt, đừng dùng lại; dùng bộ nặn thú của BRIEF.md.
- Kiểm trước khi báo xong: đủ khoá, 8 tới 12 nghìn tam giác, dưới 280 KB; `node tools/xem.cjs` ở góc 30 độ cao, sáu hướng quay, không lỗ, không mảnh bay; tư thế đánh và tư thế gục ở cuối BRIEF.md không làm rời khớp; tự xem ảnh bằng mắt cạnh `shots/ref_<id>.png`.
- Báo cáo như NAN.md, dưới 150 chữ.
