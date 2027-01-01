---
lang: vi
source: index.en.md
source_hash: "690dae75667e"
translated_by: {human: "@sesshomaru996", ai: "Codex"}
checked_by: none
---
# Vì sao một gợn sóng trong không-thời gian lại lan nhanh bằng ánh sáng?

**Trong một câu.** Tốc độ ánh sáng không đổi và là giới hạn vì nó không phải tính chất riêng của ánh sáng mà của chính không thời gian, được định khi vũ trụ ra đời. Vì vậy mọi thứ không có khối lượng, kể cả sóng hấp dẫn, đều đi đúng tốc độ đó.

**Đọc trong một phút.** Hai tín hiệu từ một cặp sao lần lượt đến Trái Đất: trước là một gợn sóng trong không gian và thời gian làm khoảng cách co giãn trong chốc lát (sóng hấp dẫn), sau là một chớp sáng. Hãy hình dung hai người bạn đi cùng một đường tới nhà bạn. Người gõ cửa sau chưa chắc đi chậm hơn: có thể người ấy xuất phát muộn hơn. Ta đo được hai tín hiệu đến cách nhau bao lâu, nhưng có thể nguồn đã chờ một lúc mới phát sáng. Hai tín hiệu có thể đi nhanh như nhau. Dù vậy, chỉ dựa vào lúc chúng đến, ta vẫn không biết giới hạn tốc độ ấy có được định lúc vũ trụ ra đời hay không.

Khoảng tin cậy là một khoảng giá trị tính từ số liệu đo. Nếu lặp lại nghiên cứu nhiều lần với cùng các giả định, mức tin cậy cho biết cách tính đó sẽ cho ra khoảng chứa giá trị thật với tần suất bao nhiêu.

**Điều gì cho thấy ý này sai:** một phép đo đã công bố cho thấy sóng hấp dẫn và ánh sáng đi khác tốc độ, tức khoảng tin cậy của hiệu số không còn chứa số 0.

**Điều chưa nói.** Ngay cả khi hai tốc độ đo hôm nay khớp nhau hoàn toàn, ta vẫn chưa biết giới hạn ấy có từ bao giờ. Thuyết tương đối rộng, lý thuyết ta thường dùng để mô tả hấp dẫn, vốn đã dự đoán hai tín hiệu đi nhanh như nhau trong chân không, tức nơi không có vật chất.

**Tự chạy thử.** Từ thư mục gốc của kho mã, chạy `python tools/run.py H-0009 T1`

## Trả lời ngắn

1. Sao neutron là phần còn lại rất đặc của một ngôi sao. Khi hai sao neutron hợp nhất, máy dò trên Trái Đất ghi được một gợn sóng trong không-thời gian, tên gọi chung cho không gian và thời gian. Chớp sáng đến chưa đầy hai giây sau tín hiệu báo hai sao hợp nhất. Trong khoảng chênh ấy, bao nhiêu là do hai tín hiệu mất thời gian đi đường khác nhau?
2. Có thể nguồn đã chờ đúng chừng ấy rồi mới phát sáng. Nếu nguồn chờ lâu hơn, ánh sáng hẳn đã mất ít thời gian đi đường hơn sóng hấp dẫn.
3. Các nhóm quan sát giả định tia gamma, loại ánh sáng năng lượng cao trong chớp sáng, phát ra sớm nhất là lúc hai sao hợp nhất và muộn nhất là 10 giây sau đó. Hai giới hạn tính được vẫn cho phép hai tốc độ bằng nhau.
4. Thuyết tương đối rộng vốn đã dự đoán hai tốc độ bằng nhau. Nếu đo thấy chúng khớp, ta cũng không có thêm bằng chứng để chọn cách giải thích này thay cho thuyết tương đối rộng. Ý cho rằng giới hạn được định khi vũ trụ ra đời vẫn là suy đoán, chưa có phép thử nào ở đây.

