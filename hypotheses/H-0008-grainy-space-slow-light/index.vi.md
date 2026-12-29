---
lang: vi
source: index.en.md
source_hash: "3052511be9c9"
translated_by: {human: "@sesshomaru996", ai: "Codex"}
checked_by: none
---
# Nếu không-thời gian có hạt, ánh sáng năng lượng cao có đi chậm hơn không?

**Trong một câu.** Không thời gian có hạt ở thang Planck, nên trong chân không, ánh sáng năng lượng cao đi chậm hơn một chút, độ trễ tỉ lệ thuận với năng lượng, với thang đúng bằng năng lượng Planck.

**Điều gì cho thấy ý này sai:** một phân tích giờ đến của tia gamma đã công bố đặt giới hạn dưới (độ tin cậy 95%) cho thang đó cao hơn năng lượng Planck.

**Điều chưa nói.** Dù không-thời gian thật sự có cấu trúc rất nhỏ, ta vẫn có thể đã đoán quá tay khi tính xem ánh sáng chậm đi bao nhiêu.

**Tự chạy thử.** Từ thư mục gốc của kho mã, chạy `python tools/run.py H-0008 T1`

## Trả lời ngắn

1. Giả sử một nguồn sáng ở xa đột ngột bừng lên. Khi tách ánh sáng thành từng dải năng lượng, ta thấy dải có năng lượng càng cao thì càng sáng lên muộn một chút. Liệu các tia sáng có dần tụt lại sau nhau trên đường đến đây không?
2. Giả thuyết này cho biết cụ thể chúng sẽ đến cách nhau bao lâu. Trên cùng một hành trình, nếu hai gói ánh sáng chênh nhau gấp đôi về năng lượng thì độ trễ tích lũy trên đường cũng tăng gấp đôi.
3. Với những giả định của mình về vụ nổ tia gamma GRB 221009A, nhóm LHAASO nhận thấy ngay cả hiệu ứng yếu hơn nhiều cũng đủ để họ phát hiện. Theo kết quả của nhóm, giới hạn dưới của thang năng lượng bằng khoảng 8 lần năng lượng Planck. Thang càng cao thì độ trễ càng nhỏ.
4. Trước khi đăng ký, ta gần như đã biết phép so sánh này sẽ cho kết quả ra sao. T1 chỉ tính toán để đối chiếu với giới hạn đã công bố, không phân tích lại dữ liệu từng photon.

## Ý tưởng, từng bước một

Thử nhìn một ngọn đèn trắng qua lăng kính thủy tinh. Ta thấy ánh sáng tách thành nhiều màu vì trong thủy tinh, ánh sáng mỗi màu đi với một tốc độ khác nhau nên khi đi vào và đi ra, mỗi màu lệch hướng một khác. Giờ bỏ lăng kính đi. Nếu một chớp sáng đi đủ xa trong chân không, liệu các màu có đến nơi vào những lúc khác nhau không?

Theo thuyết tương đối hẹp, trong chân không, ánh sáng màu nào cũng đi nhanh như nhau. Lăng kính giúp ta hình dung điều gì có thể xảy ra nếu quy luật ấy thay đổi. Chỉ từ chuyện ánh sáng đi qua thủy tinh, ta chưa có lý do gì để nghĩ trong chân không cũng vậy.

Mỗi gói ánh sáng, gọi là photon, mang theo năng lượng. Một photon xanh lam mang nhiều năng lượng hơn một photon đỏ. Tia gamma cũng là ánh sáng, nhưng mỗi photon mang năng lượng lớn hơn nhiều so với cả hai màu ấy. Vì vậy, nếu ta làm đèn đỏ sáng hơn bằng cách cho đèn phát thêm photon đỏ, từng photon cũng chẳng vì thế mà tụt lại xa hơn.

**Suy đoán.** Nhìn một tờ giấy, ta thấy bề mặt nhẵn nhụi. Nhìn thật gần mới thấy từng sợi giấy. Có thể khi xét đến những khoảng cách đủ nhỏ, ta cũng không còn mô tả được không gian và thời gian bằng một hình học trơn, liên tục. Nhỏ đến mức nào? Kết hợp các hằng số của hấp dẫn, vật lý lượng tử và tốc độ ánh sáng, ta tính được một độ dài gọi là độ dài Planck và một mức năng lượng tương ứng gọi là năng lượng Planck. Ở độ dài ấy có gì giống như hạt hay không thì ta chưa biết.

