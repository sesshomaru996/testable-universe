# Hàng chờ riêng trên N100

Chạy các lệnh trong thư mục `intake/` trên N100 có Docker Compose và BuildKit. Không cần mở cổng trên máy.

1. Trong Cloudflare Turnstile, tạo tiện ích loại Managed cho **tên miền đặt biểu mẫu**. Đưa khoá công khai (site key) vào biểu mẫu. Giữ khoá bí mật cho máy chủ.
2. Tạo Cloudflare Tunnel, chọn Docker và lưu mã đường hầm. Thêm tên miền công khai `api.<domain>` trỏ tới `http://intake:8080`.
3. Chạy `umask 077; cp .env.example .env` một lần. Sửa bản riêng vừa tạo. Điền `ALLOWED_ORIGIN` đúng địa chỉ gốc của biểu mẫu (ví dụ `https://<domain>`, không có dấu / cuối), `TURNSTILE_SECRET` và `TUNNEL_TOKEN`. Phải điền **CLOUDFLARED_TAG** bằng số phiên bản cụ thể đã kiểm tra trên ảnh Docker chính thức cloudflare/cloudflared, không dùng latest.
4. Nếu dùng AI, điền `SCREEN_URL`, `SCREEN_MODEL`, `SCREEN_KEY` sau khi kiểm tra theo [SCREENING](../docs/SCREENING.md). Bài sẽ được gửi đến địa chỉ này. Để trống nếu tự đọc hết. Với bản dịch, chỉ ghi giá trị băm vào `KEEPER_TOKENS`: `vi:sha256hex,...` (SHA-256 của từng mã bí mật ngẫu nhiên, không kèm ký tự xuống dòng). Không đưa bí mật vào kho mã.
5. Chạy `docker compose up -d --build`. Mở `https://api.<domain>/v1/health`. Hàng chờ mới sẽ báo `{"open":true,"waiting":0,"subscribe":false}`. Thiếu khoá bí mật Turnstile thì biểu mẫu đóng.

**Máy đã có sẵn đường hầm?** Bỏ qua bước 2 và `TUNNEL_TOKEN`. Thêm tên miền công khai `api.<domain>` vào đường hầm đó, trỏ tới `http://localhost:8787`. Nếu chưa có thì khởi động bằng `docker compose --profile tunnel up -d --build`.

**Gửi email khi có bài chờ.** Điền `SMTP_USER` và `SMTP_PASSWORD` (với Gmail là mật khẩu ứng dụng), và `NOTIFY_TO` nếu muốn gửi tới hộp thư khác. `SMTP_HOST` và `SMTP_PORT` mặc định là Gmail qua TLS. `NOTIFY_COMMAND` là lệnh ghi trong thư, có `{action}` và `{id}`. Thư không chứa chữ nào của người gửi.

**Sửa `.env` sau này:** `bash set-env.sh` hỏi các giá trị gửi thư và trang quản lý (hoặc ghi tên: `bash set-env.sh MAIL_PASSWORD`), ẩn khoá khi gõ rồi khởi động lại dịch vụ.

## Nhận bài qua email

Tạo tài khoản Resend. Thêm các bản ghi DNS mà Resend yêu cầu vào Cloudflare để xác minh tên miền gửi thư. Trong `.env`, đặt `MAIL_FROM` là địa chỉ thuộc tên miền đó, `MAIL_PASSWORD` là khoá API của Resend. Giữ mặc định `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER` để gửi qua TLS. Đặt `API_URL=https://api.<domain>` để người đọc có thể huỷ đăng ký bằng một lần bấm. Chạy lại `docker compose up -d --build` rồi kiểm tra health có `"subscribe":true`. Thư báo cho chủ dự án vẫn dùng `SMTP_*`.

Sau khi đăng bài lên trang web, mở **Người đăng ký** (`/subscribers`) trong trang duyệt riêng. Kiểm tra cả hai ngôn ngữ rồi chọn **Gửi thư** để gửi mỗi người đã xác nhận một thư. Chọn **Bỏ qua, không gửi** để đánh dấu đã xử lý, chẳng hạn với các bài cũ lần đầu mở trang. Gói miễn phí của Resend cho gửi 100 thư mỗi ngày, tính cả thư xác nhận. Nếu hết lượt, thư chưa gửi vẫn nằm trong hàng chờ. Khi có lượt mới, bấm **Gửi tiếp**.

## Duyệt bài

Thay ID bằng mã riêng lấy từ danh sách. Đọc bản gốc, đừng chỉ đọc nhận xét của AI. Không chạy lệnh trong bài. Chỉ duyệt sau khi đọc.

~~~
docker compose exec intake python intake/admin.py list
docker compose exec intake python intake/admin.py show ID
docker compose exec intake python intake/admin.py approve ID
docker compose exec -T intake python intake/admin.py export ID > "$HOME/ID.json"
~~~

