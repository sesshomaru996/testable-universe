<!-- Bản xuất ngày 27/12/2026 của tài liệu gốc trên claude.ai. Hai hình chỉ còn phần chữ. Bài do Claude viết từ các nguồn có liên kết, chưa có người nào kiểm lại. -->

# Vũ trụ như một phần mềm: phân tích sâu tám câu hỏi

Cập nhật 25 thg 12, 2026

Vũ trụ giống một chương trình ở chỗ nó chạy theo luật, và luật đó có vẻ tính được. Chưa có bằng chứng nào cho thấy nó có người viết, có bug thật hay có ai đang vá nó.

Bài này viết tiếp [Năm cách hiểu nguồn gốc vũ trụ: phân tích sâu](https://claude.ai/artifact/84eyPDxjoAWAytEBqeANeA), dưới đây gọi là “bài trước”. Điều gì bài trước đã nói kỹ thì ở đây chỉ nhắc trong một câu.

## Kết luận ngắn

1. **Giống chương trình tới đâu:** giống ở phần luật. Khác ở ba chỗ: không có nhịp đồng hồ chung, không thấy cái máy nào ở ngoài, và có ngẫu nhiên mà một chương trình thuần không tự tạo ra được.
2. **Bug và biến số:** là hai khái niệm khác nhau. Chưa có sai lệch nào được xác nhận là vũ trụ phạm luật, nhưng vài sai lệch vẫn đang treo.
3. **Cơ chế sửa chữa:** vật lý ta biết chủ yếu phòng lỗi chứ không sửa lỗi. Một mã sửa lỗi thật có xuất hiện trong toán, nhưng ở một loại vũ trụ khác vũ trụ ta.
4. **Không gian 4 chiều sụp đổ:** ý của bạn có ba phiên bản nghiêm túc. Phiên bản “ngôi sao 4 chiều” ở dạng đơn giản nhất đã bị dữ liệu loại, hai phiên bản kia chưa có quan sát nào ủng hộ.
5. **Tầng sâu nhất và khởi đầu:** chưa ai biết. Chuỗi câu hỏi “vì sao” chỉ có vài cách kết thúc, và cách nào cũng có giá phải trả.
6. **Trái Đất và con người:** nhiều khả năng là kết quả tự sinh. Riêng ở tầng DNA, con người đúng là sản phẩm của lỗi sao chép được chọn lọc.
7. **Lượng tử:** không chỉ là xác suất 0 và 1. Nằm dưới xác suất là biên độ, thứ có thể cộng vào hoặc xóa nhau.
8. **Trước khi có vũ trụ:** chưa biết vật lý khi đó có nghĩa hay không. Chính tác giả thuyết “sinh từ hư không” nói rằng các định luật vẫn phải có sẵn.

**Bốn nhãn dùng trong bài**

- **Đo được:** có số liệu từ thí nghiệm hoặc quan sát.
- **Suy luận:** tính ra từ lý thuyết hay định lý đã kiểm chứng, nhưng còn phụ thuộc tiền đề.
- **Suy đoán:** ý tưởng nghiêm túc, chưa có phép đo nào ủng hộ riêng nó.
- **Chưa biết:** chưa ai có câu trả lời, kể cả trên giấy.

## 1. Vũ trụ và chương trình: giống tới đâu

Giống về cấu trúc: trạng thái hiện tại cộng với luật cho ra trạng thái tiếp theo. Không giống ở chỗ chưa ai thấy bộ xử lý, nhịp đồng hồ hay bản thiết kế.

### Ba nghĩa của câu “vũ trụ là chương trình”

1. **Luật tính được.** Có thể viết luật vật lý thành thuật toán. **Suy luận:** Arrighi và Dowek [chứng minh](https://arxiv.org/pdf/1102.1612) điều này cho các hệ lượng tử, nếu không gian và thời gian đồng đều, thông tin truyền với tốc độ hữu hạn, và mỗi vùng hữu hạn chỉ chứa lượng thông tin hữu hạn. Tiền đề cuối chưa được đo.
2. **Vũ trụ tự là cái máy.** Nó vừa là phần cứng vừa là phần mềm, và kết quả tính ra là chính nó. **Suy đoán**, bài trước có phép tính của Lloyd.
3. **Có ai đó chạy nó.** **Suy đoán**, chưa có bằng chứng.

Ba nghĩa này hay bị trộn vào nhau. Bằng chứng cho nghĩa thứ nhất không phải là bằng chứng cho nghĩa thứ ba.

### Muôn vàn khả năng, một vũ trụ

Bạn mở đầu bằng “muôn vàn tỉ lệ có thể diễn ra”. Từ nhiều khả năng ra một kết quả, người lập trình có ba cách:

| Cách | Trong chương trình | Trong vật lý |
| --- | --- | --- |
| Seed cố định | Kết quả đã nằm sẵn trong seed | Thuyết tất định, như automat của ’t Hooft ở bài trước |
| Gọi ngẫu nhiên thật | Cần một nguồn nằm ngoài chương trình | Cách hiểu Copenhagen: kết quả đo là ngẫu nhiên thật |
| Chạy hết mọi nhánh | Mã ngắn, đầu ra khổng lồ | Đa thế giới (many-worlds) |

- **Suy luận: chương trình thuần không tự sinh ra ngẫu nhiên thật.** Không có đầu vào thì chạy lại sẽ ra đúng dãy cũ. Vậy nếu ngẫu nhiên lượng tử là thật, vũ trụ phải có thứ mà một chương trình thuần không có, hoặc phải chạy hết mọi nhánh.
- **Suy luận: “tất cả” có thể rẻ hơn “một”.** [Schmidhuber](https://arxiv.org/pdf/quant-ph/9904050) chỉ ra rằng chương trình chạy mọi vũ trụ lại ngắn hơn chương trình chạy đúng một vũ trụ bất kỳ, vì muốn chọn một thì phải ghi thêm nó là cái nào. Rẻ ở đây tính theo độ dài mã, không theo thời gian chạy.

Còn seed của ta thì không giống một seed bốc bừa. Penrose ước tính trạng thái đầu gọn gàng của vũ trụ chỉ chiếm chừng này trong mọi trạng thái có thể (theo [bài của Lebowitz](https://arxiv.org/pdf/0709.0724)):

```latex
\frac{1}{10^{10^{123}}}
```

Đây là **suy luận** dựa trên cách đếm trạng thái của lỗ đen, và chính Lebowitz nói bức tranh này còn xa mới được chứng minh. Vì sao trạng thái đầu lại đặc biệt như vậy thì **chưa biết**.

### Chỗ giống bị gãy

- **Không có nhịp chung.** Vòng lặp trong bài trước dùng một `tick` cho cả vũ trụ. Thuyết tương đối nói không có “bây giờ” chung, nên bản sát hơn là cập nhật từng sự kiện theo thứ tự nhân quả, như một hệ phân tán không có đồng hồ chung.
- **Luật rõ ràng vẫn có câu hỏi không máy nào trả lời được.** Cubitt, Perez-Garcia và Wolf [chứng minh](https://www.arxiv.org/abs/1502.04135) rằng không thuật toán nào quyết định được, cho mọi hệ lượng tử nhiều hạt, liệu hệ có khe năng lượng (spectral gap) hay không. Biết hết mã nguồn không có nghĩa là trả lời được mọi câu hỏi về nó.
- **Không có đặc tả để so.** Ta chỉ thấy đầu ra. Điểm này quyết định câu trả lời về bug ở mục 2.

### Lập luận mạnh nhất của mỗi bên

- **Ủng hộ:** luật ngắn, chỉ hỏi hàng xóm, có tốc độ tối đa, và có vẻ có giới hạn thông tin. Đó đúng là những gì một người thiết kế máy sẽ chọn.
- **Phản đối:** ta quen dùng máy tính nên thấy gì cũng giống máy tính. Người thời cơ khí từng thấy vũ trụ là một cái đồng hồ.

### Kiểm tra bằng gì

Bài trước đã nói về dấu vết lưới và ánh sáng lệch giờ. Có thêm một phép thử nữa. [Paul Davies](https://arxiv.org/pdf/quant-ph/0703041) lập luận rằng nếu luật chỉ chính xác tới mức vũ trụ đủ sức tính, tức khoảng 10¹²² bit, thì trạng thái rối của chừng 400 hạt đã vượt sức nó. Khi đó sẽ có lỗi mà không mã sửa lỗi nào khắc phục nổi.

Ông tự gọi phép tính này là quá đơn giản. **Suy luận của mình:** một máy tính lượng tử có hơn 400 qubit đã sửa lỗi và rối thật sự với nhau có thể thử ý này. Trong các nguồn mình đọc chưa có máy nào như vậy.

### Đọc tiếp

- [Schmidhuber, góc nhìn của một nhà khoa học máy tính](https://arxiv.org/pdf/quant-ph/9904050): ngắn, viết cho người lập trình.
- [Davies, vũ trụ có giới hạn thông tin](https://arxiv.org/pdf/quant-ph/0703041): luật là phần mềm, vũ trụ là phần cứng.

## 2. Bug, và vì sao bug không phải là biến số

Bug là chạy trái với đặc tả, còn biến số là giá trị được phép thay đổi. Vũ trụ chưa lần nào được xác nhận là phạm luật, nhưng vẫn có vài “phiếu báo lỗi” đang mở.

### Đặt các khái niệm cạnh nhau

| Trong phần mềm | Trong vật lý | Ví dụ |
| --- | --- | --- |
| Hằng số | Giá trị giống nhau ở mọi nơi, mọi lúc | Hằng số cấu trúc tinh tế α, khoảng 1/137 |
| Tham số cấu hình | Số mà lý thuyết không tự tính ra, phải đo | Khối lượng electron |
| Biến trạng thái | Thứ thay đổi theo luật | Vị trí, nhiệt độ |
| Ngẫu nhiên | Kết quả không đoán trước được | Lúc một nguyên tử phóng xạ phân rã |
| Hành vi nổi lên | Hợp luật nhưng không ghi trong mã | Sao, bão, sự sống |
| Bug | Trái với đặc tả | Chưa có ví dụ được xác nhận |

Nếu bạn dùng “biến số” theo nghĩa đời thường, tức một yếu tố khó lường làm đổi kết quả, thì ứng viên đúng là ngẫu nhiên lượng tử và sự hỗn loạn. Cả hai đều hợp luật, nên vẫn không phải bug.

### Muốn có bug thì phải có đặc tả

**Suy luận.** Vật lý không có bản đặc tả, chỉ có bản mô tả ta rút ra từ quan sát. Khi hai bên lệch nhau, ta sửa bản mô tả chứ không tuyên bố vũ trụ sai. Vì thế câu “vũ trụ không có bug” gần như đúng theo định nghĩa, và không nên đọc nó như một phát hiện.

### Năm phiếu báo lỗi đã đóng

| Sai lệch từng thấy | Nguyên nhân cuối cùng | Lỗi nằm ở |
| --- | --- | --- |
| Quỹ đạo Sao Thủy lệch 43 giây cung mỗi thế kỷ so với Newton | Thuyết tương đối rộng cho đúng con số đó ([bài tính lại](https://arxiv.org/pdf/2402.04643)) | Luật cũ sai |
| Thiếu tới hai phần ba số neutrino từ Mặt Trời | Neutrino đổi loại trên đường đi, nên phải có khối lượng ([Nobel 2015](https://nobelprize.org/prizes/physics/2015/press-release)) | Luật cũ thiếu |
| Tàu Pioneer bị hãm một lực lạ | Nhiệt của chính con tàu tỏa lệch hướng ([Turyshev và cộng sự](https://ar5iv.labs.arxiv.org/html/1204.2507)) | Quên một hiệu ứng |
| Neutrino nhanh hơn ánh sáng, năm 2011 | Cáp quang của thí nghiệm bị lỗi ([AIP](https://www.aip.org/inside-science/faster-than-light-neutrino-results-laid-to-rest)) | Thiết bị |
| Từ tính của muon lệch [5,1 sigma](https://en.wikipedia.org/wiki/Muon_g-2) so với lý thuyết, năm 2023 | Phần lý thuyết được tính lại, nay không còn lệch ([bản cập nhật 2025](https://eprints.soton.ac.uk/506702)) | Phép tính |

Hai trong năm phiếu dẫn tới luật mới, ba phiếu còn lại là lỗi của người đo hoặc người tính. Chưa phiếu nào kết thúc bằng câu “vũ trụ chạy sai”.

### Phiếu đang mở

**Đo được, chưa giải thích được.** Hai thước đo tốc độ giãn nở lệch nhau 7,1 sigma, lượng lithi thiếu khoảng ba lần, và năng lượng tối có dấu hiệu yếu đi ở mức khoảng 3 sigma. Bài trước có đủ số liệu và nguồn ở mục 1.

### Đã soi kỹ tới đâu

| Nếu luật bị lỗi, ta có thể thấy | Đo được |
| --- | --- |
| Hằng số trôi theo thời gian | α đổi (1,8 ± 2,5) × 10⁻¹⁹ mỗi năm, tức chưa thấy trôi ([đồng hồ nguyên tử](https://arxiv.org/pdf/2301.03433)) |
| Hấp dẫn khác đi lúc vũ trụ mới vài phút tuổi | Bằng 0,99 lần hôm nay, sai số +0,06/-0,05 ([Alvey và cộng sự](https://arxiv.org/pdf/1910.10730)) |
| Điện tích tự biến mất | Electron sống trên 6,6 × 10²⁸ năm ([Borexino](https://arxiv.org/abs/1509.01223v1)) |
| Quy tắc xác suất lượng tử sai | Giao thoa ba đường dưới 1% so với giao thoa hai đường ([Sinha và cộng sự](https://www.arxiv.org/pdf/1007.4193)) |

### Chỗ lý thuyết tự báo lỗi

- **Kỳ dị.** Phương trình cho giá trị vô hạn, giống phép chia cho 0. Bài trước đã giải thích vì sao đây nhiều khả năng là giới hạn của lý thuyết Einstein.
- **Mất dữ liệu trong lỗ đen.** Hawking tính rằng lỗ đen bốc hơi sẽ xóa thông tin, trái với lượng tử. Các phép tính gần đây cho thấy [entropy diễn biến như thể thông tin thoát ra](https://www.arxiv.org/pdf/2006.06872), nhưng chưa ai tính được từng chi tiết của bức xạ. Đáp án cuối: **chưa biết**.
- **Mất tất định.** Bên trong lỗ đen tích điện có một mặt mà qua đó, dữ liệu ban đầu không còn quyết định được tương lai. [Cardoso và cộng sự](https://physics.aps.org/featured-article-pdf/10.1103/PhysRevLett.120.031103) thấy điều này có thể xảy ra trong thuyết Einstein khi lỗ đen gần tích điện tối đa. Nó giống “undefined behavior” trong C. **Suy luận:** lỗ đen thật khó tích nhiều điện đến thế.
- **Chân không có thể chưa phải đáy.** Với khối lượng đo được của hạt Higgs và quark top, chân không của ta có lẽ chỉ bền tạm, dù bền lâu hơn tuổi vũ trụ rất nhiều. Khả năng nó bền tuyệt đối [chưa bị loại](https://arxiv.org/html/2412.09241v1). Đây là thứ gần nhất với một lỗi tiềm ẩn có thể làm sập chương trình.

### Loại bug mà khoa học dễ bỏ lọt

**Suy luận của mình.** Khoa học tin những gì lặp lại được. Một trục trặc chỉ xảy ra một lần, ở một chỗ, rồi thôi thì sẽ bị xếp vào nhiễu. Vậy điều ta biết chắc chỉ là không có bug thường xuyên, chứ không phải không có bug hiếm.

### Đọc tiếp

- [Lịch sử hành tinh Vulcan](https://www.pbs.org/wgbh/nova/article/hunt-for-vulcan): người ta từng đặt ra cả một hành tinh để khỏi phải sửa luật Newton.

## 3. Cơ chế sửa chữa

Vật lý ta biết chủ yếu làm cho trạng thái sai không thể xuất hiện. Sửa lỗi chủ động thì chỉ thấy rõ ở sự sống và ở máy móc của con người.

### Năm kiểu giữ cho hệ chạy đúng

| Trong phần mềm | Trong vật lý | Mức chắc |
| --- | --- | --- |
| Kiểu dữ liệu chặt, trạng thái sai không ghi ra được | Định luật bảo toàn và đối xứng | Đo được |
| Checksum | Khử dị thường (anomaly cancellation) | Suy luận, rất vững |
| Tự quên nhiễu | Hệ bị xáo trộn trở về cân bằng nhiệt | Đo được |
| Cách ly chỗ hỏng | Kỳ dị luôn bị chân trời lỗ đen che lại (cosmic censorship) | Suy đoán |
| Mã sửa lỗi | Không gian kiểu anti-de Sitter | Suy đoán với vũ trụ ta |

### Một checksum bạn tự làm lại được

Trong Mô hình Chuẩn, mỗi hạt mang một số gọi là siêu tích Y (hypercharge). Nếu tổng Y và tổng Y³ của một thế hệ hạt không bằng 0, lý thuyết sẽ “bệnh” và không dùng được (theo [bài giảng của David Tong](https://davidtong.org/pdfs/teaching/standard-model/standardmodel5.pdf)).

| Hạt, viết theo kiểu tay trái | Số bản n | Y | n × Y | n × Y³ |
| --- | --- | --- | --- | --- |
| Cặp quark up và down | 6 | 1/6 | 1 | 1/36 |
| Phản quark up | 3 | -2/3 | -2 | -8/9 |
| Phản quark down | 3 | 1/3 | 1 | 1/9 |
| Cặp electron và neutrino | 2 | -1/2 | -1 | -1/4 |
| Positron | 1 | 1 | 1 | 1 |
| **Tổng** |  |  | **0** | **0** |

Quark và electron trông không liên quan gì, vậy mà phải có đủ cả hai thì tổng mới bằng 0. Cùng nội dung hạt đó, Tong cho thấy chỉ có hai bộ Y hợp lệ, và một trong hai chính là thế giới của ta.

Phép kiểm tra này không sửa gì cả. Nó chỉ quyết định bộ luật nào được phép tồn tại.

### Mã sửa lỗi của không gian

Ví dụ nhỏ dùng ba hạt, mỗi hạt có ba mức, cùng giữ một giá trị. Nhìn riêng một hạt thì chỉ thấy ngẫu nhiên. Mất một hạt bất kỳ, hai hạt còn lại vẫn khôi phục đủ giá trị. Mình đã thử bằng máy với 1.000 trạng thái: hạt bị mất không mang theo chút thông tin nào.

[Almheiri, Dong và Harlow](https://ar5iv.arxiv.org/html/1411.7041) cho thấy trong không gian anti-de Sitter, một điểm ở bên trong được ghi lên biên theo đúng kiểu này. Điểm càng nằm sâu thì càng chịu được mất mát. Nói cách khác, chiều sâu của không gian là thước đo mức được bảo vệ.

Ba giới hạn cần nhớ:

- **Không phải vũ trụ ta.** Không gian của ta gần với kiểu de Sitter, không có biên. Scott Aaronson nói thẳng rằng mối liên hệ này mới chỉ biết cho một thế giới rõ ràng không phải thế giới của ta ([Quanta](https://www.quantamagazine.org/how-space-and-time-could-be-a-quantum-error-correcting-code-20190103/)).
- **Nó chống mất dữ liệu, không vá luật sai.** Đây là chỗ dễ hiểu nhầm nhất khi nghe cụm “vũ trụ tự sửa lỗi”.
- **Bước thử cho kiểu de Sitter còn sơ khai.** [Chou và Chang, tháng 10/2026](https://arxiv.org/pdf/2606.17983) mới làm được với một chiều không gian, và chỉ gợi ý rằng có thể có cấu trúc sửa lỗi. Với vũ trụ kín, [Engelhardt và Gesteau, 2026](https://arxiv.org/html/2605.06780) thấy không gian chỉ nổi lên được khi đưa cả người quan sát vào phép tính.

### Tin đồn về “mã máy tính trong phương trình”

Bạn có thể gặp câu “nhà vật lý tìm thấy mã sửa lỗi trong phương trình của vũ trụ”. Gốc của nó là [một công trình về siêu đối xứng](https://arxiv.org/pdf/0806.0051), dùng mã nhị phân để phân loại các biểu diễn toán học. Bài đó không nói tự nhiên sửa lỗi.

### Nơi sửa lỗi có thật

- **DNA. Đo được:** sao chép chỉ sai khoảng 1 trên 100 triệu cặp base, và mỗi đứa trẻ mang khoảng 70 đột biến mới ([Pritchard, Stanford](https://web.stanford.edu/group/pritchardlab/HGbook/Release-2023-09/HGBook-2023-09-chapters/HGBook-2023-09-23-ch1.5.pdf)).
- **Máy tính lượng tử. Đo được:** chip Willow gộp 101 qubit thành một qubit logic. Mỗi lần tăng cỡ mã, lỗi giảm 2,14 lần, và qubit logic sống lâu gấp 2,4 lần qubit tốt nhất trong nó ([Google](https://arxiv.org/html/2408.13687v1)).

Cả hai đều phải trả giá bằng bản sao và năng lượng. **Suy luận:** nếu vũ trụ sửa lỗi chủ động, chi phí đó phải nằm ở đâu đó, và ta chưa thấy nó.

### Nếu là phần mềm: lập luận của Barrow

Nhà vũ trụ học John Barrow viết [một tiểu luận](https://www.faculty.umb.edu/gary_zabel/Courses/Parallel%20Universes/Texts/barrowsim.pdf) đúng vào câu hỏi của bạn. Một mô phỏng không hoàn hảo sẽ tích lũy lỗi. Người tạo ra nó phải vá từng chỗ khi hỏng, hoặc dùng mã sửa lỗi để kéo mọi thứ về đúng hướng.

Người sống bên trong khi đó sẽ thấy trục trặc đột ngột, và hằng số trôi rất nhẹ theo thời gian. Ta đã tìm ở mức 10⁻¹⁹ mỗi năm và chưa thấy.

**Chỗ gãy, theo mình:** người chạy đủ quyền thì sửa được cả trí nhớ và số liệu của ta. Vậy không thấy bản vá cũng không bác bỏ được giả thuyết. Ở dạng này, nó không kiểm tra được.

### Đọc tiếp

- [Quanta, không gian và thời gian như một mã sửa lỗi](https://www.quantamagazine.org/how-space-and-time-could-be-a-quantum-error-correcting-code-20190103/): không cần công thức, có cả ý kiến hoài nghi.
- [Barrow, sống trong một vũ trụ mô phỏng](https://www.faculty.umb.edu/gary_zabel/Courses/Parallel%20Universes/Texts/barrowsim.pdf): ngắn, nói thẳng vào chuyện trục trặc và bản vá.

## 4. Không gian 4 chiều sụp đổ

Câu của bạn có ba cách hiểu nghiêm túc, cách nào cũng có phương trình đứng sau. Chưa cách nào được quan sát ủng hộ, và một cách đã bị loại ở dạng đơn giản nhất.

Bạn viết “1 chiều trong đó biến thành không gian”. Vì bốn chiều kia vốn đã là không gian, mình xét cả hai khả năng: một chiều co mất để lại ba chiều **không gian**, và một chiều biến thành **thời gian**.

*Diagram: Ba cách một chiều biến mất hoặc đổi vai (Ba cách hiểu câu “một chiều biến mất hoặc đổi vai”)*

Cách 1: ngôi sao 4 chiều sụp đổ · Sao trong không · gian 4 chiều · Vỏ 3 chiều · là vũ trụ ta · Dạng đơn giản nhất đã bị dữ liệu loại\
Cách 2: ba chiều giãn, một chiều co mất · mỗi chiều giãn · chiều co · t = 1 · t = 4 · t = 9 · Nghiệm đúng của Einstein, điều kiện đầu quá khít\
Cách 3: một chiều không gian thành thời gian · 4 chiều không gian, · không có thời gian · 3 không gian, · 1 thời gian · Mới là cách tính, hoặc kết quả của mô hình rút gọn

### Cách 1: ngôi sao 4 chiều sụp thành lỗ đen

**Suy đoán.** [Pourhasan, Afshordi và Mann, 2013](https://arxiv.org/pdf/1309.1487) giả định một vũ trụ mẹ có bốn chiều không gian. Một “ngôi sao” trong đó sụp thành lỗ đen. Chân trời của lỗ đen ấy có ba chiều, và vũ trụ ta là lớp vỏ ba chiều quanh nó.

- **Điểm mạnh:** kỳ dị Big Bang bị giấu sau chân trời. Vũ trụ đồng đều vì ngôi sao mẹ có thừa thời gian để đều nhiệt, nên không cần lạm phát.
- **Gãy vì dữ liệu:** mô hình đơn giản của họ dự đoán gợn mật độ mạnh như nhau ở mọi cỡ. Đo thật thì lệch khoảng 4%. Chính các tác giả viết rằng dạng này đã bị loại ở mức trên 5 sigma, và hy vọng một hiệu chỉnh nhỏ sẽ cứu được.
- **Gãy vì dời câu hỏi:** họ nói [không biết vũ trụ mẹ từ đâu ra](https://perimeterinstitute.ca/news/black-hole-birth-universe).
- **Suy luận của mình:** trong không gian trên ba chiều, nguyên tử kiểu ta biết không bền ([Tegmark](https://ar5iv.arxiv.org/html/gr-qc/9702052)). “Ngôi sao 4 chiều” vì vậy không giống bất kỳ ngôi sao nào ta hình dung.

### Cách 2: ba chiều giãn ra, một chiều co mất

Đây là cách khớp nhất với chữ “sụp đổ”. Trong không gian trống có bốn chiều, phương trình Einstein có nghiệm mà kích thước mỗi chiều đổi theo một lũy thừa của thời gian (nghiệm Kasner):

```latex
a_i(t) \propto t^{\,p_i}, \qquad \sum_i p_i = 1, \qquad \sum_i p_i^2 = 1
```

Cho ba chiều giống hệt nhau thì chỉ có một lời giải có chiều co: ba số mũ bằng 1/2 và một số mũ bằng -1/2. Bạn thử lại được ngay: 1/2 + 1/2 + 1/2 - 1/2 = 1, và 4 × 1/4 = 1. Ba chiều giãn theo √t, chiều thứ tư co theo 1/√t.

Chodos và Detweiler đưa ra mô hình này năm 1980, trong bài có tên “Chiều thứ năm đã đi đâu?”, đếm cả thời gian là một chiều. Nhịp √t cũng đúng là nhịp giãn của vũ trụ ta thời bức xạ còn chiếm ưu thế.

- **Điểm mạnh:** chỉ cần Einstein, không thêm vật lý mới.
- **Gãy vì quá khít:** [Halpern, 1986](https://core.ac.uk/download/229125797.pdf) chỉ ra rằng chỉ đúng một bộ điều kiện đầu cho ra ba chiều đều nhau mãi. Chọn ngẫu nhiên thì xác suất trúng bằng 0.
- **Gãy vì phải dừng lại:** trong thuyết loại này, kích thước chiều thừa quyết định độ mạnh của lực. Nếu nó còn co, hằng số phải trôi, trái với phép đo ở mục 2. Cần một cơ chế giữ nó đứng yên.
- **Đo được:** lực hấp dẫn vẫn theo 1/r² xuống tới [52 micromet](https://arxiv.org/abs/2002.11761). Sóng hấp dẫn từ một vụ va chạm sao neutron cho số chiều không thời gian là [4,02, sai số +0,07/-0,10](https://arxiv.org/abs/1801.08160v1), khớp với ba chiều không gian và một chiều thời gian.

Vì sao đúng ba chiều lớn lên? Brandenberger và Vafa đoán rằng dây quấn quanh các chiều giữ chúng nhỏ, và chỉ trong ba chiều thì dây mới dễ gặp nhau để tháo ra. [Bài phân tích này](https://ar5iv.arxiv.org/html/hep-th/0701024) kể cả những chỗ yếu của ý đó.

### Cách 3: một chiều không gian thành thời gian

Thời gian khác không gian ở đúng một dấu trừ trong công thức khoảng cách. Đổi dấu đó là đổi vai của một chiều:

```latex
d\tau^2 + dx^2 + dy^2 + dz^2 \;\xrightarrow{\;\tau \,=\, i t\;}\; -\,dt^2 + dx^2 + dy^2 + dz^2
```

Phép đổi vai này xuất hiện ở ba nơi, với mức chắc khác nhau:

- **Trong phép tính của Hartle và Hawking. Suy đoán.** [Trang của Đại học Cambridge](https://www.ctc.cam.ac.uk/outreach/origins/quantum_cosmology_two.php) viết rõ rằng họ dùng bốn chiều không gian vì lý do toán học. Đó là cách tính, chưa phải một sự kiện đã xảy ra. [Shestakova](https://arxiv.org/pdf/2207.02689) cũng kết luận rằng các mô tả hình thức chưa cho biết điều gì thật sự diễn ra lúc đổi dấu.
- **Trong mô hình hấp dẫn lượng tử vòng. Suy đoán.** [Mielczarek, 2012](https://arxiv.org/pdf/1207.4657) tính ra rằng khi mật độ vượt một nửa mức tối đa, dấu trừ biến mất: chỉ còn bốn chiều không gian, không có thời gian. Mật độ hạ xuống thì một hướng trở thành thời gian. Đây là phiên bản gần ý bạn nhất nếu bạn muốn nói tới thời gian, nhưng nó mới đúng trong mô hình rút gọn.
- **Trong lỗ đen của Einstein. Suy luận, khá vững.** Công thức khoảng cách quanh lỗ đen có hai số hạng đổi dấu cho nhau khi đi qua chân trời:

```latex
ds^2 = -\left(1-\frac{r_s}{r}\right)c^2dt^2 + \frac{dr^2}{1-\frac{r_s}{r}} + r^2 d\Omega^2
```

Bên trong, r nhỏ hơn r\_s nên khoảng cách tới tâm đóng vai thời gian. Rơi vào tâm khi ấy không tránh được, giống như không tránh được ngày mai. Gần tâm, không gian giãn theo một chiều và co theo hai chiều, và nó [cùng họ nghiệm Kasner](https://arxiv.org/pdf/2205.07768) với Cách 2.

Điều cần nhớ là tọa độ đổi vai, chứ người rơi vào vẫn thấy quanh mình ba chiều không gian và một chiều thời gian.

### Chiều ngược lại: không gian mọc thêm một chiều

Đọc thật sát chữ của bạn, “một chiều biến thành không gian” cũng có nghĩa. Ở mục 3, chiều sâu của không gian anti-de Sitter không có sẵn mà nổi lên từ mức bảo vệ của mã. Ngoài ra, nhiều hướng nghiên cứu gợi ý rằng ở cỡ Planck, số chiều hiệu dụng tụt từ 4 xuống khoảng 2. [Carlip](https://ar5iv.arxiv.org/html/1705.05417) gom các gợi ý đó lại và nói không cái nào đứng riêng đủ thuyết phục.

### Ta có đang ở trong một lỗ đen không

**Chưa có bằng chứng thuyết phục.** Tin năm 2025 dựa trên 263 thiên hà, trong đó khoảng hai phần ba quay cùng chiều. Các mẫu lớn hơn nhiều không thấy gì lạ, và cách chọn mẫu bị nghi ngờ ([Scientific American](https://www.scientificamerican.com/article/do-we-live-inside-a-black-hole/)).

### Sâu xa hơn nữa là gì

Cả ba cách đều dừng ở một thứ không được giải thích: một vũ trụ mẹ, một không thời gian nhiều chiều hơn, hoặc bộ luật lượng tử. Mục 5 nói tiếp từ đây.

### Đọc tiếp

- [Pourhasan, Afshordi và Mann](https://arxiv.org/pdf/1309.1487): đọc phần mở đầu và mục 5, nơi tác giả tự chỉ ra chỗ yếu.
- [Tegmark, vì sao ba chiều không gian và một chiều thời gian](https://ar5iv.arxiv.org/html/gr-qc/9702052): ngắn, ít công thức.

## 5. Tầng sâu nhất, và khởi đầu của tất cả

**Chưa biết.** Có thể câu hỏi này cũng không có đáp án kiểu “thứ X”. Điều làm được là liệt kê các cách mà chuỗi “vì sao” có thể kết thúc, rồi xem mỗi cách phải trả giá gì.

### Đi từ mặt xuống đáy

1. **Vật chất, nguyên tử:** đo được.
2. **Trường lượng tử và không thời gian cong:** đo được, trừ chỗ ghép hai thứ lại.
3. **Thứ mà từ đó không gian và thời gian nổi lên:** rối lượng tử, dây, mạng lưới. Suy đoán.
4. **Luật, hay cấu trúc toán học:** chưa biết nó có phải một “thứ” tồn tại riêng hay không.

### Năm cách kết thúc chuỗi “vì sao”

| Cách | Trong phần mềm | Trong vật lý | Giá phải trả |
| --- | --- | --- | --- |
| Kéo dài vô hạn | Đệ quy không có điểm dừng | Vũ trụ nảy mãi | Các định lý ở mục 2 bài trước khiến quá khứ giãn nở khó kéo dài vô hạn |
| Khép vòng | Trình biên dịch tự dịch chính nó | [Gott và Li](https://arxiv.org/pdf/astro-ph/9712344): vũ trụ là mẹ của chính nó | Cần vòng thời gian kín, và nó có bền hay không còn tranh cãi |
| Sự thật trần trụi | Giá trị ghi cứng trong mã | [Carroll](https://arxiv.org/pdf/1802.02231): vũ trụ có thể cứ thế mà có | Dừng hỏi, chứ không trả lời |
| Tất yếu | Chỉ một chương trình qua được bước biên dịch | Chỉ một bộ luật nhất quán | Chưa ai có. Checksum ở mục 3 thu hẹp nhiều nhưng không còn đúng một |
| Có thứ ở ngoài | Tiến trình cha | Người tạo, vũ trụ mẹ, máy chủ | Thứ đó lại từ đâu ra |

### “Hư không” của vật lý không trống

Vilenkin, người đưa ra thuyết vũ trụ sinh từ hư không, định nghĩa hư không là trạng thái [không có không gian và thời gian cổ điển](https://www.arxiv.org/pdf/gr-qc/9507018v3). Nhưng ông nói thêm rằng các định luật vẫn phải có ở đó, và chúng “chắc chắn không phải là không có gì” ([phỏng vấn của Đại học Tufts](https://now.tufts.edu/2012/05/29/beginning-was-beginning)).

Ông còn cần thêm một điều kiện biên, và coi nó như một định luật riêng. Phe phản bác thì có [Brown và Dahlen](https://arxiv.org/pdf/1111.0301): với định nghĩa của họ, hư không không thể sinh ra vũ trụ kiểu de Sitter.

### Các nhà vật lý đang nghĩ gì

Một [khảo sát 1.675 người](https://arxiv.org/pdf/2605.11058) năm 2025, gồm độc giả Physics Magazine và hội viên Hội Vật lý Mỹ, cho kết quả sau. Người trả lời tự chọn tham gia, nên đây chỉ là một bức ảnh chụp nhanh, không phải bằng chứng.

- **Big Bang nghĩa là gì:** 68% nói đó là trạng thái nóng đặc, không khẳng định gì về khởi đầu tuyệt đối. 24% nói có khởi đầu tuyệt đối.
- **Vì sao hằng số có giá trị như vậy:** 26% chọn sự thật trần trụi, 20% đa vũ trụ, 16% một nguyên lý nào đó, 9% người thiết kế, 6% chọn lọc kiểu Darwin.

### Đọc tiếp

- [Carroll, vì sao có gì đó thay vì không có gì](https://arxiv.org/pdf/1802.02231): ít công thức, lập luận rõ, có lập trường.
- [Vilenkin trả lời phỏng vấn](https://now.tufts.edu/2012/05/29/beginning-was-beginning): ngắn, từ chính tác giả.

## 6. Trái Đất và con người: bug, biến số hay sắp đặt

Bằng chứng nghiêng về tự sinh: hợp luật, nhưng không ghi trong luật. Dù vậy, mỗi cách gọi của bạn đều đúng ở một tầng nào đó.

| Cách gọi | Nghĩa chặt | Đúng tới đâu |
| --- | --- | --- |
| Bug | Trái với luật | Sai ở tầng vật lý, chưa thấy phản ứng nào trong cơ thể phạm luật. Đúng ở tầng DNA |
| Biến số | Yếu tố khó lường làm đổi kết quả | Đúng với Trái Đất. Ở cỡ vũ trụ thì ảnh hưởng gần như bằng 0 |
| Sắp đặt kiểu tất định | Đã nằm sẵn trong trạng thái đầu | Chỉ đúng nếu không có ngẫu nhiên thật |
| Sắp đặt có chủ đích | Luật được chọn để có ta | Chưa loại được, chưa có bằng chứng |
| Tự sinh | Luật cho phép, không nhắm tới | Hợp với dữ liệu nhất |

### Con người là sản phẩm của lỗi sao chép

**Đo được:** mỗi đứa trẻ mang khoảng 70 lỗi sao chép mới (mục 3). Mọi sinh vật ngày nay có chung một tổ tiên sống cách đây khoảng [4,2 tỷ năm](https://pmc.ncbi.nlm.nih.gov/articles/PMC11383801/), khi đó đã có khoảng 2.600 protein.

**Suy luận:** nếu DNA được sao chép hoàn hảo, sẽ không có khác biệt nào để chọn lọc, và sự sống dừng ở tế bào đầu tiên. Con người là chuỗi dài những bug tình cờ chạy tốt hơn bản cũ nên được giữ lại. Ở tầng này, sửa lỗi quá tốt lại là điều xấu.

### Tự sinh có thật không: một thí nghiệm trên máy

Nhóm [Agüera y Arcas ở Google, 2024](https://arxiv.org/pdf/2406.19108) thả 131.072 chương trình ngẫu nhiên, mỗi cái dài 64 byte, cho ghép cặp và sửa lẫn nhau. Không ai đặt mục tiêu.

- **Đo được trên máy:** khoảng 40% số lần chạy xuất hiện chương trình tự nhân bản trong 16.000 vòng. Tắt hẳn đột biến ngẫu nhiên thì tỉ lệ vẫn gần như vậy.
- **Phản ví dụ của chính họ:** với một bộ luật khác, tên SUBLEQ, chạy hàng tỷ lệnh mà không có gì xảy ra.

Vậy thứ biết tự nhân bản có thể tự hiện ra từ luật đơn giản, nhưng không phải bộ luật nào cũng cho phép. Thí nghiệm này không chứng minh Trái Đất đã diễn ra như thế.

### Lập luận mạnh nhất cho “sắp đặt”

- **Hằng số khá khít.** Lượng carbon và oxy trong sao vẫn ổn nếu α hoặc khối lượng quark nhẹ đổi khoảng 2% ([Epelbaum và cộng sự](https://ar5iv.labs.arxiv.org/html/1212.4181)). Đổi nhiều hơn thì không còn gì bảo đảm.
- **Trạng thái đầu rất đặc biệt**, như con số của Penrose ở mục 1.

### Lập luận mạnh nhất chống lại

- **Dải cho phép rộng hơn người ta hay kể.** [Fred Adams](https://ar5iv.arxiv.org/html/1902.03928) tính rằng sao vẫn hoạt động khi lực hạt nhân mạnh đổi khá nhiều. Hằng số vũ trụ có thể lớn hơn cả triệu lần mà chưa thành thảm họa, nếu gợn mật độ cũng đổi theo.
- **Ta chỉ có thể ở nơi sống được.** Nhưng [Luke Barnes](https://ar5iv.arxiv.org/html/1112.4647) nhắc rằng hiệu ứng chọn lọc này tự nó không giải thích vì sao có nơi sống được.
- **Suy luận:** muốn nói “khó xảy ra” phải biết hằng số được bốc từ phân bố nào. Ta chỉ có một mẫu, nên không biết.

### Trái Đất có hiếm không

**Chưa biết.** Tới ngày 17/12/2026 đã có [6.488 hành tinh](https://exoplanetarchive.ipac.caltech.edu/) ngoài hệ Mặt Trời được xác nhận, chưa nơi nào được xác nhận có sự sống. [David Kipping](https://arxiv.org/abs/2005.09008) tính từ lịch sử Trái Đất: sự sống dễ khởi đầu nhanh hơn là chậm, tỉ lệ ít nhất 2,8 ăn 1. Còn trí tuệ thì hơi nghiêng về hiếm, 3 ăn 2. Tất cả dựa trên đúng một hành tinh.

### Nếu là phần mềm

- **Người chạy cho chạy mọi vũ trụ:** theo Schmidhuber, họ không cần nhận ra có sự sống trong đó. Ta là sản phẩm phụ mà không ai để ý.
- **Người chạy muốn xem tổ tiên mình:** đây là kiểu của Bostrom ở bài trước, khi đó ta là mục đích.

Nhìn từ bên trong, hai trường hợp này giống hệt nhau. Có người từng đề xuất rằng người tạo ra vũ trụ có thể [để lại lời nhắn trong bức xạ nền](https://arxiv.org/pdf/physics/0510102v2). [Michael Hippke](https://arxiv.org/abs/2011.14435v1) đã đọc thử khoảng 1.000 bit và không thấy gì có nghĩa.

### Đọc tiếp

- [Computational Life](https://arxiv.org/pdf/2406.19108): bạn quen lập trình thì có thể tự dựng lại thí nghiệm này.
- [Adams, mức độ tinh chỉnh của vũ trụ](https://ar5iv.arxiv.org/html/1902.03928): dài, nhưng cho biết từng hằng số được phép đổi bao nhiêu.

## 7. Lượng tử, 0 và 1, hai mặt của sự việc

Đúng một phần. Hai đáp án 0 và 1 là trường hợp đơn giản nhất, và xác suất chỉ là lớp ngoài. Bên dưới là biên độ (amplitude), một con số có dấu và có hướng, nên hai khả năng có thể xóa nhau.

### Đồng xu và qubit

Tung đồng xu một lần và cho qubit qua phép H một lần đều ra 50:50. Làm lần thứ hai thì khác hẳn.

*Diagram: Hai lần đồng xu vẫn 50:50, qubit thì chắc chắn (Đồng xu và qubit: làm lần thứ hai mới thấy khác nhau)*

Đồng xu: tung hai lần · bắt đầu · sau lần 1 · sau lần 2 · 0 · 0 · 1 · 0 · 1 · 50% · 50% · Xác suất chỉ cộng vào: ¼ + ¼ = ½ ở cả hai đầu\
Qubit: làm phép H hai lần · bắt đầu · sau lần 1 · sau lần 2 · 0 · 0 · 1 · 0 · 1 · 100% · 0% · mang dấu trừ · Tới 0: ½ + ½ = 1, bình phương ra 100% · Tới 1: ½ - ½ = 0, hai đường xóa nhau

Bạn tự chạy được bằng vài dòng Python:

```python
import numpy as np

coin = np.array([[.5, .5], [.5, .5]])          # tung đồng xu
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)   # phép H trên qubit
zero = np.array([1, 0])                        # bắt đầu ở 0

print(coin @ zero, coin @ coin @ zero)         # đồng xu: 50:50, rồi vẫn 50:50
print(((H @ zero)**2).round(3), ((H @ H @ zero)**2).round(3))  # qubit: 50:50, rồi 100:0
```

Xác suất không bao giờ âm nên không thể trừ nhau. Biên độ thì có thể, và đó là chỗ lượng tử khác với trò may rủi thông thường.

### Bốn chỗ cần chỉnh trong câu “0 và 1, hai mặt”

1. **Tỉ lệ tùy ý.** Xác suất ra 0 là cos²(θ/2), với θ là góc của trạng thái. Góc 36,9° cho 90:10.
2. **Không chỉ hai đáp án.** Có hệ ba mức, nhiều mức, và vị trí của một hạt thì có vô số đáp án.
3. **Mặt không có sẵn trước khi đo. Đo được:** thí nghiệm Bell với hai electron cách nhau 1,3 km cho S = [2,42 ± 0,20](https://arxiv.org/abs/1508.05949), vượt mức 2 mà mọi kiểu đáp án ghi sẵn tại chỗ có thể đạt.
4. **Chồng chập không phải là “vừa 0 vừa 1”.** Đó là một trạng thái riêng. Hỏi nó bằng một phép đo theo hướng khác, nó trả lời chắc chắn 100%.

### Điều bất ngờ: hai mức là trường hợp ít lạ nhất

**Suy luận, có định lý.** [Gleason](https://en.wikipedia.org/wiki/Gleason%27s_theorem) và [Kochen cùng Specker](https://plato.stanford.edu/ENTRiES/kochen-specker/) chứng minh rằng từ ba mức trở lên, không thể gán sẵn 0 hoặc 1 cho mọi câu hỏi có hoặc không về một hệ, nếu đáp án không được phụ thuộc cách hỏi. Riêng hệ hai mức là ngoại lệ, vẫn dựng được mô hình đáp án ghi sẵn.

Vậy nếu chỉ nhìn một cặp 0 và 1, bạn đang nhìn đúng chỗ mà phần lạ nhất của lượng tử còn ẩn. Nó lộ ra khi có ba mức, hoặc khi có hai qubit.

### Chỗ ý của bạn đúng

- **0 và 1 đủ làm bảng chữ cái. Suy luận:** mọi hệ có hữu hạn mức đều mã hóa được bằng một số qubit.
- **“Hai mặt” rất hợp với tính bổ sung** (complementarity). Vị trí và động lượng là hai mặt thật: biết rõ mặt này thì mặt kia nhòe đi. Nhưng đó là hai câu hỏi khác nhau, không phải hai đáp án của một câu.

### Đã kiểm tra tới đâu

- **Vật lớn vẫn giao thoa. Đo được:** hạt natri hơn 7.000 nguyên tử ở hai chỗ cách nhau 133 nanomet ([Nature, tháng 1/2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12823444/)).
- **Ngẫu nhiên dùng được trong thực tế. Đo được:** một trạm phát số ngẫu nhiên dựa trên rối lượng tử chạy thành công [7.434 trên 7.454 lần](https://ideas.repec.org/a/nat/nature/v642y2025i8069d10.1038_s41586-025-09054-3.html) trong 40 ngày.

### Điều chưa biết

- **Biên độ là gì.** Trong khảo sát hơn 1.100 người của Nature năm 2025, 36% coi hàm sóng là thứ có thật, 47% coi là công cụ. Chỉ 24% tin cách hiểu mình chọn là đúng ([Scientific American](https://scientificamerican.com/article/physicists-divided-on-what-quantum-mechanics-says-about-reality)).
- **Có bắt buộc dùng số phức không.** Một nghiên cứu năm 2021 nói có. Năm 2025, vài nhóm viết lại được lý thuyết chỉ bằng số thực, dù cồng kềnh hơn ([Quanta](https://www.quantamagazine.org/physicists-take-the-imaginary-numbers-out-of-quantum-mechanics-20251107/)). Phép cộng và xóa nhau thì vẫn còn nguyên.

### Nếu là phần mềm

Nhiều người so phép đo với tính lười (lazy evaluation): chỉ tính khi có ai hỏi. **Suy luận của mình:** nếu vậy, thí nghiệm Bell buộc hai chỗ cách xa nhau phải dùng chung một biến, trừ khi cả lựa chọn của người đo cũng đã định sẵn. Cái máy đó không thể lưu riêng từng hạt rồi chỉ hỏi hàng xóm.

### Đọc tiếp

- [Bài giảng thông tin lượng tử của Scott Aaronson](https://scottaaronson.blog/?p=3943): đã giới thiệu ở bài trước, vẫn là chỗ bắt đầu tốt nhất cho mục này.
- [Định lý Kochen-Specker, bách khoa triết học Stanford](https://plato.stanford.edu/ENTRiES/kochen-specker/): bảng 18 vectơ trong đó kiểm tra được bằng tay.

## 8. Trước khi có vũ trụ

Bạn có thể đúng, nhưng chưa ai chứng minh được. Câu trả lời tùy vào việc chữ “vật lý” chỉ cái gì.

### Ba tầng của chữ “vật lý”

| Tầng | Ví dụ | Có sinh ra cùng vũ trụ không |
| --- | --- | --- |
| Đồ vật | Hạt, ánh sáng, không gian ta thấy | Có, trong hầu hết các thuyết |
| Luật hiệu dụng | Độ mạnh của lực, khối lượng hạt | Có thể. Chúng đã từng khác ngay trong vũ trụ ta |
| Luật gốc | Nguyên lý lượng tử, đối xứng | Chưa biết, tranh cãi nằm ở đây |

### Quy tắc từng rất khác, ngay trong vũ trụ ta

**Suy luận, khá vững.** Ở nhiệt độ trên khoảng [159,5 GeV](https://ar5iv.labs.arxiv.org/html/1508.07161), lực điện từ và lực yếu chưa tách thành hai lực như ta thấy, và electron chưa có khối lượng. Mình đổi ra khoảng 1,9 × 10¹⁵ K, ứng với cỡ 10⁻¹¹ giây sau Big Bang.

Luật gốc không đổi, chỉ dạng ta thấy là đổi, và sự chuyển này diễn ra êm. Giống như cùng một mã nguồn chạy với cấu hình khác.

### Hai phe về luật

- **Luật cai trị:** luật tồn tại riêng và buộc mọi thứ tuân theo. Khi đó có thể nói tới luật mà không cần vũ trụ. Thuyết của Vilenkin cần điều này.
- **Luật là bản tóm tắt:** theo Hume và Lewis, luật chỉ là cách mô tả gọn nhất những gì xảy ra. Không có vũ trụ thì không có gì để tóm tắt, nên câu của bạn đúng hoàn toàn. Carroll theo phe này.

Đây là câu hỏi triết học, chưa có thí nghiệm nào phân xử được ([bách khoa Stanford về định luật tự nhiên](https://plato.stanford.edu/archives/fall2012/entries/laws-of-nature/)).

### Bảy kịch bản cho “trước đó”

| Kịch bản | Có “trước” không | Luật khi đó |
| --- | --- | --- |
| Thời gian sinh ra cùng vũ trụ | Không | Câu hỏi không đặt ra được |
| Không có biên (Hartle và Hawking) | Không, như phía nam của cực Nam | Vẫn cần luật lượng tử |
| Sinh từ hư không (Vilenkin) | Không, theo nghĩa thời gian | Luật lượng tử và điều kiện biên phải có sẵn |
| Cú nảy lớn | Có | Cùng bộ luật |
| Vũ trụ sinh từ lỗ đen (Smolin) | Có | Cùng dạng luật, hằng số lệch một chút |
| Đa vũ trụ của lý thuyết dây | Có | Luật gốc chung, luật hiệu dụng khác. Số khả năng được ước tính [từ 0 tới 10²⁷²⁰⁰⁰](https://arxiv.org/pdf/1601.02462) |
| Luật chưa sắc nét (Davies) | Tùy cách hiểu | Luật có độ chính xác hữu hạn, càng về sớm ảnh hưởng càng lớn |

Câu “trước đó có quy tắc rất khác” của bạn gần nhất với ba dòng cuối. Cả ba đều là **suy đoán**.

### Ý tưởng về “trước đó” vẫn kiểm tra được

Smolin cho rằng mỗi lỗ đen sinh ra một vũ trụ với hằng số hơi khác. Thuyết này dự đoán sao neutron không thể quá nặng: [1,6 lần Mặt Trời](https://arxiv.org/pdf/hep-th/0612185) trong bài năm 2006, sau nới lên [khoảng 2 lần](https://physicstoday.aip.org/features/time-laws-and-the-future-of-cosmology).

Sao PSR J0952-0607 nay được đo ở [2,35 ± 0,11 lần](https://arxiv.org/abs/2512.05099v1), vượt mức 2 khoảng 3 sigma. Cách đo này dựa vào mô hình ánh sáng của ngôi sao đi kèm, nên chưa phải lời cuối. Nhưng dự đoán đang gặp rắc rối, và đó là cách một ý tưởng về “trước vũ trụ” có thể bị bác.

### Luật đã giống hôm nay từ bao giờ

**Đo được.** Từ lúc vũ trụ vài phút tuổi, hấp dẫn đã mạnh như bây giờ trong khoảng 6% (mục 2). Nếu từng có quy tắc rất khác, nó phải nằm ở trước đó.

### Nếu là phần mềm

“Trước” khi ấy là trước lúc chạy. Mã đã có, còn thời gian bên trong chương trình thì chưa. Bức tranh này giống thuyết của Vilenkin một cách bất ngờ: có luật mà chưa có thời gian. Luật của máy chủ có thể khác hẳn luật bên trong, và từ bên trong ta không suy ra được.

### Đọc tiếp

- [Smolin, thời gian, định luật và tương lai của vũ trụ học](https://physicstoday.aip.org/features/time-laws-and-the-future-of-cosmology): lập luận rằng luật cũng tiến hóa.
- [Vilenkin, bài giảng năm 1995](https://www.arxiv.org/pdf/gr-qc/9507018v3): khó hơn, nhưng là lời của chính tác giả.

## 9. Coi là phần mềm hay không: từng câu trả lời đổi ra sao

Góc nhìn phần mềm đổi cách hỏi nhiều hơn đổi đáp án. Nó gần như không đổi con số nào ta đo được.

| Câu hỏi | Không coi là phần mềm | Coi là phần mềm |
| --- | --- | --- |
| 1. Giống chương trình | Luật mô tả diễn biến, có lẽ tính được | Luật là mã, vũ trụ là một lần chạy |
| 2. Bug | Sai lệch nghĩa là mô tả của ta sai | Sai lệch có thể là lỗi thật, vì có đặc tả để so |
| 3. Sửa chữa | Trạng thái sai không xuất hiện được | Có thể có mã sửa lỗi, hoặc bản vá từ ngoài |
| 4. Không gian 4 chiều | Số chiều là thuộc tính của thế giới | Số chiều chỉ là cách đánh chỉ số dữ liệu, bỏ một chiều là chuyện dễ |
| 5. Khởi đầu | Chưa biết | Là lúc tiến trình được gọi. Câu hỏi chuyển sang máy chủ |
| 6. Con người | Kết quả tự sinh | Tự sinh, hoặc là mục đích của lần chạy |
| 7. Lượng tử | Ngẫu nhiên thật, hoặc nhiều nhánh | Cần nguồn ngẫu nhiên bên ngoài, hoặc chạy hết các nhánh |
| 8. Trước vũ trụ | Tùy luật có tồn tại riêng hay không | Mã có trước lần chạy, máy chủ có luật riêng |

### Câu nào đổi nhiều nhất

- **Đổi nhiều nhất là câu về bug.** Chỉ khi có người viết thì mới có đặc tả, và chỉ khi có đặc tả thì chữ “bug” mới có nghĩa chặt.
- **Đổi ít nhất là câu về khởi đầu.** Nó chỉ dời sang một tầng khác, y như ngôi sao 4 chiều.

### Khi nào góc nhìn này có ích, khi nào có hại

- **Có ích** khi nó sinh ra câu hỏi đo được: vũ trụ chứa bao nhiêu bit, luật có tính được không, không gian chịu mất mát tới đâu.
- **Có hại** khi nó lén đưa vào ba thứ mà dữ liệu không nói: một người viết, một mục đích và một cái máy ở ngoài.

### Hai lập luận mới bạn có thể gặp trên báo

- **“Hấp dẫn là bằng chứng của mô phỏng”** (Vopson, 2025). Sabine Hossenfelder chê là sai về toán và về khái niệm, Vopson [đã trả lời](https://researchportal.port.ac.uk/en/publications/response-to-sabine-hossenfelders-commentary-on-vopsons-paper-is-g/). Mình mới đọc trang tóm tắt cuộc tranh luận, nên không dùng nó làm bằng chứng.
- **“Vũ trụ không thể là mô phỏng vì tốn quá nhiều năng lượng”** (Vazza, ở bài trước). [Edge và Brown, tháng 4/2026](https://www.frontiersin.org/journals/physics/articles/10.3389/fphy.2026.1808725/full) đáp rằng Bostrom chỉ cần mô phỏng trải nghiệm, không cần mô phỏng cả hành tinh. Họ không bác các con số của Vazza, chỉ nói chúng nhắm vào một phiên bản mạnh hơn.

## 10. Phép đo nào sẽ phân định

| Phép đo | Quyết định điều gì | Tình hình |
| --- | --- | --- |
| Hằng số α trôi hoặc nhảy đột ngột | Dấu của bản vá, hoặc một chiều thừa còn đang co | Chưa thấy, tới cỡ 10⁻¹⁹ mỗi năm |
| Hấp dẫn ở khoảng cách dưới 50 micromet | Có chiều không gian thừa cỡ đó không | Vẫn theo 1/r² tới 52 micromet |
| Sóng hấp dẫn yếu đi bất thường trên đường dài | Có chiều không gian lớn thứ tư không | Chưa thấy |
| Độ nghiêng của phổ gợn mật độ | Cứu hay loại mô hình sao 4 chiều | Dạng đơn giản đã bị loại |
| Hơn 400 qubit đã sửa lỗi, rối với nhau | Vũ trụ có giới hạn sức tính không | Chưa làm được |
| Giao thoa ba đường | Quy tắc xác suất lượng tử có đúng không | Đúng tới khoảng 1% |
| Khối lượng sao neutron nặng nhất | Thuyết vũ trụ sinh từ lỗ đen của Smolin | 2,35 ± 0,11 lần Mặt Trời, bất lợi cho thuyết |
| Sự sống ở một hành tinh khác | Sự sống tự sinh dễ hay hiếm | Chưa thấy |

## 11. Mình nghiêng về đâu

Phần này là **suy đoán của mình**, để bạn có chỗ mà phản biện.

- **Luật tính được thì mình tin khá nhiều. Có người chạy thì mình không thấy lý do để tin**, dù cũng không loại được.
- **Bug thật nằm ở hai nơi:** trong bản mô tả của ta, và trong DNA. Không phải trong luật.
- **Trong ba cách hiểu về 4 chiều, mình muốn theo dõi hướng thời gian nổi lên từ thứ chưa phải là thời gian.** Nó xuất hiện ở nhiều lý thuyết khác nhau, dù chưa nơi nào chứng minh được.
- **Tầng sâu nhất:** trong chat mình nghiêng về quy luật. Đọc thêm xong mình vẫn nghiêng về đó, nhưng yếu hơn, vì nếu luật chỉ là bản tóm tắt thì nó không thể là nền móng.

Ba thứ dễ làm mình đổi ý: một hằng số nhảy đột ngột mà nhiều phòng thí nghiệm cùng thấy, máy tính lượng tử sai có hệ thống ở vài trăm qubit, hoặc một chiều thừa đo được.

## 12. Điểm cần sửa trong hai câu trả lời ngắn ở chat

1. **“Ngôi sao 4 chiều, chưa được chứng minh”:** nói vậy là quá nhẹ. Dạng đơn giản nhất đã bị dữ liệu loại ở mức trên 5 sigma, theo lời chính các tác giả.
2. **“Ban đầu có 4 chiều không gian, rồi một chiều thành thời gian”:** câu này nghe như một sự kiện. Trong nguồn mình dẫn, đó là cách tính. Phiên bản coi nó là hiện tượng thật nằm ở hấp dẫn lượng tử vòng.
3. **“Có hai giả thuyết gần ý bạn”:** thiếu cách thứ ba, ba chiều giãn và một chiều co mất. Đây lại là cách khớp nhất với chữ của bạn.
4. **“Chưa ai thấy vũ trụ phạm luật”:** đúng, nhưng gần như đúng theo định nghĩa. Cần nói thêm là vẫn có sai lệch đang treo, lớn nhất là 7,1 sigma ở tốc độ giãn nở.
5. **“Không gian tự giữ thông tin giống mã sửa lỗi”:** cần thêm rằng mã đó chống mất dữ liệu, không sửa luật sai.
6. **“Quy luật có trước cả không gian và thời gian”:** chữ “trước” không dùng được khi chưa có thời gian. Nói đúng hơn là không phụ thuộc vào không gian và thời gian.

Ý “sinh từ hư không vẫn cần luật lượng tử” thì đúng. Trong chat mình dẫn một bài phê bình, còn ở đây là lời của chính Vilenkin.

**Bổ sung cho bài trước:** vòng lặp minh họa ở mục 5 dùng một nhịp chung cho dễ hiểu, thực tế không có nhịp chung. Phần về Vazza nay có thêm bài phản biện tháng 4/2026.

## 13. Lộ trình đọc

1. **Bắt đầu:** [Quanta về mã sửa lỗi và không gian](https://www.quantamagazine.org/how-space-and-time-could-be-a-quantum-error-correcting-code-20190103/), [Barrow về vũ trụ mô phỏng](https://www.faculty.umb.edu/gary_zabel/Courses/Parallel%20Universes/Texts/barrowsim.pdf) và [phỏng vấn Vilenkin](https://now.tufts.edu/2012/05/29/beginning-was-beginning). Gần như không cần công thức.
2. **Nâng cao:** [Kochen-Specker](https://plato.stanford.edu/ENTRiES/kochen-specker/), [Tegmark về số chiều](https://ar5iv.arxiv.org/html/gr-qc/9702052) và [Computational Life](https://arxiv.org/pdf/2406.19108). Cần chút đại số tuyến tính và lập trình.
3. **Chuyên sâu:** [Almheiri, Dong và Harlow](https://ar5iv.arxiv.org/html/1411.7041), [Mielczarek](https://arxiv.org/pdf/1207.4657) và [Adams](https://ar5iv.arxiv.org/html/1902.03928).

## 14. Giới hạn của bài này

- **Ba bài gốc cũ mình chưa đọc được:** Vilenkin 1982, Chodos và Detweiler 1980, và bài đầu tiên của Smolin. Mình dùng bài giảng và phỏng vấn của Vilenkin, bài của Halpern, và hai bài sau này của Smolin thay thế.
- **Vài bài dài chỉ đọc được phần đầu:** Adams, Barnes, Carlip và bài tổng quan về bức xạ Hawking. Số liệu lấy từ đó đều nằm trong phần đã đọc.
- **Các bài khác mình đọc theo phần cần dùng**, không đọc trọn từng trang.
- **Mức 5,1 sigma của muon** lấy từ Wikipedia, chưa đối chiếu với bài gốc năm 2023.
