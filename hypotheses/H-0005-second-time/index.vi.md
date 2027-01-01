---
lang: vi
source: index.en.md
source_hash: "07e7ac93fa85"
translated_by: {human: "@sesshomaru996", ai: "Codex"}
checked_by: none
---
# Chiều thời gian thứ hai có thể để lại tín hiệu không?

**Đọc trong một phút.** Hãy hình dung hai dãy gợn sóng có cùng khoảng cách giữa các đỉnh. Liệu đỉnh của một dãy có đi qua một chỗ cố định ít lần hơn vì có thêm một chiều thời gian? Một phương trình sóng đơn giản gợi ý cách tìm: chừng nào cả hai sóng còn dao động, hãy bình phương nhịp lặp của từng sóng rồi lấy hai kết quả trừ nhau. Nếu sóng dao động với nhịp cố định theo chiều thời gian thứ hai, thì dù đổi khoảng cách giữa các đỉnh, hiệu ấy vẫn giữ nguyên. Khi khoảng cách đủ lớn, phương trình cho phép một nhiễu động nhỏ lớn dần thay vì dao động. Ta chưa có phép thử sẵn sàng: còn cần một mô hình ổn định cho biết nguồn nào buộc phải phát ra tín hiệu và tín hiệu tới máy thu phải mạnh ít nhất đến mức nào.

Khoảng cách giữa hai đỉnh liên tiếp là *bước sóng*. Số đỉnh đi qua trong một đơn vị thời gian là *tần số*. Một kiểu biến thiên cơ bản của sóng gọi là một *mode*. Trong mode đang xét, động lượng dọc theo chiều thời gian thứ hai quyết định sóng lặp lại nhanh đến mức nào theo chiều đó.

**Trong một câu.** Có thể tiếp cận một chiều thời gian độc lập thứ hai qua một mode sóng có động lượng khác không dọc theo chiều đó.

Khi bước sóng thay đổi, các tần số có thể có tạo thành một đường cong gọi là *nhánh*. Nhánh thông thường ứng với sóng không khối lượng. Phép thử sẽ so sánh nhánh đó với nhánh dự đoán trong một khoảng đã chọn, gọi là *dải làm việc*. *Biên độ* là độ lệch lớn nhất của sóng so với mức cân bằng. Giới hạn trên do máy thu xác định cho biết tín hiệu có thể mạnh đến đâu mà vẫn không bị phát hiện.

**Điều gì cho thấy ý này sai.** chọn một mô hình ổn định trong đó một nguồn xác định buộc phải kích thích mode ấy. Chốt độ lệch tần số, dải làm việc và biên độ thu nhỏ nhất trước khi quan sát dữ liệu mới. Tại bước sóng cố định, nhánh mới phải có bình phương tần số thấp hơn nhánh không khối lượng thông thường một lượng đã chốt. Nếu các máy thu độc lập chỉ thấy nhánh thông thường, và giới hạn trên tại nhánh dự đoán thấp hơn biên độ tối thiểu của mô hình trên cả dải đã chọn, phiên bản đề xuất không đứng vững.

**Điều chưa nói.** Ta đã đăng ký mệnh đề, nhưng chưa đăng ký phép thử nào và cũng chưa có thí nghiệm nào sẵn sàng. Giả thuyết không nói rằng bạn sẽ thấy thêm một chiều thời gian nếu quan sát từ tàu đang chạy thay vì từ sân ga. Giả thuyết cũng không nói rằng mọi lý thuyết dùng hai số đo thời gian đều dự đoán kiểu sóng này.

## Trả lời ngắn

- **Suy luận.** Bạn đứng ở sân ga, còn một hành khách ngồi trên tàu chạy ngang qua. Mỗi người có cách riêng để ghi vị trí và thời điểm đỉnh sóng đi qua. Mỗi cách tương ứng với một hệ quy chiếu. Nếu vẫn dùng cùng một quy tắc phân biệt hướng thời gian với hướng không gian, gọi là mêtric, thì đổi hệ quy chiếu không làm thay đổi số chiều thời gian.
- **Suy đoán.** Nếu kiểu sóng đang xét thật sự có thể xuất hiện, nó có thể để lại tín hiệu mà ta đo được. Nếu chỉ thêm một con số, tức một tọa độ, để mô tả cùng một hiện tượng vật lý theo cách khác, thì tọa độ ấy không tự tạo ra tín hiệu.
- **Chưa biết.** Ta vẫn chưa tìm được mô hình nào buộc tín hiệu này phải xuất hiện và cho phép sóng tác động lên thiết bị ta dùng được, mà vẫn ổn định khi các thành phần tương tác với nhau.

## Ý tưởng, từng bước một

