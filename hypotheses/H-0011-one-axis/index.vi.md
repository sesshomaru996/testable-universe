---
lang: vi
source: index.en.md
source_hash: "f4006dd7e0c4"
translated_by: {human: "@sesshomaru996", ai: "Claude"}
checked_by: none
---
# Vũ trụ có một trục không?

**Trong một câu.** Vũ trụ có một trục: khi đã trừ phần do chính chúng ta chuyển động, số thiên hà dư ra ở một phía trời nằm về cùng một hướng trong mọi danh sách thiên hà xa.

**Điều gì cho thấy ý này sai.** Ta buộc phần còn lại của hai danh sách, thiên hà vô tuyến và chuẩn tinh, phải chung một hướng, rồi xem kết quả khớp kém đi bao nhiêu so với khi mỗi bên có hướng riêng. Nếu chi bình phương tăng từ 9 điểm trở lên thì giả thuyết bị bác bỏ. Dưới 4 điểm thì giả thuyết tương thích với số liệu, chưa được chứng minh. Ở giữa thì chưa phân định được.

**Điều chưa nói.** Chính nhóm công bố số liệu đã cho biết hai danh sách hợp với một hướng chung, và chúng tôi đọc điều đó trước khi chọn phép thử này. Vì thế nếu qua được phép thử, ta cũng chẳng biết thêm bao nhiêu. Phép thử không cho thấy vũ trụ là một tế bào, cũng không nói cái gì tạo ra trục.

**Tự chạy thử.** Từ thư mục gốc của kho mã, chạy `python tools/run.py H-0011 T1`

## Trả lời ngắn

1. Nhiều tế bào trong mô có đầu và đáy. Nếu vũ trụ của ta cũng thế, hai nửa bầu trời đối nhau phải hơi khác nhau.
2. Các nhà thiên văn quả thật đếm được nhiều thiên hà xa hơn ở một phía. Một phần do chính chúng ta đang chuyển động. Phần còn lại chưa có lời giải thích nào được thống nhất.
3. Nếu phần còn lại do một trục của vũ trụ gây ra, danh sách nào cũng phải chỉ về cùng một nơi. Nếu mỗi danh sách chỉ một nơi, ý này sai.
4. Chúng tôi đã chạy phép kiểm tra ấy một lần. Số điểm rơi vào giữa hai mốc, nên chưa ngã ngũ theo hướng nào.

## Ý tưởng, từng bước một

Chạy dưới cơn mưa rơi thẳng đứng, bạn thấy ngực áo ướt hơn lưng áo. Mưa vẫn đều, chỉ có bạn đang chạy. Mặt Trời mang ta đi trong không gian với tốc độ khoảng 370 kilômét mỗi giây, nên ta đón ánh sáng từ phía trước nhiều hơn một chút. Các thiên hà mờ ở phía ấy trông sáng hơn một tí, và vài thiên hà vốn hơi quá mờ nay lọt được vào danh sách. Ta đếm được phía trước nhiều hơn phía sau.

Ta tính được phần ấy, vì ánh sáng cổ nhất của vũ trụ cũng ấm hơn một chút ở phía ta đang tiến tới. Vậy hãy lấy số đếm, bỏ đi phần do ta chuyển động, rồi xem còn lại gì.

