// Công thức và bản tin của môn An toàn an ninh mạng. Mỗi dòng: [phần, tên, [công thức], giải thích], cách viết như cong-thuc.js ở thư mục ngoài.
const CONG_THUC = (R => [
  [1, 'Ký hiệu mã hoá và ghép nối', [R`E(K,[X‖Y])`], R`Ghép $X$ với $Y$ rồi mã hoá cả khối bằng khoá $K$. $‖$ là ghép nối.`],
  [1, 'Số khoá khi mỗi cặp máy dùng một khoá riêng', [R`\frac{n(n-1)}{2}`], R`$n$ máy. 1000 máy cần 499 500 khoá. Có trung tâm phân phối khoá thì chỉ cần $n$ khoá dài hạn.`],

  [2, 'Hội thoại 1: vé đơn giản', [R`Ticket=E(K_v,[ID_c‖AD_c‖ID_v])`], R`$ID_c$: định danh máy khách. $AD_c$: địa chỉ mạng. $K_v$: khoá riêng giữa AS và máy chủ $V$. Bản tin 1 là $ID_c‖P_c‖ID_v$, mật khẩu $P_c$ để rõ.`],
  [2, 'Hội thoại 2: vé cấp vé và vé dịch vụ', [R`Ticket_{tgs}=E(K_{tgs},[ID_c‖AD_c‖ID_{tgs}‖TS_1‖Lifetime_1])`, R`Ticket_v=E(K_v,[ID_c‖AD_c‖ID_v‖TS_2‖Lifetime_2])`], R`Đã có TGS, nhãn thời gian và thời hạn, nhưng chưa có khoá phiên và bộ xác thực. AS gửi $E(K_c,Ticket_{tgs})$.`],
  [2, 'Kerberos v4, bước 1 và 2: máy khách với AS', [R`C→AS:ID_c‖ID_{tgs}‖TS_1`, R`AS→C:E(K_c,[K_{c,tgs}‖ID_{tgs}‖TS_2‖Lifetime_2‖Ticket_{tgs}])`], R`Một lần mỗi phiên đăng nhập. $K_c$ tính từ mật khẩu.`],
  [2, 'Kerberos v4, bước 3 và 4: máy khách với TGS', [R`C→TGS:ID_v‖Ticket_{tgs}‖Authenticator_c`, R`TGS→C:E(K_{c,tgs},[K_{c,v}‖ID_v‖TS_4‖Ticket_v])`], R`Một lần mỗi loại dịch vụ.`],
  [2, 'Kerberos v4, bước 5 và 6: máy khách với máy chủ', [R`C→V:Ticket_v‖Authenticator_c`, R`V→C:E(K_{c,v},[TS_5+1])`], R`Một lần mỗi phiên dịch vụ. Bước 6 để xác thực máy chủ.`],
  [2, 'Vé của Kerberos v4', [R`Ticket_{tgs}=E(K_{tgs},[K_{c,tgs}‖ID_c‖AD_c‖ID_{tgs}‖TS_2‖Lifetime_2])`, R`Ticket_v=E(K_v,[K_{c,v}‖ID_c‖AD_c‖ID_v‖TS_4‖Lifetime_4])`], R`Vé cho ai thì khoá bằng khoá dài hạn của người đó. Khoá phiên nằm ở đầu vé.`],
  [2, 'Bộ xác thực của Kerberos v4', [R`Authenticator_c=E(K_{c,tgs},[ID_c‖AD_c‖TS_3])`, R`Authenticator_c=E(K_{c,v},[ID_c‖AD_c‖TS_5])`], R`Cái đầu gửi TGS ở bước 3, cái sau gửi $V$ ở bước 5. Mỗi cái dùng một lần.`],

  [3, 'Số khoá liên miền ở v4', [R`\frac{N(N-1)}{2}`], R`$N$ miền, mỗi cặp miền một khoá chung. 10 miền cần 45 khoá.`],
  [3, 'Thời hạn vé tối đa ở v4', [R`2^8×5" phút"=1280" phút"≈21,3" giờ"`], R`Trường thời hạn dài 8 bit, mỗi nấc 5 phút.`],
  [3, 'Kerberos v5, bước 1 và 2', [R`C→AS:Options‖ID_c‖Realm_c‖ID_{tgs}‖Times‖Nonce_1`, R`AS→C:Realm_c‖ID_c‖Ticket_{tgs}‖E(K_c,[K_{c,tgs}‖Times‖Nonce_1‖Realm_{tgs}‖ID_{tgs}])`], R`Vé nằm ngoài phần mã hoá. $Nonce_1$ được trả lại để biết câu trả lời là mới.`],
  [3, 'Kerberos v5, bước 3 và 4', [R`C→TGS:Options‖ID_v‖Times‖Nonce_2‖Ticket_{tgs}‖Authenticator_c`, R`TGS→C:Realm_c‖ID_c‖Ticket_v‖E(K_{c,tgs},[K_{c,v}‖Times‖Nonce_2‖Realm_v‖ID_v])`], R`Giống v4 nhưng thêm miền, bộ mốc thời gian và nonce.`],
  [3, 'Kerberos v5, bước 5 và 6', [R`C→V:Options‖Ticket_v‖Authenticator_c`, R`V→C:E(K_{c,v},[TS_2‖Subkey‖"Seq#"])`], R`$Subkey$: khoá riêng cho lần kết nối này. $"Seq#"$: số thứ tự bắt đầu.`],
  [3, 'Vé và bộ xác thực của v5', [R`Ticket_v=E(K_v,[Flags‖K_{c,v}‖Realm_c‖ID_c‖AD_c‖Times])`, R`Authenticator_c=E(K_{c,v},[ID_c‖Realm_c‖TS_2‖Subkey‖"Seq#"])`], R`$Ticket_{tgs}$ giống vậy, thay $K_v$ bằng $K_{tgs}$ và $K_{c,v}$ bằng $K_{c,tgs}$. Bộ xác thực gửi TGS chỉ có $ID_c‖Realm_c‖TS_1$.`],

  [4, 'Tạo và kiểm tra chữ ký số', [R`S=E("khoá riêng của Bob",H(M))`, R`D("khoá công khai của Bob",S)=H(M)?`], R`$H$: hàm băm. $M$: thông điệp. Hai vế bằng nhau thì chữ ký hợp lệ.`],
  [4, 'Trao đổi khoá Diffie-Hellman', [R`Y_A=α^{X_A}" mod "q`, R`Y_B=α^{X_B}" mod "q`, R`K=Y_B^{X_A}" mod "q=Y_A^{X_B}" mod "q`], R`$q$ là số nguyên tố, $α$ là cơ số, cả hai công khai. $X_A$ và $X_B$ là số bí mật, không gửi đi. Không có bước xác thực nên phải kèm chữ ký.`],

  [5, 'Chứng chỉ X.509', [R`"CA<<A>>"=CA\{V,SN,AI,CA,UCA,A,UA,A_p,T^A\}`], R`$V$: phiên bản, $SN$: số sê-ri, $AI$: thuật toán ký, $UCA$ và $UA$: mã phân biệt tuỳ chọn, $A_p$: khoá công khai của A, $T^A$: thời hạn.`],
  [5, 'Phép ký trong ký hiệu X.509', [R`Y\{I\}=I‖E("khoá riêng của Y",H(I))`], R`Nội dung $I$ kèm chữ ký của Y.`],
  [5, 'Chuỗi chứng thực từ A tới B', [R`"X<<W>>"" W<<V>>"" V<<Y>>"" Y<<Z>>"" Z<<B>>"`], R`Đi ngược từ CA của A lên tổ tiên chung V rồi xuống CA của B.`],

  [7, 'MAC của bản ghi TLS', [R`MAC=HMAC("MAC_write_secret","seq_num"‖type‖length‖fragment)`], R`type, length, fragment lấy từ khối đã nén (TLSCompressed). $"seq_num"$ mỗi bên tự đếm, không gửi đi.`],
  [7, 'Bản ghi gửi xuống TCP', [R`"tiêu đề"‖E("write key",["dữ liệu"‖MAC])`], R`Tiêu đề gồm loại, phiên bản và độ dài, để rõ.`],

  [8, 'Dữ liệu máy chủ ký trong server_key_exchange', [R`hash("ClientHello.random"‖"ServerHello.random"‖ServerParams)`], R`Mã băm này được mã hoá bằng khoá riêng của máy chủ. DSS dùng SHA-1; RSA ghép MD5 với SHA-1.`],
  [8, 'Master secret', [R`"pre_master_secret"+R_c+R_s→"master_secret"`], R`$R_c$ là ClientHello.random, $R_s$ là ServerHello.random. Hai bên tự tính, không gửi qua mạng.`],
  [8, 'Khối khoá key_block', [R`MD5(S‖SHA("'A'"‖S‖R_s‖R_c))‖MD5(S‖SHA("'BB'"‖S‖R_s‖R_c))‖…`], R`$S$ là master_secret. Cắt lần lượt: client MAC, server MAC, client key, server key, client IV, server IV.`]
])(String.raw);
