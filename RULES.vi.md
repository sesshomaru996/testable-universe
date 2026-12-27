# Quy tắc, phiên bản 1.1.0

A. Năm điều cố định
1. Điều kiện cho thấy giả thuyết sai được ghi và khoá trước khi chạy phép thử.
2. Kết quả hỏng, bị bác hay không hợp lệ ở lại trên trang, dễ thấy như kết quả đẹp.
3. Mô hình chạy được chỉ cho thấy luật của nó dẫn tới đâu. Tự nó không nói gì
   về vũ trụ thật.
4. Phiếu xếp thứ tự việc, không đặt nhãn, không ra kết luận, không sửa quy tắc.
5. Mỗi đóng góp có một người thật chịu trách nhiệm, dù dùng AI nào.

B. Các chặng
draft       nháp: chữ và số còn đổi tự do
registered  đã đăng ký: khoá ý chính, phép thử, điều kiện sai; đổi thì ra bản mới
closed      đã đóng: hết phép thử đang mở, hoặc tác giả rút và nói lý do

C. Nhãn do tools/check.py tính, không ai gõ tay
Mô hình: M0 chưa chạy | M1 tác giả đã chạy | M2 người khác chạy lại
         M3 người khác viết lại từ đầu
Số liệu, cho từng phép thử: chưa kiểm được | chưa chạy | bị bác | chưa phân định
         chưa bị bác, chưa được chứng minh | thắng mô hình chuẩn trên số liệu mới
         không hợp lệ | cần chạy lại

D. Kết luận
1. Mỗi phép thử so với một mốc có tên, thường là mô hình chuẩn.
2. Kiểm chuẩn trước: mô hình phải ra lại được một con số đã công bố.
   Không ra thì phép thử không hợp lệ.
3. Mặc định khi xét một con số: kém bản khớp nhất từ 9 điểm chi bình phương
   thì bị bác, dưới 4 thì chưa bị bác, ở giữa là chưa phân định.
   Được chọn ngưỡng khác nếu ghi trước khi chạy.
4. Nhãn thắng mô hình chuẩn cần số liệu mà chưa ai liên quan thấy lúc đăng ký.

E. Chạy lại
1. Một lệnh python tools/run.py <giả thuyết> <phép thử> ghi ra một tệp kết quả.
2. Số ngẫu nhiên lấy từ hạt giống đã ghi. Không dùng giờ hệ thống.
3. So trong mức lệch cho phép, không so từng chữ số.
4. Tác giả tự chạy lại, hoặc cùng AI của tác giả viết lại, vẫn chỉ là M1.

F. Ngôn ngữ
1. Con số chỉ nằm trong hypothesis.yml. Trang chữ gọi ra, không gõ lại.
2. Thứ tự hiệu lực: hypothesis.yml, bản Anh, rồi các bản dịch.
3. Mỗi bản dịch mang dấu của bản Anh mà nó dịch.
4. AI được dịch. Trang chưa ai kiểm thì ghi rõ.
5. Mở một ngôn ngữ khi có người nhận giữ. Sáu tháng không ai giữ thì chỉ đọc.
6. Bản dịch tới bằng PR hoặc qua API. Cả hai đi qua cùng một bước kiểm,
   tools/translations.py, rồi tới người giữ ngôn ngữ.
7. Bản dịch giữ đủ mọi chỗ gọi số, liên kết, câu lệnh, tiêu đề và chữ đậm của
   bản Anh, và không thêm cái nào.
8. "Đã kiểm" nghĩa là một người đọc được cả hai thứ tiếng đã đọc cả hai bản.
   AI không làm người đó được.

G. Liên kết
1. Các loại: cites, extends, uses_model_of, corrects, disputes, competes_with,
   supersedes. Liên kết ghi rõ phiên bản và phần được trỏ tới.
2. Lời sửa được nhận thì giả thuyết bị sửa ra phiên bản mới, phép thử của nó
   cần chạy lại, và mọi bài phát triển từ nó hay dùng mô hình của nó hiện
   "nền đã đổi".
3. Không ai tự nhận lời sửa cho bài của mình, hay lời sửa do mình viết.

H. AI
1. Ghi AI nào làm phần nào. AI không đứng tên tác giả.
2. Người gửi tự trả lời ba câu: con số nào, sai khi nào, ai đã làm trước đó.
3. Số liệu hay nguồn bịa ra thì đóng bài. Lần đầu nghỉ ba tháng, lần hai khoá hẳn.

I. Giới hạn, bản 1.0
Người mới có một giả thuyết đang mở. Mỗi tháng nhận bốn. Quá tám bài chờ thì
đóng biểu mẫu. Chữ tối đa 800 từ, mô hình 2 MB, phép thử 10 phút.
Không nhận mã chạy trên máy chủ.

J. Một bài gửi được công khai thế nào
1. Giả thuyết mới vào hàng chờ riêng tư, không lên thẳng trang công khai.
2. Thứ tự: máy kiểm, AI sàng lọc, người quyết, rồi mới công khai.
3. AI chỉ xếp hàng chờ. Nó không công khai, không xoá, không đặt nhãn, không
   duyệt, và câu trả lời của nó được coi là chữ chưa đáng tin.
4. Chỉ lỗi chắc chắn mới tự trả lại mà chưa có người xem: thiếu mục, quá dài,
   ký tự ẩn, mã nằm trong chữ, hoặc một câu hỏi tác giả trả lời được.
5. Mọi bài còn lại đều có người đọc, kể cả bài AI đánh dấu nghi ngờ.
6. Tác giả thấy AI sàng lọc sai thì được xin người xem một lần.
7. Duyệt nghĩa là đúng mẫu, không phải đúng về vũ trụ.
8. Bài gửi đầu tiên không kèm mã. Mã tới sau, bằng PR.

K. Sửa quy tắc
1. 1.0.x sửa chữ, 1.x thêm điều không đổi kết luận nào, x.0 là phần còn lại.
2. Đề nghị để trong proposals/, mở 14 ngày, kèm chạy thử trên ba giả thuyết cũ.
3. Kết luận cũ giữ phiên bản quy tắc cũ.
4. Phần A chỉ đổi khi chủ dự án và một người xét khác cùng đồng ý.