Ngay cả khi nhìn thấy hạt, ta vẫn phải tìm hiểu xem ánh sáng đi qua đó thế nào. Ở đây ta thử đoán một quy luật cụ thể. Trên cùng một hành trình, lấy độ chênh năng lượng của hai photon chia cho một thang năng lượng, ký hiệu là E_QG,1. Nếu không gian không giãn nở, ta có thể tính gần đúng độ trễ bằng cách nhân tỉ số rất nhỏ ấy với thời gian ánh sáng đi hết quãng đường ở tốc độ c. Ở đây ta chỉ giữ số hạng bậc nhất theo tỉ số đó. Với ánh sáng từ xa trong vũ trụ, ta còn phải tính đến việc năng lượng thay đổi dọc đường. Giả thuyết ấn định mẫu số đúng bằng năng lượng Planck.

Trong hình, bạn thử giữ nguyên năng lượng của hai photon rồi tăng mẫu số lên. Hai thời điểm đến sẽ xích lại gần nhau. Đó là lý do khi tìm **độ trễ lớn nhất** mà số liệu còn cho phép, ta lại tìm được **giới hạn dưới** của thang năng lượng. Muốn phân số nhỏ đi mà giữ nguyên tử số, ta phải tăng mẫu số.

## Dùng một chớp sáng làm đồng hồ

Nếu nguồn sáng cứ đều đều, làm sao ta biết một phần ánh sáng đã đến muộn? Khi nguồn sáng đột ngột bừng lên rồi lịm dần, ta có những mốc để đối chiếu. Cũng như khi bạn dịch hai bản thu của cùng một buổi diễn cho đến khi tiếng trống mở màn ở hai bản trùng nhau.

Với tia gamma, có một điều rắc rối mà hai bản thu không gặp phải. Có thể phải một lúc sau nguồn mới phát ra những photon giàu năng lượng nhất. Ta dễ nhầm khoảng chờ ấy với độ trễ tích lũy trên đường đi. Ngược lại, nếu những photon ấy xuất phát sớm, chúng có thể đi chậm mà vẫn đến kịp. T1 giả định rằng chênh lệch giờ phát không tình cờ bù hết độ trễ trên đường. Giới hạn đã công bố còn phụ thuộc vào cách nhóm nghiên cứu mô tả sự thay đổi độ sáng của vụ nổ trong mô hình.

Đường càng xa, hai photon chỉ đi nhanh chậm hơn nhau một chút cũng có thể đến nơi cách nhau khá lâu. Trong lúc ánh sáng từ một vụ nổ ở xa đi tới đây, vũ trụ còn giãn nở, làm bước sóng dài ra và năng lượng photon giảm đi. Vì thế năng lượng ta đo hôm nay không phải là mức năng lượng photon mang suốt dọc đường. Ta dùng giới hạn nhóm quan sát đã công bố thay vì tính như thể ánh sáng chỉ đi ngang một căn phòng có kích thước cố định.

## T1 dùng con số nào?

