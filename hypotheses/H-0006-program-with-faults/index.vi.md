---
lang: vi
source: index.en.md
source_hash: "ece5a38b547f"
translated_by: {human: "@sesshomaru996", ai: "Codex"}
checked_by: none
---
# Vũ trụ có chạy như một chương trình có lỗi không?

**Đọc trong một phút.** Đồng hồ hẹn giờ trong bếp bỗng chạy nhanh rồi lại về nhịp cũ. Bạn sẽ xem lại đồng hồ trước khi nghĩ đến chuyện một định luật tự nhiên vừa thay đổi. Giả thuyết này hỏi: nếu một quy luật thật sự đổi trong chốc lát thì ta sẽ thấy gì? Ta sẽ so nhiều đồng hồ để xem chúng có đổi nhịp theo đúng cách ta dự đoán trước khi đo không. Nhưng hiện ta chưa biết làm gì để thay đổi đó xảy ra. Và dù có thấy đúng dấu hiệu ấy, ta vẫn phải xem vật lý thông thường có giải thích được không.

**Trong một câu.** Vũ trụ chạy như một chương trình mà lỗi có thể làm thay đổi tạm thời một quy tắc vật lý theo cách đo được.

Phép thử đề xuất tìm một bước nhảy ngắn của hằng số cấu trúc tinh tế, con số cho biết độ mạnh của tương tác đứng sau các hiện tượng điện và từ. Tác nhân là thứ nhóm nghiên cứu dùng để gây ra bước nhảy đó. Họ sẽ so nhịp của các đồng hồ với nhau để xem dấu hiệu ấy có xuất hiện đúng lúc dự đoán ở từng nơi đo không.

**Điều gì cho thấy ý này sai.** định nghĩa một tác nhân có thể lặp lại mà quy tắc cập nhật đề xuất nói rằng bắt buộc làm hằng số cấu trúc tinh tế nhảy lên hoặc xuống tạm thời rồi trở về. Chốt dấu, độ lớn tối thiểu, thời gian duy trì và độ trễ lan truyền trước khi ghi dữ liệu mới. So những lượt có tác nhân với những lượt đối chứng không có tác nhân. Nếu các tỉ số đồng hồ độc lập đã hiệu chuẩn để thấy bước nhảy tối thiểu mà vẫn không thấy dạng sai lệch dự đoán vào các lúc đã định, và giới hạn trên thấp hơn mức tối thiểu ấy, phiên bản có tác nhân không đứng vững.

**Điều chưa nói.** Chưa có mô hình nào cho biết cụ thể ta phải làm gì để gây ra thay đổi ấy, nên ta vẫn chưa thể làm phép thử này. Còn nếu có một lập trình viên giấu mặt có thể tùy ý sửa mọi bản ghi thì sao? Theo giả thiết ấy, đồng hồ không nhất thiết phải ghi nhận bước nhảy như dự đoán, nên dù không thấy tín hiệu, ta cũng chẳng biết thêm gì về khả năng này.

## Trả lời ngắn

- **Suy luận.** Số nhịp mỗi giây của đồng hồ là một biến: đó là đại lượng có thể thay đổi theo một quy tắc. Nhịp đồng hồ thay đổi chưa có nghĩa là quy tắc bị phá vỡ. Kết quả dù hiếm đến mấy cũng không phải là lỗi nếu định luật cho phép. Lấy số nhịp mỗi giây của hai đồng hồ chia cho nhau, ta biết cứ mỗi nhịp của chiếc kia thì chiếc này chạy được bao nhiêu nhịp. Kết quả là một tỉ số không có đơn vị.
- **Suy đoán.** Một tỉ số thay đổi trong chốc lát theo một kiểu nhất quán có thể là dấu hiệu đáng tìm. Ta có thể thấy tỉ số trở về giá trị cũ; gọi đó là “vá lỗi” chỉ là một cách diễn giải.
- **Chưa biết.** Khi một chương trình làm chuyện lạ, ta có thể hỏi lẽ ra nó phải làm gì. Với vũ trụ, ta chưa có một chuẩn vật lý nào để biết một hiện tượng lạ có phải là lỗi kiểu đó hay không.

## Ý tưởng, từng bước một

Hãy hình dung hai chiếc đồng hồ trên bàn đang tích tắc. Một chiếc bỗng chạy nhanh hơn rồi lại về nhịp cũ. So hai chiếc với nhau, bạn nhận ra có lúc nhịp của chúng không còn ăn khớp như trước, nhưng chưa biết vì sao. Vậy làm thế nào để dùng đồng hồ tìm xem một quy luật vật lý có thay đổi hay không?

Hãy nghĩ đến nam châm hút chiếc kẹp giấy bằng thép, hay quả bóng bay cọ vào tóc rồi dính vào tường. Một ví dụ cho thấy tác dụng của từ, ví dụ kia cho thấy tác dụng của điện. Các nhà vật lý gọi tương tác đứng sau cả hai là tương tác điện từ. Hằng số cấu trúc tinh tế cho biết tương tác ấy mạnh đến mức nào. Số này không có đơn vị: đổi mét sang xentimét hay giây sang phút cũng không làm nó đổi.

