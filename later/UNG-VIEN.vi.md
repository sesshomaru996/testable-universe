# Giả thuyết chờ kiểm

Đây là 40 ý đã nói tới trong các mô hình và hai bài phân tích, xếp theo việc kiểm được tới đâu. Chúng mới là ứng viên. Chưa ý nào được đăng ký, và cột “Tài liệu nói gì” chỉ kể lại nguồn, không phải nhãn của dự án này.

**Cách dùng:** chọn một ý, chép `templates/hypothesis.yml` thành một thư mục H mới, rồi viết điều kiện sai trước khi chạy. Mở lại nguồn gốc và kiểm từng con số, vì bảng này chép từ bài của AI. Số nào ở đây đã biết trước thì ghi `data_known_before: known`.

**Nguồn viết tắt**

- **Bài 1:** [analyses/nam-cach-hieu-nguon-goc.vi.md](analyses/nam-cach-hieu-nguon-goc.vi.md)
- **Bài 2:** [analyses/vu-tru-nhu-mot-phan-mem.vi.md](analyses/vu-tru-nhu-mot-phan-mem.vi.md)
- **Số 0, Vô tận, Nảy mầm:** các trang trong `from-zero/`, `H-0001-view/` và `H-0002-self-sprouting/`
- **(tính)** là ước tính thêm khi lập bảng này, chưa có trong nguồn

## Nên làm trước

1. **U-18 thành H-0002.** Mô hình đã có sẵn, và chưa ai chạy các vũ trụ từ số 201 trở đi. Đây là chỗ hiếm hoi có thể đoán trước rồi mới xem kết quả.
2. **U-01.** Chỉ cần so một con số với một phép đo, hợp để tập viết điều kiện sai.
3. **U-34 thành H-0003.** Đây là ý của bạn về một chiều không gian biến thành thời gian, chưa ai đo được, hợp để thử nhãn “chưa kiểm được”.

## A. So được ngay với số đã công bố

