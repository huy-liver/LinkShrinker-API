# URL Shortener API

Dịch vụ tạo link rút gọn (URL Shortener API) sử dụng Node.js, Express và JSON File System Database (Không sử dụng MongoDB/SQL theo yêu cầu).

## 1. Yêu cầu hệ thống
- Node.js bản v14 trở lên

## 2. Cài đặt

Mở Terminal trong thư mục dự án và chạy:
```bash
npm install
```

## 3. Chạy Ứng dụng

Chạy ở chế độ Development (Nodemon tự động reload):
```bash
npm run dev
```

Chạy Production form:
```bash
npm start
```
> Server sẽ tự động chạy ở cổng tham chiếu `http://localhost:3000`.

## 4. Các Endpoints Chính
API Document (giả định dùng Postman truy cập với prefix url: `http://localhost:3000`):

### 4.1. Authentication
* **Đăng ký**: `POST /api/auth/register` (body: `email`, `password`)
* **Đăng nhập**: `POST /api/auth/login` (body: `email`, `password` -> trả token JWT)

### 4.2. URL Service
* **Rút Gọn URL**: `POST /api/shorten`
    - Body: `{ "originalUrl": "https://google.com" }`
    - Trả về: `{ "shortUrl": "http://localhost:3000/abcdef", ... }`
    - *(Giới hạn: 100 req/IP/phút)*. *(Auth: Không bắt buộc)*
* **Xem Thống Kê**: `GET /api/urls/:shortCode/stats`
    - Lấy thông tin số lần click và thời gian tạo.
* **Danh sách URL của user**: `GET /api/urls`
    - Trả về danh sách quản lý các shortLink đã tạo của User đăng nhập. *(Auth: Bắt buộc)*
* **Xóa URL**: `DELETE /api/urls/:shortCode`
    - Cho phép user xóa link nếu họ là người đã tạo nó. *(Auth: Bắt buộc)*

### 4.3. Redirect Logic
* **Chuyển hướng Mặc định**: `GET /:shortCode`
    - Khi trình duyệt truy cập url ngắn này, API sẽ tìm link gốc (original) và điều hướng về trang đó bằng mã trạng thái 301, đồng thời tăng biến đếm (`clicks` + 1).

## 5. Dữ liệu lưu trữ

Data trong dự án được tổ chức và ghi tự động hoàn toàn sử dụng module `fs` gốc ở thư mục `data/db.json` với dạng Array Json. Cụ thể có 2 bảng ảo:
- `users`: Quản lí các account được đăng ký.
- `urls`: Lưu trữ bản nguyên cấu trúc link gốc, link viết tắt, owner, clicks và metadata của chúng.
