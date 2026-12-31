// Ngân hàng câu hỏi môn An toàn an ninh mạng. Cấu trúc giống cau-hoi.js ở thư mục ngoài: chỉ thêm câu vào cuối mỗi phần, vì mã câu tính theo thứ tự.
// Cách gõ: K_c và K_(c,tgs) hiện thành chỉ số dưới; tên như client_hello giữ nguyên gạch dưới.

// [phần, câu hỏi, [đáp án ĐÚNG đứng đầu, ba đáp án sai], giải thích, trang mô phỏng (nếu có)]
const TRAC_NGHIEM = [
  [1, 'A và B đã có chung một khoá cũ, dùng nó mã hoá khoá mới rồi gửi qua mạng. Nhược điểm lớn nhất của cách này là gì?', ['Lộ một khoá thì lộ mọi khoá phân phối về sau', 'Phải có bên thứ ba luôn hoạt động', 'Không dùng được cho mã hoá liên kết', 'Khoá mới buộc phải ngắn hơn khoá cũ'], 'Có khoá cũ thì mở được gói chứa khoá mới, cứ thế nối tiếp như dây chuyền. Cách này dùng được cho cả mã hoá liên kết lẫn đầu cuối.'],
  [1, 'Phương án phân phối khoá nào hợp nhất với mã hoá đầu cuối trong một mạng lớn?', ['Bên thứ ba C gửi khoá qua kết nối đã mã hoá tới A và B', 'A tự chọn khoá rồi mang tận tay tới cho B', 'Bên thứ ba mang khoá tận tay tới cho cả A và B', 'Mọi máy dùng chung một khoá cài sẵn'], 'Mỗi máy chỉ cần một khoá dài hạn với C, còn khoá cho từng cặp thì C cấp khi cần. Giao tận tay không làm nổi khi có rất nhiều cặp.'],
  [1, 'Mạng có 200 máy, mỗi cặp máy dùng một khoá riêng. Cần tất cả bao nhiêu khoá?', ['19 900', '200', '39 800', '40 000'], '200 × 199/2 = 19 900. 39 800 là quên chia 2, tính mỗi cặp hai lần.'],
  [1, 'Vì sao nên thay khoá đối xứng thường xuyên?', ['Để hạn chế lượng dữ liệu bị lộ nếu một khoá bị tìm ra', 'Để tăng tốc độ mã hoá của thuật toán', 'Để bản mã ngắn hơn bản rõ', 'Để không cần giữ bí mật khoá nữa'], 'Mỗi khoá chỉ bảo vệ một phần dữ liệu, nên lộ một khoá chỉ mất phần đó.'],
  [1, 'Mã hoá liên kết (link encryption) bảo vệ dữ liệu ở đâu?', ['Trên từng chặng giữa hai thiết bị nối trực tiếp', 'Suốt từ máy gửi tới máy nhận, thiết bị ở giữa không đọc được', 'Chỉ trong ổ cứng của máy nhận', 'Chỉ ở tầng ứng dụng của máy gửi'], 'Mỗi thiết bị trên đường giải mã rồi mã hoá lại cho chặng sau. Đáp án thứ hai là mã hoá đầu cuối.'],
  [1, 'Kẻ tấn công chép một gói tin hợp lệ rồi gửi lại y nguyên vào hôm sau. Đó là kiểu tấn công nào?', ['Phát lại (replay)', 'Từ điển ngoại tuyến', 'Kẻ đứng giữa', 'Phân tích lưu lượng'], 'Không cần giải mã gói tin. Chống bằng nhãn thời gian, nonce hoặc số thứ tự.'],
  [1, 'E(K, [X ‖ Y]) nghĩa là gì?', ['Ghép X với Y rồi mã hoá cả khối bằng K', 'Mã hoá X bằng K, sau đó ghép Y ở dạng rõ', 'Cộng X với Y rồi mã hoá bằng K', 'Mã hoá X bằng khoá K và mã hoá Y bằng khoá X'], 'Dấu ‖ là ghép nối. Mọi thứ trong ngoặc vuông đều nằm trong khối được mã hoá.'],
  [1, 'So với chữ ký số, MAC thiếu điều gì?', ['Không chứng minh được với người thứ ba ai là người tạo', 'Không phát hiện được dữ liệu bị sửa', 'Không dùng được với dữ liệu dài', 'Không tính nhanh bằng'], 'Hai bên cùng giữ một khoá nên bên nào cũng tạo được MAC. MAC vẫn phát hiện được sửa đổi và tính nhanh hơn chữ ký nhiều.'],

  [2, 'Vì sao trong Kerberos không thể dựa vào máy trạm để xác định người dùng?', ['Người dùng có thể toàn quyền điều khiển máy trạm', 'Máy trạm không đủ mạnh để mã hoá', 'Máy trạm không có địa chỉ IP cố định', 'Máy trạm không lưu được mật khẩu'], 'Người ngồi trước máy có thể sửa phần mềm và bắt máy khai bất cứ tên nào.'],
  [2, 'Kerberos v4 dùng loại mật mã nào?', ['Chỉ mã hoá đối xứng', 'Chỉ mã hoá khoá công khai', 'Khoá công khai để đăng nhập, đối xứng để truyền dữ liệu', 'Chỉ hàm băm, không mã hoá'], 'Mọi khoá trong Kerberos (K_c, K_tgs, K_v và khoá phiên) đều là khoá đối xứng.', 'kerberos.html'],
  [2, 'Ticket_tgs được mã hoá bằng khoá nào?', ['K_tgs', 'K_c', 'K_v', 'K_(c,tgs)'], 'Vé cho ai thì khoá bằng khoá dài hạn của người đó. Vé này cho TGS đọc.', 'kerberos.html'],
  [2, 'Trong Kerberos v4, máy khách lấy khoá phiên K_(c,v) từ đâu?', ['Từ bản tin của TGS, mở bằng K_(c,tgs)', 'Từ việc giải mã Ticket_v bằng K_v', 'Từ mật khẩu của người dùng', 'Từ bản tin của V ở bước 6'], 'Bản tin 4 là E(K_(c,tgs), [K_(c,v) ‖ …]). Máy khách không có K_v nên không mở được Ticket_v.', 'kerberos.html'],
  [2, 'Bộ xác thực (authenticator) khác vé ở điểm nào?', ['Do máy khách tạo, dùng một lần, sống rất ngắn', 'Do TGS tạo, dùng nhiều lần tới khi hết hạn', 'Do AS tạo và mã hoá bằng K_c', 'Do máy chủ V tạo để chứng minh mình là thật'], 'Máy khách mã hoá tên, địa chỉ và giờ hiện tại bằng khoá phiên để chứng tỏ mình là chủ vé.', 'kerberos.html'],
  [2, 'Ở bước 6 của Kerberos v4, V gửi E(K_(c,v), [TS_5 + 1]) để làm gì?', ['Chứng minh V là máy chủ thật', 'Gia hạn cho Ticket_v', 'Đồng bộ đồng hồ với máy khách', 'Trao khoá phiên mới cho máy khách'], 'Chỉ máy có K_v mới mở được vé để lấy K_(c,v), rồi đọc được TS_5.', 'kerberos.html'],
  [2, 'Trong hội thoại 2, AS trả về E(K_c, Ticket_tgs). Việc này giải quyết vấn đề gì của hội thoại 1?', ['Mật khẩu không còn phải đi qua mạng', 'Máy chủ dịch vụ được xác thực', 'Vé không thể bị phát lại', 'Không cần TGS nữa'], 'Người dùng chứng tỏ biết mật khẩu bằng cách mở được bản mã tại chỗ. Phát lại vé và máy chủ giả vẫn là vấn đề của hội thoại 2.', 'kerberos.html'],
  [2, 'Một người đăng nhập một lần buổi sáng, dùng máy in 5 lần và máy chủ thư 3 lần, vé chưa hết hạn. Máy khách phải hỏi TGS mấy lần?', ['2 lần', '8 lần', '1 lần', '5 lần'], 'Hỏi TGS một lần cho mỗi loại dịch vụ: máy in và thư. Các lần sau dùng lại Ticket_v.'],

  [3, 'Để máy khách miền A dùng được máy chủ miền B, hai miền cần có gì trước?', ['Khoá bí mật chung giữa hai máy chủ Kerberos', 'Danh sách mật khẩu người dùng của nhau', 'Cùng một máy chủ AS', 'Chứng chỉ X.509 cho mọi người dùng'], 'TGS miền A dùng khoá chung này để tạo vé mà TGS miền B mở được. Mật khẩu không bao giờ ra khỏi miền.', 'kerberos.html'],
  [3, 'Dùng Kerberos v4 cho 12 miền, cặp nào cũng cần tin nhau. Phải có bao nhiêu khoá liên miền?', ['66', '132', '12', '144'], '12 × 11/2 = 66. 132 là đếm mỗi cặp hai lần.'],
  [3, 'Vì sao thời hạn vé ở v4 chỉ tối đa khoảng 21 giờ?', ['Trường thời hạn dài 8 bit, mỗi nấc 5 phút', 'Đồng hồ các máy lệch nhau sau 21 giờ', 'DES chỉ an toàn trong 21 giờ', 'Mật khẩu phải đổi mỗi ngày'], '2^8 × 5 = 1280 phút, khoảng 21,3 giờ. V5 ghi hẳn giờ bắt đầu và giờ kết thúc.'],
  [3, 'Trong bản tin 2 của v5, vé nằm ở đâu?', ['Ngoài phần mã hoá bằng K_c', 'Trong phần mã hoá bằng K_c', 'Trong Nonce_1', 'Không gửi, để tới bước 4'], 'Vé vốn đã mã hoá bằng K_tgs nên bọc thêm một lớp K_c chỉ tốn công. Đây là nhược điểm mã hoá hai lần của v4.', 'kerberos.html'],
  [3, 'Trường Nonce trong v5 có tác dụng gì?', ['Cho máy khách biết câu trả lời là mới và khớp với yêu cầu', 'Cho máy chủ biết người dùng thuộc miền nào', 'Làm khoá phiên riêng cho từng lần kết nối', 'Ghi các tính năng của vé đã được chấp nhận'], 'Máy khách gửi một số ngẫu nhiên và chờ nhận lại đúng số đó trong phần mã hoá. Ba đáp án kia lần lượt là Realm, Subkey và Flags.', 'kerberos.html'],
  [3, 'Kẻ tấn công xin bản tin 2 dưới tên nạn nhân rồi thử mật khẩu tại nhà. V5 làm việc này khó hơn bằng cách nào?', ['Tiền xác thực (pre-authentication)', 'Đưa vé ra ngoài phần mã hoá', 'Dùng ASN.1 và BER', 'Thêm trường Realm'], 'AS chỉ trả lời khi người hỏi chứng tỏ mình biết mật khẩu, nên không thể tuỳ ý xin bản mã của người khác.'],
  [3, 'Máy chủ in cần thay mặt người dùng lấy tệp từ máy chủ lưu trữ. Tính năng nào của v5 cho phép việc này?', ['Chuyển tiếp xác thực', 'Xác thực liên miền', 'Khoá phiên phụ', 'Tiền xác thực'], 'V4 không cho máy chủ mang theo quyền của người dùng sang máy chủ khác.'],
  [3, 'Nhược điểm nào của v4 thuộc nhóm kỹ thuật, không phải nhóm môi trường?', ['Dùng chế độ mã hoá PCBC', 'Chỉ dùng địa chỉ IP', 'Thứ tự byte tuỳ máy gửi', 'Thời hạn vé bị giới hạn'], 'Nhóm kỹ thuật gồm mã hoá hai lần, PCBC, khoá phiên và tấn công mật khẩu.'],

  [4, 'Chỉ đăng khoá công khai lên trang cá nhân thì nguy hiểm ở chỗ nào?', ['Người khác có thể đăng khoá của họ dưới tên bạn', 'Khoá công khai bị lộ thì khoá riêng cũng lộ', 'Khoá công khai chỉ dùng được một lần', 'Người khác dùng nó để ký thay bạn'], 'Khoá công khai không cần giữ kín, nhưng phải biết chắc nó thuộc về ai. Vì vậy cần chứng chỉ.'],
  [4, 'Bob ký một thông điệp. Bob dùng khoá nào, trên cái gì?', ['Khoá riêng của Bob, trên mã băm của thông điệp', 'Khoá công khai của Bob, trên mã băm của thông điệp', 'Khoá công khai của Alice, trên cả thông điệp', 'Khoá phiên chung, trên mã băm của thông điệp'], 'Chỉ Bob có khoá riêng nên chỉ Bob ký được. Ký mã băm vì mã hoá khoá công khai rất chậm.'],
  [4, 'Alice nhận M và chữ ký S của Bob. Muốn kiểm tra, Alice cần có khoá nào?', ['Khoá công khai của Bob', 'Khoá riêng của Bob', 'Khoá riêng của Alice', 'Khoá công khai của Alice'], 'Alice giải mã S bằng khoá công khai của Bob rồi so với mã băm tự tính.'],
  [4, 'Trên chứng chỉ của một trang web, chữ ký là của ai?', ['CA cấp chứng chỉ', 'Chủ trang web', 'Trình duyệt của người dùng', 'Nhà cung cấp Internet'], 'CA ký bằng khoá riêng của mình, bảo đảm khoá công khai trong đó đúng là của trang web.'],
  [4, 'Diffie-Hellman với q = 11, α = 2. A chọn số bí mật 3, B chọn số bí mật 4. Khoá chung là bao nhiêu?', ['4', '8', '5', '7'], 'A gửi 2^3 = 8. B gửi 2^4 = 16, chia 11 dư 5. Khoá chung: 5^3 = 125 chia 11 dư 4, và 8^4 = 4096 chia 11 cũng dư 4. 8 và 5 là hai giá trị công khai.'],
  [4, 'Vì sao Diffie-Hellman cơ bản bị kẻ đứng giữa tấn công?', ['Hai bên không kiểm tra được giá trị nhận được là của ai', 'Khoá chung được gửi qua mạng ở dạng rõ', 'Số nguyên tố q phải giữ bí mật nhưng lại bị gửi đi', 'Hai bên tính ra hai khoá khác nhau'], 'Kẻ đứng giữa thay giá trị của hai bên bằng giá trị của mình. Khắc phục bằng chữ ký và chứng chỉ. q và α vốn công khai.'],
  [4, 'Thông điệp có chữ ký số hợp lệ thì chưa bảo đảm được điều gì?', ['Nội dung được giữ kín', 'Nội dung không bị sửa', 'Người ký có khoá riêng tương ứng', 'Mã băm của nội dung khớp'], 'Chữ ký không che nội dung. Muốn kín phải mã hoá thêm.'],
  [4, 'Vì sao thường dùng khoá công khai để trao một khoá đối xứng, thay vì mã hoá luôn dữ liệu?', ['Mã hoá khoá công khai chậm hơn nhiều', 'Khoá công khai chỉ mã hoá được chữ số', 'Dữ liệu mã hoá bằng khoá công khai không giải mã được', 'Khoá đối xứng không cần giữ bí mật'], 'Dùng khoá công khai một lần cho khoá ngắn, còn dữ liệu dài thì dùng mã đối xứng cho nhanh.'],

  [5, 'X.509 thuộc bộ khuyến nghị nào?', ['X.500, về dịch vụ thư mục', 'RFC 5246, về TLS', 'RFC 4120, về Kerberos', 'IEEE 802.11, về WiFi'], 'X.500 của ITU-T. X.509 định nghĩa phần xác thực và khuôn dạng chứng chỉ.'],
  [5, 'Ký hiệu X<<W>> nghĩa là gì?', ['Chứng chỉ của W do X cấp', 'Chứng chỉ của X do W cấp', 'X và W chứng nhận chéo cho nhau', 'X thu hồi chứng chỉ của W'], 'Người cấp đứng ngoài, chủ chứng chỉ nằm trong ngoặc.', 'x509.html'],
  [5, 'Cây CA: V là cha của W và Y, W là cha của X, Y là cha của Z. X cấp cho A, Z cấp cho B. Chuỗi nào để B kiểm tra A?', ['Z<<Y>> Y<<V>> V<<W>> W<<X>> X<<A>>', 'X<<W>> W<<V>> V<<Y>> Y<<Z>> Z<<B>>', 'Y<<Z>> V<<Y>> W<<V>> X<<W>> A<<X>>', 'Z<<X>> X<<A>>'], 'B tin sẵn Z nên bắt đầu từ Z. Đáp án thứ hai là chiều A kiểm tra B. Đáp án cuối chỉ đúng khi Z có chứng nhận chéo cho X.', 'x509.html'],
  [5, 'Trường nào chỉ có từ X.509 v3?', ['Extensions', 'Serial number', 'Issuer unique identifier', 'Period of validity'], 'Hai mã phân biệt có từ v2. Số sê-ri và thời hạn có từ v1.'],
  [5, 'Mỗi mục thu hồi trong CRL gồm những gì?', ['Số sê-ri và ngày thu hồi', 'Tên chủ thể và khoá công khai', 'Cả chứng chỉ bị thu hồi', 'Khoá riêng đã bị lộ'], 'Trong một CA, số sê-ri không trùng nên đủ để chỉ ra chứng chỉ.'],
  [5, 'Một phần mở rộng được đánh dấu critical mà phần mềm không hiểu thì phải làm gì?', ['Từ chối chứng chỉ', 'Bỏ qua phần đó và dùng tiếp', 'Hỏi CA để xin chứng chỉ v1', 'Tự coi là không critical'], 'Critical nghĩa là không được phép bỏ qua. Chỉ phần không critical mới được bỏ qua.'],
  [5, 'Phần mở rộng nào ngăn chủ một trang web tự cấp chứng chỉ cho trang web khác?', ['Basic constraints', 'Subject alternative name', 'Private-key usage period', 'Subject directory attributes'], 'Nó ghi rõ chủ chứng chỉ có được làm CA không, và chuỗi phía sau được dài bao nhiêu.'],
  [5, 'Vì sao để chứng chỉ ở một thư mục công khai không cần bảo vệ đặc biệt?', ['Sửa chứng chỉ thì chữ ký của CA không còn khớp', 'Thư mục đã mã hoá mọi chứng chỉ', 'Chứng chỉ không chứa thông tin gì', 'Chỉ CA mới đọc được chứng chỉ'], 'Chứng chỉ không thể giả mạo nên ai giữ nó cũng được. Nó cũng chỉ chứa thông tin công khai.'],

  [6, 'TLS nằm ở đâu trong chồng giao thức?', ['Trên TCP, dưới HTTP', 'Dưới IP, trên Ethernet', 'Giữa IP và TCP', 'Trong HTTP, thay cho TCP'], 'TLS dựa vào TCP để gửi đủ và đúng thứ tự, rồi bảo vệ dữ liệu của tầng ứng dụng.'],
  [6, 'Muốn bảo vệ mọi ứng dụng trên máy mà không phải sửa ứng dụng nào, cách nào hợp nhất?', ['IPsec', 'S/MIME', 'TLS nhúng trong trình duyệt', 'Kerberos'], 'IPsec nằm ở tầng mạng nên mọi giao thức phía trên đều được bảo vệ.'],
  [6, 'Quan hệ giữa phiên TLS và kết nối TLS là gì?', ['Một phiên dùng chung cho nhiều kết nối', 'Một kết nối chứa nhiều phiên', 'Mỗi kết nối phải tạo một phiên mới', 'Hai tên gọi của cùng một thứ'], 'Bắt tay một lần tạo phiên, sau đó mở nhiều kết nối mà không phải thoả thuận lại.'],
  [6, 'Tham số nào thuộc trạng thái phiên?', ['Master secret', 'Client write key', 'Sequence number', 'Initialization vector'], 'Master secret dùng chung cho cả phiên. Khoá, IV và số thứ tự là của riêng từng kết nối.'],
  [6, 'Máy chủ dùng khoá nào để giải mã dữ liệu máy khách gửi?', ['Client write key', 'Server write key', 'Server write MAC secret', 'Master secret'], '"Write" tính theo bên gửi. Máy khách mã hoá bằng client write key thì máy chủ giải mã bằng chính khoá đó.'],
  [6, 'Giao thức nào không nằm trên TLS Record Protocol?', ['TCP', 'Handshake', 'Alert', 'Change Cipher Spec'], 'TCP nằm ngay dưới Record Protocol. Ba giao thức kia và Heartbeat, HTTP nằm trên.'],
  [6, 'Mối đe doạ nào là tấn công thụ động?', ['Nghe lén nội dung trao đổi', 'Sửa số tiền trong giao dịch', 'Mạo danh máy chủ ngân hàng', 'Gửi lại một yêu cầu cũ'], 'Thụ động là chỉ nghe, không đụng vào dữ liệu nên khó phát hiện. Ba việc kia đều là chủ động.'],
  [6, 'Trong lúc bắt tay, bộ khoá mới được để ở đâu trước khi dùng?', ['Trạng thái chờ (pending)', 'Trạng thái hiện hành (current)', 'Tiêu đề bản ghi', 'Chứng chỉ của máy chủ'], 'Change Cipher Spec chép trạng thái chờ thành hiện hành, lúc đó khoá mới có hiệu lực.'],

  [7, 'Thứ tự xử lý ở bên gửi của Record Protocol là gì?', ['Phân mảnh, nén, gắn MAC, mã hoá, gắn tiêu đề', 'Nén, phân mảnh, mã hoá, gắn MAC, gắn tiêu đề', 'Phân mảnh, mã hoá, nén, gắn MAC, gắn tiêu đề', 'Gắn tiêu đề, phân mảnh, nén, gắn MAC, mã hoá'], 'Mẹo: cắt, nén, niêm phong, khoá, dán nhãn. MAC tính trước rồi mới mã hoá, nên MAC cũng được mã hoá.'],
  [7, 'Vì sao đưa số thứ tự vào phép tính MAC?', ['Để phát hiện bản ghi bị phát lại, xoá hoặc đảo thứ tự', 'Để bản ghi ngắn hơn', 'Để bên nhận biết thuật toán mã hoá', 'Để giữ kín độ dài bản ghi'], 'Mỗi bên tự đếm. Bản ghi tới sai chỗ thì số đếm khác lúc gửi nên MAC không khớp.'],
  [7, 'Bản tin Change Cipher Spec có dạng gì?', ['1 byte, giá trị 1', '2 byte, gồm mức và mã', '4 byte, gồm loại và độ dài', '32 byte ngẫu nhiên'], '2 byte là Alert, 4 byte là tiêu đề bản tin bắt tay, 32 byte là số ngẫu nhiên trong client_hello.'],
  [7, 'Điều gì xảy ra khi nhận một Alert mức fatal?', ['Cắt kết nối ngay, phiên không mở thêm kết nối mới', 'Ghi lại cảnh báo rồi truyền tiếp', 'Gửi lại bản ghi vừa lỗi', 'Chuyển sang gửi không mã hoá'], 'Các kết nối khác của phiên có thể chạy tiếp, nhưng không được lập kết nối mới trên phiên đó.'],
  [7, 'Mã nào thuộc mức warning?', ['close_notify', 'bad_record_mac', 'handshake_failure', 'unexpected_message'], 'close_notify báo sẽ không gửi thêm gì nữa. Ba mã kia là fatal.'],
  [7, 'Phần nào của bản ghi TLS không được mã hoá?', ['Content type và độ dài', 'MAC', 'Dữ liệu đã nén', 'Dữ liệu chưa nén'], 'Tiêu đề để rõ thì bên nhận mới biết cách xử lý. MAC được mã hoá cùng dữ liệu.'],
  [7, 'Bản ghi có MAC dài 20 byte. Thuật toán băm là gì?', ['SHA-1', 'MD5', 'DES', 'RC4'], 'MD5 cho 16 byte, SHA-1 cho 20 byte. DES và RC4 là thuật toán mã hoá.'],
  [7, 'Vì sao phải nén trước khi mã hoá, không làm ngược lại?', ['Bản mã trông như ngẫu nhiên nên không nén được', 'Nén sau thì lộ khoá', 'Mã hoá chỉ chạy được trên dữ liệu đã nén', 'Nén làm hỏng MAC'], 'Nén dựa vào chỗ lặp trong dữ liệu, mà mã hoá tốt thì xoá hết chỗ lặp.'],

  [8, 'Bản tin nào mở đầu quá trình bắt tay TLS?', ['client_hello', 'server_hello', 'certificate', 'finished'], 'Máy khách khai phiên bản, số ngẫu nhiên, mã phiên, danh sách bộ mã và cách nén.', 'tls.html'],
  [8, 'Với cách trao đổi khoá nào thì máy chủ không gửi certificate?', ['Anonymous Diffie-Hellman', 'RSA', 'Fixed Diffie-Hellman', 'Ephemeral Diffie-Hellman'], 'Ẩn danh nghĩa là không xác thực, nên bị kẻ đứng giữa tấn công.', 'tls.html'],
  [8, 'Với Ephemeral Diffie-Hellman, máy chủ gửi tham số DH trong bản tin nào?', ['server_key_exchange', 'certificate', 'server_hello', 'certificate_request'], 'Tham số mới tạo cho lần này nên không thể có sẵn trong chứng chỉ. Nó kèm chữ ký của máy chủ.', 'tls.html'],
  [8, 'Trong cách RSA, client_key_exchange chứa gì?', ['pre_master_secret mã hoá bằng khoá công khai của máy chủ', 'master_secret mã hoá bằng khoá riêng của máy khách', 'Giá trị Diffie-Hellman của máy khách', 'Không chứa gì'], 'Chỉ máy chủ có khoá riêng mới mở được. master_secret không bao giờ gửi đi.', 'tls.html'],
  [8, 'certificate_verify chứng minh điều gì?', ['Máy khách có khoá riêng ứng với chứng chỉ đã gửi', 'Chứng chỉ của máy chủ chưa hết hạn', 'Hai bên đã chọn cùng một bộ mã', 'CA cấp chứng chỉ là đáng tin'], 'Chứng chỉ là công khai, ai cũng gửi được. Phải ký được thì mới là chủ.', 'tls.html'],
  [8, 'Máy khách hỗ trợ tới TLS 1.2, máy chủ chỉ tới TLS 1.1. server_hello ghi phiên bản nào?', ['TLS 1.1', 'TLS 1.2', 'SSL 3.0', 'Cả hai, để máy khách chọn'], 'Chọn bản thấp hơn, vì cả hai bên đều phải hiểu.'],
  [8, 'Session ID trong client_hello bằng 0 nghĩa là gì?', ['Muốn tạo phiên mới', 'Muốn dùng lại phiên cũ', 'Không hỗ trợ mã hoá', 'Bắt tay bị lỗi'], 'Khác 0 mới là muốn dùng lại một phiên đã có.'],
  [8, 'Cắt key_block theo thứ tự nào?', ['MAC secret, write key, rồi IV; mỗi loại client trước', 'Write key, IV, rồi MAC secret; mỗi loại client trước', 'Cả ba phần của client, rồi cả ba phần của server', 'IV, write key, rồi MAC secret; mỗi loại server trước'], 'Client MAC, server MAC, client key, server key, client IV, server IV.']
];

