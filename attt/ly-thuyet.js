// Lý thuyết môn An toàn an ninh mạng, mỗi phần một chuỗi. Cách viết giống ly-thuyet.js ở thư mục ngoài, thêm các kiểu dòng:
//   dòng chữ thường: một đoạn văn        % ten: chỗ đặt hình trong bản PDF, web bỏ qua
//   @3 tên: các bước đánh số tiếp từ 3
// Trong $…$, từ hai chữ cái trở lên được hiểu là tên (ID, Ticket), không phải tích các biến.
const LY_THUYET = [
String.raw`
Cả hai chương xoay quanh một câu hỏi: làm sao để hai máy chưa từng gặp nhau có chung một khoá bí mật, và biết chắc đầu bên kia đúng là người cần gặp? Kerberos trả lời cho mạng nội bộ của một tổ chức. Chứng chỉ X.509 và TLS trả lời cho Internet.
## Năm công cụ dùng trong mọi giao thức
| Công cụ | Làm được gì | Hình dung |
| Mã hoá đối xứng $E(K,M)$ | Một khoá $K$ vừa mã hoá vừa giải mã. Nhanh. Ai có $K$ cũng đọc được và tạo được | Hộp khoá có hai chìa giống hệt nhau |
| Mã hoá khoá công khai | Hai khoá đi thành cặp: khoá công khai cho mọi người biết, khoá riêng giữ kín. Chậm | Hòm thư: ai cũng bỏ thư vào được, chỉ chủ hòm mở được |
| Hàm băm $H(M)$ | Rút dữ liệu dài bao nhiêu cũng thành một chuỗi ngắn cố định. Sửa một bit là chuỗi đổi hẳn, không tính ngược được | Dấu vân tay của dữ liệu |
| MAC | Băm dữ liệu cùng một khoá bí mật chung. Chứng tỏ dữ liệu không bị sửa và do người có khoá gửi | Niêm phong mà chỉ hai bên biết cách làm |
| Chữ ký số | Băm dữ liệu rồi ký bằng khoá riêng. Ai cũng kiểm tra được bằng khoá công khai | Chữ ký tay, nhưng gắn chặt với nội dung |
- **Ký hiệu** $‖$ nghĩa là ghép nối: $A‖B$ là viết $B$ ngay sau $A$. $E(K,[X‖Y])$ là ghép $X$ với $Y$ rồi mã hoá cả khối bằng khoá $K$.
- **Tấn công phát lại (replay):** kẻ xấu chép nguyên một gói tin hợp lệ rồi gửi lại sau đó. Không cần giải mã được gói tin vẫn có thể gây hại, giống như photo lại một phiếu rút tiền.
- **Hai cách chống phát lại:** nhãn thời gian $TS$ (gói cũ quá thì bỏ, nhưng đồng hồ hai bên phải khớp) và nonce (số ngẫu nhiên dùng một lần, bên kia phải trả lại đúng số đó).
## Vì sao phân phối khoá lại khó
Mã hoá đối xứng nhanh và mạnh, nhưng hai bên phải có chung khoá từ trước. Gửi khoá qua mạng thì kẻ nghe lén cũng có. Mã hoá khoá đó trước khi gửi thì lại cần một khoá khác. Vì vậy độ an toàn của cả hệ phụ thuộc vào cách đưa khoá tới nơi, chứ không chỉ vào thuật toán mã hoá.
- **Phải giữ khoá khỏi bên thứ ba,** kể cả trong lúc chuyển giao.
- **Nên đổi khoá thường xuyên:** nếu một khoá bị lộ thì kẻ tấn công chỉ đọc được phần dữ liệu mã hoá bằng khoá đó.
## Bốn phương án đưa khoá cho A và B
| Phương án | Cách làm | Hợp với | Vướng ở đâu |
| 1. A đưa tận tay B | A chọn khoá, mang tới cho B | Mã hoá liên kết | Không làm nổi khi có nhiều cặp ở xa nhau |
| 2. Người thứ ba đưa tận tay | Bên thứ ba chọn khoá, mang tới cho cả A và B | Mã hoá liên kết | Như trên |
| 3. Dùng khoá cũ | Mã hoá khoá mới bằng khoá cũ rồi gửi qua mạng | Cả hai kiểu | Lộ một khoá là lộ mọi khoá về sau |
| 4. Trung tâm C đáng tin | A và B đều có đường mã hoá tới C, C gửi khoá mới cho cả hai | Mã hoá đầu cuối | Phải tin C, và C phải luôn hoạt động |
% khoa
- **Mã hoá liên kết** bảo vệ từng chặng giữa hai thiết bị nối trực tiếp. Số chặng ít và cố định, nên mang khoá tới tận nơi vẫn làm được.
- **Mã hoá đầu cuối** bảo vệ suốt từ máy gửi tới máy nhận. Với $n$ máy có tới $n(n-1)/2$ cặp: 1000 máy là 499 500 khoá. Không ai đi giao tay từng ấy khoá.
- **Vì sao phương án 3 nguy hiểm:** các khoá nối thành dây chuyền. Khoá số 5 lộ thì mở được gói chứa khoá số 6, từ đó mở được khoá số 7, cứ thế tiếp.
- **Vì sao phương án 4 thắng:** mỗi máy chỉ cần một khoá dài hạn với trung tâm. 1000 máy chỉ cần 1000 khoá thay vì gần nửa triệu. Khoá để hai máy nói chuyện thì trung tâm cấp mới mỗi khi cần. Kerberos là phương án 4 được làm thành hệ thống hoàn chỉnh.
? Vì sao phải thay khoá đối xứng thường xuyên?
> Để giới hạn lượng dữ liệu bị lộ nếu kẻ tấn công tìm ra một khoá.
> Khoá dùng càng lâu thì kẻ tấn công càng có nhiều bản mã để phân tích.
? Vì sao phương án 1 và 2 không dùng cho mã hoá đầu cuối?
> Số cặp máy cần khoá riêng tăng theo bình phương số máy, lại ở phân tán khắp nơi.
> Mỗi lần đổi khoá phải gặp trực tiếp, trong khi khoá cần đổi thường xuyên.
> Với mã hoá liên kết thì được, vì mỗi thiết bị chỉ trao khoá với thiết bị nối trực tiếp với nó.
? Phương án 3 và 4 khác nhau thế nào khi một khoá bị lộ?
> Phương án 3: kẻ tấn công giải mã được mọi khoá phân phối sau đó.
> Phương án 4: lộ một khoá phiên chỉ ảnh hưởng phiên đó, vì khoá phiên sau do trung tâm tạo mới, không được mã hoá bằng khoá phiên trước.
> Đổi lại, nếu trung tâm bị chiếm thì mất tất cả, nên phải bảo vệ trung tâm rất kỹ.
`,
String.raw`
## Bài toán
Trường có nhiều máy trạm ở phòng máy và nhiều máy chủ: in, thư, lưu tệp. Sinh viên ngồi máy nào cũng phải dùng được dịch vụ của mình, còn máy chủ phải biết chắc ai đang yêu cầu. Khó ở chỗ **không thể tin máy trạm**: người ngồi trước máy có toàn quyền với nó, nên lời máy trạm nói "tôi là An" không có giá trị.
- **Ba mối đe doạ:** ngồi vào máy rồi mạo danh người khác; đổi địa chỉ mạng của máy mình thành địa chỉ máy khác; nghe lén rồi phát lại gói tin.
- **Lời giải của Kerberos:** một máy chủ xác thực tập trung đứng ra bảo đảm cho cả hai phía. Chỉ dùng mã hoá đối xứng. Mỗi máy chủ dịch vụ khỏi phải tự giữ mật khẩu và tự làm giao thức đăng nhập.
| Ký hiệu | Là gì | Ai biết |
| $C$, $V$ | Máy khách, máy chủ dịch vụ | |
| $AS$, $TGS$ | Máy chủ xác thực, máy chủ cấp vé | |
| $K_c$ | Khoá tính từ mật khẩu người dùng | Người dùng và AS |
| $K_{tgs}$ | Khoá dài hạn của TGS | AS và TGS |
| $K_v$ | Khoá dài hạn của máy chủ dịch vụ | TGS và V (ở hội thoại 1 là AS và V) |
| $K_{c,tgs}$, $K_{c,v}$ | Khoá phiên, tạo mới mỗi lần | Hai bên ghi ở chỉ số |
| $AD_c$ | Địa chỉ mạng của máy khách | Ai cũng biết |
Cách hiểu Kerberos dễ nhất là đi từ bản đơn giản nhất, xem nó hỏng ở đâu, rồi vá dần.
## Hội thoại 1: một máy chủ, một tấm vé
@ Ba bước, vé là $Ticket=E(K_v,[ID_c‖AD_c‖ID_v])$
> $C→AS$: $ID_c‖P_c‖ID_v$. "Tôi là An, mật khẩu đây, cho tôi dùng máy in."
> $AS→C$: $Ticket$. AS đúng mật khẩu thì phát vé. Vé khoá bằng $K_v$ nên An cầm mà không đọc hay sửa được.
> $C→V$: $ID_c‖Ticket$. Máy in mở vé bằng $K_v$. Mở được và nội dung khớp thì vé chắc chắn do AS phát.
- **Vì sao vé chứa** $AD_c$: để người khác nhặt được vé cũng không dùng được từ máy khác.
- **Vì sao vé chứa** $ID_v$: để máy chủ biết vé này dành cho mình và đã giải mã đúng.
- **Hỏng chỗ 1:** mật khẩu đi qua mạng ở dạng rõ, ai nghe lén cũng lấy được.
- **Hỏng chỗ 2:** phải nhập mật khẩu quá nhiều lần. Dù vé dùng lại được thì mỗi dịch vụ mới vẫn phải nhập lại một lần.
## Hội thoại 2: thêm quầy cấp vé TGS
Ý tưởng giống khu vui chơi. Ở cổng, bạn trình giấy tờ một lần để lấy vòng tay (vé cấp vé, $Ticket_{tgs}$). Muốn chơi trò nào thì đưa vòng tay cho quầy vé để lấy vé trò đó ($Ticket_v$), không phải trình giấy tờ lại.
@ Năm bước
> $C→AS$: $ID_c‖ID_{tgs}$. Không gửi mật khẩu.
> $AS→C$: $E(K_c,Ticket_{tgs})$. Chỉ người biết mật khẩu mới tính được $K_c$ để mở.
> $C→TGS$: $ID_c‖ID_v‖Ticket_{tgs}$.
> $TGS→C$: $Ticket_v$.
> $C→V$: $ID_c‖Ticket_v$.
- **Mật khẩu không bao giờ đi qua mạng.** AS không hỏi "mật khẩu là gì" mà gửi một hộp khoá bằng mật khẩu. Mở được hộp tức là biết mật khẩu.
- **Nhập mật khẩu một lần** cho cả phiên đăng nhập, vì vé cấp vé dùng lại được.
- Vé giờ có thêm $TS$ và $Lifetime$ để biết phát lúc nào, dùng được bao lâu.
- **Còn hỏng chỗ 1:** ai cầm vé cũng dùng được vé, chỉ cần giả địa chỉ $AD_c$. Hạn vé ngắn thì người dùng phải nhập mật khẩu hoài, hạn dài thì kẻ nghe lén có nhiều thời gian để phát lại.
- **Còn hỏng chỗ 2:** máy chủ không chứng minh mình là thật. Máy chủ giả cứ nhận vé, không cần mở được, rồi gạt người dùng đưa dữ liệu.
## Kerberos v4: khoá phiên và bộ xác thực
Vá chỗ 1: đi kèm vé là một **khoá phiên**. Muốn dùng vé phải chứng tỏ mình biết khoá phiên, bằng cách mã hoá tên mình và giờ hiện tại thành một **bộ xác thực** (authenticator). Vá chỗ 2: máy chủ cũng phải chứng tỏ mở được vé.
% kerberos
@ Giai đoạn a: lấy vé cấp vé, một lần mỗi phiên đăng nhập
> $C→AS$: $ID_c‖ID_{tgs}‖TS_1$. Xin vé để nói chuyện với TGS. $TS_1$ cho AS biết yêu cầu này là mới.
> $AS→C$: $E(K_c,[K_{c,tgs}‖ID_{tgs}‖TS_2‖Lifetime_2‖Ticket_{tgs}])$. AS tạo khoá phiên $K_{c,tgs}$ và đưa cho hai người: một bản để ngoài vé cho C, một bản nằm trong vé cho TGS.
@3 Giai đoạn b: lấy vé dịch vụ, một lần mỗi loại dịch vụ
> $C→TGS$: $ID_v‖Ticket_{tgs}‖Authenticator_c$. TGS mở vé bằng $K_{tgs}$, lấy ra $K_{c,tgs}$, dùng nó mở bộ xác thực, rồi so tên và địa chỉ ở hai nơi, xem $TS_3$ có còn mới không.
> $TGS→C$: $E(K_{c,tgs},[K_{c,v}‖ID_v‖TS_4‖Ticket_v])$. Lặp lại đúng mẹo cũ: khoá phiên $K_{c,v}$ có một bản cho C, một bản trong vé cho V.
@5 Giai đoạn c: dùng dịch vụ, một lần mỗi phiên dịch vụ
> $C→V$: $Ticket_v‖Authenticator_c$. Bộ xác thực lần này là mới, mã hoá bằng $K_{c,v}$ và chứa $TS_5$.
> $V→C$: $E(K_{c,v},[TS_5+1])$. Muốn trả lời được câu này phải biết $K_{c,v}$, mà khoá đó nằm trong vé khoá bằng $K_v$. Vậy chỉ V thật mới làm được.
## Phân biệt vé và bộ xác thực
| | Vé (ticket) | Bộ xác thực (authenticator) |
| Ai tạo | AS hoặc TGS | Máy khách |
| Khoá bằng | Khoá dài hạn của nơi nhận: $K_{tgs}$ hoặc $K_v$ | Khoá phiên: $K_{c,tgs}$ hoặc $K_{c,v}$ |
| Dùng mấy lần | Nhiều lần, tới khi hết hạn | Một lần |
| Sống bao lâu | Hàng giờ | Rất ngắn |
| Nói lên điều gì | "Ai cầm khoá phiên này là An" | "Tôi đang cầm khoá phiên đó, ngay lúc này" |
- **Vé có thể bị nghe lén, không sao.** Kẻ trộm vé không biết khoá phiên nên không tạo được bộ xác thực mới. Phát lại bộ xác thực cũ thì nhãn thời gian đã quá hạn.
- **Khoá phiên phải nằm trong vé** vì TGS và V không nhớ gì về C trước đó. Vé tự mang theo mọi thứ cần để kiểm tra.
- **Dễ nhầm:** $Authenticator_c$ ở bước 3 và ở bước 5 là hai thứ khác nhau, khác khoá và khác nhãn thời gian.
- **Mẹo nhớ khoá:** cái gì gửi cho C đọc thì khoá bằng khoá của C ($K_c$, rồi $K_{c,tgs}$). Vé cho ai thì khoá bằng khoá dài hạn của người đó.
? Người dùng nhập sai mật khẩu thì chuyện gì xảy ra?
> Máy trạm tính ra $K_c$ sai nên không giải mã được bản tin 2.
> Không lấy được $K_{c,tgs}$ và vé cấp vé, nên không đi tiếp được. Mật khẩu vẫn chưa hề đi qua mạng.
? Vì sao máy khách không sửa được vé của chính mình?
> Vé mã hoá bằng $K_{tgs}$ hoặc $K_v$, là khoá máy khách không biết.
> Sửa bừa thì nơi nhận giải mã ra nội dung vô nghĩa, so không khớp và từ chối.
? Kẻ tấn công chép được cả vé lẫn bộ xác thực ở bước 5 rồi gửi lại ngay, có qua được không?
> Bộ xác thực chứa $TS_5$, chỉ được chấp nhận trong khoảng rất ngắn, và chỉ dùng một lần nên máy chủ từ chối bản lặp.
> Nó còn chứa $AD_c$ nên gửi từ địa chỉ khác sẽ không khớp.
> Kể cả lọt qua thì kẻ tấn công vẫn không có $K_{c,v}$ để đọc phần trả lời đã mã hoá.
? Bước 6 để làm gì, vì sao là $TS_5+1$?
> Để máy khách biết máy chủ là thật (xác thực lẫn nhau).
> Chỉ máy có $K_v$ mới mở được vé lấy $K_{c,v}$, rồi mới đọc được $TS_5$.
> Cộng 1 để câu trả lời khác hẳn cái máy khách đã gửi, chứng tỏ bên kia thật sự đã giải mã chứ không gửi trả nguyên gói cũ.
`,
String.raw`
## Miền Kerberos (realm)
Một miền gồm một máy chủ Kerberos (có cả AS và TGS), các máy khách và các máy chủ dịch vụ do cùng một nơi quản trị. Ví dụ: mỗi trường đại học là một miền.
- Máy chủ Kerberos giữ định danh và mật khẩu đã băm của mọi người dùng trong miền.
- Máy chủ Kerberos có một khoá bí mật riêng với từng máy chủ dịch vụ trong miền.
## Xác thực liên miền
Sinh viên miền A muốn dùng máy chủ ở miền B. Miền B không biết sinh viên này, nhưng hai máy chủ Kerberos có chung một khoá bí mật. Nhờ đó TGS của A viết được một vé mà TGS của B mở được, giống như thư giới thiệu có con dấu mà nơi nhận nhận ra.
% lienmien
@ Bảy bước
> Máy khách xin AS miền A vé cho TGS miền A.
> AS miền A trả vé cho TGS miền A.
> Máy khách trình vé đó cho TGS miền A, xin vé cho TGS miền B.
> TGS miền A cấp vé cho TGS miền B, khoá bằng khoá chung của hai miền.
> Máy khách trình vé này cho TGS miền B, xin vé cho máy chủ cần dùng.
> TGS miền B mở được vé nhờ khoá chung nên tin miền A, rồi cấp vé cho máy chủ đó.
> Máy khách trình vé cho máy chủ ở miền B và dùng dịch vụ.
- **Mẹo nhớ:** liên miền chỉ thêm đúng một vòng hỏi TGS. Trong một miền là AS, TGS, V. Liên miền là AS, TGS nhà, TGS bạn, V.
- **TGS miền B đóng vai một máy chủ dịch vụ** của miền A. Vì vậy TGS miền A cấp vé cho nó y như cấp vé cho máy in.
- **Nhược điểm ở v4:** mỗi cặp miền phải có khoá riêng, $N$ miền cần $N(N-1)/2$ khoá. 10 miền cần 45 khoá, 100 miền cần 4950 khoá.
## Vì sao cần Kerberos v5
V5 (RFC 4120) sửa hai nhóm nhược điểm. Nhóm **môi trường** là chuyện v4 bị gắn chặt vào bối cảnh lúc nó ra đời. Nhóm **kỹ thuật** là chỗ thiết kế chưa tốt về mật mã.
| Nhược điểm môi trường của v4 | V5 sửa thế nào |
| Chỉ dùng thuật toán DES | Ghi kèm loại thuật toán, dùng được mọi thuật toán |
| Chỉ dùng địa chỉ IP | Ghi kèm loại và độ dài địa chỉ |
| Thứ tự byte tuỳ máy gửi, phải gắn nhãn | Thống nhất theo ASN.1 và BER |
| Hạn vé 8 bit, đơn vị 5 phút, tối đa khoảng 21 giờ | Ghi hẳn giờ bắt đầu và giờ kết thúc, dài bao nhiêu cũng được |
| Không chuyển tiếp được xác thực | Cho máy chủ thay mặt người dùng gọi tiếp máy chủ khác |
| Liên miền cần $N(N-1)/2$ khoá | Tổ chức phân cấp, đi qua miền trung gian |

| Nhược điểm kỹ thuật của v4 | Vì sao là vấn đề | V5 sửa thế nào |
| Mã hoá hai lần | Vé đã mã hoá lại bị bọc thêm một lớp $K_c$, tốn công vô ích | Để vé ra ngoài phần mã hoá |
| Chế độ PCBC | Không chuẩn, đổi chỗ hai khối bản mã có thể không bị phát hiện | Dùng chế độ chuẩn, kiểm tra toàn vẹn riêng |
| Một khoá phiên cho nhiều lần kết nối | Gói tin của lần trước có thể phát lại ở lần sau | Thêm $Subkey$ riêng cho từng lần |
| Dò mật khẩu ngoại tuyến | Ai cũng xin được bản tin 2 của người khác rồi thử mật khẩu tại nhà | Tiền xác thực: chứng tỏ biết mật khẩu rồi AS mới trả lời |
- **Chuyển tiếp xác thực** dùng khi nào: bạn bảo máy in in một tệp nằm trên máy chủ lưu trữ. Máy in phải thay mặt bạn lấy tệp đó, nên cần mang theo quyền của bạn.
- **Tính hạn 21 giờ:** 8 bit đếm được khoảng 256 nấc, mỗi nấc 5 phút: $256×5=1280$ phút, khoảng 21,3 giờ. Việc chạy lâu hơn một ngày sẽ hỏng giữa chừng.
- **Dò mật khẩu ngoại tuyến** chạy thế nào: kẻ tấn công gửi bản tin 1 mang tên nạn nhân, nhận về bản tin 2 khoá bằng $K_c$, rồi thử từng mật khẩu trong từ điển cho tới khi giải ra thứ có nghĩa. AS không hay biết vì việc thử diễn ra trên máy kẻ tấn công. Tiền xác thực làm việc này khó hơn chứ không xoá hẳn được, nên mật khẩu vẫn phải mạnh.
## Bản tin v5 khác v4 ở đâu
@ Sáu bản tin của v5
> $C→AS$: $Options‖ID_c‖Realm_c‖ID_{tgs}‖Times‖Nonce_1$
> $AS→C$: $Realm_c‖ID_c‖Ticket_{tgs}‖E(K_c,[K_{c,tgs}‖Times‖Nonce_1‖Realm_{tgs}‖ID_{tgs}])$
> $C→TGS$: $Options‖ID_v‖Times‖Nonce_2‖Ticket_{tgs}‖Authenticator_c$
> $TGS→C$: $Realm_c‖ID_c‖Ticket_v‖E(K_{c,tgs},[K_{c,v}‖Times‖Nonce_2‖Realm_v‖ID_v])$
> $C→V$: $Options‖Ticket_v‖Authenticator_c$
> $V→C$: $E(K_{c,v},[TS_2‖Subkey‖"Seq#"])$
| Trường mới | Để làm gì |
| $Options$, $Flags$ | Máy khách đề nghị qua $Options$ (vé chuyển tiếp được, gia hạn được). Cái nào được chấp nhận thì ghi vào $Flags$ trong vé |
| $Realm$ | Nói rõ thuộc miền nào |
| $Times$ | Thay $Lifetime$: từ lúc nào (from), tới lúc nào (till), gia hạn được tới lúc nào (rtime) |
| $Nonce$ | Số ngẫu nhiên máy khách gửi đi và phải nhận lại trong phần mã hoá, để biết câu trả lời là mới |
| $Subkey$, $"Seq#"$ | Khoá riêng cho lần kết nối này, và số thứ tự bắt đầu để phát hiện gói phát lại |
- **Cách nhận ra v5 trong đề thi:** thấy vé nằm ngoài dấu $E(…)$, hoặc thấy $Realm$, $Times$, $Nonce$, $Options$ thì là v5.
? Ở v5, vé nằm ngoài phần mã hoá thì có lộ gì không?
> Không. Bản thân vé đã mã hoá bằng $K_{tgs}$ hoặc $K_v$, người ngoài không đọc được.
> Khoá phiên đưa cho máy khách vẫn nằm trong phần mã hoá bằng $K_c$ hoặc $K_{c,tgs}$.
> Lớp mã hoá thêm của v4 chỉ tốn công tính toán mà không tăng an toàn đáng kể.
? Nonce và nhãn thời gian chống phát lại khác nhau thế nào?
> Nhãn thời gian: bên nhận tự xét gói mới hay cũ, nhưng đồng hồ hai bên phải gần khớp.
> Nonce: bên hỏi đặt ra một số chưa dùng bao giờ và chờ nhận lại đúng số đó. Không cần đồng hồ, nhưng phải có một lượt hỏi và đáp.
? Vì sao cần Subkey khi đã có khoá phiên?
> Một vé dùng được nhiều lần nên cùng một khoá phiên bảo vệ nhiều lần kết nối tới cùng máy chủ.
> Kẻ tấn công có thể lấy gói của lần trước chèn vào lần sau.
> Mỗi lần thoả thuận một Subkey thì gói cũ không giải mã đúng nữa.
`,
String.raw`
## Khoá công khai giải quyết gì, còn thiếu gì
Với khoá công khai, B chỉ cần đưa khoá công khai cho mọi người, không phải giữ bí mật khi gửi. Vấn đề đổi từ "giữ kín" sang "đúng người": khoá này có thật là của B không?
- **Công bố công khai** (đăng lên trang cá nhân, gửi cho cả nhóm): ai cũng có thể đăng khoá của mình dưới tên B. Người khác tin theo thì thư mã hoá cho B lại do kẻ giả mạo đọc được, và chữ ký của kẻ giả mạo được coi là của B.
- **Chứng chỉ khoá công khai:** một bên thứ ba được tin cậy, gọi là CA, xác nhận "khoá này là của B" và ký số lên lời xác nhận đó. Giống căn cước: bạn tin tấm thẻ vì tin cơ quan cấp thẻ, không phải vì tin người đưa thẻ.
## Chữ ký số
% chuky
@ Bob ký
> Băm thông điệp $M$ được giá trị $h$.
> Mã hoá $h$ bằng **khoá riêng của Bob**, được chữ ký $S$. Gửi $M$ kèm $S$.
@ Alice kiểm tra
> Tự băm $M$ vừa nhận được $h$.
> Giải mã $S$ bằng **khoá công khai của Bob**, được $h'$.
> So sánh: $h=h'$ thì chữ ký hợp lệ, khác thì không.
- **Hợp lệ cho biết hai điều:** thông điệp không bị sửa (sửa thì $h$ đổi), và đúng là Bob ký (chỉ Bob có khoá riêng).
- **Vì sao băm trước khi ký:** mã hoá khoá công khai rất chậm, ký một chuỗi ngắn nhanh hơn ký cả tệp dài.
- **Chữ ký không giữ bí mật nội dung.** Ai cũng đọc được $M$. Muốn kín thì phải mã hoá thêm.
| Muốn làm gì | Dùng khoá nào | Ai làm ngược lại được |
| Gửi bí mật cho Bob | Khoá công khai của Bob | Chỉ Bob, bằng khoá riêng |
| Bob ký | Khoá riêng của Bob | Mọi người, bằng khoá công khai của Bob |
- **Mẹo nhớ:** khoá riêng làm việc mà chỉ chủ nhân được làm: mở thư gửi cho mình và ký tên mình.
## CA tạo chứng chỉ thế nào
@ Bốn bước
> Lập chứng chỉ chưa ký: định danh người dùng, khoá công khai của người dùng và vài thông tin khác.
> Băm toàn bộ nội dung đó.
> Mã hoá mã băm bằng **khoá riêng của CA**, được chữ ký.
> Gắn chữ ký vào cuối, thành chứng chỉ đã ký.
- **Kiểm tra** chỉ cần khoá công khai của CA. Khoá này đã được cài sẵn trong trình duyệt hoặc hệ điều hành.
- **Dễ nhầm:** chứng chỉ chứa khoá công khai của người dùng, không bao giờ chứa khoá riêng. Chữ ký trên đó là của CA, không phải của người dùng.
## Chuyển khoá bí mật bằng khoá công khai
Mã hoá khoá công khai chậm nên không dùng để mã hoá cả dữ liệu lớn. Người ta dùng nó để thống nhất một khoá đối xứng, rồi mã hoá dữ liệu bằng khoá đối xứng.
- **Dùng chứng chỉ:** A lấy khoá công khai của B từ chứng chỉ, tạo một khoá đối xứng ngẫu nhiên, mã hoá nó bằng khoá công khai của B rồi gửi. Chỉ B mở được.
- **Diffie-Hellman:** hai bên trao nhau hai giá trị công khai rồi mỗi bên tự tính ra cùng một khoá chung. Khoá chung không hề đi qua mạng.
@ Diffie-Hellman với số nhỏ, $q=23$ và $α=5$
> A chọn số bí mật 6, gửi $5^6$ chia 23 dư 8.
> B chọn số bí mật 15, gửi $5^{15}$ chia 23 dư 19.
> A tính $19^6$ chia 23 dư 2. B tính $8^{15}$ chia 23 dư 2. Cả hai có khoá chung là 2.
> Người nghe lén thấy 23, 5, 8, 19 nhưng phải tìm ngược số mũ. Với số thật dài hàng nghìn bit thì không làm nổi.
- **Diffie-Hellman trần không biết đầu kia là ai.** Kẻ đứng giữa có thể trao đổi riêng với từng bên: A tưởng đang nói với B, B tưởng đang nói với A, còn kẻ đó đọc hết. Vì vậy các giá trị trao đổi phải được ký, và chữ ký phải kiểm tra được bằng chứng chỉ.
? Vì sao chỉ công bố khoá công khai là chưa đủ?
> Khoá công khai không tự nói nó là của ai.
> Kẻ xấu đăng khoá của mình dưới tên A thì đọc được thư gửi cho A và ký giả được tên A.
> Cần bên thứ ba đáng tin gắn danh tính với khoá bằng chữ ký số, tức là chứng chỉ.
? Chữ ký số và MAC khác nhau thế nào?
> MAC dùng khoá bí mật chung nên cả hai bên đều tạo được. Người thứ ba không phân xử được ai đã tạo.
> Chữ ký dùng khoá riêng, chỉ một người tạo được, ai cũng kiểm tra được.
> MAC nhanh hơn nhiều nên TLS dùng chữ ký lúc bắt tay, còn dữ liệu thì dùng MAC.
? Kẻ tấn công sửa khoá công khai trong chứng chỉ thì sao?
> Mã băm của nội dung đổi, không còn khớp với mã băm trong chữ ký của CA.
> Muốn ký lại thì cần khoá riêng của CA, thứ mà kẻ tấn công không có.
`,
String.raw`
## X.509 là gì
X.509 là chuẩn quy định chứng chỉ khoá công khai gồm những trường nào. Nó thuộc bộ dịch vụ thư mục X.500 của ITU-T, và được dùng trong S/MIME, IPsec và SSL/TLS. Phát hành năm 1988 (v1), sửa năm 1993 (v2), rồi v3 ra năm 1995 và sửa năm 2000.
## Trong một chứng chỉ có gì
| Trường | Nghĩa | Từ bản |
| Version | Chứng chỉ theo bản 1, 2 hay 3 | v1 |
| Serial number | Số riêng do CA đặt. Dùng khi cần thu hồi | v1 |
| Signature algorithm identifier | CA ký bằng thuật toán nào | v1 |
| Issuer name | Tên CA cấp | v1 |
| Period of validity | Dùng được từ ngày nào tới ngày nào | v1 |
| Subject name | Tên chủ chứng chỉ | v1 |
| Subject's public key info | Khoá công khai của chủ, kèm thuật toán | v1 |
| Issuer, subject unique identifier | Mã phân biệt khi tên bị dùng lại cho người khác | v2 |
| Extensions | Phần mở rộng tuỳ chọn | v3 |
| Signature | Chữ ký của CA lên tất cả trường phía trên | Mọi bản |
- **Mẹo nhớ:** bảy trường v1 trả lời bảy câu hỏi: bản mấy, số mấy, ký kiểu gì, ai cấp, dùng tới bao giờ, cấp cho ai, khoá là gì. V2 thêm hai mã phân biệt, v3 thêm phần mở rộng.
- **Ký hiệu:** CA<<A>> là chứng chỉ của A do CA cấp. Viết đầy đủ: $CA\{V,SN,AI,CA,UCA,A,UA,A_p,T^A\}$, trong đó $A_p$ là khoá công khai của A, $T^A$ là thời hạn, $UCA$ và $UA$ là mã phân biệt tuỳ chọn. $Y\{I\}$ nghĩa là $I$ kèm chữ ký của Y.
- **Đọc ký hiệu:** X<<W>> đọc là "X chứng nhận cho W". Có khoá công khai của X thì kiểm tra được, và lấy ra được khoá công khai của W.
- **Không cần giấu chứng chỉ:** không ai sửa được mà không bị phát hiện, nên cứ để ở thư mục công khai hoặc gửi thẳng cho nhau.
## Nhiều CA và chuỗi chứng thực
Cả thế giới không thể dùng chung một CA. A được CA tên X cấp chứng chỉ, B được CA tên Z cấp. A chỉ biết khoá công khai của X nên không tự kiểm tra được chứng chỉ của B. Cách giải: đi từ người mình tin, nhờ người đó giới thiệu người kế tiếp, cho tới khi gặp B.
% cay
- **Các CA xếp thành cây.** Mỗi CA có hai loại chứng chỉ trong mục thư mục của mình.
- **Chứng chỉ xuôi (forward):** do CA khác cấp cho mình. Ở mục của X là W<<X>>.
- **Chứng chỉ ngược (reverse):** do mình cấp cho CA khác. Ở mục của X là X<<W>>.
@ A kiểm tra chứng chỉ của B: X<<W>> W<<V>> V<<Y>> Y<<Z>> Z<<B>>
> A tin sẵn X. Dùng khoá của X kiểm tra X<<W>>, lấy được khoá của W.
> Dùng khoá của W kiểm tra W<<V>>, lấy được khoá của V.
> Dùng khoá của V kiểm tra V<<Y>>, lấy được khoá của Y.
> Dùng khoá của Y kiểm tra Y<<Z>>, lấy được khoá của Z.
> Dùng khoá của Z kiểm tra Z<<B>>, lấy được khoá của B, đáng tin.
- **Cách viết chuỗi nhanh:** đi ngược từ CA của A lên tổ tiên chung gần nhất, rồi đi xuôi xuống CA của B. Chữ đứng sau của mắt xích trước phải là chữ đứng trước của mắt xích sau.
- **Chiều ngược lại,** B kiểm tra A: Z<<Y>> Y<<V>> V<<W>> W<<X>> X<<A>>.
- **Đường tắt:** nếu X cấp chứng chỉ chéo cho Z thì chuỗi chỉ còn X<<Z>> Z<<B>>.
## Thu hồi chứng chỉ
- **Ba lý do thu hồi trước hạn:** khoá riêng của người dùng bị nghi lộ; CA không còn chứng nhận người dùng này nữa; khoá riêng của chính CA bị nghi lộ.
- **CRL** là danh sách chứng chỉ đã thu hồi mà chưa hết hạn, do CA ký. Mỗi mục chỉ gồm số sê-ri và ngày thu hồi.
- **CRL có** thuật toán ký, tên CA, ngày cập nhật này, ngày cập nhật kế tiếp, danh sách thu hồi và chữ ký.
- **Vì sao chỉ cần số sê-ri:** trong một CA, số sê-ri không trùng nhau, nên tên CA cùng số sê-ri là đủ chỉ ra đúng một chứng chỉ.
- **Vì sao không ghi chứng chỉ đã hết hạn:** chúng tự bị từ chối vì quá hạn, ghi vào chỉ làm danh sách dài thêm.
## V2 thiếu gì, v3 thêm gì
- **Năm hạn chế của v2:** tên chủ thể quá ngắn để nói rõ danh tính; không hợp với ứng dụng nhận diện bằng email, tên miền; không ghi chính sách bảo mật; không giới hạn được phạm vi dùng; không phân biệt được nhiều khoá của cùng một chủ.
- **V3 không thêm trường cố định** mà thêm một chỗ chứa phần mở rộng. Mỗi phần mở rộng gồm: loại, cờ quan trọng (critical) và giá trị. Gặp phần đánh dấu critical mà không hiểu thì phải từ chối chứng chỉ; không critical thì được bỏ qua.
| Nhóm mở rộng | Trả lời câu hỏi | Ví dụ |
| Khoá và chính sách | Khoá nào, được dùng vào việc gì? | Key usage, Subject key identifier, Certificate policies, Policy mappings |
| Thuộc tính chủ thể và bên cấp | Còn tên nào khác? | Subject alternative name: tên miền, email, địa chỉ IP |
| Ràng buộc đường dẫn | Được cấp tiếp cho ai? | Basic constraints, Name constraints, Policy constraints |
- **Basic constraints** quan trọng nhất về an toàn. Nó nói chủ chứng chỉ có phải là CA không. Không có nó, ai mua một chứng chỉ cho trang web của mình cũng có thể tự ký chứng chỉ cho trang web khác.
- **Name constraints:** CA của một trường chỉ được cấp cho tên thuộc trường đó.
? Vì sao A tin được khoá công khai của B dù chưa từng nghe tên CA của B?
> A tin sẵn khoá công khai của CA cấp cho mình.
> Mỗi mắt xích là một chứng chỉ, kiểm tra được bằng khoá lấy từ mắt xích trước.
> Đi hết chuỗi thì có khoá công khai của B. Chỉ cần một mắt xích sai chữ ký, hết hạn hoặc bị thu hồi là cả chuỗi không dùng được.
? Kiểm tra một chứng chỉ thì phải xem những gì?
> Chữ ký của CA có đúng không.
> Còn trong thời hạn không, có nằm trong CRL không.
> Tên trong chứng chỉ có đúng là nơi mình cần nói chuyện không.
> Các ràng buộc v3: khoá được dùng cho việc này không, bên cấp có được làm CA không.
? Khoá riêng của người dùng và khoá riêng của CA bị lộ, cái nào nặng hơn?
> Khoá người dùng lộ: chỉ người đó bị mạo danh, thu hồi một chứng chỉ là xong.
> Khoá CA lộ: kẻ tấn công ký được chứng chỉ giả cho bất kỳ ai, nên mọi chứng chỉ CA đó đã cấp đều mất giá trị.
`,
String.raw`
## Web bị đe doạ ở đâu
Có ba chỗ để tấn công: máy chủ web, trình duyệt, và đường truyền ở giữa. Chương này chỉ lo **đường truyền**. TLS không cứu được máy chủ có lỗ hổng hay máy tính đã nhiễm mã độc.
- **Tấn công thụ động:** chỉ nghe lén, không sửa. Khó phát hiện, nên phải ngăn bằng mã hoá.
- **Tấn công chủ động:** mạo danh, sửa nội dung, phát lại. Phát hiện được nhờ xác thực và MAC.
## Đặt lớp bảo vệ ở tầng nào
| Tầng | Ví dụ | Được gì | Mất gì |
| Mạng | IPsec, nằm dưới TCP | Mọi ứng dụng được bảo vệ mà không phải sửa gì | Phải cài đặt ở hệ điều hành, thiết bị mạng |
| Giao vận | SSL/TLS, nằm ngay trên TCP | Dùng chung cho nhiều ứng dụng, có sẵn trong trình duyệt | Ứng dụng phải gọi tới TLS |
| Ứng dụng | S/MIME, Kerberos | May đo đúng nhu cầu của ứng dụng | Mỗi ứng dụng phải tự làm |
- **Hai cách triển khai TLS:** để ở lớp dưới, ứng dụng không hay biết; hoặc nhúng thẳng vào phần mềm như trình duyệt.
## Kiến trúc hai lớp của TLS
Tài liệu trình bày TLS 1.2 (RFC 5246), phát triển từ SSL và chạy trên TCP. TCP lo gửi đủ và đúng thứ tự, TLS lo kín và không bị sửa.
% kientruc
- **Lớp dưới, Record Protocol:** đóng gói, nén, gắn MAC và mã hoá mọi thứ đi qua.
- **Lớp trên, ngồi trên Record:** Handshake (bắt tay, thoả thuận khoá), Change Cipher Spec (bật bộ khoá mới), Alert (báo lỗi), Heartbeat (hỏi xem bên kia còn sống không) và dữ liệu ứng dụng như HTTP.
- **Hình dung:** Record là xe bọc thép chở hàng. Handshake là buổi gặp để chọn loại khoá cho xe. Change Cipher Spec là câu "từ chuyến này dùng khoá mới". Alert là còi báo động.
## Phiên và kết nối
| | Phiên (session) | Kết nối (connection) |
| Là gì | Thoả thuận bảo mật giữa một máy khách và một máy chủ | Một đường truyền cụ thể |
| Tạo ra bởi | Handshake Protocol | Mở trên một phiên có sẵn |
| Sống bao lâu | Lâu hơn, dùng lại được | Tạm thời |
| Quan hệ | Một phiên có nhiều kết nối | Mỗi kết nối thuộc đúng một phiên |
Bắt tay tốn kém vì phải tính toán khoá công khai. Trình duyệt mở một trang thường cần nhiều kết nối, nên chỉ thoả thuận một lần cho cả phiên rồi mỗi kết nối tự sinh khoá riêng từ bí mật chung.
| Trạng thái phiên: 6 tham số | Nghĩa |
| Session identifier | Mã phiên do máy chủ chọn |
| Peer certificate | Chứng chỉ X.509v3 của bên kia, có thể trống |
| Compression method | Cách nén |
| Cipher spec | Thuật toán mã hoá và thuật toán MAC |
| Master secret | Bí mật chung của hai bên |
| Is resumable | Có được mở thêm kết nối từ phiên này không |

| Trạng thái kết nối: 7 tham số | Nghĩa |
| Server and client random | Hai chuỗi ngẫu nhiên, đổi theo từng kết nối |
| Server write MAC secret | Khoá MAC cho chiều máy chủ gửi |
| Client write MAC secret | Khoá MAC cho chiều máy khách gửi |
| Server write key | Khoá mã hoá cho chiều máy chủ gửi |
| Client write key | Khoá mã hoá cho chiều máy khách gửi |
| Initialization vectors | Giá trị khởi đầu cho chế độ CBC |
| Sequence numbers | Đếm số bản ghi mỗi chiều, bắt đầu từ 0 |
- **Mẹo phân loại:** thứ gì thoả thuận một lần dùng lâu (thuật toán, chứng chỉ, master secret) thuộc về phiên. Thứ gì phải mới ở mỗi kết nối (số ngẫu nhiên, khoá, IV, số thứ tự) thuộc về kết nối.
- **Chữ "write"** hiểu theo bên gửi: client write key là khoá máy khách dùng để mã hoá, và máy chủ dùng chính nó để giải mã. Hai chiều dùng hai bộ khoá khác nhau.
- **Trạng thái chờ và hiện hành:** trong lúc bắt tay, bộ khoá mới được chuẩn bị ở trạng thái chờ (pending). Bắt tay xong mới chuyển thành hiện hành (current).
? Vì sao tách phiên khỏi kết nối?
> Bắt tay cần tính toán khoá công khai và nhiều lượt trao đổi nên chậm.
> Nhiều kết nối dùng chung một phiên thì chỉ phải thoả thuận một lần.
> Mỗi kết nối vẫn có số ngẫu nhiên và khoá riêng, nên lộ khoá của một kết nối không làm lộ kết nối khác.
? Vì sao mỗi chiều dùng một bộ khoá riêng?
> Nếu dùng chung, kẻ tấn công có thể lấy gói máy khách gửi rồi dội ngược lại cho chính máy khách mà vẫn đúng MAC.
> Tách riêng cũng hạn chế thiệt hại khi một khoá bị lộ.
? IPsec và TLS khác nhau thế nào với ứng dụng?
> IPsec nằm ở tầng mạng, bảo vệ mọi gói của mọi ứng dụng, ứng dụng không phải sửa.
> TLS nằm trên TCP, bảo vệ từng kết nối của ứng dụng có dùng nó, và có sẵn trong mọi trình duyệt.
`,
String.raw`
## Record Protocol làm hai việc
- **Giữ kín:** mã hoá đối xứng phần dữ liệu.
- **Chống sửa:** gắn MAC. Cả hai việc dùng khoá do Handshake thoả thuận.
@ Năm bước ở bên gửi
> **Phân mảnh:** cắt dữ liệu thành từng khối vừa phải.
> **Nén:** tuỳ chọn, mặc định thường không nén.
> **Gắn MAC:** tính trên khối đã nén, nối vào cuối.
> **Mã hoá:** mã hoá cả khối đã nén lẫn MAC.
> **Gắn tiêu đề:** thêm tiêu đề để rõ ở đầu rồi đưa xuống TCP.
% record
- **Bên nhận làm ngược lại:** đọc tiêu đề, giải mã, kiểm tra MAC, giải nén, ghép lại.
- **Vì sao nén trước khi mã hoá:** bản mã trông như ngẫu nhiên nên không nén được nữa.
- **Vì sao tiêu đề không mã hoá:** bên nhận phải biết đây là loại gì, dài bao nhiêu thì mới xử lý được.
- **Mẹo nhớ năm bước:** cắt, nén, niêm phong, khoá, dán nhãn.
## MAC tính trên những gì
$MAC=HMAC("MAC_write_secret","seq_num"‖type‖length‖fragment)$
- **Số thứ tự** $"seq_num"$ không gửi đi mà mỗi bên tự đếm. Kẻ tấn công xoá, phát lại hoặc đảo hai bản ghi thì số đếm hai bên lệch nhau, MAC sai ngay.
- **type và length** đưa vào để không ai đổi được tiêu đề mà không bị phát hiện, dù tiêu đề để rõ.
| Phần của bản ghi | Có mã hoá không | Nội dung |
| Content type | Không | Loại: Change Cipher Spec, Alert, Handshake, dữ liệu ứng dụng, Heartbeat |
| Major, minor version | Không | Số phiên bản |
| Compressed length | Không | Độ dài khối |
| Dữ liệu | Có | Có thể đã nén |
| MAC | Có | 0, 16 (MD5) hoặc 20 byte (SHA-1) |
## Change Cipher Spec
Giao thức nhỏ nhất: một bản tin, dài đúng 1 byte, giá trị 1. Nghĩa là "từ bản ghi sau, tôi dùng bộ khoá vừa thoả thuận". Khi gửi hoặc nhận, trạng thái chờ được chép sang trạng thái hiện hành.
- **Vì sao cần tín hiệu riêng:** bên nhận phải biết chính xác từ bản ghi nào thì đổi khoá, nếu không sẽ giải mã sai.
## Alert
Bản tin 2 byte: byte đầu là mức, byte sau là mã lỗi. Alert cũng được nén và mã hoá như dữ liệu khác.
| Mức | Hậu quả | Mã |
| fatal | Cắt kết nối ngay, phiên này không mở thêm kết nối mới | unexpected_message, bad_record_mac, decompression_failure, handshake_failure, illegal_parameter |
| warning | Báo cho biết, bên nhận tự quyết | close_notify, no_certificate, bad_certificate, unsupported_certificate, certificate_revoked, certificate_expired, certificate_unknown |
- **Mẹo nhớ:** các mã nói về chứng chỉ và close_notify thuộc nhóm warning. Các mã báo giao thức hỏng hoặc dữ liệu bị sửa thuộc nhóm fatal.
- **bad_record_mac là fatal** vì MAC sai nghĩa là dữ liệu bị sửa hoặc khoá lệch, đi tiếp không còn an toàn.
- **close_notify** để đóng cho đàng hoàng. Không có nó, bên nhận không phân biệt được "đã gửi hết" với "bị kẻ tấn công cắt ngang".
? Kẻ tấn công phát lại một bản ghi TLS cũ trong cùng kết nối thì sao?
> Bên nhận đã tăng số thứ tự, nên tính MAC với số khác lúc gửi.
> MAC không khớp, bên nhận gửi bad_record_mac mức fatal và cắt kết nối.
? Vì sao fatal cấm luôn mở kết nối mới trên phiên đó?
> Lỗi nặng cho thấy bí mật hoặc tham số của phiên có thể đã bị xâm phạm.
> Kết nối mới dùng chung master secret nên cũng không đáng tin. Phải bắt tay lại từ đầu.
? Tiêu đề bản ghi để rõ, vậy kẻ nghe lén biết được gì?
> Biết loại bản ghi, phiên bản và độ dài, không biết nội dung.
> Sửa tiêu đề thì MAC sai vì loại và độ dài nằm trong phép tính MAC.
`,
String.raw`
## Bắt tay để làm gì
Trước khi gửi dữ liệu, hai bên cần ba việc: **xác thực nhau**, **chọn thuật toán** mã hoá và MAC, **thống nhất khoá**. Mỗi bản tin bắt tay gồm loại (1 byte), độ dài (3 byte) và nội dung (từ 0 byte trở lên).
% battay
@ Giai đoạn 1: chào hỏi, chọn thuật toán
> client_hello: "Tôi dùng được tới phiên bản này, đây là số ngẫu nhiên, mã phiên, các bộ mã và cách nén tôi biết, ưu tiên từ trên xuống."
> server_hello: "Vậy dùng phiên bản này, đây là số ngẫu nhiên của tôi, mã phiên, và một bộ mã, một cách nén tôi chọn trong danh sách của bạn."
@ Giai đoạn 2: máy chủ chứng minh mình là ai và đưa phần khoá của mình
> certificate: chứng chỉ X.509 của máy chủ. Luôn có, trừ khi dùng Diffie-Hellman ẩn danh.
> server_key_exchange: chỉ gửi khi chứng chỉ chưa đủ để thống nhất khoá.
> certificate_request: chỉ gửi khi muốn máy khách cũng trình chứng chỉ.
> server_hello_done: "Tôi nói xong." Bắt buộc.
@ Giai đoạn 3: máy khách kiểm tra rồi đưa phần khoá của mình
> certificate: chỉ gửi khi được yêu cầu.
> client_key_exchange: bắt buộc, nội dung tuỳ cách trao đổi khoá.
> certificate_verify: ký để chứng tỏ có khoá riêng ứng với chứng chỉ vừa gửi.
@ Giai đoạn 4: đổi sang khoá mới và đối chiếu
> Máy khách gửi change_cipher_spec, rồi finished.
> Máy chủ gửi change_cipher_spec, rồi finished.
- **Số ngẫu nhiên** dài 32 byte: 4 byte thời gian và 28 byte ngẫu nhiên. Hai số này làm cho mỗi lần bắt tay ra khoá khác nhau, nên chép lại một lần bắt tay cũ là vô ích.
- **Mã phiên (Session ID):** máy khách gửi 0 là muốn phiên mới. Gửi khác 0 là muốn dùng lại phiên cũ, bớt được phần tính toán nặng.
- **Phiên bản** được chọn là bản thấp hơn giữa hai bên, vì cả hai đều phải hiểu.
- **Bộ mã (cipher suite)** gồm cách trao đổi khoá và CipherSpec: thuật toán mã hoá, thuật toán MAC, kiểu dòng hay khối, cỡ băm, cỡ IV, có được xuất khẩu không, dữ liệu sinh khoá.
## Bốn cách trao đổi khoá
| Cách | Giá trị công khai nằm ở đâu | An toàn thế nào |
| RSA | Máy khách tự tạo bí mật, mã hoá bằng khoá công khai trong chứng chỉ máy chủ | Tốt, nhưng khoá riêng máy chủ lộ thì đọc lại được phiên cũ |
| Fixed DH | Tham số DH cố định nằm sẵn trong chứng chỉ | Cùng một cặp máy luôn ra cùng một bí mật |
| Ephemeral DH | Tham số DH tạo mới mỗi lần, máy chủ ký lên | Tốt nhất trong ba cách DH: khoá mới mỗi lần và có xác thực |
| Anonymous DH | Gửi thẳng, không ký, không chứng chỉ | Bị kẻ đứng giữa tấn công |

| Bản tin | RSA | Fixed DH | Ephemeral DH | Anonymous DH |
| certificate (máy chủ) | Có | Có, kèm tham số DH | Có | Không |
| server_key_exchange | Không (*) | Không | Có, có chữ ký | Có, không ký |
| client_key_exchange | Bí mật đã mã hoá | Rỗng | Giá trị DH | Giá trị DH |
- (*) RSA cần server_key_exchange khi khoá trong chứng chỉ chỉ được phép ký, không được mã hoá. Khi đó máy chủ gửi thêm một khoá RSA tạm thời có chữ ký.
- **Cách suy ra bảng này thay vì học thuộc:** hỏi "sau khi đọc chứng chỉ, máy khách đã đủ dữ liệu để tính bí mật chung chưa?". Đủ rồi thì không cần server_key_exchange.
- **Chữ ký của máy chủ** tính trên mã băm của hai số ngẫu nhiên và các tham số. Có hai số ngẫu nhiên thì chữ ký cũ không dùng lại được cho lần bắt tay khác.
- **Trong tài liệu:** chữ ký DSS dùng băm SHA-1, chữ ký RSA ghép hai mã băm MD5 và SHA-1.
## Hai bản tin hay bị hỏi "để làm gì"
- **certificate_verify:** chứng chỉ là công khai, ai cũng chép được để gửi. Phải ký lên toàn bộ các bản tin trước đó cùng master secret thì mới chứng tỏ mình là chủ.
- **finished:** bản tin đầu tiên dùng khoá mới, chứa mã băm của mọi bản tin bắt tay, master secret và tên bên gửi. Nếu giữa chừng có kẻ sửa danh sách thuật toán để ép dùng loại yếu, mã băm hai bên sẽ khác nhau và bắt tay thất bại.
## Từ bí mật ban đầu tới sáu khoá
% sinhkhoa
@ Ba bước
> Có chung pre_master_secret: máy khách tạo rồi gửi đi (RSA), hoặc hai bên cùng tính ra (Diffie-Hellman).
> Mỗi bên tự tính master_secret từ pre_master_secret và hai số ngẫu nhiên. Không gửi qua mạng.
> Từ master_secret và hai số ngẫu nhiên, băm lặp nhiều lần với 'A', 'BB', 'CCC'… để có key_block đủ dài, rồi cắt ra sáu phần.
- **Thứ tự cắt:** client write MAC secret, server write MAC secret, client write key, server write key, client write IV, server write IV.
- **Mẹo nhớ:** MAC, khoá, IV. Mỗi loại thì client trước, server sau.
- **Vì sao thêm** 'A', 'BB', 'CCC': để mỗi vòng băm ra một đoạn khác nhau, nối lại được dài bao nhiêu tuỳ ý.
## Ngoài tài liệu: thực tế bây giờ
Đi thi thì trả lời theo tài liệu. Phần này để bạn không bối rối khi đọc nguồn khác.
- Công thức key_block với 'A', 'BB' và cách ghép MD5 với SHA-1 là của SSL 3.0. TLS 1.2 thật dùng một hàm sinh khoá dựa trên HMAC với SHA-256. Ý tưởng vẫn vậy: từ bí mật chung và hai số ngẫu nhiên kéo dài ra thành nhiều khoá.
- RC4, DES, MD5 và SHA-1 ngày nay coi là yếu. Nén trong TLS cũng đã bị bỏ vì làm lộ thông tin.
- TLS 1.3 (RFC 8446, năm 2018) rút ngắn bắt tay, bỏ trao đổi khoá RSA và DH cố định, chỉ giữ kiểu tạm thời.
? Kẻ đứng giữa có thể phá Anonymous DH thế nào?
> Chặn giá trị DH của hai bên, thay bằng giá trị của mình.
> Có một khoá chung với máy khách và một khoá chung với máy chủ, giải mã rồi mã hoá lại nên đọc hết.
> Không bên nào biết, vì không có chứng chỉ hay chữ ký để kiểm tra.
? Vì sao máy chủ chỉ gửi chứng chỉ thôi mà không phải ký gì trong cách RSA?
> Máy khách mã hoá pre_master_secret bằng khoá công khai trong chứng chỉ.
> Chỉ máy chủ có khoá riêng mới giải ra được, từ đó mới tính đúng master_secret.
> Bản tin finished đúng chứng tỏ máy chủ đã giải ra được, tức là chủ thật của chứng chỉ.
? Vì sao cả hai số ngẫu nhiên đều được đưa vào khi tính khoá?
> Để khoá mỗi kết nối khác nhau, kể cả khi dùng lại cùng một master_secret.
> Mỗi bên tự góp phần ngẫu nhiên của mình, nên phát lại bản tin cũ của một bên không tái tạo được khoá cũ.
`
];
