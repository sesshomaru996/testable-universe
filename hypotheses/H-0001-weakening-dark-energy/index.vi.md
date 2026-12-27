---
lang: vi
source: index.en.md
source_hash: "58daeab7ca63"
translated_by: {human: "@sesshomaru996", ai: "Claude, Codex"}
checked_by: none
---
# Năng lượng tối yếu dần khi vũ trụ lớn lên

**Trong một câu.** Mỗi lần vũ trụ lớn gấp đôi, năng lượng tối mất một nửa giá trị hôm nay, nên một ngày nào đó vũ trụ phải ngừng nở rồi co lại.

**Điều gì cho thấy ý này sai.** {{T1.data.name}} và {{T2.data.name}}: bị bác nếu kém bản khớp nhất {{T1.refuted_if}} điểm.

**Điều chưa nói.** Bài này không giải thích vì sao năng lượng tối yếu đi.

**Bạn tự chạy thử.** `python tools/run.py H-0001 T1`

## Trả lời ngắn

1. Nếu chỉ xét khoảng cách giữa các thiên hà thì ý này còn đứng được: nó kém bản khớp nhất {{T1.run.value}} điểm. Nhãn: {{T1.verdict}}.
2. Thêm ánh sáng từ thời vũ trụ còn rất trẻ thì khác hẳn: nó kém {{T2.run.value}} điểm. Nhãn: {{T2.verdict}}.
3. Câu hỏi rộng hơn vẫn còn mở. Nhiều đợt khảo sát lớn nghiêng về khả năng năng lượng tối có thay đổi, nhưng chưa đợt nào tới mức 5 sigma mà giới vật lý cần để gọi là phát hiện.
4. Vì vậy trang này chỉ nói về đúng một phiên bản: mất một nửa giá trị hôm nay sau mỗi lần lớn gấp đôi. Yếu đi chậm hơn là một giả thuyết khác và cần phép thử riêng.

## Ý tưởng, từng bước một

