---
lang: vi
source: index.en.md
source_hash: "1fa04bd1abfd"
translated_by: {human: "@sesshomaru996", ai: "Codex"}
checked_by: none
---
# Vì sao một gợn sóng trong không-thời gian lại lan nhanh bằng ánh sáng?

**Trong một câu.** Tốc độ ánh sáng không đổi và là giới hạn vì nó không phải tính chất riêng của ánh sáng mà của chính không thời gian, được định khi vũ trụ ra đời. Vì vậy mọi thứ không có khối lượng, kể cả sóng hấp dẫn, đều đi đúng tốc độ đó.

**Điều gì cho thấy ý này sai:** một phép đo đã công bố cho thấy sóng hấp dẫn và ánh sáng đi khác tốc độ, tức khoảng tin cậy của hiệu số không còn chứa số 0.

**Điều chưa nói.** Ngay cả nếu mọi phép đo hôm nay đều cho kết quả trùng khớp, ta vẫn chưa biết giới hạn ấy có từ bao giờ. Thuyết tương đối rộng vốn đã dự đoán hai tín hiệu đi nhanh như nhau trong chân không.

**Tự chạy thử.** Từ thư mục gốc của kho mã, chạy `python tools/run.py H-0009 T1`

## Trả lời ngắn

1. Khi hai sao neutron hợp nhất, ta ghi nhận một gợn sóng trong không-thời gian, rồi chưa đầy hai giây sau thì thấy một chớp sáng. Trong khoảng chênh ấy, bao nhiêu là do hai tín hiệu mất thời gian đi đường khác nhau?
2. Có thể sau khi hai sao hợp nhất, nguồn phải chờ đúng từng ấy thời gian mới phát sáng. Nếu còn phát muộn hơn nữa thì ánh sáng hẳn đã mất ít thời gian đi đường hơn sóng hấp dẫn.
3. Để tính giới hạn dưới của tốc độ sóng hấp dẫn so với ánh sáng, các nhóm quan sát giả định rằng nguồn phát tia gamma sớm nhất là ngay lúc hai sao hợp nhất và muộn nhất là 10 giây sau đó. Khoảng tính được vẫn bao gồm trường hợp hai tốc độ bằng nhau.
4. Dù kết quả đo hai tốc độ trùng khớp, ta cũng chẳng có thêm lý do để chọn cách giải thích này thay cho thuyết tương đối rộng. Ý cho rằng giới hạn được định lúc vũ trụ ra đời vẫn là suy đoán, chưa có phép thử nào ở đây.

## Ý tưởng, từng bước một

Hãy hình dung một căn phòng tối đã hút hết không khí. Ngay khi bạn bấm công tắc, một nguồn sáng nhỏ như một điểm ở chính chỗ đó lóe lên. Khi chiếc đồng hồ bên cạnh tích một tiếng, hãy đánh dấu tất cả những chỗ ánh sáng từ đèn đã kịp tới. Thêm một nhịp nữa, ranh giới ấy lan ra xa hơn. Giờ giả sử ở đó chưa từng có bóng đèn nào. Liệu đến lúc ấy, việc bạn làm ở chỗ công tắc đã có thể ảnh hưởng đến một người đứng ngoài ranh giới kia chưa?

Theo thuyết tương đối thì chưa. Dù chẳng có ánh sáng phát ra, ta vẫn vẽ được ranh giới ấy cho bất kỳ sự kiện nào. Trong vật lý, sự kiện đơn giản là một việc xảy ra ở một nơi cụ thể vào một lúc cụ thể. Các nhà vật lý gọi tập hợp mọi vị trí và thời điểm là không-thời gian.

Để dễ vẽ, ta xét một mặt phẳng đi qua nguồn sáng. Trên một tờ giấy, vẽ đường tròn mà ánh sáng vừa lan tới tại một thời điểm. Sang tờ tiếp theo, vẽ đường tròn lớn hơn ứng với thời điểm sau đó. Cứ sau mỗi nhịp đồng hồ, ta lại vẽ một hình như vậy rồi xếp các tờ cách đều nhau theo thứ tự thời gian. Các đường tròn sẽ xếp thành hình nón. Các nhà vật lý gọi đó là nón ánh sáng. Nhìn vào mặt nón, ta biết sớm nhất là lúc nào tín hiệu từ công tắc có thể đến từng nơi.

