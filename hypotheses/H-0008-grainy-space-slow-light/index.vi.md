---
lang: vi
source: index.en.md
source_hash: "16b6aad65868"
translated_by: {human: "@sesshomaru996", ai: "Codex"}
checked_by: none
---
# Nếu không-thời gian có hạt, ánh sáng năng lượng cao có đi chậm hơn không?

**Đọc trong một phút.** Hãy hình dung hai người chạy đến cùng một cánh cửa. Người đến sau có thể chạy chậm hơn, cũng có thể chỉ vì xuất phát muộn. Với một chớp sáng từ xa, ta cũng gặp câu hỏi như vậy. Theo quy luật thông thường, trong khoảng không trống rỗng, mọi gói ánh sáng đều đi nhanh như nhau. Giả thuyết này cho rằng gói nào mang nhiều năng lượng hơn thì mất thêm chút thời gian, và dùng một mức năng lượng làm mốc, gọi là năng lượng Planck, để tính phần thời gian đi thêm. Dựa vào một chớp sáng bừng lên đột ngột, một nghiên cứu đã đặt giới hạn cho độ trễ này. Theo các giả định của nhóm nghiên cứu, ngay cả độ trễ lớn nhất mà dữ liệu còn cho phép cũng nhỏ hơn nhiều so với dự đoán. Phép so sánh này không cho ta biết không-thời gian có trơn, liền mạch ở mọi kích thước hay không.

**Trong một câu.** Không thời gian có hạt ở thang Planck, nên trong chân không, ánh sáng năng lượng cao đi chậm hơn một chút, độ trễ tỉ lệ thuận với năng lượng, với thang đúng bằng năng lượng Planck.

**Điều gì cho thấy ý này sai:** một phân tích giờ đến của tia gamma đã công bố đặt giới hạn dưới (độ tin cậy 95%) cho thang đó cao hơn năng lượng Planck.

**Điều chưa nói.** Dù không-thời gian thật sự có cấu trúc rất nhỏ, ta vẫn có thể đã đoán quá tay khi tính xem ánh sáng chậm đi bao nhiêu.

**Tự chạy thử.** Từ thư mục gốc của kho mã, chạy `python tools/run.py H-0008 T1`

## Trả lời ngắn

1. Hãy hình dung một chớp sáng ở xa đột ngột bừng lên. Ta chia ánh sáng thành từng nhóm theo năng lượng mỗi gói mang theo. Nếu dải năng lượng càng cao thì ta càng thấy chớp sáng bừng lên muộn, liệu một phần ánh sáng đã tụt lại trên đường tới đây?
2. Giả thuyết này dự đoán độ lớn của hiệu ứng. Trên cùng một hành trình, nếu độ chênh năng lượng giữa hai gói tăng gấp đôi thì chênh lệch thời gian đi đường cũng tăng gấp đôi.
3. Nhóm ở đài quan sát LHAASO nghiên cứu một vụ bùng phát ánh sáng năng lượng rất cao có tên GRB 221009A. Theo các giả định của nhóm về vụ nổ, dữ liệu chỉ cho phép độ trễ nhỏ hơn nhiều so với dự đoán. Giới hạn dưới của mức năng lượng dùng làm mẫu số trong phép tính là khoảng 8 lần năng lượng Planck. Mẫu số càng lớn thì độ trễ càng nhỏ.
4. Trước khi đăng ký phép thử, ta gần như đã biết phép so sánh sẽ cho kết quả ra sao. Phép thử mang tên T1 chỉ đối chiếu phép tính với giới hạn đã công bố, không phân tích lại dữ liệu của từng gói ánh sáng.

## Ý tưởng, từng bước một

Hãy chiếu ánh sáng trắng qua một miếng thủy tinh hình nêm, gọi là lăng kính. Ánh sáng tách ra thành nhiều màu. Trong thủy tinh, mỗi màu truyền với một tốc độ khác nhau, nên khi đi qua hai mặt kính, các màu bị bẻ lệch khác nhau. Giờ bỏ miếng kính đi. Nếu một chớp sáng đi đủ xa qua khoảng không trống rỗng, liệu các màu có đến vào những lúc khác nhau?

Chân không là vùng không có vật chất. Thuyết tương đối hẹp mô tả không gian và thời gian khi ta có thể bỏ qua hấp dẫn. Theo thuyết này, ánh sáng màu nào cũng truyền nhanh như nhau trong chân không. Lăng kính giúp ta hình dung điều gì có thể xảy ra khi tốc độ khác nhau. Nó không cho ta lý do để nghĩ chân không cũng giống thủy tinh.

