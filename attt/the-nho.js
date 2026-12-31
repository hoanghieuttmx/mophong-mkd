// Thẻ thuật ngữ môn An toàn an ninh mạng, mỗi dòng: phần | mặt trước | mặt sau. Thẻ công thức lấy từ cong-thuc.js cùng thư mục.
// Mặt trước là mã của thẻ khi lưu tiến độ: sửa mặt trước thì thẻ đó tính lại từ đầu.
const THUAT_NGU = `
1 | Mã hoá đối xứng | Một khoá vừa mã hoá vừa giải mã. Nhanh, nhưng hai bên phải có chung khoá từ trước.
1 | Hàm băm | Rút dữ liệu bất kỳ thành chuỗi ngắn cố định. Sửa một bit là chuỗi đổi hẳn, không tính ngược được.
1 | MAC | Mã xác thực thông điệp: băm dữ liệu cùng khoá bí mật chung để biết dữ liệu không bị sửa.
1 | Tấn công phát lại (replay) | Chép gói tin hợp lệ rồi gửi lại sau. Không cần giải mã.
1 | Nonce | Số ngẫu nhiên dùng một lần. Bên kia phải trả lại đúng số đó thì biết câu trả lời là mới.
1 | Mã hoá liên kết và mã hoá đầu cuối | Liên kết: bảo vệ từng chặng. Đầu cuối: bảo vệ suốt từ máy gửi tới máy nhận.
1 | Bốn phương án phân phối khoá đối xứng | A đưa tận tay B; bên thứ ba đưa tận tay; dùng khoá cũ mã hoá khoá mới; bên thứ ba C gửi qua kết nối đã mã hoá.
1 | Vì sao không nên dùng khoá cũ để gửi khoá mới? | Lộ một khoá là lộ mọi khoá về sau.
2 | Kerberos | Dịch vụ xác thực tập trung của MIT, chỉ dùng mã hoá đối xứng, không tin máy trạm.
2 | Ba mối đe doạ Kerberos đối phó | Mạo danh người khác, đổi địa chỉ mạng của máy trạm, nghe lén rồi phát lại.
2 | AS | Authentication Server. Biết mật khẩu người dùng, cấp vé cấp vé một lần mỗi phiên đăng nhập.
2 | TGS | Ticket-Granting Server. Nhận vé cấp vé, cấp vé dịch vụ một lần mỗi loại dịch vụ.
2 | K_c | Khoá tính từ mật khẩu người dùng. Dùng để mở bản tin 2.
2 | Vé (ticket) | Khoá bằng khoá dài hạn của nơi nhận, chứa khoá phiên, tên, địa chỉ, thời hạn. Dùng nhiều lần.
2 | Bộ xác thực (authenticator) | Tên, địa chỉ và giờ hiện tại, mã hoá bằng khoá phiên. Máy khách tạo, dùng một lần.
2 | Khoá phiên có mấy bản, ở đâu? | Hai bản: một bản cho máy khách trong bản tin trả lời, một bản nằm trong vé cho nơi nhận.
2 | Bước 6 của Kerberos v4 | V gửi TS_5 + 1 mã hoá bằng K_(c,v) để chứng minh mình là máy chủ thật.
2 | Hội thoại 1 hỏng ở đâu? | Mật khẩu gửi ở dạng rõ, và phải nhập mật khẩu nhiều lần.
2 | Hội thoại 2 hỏng ở đâu? | Ai cầm vé cũng dùng được vé, và máy chủ không chứng minh mình là thật.
3 | Miền Kerberos (realm) | Máy chủ Kerberos, các máy khách và máy chủ dịch vụ do cùng một nơi quản trị.
3 | Điều kiện để xác thực liên miền | Hai máy chủ Kerberos có chung một khoá bí mật.
3 | Liên miền thêm gì so với một miền? | Thêm một vòng hỏi TGS: TGS nhà cấp vé cho TGS miền kia, TGS miền kia cấp vé cho máy chủ.
3 | Sáu nhược điểm môi trường của Kerberos v4 | Gắn với DES, gắn với IP, thứ tự byte, thời hạn vé, không chuyển tiếp xác thực, liên miền cần quá nhiều khoá.
3 | Bốn nhược điểm kỹ thuật của Kerberos v4 | Mã hoá hai lần, chế độ PCBC, khoá phiên dùng nhiều lần, bị dò mật khẩu.
3 | Tiền xác thực (pre-authentication) | Người dùng phải chứng tỏ biết mật khẩu rồi AS mới trả lời, để khó dò mật khẩu ngoại tuyến.
3 | Subkey | Khoá phụ riêng cho một lần kết nối, để gói của lần trước không dùng lại được.
3 | Options và Flags | Options: máy khách xin tính năng cho vé. Flags: những gì được chấp nhận, ghi trong vé.
3 | Times trong v5 | Giờ bắt đầu (from), giờ hết hạn (till), hạn gia hạn (rtime). Thay cho Lifetime.
3 | Dấu hiệu nhận ra bản tin v5 | Vé nằm ngoài phần mã hoá, có Realm, Times, Nonce, Options.
4 | Chữ ký số | Mã băm của thông điệp, mã hoá bằng khoá riêng của người ký. Kiểm tra bằng khoá công khai.
4 | CA | Certificate Authority, bên thứ ba đáng tin, ký xác nhận một khoá công khai thuộc về ai.
4 | Chứng chỉ khoá công khai | Định danh và khoá công khai của chủ, kèm chữ ký của CA. Không chứa khoá riêng.
4 | Diffie-Hellman | Hai bên trao giá trị công khai rồi tự tính ra cùng một khoá chung. Khoá chung không gửi qua mạng.
4 | Kẻ đứng giữa (man-in-the-middle) | Chen vào giữa, thay giá trị của hai bên bằng của mình rồi đọc và sửa được hết.
4 | Muốn gửi bí mật cho Bob thì dùng khoá nào? | Khoá công khai của Bob. Chỉ Bob mở được bằng khoá riêng.
4 | Chữ ký số khác MAC ở đâu? | Chữ ký chỉ một người tạo được, ai cũng kiểm tra được. MAC thì cả hai bên có khoá chung đều tạo được.
4 | Vì sao băm trước khi ký? | Mã hoá khoá công khai rất chậm, ký một chuỗi ngắn nhanh hơn nhiều.
5 | X.509 | Chuẩn khuôn dạng chứng chỉ khoá công khai, thuộc bộ X.500. Dùng trong S/MIME, IPsec, SSL/TLS.
5 | Bảy trường của X.509 v1 | Phiên bản, số sê-ri, thuật toán ký, CA cấp, thời hạn, chủ thể, khoá công khai của chủ thể.
5 | X.509 v2 và v3 thêm gì? | V2: mã phân biệt của CA và của chủ thể. V3: phần mở rộng.
5 | X<<W>> | Chứng chỉ của W do X cấp. Có khoá của X thì lấy được khoá của W.
5 | Chứng chỉ xuôi và ngược | Xuôi: CA khác cấp cho mình. Ngược: mình cấp cho CA khác.
5 | CRL | Danh sách chứng chỉ bị thu hồi mà chưa hết hạn, do CA ký. Mỗi mục có số sê-ri và ngày thu hồi.
5 | Ba lý do thu hồi chứng chỉ | Khoá riêng người dùng nghi lộ, CA không còn chứng nhận người đó, khoá riêng của CA nghi lộ.
5 | Cờ critical | Không hiểu phần mở rộng này thì phải từ chối chứng chỉ.
5 | Basic constraints | Cho biết chủ chứng chỉ có được làm CA không, và chuỗi phía sau dài tối đa bao nhiêu.
5 | Subject alternative name | Tên khác của chủ thể: tên miền, email, địa chỉ IP.
6 | TLS | Transport Layer Security, phát triển từ SSL, chạy trên TCP. Tài liệu trình bày bản 1.2, RFC 5246.
6 | Ba hướng bảo vệ lưu lượng web | Tầng mạng: IPsec. Tầng giao vận: SSL/TLS. Tầng ứng dụng: S/MIME, Kerberos.
6 | Phiên TLS | Thoả thuận bảo mật do Handshake tạo ra, dùng chung cho nhiều kết nối.
6 | Kết nối TLS | Một đường truyền tạm thời, thuộc đúng một phiên, có khoá riêng.
6 | Sáu tham số của phiên TLS | Mã phiên, chứng chỉ bên kia, cách nén, cipher spec, master secret, cờ dùng lại được.
6 | Bảy tham số của kết nối TLS | Số ngẫu nhiên hai bên, hai khoá MAC, hai khoá mã hoá, IV, số thứ tự.
6 | Client write key | Khoá máy khách dùng để mã hoá, máy chủ dùng để giải mã.
6 | Trạng thái chờ và hiện hành | Chờ (pending): khoá mới đã có nhưng chưa dùng. Hiện hành (current): đang dùng.
7 | Năm bước của Record Protocol | Phân mảnh, nén, gắn MAC, mã hoá, gắn tiêu đề.
7 | Số thứ tự trong MAC | Mỗi bên tự đếm, không gửi đi. Phát hiện bản ghi bị phát lại, xoá, đảo.
7 | Change Cipher Spec | Bản tin 1 byte, giá trị 1. Chép trạng thái chờ thành hiện hành.
7 | Alert | Bản tin 2 byte: mức (warning, fatal) và mã.
7 | Fatal | Cắt kết nối ngay, không mở thêm kết nối mới trên phiên đó.
7 | bad_record_mac | MAC không khớp: dữ liệu bị sửa hoặc giải mã sai. Mức fatal.
7 | close_notify | Báo sẽ không gửi thêm gì nữa. Mức warning.
7 | Kích thước MAC trong bản ghi | 0, 16 byte (MD5) hoặc 20 byte (SHA-1).
8 | Bốn giai đoạn bắt tay TLS | Chào và chọn thuật toán; máy chủ xác thực và đưa khoá; máy khách xác thực và đưa khoá; hoàn tất.
8 | Bốn bản tin bắt buộc trước giai đoạn hoàn tất | client_hello, server_hello, server_hello_done, client_key_exchange.
8 | Cipher suite | Cách trao đổi khoá cộng với CipherSpec (thuật toán mã hoá, thuật toán MAC và các cỡ).
8 | Khi nào cần server_key_exchange? | Anonymous DH, Ephemeral DH, và RSA khi khoá trong chứng chỉ chỉ dùng để ký.
8 | Ephemeral DH | Tham số tạo mới mỗi lần, có chữ ký RSA hoặc DSS. An toàn nhất trong ba cách DH.
8 | Fixed DH | Tham số nằm sẵn trong chứng chỉ, cùng một cặp máy luôn ra cùng một bí mật.
8 | Anonymous DH | Không chứng chỉ, không chữ ký. Bị kẻ đứng giữa tấn công.
8 | certificate_verify | Chữ ký của máy khách, chứng tỏ có khoá riêng ứng với chứng chỉ đã gửi.
8 | finished | Bản tin đầu tiên dùng khoá mới, chứa mã băm của mọi bản tin bắt tay.
8 | Ba đầu vào của master_secret | pre_master_secret, ClientHello.random, ServerHello.random.
8 | Thứ tự cắt key_block | Client MAC, server MAC, client key, server key, client IV, server IV.
`.trim().split('\n').map(d => { const [ch, truoc, sau] = d.split(' | '); return { ma: `${ch}:${truoc}`, ch: +ch, truoc, sau }; });
