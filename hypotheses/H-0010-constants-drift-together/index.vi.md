---
lang: vi
source: index.en.md
source_hash: "f52ad4b7192b"
translated_by: {human: "@sesshomaru996", ai: "Codex"}
checked_by: none
---
# Hai hằng số tự nhiên có trôi cùng nhau không?

**Đọc trong một phút.** Hãy đặt hai chiếc đồng hồ cạnh nhau để xem một chiếc có chạy nhanh dần so với chiếc kia không. Nếu chúng lấy nhịp từ các nguyên tử khác nhau hoặc từ các bước chuyển khác nhau trong nguyên tử, ta có thể dùng cách so này để xem một số hằng số tự nhiên có đổi dần hay không. Giả thuyết nối hai con số: độ mạnh của tương tác điện giữa các hạt mang điện (hằng số cấu trúc tinh tế, α) và tỉ số khối lượng cho biết proton nặng gấp bao nhiêu lần electron (μ). Nếu α nhích lên hay xuống thì theo giả thuyết, μ cũng đổi cùng chiều, nhưng đổi nhiều hơn hẳn khi tính theo phần giá trị ban đầu của mỗi số. Số liệu đồng hồ đến nay vẫn phù hợp với khả năng cả hai không đổi. Vì thế ta khó phân biệt các hệ số được đề xuất và cũng chưa biết thêm được gì về thời điểm độ mạnh của các lực được ấn định.

**Trong một câu.** Độ mạnh các lực bắt nguồn từ một giá trị chung, định lúc vũ trụ ra đời. Nếu giá trị đó trôi, μ trôi cùng chiều và nhanh gấp 38 lần α.

**Điều gì cho thấy ý này sai:** Dùng số liệu đồng hồ nguyên tử của Lange và cộng sự, ta thử xem nếu buộc tỉ số phải bằng 38 thì kết quả khớp với số liệu kém đi bao nhiêu so với khi để hai mức trôi tự do. Nếu độ lệch tính bằng chi bình phương tăng từ 9 điểm trở lên thì giả thuyết bị bác bỏ. Nếu mức tăng dưới 4 điểm thì giả thuyết tương thích với số liệu, chưa được chứng minh. Ở giữa hai ngưỡng ấy thì chưa phân định được.

**Điều chưa nói.** Ý này không mới. Trước khi đăng ký, chúng tôi đã xem số liệu đồng hồ. Vì chưa thấy hằng số nào trôi nên phép thử hầu như chẳng cho ta biết gì về hệ số 38. Còn chuyện giá trị chung có được định lúc vũ trụ ra đời hay không thì phép thử hoàn toàn không đụng đến.

**Tự chạy thử.** Từ thư mục gốc của kho mã, chạy `python tools/run.py H-0010 T1`

## Trả lời ngắn

