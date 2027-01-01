---
lang: vi
source: index.en.md
source_hash: "aa35a7807009"
translated_by: {human: "@sesshomaru996", ai: "Claude, Codex"}
checked_by: none
---
# Năng lượng tối yếu dần khi vũ trụ lớn lên

**Đọc trong một phút.** Hãy hình dung hai thiên hà ở xa nhau, mỗi thiên hà là một tập hợp rất nhiều sao. Không gian giữa chúng giãn ra thì chúng càng xa nhau. Ta gọi thứ làm cho sự giãn nở ấy ngày càng nhanh là năng lượng tối. Bài này thử một quy luật: mỗi lần khoảng cách tăng gấp đôi, năng lượng tối trong một vùng có kích thước cố định mất đi một nửa lượng có trong một vùng cùng kích thước hôm nay. Theo mô hình này, đến một lúc vũ trụ sẽ ngừng nở rồi co lại. Nếu chỉ xét khoảng cách giữa các thiên hà, quy luật này gần với phương án khớp nhất hơn nhiều so với khi tính cả ánh sáng từ thuở vũ trụ còn rất trẻ. Điều đó gây khó cho quy luật cụ thể này, còn năng lượng tối có thay đổi hay không thì vẫn chưa ngã ngũ.

**Trong một câu.** Mỗi lần vũ trụ lớn gấp đôi, năng lượng tối mất một nửa giá trị hôm nay, nên một ngày nào đó vũ trụ phải ngừng nở rồi co lại.

**Điều gì cho thấy ý này sai.** {{T1.data.name}} và {{T2.data.name}}: bị bác nếu kém bản khớp nhất {{T1.refuted_if}} điểm.

**Điều chưa nói.** Quy luật này mô tả năng lượng tối sẽ yếu đi nhanh đến đâu, nhưng không giải thích vì sao.

**Bạn tự chạy thử.** `python tools/run.py H-0001 T1`

Trong mô hình bên dưới, x là phần thay đổi sau mỗi lần khoảng cách tăng gấp đôi, tính theo mật độ hôm nay (lượng năng lượng tối trong một thể tích cố định). x âm nghĩa là giảm, x dương nghĩa là tăng, còn x bằng 0 nghĩa là không đổi. Quy luật đang xét đặt x bằng {{claim.value.x}}.

## Trả lời ngắn

1. Phép thử đầu tiên, T1, suy ra khoảng cách từ một cự ly đặc trưng trong cách các thiên hà phân bố, chứ không đo khoảng cách giữa hai thiên hà cụ thể. Phép tính càng khớp với số liệu thì càng ít điểm phạt. Quy luật đề xuất nhận nhiều hơn {{T1.run.value}} điểm phạt so với phương án khớp nhất khi cho phép điều chỉnh mức thay đổi của năng lượng tối. Kết quả: {{T1.verdict}}.
2. Phép thử thứ hai, T2, tính thêm một số phép đo chính từ ánh sáng còn lại từ thuở vũ trụ rất trẻ. So với phương án khớp nhất, mức chênh tăng lên {{T2.run.value}} điểm. Kết quả: {{T2.verdict}}.
3. Liệu năng lượng tối có thay đổi không? Khi gộp số liệu từ các khảo sát lớn với những quan sát khác, một số kết quả nghiêng về khả năng đó. Giới vật lý dùng thang sigma: số càng cao thì càng khó có được kết quả như vậy hoặc rõ hơn do ngẫu nhiên, nếu năng lượng tối thực sự không đổi. Các bộ số liệu kết hợp nêu ở đây chưa đạt 5 sigma, mốc giới vật lý thường dùng trước khi công nhận một phát hiện.
4. Các phép thử chỉ xét một mức thay đổi cụ thể: cứ mỗi lần kích thước tăng gấp đôi, quy luật trừ đi một nửa lượng năng lượng tối có trong cùng một thể tích hôm nay. Nếu cho rằng năng lượng tối yếu đi chậm hơn, ta cần một phép thử riêng.

## Ý tưởng, từng bước một

Bạn đánh hai dấu lên một sợi dây thun rồi kéo hai đầu ra. Nếu hai dấu ban đầu cách nhau một gang, sau đó cách nhau hai gang, thì khoảng cách đã tăng gấp đôi. Hãy hình dung ở mỗi dấu có một thiên hà. Khi khoảng không giữa chúng giãn ra, hai thiên hà càng xa nhau. Đó là ý của câu “vũ trụ lớn gấp đôi” ở đây: một khoảng cách giãn ra cùng không gian nay dài gấp đôi. Sợi dây chỉ giúp ta hình dung khoảng cách thay đổi. Không ai phải kéo không gian, và không gian cũng chẳng cần chỗ trống bên ngoài để nở vào.