## Ý tưởng, từng bước một

Hãy hình dung một ngọn đèn rất nhỏ trong căn phòng tối đã hút hết không khí. Giả sử đèn lóe sáng đúng chỗ và đúng lúc bạn bấm công tắc. Sau một nhịp đồng hồ đặt gần đó, ánh sáng chỉ kịp lan đến một ranh giới nào đó. Thêm một nhịp, ranh giới ấy ra xa hơn. Giờ bỏ ngọn đèn đi. Đến lúc đó, việc bạn làm ở chỗ công tắc đã có thể ảnh hưởng đến người ở ngoài ranh giới kia chưa?

Theo thuyết tương đối thì chưa. Dù không có chớp sáng, ta vẫn vẽ được ranh giới cho bất kỳ sự kiện nào. Sự kiện chỉ là một việc xảy ra ở một nơi vào một lúc cụ thể, như lúc ngón tay bạn ấn công tắc. Tập hợp mọi nơi và mọi thời điểm như thế gọi là không-thời gian.

Ta chỉ vẽ một mặt phẳng cắt qua căn phòng và đi qua đèn. Sau mỗi nhịp, lấy một tờ giấy mới và vẽ vòng tròn mà ánh sáng vừa lan tới. Xếp các tờ giấy cách đều nhau theo thứ tự thời gian. Các vòng tròn vạch nên mặt của một hình nón. Đây là phần hướng về tương lai của nón ánh sáng. Mặt nón cho biết tín hiệu từ chỗ công tắc có thể đến từng nơi sớm nhất vào lúc nào, kể cả khi tín hiệu đến giữa hai nhịp đồng hồ.

