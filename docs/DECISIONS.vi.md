# Các quyết định

Tệp này đứng trên mọi tài liệu khác khi có chỗ khác nhau. Mỗi quyết định mới thêm một dòng, có ngày. Chỉ chủ dự án quyết.

## Đã chốt (27/12/2026)

| Việc | Quyết định |
| --- | --- |
| Tên | Testable Universe, tên Việt là Giả thuyết vũ trụ bằng mô hình |
| Kế hoạch | Đồng ý toàn bộ, mục 1 tới 13 trong PLAN.vi.md |
| Điều kiện sai | Mỗi giả thuyết ghi trước con số nào sẽ chứng tỏ nó sai |
| Vote | Chỉ xếp thứ tự việc, không đổi kết luận |
| Liên kết | Giả thuyết dẫn lời, phát triển hay sửa sai nhau thì nối với nhau trong hệ thống |
| Duyệt bài | Gửi vào hàng chờ, AI sàng lọc lỗi và gian lận, quản trị viên xem và duyệt, rồi mới công khai |
| Ngôn ngữ | Tiếng Anh là chính. Cộng đồng đóng góp ngôn ngữ khác qua API hoặc GitHub, theo cùng một bộ quy tắc |
| Bài của chủ dự án | AI viết cả tiếng Việt và tiếng Anh |
| Người mới | Có trang danh mục để biết bắt đầu từ đâu và xem được giả thuyết nào |
| Chi phí | Dùng các gói miễn phí. Tên miền mua theo tên đã chốt. AI sàng lọc dùng API endpoint có sẵn của chủ dự án |
| Nơi đặt trang | GitHub Pages với tên miền riêng |
| Cách làm | Làm trên máy local trước, rồi mới đẩy lên GitHub hoặc máy chủ |
| Kho mã | Công khai trên GitHub từ 27/12/2026, sớm hơn thứ tự giai đoạn trong CLAUDE.md |
| Giấy phép | Mã MIT, chữ và hình CC BY 4.0, kết quả tự chạy CC0, số liệu giữ giấy phép gốc |
| Tên hiển thị | @sesshomaru996. Tệp kết quả đã ghi trước đó giữ nguyên tên cũ |
| Giai đoạn 1 | 27/12/2026: chủ dự án coi là đạt. Việc người khác chạy lại phép thử để sau, chưa có kết quả nào của người ngoài trong kho. Cho sang giai đoạn 2 |
| Tên miền | 27/12/2026: chủ dự án sẽ tự mua testableuniverse.com. Lúc ghi chưa mua |
| N100 ra internet | 27/12/2026: dùng Cloudflare Tunnel |
| Trang giả thuyết | 27/12/2026: luôn chi tiết như một bài phân tích, vừa cho người muốn kiểm chứng vừa cung cấp kiến thức cho người đọc. Kết quả chạy khác nhau thì sửa và bổ sung trang. Khi viết phải xét các giả thuyết đã có. Cách làm ở docs/PAGES.md |
| Đợt 2 và 3 | 27/12/2026: cho làm toàn bộ. Phần nào chưa làm được thì báo lại |
| Dòng "chưa ai kiểm" | 30/12/2026: không hiện trên bài viết và giả thuyết, cả hai ngôn ngữ, dù chưa có ai đối chiếu. Đây là ngoại lệ với mục F4 của RULES.md. `checked_by` vẫn là `none`, không coi là đã kiểm |

## Đang chờ chủ dự án

| Việc | Đề xuất | Cần trước khi |
| --- | --- | --- |
| API endpoint nói theo định dạng nào, dùng mô hình AI nào | Dạng chat phổ biến, xem hàm `ask()` trong tools/screen.py | Bật AI sàng lọc |
| Sửa quy tắc lên 1.2.0 cho trang dài và kho số liệu chung | Nhận, xem proposals/0001. Quy tắc K2 đòi để mở 14 ngày | 10/01/2027 |

## Đề xuất của AI, chưa ai bàn riêng

Các ngưỡng số trong RULES.md, phần I: một bài mỗi người mới, bốn bài mỗi tháng, tám bài chờ. Số trong SCREENING.md: ba lần gửi mỗi giờ, xoá bài bị từ chối sau 90 ngày. Đổi lúc nào cũng được.