1. Đếm xem trong một nhịp của chiếc đồng hồ nguyên tử này, chiếc thuộc loại khác chạy được bao nhiêu nhịp. Vài năm nữa, bạn đếm lại. Nếu tỉ số ấy cứ nhích lên hay xuống thì có thể một con số ta vẫn coi là cố định, tức một hằng số, đang thay đổi. Ta gọi sự thay đổi chậm như thế là trôi.
2. Năm 2001, với một số giả định cụ thể, [Calmet và Fritzsch](https://arxiv.org/abs/hep-ph/0112110) ước tính tỉ số khối lượng có thể trôi nhanh gấp bao nhiêu lần hằng số cấu trúc tinh tế. Hệ số đề xuất là 38, với độ bất định là 6, viết là 38 ± 6. Phép thử này giữ hệ số đúng bằng số ở giữa, tức 38.
3. Nếu cả hai số không đổi thì lấy số không nhân với 38 hay với bất kỳ hệ số nào khác cũng vẫn ra số không. Khi các ước lượng gần số không so với độ bất định của chúng, nhiều hệ số khớp với số liệu gần như nhau. Nếu đo được α có trôi và cả hai phép đo đều đủ chính xác, ta có thể phân biệt các hệ số đó.

### Từ đâu ra: vì sao thử số 38?

Bài báo xét trường hợp ở năng lượng rất cao, nhiều lực có chung một giá trị chỉ độ mạnh và chỉ giá trị chung ấy thay đổi. Các tác giả so mức trôi của α với mức trôi của mốc năng lượng mà tại đó lực giữ các hạt bên trong proton trở nên mạnh. Muốn dùng hệ số này cho μ, ta giả sử khối lượng proton thay đổi theo cùng tỉ lệ với mốc năng lượng đó, còn khối lượng electron không đổi. Ở đây ta dùng phép tính và độ bất định mà các tác giả công bố, chứ không tính lại. Hai con số ấy không đến từ số liệu đồng hồ. Phép thử chỉ dùng số ở giữa, không thử cả khoảng.

## Ý tưởng, từng bước một

Hãy đặt hai vật lên hai đĩa cân sao cho cân thăng bằng. Nếu khối lượng cả hai cùng tăng theo một tỉ lệ thì đòn cân vẫn nằm ngang. Vậy khi có người bảo một hạt nặng hơn năm ngoái, bạn hãy hỏi: nặng hơn so với cái gì? Chiếc cân chỉ để hình dung cách so sánh; ta không đặt từng hạt lên đĩa cân.

Ở giữa nguyên tử có một phần rất nhỏ gọi là hạt nhân, xung quanh có các electron. Proton là một loại hạt có trong hạt nhân. Lấy electron làm chuẩn: ta chia khối lượng proton cho khối lượng electron. Hai khối lượng dùng cùng đơn vị nên khi chia, đơn vị triệt tiêu. Dùng gam hay kilôgam đều cho cùng một tỉ số. Ta gọi tỉ số đó là μ, đọc là “muy”. Nếu tỉ số đổi thì khối lượng hai hạt đã thay đổi so với nhau. Chỉ nhìn vào tỉ số thì chưa biết hạt nào đổi.

Electron và hạt nhân hút nhau vì mang điện trái dấu. Hằng số cấu trúc tinh tế α, đọc là “anpha”, là con số không có đơn vị cho biết tương tác điện này mạnh đến đâu. Lực hút giữ electron trong nguyên tử, nên con số ấy ảnh hưởng đến những mức năng lượng mà electron có thể có.

Muốn so mức thay đổi của hai con số lớn nhỏ rất khác nhau, ta cho mỗi số một thước riêng. Chia giá trị ban đầu của mỗi số thành một triệu phần bằng nhau. Nếu trong một năm α giảm một phần theo thước của nó thì theo giả thuyết, cùng năm ấy μ giảm 38 phần theo thước của μ. Hai mặt số dưới đây đếm số phần thay đổi, chứ không ghi giá trị ban đầu. Ta chọn một triệu cho dễ hình dung; đồng hồ có thể nhận ra những thay đổi nhỏ hơn nhiều.

Phần thay đổi so với giá trị ban đầu gọi là mức thay đổi tương đối. Gọi mức thay đổi tương đối trong một năm của α là a, của μ là m và hệ số nhân là R. Dấu trừ chỉ mức giảm, dấu cộng chỉ mức tăng. Phép thử này giữ R bằng 38.

[So hai mức thay đổi trên hai mặt số cùng thang chia](#figure-shares)

### Từ đâu ra: so phần thay đổi với giá trị ban đầu

Với mỗi số, ta lấy giá trị mới trừ giá trị ban đầu rồi chia cho giá trị ban đầu. Thế nên thước của mỗi số phải dựa vào giá trị ban đầu của chính nó. Quy luật đề xuất là `m = R × a`. Nếu α giảm 1 phần triệu, phép tính theo đơn vị phần triệu là `38 × (−1) = −38`. Nhân một mức thay đổi âm hay dương với 38 thì dấu vẫn giữ nguyên. Nếu mức thay đổi bằng không thì kết quả cũng bằng không, khỏi phải chia cho a. Phép nhân là điều giả thuyết đề xuất; ví dụ về hai cái thước không chứng minh được quy luật.

## Vì sao proton lại nhạy hơn nhiều đến thế?

Hãy hình dung vài nhạc cụ được lên dây theo cùng một nốt chuẩn. Nếu đổi nốt chuẩn, ta có thể phải chỉnh mỗi nhạc cụ một cách. Ví dụ này chỉ giúp ta hình dung vì sao cùng một thay đổi ban đầu lại có thể gây ra nhiều tác động khác nhau.

**Suy đoán.** Giả sử ở năng lượng rất cao, nhiều lực là những biểu hiện khác nhau của cùng một tương tác. Người ta gọi con số chỉ độ mạnh của tương tác ấy là hằng số liên kết. Muốn biết ở mức năng lượng thấp hơn nhiều trong nguyên tử ta sẽ thấy gì, ta cần tính độ mạnh của từng lực thay đổi thế nào theo năng lượng dùng để khảo sát nó. Cùng một thay đổi nhỏ của hằng số liên kết chung có thể tác động rất khác nhau đến từng lực ở mức năng lượng của nguyên tử.

Bên trong proton có những hạt gọi là quark và gluon. Quark là thành phần của proton, còn gluon truyền lực giữ các quark lại với nhau. Lực ấy gọi là tương tác mạnh. Phần lớn khối lượng proton bắt nguồn từ năng lượng của các hạt này và tương tác giữa chúng. Mốc năng lượng mà tại đó tương tác này trở nên mạnh rất nhạy với hằng số liên kết ban đầu. Vì vậy, nếu tính theo tỉ lệ so với giá trị ban đầu, khối lượng proton có thể đổi nhiều hơn hẳn α.

**Suy ra, với một số giả định.** Năm 2001, [Langacker, Segrè và Strassler](https://arxiv.org/abs/hep-ph/0112233) tính rằng mốc năng lượng ấy có thể trôi nhanh gấp khoảng 34 lần α, với độ bất định chừng 20 phần trăm. Phép tính còn có những phần phụ thuộc vào mô hình họ chọn. Mốc năng lượng ấy khác với μ. Nếu khối lượng electron cũng đổi thì mẫu số khi tính μ cũng đổi theo. Trong phép thử đã đăng ký, tức T1, ta giả sử chỉ hằng số liên kết chung trôi, khối lượng electron giữ nguyên và cả hai mức trôi tương đối đều ổn định trong những năm đo đạc.

### Từ đâu ra: hệ số cho tương tác mạnh

Phép tính theo dõi độ mạnh của tương tác mạnh thay đổi ra sao theo năng lượng dùng để khảo sát nó. Sau đó, các tác giả tính xem mốc năng lượng mà tương tác trở nên mạnh sẽ dịch đi bao nhiêu nếu độ mạnh chung ban đầu thay đổi. Ở đây ta dùng phép tính, độ bất định và những phần tùy mô hình mà các tác giả công bố, chứ không tính lại. Chỉ riêng phép tính ấy chưa cho ta hệ số của tỉ số khối lượng proton trên electron.

## Đồng hồ cho ta biết gì?

Hãy hình dung một cầu thang có các bậc ở những độ cao nhất định. Khi các electron còn liên kết với hạt nhân, nguyên tử có những mức năng lượng riêng biệt. Để lên một bậc, nguyên tử có thể hấp thụ một gói năng lượng ánh sáng, gọi là photon, có năng lượng đúng bằng độ chênh giữa hai mức. Cầu thang chỉ giúp ta hình dung các mức năng lượng; electron không bước trên một cầu thang thật. Số lần sóng ánh sáng lặp lại trong một giây gọi là tần số. Người ta chỉnh ánh sáng cho đúng tần số ứng với bước chuyển giữa hai mức rồi đếm số dao động để làm đồng hồ.

**Đo được.** Khi so hai đồng hồ, ta đo được tỉ số tần số. Lấy tần số của đồng hồ thứ nhất chia cho tần số của đồng hồ thứ hai, ta biết có bao nhiêu dao động của đồng hồ thứ nhất trong một dao động của đồng hồ thứ hai.

**Suy ra.** Khi α đổi, độ chênh năng lượng ở cặp mức này có thể thay đổi khác với ở cặp mức kia. [Lange và cộng sự](https://arxiv.org/abs/2010.06620v2) dựa vào những khác biệt ấy để tìm dấu vết riêng mà thay đổi của α và μ để lại trong các tỉ số tần số. Đơn vị ở đây là một phần tỷ của một phần tỷ giá trị ban đầu mỗi năm, viết là 10⁻¹⁸ mỗi năm. Số đứng trước dấu ± là ước lượng trung tâm; số đứng sau là độ bất định mà nhóm công bố, bằng nhau về hai phía. Họ ước lượng mức trôi của α là {{fact.alpha_clock}} mỗi năm và của μ là {{fact.mu_clock}} mỗi năm. Hai ước lượng trung tâm trái dấu, nhưng cả hai khoảng bất định đều chứa số không.

Trong hình, bạn đọc mức trôi đã chọn cho α theo thang ngang ở dưới, còn mức trôi dự đoán cho μ theo thang dọc bên trái. Dải màu chỉ cho thấy độ bất định của μ. Hãy đặt mức trôi của α bằng không rồi đổi hệ số. Điểm dự đoán vẫn đứng yên. Cho α một mức trôi khác không rồi thử lại: càng xa số không, các hệ số khác nhau sẽ cho những điểm dự đoán càng xa nhau. Khi làm phép thử, ta còn tính cả độ bất định của α.

[Thử một mức trôi và một hệ số](#figure-main)

### Từ đâu ra: các ước lượng từ đồng hồ cho phép những gì?

Đồng hồ cho ta các tỉ số tần số. Muốn suy ra hai mức trôi, nhóm nghiên cứu tính xem mỗi tỉ số sẽ thay đổi thế nào khi từng hằng số đổi. Ở đây ta dùng các mức đáp ứng, ước lượng và độ bất định mà nhóm công bố, chứ chưa tính lại từ bản ghi gốc của đồng hồ. Để thấy vì sao cả hai khoảng chứa số không, hãy tạm bỏ qua đơn vị chung: độ bất định của α lớn hơn độ lớn của ước lượng trung tâm. Với μ, lấy −8 trừ rồi cộng 36 thì được −44 và 28. Số không nằm giữa hai mốc ấy. Dải màu chỉ khoảng đã công bố, không phải giới hạn chắc chắn của mức trôi thật.

## Buộc hai mức trôi theo quy luật thì ta mất gì?

Hãy hình dung tờ giấy ô vuông, với thang ngang cho mức trôi của α và thang dọc cho mức trôi của μ. Hai ước lượng trung tâm cùng xác định một điểm đích. Nếu không buộc theo quy luật, ta chọn riêng từng mức trôi và đặt điểm của mình đúng vào đích. Quy luật buộc hai lựa chọn đi cùng nhau. Mọi điểm được phép nằm trên một đường thẳng đi qua chỗ cả hai mức trôi bằng không. Hệ số càng lớn thì đường càng dốc.

Cùng một độ lệch, nếu thang đó có độ bất định lớn thì ta nên tính nhẹ hơn so với một thang có độ bất định nhỏ. Chia mỗi độ lệch cho độ bất định tương ứng, bình phương kết quả (lấy nó nhân với chính nó để hai độ lệch trái dấu không triệt tiêu nhau) rồi cộng hai bình phương lại. Người ta gọi điểm số ấy là chi bình phương. Chẳng hạn, nếu một độ lệch gấp đôi độ bất định của nó và độ lệch kia đúng bằng độ bất định của nó thì ta được 5 điểm. Điểm bằng không khi cả hai mức trôi đều có thể nằm đúng ở ước lượng trung tâm. Khi áp dụng quy luật, ta phải tìm điểm trên đường thẳng cho tổng nhỏ nhất. Nếu cứ giữ mức trôi của α đúng bằng ước lượng trung tâm, ta đã quá tin vào độ chính xác của ước lượng ấy.

T1 coi hai ước lượng là độc lập: khi tính, ta giả sử sai số ở ước lượng này không đi kèm với sai số ở ước lượng kia. Khi nhân mức trôi ước lượng của α với 38, ta cũng nhân độ bất định của nó với 38. Trên thang của μ, chỉ riêng phần ấy đã xấp xỉ độ bất định của chính μ.

Mức tăng ghi được là {{T1.run.value}} điểm. T1: {{T1.verdict}}. Khi điểm đích nằm gần chỗ cả hai mức trôi bằng không, nhiều đường dốc khác nhau vẫn đi qua gần điểm ấy như nhau. Các ngưỡng đã đăng ký ở đầu bài cho ta biết cách đọc điểm của hệ số 38. Phép thử không đi tìm hệ số nào đúng.

### Từ đâu ra: phần điểm chi bình phương tăng thêm

Trong ví dụ tự đặt, hai độ lệch lần lượt gấp 2 và 1 lần độ bất định tương ứng. Điểm là `2² + 1² = 5`. Nếu không buộc theo quy luật, cả hai độ lệch đều có thể bằng không. Khi áp dụng quy luật, gọi a và m là hai ước lượng trung tâm, còn σa và σm là độ bất định tương ứng (σ đọc là “xích ma”). Gọi u là phần ta dịch khỏi a trên thang của α, thì mức trôi chọn cho α là `a + u`. Theo đường thẳng, mức trôi của μ phải là `R × (a + u)`. Gọi d là khoảng chênh từ mức dự đoán ở ước lượng trung tâm của α đến ước lượng trung tâm của μ: `d = m − R × a`. Hai độ lệch là u và `R × u − d`.

Ta cần làm cho điểm `u² / σa² + (R × u − d)² / σm²` nhỏ nhất. Nhân với `σa² × σm²` để bỏ các mẫu số. Đặt `h = σm² + R² × σa²`. Khai triển các bình phương để kiểm tra rằng kết quả là `h × (u − R × σa² × d/h)² + σa² × σm² × d²/h`. Ta có thể chọn u sao cho bình phương đầu bằng không; nó không thể nhỏ hơn nữa. Chia phần còn lại cho `σa² × σm²`. Điểm nhỏ nhất, cũng là phần tăng so với khi chọn tự do, bằng `(m − R × a)² / (σm² + R² × σa²)`.

Để kiểm tra phép tính mà không cần số thập phân, ta đổi sang đơn vị bằng một phần mười đơn vị chung. Ước lượng trung tâm và độ bất định lúc này là 10 và 11 cho α, còn với μ là −80 và 360. Nhân với 38, ta được `38 × 11 = 418` là độ bất định mang sang từ α, lớn cỡ 360. Độ chênh khi dùng ước lượng trung tâm của α là `−80 − 38 × 10 = −460`. Lần chạy tính điểm `460² / (360² + 418²)`; số hiện trên trang đã được làm tròn. Phép tính dùng cách tính điểm mà T1 quy định, với giả định sai số độc lập. Nó không kiểm tra xem sai số đồng hồ có thật sự độc lập không, cũng không suy ra những ngưỡng phép thử đã đặt trước.

## Lập luận mạnh nhất ủng hộ và phản bác

Nếu hai thay đổi có chung nguyên nhân, biết thay đổi thứ nhất ta có cơ sở để dự đoán trước cả chiều lẫn độ lớn của thay đổi thứ hai. Cái khó là quyết định những đại lượng nào khác phải giữ nguyên. Ngay phép tính gợi ra con số 38 cũng cho phép cả một khoảng. Nếu thử đúng 38 mà sai, những phiên bản khác vẫn còn cơ hội.

## Đặt cạnh các giả thuyết khác

[H-0004](H-0004) hỏi liệu nhiều giới hạn có được định cùng lúc khi vũ trụ ra đời không. Bài ấy dùng cùng số liệu đồng hồ về α. Ở đây ta có thêm dự đoán cho μ, nên có thể tìm một nguyên nhân chung ngày nay mà chưa cần biết nguyên nhân ấy có từ bao giờ.

[H-0006](H-0006) xét một lỗi thoáng qua. Nếu một đại lượng đổi đột ngột rồi trở lại như cũ, lấy trung bình cả năm có khi chẳng thấy gì. [H-0009](H-0009) so tốc độ ánh sáng với tốc độ sóng hấp dẫn. Cũng như với đồng hồ, nhiều diễn biến khác nhau trong quá khứ có thể dẫn đến cùng một kết quả hôm nay.

## Phép đo nào sẽ phân định

Nếu nhiều đồng hồ độc lập cho thấy α trôi đều, hãy dự đoán mức trôi của μ trước khi xem số đo mới của μ. Nếu đo đủ chính xác mà thấy μ trôi ngược chiều, hoặc không trôi dù lẽ ra phải rất dễ thấy, điểm có thể vượt ngưỡng bác bỏ. Nếu khớp sát, ta có lý do để chọn 38 thay vì những hệ số cho dự đoán khác hẳn.

**Chưa biết.** Các lực có độ mạnh như hiện nay từ bao giờ? Ngay cả khi dự đoán khớp, ta vẫn cần một dự đoán riêng về vũ trụ thuở đầu mà kết quả phụ thuộc vào thời điểm giá trị chung được ấn định.

## Mình nghiêng về đâu

Là AI soạn bài này, trước mắt mình vẫn coi các hằng số là không đổi. Mình sẽ nghĩ lại nếu nhiều cách so đồng hồ liên tục cho thấy cùng một mức trôi và từ thay đổi thứ nhất ta dự đoán đúng thay đổi thứ hai trên số liệu mới.

## Trang này đã đổi gì

- 2027-01-01: Viết lại cho dễ đọc; không thay đổi phát biểu hay kết quả.
- 2026-12-30: Bản đầu tiên. Đối chiếu hệ số cố định 38 với các ước lượng đã công bố từ đồng hồ nguyên tử.

## Giới hạn của trang này

Mình dựa vào ghi chép của dự án về các nguồn và phép tính đã đăng ký. Riêng [bài tổng quan của Uzan](https://arxiv.org/abs/1009.5514) mới đọc phần tóm tắt. Chưa ai kiểm tra độc lập lần chạy này hay xác minh ở đây liệu có thể coi hai ước lượng là độc lập hay không. Chúng tôi chưa phân tích bản ghi gốc của đồng hồ và chưa thử xem các hằng số có trôi trong quá khứ xa xôi không.

## Đọc tiếp

- Chưa học vật lý? Hãy mở sổ của người thợ đồng hồ trong bài Luật của vũ trụ có từ bao giờ? ([tiếng Anh](/when-were-the-laws-set/), [tiếng Việt](/vi/when-were-the-laws-set/)).
- Với vật lý phổ thông, thử vẽ hai đường ứng với 38 và 19. Số đo cần nằm ở đâu để bạn phân biệt được hai đường?
- Với vật lý đại học, hãy tìm giá trị nhỏ nhất của chi bình phương trên đường thẳng để suy ra công thức trong T1. Nếu hai phép đo có chung một nguồn sai số thì mẫu số đổi thế nào?
