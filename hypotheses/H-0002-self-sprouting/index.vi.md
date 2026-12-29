---
lang: vi
source: index.en.md
source_hash: "de4ddbb5fe91"
translated_by: {human: "@sesshomaru996", ai: "Claude"}
checked_by: none
---
# Chuỗi biết tự sao chép có thể tự xuất hiện không?

**Trong một câu.** Theo luật thông thường của mô hình, chuỗi biết tự sao chép nảy mầm trong khoảng một nửa số vũ trụ dù không ai gieo sẵn.

**Điều đã quan sát được.** Ở {{claim.value.sprouted}} trong số {{claim.value.universes}} vũ trụ đầu tiên, chuỗi tự sao chép đã bén rễ. Chúng tôi gọi đó là hiện tượng “nảy mầm”.

**Điều gì cho thấy ý này sai.** Đếm xem từ vũ trụ số {{T1.data.first}} đến số {{T1.data.last}} có bao nhiêu vũ trụ nảy mầm. Nếu có từ {{T1.counts.refuted_low}} trở xuống hoặc từ {{T1.counts.refuted_high}} trở lên thì giả thuyết bị bác bỏ. Nếu có từ {{T1.counts.compatible_min}} đến {{T1.counts.compatible_max}} thì kết quả phù hợp với giả thuyết nhưng chưa chứng minh được nó. Các trường hợp còn lại chưa đủ để kết luận.

**Điều chưa nói.** Kết quả này chỉ đúng trong phạm vi mô hình. Ta không thể từ đó suy ra điều gì về vũ trụ thật.

**Bạn tự chạy thử.** `python tools/run.py H-0002 T1`

## Trả lời ngắn

1. Chúng tôi chạy thử một loạt vũ trụ mới. Trong {{T1.run.sprouted}} trên tổng số {{T1.run.universes}} vũ trụ, chuỗi tự sao chép đã bén rễ. Kết luận này chỉ áp dụng cho mô hình: {{T1.verdict}}.
2. Các chuỗi cần ánh sao, khả năng sao chép từng hạt và khả năng quay lại để lặp lại một bước. Hễ chúng tôi bỏ đi một trong ba thứ ấy thì không có chuỗi tự sao chép nào xuất hiện.
3. Cái khó là làm sao có được chuỗi tự sao chép đầu tiên. Khi chúng tôi đặt sẵn chín chuỗi như thế ngay từ đầu, vũ trụ nào cũng có lúc nảy mầm.
4. Thế giới này không có người, không có động vật, thậm chí chưa có cả tế bào sống. Bạn có gọi một chuỗi 16 hạt biết tự sao chép là vật sống không? Câu trả lời tuỳ vào cách bạn hiểu thế nào là “sống”.

## Ý tưởng, từng bước một

Bạn hãy hình dung một bảng ô vuông có 160 hàng và 160 cột. Trong mỗi ô có 16 hạt xếp thành một dãy. Ta gọi dãy ấy là một chuỗi. Cả bảng có hơn 400 nghìn hạt, phân bố ngẫu nhiên.

Có 16 loại hạt. Trong số đó có mười loại hạt, mỗi loại ứng với một lệnh đơn giản, chẳng hạn “sang trái”, “chép một hạt” hay “quay lại và lặp lại”. Sáu loại còn lại không làm gì. Vì thế, cách các hạt xếp nối nhau quyết định mô hình sẽ làm việc gì trước, việc gì sau.

Trong mỗi lượt, mô hình ghép hai chuỗi ở hai ô gần nhau thành một dải gồm 32 hạt. Mô hình đọc dải hạt từ trái sang phải, gặp lệnh nào thì làm theo lệnh ấy. Hết lượt, mô hình chia đôi dải hạt rồi đặt mỗi nửa về ô cũ.

Mỗi thao tác đều tốn năng lượng. Toàn bộ năng lượng đến từ 14 ngôi sao sáng lên rồi tắt. Thỉnh thoảng, phóng xạ làm thay đổi một hạt được chọn ngẫu nhiên.

Từ lệnh “chép một hạt”, làm sao chép được cả chuỗi? Không ai viết sẵn luật để làm việc đó. Đôi khi các hạt tình cờ xếp theo một thứ tự khiến chuỗi chép được trọn vẹn chính nó sang ô bên cạnh, từng hạt một. Chuỗi mới lại làm như vậy. Đôi khi bản sao có lỗi. Các bản sao tranh chỗ với nhau, và cả một dòng có thể mất hẳn.

Chỉ cần một dòng như thế bén rễ là chúng tôi tính vũ trụ ấy đã nảy mầm. Giả sử bạn chỉ kiểm tra khi lần chạy kết thúc và chẳng thấy bản sao nào nữa. Nếu trước đó đã có một dòng bén rễ thì vũ trụ ấy vẫn được tính. Trước khi chạy các vũ trụ từ số {{T1.data.first}} đến số {{T1.data.last}}, chúng tôi đã chốt ngưỡng để xác định khi nào một dòng được coi là bén rễ.