**Chính không gian đang giãn ra.** Các thiên hà ở xa nhau rời nhau vì khoảng không ở giữa dài thêm. Năm 1998, người ta thấy những ngôi sao nổ ở xa mờ hơn dự đoán, nghĩa là không gian giãn ngày càng nhanh ([Riess và cộng sự](https://arxiv.org/abs/astro-ph/9805201)). “Năng lượng tối” là tên gọi của thứ gây ra việc đó. Chưa ai biết nó là gì.

**Người ta thường giả định nó không bao giờ đổi.** Không gian nở thì vật chất loãng đi. Trong mô hình chuẩn, năng lượng tối thì không loãng, nên cuối cùng nó thắng và vũ trụ nở mãi.

**Ở đây nó cạn dần.** Lấy hôm nay là 1. Khi vũ trụ lớn gấp đôi thì còn một nửa, gấp bốn thì hết. Sau đó giá trị thành số âm, và nó kéo vào thay vì đẩy ra. Chẳng bao lâu, lực kéo triệt tiêu phần giãn nở còn lại. Theo mô hình, lúc đó là khoảng 60 tỷ năm sau Vụ Nổ Lớn, và vũ trụ sập ở khoảng 120 tỷ năm. Chúng ta đang ở mốc {{fact.age}} tỷ năm, và chính con số tuổi này cũng giả định năng lượng tối không đổi.

Bạn so được hai tương lai này trong mô hình ở phía trên.

## Vì sao có hai phép thử, và đọc thế nào

Phép thử không hỏi “có đúng không”. Nó hỏi giả thuyết khớp số liệu kém hơn bao nhiêu so với giá trị tốt nhất của cùng công thức. Kém {{T1.compatible_if}} điểm thì còn trong cuộc, {{T1.refuted_if}} điểm thì bị loại.

| Phép thử | Xét cái gì | Giá trị x khớp nhất | Giả thuyết kém bao nhiêu |
| --- | --- | --- | --- |
| T1 | Khoảng cách giữa các thiên hà | {{T1.run.best_x}} | {{T1.run.value}} |
| T2 | Như trên, thêm ánh sáng thời vũ trụ trẻ | {{T2.run.best_x}} | {{T2.run.value}} |

Giả thuyết nói x bằng {{claim.value.x}}, còn 0 nghĩa là “không đổi”. Hai phép thử thích hai dấu ngược nhau. Riêng khoảng cách thì cho phép năng lượng tối yếu đi phần nào. Khi phải khớp cả thời vũ trụ trẻ, giá trị tốt nhất nằm gần “không đổi”. **Suy luận.** Khoảng cách thiên hà để phần vật chất tự do thay đổi và che mất sự yếu đi, còn ánh sáng cổ nhất thì ghim chặt phần đó.

## Lập luận mạnh nhất ủng hộ

- **Đo được.** DESI gộp với ánh sáng cổ nhất nghiêng về năng lượng tối thay đổi ở {{fact.desi_cmb}} sigma, thêm sao nổ thì {{fact.desi_sn}} sigma tuỳ bộ số liệu ([DESI](https://arxiv.org/abs/2503.14738)). Toàn bộ khảo sát DES, gộp với các số liệu đó, cho {{fact.des_all}} sigma ([DES](https://arxiv.org/abs/2605.27221)).
- **Suy luận.** Trong kết quả DES đó, tỷ số giữa áp suất và mật độ hôm nay là {{fact.des_w0}}, với -1 nghĩa là không đổi. Giả thuyết này cho {{fact.h1_w0}}. Hai bên cùng hướng.
- **Suy đoán.** Kết thúc bằng cú sập là một ý nghiêm túc. Kallosh và Linde cho thấy năng lượng tối thành số âm trong nhiều mô hình ([2003](https://arxiv.org/abs/astro-ph/0301087)). Andrei, Ijjas và Steinhardt xét xem vũ trụ có thể ngừng nở sớm tới mức nào mà ta vẫn chưa nhận ra ([2022](https://arxiv.org/abs/2201.07704)).

## Lập luận mạnh nhất phản bác

- **Đo được.** Chính là T2 ở trên. Giống nhau ở hôm nay là chưa đủ: cả quá khứ cũng phải khớp, mà phiên bản này yếu đi quá nhanh.
- **Đo được.** Riêng số liệu DESI thì năng lượng tối không đổi cũng mô tả tốt. Độ nghiêng chỉ hiện ra khi gộp các bộ số liệu, và nó đổi theo bộ sao nổ được chọn. Một sai số chưa biết ở một bộ cũng có thể tạo ra nó.
- **Chưa biết.** Quy luật đường thẳng được chọn vì nó đơn giản. Chưa có lý thuyết nào nói vì sao lại mất đúng một nửa, hay vì sao lại tính theo mỗi lần gấp đôi.

## Đặt cạnh các giả thuyết khác

- [H-0003](H-0003) hỏi có phải thời gian bắt đầu khi một chiều đổi vai. Trong một mô hình mà trang đó dẫn, việc này xảy ra quanh một cú nảy, lúc vũ trụ đang co chuyển sang nở. Cú sập ở đây sẽ là lối vào một cú nảy như vậy. **Suy đoán.** Cả hai trang đều chưa kiểm mối nối này.
- [H-0002](H-0002) cho thấy chuỗi tự chép cần ánh sáng và rất nhiều lần thử. Kết thúc ở khoảng 120 tỷ năm sẽ chặn cả hai: nếu không, những ngôi sao nhỏ nhất có thể cháy khoảng 10 nghìn tỷ năm ([Adams và Laughlin](https://arxiv.org/abs/astro-ph/9701131)). **Suy luận.** Đây là hệ quả, không phải bằng chứng cho trang nào.

## Phép đo nào sẽ phân định

| Phép đo | Nếu ý này đúng | Nếu ý này sai |
| --- | --- | --- |
| Thêm khoảng cách thiên hà từ DESI và Euclid | Giá trị x tốt nhất tiến về phía giả thuyết | Nó vẫn ở gần 0 |
| Sao nổ, chưa dùng ở đây | Hai phép thử bắt đầu khớp nhau | Khoảng cách ở T2 vẫn còn |
| Người ngoài chạy lại T2 | Lộ ra lỗi trong chương trình của chúng tôi | Vẫn ra con số đó, lệch trong {{T2.tolerance}} |

## Mình nghiêng về đâu

Đây là ý kiến của AI viết bài, không phải kết quả. Mình không đặt cược vào phiên bản này, vì T2 đã vượt giới hạn rất xa. Mình coi ý rộng hơn, rằng năng lượng tối có thay đổi, là nghiêm túc nhưng chưa ngã ngũ. Hai bộ số liệu độc lập cùng vượt 5 sigma sẽ làm mình đổi ý, và một lỗi tìm thấy trong T2 cũng vậy.

## Trang này đã đổi gì

- 2026-12-27: sửa chương trình và chạy lại cả hai phép thử. Với x dương, trước đây mỗi lần vũ trụ lớn gấp đôi, chương trình cộng thêm một phần mật độ ở lần trước. Nay phần cộng thêm được tính theo mật độ hôm nay, đúng như đã đăng ký. T1 khớp nhất ở x âm nên không đổi. T2 khớp nhất ở x dương và nay khớp tốt hơn một chút, nên khoảng cách với giả thuyết tăng lên. Giả thuyết và các ngưỡng không đổi. Các lần chạy cũ vẫn được liệt kê theo phiên bản.
- 2026-12-27: bản dài đầu tiên. Giả thuyết và các phép thử giữ nguyên như trước.
- Nói rõ thêm về cách viết cũ: “chưa bị bác” ở T1 không có nghĩa là “được ủng hộ”. Năng lượng tối không đổi khớp T1 tốt hơn giả thuyết này một chút.

## Giới hạn của trang này

Mình đọc phần tóm tắt của các bài báo ở trên, không đọc từng trang. Cả hai phép thử đều chưa dùng sao nổ. Phần vũ trụ trẻ trong T2 dùng một công thức gần đúng. Claude viết phép thử và bài gốc. Codex sửa cả hai. Chưa có ai ngoài dự án chạy lại T2.

## Đọc tiếp

- Không cần nền tảng: Kallosh và Linde, hai trang đầu, về cách một vũ trụ kết thúc.
- Vật lý phổ thông: bài của DESI, phần tóm tắt và kết luận.
- Vật lý đại học: `hypotheses/H-0001-weakening-dark-energy/tests/t1_t2.py`, toàn bộ phép tính trong một tệp.
