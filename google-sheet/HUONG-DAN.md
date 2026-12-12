# Hướng dẫn đưa app "Luyện nói tiếng Nhật" lên mạng

App gồm các file: `index.html`, `manifest.webmanifest`, `icon.svg`, `icon-192.png`, `icon-512.png`.
File `apps-script.gs` **không** đưa lên web, chỉ dùng ở Bước 1.

## Bước 1: Tạo Google Sheet nhận danh sách học viên (khoảng 5 phút)

1. Đăng nhập Gmail của chị, mở https://sheets.new để tạo một Google Sheet mới, đặt tên ví dụ "Học viên Kaiwa".
2. Trên thanh menu chọn **Tiện ích mở rộng → Apps Script**.
3. Xoá hết đoạn code có sẵn, dán toàn bộ nội dung file `apps-script.gs` vào, rồi bấm biểu tượng **Lưu** (hình đĩa mềm).
4. Ở ô chọn hàm phía trên, chọn `setup` rồi bấm **Chạy**. Google sẽ hỏi quyền: chọn tài khoản của chị → **Nâng cao** → **Đi tới dự án (không an toàn)** → **Cho phép**. (Đây là script của chính chị nên an toàn. Google chỉ cảnh báo vì script chưa được Google duyệt.)
5. Bấm **Triển khai → Tùy chọn triển khai mới**. Bấm bánh răng, chọn **Ứng dụng web**, rồi điền:
   - Thực thi dưới dạng: **Tôi**
   - Người có quyền truy cập: **Bất kỳ ai**
6. Bấm **Triển khai** rồi copy **URL ứng dụng web** (có dạng `https://script.google.com/macros/s/.../exec`) và gửi link đó cho em.

Em sẽ dán link vào dòng `const SHEET_URL="";` trong `index.html`. Từ đó mỗi học viên đăng ký sẽ hiện thành một dòng trong trang tính **HocVien**, gồm ngày đăng ký, họ tên, email, Zalo, số câu đã qua, điểm trung bình và lần học gần nhất. Dòng này được cập nhật mỗi khi học viên luyện thêm.

**Khi sửa code Apps Script:** dán code mới, bấm Lưu, rồi vào **Triển khai → Quản lý các bản triển khai → biểu tượng bút chì → Phiên bản: Phiên bản mới → Triển khai**. Nếu không làm bước này, link cũ vẫn chạy code cũ. Kiểm tra bằng cách mở link `.../exec?test=1`: nếu hiện chữ THANH CONG nghĩa là đã ghi được một dòng thử vào tab HocVien.

## Bước 2: Đưa app lên mạng

Em sẽ làm bước này theo cách chị chọn (GitHub Pages hoặc Netlify). Sau đó chị chỉ cần gửi link cho học viên.

## Học viên dùng thế nào

- Mở link bằng **Chrome** (Android, máy tính) hoặc **Safari** (iPhone) để dùng được micro. Lần đầu bấm "Nói", trình duyệt sẽ hỏi quyền micro, học viên chọn **Cho phép**.
- Muốn dùng như một app trên điện thoại: trên iPhone bấm **Chia sẻ → Thêm vào MH chính**, trên Android bấm **⋮ → Thêm vào màn hình chính**.
- Không có tài khoản nào cần tạo, chỉ cần nhập email và Zalo lúc bắt đầu.