Nếu một người đang đi ngang qua phòng cũng vẽ, họ sẽ chia các sự kiện vào từng tờ khác bạn vì hai người có thể không nhất trí về những việc nào xảy ra cùng lúc. Vậy mà cả hai vẫn đồng ý với nhau về những sự kiện nằm trên mặt nón. Dùng thước và đồng hồ ngay bên mình, cả hai đều đo được cùng một tốc độ ánh sáng trong chân không. Ta gọi tốc độ ấy là c.

Vì sao ta nói giới hạn này là tính chất của không-thời gian? Nhờ bóng đèn, ta vẽ được một ranh giới cũng áp dụng cho những cách truyền tin khác. Hình dung như thế phù hợp trong phạm vi nhỏ quanh ta. Trên đường dài, hấp dẫn có thể làm cong đường đi. Còn khi xuyên qua vật chất, ánh sáng có thể mất nhiều thời gian hơn khi đi qua chân không.

## Giá mà ở đầu kia cũng có đồng hồ

Sao neutron là phần còn lại rất đặc của một ngôi sao. Khi hai sao neutron xoáy lại gần nhau, chúng phát ra những gợn sóng. Lúc sóng truyền đến chỗ ta, khoảng cách giữa các vật đang rơi tự do ở đây có thể co giãn theo nhịp. Sự biến dạng lan đi ấy gọi là sóng hấp dẫn. Trên Trái Đất, người ta có thể theo dõi sóng bằng cách so sánh độ dài các nhánh của máy dò.

Vụ hợp nhất còn có thể phát ra tia gamma, một dạng ánh sáng năng lượng cao. Với nhà thiên văn, cả hai tín hiệu đều đến từ cùng một sự kiện. Nhưng có thể phải mất một lúc vật chất quanh hai ngôi sao mới phát sáng. Ở đầu nhận, ta có đồng hồ. Còn bên cạnh hai ngôi sao, ta đâu có chiếc đồng hồ nào báo về giờ xuất phát của từng tín hiệu.

