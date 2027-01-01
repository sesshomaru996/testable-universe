---
lang: vi
source: index.en.md
source_hash: "b742b988324f"
translated_by: {human: "@sesshomaru996", ai: "Claude"}
checked_by: none
---
# Chuỗi biết tự sao chép có thể tự xuất hiện không?

**Đọc trong một phút.** Hãy hình dung những dãy hạt xếp trên một cái khay. Có hạt mang lệnh chuyển chỗ, có hạt bảo chép một hạt khác, có hạt bảo quay lại để lặp. Đôi khi các hạt trong mô hình tình cờ xếp đúng thứ tự để cả dãy tự chép từng hạt của mình. Các bản sao lại có thể tự chép tiếp, dù ban đầu chẳng ai đặt sẵn chuỗi nào biết làm việc đó. Với bộ luật này, phép thử đếm xem có bao nhiêu vũ trụ xuất hiện một dòng bản sao lan đủ rộng và nối tiếp đủ thế hệ để bén rễ. Câu trả lời chỉ nói về thế giới giả lập, chứ không cho biết sự sống đã bắt đầu thế nào.

**Trong một câu.** Theo luật thông thường của mô hình, chuỗi biết tự sao chép nảy mầm trong khoảng một nửa số vũ trụ dù không ai gieo sẵn.

**Điều đã quan sát được.** Trong thế giới do máy tính dựng lên, mỗi chuỗi là một dãy hạt. Khi một dòng bản sao chiếm đủ chỗ, sinh ra đủ bản sao và nối tiếp đủ thế hệ, ta nói dòng ấy đã bén rễ. Lúc đó, ta tính cả vũ trụ ấy là đã “nảy mầm”. Trong số {{claim.value.universes}} vũ trụ đầu tiên của mô hình, có {{claim.value.sprouted}} vũ trụ nảy mầm.

**Điều gì cho thấy ý này sai.** Đếm xem từ vũ trụ số {{T1.data.first}} đến số {{T1.data.last}} có bao nhiêu vũ trụ nảy mầm. Nếu có từ {{T1.counts.refuted_low}} trở xuống hoặc từ {{T1.counts.refuted_high}} trở lên thì giả thuyết bị bác bỏ. Nếu có từ {{T1.counts.compatible_min}} đến {{T1.counts.compatible_max}} thì kết quả phù hợp với giả thuyết nhưng chưa chứng minh được nó. Các trường hợp còn lại chưa đủ để kết luận.

**Điều chưa nói.** Những con số này chỉ nói về mô hình trên máy tính. Ta không thể từ đó suy ra điều gì về vũ trụ thật.

**Bạn tự chạy thử.** Từ thư mục chính của dự án, chạy `python tools/run.py H-0002 T1`.

## Trả lời ngắn

1. Trong đợt mới, chúng tôi chạy {{T1.run.universes}} vũ trụ. Có {{T1.run.sprouted}} vũ trụ có dòng bén rễ. Kết luận này chỉ áp dụng cho mô hình: {{T1.verdict}}.
2. Trong các đợt chạy trước, mỗi đợt chúng tôi chỉ thay đổi một thứ. Khi tắt ánh sao, cấm cả hai cách chép một hạt hoặc bỏ lệnh quay lại để lặp, không có dòng nào bén rễ trong các đợt đó.
3. Khó nhất là có được chuỗi tự sao chép đầu tiên. Khi chúng tôi giữ luật thông thường và đặt sẵn chín chuỗi như thế từ sớm, vũ trụ nào trong đợt đó cũng có lúc nảy mầm.
4. Thế giới này không có người, động vật hay cả tế bào sống. Một dãy 16 hạt biết tự sao chép thì đã được coi là sống chưa? Còn tuỳ bạn hiểu thế nào là “sống”.

## Ý tưởng, từng bước một

