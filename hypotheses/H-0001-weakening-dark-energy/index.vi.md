---
lang: vi
source: index.en.md
source_hash: "dc8bdfe4d46c"
translated_by: {human: "@sesshomaru996", ai: "Claude, Codex"}
checked_by: none
---
# Năng lượng tối yếu dần khi vũ trụ lớn lên

**Trong một câu.** Mỗi lần vũ trụ lớn gấp đôi, năng lượng tối mất một nửa giá trị hôm nay, nên một ngày nào đó vũ trụ phải ngừng nở rồi co lại.

**Điều gì cho thấy ý này sai.** {{T1.data.name}} và {{T2.data.name}}: bị bác nếu kém bản khớp nhất {{T1.refuted_if}} điểm.

**Điều chưa nói.** Quy luật này mô tả năng lượng tối sẽ yếu đi nhanh đến đâu, nhưng không giải thích vì sao.

**Bạn tự chạy thử.** `python tools/run.py H-0001 T1`

## Trả lời ngắn

1. Quy luật này khớp với số đo khoảng cách giữa các thiên hà đến mức nào? Nếu chỉ xét các khoảng cách ấy, quy luật này kém phương án khớp nhất {{T1.run.value}} điểm. Kết quả: {{T1.verdict}}.
2. Nếu dùng cùng quy luật ấy để giải thích cả ánh sáng từ thuở vũ trụ còn rất trẻ, mức chênh lệch tăng lên {{T2.run.value}} điểm. Kết quả: {{T2.verdict}}.
3. Liệu năng lượng tối có thay đổi không? Kết quả của một số khảo sát lớn nghiêng về khả năng đó. Các nhà vật lý dùng thang đo sigma để diễn tả mức độ thuyết phục của bằng chứng. Chưa khảo sát nào trong số này đạt 5 sigma, mức mà giới vật lý đòi hỏi trước khi công nhận một phát hiện.
4. Các phép thử ở đây xét một mức thay đổi cụ thể. Mỗi lần vũ trụ lớn gấp đôi, năng lượng tối mất đi một nửa giá trị hôm nay. Nếu bạn cho rằng năng lượng tối yếu đi chậm hơn thì đó là một giả thuyết khác, cần có phép thử riêng.

## Ý tưởng, từng bước một