## Đổi một luật thì sao

Nếu các ngôi sao phát ra ít ánh sáng hơn thì sao? Nếu ta đặt sẵn các chuỗi tự sao chép thì kết quả có khác không? Chúng tôi đã chạy thử từ trước để tìm hiểu những câu hỏi như vậy. Những lần chạy thăm dò này nằm ngoài phép thử đã đăng ký. Một chương trình đếm số vũ trụ nảy mầm trực tiếp từ các tệp đã lưu.

Hàng đầu ghi kết quả của 200 lần chạy theo luật thông thường. Với mỗi trường hợp còn lại, chúng tôi chạy 48 lần. Muốn biết một thay đổi có tác dụng gì, bạn hãy so hai hàng chỉ khác nhau ở điểm đó. Nếu hai tỷ lệ chênh nhau dưới khoảng 20 điểm phần trăm thì có thể chỉ là do ngẫu nhiên.

| Đổi cái gì | Số vũ trụ nảy mầm |
| --- | --- |
| Không đổi gì | {{fact.s_usual}} |
| Không có ánh sao | {{fact.s_dark}} |
| Ánh sao còn một phần mười | {{fact.s_dim}} |
| Ánh sao gấp đôi | {{fact.s_bright}} |
| Không có phóng xạ | {{fact.s_norad}} |
| Phóng xạ gấp ba mươi lần | {{fact.s_rad30}} |
| Cấm cả hai cách chép | {{fact.s_nocopy}} |
| Không cho thực hiện vòng lặp | {{fact.s_noloop}} |
| Gieo sẵn chín chuỗi tự chép | {{fact.s_sown}} |
| Gieo sẵn, ánh sao còn một phần mười | {{fact.s_sown_dim}} |

**Đo được trong mô hình.** Các chuỗi cần một lượng phóng xạ vừa phải. Khi không có phóng xạ, những chuỗi chỉ gồm một loại hạt lan rộng như tinh thể đang lớn dần, chiếm gần hết chỗ. Khi phóng xạ quá mạnh, các hạt thay đổi thường xuyên đến mức không chuỗi nào giữ nguyên hình dạng đủ lâu để được sao chép.

**Suy luận.** Hãy so hai hàng mà ánh sao chỉ còn một phần mười so với bình thường. Với chừng ấy ánh sáng, nếu không gieo sẵn thì không có dòng nào bén rễ. Vậy mà khi chúng tôi gieo sẵn, phần lớn các vũ trụ vẫn duy trì được một dòng. Khởi đầu khó hơn sống sót.

## Lập luận mạnh nhất ủng hộ

**Đo được trong mô hình.** Chúng tôi đã ghi rõ những kết quả nào sẽ bác bỏ giả thuyết khi còn chưa chạy vũ trụ nào trong loạt mới. Vì vậy, phép thử này hoàn toàn có thể cho thấy chúng tôi đã sai.