Nguyên tử có thể có những mức năng lượng riêng biệt, như các bậc thang. Một bước nhảy từ mức này sang mức khác gọi là chuyển mức. Muốn làm nguyên tử nhảy đúng bước đó, ta có thể dùng tín hiệu có nhịp phù hợp. Số lần tín hiệu lặp lại trong một giây gọi là tần số. Đồng hồ nguyên tử dựa vào nhịp đó để đo thời gian. Hình ảnh bậc thang chỉ giúp ta hình dung các mức tách biệt chứ không giải thích nguyên tử hoạt động ra sao. Nếu hằng số cấu trúc tinh tế thay đổi, tần số ứng với các chuyển mức khác nhau có thể đổi theo những cách khác nhau. Ta sẽ chọn các đồng hồ phản ứng khác nhau, vì nếu tần số của chúng đổi theo cùng một tỉ lệ thì tỉ số vẫn giữ nguyên.

Ta lấy ví dụ đơn giản với các số tự chọn. Giả sử mỗi giây đồng hồ A chạy 6 nhịp và đồng hồ B chạy 3 nhịp. Cứ mỗi nhịp của B thì A chạy hai nhịp. Giờ giả sử cả hai bộ đếm đều báo thừa 3 nhịp mỗi giây dù hai đồng hồ vẫn chạy đều như cũ. Hai bộ đếm báo 9 và 6 nhịp mỗi giây. Nhìn vào đó, ta tưởng cứ hai nhịp của B thì A chỉ chạy ba nhịp. Một héc nghĩa là một lần lặp mỗi giây. Khi hai đồng hồ chạy nhanh chậm khác nhau, hai bộ đếm cùng sai một lượng tính bằng héc mà tỉ số vẫn có thể đổi.

