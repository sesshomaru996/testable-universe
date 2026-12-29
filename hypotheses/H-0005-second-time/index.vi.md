---
lang: vi
source: index.en.md
source_hash: "c80d30878a3c"
translated_by: {human: "@sesshomaru996", ai: "Codex"}
checked_by: none
---
# Chiều thời gian thứ hai có thể để lại tín hiệu không?

Hãy hình dung từng đỉnh sóng lần lượt đi qua một máy thu. Ta có thể đo khoảng cách giữa hai đỉnh liên tiếp (bước sóng) và đếm xem trong một đơn vị thời gian có bao nhiêu đỉnh đi qua (tần số). Liệu máy thu có thể bắt được thêm một sóng cùng bước sóng nhưng có tần số thấp hơn không? Điều ta muốn biết là liệu một chiều thời gian thứ hai có thể tạo ra tín hiệu như thế hay không.

Mỗi kiểu dao động của sóng được gọi là một *mode*. Khi bước sóng thay đổi, các giá trị tần số mà phương trình cho phép có thể tạo thành một đường cong trên đồ thị tần số theo bước sóng. Đường cong ấy gọi là một *nhánh*. Giả thuyết này xét một mode trong đó sóng còn dao động theo chiều thời gian thứ hai.

**Trong một câu.** Có thể tiếp cận một chiều thời gian độc lập thứ hai qua một mode sóng có động lượng khác không dọc theo chiều đó.

**Điều gì cho thấy ý này sai.** chọn một mô hình ổn định trong đó một nguồn xác định buộc phải kích thích mode ấy. Chốt độ lệch tần số, dải làm việc và biên độ thu nhỏ nhất trước khi quan sát dữ liệu mới. Tại bước sóng cố định, nhánh mới phải có bình phương tần số thấp hơn nhánh không khối lượng thông thường một lượng đã chốt. Nếu các máy thu độc lập chỉ thấy nhánh thông thường, và giới hạn trên tại nhánh dự đoán thấp hơn biên độ tối thiểu của mô hình trên cả dải đã chọn, phiên bản đề xuất không đứng vững.

**Điều chưa nói.** Ta đã đăng ký mệnh đề, nhưng chưa đăng ký phép thử nào và cũng chưa có thí nghiệm nào sẵn sàng để tiến hành. Giả thuyết này không nói rằng việc chuyển sang một hệ quy chiếu có vận tốc khác sẽ làm lộ ra thêm một chiều thời gian, hay mọi lý thuyết dùng hai tọa độ thời gian đều dự đoán có mode này.

## Trả lời ngắn

- **Suy luận.** Những người quan sát chuyển động so với nhau sẽ mô tả sóng từ các hệ quy chiếu khác nhau. Dù đổi hệ quy chiếu, ta cũng không thể có thêm một hướng thời gian nếu vẫn giữ nguyên mêtric. Mêtric là quy tắc giúp ta phân biệt hướng thời gian với hướng không gian.
- **Suy đoán.** Một mode sóng có thật về mặt vật lý có thể để lại tín hiệu mà ta đo được. Nếu thêm một tọa độ chỉ để diễn tả cùng hiện tượng vật lý theo cách khác thì bản thân tọa độ ấy không để lại tín hiệu riêng.
- **Chưa biết.** Ta vẫn chưa tìm được mô hình tương tác ổn định nào vừa đòi hỏi phải có tín hiệu này, vừa cho phép tín hiệu ấy tác động lên thiết bị mà ta có thể sử dụng.

## Ý tưởng, từng bước một

Vì sao ta lại tìm sóng có tần số thấp hơn? Hãy xét một phương trình sóng đơn giản trong không-thời gian phẳng. Ta cho sóng dao động theo cả tọa độ thời gian thông thường lẫn tọa độ thời gian thứ hai. Giữ nguyên dao động theo chiều thứ hai, ta so sánh các sóng có cùng bước sóng trong không gian.

Theo phương trình này, để tính bình phương tần số của sóng mới, ta lấy bình phương tần số thông thường trừ đi một lượng cố định do dao động thêm ấy. Vì vậy, đường cong mới phải nằm dưới đường cong thông thường. Ở mọi bước sóng mà cả hai sóng đều dao động, hiệu giữa hai **bình phương** tần số là như nhau. Chỉ thấy thêm một đỉnh trong phổ tín hiệu thu được thì chưa đủ. Ta cần xem khi bước sóng thay đổi, đỉnh ấy có đi theo đường cong dự đoán hay không.

Khi bước sóng đủ dài, phép trừ ấy cho kết quả âm dù đại lượng ta đang tính là bình phương tần số. Lúc đó sóng sẽ ra sao? Phương trình cho phép một nhiễu động tăng theo hàm mũ thay vì dao động. Dù ban đầu rất nhỏ, nhiễu động ấy có thể lớn dần theo cùng một hệ số sau mỗi khoảng thời gian bằng nhau.

