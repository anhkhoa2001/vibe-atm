# Khoa's Blog - Angular Frontend & Docker Deployment

Trang blog cá nhân được xây dựng bằng **Angular 17+** kết hợp với **SCSS** (Giao diện Premium, Glassmorphism) và được containerize (đóng gói) hoàn chỉnh bằng **Docker Multi-stage Build** + **NGINX**.

Tài liệu này hướng dẫn chi tiết các bước để tải source code, cài đặt, chạy ở môi trường phát triển (Local) và cách Deploy (triển khai) lên bất kỳ máy chủ nào.

---

## 🚀 1. Chạy ứng dụng ở môi trường Phát triển (Local Development)

Nếu bạn là lập trình viên muốn tải code về để chỉnh sửa và phát triển thêm tính năng, hãy làm theo các bước sau:

### Yêu cầu hệ thống:
- **Node.js**: Phiên bản 18 LTS hoặc 20 LTS trở lên.
- **npm**: Thường cài kèm cùng Node.js (phiên bản 9.x hoặc 10.x trở lên).

### Các bước cài đặt:
1. **Clone mã nguồn (nếu có Git)** hoặc giải nén thư mục source code dự án vào máy tính.
2. Mở Terminal (Command Prompt / PowerShell / bash) tại thư mục gốc của dự án (thư mục chứa file `package.json`).
3. Chạy lệnh cài đặt các gói phụ thuộc (dependencies):
   ```bash
   npm install
   ```
4. Khởi động server phát triển của Angular:
   ```bash
   npx ng serve
   ```
5. Mở trình duyệt và truy cập: **`http://localhost:4200`**
   - *Lưu ý: Ứng dụng sẽ tự động tải lại (hot-reload) mỗi khi bạn thay đổi và lưu bất kỳ file mã nguồn nào.*

---

## 🐳 2. Triển khai (Deploy) bằng Docker (Dành cho Máy chủ / Production)

Phương pháp này đảm bảo ứng dụng chạy mượt mà, độc lập và bảo mật trên bất kỳ máy chủ nào (Linux/Windows/macOS) mà **KHÔNG CẦN** cài đặt Node.js hay Angular CLI trên server.

### Yêu cầu hệ thống trên Máy chủ (Server):
- Đã cài đặt **Docker** (Docker Engine).
- Đã cài đặt **Docker Compose** (thường được tích hợp sẵn trong Docker Desktop hoặc các bản cài mới của Docker V2).

### Kiến trúc Docker của Project:
Dự án sử dụng **Multi-stage Build**:
- **Stage 1 (Node)**: Tải code, chạy `npm ci` và build ra các file tĩnh HTML/JS/CSS (đã được minify tối ưu).
- **Stage 2 (NGINX)**: Lấy các file đã build ở Stage 1 đưa vào web server NGINX Alpine siêu nhẹ để serve. Kèm theo cấu hình chống lỗi 404 cho Angular SPA (Single Page Application).

### Các bước Deploy:

1. **Đưa mã nguồn lên Máy chủ (Server)**:
   - Bạn có thể dùng `git clone` hoặc copy (qua FTP, SCP) toàn bộ thư mục dự án lên server. Đảm bảo thư mục có chứa file `Dockerfile`, `docker-compose.yml` và `nginx.conf`.

2. **Mở terminal/SSH** và di chuyển vào thư mục dự án trên server:
   ```bash
   cd /duong/dan/toi/thu/muc/blog-fe
   ```

3. **Chạy lệnh Build và Start Container**:
   Thực thi lệnh sau:
   ```bash
   docker compose up -d --build
   ```
   *Giải thích tham số:*
   - `up`: Lệnh khởi tạo và chạy service.
   - `-d`: (Detached mode) Chạy ngầm trong background để bạn có thể tắt terminal mà web vẫn sống.
   - `--build`: Ép Docker phải build lại hình ảnh (image) từ source code mới nhất trước khi chạy.

4. **Kiểm tra ứng dụng**:
   - Container sẽ khởi chạy và map cổng `80` của NGINX trong container ra cổng `8080` trên máy chủ của bạn.
   - Mở trình duyệt truy cập: **`http://<IP-May-Chu>:8080`** (Ví dụ: `http://localhost:8080` nếu bạn chạy thử trên máy cá nhân).

### Một số lệnh Docker hữu ích để quản trị:

- **Xem trang thái container có đang chạy không:**
  ```bash
  docker ps
  ```
- **Xem log (nếu có lỗi NGINX):**
  ```bash
  docker compose logs -f
  ```
- **Dừng ứng dụng (Không xóa data container):**
  ```bash
  docker compose stop
  ```
- **Xóa hẳn container và ngừng ứng dụng:**
  ```bash
  docker compose down
  ```

---

## ⚙️ 3. Cấu trúc thư mục (Dành cho việc bảo trì)

- `src/app/core/`: Chứa Header, Footer (Layout chính).
- `src/app/features/`: Các trang chức năng gồm `blog-list` (trang chủ/danh sách), `blog-detail` (đọc bài) và `blog-create` (viết bài hỗ trợ Rich Text Editor).
- `src/app/shared/`: Service chứa mock data và model `BlogPost`.
- `src/styles/`: Biến và mixins SCSS toàn cục để định hình giao diện.
- `nginx.conf`: File cấu hình routing dự phòng cho NGINX. Đảm bảo load trực tiếp link `/xxx` không bị lỗi 404 ở môi trường Docker.

*Mọi thắc mắc về code và hệ thống vui lòng liên hệ nhà phát triển (Khoa).*