[Xem các vòng tròn xếp thành nón](#figure-cone)

Một người lướt đều qua căn phòng có thể xếp những sự kiện ấy vào các tờ giấy khác với bạn: hai người không phải lúc nào cũng nhất trí về những việc xảy ra cùng lúc. Vậy mà cả hai vẫn đồng ý sự kiện nào nằm trên mặt nón. Dùng thước và đồng hồ ngay bên mình, cả hai đều đo được cùng một tốc độ ánh sáng trong chân không.

Nhờ ngọn đèn, ta nhìn ra một ranh giới cũng áp dụng cho những cách truyền tin khác. Theo nghĩa ấy, giới hạn thuộc về không-thời gian chứ không riêng ngọn đèn. Chồng giấy chỉ minh họa một vùng nhỏ và một mặt phẳng của không gian. Trên đường dài, hấp dẫn có thể làm cong đường đi. Ánh sáng xuyên qua vật chất cũng có thể mất nhiều thời gian hơn khi đi trong chân không.

### Từ đâu ra: các vòng tròn trên chồng giấy

Đi đều thì sau mỗi nhịp dài bằng nhau, ánh sáng đi thêm một quãng bằng nhau. Bán kính vòng tròn, tức khoảng cách từ đèn đến vành, tăng thêm như nhau từ tờ này sang tờ kế. Các tờ cách đều nên vành tròn mở rộng theo hai cạnh thẳng nghiêng khi nhìn từ bên. Ta dùng một kết quả của thuyết tương đối: mỗi người đo tại chỗ đều thấy cùng một tốc độ ánh sáng trong chân không, dù họ có thể không nhất trí về những việc ở xa xảy ra cùng lúc. Chồng giấy giúp ta vẽ ranh giới, chứ không chứng minh kết quả ấy hay cho thấy hấp dẫn làm hình nón thay đổi thế nào trên phạm vi lớn.

## Giá mà ở đầu kia cũng có đồng hồ

Hai sao neutron vừa quay quanh nhau vừa xích lại gần thì phát ra những gợn sóng. Khi một gợn tới chỗ ta, ngay cả khoảng cách giữa các vật được thả rơi tự do cũng có thể co giãn theo nhịp. Sự co giãn lan đi ấy gọi là sóng hấp dẫn. Máy dò trên Trái Đất có thể tìm dấu vết của sóng bằng cách so độ dài các nhánh của máy.

Vụ hợp nhất còn có thể tạo ra chớp tia gamma. Các nhà thiên văn quy cả hai tín hiệu về cùng một vụ hợp nhất, nhưng vật chất quanh cặp sao có thể mất một lúc mới phát sáng. Ta có đồng hồ ở nơi nhận, nhưng không có đồng hồ cạnh hai ngôi sao để biết từng tín hiệu rời nguồn lúc nào.

**Đo được.** Theo [các nhóm quan sát](https://arxiv.org/abs/1710.05834v2), chớp tia gamma GRB 170817A bắt đầu tới Trái Đất muộn hơn {{fact.gamma_delay}} giây so với mốc hợp nhất suy ra từ tín hiệu sóng hấp dẫn GW170817. Máy dò đã bắt được sóng từ lúc hai sao còn đang tiến lại gần nhau. Dấu cộng cho biết chớp sáng đến sau. Số sau dấu cộng trừ cho biết ta đo khoảng chênh ở Trái Đất chính xác đến đâu, chứ không cho biết nguồn đã chờ bao lâu.

Hãy hình dung hai người bạn vừa tới nhà bạn là gõ cửa ngay. Nếu họ đi cùng một đường và xuất phát cùng lúc thì tính trung bình, người đến trước đi nhanh hơn. Giả sử người gõ sau nán lại khóa cửa rồi mới đi. Nếu vì thế mà người ấy xuất phát muộn hơn cả khoảng thời gian giữa hai tiếng gõ, hóa ra người gõ sau lại đi nhanh hơn. Ví dụ đi bộ chỉ cho thấy vì sao phải biết lúc xuất phát; nó không giải thích vì sao có chớp sáng hay sóng lan đi thế nào.

### Từ đâu ra: chưa đầy hai giây

Ta lấy độ trễ lúc đến và sai số đi kèm từ số liệu các nhóm quan sát đã công bố. Giá trị trung tâm chưa tới hai giây; cộng thêm mức sai số họ nêu thì vẫn chưa tới hai giây. Ta không đo lại giờ từ dữ liệu máy dò, cũng không dùng sai số này để đoán chớp sáng xuất phát lúc nào.

## Cùng một độ trễ, vì sao hiệu hai thời gian đi đường có thể dương hoặc âm?

Giả sử người bạn thứ hai gõ cửa muộn hơn 2 giây nhưng xuất phát muộn hơn 3 giây. Người ấy mất ít hơn người kia 1 giây trên đường. Ta làm phép trừ tương tự với hai tín hiệu: lấy khoảng chênh lúc đến Trái Đất trừ đi thời gian nguồn chờ phát sáng. Như trong phép thử T1 ở dưới, ta bỏ qua ảnh hưởng nhỏ của sự giãn nở vũ trụ lên các khoảng thời gian này. Kết quả dương nghĩa là ánh sáng đi đường lâu hơn; kết quả âm nghĩa là ánh sáng mất ít thời gian đi đường hơn. Muốn so tốc độ, ta còn giả định hai quãng đường dài bằng nhau.

[Đổi lúc phát sáng rồi so hai đồng hồ](#figure-main)

Nếu chớp sáng rời nguồn ngay lúc hai sao hợp nhất, toàn bộ khoảng chênh khi đến là do đi đường. Với giả định ánh sáng không xuất phát trước, đây là trường hợp sóng có thể nhanh hơn ánh sáng nhiều nhất. Nếu thời gian chờ bằng đúng khoảng chênh ta đo được, hai tín hiệu mất cùng thời gian đi đường. Nếu nguồn chờ 10 giây, ánh sáng phải đi nhanh hơn mới kịp. Trường hợp ấy cho giới hạn dưới của tốc độ sóng so với ánh sáng; cho phép nguồn chờ lâu hơn thì giới hạn ấy còn thấp hơn.

**Suy ra.** Với cùng mức chênh về thời gian đi đường, chênh lệch tốc độ trên chuyến đi dài nhỏ hơn trên chuyến đi ngắn. Giả sử trên một chuyến đi tưởng tượng, ánh sáng mất 100 giây còn sóng mất 99 giây. Sóng nhanh hơn ánh sáng khoảng một phần trăm: lấy 1 giây chênh lệch chia cho thời gian ánh sáng đi đường. Khi hai tốc độ rất sát nhau, lấy hiệu thời gian đi đường chia cho thời gian đi của ánh sáng sẽ cho biết hai tốc độ chênh nhau khoảng bao nhiêu phần tốc độ ánh sáng.

Chương trình dùng khoảng cách 26 megaparsec mà bài báo chọn để tính cho thận trọng. Megaparsec là một đơn vị lớn để đo khoảng cách giữa các thiên hà, tức những tập hợp sao khổng lồ. Đường ngắn hơn thì thời gian đi đường cũng ngắn hơn, nên với cùng một khoảng chênh thời gian, hai tốc độ có thể chênh nhau nhiều hơn.

Gọi tốc độ ánh sáng trong chân không là c. Các tác giả lấy tốc độ của sóng trừ c rồi tính xem hiệu ấy bằng bao nhiêu phần của c. Để viết gọn những phần rất nhỏ, họ dùng lũy thừa của mười: chẳng hạn, mười mũ trừ ba là một phần nghìn. Khoảng họ công bố là {{fact.gravity_speed}}. Đầu âm ứng với sóng đi chậm hơn, còn đầu dương ứng với sóng đi nhanh hơn. Số không cũng nằm trong khoảng ấy, cùng với nhiều mức chênh nhỏ đến nỗi ta chưa phân biệt được.

Thời gian chờ tối đa 10 giây là giả định, không phải số đo từ máy dò. T1 tính hai giới hạn từ các thời điểm xuất phát giả định và không gán mức tin cậy cho khoảng đó.

### Từ đâu ra: phần chênh lệch do đi đường

Với mỗi tín hiệu, lấy giờ xuất phát cộng thời gian đi đường thì ra giờ đến. Lấy giờ ánh sáng đến trừ giờ sóng đến, ta được khoảng chênh lúc đi cộng với hiệu hai thời gian đi đường. Muốn giữ lại hiệu hai thời gian đi đường thì trừ đi khoảng chênh lúc xuất phát. Trong ví dụ hai người bạn, 2 trừ 3 bằng −1. Với hai tín hiệu, ta lấy lúc hợp nhất làm mốc xuất phát của sóng. Như trong T1, ta coi hai đồng hồ đo khoảng thời gian trên cùng một thang, bỏ qua ảnh hưởng nhỏ của sự giãn nở vũ trụ làm khoảng thời gian giữa hai tín hiệu dài thêm. Ta không đo trực tiếp được thời gian chờ.

### Từ đâu ra: đổi số giây thành một phần của tốc độ ánh sáng

Trong phép tính này, gọi quãng đường chung là `D`, thời gian đi đường của ánh sáng là `L` và của sóng là `W`. Tốc độ bằng quãng đường chia cho thời gian đi, nên tốc độ sóng là `v = D/W` và tốc độ ánh sáng là `c = D/L`. Chia hai tốc độ cho nhau thì quãng đường triệt tiêu: `v/c = L/W`. Trừ đi một để tìm hiệu hai tốc độ tính theo tốc độ ánh sáng: `(v − c)/c = (L − W)/W`. Trong chuyến đi tưởng tượng, tỉ số đúng là `1/99`, gần bằng `1/100`. Nếu hai tốc độ rất sát nhau thì ở dưới vạch phân số, ta có thể thay thời gian đi của sóng bằng thời gian đi của ánh sáng. Đó là cách tính gần đúng của chương trình: `(v − c)/c ≈ (L − W)/L`.

Để tìm hai đầu của khoảng, chương trình lấy quãng đường đã chọn chia cho tốc độ ánh sáng để tính thời gian đi của ánh sáng bằng giây. Rồi nó thử cho nguồn phát sáng ngay để tìm đầu trên và chờ lâu hết mức để tìm đầu dưới. Cùng chia cho một thời gian đi đường luôn dương thì dấu và thứ tự không đổi. Ta dùng khoảng cách và giả định về giờ xuất phát của bài báo làm đầu vào. Hai giới hạn nêu trong bài này là số các tác giả đã công bố. Ta không tự tính ra khoảng cách ấy hay lập mô hình của nguồn.

## Chương trình ghi lại điều gì?

T1 lấy giá trị trung tâm của độ trễ đo được, rồi tính hai giới hạn theo thời điểm xuất phát sớm nhất và muộn nhất trong giả định. Phép thử đối chiếu giới hạn trên với ước lượng đã công bố. Chương trình kiểm tra xem khoảng giữa hai giới hạn có loại trừ số không hay không. Nếu có, nó ghi 1; nếu không, nó ghi 0. Giá trị đã ghi là {{T1.run.value}}.

Điều kiện đã đăng ký cho con số ấy là {{T1.refuted_if}}. T1: {{T1.verdict}}. Số liệu quan sát đã được công bố trước khi ta đăng ký phép thử.

### Từ đâu ra: đổi cả khoảng thành một con số

Trên trục số, nếu hai đầu đều lớn hơn không hoặc đều nhỏ hơn không thì mọi số ở giữa đều nằm về cùng một phía. Khi ấy chương trình ghi 1. Nếu hai đầu ở hai phía khác nhau, hoặc một đầu bằng không, khoảng ấy chứa số không và chương trình ghi 0. Hai con số ấy là quy ước của phép thử, không phải số đo hay xác suất.

## Lập luận mạnh nhất ủng hộ và phản bác

Vì sao ta lại so một gợn sóng với một chớp sáng? Khi ánh sáng đi qua, các tác động điện và từ thay đổi. Sự thay đổi lan đi như thế gọi là sóng điện từ. Sóng hấp dẫn làm thay đổi chính cách khoảng cách và thời gian được sắp đặt, tức hình học mà ánh sáng đi qua. Theo thuyết tương đối rộng, trong chân không, phần đầu của cả hai sóng đều lan theo cùng một nón ánh sáng tại mỗi nơi.

Hãy hình dung hai vũ trụ. Trong một vũ trụ, giới hạn được định ngay lúc ra đời. Với vũ trụ kia, ta cứ lấy các định luật của thuyết tương đối rộng làm điểm xuất phát. Cả hai cách hình dung đều dự đoán rằng trong chân không, hai tín hiệu có cùng tốc độ khi đo tại chỗ. Dù đo chính xác đến mấy, hai tốc độ khớp nhau cũng không giúp ta chọn cách nào, hay chứng minh thêm được gì về lúc vũ trụ ra đời.

## Đặt cạnh các giả thuyết khác

Ánh sáng gồm những gói năng lượng gọi là photon. [H-0008](H-0008) đưa ra một khả năng trái với ý đang xét: photon mang nhiều năng lượng hơn có thể tụt lại sau các photon khác ngay cả trong chân không. Phép thử bên đó dùng một vụ nổ khác rồi so giờ tới của các photon có năng lượng khác nhau. Hai ý có thể dự đoán khác nhau về những tốc độ ấy mà không đòi hỏi một khoảng chênh dễ nhận thấy ở vụ hợp nhất này.

[H-0004](H-0004) hỏi liệu nhiều giới hạn có cùng xuất hiện hay không và bàn về chính cặp tín hiệu này. Dùng lại chúng không có nghĩa là ta có thêm một lần quan sát. [H-0003](H-0003) đề xuất rằng một chiều không gian đã trở thành thời gian. Nếu lúc ấy thời gian mới có, thì nói một quá trình cần thời gian để định ra giới hạn có nghĩa gì?

[H-0001](H-0001) hỏi đà giãn nở của không gian có thể thay đổi ra sao. Khi không gian giãn nở, khoảng cách giữa các thiên hà ở xa nhau có thể tăng lên. Mức tăng của khoảng cách ấy mỗi giây và tốc độ của một chớp sáng đo ngay tại chỗ vẫn là hai chuyện khác nhau, dù trị số có tình cờ bằng nhau.

## Phép đo nào sẽ phân định

Với một vụ hợp nhất mới, nếu có cách khác để biết tia gamma có thể thoát ra lúc nào, ta có thể thu hẹp khoảng ước lượng. Nếu thử mọi giờ xuất phát hợp lý mà hai tốc độ vẫn phải khác nhau, ta có lý do để nghi ngờ ranh giới chung. Nếu hai tốc độ vẫn có thể bằng nhau, ta có thể giới hạn mức chênh chặt hơn mà chưa khẳng định được chúng bằng nhau tuyệt đối.

**Suy đoán.** Muốn thử ý “được định khi vũ trụ ra đời”, ta cần một quy luật nói rõ giới hạn đã hình thành thế nào. Từ đó phải suy ra một dấu vết quan sát được mà riêng thuyết tương đối rộng không dự đoán. Ở đây chưa đăng ký quy luật nào như vậy.

## Mình nghiêng về đâu

Là AI soạn bài này, mình sẽ dùng thuyết tương đối rộng và để ngỏ câu hỏi về nguồn gốc. Mình sẽ nghiêm túc cân nhắc một cách giải thích cụ thể về thuở ban đầu nếu nó dự đoán thêm một đặc điểm có thể đo độc lập, trước khi có ai đi tìm đặc điểm ấy.

## Trang này đã đổi gì

- 2027-01-01: Viết lại cho dễ đọc hơn, không thay đổi nội dung khẳng định hay kết quả.
- 2026-12-29: Bản đầu tiên. Nêu rõ mốc hợp nhất và phân biệt khoảng chênh giờ đến đo được với thời gian chờ giả định ở nguồn.

## Giới hạn của trang này

Mình dùng ghi chú về nguồn số liệu của dự án và phép tính đã đăng ký, chưa tự đọc lại toàn văn bài báo hay xử lý dữ liệu máy dò. Chương trình chưa tính hết ảnh hưởng của sai số đo thời gian và khoảng cách lên kết quả. Một lần đối chiếu không thể bao quát mọi tín hiệu không có khối lượng hay mọi thời kỳ của vũ trụ.

## Đọc tiếp

Muốn hình dung vì sao chuyển động trông khác nhau tùy người quan sát, bạn có thể đọc về không gian và thời gian ([tiếng Anh](/space-and-time/), [tiếng Việt](/vi/space-and-time/)). Bài về thuyết tương đối ([tiếng Anh](/relativity/), [tiếng Việt](/vi/relativity/)) giải thích vì sao so tốc độ cũng là so cách đo thời gian.

- Nếu mới làm quen với vật lý, thử gửi tin ra ngoài nón ánh sáng ([tiếng Anh](/faster-than-light/), [tiếng Việt](/vi/faster-than-light/)).
- Nếu đã học vật lý phổ thông, hãy vẽ hai hành trình dài bằng nhau, giữ nguyên độ lệch giờ đến như trong hình. Người thứ hai có thể xuất phát muộn đến mức nào mà vẫn mất nhiều thời gian đi đường hơn?
- Nếu đã học vật lý đại học, từ công thức lấy quãng đường chia cho tốc độ để tính thời gian đi, thử suy ra cách tính gần đúng khi hai tốc độ rất sát nhau. Ta đã bỏ qua những số hạng nào?
