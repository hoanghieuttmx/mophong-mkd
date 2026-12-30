// Gợi ý cho từng câu hỏi, mỗi dòng: mã câu, dấu cách, gợi ý. Câu tự luận có một gợi ý cho mỗi ý chấm điểm, cách nhau bằng " | ".
// Mã câu và thứ tự ý phải khớp với cau-hoi.js. Gợi ý chỉ nêu kiến thức cần dùng, không nêu đáp án.
const GOI_Y = Object.fromEntries(String.raw`1tn1 Nhớ lại TCP ra đời trên mạng cáp, nơi bit hầu như không sai. Khi đó gói thường mất ở đâu?
1tn2 Đổi dB sang số lần công suất: tỉ số = 10^(dB/10).
1tn3 Một phiên TCP được nhận ra bằng cặp địa chỉ và cổng của hai đầu. Đổi mạng thì thứ gì trong đó đổi theo?
1tn4 Băng cấp phép: phải trả tiền để được độc quyền dùng. Băng không cấp phép: ai cũng dùng được, như băng 2,4 GHz.
1tn5 Đổi byte ra bit, rồi lấy số bit nhân với xác suất sai của mỗi bit (BER).
2tn1 Dùng λ = c/f với c = 3 × 10^8 m/s. Mẹo: λ (cm) = 30/f (GHz).
2tn2 Muốn có sóng lan đi thì từ trường phải biến thiên để sinh ra điện trường biến thiên. Dòng nào làm được điều đó?
2tn3 Trong λ = c/f, đại lượng nào là hằng số với mọi sóng điện từ trong chân không?
2tn4 Sóng điện từ gồm điện trường, từ trường và hướng truyền. Phân cực được quy ước theo một trong hai trường, là trường đẩy electron trong ăng-ten.
2tn5 Nghĩ về hai mặt: tần số thấp lan truyền tốt đến đâu, và dải dưới 1 GHz rộng bao nhiêu so với các dải trên.
3tn1 Tốc độ bit = tốc độ ký hiệu × log_2 M.
3tn2 Biên độ không đổi nghĩa là chỉ còn đổi được pha hoặc tần số. Kiểu nào vẽ ra các điểm trên một vòng tròn?
3tn3 Nhớ lại s(t) = I cos(2πf_c t) − Q sin(2πf_c t). Máy phát có cần mạch xoay pha không?
3tn4 Dùng C = B log_2(1 + SNR). SNR ở đây đã là số lần.
3tn5 Pha là góc của điểm (I; Q) tính từ trục I dương. Xem điểm nằm ở góc phần tư nào.
3tn6 Lệch pha cộng cùng một góc vào pha của mọi điểm. Khoảng cách tới gốc toạ độ có đổi không?
4tn1 Dùng P(dBm) = 10 log(P tính bằng mW). Mẹo: 100 mW là 20 dBm, gấp đôi là thêm 3 dB.
4tn2 dBm là mức công suất, dB và dBi là tỉ số. Mức cộng với tỉ số ra mức; mức cộng với mức thì sao?
4tn3 Ăng-ten không tạo thêm năng lượng. Muốn mạnh hơn ở một hướng thì năng lượng phải lấy từ đâu?
4tn4 Công suất thu tỉ lệ với cos² của góc lệch phân cực.
4tn5 Tính λ = c/f rồi lấy một phần tư.
5tn1 Trong không gian tự do, suy hao tăng 20 log(d_2/d_1).
5tn2 Công suất thu tỉ lệ với 1/d^n.
5tn3 Ba hiện tượng khi sóng gặp vật cản: phản xạ, nhiễu xạ, tán xạ. Hiện tượng nào xảy ra ở cạnh, mép của vật lớn?
5tn4 Độ dự trữ = công suất thu − độ nhạy. Cẩn thận với hai dấu trừ.
5tn5 n = 2 ứng với không gian tự do. Muốn suy hao chậm hơn thì sóng phải được dẫn đi giữa các bức tường.
5tn6 Thừa số f² đến từ diện tích hứng sóng của ăng-ten thu: A = Gλ²/4π.
6tn1 So hiệu đường đi với λ: số nguyên lần λ thì cùng pha, số lẻ lần λ/2 thì ngược pha.
6tn2 Nghĩ tới đa đường: các bản sao tới lệch thời gian thì chuyện gì xảy ra ở ranh giới hai ký hiệu?
6tn3 Băng thông kết hợp xấp xỉ nghịch đảo của trải trễ: B_c ≈ 1/τ.
6tn4 f_d = v/λ. Đổi km/h ra m/s (chia 3,6) và tính λ = c/f.
6tn5 K = công suất đường trội chia cho công suất các đường tán xạ.
6tn6 Mức thu đổi từ cộng sang triệt tiêu khi hiệu đường đi thay đổi bao nhiêu?
7tn1 Tốc độ có ích = tốc độ kênh × tỉ lệ mã.
7tn2 FEC chỉ sửa được vài lỗi trong mỗi từ mã. Đổi thứ tự gửi thì cụm lỗi rơi vào đâu?
7tn3 MRC cộng SNR của các nhánh, còn phân tập chọn lọc chỉ lấy nhánh mạnh nhất.
7tn4 Tính định thức ad − bc. Định thức khác 0 thì mới tách được hai luồng.
7tn5 Ba cách dùng nhiều ăng-ten: phân tập, tạo búp sóng, ghép kênh không gian. Cách nào gửi nhiều luồng khác nhau cùng lúc?
7tn6 ARQ phải chờ phản hồi rồi mới gửi lại. Tính thử thời gian đi và về ở quãng đường vệ tinh.
8tn1 Khoảng cách sóng mang con là nghịch đảo của phần có ích: Δf = 1/T.
8tn2 Muốn bản sao trễ vẫn trọn chu kỳ trong cửa sổ FFT thì phần chèn thêm phải nối liền với phần nào của ký hiệu?
8tn3 R = số sóng mang con dữ liệu × số bit mỗi ký hiệu × tỉ lệ mã/độ dài ký hiệu.
8tn4 Quãng đường = c × T_CP. Mẹo: 1 µs ứng với 300 m.
8tn5 PAPR là tỉ số đỉnh trên trung bình. Muốn đỉnh không bị méo thì bộ khuếch đại phải để mức trung bình ở đâu?
8tn6 So độ rộng của một sóng mang con với băng thông kết hợp của kênh.
9tn1 Thời gian mỗi bước nhảy là nghịch đảo của số lần nhảy mỗi giây.
9tn2 Hai mã trực giao khi nhân từng chip rồi cộng lại bằng 0.
9tn3 Máy ở gần tới trạm quá mạnh, máy ở xa quá yếu. Phải chỉnh gì để chúng tới trạm bằng nhau?
9tn4 Giải trải là nhân với mã lần nữa. Dữ liệu được gom lại, còn nhiễu chỉ bị nhân với mã một lần thì thế nào?
9tn5 CDMA không có số khe cố định. Mỗi người thêm vào làm nền nhiễu thay đổi thế nào?
9tn6 Tốc độ chip = tốc độ dữ liệu × số chip mỗi bit.
10tn1 S = G e^(−2G), đạt cực đại khi G = 0,5.
10tn2 CTS chứa trường Duration. Trạm khác dùng trường này để làm gì?
10tn3 DIFS = SIFS + 2 × khe.
10tn4 Backoff nhị phân: sau va chạm thứ n, rút số từ 0 đến 2^n − 1.
10tn5 Trong khung 802.11, địa chỉ 1 là máy nhận của chặng vô tuyến này, không phải đích cuối.
10tn6 TIM viết tắt của Traffic Indication Map. AP giữ hộ thứ gì khi máy ngủ?
10tn7 PSK là một khoá chung. Khi một người nghỉ học hoặc nghỉ việc thì phải làm gì với khoá đó?
10tn8 Mỗi kênh rộng khoảng 20 MHz mà số kênh chỉ cách nhau 5 MHz. Phải cách nhau mấy số để không chồng lấn?
11tn1 N = i² + ij + j² với i, j là số nguyên không âm. Thử lần lượt các giá trị nhỏ.
11tn2 Số kênh mỗi ô = tổng số kênh/N.
11tn3 Dùng D/R = √(3N) với D là khoảng cách hai ô đồng kênh.
11tn4 Máy chỉ chuyển khi trạm mới mạnh hơn trạm cũ ít nhất H. H lớn thì máy bám trạm cũ bao lâu?
11tn5 A = số cuộc mỗi phút × số phút mỗi cuộc. Nhớ đưa về cùng đơn vị thời gian.
11tn6 Diện tích ô tỉ lệ với R².
11tn7 Paging là gọi tìm. Ai tìm ai, và tìm ở đâu?
12tn1 GSM chia mỗi sóng mang thành 8 khe TDMA.
12tn2 HLR là cơ sở dữ liệu chính của cả mạng. Cơ sở dữ liệu cho khách đang ghé qua (visitor) tên là gì?
12tn3 Nhớ vai trò từng nút trong EPC: MME, HSS, SGW, PGW. Nút nào là cổng ra mạng dữ liệu gói bên ngoài?
12tn4 LTE dùng kiến trúc phẳng: bỏ tầng điều khiển trung gian để quyết định nhanh hơn. Vậy phần nào phải thông minh hơn?
12tn5 Slot 15 kHz dài 1 ms. Khoảng cách tăng gấp đôi thì slot ngắn đi một nửa.
12tn6 Ba lớp dịch vụ khác nhau ở thứ được ưu tiên: tốc độ, số lượng thiết bị, hay độ trễ và độ tin cậy. Giải nghĩa từng chữ viết tắt.
12tn7 MME của 4G được tách thành phần quản lý di động (mobility) và phần quản lý phiên (session). Đọc các chữ viết tắt trong đáp án.
12tn8 Lấy số sóng mang con nhân với khoảng cách giữa chúng.
1tn6 So BER của hai loại đường truyền. Khi bản gửi lại cũng dễ hỏng thì cần cách nào khác ngoài gửi lại?
1tn7 Khung đúng khi mọi bit đều đúng: P = (1 − BER)^n, với n tính bằng bit.
1tn8 Ở băng này không có trạm nào cấp lượt cho mọi người. Nhớ lại nguyên tắc của CSMA.
1tn9 Tầng liên kết lo chặng vô tuyến giữa máy và nơi máy nối vào. Địa chỉ IP thuộc tầng mạng.
2tn6 Tính λ từ chiều dài ăng-ten, rồi dùng f = c/λ.
2tn7 Sóng âm là dao động cơ học, sóng vô tuyến là dao động của điện trường và từ trường.
2tn8 Thời gian = quãng đường/c, với c = 3 × 10^8 m/s.
2tn9 Tìm kiểu điều chế mang thông tin ở độ chênh pha giữa hai ký hiệu liên tiếp, không phải ở pha tuyệt đối.
3tn7 Tốc độ ký hiệu = tốc độ bit chia cho số bit mỗi ký hiệu (log_2 M).
3tn8 So số bit mỗi ký hiệu của hai kiểu: log_2 16 và log_2 64.
3tn9 Biên độ là khoảng cách từ điểm tới gốc: A = √(I² + Q²).
3tn10 Trên chòm sao, biên độ là khoảng cách tới gốc, pha là góc. Kiểu nào có các điểm rải trên lưới vuông?
4tn6 Đổi ngược: P(mW) = 10^(dBm/10).
4tn7 dBm so với 1 mW, dBW so với 1 W. Hai mốc này chênh nhau 1000 lần.
4tn8 Không cộng trực tiếp hai số dBm. Công suất gấp đôi thì mức tăng thêm mấy dB?
4tn9 Độ lợi của chảo: G = 4πA_e/λ². Diện tích tăng thì G thế nào, và búp sóng thế nào?
5tn7 Dùng L(d) = L_0 + 10n log(d/d_0).
5tn8 Đặt 10n log(tỉ số khoảng cách) bằng phần dự trữ, rồi giải ngược ra tỉ số.
5tn9 Suy hao tăng 20 log(f_2/f_1).
5tn10 So kích thước và độ nhẵn của bề mặt với bước sóng: lớn và nhẵn, cạnh, hay gồ ghề cỡ λ?
6tn7 Độ trễ = quãng đường dài thêm/c. Mẹo: 300 m ứng với 1 µs.
6tn8 Rician khác Rayleigh ở chỗ có một đường trội. Nơi nào có đường nhìn thẳng tới trạm phát?
6tn9 Tỉ lệ chồng lấn = độ trễ/độ dài ký hiệu.
6tn10 Dùng f_d = v/λ = v f/c.
7tn7 Tỉ lệ mã của mã khối (n; k) là k/n.
7tn8 Phát theo cột thì các ký hiệu liên tiếp thuộc các từ mã khác nhau. Chia độ dài cụm lỗi cho số từ mã.
7tn9 Trong ba cách dùng nhiều ăng-ten, cách nào chỉnh pha để các sóng cộng nhau ở một hướng?
7tn10 Ghép kênh không gian: số luồng tối đa = số nhỏ hơn giữa ăng-ten phát và ăng-ten thu.
8tn7 Tổng số sóng mang con: N = B/Δf.
8tn8 Hiệu suất thời gian = phần có ích/(phần có ích + CP).
8tn9 Máy phát đi từ miền tần số (các sóng mang con) sang miền thời gian. Phép biến đổi nào làm việc đó?
8tn10 Các sóng mang con chồng phổ mà không nhiễu nhau nhờ mỗi đỉnh rơi đúng vào điểm 0 của các sóng khác. Lệch tần số thì sao?
9tn7 Nhân từng chip với mã của A rồi cộng lại. Dấu của tổng cho biết bit.
9tn8 Độ lợi xử lý G_p = 10 log(số chip mỗi bit).
9tn9 Nhảy đều thì tỉ lệ bước nhảy bị trúng bằng số kênh bị nhiễu chia cho tổng số kênh.
9tn10 Càng đông thì nền nhiễu càng cao, mà máy ở biên phải thắng được nền nhiễu đó với công suất có hạn.
10tn9 S = G e^(−G). Tìm G để S lớn nhất bằng cách lấy đạo hàm.
10tn10 Có hai cách cảm nhận sóng mang: vật lý (đo năng lượng) và ảo (NAV). Cần cả hai cùng báo rảnh hay chỉ một?
10tn11 Không có ACK thì trạm không biết là va chạm hay kênh xấu. Backoff nhị phân làm gì với cửa sổ?
10tn12 RTS/CTS tốn một phần thời gian cố định. Khi nào phần tiết kiệm được lớn hơn phần tốn thêm?
10tn13 DHCP cho máy đủ thông tin để gửi gói ra ngoài mạng. Muốn gửi một gói ra Internet thì máy cần biết những gì?
11tn8 Số kênh mỗi ô = tổng số kênh/N.
11tn9 Ăng-ten đa hướng thu nhiễu từ cả 6 ô đồng kênh. Ăng-ten 120° thì nhìn thấy bao nhiêu phần?
11tn10 Số thuê bao = lưu lượng ô chịu được/lưu lượng mỗi thuê bao.
11tn11 Tính 3N trước, (√(3N))^4 = (3N)², chia 6, rồi lấy 10 log.
12tn9 GSM chỉ mã hoá phần đi trong không khí, không mã hoá từ đầu này tới đầu kia.
12tn10 MME thuộc mặt phẳng điều khiển, không chở dữ liệu người dùng. Chữ M thứ hai là mobility.
12tn11 Khoảng cách 15 kHz có 1 slot mỗi ms. Số slot tăng cùng tỉ lệ với khoảng cách sóng mang con.
12tn12 Công bằng tỉ lệ so mỗi máy với chính nó, không so tốc độ tuyệt đối giữa các máy.
12tn13 Thoại cần trễ nhỏ và tốc độ được bảo đảm (GBR). Tìm loại bearer không phải mặc định.
1tn10 So các mức BER điển hình: cáp quang rất nhỏ, cáp đồng nhỏ, vô tuyến sóng yếu lớn hơn nhiều bậc.
1tn11 Đây là tái sử dụng tần số theo không gian, dựa vào suy hao theo khoảng cách.
1tn12 Đổi byte ra bit. Khi n × BER nhỏ, xác suất khung lỗi xấp xỉ n × BER.
1tn13 Số bit sai mỗi giây = tốc độ bit × BER. Lấy nghịch đảo để ra khoảng thời gian giữa hai lần sai.
1tn14 Khi hai dây xoắn vào nhau, nhiễu tác động lên hai dây gần như bằng nhau. Máy thu lại lấy hiệu của hai dây.
2tn10 Tần số là nghịch đảo của chu kỳ: f = 1/T. 1 ns ứng với 1 GHz.
2tn11 Độ lệch pha: Δφ = 360° × f × Δt.
2tn12 Điện trường, từ trường và hướng truyền vuông góc với nhau từng đôi.
2tn13 Dùng λ = c/f. Mẹo: λ (cm) = 30/f (GHz).
2tn14 Viết s(t) = A sin(2πft + φ) và xem những ký hiệu nào có thể thay đổi theo dữ liệu.
3tn11 Kênh không nhiễu dùng Nyquist: C = 2B log_2 M.
3tn12 Biến đổi Shannon: SNR = 2^(C/B) − 1, sau đó đổi ra dB bằng 10 log.
3tn13 Mỗi điểm QPSK nằm giữa một góc phần tư. Quay bao nhiêu độ thì chạm trục ranh giới?
3tn14 Trong MFSK mỗi tổ hợp bit ứng với một tần số: M = 2^(số bit).
3tn15 Khi nhân với cos rồi lấy trung bình, cos² để lại một hệ số cố định phía trước I. Hệ số đó là bao nhiêu?
4tn10 Mốc cần nhớ: 30 dBm = 1 W. Mỗi 10 dB là 10 lần.
4tn11 EIRP (dBm) = công suất phát − mất trên cáp + độ lợi ăng-ten.
4tn12 Mật độ công suất S = EIRP/(4πd²).
4tn13 Hình dung giản đồ bức xạ của lưỡng cực: hình chiếc bánh vòng bao quanh dây. Lỗ của bánh nằm ở đâu?
4tn14 Tách 16 dB = 10 dB + 6 dB, rồi nhân số lần tương ứng.
5tn11 Dùng L = 20 log f + 20 log d − 147,56, với f tính bằng Hz và d tính bằng mét.
5tn12 Quỹ đường truyền: P_r = P_t + G_t + G_r − L.
5tn13 Giải L_0 + 10n log d = suy hao tối đa để tìm d.
5tn14 Chênh lệch chỉ do tần số: 20 log(f_2/f_1).
5tn15 Băng 2,4 GHz chỉ rộng khoảng 80 MHz. Đếm xem đặt được mấy kênh không chồng nhau.
6tn11 Tính hiệu đường đi chia λ: số nguyên thì cộng, số nguyên cộng một nửa thì triệt.
6tn12 Tính B_c ≈ 1/τ. Fading phẳng khi tín hiệu hẹp hơn nhiều so với B_c.
6tn13 Hai trục phân loại: kênh đổi nhanh hay chậm theo thời gian, và phẳng hay chọn lọc theo tần số.
6tn14 K = công suất đường trội/công suất tán xạ. Giải ra tử số.
6tn15 ISI do bản sao trễ gây ra, không phải do tín hiệu yếu. Cách nào xử lý được bản sao trễ?
7tn11 Tốc độ thô = tốc độ có ích/tỉ lệ mã.
7tn12 MRC cộng SNR các nhánh, sau đó thay vào C = B log_2(1 + SNR).
7tn13 Số luồng tối đa = min(số ăng-ten phát; số ăng-ten thu).
7tn14 MRC nhân với liên hợp phức h* để bỏ pha, nên h*h = |h|².
7tn15 Khoảng cách tối thiểu để các nhánh độc lập là khoảng λ/2.
8tn11 Phần có ích là nghịch đảo của khoảng cách sóng mang con: T = 1/Δf.
8tn12 CP = T/4 phải ít nhất bằng trải trễ, mà T = N/B. Giải ra N rồi làm tròn lên luỹ thừa của 2.
8tn13 OFDM không vượt được giới hạn Shannon. Hãy nghĩ tới lý do người ta làm ký hiệu dài ra.
8tn14 Chữ A nghĩa là đa truy nhập (multiple access).
8tn15 CP không chở dữ liệu mới. Xem hiệu suất thời gian T/(T + T_CP).
9tn11 Tốc độ ký hiệu = tốc độ chip/SF.
9tn12 Tương quan dương là bit 1, âm là bit 0. Bằng 0 nghĩa là trong tín hiệu tổng có phần nào của mã đó không?
9tn13 Viết chuỗi chip của từng máy (bit 0 thì đảo dấu mã), rồi cộng từng vị trí.
9tn14 XOR với 1 thì đảo bit, XOR với 0 thì giữ nguyên.
9tn15 Lấy hiệu hai độ lợi: 10 log(SF_2/SF_1).
10tn14 S = G e^(−G). Thay G vào.
10tn15 Mỗi lần hỏng, CW mới = 2 × (CW cũ + 1) − 1.
10tn16 Số khe rút đều từ 0 đến CW nên trung bình là CW/2. Nhân với độ dài một khe.
10tn17 Trạm ẩn thì không nghe thấy nhau nên va chạm. Trạm phơi thì ngược lại: nghe thấy nên làm gì dù không cần?
10tn18 Ba loại khung: dữ liệu, điều khiển (giúp trao đổi dữ liệu trên kênh), quản lý (lập và giữ liên kết).
10tn19 Các AP trong một ESS nối với cùng một mạng. Việc đổi AP nằm ở tầng mấy?
11tn12 N = i² + ij + j², với i và j là số ô đi theo hai hướng.
11tn13 Khoảng cách hai ô đồng kênh gần nhất: D = R√(3N).
11tn14 Với một ô nhiễu thì C/I = (√(3N))^n, không chia 6. Sau đó lấy 10 log.
11tn15 Lưu lượng được phục vụ = lưu lượng đưa vào × (1 − xác suất nghẽn).
11tn16 Kết hợp hai điều kiện (trạm cũ yếu, trạm mới mạnh hơn hẳn) thì chuyển nhiều hay ít hơn so với một điều kiện?
12tn14 Tốc độ của sóng mang chia đều cho 8 khe.
12tn15 Hai Node B cùng nhận tín hiệu của máy. Nút nào nằm phía trên điều khiển cả hai?
12tn16 HSS giữ hai loại thứ: dữ liệu thuê bao và việc xác thực. Trong lõi 5G hai việc đó tách ra.
12tn17 Tốc độ = số khối × số phần tử mỗi khối × số bit mỗi ký hiệu/0,5 ms.
12tn18 Khứ hồi là đi và về. Lấy tổng quãng đường chia cho tốc độ ánh sáng trong cáp.
12tn19 DU là phần phân tán, CU là phần tập trung. Việc cần phản ứng nhanh nên đặt gần hay xa ăng-ten?
1ds1 Máy phát nghe ở chỗ của nó, còn va chạm xảy ra ở chỗ của máy thu. Hai nơi có luôn giống nhau không?
1ds2 “Không cấp phép” là không cần xin phép và trả tiền. Luật còn quy định gì về EIRP?
1ds3 Nhiễu phụ thuộc vào việc sóng có tới máy thu không, không phụ thuộc hai mạng có quen nhau không.
2ds1 Dùng λ = c/f, với c không đổi.
2ds2 Trong hai loại sóng, loại nào cần vật chất để dao động?
2ds3 Pha là vị trí trong chu kỳ. Vị trí đó được tính so với mốc nào?
3ds1 PSK dồn mọi điểm trên một vòng tròn, QAM rải điểm trên cả mặt phẳng.
3ds2 Trong C = B log_2(1 + SNR), SNR là số lần hay là dB?
3ds3 Bộ tích phân dùng để xoá các thành phần ở 2f_c. Tín hiệu mạnh lên thì các thành phần đó có tự mất không?
4ds1 Dùng P(mW) = 10^(dBm/10) với dBm = 0.
4ds2 HPBW là độ rộng búp ở mức nửa công suất. Nửa công suất ứng với mấy dB?
4ds3 Nhớ lại tính thuận nghịch của ăng-ten.
5ds1 Đổi ra số lần: 10^(−3/10).
5ds2 Tốc độ cao dùng điều chế bậc cao, cần SNR lớn hơn. Vậy mức thu tối thiểu phải cao lên hay thấp đi?
5ds3 Dự trữ dùng để bù phần tín hiệu tụt xuống khi có fading hoặc vật che.
6ds1 So băng thông tín hiệu với băng thông kết hợp: hẹp hơn thì phẳng, rộng hơn thì chọn lọc.
6ds2 Kênh nào có đường trội nên dao động ít hơn? Kênh dao động sâu hơn cần dự trữ thế nào?
6ds3 Tốc độ ký hiệu tăng thì mỗi ký hiệu dài ra hay ngắn lại? Trong khi độ trễ của tiếng vọng không đổi.
7ds1 ARQ cần máy thu báo lại điều gì cho máy phát? FEC có cần báo lại không?
7ds2 So hai cách: một cách chọn nhánh mạnh nhất, một cách cộng các nhánh.
7ds3 Muốn tách các luồng thì các đường truyền phải giống hay khác nhau? Môi trường nào tạo ra điều đó?
8ds1 T = 1/Δf. Khoảng cách nhỏ hơn thì T thế nào?
8ds2 Trong cửa sổ FFT, bản sao trễ phải trọn chu kỳ thì mới giữ được trực giao. Khoảng lặng có bảo đảm điều đó không?
8ds3 Các sóng mang con trong OFDM có chồng phổ lên nhau không, và nhờ tính chất gì mà không nhiễu nhau?
9ds1 FH nghĩa là nhảy tần. Tại một thời điểm máy phát ở bao nhiêu tần số?
9ds2 Trực giao nghĩa là hai mã không có phần chung. Khi đó tổng các tích từng chip bằng mấy?
9ds3 Trong FDMA, TDMA, CDMA, chữ F, T, C cho biết các máy được phân biệt bằng gì?
10ds1 Sau khi khung dữ liệu kết thúc, bên nào chờ ngắn hơn: máy thu hay trạm khác muốn phát?
10ds2 Địa chỉ MAC có được mã hoá trong khung không? Người khác có đổi MAC của máy mình được không?
10ds3 Phần đầu báo độ dài và tốc độ khung. Những trạm nào cần đọc được, và tốc độ nào dễ đọc nhất?
10ds4 1-persistent phát ngay khi kênh vừa rảnh. Khi nhiều trạm cùng đợi thì sao?
11ds1 Mềm là “nối trước, cắt sau”; cứng là “cắt trước, nối sau”.
11ds2 Hiệu quả gộp kênh: một nhóm kênh lớn dùng chung so với hai nhóm nhỏ tách rời, bên nào ít có kênh ngồi không hơn?
11ds3 D = R√(3N). N giảm thì các ô đồng kênh gần hay xa hơn?
12ds1 Bộ lập lịch này luôn chọn máy có tốc độ cao nhất. Máy ở biên ô có khi nào cao nhất không?
12ds2 Nút nào cấp địa chỉ IP? Nút đó có đổi khi máy sang eNodeB khác không?
12ds3 Khuếch đại phi tuyến làm méo biên độ. Nếu biên độ không mang thông tin và không đổi thì sao?
12ds4 LTE có còn phần lõi chuyển mạch kênh không? Chữ “Vo” trong VoLTE giống trong VoIP.
1ds4 TCP chỉ thấy gói không được xác nhận. Nó có biết gói mất ở chặng nào không?
1ds5 So môi trường truyền: cáp giữ tín hiệu trong dây, còn sóng vô tuyến thì đi đâu?
2ds4 Chu kỳ là nghịch đảo của tần số: T = 1/f.
2ds5 So độ rộng của dải dưới 1 GHz với độ rộng của dải milimét.
3ds4 Baud đếm ký hiệu mỗi giây. Một ký hiệu có luôn mang đúng một bit không?
3ds5 Fading làm đổi đại lượng nào của tín hiệu trước hết? ASK đặt thông tin ở đâu?
4ds4 dBi so sánh ăng-ten với cái gì? Kết quả của phép so sánh là tỉ số hay là mức?
4ds5 Ăng-ten phần tư sóng chỉ có một nửa lưỡng cực. Nửa còn lại được tạo ra nhờ đâu?
5ds4 Dùng 10n log(d_2/d_1) với tỉ số khoảng cách là 10.
5ds5 Phân biệt điều kiện của phản xạ và tán xạ theo kích thước, độ gồ ghề của vật so với λ.
6ds4 “Chọn lọc” nghĩa là các phần của dải bị ảnh hưởng giống hay khác nhau?
6ds5 Fading do các bản sao cộng hoặc triệt nhau. Bản sao có đổi khi chỉ có vật xung quanh di chuyển không?
7ds4 Zero forcing nhân với ma trận nghịch đảo, mà nghịch đảo có chia cho định thức.
7ds5 FEC gửi kèm bit dư từ trước, khi chưa biết khung có lỗi hay không.
8ds4 Phần chồng lấn dài bằng độ trễ của tiếng vọng. Phần đó rơi vào đâu khi CP dài hơn?
8ds5 Tỉ lệ chồng lấn = độ trễ/độ dài ký hiệu. OFDM thay đổi mẫu số theo hướng nào?
9ds4 Không có mã trải thì tín hiệu bị trải rộng, công suất thấp, trông giống gì?
9ds5 Ở đường lên, các máy có đồng bộ với nhau hoàn hảo không? Khi trực giao không còn hoàn hảo thì máy ở gần gây ra gì?
10ds5 NAV được nạp từ trường Duration. Không giải mã được khung thì có đọc được trường này không?
10ds6 Trạm phơi nhịn phát dù phát cũng không sao. Hậu quả là va chạm hay là lãng phí?
11ds4 Femto là loại ô nhỏ nhất. Ai thường lắp nó và ai được dùng?
11ds5 Ngưỡng thấp thì máy chờ tín hiệu yếu tới mức nào mới chuyển? Khi đó cuộc gọi ra sao?
12ds5 Inactive giữ lại thông tin thiết lập kết nối. Nhờ vậy lúc thức dậy bớt được gì?
12ds6 PGW của 4G vừa chuyển dữ liệu vừa cấp IP. Sang 5G, mặt phẳng điều khiển và người dùng tách ra thế nào?
1ds6 Số bit lỗi trung bình mỗi khung = n × BER.
1ds7 Hai loại phổ này được phân biệt bằng luật hay bằng vật lý?
1ds8 Tín hiệu trong cáp gần như nằm gọn trong dây. So với việc hai mạng vô tuyến dùng chung một kênh.
2ds6 Lệch 180° nghĩa là đỉnh của sóng này gặp phần nào của sóng kia?
2ds7 Tốc độ của sóng điện từ trong không khí có phụ thuộc tần số không?
2ds8 Một chu kỳ ứng với 360°. Lập tỉ lệ.
3ds6 Vẽ bốn điểm (±1; ±1) và xem chúng cách gốc bao nhiêu, cách nhau bao nhiêu độ.
3ds7 Trong s(t) = I cos − Q sin, muốn đổi sang chòm sao khác thì chỉ cần đổi gì?
3ds8 Trong C = B log_2(1 + SNR), B đứng ngoài hay trong log?
4ds6 Đổi độ giảm 10 dB ra số lần: 10^(10/10).
4ds7 Có ăng-ten thật nào phát đều hoàn toàn theo mọi hướng không? Chữ “i” trong dBi nói tới gì?
4ds8 EIRP = công suất phát − mất trên cáp + độ lợi ăng-ten.
5ds6 Từ 10n log(tỉ số khoảng cách) = 3 dB, thử với n = 2 xem tỉ số là bao nhiêu.
5ds7 Dạng tích nhân các đại lượng tính bằng số lần, dạng dB thì cộng.
5ds8 Xem thừa số f² trong công thức đến từ không khí hay từ diện tích hứng sóng của ăng-ten thu.
6ds6 Tỉ lệ chồng lấn = độ trễ/độ dài ký hiệu.
6ds7 So tốc độ, rồi dùng f_d = v/λ. Kênh đổi càng nhanh khi f_d càng lớn.
6ds8 Xáo trộn chỉ rải được cụm lỗi ngắn hơn khối xáo trộn. Khối dài nhiều giây thì độ trễ thế nào?
7ds6 Xáo trộn phải gom đủ khối rồi mới sắp lại được. Thoại chịu được trễ bao nhiêu?
7ds7 Chữ MU nghĩa là nhiều người dùng. Các máy được tách nhau bằng tần số hay bằng không gian?
7ds8 Trong C = B log_2(1 + SNR), SNR nằm trong log, còn số luồng nằm ở đâu?
8ds6 Δf = B/N và T = 1/Δf.
8ds7 Hố fading thường trùm lên vài sóng mang con cạnh nhau. Khi đó một từ mã nên được đặt thế nào?
8ds8 Nhớ hình phổ các hàm sinc chồng nhau trong OFDM.
9ds6 Độ lợi xử lý = 10 log SF, còn tốc độ ký hiệu = tốc độ chip/SF.
9ds7 Máy thu phải ở đúng tần số vào đúng lúc. Muốn vậy cần biết trước điều gì?
9ds8 Nhớ mã Barker trong 802.11 ở tốc độ 1 và 2 Mbit/s.
10ds7 RTS/CTS bắt trạm nghe được phải im lặng. Điều đó giúp trạm ẩn, còn với trạm phơi thì sao?
10ds8 Bộ đếm lùi có “đóng băng” khi kênh bận không?
10ds9 Đo năng lượng trên kênh có cần hiểu nội dung tín hiệu không? NAV thì sao?
11ds6 Vì sao người ta vẽ ô lục giác? Vùng phủ thật còn phụ thuộc địa hình và vật cản.
11ds7 Công suất giảm được = 10n log(R_cũ/R_mới).
11ds8 LCC viết tắt của lost calls cleared. Chữ “cleared” nói gì về cuộc gọi bị nghẽn?
12ds7 Một sóng mang GSM có mấy khe TDMA?
12ds8 5G NR nổi tiếng với khoảng cách sóng mang con thay đổi được. Khái niệm đó thuộc kỹ thuật nào?
12ds9 Nhớ tên hai giao diện: S1 và X2. Giao diện nào nối về lõi, giao diện nào nối giữa các trạm?
1tl1 CSMA/CD phát hiện va chạm bằng cách nào? Máy phát phải làm hai việc gì cùng lúc? | So độ mạnh của tín hiệu tự phát với tín hiệu từ xa tại ăng-ten của chính máy phát, tính theo dB. | Va chạm xảy ra ở máy nào, còn máy đang nghe kênh là máy nào? Nghĩ tới trạm ẩn. | Không phát hiện được va chạm thì WiFi thay bằng cách gì, và biết khung đã tới nhờ khung nào?
1tl2 Tầng vật lý: khi người dùng đi, khoảng cách và vật cản đổi thì chất lượng kênh ra sao? | Tầng liên kết: máy đang nối với AP, sang 4G thì nối với gì? Việc đổi điểm nối này gọi là gì? | Tầng mạng: mỗi mạng cấp cho máy một loại địa chỉ. Sang mạng khác thì địa chỉ đó thế nào? | Tầng giao vận: phiên TCP được nhận ra bằng gì? Thứ đó đổi thì phiên ra sao, và nên tách hai vai trò nào của địa chỉ?
1tl3 Đổi byte ra bit, rồi viết công thức xác suất mọi bit trong khung đều đúng theo BER. | Thay BER của cáp vào (1 − BER)^n. | Thay BER của vô tuyến vào cùng công thức, rồi so tỉ lệ khung hỏng với cáp. | So cái giá của việc gửi lại ở hai kênh. Khi bản gửi lại cũng dễ hỏng thì máy thu cần được giúp thế nào để tự xoay xở?
2tl1 Nói về lan truyền: 700 MHz suy hao và vượt vật cản thế nào so với 3,5 GHz? | Từ tầm phủ xa suy ra số trạm cần đặt. Nông thôn có mật độ dân ra sao? | Dải nào còn nhiều băng thông? Băng thông liên quan thế nào tới tốc độ và dung lượng? | 3,5 GHz có nhược điểm gì về tầm phủ, và vì sao trong thành phố điều đó chấp nhận được? Nghĩ thêm về kích thước ăng-ten.
2tl2 Bắt đầu từ dòng điện trong ăng-ten: dòng biến thiên tạo ra trường nào quanh dây? | Hai trường biến thiên sinh ra nhau thế nào, và lan đi với tốc độ bao nhiêu? | Dòng một chiều tạo ra từ trường kiểu gì? Từ trường đó có sinh ra điện trường biến thiên không? | Mô tả hướng của điện trường, từ trường và hướng truyền so với nhau. Phân cực được tính theo trường nào?
2tl3 Công thức liên hệ bước sóng, tần số và tốc độ ánh sáng. | Thay 700 MHz vào công thức, rồi chia 4. | Thay 3,5 GHz vào công thức, rồi chia 4. | So hai chiều dài ăng-ten. Nhiều ăng-ten đặt chung phải cách nhau khoảng λ/2, vậy băng nào dễ nhét vào điện thoại hơn?
3tl1 Nhân s(t) = I cos − Q sin với −sin(2πf_c t), viết ra hai số hạng. | Dùng công thức hạ bậc cho sin² và công thức sin x cos x. Số hạng nào không phụ thuộc thời gian? | Lấy trung bình một sóng dao động ở 2f_c trên cả ký hiệu thì ra gì? | Hệ số đứng trước Q sau tích phân là bao nhiêu, từ đâu ra, và bù lại bằng cách nào?
3tl2 M-PSK chỉ đổi đại lượng nào? Các điểm nằm trên hình gì, và chuyện gì xảy ra khi M tăng? | M-QAM đổi những đại lượng nào? Các điểm rải ra ở đâu? | So khoảng cách nhỏ nhất giữa hai điểm (d_min) khi M = 16 và cùng năng lượng trung bình. | QAM phải trả giá gì khi biên độ thay đổi? Nghĩ tới bộ khuếch đại và việc ước lượng kênh.
3tl3 Đổi SNR từ dB ra số lần: 10^(dB/10). | Thay vào Shannon C = B log_2(1 + SNR). | Tốc độ dữ liệu = tốc độ ký hiệu × số bit mỗi ký hiệu × tỉ lệ mã, rồi so với C. | Tăng M thì các điểm chòm sao thế nào, cần SNR ra sao? C có vai trò gì?
4tl1 Ăng-ten là thiết bị thụ động. Tổng công suất bức xạ so với công suất đưa vào thế nào? | Độ lợi từ đâu mà có, nếu không có thêm công suất? | Đổi 10 dBi ra số lần. Số lần đó so với ăng-ten nào, theo hướng nào? | Được mạnh ở một hướng thì các hướng khác và độ rộng búp sóng ra sao?
4tl2 Đổi mW ra dBm: 10 log(P tính bằng mW). | EIRP = công suất phát − mất trên cáp + độ lợi, rồi đổi ngược ra W. | So EIRP với giới hạn, cả hai cùng tính bằng dBm. | Có thể chỉnh số hạng nào trong công thức EIRP để bớt đi đúng phần vượt?
4tl3 Phân cực là hướng của trường nào? Ăng-ten thu lấy được thành phần nào của trường đó? | Quy luật liên hệ công suất thu với góc lệch là hàm gì của góc? | Thay 45° và 90° vào cos². | Lý thuyết nói lệch 90° mất hết, nhưng trong phòng có hiện tượng gì làm phương điện trường đổi?
5tl1 L = 20 log f + 20 log d − 147,56, với f tính bằng Hz và d tính bằng mét. | P_r = P_t + G_t + G_r − L. | Độ dự trữ = P_r − độ nhạy. | Trừ thêm phần mất qua tường vào độ dự trữ, rồi so với mức dao động thường gặp của fading.
5tl2 Phản xạ: bề mặt như thế nào so với λ? Tìm một ví dụ trong thành phố. | Nhiễu xạ: xảy ra ở phần nào của vật lớn, sóng đi tiếp ra sao? | Tán xạ: vật có kích thước cỡ nào so với λ, năng lượng toả ra thế nào? | Ba hiện tượng này giúp gì khi không nhìn thấy trạm, và gây rắc rối gì khi tạo ra nhiều bản sao?
5tl3 Mô hình suy hao theo log khoảng cách, với mốc d_0. | Lập hiệu suy hao giữa hai khoảng cách đã đo rồi giải ra n. | Thay n vừa tìm vào mô hình ở khoảng cách mới. | So n với 2 (không gian tự do) và với các mức điển hình của đô thị, trong nhà.
6tl1 Sóng tới máy thu theo mấy đường, do những hiện tượng nào? | Các bản sao đi quãng đường khác nhau thì pha thế nào? Khi nào cộng, khi nào triệt? | Phải dịch bao nhiêu phần bước sóng để đổi từ triệt sang cộng? Tính λ ở tần số của đề. | Gọi tên loại fading này, rồi so với phần suy hao do khoảng cách.
6tl2 Khi ở xa, nhiễu nền có đổi không khi ta phát mạnh hơn? SNR ra sao, còn cách nào khác? | Với fading, tăng công suất có vai trò như phần dự trữ. Cách nào tận dụng việc không phải mọi đường đều hỏng cùng lúc? | Với ISI, bản sao trễ thay đổi thế nào khi ta phát mạnh hơn? | Muốn chữa ISI thì thay đổi gì ở độ dài ký hiệu, hoặc xử lý gì ở máy thu?
6tl3 Độ trễ = quãng đường dài thêm/c. | Tỉ lệ chồng lấn = độ trễ/độ dài ký hiệu. | B_c ≈ 1/τ. | So độ rộng tín hiệu với B_c để kết luận phẳng hay chọn lọc.
7tl1 Hố fading kéo dài qua nhiều bit thì lỗi phân bố thế nào? | FEC sửa được bao nhiêu lỗi trong một từ mã? Cụm lỗi rơi trọn vào một từ mã thì sao? | Xáo trộn đổi thứ tự gửi để cụm lỗi phân bố lại thế nào? Bản thân nó có sửa lỗi không? | Máy thu phải chờ gì trước khi sắp lại được? Điều đó ảnh hưởng gì tới thoại?
7tl2 Với h = a + bj thì |h|² = a² + b². | MRC cộng các |h|², chọn lọc chỉ lấy số lớn nhất. | Lợi về SNR tính theo dB = 10 log(tỉ số hai kết quả). | Nếu cộng thẳng hai tín hiệu lệch pha thì có thể xảy ra gì? MRC làm gì với pha và trọng số trước khi cộng?
7tl3 (a) Mục tiêu là liên kết bền hơn: cách nào gửi cùng dữ liệu qua nhiều đường độc lập? | (b) Mục tiêu là phủ xa hơn: cách nào dồn năng lượng về một hướng? | (c) Mục tiêu là nhanh hơn khi SNR cao và nhiều phản xạ: cách nào gửi nhiều luồng khác nhau? | (d) Mục tiêu là nhiều máy, mỗi máy ít ăng-ten: cách nào phục vụ nhiều máy cùng lúc?
8tl1 Ký hiệu của hệ một sóng mang dài khoảng 1/B. So độ dài đó với độ trễ của tiếng vọng. | OFDM chia dữ liệu cho nhiều sóng mang con. Ký hiệu dài ra bao nhiêu lần? | So độ dài CP với độ trễ của tiếng vọng. Phần chồng lấn rơi vào đâu? | So độ rộng mỗi sóng mang con với băng thông kết hợp (1/τ). Kênh trong phạm vi đó thế nào, cân bằng ra sao?
8tl2 Tổng số sóng mang con: N = B/Δf. | T_u = 1/Δf, cộng thêm CP. | R = số sóng mang con dữ liệu × số bit × tỉ lệ mã/độ dài ký hiệu. | Hiệu suất thời gian = T_u/(T_u + T_CP).
8tl3 Nhiều sóng mang con tình cờ cùng pha thì công suất đỉnh so với trung bình thế nào? Tỉ số đó tên là gì? | Để đỉnh không bị méo, bộ khuếch đại phải chạy ở mức nào phần lớn thời gian? Hiệu suất ra sao? | Đường xuống do ai phát? Bên đó có nguồn điện và bộ khuếch đại thế nào? | Đường lên do điện thoại phát, chạy bằng gì? LTE thêm khối nào trước OFDM để giảm tỉ số đỉnh?
8tl4 Ở tế bào lớn, tiếng vọng đi xa hơn bao nhiêu so với trong nhà? Đổi ra thời gian trễ. | So độ trễ đó với CP của WiFi. Vượt CP thì hỏng những gì? | Nếu chỉ kéo dài CP mà giữ nguyên ký hiệu thì hiệu suất thời gian ra sao? | Nhớ thông số của LTE: Δf, độ dài ký hiệu, CP. Khoảng cách sóng mang con hẹp có nhược điểm gì?
9tl1 Nhân từng chip của hai mã rồi cộng lại. | Viết chuỗi chip mỗi máy phát (bit 0 thì đảo dấu mã), rồi cộng từng vị trí. | Giải mã cho A: nhân tín hiệu tổng với mã A, cộng lại, xem dấu. | Giải mã cho B: làm tương tự với mã B.
9tl2 FHSS dùng phổ thế nào theo thời gian: mỗi lúc chiếm bao nhiêu kênh? | Nhiễu nằm cố định ở một phần dải. Những bước nhảy nào của FHSS bị ảnh hưởng, bù bằng cách nào? | DSSS thay mỗi bit bằng gì, và chiếm dải rộng hay hẹp? | Khi giải trải ở máy thu DSSS, tín hiệu và nhiễu băng hẹp thay đổi ngược nhau thế nào?
9tl3 Chênh lệch mức thu = 10n log(d_2/d_1), rồi đổi ra số lần. | Các máy CDMA dùng chung tần số, cùng lúc. Máy mạnh hơn rất nhiều ảnh hưởng tới máy yếu thế nào? Tên bài toán là gì? | Muốn hai máy tới trạm bằng nhau thì mỗi máy phải phát thế nào? | Kênh thay đổi nhanh hay chậm? Suy ra yêu cầu về nhịp điều chỉnh.
10tl1 Trước khi gửi RTS, trạm phải thấy kênh rảnh bao lâu và làm gì tiếp theo? | Thứ tự các khung sau RTS là gì, cách nhau khoảng nào? | So SIFS với DIFS. Điều đó ngăn ai chen vào? | Trường nào trong RTS/CTS báo thời gian chiếm kênh? Trạm ẩn nghe được khung nào trong hai khung?
10tl2 DIFS = SIFS + 2 × khe. | Thời điểm phát = DIFS + số khe rút được × độ dài khe. | Trong lúc A đếm, B cũng đếm. Khi A phát thì B còn lại mấy khe? | Sau khi A xong, B phải chờ gì, rồi đếm tiếp hay rút số mới?
10tl3 G = tổng số khung mỗi giây của mọi trạm × thời gian một khung. | ALOHA thuần: S = G e^(−2G). Slotted: S = G e^(−G). | So khoảng nguy hiểm của hai cách: khung khác bắt đầu trong khoảng nào thì gây va chạm? | Chia khe thì các trạm phải thống nhất với nhau điều gì?
10tl4 Liệt kê các khoảng thời gian trong một lần gửi mà không chở dữ liệu người dùng. | Phần đầu và khung điều khiển gửi ở tốc độ nào? Khung ngắn thì phần này chiếm tỉ lệ ra sao? | Kênh dùng chung: càng đông máy thì điều gì xảy ra với va chạm và cửa sổ tranh chấp? | Máy ở xa hoặc kênh xấu có giữ được mức điều chế của 54 Mbit/s không?
10tl5 PSK là khoá chung cho mọi người. Một người nghỉ việc thì phải làm gì? | Với khoá chung, mạng có biết ai đang dùng không? | Enterprise xác thực từng người bằng gì, qua máy chủ nào? Chặn một người thì làm sao? | Địa chỉ MAC có bí mật không, có đổi được không, và nó gắn với người hay với thiết bị?
11tl1 Số kênh mỗi ô = tổng số kênh/N, tính cho từng N. | D = R√(3N), tính cho từng N. | Ô đồng kênh ở xa hơn thì nhiễu đồng kênh và C/I thế nào? | N nào cho nhiều kênh mỗi ô hơn? Nguyên tắc chọn N dựa vào yêu cầu gì?
11tl2 A = số cuộc mỗi phút × thời gian trung bình mỗi cuộc. | So A với mức tải tối đa trong bảng Erlang B ở từng xác suất nghẽn. | Xác suất nghẽn nói về chuyện gì xảy ra với cuộc gọi mới? | Muốn giảm nghẽn thì có hai hướng: tăng số kênh, hoặc làm gì với tải của mỗi ô?
11tl3 Máy chuyển qua chuyển lại giữa hai trạm: hiện tượng này tên là gì? | Ở biên ô, hai tín hiệu so với nhau thế nào? Quy tắc “ai mạnh hơn thì chuyển” sẽ ra sao khi có fading? | Thêm điều kiện gì để không chuyển chỉ vì chênh lệch nhỏ? Có thể kết hợp thêm điều kiện nào về trạm cũ? | Đặt biên trễ quá lớn hoặc ngưỡng quá thấp thì chuyện gì xảy ra?
11tl4 Vòng hở: máy tự đo gì, và suy ra công suất phát thế nào? | Vòng hở giả định gì về hai chiều lên và xuống? Khi hai chiều dùng hai tần số thì giả định đó ra sao? | Vòng kín: ai đo, ai ra lệnh? Ưu và nhược điểm so với vòng hở? | Kết hợp hai vòng: vòng nào hợp để đặt mức ban đầu, vòng nào hợp để tinh chỉnh?
12tl1 Máy thấy vùng định vị (LA) mới thì báo cho ai? Cơ sở dữ liệu nào ở nơi đến lưu lại? | Cơ sở dữ liệu chính của cả mạng phải sửa thông tin gì? | Cuộc gọi tới đi vào MSC cổng. Nó hỏi ai để biết phải chuyển đi đâu? | MSC nơi đến biết máy ở LA nào nhưng chưa biết ở ô nào. Nó làm gì để tìm?
12tl2 Trong UMTS, nút nào lo thu phát, nút nào điều khiển nhiều trạm? | Kể các việc của RNC: tài nguyên, người dùng mới, chuyển giao… | LTE chuyển các việc đó vào đâu? Các trạm nói chuyện với nhau qua giao diện nào? | Quyết định ngay tại trạm thì trễ và lập lịch được lợi gì? LTE bỏ kiểu chuyển giao nào?
12tl3 Số phần tử tài nguyên = số khối × 12 sóng mang con × 7 ký hiệu. | Tốc độ = số phần tử × số bit mỗi ký hiệu/0,5 ms. | Hai lớp MIMO thì nhân thế nào? | Có phải mọi phần tử tài nguyên đều chở dữ liệu người dùng không? Còn FEC thì sao?
12tl4 Cảm biến bãi đỗ xe: nhiều hay ít thiết bị, mỗi cái gửi bao nhiêu, pin thế nào? Khớp với lớp nào? | Robot nhà máy: yêu cầu quan trọng nhất là gì? Khớp với lớp nào? | Phát trực tiếp 4K: yêu cầu quan trọng nhất là gì? Khớp với lớp nào? | Các yêu cầu này có thoả mãn được cùng lúc bằng một cấu hình không? Cắt lát tạo ra gì trên cùng phần cứng?
12tl5 Lợi: băng milimét có gì nhiều hơn băng thấp? Kích thước ăng-ten thế nào? | Khó: suy hao, vật chắn, sai lệch của bộ dao động ở tần số cao. | Bù suy hao bằng cách dùng nhiều ăng-ten nhỏ thế nào, và tổ chức ô ra sao? | Lệch tần số lớn thì chỉnh khoảng cách sóng mang con thế nào? Ký hiệu ngắn đi có sao không khi ô nhỏ?
1tl4 Luật quy định gì về công suất bức xạ (EIRP) trong từng băng tần? | Môi trường vô tuyến dùng chung: AP phát mạnh hơn thì các mạng bên cạnh chịu gì? | Liên lạc là hai chiều. Tăng công suất AP thì chiều từ laptop lên AP có khá hơn không? | Tính xem thêm 10 dB thì xa hơn mấy lần: 10n log(d_2/d_1) = 10. Nghĩ thêm về ISI khi bản sao trễ cũng mạnh lên.
2tl4 Cái gì dao động trong mỗi loại sóng: vật chất hay trường? | Loại nào cần môi trường vật chất, và điều đó nói gì về chân không? | Nêu tốc độ của mỗi loại trong không khí. | So phương dao động với phương truyền: sóng dọc hay sóng ngang? Loại nào có phân cực?
3tl4 Tính λ = c/f ở tần số của tiếng nói, rồi suy ra chiều dài ăng-ten λ/4. | Tính lại λ và λ/4 ở tần số sóng mang vô tuyến. | Nếu ai cũng phát ở băng gốc thì chuyện gì xảy ra? Sóng mang khác nhau giúp gì? | Mỗi băng tần lan truyền một kiểu. Được chọn sóng mang thì lợi gì?
3tl5 Tốc độ thô = tốc độ dữ liệu chia cho tỉ lệ mã. | Số bit mỗi ký hiệu = tốc độ thô chia cho tốc độ ký hiệu, rồi suy ra M = 2^(số bit). | Giải ngược Shannon: SNR = 2^(C/B) − 1, sau đó đổi ra dB. | Shannon là giới hạn lý thuyết. Hệ thống thật cần SNR cao hơn hay thấp hơn mức đó?
4tl4 Đổi công suất phát ra dBm, rồi tính mất trên cáp = chiều dài × dB mỗi mét. | EIRP khi có cáp = công suất − mất cáp + độ lợi. | EIRP khi không có cáp: bỏ số hạng nào? | Lấy hiệu hai kết quả, đổi ra số lần, rồi rút ra nên đặt máy phát ở đâu.
5tl4 Trong chân không, sóng loãng ra theo quy luật nào của khoảng cách? Quy luật đó có chứa tần số không? | Thừa số f² đến từ ăng-ten thu. Xem công thức diện tích hứng sóng khi độ lợi cố định. | Nếu giữ nguyên diện tích ăng-ten thay vì giữ độ lợi thì độ lợi đổi theo f thế nào? | Bước sóng ngắn cho phép làm gì với số lượng ăng-ten trên cùng một diện tích?
5tl5 Suy hao tối đa = công suất phát + hai độ lợi − độ nhạy − dự trữ. | Giải L_0 + 10n log d = suy hao tối đa để ra d. | Làm lại với dự trữ bằng 0. | So hai tầm phủ, và nêu dự trữ đổi lấy được điều gì khi có fading hoặc vật che.
6tl4 Rayleigh: có đường nào trội không? Thường gặp ở môi trường nào? | Rician: thêm thành phần gì so với Rayleigh, gặp ở đâu? | Viết định nghĩa của hệ số K, rồi xét hai trường hợp K = 0 và K rất lớn. | Kênh nào dao động sâu hơn, và điều đó ảnh hưởng thế nào tới độ dự trữ?
6tl5 Đổi km/h ra m/s (chia 3,6) và tính λ = c/f. | Dùng f_d = v/λ với tốc độ của ô tô. | Dùng f_d = v/λ với tốc độ đi bộ. | Lập tỉ số hai kết quả. Kênh thay đổi nhanh thì máy phải làm gì thường xuyên hơn?
7tl4 Viết ma trận kênh theo hai phương trình rồi tính định thức ad − bc. | Cộng và trừ hai phương trình để khử bớt một ẩn. | Tính định thức của kênh thứ hai và so với 0. Hai phương trình khi đó giống nhau tới mức nào? | Nghịch đảo có chia cho định thức. Định thức rất nhỏ thì nhiễu bị nhân lên thế nào, và MIMO cần môi trường gì?
8tl5 Nếu cả một từ mã nằm trên một sóng mang con mà sóng đó rơi vào hố thì sao? | Vậy nên đặt các bit của mỗi từ mã ở đâu trên trục tần số? | Khi đó mỗi từ mã mất nhiều hay ít bit, và FEC làm gì? Đây là loại phân tập nào? | Nếu máy phát biết trước sóng mang con nào yếu thì nên làm gì với sóng đó?
8tl6 Cộng số bit của từng nhóm: số sóng mang con × số bit mỗi ký hiệu của kiểu điều chế. | Nhân với tỉ lệ mã. | Tốc độ = số bit dữ liệu/độ dài ký hiệu. | Các sóng mang con có SNR giống nhau không? Sóng yếu mà dùng điều chế bậc cao thì sao?
9tl4 Nhân tín hiệu thu với mã của máy A từng chip, cộng lại, xem dấu. | Làm tương tự với mã của máy B. | Làm tương tự với mã của máy C. | Khi nhân với mã của một máy, phần đóng góp của hai máy kia bằng bao nhiêu, nhờ tính chất gì?
9tl5 TDMA và FDMA chia tài nguyên thành những đơn vị gì? Số lượng có cố định không? | Hết đơn vị thì người gọi tiếp theo ra sao, người đang gọi có bị ảnh hưởng không? | Trong CDMA, thêm một người thì nền nhiễu thay đổi thế nào? | Hệ quả tới chất lượng của mọi người và tới vùng phủ khi quá đông?
10tl6 Điện thoại tắt bộ phận nào để tiết kiệm pin? Ai giữ hộ khung, và phát tin gì đều đặn? | Beacon chứa danh sách gì? Thấy tên mình thì điện thoại gửi khung nào? | Khung quảng bá gửi cho mọi máy thì phải phát vào lúc nào? | Khung phải chờ máy thức dậy. Vậy cái giá là gì?
10tl7 Trước hết máy phải tìm và nối vào thứ gì? Đây là tầng mấy? | Thụ động là ngồi chờ khung nào? Chủ động là gửi khung nào? So thời gian ở mỗi kênh. | Có liên kết rồi, máy cần thông tin gì ở tầng 3, lấy qua giao thức nào? | Bước cuối để được phép dùng mạng là gì, có những kiểu nào?
11tl5 Đổi C/I ra số lần, rồi viết điều kiện (√(3N))^n/6 ≥ C/I với n = 4. | Giải bất phương trình để ra N. | N phải có dạng i² + ij + j². Số nguyên ngay trên kết quả có hợp lệ không? | Kiểm tra lại C/I với N đã chọn, rồi lấy tổng số kênh chia N.
11tl6 Khi bật máy, máy chọn trạm nào và làm gì? Khi gọi, số bị gọi đi qua đâu? | Mạng tìm máy bị gọi bằng cách nào? Máy trả lời thì được cấp gì? | Trong lúc nói chuyện, tín hiệu đi qua những nút nào? Máy sang ô khác thì sao? | Phân biệt kênh điều khiển và kênh lưu lượng: bước nào dùng kênh nào?
12tl6 Thông lượng cực đại chọn theo tiêu chí nào? So tốc độ hiện tại của ba máy. | Công bằng tỉ lệ: tính tỉ số tốc độ hiện tại/tốc độ trung bình cho từng máy. | Máy nào có tỉ số lớn nhất, và điều đó có nghĩa gì? | So ba cách về tổng tốc độ và về sự công bằng. Máy ở biên ô bị sao trong cách thứ nhất? Vòng tròn bỏ lỡ gì?
12tl7 WiFi: ai quyết định lúc nào được phát? Phải tranh cho từng khung hay một lần? | Tranh chấp dẫn tới gì về va chạm và độ trễ? | GSM: ai cấp lượt, cấp thứ gì? Bước nào vẫn phải tranh chấp? | Thoại cần độ trễ thế nào, hợp với cách nào? Khi không ai nói thì khe đã cấp ra sao?
1tl5 Định nghĩa: hai nơi dùng chung thứ gì, vào cùng lúc, với điều kiện gì về khoảng cách? | Hiện tượng vật lý nào làm tín hiệu yếu dần khi đi xa? So khoảng cách giữa hai vùng với bán kính vùng phủ. | Tại máy thu, tỉ số nào phải vượt ngưỡng? Nếu một vùng phát mạnh hơn hẳn vùng kia thì sao? | Tìm ví dụ trong mạng tế bào hoặc trong các mạng WiFi quanh bạn.
1tl6 Đổi byte ra bit, số bit lỗi trung bình = n × BER. | Xác suất khung đúng = (1 − BER)^n. | Nếu mỗi lần gửi thành công với xác suất P thì trung bình cần 1/P lần gửi. | Số bit sai mỗi giây = tốc độ × BER. Lấy nghịch đảo để ra thời gian.
2tl5 Dùng T = 1/f và λ = c/f. | Lệch pha Δφ = 360° × f × Δt. | Ngược pha là lệch 180°, ứng với bao nhiêu phần chu kỳ? | Đổi độ trễ ra quãng đường: Δd = c × Δt. Nhận xét con số đó lớn hay nhỏ so với bước chân người.
2tl6 Phân cực là phương dao động của trường nào, và do đâu quyết định? | Electron trong dây ăng-ten chỉ chạy theo phương nào? Điện trường vuông góc với dây thì sao? | Dùng quy luật cos² của góc lệch để ước lượng phần mất khi lệch 45° và 90°. | Trong nhà sóng phản xạ nhiều lần. Phương của điện trường sau mỗi lần phản xạ có giữ nguyên không?
3tl6 Lệch pha φ làm quay điểm: I′ = I cos φ − Q sin φ, Q′ = I sin φ + Q cos φ. | QPSK quyết định theo dấu của I và Q. Xem dấu có đổi không, và điểm còn cách ranh giới bao xa. | Điểm QPSK nằm giữa góc phần tư. Quay tối đa bao nhiêu thì chạm trục? | Nghĩ tới cách giữ pha đồng bộ, tín hiệu biết trước để ước lượng góc, hoặc kiểu điều chế không cần mốc pha tuyệt đối.
3tl7 M = 2^(số bit mỗi ký hiệu). | Thay i = 1, 2, … M vào f_i = f_c + (2i − 1 − M)f_d. | Chòm sao I/Q có hai trục là cos và sin của cùng một tần số. Các tần số khác nhau thì cần bao nhiêu trục? | Thêm một bit thì M thay đổi thế nào? Băng thông tỉ lệ với số tần số.
4tl5 Hai đơn vị nào là tỉ số? Mỗi đơn vị so với cái gì? | Hai đơn vị nào là mức công suất tuyệt đối? Mốc của chúng là gì, đổi qua lại thế nào? | Mức cộng tỉ số ra gì? Mức trừ mức ra gì? | Cộng hai số dBm ứng với phép tính nào trên mW? Muốn cộng công suất thật thì phải đổi ra đơn vị nào?
4tl6 EIRP = công suất phát × độ lợi (số lần), đổi ra dBm bằng 10 log(mW). | Mật độ công suất S = EIRP/(4πd²). | Dùng lại công thức đó với khoảng cách gấp đôi. | Lập tỉ số hai kết quả, giải thích bằng diện tích mặt cầu.
5tl6 So suy hao không gian tự do của hai băng bằng 20 log(f_2/f_1). | Ngoài khoảng cách, tường ảnh hưởng tới hai băng khác nhau thế nào? | So độ rộng của hai băng và số kênh không chồng nhau. | Có nhiều AP thì phủ hẹp lại thành ưu điểm ở chỗ nào? Nghĩ tới nhiễu đồng kênh.
5tl7 L = 20 log f + 20 log d − 147,56. Nhớ đổi km ra mét. | P_r = EIRP + độ lợi chảo − L, đơn vị theo EIRP. Đổi dBW sang dBm bằng cách cộng 30. | Chảo bù lại phần nào trong công thức trên? Búp hẹp có thêm lợi ích gì? | Tín hiệu yếu gây ra gì, và vì sao cách gửi lại (ARQ) không hợp với quãng đường dài như vậy?
6tl6 Lấy hiệu hai quãng đường. | Tính λ ở 5 GHz rồi lấy ΔL/λ. Số nguyên thì cộng, lẻ một nửa thì triệt. | Làm lại với λ ở 2,4 GHz. Phần lẻ của ΔL/λ ứng với bao nhiêu độ? | Cùng một chỗ mà hai tần số cho kết quả khác nhau: đó là loại fading nào?
6tl7 Tỉ lệ chồng lấn = trải trễ/độ dài ký hiệu. Giải ra độ dài ký hiệu nhỏ nhất. | Tốc độ ký hiệu = 1/T_s, nhân với số bit mỗi ký hiệu của 64-QAM. | Trần tốc độ này do nhiễu hay do trải trễ gây ra? Tăng công suất có đụng tới nguyên nhân đó không? | Muốn ký hiệu vẫn dài mà tổng tốc độ cao thì tổ chức truyền thế nào?
7tl5 Mỗi cách xử lý các nhánh ra sao: chỉ lấy một nhánh hay dùng tất cả? | Tính SNR sau xử lý: lấy số lớn nhất, và lấy tổng. Đổi tỉ số ra dB. | Chọn lọc có ưu điểm gì về phần cứng, và bỏ phí thứ gì? | MRC cần thêm mạch gì và phải biết trước thông tin gì về kênh?
7tl6 SISO dùng C = B log_2(1 + SNR). | Phân tập cộng SNR trong log: SNR tổng = số đường (phát × thu) × SNR mỗi đường. | Ghép kênh không gian: số luồng nhân ra ngoài log. | So vị trí của số ăng-ten trong hai công thức: trong log hay ngoài log? Ghép kênh đòi hỏi gì ở kênh truyền?
8tl7 FDM: mỗi kênh thuộc về ai, và giữa các kênh phải chừa gì? | OFDM: các sóng mang con thuộc về một hay nhiều nguồn? Vì sao chúng được phép chồng phổ? | OFDMA khác OFDM ở chỗ chia sóng mang con cho ai? | Nêu ưu điểm trước đa đường, rồi ưu điểm có thêm khi cấp được từng phần tần số cho từng người.
8tl8 CP = αT phải ít nhất bằng τ, mà T = N/B, suy ra N ≥ τB/α. Làm tròn lên luỹ thừa của 2. | Δf = B/N và T = 1/Δf. | T_CP = α × T, sau đó so với trải trễ. | Hiệu suất = T/(T + T_CP).
9tl6 Nhiễu băng hẹp chỉ chiếm một phần dải rộng. Lợi thế ở đây là gì? | Người ngoài không biết dãy nhảy hoặc mã trải thì thấy tín hiệu giống gì? | Nhiều người dùng chung một dải tần cùng lúc thì phân biệt nhau bằng gì? | Viết công thức độ lợi xử lý theo SF, rồi chọn một giá trị SF dễ tính.
9tl7 Tốc độ ký hiệu = tốc độ chip/SF, độ lợi = 10 log SF. Thay SF lớn. | Dùng lại hai công thức với SF nhỏ. | Thoại cần tốc độ cao hay thấp? Độ lợi cao thì công suất phát thế nào? | Tải dữ liệu cần tốc độ cao. Chọn SF như vậy thì mất gì về độ lợi, và cần kênh ra sao?
10tl8 1-persistent: kênh vừa rảnh thì làm gì? Lợi khi vắng, hại khi đông thế nào? | Nonpersistent: kênh bận thì có nghe tiếp liên tục không? Hệ quả với kênh? | p-persistent: con số p dùng để làm gì, chọn p theo điều gì? | Ethernet dùng cách nào? Vì sao va chạm trên cáp ít tốn kém?
10tl9 t_DATA = phần đầu PHY + 8 × (tải + byte thêm)/tốc độ. Tổng = DIFS + lùi + t_DATA + SIFS + ACK. | Thông lượng = số bit tải/tổng thời gian, rồi so với tốc độ ghi. | Làm lại với tải lớn. | Phần phụ có đổi theo độ dài khung không? Suy ra nên gửi khung thế nào.
10tl10 Chặng lên đi vào AP: bit nào bằng 1? Địa chỉ 1 là máy nhận, 2 là máy phát của chặng này, 3 là đích cuối. | Chặng xuống đi ra từ AP: bit nào bằng 1? Lúc này địa chỉ 3 giữ nguồn gốc. | Địa chỉ 1 và 2 luôn nói về đầu nào của chặng vô tuyến? Dùng để làm gì? | Khung đi qua một máy trung gian. Thông tin nào sẽ mất nếu chỉ có hai địa chỉ?
11tl7 Chia nhỏ ô: thay ô lớn bằng gì, công suất ra sao, tần số được dùng lại nhiều hơn vì sao? | Chia sector: giữ gì, thay loại ăng-ten nào? Điều đó ảnh hưởng tới nhiễu đồng kênh và N thế nào? | So chi phí: cách nào phải xây trạm mới? Cách nào làm nhóm kênh bị chia nhỏ? | Số trạm tỉ lệ với 1/R². Công suất giảm được = 10n log(tỉ số bán kính).
11tl8 GSM phân biệt các ô bằng gì? Hai ô kề dùng chung thứ đó thì sao? | CDMA phân biệt bằng gì? Tín hiệu của ô bên cạnh sau khi giải trải trông như thế nào? | Mọi người chung tần số thì phải kiểm soát chặt điều gì? Khi đông thì vùng phủ ra sao? | LTE không có mã trải. Các eNodeB có thể nói chuyện qua giao diện nào để tránh cấp trùng tài nguyên ở biên ô?
12tl8 Hai kiểu này đều dùng khi điện thoại phát. Điện thoại bị giới hạn bởi gì, và biên độ tín hiệu ảnh hưởng thế nào tới bộ khuếch đại? | GMSK: biên độ thế nào, pha chuyển ra sao, điều đó giúp gì cho phổ? | SC-FDMA thêm khối nào trước OFDM? PAPR thay đổi thế nào, còn CP thì sao? | Đường xuống do ai phát? Bên đó có chịu được PAPR cao không, và được lợi gì khi cấp tài nguyên?
12tl9 Ai đo, ai quyết định chuyển, và trạm nguồn phải hỏi trạm đích điều gì trước? | Trong lúc máy đang chuyển, các gói tới trạm nguồn được xử lý thế nào? | Nút nào giữ địa chỉ IP? Khi chuyển giao, đường hầm GTP thay đổi ở đầu nào? | X2 là giao diện nối trực tiếp hai trạm. Nếu không có nó, hoặc phải đổi nút điều khiển, thì ai đứng ra điều hành?
12tl10 Mỗi thế hệ 2G, 3G, 4G dùng chuyển mạch kênh hay gói? Chuyển sang gói thì tiết kiệm được gì? | 2G và 3G có nút điều khiển riêng phía trên trạm gốc. 4G làm gì với nút đó, lợi gì? | 5G tách trạm gốc thành hai phần nào? Phần nào để gần ăng-ten, phần nào gom về một nơi? | Mạng lõi chuyển từ phần cứng chuyên dụng sang gì? Nhờ đó làm được gì với UPF và với các nhóm dịch vụ?
1de1 Ethernet phát hiện va chạm bằng cách nào? Cách đó dựa vào giả định gì về máy phát và tín hiệu trên cáp? | TCP hiểu việc mất gói theo nghĩa nào? Vì sao trên cáp hiểu như vậy là hợp lý? | Địa chỉ IP vừa định danh máy vừa cho biết gì? Giả định đó đúng khi máy đứng yên hay di chuyển? | Trên vô tuyến gói còn mất vì lý do gì? TCP phản ứng thế nào, có đúng nguyên nhân không? | Có thể sửa lỗi ngay ở chặng vô tuyến bằng những kỹ thuật nào để TCP không nhìn thấy?
1de2 Viết s(t) theo I, Q và hai sóng cos, sin. Thứ gì cố định, thứ gì thay đổi theo ký hiệu? | Dùng lượng giác: tổng hai sóng cùng tần số lệch 90° là một sóng có biên độ và pha tính từ I và Q thế nào? | So vị trí các điểm của 16-QAM và 16-PSK, rồi so d_min ở cùng năng lượng trung bình. | Tăng M thì các điểm thế nào, cần SNR ra sao? Công thức nào đặt trần cho tốc độ?
1de3 ISI viết tắt của gì? Bản sao trễ do đâu mà có và đè lên phần nào? | Khi phát mạnh hơn thì bản sao trễ thay đổi thế nào? Xét tỉ số giữa hai bên. | OFDM làm gì với độ dài ký hiệu? So độ trễ với độ dài mới. | So độ dài CP với độ trễ lớn nhất. Phần chồng lấn rơi vào đâu, máy thu làm gì với phần đó? | Nếu chèn khoảng lặng thì bản sao trễ có trọn chu kỳ trong cửa sổ FFT không? Điều đó liên quan gì tới trực giao?
1de4 Trước khi phát, trạm phải thấy kênh rảnh bao lâu, đếm gì? Kênh bận giữa chừng thì sao? | Sau khi phát, máy thu chờ khoảng nào rồi gửi gì? Không nhận được thì trạm làm gì với cửa sổ tranh chấp? | Trạm ẩn: ai không nghe thấy ai, va chạm xảy ra ở đâu? | Ai gửi RTS, ai gửi CTS? Trạm ẩn nghe được khung nào, đọc trường gì và nạp bộ đếm nào? | RTS/CTS tốn gì? Khi nào thì đáng?
1de5 Cùng một kênh có thể dùng lại ở đâu? Viết dung lượng theo số kênh và số lần dùng lại. | N ảnh hưởng tới khoảng cách ô đồng kênh và số kênh mỗi ô theo hai chiều ngược nhau. | So thứ tự nối và cắt, số trạm nối cùng lúc, tài nguyên phải dùng. | LTE không có RNC để gộp luồng từ hai trạm. Vậy LTE chỉ dùng được kiểu nào? | Nút nào cấp IP và không đổi khi máy di chuyển? Dữ liệu tới trạm gốc bằng đường gì?
2de1 Cấp phép: ai được dùng, nhiễu có kiểm soát được không, ai chia lượt? Tìm ví dụ. | Không cấp phép: ai được dùng, với giới hạn gì, chia kênh thế nào? Tìm ví dụ. | Đi xa thì SNR thế nào? Theo Shannon, muốn nhanh cần gì? Muốn cả hai thì phải trả bằng gì? | Mỗi công nghệ hi sinh một thứ. Xét WiFi, ZigBee và mạng tế bào.
2de2 L = 20 log f + 20 log d − 147,56, với f tính bằng Hz và d tính bằng mét. | P_r = P_t + G_t + G_r − L, rồi dự trữ = P_r − độ nhạy. | Thay hệ số 20 trước log d bằng 10n, tính lại P_r và so với độ nhạy. | Công thức chỉ cho mức trung bình. Mức tức thời có thể tụt xuống vì những gì?
2de3 Phân tập dựa vào ý: nhiều đường hỏng độc lập thì xác suất cùng hỏng thế nào? | Có thể tạo ra các đường độc lập theo ba trục nào? Mỗi trục nêu một kỹ thuật. | Hai ăng-ten cách nhau bao nhiêu phần bước sóng thì mức thu ở hai nơi khác hẳn nhau? | So FEC và ARQ về: thời điểm gửi bit dư, có cần kênh ngược không, và độ trễ. | Xáo trộn làm gì với cụm lỗi? Bản thân nó có sửa lỗi không, tốn gì?
2de4 FHSS chiếm phổ thế nào ở mỗi thời điểm? Gặp nhiễu hẹp thì mất gì? Công nghệ nào dùng? | DSSS thay mỗi bit bằng gì, chiếm phổ ra sao? Khi giải trải thì nhiễu hẹp thế nào? | Hai máy ở khoảng cách khác nhau, phát cùng công suất thì tới trạm thế nào? Sửa bằng cách gì? | So với TDMA/FDMA khi hết khe: trong CDMA thêm một người thì chuyện gì xảy ra?
2de5 Lõi EPC có bốn nút chính. Nút nào lo điều khiển, nút nào chở dữ liệu, mỗi nút làm gì? | Lượng dữ liệu và lượng thuê bao tăng không giống nhau. Tách hai mặt phẳng thì mở rộng thế nào? | Ba lớp dịch vụ 5G: mỗi lớp ưu tiên tốc độ, độ trễ hay số thiết bị? | Khoảng cách sóng mang con liên quan tới độ dài ký hiệu và khả năng chịu lệch tần số. Xét ô lớn băng thấp và băng milimét.
3de1 Tần số thấp: suy hao, vượt vật cản, băng thông và kích thước ăng-ten ra sao? | Tần số cao: xét lại bốn điểm đó. | Phản xạ: bề mặt thế nào so với λ? Tìm ví dụ. | Nhiễu xạ: xảy ra ở phần nào của vật, sóng đi đâu? Tìm ví dụ. | Tán xạ: vật cỡ nào so với λ, năng lượng đi đâu? Tìm ví dụ.
3de2 ASK đổi đại lượng nào? Fading làm thay đổi chính đại lượng đó thì sao? | FSK đổi đại lượng nào? Biên độ thế nào, và tốn tài nguyên gì? | PSK đổi đại lượng nào? Máy thu cần có gì để đọc được? Tăng M thì sao? | Máy thu nhân với sóng tham chiếu rồi tích phân. Mỗi bước để lại gì và xoá gì? | Lệch pha làm cả chòm sao thay đổi thế nào? Đo góc lệch bằng gì, hoặc tránh bằng kiểu điều chế nào?
3de3 Phân loại theo quãng dịch chuyển: mức trung bình trôi do đâu, mức gợn trong vài xentimét do đâu? | Phân loại theo tần số: so băng thông tín hiệu với băng thông kết hợp. | OFDM tốn thêm những gì về thời gian và về tần số? Nó nhạy với sai lệch nào? | PAPR là tỉ số của gì? Cao thì bộ khuếch đại thế nào, LTE làm gì ở đường lên?
3de4 So SIFS với DIFS: máy thu chờ khoảng nào, trạm khác chờ khoảng nào? | Trường nào trong khung DATA báo trước thời gian chiếm kênh? Trạm khác làm gì với nó? | Kênh tốt, kênh xấu: thay đổi hai thông số nào khi truyền? | Có ba cách ước lượng kênh: ACK, RSSI, CSI. So về tốc độ phản ứng, độ chính xác và phần cứng.
3de5 HLR và VLR: cái nào cho cả mạng, cái nào gắn với từng MSC? Mỗi cái lưu gì? | Xét hai cực đoan: báo mỗi lần đổi ô, và không bao giờ báo. Vùng định vị nằm ở đâu giữa hai cực đó? | Lõi 5G chạy trên gì thay cho hộp phần cứng riêng? Các chức năng gọi nhau thế nào? | Ghép từng nút 4G với chức năng 5G: MME, SGW và PGW, HSS.
4de1 Năng lượng trong không gian lan ra thế nào so với trong dây? Hệ quả với mức thu? | Kênh vô tuyến là của riêng hay dùng chung? Ai khác cũng phát ở đó? | Sóng tới theo nhiều đường, người và vật lại di chuyển. Mức thu đổi theo gì? | Có hai cách xử lý: bit dư gửi kèm và xác nhận kèm gửi lại. Cách nào cho lỗi bit, cách nào cho gói mất? | Kênh lúc tốt lúc xấu thì nên đổi thông số truyền nào?
4de2 Đổi SNR từ dB ra số lần, rồi dùng C = B log_2(1 + SNR). | Nyquist: C = 2B log_2 M. Công thức này giả định gì về nhiễu? | Tốc độ dữ liệu = tốc độ ký hiệu × số bit × tỉ lệ mã, rồi so với C. | Tính lại với log_2 256 bit mỗi ký hiệu. Kết quả nằm ở đâu so với C?
4de3 N = B/Δf và T = 1/Δf, rồi cộng CP để ra cả ký hiệu. | R = số sóng mang con dữ liệu × số bit × tỉ lệ mã × số luồng/độ dài ký hiệu. | So độ rộng mỗi sóng mang con với băng thông kết hợp của kênh. | Các bit của một từ mã nên đặt trên các sóng mang con thế nào để FEC sửa được?
4de4 Trạm ẩn: hai máy có nghe thấy nhau không, va chạm ở đâu, dùng cơ chế nào để xử lý? | Trạm phơi: máy nhịn phát vì nghe thấy gì? Việc nhịn đó có cần không, và mất gì? | Va chạm lặp lại cho biết điều gì về số trạm? Cửa sổ rộng hơn thì khả năng rút trùng số ra sao? | Cửa sổ lớn ảnh hưởng gì tới độ trễ? Trạm vừa thành công có cửa sổ nhỏ, vậy ai có lợi thế?
4de5 Ai đo, ai quyết định công suất trong mỗi vòng? So độ nhanh và độ chính xác. | Các máy CDMA dùng chung tần số. Máy ở gần và máy ở xa tới trạm chênh nhau thì sao? | Thay đổi ở mạng lõi: 3G có lõi chuyển mạch kênh, 4G thì sao? Thoại đi bằng gì? | Thay đổi ở kiến trúc vô tuyến: nút nào bị bỏ, việc của nó về đâu? | Thay đổi ở giao diện vô tuyến: WCDMA được thay bằng gì, lợi gì trên kênh rộng?
5de1 Viết A sin(2πft + φ). Thuộc tính nào chỉ có nghĩa khi so với một sóng khác? | DPSK mang thông tin ở pha tuyệt đối hay ở độ chênh? Lấy gì làm mốc? | Ăng-ten có tạo thêm năng lượng không? Độ lợi do đâu mà có? | EIRP so ăng-ten thật với ăng-ten nào? Viết công thức theo dB.
5de2 L = 20 log f + 20 log d − 147,56. | P_r = P_t + G_t + G_r − L, dự trữ = P_r − độ nhạy. | Thay 20 log d bằng 10n log d, tính lại P_r và so với độ nhạy. | Nhìn vào quỹ đường truyền: có thể tăng số hạng nào, giảm suy hao bằng cách nào, hoặc hạ yêu cầu độ nhạy ra sao?
5de3 Nhân từng chip của hai mã rồi cộng lại, xem có bằng 0 không. | Viết chip mỗi máy phát (bit 0 thì đảo dấu mã), rồi cộng từng vị trí. | Nhân tín hiệu tổng với từng mã, cộng lại, xem dấu để ra bit. | So thứ tự nối và cắt, độ bền ở biên ô, tài nguyên phải dùng. | Các ô CDMA kề nhau dùng tần số giống hay khác nhau? Điều đó giúp máy thu làm gì?
5de4 Kể các bước theo thứ tự: tìm mạng, nối ở tầng 2, lấy thông tin ở tầng 3, chứng minh mình được phép. | Một cách ngồi chờ khung AP phát định kỳ, một cách tự hỏi. So thời gian mỗi kênh. | Các AP trong một ESS nối vào cùng thứ gì? Địa chỉ IP có đổi không? | Sang quán bên cạnh là sang mạng khác. Phiên đang chạy gắn với địa chỉ nào?
5de5 Đổi C/I ra số lần, rồi giải (3N)²/6 ≥ C/I. | N phải có dạng i² + ij + j². Chọn giá trị hợp lệ kế tiếp, rồi lấy tổng số kênh chia N. | Cắt lát: tạo ra gì trên cùng phần cứng? Vì sao các nhóm dịch vụ không nên chung cấu hình? | Điện toán biên: đặt gì gần người dùng? Phần nào của độ trễ được giảm?
1bc1 R = số sóng mang con dữ liệu × số bit × tỉ lệ mã/độ dài cả ký hiệu (kể cả CP).
1bc2 EIRP (dBm) = công suất phát + độ lợi ăng-ten. Đổi ra mW bằng 10^(dBm/10).
1bc3 Đổi 30 dB ra số lần trước, rồi dùng C = B log_2(1 + SNR).
1bc4 Độ trễ = quãng đường dài thêm/c, rồi so với CP.
1bc5 Viết quỹ đường truyền: P_r = công suất phát + hai độ lợi − L(d) − mất qua vật cản. | An: thay khoảng cách của An vào L(d), không có vật cản. Tra bảng mức điều chế. | Bình: tính L(d), cộng thêm phần mất qua vách thạch cao, rồi tra bảng. | Cường: tính L(d), cộng thêm phần mất qua tường bê tông, rồi tra bảng.
1bc6 Số ký hiệu điều chế mỗi giây = số sóng mang con dữ liệu/độ dài ký hiệu. | Nhân với số bit và tỉ lệ mã của mức điều chế mỗi người dùng được. | Thông lượng thật chỉ bằng 60% tốc độ ghi. So với đường Internet để tìm chỗ nghẽn. | Thời gian = dung lượng tệp (Mbit)/tốc độ của chỗ nghẽn.
1bc7 Nhu cầu = số người × tốc độ mỗi người. | Thông lượng thật của một AP = 60% tốc độ ghi. Chia đều cho 40 người. | Tính mức tải của AP. Còn dự trữ khi thêm người hoặc có người ở xa không? Thêm AP thì đặt kênh thế nào? | So tổng nhu cầu với đường Internet.
1bc8 Thời gian chiếm kênh = lượng dữ liệu/tốc độ của từng người. | Thông lượng chung = tổng dữ liệu/tổng thời gian. | Ai chiếm phần lớn thời gian kênh? Điều đó ảnh hưởng tới người khác thế nào? | Làm sao để người ở xa có tín hiệu tốt hơn và không còn chung kênh với cả phòng?
1bc9 Suy hao tối đa = EIRP − mức thu yêu cầu, rồi giải 46,4 + 30 log d. | Trừ phần mất qua tường bê tông khỏi suy hao tối đa, rồi giải lại. | Trừ 10 dB dự trữ thay cho tường, rồi giải lại. | Chọn bán kính nào để thiết kế cho chắc? AP nên đặt cao hay thấp, phòng có tường bê tông thì sao?
2bc1 Nghĩ xem gần bếp có thiết bị nào phát sóng, và ở băng tần nào.
2bc2 Ba AP cùng tên mạng và cùng mạng con. Đổi AP lúc này là việc của tầng mấy?
2bc3 Hai máy không nghe thấy nhau nhưng cùng gửi tới một máy thu. Nhớ tên hai bài toán trạm của CSMA.
2bc4 Lấy số kênh nhân với thời gian chờ một beacon.
2bc5 DIFS = SIFS + 2 × khe. Backoff trung bình = số khe trung bình × độ dài khe. | Thời gian khung = phần đầu PHY + (1500 + 34) × 8/tốc độ. | Cộng DIFS, backoff, khung dữ liệu, SIFS và ACK. | Thông lượng = số bit dữ liệu/tổng thời gian, rồi so với tốc độ ghi.
2bc6 Hai máy nghe kênh ở chỗ của mình. Chúng có biết máy kia đang phát không? Va chạm xảy ra ở đâu? | Ai gửi RTS, ai trả lời CTS? Máy ở phòng kia nghe được khung nào và làm gì? | RTS/CTS tốn thêm gì? Khi nào thì đáng bật? | Nếu không dùng RTS/CTS thì làm sao để hai máy không còn gửi tới cùng một AP trên cùng một kênh?
2bc7 Ba AP cùng một kênh và nghe thấy nhau thì phải chia nhau thứ gì? | So độ rộng 40 MHz với độ rộng của cả băng 2,4 GHz. | Ở 2,4 GHz có mấy kênh 20 MHz không chồng nhau, là những kênh nào? | Muốn dùng kênh rộng thì nên sang băng nào, vì sao?
2bc8 Một mật khẩu chung gây ra vấn đề gì khi có người nghỉ việc? | Kiểu WPA2 nào cho mỗi nhân viên một tài khoản? Cần máy chủ gì? | Khách có nên vào cùng mạng với máy chủ hồ sơ không? Tách bằng cách nào? | Có nên dựa vào lọc địa chỉ MAC không? Nghĩ xem địa chỉ này có bí mật không.
3bc1 Độ trễ = quãng đường dài thêm/c, rồi so với CP. Mẹo: 300 m ứng với 1 µs.
3bc2 Diện tích mỗi ô tỉ lệ với R².
3bc3 Nhu cầu chỉ tăng ở một chỗ và trong vài ngày. Cách nào tăng số lần tái sử dụng tần số đúng tại chỗ đó?
3bc4 Đặc điểm: rất nhiều thiết bị, mỗi cái gửi rất ít. So với thứ mà từng lớp dịch vụ 5G ưu tiên.
3bc5 Số ô = diện tích thị trấn/diện tích một ô (2,6R²). | Số sóng mang mỗi ô = tổng số sóng mang/N. | Mỗi sóng mang có 8 khe. Nhớ trừ các khe dành cho điều khiển. | D = R√(3N).
3bc6 Lưu lượng mỗi thuê bao = số cuộc mỗi giờ × số giây mỗi cuộc/3600. | Số thuê bao mỗi ô = tải ô chịu được/tải mỗi thuê bao, rồi nhân với số ô. | Tính tổng Erlang của 30 000 thuê bao và so với tổng tải mạng chịu được. | Muốn tăng dung lượng thì làm gì với kích thước ô? Giảm R còn một nửa thì cần bao nhiêu ô?
3bc7 L = 126 + 10n log(d/1 km). | P_r = công suất phát + độ lợi − L, dự trữ = P_r − độ nhạy. | Trừ thêm phần mất khi vào nhà. | So dự trữ với mức tụt thường gặp do fading. Nơi nào dễ rớt, bù bằng loại ô nào?
3bc8 Số phần tử tài nguyên trong 0,5 ms = số khối × sóng mang con × ký hiệu. | Tốc độ = số phần tử × số bit × số lớp/0,5 ms. | Bớt phần dành cho điều khiển và pilot, rồi chia cho số người. | Ở biên ô SNR thế nào? Khi đó phải dùng điều chế và mã ra sao?
3bc9 Đổi km/h ra m/s, tính λ = c/f, rồi f_d = v/λ. | Máy báo cáo gì cho trạm? Vì sao không chuyển ngay khi ô mới vừa mạnh hơn? | LTE dùng kiểu chuyển giao nào? Hai trạm làm gì với các gói đang dở nếu có X2? | Nút nào cấp địa chỉ IP, nút đó có đổi không?
4bc1 EIRP (dBm) = công suất phát + độ lợi, rồi đổi ra W với mốc 30 dBm = 1 W.
4bc2 Phần có ích của ký hiệu là nghịch đảo của khoảng cách sóng mang con: T = 1/Δf.
4bc3 Lấy số sóng mang con trong một khối nhân với khoảng cách giữa chúng.
4bc4 Xem mỗi nhóm cần nhất điều gì: trễ thấp, số lượng thiết bị, hay tốc độ. Rồi khớp với ba lớp dịch vụ.
4bc5 Robot: L(d) = 43,3 + 30 log d, rồi P_r = công suất phát + độ lợi − L. | So P_r của robot với độ nhạy của 256-QAM. | Cảm biến: tính L(d) ở chỗ xa nhất, cộng thêm phần mất qua tường kho. | So P_r của cảm biến với hai mức độ nhạy. Phần dự trữ còn lại có thoải mái không khi có hàng hoá che?
4bc6 Số bit mỗi slot = số khối × 12 × 14 × số bit của 256-QAM, rồi chia cho độ dài slot. | Nhân lần lượt tỉ lệ mã, phần còn lại sau điều khiển, và phần thời gian đường lên. | Nhu cầu = số camera × tốc độ mỗi cái, rồi so sánh. | Có thể tăng số luồng, đổi tỉ lệ thời gian lên và xuống, hoặc giảm nhu cầu bằng cách nào?
4bc7 Trễ cáp khứ hồi = 2 × quãng đường/200 km mỗi ms. Cộng phần vô tuyến và xử lý, rồi so với yêu cầu. | Làm lại khi quãng cáp gần như bằng 0. | Trễ do quãng đường có giảm khi đường truyền rộng hơn không? | Chức năng nào của lõi 5G chuyển dữ liệu người dùng, và có thể đặt ở đâu?
4bc8 Tổng tốc độ = số cảm biến × số bit mỗi lần gửi/60 giây. | Dữ liệu ít nhưng thiết bị nhiều. Mỗi lần kết nối lại thì phải trao đổi thêm loại bản tin gì? | Cảm biến chạy pin thì nên thức hay ngủ phần lớn thời gian? | 5G có trạng thái nào giữ sẵn thiết lập giữa hai lần gửi? Lớp dịch vụ nào nhắm tới nhóm này?
4bc9 Nêu nhu cầu chính của từng nhóm: robot, camera, cảm biến. Chúng có trái nhau không? | Nếu dùng chung như nhau thì nhóm nào dễ chiếm hết tài nguyên, nhóm nào chịu hại? | Một lát mạng là gì? Nó có tài nguyên và cấu hình riêng thế nào? | So với việc xây ba mạng riêng thì lợi gì? Một lát gặp sự cố thì các lát khác ra sao?`.split('\n').map(d => { const k = d.indexOf(' '); return [d.slice(0, k), d.slice(k + 1).split(' | ')]; }));
