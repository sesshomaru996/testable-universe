<!-- Bản xuất ngày 27/12/2026 của tài liệu kế hoạch. Các hình chỉ còn phần chữ. Chỗ nào khác DECISIONS.vi.md thì theo DECISIONS.vi.md. -->

# Cộng đồng kiểm chứng giả thuyết vũ trụ: góp ý và kế hoạch

Cập nhật 27 thg 12, 2026

**Ý tưởng này đáng làm, với một điều kiện: dự án phải lấy việc kiểm chứng làm trung tâm, không lấy việc gom giả thuyết.** AI viết giả thuyết nhanh hơn người ta kiểm được. Trong các cộng đồng mình đọc về, nơi máy kiểm được kết quả thì làm được việc lớn, nơi phải nhờ người đọc từng bài thì quá tải.

## Chín ý của bạn, và chỗ mình đã đưa vào

| Ý của bạn | Trả lời | Xem ở |
| --- | --- | --- |
| 1 và 5. AI sàng lọc, bạn duyệt, rồi mới công khai | Đã thiết kế và viết phần lõi. AI chỉ xếp hàng chờ, không tự công khai được bài nào. | Mục 9 |
| 2. Tiếng Anh là chính, cộng đồng góp ngôn ngữ qua API hoặc GitHub | Có hai đường, cùng một bước kiểm. AI của bạn viết bản Anh và bản Việt trong cùng một lần sửa. | Mục 5 |
| 3. Trang danh mục để biết bắt đầu từ đâu | Ba lối vào cho người mới, rồi giả thuyết xếp theo sáu chủ đề. | Mục 8 |
| 4. Tên dự án | Bạn đã chọn Testable Universe. Tên Việt là Giả thuyết vũ trụ bằng mô hình. | Phần Tên dự án |
| 6. Gói miễn phí, API endpoint, tên miền | API endpoint của bạn lo bước AI sàng lọc. Tên miền mua theo tên Testable Universe, sau khi kiểm còn trống. | Mục 9 và 12 |
| 7. Có cần N100 hay VPS không | Trang web không cần. N100 chỉ giữ cổng nhận bài khi mở công khai. VPS chưa cần. | Mục 8 |
| 8. Đồng ý mục 1 tới 13 | Đã ghi vào tệp quyết định trong gói khởi đầu. | Mục 13 |
| 9. Chuyển về máy local | Có gói khởi đầu và bốn bước để mở nó trong Claude Desktop. | Mục 13 |

## Đọc trong hai phút

**Giữ nguyên:** GitHub làm xương sống, bộ quy tắc có phiên bản, trang web để mô hình cạnh giả thuyết, mô hình JavaScript, tiếng Anh là chính kèm tiếng Việt, liên kết giữa các giả thuyết, và hai điều bạn đã đồng ý: điều kiện sai ghi trước, vote chỉ để xếp việc.

**Nên đổi năm chỗ:**

1. **Mời người chạy lại trước, mời giả thuyết sau.** Thứ hiếm là người kiểm. Việc đầu tiên cho người mới là chạy lại một phép thử có sẵn.
2. **Gắn hai nhãn riêng.** Một nhãn nói mô hình đã được chạy lại tới đâu. Nhãn kia nói số liệu thật ủng hộ hay bác.
3. **Giới hạn đầu vào.** Người mới giữ một giả thuyết đang mở. Lúc đầu dự án nhận tối đa bốn giả thuyết mỗi tháng.
4. **Không nhận PHP từ người đóng góp.** PHP chạy trên máy chủ của bạn, còn JavaScript chạy trong khung cách ly trên máy người xem.
5. **Chưa mở diễn đàn riêng.** Thảo luận nằm trên GitHub và hiện ngay dưới mỗi trang giả thuyết.

**Đã thử thật một lần.** Mình đưa trang “Vũ trụ tới vô tận” qua đúng quy trình này. Bản “sức đẩy yếu dần 50%” không bị số liệu thiên hà bác, nhưng bị bác khi thêm ánh sáng từ vũ trụ sơ khai. Chi tiết nằm ở thẻ Ví dụ H-0001.

**Ba việc đầu tiên:**

1. Kiểm tên miền cho Testable Universe ở nơi bán.
2. Mở gói khởi đầu trên máy của bạn, theo mục 13.
3. Nhờ một người quen chạy lại H-0001 mà chỉ đọc hướng dẫn. Nếu họ không làm được, sửa hướng dẫn trước khi dựng trang web.

### Tên dự án

| Tên | Được gì | Vướng gì |
| --- | --- | --- |
| **Testable Universe**, tên Việt **Giả thuyết vũ trụ bằng mô hình** (bạn chọn ngày 27/12) | Tên Anh ngắn và nói đúng điều khác biệt: ý ở đây thử được. Tên Việt là của bạn, nói rõ dự án làm gì. | Hai tên không dịch sát nhau. |
| Vũ trụ bởi AI | Ngắn, dễ nhớ. | Nghe như AI là tác giả, trong khi dự án sống nhờ người kiểm. Tên này cũng dễ kéo tới nhiều bài AI chưa ai kiểm. |
| Giả thuyết vũ trụ bằng mô hình và AI | Đủ ý nhất. | Dài để làm tên miền. Hợp làm dòng mô tả dưới tên. |
| Universe Testbench, đề xuất cũ của mình | Đúng việc. | Người ngoài ngành khó hiểu chữ testbench. |

Ngày 27/12 mình tìm trên web không thấy dự án nào tên Testable Universe, và tìm trên GitHub không thấy tài khoản nào mang tên đó. Mình chưa kiểm tên miền và nhãn hiệu, nên bạn xem ở nơi bán tên miền trước khi mua. Trong gói khởi đầu, tên đặt ở một tệp duy nhất là project.yml, nên đổi lúc nào cũng được.

## 1. Góp ý từng điểm trong ý tưởng

| Ý của bạn | Nhận xét | Nên làm |
| --- | --- | --- |
| Dùng GitHub, bạn chưa chắc | Đúng chỗ. Mỗi thay đổi có lịch sử, máy tự kiểm miễn phí với kho công khai, và từ tháng 6/2026 chủ kho đặt được trần số PR đang mở của người ngoài. Điểm yếu là người không quen Git sẽ ngại. | Cho gửi giả thuyết bằng biểu mẫu trên trang web, vào hàng chờ riêng tư, không cần biết Git. PR dành cho mô hình, kết quả và bản dịch. |
| Quy tắc thống nhất nhưng đổi được theo thời gian | Đây là phần quan trọng nhất. Đổi quy tắc mà không ghi phiên bản thì kết quả cũ và mới không so được với nhau. | Đánh số phiên bản, và mỗi giả thuyết ghi nó được xét theo phiên bản nào. |
| Trang web để xem, thảo luận, vote | Nên có, nhưng không nên là nơi lưu dữ liệu thứ hai. | Trang được dựng lại từ kho sau mỗi lần duyệt. Muốn sửa trang thì sửa kho. |
| Dựng mô hình bằng HTML, JS, PHP | JS đúng, vì ai có trình duyệt cũng chạy được. PHP thì không: chạy PHP của người lạ là cho họ chạy lệnh trên máy chủ của bạn. | JS cho mô hình xem được, Python cho phép thử nặng. |
| AI dựng sẵn rồi nhúng vào | Được, nhưng AI cũng có thể điền con số đẹp mà không chạy gì. | Con số trên trang phải đọc từ tệp kết quả của một lần chạy. Không ai gõ tay. |
| Người gửi PR, chủ dự án duyệt hoặc thảo luận | Ổn khi còn nhỏ. Sau đó bạn trở thành chỗ nghẽn. | Máy xét trước, bạn chỉ xét phần máy không xét được. Duyệt nghĩa là đúng mẫu, không phải đúng về vũ trụ. |
| Biến giải thích của AI thành số liệu | Đúng hướng và khó nhất. Nhiều ý hay chưa ra được con số nào. | Có nhãn “chưa kiểm được”. Nhận ý đó vào kho chờ, không ép nó ra số. |

## 2. Phần còn thiếu

Bạn hỏi “Đóng góp thêm gì không?”. Mình thêm bảy điều:

1. **Mô hình chuẩn làm mốc.** Mỗi phép thử phải so với cách giải thích đang được dùng rộng rãi. Khớp số liệu chưa đủ, vì mô hình chuẩn thường cũng khớp.
2. **Kiểm chuẩn trước khi thử.** Cho mô hình chạy trường hợp đã có đáp số công bố. Nếu không ra đáp số đó thì chưa xét giả thuyết.
3. **Khai số liệu đã biết hay chưa.** Tác giả và AI thường đã thấy số liệu. Khớp với số đã biết yếu hơn nhiều so với đoán trúng số chưa ai thấy.
4. **Tìm xem ai đã làm.** Trong cộng đồng bài toán Erdős, một lời giải được báo là mới hoá ra [đã có từ năm 1977](https://www.quantamagazine.org/how-ai-tore-through-a-mathematical-community-20260803/).
5. **Giữ kết quả xấu ở chỗ dễ thấy.** Khi điều kiện được đăng ký trước, [44% bài tâm lý học](https://www.psychologicalscience.org/journals/ampps/25152459211007467/) ra kết quả như mong đợi, so với 96% ở bài thường.
6. **Vote bằng dự đoán.** Ngoài phiếu xếp việc, cho mọi người đoán kết quả trước khi phép thử chạy. Với [103 nghiên cứu được làm lại](https://pmc.ncbi.nlm.nih.gov/articles/PMC8046229), thị trường dự đoán đúng 73% và khảo sát đúng 66%. Phiếu có thông tin, nhưng vẫn sai khoảng một phần tư tới một phần ba nên không thay được phép thử.
7. **Đường rút lui.** Đặt sẵn dấu hiệu để dừng hoặc thu nhỏ, ở mục 12.

## 3. Các dự án trước đã ra sao

Theo những gì mình đọc được, nơi sống tốt có ba điểm chung: một con số ai cũng thấy tốt lên, việc chia nhỏ được, và máy kiểm được kết quả.

| Dự án | Chuyện đã xảy ra | Bài học cho bạn |
| --- | --- | --- |
| [Equational Theories Project](https://arxiv.org/pdf/2512.07087) | Hơn 50 người xét hơn 22 triệu quan hệ toán học trong khoảng bảy tháng. Người ta nhận việc trên GitHub, máy kiểm mọi chứng minh, nhưng người vẫn phải đọc xem đề bài phát biểu đúng chưa. | Chia việc nhỏ, máy kiểm trước, người kiểm câu hỏi. |
| [Polymath8](https://arxiv.org/pdf/1409.8361) | Khoảng một tới hai chục người làm thật, cùng kéo một con số xuống. Terence Tao nói riêng giai đoạn đầu đã lấy của ông vài tháng. | Cần một thước đo chung, và người dẫn tốn rất nhiều giờ. |
| [Bài toán Erdős](https://quantamagazine.org/why-the-legendary-erdos-problems-are-falling-to-ai-20260803) | AI giúp cả người nghiệp dư giải được bài thật. Cùng lúc, người ta gửi bản thảo 100 tới 200 trang mà không ai đọc. | AI có ích khi có cách kiểm. Giới hạn độ dài. |
| [curl](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/) | Tỷ lệ báo lỗi đúng rơi từ hơn 15% xuống dưới 5% trong năm 2025, nên dự án bỏ tiền thưởng. | Không thưởng theo số lượng. |
| [arXiv](https://404media.co/arxiv-is-rate-limiting-submissions-because-it-cant-keep-up-with-ai-slop) | Tháng 9/2026 nhận 40.363 bài, gần gấp đôi cùng tháng năm 2024. Từ tháng 10, mỗi người gửi tối đa hai bài một tháng. | Giới hạn đầu vào là chuyện bình thường. |
| [Physics Forums](https://www.physicsforums.com/help/speculation/) | Đóng mục lý thuyết tự do năm 2005 vì tốn sức quản. Mục có duyệt trước cũng đóng năm 2011 vì ít bài qua và thảo luận không ra gì. | Duyệt bằng lời là chưa đủ, phải có thước đo bằng số. |
| r/HypotheticalPhysics và r/LLMPhysics trên Reddit | Nơi đầu cấm bài AI và chỉ sang nơi sau. Nơi sau đòi dự đoán có thể sai và mã chạy lại được, nhưng phần lớn bài mình đọc được ở đó không báo đã đối chiếu số liệu. | Ghi trong nội quy chưa đủ, máy phải chặn. |
| [Zooniverse](https://pmc.ncbi.nlm.nih.gov/articles/PMC4311847) | Trong bảy dự án, 10% người tích cực nhất làm 79% việc, và khoảng 73% chỉ tới đúng một ngày. | Việc đầu tiên phải xong trong một lần ngồi. |
| [Distill](https://distill.pub/2021/distill-hiatus/) | Tạp chí bài tương tác rất được quý, nhưng tạm ngừng năm 2021. Một lý do là người biên tập làm không lương tới kiệt sức. | Sức người duyệt cạn trước. |
| [CoMSES](https://comses.net/reviews) | Người duyệt mô hình chỉ xét chạy được, có tài liệu, mã sạch. Họ nói rõ là không xét đúng sai khoa học. | Tách nhãn mô hình khỏi nhãn số liệu. |
| [FQXi](https://qspace.fqxi.org/competitions/rules) | Cuộc thi tiểu luận vật lý cho công chúng bấm thích, nhưng không dùng lượt thích để trao giải, và cấm đổi phiếu. | Vote để chú ý, không để phân định. |

## 4. Xương sống: quy tắc và cấu trúc

### Năm điều không đổi

1. Điều kiện sai được ghi và khoá trước khi phép thử chạy.
2. Kết quả hỏng hoặc bị bác ở lại trên trang, dễ thấy như kết quả đẹp.
3. Mô hình chạy được chỉ cho thấy luật đặt ra dẫn tới đâu.
4. Phiếu xếp thứ tự việc. Phiếu không đặt nhãn, không đổi kết luận, không sửa quy tắc.
5. Mỗi đóng góp có một người thật chịu trách nhiệm, dù AI làm bao nhiêu phần.

### Một giả thuyết gồm những gì

```text
testable-universe/          tên thư mục đổi theo tên bạn chốt
  project.yml               tên dự án, chỉ ghi ở đây
  RULES.md, RULES.vi.md     bộ quy tắc, có số phiên bản
  CHANGELOG-RULES.md        quy tắc đã đổi gì, vì sao
  proposals/                đề nghị sửa quy tắc
  catalogue/catalogue.yml   chủ đề, độ khó, ba lối vào cho người mới
  languages/vi.yml          ngôn ngữ nào đang mở, ai giữ
  i18n/vi/ui.json           chữ trên nút bấm
  datasets/desi-dr2-bao/    số liệu, nguồn, giấy phép
  hypotheses/
    H-0001-weakening-dark-energy/
      hypothesis.yml        con số, điều kiện sai, liên kết
      index.en.md           phần chữ, bản gốc tiếng Anh
      index.vi.md           bản dịch
      model/                mô hình, dùng chung cho trang và phép thử
      tests/                các phép thử
      results/              mỗi lần chạy một tệp, kể cả lần hỏng
  tools/run.py              một lệnh để chạy lại
  tools/check.py            máy đọc hết và tính ra nhãn
  tools/translations.py     kiểm bản dịch, tạo API đọc
  tools/screen.py           cổng máy và AI sàng lọc
  site/                     mã dựng trang web, làm ở giai đoạn 1
```

Con số và điều kiện sai chỉ nằm trong `hypothesis.yml`. Trang chữ ở mọi ngôn ngữ gọi con số từ đó ra, nên bản dịch không làm lệch số được. Các tệp mẫu để chép nằm ở thẻ Quy tắc và mẫu.

### Hai nhãn

| Nhãn mô hình | Nghĩa |
| --- | --- |
| M0 | Chưa có lần chạy nào |
| M1 | Tác giả đã chạy |
| M2 | Người khác chạy lại và ra cùng kết quả |
| M3 | Người khác tự viết lại từ đầu và ra cùng kết quả |

| Nhãn số liệu, cho từng phép thử | Nghĩa |
| --- | --- |
| Chưa kiểm được | Chưa ai biết đo bằng gì |
| Chưa chạy | Đã có phép thử, chưa có kết quả |
| Bị bác | Số liệu chạm đúng điều kiện sai đã ghi |
| Chưa phân định | Nằm giữa hai ngưỡng |
| Chưa bị bác, chưa được chứng minh | Khớp số liệu, nhưng mô hình chuẩn cũng có thể khớp |
| Thắng mô hình chuẩn | Khớp hơn hẳn, trên số liệu chưa ai thấy lúc đăng ký |
| Không hợp lệ | Hỏng kiểm chuẩn, hoặc hai lần chạy lệch nhau quá mức |
| Cần chạy lại | Giả thuyết đã đổi sau lần chạy |

Nhãn gắn cho từng phép thử, không gắn cho cả ý tưởng. Ví dụ H-0001 cho thấy vì sao: cùng một ý qua phép thử 1 và bị bác ở phép thử 2.

### Khi nào gọi là bị bác

Mức mặc định mình đề xuất, khi có một con số cần xét: kém bản khớp nhất từ 9 điểm χ² trở lên thì bị bác (khoảng 3 sigma), dưới 4 điểm thì chưa bị bác, ở giữa là chưa phân định. χ² đo độ lệch so với số liệu, càng cao càng lệch. Tác giả chọn được ngưỡng khác, miễn là ghi trước.

### Quy tắc tự thay đổi thế nào

- **Số phiên bản:** 1.0.1 là sửa chữ, 1.1.0 là thêm điều không ảnh hưởng kết quả cũ, 2.0.0 là đổi cách ra kết luận.
- **Đề nghị sửa:** một tệp trong `proposals/`, mở góp ý 14 ngày.
- **Chạy thử trước:** áp quy tắc mới lên ba giả thuyết cũ và ghi nhãn nào sẽ đổi.
- **Người quyết:** bạn lúc đầu, về sau là bạn và một người duyệt nữa.
- **Không tính ngược:** kết luận cũ giữ phiên bản quy tắc cũ, ai muốn thì chạy lại theo bản mới.
- **Nhịp:** tối đa một lần đổi lớn mỗi sáu tháng.

## 5. Nhiều ngôn ngữ

Tiếng Anh là giao diện chính và là bản được xét. Tiếng Việt đi kèm từ ngày đầu.

1. **Khi hai bản khác nhau:** con số trong `hypothesis.yml` đứng trên hết, rồi tới bản Anh, rồi tới các bản dịch.
2. **Bạn viết tiếng Việt trước cũng được.** AI dịch sang Anh, bạn xem lại. Từ lúc đăng ký thì bản Anh là bản được xét, và dòng `written_in: vi` ghi lại rằng ý gốc viết bằng tiếng Việt.
3. **Bản dịch biết mình cũ.** Mỗi bản dịch mang dấu của đúng bản Anh mà nó dịch. Bản Anh đổi thì trang tự hiện “Bản gốc đã đổi sau bản dịch này”. [MDN](https://github.com/mdn/mdn-community/discussions/129) đã chọn cách tương tự, vì so ngày sửa thì hay báo nhầm.
4. **AI được dịch, người chịu trách nhiệm.** Bản chưa ai kiểm hiện dòng “Dịch bằng AI, chưa ai kiểm”. Người kiểm phải đọc được cả hai thứ tiếng.
5. **Sửa sai ở đâu:** dịch sai thì sửa bản dịch. Bản Anh sai ý sau khi đã đăng ký thì ra phiên bản mới của giả thuyết.
6. **Mở thêm ngôn ngữ khi có người giữ.** Dịch theo thứ tự: giao diện, bộ quy tắc, câu tóm tắt của mỗi giả thuyết. Sáu tháng không ai giữ thì ngôn ngữ đó chuyển sang chỉ đọc.

Điều 6 có lý do. MDN từng [đóng băng các ngôn ngữ không có người chăm](https://hacks.mozilla.org/2020/12/an-update-on-mdn-web-docs-localization-strategy). Wikipedia tiếng Greenland được [quyết định đóng tháng 9/2025](https://www.technologyreview.com/2025/09/25/1124005/ai-wikipedia-vulnerable-languages-doom-spiral/amp/), sau khi bài dịch máy sai cứ xuất hiện mà gần như không có người bản ngữ sửa.

### Hai đường gửi bản dịch

Mỗi ngôn ngữ có ba thứ: một tệp ghi ai giữ nó, một tệp chữ trên nút bấm, và một trang cho mỗi giả thuyết. Cả hai đường đi qua cùng một bước kiểm, nên không có cửa nào dễ hơn.

|  | Qua GitHub | Qua API |
| --- | --- | --- |
| Hợp với | Người quen Git | Công cụ dịch, hoặc AI của người dịch |
| Tìm việc | Một lệnh liệt kê trang thiếu, cũ hay chưa ai kiểm | Đọc `/api/v1/translate/vi.json` |
| Gửi | Một PR | `POST /v1/translations`, bằng khoá của người giữ ngôn ngữ |
| Dùng được từ | Giai đoạn 0 | Phần đọc: khi có trang web. Phần gửi: giai đoạn 2 |

**Máy từ chối khi:** bản dịch làm từ bản Anh đã cũ, mất một chỗ gọi số, thêm hay bớt liên kết, có HTML, hoặc ghi AI là người kiểm. Qua được máy thì người giữ ngôn ngữ đọc, rồi mới công khai.

Phần đọc của API là các tệp tĩnh, sinh ra mỗi lần dựng trang. Nó không tốn tiền và không cần máy chủ.

## 6. Liên kết giữa các giả thuyết

Mỗi liên kết trỏ tới đúng phiên bản và đúng phần, ví dụ `H-0001@1.0.0`, phần `claim`. Máy tự tạo chiều ngược lại, nên trang H-0001 luôn liệt kê ai đang dựa vào nó.

| Loại | Nghĩa | Khi bài được trỏ tới thay đổi |
| --- | --- | --- |
| `cites` | Dẫn lời | Chỉ báo cho tác giả |
| `extends` | Phát triển tiếp | Tự hiện “nền đã đổi”, cần chạy lại |
| `uses_model_of` | Dùng lại mô hình | Tự hiện “nền đã đổi”, cần chạy lại |
| `corrects` | Sửa sai | Theo bốn bước bên dưới |
| `disputes` | Phản bác | Hai bài hiện cạnh nhau, nhãn không đổi |
| `competes_with` | Giải thích khác cho cùng số liệu | Vào chung một bảng so sánh |
| `supersedes` | Thay cho bản cũ | Bài cũ trỏ sang bài mới |

Tên các loại phỏng theo [bộ từ CiTO](https://sparontologies.github.io/cito/current/cito.html) mà giới xuất bản khoa học dùng để ghi quan hệ trích dẫn.

**Khi có một lời sửa:**

1. Lời sửa vừa gửi thì H-0001 hiện “có lời sửa đang chờ xét”. Nhãn chưa đổi, để không ai hạ được một bài chỉ bằng cách bấm gửi.
2. Người thứ ba xét và đồng ý thì H-0001 ra phiên bản mới, các phép thử về “cần chạy lại”. Kết quả cũ vẫn xem được.
3. Các bài phát triển từ H-0001 tự hiện “nền đã đổi”. Chúng chưa bị bác, vì có thể vẫn đứng được nhờ phép thử riêng.
4. Sau 90 ngày không ai chạy lại thì nhãn số liệu của các bài đó tạm ngừng hiệu lực.

Việc này phải để máy làm. Một nghiên cứu y sinh đếm 13.252 lượt trích dẫn viết sau khi bài gốc đã bị rút, và [chỉ 5,4% nhắc tới chuyện đó](https://pmc.ncbi.nlm.nih.gov/articles/PMC9520488).

## 7. Từ giả thuyết tới hình, và cách người khác chạy lại

*Diagram: Điều kiện sai bị khoá trước khi phép thử chạy (Đường đi của một giả thuyết, từ ý tưởng tới nhãn)*

1\. Gửi ý tưởng · Bằng biểu mẫu, người hay AI viết đều được\
2\. Viết thành con số · Công thức, mốc so sánh, điều kiện sai\
3\. Đăng ký và khoá · Muốn đổi điều kiện sai thì ra phiên bản mới\
4\. Dựng mô hình, kiểm chuẩn · Phải ra đúng một đáp số đã công bố\
5\. Chạy phép thử · Với số liệu thật, theo ngưỡng đã ghi\
6\. Người khác chạy lại · Lệch trong mức cho phép thì mới tính\
7\. Máy tính ra hai nhãn · Nhãn mô hình và nhãn số liệu\
8\. Trang web tự cập nhật · Kết quả xấu vẫn ở lại trên trang\
Chưa ra số · Vào kho chờ\
Sai đáp số · Sửa mô hình\
Lệch quá mức · Không hợp lệ

**Để người khác ra đúng kết quả của bạn:**

- **Một lệnh:** `python tools/run.py H-0001 T1` chạy phép thử và ghi ra một tệp kết quả. GitHub cũng gọi đúng lệnh này.
- **Chung một mô hình:** hình trên trang và phép thử đọc cùng một tệp mô hình. Người xem thấy đúng thứ đã được kiểm.
- **Ngẫu nhiên có hạt giống:** ghi lại hạt giống, không dùng giờ hệ thống, ghi phiên bản Node hoặc Python.
- **So bằng mức lệch cho phép:** [MDN](https://developer.mozilla.org/en-US/docs/JavaScript/Reference/Global_Objects/Math) cảnh báo nhiều hàm Math cho kết quả khác nhau giữa các trình duyệt, nên không so từng chữ số.
- **Mô hình chỉ dùng số nguyên thì so được từng bit.** Mình biên dịch lại chương trình “Vũ trụ tự nảy mầm” trên một máy mới, và 24 trên 24 vũ trụ đầu tiên cho đúng mã kiểm cũ.
- **Trần thời gian:** mỗi phép thử chạy xong trong 10 phút trên máy của GitHub. Phép thử nặng hơn thì người tình nguyện chạy và nộp tệp kết quả.

## 8. Trang web, thảo luận và vote

*Diagram: Mọi thứ trên trang đều sinh ra từ kho (Kho, máy kiểm, trang web và thảo luận nối với nhau)*

Kho GitHub, nơi duy nhất để sửa · Giả thuyết · Số, chữ, bản dịch · Mô hình · JS và Python · Kết quả · Mọi lần chạy\
Máy kiểm trên GitHub · Chặn bài thiếu điều kiện sai, số gõ tay, kết quả lệch\
Trang web Anh và Việt · Trang tĩnh, dựng lại sau · mỗi lần duyệt\
Nơi chạy mô hình · Tên miền khác, khung · cách ly, không có mạng\
Thảo luận và phiếu · GitHub, hiện dưới mỗi trang\
Việc của tháng tới · Phiếu chỉ xếp thứ tự\
nhúng

Muốn đổi gì trên trang thì đổi trong kho. Việc được nhiều phiếu cũng quay lại kho thành việc cần làm, chứ không đổi nhãn nào.

**Trang có gì:**

- **Trang chủ:** bảng phép thử đang chờ người chạy, vừa bị bác, cần chạy lại.
- **Trang giả thuyết:** một câu tóm tắt, hai nhãn, mô hình bấm chạy được, con số và điều kiện sai, mọi lần chạy kể cả lần hỏng, sơ đồ liên kết, thảo luận.
- **Dưới mỗi hình:** dòng “Mô hình này cho thấy luật đặt ra dẫn tới đâu” cùng hai nhãn, để ảnh chụp mang đi nơi khác vẫn không bị hiểu nhầm.

### Trang danh mục cho người mới

*Diagram: Người mới thấy ba lối vào trước, rồi tới giả thuyết theo chủ đề (Bản phác trang danh mục, bằng tiếng Việt)*

Testable Universe · English \| Tiếng Việt\
Bắt đầu từ đây\
Xem một ví dụ trọn vẹn · Từ một câu tới kết luận · 5 phút\
Tự chạy một phép thử · Một lệnh trên máy của bạn · 30 phút\
Đóng góp · Gửi ý, hoặc dịch một trang · 20 phút\
Chủ đề · Kết quả · Độ khó · Ngôn ngữ\
Năng lượng tối và sự giãn nở\
H-0001: Năng lượng tối yếu dần khi vũ trụ lớn lên · Phép thử 1: chưa bị bác, chưa được chứng minh · Phép thử 2: bị bác · Vật lý phổ thông, có Anh và Việt\
Sự sống và độ phức tạp\
H-0002: Vũ trụ tự nảy mầm · Chỉ có mô hình, chưa có số liệu thật để so\
Khởi đầu\
Chưa có giả thuyết nào. Gửi ý đầu tiên

- **Ba lối vào:** xem một ví dụ, tự chạy một phép thử, hoặc đóng góp. Mỗi lối ghi sẵn mất bao nhiêu phút.
- **Sáu chủ đề:** khởi đầu, năng lượng tối và sự giãn nở, vật chất và các lực, thời gian và số chiều, sự sống, tương lai của vũ trụ.
- **Bốn bộ lọc:** chủ đề, kết quả, độ khó, ngôn ngữ.
- **Thứ tự mặc định:** phép thử đang chờ người chạy đứng trước. Bài bị bác hiện rõ như mọi bài khác.

**Công cụ:** [Astro Starlight](https://starlight.astro.build/guides/i18n) dựng trang, vì nó có sẵn nhiều ngôn ngữ và tự hiện bản Anh kèm thông báo khi trang chưa dịch. [giscus](https://giscus.app/) đưa thảo luận GitHub xuống dưới mỗi trang, có giao diện tiếng Việt, nhưng người viết phải có tài khoản GitHub.

### Có cần N100 hay VPS không

**Trang web thì không.** Với kho công khai, GitHub Pages cho [gắn tên miền riêng ở gói miễn phí](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages).

| Phần | Đặt ở đâu | Cần từ |
| --- | --- | --- |
| Xem thử | Máy của bạn | Giai đoạn 0 và 1 |
| Trang web và API đọc | GitHub Pages với tên miền riêng | Giai đoạn 2 |
| Cổng nhận bài và AI sàng lọc | N100, trong một container riêng. Đường thay thế là [Cloudflare Workers miễn phí](https://developers.cloudflare.com/workers/platform/limits), 100.000 lượt mỗi ngày | Giai đoạn 2 |
| VPS | Chưa cần. Chỉ tính tới khi N100 hay tắt |  |

- **Trang không phụ thuộc máy ở nhà:** N100 tắt thì chỉ biểu mẫu tạm đóng, còn trang và mọi kết quả vẫn mở.
- **Mã của người lạ không bao giờ chạy trên N100,** vì ở đó có khoá API của bạn.
- **Khi trỏ tên miền:** lấy địa chỉ có `www` làm chính, và xác minh tên miền trên GitHub trước để người khác không chiếm được.

### Phiếu được làm gì

| Phiếu được | Phiếu không được |
| --- | --- |
| Xếp thứ tự việc của tháng tới | Đổi nhãn hay kết luận |
| Chọn số liệu nên thêm trước | Bỏ qua bước kiểm chuẩn |
| Đoán kết quả trước khi phép thử chạy | Xoá kết quả xấu hoặc sửa quy tắc |

Mỗi tháng lấy ba việc nhiều phiếu nhất trên GitHub Discussions. Bạn có quyền bỏ một việc, nhưng phải ghi lý do công khai. Phiếu dự đoán có bốn ô: bị bác, chưa phân định, chưa bị bác, thắng mô hình chuẩn. Khi có kết quả, trang chấm ai đoán gần nhất, và đó cũng là cách khen người tham gia mà không thưởng theo số lượng.

## 9. Người, sức duyệt và nội quy

| Vai | Việc | Lúc đầu là ai |
| --- | --- | --- |
| Chủ dự án | Giữ quy tắc, quyết phần còn tranh cãi, quản nội quy | Bạn |
| Tác giả | Viết giả thuyết và điều kiện sai | Bạn, sau đó ai cũng được |
| Người chạy lại | Chạy lại hoặc viết lại phép thử | Một tới hai người quen |
| Người xét | Đọc phép thử có hỏi đúng câu không | Cần tìm một người học vật lý hoặc thống kê |
| Người giữ ngôn ngữ | Kiểm bản dịch, báo bản cũ | Bạn giữ Anh và Việt |

Một người làm được nhiều vai, nhưng không ai vừa là tác giả vừa là người chạy lại vừa là người xét của cùng một phép thử.

### Sức duyệt là chỗ nghẽn

Mình giả định bạn có 5 giờ rảnh mỗi tuần, tức khoảng 20 giờ mỗi tháng. Nếu một giả thuyết tốn 2 giờ của bạn, tính cả hỏi lại và xem kết quả chạy lại, thì bốn cái mất 8 giờ, còn 12 giờ cho phần của bạn và cho việc trả lời người khác. Hai con số này là ước lượng, và giai đoạn 1 sẽ đo lại.

- **Cổng 1, máy:** đủ trường, chạy được, kiểm chuẩn đúng, không có số gõ tay. Hỏng thì PR không gộp được.
- **Cổng 2, AI:** xếp hàng chờ, hỏi lại tác giả, đánh dấu bài đáng ngờ.
- **Cổng 3, bạn, khoảng 15 phút:** câu hỏi có rõ không, có người thật đứng sau không, đã có ai làm chưa.
- **Cổng 4, người xét:** chỉ dành cho phép thử muốn nhận nhãn “thắng mô hình chuẩn”.
- **Trần:** hàng chờ quá tám thì biểu mẫu tạm đóng. GitHub cho [giới hạn PR và issue của người ngoài](https://visualstudiomagazine.com/articles/2026/06/30/github-extends-contribution-controls-from-prs-to-issues.aspx).

### Cổng sàng lọc bằng AI

*Diagram: Không bài nào tự lên trang công khai (Đường đi của một bài gửi, từ biểu mẫu tới trang công khai)*

Hàng chờ riêng tư, người ngoài chưa thấy\
1\. Gửi bài · Biểu mẫu hoặc API, chỉ chữ, không kèm mã\
2\. Máy kiểm · Thiếu mục, quá dài, ký tự ẩn, trùng tên\
3\. AI sàng lọc · Có con số, có điều kiện sai, có dấu gian lận\
4\. Bạn duyệt · Đọc chính bài gửi, không chỉ lời AI\
5\. Công khai · Vào kho mở, trang web tự cập nhật\
Trả lại tác giả, kèm lý do\
Thiếu thì trả lại, kèm tối đa ba câu hỏi Nghi gian lận thì đánh dấu cho bạn xem\
Từ chối thì ghi lý do cho tác giả

AI được cố ý giữ ít quyền. Aikido đã khiến AI trong hệ thống dựng mã [để lộ khoá bí mật](https://aikido.dev/blog/promptpwnd-github-actions-ai-agents) chỉ bằng chữ cài trong bài gửi. Một nghiên cứu năm 2026 thử [mười một kiểu tấn công](https://arxiv.org/abs/2606.09935) trên quy trình của bốn hãng AI, và hãng nào cũng dính ít nhất một kiểu nặng. Vì vậy:

- **AI không có công cụ, không có khoá, không có mạng.** Nó đọc một bài và trả lời theo một mẫu cố định.
- **Trả lời sai mẫu thì bỏ.** Bài tới bạn với ghi chú “chưa sàng lọc”.
- **Dấu hiệu gian lận thắng chữ “đạt”.** AI bị lừa nói “đạt” thì bài vẫn bị đánh dấu nếu có dấu hiệu.
- **Giả thuyết mới không đi bằng PR.** PR trên kho công khai thì ai cũng thấy ngay khi mở, nên giả thuyết mới đi qua biểu mẫu vào hàng chờ riêng tư. PR dành cho chạy lại, bản dịch, mô hình và lời sửa.

API endpoint của bạn lo phần gọi AI. Trước khi bật, cho nó chấm mười bài mẫu trong gói khởi đầu: bốn bài tốt, hai bài cần sửa, bốn bài phải đánh dấu. Đúng cả mười, ba lần liền, thì mới dùng thật.

### Nội quy với AI

- AI được viết ý, viết mã, dịch và tìm lỗi. Người gửi ghi AI nào đã làm phần nào.
- Người gửi trả lời ba câu bằng lời của mình: con số nào, sai khi nào, ai đã làm trước đó. Không trả lời được thì bài quay về nháp.
- AI không đứng tên tác giả. [Linux](https://www.tomshardware.com/software/linux/linux-lays-down-the-law-on-ai-generated-code-yes-to-copilot-no-to-ai-slop-and-humans-take-the-fall-for-mistakes-after-months-of-fierce-debate-torvalds-and-maintainers-come-to-an-agreement) và [Zenodo](https://support.zenodo.org/help/en-gb/13/227) cũng đặt trách nhiệm ở con người.
- Số liệu do AI bịa hoặc nguồn không tồn tại: đóng bài, nghỉ ba tháng. Lần hai thì khoá hẳn.
- Chữ tối đa 800 từ một trang. Tài liệu dài để ở liên kết.

## 10. Bản quyền, an toàn và luật

**Bản quyền**

- **Mã:** MIT. **Chữ và hình:** CC BY 4.0. **Kết quả tự chạy:** CC0. **Số liệu bên ngoài:** giữ giấy phép gốc, ví dụ [DESI dùng CC BY 4.0](https://data.desi.lbl.gov/doc/acknowledgments/) và đòi trích dẫn.
- **Phần thuần AI viết:** Cục Bản quyền Mỹ cho rằng [chỉ ra lệnh cho AI thì chưa thành tác giả](https://www.copyright.gov/newsnet/2025/1060.html), nên giấy phép có thể không ràng buộc được phần đó. Việc ghi công ở đây dựa vào nếp chung của cộng đồng.
- **Ghi công:** mỗi trang tự liệt kê tác giả, người chạy lại, người xét, người dịch và AI đã dùng. Người gửi ký dòng `Signed-off-by` để xác nhận mình có quyền gửi.
- **DOI:** Zenodo xếp [bản AI viết thô nộp như nghiên cứu](https://support.zenodo.org/help/en-gb/2/141) vào loại không nhận. Chỉ xin DOI cho phép thử đã có người chạy lại, không xin cho giả thuyết.

**An toàn khi chạy mã của người lạ**

- Mô hình nằm trong khung `iframe` với `sandbox="allow-scripts"`, đặt ở tên miền khác trang chính. Không bao giờ thêm `allow-same-origin` khi cùng tên miền, vì [hai cờ đó đi cùng nhau thì khung tự gỡ được lớp cách ly](https://web.dev/articles/sandboxed-iframes).
- Khung không được gọi mạng, không tải mã từ nơi khác, nặng tối đa 2 MB. Người xem bấm thì mới chạy, và luôn có nút dừng.
- Trên GitHub, mã của người ngoài chỉ chạy với kiểu `pull_request`, tức [không có khoá bí mật và chỉ được đọc](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target). Không dùng `pull_request_target`. Lần chạy đầu của người mới phải chờ bạn bấm duyệt.

**Luật ở Việt Nam** (mình không phải luật sư, và chỉ đọc được một phần văn bản cùng bản tóm tắt)

- [Nghị định 147/2024](https://vanban.org/van-ban/nghi-dinh-147-2024-nd-cp-quan-ly-cung-cap-su-dung-dich-vu-internet-thong-tin): mạng xã hội trong nước cần giấy phép khi từ 10.000 lượt truy cập một tháng hoặc trên 1.000 người dùng thường xuyên, dưới mức đó cần giấy xác nhận thông báo. Trang cá nhân thì không cần. Mạng xã hội còn phải [xác thực số điện thoại và lưu nhật ký hai năm](https://bnix.vn/nghi-dinh-147-2024-website-co-binh-luan-dien-dan-can-lam-gi/). Để thảo luận trên GitHub thì trang của bạn chỉ là trang đọc.
- [Luật Trí tuệ nhân tạo](https://luatminhkhue.vn/yeu-cau-bat-buoc-doi-voi-noi-dung-tao-boi-ai-tu-1-3-2026.aspx) có hiệu lực từ 1/3/2026 và đòi gắn nhãn một số nội dung AI. Dự án gắn nhãn AI cho mọi trang nên đã theo hướng đó.

## 11. Lộ trình

Thời gian là ước lượng của mình với 5 giờ mỗi tuần. Điều kiện qua giai đoạn quan trọng hơn ngày tháng.

### Giai đoạn 0: chạy trọn một lần (tuần 1 và 2)

- **Làm:** mở gói khởi đầu trên máy của bạn, cho H-0001 chạy đúng, viết hướng dẫn chạy lại dài một trang. Chưa cần GitHub.
- **Qua khi:** một người khác chỉ đọc hướng dẫn mà chạy được phép thử 1 trong 30 phút, lệch không quá 0,05.

### Giai đoạn 1: ba giả thuyết, ba kiểu (tuần 3 tới 8)

- **Làm:** H-0001 có số liệu thật. H-0002 là “Vũ trụ tự nảy mầm”, chỉ có mô hình. H-0003 là một ý chưa ai đo được, để thử nhãn “chưa kiểm được”. Mời ba tới năm người. Dựng trang Anh và Việt, bắt đầu bằng trang danh mục, xem thử trên máy bạn. Cho AI sàng lọc chấm mười bài mẫu.
- **Qua khi:** hai người khác bạn đã chạy lại, một lỗi thật đã được sửa qua liên kết `corrects`, và bạn đo được một giả thuyết tốn không quá 2 giờ xét.

### Giai đoạn 2: mở công khai (tháng 3 tới 6)

- **Làm:** công khai kho và trang với tên miền riêng, mở cổng nhận bài trên N100, bật giscus, đặt trần PR, mở phiếu xếp việc hằng tháng.
- **Qua khi:** mười người ngoài có đóng góp được nhận, ba người quay lại ở tháng sau, và một nửa số bài được trả lời trong 14 ngày.

### Giai đoạn 3: sống được khi bạn vắng (tháng 7 tới 12)

- **Làm:** người xét thứ hai, phiếu dự đoán, ngôn ngữ thứ ba nếu có người giữ, DOI cho phép thử đã chạy lại.
- **Qua khi:** dự án chạy trọn một tháng mà bạn không phải động vào.

### Tìm những người đầu tiên

Lời mời nên là “hãy chạy lại phép thử này và báo con số của bạn”, không phải “hãy gửi giả thuyết”. Mỗi lời mời công khai đều do bạn quyết.

1. **Người quen biết lập trình:** một tới hai người, ngay ở giai đoạn 0.
2. **Giới thiên văn trẻ trong nước:** Hội Thiên văn Vũ trụ Việt Nam vừa họp hội nghị thường niên ngày 21/12 ở Hà Nội cùng câu lạc bộ USAC, và Hà Nội tổ chức Olympic Thiên văn quốc tế năm nay với 320 thí sinh, theo [Nhân Dân](https://nhandan.vn/thuc-day-nghien-cuu-khoa-hoc-va-pho-bien-kien-thuc-thien-van-post1012191.html). Một bài thực hành chạy lại số liệu thật, bằng tiếng Việt, hợp với sinh viên và câu lạc bộ.
3. **Người viết lý thuyết cùng AI ở nước ngoài:** r/LLMPhysics đã đòi mã chạy lại được. Mời họ đưa một giả thuyết qua cổng, từ giai đoạn 2.

## 12. Chi phí, rủi ro và dấu hiệu dừng

| Khoản | Giá | Ghi chú |
| --- | --- | --- |
| [Máy kiểm trên GitHub](https://docs.github.com/en/billing/managing-billing-for-github-actions/about-billing-for-github-actions) | 0 USD với kho công khai | Kho riêng tư ở gói miễn phí có 12 USD tính toán mỗi tháng |
| [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) | 0 USD | Gói miễn phí chỉ cho kho công khai. Trang tối đa 1 GB, khoảng 100 GB truyền tải mỗi tháng |
| [Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits), dự phòng | 0 USD | 500 lần dựng mỗi tháng |
| [Tên miền .org](https://porkbun.com/about/domain-cost-calculator/org.txt) | 8 tới 10 USD năm đầu, 11 tới 24 USD các năm sau | Tuỳ nơi bán, giá tháng 10/2026 |
| AI để viết và dịch | Gói bạn đang dùng | Không cần mua thêm lúc đầu |
| AI sàng lọc | API endpoint của bạn | Mỗi bài gửi gọi AI một lần, tối đa hai. Bài hỏng ở cổng máy thì không gọi |
| Cổng nhận bài | 0 USD thêm, trên N100 bạn đang có | Từ giai đoạn 2. Trang web không phụ thuộc vào nó |

| Rủi ro | Dấu hiệu | Làm gì |
| --- | --- | --- |
| Ngập giả thuyết AI | Hàng chờ quá tám, hoặc hơn nửa bài không có người đứng sau | Đóng biểu mẫu, chỉ nhận theo lời mời |
| Bạn kiệt sức | Quá 8 giờ mỗi tuần suốt một tháng | Giảm trần xuống hai bài, tìm người xét thứ hai trước khi nhận thêm |
| Không ai chạy lại | Ba tháng công khai mà người ngoài chạy lại chưa tới năm lượt | Thu về dự án cá nhân có kho mở, thôi xây cộng đồng |
| Thành phòng trưng bày hình đẹp | Sáu tháng không có phép thử nào dùng số liệu thật | Đổi tên cho đúng: trang mô phỏng, bỏ chữ kiểm chứng |
| Bị hiểu là chứng minh | Người ta trích “mô hình chạy được” làm bằng chứng | Đưa hai nhãn vào chính tấm hình |
| Phụ thuộc GitHub | Đổi giá hoặc khoá tài khoản | Mỗi tháng lưu một bản sao đầy đủ ở nơi khác |

## 13. Chuyển về máy của bạn, và tuần đầu tiên

Mình chưa thấy cách chuyển nguyên cuộc trò chuyện này sang Project trên máy bạn. Vì vậy mình đóng gói mọi thứ phiên làm việc ở đó cần: các quyết định của bạn, kế hoạch này, bộ quy tắc, mẫu, công cụ kiểm và H-0001 với mã chạy được. Claude trên máy đó đọc từ gói, không cần biết cuộc trò chuyện cũ.

### Bốn bước

1. **Tải gói** bo-khoi-dau-vu-tru.zip ở tin nhắn mình gửi kèm, rồi giải nén vào một thư mục riêng. Đừng đặt chung với dự án khác.
2. **Mở thư mục đó** trong Claude Desktop: thẻ **Code**, chọn **Local**, rồi **Open folder…** ([hướng dẫn](https://code.claude.com/docs/en/desktop-quickstart)).
3. **Chọn chế độ Plan** để Claude trình kế hoạch trước khi sửa gì.
4. **Dán tin nhắn đầu tiên** có sẵn trong tệp BAT-DAU-O-DAY.md.

Muốn có Project thì vào **Projects**, bấm **+**, chọn **Use an existing folder** và chọn đúng thư mục đó ([hướng dẫn](https://support.claude.com/en/articles/14116274-organize-your-tasks-with-projects-in-claude-cowork)). Hai cách dùng chung một thư mục, còn thẻ Code hợp hơn cho việc viết mã và chạy thử.

Từ lúc đó, thư mục trên máy bạn là bản chính. Tài liệu này để tra lại.

### Tuần đầu, khoảng bốn giờ

- [ ] Kiểm và mua tên miền cho Testable Universe (15 phút)
- [ ] Mở gói, cho Claude chạy các bước kiểm (30 phút)
- [ ] Viết hướng dẫn chạy lại dài một trang, Anh và Việt (1 giờ)
- [ ] Nhờ một người quen làm theo, ghi lại chỗ họ mắc (1 giờ)
- [ ] Lập tổ chức GitHub miễn phí và một kho riêng tư, bằng tài khoản cá nhân (30 phút)
- [ ] Đẩy lên kho riêng tư và cho máy kiểm chạy (45 phút)

Mình đã giải nén gói này vào một thư mục trống và chạy thử. H-0001 ra đúng các con số cũ, và 30 phép thử của công cụ đều qua. Phần lớn các phép thử đó cố ý làm hỏng một thứ, như dời điều kiện sai sau khi đăng ký hay chèn mã vào bản dịch, để xem công cụ có bắt được không.

## 14. Chỗ mình chưa kiểm được

- **Số giờ rảnh của bạn** và số giờ xét một giả thuyết là giả định. Hai con số này quyết định trần bốn bài mỗi tháng.
- **Các ngưỡng** như bốn bài, tám bài chờ, 14 ngày, 90 ngày là đề xuất của mình, không lấy từ nghiên cứu nào.
- **Luật:** mình không mở được bản gốc của Điều 27 Nghị định 147 và chỉ đọc bài tóm tắt về Luật Trí tuệ nhân tạo.
- **Tên dự án:** mới tìm trên web và GitHub, chưa kiểm tên miền hay nhãn hiệu.
- **AI sàng lọc:** mới thử với câu trả lời giả. Chưa AI thật nào chấm mười bài mẫu, và mình đoán API endpoint của bạn dùng định dạng chat phổ biến.
- **Windows:** gói mới chạy trên Linux. Mình đã tránh những chỗ hay hỏng trên Windows, nhưng chưa ai chạy ở đó.
- **Công cụ** chưa làm phần “có lời sửa đang chờ xét” và hạn 90 ngày.
- **Hai diễn đàn Reddit:** mình đọc qua trang phản chiếu, và không thấy ngày của mọi bài.

# Quy tắc và mẫu để chép vào kho

Các tệp viết bằng tiếng Anh vì đó là giao diện chính, kèm bản tiếng Việt của bộ quy tắc. Mẫu này đã sửa theo những chỗ hỏng khi chạy thử H-0001.

## RULES.md

```text
# Rules, version 1.1.0

A. Five fixed points
1. The condition that would show a hypothesis wrong is written and locked
   before the test is run.
2. Failed, refuted and void results stay on the page, as visible as successes.
3. A model that runs shows where its own rules lead. By itself it says nothing
   about the real universe.
4. Votes order the work. They never set a label, a verdict or a rule.
5. A named person answers for every contribution, whatever AI was used.

B. Stages
draft       text and numbers may change freely
registered  claim, tests and wrong-conditions are locked; a change makes a new version
closed      no open tests, or withdrawn by the author with a reason

C. Labels are computed by tools/check.py and never typed
Model:  M0 no runs | M1 run by the author | M2 rerun by someone else
        M3 rewritten from scratch by someone else
Data, per test:  not testable yet | not run | refuted | undecided
        compatible, not proven | beats the baseline on unseen data
        void | needs rerun

D. Verdicts
1. Every test is compared with a named baseline, normally the standard model.
2. A sanity check comes first: the model must recover a published number.
   If it does not, the test is void.
3. Default for one number under test: refuted at 9 or more chi-square points
   worse than the best fit, compatible below 4, undecided in between.
   Other thresholds are allowed if written before the run.
4. "Beats the baseline" needs data nobody involved had seen at registration.

E. Reruns
1. One command, python tools/run.py <hypothesis> <test>, writes one result file.
2. Random numbers come from a recorded seed. No system clock.
3. Results are compared within the stated tolerance, not digit by digit.
4. A rerun by the author, or by the same AI working for the author, stays M1.

F. Languages
1. Numbers live only in hypothesis.yml. Pages call them, never retype them.
2. Order of authority: hypothesis.yml, then English, then translations.
3. Each translation carries the fingerprint of the English text it was made from.
4. AI may translate. A page nobody checked says so.
5. A language opens when one person agrees to keep it, and becomes read-only
   after six months without a keeper.
6. A translation arrives as a pull request or through the API. Both go through
   the same check, tools/translations.py, and then to the language's keeper.
7. A translation keeps every number call, link, command, heading and bold label
   of the English text, and adds none.
8. "Checked" means that a person who reads both languages has read both texts.
   An AI can't be that person.

G. Links
1. Types: cites, extends, uses_model_of, corrects, disputes, competes_with,
   supersedes. A link names the version and the part it points to.
2. An accepted correction makes a new version of the corrected hypothesis.
   Its tests need a rerun, and everything that extends it or uses its model
   is flagged "base changed".
3. Nobody accepts a correction to their own work, or their own correction.

H. AI
1. Say which AI did what. AI is never listed as an author.
2. The person answers three questions in their own words: which number,
   what would show it wrong, who has done this before.
3. Invented data or sources close the contribution. Three months out the
   first time, for good the second.

I. Limits, version 1.0
One open hypothesis per new contributor. Four accepted per month.
Form closes above eight waiting. Text up to 800 words, model up to 2 MB,
test up to 10 minutes. No server-side code from contributors.

J. How a submission becomes public
1. A new hypothesis is sent to a private queue, never straight to the public site.
2. Order: machine check, AI screening, a person's decision, then public.
3. The AI only sorts the queue. It can't publish, delete, set a label or approve,
   and its answer counts as untrusted text.
4. Only certain faults go back without a person looking: a missing field, a size
   limit, hidden characters, code inside text, or a question the author can answer.
5. A person reads everything else, including what the AI flagged.
6. An author who thinks the screening was wrong can ask for a person once.
7. Approval means "in the right form", not "true".
8. The first submission carries no code. Code comes later, as a pull request.

K. Changing these rules
1. 1.0.x wording, 1.x additions that change no verdict, x.0 anything that can.
2. A proposal in proposals/, open for 14 days, with a trial on three existing
   hypotheses showing which labels would change.
3. Old verdicts keep the rules version they were made under.
4. Section A changes only with the owner and one other reviewer agreeing.
```

## RULES.vi.md

```text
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
```

## hypothesis.yml

Mẫu trống. Bản đã điền nằm ở thẻ Ví dụ H-0001.

```yaml
id: H-0000
version: 1.0.0
rules: 1.1.0                 # rules version this is judged under
stage: draft                 # draft | registered | closed
registered_on:
lock: ""                     # printed by: python tools/check.py --lock H-0000
title:
topic:                       # an id from catalogue/catalogue.yml
level:                       # beginner | intermediate | advanced
author: {human: "@name", ai: "which AI, for what; or none"}
written_in: vi               # language the author first wrote in
claim:
  formula: ""                # the idea as an equation or a rule
  value: {}                  # the number this version claims
  consequence: ""            # what follows if it is right
baseline: {name: "", value: {}}   # what it has to beat
prior_work: []               # who has done this before
links: []                    # - {type: extends, to: H-0001@1.0.0, part: claim}
why_not_testable: ""         # fill this in, and set tests: [], when nothing can be measured yet
tests:
  - id: T1
    run: ""                  # one command, for example: node tests/t1.js
    rewrites: []             # the same test written again by someone else
    applies_to: {}           # which claimed number this test is about
    bridge: ""               # what else must be true for the test to count
    data: {name: "", ref: "", licence: ""}
    data_known_before: known # unseen | partly | known
    fitted: {}               # numbers allowed to adjust, with ranges
    fixed: {}                # numbers taken as given
    sanity: {quantity: "", published: 0, error: 0}
    statistic: ""
    refuted_if: ">= 9"
    compatible_if: "< 4"     # in between is undecided
    beats_baseline_if: ">= 9"  # only used when data are unseen
    tolerance: 0.05          # how far two runs may differ
    approximations: []
    not_covered: ""          # what this test cannot say
```

## index.en.md và index.vi.md

```text
---
lang: vi
source: index.en.md
source_hash: 12 ký tự, công cụ tự điền
translated_by: {human: "@name", ai: "which AI"}
checked_by: none
---
# Tên giả thuyết
**Trong một câu.**
**Điều gì cho thấy ý này sai.** {{T1.data}}: bị bác nếu {{T1.refuted_if}}.
**Điều chưa nói.**
**Bạn chạy lại thế nào.**
```

Bản Anh dùng cùng khung, không có ba dòng về bản dịch.

## results/T1-name.json

```json
{
  "test": "T1",
  "version": "1.0.0",
  "runner": {"human": "@name", "ai": "none"},
  "independent_of_author": true,
  "rewritten": false,
  "code": "node tests/t1.js",
  "machine": "Node 22, Windows 11",
  "ran_on": "2027-01-10",
  "sanity": 0.297,
  "value": 2.3253,
  "gain_over_baseline": 0
}
```

## Mẫu PR

```text
What this adds (one):  hypothesis | model | rerun | correction | translation | rule
Hypothesis and version:
Which number would show it wrong?   (your own words)
Who has done this before?           (link)
AI used, and for what:
I ran python tools/run.py and the result file is included:  yes | no
I can explain every line I am sending:           yes | no
Signed-off-by:
```

## Mẫu gửi giả thuyết, và mẫu gửi bản dịch

Hai mẫu này dùng cho cổng nhận bài. Biểu mẫu trên trang điền sẵn mẫu đầu cho người gửi.

```json
{
  "title": "",
  "idea": "",
  "number": "",
  "wrong_if": "",
  "prior_work": "",
  "ai_used": "",
  "author": "@name",
  "language": "vi"
}
```

```json
{
  "language": "vi",
  "target": "H-0001",
  "source_hash": "copy it from api/v1/translate/vi.json",
  "text": "the whole page, headings and bold labels included",
  "translated_by": {"human": "@name", "ai": "which AI, or none"},
  "checked_by": "none"
}
```

Bản đầy đủ của mọi tệp, cùng công cụ kiểm, nằm trong gói khởi đầu ở mục 13 của thẻ Kế hoạch.

# Ví dụ H-0001: sức đẩy của vũ trụ yếu dần

**Bản “yếu dần 50%” của trang “Vũ trụ tới vô tận” chưa bị bác ở phép thử 1 và bị bác ở phép thử 2.** Cú sập sau 120 tỷ năm trên trang đó là hệ quả đúng của luật đặt ra, nhưng số liệu thật không ủng hộ luật ấy.

Mình chọn trang này vì trong các mô phỏng đã làm ở đây, nó đối chiếu được thẳng với số đo thật của vũ trụ. Trang và mã của nó không bị sửa gì.

## Từ ý tới con số

1. **Ý:** năng lượng tối, thứ đẩy không gian nở nhanh, yếu dần khi vũ trụ lớn lên. Đến lúc nào đó vũ trụ ngừng nở rồi co lại.
2. **Công thức:** mỗi lần vũ trụ lớn gấp đôi, mật độ năng lượng tối đổi thêm một phần cố định x của giá trị hôm nay.
3. **Con số:** x = −0,5. Khi đó vũ trụ ngừng nở ở khoảng 60 tỷ năm và sập ở khoảng 120 tỷ năm sau Vụ nổ lớn.
4. **Mốc phải vượt qua:** mô hình chuẩn, x = 0, năng lượng tối không đổi.
5. **Điều kiện sai, ghi trước khi chạy:** x = −0,5 kém bản khớp nhất từ 9 điểm χ² trở lên.

```latex
\rho(a) = \rho_0 \,\bigl(1 + x \log_2 a\bigr)
```

Không ai chờ 120 tỷ năm để xem vũ trụ có sập không. Phép thử vì thế nhắm vào x hôm nay, không nhắm vào cú sập.

## Kiểm chuẩn trước

Với mô hình chuẩn, chương trình phải ra lại con số mà nhóm [DESI](https://arxiv.org/pdf/2503.14738) đã công bố từ cùng số liệu.

| Đại lượng | Mình chạy ra | DESI công bố |
| --- | --- | --- |
| Tỷ lệ vật chất, x = 0 | 0,2970 | 0,2975 ± 0,0086 |
| Thang khoảng cách H₀r\_d, x = 0 | 101,56 | 101,54 ± 0,73 |
| Hệ số w khi giữ cố định | −0,914 | −0,916 ± 0,078 |

Cả ba khớp, nên phép thử 1 được chạy tiếp.

## Kết quả

| Phép thử | Số liệu | x khớp nhất | x = −0,5 kém bản tốt nhất | Nhãn |
| --- | --- | --- | --- | --- |
| T1 | 13 số đo khoảng cách thiên hà của DESI | −0,20 (+0,18; −0,19) | 2,3 điểm | Chưa bị bác, chưa được chứng minh |
| T2 | T1, thêm số đo ánh sáng từ vũ trụ sơ khai | +0,06 (+0,09; −0,08) | 33,4 điểm | Bị bác |

*Chart: Bản yếu dần 50% chưa bị bác ở phép thử 1, (Mình tính ngày 27/12/2026 từ số liệu DESI DR2 và số đo vũ trụ sơ khai)*

**Đọc kết quả cho đúng:**

- Mô hình chuẩn x = 0 vẫn đứng vững ở cả hai phép thử, chỉ kém bản khớp nhất 1,3 và 0,5 điểm.
- Trong công thức này, phép thử 2 còn để ngỏ x từ khoảng −0,20 tới +0,37.
- Vậy “vũ trụ sẽ sập” chưa bị bác. Với x = −0,1, vũ trụ vẫn sập, nhưng ở khoảng 509 tỷ năm.
- Thứ bị bác là một phiên bản cụ thể: yếu nhanh tới mức sập ở 120 tỷ năm.

## Mẫu hỏng ở đâu, và đã sửa gì

| Cách làm ban đầu | Chuyện xảy ra | Đã thêm vào mẫu |
| --- | --- | --- |
| Lấy nguyên các hằng số của trang, không cho chỉnh gì | x = −0,5 lệch 141,7 điểm, và mô hình chuẩn cũng lệch 33,0 điểm trên 13 số đo. Cả hai bị loại oan. | `fitted`, `fixed` và bước kiểm chuẩn `sanity` |
| Một kết luận cho cả giả thuyết | Qua phép thử 1, hỏng phép thử 2 | Nhãn cho từng phép thử |
| Chỉ có đúng hoặc sai | 2,3 điểm không đủ để bác, cũng không đủ để tin | Vùng “chưa phân định” và câu “chưa được chứng minh” |
| “Chạy lại ra cùng kết quả” | Hai chương trình khớp tới bốn chữ số thập phân, không khớp từng bit | `tolerance` |
| Không hỏi ai đã biết số liệu | Mình đã biết đại ý kết quả của DESI trước khi viết điều kiện | `data_known_before` |
| Ghi thẳng câu “vũ trụ sập” làm dự đoán | Phép thử không đo được cú sập | `bridge` và `applies_to` |
| Coi hai chương trình là hai người kiểm | Cả hai do cùng một AI viết | `independent_of_author` |
| Trả lời `yes` hoặc `no` trong tệp | Máy đọc chữ `yes` thành giá trị đúng/sai và mất nghĩa | Ba từ rõ nghĩa: `unseen`, `partly`, `known` |

## Chạy lại tới đâu

Phép thử 1 có hai chương trình: một bản JavaScript đọc nguyên tệp mô hình của trang, một bản Python viết lại từ đầu. Hai bản ra cùng con số 2,3253. Cả hai do mình viết, nên nhãn mô hình vẫn là **M1**. H-0001 cần một người thật chạy lại để lên M2, và đó là việc đầu tiên nên mời.

## Bản đã điền

```yaml
id: H-0001
version: 1.0.0
rules: 1.0.0
stage: registered
registered_on: 2026-12-27
title: Dark energy weakens by a fixed share each time the universe doubles in size
author: {human: "@sesshomaru996", ai: "Claude, wrote text and code"}
written_in: vi
claim:
  formula: "rho(a) = rho_0 * (1 + x * log2(a))"
  value: {x: -0.5}
  consequence: "Expansion stops about 60 Gyr after the Big Bang, collapse at about 120 Gyr"
baseline: {name: "constant dark energy (LCDM)", value: {x: 0}}
prior_work: ["arXiv:2503.14738"]
links: []
tests:
  - id: T1
    applies_to: {x: -0.5}
    bridge: "Flat space, ordinary matter and light behave as in the standard model"
    data: {name: "DESI DR2 BAO, Table IV, 13 numbers", ref: "arXiv:2503.14738", licence: CC-BY-4.0}
    data_known_before: known
    fitted: {omega_m: [0.1, 0.6], H0_rd: free}
    fixed: {omega_r: 9.1e-5}
    sanity: {quantity: omega_m at x=0, published: 0.2975, error: 0.0086}
    statistic: "dchi2 = chi2(claim) - chi2(best x)"
    refuted_if: ">= 9"
    compatible_if: "< 4"
    tolerance: 0.05
    not_covered: "supernovae, early universe"
  - id: T2
    applies_to: {x: -0.5}
    bridge: "Same as T1, and early-universe physics is standard"
    data: {name: "T1 data + CMB angle and densities", ref: "arXiv:2503.14738 App. A, via arXiv:2602.09705", licence: CC-BY-4.0}
    data_known_before: known
    fitted: {omega_b: free, omega_bc: free, h: free}
    fixed: {neutrino_mass_eV: 0.06}
    sanity: {quantity: omega_m at x=0, published: 0.3027, error: 0.0036}
    statistic: "dchi2 = chi2(claim) - chi2(best x)"
    refuted_if: ">= 9"
    compatible_if: "< 4"
    tolerance: 0.5
    approximations: ["recombination redshift from a fitting formula, calibrated once"]
    not_covered: "supernovae"
```

## Giới hạn của ví dụ này

- **Phép thử 2 dùng công thức gần đúng.** Ở mô hình chuẩn, tỷ lệ vật chất ra 0,3008 so với 0,3027 ± 0,0036 của DESI, tức lệch khoảng nửa sigma. Khoảng cách 33,4 so với ngưỡng 9 đủ rộng để kết luận không đổi, theo đánh giá của mình.
- **Số đo vũ trụ sơ khai** lấy từ [một bài khác chép lại](https://arxiv.org/pdf/2602.09705), vì mình không mở được phụ lục gốc của DESI.
- **Chưa có siêu tân tinh.** Đây là phép thử 3 nên làm tiếp.
- **Công thức này chỉ có một con số.** DESI dùng công thức hai con số thì thấy dấu hiệu năng lượng tối thay đổi theo thời gian. H-0001 bị bác không có nghĩa là năng lượng tối đứng yên.

# Nguồn

Mình đọc các trang này ngày 27/12/2026. Một số trang mở qua bản lưu cũ hơn, và mình ghi ngày của bản lưu khi nó trước tháng 12. Mọi ngưỡng, số giờ và lộ trình không có liên kết là ước lượng của mình.

## Dự án và cộng đồng đi trước

- [Equational Theories Project, bài tổng kết](https://arxiv.org/pdf/2512.07087), bản lưu 18/11
- [Polymath8, bài nhìn lại](https://arxiv.org/pdf/1409.8361)
- [Quanta: vì sao AI giải được bài toán Erdős](https://quantamagazine.org/why-the-legendary-erdos-problems-are-falling-to-ai-20260803)
- [Quanta: AI đi qua một cộng đồng toán học](https://www.quantamagazine.org/how-ai-tore-through-a-mathematical-community-20260803/)
- [Tác giả curl: dừng chương trình thưởng](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/)
- [404 Media: arXiv giới hạn số bài](https://404media.co/arxiv-is-rate-limiting-submissions-because-it-cant-keep-up-with-ai-slop)
- [CERN Courier: arXiv phạt bài AI không kiểm](https://cerncourier.com/a/arxivs-one-strike-rule-on-ai/)
- [Physics Forums: quy định về suy đoán](https://www.physicsforums.com/help/speculation/), bản lưu 16/11
- [Zooniverse: ai làm bao nhiêu việc](https://pmc.ncbi.nlm.nih.gov/articles/PMC4311847)
- [Distill: lý do tạm ngừng](https://distill.pub/2021/distill-hiatus/)
- [CoMSES: tiêu chí duyệt mô hình](https://comses.net/reviews)
- [FQXi: thể lệ và cách bỏ phiếu](https://qspace.fqxi.org/competitions/rules)
- r/HypotheticalPhysics và r/LLMPhysics, đọc qua trang phản chiếu nên không dẫn liên kết

## Cách làm khoa học

- [Báo cáo đăng ký trước: 44% so với 96%](https://www.psychologicalscience.org/journals/ampps/25152459211007467/)
- [Dự đoán nghiên cứu nào làm lại được: 73% và 66%](https://pmc.ncbi.nlm.nih.gov/articles/PMC8046229), bản lưu 19/11
- [Bài đã rút vẫn được trích dẫn](https://pmc.ncbi.nlm.nih.gov/articles/PMC9520488), bản lưu 18/11
- [Vì sao khoa học có AI cần kiểm chứng làm nền](https://arxiv.org/abs/2509.01398), bản lưu 13/10
- [CiTO: bộ từ ghi quan hệ trích dẫn](https://sparontologies.github.io/cito/current/cito.html)

## Nền tảng và công cụ

- [GitHub: trần PR cho người ngoài](https://github.blog/open-source/maintainers/how-pull-request-limits-are-cutting-down-the-noise/) và [giới hạn issue](https://visualstudiomagazine.com/articles/2026/06/30/github-extends-contribution-controls-from-prs-to-issues.aspx)
- [GitHub Actions: cách tính tiền](https://docs.github.com/en/billing/managing-billing-for-github-actions/about-billing-for-github-actions)
- [GitHub Actions: chạy mã của người ngoài an toàn](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target)
- [GitHub Pages: giới hạn](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), bản lưu 27/10
- [GitHub Discussions: phiếu và thăm dò](https://docs.github.com/en/discussions/collaborating-with-your-community-using-discussions/participating-in-a-discussion), bản lưu 2/11
- [GitHub: vì sao tách trang người dùng sang tên miền khác](https://github.blog/engineering/yummy-cookies-across-domains/), bản lưu 29/11
- [Cloudflare Pages: giới hạn](https://developers.cloudflare.com/pages/platform/limits)
- [giscus](https://giscus.app/)
- [Astro Starlight: nhiều ngôn ngữ](https://starlight.astro.build/guides/i18n)
- [web.dev: khung cách ly](https://web.dev/articles/sandboxed-iframes)
- [MDN: hàm Math khác nhau giữa trình duyệt](https://developer.mozilla.org/en-US/docs/JavaScript/Reference/Global_Objects/Math)
- [Porkbun: giá tên miền .org](https://porkbun.com/about/domain-cost-calculator/org.txt), bản lưu 22/10

## Dịch thuật

- [MDN: đánh dấu bản dịch theo bản gốc](https://github.com/mdn/mdn-community/discussions/129), bản lưu 27/10
- [Mozilla: đóng băng ngôn ngữ không người chăm](https://hacks.mozilla.org/2020/12/an-update-on-mdn-web-docs-localization-strategy)
- [MIT Technology Review: Wikipedia và bài dịch máy](https://www.technologyreview.com/2025/09/25/1124005/ai-wikipedia-vulnerable-languages-doom-spiral/amp/)

## Bản quyền, AI và luật

- [Cục Bản quyền Mỹ về tác phẩm do AI tạo](https://www.copyright.gov/newsnet/2025/1060.html)
- [Linux: quy định mã có AI hỗ trợ](https://www.tomshardware.com/software/linux/linux-lays-down-the-law-on-ai-generated-code-yes-to-copilot-no-to-ai-slop-and-humans-take-the-fall-for-mistakes-after-months-of-fierce-debate-torvalds-and-maintainers-come-to-an-agreement), bản lưu 26/10
- [Zenodo: nội dung không nhận](https://support.zenodo.org/help/en-gb/2/141) và [quy định dùng AI](https://support.zenodo.org/help/en-gb/13/227), bản lưu tháng 10
- [Nghị định 147/2024/NĐ-CP](https://vanban.org/van-ban/nghi-dinh-147-2024-nd-cp-quan-ly-cung-cap-su-dung-dich-vu-internet-thong-tin) và [bài giải thích cho trang có bình luận](https://bnix.vn/nghi-dinh-147-2024-website-co-binh-luan-dien-dan-can-lam-gi/)
- [Luật Minh Khuê: gắn nhãn nội dung AI](https://luatminhkhue.vn/yeu-cau-bat-buoc-doi-voi-noi-dung-tao-boi-ai-tu-1-3-2026.aspx)

## Ví dụ H-0001 và người tham gia

- [DESI DR2, bài số liệu và kết quả](https://arxiv.org/pdf/2503.14738)
- [Bài chép lại số đo vũ trụ sơ khai, công thức 37 và 38](https://arxiv.org/pdf/2602.09705)
- [DESI: giấy phép số liệu](https://data.desi.lbl.gov/doc/acknowledgments/)
- [Nhân Dân: hội nghị thiên văn tháng 12/2026](https://nhandan.vn/thuc-day-nghien-cuu-khoa-hoc-va-pho-bien-kien-thuc-thien-van-post1012191.html)

## Sàng lọc, tên miền và máy local

- [Aikido: chữ trong issue điều khiển AI của hệ thống dựng mã](https://aikido.dev/blog/promptpwnd-github-actions-ai-agents)
- [GitInject: mười một kiểu tấn công AI trong quy trình GitHub](https://arxiv.org/abs/2606.09935), đọc phần tóm tắt, bản lưu 21/11
- [GitHub Pages: tên miền riêng](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages), bản lưu 19/11
- [Cloudflare Workers: giới hạn gói miễn phí](https://developers.cloudflare.com/workers/platform/limits), bản lưu 26/12
- [Claude Desktop: bắt đầu với thẻ Code](https://code.claude.com/docs/en/desktop-quickstart)
- [Claude Desktop: Project từ một thư mục có sẵn](https://support.claude.com/en/articles/14116274-organize-your-tasks-with-projects-in-claude-cowork)