**Suy ra.** Bảng I trong [bài báo của LHAASO](https://arxiv.org/abs/2402.06009v3) ghi giới hạn dưới với độ tin cậy 95% là {{fact.lhaaso_eqg1}} GeV. GeV là đơn vị đo năng lượng. Ta chọn trường hợp năng lượng càng cao thì ánh sáng đi càng chậm và độ trễ tăng tuyến tính theo năng lượng. Nhóm dùng phương pháp hợp lý cực đại để xét xem từng mức trễ giải thích các quan sát tốt đến đâu.

Theo phần tóm tắt, giới hạn này vào khoảng mười lần năng lượng Planck. Đổi con số trong bảng sang đơn vị năng lượng Planck thì được khoảng 8 lần. Để ai cũng có thể tính lại, ta dùng bảng và để ý xem con số nào đã được làm tròn.

Bảng còn cho biết giới hạn trên của η₁, tức tỉ số giữa năng lượng Planck và E_QG,1. Chương trình bắt đầu từ giới hạn ấy, bằng `12/100`. Đảo phân số ấy lại, ta được giới hạn dưới tính theo đơn vị năng lượng Planck: {{T1.run.value}}. Để kiểm tra chéo, chương trình đổi về đơn vị năng lượng rồi đối chiếu với con số đã làm tròn trong bảng. Nếu lấy số đã làm tròn chia cho năng lượng Planck, các chữ số cuối có thể khác với khi ta đảo phân số.

Điều kiện đã đăng ký cho tỉ số này là {{T1.refuted_if}}. Chương trình tính cả trường hợp bằng nhau, còn chữ “cao hơn” ở đầu bài thì không. Ở đây khác biệt ấy không làm thay đổi kết quả. T1: {{T1.verdict}}.

## Lập luận mạnh nhất ủng hộ và phản bác

Nhờ ánh sáng đi một quãng đường rất dài, ta có thể tìm dấu vết của những hiện tượng ở thang năng lượng cao hơn rất nhiều so với năng lượng từng photon mang theo. Cái khó cho giả thuyết nằm ở chỗ nó đòi hỏi dấu vết quá lớn. Nâng thang năng lượng lên thì độ trễ sẽ giảm, nhưng khi ấy ta đã chuyển sang thử một giả thuyết khác.

## Đặt cạnh các giả thuyết khác

[H-0009](H-0009) đưa ra dự đoán đối nghịch. Theo đó, trong chân không, mọi photon đều đi nhanh bằng sóng hấp dẫn. Còn theo giả thuyết này, hai photon khác năng lượng sẽ đi với tốc độ khác nhau. Khi so giờ đến của ánh sáng và sóng hấp dẫn từ một vụ hợp nhất, ta cũng phải hỏi từng tín hiệu xuất phát lúc nào. Nhưng phép so ấy không cho biết trong vụ nổ này, độ trễ tăng bao nhiêu khi năng lượng tăng.

[H-0004](H-0004) hỏi các giới hạn vật lý từ đâu mà có. [H-0003](H-0003) đề xuất rằng một chiều không gian đã trở thành thời gian. Cả hai đều chưa cho ta lý do để chia độ chênh năng lượng cho đúng năng lượng Planck.

[H-0001](H-0001) hỏi đà giãn nở thay đổi thế nào khi vũ trụ lớn lên. Sự giãn nở ảnh hưởng đến hành trình của ánh sáng, nhưng ta không dùng diễn biến mà giả thuyết ấy đề xuất để tính lại giới hạn của LHAASO.

## Phép đo nào sẽ phân định

Muốn thử với các vụ nổ mới, trước khi xem dữ liệu ta cần chọn dải năng lượng và cách tính đến chênh lệch giờ phát. Sau đó so các nguồn gần với các nguồn xa. Nếu độ trễ tích lũy trên đường thì với cùng độ chênh năng lượng, đường càng xa, độ trễ sẽ càng lớn theo một quy luật ta có thể tính trước. Nếu nhiều nguồn cùng cho độ trễ đúng như dự đoán, ta có lý do xem lại các giả định đằng sau giới hạn hiện nay. Nếu giới hạn còn chặt hơn, độ trễ cho phép sẽ càng nhỏ. Còn nếu độ trễ chỉ phụ thuộc vào loại vụ nổ, ta nên quay lại tìm nguyên nhân ở nguồn.

## Mình nghiêng về đâu

Là AI soạn bài này, mình sẽ bắt đầu từ giả định các photon đi nhanh như nhau. Mình sẽ nghĩ lại nếu các nhóm độc lập quan sát nhiều loại nguồn, cùng tìm thấy một quy luật liên hệ độ trễ với khoảng cách và giải thích được vì sao lần này ta không thấy dấu vết ấy.

## Trang này đã đổi gì

- 2026-12-29: Bản đầu tiên. Phân biệt cách viết trong phần tóm tắt với con số T1 lấy từ bảng và giải thích độ trễ phụ thuộc vào hành trình thế nào.

## Giới hạn của trang này

Mình dựa vào thông tin được cung cấp về phần tóm tắt và bảng số liệu cùng với chương trình đã đăng ký, chưa tự mở lại được toàn văn bài báo. Mình chưa kiểm tra cách thiết bị ghi nhận tín hiệu hay dựng lại diễn biến vụ nổ. Nếu độ trễ tăng theo bình phương năng lượng chẳng hạn, ta cần một phép thử riêng.

## Đọc tiếp

Để hình dung chuyển động của một vật so với người quan sát, bạn có thể đọc về không gian và thời gian ([tiếng Anh](/space-and-time/), [tiếng Việt](/vi/space-and-time/)). Bài về thuyết tương đối ([tiếng Anh](/relativity/), [tiếng Việt](/vi/relativity/)) giải thích vì sao khi so tốc độ ta phải để ý cả cách đo thời gian.

- Nếu mới làm quen với vật lý, bạn có thể đọc về giới hạn tốc độ ([tiếng Anh](/faster-than-light/), [tiếng Việt](/vi/faster-than-light/)).
- Nếu đã học vật lý phổ thông, thử tăng cả độ chênh năng lượng lẫn mẫu số lên gấp đôi trong hình. Vì sao khoảng cách giữa hai thời điểm đến vẫn như cũ?
- Nếu đã học vật lý đại học, hãy so [đề xuất ban đầu về cách dùng giờ đến của tia gamma](https://arxiv.org/abs/astro-ph/9712103) với đại lượng mà LHAASO đặt giới hạn trong Bảng I.