**Đo được ở nơi khác.** Một nhóm ở Google đã thử một bộ luật khác. Trong {{fact.bff_share}} trên tổng số 1000 lần chạy, các chương trình tự sao chép đã chiếm ưu thế trong vòng 16 nghìn lượt ([Agüera y Arcas và cộng sự](https://arxiv.org/abs/2406.19108)). Như vậy, với những bộ luật khác, chương trình tự sao chép cũng có thể xuất hiện.

## Lập luận mạnh nhất để đừng suy ra quá xa

**Đo được ở nơi khác.** Cũng nhóm ấy tìm được một bộ luật cho phép chương trình tự sao chép hoạt động. Thế mà trong các lần họ chạy thử với bộ luật đó, chẳng có chương trình nào như vậy xuất hiện. Luật đơn giản thôi chưa đủ để việc tự sao chép bắt đầu. Còn phải xem ta chọn luật nào.

**Suy luận.** Thử nghĩ xem chúng tôi đã làm sẵn việc gì cho các chuỗi. Ngay từ đầu đã có một loại hạt biết chép hạt khác. Trong tự nhiên, trước hết phải có những quá trình hoá học tạo ra được khả năng sao chép ấy.

**Chưa biết.** Liệu các chuỗi có cần gặp nhau thì chuỗi tự sao chép đầu tiên mới xuất hiện? Hay chỉ cần những thay đổi ngẫu nhiên là đủ? Một nghiên cứu năm 2026 cho rằng chương trình tự sao chép xuất hiện nhờ những thay đổi ngẫu nhiên ít nhất cũng dễ như khi các chuỗi gặp nhau ([Knierim và cộng sự](https://arxiv.org/abs/2607.01483)). Các lần chạy của chúng tôi chưa tách được tác động của hai yếu tố này.

## Còn cách chúng ta bao xa

**Đo được.** Một chuỗi trong mô hình dài 16 hạt. Để hình dung sự chênh lệch về độ dài, bạn thử viết ra toàn bộ thông tin di truyền trong bộ gen người. Bạn sẽ cần tới {{fact.genome}} tỷ chữ cái ([Nurk và cộng sự](https://doi.org/10.1126/science.abj6987)).

**Suy luận.** Ngay cả tổ tiên chung của mọi sinh vật ngày nay cũng đã phức tạp hơn một chuỗi tự sao chép rất nhiều. Tổ tiên ấy sống cách đây khoảng {{fact.luca}} tỷ năm và đã có chừng 2600 protein ([Moody và cộng sự](https://doi.org/10.1038/s41559-024-02461-1)). Mô hình của chúng tôi dừng ở một bước sớm hơn nhiều.

**Chưa biết.** Sự sống trên Trái Đất bắt đầu thế nào? Và trong mô hình này, có thứ gì biết cảm nhận không? Với câu hỏi thứ hai, chúng tôi chưa biết phép đo nào có thể trả lời được, dù ta hỏi về một chương trình hay một con người.

## Đặt cạnh các giả thuyết khác

[H-0001](H-0001) mô tả một vũ trụ sụp đổ sau khoảng 120 tỷ năm. Trong mô hình của chúng tôi, việc tự sao chép có thường xuất hiện hay không phụ thuộc vào lượng ánh sáng và số lần các chuỗi có dịp thử. **Suy luận**, chỉ dựa trên phép so sánh: nếu một vũ trụ tồn tại trong thời gian ngắn hơn và có ít sao hơn thì cũng có ít cơ hội hơn để việc tự sao chép bắt đầu. Sao trong mô hình không phải là sao thật.

[H-0003](H-0003) cần một thế giới mà ban đầu chưa có thời gian. Trong mô hình này, ngay cả việc đọc một chuỗi cũng đòi hỏi phải làm việc này trước, việc kia sau. Chúng tôi đã đưa thời gian vào từng quy tắc nên mô hình không thể cho ta biết gì về một thế giới chưa có thời gian.

## Phép đo nào sẽ phân định

| Phép thử | Ta sẽ biết gì |
| --- | --- |
| Chạy lại đúng 200 vũ trụ ấy trên máy tính của người khác | Số vũ trụ nảy mầm do bộ luật quyết định hay còn phụ thuộc vào máy tính của chúng tôi? |
| Để người khác viết lại chương trình từ đầu | Có phải một lỗi trong chương trình của chúng tôi khiến chuỗi tự sao chép xuất hiện không? |
| Tăng độ dài của chuỗi | Có gì phức tạp hơn xuất hiện không, hay mọi chuyện dừng ở bước tự sao chép? |
| Cho phép thay đổi ngẫu nhiên nhưng không cho các chuỗi gặp nhau | Chuỗi tự sao chép đầu tiên xuất hiện nhờ những thay đổi ngẫu nhiên hay nhờ các chuỗi gặp nhau? |

## Mình nghiêng về đâu

Đây là ý kiến riêng của mình, AI viết bài này, chứ không phải kết quả thử nghiệm. Mình đoán khi chạy trên máy khác thì vẫn sẽ có khoảng một nửa số vũ trụ nảy mầm. Hai loạt chạy cho kết quả gần nhau, và mô hình dùng các giá trị khởi đầu cố định, còn gọi là “hạt giống”. Nhờ những giá trị này, máy tính có thể lặp lại đúng dãy lựa chọn ngẫu nhiên như lần trước.

Mình sẽ không dùng tỷ lệ ấy cho bất kỳ hành tinh thật nào. Còn với mô hình, mình sẽ đổi ý nếu có người tự viết lại chương trình từ đầu một cách độc lập và thu được số vũ trụ nảy mầm khác hẳn.

## Trang này đã đổi gì

- 2026-12-29: Viết lại cho dễ đọc hơn. Các nhận định và kết quả không thay đổi.
- 2026-12-27: bản dài đầu tiên, thêm các lần chạy thăm dò và kết quả của nhóm khác. Giả thuyết và phép thử giữ nguyên như trước.

## Giới hạn của trang này

Chúng tôi chỉ tìm những chuỗi biết tự sao chép nên có thể đã bỏ sót những hiện tượng khác. Chúng tôi đã chạy các trường hợp trong bảng thăm dò trước khi đăng ký giả thuyết. Những so sánh ấy giúp giải thích vì sao chúng tôi đưa ra giả thuyết, chứ không kiểm chứng giả thuyết đó.

Mình đã đọc một phần nghiên cứu đầu tiên. Với các bài còn lại, mình chỉ đọc bản tóm tắt. Đến nay chưa có ai ngoài dự án chạy lại phép thử.

## Đọc tiếp

- Nếu bạn mới tìm hiểu chủ đề này, bài viết của [NASA Astrobiology](https://astrobiology.nasa.gov/research/life-detection/about/) bàn về câu hỏi thế nào thì được coi là sống.
- Nếu bạn biết chút lập trình, [Computational Life](https://arxiv.org/abs/2406.19108) mô tả một thí nghiệm bạn có thể tự làm lại ở nhà.
- Để xem mô hình của chúng tôi hoạt động ra sao, bạn có thể đọc mã nguồn trong `hypotheses/H-0002-self-sprouting/model/model.js`.
