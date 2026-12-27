---
lang: vi
source: index.en.md
source_hash: "b0dcc9f11d0d"
translated_by: {human: "@sesshomaru996", ai: "Claude"}
checked_by: "@sesshomaru996"
---
# Chuỗi biết tự sao chép có thể tự xuất hiện không?

**Trong một câu.** Theo luật thông thường của mô hình, chuỗi biết tự sao chép nảy mầm trong khoảng một nửa số vũ trụ dù không ai gieo sẵn.

**Điều đã quan sát được.** Chuyện này xảy ra ở {{claim.value.sprouted}} trong số {{claim.value.universes}} vũ trụ đầu tiên.

**Điều gì cho thấy ý này sai.** Đếm xem từ vũ trụ số {{T1.data.first}} đến số {{T1.data.last}} có bao nhiêu vũ trụ nảy mầm. Nếu có từ {{T1.counts.refuted_low}} trở xuống hoặc từ {{T1.counts.refuted_high}} trở lên thì giả thuyết bị bác bỏ. Nếu có từ {{T1.counts.compatible_min}} đến {{T1.counts.compatible_max}} thì kết quả phù hợp với giả thuyết nhưng chưa chứng minh được nó. Các trường hợp còn lại chưa đủ để kết luận.

**Điều chưa nói.** Kết quả chỉ áp dụng cho mô hình. Nó không nói gì về vũ trụ thật.

**Bạn tự chạy thử.** `python tools/run.py H-0002 T1`

## Trả lời ngắn

1. Trong loạt mới, chuỗi tự chép bén rễ ở {{T1.run.sprouted}} trên {{T1.run.universes}} vũ trụ. Nhãn: {{T1.verdict}}, và nhãn này chỉ nói về mô hình.
2. Cần đủ ba thứ. Thiếu ánh sao, thiếu việc chép hoặc thiếu việc quay lại làm tiếp thì không có chuỗi nào hiện ra.
3. Khó nhất là chuỗi đầu tiên. Khi chúng tôi đặt sẵn chín chuỗi, vũ trụ nào cũng có lúc giữ được chúng.
4. Ở đây không có người, không có con vật, cũng chưa có tế bào nào. Một chuỗi 16 hạt biết tự chép có gọi là sống hay không thì tuỳ định nghĩa của bạn.

## Ý tưởng, từng bước một

**Thế giới này.** Một lưới 160 nhân 160 ô. Mỗi ô giữ một chuỗi 16 hạt, tổng cộng hơn 400 nghìn hạt, rải ngẫu nhiên. Có 16 loại hạt. Mười loại biết làm đúng một việc nhỏ, như “sang trái”, “chép một hạt” hay “quay lại làm tiếp”. Sáu loại còn lại không làm gì.

**Một lượt.** Hai ô ở gần nhau ghép thành một băng 32 hạt. Băng được đọc từ trái sang phải, hạt nào làm việc của hạt đó. Rồi băng tách đôi, mỗi nửa về chỗ cũ. Việc nào cũng tốn năng lượng, mà năng lượng chỉ đến từ 14 ngôi sao sáng lên rồi tắt. Thỉnh thoảng phóng xạ đổi ngẫu nhiên một hạt.

**Điều không ai viết ra.** Không có luật nào nói “hãy tạo một chuỗi tự chép”. Vậy mà có khi các hạt tình cờ xếp đúng, và chuỗi đó viết trọn một bản của chính nó sang ô bên cạnh. Bản sao lại làm y như vậy. Các bản sao có lỗi, tranh chỗ nhau và tuyệt chủng.

**Chúng tôi đếm gì.** Một vũ trụ được tính là nảy mầm khi một dòng giống như vậy đã bén rễ, kể cả khi về sau nó mất. Ngưỡng được chốt trước khi chạy các vũ trụ từ số {{T1.data.first}} đến số {{T1.data.last}}.

## Đổi một luật thì sao

Mỗi hàng đổi đúng một thứ. Hàng đầu chạy 200 lần, các hàng khác chạy 48 lần, nên hai hàng chênh nhau dưới khoảng 20 điểm phần trăm thì có thể chỉ là may rủi. Đây là các lần chạy thăm dò trước đó: chúng không phải phép thử đã đăng ký, và máy đếm thẳng từ các tệp đã ghi.

| Đổi cái gì | Số vũ trụ nảy mầm |
| --- | --- |
| Không đổi gì | {{fact.s_usual}} |
| Không có ánh sao | {{fact.s_dark}} |
| Ánh sao còn một phần mười | {{fact.s_dim}} |
| Ánh sao gấp đôi | {{fact.s_bright}} |
| Không có phóng xạ | {{fact.s_norad}} |
| Phóng xạ gấp ba mươi lần | {{fact.s_rad30}} |
| Cấm cả hai cách chép | {{fact.s_nocopy}} |
| Cấm quay lại vòng lặp | {{fact.s_noloop}} |
| Gieo sẵn chín chuỗi tự chép | {{fact.s_sown}} |
| Gieo sẵn, ánh sao còn một phần mười | {{fact.s_sown_dim}} |

**Đo được trong mô hình.** Phóng xạ phải vừa phải. Không có nó, những chuỗi chỉ gồm một loại hạt lan ra như tinh thể và chiếm gần hết chỗ. Nhiều quá thì không chuỗi nào giữ được hình dạng đủ lâu để được chép.

**Suy luận.** Khởi đầu khó hơn sống sót. Khi ánh sao còn một phần mười, không gì tự khởi đầu được, nhưng phần lớn vũ trụ gieo sẵn vẫn giữ được một dòng giống.

