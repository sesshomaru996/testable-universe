---
lang: vi
source: index.en.md
source_hash: "b6e3f827a71b"
translated_by: {human: "@sesshomaru996", ai: "Codex"}
checked_by: none
---
# Vũ trụ có chạy như một chương trình có lỗi không?

**Trong một câu.** Vũ trụ chạy như một chương trình mà lỗi có thể làm thay đổi tạm thời một quy tắc vật lý theo cách đo được.

**Điều gì cho thấy ý này sai.** định nghĩa một tác nhân có thể lặp lại mà quy tắc cập nhật đề xuất nói rằng bắt buộc làm hằng số cấu trúc tinh tế nhảy lên hoặc xuống tạm thời rồi trở về. Chốt dấu, độ lớn tối thiểu, thời gian duy trì và độ trễ lan truyền trước khi ghi dữ liệu mới. So những lượt có tác nhân với những lượt đối chứng không có tác nhân. Nếu các tỉ số đồng hồ độc lập đã hiệu chuẩn để thấy bước nhảy tối thiểu mà vẫn không thấy dạng sai lệch dự đoán vào các lúc đã định, và giới hạn trên thấp hơn mức tối thiểu ấy, phiên bản có tác nhân không đứng vững.

**Điều chưa nói.** Chưa có mô hình nào cho biết cụ thể ta phải làm gì để gây ra thay đổi ấy, nên ta vẫn chưa thể làm phép thử này. Còn nếu có một lập trình viên giấu mặt có thể tùy ý sửa mọi bản ghi thì sao? Theo giả thiết ấy, đồng hồ không nhất thiết phải ghi nhận bước nhảy như dự đoán, nên dù không thấy tín hiệu, ta cũng chẳng biết thêm gì về khả năng này.

## Trả lời ngắn

- **Suy luận.** Đồng hồ có thể chạy nhanh hơn hoặc chậm đi. Tốc độ chạy của đồng hồ là một ví dụ về biến, tức là một đại lượng mà quy tắc tác động lên. Bản thân việc đại lượng ấy thay đổi không có nghĩa là quy tắc bị vi phạm. Dù một kết quả có hiếm đến đâu, nếu định luật cho phép thì đó vẫn không phải là lỗi.
- **Suy đoán.** Một tỉ số không có đơn vị biến đổi nhất quán trong chốc lát có thể là dấu hiệu đáng tìm. Ta có thể quan sát thấy nó trở về giá trị cũ. Gọi đó là “vá lỗi” chỉ là cách ta diễn giải chính điều vừa quan sát được.
- **Chưa biết.** Muốn nhận ra lỗi phần mềm, ta cần biết chương trình phải hoạt động ra sao. Với vũ trụ, ta chưa có một chuẩn vật lý nào đã được xác lập để dựa vào đó mà nhận ra lỗi.

## Ý tưởng, từng bước một

Thử hình dung một chiếc đồng hồ nguyên tử bỗng chạy nhanh hơn rồi lại trở về nhịp cũ. Làm sao ta biết điều vừa thay đổi nằm ở chính chiếc đồng hồ hay ở một quy tắc vật lý?

Ta hãy xét hằng số cấu trúc tinh tế. Hằng số này cho biết tương tác điện từ mạnh đến đâu. Dù ta đo độ dài bằng mét hay bằng đơn vị khác, giá trị của nó vẫn như nhau. Đo thời gian bằng giây hay bằng đơn vị khác cũng vậy.

Đồng hồ nguyên tử đo thời gian dựa vào tần số ứng với sự chuyển đổi giữa các mức năng lượng của nguyên tử. Các nhà vật lý gọi đó là một chuyển mức. Nếu hằng số cấu trúc tinh tế thay đổi, tần số ứng với mỗi chuyển mức sẽ thay đổi theo cách riêng. Vì thế ta có thể so sánh những đồng hồ dùng các chuyển mức khác nhau.

Để so sánh, ta lấy số nhịp mỗi giây của đồng hồ này chia cho số nhịp mỗi giây của đồng hồ kia. Hai đại lượng có cùng đơn vị nên khi chia, các đơn vị triệt tiêu nhau. Ta được một tỉ số không có đơn vị, cho biết cứ mỗi nhịp của đồng hồ kia thì đồng hồ này chạy được bao nhiêu nhịp.

Giả sử hằng số nhảy sang một giá trị mới, Nếu một tỉ số không có đơn vị thay đổi trong chốc lát theo một cách nhất quán, đó có thể là dấu hiệu đáng tìm. rồi trở về giá trị cũ. Trước khi đo, ta cần dự đoán các tỉ số sẽ cùng biến đổi ra sao trong khoảng thời gian ấy. Các số đo tần số có thể cùng lệch một lượng như nhau tính bằng héc. Nếu hai tần số khác nhau, sai số này có thể làm thay đổi tỉ số giữa chúng. Cũng có thể nhiều thiết bị cùng chịu nhiễu một lúc. Nếu không đối chiếu toàn bộ diễn biến của các tỉ số với dự đoán, ta có thể nhầm một trong hai hiện tượng ấy với sự thay đổi của hằng số.