// [phần, phát biểu, đúng hay sai, lý do, trang mô phỏng (nếu có)]
const DUNG_SAI = [
  [1, 'Độ an toàn của một hệ mật chỉ phụ thuộc vào thuật toán mã hoá, không phụ thuộc cách phân phối khoá.', false, 'Thuật toán mạnh mà khoá bị lộ lúc chuyển giao thì mọi thứ vẫn bị đọc.'],
  [1, 'Giao khoá tận tay vẫn hợp lý với mã hoá liên kết.', true, 'Mỗi thiết bị chỉ cần khoá với thiết bị nối trực tiếp, số cặp ít và cố định.'],
  [1, 'Muốn phát lại một gói tin, kẻ tấn công phải giải mã được nó trước.', false, 'Chỉ cần chép và gửi lại y nguyên. Vì vậy mã hoá thôi là chưa đủ, phải có nhãn thời gian hoặc nonce.'],
  [2, 'Trong Kerberos v4, máy khách đọc được nội dung của Ticket_tgs vì vé được gửi cho nó.', false, 'Vé khoá bằng K_tgs, chỉ AS và TGS có. Máy khách lấy khoá phiên từ phần ngoài vé.', 'kerberos.html'],
  [2, 'Một Ticket_v dùng được cho nhiều phiên dịch vụ cho tới khi hết hạn.', true, 'Vé dùng nhiều lần, còn bộ xác thực thì mỗi lần phải tạo mới.'],
  [2, 'Hội thoại 2 đã xác thực được máy chủ V với người dùng.', false, 'V chỉ nhận vé, không gửi lại gì chứng minh mình mở được vé. Bước 6 của v4 mới giải quyết.', 'kerberos.html'],
  [3, 'Kerberos v5 bắt buộc dùng thuật toán DES như v4.', false, 'V5 ghi kèm loại thuật toán vào bản mã nên dùng được thuật toán khác.'],
  [3, 'Khi truy cập liên miền, TGS miền B được TGS miền A coi như một máy chủ dịch vụ.', true, 'Vì vậy TGS miền A cấp vé cho nó theo đúng cách cấp vé cho mọi máy chủ khác.'],
  [3, 'Tiền xác thực ở v5 loại bỏ hoàn toàn nguy cơ đoán mật khẩu.', false, 'Nó chỉ chặn việc tuỳ ý xin bản mã. Kẻ nghe lén vẫn có thể thử mật khẩu trên gói bắt được, nên mật khẩu yếu vẫn nguy hiểm.'],
  [4, 'Chứng chỉ khoá công khai chứa khoá riêng của chủ, được CA mã hoá để giữ kín.', false, 'Chứng chỉ chỉ chứa khoá công khai. Khoá riêng không bao giờ rời khỏi chủ của nó.'],
  [4, 'Trong Diffie-Hellman, khoá chung không được gửi qua mạng.', true, 'Hai bên chỉ gửi giá trị công khai rồi tự tính ra khoá chung.'],
  [4, 'Người kiểm tra chữ ký phải có khoá riêng của người ký.', false, 'Chỉ cần khoá công khai. Có khoá riêng thì ai cũng ký giả được.'],
  [5, 'Một chứng chỉ còn hạn thì chắc chắn dùng được.', false, 'Nó có thể đã bị thu hồi trước hạn, nên phải xem cả CRL.'],
  [5, 'CRL phải liệt kê cả những chứng chỉ đã hết hạn.', false, 'Chỉ liệt kê chứng chỉ bị thu hồi mà chưa hết hạn. Chứng chỉ quá hạn tự bị từ chối.'],
  [5, 'Ở mục thư mục của CA tên X, W<<X>> là chứng chỉ xuôi.', true, 'Chứng chỉ xuôi là chứng chỉ do CA khác cấp cho X. X<<W>> mới là chứng chỉ ngược.', 'x509.html'],
  [6, 'TLS bảo vệ được cả máy chủ web khỏi lỗ hổng trong mã nguồn của nó.', false, 'TLS chỉ bảo vệ dữ liệu trên đường truyền giữa trình duyệt và máy chủ.'],
  [6, 'Hai chiều của một kết nối TLS dùng hai bộ khoá khác nhau.', true, 'Có client write key và server write key riêng, khoá MAC cũng vậy.'],
  [6, 'Sequence number là tham số của phiên, dùng chung cho mọi kết nối.', false, 'Nó thuộc trạng thái kết nối, mỗi chiều đếm riêng và bắt đầu từ 0.'],
  [7, 'Bản tin Alert luôn được gửi ở dạng rõ để bên kia chắc chắn đọc được.', false, 'Alert được nén và mã hoá như dữ liệu khác, theo trạng thái hiện hành.'],
  [7, 'Trong bản ghi TLS, MAC được tính trước khi mã hoá.', true, 'MAC tính trên dữ liệu đã nén, rồi mã hoá cả dữ liệu lẫn MAC.'],
  [7, 'certificate_expired thuộc nhóm fatal.', false, 'Theo tài liệu, các mã về chứng chỉ thuộc nhóm warning.'],
  [8, 'master_secret được máy khách mã hoá rồi gửi cho máy chủ.', false, 'Thứ được gửi (với RSA) là pre_master_secret. master_secret do mỗi bên tự tính.', 'tls.html'],
  [8, 'finished là bản tin đầu tiên được bảo vệ bằng khoá mới.', true, 'Nó gửi ngay sau change_cipher_spec.', 'tls.html'],
  [8, 'Fixed Diffie-Hellman tạo ra bí mật khác nhau ở mỗi lần bắt tay.', false, 'Tham số nằm cố định trong chứng chỉ, nên cùng một cặp máy luôn ra cùng một bí mật. Ephemeral mới tạo khác nhau.', 'tls.html']
];

