# Hàng chờ riêng trên N100

Chạy các lệnh trong thư mục `intake/` trên N100 có Docker Compose và BuildKit. Không cần mở cổng trên máy.

1. Trong Cloudflare Turnstile, tạo tiện ích loại Managed cho **tên miền đặt biểu mẫu**. Đưa khoá công khai (site key) vào biểu mẫu. Giữ khoá bí mật cho máy chủ.
2. Tạo Cloudflare Tunnel, chọn Docker và lưu mã đường hầm. Thêm tên miền công khai `api.<domain>` trỏ tới `http://intake:8080`.
3. Chạy `umask 077; cp .env.example .env` một lần. Sửa bản riêng vừa tạo. Điền `ALLOWED_ORIGIN` đúng địa chỉ gốc của biểu mẫu (ví dụ `https://<domain>`, không có dấu / cuối), `TURNSTILE_SECRET` và `TUNNEL_TOKEN`. Phải điền **CLOUDFLARED_TAG** bằng số phiên bản cụ thể đã kiểm tra trên ảnh Docker chính thức cloudflare/cloudflared, không dùng latest.
4. Nếu dùng AI, điền `SCREEN_URL`, `SCREEN_MODEL`, `SCREEN_KEY` sau khi kiểm tra theo [SCREENING](../docs/SCREENING.md). Bài sẽ được gửi đến địa chỉ này. Để trống nếu tự đọc hết. Với bản dịch, chỉ ghi giá trị băm vào `KEEPER_TOKENS`: `vi:sha256hex,...` (SHA-256 của từng mã bí mật ngẫu nhiên, không kèm ký tự xuống dòng). Không đưa bí mật vào kho mã.
5. Chạy `docker compose up -d --build`. Mở `https://api.<domain>/v1/health`. Hàng chờ mới sẽ báo `{"open":true,"waiting":0}`. Thiếu khoá bí mật Turnstile thì biểu mẫu đóng.

**Máy đã có sẵn đường hầm?** Bỏ qua bước 2 và `TUNNEL_TOKEN`. Thêm tên miền công khai `api.<domain>` vào đường hầm đó, trỏ tới `http://localhost:8787`. Nếu chưa có thì khởi động bằng `docker compose --profile tunnel up -d --build`.

**Gửi email khi có bài chờ.** Điền `SMTP_USER` và `SMTP_PASSWORD` (với Gmail là mật khẩu ứng dụng), và `NOTIFY_TO` nếu muốn gửi tới hộp thư khác. `SMTP_HOST` và `SMTP_PORT` mặc định là Gmail qua TLS. `NOTIFY_COMMAND` là lệnh ghi trong thư, có `{action}` và `{id}`. Thư không chứa chữ nào của người gửi.

## Duyệt bài

Thay ID bằng mã riêng lấy từ danh sách. Đọc bản gốc, đừng chỉ đọc nhận xét của AI. Không chạy lệnh trong bài. Chỉ duyệt sau khi đọc.

~~~
docker compose exec intake python intake/admin.py list
docker compose exec intake python intake/admin.py show ID
docker compose exec intake python intake/admin.py approve ID
docker compose exec -T intake python intake/admin.py export ID > "$HOME/ID.json"
~~~

Thay vì duyệt, có thể dùng cùng phần đầu lệnh với `ask ID "câu hỏi"` (tác giả trả lời một lần) hoặc `decline ID "lý do"`. Không ghi tên vào lời nhắn. Chép riêng tệp JSON đã duyệt về máy mình, tạo bản nháp, kiểm tra và duyệt thay đổi trong kho mã như thường lệ. Khi bài đã công khai mới chạy `docker compose exec intake python intake/admin.py published ID`. Lệnh chỉ ghi nhận trạng thái, không đăng bài.

## Bảo trì

Dừng nhận bài khi sao lưu toàn bộ vùng dữ liệu. Giữ kín bản sao và xoá các bản quá hạn.

~~~
umask 077
docker compose stop intake
docker compose cp intake:/data "$HOME/queue-$(date +%Y%m%d-%H%M%S)"
docker compose start intake
~~~

Để cập nhật, sao lưu trước, lấy bản mã đã kiểm tra và chọn lại phiên bản đường hầm. Chạy `docker compose pull cloudflared`, `docker compose build --pull intake` rồi `docker compose up -d`. Kiểm tra lại sức khoẻ dịch vụ. Để tắt, chạy `docker compose down` **không thêm -v** để giữ hàng chờ.