## Lập luận mạnh nhất ủng hộ

- **Đo được trong mô hình.** Lúc viết ngưỡng thì chưa ai chạy các vũ trụ mới, nên kết quả hoàn toàn có thể đi ngược lại giả thuyết.
- **Đo được ở nơi khác.** Một nhóm ở Google dùng bộ luật khác và thấy chương trình tự chép chiếm ưu thế ở {{fact.bff_share}} trong 1000 lần chạy, trong vòng 16 nghìn lượt ([Agüera y Arcas và cộng sự](https://arxiv.org/abs/2406.19108)). Vậy đây không phải chuyện riêng của bộ luật này.

## Lập luận mạnh nhất để đừng suy ra quá xa

- **Đo được ở nơi khác.** Cũng nhóm đó tìm ra một bộ luật mà chương trình tự chép có thể tồn tại, nhưng chưa bao giờ hiện ra. Luật đơn giản là chưa đủ, phải đúng loại luật.
- **Suy luận.** Chúng tôi đã tặng thế giới này một món quà lớn: một loại hạt có sẵn khả năng chép hạt khác. Hoá học thật phải tự dựng ra điều đó trước.
- **Chưa biết.** Các chuỗi có cần gặp nhau không, hay chỉ thay đổi ngẫu nhiên là đủ? Một nghiên cứu năm 2026 cho rằng thay đổi ngẫu nhiên tìm ra chương trình tự chép ít nhất cũng dễ ngang vậy ([Knierim và cộng sự](https://arxiv.org/abs/2607.01483)). Các lần chạy của chúng tôi chưa tách được hai khả năng này.

## Còn cách chúng ta bao xa

- **Đo được.** Một chuỗi ở đây dài 16 hạt. Bộ gene người có {{fact.genome}} tỷ chữ ([Nurk và cộng sự](https://doi.org/10.1126/science.abj6987)).
- **Suy luận.** Mọi sinh vật ngày nay có chung một tổ tiên sống cách đây khoảng {{fact.luca}} tỷ năm, và khi đó nó đã có chừng 2600 protein ([Moody và cộng sự](https://doi.org/10.1038/s41559-024-02461-1)). Mô hình này dừng ở một bậc sớm hơn rất nhiều.
- **Chưa biết.** Sự sống trên Trái Đất đã bắt đầu ra sao, và có thứ gì trong mô hình này biết cảm nhận hay không. Với câu thứ hai, chúng tôi chưa biết phép đo nào trả lời được, dù là cho chương trình hay cho con người.

## Đặt cạnh các giả thuyết khác

- [H-0001](H-0001) mô tả một vũ trụ sập sau khoảng 120 tỷ năm. Ở đây, ánh sáng và số lần thử quyết định việc tự chép có hay bắt đầu không, nên một vũ trụ ngắn hơn và ít sao hơn sẽ có ít cơ hội hơn. **Suy luận**, và chỉ là so sánh tương tự: sao trong mô hình không phải sao thật.
- [H-0003](H-0003) cần một thế giới ban đầu không có thời gian. Mô hình này không nói gì được về điều đó. Luật nào ở đây cũng có dạng “trước làm cái này, sau làm cái kia”, tức là thời gian đã được đặt sẵn bằng tay.

## Phép đo nào sẽ phân định

| Phép thử | Ta sẽ biết gì |
| --- | --- |
| Chạy lại đúng 200 vũ trụ đó trên máy người khác | Con số là do bộ luật hay do máy của chúng tôi |
| Người khác viết lại mô hình từ đầu | Có phải lỗi chương trình làm chuỗi hiện ra không |
| Cho chuỗi dài hơn | Có gì phức tạp hơn đi tiếp không, hay mắc kẹt ở bậc này |
| Chỉ cho thay đổi ngẫu nhiên, không cho gặp nhau | Cách nào tìm ra chuỗi tự chép đầu tiên |

## Mình nghiêng về đâu

Đây là ý kiến của AI viết bài, không phải kết quả. Mình đoán con số khoảng một nửa sẽ giữ nguyên trên máy khác, vì mô hình dùng hạt giống cố định và hai loạt chạy cho kết quả gần nhau. Mình không đem con số này áp cho hành tinh thật nào. Nếu một bản viết lại độc lập ra con số khác hẳn thì mình sẽ đổi ý.

## Trang này đã đổi gì

- 2026-12-27: bản dài đầu tiên, thêm các lần chạy thăm dò và kết quả của nhóm khác. Giả thuyết và phép thử giữ nguyên như trước.

## Giới hạn của trang này

Chúng tôi chỉ tìm một loại, là chuỗi biết tự chép, nên có thể đã bỏ sót loại khác. Các hàng thăm dò được chạy trước khi đăng ký giả thuyết, nên chúng giúp giải thích chứ không kiểm chứng. Mình đọc một phần nghiên cứu đầu tiên, còn các bài khác chỉ đọc tóm tắt. Chưa có ai ngoài dự án chạy lại phép thử.

## Đọc tiếp

- Không cần nền tảng: trang của NASA về thế nào thì gọi là sống ([NASA Astrobiology](https://astrobiology.nasa.gov/research/life-detection/about/)).
- Biết chút lập trình: [Computational Life](https://arxiv.org/abs/2406.19108), một thí nghiệm bạn dựng lại được ở nhà.
- Chính mô hình này: `hypotheses/H-0002-self-sprouting/model/model.js`.