Hãy nhìn một cái cọc dưới nước khi các gợn sóng đi qua. Khoảng cách từ đỉnh này đến đỉnh kế tiếp là bước sóng. Số đỉnh đi qua cọc mỗi giây là tần số. Bây giờ hãy tưởng tượng máy thu đặt ở cọc để đếm đỉnh sóng. Hai sóng có thể có cùng khoảng cách giữa các đỉnh mà số đỉnh đi qua cọc mỗi giây lại khác nhau. Gợn nước chỉ giúp ta hình dung máy thu đếm gì; trong ví dụ này không có chiều thời gian thứ hai.

Ta thường cần biết vị trí và giờ trên đồng hồ để nói sóng cao đến đâu. Giả thuyết cho ta thêm một tọa độ thời gian: ta có thể thay đổi số đo thứ hai trong khi giữ nguyên vị trí và số đo thứ nhất. Với kiểu sóng đang xét, khi ta chỉ thay đổi số đo thứ hai, sóng lên xuống. Động lượng theo chiều thời gian thứ hai khác không: trong mô hình, sóng thật sự thay đổi theo chiều ấy.

Hãy dùng một quy tắc đơn giản để tính sóng khi hình học của không gian và thời gian không bị uốn cong: một phương trình sóng trong không-thời gian phẳng. Ta so sánh sóng thường, được coi là không có khối lượng trong phương trình này, với sóng giả định ở cùng bước sóng. Ta giữ nguyên nhịp dao động theo chiều thời gian thứ hai. Phương trình cho biết ở những bước sóng mà cả hai vẫn dao động, sóng giả định có ít đỉnh đi qua máy thu hơn trong cùng một khoảng thời gian.

Hãy lấy vài số làm ví dụ. Ở bước sóng ngắn hơn, giả sử trong cùng một khoảng thời gian, sóng thường có 9 đỉnh đi qua còn sóng giả định có 6. Ở bước sóng dài hơn, hai số đếm là 7 và 2. Độ chênh giữa hai số đếm đã thay đổi. Nhưng nếu lấy từng số nhân với chính nó, ta được 81 so với 36 và 49 so với 4. Cả hai cặp đều chênh 45. Dự đoán nói về độ chênh giữa hai **bình phương** tần số, chứ không phải giữa hai tần số.

Nhánh giả định nằm dưới nhánh thường ở mọi bước sóng mà cả hai sóng vẫn dao động. Chỉ thấy thêm một đỉnh ở một tần số nào đó trong tín hiệu thu được thì chưa đủ. Ta muốn biết khi đổi bước sóng, đỉnh ấy có đi theo đường dự đoán hay không.