Bạn hãy hình dung hai thiên hà cách nhau rất xa. Khi khoảng không ở giữa giãn ra, hai thiên hà cũng xa nhau hơn. Vậy vũ trụ có đang giãn nở ngày càng nhanh không? Năm 1998, các nhà thiên văn nhận thấy những ngôi sao nổ ở xa trông mờ hơn dự đoán. Qua đó, họ biết được rằng vũ trụ đang giãn nở ngày càng nhanh ([Riess và cộng sự](https://arxiv.org/abs/astro-ph/9805201)). Ta gọi thứ khiến vũ trụ giãn nở ngày càng nhanh là “năng lượng tối”. Chưa ai biết đó là gì.

Khi không gian giãn ra, năng lượng tối sẽ ra sao? Hãy hình dung cùng một lượng vật chất trải ra trong một thể tích ngày càng lớn. Bạn thử chọn một vùng có thể tích cố định. Tính trung bình, lượng vật chất trong đó giờ ít hơn trước. Ta nói mật độ vật chất giảm đi. Theo mô hình chuẩn, mật độ năng lượng tối vẫn giữ nguyên. Về lâu dài, năng lượng tối chiếm ưu thế và vũ trụ cứ thế nở mãi.

Quy luật trên trang này cho một câu trả lời khác. Ta lấy mật độ năng lượng tối hôm nay làm 1. Khi vũ trụ lớn gấp đôi so với hiện nay, mật độ ấy chỉ còn một nửa. Khi kích thước vũ trụ lại tăng gấp đôi, ta lại trừ đi một nửa mật độ **hôm nay**. Lần này, ta trừ vừa hết phần còn lại. Vậy khi vũ trụ lớn gấp bốn lần so với hiện nay, mật độ năng lượng tối bằng không.

Cứ tính tiếp như thế, mật độ sẽ chuyển sang giá trị âm. Lúc này, năng lượng tối kéo vào thay vì đẩy ra. Chẳng bao lâu, lực kéo khiến vũ trụ ngừng nở rồi bắt đầu co lại. Theo mô hình này, vũ trụ ngừng nở vào khoảng 60 tỷ năm sau Vụ Nổ Lớn và co sụp hoàn toàn vào khoảng 120 tỷ năm sau Vụ Nổ Lớn.

Để tiện so sánh, tuổi vũ trụ hiện nay theo ước tính của chúng ta là {{fact.age}} tỷ năm. Bản thân cách tính tuổi này cũng dựa trên giả định năng lượng tối không đổi. Bạn có thể dùng mô hình phía trên để so sánh hai viễn cảnh ấy.

## Vì sao có hai phép thử, và đọc thế nào

Trong công thức, x cho biết mỗi lần vũ trụ lớn gấp đôi, ta cộng thêm hay trừ đi bao nhiêu, tính theo mật độ năng lượng tối hôm nay. Nếu x âm thì mật độ giảm, x dương thì mật độ tăng, còn x bằng 0 thì mật độ không đổi. Theo quy luật đang xét, x bằng {{claim.value.x}}.

Ta cũng có thể thử thay đổi x để xem giá trị nào giúp cùng công thức ấy khớp nhất với số liệu quan sát. Bảng dưới đây ghi lại giá trị x khớp nhất ấy. Nhìn vào cột cuối, bạn sẽ biết giả thuyết kém phương án khớp nhất bao nhiêu điểm. Với mức chênh {{T1.compatible_if}} điểm, ta vẫn có thể xét tiếp giả thuyết này. Nếu chênh {{T1.refuted_if}} điểm thì ta loại giả thuyết. Ngay cả khi công thức khớp rất sát với số liệu, ta cũng chưa thể kết luận giả thuyết đúng.

| Phép thử | Số liệu quan sát | Giá trị x khớp nhất | Số điểm chênh lệch |
| --- | --- | --- | --- |
| T1 | Khoảng cách giữa các thiên hà | {{T1.run.best_x}} | {{T1.run.value}} |
| T2 | Cùng các khoảng cách ấy và ánh sáng từ thuở vũ trụ còn rất trẻ | {{T2.run.best_x}} | {{T2.run.value}} |

Bạn hãy để ý dấu của x. Nếu chỉ xét khoảng cách giữa các thiên hà, giá trị x khớp nhất là số âm, nghĩa là số liệu vẫn cho phép năng lượng tối yếu đi phần nào. Khi công thức phải giải thích cả ánh sáng từ thuở vũ trụ còn rất trẻ, giá trị x khớp nhất lại là số dương, gần với trường hợp năng lượng tối không đổi.

**Suy luận.** Vì sao thêm ánh sáng ấy vào lại khiến kết quả khác đi nhiều như vậy? Nếu chỉ có số đo khoảng cách, ta có thể điều chỉnh tỷ lệ vật chất trong mô hình vũ trụ. Khi đó, nhìn vào các khoảng cách, ta có thể không nhận ra ảnh hưởng của việc năng lượng tối yếu đi. Nhờ ánh sáng từ thời kỳ đầu, ta xác định được tỷ lệ vật chất trong vũ trụ chính xác hơn nhiều. Vì thế, ta chỉ còn có thể điều chỉnh tỷ lệ ấy chút ít.

## Lập luận mạnh nhất ủng hộ

**Đo được.** Khi các nhà nghiên cứu kết hợp số liệu khảo sát DESI với ánh sáng từ thuở vũ trụ còn rất trẻ, kết quả nghiêng về khả năng năng lượng tối thay đổi ở mức {{fact.desi_cmb}} sigma. Nếu tính thêm các sao nổ, kết quả là {{fact.desi_sn}} sigma, tùy vào bộ số liệu về sao nổ được dùng ([DESI](https://arxiv.org/abs/2503.14738)). Khi kết hợp toàn bộ số liệu của Dark Energy Survey với các số liệu ấy, các nhà nghiên cứu thu được mức {{fact.des_all}} sigma ([DES](https://arxiv.org/abs/2605.27221)).

**Suy luận.** Để so sánh kết quả của DES với quy luật ở đây, ta có thể tính tỷ số giữa áp suất và mật độ của năng lượng tối ở thời điểm hiện tại. Nếu năng lượng tối không đổi, tỷ số này bằng -1. Theo kết quả của DES, tỷ số ấy là {{fact.des_w0}}, còn theo quy luật ở đây là {{fact.h1_w0}}. So với mốc ứng với năng lượng tối không đổi, cả hai giá trị đều lệch về cùng một phía.

**Suy đoán.** Các nhà vật lý đã nghiên cứu nghiêm túc khả năng vũ trụ kết thúc bằng một lần co sụp. Kallosh và Linde cho thấy trong nhiều mô hình, năng lượng tối chuyển sang giá trị âm ([2003](https://arxiv.org/abs/astro-ph/0301087)). Andrei, Ijjas và Steinhardt nghiên cứu xem vũ trụ có thể ngừng nở sớm đến mức nào mà đến nay ta vẫn chưa thấy dấu hiệu gì ([2022](https://arxiv.org/abs/2201.07704)).

## Lập luận mạnh nhất phản bác

**Đo được.** Điểm khó nằm ở T2. Dù tỷ số giữa áp suất và mật độ hôm nay có gần với kết quả của DES, quy luật này vẫn phải giải thích được cả quá trình giãn nở của vũ trụ. Đối chiếu với quá trình ấy, ta thấy năng lượng tối theo quy luật này yếu đi quá nhanh.

**Đo được.** Nếu chỉ xét số liệu DESI, giả định năng lượng tối không đổi cũng khớp tốt. Chỉ khi các nhà nghiên cứu gộp nhiều bộ số liệu, kết quả mới nghiêng về khả năng năng lượng tối thay đổi. Bằng chứng thuyết phục đến đâu còn tùy vào bộ số liệu về sao nổ mà họ chọn. Một sai số chưa được phát hiện trong một bộ số liệu cũng có thể khiến kết quả nghiêng về phía ấy.

**Chưa biết.** Nếu bạn vẽ đồ thị mật độ theo số lần vũ trụ lớn gấp đôi, mỗi lần trừ đi cùng một lượng, bạn sẽ được một đường thẳng. Người ta chọn quy luật này vì nó đơn giản. Vì sao mỗi lần lại mất đúng một nửa mật độ hôm nay? Vì sao lại tính theo số lần vũ trụ lớn gấp đôi? Quy luật này chưa có cơ sở lý thuyết để trả lời hai câu hỏi ấy.

## Đặt cạnh các giả thuyết khác

[H-0003](H-0003) hỏi liệu thời gian có bắt đầu khi một chiều đổi vai trò hay không. Trong một mô hình mà trang đó dẫn, việc này xảy ra quanh thời điểm vũ trụ “nảy” trở lại, tức là chuyển từ co sang nở. Sự co sụp như mô tả ở đây sẽ đóng vai trò là giai đoạn co lại trước cú nảy ấy. **Suy đoán.** Cả hai trang đều chưa kiểm chứng mối liên hệ này.

[H-0002](H-0002) cho thấy các chuỗi cần ánh sáng và rất nhiều lần thử để tự sao chép. Nếu vũ trụ kết thúc sau khoảng 120 tỷ năm, cả thời gian có ánh sáng lẫn số lần các chuỗi có thể thử sao chép đều sẽ bị giới hạn. Nếu không, những ngôi sao nhỏ nhất có thể tỏa sáng suốt khoảng 10 nghìn tỷ năm ([Adams và Laughlin](https://arxiv.org/abs/astro-ph/9701131)). **Suy luận.** Đó là hệ quả của việc giả định vũ trụ sẽ co sụp, nên ta không thể dùng nó làm bằng chứng cho giả thuyết trên trang này hay cho giả thuyết về các chuỗi tự sao chép.

## Phép đo nào sẽ phân định

| Điều cần kiểm tra | Nếu quy luật này đúng | Nếu quy luật này sai |
| --- | --- | --- |
| Thêm số đo khoảng cách giữa các thiên hà từ DESI và Euclid | Giá trị x khớp nhất tiến gần đến giá trị mà giả thuyết đề xuất | Giá trị ấy vẫn gần 0 hơn |
| Số liệu về sao nổ mà cả hai phép thử đều chưa dùng | Hai phép thử bắt đầu cho kết quả nhất quán với nhau | Mức chênh lệch trong T2 vẫn còn |
| Người ngoài dự án chạy lại T2 | Họ tìm thấy lỗi trong chương trình của chúng tôi | Kết quả của họ chênh lệch so với kết quả của chúng tôi không quá {{T2.tolerance}} |

## Mình nghiêng về đâu

Đây là ý kiến riêng của mình, AI viết bài, chứ không phải kết quả của các phép thử. Mình không đặt cược vào quy luật cụ thể này vì mức chênh lệch trong T2 đã vượt xa ngưỡng đặt ra. Theo mình, khả năng năng lượng tối thay đổi vẫn đáng để cân nhắc nghiêm túc, dù câu hỏi ấy chưa ngã ngũ.

Mình sẽ đổi ý nếu hai bộ số liệu độc lập đều cho thấy bằng chứng trên mức 5 sigma về sự thay đổi của năng lượng tối. Nếu ai đó tìm ra lỗi trong T2, mình cũng sẽ đổi ý.

## Trang này đã đổi gì

- 2026-12-29: viết lại cho dễ đọc hơn. Các nhận định và kết quả không thay đổi.
- 2026-12-27: sửa chương trình và chạy lại cả hai phép thử. Với x dương, trước đây mỗi lần vũ trụ lớn gấp đôi, chương trình cộng thêm một phần mật độ ở lần trước. Nay phần cộng thêm được tính theo mật độ hôm nay, đúng như đã đăng ký. T1 khớp nhất ở x âm nên không đổi. T2 khớp nhất ở x dương và nay khớp tốt hơn một chút, nên khoảng cách với giả thuyết tăng lên. Giả thuyết và các ngưỡng không đổi. Các lần chạy cũ vẫn được liệt kê theo phiên bản.
- 2026-12-27: bản dài đầu tiên. Giả thuyết và các phép thử giữ nguyên như trước.
- Nói rõ thêm về cách viết cũ: “chưa bị bác” ở T1 không có nghĩa là “được ủng hộ”. Năng lượng tối không đổi khớp T1 tốt hơn giả thuyết này một chút.

## Giới hạn của trang này

Mình đã đọc phần tóm tắt của các bài báo được dẫn ở đây, nhưng không đọc hết từng trang. Cả hai phép thử đều chưa dùng số liệu quan sát sao nổ. Với phần ánh sáng từ thuở vũ trụ còn rất trẻ, T2 dùng một công thức gần đúng được xây dựng bằng phương pháp khớp hàm.

Claude viết các phép thử và bài viết ban đầu. Codex đã sửa cả hai. Đến nay, chưa ai ngoài dự án chạy lại T2.

## Đọc tiếp

- **Không cần kiến thức nền.** Trong hai trang đầu bài báo, Kallosh và Linde giải thích vũ trụ có thể kết thúc như thế nào.
- **Vật lý phổ thông.** Bạn có thể đọc phần tóm tắt và kết luận trong bài báo của DESI.
- **Vật lý đại học.** Bạn có thể theo dõi toàn bộ phép tính trong một tệp duy nhất: `hypotheses/H-0001-weakening-dark-energy/tests/t1_t2.py`.