| Mã | Ý trong một câu | Con số để kiểm | Tài liệu nói gì | Lấy từ |
| --- | --- | --- | --- | --- |
| U-01 | Vũ trụ ta là lớp vỏ quanh một ngôi sao 4 chiều đã sụp, ở dạng đơn giản nhất | Gợn mật độ phải mạnh như nhau ở mọi cỡ, tức n_s = 1. Planck đo 0,965 ± 0,004 | Chính các tác giả viết dạng này đã bị dữ liệu loại ở mức trên 5 sigma | Bài 2, mục 4, cách 1 |
| U-02 | Vật chất còn lại hôm nay chỉ là phần thừa do may rủi | Phần thừa phải cỡ một chia căn bậc hai của số hạt. Với khoảng 10⁸⁹ photon thì ra cỡ 10⁻⁴⁵ (tính), còn đo được là khoảng 6 × 10⁻¹⁰ | May rủi không đủ để giải thích vật chất quanh ta | Số 0; số đo ở Bài 1, mục 1 |
| U-03 | Sức đẩy của không gian mạnh dần, nên vũ trụ bị xé ở khoảng 73 tỷ năm tuổi | x = +0,5 trong công thức của H-0001, cùng hai phép thử T1 và T2 | Khi làm H-0001 đã chạy thử giá trị này: kém bản khớp nhất 11,7 điểm ở T1 và 15,6 điểm ở T2. Vì vậy số liệu là đã biết | Vô tận |
| U-04 | Sức đẩy yếu dần, nhưng nhẹ hơn H-0001 nhiều | x = -0,1, cùng hai phép thử. Vũ trụ ngừng nở ở 256 tỷ năm và sập ở 511 tỷ năm (tính bằng model.js) | Đã chạy thử: kém 0,3 điểm ở T1 và 3,6 điểm ở T2. DESI gộp với CMB nghiêng về hướng yếu dần ở 3,1 sigma, theo một công thức khác | Vô tận; Bài 1, mục 1 |
| U-05 | Vũ trụ có bốn chiều không gian, ba chiều giãn và chiều thứ tư vẫn đang co | Hằng số phải trôi cỡ 10⁻¹¹ mỗi năm (tính). Đồng hồ nguyên tử cho (1,8 ± 2,5) × 10⁻¹⁹ | Nếu còn co thì hằng số phải trôi, trái với phép đo. Cần một cơ chế giữ nó đứng yên | Bài 2, mục 4, cách 2 |
| U-06 | Mỗi lỗ đen sinh ra một vũ trụ có hằng số hơi khác | Sao neutron không được nặng quá khoảng 2 lần Mặt Trời. PSR J0952-0607 đo được 2,35 ± 0,11 | Vượt mức đó khoảng 3 sigma. Cách đo dựa vào mô hình ngôi sao đi kèm nên chưa phải lời cuối | Bài 2, mục 8 |
| U-07 | Vũ trụ là một dao động của chân không, sinh ra mà không tốn năng lượng | Vật chất và phản vật chất phải bằng nhau. Đo được phần dư khoảng 6 × 10⁻¹⁰ | Trái với điều ta thấy, và vẫn cần chân không cùng quy luật có từ trước | Bài 1, mục 3 |
| U-08 | Năng lượng tối chính là năng lượng của chân không, cộng tới thang Planck | Tỷ số giữa giá trị tính và giá trị đo | Lệch khoảng 10¹²⁰ lần. Cách tính khác của Martin vẫn lệch khoảng 10⁵⁵ lần | Bài 1, mục 3 |
| U-09 | Big Bang là cú nảy bên trong một lỗ đen của vũ trụ lớn hơn | Không gian phải hơi cong kín. Độ cong đo được là 0,001 ± 0,002 | Chỉ còn chỗ cho một độ cong rất nhỏ | Bài 1, mục 4c |
| U-10 | Vũ trụ từng phình rất nhanh trong khoảnh khắc đầu (lạm phát) | n_s từ 0,92 đến 0,97, gợn ngẫu nhiên kiểu Gauss, không gian gần phẳng | Ba dự đoán này khớp khá tốt. Sóng hấp dẫn nguyên thủy thì chưa thấy, r dưới 0,036 | Bài 1, mục 4a |
| U-11 | Các hằng số trôi hoặc nhảy, như dấu của một bản vá | α đổi (1,8 ± 2,5) × 10⁻¹⁹ mỗi năm | Chưa thấy trôi | Bài 2, mục 2 và 3 |
| U-12 | Có thêm một chiều không gian lớn, nên sóng hấp dẫn yếu đi nhanh hơn ánh sáng | Số chiều không thời gian đo được 4,02, sai số +0,07/-0,10 | Khớp với ba chiều không gian và một chiều thời gian | Bài 2, mục 4 |

## B. Cần tìm hoặc xử lý thêm số liệu

| Mã | Ý trong một câu | Con số để kiểm | Tài liệu nói gì | Lấy từ |
| --- | --- | --- | --- | --- |
| U-13 | Không gian là một lưới ô vuông | Tia vũ trụ mạnh nhất phải ưu tiên bay theo trục lưới | Ô lưới, nếu có, phải nhỏ hơn cỡ 2 × 10⁻²⁷ m | Bài 1, mục 5 |
| U-14 | Không gian có hạt, nên ánh sáng năng lượng cao đến lệch giờ | Độ lệch giờ của vụ nổ GRB 221009A | LHAASO không thấy. Kiểu lệch tỷ lệ thuận bị đẩy lên trên 10 lần năng lượng Planck | Bài 1, mục 5 |
| U-15 | Big Bang là một cú nảy của vũ trụ trước đó (hấp dẫn lượng tử vòng) | Gợn lớn nhất trên bầu trời, ℓ dưới 30, phải khác lạm phát thường | Có vài điểm lạ, chưa kết luận được | Bài 1, mục 4c |
| U-16 | Ta đang ở trong một lỗ đen, nên thiên hà quay lệch về một chiều | Tỷ lệ chiều quay trong một mẫu lớn | Khoảng hai phần ba trong 263 thiên hà quay cùng chiều. Các mẫu lớn hơn nhiều không thấy gì lạ | Bài 2, mục 4 |
| U-17 | Có lời nhắn được để lại trong bức xạ nền | Dãy bit đọc từ bản đồ bức xạ nền phải khác ngẫu nhiên | Đọc thử khoảng 1.000 bit, không thấy gì có nghĩa | Bài 2, mục 6 |