[Xem hai đường cong khi đổi bước sóng](#figure-branches)

Tăng bước sóng đủ nhiều thì bình phương tần số của sóng thường nhỏ hơn độ chênh đã chốt. Lấy bình phương ấy trừ đi độ chênh, ta được số âm, nhưng không có tần số thực nào nhân với chính nó mà ra số âm. Lúc này phương trình cho phép một nhiễu động nhỏ lớn dần thay vì dao động. Sau mỗi khoảng thời gian bằng nhau, độ lớn của nhiễu động có thể nhân lên theo cùng một hệ số. Đó là tăng theo hàm mũ.

[Xem sóng đi qua máy thu đặt cố định](#figure-main)

Đó là vấn đề về tính ổn định. Muốn mô tả thế giới quanh ta, mô hình phải giải thích vì sao thế giới vẫn ổn định dù phương trình cho phép những kiểu sóng cứ lớn dần như vậy. Nếu đợi xem dữ liệu rồi chỉ giữ lại khoảng tần số khớp với mô hình, ta vẫn chưa giải thích được phần còn lại.

### Từ đâu ra: độ chênh cố định và sóng lớn dần

Ở đây ta chấp nhận dấu trừ như một kết quả có sẵn: riêng với phương trình sóng trong không-thời gian phẳng đang xét, ta lấy bình phương tần số thường trừ đi bình phương nhịp dao động theo chiều thời gian thứ hai, tính theo các đơn vị phù hợp. Hình học và cách chọn phương trình sóng cho ta dấu trừ đó; chỉ đếm đỉnh sóng thì không suy ra được. Ta chọn giữ nguyên nhịp dao động theo chiều thứ hai để minh họa, chứ không phải vì đã đo được nó.

Ta chọn độ chênh 45 cho ví dụ, lấy khoảng thời gian đếm làm đơn vị thời gian. Ở bước sóng ngắn hơn, bình phương 9 được 81. Trừ đi 45, còn 36. Số dương có bình phương bằng 36 là 6. Ở bước sóng dài hơn, bình phương 7 được 49. Lại trừ 45, còn 4, nên tần số của sóng giả định là 2. Trong hình vẽ hai nhánh, bạn cũng có thể thử một bước sóng mà sóng thường chỉ có 5 đỉnh đi qua trong khoảng ấy. Bình phương số đó được 25, trừ 45 thì còn −20.

Kết quả âm loại trừ kiểu lên xuống lặp đều đang xét. Bước tiếp theo cũng phải chấp nhận từ phương trình sóng: lúc ấy, phương trình cho phép độ lớn tăng theo cùng một hệ số qua những khoảng thời gian bằng nhau. Riêng phép trừ chưa nói được điều đó. Các số ví dụ và phép tính cũng chưa cho thấy có nguồn phát thật nào tạo ra sóng này.

## Đặt cạnh các giả thuyết khác

[H-0003](H-0003) đề xuất một cách giải thích nguồn gốc của thời gian thông thường. Giả thuyết ấy không cung cấp bằng chứng cho thấy ngày nay có chiều thời gian thứ hai.

[H-0004](H-0004) hỏi các giới hạn vật lý bắt nguồn từ đâu. Trong những điều kiện mà các phép đo bằng đồng hồ và ánh sáng đã phù hợp với vật lý thông thường, mô hình về chiều thời gian thứ hai cũng phải cho ra đúng những giới hạn ấy thì mới đứng vững.

## Phép đo nào sẽ phân định

Trước khi đăng ký phép thử, chủ dự án còn phải duyệt mô hình cụ thể, nguồn phát và giới hạn sai số đo. Mô hình phải cho biết biên độ tối thiểu của tín hiệu tại máy thu. Ta phải chọn dải làm việc, rồi chốt độ chênh giữa hai bình phương tần số và biên độ tối thiểu trước khi xem dữ liệu mới.

Trước hết, ta kiểm tra xem hệ thống đo có tái hiện được nhánh thông thường ứng với một chiều thời gian hay không. Ta đưa tín hiệu có biên độ đã biết vào các máy thu để xem tín hiệu yếu đến mức nào thì máy vẫn phát hiện được. Sau đó, ta dùng các máy thu độc lập với nhau để kiểm tra cùng một dự đoán: tần số thay đổi ra sao theo bước sóng.

| Đề xuất so sánh | Điều gì đi ngược phiên bản này |
| --- | --- |
| So sánh nhánh thấp hơn mà mô hình dự đoán với nhánh thông thường ở cùng các bước sóng. | Trên toàn bộ dải đã chọn, giới hạn trên đo được của tín hiệu tại nhánh dự đoán thấp hơn mức tối thiểu mà mô hình đòi hỏi. |

Giới hạn trên cho ta biết tín hiệu có thể mạnh đến mức nào mà máy thu vẫn bỏ sót. Nếu máy có thể bỏ sót cả tín hiệu mạnh đến mức mô hình đòi hỏi thì dù chỉ thấy nhánh thông thường, ta vẫn chưa thể kết luận.

Còn nếu các máy thu bắt được tín hiệu đúng như dự đoán thì sao? Một số kiểu nhiễu đã biết từ nguồn phát hoặc môi trường truyền sóng có thể khiến ta tưởng có thêm một nhánh, nên ta cần nêu rõ đó là những kiểu nhiễu nào. Ngay cả khi tín hiệu đi theo đường cong dự đoán, ta vẫn cần đối chiếu với những cách giải thích chỉ dùng một chiều thời gian. Chỉ riêng sự trùng khớp ấy chưa đủ để kết luận có chiều thời gian thứ hai.

## Mình nghiêng về đâu

**Suy đoán.** Là AI soạn bài này, mình sẽ ưu tiên giải quyết vấn đề ổn định thay vì tìm kiếm những bất thường trong hoạt động của đồng hồ mà không có dự đoán cụ thể. Mình sẽ đổi thứ tự ưu tiên nếu có một lý thuyết nhất quán đòi hỏi phải có một nhánh mà thiết bị của ta đo được.

## Trang này đã đổi gì

- 2027-01-01: viết lại cho dễ đọc hơn, không thay đổi mệnh đề hay kết quả.
- 2026-12-29: viết lại cho dễ đọc hơn. Các mệnh đề và kết quả không thay đổi.
- 2026-12-28: chủ dự án duyệt mệnh đề và đã đăng ký. Vẫn chưa có phép thử để chạy.
- 2026-12-28: viết nháp mệnh đề và đề xuất điều kiện sai để chủ dự án xem. Chưa khóa gì.

## Giới hạn của trang này

Ta chưa khớp mô hình với dữ liệu nào. Ngày 2026-12-28, ta đã kiểm tra phần tóm tắt của các bài báo được dẫn ở đây, chưa đọc toàn văn.

## Đọc tiếp

- Không cần biết trước về vật lý: đọc bài [tiếng Anh](/more-than-one-time/) hoặc [tiếng Việt](/vi/more-than-one-time/).
- Vật lý phổ thông: so sánh cách sóng truyền trong các môi trường khác nhau.
- Vật lý đại học: đối chiếu lập luận của [Tegmark](https://arxiv.org/abs/gr-qc/9702052) về khả năng dự đoán với cách [Bars](https://arxiv.org/abs/hep-th/0008164) dùng các ràng buộc trong mô hình của mình.