Thay vì duyệt, có thể dùng cùng phần đầu lệnh với `ask ID "câu hỏi"` (tác giả trả lời một lần) hoặc `decline ID "lý do"`. Không ghi tên vào lời nhắn. Chép riêng tệp JSON đã duyệt về máy mình, tạo bản nháp, kiểm tra và duyệt thay đổi trong kho mã như thường lệ. Khi bài đã công khai mới chạy `docker compose exec intake python intake/admin.py published ID`. Lệnh chỉ ghi nhận trạng thái, không đăng bài.

### Kết quả chạy lại

Sao lưu trước khi cập nhật. Khi khởi động, máy chủ tự thay chỉ mục cũ và giữ các bài đã nhận. `POST /v1/results` nhận `{hypothesis, result, human, website}` (mã giả thuyết, đối tượng JSON, mã Turnstile, ô bẫy để trống). Dùng chung giới hạn theo giờ nhưng hàng chờ riêng, đóng khi quá tám kết quả chờ duyệt. Mỗi tên chỉ được gửi một kết quả cho mỗi cặp giả thuyết/phép thử đến khi bị từ chối hoặc đã công khai. Không qua AI, không có lượt trả lời.

Dùng các lệnh trên. Xem `show` để so với các lần chạy hiện hành, tự kiểm tra tính độc lập, phần AI hỗ trợ và phép kiểm chuẩn. Không giấu kết quả chỉ vì số khác nhau. Từ chối kèm lý do hoặc duyệt rồi xuất tệp. Trên máy mình, ở thư mục gốc, chạy `python tools/import_result.py ID.json` một lần rồi `python tools/check.py --base HEAD`. Công cụ kiểm tra lại và dùng hàm ghi của run.py, không ghi đè. Xem thay đổi trước khi công khai, sau đó đánh dấu `published ID`. Dựng lại intake khi đăng ký hoặc kết quả trong kho thay đổi.

## Trang duyệt riêng (không bắt buộc)

1. Trong Cloudflare Access, tạo ứng dụng Self-hosted cho `admin.<domain>`, chỉ đặt một quy tắc Allow cho đúng một địa chỉ email. Sau đó thêm tên miền công khai `admin.<domain>` vào đường hầm, trỏ tới `http://localhost:8790` (hoặc `http://admin:8081` nếu dùng đường hầm của Compose).
2. Trong `.env`, đặt `ADMIN_URL=https://admin.<domain>`, `ACCESS_TEAM=https://<team>.cloudflareaccess.com` (cả hai không có dấu / cuối), `ACCESS_AUD` là mã AUD của ứng dụng và `ADMIN_EMAIL` là email trên. Thiếu một giá trị thì ngay cả truy cập nội bộ cũng nhận 403. Cập nhật như bên dưới. Thư báo sẽ kèm đường dẫn tới bài.
3. Chỉ vùng admin lưu ghi chú riêng, ý tưởng và nhật ký thao tác trên web. Câu hỏi và lý do từ chối **không phải** ghi chú riêng. Khi khởi động và mỗi đêm, hệ thống tạo bản sao SQLite trong ngày của cả hai cơ sở dữ liệu ở `/admin/backups/`, xoá bản quá 14 ngày. Giữ thêm bản sao ngoài máy.

Để khôi phục, sao lưu cả hai vùng như bên dưới và giữ cả hai dịch vụ ở trạng thái dừng. Thay YYYY-MM-DD bằng cùng một ngày có đủ hai bản sao. Lệnh sau ghi đè cả hai cơ sở dữ liệu. Khởi động lại rồi kiểm tra hàng chờ và ghi chú.

~~~
docker compose run --rm --no-deps admin sh -ec 'cd /admin/backups; test -s queue-YYYY-MM-DD.sqlite3 && test -s admin-YYYY-MM-DD.sqlite3 || exit 1; cp queue-YYYY-MM-DD.sqlite3 /data/queue.sqlite3; cp admin-YYYY-MM-DD.sqlite3 /admin/admin.sqlite3'
docker compose start intake admin
~~~

## Bảo trì

Dừng nhận bài khi sao lưu toàn bộ vùng dữ liệu. Giữ kín bản sao và xoá các bản quá hạn.

~~~
umask 077
docker compose stop intake admin
docker compose cp intake:/data "$HOME/queue-$(date +%Y%m%d-%H%M%S)"
docker compose cp admin:/admin "$HOME/admin-$(date +%Y%m%d-%H%M%S)"
docker compose start intake admin
~~~

Để cập nhật, sao lưu trước, lấy bản mã đã kiểm tra và chọn lại phiên bản đường hầm. Chạy `docker compose pull cloudflared`, `docker compose build --pull intake` rồi `docker compose up -d`. Kiểm tra lại sức khoẻ dịch vụ. Để tắt, chạy `docker compose down` **không thêm -v** để giữ hàng chờ.