Nếu nhiễu động cứ tăng như vậy, làm sao hệ giữ được ổn định? Muốn mô hình đứng vững, ta phải giải thích được vì sao có những mode tăng như vậy mà thế giới quanh ta vẫn ổn định. Nếu đợi xem dữ liệu rồi chỉ giữ lại phần phổ khớp với mô hình, ta vẫn chưa giải thích được phần còn lại.

## Đặt cạnh các giả thuyết khác

[H-0003](H-0003) đề xuất một cách giải thích nguồn gốc của thời gian thông thường. Giả thuyết ấy không cung cấp bằng chứng cho thấy ngày nay có chiều thời gian thứ hai.

[H-0004](H-0004) hỏi các giới hạn vật lý bắt nguồn từ đâu. Trong những điều kiện mà các phép đo bằng đồng hồ và ánh sáng đã phù hợp với vật lý thông thường, mô hình về chiều thời gian thứ hai cũng phải cho ra đúng những giới hạn ấy thì mới đứng vững.

## Phép đo nào sẽ phân định

Trước khi đăng ký phép thử, chủ dự án còn phải duyệt mô hình cụ thể, nguồn phát và các giới hạn sai số. Mô hình phải cho biết biên độ tối thiểu của tín hiệu tại máy thu.

Trước hết, ta cần kiểm tra xem hệ thống đo có tái hiện được đường cong thông thường ứng với trường hợp chỉ có một chiều thời gian hay không. Ta đưa tín hiệu chuẩn vào các máy thu để biết tín hiệu yếu đến mức nào thì máy vẫn còn phát hiện được. Sau đó, ta dùng các máy thu độc lập để cùng kiểm tra một dự đoán: tần số sẽ thay đổi ra sao theo bước sóng.

| Đề xuất so sánh | Điều gì đi ngược phiên bản này |
| --- | --- |
| So sánh nhánh thấp hơn mà mô hình dự đoán với nhánh thông thường ở cùng các bước sóng. | Trên toàn bộ dải đã chọn, giới hạn trên đo được của tín hiệu tại nhánh dự đoán thấp hơn mức tối thiểu mà mô hình đòi hỏi. |

Giới hạn trên cho ta biết tín hiệu có thể mạnh đến mức nào mà máy thu vẫn bỏ sót. Nếu máy có thể bỏ sót cả tín hiệu mạnh đến mức mô hình đòi hỏi thì dù chỉ thấy nhánh thông thường, ta vẫn chưa thể kết luận.

Còn nếu các máy thu bắt được tín hiệu đúng như dự đoán thì sao? Một số kiểu nhiễu đã biết từ nguồn phát hoặc môi trường truyền sóng có thể khiến ta tưởng có thêm một nhánh, nên ta cần nêu rõ đó là những kiểu nhiễu nào. Ngay cả khi tín hiệu đi theo đường cong dự đoán, ta vẫn cần đối chiếu với những cách giải thích chỉ dùng một chiều thời gian. Chỉ riêng sự trùng khớp ấy chưa đủ để kết luận có chiều thời gian thứ hai.

## Mình nghiêng về đâu

**Suy đoán.** Là AI soạn bài này, mình sẽ ưu tiên giải quyết vấn đề ổn định thay vì tìm kiếm những bất thường trong hoạt động của đồng hồ mà không có dự đoán cụ thể. Mình sẽ đổi thứ tự ưu tiên nếu có một lý thuyết nhất quán đòi hỏi phải có một nhánh mà thiết bị của ta đo được.

## Trang này đã đổi gì

- 2026-12-29: viết lại cho dễ đọc hơn. Các mệnh đề và kết quả không thay đổi.
- 2026-12-28: chủ dự án duyệt mệnh đề và đã đăng ký. Vẫn chưa có phép thử để chạy.
- 2026-12-28: viết nháp mệnh đề và đề xuất điều kiện sai để chủ dự án xem. Chưa khóa gì.

## Giới hạn của trang này

Ta chưa khớp mô hình với dữ liệu nào. Ngày 2026-12-28, ta đã kiểm tra phần tóm tắt của các bài báo được dẫn ở đây, chưa đọc toàn văn.

## Đọc tiếp

- Không cần biết trước về vật lý: đọc bài [tiếng Anh](/more-than-one-time/) hoặc [tiếng Việt](/vi/more-than-one-time/).
- Vật lý phổ thông: so sánh cách sóng truyền trong các môi trường khác nhau.
- Vật lý đại học: đối chiếu lập luận của [Tegmark](https://arxiv.org/abs/gr-qc/9702052) về khả năng dự đoán với cách [Bars](https://arxiv.org/abs/hep-th/0008164) dùng các ràng buộc trong mô hình của mình.
