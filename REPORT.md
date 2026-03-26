# BÁO CÁO NHANH - ASM URL SHORTENER
**Tên Bài**: Xây dựng dịch vụ Rút gọn URL (URL Shortener API)
**Hạn Nộp**: (Sinh viên hãy tự bổ sung ngày)

## 1. Giới thiệu chức năng nổi bật và endpoints:
Dự án đã triển khai đầy đủ các tính năng thông qua cấu trúc RESTful.
- **`POST /api/shorten`**: Thực hiện regex check tính hợp lệ, tiếp đó cấp link ngắn.
- **`GET /:shortCode`**: Redirect về url gốc sử dụng `res.redirect(301, url)`. Cùng lúc tăng biến đếm view của url này ở DB lên +1.
- **`GET /api/urls/:shortCode/stats`**: Trả về thống kê như link ban đầu, ngày giờ tạo, lượt click.
- **Authentication Routes (`POST /api/auth/register` & `/login`)**: Sinh viên tự thiết lập JWT+Bcrypt để bảo mật endpoints nâng cao (xóa & xem danh sách của ai người ấy nhận).

## 2. Cách Generate Short Code
Sinh viên đã tự code module tiện ích `generateShortCode.js` tận dụng cấu trúc loop lấy String pattern ngẫu nhiên (sử dụng base Characters alphaNumber kết hợp hàm `Math.random()`), độ dài linh hoạt khoảng 6 chữ cái/số. Trước khi ghi DB `urlService` sẽ vòng While check ID xem có bị lặp/trùng không, nếu bị lấy cái mới, cứ vậy khi unique mới tạo và cấp phát cho Client (Đảm bảo 100% Unique Unique Constraint).

## 3. Xử lý Redirect
- Sử dụng mô hình Tách File: `redirectRoute.js` để bắt parameter wildcard Root (`/:shortCode`). Không bị dính líu với các url Endpoint tĩnh như (`/api/...`).
- Sau khi lookup Service thành công từ db memory, ta gọi `res.redirect(301, result.originalUrl)`.
- Các biến đếm click sẽ được handle increment (+1) ngay trong query fetch của repository thay vì query fetch lên bộ nhớ mới udpate để tránh Race Conditions đơn giản. 

## 4. Giải pháp Cơ Sở Dữ Liệu Lưu File (Without MongoDB)
Bởi vì yêu cầu loại bỏ hoàn toàn MongoDB, module `db.js` đã kết hợp Promise Native FileSystem của Node (`fs.promises`). Bất cứ thao tác Thêm/Sửa/Xóa của mọi chức năng, bộ Repository sẽ deserialize db.json => memory => tiến hành thuật toán List Manipulation (push, filter, findIndex) => và lưu ngợc Serialize đè data xuống ổ đĩa, biến file DB.json này trở thành cấu trúc Tree Base tĩnh cục bộ an toàn.

## 5. Khó khăn gặp phải
- Việc giả lập Repository Database trên List Object JSON Local dẫn đến không có hỗ trợ sẵn các Primary ID Generator như Object ID (Mongoose Mongo), hay UUID (tăng chi phí cài package). Cho nên sinh viên đã dùng thời gian kết dính vs Random (`Date.now() + Math.random()`) để tự xử lý Primary key cho User và Url object.

## 6. Hướng dẫn chạy
Xem chi tiết file **README.md** của Repository để chạy `npm install` && `npm run dev` thông qua local port: 3000.
