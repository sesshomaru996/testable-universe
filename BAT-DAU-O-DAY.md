# Bắt đầu ở đây

Thư mục này mang mọi thứ cần để làm tiếp trên máy của bạn: các quyết định, kế hoạch, bộ quy tắc, công cụ kiểm và một giả thuyết đã chạy thử. Claude trên máy đó không thấy cuộc trò chuyện cũ, nên nó đọc từ đây.

## Mở trên máy của bạn

1. Giải nén vào một thư mục riêng, ví dụ `D:\Projects\universe`. Đừng đặt chung với dự án khác.
2. Mở **Claude Desktop**, bấm thẻ **Code** ở đầu thanh bên trái.
3. Dưới ô nhập, chọn môi trường **Local**, bấm ô thư mục, chọn **Open folder…** rồi chọn thư mục vừa giải nén.
4. Đặt chế độ **Plan** để Claude trình kế hoạch trước khi sửa gì.
5. Dán tin nhắn bên dưới và gửi.

Bạn muốn có một Project thì vào **Projects**, bấm **+**, chọn **Use an existing folder** và chọn đúng thư mục này. Hai cách dùng chung một thư mục. Thẻ Code hợp hơn cho phần viết mã và chạy thử.

## Tin nhắn đầu tiên

```text
Đọc CLAUDE.md, rồi docs/DECISIONS.vi.md và RULES.vi.md.
Kiểm máy này đã có Python, PyYAML, Node và Git chưa. Thiếu gì thì hỏi tôi trước khi cài.
Chạy python tools/check.py, python tools/test_tools.py và python tools/run.py H-0001 T1, rồi báo tôi kết quả.
Sau đó trình kế hoạch cho giai đoạn 0 trong CLAUDE.md.
Chưa tạo kho trên mạng, chưa đẩy lên đâu, chưa công khai gì khi tôi chưa đồng ý.
```

Chạy đúng thì phép thử 1 ra 2,3253 và dòng cuối ghi `agrees with the recorded runs`.

## Đọc gì, nếu bạn chỉ có mười phút

- `docs/DECISIONS.vi.md`: điều bạn đã chốt và các điều còn chờ bạn.
- `RULES.vi.md`: bộ quy tắc, phần J là đường đi của một bài gửi.
- `docs/PLAN.vi.md`: kế hoạch đầy đủ, để tra khi cần.
- `later/UNG-VIEN.vi.md`: 40 ý đang chờ kiểm, chưa ý nào được đăng ký.

Từ lúc này, thư mục là bản chính. Đổi quyết định nào thì bảo Claude ghi vào `docs/DECISIONS.vi.md`.