## Đặt cạnh các giả thuyết khác

[H-0002](H-0002) cho thấy mã chương trình làm được gì trong một thế giới đơn giản dựng lên để minh họa. Ví dụ ấy chưa cho ta biết thế giới của mình có chạy bằng mã hay không. [H-0004](H-0004) đặt câu hỏi các giới hạn hình thành ra sao và cũng bàn về cách so sánh đồng hồ.

Nếu ngày nay ta đo được một thay đổi, các phiên bản giả thuyết đòi hỏi hằng số phải tuyệt đối bất biến sẽ khó giải thích kết quả ấy. Nhưng một trường vật lý mới tuân theo các định luật vật lý thông thường cũng có thể gây ra thay đổi tạm thời. Chỉ dựa vào phép đo đó, ta chưa thể biết cách giải thích nào hợp lý hơn: do một trường vật lý hay do lỗi chương trình.

## Phép đo nào sẽ phân định

| Ta sẽ so sánh gì? | Kết quả nào đi ngược lại phiên bản này? |
| --- | --- |
| So sánh tỉ số tần số giữa các đồng hồ trong những lượt có tác nhân và những lượt giữ nguyên các điều kiện khác nhưng không có tác nhân (lượt đối chứng). | Vào các thời điểm đã định, các tỉ số không lần nào thay đổi đúng như dự đoán, và bước nhảy lớn nhất còn phù hợp với số đo vẫn nhỏ hơn mức tối thiểu mà mô hình đòi hỏi. |

Vì sao giới hạn trên ấy lại quan trọng? Nếu đồng hồ vẫn có thể bỏ sót một bước nhảy lớn bằng mức tối thiểu mà mô hình đòi hỏi thì dù ta không thấy gì, dự đoán vẫn có thể đúng.

Trước hết, nhóm nghiên cứu cần đo lại để thu được kết quả như khi các đồng hồ hoạt động bình thường. Sau đó, họ sẽ chủ động gây nhiễu với độ lớn đã biết để xem đồng hồ nhận ra được thay đổi nhỏ đến mức nào.

Nhóm sẽ dùng các đồng hồ độc lập đặt ở những nơi cách xa nhau và ghi lại những thay đổi về từ trường và nhiệt độ có thể gây nhiễu cho thiết bị. Họ sẽ lên lịch trước cho các lượt có tác nhân và các lượt đối chứng. Họ sẽ không cho người phân tích số đo biết khoảng thời gian nào có tác nhân.

Muốn khớp với mô hình, từng tỉ số phải tăng hay giảm đúng như dự đoán. Mức thay đổi của tỉ số này so với tỉ số kia cũng phải đúng như mô hình dự đoán cho các chuyển mức khác nhau. Tín hiệu đến từng nơi đo cũng phải có độ trễ lan truyền đúng như mô hình dự đoán.

Một đỉnh bất thường trên đồ thị hay một thay đổi chỉ xuất hiện ở một thiết bị đều chưa đủ để kết luận chương trình có lỗi. Ngay cả khi tín hiệu khớp với dự đoán, câu hỏi vẫn còn bỏ ngỏ nếu một trường vật lý thông thường cũng giải thích được tín hiệu ấy tốt như mô hình này.

## Mình nghiêng về đâu

**Suy đoán.** Trước khi gọi một thay đổi thoáng qua là lỗi chương trình, AI soạn bài này sẽ xem một cơ chế vật lý giải thích được thay đổi ấy đến đâu. Mô hình sẽ thuyết phục hơn nếu dự đoán trước được một thiết bị khác sẽ ghi nhận dấu hiệu đặc trưng nào.

## Trang này đã đổi gì

- 2026-12-29: viết lại cho dễ đọc hơn. Các mệnh đề và kết quả vẫn giữ nguyên.
- 2026-12-28: chủ dự án duyệt mệnh đề và đã đăng ký. Vẫn chưa có phép thử để chạy.
- 2026-12-28: viết nháp mệnh đề và đề xuất điều kiện sai để chủ dự án xem. Chưa khóa gì.

## Giới hạn của trang này

Chưa dùng dữ liệu để khớp mô hình. Ngày 2026-12-28, người soạn chỉ kiểm tra phần tóm tắt của các bài báo được dẫn ở đây, chưa đọc toàn văn.

## Đọc tiếp

- Nếu mới tìm hiểu, bạn có thể bắt đầu với bài đọc [tiếng Anh](/origin-of-the-universe/) hoặc [tiếng Việt](/vi/origin-of-the-universe/).
- Nếu đã học vật lý phổ thông, bạn có thể đọc phần so sánh đồng hồ trong [H-0004](H-0004).
- Ở trình độ vật lý đại học, hãy so sánh [bài của Lange và cộng sự về tỉ số tần số giữa các đồng hồ](https://arxiv.org/abs/2010.06620v2) với [bài của Beane và cộng sự về một dấu hiệu khác có thể cho thấy ta đang sống trong mô phỏng](https://arxiv.org/abs/1210.1847v2).
