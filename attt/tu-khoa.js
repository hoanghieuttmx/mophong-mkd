// Bảng từ khoá Anh – Việt, mỗi dòng: phần | từ tiếng Anh; các cách viết khác | nghĩa. Dùng cho từ đánh dấu *…* trong cau-hoi-en.js,
// bảng "Từ khoá" ở trang học và thẻ ghi nhớ. Số ít hay số nhiều đều nhận, không cần ghi riêng.
const TU_KHOA = `
1 | symmetric encryption; symmetric key | mã hoá đối xứng, khoá đối xứng
1 | public-key encryption | mã hoá khoá công khai
1 | secret key; shared secret key; shared key | khoá bí mật chung
1 | key distribution; symmetric key distribution; key distribution technique; distributing a symmetric key | phân phối khoá
1 | physical delivery; physically deliver; physically delivers; physically delivered | giao tận tay
1 | third party; trusted third party | bên thứ ba được tin cậy
1 | old key | khoá cũ
1 | new key | khoá mới
1 | subsequent key | khoá về sau
1 | encrypted connection; encrypted link | kết nối đã mã hoá
1 | link encryption; link | mã hoá liên kết
1 | end-to-end encryption; end-to-end | mã hoá đầu cuối
1 | permanent key; long-term key | khoá dài hạn
1 | session key; one-time session key | khoá phiên
1 | key distribution center | trung tâm phân phối khoá
1 | single point of failure | một chỗ hỏng là cả hệ hỏng
1 | compromised | bị lộ, bị chiếm
1 | changed frequently; frequent key change | đổi thường xuyên
1 | replay attack; replay; replayed; sends it again; resends it; retransmits | tấn công phát lại, gửi lại
1 | captures; copies a valid message | bắt được, chép được
1 | countermeasure | cách chống
1 | timestamp | nhãn thời gian
1 | synchronized | đã đồng bộ (đồng hồ)
1 | nonce | số ngẫu nhiên dùng một lần
1 | challenge/response | hỏi và đáp
1 | sequence number | số thứ tự
1 | concatenation | ghép nối (ký hiệu ‖)
1 | notation | ký hiệu
1 | n(n − 1)/2; each pair | số cặp trong n máy hoặc n miền, mỗi cặp một khoá
1 | hash; hash value; hashes | mã băm
1 | MAC; message authentication code | mã xác thực thông điệp
1 | digital signature; signature; valid signature; valid digital signature | chữ ký số
1 | nonrepudiation | chống chối bỏ
1 | cryptographic system | hệ mật mã
1 | ciphertext | bản mã
1 | plaintext; in the clear; plaintext transmission | bản rõ, để ở dạng rõ
2 | Kerberos; Kerberos v4 | dịch vụ xác thực Kerberos
2 | workstation | máy trạm
2 | application server | máy chủ dịch vụ
2 | trust; trusts; trusted | tin cậy
2 | threat | mối đe doạ
2 | impersonation; impersonating; impersonate | mạo danh
2 | eavesdropping; eavesdropper | nghe lén, kẻ nghe lén
2 | forge; forged | giả mạo
2 | network address | địa chỉ mạng
2 | password | mật khẩu
2 | derived from the password | tính ra từ mật khẩu
2 | enter the password; many times | nhập mật khẩu (nhiều lần)
2 | credentials | thông tin chứng minh quyền của người dùng
2 | centralized authentication server; authentication server | máy chủ xác thực (tập trung), AS
2 | ticket-granting server; TGS; contact the TGS | máy chủ cấp vé, TGS
2 | AS; contact the AS | máy chủ xác thực, AS
2 | ticket | vé
2 | ticket-granting ticket; Ticket_tgs | vé cấp vé
2 | service-granting ticket; Ticket_v | vé dịch vụ
2 | inside the ticket | nằm trong vé
2 | outside the ticket | nằm ngoài vé
2 | authenticator | bộ xác thực
2 | owner; ownership | chủ, quyền sở hữu
2 | reusable | dùng lại được
2 | used only once; one-time | chỉ dùng một lần
2 | short lifetime | thời hạn ngắn
2 | expires; expired; not expired | hết hạn
2 | authentication; authenticates the server | xác thực
2 | mutual authentication | xác thực lẫn nhau
2 | not authenticated; no authentication | không được xác thực
2 | simple authentication dialogue | hội thoại xác thực đơn giản (hội thoại 1)
2 | more secure authentication dialogue | hội thoại bảo mật hơn (hội thoại 2)
2 | message 2 | bản tin 2: AS trả lời máy khách
2 | TS_5 + 1 | nhãn thời gian cộng 1, V gửi lại để chứng minh mình
2 | purpose | mục đích
2 | frequency | tần suất, bao lâu một lần
2 | authentication service exchange | trao đổi với AS để lấy vé cấp vé
2 | ticket-granting service exchange | trao đổi với TGS để lấy vé dịch vụ
2 | client/server authentication exchange | trao đổi với máy chủ để dùng dịch vụ
2 | once per user logon session | một lần mỗi phiên đăng nhập
2 | once per type of service | một lần mỗi loại dịch vụ
2 | once per service session | một lần mỗi phiên dịch vụ
2 | K_c | khoá tính từ mật khẩu người dùng
2 | K_tgs; encrypted with K_tgs | khoá dài hạn của TGS
3 | realm | miền Kerberos
3 | interrealm authentication; interrealm | xác thực liên miền
3 | interrealm key | khoá liên miền
3 | share a secret key | có chung một khoá bí mật
3 | local TGS | TGS của miền mình
3 | remote TGS | TGS của miền kia
3 | prerequisite | điều kiện cần có trước
3 | requests service | yêu cầu dịch vụ
3 | Kerberos v5 | Kerberos bản 5
3 | environmental shortcoming | nhược điểm môi trường
3 | technical deficiency | nhược điểm kỹ thuật
3 | encryption system dependence | phụ thuộc thuật toán mã hoá (DES)
3 | encryption type identifier | mã ghi loại thuật toán
3 | DES | thuật toán mã hoá DES
3 | Internet protocol dependence | phụ thuộc địa chỉ IP
3 | message byte ordering | thứ tự byte của bản tin
3 | ASN.1 | cú pháp mô tả bản tin thống nhất
3 | BER | quy tắc mã hoá thành byte thống nhất
3 | ticket lifetime | thời hạn vé
3 | start time | giờ bắt đầu
3 | end time; expiration time | giờ kết thúc, giờ hết hạn
3 | renewable | gia hạn được
3 | authentication forwarding | chuyển tiếp xác thực
3 | on behalf of | thay mặt
3 | double encryption | mã hoá hai lần
3 | PCBC encryption; PCBC | chế độ mã hoá PCBC không chuẩn
3 | CBC mode | chế độ móc nối khối CBC
3 | subsession key; Subkey | khoá phiên phụ
3 | password attack; password guessing; guesses the password | tấn công đoán mật khẩu
3 | dictionary | từ điển các mật khẩu hay gặp
3 | offline | ngoại tuyến, làm trên máy mình
3 | strong password | mật khẩu mạnh
3 | weak password | mật khẩu yếu
3 | preauthentication | tiền xác thực
3 | Options | các tính năng máy khách xin cho vé
3 | Flags | các tính năng vé đã được cấp
3 | granted | được chấp nhận, được cấp
3 | Times | bộ mốc thời gian của vé
3 | fresh | mới, không phải bản phát lại
3 | hierarchy | phân cấp
3 | intermediate realm | miền trung gian
4 | public announcement | công bố công khai
4 | public key; public keys; Bob's public key | khoá công khai
4 | private key | khoá riêng
4 | key pair | cặp khoá
4 | certificate; public-key certificate | chứng chỉ khoá công khai
4 | certificate authority; CA; trusted CA | bên cấp chứng chỉ
4 | public key of the CA | khoá công khai của CA
4 | private key of the CA | khoá riêng của CA
4 | identifier | định danh
4 | sign; signs; signed; digitally sign | ký
4 | verify; verifies | kiểm tra
4 | compares | so sánh
4 | integrity | toàn vẹn, không bị sửa
4 | confidentiality; confidential | giữ kín nội dung
4 | not guaranteed | không được bảo đảm
4 | Diffie-Hellman; Diffie-Hellman key exchange | trao đổi khoá Diffie-Hellman
4 | public value; DH public value | giá trị công khai
4 | private value | số bí mật của mỗi bên
4 | man-in-the-middle attack | tấn công kẻ đứng giữa
4 | replace; replaces | thay bằng giá trị khác
4 | read and modify | đọc và sửa
4 | slow | chậm
4 | fast; faster | nhanh
5 | X.509 | chuẩn chứng chỉ X.509
5 | X.509 v2; v2 | X.509 bản 2
5 | X.509 version 3; v3 | X.509 bản 3
5 | directory service; public directory | dịch vụ thư mục
5 | certificate format | khuôn dạng chứng chỉ
5 | field | trường
5 | version | phiên bản
5 | serial number | số sê-ri
5 | signature algorithm identifier | mã thuật toán ký
5 | issuer; issuer name | bên cấp
5 | period of validity | thời hạn hiệu lực
5 | subject; subject name | chủ thể, chủ chứng chỉ
5 | subject's public-key information | khoá công khai của chủ thể
5 | unique identifier | mã phân biệt
5 | reused | bị dùng lại
5 | unforgeable | không giả mạo được
5 | valid | hợp lệ
5 | invalid | không hợp lệ
5 | CA hierarchy | cây phân cấp các CA
5 | certification path; chain of certificates | chuỗi chứng thực
5 | trusted copy | bản khoá đáng tin
5 | forward certificate | chứng chỉ xuôi: CA khác cấp cho mình
5 | reverse certificate | chứng chỉ ngược: mình cấp cho CA khác
5 | issuing certificates | cấp chứng chỉ
5 | revoked; revoked certificate | bị thu hồi
5 | revoked but not expired | bị thu hồi nhưng chưa hết hạn
5 | CRL; certificate revocation list | danh sách chứng chỉ bị thu hồi
5 | revocation date | ngày thu hồi
5 | this update date | ngày cập nhật này
5 | next update date | ngày cập nhật kế tiếp
5 | rejected; rejects | từ chối
5 | no longer certified | không còn được chứng nhận
5 | CA's certificate | chứng chỉ của chính CA
5 | extension; extension mechanism | phần mở rộng
5 | critical; criticality indicator | quan trọng, không được bỏ qua
5 | noncritical | không quan trọng, được bỏ qua
5 | recognize | nhận ra, hiểu
5 | security policy | chính sách bảo mật
5 | scope of use | phạm vi sử dụng
5 | e-mail address; e-mail addresses | địa chỉ email
5 | URL | địa chỉ web
5 | key and policy information | thông tin khoá và chính sách
5 | subject and issuer attributes | thuộc tính chủ thể và bên cấp
5 | certification path constraints | ràng buộc đường dẫn chứng thực
5 | basic constraints | ràng buộc cơ bản: có được làm CA không
6 | TLS; SSL/TLS | bảo mật tầng giao vận
6 | TCP | giao thức giao vận TCP
6 | protocol stack | chồng giao thức
6 | protocol | giao thức
6 | reliable | tin cậy: đủ và đúng thứ tự
6 | web traffic security; traffic | bảo vệ lưu lượng web
6 | network layer | tầng mạng
6 | transport layer | tầng giao vận
6 | application layer | tầng ứng dụng
6 | IPsec | bảo mật ở tầng mạng
6 | S/MIME | bảo mật thư điện tử
6 | transparent; without modifying | trong suốt, không phải sửa ứng dụng
6 | general purpose | dùng chung cho nhiều ứng dụng
6 | tailored | may đo theo nhu cầu
6 | passive attack | tấn công thụ động
6 | active attack | tấn công chủ động
6 | vulnerability | lỗ hổng
6 | TLS architecture | kiến trúc TLS
6 | TLS Record Protocol; Record Protocol | giao thức bản ghi
6 | not run on top of | không chạy bên trên
6 | Handshake Protocol; handshake; TLS handshake | giao thức bắt tay
6 | negotiates; negotiation | thoả thuận
6 | Change Cipher Spec; Change Cipher Spec Protocol | giao thức đổi sang bộ khoá mới
6 | Alert Protocol; alert | giao thức cảnh báo
6 | Heartbeat Protocol | giao thức kiểm tra còn kết nối
6 | application data | dữ liệu ứng dụng
6 | TLS session; session | phiên TLS
6 | TLS connection; connection | kết nối TLS
6 | association | mối liên kết (định nghĩa của phiên)
6 | transient | tạm thời (tính chất của kết nối)
6 | peer-to-peer | ngang hàng giữa hai đầu
6 | multiple connections; one session | nhiều kết nối chung một phiên
6 | session state | trạng thái phiên
6 | session identifier; session ID | mã phiên
6 | peer certificate | chứng chỉ của bên kia
6 | compression method | cách nén
6 | cipher spec | thuật toán mã hoá và MAC
6 | master secret; master_secret | bí mật chung của phiên
6 | is resumable | cờ cho dùng lại phiên
6 | connection state | trạng thái kết nối
6 | random value; server and client random | số ngẫu nhiên của hai bên
6 | write MAC secret | khoá MAC của bên gửi
6 | write key | khoá mã hoá của bên gửi
6 | client write key | khoá máy khách dùng để mã hoá
6 | server write key | khoá máy chủ dùng để mã hoá
6 | initialization vector; IV; write IV | giá trị khởi đầu cho CBC
6 | pending state | trạng thái chờ
6 | current state | trạng thái hiện hành
6 | different keys | các khoá khác nhau
7 | TLS record; encrypted record | bản ghi TLS
7 | order of operations | thứ tự các bước
7 | sender | bên gửi
7 | receiver | bên nhận
7 | fragmentation | phân mảnh
7 | compression | nén
7 | compressed fragment; compressed data | khối đã nén
7 | encrypt; encrypted; encryption; compressed and encrypted | mã hoá
7 | before encryption | trước khi mã hoá
7 | not encrypted | không mã hoá
7 | decrypt; decryption | giải mã
7 | decompress | giải nén
7 | reassemble | ghép lại
7 | reverse | làm ngược lại
7 | header; unencrypted header | tiêu đề (để rõ)
7 | type | loại bản ghi
7 | length | độ dài
7 | computed over | tính trên những gì
7 | HMAC | MAC dựa trên hàm băm
7 | detect; detects; detected; detection | phát hiện
7 | modification; changes one byte | sửa đổi dữ liệu
7 | deleted | bị xoá
7 | reordering; reordered | đảo thứ tự
7 | repeated pattern | chỗ lặp lại
7 | hash algorithm | thuật toán băm
7 | 20-byte MAC | MAC dài 20 byte
7 | MD5 | hàm băm cho 16 byte
7 | SHA-1 | hàm băm cho 20 byte
7 | single byte; one byte | một byte
7 | write state | trạng thái ghi
7 | read state | trạng thái đọc
7 | format; 2 bytes | khuôn dạng (Alert dài 2 byte)
7 | level; levels | mức
7 | code | mã lỗi
7 | warning | mức cảnh báo
7 | fatal | mức nghiêm trọng
7 | terminated immediately; immediately terminates | cắt ngay lập tức
7 | no new connections | không mở kết nối mới
7 | close_notify | báo sẽ không gửi thêm
7 | bad_record_mac | MAC của bản ghi sai
7 | unexpected_message | nhận bản tin không đúng lúc
7 | handshake_failure | bắt tay thất bại
7 | illegal_parameter | tham số không hợp lệ
7 | decompression_failure | giải nén thất bại
7 | no_certificate | không có chứng chỉ
7 | bad_certificate | chứng chỉ hỏng
7 | certificate_revoked | chứng chỉ đã bị thu hồi
7 | certificate_expired | chứng chỉ đã hết hạn
8 | phase | giai đoạn
8 | establish security capabilities | giai đoạn 1: thống nhất khả năng bảo mật
8 | server authentication and key exchange | giai đoạn 2: máy chủ xác thực và trao đổi khoá
8 | client authentication and key exchange | giai đoạn 3: máy khách xác thực và trao đổi khoá
8 | finish | giai đoạn 4: hoàn tất
8 | handshake message; additional messages | bản tin bắt tay
8 | client_hello | lời chào của máy khách
8 | server_hello | lời chào của máy chủ
8 | server_key_exchange | máy chủ đưa tham số khoá
8 | certificate_request | máy chủ yêu cầu chứng chỉ
8 | server_hello_done | máy chủ báo đã nói xong
8 | client certificate | chứng chỉ của máy khách
8 | client_key_exchange | máy khách đưa phần khoá của mình
8 | certificate_verify | máy khách ký để chứng minh là chủ chứng chỉ
8 | change_cipher_spec | báo chuyển sang khoá mới
8 | finished | mã băm đối chiếu cả quá trình bắt tay
8 | cipher suite | bộ mã
8 | new session | phiên mới
8 | resume | dùng lại phiên cũ
8 | lower | thấp hơn
8 | key exchange; key exchange method | cách trao đổi khoá
8 | not send a certificate; no certificate | không gửi chứng chỉ
8 | RSA | mã hoá khoá công khai RSA
8 | Fixed Diffie-Hellman; Fixed DH; fixed secret key | DH cố định, tham số nằm trong chứng chỉ
8 | Ephemeral Diffie-Hellman; Ephemeral DH | DH tạm thời, khoá mới mỗi lần
8 | Anonymous Diffie-Hellman; Anonymous DH | DH ẩn danh, không xác thực
8 | DH parameter | tham số Diffie-Hellman
8 | temporary; each time | tạm thời, tạo mới mỗi lần
8 | different secret | bí mật khác nhau
8 | pre_master_secret | bí mật ban đầu
8 | computes | tự tính ra
8 | ClientHello.random | số ngẫu nhiên của máy khách
8 | ServerHello.random | số ngẫu nhiên của máy chủ
8 | repeated hashing | băm lặp nhiều lần
8 | key_block | khối khoá để cắt ra sáu phần
8 | generated | được sinh ra
8 | first message | bản tin đầu tiên
8 | new algorithms and keys | thuật toán và khoá mới
8 | downgrade attack | tấn công ép dùng bộ mã yếu
8 | aborted | bị huỷ
8 | differ | khác nhau
8 | fake web site | trang web giả
8 | forward secrecy | lộ khoá riêng cũng không đọc được phiên cũ
`.trim().split('\n').map(d => { const [ch, en, vi] = d.split(' | '), [t, ...khac] = en.split('; '); return { ch: +ch, en: t, khac, vi }; });
// Tra một từ đã đánh dấu: không phân biệt hoa thường, nhận cả số nhiều
const TRA = {};
for (const t of TU_KHOA) for (const w of [t.en, ...t.khac]) TRA[w.toLowerCase()] = t;
const traTu = w => { w = w.toLowerCase(); return TRA[w] || TRA[w.replace(/ies$/, 'y')] || TRA[w.replace(/s$/, '')]; };