[Xem hai thiên hà xa nhau dần](#figure-stretch)

Sự giãn nở ấy có thể nhanh dần lên không? Năm 1998, các nhà thiên văn thấy những vụ nổ sao ở xa trông mờ hơn dự đoán nếu xét mức ánh sáng bị kéo giãn trên đường tới ta. Với cùng mức kéo giãn ấy, các mô hình giãn nở nhanh dần mà họ xét dự đoán các vụ nổ trông mờ hơn. Đó là bằng chứng cho thấy sự giãn nở đang nhanh dần ([Riess và cộng sự](https://arxiv.org/abs/astro-ph/9805201)). Ta gọi thứ làm cho sự giãn nở nhanh dần là năng lượng tối. Chưa ai biết đó là gì.

Bạn rải một nắm gạo lên khay nhỏ, rồi rải cùng lượng gạo đó lên khay lớn hơn. Nếu xúc trên một khoảnh rộng bằng trước, trung bình bạn sẽ lấy được ít hạt hơn. Vật chất, thứ tạo nên những vật như các ngôi sao, cũng thưa dần khi không gian giãn ra. Lượng vật chất trong cùng một thể tích cho ta biết mật độ. Khay gạo chỉ minh họa vì sao vật chất thưa đi, chứ không nói năng lượng tối gồm những gì. Theo mô hình chuẩn, cách ta thường dùng để mô tả vũ trụ giãn nở, mật độ năng lượng tối vẫn giữ nguyên trong khi vật chất thưa dần. Về lâu dài, năng lượng tối chi phối sự giãn nở và vũ trụ cứ nở mãi.

Bài này thử một quy luật khác. Ta lấy mật độ năng lượng tối hôm nay làm 1. Khi vũ trụ lớn gấp đôi, mật độ chỉ còn một nửa. Đến lần tăng gấp đôi tiếp theo, ta lại trừ một nửa mật độ **hôm nay**. Lần này ta trừ hết nửa còn lại. Vậy khi vũ trụ lớn gấp bốn lần hiện nay, mật độ năng lượng tối bằng không.

Qua mốc đó, quy luật cho mật độ âm. Trong mô hình này, năng lượng tối bắt đầu hãm sự giãn nở ngay cả khi mật độ của nó chưa về không. Khi mật độ ấy bằng không, vũ trụ vẫn nở vì vật chất và ánh sáng vẫn góp phần vào tốc độ giãn nở. Đến khi mật độ âm vừa đủ triệt tiêu các mật độ dương kia, vũ trụ trong mô hình ngừng nở rồi bắt đầu co. Tính từ Vụ Nổ Lớn, thời kỳ rất nóng lúc vũ trụ bắt đầu giãn nở, mô hình cho vũ trụ ngừng nở sau khoảng 60 tỷ năm và co sụp hoàn toàn sau khoảng 120 tỷ năm. Để so sánh, tuổi vũ trụ hiện nay ước tính là {{fact.age}} tỷ năm. Bản thân ước tính ấy cũng dựa trên giả định năng lượng tối không đổi. Bạn có thể so hai viễn cảnh trong mô hình phía trên.

### Từ đâu ra: hai lần tăng gấp đôi

Tăng gấp đôi hai lần nghĩa là nhân khoảng cách với 2 rồi lại nhân với 2, nên khoảng cách dài gấp 4 lần lúc đầu. Mỗi lần ta trừ đi một nửa lượng ban đầu. Từ lượng ban đầu, trừ nửa này rồi trừ nửa kia thì hết. Đó là phép tính theo quy luật ta chọn, không phải mức giảm đo được.

### Từ đâu ra: hai mốc tuổi trong mô hình và tuổi hiện nay

Quy luật trừ dần cho ta mật độ ở một kích thước nhất định, chứ chưa cho biết mất bao lâu mới đạt kích thước ấy. Mô hình dùng phương trình Friedmann, một quy tắc của thuyết tương đối rộng: nếu không gian không cong trên quy mô lớn, bình phương tốc độ giãn nở tỷ lệ với tổng mật độ của vật chất, ánh sáng và năng lượng tối. Ở đây ta dùng phương trình đó mà không chứng minh. Chương trình dùng các mật độ hiện nay đã đặt sẵn trong mô hình, không lấy các giá trị khớp với số liệu ở hai phép thử bên dưới. Chương trình ước tính thời gian để vũ trụ nở qua từng khoảng kích thước nhỏ rồi cộng lại, đến khi tốc độ giãn nở về không. Làm tròn tổng thời gian đó cho mốc tuổi thứ nhất.

Ở cùng một kích thước, vũ trụ trong mô hình co nhanh bằng lúc nở. Vì vậy, co mất bao lâu thì nở cũng mất bấy lâu. Nhân đôi mốc đầu, ta được mốc thứ hai. Sự đối xứng đó thuộc về mô hình; cả hai mốc đều không phải số đo. Để ước tính tuổi hiện nay, nhóm Planck tìm mô hình có năng lượng tối không đổi khớp với số liệu quan sát bầu trời rồi lần ngược quá trình giãn nở. Ở đây ta dùng tuổi và độ bất định mà nhóm công bố. Độ bất định cho biết nhóm ước tính tuổi ấy chính xác đến đâu.

## Vì sao có hai phép thử, và đọc thế nào

Bạn thử xếp 6 viên gạch nặng bằng nhau vào hộp. Hộp có 2 viên xanh và 4 viên vàng đặt lên cân sẽ cho cùng số chỉ như hộp có 4 viên xanh và 2 viên vàng. Nếu có thêm mẩu giấy ghi rằng hộp chứa 2 viên xanh, bạn sẽ phân biệt được hai cách xếp. Số đo khoảng cách giữa các thiên hà giống manh mối đầu: thay đổi lượng vật chất và thay đổi mức hao hụt của năng lượng tối có thể bù nhau phần nào khi ta tính khoảng cách. Ánh sáng còn lại từ thuở vũ trụ rất trẻ giống manh mối thứ hai: nhờ nó ta ước tính được tỷ lệ vật chất trong vũ trụ chính xác hơn nhiều. Hộp gạch chỉ cho thấy ích lợi của việc có thêm manh mối. Số đo trên bầu trời không phải số đếm gạch, và các ảnh hưởng không nhất thiết bù nhau hoàn toàn.

[Thử xếp hộp với một hoặc hai manh mối](#figure-clues)

Ta có thể thử các giá trị khác của x mà vẫn dùng cùng cách tính. Giá trị cho ít điểm phạt nhất là giá trị x khớp nhất.

Cột cuối cho biết quy luật đề xuất bị nhiều hơn bao nhiêu điểm phạt so với phương án khớp nhất. Với mức chênh {{T1.compatible_if}} điểm, ta vẫn có thể xét tiếp quy luật. Với mức chênh {{T1.refuted_if}} điểm, phép thử loại quy luật. Giữa hai ngưỡng là vùng chưa phân định. Dù khớp rất sát, ta cũng chưa thể kết luận quy luật đúng.

| Phép thử | Số liệu quan sát | Giá trị x khớp nhất | Số điểm chênh lệch |
| --- | --- | --- | --- |
| T1 | Khoảng cách suy ra từ cách các thiên hà phân bố | {{T1.run.best_x}} | {{T1.run.value}} |
| T2 | Cùng các khoảng cách ấy và một số phép đo chính từ ánh sáng thuở sơ khai | {{T2.run.best_x}} | {{T2.run.value}} |

Bạn hãy để ý dấu của giá trị khớp nhất. Nếu chỉ xét khoảng cách giữa các thiên hà, giá trị ấy mang dấu âm, nghĩa là số liệu vẫn cho phép năng lượng tối yếu đi phần nào. Tính cả ánh sáng từ thời kỳ đầu thì giá trị khớp nhất mang dấu dương và gần với trường hợp năng lượng tối không đổi.

Ánh sáng cổ ấy đến từ lúc vũ trụ vừa trở nên đủ trong suốt để ánh sáng truyền tự do. Ta gọi đó là bức xạ nền vi sóng vũ trụ, viết tắt là CMB.

**Suy luận.** Nếu chỉ biết khoảng cách, ta có thể chỉnh tỷ lệ vật chất để che bớt ảnh hưởng của việc năng lượng tối yếu đi, cũng như khi ta đổi gạch mà cân vẫn chỉ như cũ. Nhìn vào sự phân bố sáng tối của bức xạ nền, ta ước tính được tỷ lệ vật chất sát hơn, nên không còn nhiều chỗ để điều chỉnh như trước.

### Từ đâu ra: manh mối thứ hai và số điểm

Trong ví dụ, cộng số gạch hai màu theo cách nào cũng được cùng một tổng. Manh mối thứ hai ấn định số gạch xanh, nên lấy tổng trừ đi số gạch xanh chỉ còn đúng một số gạch vàng có thể xếp. Các số này do ta chọn để minh họa.

Trong hai phép thử, chương trình dự đoán dụng cụ sẽ đo được gì rồi so dự đoán với số đo. Chênh lệch càng lớn thì càng bị tính nhiều điểm phạt. Chương trình tính đến độ lớn của sai số và chuyện sai số ở các số đo có thể lên xuống cùng nhau. Ở đây ta dùng cách tính điểm đó, gọi là chi bình phương, và các dự đoán của mô hình giãn nở mà không chứng minh. Với mỗi phép thử, chương trình chỉnh các thông số được phép chỉnh khi giữ x ở mức đề xuất, rồi tìm số điểm thấp nhất khi được chỉnh cả x. Lấy số điểm trước trừ số điểm sau, ta có mức chênh trong bảng và phần trả lời ngắn. Hai ngưỡng được đặt trước, không tính từ mức chênh thu được.

## Lập luận mạnh nhất ủng hộ

**Đo được.** Nhóm khảo sát DESI lập bản đồ các thiên hà. Khi nhóm kết hợp số liệu của mình với ánh sáng từ thuở vũ trụ còn rất trẻ, kết quả nghiêng về khả năng năng lượng tối thay đổi ở mức {{fact.desi_cmb}} sigma. Nếu tính thêm số liệu về sao nổ, còn gọi là siêu tân tinh, mức này là {{fact.desi_sn}} sigma, tùy vào bộ số liệu sao nổ mà nhóm dùng ([DESI](https://arxiv.org/abs/2503.14738)). Một nhóm khác, Dark Energy Survey, gộp toàn bộ số liệu khảo sát của mình với các số liệu trên và thu được mức {{fact.des_all}} sigma ([DES](https://arxiv.org/abs/2605.27221)).

Hãy hình dung không khí trong săm xe đạp ép lên lớp cao su. Lực tính trên mỗi đơn vị diện tích gọi là áp suất. Trong các phương trình giãn nở, năng lượng tối cũng có thể có áp suất. Săm xe chỉ giúp ta hình dung áp suất; năng lượng tối không phải không khí bị nhốt trong một vật chứa.

**Suy luận.** Để so kết quả của DES với quy luật ở đây, ta dùng cùng đơn vị cho áp suất và mật độ năng lượng, rồi lấy áp suất hôm nay chia cho mật độ hôm nay. Nếu mật độ năng lượng tối không đổi, tỷ số bằng -1. Khi khớp với số liệu DES, tỷ số là {{fact.des_w0}}, còn quy luật ở đây cho {{fact.h1_w0}}. Cả hai nằm cùng một phía so với mốc không đổi.

**Suy đoán.** Các nhà vật lý đã nghiên cứu nghiêm túc khả năng vũ trụ kết thúc bằng một lần co sụp. Kallosh và Linde cho thấy trong nhiều mô hình, năng lượng tối chuyển sang giá trị âm ([2003](https://arxiv.org/abs/astro-ph/0301087)). Andrei, Ijjas và Steinhardt nghiên cứu xem vũ trụ có thể ngừng nở sớm đến mức nào mà đến nay ta vẫn chưa thấy dấu hiệu gì ([2022](https://arxiv.org/abs/2201.07704)).

### Từ đâu ra: các số sigma và tỷ số áp suất

Các nhóm tìm mô hình khớp số liệu khi cho năng lượng tối thay đổi và khi giữ nó không đổi, rồi dùng sigma để diễn tả mức độ thuyết phục của phép so sánh. Khoảng giá trị ở trên đến từ việc dùng các bộ số đo sao nổ khác nhau. Ở đây ta dùng các mô hình, cách tính thống kê và giá trị mà các nhóm công bố. Mốc 5 sigma là quy ước, không phải số tính từ hai phép thử trên trang này.

Ta giả sử năng lượng tối không trao đổi năng lượng với vật chất hay ánh sáng. Xét một vùng giãn ra cùng vũ trụ: năng lượng tăng thêm trên mỗi đơn vị thể tích tăng thêm bằng áp suất đổi dấu. Ở đây ta dùng quy tắc về công đó mà không chứng minh. Năng lượng trong vùng bằng mật độ nhân với thể tích, nên nó thay đổi vừa vì thể tích tăng, vừa vì mật độ có thể đổi. Nếu mật độ không đổi, chỉ còn phần do thể tích tăng: năng lượng tăng thêm trên mỗi đơn vị thể tích tăng thêm bằng đúng mật độ. Vì vậy áp suất chia cho mật độ bằng -1.

Với quy luật đề xuất, phần thứ hai còn đóng góp một lượng có dấu: mức đổi mật độ ứng với mỗi phần thể tích tăng thêm. Để tính ngay tại kích thước hôm nay, ta bắt đầu với mức đổi sau một lần tăng gấp đôi, tính theo mật độ hôm nay. Lôgarit đếm các bước nhân: một lần tăng gấp đôi dài bằng lôgarit tự nhiên của 2. Chia mức đổi mật độ cho độ dài bước đó, ta được mức đổi ứng với mỗi phần chiều dài tăng thêm. Chia tiếp cho 3 vì khi chiều dài tăng một tỷ lệ nhỏ, tỷ lệ tăng thể tích lớn gấp ba. Lấy -1 trừ kết quả có dấu ấy, ta được tỷ số áp suất trên mật độ hôm nay. Tỷ số của DES và độ bất định đi kèm đến từ việc khớp số liệu, không phải từ phép tính này.

Giãn nở nhanh dần hay chậm dần lại là chuyện khác. Trong mô hình, một thành phần hãm sự giãn nở nếu mật độ của nó cộng với ba lần áp suất, tính theo cùng đơn vị, cho kết quả dương. Ngay trước khi mật độ về không, phần năng lượng mất đi do mật độ giảm lớn hơn phần tăng thêm do thể tích tăng. Năng lượng tối trong vùng khi đó giảm, nên theo quy tắc về công, áp suất mang dấu dương. Vì vậy, năng lượng tối bắt đầu hãm sự giãn nở trước khi mật độ chuyển sang âm.

## Lập luận mạnh nhất phản bác

**Đo được.** Trong T2, quy luật đề xuất kém phương án khớp nhất nhiều điểm hơn hẳn so với trong T1. Hai tỷ số áp suất trên mật độ gần nhau chỉ cho thấy hai kết quả tương tự ở thời điểm hiện nay. Trong mô hình này, quy luật làm năng lượng tối yếu đi quá nhanh để khớp với lịch sử giãn nở dài hơn mà T2 kiểm tra.

**Đo được.** Nếu chỉ xét số liệu DESI, giả định năng lượng tối không đổi cũng khớp tốt. Chỉ khi các nhà nghiên cứu gộp nhiều bộ số liệu, kết quả mới nghiêng về khả năng năng lượng tối thay đổi. Bằng chứng thuyết phục đến đâu còn tùy vào bộ số liệu về sao nổ mà họ chọn. Một sai số chưa được phát hiện trong một bộ số liệu cũng có thể khiến kết quả nghiêng về phía ấy.

**Chưa biết.** Ta chọn quy luật này vì nó đơn giản. Vì sao mỗi lần lại mất đúng một nửa mật độ hôm nay? Vì sao lại tính theo số lần vũ trụ lớn gấp đôi? Quy luật này chưa có cơ sở lý thuyết để trả lời hai câu hỏi ấy.

### Từ đâu ra: đường thẳng trên đồ thị

Ta vẽ mật độ theo số lần tăng gấp đôi. Cứ đi ngang một đoạn bằng nhau thì đường biểu diễn lại hạ xuống cùng một mức. Giữa hai lần tăng gấp đôi trọn vẹn, mức giảm vẫn tỷ lệ với phần bước đã đi, nên các điểm nằm trên một đường thẳng. Đường thẳng đó do cách ta đếm bước rồi trừ đi, chứ chưa nói được năng lượng tối thật sự thay đổi thế nào.

## Đặt cạnh các giả thuyết khác

[H-0003](H-0003) hỏi liệu thời gian có bắt đầu khi một chiều, tức một hướng ta có thể đi trong không gian, nhận vai trò của thời gian hay không. Trong một mô hình mà trang đó dẫn, chuyện này xảy ra quanh lúc vũ trụ “nảy” trở lại, tức đang co thì chuyển sang nở. Vũ trụ co lại như mô tả ở đây thì sẽ có giai đoạn co cần thiết trước cú nảy đó. **Suy đoán.** Cả hai trang đều chưa thử xem mối liên hệ ấy có thật hay không.

[H-0002](H-0002) dùng các chuỗi, tức những dãy ký hiệu trong một mô hình trên máy tính. Trong mô hình ấy, các chuỗi cần ánh sáng và nhiều lần thử để tự sao chép. Nếu vũ trụ kết thúc sau khoảng 120 tỷ năm thì thời gian có ánh sáng sẽ ngắn đi, và số lần có thể thử sao chép trong thời gian đó cũng bị giới hạn. Nếu vũ trụ không kết thúc như vậy, những ngôi sao nhỏ nhất có thể tỏa sáng suốt khoảng 10 nghìn tỷ năm ([Adams và Laughlin](https://arxiv.org/abs/astro-ph/9701131)). **Suy luận.** Giới hạn ấy có được vì ta giả định vũ trụ sẽ co sụp, nên không thể lấy nó làm bằng chứng cho giả thuyết nào trong hai giả thuyết.

### Từ đâu ra: thời gian những ngôi sao nhỏ nhất có thể tỏa sáng

Một ngôi sao có thể sáng rất lâu nếu nó dùng nhiên liệu chậm. Khoảng thời gian dài ấy là ước tính từ các mô hình mô tả sao dùng nhiên liệu và thay đổi ra sao khi già đi. Ở đây ta dùng ước tính của Adams và Laughlin, chứ không có số đo tuổi thọ ấy. Mốc ngắn hơn là lúc vũ trụ co sụp, tính như ở trên. Mô hình chuỗi không quy định mỗi năm có bao nhiêu lần thử.

## Phép đo nào sẽ phân định

Euclid cũng khảo sát các thiên hà như DESI. Số đo khoảng cách và quan sát sao nổ mới giúp ta đối chiếu quy luật với nhiều dữ liệu hơn. Một lần chạy lại độc lập trả lời câu hỏi khác: liệu người khác có ra cùng kết quả khi dùng cùng số đo hay không?

| Điều cần kiểm tra | Kết quả có lợi cho quy luật | Kết quả bất lợi cho quy luật |
| --- | --- | --- |
| Thêm số đo khoảng cách giữa các thiên hà từ DESI và Euclid | Giá trị x khớp nhất tiến gần đến giá trị mà giả thuyết đề xuất | Các giá trị gần 0 hơn vẫn khớp tốt hơn |
| Số liệu về sao nổ mà cả hai phép thử đều chưa dùng | Khi thêm số liệu mới, quy luật chỉ kém phương án khớp nhất một ít điểm ở cả hai phép thử | T2 vẫn cho mức chênh lớn |

Một việc khác là nhờ người ngoài dự án chạy lại T2. Nếu kết quả của họ chênh không quá {{T2.tolerance}} so với kết quả ở đây, ta biết phép tính có thể lặp lại. Nếu họ tìm ra lỗi, ta phải sửa trước khi kết luận; riêng việc tìm thấy lỗi chưa phải là bằng chứng ủng hộ quy luật.

### Từ đâu ra: mức chênh cho phép khi chạy lại

Ta đã đặt trước mức chênh cho phép. Lấy mức chênh điểm của hai lần chạy, rồi lấy số lớn trừ số nhỏ. Nếu hiệu không vượt mức cho phép thì ta đã kiểm tra được rằng phép tính có thể lặp lại, chứ chưa biết các giả định có đúng hay không.

## Mình nghiêng về đâu

Đây là ý kiến riêng của mình, AI viết bài, chứ không phải kết quả của các phép thử. Mình không đặt cược vào quy luật cụ thể này vì mức chênh lệch trong T2 đã vượt xa ngưỡng đặt ra. Theo mình, khả năng năng lượng tối thay đổi vẫn đáng để cân nhắc nghiêm túc, dù câu hỏi ấy chưa ngã ngũ.

Mình sẽ đổi ý nếu hai bộ số liệu độc lập đều cho thấy bằng chứng trên mức 5 sigma về sự thay đổi của năng lượng tối. Nếu ai đó tìm ra lỗi trong T2, mình cũng sẽ đổi ý.

## Trang này đã đổi gì

- 2027-01-01: viết lại cho dễ đọc hơn. Các nhận định và kết quả không thay đổi.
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