## C. Chỉ cần chạy mô phỏng

Kết quả ở đây chỉ nói về mô hình, không nói về vũ trụ thật.

| Mã | Ý trong một câu | Con số để kiểm | Đã chạy được gì | Lấy từ |
| --- | --- | --- | --- | --- |
| U-18 | Chuỗi biết tự chép tự hiện ra ở khoảng một nửa số vũ trụ | Đếm trên 200 vũ trụ mới, số 201 tới 400. Nếu tỷ lệ vẫn vậy thì khoảng 80 tới 118 vũ trụ nảy mầm (tính) | 99 trên 200 vũ trụ đầu | Nảy mầm |
| U-19 | Khó nhất là chuỗi đầu tiên, còn sống sót thì dễ | Tỷ lệ nảy mầm khi gieo sẵn so với không gieo | Gieo sẵn: 48 trên 48. Khi sao còn 1/10: 35 trên 48 nếu gieo, 0 trên 48 nếu không | Nảy mầm |
| U-20 | Phóng xạ phải vừa phải thì mầm sống mới hiện ra | Tỷ lệ nảy mầm theo mức phóng xạ | Không có: 5 trên 48. Mức thường: 99 trên 200. Gấp 30: 0 trên 48 | Nảy mầm |
| U-21 | Thiếu việc chép hoặc thiếu vòng lặp thì không có mầm nào | Tỷ lệ nảy mầm khi cấm hạt làm việc đó | Cả hai trường hợp đều 0 trên 48 | Nảy mầm |
| U-22 | Con cháu chép giỏi hơn tổ tiên, tức là có tiến hóa thật | Tỷ lệ con cháu thắng khi đấu với tổ tiên | Thắng 278 trên 380 trận | Nảy mầm |
| U-23 | Đổi một hạt lúc đầu đủ đổi số phận cả vũ trụ | Tỷ lệ vũ trụ đổi kết cục | Mất sự sống 9 trên 32 lần, có thêm 8 trên 32 lần | Nảy mầm |
| U-24 | Đột biến ngẫu nhiên tìm ra chuỗi tự chép nhanh ngang việc các chuỗi gặp nhau | Thời gian tới chuỗi tự chép đầu tiên ở hai cách | Chưa chạy ở đây. Một bài năm 2026 (arXiv 2607.01483) nói vậy, còn nhóm Google năm 2024 nhấn vào việc gặp nhau | Ghi chú của Nảy mầm; Bài 2, mục 6 |
| U-25 | Với sức đẩy không đổi, chuyện cuối cùng của vũ trụ xảy ra quanh 10¹⁰⁰ tới 10¹⁰² năm | Thời điểm sự kiện cuối trong mô hình mạng, khi đổi hạt giống | Hạt giống 2026 ra khoảng 10¹⁰² năm. Dựa trên công thức bay hơi của lỗ đen, chưa ai nhìn thấy | Vô tận |

## D. Chờ số liệu mới

Nhóm này quý nhất cho nhãn “thắng mô hình chuẩn”, vì đăng ký được trước khi có số.