Hãy hình dung một cái khay chia thành ô vuông, 160 ô theo chiều ngang và 160 ô theo chiều dọc. Mỗi ô giữ một chuỗi 16 hạt. Lúc đầu, máy tính chọn ngẫu nhiên các hạt. Cả khay có hơn 400 nghìn hạt. Hình ảnh những hạt nằm trong khay chỉ giúp ta hình dung cách sắp xếp; chúng là những phần tử trong mô hình chứ không phải vật chất thật.

Bạn cứ tưởng tượng có hạt mang một mẩu giấy ghi “sang trái”, hạt khác ghi “chép một hạt”, hạt khác nữa ghi “quay lại làm thêm một lượt”. Mười trong số 16 loại hạt có tác dụng như những mẩu giấy ấy. Sáu loại còn lại không ra lệnh gì. Đổi thứ tự các hạt có thể khiến máy tính làm việc khác. Lệnh chép có hai loại: một loại chép từ vị trí đánh dấu thứ nhất sang vị trí thứ hai, loại kia chép theo chiều ngược lại.

Khi chọn hai ô gần nhau có đủ năng lượng, máy tính nối đuôi hai chuỗi thành một dải 32 hạt. Máy bắt đầu đọc từ bên trái và gặp lệnh nào thì làm theo lệnh ấy. Có lệnh đưa máy quay lại để lặp một đoạn đã đọc. Khi ngừng đọc, máy chia đôi dải hạt rồi trả mỗi nửa về ô cũ.

