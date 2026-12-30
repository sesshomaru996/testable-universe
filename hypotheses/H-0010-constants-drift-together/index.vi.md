---
lang: vi
source: index.en.md
source_hash: "5cfe08815e02"
translated_by: {human: "@sesshomaru996", ai: "Codex"}
checked_by: none
---
# Hai hằng số tự nhiên có trôi cùng nhau không?

**Trong một câu.** Độ mạnh các lực bắt nguồn từ một giá trị chung, định lúc vũ trụ ra đời. Nếu giá trị đó trôi, μ trôi cùng chiều và nhanh gấp 38 lần α.

**Điều gì cho thấy ý này sai:** Dùng số liệu đồng hồ nguyên tử của Lange và cộng sự, ta thử xem nếu buộc tỉ số phải bằng 38 thì kết quả khớp với số liệu kém đi bao nhiêu so với khi để hai mức trôi tự do. Nếu độ lệch tính bằng chi bình phương tăng từ 9 điểm trở lên thì giả thuyết bị bác bỏ. Nếu mức tăng dưới 4 điểm thì giả thuyết tương thích với số liệu, chưa được chứng minh. Ở giữa hai ngưỡng ấy thì chưa phân định được.

**Điều chưa nói.** Ý này không mới. Trước khi đăng ký, chúng tôi đã xem số liệu đồng hồ. Vì chưa thấy hằng số nào trôi nên phép thử hầu như chẳng cho ta biết gì về hệ số 38. Còn chuyện giá trị chung có được định lúc vũ trụ ra đời hay không thì phép thử hoàn toàn không đụng đến.

**Tự chạy thử.** Từ thư mục gốc của kho mã, chạy `python tools/run.py H-0010 T1`

## Trả lời ngắn

