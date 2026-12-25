# Core Station - Website bán thiết bị, linh kiện máy tính

Bài tập lớn môn Công nghệ web. Sinh viên: Trương Công Minh, lớp T02-25.

- `backend`: Spring Boot 3.5, Java 21, PostgreSQL 16
- `frontend`: Next.js 16, React 19, TypeScript
- `kiem-thu`: kiểm thử API

## Cần cài trước

Java 21, Maven, Node.js từ bản 20.9, Docker Desktop.

## Chạy website

1. Bật Docker Desktop rồi mở PostgreSQL:

       docker compose up -d

2. Chạy backend. Lần đầu Maven tải thư viện nên hơi lâu, bảng và dữ liệu mẫu được tạo tự động:

       cd backend
       mvn spring-boot:run

3. Mở cửa sổ lệnh thứ hai, chạy frontend:

       cd frontend
       npm install
       npm run build
       npm start

4. Vào http://localhost:3000

Nếu máy có nhiều bản Java, kiểm tra `mvn -v` phải hiện Java 21. Trên macOS có thể đặt:

    export JAVA_HOME=$(/usr/libexec/java_home -v 21)

## Tài khoản dùng thử (mật khẩu 123456)

| Vai trò | Email |
|---|---|
| Quản trị viên | admin@corestation.example |
| Khách hàng | anh@khach.example, linh@khach.example, dung@khach.example |

## Kiểm thử

    cd backend && mvn test                 # unit test, không cần database
    node --test kiem-thu/api.test.mjs      # cần backend đang chạy

## Nạp lại dữ liệu ban đầu

Tắt backend, chạy `docker compose down -v` (xoá hết dữ liệu cũ), `docker compose up -d` rồi mở lại backend.

## Khi đưa lên server thật

Đặt các biến môi trường `JWT_SECRET` (chuỗi dài, tự nghĩ), `COOKIE_SECURE=true`, `DB_URL`, `DB_USER`, `DB_PASSWORD`, và đổi mật khẩu các tài khoản mẫu.

Nguồn ảnh sản phẩm: xem [ANH.md](ANH.md).