[Nối hai chuỗi và xem máy chép một hạt](#figure-tape)

Đọc mỗi hạt tốn một ít năng lượng. Nếu hết năng lượng thì máy ngừng đọc. Toàn bộ năng lượng trong mô hình đến từ 14 ngôi sao, mỗi sao sáng một thời gian rồi tắt. Mô hình gọi một tác động khác là phóng xạ: thỉnh thoảng máy chọn ngẫu nhiên một hạt rồi gán cho nó một loại cũng chọn ngẫu nhiên.

Thử tưởng tượng lệnh “chép một hạt” được thực hiện nhiều lần, mỗi lần ở một vị trí khác. Đôi khi các hạt tình cờ xếp theo thứ tự giúp cả dãy tự chép từng hạt của mình sang một ô gần đó. Không ai viết riêng một lệnh “chép cả chuỗi”. Chuỗi mới cũng có thể tự chép tiếp. Bản sao có khi bị lỗi, lấn chỗ nhau hoặc biến mất hẳn.

Hãy hình dung một cây gia phả: bản sao này sinh ra bản sao khác, có nhánh lại mất đi. Ví dụ chỉ giống đến đó; ở đây mỗi nhánh gồm các chuỗi trên khay. Ta tính mỗi vũ trụ một lần nếu từng có một dòng đạt đủ điều kiện bén rễ. Giả sử lúc kết thúc bạn không còn thấy bản sao nào: vũ trụ ấy vẫn được tính nếu trước đó từng có dòng bén rễ. Chúng tôi đã chốt các điều kiện này trước khi chạy các vũ trụ từ số {{T1.data.first}} đến số {{T1.data.last}}.

### Từ đâu ra: số hạt trong khay và trên dải

Khay có 160 hàng, mỗi hàng 160 ô và mỗi ô có 16 hạt. Nhân ba số ấy ta được 409 600 hạt, tức là “hơn 400 nghìn”. Hai nửa của dải có 16 hạt mỗi nửa, cộng lại được 32. Kích thước khay và độ dài mỗi chuỗi đều do người viết mô hình chọn.

### Từ đâu ra: cách hiểu các số đếm

Để bén rễ, một dòng phải từng chiếm đồng thời ít nhất 1 phần trăm số ô, tạo ra tổng cộng ít nhất 200 bản sao và nối tiếp được ít nhất 10 thế hệ. Cứ thêm một mắt xích trong dãy các bản sao thì thêm một thế hệ. Bản sao không cần khớp hoàn toàn: mô hình có thể tính chuỗi trùng ít nhất 14 trong số 16 vị trí, kể cả khi đọc ngược, nhưng không tính những mẫu quá đơn giản vào số bản sao. Đây là quy tắc đếm của mô hình, không phải định nghĩa sự sống.

Một nửa của 200 là 100. Đợt đầu có ít hơn đúng một vũ trụ nảy mầm, nên giả thuyết nói “khoảng một nửa”. Phép thử chấm điểm dựa vào độ chênh giữa đợt mới và đợt đầu. Gọi số vũ trụ nảy mầm ở đợt mới là `k`: lấy độ chênh so với 99, bình phương rồi chia cho một số cố định, ta được `{{T1.statistic}}`. Chênh 19 thì điểm vẫn dưới 4; chênh 20 thì điểm vừa vượt 4. Chênh 29 thì điểm vẫn dưới 9; chênh 30 thì điểm vừa vượt 9. Từ đó ra các mốc ở đầu bài. Ta dùng cách chấm và các ngưỡng của phép thử đã đăng ký. Chúng được chọn trước, chứ không rút ra từ kết quả đợt chạy mới.

## Đổi một luật thì sao

Nếu các ngôi sao chiếu yếu hơn thì sao? Nếu đặt sẵn vài chuỗi biết tự chép để dòng ấy có cơ hội bén rễ sớm hơn thì sao? Chúng tôi thử những thay đổi đó trong các đợt chạy thăm dò, tách khỏi phép thử đã đăng ký. Một chương trình đếm các vũ trụ nảy mầm từ những tệp đã lưu trong các đợt chạy ấy.

Hàng đầu là 200 lần chạy theo luật thông thường. Mỗi trường hợp còn lại có 48 lần chạy. Mỗi ô kết quả cho biết bao nhiêu vũ trụ nảy mầm trên tổng số vũ trụ đã chạy. Muốn xem một thay đổi có tác dụng gì, hãy so hai hàng chỉ khác nhau ở điểm ấy. Đổi hai tỉ lệ sang phần trăm rồi trừ nhau, ta được độ chênh tính bằng điểm phần trăm. Khi so hai nhóm cùng có 48 lần chạy, mức chênh dưới khoảng 20 điểm phần trăm có thể chỉ là do ngẫu nhiên.

| Đổi cái gì | Số vũ trụ nảy mầm |
| --- | --- |
| Không đổi gì | {{fact.s_usual}} |
| Không có ánh sao | {{fact.s_dark}} |
| Ánh sao còn một phần mười | {{fact.s_dim}} |
| Ánh sao gấp đôi | {{fact.s_bright}} |
| Không có phóng xạ | {{fact.s_norad}} |
| Phóng xạ gấp ba mươi lần | {{fact.s_rad30}} |
| Cấm cả hai cách chép | {{fact.s_nocopy}} |
| Bỏ lệnh quay lại để lặp | {{fact.s_noloop}} |
| Đặt chín chuỗi tự chép từ sớm | {{fact.s_sown}} |
| Gieo sẵn, ánh sao còn một phần mười | {{fact.s_sown_dim}} |

**Đo được trong mô hình.** Khi không có phóng xạ thì ít vũ trụ nảy mầm hơn. Khi phóng xạ mạnh gấp ba mươi lần mức thường, không vũ trụ nào nảy mầm trong đợt chạy đó. Lúc không có phóng xạ, các chuỗi đơn giản có khi lan ra chiếm phần lớn khay. Hãy hình dung tinh thể lớn dần bằng cách lặp đi lặp lại cùng một mẫu. Hai bên chỉ giống nhau ở cách lặp mẫu, chứ không phải ở quá trình hoá học. Khi phóng xạ mạnh, các hạt đổi thường xuyên nên một chuỗi có thể hỏng trước khi được chép.

**Suy luận.** Hãy so hai hàng có lượng ánh sao bằng một phần mười mức thường. Nếu không gieo sẵn thì không dòng nào bén rễ. Khi đặt sẵn chuỗi tự chép ở cùng mức ánh sáng ấy, đa số vũ trụ có một dòng sống sót đủ lâu để bén rễ. Trong hai đợt này, tự khởi đầu khó hơn sống sót đến lúc bén rễ.

### Từ đâu ra: chín chuỗi và độ chênh ước chừng giữa hai hàng

Chương trình dùng cho các đợt trước đặt mỗi chuỗi vào một ô, trong một vùng rộng ba ô, dài ba ô, với ô sáng nhất ở giữa. Như vậy có chín chuỗi. Máy đặt chúng khi lần chạy đã đi được một phần mười chặng đường, cho chúng cơ hội bén rễ sớm chứ không chờ chúng tự xuất hiện.

Hãy hình dung hai lượt tung đồng xu, mỗi lượt tung 48 lần. Dùng cùng một đồng xu thì tỉ lệ mặt ngửa ở hai lượt vẫn thường khác nhau. Để ước chừng độ chênh, ta giả sử các lần tung không ảnh hưởng lẫn nhau và hai mặt dễ xuất hiện như nhau. Lấy căn bậc hai của tổng số lần tung rồi chia đôi cho ta một mức dao động điển hình của độ chênh tính theo số lần ra mặt ngửa. Chia tiếp cho 48 để đưa về tỉ lệ trên mỗi lượt. Ta được khoảng 10 điểm phần trăm; gấp đôi lên là khoảng 20. Ở đây ta dùng quy tắc căn bậc hai cho các lần thử độc lập mà không chứng minh. Các lần chạy mô hình chưa chắc thoả những giả định ấy. Con số này chỉ giúp hình dung độ chênh do may rủi, chứ không phải mốc kết luận của phép thử đã đăng ký.

## Lập luận mạnh nhất ủng hộ

**Đo được trong mô hình.** Số vũ trụ nảy mầm ở đợt mới nằm trong khoảng phù hợp với giả thuyết mà chúng tôi đã chốt trước khi chạy. Cũng theo các mốc ấy, giả thuyết có thể bị bác bỏ nếu số vũ trụ nảy mầm thấp hơn hoặc cao hơn hẳn đợt đầu.

**Đo được ở nơi khác.** Một nhóm ở Google thử một bộ luật khác. Mỗi chương trình của họ là một chuỗi lệnh cho máy tính. Trong {{fact.bff_share}} trên tổng số 1000 lần chạy, các chương trình tự sao chép đã chiếm ưu thế trong vòng 16 nghìn lượt ([Agüera y Arcas và cộng sự](https://arxiv.org/abs/2406.19108)). Vậy không chỉ bộ luật của chúng tôi mới cho phép chương trình tự sao chép xuất hiện.

### Từ đâu ra: tỉ lệ trong mô hình của Google

Hình trong bài nghiên cứu cho biết tỉ lệ số lần chạy mà chương trình tự sao chép đã chiếm ưu thế tính đến lượt đó. Viết theo phần trăm là biểu diễn tỉ lệ ấy trên thang từ 0 đến 100. Chúng tôi dùng tỉ lệ đã được ghi lại và cách nhóm nghiên cứu xác định thế nào là chiếm ưu thế. Chúng tôi không chạy lại mô hình của họ cho bài này.

## Lập luận mạnh nhất để đừng suy ra quá xa

**Đo được ở nơi khác.** Cũng nhóm ấy tìm được một bộ luật cho phép chương trình tự sao chép hoạt động, nhưng không thấy chương trình nào như thế xuất hiện trong các lần chạy với bộ luật đó. Một bộ luật có thể cho phép sao chép mà vẫn không khiến chương trình tự sao chép xuất hiện. Kết quả còn tuỳ vào bộ luật ta chọn.

**Suy luận.** Mô hình đã làm sẵn một việc cho các chuỗi: ngay từ đầu, một số loại hạt đã đóng vai trò lệnh chép. Ngoài tự nhiên, vật chất biến đổi khi các chất tương tác với nhau. Khả năng tạo ra dù chỉ một bản sao như thế cũng phải nảy sinh từ những quá trình hoá học đó.

**Chưa biết.** Liệu các chuỗi phải gặp nhau thì chuỗi đầu tiên mới biết tự chép? Hay những thay đổi ngẫu nhiên cũng đủ để xếp các lệnh theo một thứ tự có ích? Một nghiên cứu năm 2026 cho rằng những thay đổi ngẫu nhiên có thể làm chương trình tự sao chép xuất hiện ít nhất cũng dễ như khi các chuỗi gặp nhau ([Knierim và cộng sự](https://arxiv.org/abs/2607.01483)). Những lần chạy của chúng tôi chưa tách được tác động của hai yếu tố.

## Còn cách chúng ta bao xa

**Đo được.** Một chuỗi trong mô hình dài 16 hạt. Để hình dung sự chênh lệch, hãy thử viết ra một bộ đầy đủ ADN người, tức chất mang thông tin di truyền. Ta gọi đó là một bộ gen. Trình tự bộ gen người hoàn chỉnh mà [Nurk và cộng sự](https://doi.org/10.1126/science.abj6987) công bố dài {{fact.genome}} tỷ chữ cái.

**Suy luận.** Lần theo các thế hệ về quá khứ, ta sẽ gặp một tổ tiên chung của mọi sinh vật ngày nay. Ngay cả tổ tiên ấy cũng phức tạp hơn chuỗi tự chép rất nhiều. Tổ tiên này sống cách đây khoảng {{fact.luca}} tỷ năm và đã có chừng 2600 protein, tức những phân tử đảm nhiệm nhiều việc trong tế bào sống ([Moody và cộng sự](https://doi.org/10.1038/s41559-024-02461-1)). Mô hình chỉ tìm hiểu một bước sớm hơn nhiều, rất xa mức phức tạp ấy.

**Chưa biết.** Sự sống trên Trái Đất bắt đầu thế nào? Và trong mô hình này, có thứ gì biết cảm nhận không? Với câu hỏi thứ hai, chúng tôi chưa biết phép đo nào có thể trả lời được, dù ta hỏi về một chương trình hay một con người.

### Từ đâu ra: thời điểm tổ tiên chung sống và số protein

Không ai đo trực tiếp được tổ tiên ấy. Các nhà nghiên cứu dựa vào dấu vết còn thấy ở sinh vật ngày nay để ước tính tổ tiên ấy sống vào lúc nào và đã có những gì. Ở đây chúng tôi dùng các ước tính trong bản tóm tắt bài nghiên cứu, chứ không tự tính lại. Mốc thời gian và số protein phụ thuộc vào cách nhóm nghiên cứu dựng lại bức tranh về tổ tiên đó.

## Đặt cạnh các giả thuyết khác

[H-0001](H-0001) mô tả một vũ trụ co sụp hoàn toàn khi được khoảng 120 tỷ năm tuổi, tính từ thời kỳ rất nóng ban đầu gọi là Vụ Nổ Lớn. Trong mô hình của chúng tôi, việc tự sao chép có thường xuất hiện hay không phụ thuộc vào lượng ánh sáng và số lần các chuỗi có cơ hội thử. **Suy luận**, chỉ dựa trên phép so sánh: nếu một vũ trụ tồn tại ngắn hơn và cũng có ít sao hơn, việc tự sao chép có thể ít có cơ hội bắt đầu hơn. Sao trong mô hình chỉ là nguồn năng lượng trong chương trình, nên phép so sánh không cho ta dự đoán về sao thật hay sự sống thật.

[H-0003](H-0003) cần một thế giới mà ban đầu chưa có thời gian. Trong mô hình này, ngay cả việc đọc một chuỗi cũng phải làm việc này trước, việc kia sau. Các luật đã giả định có trước có sau, nên mô hình không thể cho ta biết gì về một thế giới chưa có thời gian.

### Từ đâu ra: thời gian đến khi vũ trụ sụp đổ

Mốc 120 tỷ năm thuộc về kịch bản ở trang kia. Phép tính ở đó theo dõi vũ trụ giãn nở rồi sụp đổ theo quy luật mà giả thuyết đề xuất cho thứ thúc đẩy sự giãn nở. Bài này dùng lại con số ước tính của kịch bản ấy. Đó không phải số đo tuổi thọ của vũ trụ thật, cũng không phải con số tính từ các chuỗi tự sao chép.

## Phép đo nào sẽ phân định

| Phép thử | Ta sẽ biết gì |
| --- | --- |
| Chạy lại đúng 200 vũ trụ ấy trên máy tính của người khác | Số vũ trụ nảy mầm do bộ luật quyết định hay còn phụ thuộc vào máy tính của chúng tôi? |
| Để người khác viết lại chương trình từ đầu | Có phải một lỗi trong chương trình của chúng tôi khiến chuỗi tự sao chép xuất hiện không? |
| Tăng độ dài của chuỗi | Có gì phức tạp hơn xuất hiện không, hay mọi chuyện dừng ở bước tự sao chép? |
| Cho phép thay đổi ngẫu nhiên nhưng không cho các chuỗi gặp nhau, rồi thử khả năng sao chép của các chuỗi thu được bằng cách ghép với những chuỗi mới | Chỉ riêng thay đổi ngẫu nhiên có tạo ra được chuỗi biết tự sao chép không? |

## Mình nghiêng về đâu

Đây là ý kiến riêng của mình, AI viết bài này, chứ không phải kết quả thử nghiệm. Mình đoán khi chạy trên máy khác thì vẫn có khoảng một nửa số vũ trụ nảy mầm. Hai đợt chạy cho số đếm gần nhau. Mô hình cũng dùng các giá trị khởi đầu cố định, gọi là “hạt giống”, để máy tính có thể lặp lại đúng dãy lựa chọn ngẫu nhiên lần trước.

Mình sẽ không dùng tỷ lệ ấy cho bất kỳ hành tinh thật nào. Còn với mô hình, mình sẽ đổi ý nếu có người tự viết lại chương trình từ đầu một cách độc lập và thu được số vũ trụ nảy mầm khác hẳn.

## Trang này đã đổi gì

- 2027-01-01: Viết lại cho dễ đọc hơn, không thay đổi nhận định hay kết quả.
- 2026-12-29: Viết lại cho dễ đọc hơn. Các nhận định và kết quả không thay đổi.
- 2026-12-27: bản dài đầu tiên, thêm các lần chạy thăm dò và kết quả của nhóm khác. Giả thuyết và phép thử giữ nguyên như trước.

## Giới hạn của trang này

Chúng tôi chỉ tìm những chuỗi biết tự sao chép nên có thể đã bỏ sót những hiện tượng khác. Chúng tôi đã chạy các trường hợp trong bảng thăm dò trước khi đăng ký giả thuyết. Những so sánh ấy giúp giải thích vì sao chúng tôi đưa ra giả thuyết, chứ không kiểm chứng giả thuyết đó.

Mình đã đọc một phần nghiên cứu đầu tiên. Với các bài còn lại, mình chỉ đọc bản tóm tắt. Đến nay chưa có ai ngoài dự án chạy lại phép thử.

## Đọc tiếp

- Nếu bạn mới tìm hiểu chủ đề này, bài viết của [NASA Astrobiology](https://astrobiology.nasa.gov/research/life-detection/about/) bàn về câu hỏi thế nào thì được coi là sống.
- Nếu bạn biết chút lập trình, [Computational Life](https://arxiv.org/abs/2406.19108) mô tả một thí nghiệm bạn có thể tự làm lại ở nhà.
- Để xem mô hình của chúng tôi hoạt động ra sao, bạn có thể đọc mã nguồn trong `hypotheses/H-0002-self-sprouting/model/model.js`.