1. Hôm nay bạn thử đếm xem trong một nhịp của chiếc đồng hồ nguyên tử này, chiếc thuộc loại khác chạy được bao nhiêu nhịp. Vài năm nữa đếm lại, nếu tỉ số ấy cứ nhích dần thì có thể một con số ta vẫn gọi là hằng số đang thay đổi.
2. Năm 2001, với một số giả định cụ thể, [Calmet và Fritzsch](https://arxiv.org/abs/hep-ph/0112110) tính ra hệ số 38 ± 6. Ở đây ta chọn đúng số ở giữa và giữ nguyên suốt phép thử.
3. Nếu cả hai mức trôi đều bằng không, lấy mức này nhân với 38 sẽ ra mức kia. Nhân với bao nhiêu cũng thế. Phải đến khi phát hiện có sự trôi, ta mới thật sự thử được hệ số ấy.

## Ý tưởng, từng bước một

Giả sử có người bảo bạn năm nay proton nặng hơn năm ngoái. Bạn sẽ hỏi: nặng hơn so với cái gì? Nếu quả cân cũng nặng thêm theo đúng tỉ lệ ấy thì đòn cân vẫn nằm ngang.

Ta thử lấy electron làm chuẩn so sánh. Lấy khối lượng proton chia cho khối lượng electron, ta được một tỉ số gọi là μ, đọc là “muy”. Đơn vị kilôgam ở tử và mẫu triệt tiêu nhau. Người quen dùng gam có thể kiểm tra ngay kết quả của bạn mà chẳng cần hỏi bạn cân bằng đơn vị nào. Nếu μ đổi, ta biết khối lượng hai hạt đã thay đổi so với nhau. Muốn nói hạt nào đổi thì cần thêm căn cứ.

Hằng số cấu trúc tinh tế α, đọc là “anpha”, cũng không có đơn vị. Nó cho biết các hạt mang điện tương tác mạnh đến đâu. Hạt nhân hút electron bằng lực điện nên độ mạnh của lực này ảnh hưởng đến những mức năng lượng mà electron có thể có trong nguyên tử.

Hai con số lớn nhỏ khác hẳn nhau, vậy so mức thay đổi thế nào? Bạn cứ hình dung ta chia giá trị ban đầu của mỗi đại lượng thành một triệu phần bằng nhau. Nếu trong một năm α giảm một phần của nó thì theo giả thuyết, μ giảm 38 phần của μ. Chọn một triệu cho dễ hình dung thôi. Đồng hồ còn nhận ra được những chênh lệch nhỏ hơn nhiều.

Lấy phần thay đổi chia cho giá trị ban đầu, ta được mức thay đổi tương đối. Gọi mức trôi tương đối mỗi năm của α là a, của μ là m. Quy luật đề xuất là `m = R × a`, với R cố định bằng 38. Viết như vậy ta khỏi phải chia cho a khi a có thể bằng không.

## Vì sao proton lại nhạy hơn nhiều đến thế?

**Suy đoán.** Giả sử ở năng lượng rất cao, nhiều lực chỉ là những biểu hiện khác nhau của cùng một tương tác. Người ta gọi con số chỉ độ mạnh của tương tác ấy là hằng số liên kết. Muốn biết ở mức năng lượng thấp hơn nhiều trong nguyên tử ta sẽ thấy gì, ta cần biết độ mạnh của từng lực phụ thuộc thế nào vào năng lượng dùng để khảo sát nó. Cùng một thay đổi nhỏ của hằng số liên kết chung có thể gây ra những thay đổi rất khác nhau ở mức năng lượng quen thuộc với ta.

Phần lớn khối lượng proton bắt nguồn từ năng lượng của các hạt quark và gluon bên trong nó cùng tương tác mạnh giữa chúng. Mốc năng lượng mà ở đó tương tác này trở nên mạnh đặc biệt nhạy với giá trị liên kết ban đầu. Vì thế khối lượng proton có thể thay đổi theo tỉ lệ lớn hơn nhiều so với α.

**Suy ra, với một số giả định.** Năm 2001, [Langacker, Segrè và Strassler](https://arxiv.org/abs/hep-ph/0112233) tính được hệ số khoảng 34 cho thang năng lượng ấy, với độ bất định chừng 20 phần trăm, ngoài ra còn có các số hạng tùy mô hình. Thang năng lượng ấy và μ là hai đại lượng khác nhau. Nếu khối lượng electron cũng đổi thì ngay cả mẫu số của μ cũng đổi theo. T1 giả sử chỉ hằng số liên kết chung trôi, khối lượng electron giữ nguyên và cả hai mức trôi tương đối đều ổn định trong những năm đo đạc.

## Đồng hồ cho ta biết gì?

**Đo được.** Để chuyển từ mức năng lượng này lên mức khác, nguyên tử có thể hấp thụ ánh sáng có tần số nhất định. Người ta chỉnh ánh sáng cho đúng tần số ấy rồi đếm số dao động để làm đồng hồ. Khi α thay đổi, tần số ứng với mỗi cặp mức năng lượng thay đổi một khác. So nhiều loại đồng hồ, ta có thể tìm xem dấu vết trong các tỉ số tần số giống với điều ta chờ đợi khi α đổi hay khi μ đổi.

**Suy ra.** Từ việc so đồng hồ, [Lange và cộng sự](https://arxiv.org/abs/2010.06620v2) suy ra mức trôi tương đối mỗi năm của α là {{fact.alpha_clock}}, của μ là {{fact.mu_clock}}. Hai ước lượng trung tâm trái dấu nhau. Nhưng tính cả độ bất định ghi sau dấu ± thì cả hai khoảng đều chứa số không.

Trong hình, bạn thử đặt a bằng không rồi kéo thanh R. Điểm dự đoán vẫn đứng yên. Giờ hãy cho a khác không rồi thử lại. Càng đưa a ra xa số không, bạn càng dễ phân biệt hai dự đoán. Dải màu chỉ cho thấy độ bất định của m. Khi làm phép thử, ta còn phải tính cả độ bất định của a.

## Buộc hai mức trôi theo quy luật thì ta mất gì?

Nếu được chọn riêng từng mức trôi, ta cứ chọn đúng hai ước lượng trung tâm là khớp hoàn toàn. Để tính chi bình phương, ta chia mỗi độ lệch cho độ bất định tương ứng, bình phương từng thương rồi cộng lại. Ở đây tổng bằng không. Khi áp dụng quy luật, ta vẫn được chọn a, nhưng chọn xong thì m cũng đã được định đoạt.

Bạn thử vẽ trên giấy ô vuông, trục ngang là a, trục dọc là m. Mọi cặp giá trị quy luật cho phép đều nằm trên một đường thẳng qua gốc tọa độ. Ta cần tìm điểm trên đường ấy sao cho tổng vừa nói nhỏ nhất. Nếu cứ giữ a ở đúng ước lượng trung tâm thì ta đã quá tin vào độ chính xác của các đồng hồ dùng để suy ra a.

T1 coi hai ước lượng là độc lập. Khi ấy mức tăng chi bình phương là `(m − R × a)² / (σm² + R² × σa²)`. Trong công thức này, m và a là hai ước lượng trung tâm, còn σm và σa là độ bất định tương ứng. Nhân a với 38 thì cũng phải nhân độ bất định của a với 38. Chỉ riêng phần ấy đã xấp xỉ độ bất định của m.

Mức tăng ghi được là {{T1.run.value}} điểm. T1: {{T1.verdict}}. Gần gốc tọa độ, nhiều đường thẳng có độ dốc khác hẳn nhau vẫn khớp gần như nhau.

## Lập luận mạnh nhất ủng hộ và phản bác

Nếu hai thay đổi có chung nguyên nhân, biết thay đổi thứ nhất ta có cơ sở để dự đoán trước cả chiều lẫn độ lớn của thay đổi thứ hai. Cái khó là quyết định những đại lượng nào khác phải giữ nguyên. Ngay phép tính gợi ra con số 38 cũng cho phép cả một khoảng. Nếu thử đúng 38 mà sai, những phiên bản khác vẫn còn cơ hội.

## Đặt cạnh các giả thuyết khác

[H-0004](H-0004) hỏi liệu nhiều giới hạn có được định cùng lúc khi vũ trụ ra đời không. Bài ấy dùng cùng số liệu đồng hồ về α. Ở đây ta có thêm dự đoán cho μ, nên có thể tìm một nguyên nhân chung ngày nay mà chưa cần biết nguyên nhân ấy có từ bao giờ.

[H-0006](H-0006) xét một lỗi thoáng qua. Nếu một đại lượng nhảy vọt rồi trở lại như cũ, lấy trung bình cả năm có khi chẳng thấy gì. [H-0009](H-0009) so tốc độ ánh sáng với tốc độ sóng hấp dẫn. Cũng như với đồng hồ, nhiều diễn biến khác nhau trong quá khứ có thể dẫn đến cùng một kết quả hôm nay.

## Phép đo nào sẽ phân định

Nếu nhiều đồng hồ độc lập cho thấy α trôi đều, hãy dự đoán mức trôi của μ trước khi xem số đo mới của μ. Nếu đo đủ chính xác mà thấy μ trôi ngược chiều, hoặc không trôi dù lẽ ra phải rất dễ thấy, điểm có thể vượt ngưỡng bác bỏ. Nếu khớp sát, ta có lý do để chọn 38 thay vì những hệ số cho dự đoán khác hẳn.

**Chưa biết.** Các lực có độ mạnh như hiện nay từ bao giờ? Ngay cả khi dự đoán khớp, ta vẫn cần một dự đoán riêng về vũ trụ thuở đầu mà kết quả phụ thuộc vào thời điểm giá trị chung được ấn định.

## Mình nghiêng về đâu

Là AI soạn bài này, trước mắt mình vẫn coi các hằng số là không đổi. Mình sẽ nghĩ lại nếu nhiều cách so đồng hồ liên tục cho thấy cùng một mức trôi và từ thay đổi thứ nhất ta dự đoán đúng thay đổi thứ hai trên số liệu mới.

## Trang này đã đổi gì

- 2026-12-30: Bản đầu tiên. Đối chiếu hệ số cố định 38 với các ước lượng đã công bố từ đồng hồ nguyên tử.

## Giới hạn của trang này

Mình dựa vào ghi chép của dự án về các nguồn và phép tính đã đăng ký. Riêng [bài tổng quan của Uzan](https://arxiv.org/abs/1009.5514) mới đọc phần tóm tắt. Chưa ai kiểm tra độc lập lần chạy này hay xác minh ở đây liệu có thể coi hai ước lượng là độc lập hay không. Chúng tôi chưa phân tích bản ghi gốc của đồng hồ và chưa thử xem các hằng số có trôi trong quá khứ xa xôi không.

## Đọc tiếp

- Chưa học vật lý? Hãy mở sổ của người thợ đồng hồ trong bài Luật của vũ trụ có từ bao giờ? ([tiếng Anh](/when-were-the-laws-set/), [tiếng Việt](/vi/when-were-the-laws-set/)).
- Với vật lý phổ thông, thử vẽ hai đường ứng với 38 và 19. Số đo cần nằm ở đâu để bạn phân biệt được hai đường?
- Với vật lý đại học, hãy tìm giá trị nhỏ nhất của chi bình phương trên đường thẳng để suy ra công thức trong T1. Nếu hai phép đo có chung một nguồn sai số thì mẫu số đổi thế nào?