Mỗi gói ánh sáng gọi là một photon. Một photon xanh lam mang nhiều năng lượng hơn một photon đỏ. Tia gamma cũng là ánh sáng, nhưng một photon tia gamma mang nhiều năng lượng hơn hẳn một photon đỏ hay xanh lam. Nếu làm đèn đỏ sáng thêm bằng cách phát thêm photon đỏ thì năng lượng mỗi photon vẫn thế. Vì vậy, theo giả thuyết này, tăng độ sáng của đèn theo cách đó không làm đổi tốc độ của các photon.

Không gian cho biết chớp sáng lóe lên ở đâu, còn thời gian cho biết nó lóe lên lúc nào. Ta gọi cách mô tả gộp cả hai là không-thời gian. Các nhà vật lý kết hợp tốc độ ánh sáng với những con số cố định trong lý thuyết về hấp dẫn và về thế giới rất nhỏ (vật lý lượng tử). Từ đó, họ tính được một độ dài làm mốc, gọi là độ dài Planck. Họ dùng cùng các con số ấy để tính năng lượng Planck.

**Suy đoán.** Tờ giấy trông nhẵn, nhưng nhìn đủ gần ta thấy từng sợi. Có thể ở khoảng cách rất nhỏ, ta không còn mô tả được không-thời gian như một thứ trơn, liền mạch. Tờ giấy chỉ giúp ta hình dung vì sao nhìn xa thì thấy nhẵn. Ở độ dài Planck, không-thời gian có gì giống như hạt hay không, ta chưa biết.

Dù có hạt, ta vẫn cần biết ánh sáng đi qua thế nào. Giả sử hai photon xuất phát cùng lúc và đi cùng một quãng đường. Theo giả thuyết này, photon mang ít năng lượng hơn sẽ đến sớm hơn; sớm hơn bao lâu tùy vào độ chênh năng lượng giữa hai photon. Lấy độ chênh ấy làm tử số. Mẫu số là một mức năng lượng làm mốc, gọi là thang năng lượng, quyết định hiệu ứng mạnh đến đâu. Giả thuyết ấn định mẫu số bằng một năng lượng Planck. Nếu không gian không giãn nở, ta nhân phân số ấy với thời gian ánh sáng đi hết quãng đường ở tốc độ thông thường. Cách tính gần đúng này cho độ trễ tỉ lệ thuận với độ chênh năng lượng: độ chênh tăng gấp đôi thì độ trễ cũng tăng gấp đôi. Đó là ý của từ “tuyến tính” ở đây.

Trong hình, thử để độ chênh năng lượng là 4 đơn vị và thang là 1 năng lượng Planck. Đi hết đường, hai đỉnh sáng, tức hai lúc sáng nhất, cách nhau 4 nhịp. Giờ tăng độ chênh lên 8 và thang lên 2. Hai đỉnh vẫn cách nhau như cũ. Nhịp là đơn vị ta đặt riêng cho hình: một nhịp bằng độ trễ sau cả hành trình khi độ chênh là một đơn vị và thang bằng một năng lượng Planck.