// [phần, câu hỏi, các ý chấm điểm, trang mô phỏng (nếu có)]. Mỗi ý 1 điểm.
const TU_LUAN = [
  [1, 'Nêu bốn phương án phân phối khoá đối xứng cho hai bên A và B. Mỗi phương án hợp với kiểu mã hoá nào?', ['A chọn khoá rồi đưa trực tiếp cho B: hợp với mã hoá liên kết.', 'Bên thứ ba chọn khoá rồi đưa trực tiếp cho cả hai: cũng hợp với mã hoá liên kết, không hợp với đầu cuối vì quá nhiều cặp.', 'Dùng khoá cũ mã hoá khoá mới: dùng được cho cả hai kiểu, nhưng lộ một khoá là lộ các khoá sau.', 'Bên thứ ba C có kết nối mã hoá tới A và B rồi gửi khoá cho cả hai: tốt nhất cho mã hoá đầu cuối.']],
  [1, 'Vì sao có trung tâm phân phối khoá thì số khoá phải quản lý giảm mạnh? Lấy ví dụ với 100 máy. Đổi lại phải chấp nhận điều gì?', ['Không có trung tâm, mỗi cặp máy cần một khoá: 100 × 99/2 = 4950 khoá.', 'Có trung tâm, mỗi máy chỉ cần một khoá dài hạn với trung tâm: 100 khoá.', 'Khoá cho từng cặp do trung tâm tạo khi cần, dùng xong bỏ.', 'Đổi lại phải tin trung tâm: nó bị chiếm thì mất tất cả, nó ngừng chạy thì không ai lấy được khoá.']],
  [1, 'Tấn công phát lại là gì? Nêu hai cách chống và điều kiện để mỗi cách hoạt động.', ['Kẻ tấn công chép một gói tin hợp lệ rồi gửi lại sau, không cần giải mã.', 'Nhãn thời gian: bên nhận bỏ gói quá cũ, nhưng đồng hồ hai bên phải gần khớp nhau.', 'Nonce: bên hỏi gửi một số ngẫu nhiên dùng một lần và chờ nhận lại đúng số đó, nên cần có lượt hỏi và đáp.', 'Nhãn thời gian hoặc nonce phải nằm trong phần mã hoá hoặc phần có MAC, nếu không kẻ tấn công sửa được.']],
  [1, 'So sánh MAC và chữ ký số về khoá sử dụng, người tạo được, người kiểm tra được và tốc độ.', ['MAC dùng một khoá bí mật chung, chữ ký dùng cặp khoá riêng và khoá công khai.', 'MAC thì cả hai bên đều tạo được, chữ ký thì chỉ người có khoá riêng.', 'MAC chỉ người có khoá chung kiểm tra được, chữ ký thì ai cũng kiểm tra được, nên chữ ký thuyết phục được người thứ ba.', 'MAC nhanh hơn nhiều nên dùng cho dữ liệu, chữ ký dùng lúc thiết lập kết nối.']],

  [2, 'Hội thoại xác thực đơn giản (chỉ có AS) hỏng ở những chỗ nào? Hội thoại 2 sửa bằng cách gì?', ['Mật khẩu gửi qua mạng ở dạng rõ nên bị nghe lén.', 'Phải nhập mật khẩu nhiều lần, ít nhất một lần cho mỗi dịch vụ mới.', 'AS trả vé mã hoá bằng K_c tính từ mật khẩu, nên mật khẩu không đi qua mạng.', 'Thêm TGS và vé cấp vé dùng lại được, nên chỉ nhập mật khẩu một lần mỗi phiên đăng nhập.'], 'kerberos.html'],
  [2, 'Trình bày sáu bản tin của Kerberos v4 theo ba giai đoạn, nêu mục đích và tần suất của mỗi giai đoạn.', ['Giai đoạn 1 (bước 1, 2): máy khách hỏi AS để lấy vé cấp vé và khoá phiên K_(c,tgs), một lần mỗi phiên đăng nhập.', 'Giai đoạn 2 (bước 3, 4): gửi vé cấp vé và bộ xác thực cho TGS để lấy vé dịch vụ và khoá phiên K_(c,v), một lần mỗi loại dịch vụ.', 'Giai đoạn 3 (bước 5): gửi vé dịch vụ và bộ xác thực mới cho V, một lần mỗi phiên dịch vụ.', 'Bước 6: V trả TS_5 + 1 mã hoá bằng K_(c,v) để chứng minh mình là máy chủ thật.'], 'kerberos.html'],
  [2, 'Kẻ tấn công nghe lén được Ticket_v. Giải thích vì sao ở hội thoại 2 kẻ đó dùng được vé, còn ở Kerberos v4 thì không.', ['Hội thoại 2: V chỉ kiểm tra tên và địa chỉ trong vé, mà địa chỉ thì giả được, nên ai cầm vé cũng dùng được cho tới khi hết hạn.', 'V4: phải gửi kèm bộ xác thực mã hoá bằng khoá phiên K_(c,v).', 'Khoá phiên nằm trong vé mã hoá bằng K_v và trong bản tin mã hoá bằng K_(c,tgs), nên kẻ nghe lén không lấy được.', 'Phát lại bộ xác thực cũ không được, vì nó chứa nhãn thời gian và chỉ có hiệu lực rất ngắn, dùng một lần.'], 'kerberos.html'],
  [2, 'Vì sao khoá phiên K_(c,tgs) phải nằm cả trong vé lẫn ngoài vé? Mỗi bản dành cho ai và được bảo vệ bằng khoá nào?', ['Khoá phiên phải tới được cả hai bên: máy khách và TGS.', 'Bản ngoài vé dành cho máy khách, bảo vệ bằng K_c tính từ mật khẩu.', 'Bản trong vé dành cho TGS, bảo vệ bằng K_tgs mà máy khách không biết.', 'Nhờ vậy AS không phải liên lạc riêng với TGS, và TGS không phải nhớ gì về máy khách.'], 'kerberos.html'],

  [3, 'Trình bày các bước để máy khách miền A dùng một máy chủ ở miền B. Điều kiện cần có trước là gì?', ['Điều kiện: máy chủ Kerberos của hai miền có chung một khoá bí mật.', 'Máy khách hỏi AS rồi TGS của miền A, xin vé cho TGS miền B. Vé này khoá bằng khoá chung của hai miền.', 'Máy khách trình vé cho TGS miền B, TGS miền B mở được nên cấp vé cho máy chủ cần dùng.', 'Máy khách trình vé đó cho máy chủ miền B để dùng dịch vụ.'], 'kerberos.html'],
  [3, 'Nêu bốn nhược điểm về môi trường của Kerberos v4 và cách v5 khắc phục.', ['Chỉ dùng DES: v5 ghi kèm loại thuật toán nên dùng được mọi thuật toán.', 'Chỉ dùng địa chỉ IP và thứ tự byte tuỳ máy: v5 ghi loại địa chỉ, thống nhất mã hoá theo ASN.1 và BER.', 'Thời hạn vé 8 bit, tối đa khoảng 21 giờ: v5 ghi giờ bắt đầu và giờ kết thúc.', 'Không chuyển tiếp được xác thực, liên miền cần N(N − 1)/2 khoá: v5 cho chuyển tiếp và cho đi qua miền trung gian.']],
  [3, 'Nêu bốn nhược điểm kỹ thuật của Kerberos v4 và cách v5 khắc phục.', ['Mã hoá hai lần: v5 để vé ra ngoài phần mã hoá.', 'Chế độ PCBC không chuẩn, có thể không phát hiện khối bị đổi chỗ: v5 dùng chế độ chuẩn và kiểm tra toàn vẹn riêng.', 'Một khoá phiên dùng cho nhiều lần kết nối nên dễ bị phát lại: v5 thêm Subkey cho từng lần.', 'Bản tin 2 bị dùng để dò mật khẩu ngoại tuyến: v5 thêm tiền xác thực.']],
  [3, 'Giải thích các trường Options, Flags, Times, Nonce và Subkey trong bản tin v5.', ['Options là yêu cầu của máy khách về tính năng của vé; Flags nằm trong vé, ghi những gì đã được chấp nhận.', 'Times gồm giờ bắt đầu, giờ hết hạn và hạn gia hạn, thay cho Lifetime của v4.', 'Nonce là số ngẫu nhiên máy khách gửi và phải nhận lại, để biết câu trả lời là mới.', 'Subkey là khoá riêng cho một lần kết nối, để gói của lần trước không phát lại được ở lần sau.'], 'kerberos.html'],

  [4, 'Trình bày cách Bob ký và Alice kiểm tra một thông điệp. Chữ ký hợp lệ cho biết điều gì?', ['Bob băm thông điệp M được h, rồi mã hoá h bằng khoá riêng của mình được chữ ký S.', 'Alice tự băm M nhận được để có h, và giải mã S bằng khoá công khai của Bob để có h′.', 'So sánh h với h′, bằng nhau thì hợp lệ.', 'Hợp lệ nghĩa là thông điệp không bị sửa và do người có khoá riêng của Bob ký, nhưng nội dung không được giữ kín.']],
  [4, 'Vì sao công bố khoá công khai là chưa đủ? CA giải quyết bằng cách nào?', ['Ai cũng có thể công bố khoá của mình dưới tên người khác.', 'Kẻ giả mạo đọc được thư gửi cho nạn nhân và ký được dưới tên nạn nhân.', 'CA kiểm tra danh tính, lập chứng chỉ gồm định danh và khoá công khai, băm rồi ký bằng khoá riêng của CA.', 'Ai có khoá công khai của CA cũng kiểm tra được chứng chỉ, sửa nội dung thì chữ ký không khớp.']],
  [4, 'Trình bày trao đổi khoá Diffie-Hellman và cách kẻ đứng giữa tấn công. Khắc phục thế nào?', ['Hai bên thống nhất q và α công khai, mỗi bên chọn số bí mật X và gửi α^X mod q.', 'Mỗi bên lấy giá trị nhận được mũ số bí mật của mình, ra cùng một khoá chung mà không phải gửi khoá đi.', 'Kẻ đứng giữa thay giá trị của hai bên bằng của mình, có hai khoá riêng với từng bên nên đọc và sửa được hết.', 'Khắc phục: ký lên các giá trị trao đổi và kiểm tra chữ ký bằng chứng chỉ.']],
  [4, 'Kết hợp mã hoá khoá công khai với mã hoá đối xứng để gửi một tệp lớn cho Bob như thế nào? Vì sao phải kết hợp?', ['Lấy khoá công khai của Bob từ chứng chỉ và kiểm tra chứng chỉ.', 'Tạo một khoá đối xứng ngẫu nhiên, mã hoá tệp bằng khoá đó.', 'Mã hoá khoá đối xứng bằng khoá công khai của Bob rồi gửi kèm. Bob mở bằng khoá riêng rồi giải mã tệp.', 'Vì khoá công khai chậm, còn đối xứng thì nhanh nhưng cần có khoá chung. Kết hợp thì được cả hai.']],

  [5, 'Kể các trường của chứng chỉ X.509 v1 và những gì v2, v3 thêm vào.', ['V1 gồm phiên bản, số sê-ri, thuật toán ký, tên CA cấp.', 'V1 còn có thời hạn, tên chủ thể và khoá công khai của chủ thể.', 'V2 thêm mã phân biệt của CA và của chủ thể, phòng khi tên bị dùng lại.', 'V3 thêm phần mở rộng. Bản nào cũng có chữ ký của CA lên toàn bộ các trường trên.']],
  [5, 'Cho cây CA: V có hai con W và Y, W có con X, Y có con Z. X cấp chứng chỉ cho A, Z cấp cho B. Viết chuỗi để A kiểm tra B và giải thích từng bước.', ['Chuỗi: X<<W>> W<<V>> V<<Y>> Y<<Z>> Z<<B>>.', 'A tin sẵn X, dùng khoá của X kiểm tra X<<W>> để lấy khoá của W, rồi tương tự lấy khoá của V.', 'Từ V đi xuống: lấy khoá của Y, rồi khoá của Z.', 'Dùng khoá của Z kiểm tra Z<<B>>, có được khoá công khai đáng tin của B.'], 'x509.html'],
  [5, 'Khi nào phải thu hồi chứng chỉ trước hạn? CRL gồm những gì và được dùng thế nào?', ['Ba trường hợp: khoá riêng của người dùng bị nghi lộ, CA không còn chứng nhận người đó, khoá riêng của CA bị nghi lộ.', 'CRL gồm thuật toán ký, tên CA, ngày cập nhật này và ngày cập nhật kế tiếp, danh sách thu hồi, chữ ký của CA.', 'Mỗi mục thu hồi gồm số sê-ri và ngày thu hồi, chỉ ghi chứng chỉ chưa hết hạn.', 'Khi nhận chứng chỉ, người dùng kiểm tra số sê-ri có trong CRL không, có thì từ chối.']],
  [5, 'X.509 v2 thiếu gì, và cơ chế mở rộng của v3 giải quyết ra sao?', ['V2 không diễn tả đủ danh tính chủ thể và không hợp với ứng dụng dùng email, tên miền.', 'V2 không có chính sách bảo mật, không giới hạn được phạm vi dùng, không phân biệt được nhiều khoá của cùng một chủ.', 'V3 cho thêm phần mở rộng tuỳ chọn, mỗi phần gồm loại, cờ critical và giá trị. Không hiểu phần critical thì phải từ chối.', 'Ba nhóm mở rộng: thông tin khoá và chính sách, thuộc tính chủ thể và bên cấp, ràng buộc đường dẫn chứng thực.']],

  [6, 'So sánh ba hướng bảo vệ lưu lượng web: ở tầng mạng, tầng giao vận và tầng ứng dụng.', ['Tầng mạng dùng IPsec, nằm dưới TCP: bảo vệ mọi ứng dụng mà ứng dụng không phải sửa.', 'Tầng giao vận dùng SSL/TLS, nằm ngay trên TCP: dùng chung cho nhiều giao thức ứng dụng, có sẵn trong trình duyệt.', 'Tầng ứng dụng như S/MIME, Kerberos: đúng nhu cầu riêng của từng ứng dụng.', 'Càng lên cao càng sát nhu cầu nhưng mỗi ứng dụng phải tự làm, càng xuống thấp càng trong suốt nhưng phải cài đặt ở hệ thống.']],
  [6, 'Vẽ hoặc mô tả kiến trúc của TLS và nêu nhiệm vụ của từng giao thức.', ['TLS nằm trên TCP, gồm hai lớp. Lớp dưới là Record Protocol: phân mảnh, nén, gắn MAC, mã hoá.', 'Handshake: xác thực hai bên, thoả thuận thuật toán và khoá.', 'Change Cipher Spec: báo chuyển sang bộ khoá mới. Alert: báo lỗi và cảnh báo.', 'Heartbeat: kiểm tra kết nối còn sống. Dữ liệu ứng dụng như HTTP cũng đi qua Record Protocol.']],
  [6, 'Phân biệt phiên TLS với kết nối TLS. Vì sao thiết kế như vậy?', ['Phiên là thoả thuận bảo mật giữa máy khách và máy chủ, do Handshake tạo ra.', 'Kết nối là một đường truyền cụ thể, tạm thời, thuộc về đúng một phiên.', 'Một phiên dùng cho nhiều kết nối, nên không phải bắt tay đầy đủ mỗi lần, đỡ tốn tính toán.', 'Mỗi kết nối vẫn có số ngẫu nhiên, khoá, IV và số thứ tự riêng.']],
  [6, 'Kể các tham số của trạng thái phiên và trạng thái kết nối.', ['Phiên: mã phiên, chứng chỉ của bên kia, cách nén.', 'Phiên còn có cipher spec, master secret và cờ cho dùng lại phiên.', 'Kết nối: số ngẫu nhiên của hai bên, khoá MAC cho mỗi chiều, khoá mã hoá cho mỗi chiều.', 'Kết nối còn có vector khởi tạo IV và số thứ tự.']],

  [7, 'Trình bày năm bước xử lý của TLS Record Protocol ở bên gửi và thứ tự ở bên nhận.', ['Phân mảnh dữ liệu thành khối, rồi nén (tuỳ chọn).', 'Tính MAC trên khối đã nén và nối vào cuối.', 'Mã hoá đối xứng cả khối lẫn MAC, rồi gắn tiêu đề để rõ.', 'Bên nhận làm ngược lại: đọc tiêu đề, giải mã, kiểm tra MAC, giải nén, ghép lại.']],
  [7, 'MAC của bản ghi TLS tính trên những gì? Mỗi thành phần giúp chống điều gì?', ['Tính bằng HMAC với khoá MAC của chiều gửi, trên số thứ tự, loại, độ dài và nội dung đã nén.', 'Nội dung: phát hiện dữ liệu bị sửa.', 'Số thứ tự: phát hiện bản ghi bị phát lại, bị xoá hoặc bị đảo.', 'Loại và độ dài: phát hiện tiêu đề bị sửa, dù tiêu đề không mã hoá.']],
  [7, 'Trình bày Alert Protocol: khuôn dạng, hai mức và ví dụ mỗi mức.', ['Bản tin 2 byte: byte đầu là mức, byte sau là mã. Được nén và mã hoá như dữ liệu khác.', 'Mức fatal: cắt kết nối ngay và không cho mở kết nối mới trên phiên đó.', 'Ví dụ fatal: unexpected_message, bad_record_mac, handshake_failure, illegal_parameter, decompression_failure.', 'Ví dụ warning: close_notify, no_certificate, bad_certificate, certificate_revoked, certificate_expired.']],
  [7, 'Change Cipher Spec Protocol làm gì? Vì sao không bỏ nó đi cho gọn?', ['Chỉ có một bản tin dài 1 byte, giá trị 1.', 'Nó chép trạng thái chờ thành trạng thái hiện hành.', 'Bên gửi đổi trạng thái ghi ngay sau khi gửi, bên nhận đổi trạng thái đọc khi nhận được.', 'Cần nó để hai bên biết chính xác từ bản ghi nào thì dùng khoá mới, nếu không sẽ giải mã sai.']],

  [8, 'Trình bày bốn giai đoạn của bắt tay TLS và các bản tin trong mỗi giai đoạn.', ['Giai đoạn 1: client_hello và server_hello, thống nhất phiên bản, bộ mã, cách nén, trao đổi số ngẫu nhiên.', 'Giai đoạn 2: máy chủ gửi certificate, server_key_exchange, certificate_request (tuỳ trường hợp) và server_hello_done (luôn có).', 'Giai đoạn 3: máy khách gửi certificate (nếu được yêu cầu), client_key_exchange (luôn có), certificate_verify (tuỳ trường hợp).', 'Giai đoạn 4: mỗi bên gửi change_cipher_spec rồi finished.'], 'tls.html'],
  [8, 'So sánh bốn cách trao đổi khoá RSA, Fixed DH, Ephemeral DH và Anonymous DH.', ['RSA: máy khách tạo pre_master_secret, mã hoá bằng khoá công khai trong chứng chỉ của máy chủ.', 'Fixed DH: tham số DH cố định nằm trong chứng chỉ, cùng một cặp máy luôn ra cùng một bí mật.', 'Ephemeral DH: tham số tạo mới mỗi lần và có chữ ký RSA hoặc DSS, an toàn nhất trong ba cách DH.', 'Anonymous DH: không chứng chỉ, không chữ ký, nên bị kẻ đứng giữa tấn công.'], 'tls.html'],
  [8, 'Từ pre_master_secret, hai bên có được các khoá để truyền dữ liệu như thế nào?', ['Hai bên có chung pre_master_secret nhờ RSA hoặc Diffie-Hellman.', 'Mỗi bên tự tính master_secret từ pre_master_secret, ClientHello.random và ServerHello.random.', 'Từ master_secret và hai số ngẫu nhiên, băm lặp với các chuỗi A, BB, CCC để có key_block đủ dài.', 'Cắt lần lượt: client MAC, server MAC, client key, server key, client IV, server IV.']],
  [8, 'Bản tin finished gồm những gì và phát hiện được kiểu tấn công nào?', ['Chứa mã băm của mọi bản tin bắt tay trước đó, master_secret và tên bên gửi.', 'Là bản tin đầu tiên được bảo vệ bằng thuật toán và khoá mới.', 'Nếu có kẻ sửa bản tin giữa đường, ví dụ xoá các bộ mã mạnh khỏi client_hello, mã băm hai bên sẽ khác nhau và bắt tay thất bại.', 'Đúng thì biết bên kia đã tính ra cùng master_secret, tức là trao đổi khoá và xác thực thành công.'], 'tls.html']
];