[Thử cho hai bộ đếm cùng báo thừa](#figure-ratio)

### Từ đâu ra: vì sao cùng sai mà tỉ số vẫn đổi

Lấy số nhịp mỗi giây của A chia cho số nhịp mỗi giây của B. Cả tử và mẫu đều có đơn vị là nhịp mỗi giây nên khi chia, đơn vị triệt tiêu. Lấy 6 chia 3 được 2, không còn đơn vị. Cộng 3 vào mỗi số đếm thì ta có 9 chia 6. Chia cả tử lẫn mẫu cho 3, ta thấy tỉ số mới là ba trên hai. Ta chọn số nhịp và mức đếm thừa cho dễ tính. Chúng không cho biết đồng hồ thật chạy nhanh chậm ra sao hay thiết bị thật có thể báo sai bao nhiêu.

Phép chia không giải thích được nguyên tử phản ứng ra sao nếu hằng số cấu trúc tinh tế thay đổi. Ở đây ta chỉ dùng kết quả rằng tần số của các chuyển mức có thể phản ứng khác nhau. Muốn tính cụ thể thì phải dùng đến vật lý nguyên tử.

---

Giờ giả sử chính hằng số cấu trúc tinh tế nhảy sang một giá trị mới, giữ mức đó một lúc rồi trở về mức cũ. Đó là bước nhảy ta muốn tìm. Trước khi đo, ta phải dự đoán các tỉ số sẽ cùng thay đổi ra sao. Ta cũng phải tính đến khả năng nhiều thiết bị cùng bị nhiễu một lúc. Đối chiếu cả diễn biến với dự đoán giúp ta tránh nhầm nhiễu chung hay sai số đếm với sự thay đổi của hằng số.

[Xem hai đồng hồ mô phỏng khi quy tắc đổi trong chốc lát](#figure-main)

Hình cho thấy số đọc lúc lên lúc xuống có thể che khuất một bước nhảy ra sao. Chương trình chọn ngẫu nhiên những lúc quy tắc đổi trong chốc lát. Muốn thử thật, ta cần một cách có thể lặp lại để gây ra bước nhảy; chỉ thấy một bản ghi có dạng lạ thì chưa đủ.

## Đặt cạnh các giả thuyết khác

[H-0002](H-0002) cho thấy mã chương trình làm được gì trong một thế giới đơn giản dựng lên làm ví dụ. Ta đọc được luật của thế giới đó vì chính ta viết chúng. Ví dụ ấy chưa cho ta biết thế giới mình đang sống có chạy bằng mã hay không. [H-0004](H-0004) hỏi các giới hạn của tự nhiên từ đâu mà có và cũng bàn về cách so đồng hồ.

Nếu ngày nay ta đo được một thay đổi, những phiên bản đòi hỏi hằng số phải tuyệt đối bất biến sẽ khó giải thích kết quả ấy. Nhưng còn một khả năng khác. Hãy nghĩ đến nhiệt độ trong phòng: ở mỗi chỗ đều có một giá trị nhiệt độ. Một đại lượng trải ra trong không gian như vậy gọi là trường. Ví dụ nhiệt độ chỉ để hiểu chữ “trường”. Một trường vật lý mới, dù vẫn tuân theo các định luật thông thường, cũng có thể làm hằng số thay đổi tạm thời. Chỉ dựa vào số đo ấy, ta chưa biết trường vật lý hay lỗi chương trình giải thích tốt hơn.

## Phép đo nào sẽ phân định

| Ta sẽ so sánh gì? | Kết quả nào đi ngược lại phiên bản này? |
| --- | --- |
| So sánh tỉ số tần số giữa các đồng hồ trong những lượt có tác nhân và những lượt giữ nguyên các điều kiện khác nhưng không có tác nhân (lượt đối chứng). | Vào các thời điểm đã định, các tỉ số không lần nào thay đổi đúng như dự đoán, và bước nhảy lớn nhất còn phù hợp với số đo vẫn nhỏ hơn mức tối thiểu mà mô hình đòi hỏi. |

Hãy tưởng tượng bạn tìm một vết xước trong lúc kính đeo bị đọng hơi nước. Không thấy gì cũng chẳng nói lên mấy nếu kính mờ đến mức che mất vết xước cỡ đó. Phép thử với đồng hồ cũng vậy: nếu thiết bị có thể bỏ sót một bước nhảy lớn bằng mức mô hình đòi hỏi, dự đoán vẫn có thể đúng. Ta cần một con số để biết mình có thể đã bỏ sót bước nhảy lớn đến đâu. Giới hạn trên cho biết bước nhảy có thể lớn đến đâu mà số đo vẫn chưa loại trừ được, nếu tính đến độ bất định của phép đo và mức tin cậy đã chọn.

Trước hết, nhóm nghiên cứu kiểm tra xem trong cùng điều kiện, đồng hồ có lặp lại số đo như thường lệ không. Sau đó, họ chủ động tạo ra những thay đổi có độ lớn đã biết để xem thiết bị nhận ra được thay đổi nhỏ đến mức nào. Kiểm tra thiết bị bằng một tác động đã biết như vậy gọi là hiệu chuẩn.

Nhóm sẽ dùng các đồng hồ hoạt động độc lập, đặt ở những nơi cách nhau. Họ sẽ ghi lại nhiệt độ và từ trường ở mỗi nơi. Đo từ trường là đo xem tác dụng từ mạnh đến đâu và theo hướng nào. Nhiệt độ và từ trường đều có thể thay đổi và làm nhiễu thiết bị. Nhóm sẽ lên lịch trước cho cả lượt có tác nhân lẫn lượt đối chứng. Người phân tích số đo sẽ không biết khoảng thời gian nào có tác nhân.

Muốn khớp với mô hình, từng tỉ số phải tăng hay giảm đúng như dự đoán. Mức thay đổi của tỉ số này so với tỉ số kia cũng phải đúng như dự đoán cho các chuyển mức khác nhau. Thời gian chờ tín hiệu tới từng nơi đo gọi là độ trễ lan truyền. Các độ trễ ấy cũng phải khớp với mô hình.

Một đỉnh bất thường trên đồ thị hay một thay đổi chỉ xuất hiện ở một thiết bị đều chưa đủ để kết luận chương trình có lỗi. Ngay cả khi tín hiệu khớp với dự đoán, câu hỏi vẫn còn bỏ ngỏ nếu một trường vật lý thông thường cũng giải thích được tín hiệu ấy tốt như mô hình này.

## Mình nghiêng về đâu

**Suy đoán.** Trước khi gọi một thay đổi thoáng qua là lỗi chương trình, AI soạn bài này sẽ xem một cơ chế vật lý giải thích được thay đổi ấy đến đâu. Mô hình sẽ thuyết phục hơn nếu dự đoán trước được một thiết bị khác sẽ ghi nhận dấu hiệu đặc trưng nào.

## Trang này đã đổi gì

- 2027-01-01: viết lại cho dễ đọc hơn; không thay đổi mệnh đề hay kết quả.
- 2026-12-29: viết lại cho dễ đọc hơn. Các mệnh đề và kết quả vẫn giữ nguyên.
- 2026-12-28: chủ dự án duyệt mệnh đề và đã đăng ký. Vẫn chưa có phép thử để chạy.
- 2026-12-28: viết nháp mệnh đề và đề xuất điều kiện sai để chủ dự án xem. Chưa khóa gì.

## Giới hạn của trang này

Chưa dùng dữ liệu để khớp mô hình. Ngày 2026-12-28, người soạn chỉ kiểm tra phần tóm tắt của các bài báo được dẫn ở đây, chưa đọc toàn văn.

## Đọc tiếp

- Nếu mới tìm hiểu, bạn có thể bắt đầu với bài đọc [tiếng Anh](/origin-of-the-universe/) hoặc [tiếng Việt](/vi/origin-of-the-universe/).
- Nếu đã học vật lý phổ thông, bạn có thể đọc phần so sánh đồng hồ trong [H-0004](H-0004).
- Ở trình độ vật lý đại học, hãy so sánh [bài của Lange và cộng sự về tỉ số tần số giữa các đồng hồ](https://arxiv.org/abs/2010.06620v2) với [bài của Beane và cộng sự về một dấu hiệu khác có thể cho thấy ta đang sống trong mô phỏng](https://arxiv.org/abs/1210.1847v2).