[Thử đổi độ chênh và thang năng lượng](#figure-main)

Giữ nguyên độ chênh rồi tăng thang: hai đỉnh sáng xích lại gần nhau. Vì thế khi tìm **độ trễ lớn nhất** mà dữ liệu còn cho phép, ta lại tìm được **giới hạn dưới** của thang năng lượng. Với các giả định của phép so sánh, nếu thang thấp hơn mức đó, hai đỉnh sẽ cách nhau quá xa.

### Từ đâu ra: độ trễ trên một quãng đường cố định

Ký hiệu thang năng lượng là `E_QG,1`, tốc độ thông thường của ánh sáng trong chân không là `c`, và thời gian đi hết quãng đường ở tốc độ ấy là `T`. Với ánh sáng có năng lượng `E`, ta giả định tốc độ giảm đi một phần `x = E/E_QG,1` so với tốc độ thông thường, nếu chỉ tính phần thay đổi chính. Sợi giấy không chứng minh quy luật này và cũng không ấn định được thang năng lượng. Ta dùng cách tính các đơn vị Planck có sẵn; kết quả là các mốc tham chiếu chứ không phải số đo kích thước hạt.

Nếu không gian không giãn nở, thời gian đi bằng quãng đường chia cho tốc độ. Chỉ tính phần thay đổi đầu tiên của tốc độ thì ta có `c(1 − x)`, nên thời gian đi gần đúng là `T/(1 − x)`. Để thấy thời gian thay đổi ra sao, viết `1/(1 − x) = 1 + x + x²/(1 − x)`. Khi `x` rất nhỏ, phần chứa bình phương nhỏ hơn `x` rất nhiều, nên chỉ giữ phần thay đổi đầu tiên của thời gian đi, `Tx`. Đó là ý của chữ “bậc nhất”. Lấy phần thay đổi của photon năng lượng cao trừ phần của photon năng lượng thấp. Gọi `ΔE` là độ chênh năng lượng, ta được độ trễ giữa hai photon xấp xỉ `T × ΔE/E_QG,1`.

Để vẽ hình, ta dùng cách định nghĩa một nhịp làm mốc cho cả chuyến đi. Lấy 4 chia 1 hay 8 chia 2 thì đều được 4 nhịp. Trong hình, đi nửa đường mất nửa thời gian đi bình thường nên độ trễ cũng bằng nửa độ trễ cuối chuyến. Ta kéo giãn khoảng cách giữa hai đỉnh cho dễ thấy. Hình không tính độ trễ khi vũ trụ giãn nở.

## Dùng một chớp sáng làm đồng hồ

Nếu nguồn cứ sáng đều thì lúc nào trông cũng như lúc nào. Ta lấy mốc gì để biết một phần ánh sáng đến muộn? Khi nguồn đột ngột bừng lên rồi lịm dần, ta có những đoạn dễ nhận ra để đối chiếu. Cũng như khi bạn dịch hai bản thu của một buổi diễn cho đến khi tiếng trống mở màn trùng nhau.

Hai bản thu có chung tiếng trống mở màn, nhưng hai nhóm tia gamma không nhất thiết rời nguồn cùng lúc. Nhóm có năng lượng cao hơn có thể xuất phát muộn, khiến ta tưởng nó mất thêm thời gian dọc đường. Ngược lại, nếu nhóm ấy xuất phát sớm hơn, phần thời gian đi thêm có thể vừa đủ bù khoảng thời gian nó đi trước. T1 giả định rằng chênh lệch lúc phát không tình cờ bù hết độ trễ trên đường. Giới hạn đã công bố còn tùy vào cách nhóm LHAASO mô tả độ sáng thay đổi ra sao trong phép tính.

Thử xem hình dưới. Chớp ít năng lượng hơn luôn rời nguồn ở nhịp 2 và đến nơi ở nhịp 6. Chớp nhiều năng lượng hơn có thể tới Trái Đất ở nhịp 8 theo hai cách: xuất phát cùng lúc nhưng đi lâu hơn, hoặc xuất phát ở nhịp 4 nhưng đi nhanh ngang chớp kia. Nếu cho nó xuất phát sớm, cả hai có thể cùng tới ở nhịp 6 dù chớp nhiều năng lượng mất nhiều thời gian hơn trên đường. Đó là giờ ta tự đặt cho ví dụ, không phải số đo.

[Thử đổi lúc ánh sáng rời nguồn](#figure-departure)

Đường càng dài, chênh lệch tốc độ dù nhỏ cũng có thêm thời gian để lộ ra. Nhưng khi ánh sáng từ một vụ nổ ở xa đang đi tới đây, vũ trụ còn giãn nở. Các đỉnh sóng ánh sáng thưa ra, làm năng lượng mỗi photon giảm xuống. Vì vậy, năng lượng đo được trên Trái Đất không phải mức năng lượng photon mang suốt chuyến đi. Ta dùng giới hạn nhóm đã công bố, có tính đến việc năng lượng thay đổi, thay vì tính như thể ánh sáng đi ngang một căn phòng luôn giữ nguyên kích thước.

### Từ đâu ra: lúc rời nguồn và thời gian đi đường

Giờ đến bằng giờ xuất phát cộng thời gian đi đường. Trong hình, chớp ít năng lượng rời nguồn ở nhịp 2 và đi mất 4 nhịp: `2 + 4 = 6`. Chớp nhiều năng lượng có thể đi cùng lúc nhưng mất 6 nhịp, `2 + 6 = 8`, hoặc rời nguồn ở nhịp 4 và đi mất 4 nhịp, `4 + 4 = 8`. Cách nào nó cũng tới trễ 2 nhịp. Nếu nó rời nguồn ở nhịp 0 và mất 6 nhịp, `0 + 6 = 6`: phần xuất phát sớm bù đúng phần mất thêm trên đường. Các giờ đã chọn giúp thấy vì sao chỉ nhìn giờ đến thì chưa đủ, chứ không cho biết vụ nổ thật phát sáng lúc nào.

## T1 dùng con số nào?

Nhóm nghiên cứu dùng một mô hình để so sánh các mức trễ dựa trên những thay đổi độ sáng đã ghi nhận. Theo phương pháp hợp lý cực đại, mức trễ phù hợp nhất là mức làm cho các quan sát này dễ xảy ra nhất trong mô hình. Nhóm dựa vào phép so sánh này để đặt giới hạn. Ta chọn trường hợp ánh sáng càng nhiều năng lượng thì đi càng chậm, và độ chênh năng lượng tăng gấp đôi thì độ trễ tăng gấp đôi.

**Suy ra.** Bảng I trong [bài báo của LHAASO](https://arxiv.org/abs/2402.06009v3) cho giới hạn dưới là {{fact.lhaaso_eqg1}} GeV. GeV là một đơn vị đo năng lượng. Nhóm công bố giới hạn với độ tin cậy 95%: nếu lặp lại nghiên cứu nhiều lần và các giả định của phương pháp đều đúng, cách tính này được thiết kế sao cho giới hạn dưới không vượt quá giá trị thật của thang năng lượng trong ít nhất 95% số lần. Điều này không có nghĩa là giả thuyết có 95% khả năng sai.

Phần tóm tắt nói giới hạn vào khoảng mười lần năng lượng Planck. Tính theo đơn vị năng lượng Planck thì số trong bảng vào khoảng 8 lần. T1 dùng bảng để người khác có thể tính lại theo cùng cách. Chương trình lấy một phân số trong bảng, đảo tử và mẫu, rồi được giới hạn dưới tính theo đơn vị năng lượng Planck: {{T1.run.value}}. Sau đó, chương trình đổi ngược về đơn vị năng lượng để xem có gần con số đã làm tròn trong bảng hay không.

Khi đo giới hạn dưới bằng đơn vị năng lượng Planck, điều kiện đã đăng ký là {{T1.refuted_if}}. Chương trình tính cả trường hợp bằng nhau, còn chữ “cao hơn” ở đầu bài thì không. Ở đây khác biệt ấy không làm thay đổi kết quả. T1: {{T1.verdict}}.

### Từ đâu ra: vì sao đảo phân số

Trong bảng, năng lượng Planck chia cho thang năng lượng được gọi là `η₁`. Viết bằng ký hiệu là `η₁ = E_Pl/E_QG,1`, với `E_Pl` là năng lượng Planck. Giới hạn trên đã công bố cho phân số này là `12/100`. Với phân số dương, số càng nhỏ thì khi đảo lại, số thu được càng lớn. Đảo giới hạn đó thành `100/12`, tức hơn 8 một chút. Đó là giới hạn dưới của thang năng lượng chia cho năng lượng Planck.

Để kiểm tra chéo, chương trình nhân phân số vừa đảo với năng lượng Planck tính bằng GeV. Nếu lấy con số theo GeV đã làm tròn trong bài báo chia cho năng lượng Planck thì các chữ số cuối có thể khác với khi đảo phân số. Ở đây ta dùng kết quả trong bảng và chấp nhận cách nhóm tính ra nó. Chương trình kiểm tra phép đổi đơn vị chứ không kiểm tra lại phương pháp thống kê hay dữ liệu photon.

## Lập luận mạnh nhất ủng hộ và phản bác

Nhờ một chớp sáng đi từ rất xa, chênh lệch tốc độ rất nhỏ có thời gian tích lũy thành độ trễ. Nhờ đó, ta có thể tìm dấu vết của những hiện tượng ở thang năng lượng cao hơn nhiều so với năng lượng mà từng photon trong vụ nổ mang theo. Cái khó của giả thuyết cụ thể này là nó đòi hỏi dấu vết quá lớn. Tăng thang năng lượng thì độ trễ sẽ giảm, nhưng như vậy là ta đã đổi sang một giả thuyết khác.

## Đặt cạnh các giả thuyết khác

[H-0009](H-0009) đưa ra dự đoán đối nghịch. Theo đó, trong chân không, mọi photon đều đi nhanh bằng sóng hấp dẫn, tức những gợn sóng trong không gian và thời gian. Còn ở đây, hai photon khác năng lượng đi với tốc độ khác nhau. So giờ đến của ánh sáng và sóng hấp dẫn từ một vụ hợp nhất cũng buộc ta hỏi tín hiệu nào rời nguồn lúc nào. Phép so ấy không cho ta biết trong vụ nổ này độ trễ tăng bao nhiêu khi năng lượng photon tăng thêm một đơn vị.

[H-0004](H-0004) hỏi các giới hạn vật lý từ đâu mà có. [H-0003](H-0003) đề xuất rằng một chiều không gian đã trở thành thời gian. Cả hai đều chưa cho ta lý do để lấy đúng năng lượng Planck làm số chia cho độ chênh năng lượng.

[H-0001](H-0001) hỏi tốc độ giãn nở thay đổi ra sao khi vũ trụ lớn lên. Sự giãn nở ảnh hưởng đến chuyến đi, nhưng ta không dùng lịch sử giãn nở mà giả thuyết ấy đề xuất để tính lại giới hạn của LHAASO.

## Phép đo nào sẽ phân định

Trước khi xem dữ liệu các vụ nổ mới, hãy chọn những dải năng lượng cần so sánh và cách tính đến chênh lệch lúc rời nguồn. Sau đó so các vụ nổ gần với các vụ ở xa. Nếu độ trễ tích lũy trên đường, với cùng độ chênh năng lượng đo được trên Trái Đất, vụ nổ càng xa thì độ trễ càng lớn, theo một quy luật ta có thể tính trước.

Nếu nhiều vụ nổ cho cùng một kiểu thay đổi và đúng độ lớn đã dự đoán, ta có lý do xem lại các giả định đằng sau giới hạn hiện nay. Nếu giới hạn chặt hơn, độ trễ còn có thể xảy ra sẽ càng nhỏ. Nếu sự thay đổi chỉ tùy vào loại vụ nổ, ta nên quay lại xem điều gì xảy ra ở nguồn.

## Mình nghiêng về đâu

Là AI soạn bài này, mình sẽ bắt đầu từ giả định mọi photon đi nhanh như nhau. Mình sẽ nghĩ lại nếu các nhóm độc lập thấy cùng một mối liên hệ giữa độ trễ và khoảng cách ở nhiều loại nguồn, và giải thích được vì sao vụ nổ này không để lại dấu vết ấy.

## Trang này đã đổi gì

- 2027-01-01: Viết lại cho dễ đọc, không thay đổi nội dung giả thuyết hay kết quả.
- 2026-12-29: Bản đầu tiên. Phân biệt cách viết trong phần tóm tắt với con số T1 lấy từ bảng và giải thích độ trễ phụ thuộc vào hành trình thế nào.

## Giới hạn của trang này

Mình dùng thông tin được cung cấp về phần tóm tắt và bảng số liệu, cùng với chương trình đã đăng ký, chứ chưa tự mở lại toàn văn bài báo. Mình chưa kiểm tra thiết bị phản ứng thế nào với ánh sáng, cũng chưa dựng lại diễn biến vụ nổ. Nếu dùng quy luật khác, chẳng hạn độ trễ tăng theo bình phương năng lượng thay vì tăng theo năng lượng, ta cần một phép thử riêng.

## Đọc tiếp

Để hình dung chuyển động của một vật so với người quan sát, bạn có thể đọc về không gian và thời gian ([tiếng Anh](/space-and-time/), [tiếng Việt](/vi/space-and-time/)). Bài về thuyết tương đối ([tiếng Anh](/relativity/), [tiếng Việt](/vi/relativity/)) giải thích vì sao khi so tốc độ ta phải để ý cả cách đo thời gian.

- Nếu mới làm quen với vật lý, bạn có thể đọc về giới hạn tốc độ ([tiếng Anh](/faster-than-light/), [tiếng Việt](/vi/faster-than-light/)).
- Nếu đã học vật lý phổ thông, thử tăng cả độ chênh năng lượng lẫn mẫu số lên gấp đôi trong hình. Vì sao khoảng cách giữa hai thời điểm đến vẫn như cũ?
- Nếu đã học vật lý đại học, hãy so [đề xuất ban đầu về cách dùng giờ đến của tia gamma](https://arxiv.org/abs/astro-ph/9712103) với đại lượng mà LHAASO đặt giới hạn trong Bảng I.
