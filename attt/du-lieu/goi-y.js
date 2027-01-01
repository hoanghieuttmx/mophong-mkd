// Gợi ý cho từng câu hỏi trong cau-hoi.js cùng thư mục, mỗi dòng: mã câu, dấu cách, gợi ý. Câu tự luận có một gợi ý cho mỗi ý chấm điểm, cách nhau bằng " | ".
// Mã câu và thứ tự ý phải khớp với cau-hoi.js. Gợi ý chỉ nêu kiến thức cần dùng, không nêu đáp án.
const GOI_Y = Object.fromEntries(String.raw`1tn1 Khoá số 6 được gửi trong gói mã hoá bằng khoá số 5, khoá số 7 trong gói mã hoá bằng khoá số 6. Kẻ tấn công có khoá số 5 thì sao?
1tn2 Mã hoá đầu cuối có rất nhiều cặp ở xa nhau. Cách nào giúp mỗi máy chỉ cần giữ một khoá dài hạn?
1tn3 Số cặp trong n máy là n(n − 1)/2.
1tn4 Nghĩ về lượng dữ liệu mà một khoá bảo vệ, và chuyện gì xảy ra nếu khoá đó bị tìm ra.
1tn5 Phân biệt "liên kết" (giữa hai thiết bị cạnh nhau) với "đầu cuối" (giữa hai máy nói chuyện).
1tn6 Tên của kiểu tấn công này nói đúng hành động: chép lại rồi gửi thêm lần nữa.
1tn7 Dấu ‖ là ghép nối. Để ý ngoặc vuông bao những gì.
1tn8 MAC dùng một khoá chung cho cả hai bên. Người thứ ba có biết bên nào đã tạo ra nó không?
2tn1 Ai là người ngồi trước máy trạm và sửa được phần mềm trên đó?
2tn2 Liệt kê các khoá trong Kerberos: K_c, K_tgs, K_v, khoá phiên. Có cặp khoá riêng và khoá công khai nào không?
2tn3 Vé này do ai mở ra đọc? Vé cho ai thì khoá bằng khoá dài hạn của người đó.
2tn4 Máy khách không có K_v. Vậy khoá phiên phải tới trong bản tin mà máy khách mở được, là bản tin mấy?
2tn5 Nhớ lại bảng so sánh: ai tạo, khoá bằng gì, dùng mấy lần.
2tn6 Muốn tính TS_5 + 1 thì phải đọc được TS_5. Phải có những khoá nào mới đọc được?
2tn7 So bản tin 1 của hai hội thoại: P_c có còn được gửi không? K_c được tính ở đâu?
2tn8 Giai đoạn hỏi TGS thực hiện một lần cho mỗi loại dịch vụ. Có mấy loại dịch vụ?
3tn1 TGS miền A phải viết được một vé mà TGS miền B mở ra được. Hai bên cần có chung thứ gì?
3tn2 Mỗi cặp miền một khoá: N(N − 1)/2.
3tn3 Trường này dài bao nhiêu bit, mỗi nấc là bao nhiêu phút?
3tn4 Nhược điểm "mã hoá hai lần" của v4 được sửa bằng cách đổi chỗ của vé.
3tn5 Nonce là số ngẫu nhiên dùng một lần, gửi đi rồi được trả lại. Người gửi kiểm tra được điều gì?
3tn6 Cần bắt người hỏi chứng tỏ biết mật khẩu trước khi AS trả lời.
3tn7 Máy chủ in phải mang theo quyền của người dùng sang máy chủ khác. V4 không làm được việc này.
3tn8 Nhóm môi trường là chuyện v4 gắn chặt vào bối cảnh lúc ra đời (DES, IP, thứ tự byte, thời hạn). Nhóm kỹ thuật liên quan tới cách dùng mật mã.
4tn1 Khoá công khai không cần giữ kín. Vậy vấn đề nằm ở chỗ biết nó là của ai.
4tn2 Việc chỉ một mình Bob làm được thì phải dùng khoá chỉ Bob có. Và mã hoá khoá công khai rất chậm nên không ký cả thông điệp.
4tn3 Chữ ký tạo bằng một khoá trong cặp thì kiểm tra bằng khoá còn lại của chính cặp đó.
4tn4 Ai là người bảo đảm "khoá này đúng là của trang web này"?
4tn5 Tính 2^3 và 2^4 chia 11 lấy dư, đó là hai giá trị gửi đi. Rồi lấy giá trị của bên kia mũ số bí mật của mình.
4tn6 Trong Diffie-Hellman cơ bản có chữ ký hay chứng chỉ nào không?
4tn7 Bob ký thì M có bị che đi không, hay vẫn gửi ở dạng rõ kèm S?
4tn8 So sánh tốc độ của hai loại mã hoá.
5tn1 X.509 là một phần của dịch vụ thư mục của ITU-T.
5tn2 Quy ước: người cấp viết ngoài, chủ chứng chỉ viết trong ngoặc.
5tn3 B tin sẵn CA nào? Chuỗi bắt đầu từ đó, đi ngược lên tổ tiên chung rồi xuống CA của A.
5tn4 V1 có bảy trường cơ bản, v2 thêm hai mã phân biệt. V3 thêm một cơ chế linh hoạt.
5tn5 Cần thông tin ngắn nhất đủ để chỉ ra đúng một chứng chỉ của CA đó, và thời điểm.
5tn6 Critical nghĩa là quan trọng tới mức không được bỏ qua.
5tn7 Cần một trường nói chủ chứng chỉ có phải là CA không.
5tn8 Nếu có người sửa nội dung chứng chỉ thì điều gì không còn khớp?
6tn1 TLS cần một tầng dưới gửi dữ liệu đủ và đúng thứ tự, và phục vụ các giao thức web ở trên.
6tn2 Cách nằm ở tầng càng thấp thì càng nhiều ứng dụng được bảo vệ mà không hay biết.
6tn3 Trình duyệt mở nhiều đường truyền tới cùng một máy chủ mà chỉ muốn bắt tay một lần.
6tn4 Thứ thoả thuận một lần dùng lâu thì thuộc về phiên. Thứ phải mới ở mỗi đường truyền thì thuộc về kết nối.
6tn5 Chữ "write" hiểu theo bên gửi. Ở đây ai gửi?
6tn6 Ba giao thức con của TLS nằm trên Record Protocol. Vậy cái nào nằm dưới?
6tn7 Thụ động là không đụng vào dữ liệu.
6tn8 Change Cipher Spec chép từ trạng thái nào sang trạng thái nào?
7tn1 Mẹo nhớ: cắt, nén, niêm phong, khoá, dán nhãn.
7tn2 Mỗi bên tự đếm số bản ghi. Khi một bản ghi tới sai vị trí thì số đếm thế nào?
7tn3 Đây là bản tin nhỏ nhất trong TLS.
7tn4 Fatal là lỗi nặng. Có nên tin tiếp bí mật của phiên này không?
7tn5 Ba trong bốn mã báo giao thức hỏng hoặc dữ liệu bị sửa. Mã còn lại chỉ là lời chào kết thúc.
7tn6 Bên nhận cần biết gì trước khi giải mã?
7tn7 Hai hàm băm trong tài liệu: một cho 16 byte, một cho 20 byte.
7tn8 Thuật toán nén tìm những chỗ lặp lại trong dữ liệu. Bản mã có chỗ lặp không?
8tn1 Ai chủ động mở kết nối, máy khách hay máy chủ?
8tn2 Cách nào hoàn toàn không xác thực?
8tn3 Tham số vừa tạo xong thì không thể nằm sẵn trong chứng chỉ. Cần một bản tin riêng để đưa khoá.
8tn4 Máy khách tạo ra một bí mật và chỉ muốn máy chủ đọc được. Phải khoá bằng khoá nào?
8tn5 Chứng chỉ ai cũng chép được. Phải làm gì để chứng tỏ mình là chủ?
8tn6 Cả hai bên đều phải hiểu phiên bản được chọn.
8tn7 Mã phiên khác 0 là muốn dùng lại phiên đã có.
8tn8 Mẹo nhớ: MAC, khoá, IV. Trong mỗi loại, bên nào trước?
1ds1 Thuật toán tốt mà khoá bị lộ lúc gửi thì dữ liệu còn an toàn không?
1ds2 Mã hoá liên kết chỉ cần khoá giữa hai thiết bị cạnh nhau. Số cặp nhiều hay ít?
1ds3 Photo một phiếu rút tiền có cần hiểu nội dung không?
2ds1 Vé khoá bằng khoá nào, máy khách có khoá đó không?
2ds2 Phân biệt vé với bộ xác thực: cái nào dùng nhiều lần?
2ds3 Trong hội thoại 2, V có gửi lại gì cho máy khách để chứng minh mình không?
3ds1 "Phụ thuộc hệ mã hoá" là nhược điểm của bản nào, và bản sau sửa ra sao?
3ds2 TGS miền A cấp vé cho TGS miền B theo cách nào, có gì khác vé cho máy in không?
3ds3 Kẻ nghe lén còn bắt được những gói nào mã hoá bằng khoá tính từ mật khẩu?
4ds1 Khoá riêng có bao giờ được gửi cho người khác không?
4ds2 Nhớ lại những gì hai bên thật sự gửi cho nhau trong Diffie-Hellman.
4ds3 Nếu ai kiểm tra cũng có khoá riêng của người ký thì chữ ký còn ý nghĩa không?
5ds1 Ngoài hết hạn, còn cách nào khiến một chứng chỉ mất giá trị?
5ds2 Chứng chỉ quá hạn có cần thêm danh sách để từ chối không?
5ds3 Chứng chỉ xuôi là do người khác cấp cho mình, hay mình cấp cho người khác?
6ds1 TLS bảo vệ phần nào trong ba phần: máy chủ, trình duyệt, đường truyền?
6ds2 Nhớ lại tên các khoá trong trạng thái kết nối: client write key, server write key.
6ds3 Số thứ tự đếm bản ghi của cái gì, phiên hay kết nối?
7ds1 Alert có đi qua Record Protocol như các giao thức khác không?
7ds2 Xem lại thứ tự năm bước.
7ds3 Các mã nói về chứng chỉ nằm ở nhóm nào?
8ds1 Phân biệt pre_master_secret với master_secret. Cái nào được gửi đi?
8ds2 Bản tin nào gửi ngay trước finished, và nó có tác dụng gì?
8ds3 "Fixed" nghĩa là cố định. Tham số nằm ở đâu?
1tl1 Cách đơn giản nhất: hai người gặp nhau. | Vẫn giao tận tay nhưng do ai chọn khoá? | Hai bên đã có sẵn khoá từ trước thì dùng nó làm gì? | Có một trung tâm mà cả hai đều có đường mã hoá tới.
1tl2 Dùng n(n − 1)/2 với n = 100. | Mỗi máy chỉ cần nói chuyện an toàn với một nơi. | Khoá để hai máy nói chuyện với nhau lấy từ đâu? | Dồn hết niềm tin vào một nơi thì rủi ro gì?
1tl3 Kẻ tấn công có cần đọc được gói tin không? | Ghi giờ vào gói tin. Muốn so giờ thì hai bên cần gì? | Dùng số ngẫu nhiên một lần. Cần mấy lượt trao đổi? | Nếu kẻ tấn công sửa được giờ hoặc nonce thì sao?
1tl4 Một khoá chung hay một cặp khoá? | Ai có khoá để tạo ra nó? | Người ngoài có kiểm tra được không? | Cái nào tính nhanh hơn, nên dùng lúc nào?
2tl1 Nhìn bản tin 1: có gì để rõ? | Mỗi lần dùng dịch vụ mới thì người dùng phải làm gì? | K_c được tính từ đâu, và dùng để khoá cái gì? | Máy chủ nào được thêm vào, vé nào dùng lại được?
2tl2 Bước 1 và 2 nói chuyện với ai, lấy được gì, bao lâu một lần? | Bước 3 và 4 gửi kèm gì, lấy được gì? | Bước 5 gửi cho ai, bộ xác thực có dùng lại cái cũ không? | Bước 6 do ai gửi, để làm gì?
2tl3 Ở hội thoại 2, V kiểm tra những gì trong vé, thứ nào giả được? | V4 bắt gửi kèm thứ gì cùng vé? | Khoá phiên nằm ở những chỗ nào, được khoá bằng gì? | Còn phát lại nguyên bộ xác thực cũ thì sao?
2tl4 Khoá phiên dùng để hai bên nào nói chuyện? | Bản mà máy khách đọc được thì khoá bằng gì? | Bản trong vé thì ai mở được? | AS có cần gọi cho TGS không, TGS có phải nhớ gì không?
3tl1 Hai máy chủ Kerberos cần có chung gì? | Trong miền A, máy khách hỏi những ai và xin vé cho ai? | Sang miền B thì trình vé cho ai trước? | Bước cuối cùng là gì?
3tl2 Thuật toán mã hoá. | Địa chỉ mạng và thứ tự byte. | Thời hạn vé dài bao nhiêu bit? | Hai việc còn lại: thay mặt người dùng và nhiều miền.
3tl3 Vé ở bước 2 và 4 của v4 nằm ở đâu? | Chế độ mã hoá khối của v4 tên gì? | Một khoá phiên dùng bao nhiêu lần? | Bản tin 2 giúp kẻ tấn công làm gì?
3tl4 Một trường là đề nghị, một trường là kết quả. | Thay cho Lifetime của v4. | Số dùng một lần. | Khoá phụ cho từng lần kết nối.
4tl1 Hai việc Bob làm, theo thứ tự. | Hai việc Alice làm để có hai mã băm. | So sánh thế nào? | Hợp lệ cho biết gì, và không cho biết gì?
4tl2 Có ai kiểm tra người đăng khoá không? | Kẻ giả mạo được lợi gì khi người khác tin khoá giả? | CA đưa gì vào chứng chỉ và ký bằng khoá nào? | Người dùng cần gì để kiểm tra chứng chỉ?
4tl3 Những số nào công khai, số nào bí mật, gửi đi giá trị gì? | Mỗi bên tính khoá chung từ những gì? | Kẻ ở giữa thay giá trị nào, có mấy khoá? | Thiếu xác thực thì thêm gì vào?
4tl4 Trước hết phải có khoá nào của Bob và tin được nó? | Tệp lớn thì mã hoá bằng loại nào? | Khoá vừa dùng để mã hoá tệp gửi sang Bob bằng cách nào? | Điểm mạnh và điểm yếu của mỗi loại.
5tl1 Bốn trường đầu nói về chính chứng chỉ và bên cấp. | Ba trường còn lại nói về thời gian và chủ thể. | V2 thêm hai mã, phòng chuyện gì với tên? | V3 thêm cơ chế gì? Trường cuối cùng của mọi bản là gì?
5tl2 Bắt đầu từ CA của A, lên V rồi xuống CA của B. | A tin sẵn ai? Hai mắt xích đầu cho khoá của những ai? | Hai mắt xích tiếp theo đi xuống qua những CA nào? | Mắt xích cuối cho khoá của ai?
5tl3 Lộ khoá của ai, hoặc CA thay đổi ý kiến gì? | Danh sách do ai ký, có mấy mốc ngày? | Mỗi mục ghi mấy thông tin? | Người dùng tra danh sách bằng thông tin nào trên chứng chỉ?
5tl4 Tên chủ thể có đủ cho email, tên miền không? | Còn ba thứ thiếu nữa: về chính sách, về phạm vi dùng, về nhiều khoá. | Mỗi phần mở rộng gồm ba thành phần nào? | Ba nhóm: về khoá, về tên, về đường dẫn.
6tl1 Giao thức nào nằm ngay trên IP? Ứng dụng có phải sửa không? | Giao thức nào nằm ngay trên TCP? | Nêu ví dụ bảo vệ email. | So điểm được và mất khi đi từ thấp lên cao.
6tl2 Hai lớp là gì, lớp dưới làm những việc nào? | Giao thức nào chạy đầu tiên để thoả thuận? | Hai giao thức có bản tin 1 byte và 2 byte. | Còn giao thức kiểm tra kết nối, và dữ liệu của ứng dụng.
6tl3 Cái nào do Handshake tạo ra? | Cái nào tạm thời, và thuộc về mấy phiên? | Bắt tay tốn kém ở chỗ nào? | Mỗi đường truyền giữ riêng những gì?
6tl4 Ba tham số đầu: để nhận ra phiên, nhận ra bên kia, và làm nhỏ dữ liệu. | Ba tham số còn lại: thuật toán, bí mật, cờ. | Số ngẫu nhiên và bốn khoá. | Hai thứ còn lại: một cho CBC, một để đếm.
7tl1 Hai việc đầu làm trên dữ liệu gốc. | Niêm phong bằng gì, tính trên cái gì? | Mã hoá những phần nào, rồi gắn gì ở đầu? | Đi ngược lại từng bước.
7tl2 Hàm gì, khoá nào, trên bốn thành phần nào? | Thành phần hiển nhiên nhất. | Thành phần không gửi đi mà mỗi bên tự đếm. | Thành phần nằm ở tiêu đề để rõ.
7tl3 Dài mấy byte, mỗi byte là gì? | Mức nặng thì hậu quả ra sao? | Nhớ các mã báo giao thức hỏng hoặc MAC sai. | Nhớ các mã về chứng chỉ và mã đóng kết nối.
7tl4 Bản tin dài bao nhiêu? | Chép trạng thái nào sang trạng thái nào? | Bên gửi đổi trạng thái ghi hay đọc? Bên nhận thì sao? | Nếu một bên đổi khoá sớm hơn bên kia thì sao?
8tl1 Hai bản tin chào và những gì được thống nhất. | Máy chủ gửi tối đa bốn bản tin, cái nào luôn có? | Máy khách gửi tối đa ba bản tin, cái nào luôn có? | Mỗi bên gửi hai bản tin cuối.
8tl2 Bí mật do ai tạo, khoá bằng gì? | "Fixed" là cố định ở đâu? | "Ephemeral" là tạm thời, thêm gì để xác thực? | "Anonymous" thiếu gì?
8tl3 Hai cách để có bí mật ban đầu. | Ba đầu vào của master_secret. | Băm lặp với những chuỗi nào, để làm gì? | Thứ tự: MAC, khoá, IV.
8tl4 Băm những gì, có tên ai? | Nó được gửi ngay sau bản tin nào? | Bản tin chào gửi ở dạng rõ thì kẻ ở giữa sửa được gì? | Kiểm tra đúng thì biết thêm điều gì về bên kia?
1de1 Hai cách giao tận tay. | Hai cách gửi qua mạng. | Đếm số cặp trong mã hoá đầu cuối. | So với cách dùng khoá cũ: lộ một khoá thì sao?
1de2 Hai bản tin với AS. | Hai bản tin với TGS và hai bản tin với V. | Ai biết khoá phiên, dùng để chứng minh điều gì? | Bộ xác thực chứa gì, dùng mấy lần?
1de3 CA làm mấy việc, dùng khoá nào? | Người dùng so hai mã băm, và còn phải xem gì? | Bắt đầu từ X. | Bắt đầu từ Z.
1de4 Ba bước đầu trong năm bước. | Hai bước cuối. | Thành phần mỗi bên tự đếm. | Thành phần nằm ở tiêu đề.
1de5 Bản tin mang chứng chỉ và bản tin kết thúc lượt. | Bản tin mang tham số DH, kèm gì để chống giả? | So sánh thứ được gửi: bí mật đã mã hoá hay giá trị công khai? | Cái nào biết chắc giá trị do ai gửi?
2de1 Hai cách lợi dụng máy trạm. | Một cách lợi dụng đường truyền. | Hội thoại 1: nhìn bản tin đầu tiên, và số lần nhập mật khẩu. | Hội thoại 2: người cầm vé có chắc là chủ không, máy chủ có chứng minh gì không?
2de2 Chỗ đặt vé và chế độ mã hoá khối. | Khoá phiên và mật khẩu. | N(N − 1)/2 với N = 8. | Có cần khoá cho mọi cặp nếu đi vòng được không?
2de3 Giá trị gửi đi là α mũ số bí mật, chia q lấy dư. | Lấy giá trị nhận được mũ số bí mật của mình. | Kẻ ở giữa thay gì, có mấy khoá? | Ký lên cái gì, kiểm tra bằng khoá lấy từ đâu?
2de4 Cái nào dùng lâu? Nêu các thứ thoả thuận một lần. | Cái nào tạm thời? Nêu các thứ mới ở mỗi đường truyền. | Trong lúc bắt tay, tham số mới đã được dùng chưa? | Gửi thì đổi trạng thái nào, nhận thì đổi trạng thái nào?
2de5 Bản tin nào là chữ ký của máy khách? | Bản tin nào chứa mã băm của cả quá trình? | Từ bí mật đầu tới khối khoá qua mấy bước? | Thứ tự cắt sáu phần.
1bc1 AS hỏi một lần mỗi phiên đăng nhập, TGS một lần mỗi loại dịch vụ.
1bc2 Mỗi lần gửi cho TGS và mỗi lần dùng dịch vụ đều cần một bộ xác thực mới. Cộng cả hai.
1bc3 Tách riêng hạn của vé và hạn của bộ xác thực. Gói tin đã cũ bao lâu?
1bc4 N(N − 1)/2 với N là tổng số trường.
1bc5 Bản tin 2 khoá bằng gì? | Thử mật khẩu thế nào khi đã có bản mã trong tay? | Việc thử diễn ra ở đâu? | Hai việc: về mật khẩu và về phiên bản Kerberos.
1bc6 Một máy chủ bị chiếm thì mất gì? | Khi một sinh viên đổi mật khẩu? | Nhìn từ phía sinh viên. | Kerberos để mật khẩu ở đâu, máy chủ cần giữ gì?
1bc7 Điều kiện giữa hai trường. | Xin vé ở TGS nào, cho ai, khoá bằng gì? | TGS bên kia làm gì tiếp? | Bước cuối, và mật khẩu có rời khỏi trường A không?
1bc8 So 3 ngày với hạn tối đa của v4. | Trường nào của v5 thay cho Lifetime? | Chương trình phải thay mặt ai? | Tính năng của v5, và hai trường liên quan.
2bc1 Trình duyệt tin sẵn CA nào? Chuỗi bắt đầu từ đó.
2bc2 master_secret thuộc phiên hay kết nối? Bộ khoá thuộc phiên hay kết nối?
2bc3 MAC tính lại có khớp không? Mã lỗi tương ứng thuộc mức nào?
2bc4 Máy chủ phải hỏi trước, rồi máy khách gửi gì, và chứng minh thế nào?
2bc5 Hùng có xin được chứng chỉ mang tên ngân hàng không? | Hùng chép chứng chỉ thật thì sao? | Bản tin nào cần khoá riêng để ký? | Trình duyệt kiểm tra chữ ký bằng gì?
2bc6 client_hello có được bảo vệ không? | Bản tin nào tóm tắt mọi thứ đã trao đổi? | Hai bên băm có cùng dữ liệu không? | Vì sao Hùng không sửa luôn được bản tin đó?
2bc7 So những gì được gửi trong hai cách. | Khách biết chắc điều gì về giá trị nhận được? | Hùng đứng giữa thì làm được gì? | Cách đang dùng có nhược điểm nào về khoá không?
2bc8 Việc đầu tiên của chủ chứng chỉ. | CA ghi gì vào đâu? | Trình duyệt tra gì? | Khoá riêng trong Ephemeral DH dùng để mã hoá hay để ký?`.split('\n').map(d => { const k = d.indexOf(' '); return [d.slice(0, k), d.slice(k + 1).split(' | ')]; }));