// Đề thi thử: mỗi đề 5 câu, mỗi câu hai ý A và B, tổng 2 điểm, cả đề 10 điểm
const DE_THI = [
  [
    ['A. Nêu bốn phương án phân phối khoá đối xứng.\nB. Vì sao phương án dùng bên thứ ba có kết nối mã hoá là tốt nhất cho mã hoá đầu cuối?', [
      [0.5, 'A. A đưa trực tiếp cho B; hoặc bên thứ ba đưa trực tiếp cho cả hai.'],
      [0.5, 'A. Dùng khoá cũ mã hoá khoá mới; hoặc bên thứ ba C gửi khoá qua kết nối đã mã hoá tới A và B.'],
      [0.5, 'B. Mã hoá đầu cuối có rất nhiều cặp, n(n − 1)/2, không thể giao tay. Có C thì mỗi máy chỉ cần một khoá dài hạn.'],
      [0.5, 'B. Khoá phiên do C tạo mới mỗi lần nên lộ một khoá không kéo theo khoá sau, khác với cách dùng khoá cũ.']]],
    ['A. Viết sáu bản tin của Kerberos v4.\nB. Giải thích vai trò của khoá phiên và bộ xác thực.', [
      [0.5, 'A. C → AS: ID_c ‖ ID_tgs ‖ TS_1; AS → C: E(K_c, [K_(c,tgs) ‖ ID_tgs ‖ TS_2 ‖ Lifetime_2 ‖ Ticket_tgs]).'],
      [0.5, 'A. C → TGS: ID_v ‖ Ticket_tgs ‖ Authenticator; TGS → C: E(K_(c,tgs), [K_(c,v) ‖ ID_v ‖ TS_4 ‖ Ticket_v]); C → V: Ticket_v ‖ Authenticator; V → C: E(K_(c,v), [TS_5 + 1]).'],
      [0.5, 'B. Khoá phiên chỉ máy khách và nơi nhận vé biết, dùng để chứng minh người cầm vé là chủ vé.'],
      [0.5, 'B. Bộ xác thực chứa tên, địa chỉ, nhãn thời gian, mã hoá bằng khoá phiên, dùng một lần nên chống phát lại.']], 'kerberos.html'],
    ['A. Trình bày cách CA tạo một chứng chỉ và cách người dùng kiểm tra nó.\nB. Cho X cấp chứng chỉ cho A, Z cấp cho B, W là cha của X, Y là cha của Z, V là cha của W và Y. Viết chuỗi A kiểm tra B và chuỗi B kiểm tra A.', [
      [0.5, 'A. CA băm nội dung chứng chỉ chưa ký, mã hoá mã băm bằng khoá riêng của CA, gắn chữ ký vào cuối.'],
      [0.5, 'A. Người dùng tự băm nội dung, giải mã chữ ký bằng khoá công khai của CA rồi so sánh; kiểm tra thêm thời hạn và CRL.'],
      [0.5, 'B. A kiểm tra B: X<<W>> W<<V>> V<<Y>> Y<<Z>> Z<<B>>.'],
      [0.5, 'B. B kiểm tra A: Z<<Y>> Y<<V>> V<<W>> W<<X>> X<<A>>.']], 'x509.html'],
    ['A. Trình bày các bước xử lý của TLS Record Protocol.\nB. Vì sao MAC tính cả số thứ tự, loại và độ dài?', [
      [0.5, 'A. Phân mảnh, nén, gắn MAC.'],
      [0.5, 'A. Mã hoá cả dữ liệu và MAC, rồi gắn tiêu đề để rõ. Bên nhận làm ngược lại.'],
      [0.5, 'B. Số thứ tự giúp phát hiện bản ghi bị phát lại, xoá hoặc đảo thứ tự.'],
      [0.5, 'B. Loại và độ dài nằm ở tiêu đề không mã hoá, đưa vào MAC để không ai sửa được mà không bị phát hiện.']]],
    ['A. Với Ephemeral DH, máy chủ gửi những bản tin nào ở giai đoạn 2, nội dung là gì?\nB. So với RSA, client_key_exchange khác thế nào? Vì sao Ephemeral DH an toàn hơn Anonymous DH?', [
      [0.5, 'A. certificate chứa khoá công khai RSA hoặc DSS để kiểm tra chữ ký; có thể có certificate_request; cuối cùng là server_hello_done.'],
      [0.5, 'A. server_key_exchange chứa q, α, giá trị DH của máy chủ và chữ ký trên mã băm của hai số ngẫu nhiên cùng tham số.'],
      [0.5, 'B. RSA gửi pre_master_secret đã mã hoá; Ephemeral DH gửi giá trị DH công khai của máy khách.'],
      [0.5, 'B. Ephemeral DH có chữ ký và chứng chỉ nên biết giá trị đến từ máy chủ thật; Anonymous DH không có nên bị kẻ đứng giữa tấn công.']], 'tls.html']
  ],
  [
    ['A. Nêu ba mối đe doạ mà Kerberos phải đối phó.\nB. Hội thoại 1 và hội thoại 2 còn hỏng ở đâu?', [
      [0.5, 'A. Ngồi vào máy trạm rồi mạo danh người khác; đổi địa chỉ mạng của máy trạm.'],
      [0.25, 'A. Nghe lén rồi phát lại gói tin.'],
      [0.5, 'B. Hội thoại 1: mật khẩu gửi ở dạng rõ, phải nhập mật khẩu nhiều lần.'],
      [0.75, 'B. Hội thoại 2: không chứng minh được người dùng vé là chủ vé nên bị phát lại, và máy chủ không được xác thực với người dùng.']], 'kerberos.html'],
    ['A. Nêu bốn nhược điểm kỹ thuật của Kerberos v4 và cách v5 sửa.\nB. Tổ chức có 8 miền đều cần tin nhau. Tính số khoá liên miền theo v4 và nêu cách v5 giảm số khoá.', [
      [0.5, 'A. Mã hoá hai lần: v5 để vé ngoài phần mã hoá. PCBC: v5 dùng chế độ chuẩn, kiểm tra toàn vẹn riêng.'],
      [0.5, 'A. Khoá phiên dùng nhiều lần: v5 thêm Subkey. Dò mật khẩu ngoại tuyến: v5 thêm tiền xác thực.'],
      [0.5, 'B. 8 × 7/2 = 28 khoá.'],
      [0.5, 'B. V5 cho tổ chức các miền theo phân cấp, đi qua miền trung gian nên không cần khoá cho mọi cặp.']]],
    ['A. Trình bày Diffie-Hellman với q = 23, α = 5, A chọn 4, B chọn 3.\nB. Kẻ đứng giữa tấn công thế nào, chứng chỉ giúp gì?', [
      [0.5, 'A. A gửi 5^4 mod 23 = 4; B gửi 5^3 mod 23 = 10.'],
      [0.5, 'A. Khoá chung: 10^4 mod 23 = 18 và 4^3 mod 23 = 18.'],
      [0.5, 'B. Kẻ đứng giữa thay giá trị của mỗi bên bằng của mình, có một khoá với A và một khoá với B nên đọc được hết.'],
      [0.5, 'B. Mỗi bên ký lên giá trị của mình, bên kia kiểm tra chữ ký bằng khoá công khai trong chứng chỉ do CA ký, nên phát hiện được giá trị giả.']]],
    ['A. Phân biệt phiên và kết nối TLS, mỗi loại nêu ba tham số.\nB. Change Cipher Spec tác động tới trạng thái chờ và hiện hành ra sao?', [
      [0.5, 'A. Phiên là thoả thuận dùng cho nhiều kết nối, có mã phiên, cipher spec, master secret, chứng chỉ bên kia.'],
      [0.5, 'A. Kết nối là một đường truyền tạm thời thuộc một phiên, có số ngẫu nhiên, khoá mỗi chiều, IV, số thứ tự.'],
      [0.5, 'B. Trong lúc bắt tay, tham số mới nằm ở trạng thái chờ, chưa dùng.'],
      [0.5, 'B. Gửi Change Cipher Spec thì chép trạng thái ghi chờ thành hiện hành; nhận được thì chép trạng thái đọc chờ thành hiện hành.']]],
    ['A. certificate_verify và finished dùng để làm gì?\nB. Từ pre_master_secret sinh ra sáu khoá thế nào?', [
      [0.5, 'A. certificate_verify là chữ ký trên mã băm của các bản tin trước và master_secret, chứng tỏ máy khách có khoá riêng ứng với chứng chỉ.'],
      [0.5, 'A. finished chứa mã băm của mọi bản tin bắt tay, là bản tin đầu tiên dùng khoá mới, phát hiện việc sửa bản tin bắt tay.'],
      [0.5, 'B. Tính master_secret từ pre_master_secret và hai số ngẫu nhiên, rồi băm lặp với A, BB, CCC để có key_block.'],
      [0.5, 'B. Cắt theo thứ tự: MAC secret, write key, IV; mỗi loại client trước, server sau.']], 'tls.html']
  ]
];