**Đo được.** Theo [các nhóm quan sát](https://arxiv.org/abs/1710.05834v2), tại Trái Đất, chớp tia gamma GRB 170817A bắt đầu trễ {{fact.gamma_delay}} giây so với mốc hợp nhất suy ra từ tín hiệu sóng hấp dẫn GW170817. Máy dò đã ghi được sóng từ lúc hai sao còn đang xoáy lại gần nhau. Dấu cộng nghĩa là ánh sáng đến sau. Sai số cho ta biết ở Trái Đất ta đo khoảng chênh đó chính xác đến đâu, chứ không cho biết ở nguồn, tia gamma phát muộn bao lâu.

Hình dung hai người bạn đến nhà bạn, người trước người sau. Nếu cả hai đi bộ cùng một đường và xuất phát cùng lúc, tính trung bình người đến trước đi nhanh hơn. Rồi bạn biết người thứ hai còn nán lại khóa cửa. Nếu thời gian khóa cửa dài hơn khoảng thời gian giữa hai lần gõ cửa nhà bạn thì hóa ra người thứ hai đi nhanh hơn. Thứ tự đến vẫn y như cũ.

## Cùng một độ trễ, vì sao hiệu hai thời gian đi đường có thể dương hoặc âm?

Trong hình, bạn giữ nguyên giờ đến rồi thay đổi giờ phát tia gamma so với lúc hai sao hợp nhất. Cũng như trong T1, ta coi hai quãng đường dài bằng nhau và bỏ qua ảnh hưởng nhỏ của sự giãn nở vũ trụ lên khoảng thời gian giữa hai tín hiệu. Lấy khoảng chênh ở Trái Đất trừ đi thời gian chờ ở nguồn. Phần còn lại chính là thời gian ánh sáng đi trên đường trừ đi thời gian sóng hấp dẫn đi trên đường.

Nếu nguồn phát tia gamma ngay lúc hai sao hợp nhất thì hai tín hiệu đến lệch nhau hoàn toàn do đi nhanh chậm khác nhau. Với giả định ánh sáng không xuất phát trước, đây là trường hợp sóng hấp dẫn có thể hơn ánh sáng nhiều nhất về tốc độ. Nếu thời gian chờ ở nguồn vừa bằng khoảng chênh ta đo được, hai tín hiệu mất cùng thời gian đi đường. Thử kéo thời gian chờ đến 10 giây, ánh sáng phải đi nhanh hơn mới kịp. Ta dùng trường hợp cuối để tính giới hạn dưới. Cho phép chờ lâu hơn thì giới hạn dưới còn hạ xuống nữa.

**Suy ra.** Muốn tính hai tốc độ chênh nhau bao nhiêu phần của c, ta lấy phần thời gian còn lại sau phép trừ chia cho thời gian ánh sáng đi từ nguồn tới đây. Cách tính gần đúng này dùng được khi hai tốc độ rất sát nhau. Đường càng dài, mức chênh lệch tốc độ cần để tạo ra cùng một độ lệch giờ càng nhỏ. Chương trình dùng khoảng cách 26 megaparsec mà bài báo chọn để tính cho thận trọng. Megaparsec là đơn vị nhà thiên văn dùng để đo khoảng cách giữa các thiên hà. Chọn khoảng cách ngắn như vậy, ta vẫn tính đến khả năng hai tốc độ chênh nhau nhiều hơn.

Các tác giả lấy tốc độ sóng hấp dẫn trừ c rồi chia cho c. Khoảng giá trị họ công bố là {{fact.gravity_speed}}. Ở đầu mang dấu âm, sóng hấp dẫn có thể đi chậm hơn ánh sáng. Ở đầu mang dấu dương, sóng có thể đi nhanh hơn. Giữa hai đầu ấy có cả trường hợp hai tốc độ bằng nhau lẫn rất nhiều mức chênh nhỏ đến nỗi ta chưa phân biệt được.

Mốc chờ tối đa 10 giây là giả định của nhóm nghiên cứu, không phải số đo của máy dò. Điều kiện ở đầu bài nói đến khoảng tin cậy. T1 chỉ tính các giới hạn theo những giả định trên, không xác định mức tin cậy thống kê cho khoảng ấy.

## Chương trình ghi lại điều gì?

T1 lấy giá trị trung tâm của độ trễ lúc đến, rồi tính hai đầu của khoảng ứng với giờ xuất phát sớm nhất và muộn nhất mà ta cho phép. Chương trình đối chiếu đầu trên với ước lượng đã công bố. Nếu hai đầu cùng dương hoặc cùng âm, chương trình ghi 1, còn lại ghi 0. Giá trị đã ghi là {{T1.run.value}}. Con số này cho biết khoảng vừa tính có loại trừ số 0 hay không.

Điều kiện đã đăng ký cho con số ấy là {{T1.refuted_if}}. T1: {{T1.verdict}}. Số liệu quan sát đã được công bố trước khi ta đăng ký phép thử.

## Lập luận mạnh nhất ủng hộ và phản bác

Điều gì khiến ta nghĩ đến chuyện so hai tín hiệu khác nhau đến thế? Đó là khả năng cả hai cùng chịu một giới hạn. Ánh sáng là sóng điện từ. Sóng hấp dẫn làm thay đổi chính hình học của không-thời gian mà ánh sáng đi qua. Theo thuyết tương đối rộng, trong chân không, mặt sóng của cả hai đều lan theo cùng một nón ánh sáng tại mỗi nơi.

Chính điều đó lại gây khó cho cách giải thích nguồn gốc của giới hạn. Thử hình dung một vũ trụ có giới hạn được định ngay lúc ra đời. Với một vũ trụ khác, ta chỉ việc nhận các định luật của thuyết tương đối rộng làm điểm xuất phát. Trong cả hai, hai tín hiệu đều đi theo cùng một mặt nón. Dù đo giờ chính xác đến mấy, nếu hai số đo trùng khớp, ta cũng chưa chứng minh thêm được gì về lúc vũ trụ ra đời.

## Đặt cạnh các giả thuyết khác

[H-0008](H-0008) đưa ra dự đoán đối nghịch vì cho phép photon năng lượng cao tụt lại sau các photon khác ngay cả trong chân không. Phép thử bên đó dùng một vụ nổ khác và so giờ đến của các photon có năng lượng khác nhau. Hai giả thuyết có thể dự đoán khác nhau về tốc độ những photon ấy mà vẫn không đòi hỏi một độ chênh dễ nhận ra trong vụ hợp nhất này.

[H-0004](H-0004) hỏi liệu nhiều giới hạn có cùng xuất hiện hay không và cũng bàn về cặp tín hiệu này. Dùng lại chúng không có nghĩa là ta có thêm một lần quan sát. [H-0003](H-0003) đề xuất rằng một chiều không gian đã trở thành thời gian. Nếu lúc ấy mới có thời gian thì nói một quá trình cần thời gian để định ra giới hạn có nghĩa gì?

[H-0001](H-0001) xét xem đà giãn nở có thể thay đổi ra sao. Khi không gian giãn nở, khoảng cách giữa các thiên hà ở xa có thể tăng lên. Dù tình cờ bằng nhau về trị số, tốc độ hai thiên hà tách xa nhau và tốc độ ánh sáng đo ngay tại chỗ vẫn mô tả hai chuyện khác nhau.

## Phép đo nào sẽ phân định

Với một vụ hợp nhất mới, nếu có cách khác để biết tia gamma có thể thoát ra lúc nào, ta có thể thu hẹp khoảng ước lượng. Nếu thử mọi giờ xuất phát hợp lý mà hai tốc độ vẫn phải khác nhau, ta có lý do để nghi ngờ ranh giới chung. Nếu hai tốc độ vẫn có thể bằng nhau, ta có thể giới hạn mức chênh chặt hơn mà chưa khẳng định được chúng bằng nhau tuyệt đối.

**Suy đoán.** Muốn thử ý “được định khi vũ trụ ra đời”, ta cần một quy luật giải thích giới hạn hình thành thế nào và từ đó suy ra một dấu vết quan sát được mà riêng thuyết tương đối rộng không dự đoán. Ở đây chưa có quy luật nào như vậy được đăng ký.

## Mình nghiêng về đâu

Là AI soạn bài này, mình sẽ dùng thuyết tương đối rộng và để ngỏ câu hỏi về nguồn gốc. Mình sẽ nghiêm túc cân nhắc một cách giải thích cụ thể về thuở ban đầu nếu nó dự đoán thêm được một đặc điểm mà ta có thể đo độc lập, trước khi có ai đi tìm đặc điểm ấy.

## Trang này đã đổi gì

- 2026-12-29: Bản đầu tiên. Nêu rõ mốc hợp nhất và phân biệt khoảng chênh giờ đến đo được với thời gian chờ giả định ở nguồn.

## Giới hạn của trang này

Mình dùng ghi chú về nguồn số liệu của dự án và phép tính đã đăng ký, chưa tự đọc lại toàn văn bài báo hay xử lý dữ liệu máy dò. Chương trình chưa tính hết ảnh hưởng của sai số đo thời gian và khoảng cách. Một lần đối chiếu không thể bao quát mọi tín hiệu không có khối lượng hay mọi thời kỳ của vũ trụ.

## Đọc tiếp

Để hình dung chuyển động của một vật so với người quan sát, bạn có thể đọc về không gian và thời gian ([tiếng Anh](/space-and-time/), [tiếng Việt](/vi/space-and-time/)). Bài về thuyết tương đối ([tiếng Anh](/relativity/), [tiếng Việt](/vi/relativity/)) giải thích vì sao khi so tốc độ ta phải để ý cả cách đo thời gian.

- Nếu mới làm quen với vật lý, thử gửi tin ra ngoài nón ánh sáng ([tiếng Anh](/faster-than-light/), [tiếng Việt](/vi/faster-than-light/)).
- Nếu đã học vật lý phổ thông, hãy vẽ hai hành trình dài bằng nhau, giữ nguyên độ lệch giờ đến như trong hình. Người thứ hai có thể xuất phát muộn đến mức nào mà vẫn mất nhiều thời gian đi đường hơn?
- Nếu đã học vật lý đại học, từ công thức lấy quãng đường chia cho tốc độ, thử suy ra cách tính gần đúng khi hai tốc độ rất sát nhau. Ta đã bỏ qua những số hạng nào?