| Mã | Ý trong một câu | Con số để kiểm | Tình hình theo tài liệu | Lấy từ |
| --- | --- | --- | --- | --- |
| U-26 | Hấp dẫn có thêm số hạng bậc hai của độ cong | Sóng hấp dẫn nguyên thủy r ít nhất khoảng 0,01 | Hiện r dưới 0,036. Simons Observatory nhắm sai số 0,0012, quan sát tới 2035 | Bài 1, mục 4c |
| U-27 | Năng lượng tối thật sự đang thay đổi | Đợt số liệu DESI hoặc Euclid sau phải lên quá 5 sigma | Khoảng 3 sigma | Bài 1, mục 1 |
| U-28 | Hấp dẫn có bản chất lượng tử | Hai vật nhỏ rối với nhau chỉ qua hấp dẫn | Chưa đo được, còn tranh luận về ý nghĩa của phép đo | Bài 1, mục 4d |
| U-29 | Vũ trụ có giới hạn sức tính | Hơn 400 qubit đã sửa lỗi và rối với nhau sẽ sai theo cách không sửa được | Chưa có máy nào như vậy trong các nguồn đã đọc | Bài 2, mục 1 |
| U-30 | Sự sống dễ khởi đầu ở nơi có điều kiện | Tìm thấy sự sống ở một hành tinh khác | Từ lịch sử Trái Đất: dễ khởi đầu nhanh hơn là chậm, ít nhất 2,8 ăn 1. Chỉ dựa trên một hành tinh | Bài 2, mục 6 |
| U-31 | Proton rồi cũng rã | Thời gian sống của proton | Thí nghiệm chỉ cho biết nó sống lâu hơn 10³⁴ năm | Vô tận |

## E. Chưa ai biết đo bằng gì

| Mã | Ý trong một câu | Vướng ở đâu | Lấy từ |
| --- | --- | --- | --- |
| U-32 | Có ai đó đang chạy vũ trụ như một chương trình, và vá nó khi lỗi | Người chạy đủ quyền thì sửa được cả số liệu và trí nhớ của ta | Bài 1, mục 5; Bài 2, mục 3 |
| U-33 | Vũ trụ không có điểm đầu, như phía nam của cực Nam (Hartle và Hawking) | Tính lại năm 2026 thì đề xuất này không dự đoán được gì hữu ích | Bài 1, mục 4c |
| U-34 | Ban đầu có bốn chiều không gian, rồi một chiều trở thành thời gian | Mới là cách tính, hoặc kết quả của một mô hình rút gọn | Bài 2, mục 4, cách 3 |
| U-35 | Không gian sinh ra từ rối lượng tử và giữ dữ liệu như một mã sửa lỗi | Mới tính được cho một loại vũ trụ khác vũ trụ ta | Bài 1, mục 4c; Bài 2, mục 3 |
| U-36 | Vũ trụ sinh ra từ hư không theo luật lượng tử | Luật vẫn phải có sẵn, và chưa có phép đo phân định | Bài 2, mục 5 |
| U-37 | Tầng đáy là một máy tất định, còn lượng tử chỉ là thống kê | Lựa chọn của người làm thí nghiệm cũng đã định sẵn | Bài 1, mục 5 |
| U-38 | Cặp đối lập 0 và 1 là hệ quả của đối xứng, không phải nguyên nhân | Có thể chỉ là dấu vết của cách ta đặt câu hỏi | Bài 1, mục 5 và phần Mình nghiêng về đâu; Số 0 |
| U-39 | Vũ trụ có những bug chỉ xảy ra một lần | Khoa học chỉ tin điều lặp lại được, nên loại này bị xếp vào nhiễu | Bài 2, mục 2 |
| U-40 | Trong vũ trụ có linh hồn | Chưa có phép đo nào trả lời được bên trong một thứ có cảm nhận hay không | Nảy mầm |

## Ba sai lệch đang treo

Đây là điều đo được mà chưa ai giải thích trọn, không phải giả thuyết. Ý mới nào giải thích được một trong ba thì đáng xem trước.

- **Tốc độ giãn nở:** hai cách đo lệch nhau 7,1 sigma.
- **Lithi:** lý thuyết cho lượng lithi gấp khoảng 3,3 lần lượng đo được.
- **Vật chất thắng phản vật chất:** mức lệch đã thấy trong phòng thí nghiệm quá nhỏ để giải thích.