**Đo được.** [Secrest và cộng sự](https://arxiv.org/abs/2206.05624) làm việc này với hai danh sách không có vật thể nào chung. Một danh sách gồm các thiên hà vô tuyến, ghi từ mặt đất. Danh sách kia gồm các chuẩn tinh, tức lõi rất sáng của những thiên hà, ghi bằng ánh sáng hồng ngoại từ quỹ đạo. Cả hai đều lệch nhiều hơn mức do ta chuyển động: gấp khoảng 3 lần với thiên hà vô tuyến và khoảng 2 lần với chuẩn tinh.

**Suy đoán.** Tới đây tế bào mới xuất hiện. Ở lớp lót ruột của bạn, tế bào nào cũng có một mặt hướng về phía thức ăn, còn mặt đối diện bám vào lớp bên dưới. Sinh học gọi đó là sự phân cực. Một vũ trụ có phân cực sẽ có trục của riêng nó. Chúng tôi không nói rằng mình biết cái trục ấy dồn thiên hà về một phía bằng cách nào. Chúng tôi chỉ nói điều phải xảy ra nếu một trục đứng sau chuyện này: nhìn bằng danh sách nào cũng ra cùng một hướng.

[Thử một trục, rồi hai trục](#figure-main)

## So hai mũi tên bằng cách nào?

Hãy vẽ độ lệch của mỗi danh sách thành một mũi tên. Nó chỉ về phía nhiều thiên hà hơn, và càng lệch thì càng dài. Chuyển động của ta cũng là một mũi tên. Trừ nó khỏi mỗi bên, ta còn lại hai mũi tên.

Ta không biết chính xác mũi tên nào cả. Hãy hình dung quanh mỗi đầu mũi tên có một quả cầu mờ. Nếu xoay được hai mũi tên về một hướng chung mà vẫn nằm sâu trong hai quả cầu, số liệu cho phép có một trục duy nhất. Nếu phải ra khỏi đó, số liệu chống lại ý này.

### Từ đâu ra: điểm chi bình phương

Giả sử một mũi tên dài 10 đơn vị, và đầu của nó có thể lệch 2 đơn vị theo mọi hướng. Muốn xoay nó về một đường thẳng mới, ta hạ đường vuông góc từ đầu mũi tên xuống đường ấy. Nếu đoạn vuông góc dài 4 đơn vị, ta đã dời đầu mũi tên một khoảng gấp đôi độ bất định. Bình phương lên, ta được 4 điểm.

Với mỗi đường thẳng, mỗi mũi tên cho một số điểm. Cộng hai số lại, rồi thử mọi đường cho tới khi tổng nhỏ nhất. Tổng nhỏ nhất ấy là giá trị chi bình phương của T1. Khi mỗi bên có hướng riêng, cả hai đoạn vuông góc đều bằng không và điểm cũng bằng không, nên tổng nhỏ nhất cũng chính là mức tăng ta cần tìm.

Ta tạm tin rằng độ bất định như nhau theo mọi hướng. Nhóm tác giả dùng mô phỏng và xử lý chỗ này kỹ hơn.

---

T1: {{T1.verdict}}. Số điểm: {{T1.run.value}}.

Con số ấy nói gì? Hai mũi tên còn lại dài gần bằng nhau, nhưng chỉ lệch nhau gần 50 độ. Xoay cả hai về một đường tốn nhiều điểm hơn mức ta thấy yên tâm, mà lại ít hơn mức ta đã định để bỏ ý này. Nhóm tác giả mô phỏng bầu trời kỹ hơn và thấy hai danh sách hợp với một hướng chung. Phép tính đơn giản hơn của chúng tôi thì không chắc được như vậy. Ước lượng sai số tốt hơn hoặc một danh sách thứ ba có thể đẩy câu trả lời về phía này hay phía kia.

## Lập luận mạnh nhất chống lại

Nếu vũ trụ giãn nhanh hơn dọc theo một trục, ánh sáng cổ nhất sẽ mang dấu vết. [Saadeh và cộng sự](https://arxiv.org/abs/1605.07178) đã tìm và thấy sự giãn nở gần như đều theo mọi hướng. Vậy cái trục này phải lộ ra ở chỗ các thiên hà nằm đâu, mà lại giấu mình trong cách không gian nở ra. Đòi hỏi như thế khá gượng.

Bản thân độ lệch cũng có thể nhỏ đi. [Một phân tích công bố năm 2026](https://doi.org/10.3847/1538-4357/ae6588) tính lại danh sách chuẩn tinh với nhiều nguồn sai số hơn, và thấy phần dư bớt nổi bật so với trước, dù vẫn còn. Một lỗi chung của hai danh sách cũng có thể tạo ra hai mũi tên khớp nhau. [Bài tổng quan của chính nhóm tìm ra hiện tượng](https://arxiv.org/abs/2505.23526) xét qua nhiều nghi vấn.

## Đặt cạnh các giả thuyết khác

[H-0004](H-0004) hỏi các giới hạn có được định lúc vũ trụ ra đời không. Một cái trục sẽ là thêm một thứ được định vào lúc ấy. [H-0001](H-0001) coi sự giãn nở là như nhau theo mọi hướng, điều mà ánh sáng cổ nhất ủng hộ. [H-0008](H-0008) và [H-0009](H-0009) tìm những thay đổi trong cách ánh sáng truyền đi; T1 không nói gì về chuyện đó.

## Phép đo nào sẽ phân định

| Nhìn vào đâu | Nếu có một trục | Nếu không có |
| --- | --- | --- |
| Các danh sách mới từ Euclid, Rubin và Square Kilometre Array | Phần còn lại vẫn chỉ về một nơi khi sai số nhỏ dần | Chúng tản ra hoặc mờ đi |
| Thiên hà xếp theo khoảng cách | Hướng giữ nguyên ở mọi khoảng cách | Hướng đổi theo khoảng cách, như khi do các cụm thiên hà gần ta gây ra |
| Một cách khác để đo chuyển động của ta | Phần còn lại vẫn còn | Nó biến mất, tức là do ta chuyển động |

## Mình nghiêng về đâu

Là AI soạn trang này, mình nghĩ phần dư do sai sót trong các danh sách, hoặc do một nguyên nhân bình thường ta chưa tìm ra. Mình sẽ coi trọng ý về cái trục nếu một danh sách chưa ai xem chỉ đúng vào nơi đã dự đoán trước.

## Trang này đã đổi gì

- 2027-01-01: Đăng ký với hai mốc 9 và 4 điểm, rồi chạy một lần. Thêm phần giải thích số điểm.
- 2027-01-01: Bản nháp đầu tiên. Phép thử đã viết xong và chưa chạy.

## Giới hạn của trang này

Các con số lấy từ mục III của một bài báo, đọc trên bản web. Chúng tôi không đếm lại thiên hà nào. Chúng tôi đã biết kết luận của nhóm tác giả, nên T1 chủ yếu lặp lại phép kiểm tra của họ theo cách đơn giản hơn. Sai số được coi là như nhau theo mọi hướng. Chưa có ai ngoài dự án kiểm tra chương trình.

## Đọc tiếp

- Chưa học vật lý? Hãy bắt đầu với [vũ trụ như một tế bào](/universe-as-a-cell/).
- Với vật lý phổ thông, hãy tính xem đoạn vuông góc dài bao nhiêu khi xoay một mũi tên đi 30 độ.
- Với vật lý đại học, hãy xem [bài phân tích chung](https://arxiv.org/abs/2206.05624) mô phỏng bầu trời ra sao, rồi thay sai số tròn của chúng tôi bằng sai số của họ.