// Bài tập theo bối cảnh: các câu trong một bộ dùng chung tình huống ở "mo"
const BOI_CANH = [
  {
    ten: 'Trường đại học dùng Kerberos',
    mo: `Trường đại học A dùng Kerberos v4 cho 3000 sinh viên, 200 máy trạm ở phòng máy và 15 máy chủ dịch vụ.
• Vé cấp vé có hạn 8 giờ, vé dịch vụ có hạn 8 giờ. Bộ xác thực chỉ được chấp nhận trong 5 phút.
• Sáng nay Lan đăng nhập lúc 8:00 ở phòng máy. Lan in bài 4 lần, mở thư 6 lần và lấy tệp ở máy chủ lưu trữ 2 lần, tất cả trước 11:00.
• Nam ngồi máy bên cạnh, chép được mọi gói tin đi qua mạng của phòng.
• Trường A vừa liên kết với trường B, cũng dùng Kerberos. Sắp tới sẽ có thêm 4 trường nữa.`,
    tn: [
      ['Trong buổi sáng, máy của Lan phải hỏi AS và TGS mỗi bên mấy lần?', ['AS 1 lần, TGS 3 lần', 'AS 1 lần, TGS 12 lần', 'AS 3 lần, TGS 3 lần', 'AS 12 lần, TGS 1 lần'], 'AS một lần mỗi phiên đăng nhập, TGS một lần mỗi loại dịch vụ: in, thư, lưu trữ. Vé còn hạn nên không phải xin lại.'],
      ['Lan phải tạo bao nhiêu bộ xác thực?', ['15', '12', '3', '4'], '3 cái gửi TGS và 12 cái gửi máy chủ dịch vụ (4 + 6 + 2). Bộ xác thực chỉ dùng một lần. 12 là quên phần gửi TGS.'],
      ['Nam chép gói tin bước 5 của Lan lúc 9:00 và gửi lại lúc 10:00 từ máy mình, giả địa chỉ của Lan. Kết quả là gì?', ['Bị từ chối vì nhãn thời gian trong bộ xác thực quá cũ', 'Được chấp nhận vì vé còn hạn tới 16:00', 'Bị từ chối vì vé đã dùng một lần', 'Được chấp nhận nhưng chỉ xem được, không in được'], 'Vé còn hạn, nhưng bộ xác thực chỉ có giá trị 5 phút. Nam không có khoá phiên nên không tạo được cái mới.', 'kerberos.html'],
      ['Liên kết tất cả 6 trường, cặp nào cũng tin nhau, theo cách của v4 thì cần bao nhiêu khoá chung?', ['15', '30', '6', '36'], '6 × 5/2 = 15.']
    ],
    tl: [
      ['Nam chép được bản tin 2 của Lan. Nam có thể làm gì với nó, và nhà trường nên làm gì?', ['Bản tin 2 mã hoá bằng K_c tính từ mật khẩu của Lan.', 'Nam thử từng mật khẩu trong từ điển, tính ra K_c rồi giải mã, cho tới khi ra nội dung có nghĩa.', 'Việc thử diễn ra trên máy của Nam nên AS không phát hiện được.', 'Nên bắt buộc mật khẩu mạnh, và chuyển sang v5 với tiền xác thực để không ai tuỳ ý xin được bản tin 2.']],
      ['Vì sao trường không cài mật khẩu của sinh viên lên cả 15 máy chủ cho đơn giản?', ['Mỗi máy chủ giữ mật khẩu là một chỗ có thể bị lộ, lộ một máy là mất mật khẩu của 3000 người.', 'Đổi mật khẩu phải cập nhật ở 15 nơi.', 'Sinh viên phải nhập mật khẩu lại ở từng dịch vụ.', 'Kerberos giữ mật khẩu ở một chỗ, máy chủ chỉ cần một khoá riêng để mở vé.']],
      ['Lan muốn dùng thư viện số ở trường B. Trình bày các bước và khoá bảo vệ từng vé.', ['Hai trường phải có khoá chung giữa hai máy chủ Kerberos.', 'Lan dùng vé cấp vé của trường A, xin TGS trường A vé cho TGS trường B. Vé này khoá bằng khoá chung của hai trường.', 'TGS trường B mở vé, rồi cấp vé cho thư viện số, khoá bằng khoá riêng của máy chủ thư viện.', 'Lan trình vé cho máy chủ thư viện. Mật khẩu của Lan không gửi sang trường B.'], 'kerberos.html'],
      ['Một nhóm nghiên cứu cần chạy chương trình 3 ngày liền và chương trình phải đọc tệp thay người dùng. V4 gặp khó ở đâu, v5 giúp gì?', ['V4 giới hạn thời hạn vé khoảng 21 giờ, nên vé hết hạn giữa chừng.', 'V5 dùng Times với giờ bắt đầu và kết thúc tuỳ ý, có thể gia hạn.', 'V4 không cho máy chủ thay mặt người dùng gọi máy chủ khác.', 'V5 có chuyển tiếp xác thực: xin bằng Options, được chấp nhận thì ghi trong Flags.']]
    ]
  },
  {
    ten: 'Trang ngân hàng dùng TLS',
    mo: `Ngân hàng M mở trang giao dịch qua HTTPS, dùng TLS như trong tài liệu môn học.
• Bộ mã đang dùng: trao đổi khoá Ephemeral Diffie-Hellman ký bằng RSA, MAC dùng SHA-1.
• Chứng chỉ của trang do CA tên Z cấp, Z được Y chứng nhận, Y được gốc V chứng nhận. Trình duyệt của khách cài sẵn khoá công khai của V.
• Trình duyệt mở 6 kết nối song song để tải một trang, tất cả thuộc cùng một phiên.
• Khách hàng doanh nghiệp phải dùng chứng chỉ của mình để đăng nhập.
• Hùng điều khiển được bộ phát WiFi ở quán cà phê, nên xem và sửa được mọi gói tin của khách ngồi ở đó.`,
    tn: [
      ['Trình duyệt kiểm tra chứng chỉ của trang M bằng chuỗi nào?', ['V<<Y>> Y<<Z>> Z<<M>>', 'M<<Z>> Z<<Y>> Y<<V>>', 'Z<<M>> Y<<Z>> V<<Y>>', 'V<<M>>'], 'Bắt đầu từ V vì trình duyệt tin sẵn V, rồi lần lượt lấy khoá của Y, Z và M.', 'x509.html'],
      ['Tải một trang với 6 kết nối cùng phiên. Phải thống nhất master_secret mấy lần, và có bao nhiêu bộ khoá kết nối?', ['1 lần và 6 bộ', '6 lần và 6 bộ', '1 lần và 1 bộ', '6 lần và 1 bộ'], 'master_secret thuộc phiên, dùng chung. Mỗi kết nối có số ngẫu nhiên riêng nên sinh ra bộ khoá riêng.'],
      ['Hùng sửa một byte trong một bản ghi đã mã hoá. Điều gì xảy ra?', ['Bên nhận gửi bad_record_mac và cắt kết nối', 'Bên nhận sửa lại được nhờ MAC', 'Bên nhận không hay biết, dữ liệu bị sai', 'Bên nhận gửi close_notify rồi truyền tiếp'], 'Giải mã xong, MAC tính lại không khớp. MAC chỉ phát hiện, không sửa lỗi, và lỗi này là fatal.'],
      ['Khách hàng doanh nghiệp đăng nhập bằng chứng chỉ. So với khách thường, bắt tay có thêm những bản tin nào?', ['certificate_request, certificate của khách, certificate_verify', 'server_key_exchange, server_hello_done', 'certificate của máy chủ, client_key_exchange', 'Chỉ thêm certificate_verify'], 'Máy chủ yêu cầu, khách gửi chứng chỉ rồi ký để chứng tỏ có khoá riêng. Các bản tin còn lại lần nào cũng có.', 'tls.html']
    ],
    tl: [
      ['Hùng dựng một trang giả và chuyển khách sang đó. Vì sao trình duyệt phát hiện được?', ['Trang giả không có chứng chỉ mang tên ngân hàng do CA đáng tin ký, nên chuỗi không dẫn về V.', 'Nếu Hùng gửi chứng chỉ thật của ngân hàng thì kiểm tra chuỗi vẫn đúng, vì chứng chỉ là công khai.', 'Nhưng Hùng không có khoá riêng của ngân hàng nên không ký được server_key_exchange.', 'Trình duyệt kiểm tra chữ ký bằng khoá trong chứng chỉ, thấy sai và dừng bắt tay.'], 'tls.html'],
      ['Hùng sửa client_hello, xoá các bộ mã mạnh để ép dùng bộ mã yếu. Bước nào phát hiện và vì sao?', ['client_hello gửi ở dạng rõ nên Hùng sửa được mà chưa bị phát hiện ngay.', 'Bản tin finished chứa mã băm của mọi bản tin bắt tay và master_secret.', 'Máy khách băm bản gốc, máy chủ băm bản đã sửa, nên hai mã băm khác nhau.', 'Kiểm tra finished thất bại thì bắt tay bị huỷ. Hùng không sửa được finished vì không có master_secret.'], 'tls.html'],
      ['Ngân hàng định đổi sang Anonymous DH cho nhanh vì đỡ phải mua chứng chỉ. Hãy giải thích vì sao không nên.', ['Anonymous DH không gửi chứng chỉ và không ký tham số.', 'Khách không biết giá trị DH nhận được là của ngân hàng hay của người khác.', 'Hùng ở giữa thay giá trị của hai bên, có khoá chung với từng bên nên đọc và sửa được giao dịch.', 'Ephemeral DH vẫn tạo khoá mới mỗi lần mà có chữ ký, nên giữ nguyên cách đang dùng.'], 'tls.html'],
      ['Khoá riêng của ngân hàng bị nghi lộ. Ngân hàng, CA và trình duyệt phải làm gì?', ['Ngân hàng báo CA Z, tạo cặp khoá mới và xin chứng chỉ mới.', 'CA đưa số sê-ri của chứng chỉ cũ và ngày thu hồi vào CRL, rồi ký CRL.', 'Trình duyệt xem CRL, thấy số sê-ri đó thì từ chối, dù chứng chỉ còn hạn.', 'Các phiên cũ dùng Ephemeral DH không bị đọc lại, vì khoá riêng chỉ dùng để ký, còn bí mật DH tạo mới mỗi lần.']]
    ]
  }
];
