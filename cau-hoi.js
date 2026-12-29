// Ngân hàng câu hỏi của trang on-tap.html. Thêm câu mới: thêm một dòng vào đúng mảng.
// Cách gõ: x_c hiện thành chỉ số dưới, 10^−3 hiện thành số mũ.
const CHUONG = {
  1: 'Có dây và không dây', 2: 'Sóng vô tuyến', 3: 'Điều chế và I/Q', 4: 'Ăng-ten và dB', 5: 'Suy hao đường truyền',
  6: 'Đa đường và fading', 7: 'FEC, phân tập, MIMO', 8: 'OFDM', 9: 'Trải phổ và CDMA', 10: 'Tầng liên kết và WiFi',
  11: 'Mạng tế bào', 12: 'Từ 2G đến 5G'
};

// [chương, câu hỏi, [đáp án ĐÚNG đứng đầu, ba đáp án sai], giải thích, trang mô phỏng (nếu có)]
const TRAC_NGHIEM = [
  [1, 'TCP giảm tốc độ gửi mỗi khi mất gói vì nó giả định điều gì?', ['Mất gói là do mạng tắc nghẽn', 'Mất gói là do máy nhận đã tắt', 'Mất gói là do địa chỉ IP vừa đổi', 'Mất gói là do hai khung va chạm'], 'Trên cáp, lỗi bit rất hiếm nên mất gói gần như luôn do tắc nghẽn. Trên vô tuyến, gói mất vì nhiễu cũng bị hiểu như vậy, nên TCP giảm tốc oan.'],
  [1, 'Tín hiệu tự phát mạnh hơn tín hiệu từ xa tới khoảng 100 dB. Đó là bao nhiêu lần về công suất?', ['10^10 lần', '10^5 lần', '100 lần', '10^20 lần'], '10^(100/10) = 10^10 lần. Vì chênh lệch này, máy phát WiFi không nghe được va chạm khi đang phát.'],
  [1, 'Đang tải tệp mà điện thoại chuyển từ WiFi sang 4G thì phiên TCP đứt. Nguyên nhân chính là gì?', ['Địa chỉ IP của điện thoại thay đổi', 'Tốc độ của 4G thấp hơn WiFi', 'Địa chỉ MAC bị trùng với máy khác', 'Bộ thu WiFi vẫn còn hoạt động'], 'Phiên TCP gắn với địa chỉ IP hai đầu. Sang mạng khác thì IP đổi, phiên cũ không còn đúng địa chỉ.'],
  [1, 'Mạng nào sau đây chạy trên băng tần cấp phép?', ['Mạng LTE của nhà mạng', 'WiFi ở băng 5 GHz', 'Tai nghe Bluetooth', 'Cảm biến ZigBee 2,4 GHz'], 'Nhà mạng trả tiền để độc quyền dùng băng tần, nên kiểm soát được nhiễu và lập lịch được cho từng máy. Ba công nghệ còn lại dùng băng không cấp phép.'],
  [1, 'Khung dài 1000 byte đi qua kênh vô tuyến có BER = 10^−3. Trung bình mỗi khung có bao nhiêu bit lỗi?', ['8 bit', '1 bit', '0,8 bit', '80 bit'], '1000 byte = 8000 bit; 8000 × 10^−3 = 8 bit. Gần như khung nào cũng hỏng, nên phải có FEC chứ không thể chỉ gửi lại.'],

  [2, 'Bước sóng của tín hiệu WiFi 2,4 GHz là bao nhiêu?', ['12,5 cm', '8 cm', '1,25 cm', '25 cm'], 'λ = c/f = 3 × 10^8 / (2,4 × 10^9) = 0,125 m.'],
  [2, 'Trường hợp nào phát ra sóng điện từ lan đi xa?', ['Dòng xoay chiều tần số cao trong ăng-ten', 'Dòng một chiều không đổi trong dây dẫn', 'Một điện tích đứng yên', 'Một nam châm vĩnh cửu đặt cố định'], 'Phải có dòng biến thiên thì từ trường mới biến thiên, sinh ra điện trường biến thiên, và hai trường nuôi nhau lan đi.'],
  [2, 'Sóng 900 MHz và sóng 5 GHz truyền trong chân không giống nhau ở điểm nào?', ['Tốc độ truyền', 'Bước sóng', 'Chu kỳ', 'Độ dài ăng-ten λ/4 cần dùng'], 'Mọi sóng điện từ đều đi với tốc độ c. Tần số khác nhau thì chu kỳ, bước sóng và kích thước ăng-ten khác nhau.'],
  [2, 'Phân cực của sóng điện từ là hướng của đại lượng nào?', ['Điện trường', 'Từ trường', 'Phương truyền sóng', 'Dòng điện trong máy thu'], 'Theo quy ước, hướng dao động của điện trường là hướng phân cực. Ăng-ten thu phải song song với nó thì thu mạnh nhất.'],
  [2, 'Vì sao dải tần dưới 1 GHz được coi là quý?', ['Phủ xa, xuyên vật cản tốt mà lượng phổ lại ít', 'Có nhiều băng thông nên tốc độ cao nhất', 'Ăng-ten nhỏ nhất nên dễ ghép thành mảng', 'Không chịu giới hạn công suất phát'], 'Phủ xa thì cần ít trạm gốc, rẻ hơn. Nhưng cả dải không rộng quá 1 GHz và đã chia cho nhiều dịch vụ.'],

  [3, 'Hệ thống dùng 64-QAM với tốc độ 5 Mbaud. Tốc độ bit thô là bao nhiêu?', ['30 Mbit/s', '5 Mbit/s', '320 Mbit/s', '11 Mbit/s'], 'log_2 64 = 6 bit mỗi ký hiệu; 5 × 6 = 30 Mbit/s. Nhân thẳng với 64 là lỗi hay gặp.'],
  [3, 'Kiểu điều chế nào giữ biên độ không đổi, nhưng khi tăng M thì các điểm sít lại trên một vòng tròn?', ['M-PSK', 'M-QAM', 'M-ASK', 'M-FSK'], 'PSK chỉ đổi pha nên mọi điểm nằm trên một vòng tròn. FSK cũng giữ biên độ, nhưng các điểm không sít lại mà tốn thêm băng thông.', 'psk-qam.html'],
  [3, 'Máy phát I/Q tạo ra pha mong muốn bằng cách nào?', ['Cộng hai nhánh cos và sin có biên độ I và Q', 'Dùng một mạch xoay góc cho sóng mang', 'Đổi tần số sóng mang theo từng ký hiệu', 'Làm trễ dòng bit trước khi phát'], 'Hai sóng tham chiếu không đổi, chỉ I và Q đổi. Pha là kết quả của phép cộng, không có khối nào chỉnh góc.', 'may-phat-iq.html'],
  [3, 'Kênh rộng 20 MHz có SNR = 15 (tính theo số lần). Dung lượng Shannon là bao nhiêu?', ['80 Mbit/s', '300 Mbit/s', '60 Mbit/s', '40 Mbit/s'], 'C = 20 × log_2(1 + 15) = 20 × 4 = 80 Mbit/s.'],
  [3, 'Điểm chòm sao có I = −1, Q = 1. Pha của ký hiệu là bao nhiêu?', ['135°', '45°', '225°', '315°'], 'Điểm nằm ở góc phần tư thứ hai. arctan(Q/I) cho −45°, và vì I < 0 nên phải cộng 180°, được 135°.', 'may-phat-iq.html'],
  [3, 'Sóng mang ở máy thu lệch pha một góc cố định so với máy phát. Chòm sao thu được thay đổi thế nào?', ['Quay một góc, biên độ giữ nguyên', 'Co lại về phía gốc toạ độ', 'Giãn ra xa gốc toạ độ', 'Đứng yên nhưng các điểm nhoè hơn'], 'Lệch pha làm I và Q trộn vào nhau, tương đương phép quay. Biên độ không đổi, nên sửa bằng cách quay ngược lại nhờ pilot.', 'lech-pha.html'],

  [4, 'Công suất 200 mW bằng bao nhiêu dBm?', ['23 dBm', '20 dBm', '26 dBm', '2 dBm'], '100 mW là 20 dBm, gấp đôi thì cộng 3 dB, được 23 dBm.'],
  [4, 'Phép tính nào có nghĩa vật lý?', ['17 dBm + 6 dBi', '17 dBm + 20 dBm', '5 dBW + 5 dBW', '10 dBW + 3 dBm'], 'Mức tuyệt đối cộng với tỉ số thì ra mức tuyệt đối: 23 dBm. Cộng hai mức tuyệt đối là nhân hai công suất với nhau, vô nghĩa.'],
  [4, 'So với ăng-ten độ lợi thấp, ăng-ten có độ lợi cao hơn thì thế nào?', ['Có búp sóng hẹp hơn', 'Bức xạ tổng công suất lớn hơn đầu vào', 'Bức xạ đều hơn theo mọi hướng', 'Có HPBW lớn hơn'], 'Ăng-ten là thiết bị thụ động, chỉ dồn công suất về một hướng. Dồn càng mạnh thì búp càng hẹp.'],
  [4, 'Ăng-ten thu lệch phân cực 60° so với sóng tới. Công suất thu còn lại bao nhiêu phần?', ['1/4', '1/2', '3/4', 'Gần như bằng 0'], 'Công suất tỉ lệ với cos² của góc lệch: cos² 60° = 1/4, tức mất 6 dB.'],
  [4, 'Ăng-ten Marconi (phần tư sóng) cho băng 900 MHz dài khoảng bao nhiêu?', ['8,3 cm', '16,7 cm', '33,3 cm', '4,2 cm'], 'λ = 3 × 10^8 / (900 × 10^6) = 33,3 cm, chia 4 được 8,3 cm. 16,7 cm là ăng-ten nửa sóng (Hertz).'],

  [5, 'Trong không gian tự do, khoảng cách tăng gấp 3 thì suy hao tăng thêm bao nhiêu?', ['9,5 dB', '4,8 dB', '6 dB', '3 dB'], '20 log 3 = 9,5 dB. Nếu dùng nhầm 10 log 3 sẽ ra 4,8 dB.'],
  [5, 'Môi trường có số mũ suy hao n = 4. Khoảng cách tăng gấp đôi thì công suất thu còn lại bao nhiêu?', ['1/16', '1/4', '1/8', '1/2'], 'Công suất thu tỉ lệ với 1/d^4, nên còn 1/2^4 = 1/16, tức mất thêm 12 dB.'],
  [5, 'Điện thoại vẫn thu được sóng khi đứng sau mép một toà nhà, dù không nhìn thấy trạm gốc. Hiện tượng nào giúp điều đó?', ['Nhiễu xạ', 'Hấp thụ', 'Lệch phân cực', 'Dịch Doppler'], 'Sóng gặp cạnh của vật lớn so với λ thì bẻ vòng ra phía sau vật.'],
  [5, 'Công suất thu là −62 dBm, độ nhạy máy thu là −80 dBm. Độ dự trữ là bao nhiêu?', ['18 dB', '−18 dB', '142 dB', '18 dBm'], 'Độ dự trữ = −62 − (−80) = 18. Đây là hiệu của hai mức dBm nên đơn vị là dB, không phải dBm.'],
  [5, 'Nơi nào có thể có số mũ suy hao n nhỏ hơn 2?', ['Hành lang dài', 'Khu đô thị bị che khuất', 'Văn phòng nhiều vách ngăn', 'Khoảng không ngoài vũ trụ'], 'Tường hai bên phản xạ, dẫn sóng đi dọc hành lang nên năng lượng ít loãng hơn. Không gian tự do có n đúng bằng 2.'],
  [5, 'Vì sao công thức suy hao không gian tự do tăng theo tần số?', ['Ăng-ten thu có độ lợi cố định thì hứng được ít diện tích sóng hơn', 'Chân không hấp thụ sóng tần số cao mạnh hơn', 'Sóng tần số cao truyền chậm hơn nên mất năng lượng', 'Máy phát tần số cao luôn có công suất nhỏ hơn'], 'Diện tích hứng hiệu dụng là Gλ²/4π, nhỏ đi khi tần số tăng. Bản thân sóng trong chân không loãng ra như nhau ở mọi tần số.'],

  [6, 'Hai bản sao mạnh bằng nhau tới máy thu, quãng đường chênh nhau 1,5λ (bỏ qua đổi pha khi phản xạ). Kết quả là gì?', ['Triệt tiêu nhau', 'Cộng mạnh lên gấp đôi', 'Chỉ còn bản sao đi đường thẳng', 'Tần số tín hiệu bị dịch đi'], 'Lệch 1,5λ tương đương lệch nửa bước sóng, hai bản sao ngược pha nên triệt tiêu.', 'da-duong.html'],
  [6, 'Nhiễu liên ký hiệu (ISI) sinh ra do đâu?', ['Bản sao trễ của ký hiệu trước đè lên ký hiệu sau', 'Nhiễu nhiệt của máy thu tăng lên', 'Hai trạm phát cùng lúc trên một kênh', 'Máy phát và máy thu lệch phân cực'], 'Đa đường làm tín hiệu tới nhiều lần. Độ trễ đáng kể so với độ dài ký hiệu thì hai ký hiệu kề nhau nhoè vào nhau.', 'da-duong.html'],
  [6, 'Kênh có trải trễ 100 ns. Băng thông kết hợp xấp xỉ bao nhiêu?', ['10 MHz', '1 MHz', '100 MHz', '100 kHz'], 'B_c ≈ 1/τ = 1/(100 × 10^−9) = 10 MHz.'],
  [6, 'Xe chạy 36 km/h, dùng sóng 3 GHz. Độ dịch Doppler lớn nhất là bao nhiêu?', ['100 Hz', '360 Hz', '10 Hz', '1000 Hz'], '36 km/h = 10 m/s; λ = 0,1 m; f_d = v/λ = 100 Hz. Quên đổi km/h sang m/s sẽ ra 360.'],
  [6, 'Hệ số Rician K = 0 nghĩa là gì?', ['Không có đường trội, kênh là Rayleigh', 'Không có fading, kênh lý tưởng', 'Chỉ có một đường nhìn thẳng', 'Không thu được tín hiệu nào'], 'K là công suất đường trội chia cho công suất các đường tán xạ. K = 0 tức không có đường trội.'],
  [6, 'Fading nhanh làm mức tín hiệu gợn mạnh khi máy thu dịch chuyển một đoạn cỡ nào?', ['Khoảng nửa bước sóng', 'Khoảng vài trăm mét', 'Đúng bằng bán kính ô', 'Khoảng một trăm bước sóng'], 'Dịch cỡ λ/2 là đủ để các bản sao chuyển từ cộng sang triệt tiêu.', 'da-duong.html'],

  [7, 'Kênh truyền được 48 Mbit/s, dùng mã FEC tỉ lệ 3/4. Tốc độ dữ liệu có ích là bao nhiêu?', ['36 Mbit/s', '64 Mbit/s', '12 Mbit/s', '48 Mbit/s'], '48 × 3/4 = 36 Mbit/s; 12 Mbit/s còn lại là bit dư thừa.'],
  [7, 'Xáo trộn (interleaving) giúp chống fading bằng cách nào?', ['Rải một cụm lỗi ra nhiều từ mã', 'Tự sửa các bit bị lỗi trong cụm', 'Tăng công suất ở những bit quan trọng', 'Yêu cầu máy phát gửi lại cụm bị hỏng'], 'Mỗi từ mã chỉ còn vài lỗi nên FEC sửa được. Bản thân xáo trộn không sửa lỗi nào.'],
  [7, 'Hai nhánh thu có SNR lần lượt là 4 và 6 (theo số lần). Sau khi kết hợp MRC, SNR là bao nhiêu?', ['10', '6', '24', '5'], 'MRC cho SNR bằng tổng SNR các nhánh. Phân tập chọn lọc chỉ được 6.'],
  [7, 'Ma trận kênh MIMO 2 × 2 có hai hàng là (1; 2) và (2; 4). Truyền được mấy luồng độc lập?', ['1 luồng, vì định thức bằng 0', '2 luồng, vì mọi phần tử khác 0', '4 luồng, vì có bốn đường truyền', '2 luồng, vì có hai ăng-ten thu'], 'det H = 1 × 4 − 2 × 2 = 0. Hàng hai chỉ là hàng một nhân 2, không thêm thông tin mới.'],
  [7, 'Kỹ thuật nào tăng tốc độ cho một người dùng mà không cần thêm băng thông?', ['Ghép kênh không gian', 'Phân tập chọn lọc', 'Xáo trộn khối', 'Phân sector'], 'Ghép kênh không gian gửi nhiều luồng khác nhau cùng lúc, cùng tần số. Phân tập và xáo trộn làm liên kết bền hơn, không nhân số luồng.'],
  [7, 'Vì sao đường truyền vệ tinh ưu tiên FEC hơn ARQ?', ['Vòng khứ hồi rất dài nên chờ gửi lại rất lâu', 'FEC không tốn thêm bit nào', 'Vệ tinh không có đường truyền ngược', 'Kênh vệ tinh không bao giờ có lỗi'], 'Mỗi lần ARQ gửi lại tốn ít nhất một vòng khứ hồi. FEC để máy thu tự sửa, đổi lại luôn tốn bit dư thừa.'],

  [8, 'Phần có ích của ký hiệu OFDM dài 12,8 µs. Khoảng cách giữa hai sóng mang con là bao nhiêu?', ['78,125 kHz', '312,5 kHz', '15 kHz', '12,8 kHz'], 'Δf = 1/T_u = 1/(12,8 × 10^−6) = 78,125 kHz. Đây là thông số của WiFi 6.', 'ofdm.html'],
  [8, 'Tiền tố vòng (CP) được tạo ra thế nào?', ['Chép phần cuối ký hiệu lên đầu ký hiệu', 'Chép phần đầu ký hiệu xuống cuối ký hiệu', 'Để một khoảng lặng trước ký hiệu', 'Chèn một chuỗi bit kiểm tra lỗi'], 'Nhờ chép đoạn cuối, bản sao trễ trong cửa sổ FFT vẫn là hình sin trọn chu kỳ, nên giữ được trực giao.', 'ofdm.html'],
  [8, '802.11a có 48 sóng mang con dữ liệu, ký hiệu dài 4 µs. Dùng QPSK mã 1/2 thì tốc độ là bao nhiêu?', ['12 Mbit/s', '24 Mbit/s', '16 Mbit/s', '6 Mbit/s'], '48/4 µs = 12 triệu ký hiệu điều chế mỗi giây; × 2 bit × 1/2 = 12 Mbit/s. Tính với 64 sóng mang con sẽ ra 16, là sai.'],
  [8, 'CP dài 1,6 µs chịu được tiếng vọng đi xa hơn đường thẳng tối đa bao nhiêu mét?', ['480 m', '240 m', '160 m', '48 m'], '3 × 10^8 × 1,6 × 10^−6 = 480 m.', 'ofdm.html'],
  [8, 'PAPR cao gây hại cho điện thoại vì lý do nào?', ['Bộ khuếch đại phải chạy dưới xa mức tối đa nên hiệu suất thấp', 'Máy thu phải dùng ăng-ten lớn hơn nhiều', 'Các sóng mang con mất trực giao ngay cả khi không có đa đường', 'Tiền tố vòng phải dài gấp đôi'], 'Khi nhiều sóng mang con cùng pha, đỉnh vọt rất cao. Bộ khuếch đại phải tuyến tính tới đỉnh đó, nên phần lớn thời gian chạy phí pin.'],
  [8, 'Chia kênh 20 MHz thành nhiều sóng mang con hẹp có lợi gì khi gặp fading chọn lọc?', ['Mỗi sóng mang con chỉ còn chịu fading phẳng', 'Công suất thu trên cả kênh tăng lên', 'Độ dịch Doppler trên kênh giảm về 0', 'Không còn sóng mang con nào bị yếu'], 'Mỗi sóng mang con hẹp hơn băng thông kết hợp nên được cân bằng bằng một phép chia. Một vài sóng mang con vẫn yếu, và FEC lo phần đó.'],

  [9, 'Một hệ FHSS nhảy tần 1600 lần mỗi giây. Mỗi lần dừng ở một tần số bao lâu?', ['625 µs', '1,6 ms', '160 µs', '6,25 ms'], '1/1600 s = 625 µs. Nhiễu ở một tần số chỉ ảnh hưởng được trong khoảng đó.'],
  [9, 'Mã nào trực giao với mã (1; 1; −1; −1)?', ['(1; −1; 1; −1)', '(1; 1; −1; −1)', '(−1; −1; 1; 1)', '(1; 1; 1; −1)'], 'Nhân từng chip rồi cộng: 1 − 1 − 1 + 1 = 0. Ba mã kia cho 4, −4 và 2.', 'cdma.html'],
  [9, 'Bài toán gần–xa trong CDMA được giải quyết bằng cách nào?', ['Điều khiển công suất', 'Tăng số chip trên mỗi bit', 'Thêm dải bảo vệ giữa các máy', 'Cấp khe thời gian cho từng máy'], 'Máy gần phát nhỏ, máy xa phát lớn, sao cho mọi tín hiệu tới trạm gốc mạnh bằng nhau.', 'cdma.html'],
  [9, 'Khi máy thu DSSS giải trải, một nguồn nhiễu băng hẹp sẽ thế nào?', ['Bị trải loãng ra cả dải rộng', 'Được cộng dồn lên mạnh hơn', 'Bị dời sang kênh bên cạnh', 'Giữ nguyên mật độ công suất'], 'Tín hiệu mong muốn đã trải nên nhân mã thì gom lại. Nhiễu chưa trải nên nhân mã thì loãng ra, phần lớn bị bộ lọc bỏ đi.'],
  [9, 'Nói CDMA có “dung lượng mềm” nghĩa là gì?', ['Thêm người thì chất lượng của mọi người giảm dần', 'Hết khe thì người gọi tiếp theo bị từ chối ngay', 'Số người dùng tối đa là con số cố định', 'Chất lượng không phụ thuộc số người dùng'], 'Mỗi người thêm vào làm nền nhiễu tăng một chút. TDMA và FDMA thì ngược lại: hết khe là từ chối.'],
  [9, 'Mỗi bit được trải thành 128 chip, tốc độ dữ liệu 10 kbit/s. Tốc độ chip là bao nhiêu?', ['1,28 Mchip/s', '12,8 kchip/s', '128 kchip/s', '78 chip/s'], '10 000 × 128 = 1,28 triệu chip mỗi giây. Băng thông cũng tăng cỡ 128 lần.'],

  [10, 'Thông lượng cực đại của ALOHA thuần là bao nhiêu?', ['18,4%', '36,8%', '50%', '81,6%'], 'S = Ge^−2G lớn nhất khi G = 0,5, được 1/(2e) = 0,184. Slotted ALOHA mới là 36,8%.'],
  [10, 'Một trạm nghe được CTS gửi cho máy khác thì phải làm gì?', ['Nạp NAV rồi im lặng hết thời gian ghi trong khung', 'Gửi ngay ACK cho trạm phát CTS', 'Phát dữ liệu sau khoảng SIFS', 'Tăng gấp đôi cửa sổ tranh chấp'], 'Trường Duration trong CTS báo kênh còn bận bao lâu. Đó là cảm nhận sóng mang ảo.', 'csma-ca.html'],
  [10, 'Mạng 802.11b có SIFS = 10 µs và khe = 20 µs. DIFS là bao nhiêu?', ['50 µs', '30 µs', '34 µs', '40 µs'], 'DIFS = SIFS + 2 × khe = 10 + 40 = 50 µs. 34 µs là của 802.11a.'],
  [10, 'Một khung Ethernet va chạm lần thứ 4. Số khe chờ được rút trong khoảng nào?', ['0 đến 15', '0 đến 16', '0 đến 7', '1 đến 4'], 'K thuộc {0; …; 2^4 − 1} = {0; …; 15}.'],
  [10, 'Máy trạm gửi một gói ra Internet qua AP. Địa chỉ 1 trong khung 802.11 là gì?', ['BSSID, tức MAC của AP', 'MAC của router cổng', 'MAC của máy chủ đích', 'MAC của chính máy trạm'], 'Địa chỉ 1 là bên nhận ở chặng vô tuyến này, tức AP. Địa chỉ 2 là máy trạm, địa chỉ 3 là router cổng.'],
  [10, 'Trường TIM trong beacon cho trạm đang tiết kiệm pin biết điều gì?', ['Trạm nào đang có khung chờ ở AP', 'Còn bao lâu nữa kênh sẽ rảnh', 'AP bên cạnh đang dùng kênh nào', 'Khoá mã hoá của phiên hiện tại'], 'Trạm thức dậy nghe beacon, thấy mình trong TIM thì gửi PS-Poll để lấy khung, không thì ngủ tiếp.'],
  [10, 'Vì sao trường đại học nên dùng WPA2-Enterprise thay cho WPA2-PSK?', ['Mỗi người một tài khoản, khoá riêng từng người được', 'Không cần máy chủ xác thực nào', 'Mọi người dùng chung một khoá cho tiện', 'Tốc độ truyền dữ liệu cao hơn hẳn'], 'Với PSK, một người lộ khoá thì phải đổi khoá cho tất cả, và không biết ai đang dùng mạng.'],
  [10, 'Ba AP đặt cạnh nhau ở băng 2,4 GHz nên dùng bộ kênh 20 MHz nào?', ['1, 6, 11', '1, 2, 3', '1, 4, 7', '3, 6, 9'], 'Các kênh cách nhau 5 MHz, nên phải cách ít nhất 5 số kênh thì mới không chồng lấn.'],

  [11, 'Cỡ cụm N nào hợp lệ với ô lục giác?', ['4', '5', '6', '8'], 'N = i² + ij + j². Với i = 2, j = 0 được 4. Không có cặp số nguyên nào cho 5, 6 hay 8.', 'tai-su-dung.html'],
  [11, 'Hệ thống có 280 kênh, cỡ cụm N = 7. Mỗi ô có bao nhiêu kênh?', ['40', '1960', '7', '280'], '280/7 = 40 kênh mỗi ô.', 'tai-su-dung.html'],
  [11, 'Với N = 3, khoảng cách giữa hai ô đồng kênh gần nhất bằng bao nhiêu lần bán kính ô R?', ['3', '4,6', '9', '1,7'], 'D = R√(3N) = R√9 = 3R. 4,6 là của N = 7.', 'tai-su-dung.html'],
  [11, 'Chuyển giao dùng biên trễ H. Nếu đặt H quá lớn thì sao?', ['Chuyển giao muộn, cuộc gọi có thể rớt', 'Máy nhảy qua lại liên tục giữa hai trạm', 'Trạm gốc phải tăng gấp đôi số kênh', 'Chuyển giao cứng trở thành chuyển giao mềm'], 'H lớn chặn được ping-pong, nhưng máy bám trạm cũ quá lâu tới khi tín hiệu đã quá yếu.', 'chuyen-giao.html'],
  [11, 'Một ô nhận 120 cuộc gọi mỗi giờ, mỗi cuộc trung bình 3 phút. Lưu lượng là bao nhiêu?', ['6 Erlang', '360 Erlang', '40 Erlang', '2 Erlang'], '120 cuộc/giờ = 2 cuộc/phút; A = 2 × 3 = 6 Erlang. Lấy 120 × 3 là quên đổi đơn vị.'],
  [11, 'Giảm bán kính ô còn 1/3 trên cùng một vùng. Số trạm gốc cần tăng mấy lần?', ['9 lần', '3 lần', '6 lần', '27 lần'], 'Diện tích ô tỉ lệ với R², nên cần gấp 3² = 9 lần số trạm. Dung lượng vùng cũng tăng 9 lần.'],
  [11, 'Trong thiết lập cuộc gọi, nhắn gọi (paging) là bước nào?', ['Mạng phát bản tin tìm máy bị gọi ở một số ô', 'Máy gọi gửi số bị gọi lên trạm gốc', 'Máy chuyển sang trạm mạnh hơn khi di chuyển', 'Trạm gốc cấp kênh lưu lượng cho hai máy'], 'Tổng đài chưa biết chính xác máy bị gọi ở ô nào, nên phát tìm ở các ô trong vùng rồi chờ máy trả lời.'],

  [12, 'Một ô GSM có 4 sóng mang. Có tổng cộng bao nhiêu khe thời gian?', ['32', '4', '8', '64'], 'Mỗi sóng mang 200 kHz chia thành 8 khe TDMA: 4 × 8 = 32.'],
  [12, 'Trong GSM, cơ sở dữ liệu nào lưu tạm các máy đang ở trong vùng của một MSC?', ['VLR', 'HLR', 'AuC', 'EIR'], 'VLR gắn với từng MSC. HLR là bản ghi chung của cả mạng và cho biết máy đang ở MSC nào.'],
  [12, 'Trong lõi EPC của LTE, nút nào cấp địa chỉ IP cho máy và nối ra Internet?', ['PGW', 'SGW', 'MME', 'HSS'], 'PGW đứng yên khi máy đổi trạm gốc, nên địa chỉ IP không đổi.'],
  [12, 'LTE bỏ RNC. Phần lớn công việc của RNC chuyển về đâu?', ['eNodeB', 'PGW', 'HSS', 'Điện thoại'], 'Quyết định lập lịch và chuyển giao nằm ngay ở trạm gốc, nên trễ thấp hơn. Đây là kiến trúc phẳng.'],
  [12, '5G dùng khoảng cách sóng mang con 30 kHz. Một slot dài bao nhiêu?', ['0,5 ms', '1 ms', '0,25 ms', '2 ms'], '30 = 15 × 2^1 nên µ = 1; slot dài 1/2^1 = 0,5 ms.'],
  [12, 'Điều khiển robot trong nhà máy cần trễ rất thấp và tin cậy cao. Ứng dụng này thuộc lớp dịch vụ 5G nào?', ['URLLC', 'eMBB', 'mMTC', 'VoLTE'], 'eMBB cần tốc độ cao, mMTC cần rất nhiều thiết bị. VoLTE là thoại trên 4G, không phải lớp dịch vụ 5G.'],
  [12, 'Trong lõi 5G, chức năng nào lo việc đăng ký và di động của máy?', ['AMF', 'UPF', 'UDM', 'PCF'], 'MME của 4G tách thành AMF (đăng ký, di động) và SMF (phiên). UPF mang dữ liệu người dùng.'],
  [12, 'Một khối tài nguyên LTE gồm 12 sóng mang con cách nhau 15 kHz. Nó rộng bao nhiêu?', ['180 kHz', '200 kHz', '15 kHz', '1,8 MHz'], '12 × 15 = 180 kHz. 200 kHz là độ rộng sóng mang GSM.'],

  // Bổ sung
  [1, 'Việc nào mạng không dây phải làm thêm, còn mạng cáp gần như không cần?', ['Gửi kèm bit dư thừa để máy thu tự sửa lỗi', 'Đánh địa chỉ cho từng gói tin', 'Chia dữ liệu thành các khung', 'Kiểm tra lỗi khung bằng mã CRC'], 'Cáp có BER cỡ 10^−10 nên chỉ cần phát hiện lỗi rồi gửi lại. Vô tuyến có thể tới 10^−3, bản gửi lại cũng dễ hỏng, nên cần FEC.'],
  [1, 'Khung dài 1250 byte đi qua kênh có BER = 10^−4. Xác suất khung tới đúng khoảng bao nhiêu?', ['37%', '99,99%', '90%', '1%'], '1250 byte = 10 000 bit; (1 − 10^−4)^10000 ≈ 0,37. Lấy thẳng 1 − BER là xác suất của một bit, không phải của cả khung.'],
  [1, 'Ở băng tần không cấp phép, các thiết bị WiFi chia nhau kênh bằng cách nào?', ['Nghe trước khi nói rồi tranh chấp', 'Trạm gốc của nhà mạng lập lịch cho từng máy', 'Mỗi máy được cấp một tần số riêng', 'Máy phát mạnh hơn được ưu tiên'], 'Không ai làm chủ băng tần nên mỗi thiết bị tự nghe kênh và tự quyết định lúc phát.'],
  [1, 'Điện thoại đi từ phòng này sang phòng khác trong cùng một mạng WiFi. Thay đổi nào thuộc tầng liên kết?', ['Đổi sang điểm truy cập khác', 'Đổi địa chỉ IP', 'Đứt phiên TCP', 'Đổi cổng của ứng dụng'], 'Cùng một mạng thì IP giữ nguyên, chỉ đổi AP ở tầng 2. IP chỉ đổi khi sang mạng khác.'],

  [2, 'Ăng-ten λ/4 dài 2,5 cm hợp với tần số nào?', ['3 GHz', '750 MHz', '12 GHz', '1,2 GHz'], 'λ = 4 × 2,5 = 10 cm; f = 3 × 10^8 / 0,1 = 3 GHz.'],
  [2, 'Sóng âm khác sóng vô tuyến ở điểm nào?', ['Cần môi trường vật chất để truyền', 'Truyền nhanh hơn trong không khí', 'Có phân cực', 'Là sóng ngang khi đi trong không khí'], 'Sóng âm là dao động cơ học, dọc theo hướng truyền, chỉ khoảng 340 m/s trong không khí.'],
  [2, 'Sóng vô tuyến đi 300 m trong không khí mất bao lâu?', ['1 µs', '1 ms', '100 ns', '3 µs'], 't = 300/(3 × 10^8) = 10^−6 s = 1 µs. Nhớ con số này để ước lượng nhanh độ trễ của tiếng vọng.'],
  [2, 'Máy thu muốn khỏi phải dựng lại sóng tham chiếu đồng bộ pha. Nên dùng kiểu điều chế nào?', ['DPSK', 'QPSK', '8-PSK', '16-QAM'], 'DPSK mang tin bằng độ lệch pha so với ký hiệu ngay trước, nên ký hiệu trước chính là mốc.'],

  [3, 'Hệ thống dùng 16-QAM đạt 48 Mbit/s thô. Tốc độ ký hiệu là bao nhiêu?', ['12 Mbaud', '3 Mbaud', '48 Mbaud', '192 Mbaud'], '16-QAM chở 4 bit mỗi ký hiệu: 48/4 = 12 Mbaud. Chia cho 16 là sai.'],
  [3, 'Giữ nguyên tốc độ ký hiệu, đổi từ 16-QAM lên 64-QAM thì tốc độ bit tăng mấy lần?', ['1,5 lần', '4 lần', '2 lần', '1,25 lần'], 'Từ 4 bit lên 6 bit mỗi ký hiệu: 6/4 = 1,5. M tăng 4 lần nhưng số bit chỉ tăng theo log.', 'psk-qam.html'],
  [3, 'Ký hiệu có I = 3, Q = 1. Biên độ sóng phát ra là bao nhiêu?', ['3,16', '4', '2', '10'], 'A = √(I² + Q²) = √10 ≈ 3,16. Không cộng thẳng I với Q vì hai nhánh lệch pha 90°.', 'may-phat-iq.html'],
  [3, 'Kiểu điều chế nào thay đổi cả biên độ và pha của sóng mang?', ['QAM', 'PSK', 'FSK', 'ASK'], 'PSK chỉ đổi pha, ASK chỉ đổi biên độ, FSK đổi tần số.'],

  [4, 'Mức −50 dBm bằng bao nhiêu mW?', ['10^−5 mW', '−50 mW', '0,5 mW', '10^−50 mW'], '10^(−50/10) = 10^−5 mW. Số dBm âm nghĩa là nhỏ hơn 1 mW, công suất không bao giờ âm.'],
  [4, 'Công suất 3 dBW bằng bao nhiêu dBm?', ['33 dBm', '3 dBm', '−27 dBm', '300 dBm'], '0 dBW = 30 dBm nên cộng 30: 3 dBW = 33 dBm = 2 W.'],
  [4, 'Hai nguồn nhiễu, mỗi nguồn tới máy thu với mức −90 dBm. Tổng nhiễu là bao nhiêu?', ['−87 dBm', '−180 dBm', '−90 dBm', '−45 dBm'], 'Phải cộng theo mW: gấp đôi công suất tức cộng 3 dB. Cộng thẳng hai số dBm là sai.'],
  [4, 'Cùng tần số, thay chảo parabol bằng chảo to hơn thì được gì?', ['Búp hẹp hơn, độ lợi cao hơn', 'Búp rộng hơn, độ lợi cao hơn', 'Búp hẹp hơn, độ lợi thấp hơn', 'Búp rộng hơn, độ lợi thấp hơn'], 'Đĩa càng lớn so với λ thì chùm tia càng song song, năng lượng dồn vào góc hẹp hơn.'],

  [5, 'Suy hao ở 10 m là 70 dB, môi trường có n = 3. Suy hao ở 100 m là bao nhiêu?', ['100 dB', '90 dB', '73 dB', '130 dB'], 'Khoảng cách gấp 10 thì thêm 10n = 30 dB. 90 dB là kết quả của n = 2.'],
  [5, 'Liên kết đang dư 20 dB, môi trường có n = 4. Có thể ra xa gấp mấy lần thì hết dự trữ?', ['Khoảng 3,2 lần', '10 lần', '5 lần', '2 lần'], '10n log k = 20 nên log k = 0,5 và k = 3,16. Với n = 2 mới được 10 lần.'],
  [5, 'Giữ nguyên độ lợi ăng-ten và khoảng cách, đổi từ 6 GHz lên 60 GHz thì suy hao không gian tự do tăng bao nhiêu?', ['20 dB', '10 dB', '6 dB', '40 dB'], '20 log(60/6) = 20 dB. Vì vậy WiFi 60 GHz chỉ dùng trong một phòng.'],
  [5, 'Sóng gặp mặt hồ phẳng lặng, rộng hơn bước sóng rất nhiều. Hiện tượng chính là gì?', ['Phản xạ', 'Tán xạ', 'Nhiễu xạ', 'Dịch Doppler'], 'Bề mặt nhẵn và lớn so với λ thì sóng phản xạ như gương.'],

  [6, 'Tiếng vọng đi dài hơn đường thẳng 45 m. Nó tới trễ bao nhiêu?', ['150 ns', '45 ns', '1,5 µs', '15 ns'], 'τ = 45/(3 × 10^8) = 150 ns.', 'da-duong.html'],
  [6, 'Nơi nào kênh thường là Rician?', ['Phòng họp nhìn thấy AP trên trần', 'Phố đông nhà cao tầng, không thấy trạm', 'Tầng hầm khuất sau nhiều bức tường', 'Rừng rậm ở xa trạm gốc'], 'Có đường nhìn thẳng mạnh trội hơn các đường tán xạ thì là Rician.'],
  [6, 'Ký hiệu dài 2 µs, bản sao trễ nhất tới muộn 500 ns. Bao nhiêu phần ký hiệu bị đè?', ['25%', '50%', '4%', '12,5%'], '500/2000 = 25%. Ký hiệu ngắn đi một nửa thì tỉ lệ này lên 50%.', 'da-duong.html'],
  [6, 'Cùng tốc độ di chuyển, tần số sóng mang tăng gấp đôi thì độ dịch Doppler thế nào?', ['Tăng gấp đôi', 'Giảm một nửa', 'Không đổi', 'Tăng gấp bốn'], 'f_d = v/λ, tần số gấp đôi thì λ còn một nửa.'],

  [7, 'Mã khối (15; 11) có tỉ lệ mã bao nhiêu?', ['0,73', '1,36', '0,27', '0,58'], 'r = k/n = 11/15 ≈ 0,73; 27% còn lại là bit dư thừa.'],
  [7, 'Xáo trộn khối ghi 5 từ mã theo hàng rồi phát theo cột. Một cụm lỗi dài 10 ký hiệu làm hỏng tối đa bao nhiêu ký hiệu trong mỗi từ mã?', ['2', '10', '5', '1'], '10/5 = 2. Mã phải sửa được ít nhất 2 lỗi mỗi từ thì mới cứu được hết.'],
  [7, 'Cách dùng nhiều ăng-ten nào dồn năng lượng về phía một máy để phủ xa hơn?', ['Tạo búp sóng', 'Ghép kênh không gian', 'Phân tập chọn lọc', 'Xáo trộn'], 'Các ăng-ten phát lệch pha có tính toán để sóng cộng lại đúng hướng máy thu.'],
  [7, 'Một luồng đạt 80 Mbit/s. MIMO 4 × 4 với kênh tốt, SNR mỗi luồng giữ nguyên, đạt bao nhiêu?', ['320 Mbit/s', '160 Mbit/s', '1280 Mbit/s', '80 Mbit/s'], 'Tối đa 4 luồng song song: 4 × 80 = 320 Mbit/s, không cần thêm băng thông.'],

  [8, 'Kênh 20 MHz của WiFi 6 có khoảng cách sóng mang con 78,125 kHz. Có tổng cộng bao nhiêu sóng mang con?', ['256', '64', '128', '1024'], '20 MHz/78,125 kHz = 256, gấp 4 lần WiFi đời cũ (64).', 'ofdm.html'],
  [8, 'Ký hiệu có phần có ích 12,8 µs và CP 0,8 µs. Hiệu suất thời gian là bao nhiêu?', ['Khoảng 94%', '80%', 'Khoảng 6%', '100%'], '12,8/13,6 ≈ 94%. Ký hiệu dài hơn thì CP chiếm phần nhỏ hơn; WiFi đời cũ chỉ được 80%.', 'ofdm.html'],
  [8, 'Máy phát OFDM tạo ra tổng của các sóng mang con bằng khối nào?', ['IFFT', 'FFT', 'Một dãy bộ dao động tương tự', 'Bộ lọc Gauss'], 'IFFT tính tổng các hình sin từ cùng một đồng hồ nên chúng tự khớp tần số. Máy thu dùng FFT để tách lại.'],
  [8, 'Bộ dao động máy thu OFDM lệch tần số so với máy phát thì hỏng điều gì trước hết?', ['Tính trực giao giữa các sóng mang con', 'Độ dài của tiền tố vòng', 'Số bit mỗi ký hiệu điều chế', 'Phân cực của ăng-ten'], 'FFT lấy mẫu lệch khỏi điểm 0 của các sóng bên cạnh nên chúng rò vào nhau.', 'ofdm.html'],

  [9, 'Mã của A là (1; −1; 1; −1). Trạm gốc thu được (2; 0; 2; 0). A đã gửi gì? (Bit 1 gửi đúng mã, bit 0 gửi mã đảo.)', ['Bit 1, vì tương quan bằng +4', 'Bit 0, vì tương quan bằng −4', 'Không gửi gì, vì tương quan bằng 0', 'Bit 1, vì tổng các chip bằng +2'], '2 × 1 + 0 + 2 × 1 + 0 = +4, dương nên là bit 1.', 'cdma.html'],
  [9, 'Mỗi bit được trải thành 100 chip. Độ lợi xử lý là bao nhiêu?', ['20 dB', '100 dB', '10 dB', '40 dB'], '10 log 100 = 20 dB: nhiễu băng hẹp bị ép xuống chừng đó khi giải trải.'],
  [9, 'Hệ FHSS nhảy đều trên 79 kênh, có 4 kênh đang bị nhiễu. Khoảng bao nhiêu phần bước nhảy bị ảnh hưởng?', ['5%', '4%', '20%', '100%'], '4/79 ≈ 5%. Phần mất này bù được bằng FEC hoặc gửi lại.'],
  [9, 'Khi có rất nhiều người cùng gọi, vùng phủ của một ô CDMA thay đổi thế nào?', ['Co lại', 'Rộng ra', 'Không đổi', 'Tách thành hai ô'], 'Nền nhiễu tăng nên máy ở xa không đủ công suất để vượt lên, tầm phủ thực tế ngắn lại.'],

  [10, 'Slotted ALOHA đạt thông lượng lớn nhất khi tải đưa vào G bằng bao nhiêu?', ['1', '0,5', '2', '0,368'], 'S = Ge^−G lớn nhất tại G = 1, khi đó S = 0,368. ALOHA thuần đạt cực đại ở G = 0,5.'],
  [10, 'Trạm đo thấy kênh rảnh nhưng bộ đếm NAV vẫn lớn hơn 0. Trạm phải làm gì?', ['Coi kênh là bận và tiếp tục chờ', 'Phát ngay vì đã đo thấy rảnh', 'Xoá NAV rồi đếm lùi', 'Gửi RTS để hỏi AP'], 'Cảm nhận ảo và cảm nhận vật lý phải cùng báo rảnh. Có thể máy đang phát là trạm ẩn nên không đo thấy.', 'csma-ca.html'],
  [10, 'Trạm WiFi gửi khung xong mà không nhận được ACK thì làm gì?', ['Coi như hỏng, nhân đôi cửa sổ tranh chấp rồi gửi lại', 'Coi như khung đã tới và gửi khung kế tiếp', 'Chuyển ngay sang kênh khác', 'Báo cho tầng TCP gửi lại từ đầu'], 'ACK là bằng chứng duy nhất. Không có ACK thì trạm giả định có va chạm hoặc kênh xấu.', 'csma-ca.html'],
  [10, 'Khi nào bật RTS/CTS là đáng?', ['Khung dài và có nhiều trạm ẩn', 'Khung ngắn và mọi trạm nghe được nhau', 'Mạng chỉ có một máy trạm', 'Khi muốn tăng tốc độ điều chế'], 'RTS và CTS tốn thêm thời gian, chỉ có lợi khi tránh được những va chạm làm hỏng cả khung dài.', 'csma-ca.html'],
  [10, 'Máy vừa nối WiFi và hỏi DHCP. Nó nhận được những gì?', ['Địa chỉ IP, tiền tố mạng con, router cổng', 'Tên mạng, kênh và mức công suất phát', 'Địa chỉ MAC mới và khoá mã hoá', 'Danh sách các AP ở gần'], 'DHCP cấp thông tin tầng mạng, sau khi máy đã liên kết xong với AP ở tầng 2.'],

  [11, 'Hệ thống có 300 kênh, cỡ cụm N = 12. Mỗi ô có bao nhiêu kênh?', ['25', '12', '36', '300'], '300/12 = 25.', 'tai-su-dung.html'],
  [11, 'Phân mỗi ô thành ba sector 120° giảm nhiễu đồng kênh vì sao?', ['Ăng-ten có hướng chỉ thu nhiễu từ một phần các ô đồng kênh', 'Mỗi sector dùng công suất phát gấp ba', 'Khoảng cách tới ô đồng kênh tăng gấp ba', 'Mỗi sector dùng một kiểu điều chế riêng'], 'Khoảng cách ô không đổi, nhưng số ô gây nhiễu nằm trong góc nhìn của mỗi ăng-ten ít đi.'],
  [11, 'Mỗi thuê bao tạo 0,02 Erlang, ô chịu được 10 Erlang ở mức nghẽn cho phép. Ô phục vụ được bao nhiêu thuê bao?', ['500', '200', '50', '20'], '10/0,02 = 500. Số thuê bao lớn hơn số kênh nhiều vì không phải ai cũng gọi cùng lúc.'],
  [11, 'Cỡ cụm N = 4, n = 4, tính 6 ô nhiễu. C/I xấp xỉ bao nhiêu? (C/I = (√(3N))^n / 6)', ['13,8 dB', '21,6 dB', '18,7 dB', '7,8 dB'], '(√12)^4 = 144; 144/6 = 24; 10 log 24 = 13,8 dB. 21,6 dB là quên chia cho 6 ô nhiễu; 18,7 dB là của N = 7.', 'tai-su-dung.html'],

  [12, 'Mã hoá A5 của GSM bảo vệ đoạn nào?', ['Từ máy di động tới trạm BTS', 'Từ BTS tới tổng đài MSC', 'Từ MSC tới mạng cố định', 'Toàn tuyến giữa hai máy gọi'], 'Chỉ đoạn vô tuyến được mã hoá vì ai cũng thu được sóng. Sau BTS, thoại đi ở dạng rõ.'],
  [12, 'Trong LTE, MME làm nhiệm vụ gì?', ['Theo dõi vị trí máy, nhắn gọi, chọn gateway', 'Chuyển gói dữ liệu của người dùng ra Internet', 'Lập lịch khối tài nguyên mỗi 1 ms', 'Tạo búp sóng về phía máy'], 'MME thuộc mặt phẳng điều khiển, không chở dữ liệu người dùng.'],
  [12, '5G dùng khoảng cách sóng mang con 60 kHz. Mỗi 1 ms có bao nhiêu slot?', ['4', '2', '1', '8'], '60 = 15 × 2^2 nên µ = 2, mỗi slot 0,25 ms, 1 ms có 4 slot.'],
  [12, 'Bộ lập lịch công bằng tỉ lệ chọn máy nào để phục vụ?', ['Máy có tốc độ hiện tại so với trung bình của nó lớn nhất', 'Máy có kênh tốt nhất trong cả ô', 'Máy đã chờ lâu nhất', 'Máy ở gần trạm gốc nhất'], 'Mỗi máy được phục vụ đúng lúc kênh của nó đang tốt so với chính nó, nên máy ở biên ô vẫn có phần.'],
  [12, 'Cuộc gọi VoLTE được chở bằng bearer nào?', ['Bearer dành riêng QCI 1, có bảo đảm tốc độ', 'Bearer mặc định QCI 9, không bảo đảm tốc độ', 'Kênh chuyển mạch kênh của lõi 4G', 'Kênh quảng bá của trạm gốc'], 'Thoại cần trễ đều nên được cấp bearer riêng loại GBR. Lướt web thì đi bằng bearer mặc định.']
];

// [chương, phát biểu, đúng hay sai, lý do, trang mô phỏng (nếu có)]
const DUNG_SAI = [
  [1, 'Máy phát WiFi không nghe thấy va chạm thì chắc chắn máy thu đã nhận đúng khung.', false, 'Va chạm xảy ra ở máy thu, máy phát nghe ở chỗ của mình nên có thể không biết. Chỉ ACK mới là bằng chứng.'],
  [1, 'Băng tần không cấp phép thì ai cũng được phát với công suất tuỳ ý.', false, 'Không phải xin phép, nhưng vẫn phải tuân theo giới hạn công suất bức xạ (EIRP).'],
  [1, 'Hai mạng WiFi không liên lạc với nhau vẫn có thể gây nhiễu cho nhau.', true, 'Môi trường vô tuyến dùng chung, chỉ cần cùng dải tần và ở gần nhau.'],
  [2, 'Tần số tăng gấp ba thì bước sóng còn một phần ba.', true, 'λ = c/f, mà c không đổi.'],
  [2, 'Sóng âm và sóng vô tuyến đều truyền được trong chân không.', false, 'Sóng âm là dao động của vật chất nên cần môi trường. Sóng vô tuyến thì không cần.'],
  [2, 'Có thể xác định pha của một sóng mà không cần so với sóng tham chiếu nào.', false, 'Pha chỉ có nghĩa so với một mốc cùng tần số. Vì vậy máy thu phải dựng lại sóng mang đồng bộ.', 'lech-pha.html'],
  [3, 'Cùng năng lượng trung bình, các điểm của 64-QAM cách nhau xa hơn các điểm của 64-PSK.', true, 'd_min của 64-QAM là 0,309, của 64-PSK chỉ 0,098: xa hơn khoảng 3 lần, tức 10 dB.', 'psk-qam.html'],
  [3, 'Khi SNR là 30 dB, ta thay số 30 vào công thức Shannon.', false, 'Phải đổi ra số lần: 10^(30/10) = 1000, rồi tính log_2(1 + 1000).'],
  [3, 'Máy thu I/Q có thể bỏ bộ tích phân nếu tín hiệu đủ mạnh.', false, 'Tín hiệu mạnh lên thì thành phần 2f_c cũng mạnh lên. Phải tích phân để xoá nó, chỉ giữ hằng số tỉ lệ với I hoặc Q.', 'may-thu-iq.html'],
  [4, '0 dBm nghĩa là không có công suất.', false, '0 dBm là 1 mW. dB là thang logarit nên 0 nghĩa là bằng mức chuẩn.'],
  [4, 'HPBW là góc giữa hai hướng mà công suất giảm 3 dB so với hướng mạnh nhất.', true, 'Giảm 3 dB tức còn một nửa công suất. HPBW càng nhỏ thì độ lợi càng cao.'],
  [4, 'Một ăng-ten có giản đồ bức xạ khi phát và khi thu giống nhau.', true, 'Đó là tính thuận nghịch của ăng-ten.'],
  [5, 'Suy hao 3 dB nghĩa là mất khoảng một nửa công suất.', true, '10^(−3/10) ≈ 0,5.'],
  [5, 'Máy thu chạy ở tốc độ càng cao thì càng thu được tín hiệu yếu hơn.', false, 'Tốc độ cao cần SNR cao, nên cần công suất thu lớn hơn: −65 dBm ở 54 Mbit/s so với −82 dBm ở 6 Mbit/s.'],
  [5, 'Thiết kế đường truyền với độ dự trữ 0 dB là tốt nhất vì không phí công suất.', false, 'Fading hay người đi qua có thể làm tụt 10 đến 30 dB, liên kết sẽ đứt ngay.'],
  [6, 'Tín hiệu rộng 1 MHz qua kênh có băng thông kết hợp 5 MHz sẽ chịu fading phẳng.', true, '1 < 5 nên cả dải tín hiệu lên xuống như nhau.'],
  [6, 'Kênh Rayleigh cần độ dự trữ lớn hơn kênh Rician.', true, 'Rayleigh không có đường trội nên dao động sâu hơn.'],
  [6, 'Tăng tốc độ ký hiệu làm ISI nhẹ đi.', false, 'Ký hiệu ngắn lại mà độ trễ giữ nguyên, nên tỉ lệ chồng lấn tăng, ISI nặng hơn.', 'da-duong.html'],
  [7, 'ARQ cần kênh ngược, còn FEC thì không.', true, 'ARQ phải báo cho máy phát biết để gửi lại. Với FEC, máy thu tự sửa.'],
  [7, 'Phân tập chọn lọc cộng tín hiệu của mọi ăng-ten lại với nhau.', false, 'Nó chỉ dùng ăng-ten mạnh nhất. Cộng có trọng số và cùng pha là MRC.'],
  [7, 'MIMO ghép kênh không gian hưởng lợi từ môi trường nhiều phản xạ.', true, 'Các đường khác nhau thì ma trận H dễ nghịch đảo, tách được các luồng.'],
  [8, 'Khoảng cách sóng mang con của LTE nhỏ hơn của WiFi, nên ký hiệu LTE dài hơn.', true, 'T_u = 1/Δf: LTE 66,7 µs, WiFi 3,2 µs.', 'ofdm.html'],
  [8, 'Thay CP bằng khoảng lặng cùng độ dài thì vẫn giữ được trực giao khi có tiếng vọng.', false, 'Khoảng lặng chặn được ISI, nhưng bản sao trễ bị khuyết một đoạn trong cửa sổ FFT nên các sóng mang con lẫn vào nhau.', 'ofdm.html'],
  [8, 'OFDM phải để dải bảo vệ giữa từng cặp sóng mang con như FDM.', false, 'Các sóng mang con trực giao nên phổ được phép chồng lên nhau. Chỉ cần dải bảo vệ ở hai biên kênh.', 'ofdm.html'],
  [9, 'Trong FHSS, tại mỗi thời điểm tín hiệu chỉ chiếm một kênh hẹp.', true, 'Nó nhảy lần lượt qua các kênh. DSSS mới chiếm cả dải rộng mọi lúc.'],
  [9, 'Hai mã trực giao thì tổng các tích từng chip bằng 1.', false, 'Tổng phải bằng 0, nhờ vậy tín hiệu của người kia biến mất khi giải mã.', 'cdma.html'],
  [9, 'Trong CDMA, các máy được phân biệt bằng tần số khác nhau.', false, 'Mọi máy dùng cùng dải tần, cùng lúc, phân biệt bằng mã.', 'cdma.html'],
  [10, 'SIFS ngắn hơn DIFS để ACK luôn chiếm được kênh trước.', true, 'Trạm khác phải thấy kênh rảnh đủ DIFS, còn máy thu chỉ chờ SIFS.', 'csma-ca.html'],
  [10, 'Lọc theo địa chỉ MAC là đủ để bảo vệ mạng WiFi.', false, 'Địa chỉ MAC đi công khai trong mọi khung, kẻ tấn công nghe được rồi giả mạo.'],
  [10, 'Phần đầu PLCP gửi ở tốc độ thấp nhất để trạm ở xa cũng đọc được.', true, 'Nhờ đó trạm xa biết phải nhường kênh bao lâu, dù không đọc được phần dữ liệu.'],
  [10, 'Khi mạng đông, cách 1-persistent gây ít va chạm nhất.', false, 'Kênh vừa rảnh thì mọi trạm đang đợi cùng phát, chắc chắn va chạm. Nonpersistent mới ít va chạm hơn.'],
  [11, 'Trong chuyển giao mềm, máy nối với trạm mới rồi mới cắt trạm cũ.', true, 'Có lúc máy nối với hai trạm. Chuyển giao cứng thì cắt rồi mới nối.'],
  [11, 'Ở cùng xác suất nghẽn, một ô 20 kênh mang được nhiều tải hơn hai ô 10 kênh cộng lại.', true, 'Đó là nhận xét từ bảng Erlang B: hệ càng lớn càng hiệu quả.'],
  [11, 'Giảm cỡ cụm N thì nhiễu đồng kênh giảm.', false, 'N nhỏ thì D = R√(3N) nhỏ, các ô đồng kênh gần nhau hơn nên nhiễu tăng. Đổi lại mỗi ô có nhiều kênh hơn.', 'tai-su-dung.html'],
  [12, 'Bộ lập lịch thông lượng cực đại có thể khiến máy ở biên ô không được phục vụ.', true, 'Nó luôn chọn máy có kênh tốt nhất. Công bằng tỉ lệ sinh ra để tránh điều này.'],
  [12, 'Khi chuyển giao X2 trong LTE, địa chỉ IP của máy thay đổi.', false, 'PGW cấp địa chỉ và đứng yên, chuyển giao chỉ dời đầu đường hầm phía trạm gốc.'],
  [12, 'GMSK có biên độ không đổi nên dùng được bộ khuếch đại phi tuyến hiệu suất cao.', true, 'Đó là lý do GSM chọn GMSK để đỡ tốn pin.'],
  [12, 'VoLTE truyền thoại bằng chuyển mạch kênh.', false, '4G không có lõi chuyển mạch kênh. Thoại đi dưới dạng gói IP, IMS lo báo hiệu.'],

  // Bổ sung
  [1, 'TCP phân biệt được gói mất do nhiễu với gói mất do tắc nghẽn.', false, 'TCP chỉ thấy gói bị mất và luôn coi là tắc nghẽn, nên giảm tốc oan khi kênh vô tuyến bị nhiễu.'],
  [1, 'Sóng vô tuyến dễ bị nghe trộm hơn cáp vì lan ra xung quanh.', true, 'Ai ở trong vùng phủ cũng thu được sóng, nên WiFi và mạng di động phải mã hoá đoạn vô tuyến.'],
  [2, 'Tần số càng cao thì chu kỳ càng ngắn.', true, 'T = 1/f.'],
  [2, 'Dải tần thấp có nhiều băng thông trống hơn dải tần cao.', false, 'Cả dải dưới 1 GHz không rộng quá 1 GHz và đã chia hết cho nhiều dịch vụ. Băng thông dồi dào nằm ở tần số cao.'],
  [3, 'Tốc độ baud luôn bằng tốc độ bit.', false, 'Chỉ bằng nhau khi M = 2. Tổng quát R_b = R_s log_2 M.'],
  [3, 'ASK nhạy với fading hơn PSK vì thông tin nằm ở biên độ.', true, 'Fading làm biên độ lên xuống, máy thu ASK dễ hiểu nhầm đó là dữ liệu.'],
  [4, 'dBi là một đơn vị đo công suất.', false, 'dBi là tỉ số giữa ăng-ten đang xét và ăng-ten đẳng hướng. Công suất đo bằng dBm hoặc dBW.'],
  [4, 'Ăng-ten Marconi cần một mặt dẫn điện bên dưới.', true, 'Mặt dẫn đóng vai trò gương, tạo ra nửa còn lại, nên ăng-ten chỉ cần dài λ/4.'],
  [5, 'Với n = 3,5, mỗi lần khoảng cách tăng 10 lần thì suy hao tăng 35 dB.', true, 'Phần tăng thêm là 10n log 10 = 35 dB.'],
  [5, 'Tán xạ xảy ra khi sóng gặp một bề mặt lớn và nhẵn.', false, 'Đó là phản xạ. Tán xạ xảy ra khi vật cỡ λ hoặc nhỏ hơn, bề mặt gồ ghề.'],
  [6, 'Fading chọn lọc tần số làm cả dải tín hiệu yếu đi như nhau.', false, 'Đó là fading phẳng. Fading chọn lọc chỉ đánh hố sâu vào một phần dải.'],
  [6, 'Máy đứng yên vẫn có thể gặp fading vì người và vật xung quanh di chuyển.', true, 'Vật di chuyển làm đổi độ dài các đường phản xạ, nên các bản sao lúc cộng lúc triệt.', 'da-duong.html'],
  [7, 'Zero forcing khuếch đại nhiễu khi định thức của ma trận kênh gần bằng 0.', true, 'Ma trận nghịch đảo có phần tử rất lớn, và nhiễu cũng bị nhân với nó.'],
  [7, 'Khi kênh tốt thì FEC không tốn thêm bit nào.', false, 'FEC luôn gửi kèm bit dư thừa dù kênh tốt hay xấu. ARQ mới chỉ tốn khi có lỗi.'],
  [8, 'CP dài hơn độ trễ của tiếng vọng muộn nhất thì ký hiệu trước không còn đè lên phần có ích của ký hiệu sau.', true, 'Phần chồng lấn rơi trọn vào CP và bị máy thu bỏ đi.', 'ofdm.html'],
  [8, 'OFDM chống đa đường bằng cách làm mỗi ký hiệu thật ngắn.', false, 'Ngược lại: chia dữ liệu cho nhiều sóng mang con chạy song song nên mỗi ký hiệu dài ra.', 'ofdm.html'],
  [9, 'Tín hiệu DSSS khó nghe lén nếu không biết mã trải.', true, 'Không có mã thì không gom lại được, tín hiệu trông giống nhiễu nền. Trải phổ vốn có nguồn gốc quân sự.'],
  [9, 'Các mã đã trực giao nên CDMA đường lên không cần điều khiển công suất.', false, 'Ở đường lên các máy không đồng bộ hoàn hảo nên mã không còn trực giao hẳn, máy ở gần vẫn nhấn chìm máy ở xa.', 'cdma.html'],
  [10, 'NAV chỉ có tác dụng với trạm giải mã được khung chứa trường Duration.', true, 'Trạm chỉ đo thấy năng lượng mà không đọc được khung thì không biết kênh còn bận bao lâu.', 'csma-ca.html'],
  [10, 'Trạm phơi gây va chạm ở máy thu.', false, 'Trạm phơi là phải chờ dù phát cũng không sao, nên phí kênh. Trạm ẩn mới gây va chạm.'],
  [11, 'Femtocell thường đặt trong nhà và chỉ phục vụ một nhóm thuê bao đóng.', true, 'Picocell thì dùng cho đường phố, toà nhà công cộng và mở cho mọi thuê bao.'],
  [11, 'Đặt ngưỡng chuyển giao càng thấp càng tốt vì tránh được chuyển thừa.', false, 'Ngưỡng quá thấp làm máy bám trạm cũ tới khi tín hiệu quá yếu, cuộc gọi có thể rớt.', 'chuyen-giao.html'],
  [12, 'Trạng thái Inactive của 5G giúp cảm biến thức dậy nhanh với ít bản tin.', true, 'Mạng giữ lại thông tin thiết lập nên máy không phải làm lại từ đầu, hợp với thiết bị gửi ít và thưa.'],
  [12, 'Trong lõi 5G, UPF vừa chuyển dữ liệu người dùng vừa cấp địa chỉ IP cho máy.', false, 'UPF chỉ chuyển dữ liệu. Việc cấp địa chỉ IP thuộc SMF.']
];

// [chương, câu hỏi, các ý chấm điểm, trang mô phỏng (nếu có)]. Mỗi ý 1 điểm, hoặc ghi [điểm, ý].
const TU_LUAN = [
  [1, 'Một bạn đề nghị: “WiFi cứ dùng CSMA/CD như Ethernet cho đơn giản.” Hãy phản biện đề nghị này.', [
    'CSMA/CD cần máy phát vừa phát vừa nghe để phát hiện va chạm.',
    'Trên vô tuyến, tín hiệu tự phát mạnh hơn tín hiệu từ xa khoảng 100 dB (10^10 lần) nên lấn át, máy không nghe được gì khác.',
    'Va chạm xảy ra ở máy thu, còn máy phát nghe ở chỗ của mình. Hai nơi có thể thấy hai tình trạng khác nhau (trạm ẩn).',
    'Vì vậy WiFi chuyển sang tránh va chạm (CSMA/CA) và dùng ACK để biết khung có tới hay không.']],
  [1, 'Bạn đang tải tệp qua TCP thì đi từ nhà (WiFi) ra đường (4G). Mỗi tầng vật lý, liên kết, mạng, giao vận gặp thay đổi gì? Vì sao việc tải bị ngắt?', [
    'Tầng vật lý: khoảng cách và vật cản thay đổi nên chất lượng kênh thay đổi liên tục.',
    'Tầng liên kết: phải rời AP và nối sang trạm gốc ngay giữa phiên (chuyển giao).',
    'Tầng mạng: sang mạng khác nên máy nhận địa chỉ IP mới.',
    'Tầng giao vận: phiên TCP gắn với địa chỉ IP cũ nên đứt. Muốn giữ phiên phải tách định danh của máy khỏi vị trí của nó.']],
  [1, 'Khung dài 1500 byte. Tính xác suất khung tới đúng khi BER = 10^−6 (cáp) và khi BER = 10^−4 (vô tuyến). Từ kết quả, giải thích vì sao vô tuyến cần FEC.', [
    'Đổi 1500 byte = 12 000 bit và dùng công thức P = (1 − BER)^n.',
    'Trên cáp: (1 − 10^−6)^12000 ≈ 0,988, tức gần 99% khung tới đúng.',
    'Trên vô tuyến: (1 − 10^−4)^12000 ≈ 0,30, tức khoảng 70% khung bị hỏng.',
    'Trên cáp, thỉnh thoảng gửi lại là rẻ. Trên vô tuyến, bản gửi lại cũng dễ hỏng tiếp, nên phải thêm bit dư thừa để máy thu tự sửa (FEC), phần sót mới gửi lại.']],

  [2, 'Nhà mạng có hai dải 700 MHz và 3,5 GHz. Nên dùng dải nào cho nông thôn, dải nào cho trung tâm thành phố? Giải thích.', [
    'Nông thôn dùng 700 MHz: tần số thấp suy hao ít hơn, vòng qua và xuyên vật cản tốt nên phủ xa.',
    'Phủ xa thì cần ít trạm gốc, phù hợp nơi thưa dân và giảm chi phí.',
    'Thành phố dùng 3,5 GHz: có nhiều băng thông nên đạt tốc độ và dung lượng cao cho nơi đông người.',
    'Nhược điểm tầm ngắn, dễ bị chặn của 3,5 GHz chấp nhận được vì trạm trong thành phố đặt dày; ăng-ten nhỏ còn ghép được thành mảng lớn.']],
  [2, 'Giải thích vì sao điện trường và từ trường “nuôi nhau” để lan đi được, còn dòng một chiều thì không tạo ra sóng.', [
    'Dòng điện biến thiên trong ăng-ten tạo ra từ trường biến thiên quanh dây.',
    'Từ trường biến thiên sinh ra điện trường biến thiên, điện trường biến thiên lại sinh ra từ trường, cứ thế lan ra xa với tốc độ c.',
    'Dòng một chiều chỉ tạo từ trường không đổi, không sinh ra điện trường biến thiên nên không có sóng lan đi.',
    'Điện trường, từ trường và hướng truyền vuông góc với nhau từng đôi; hướng của điện trường là phân cực.']],
  [2, 'Tính bước sóng và độ dài ăng-ten λ/4 ở 700 MHz và 3,5 GHz. Từ đó giải thích vì sao băng cao dễ lắp nhiều ăng-ten trong điện thoại.', [
    'Dùng công thức λ = c/f với c = 3 × 10^8 m/s.',
    '700 MHz: λ ≈ 42,9 cm, λ/4 ≈ 10,7 cm.',
    '3,5 GHz: λ ≈ 8,57 cm, λ/4 ≈ 2,14 cm.',
    'Ăng-ten ngắn hơn 5 lần, và khoảng cách λ/2 cần giữa hai ăng-ten cũng nhỏ đi (khoảng 4,3 cm so với 21 cm), nên thân điện thoại chứa được nhiều ăng-ten.']],

  [3, 'Máy thu nhận r(t) = I cos(2πf_c t) − Q sin(2πf_c t) và nhân nó với −sin(2πf_c t). Trình bày các bước để lấy ra Q, nêu rõ vai trò của bộ tích phân.', [
    'Khai triển tích: r(t) × (−sin) = Q sin²(2πf_c t) − I sin(2πf_c t) cos(2πf_c t).',
    'Dùng công thức hạ bậc được Q/2 − (Q/2) cos(4πf_c t) − (I/2) sin(4πf_c t): chỉ Q/2 là hằng số, hai số hạng kia dao động ở 2f_c.',
    'Tích phân (lấy trung bình) trên một ký hiệu làm hai số hạng ở 2f_c bằng 0, kể cả phần chứa I, nên chỉ còn phần tỉ lệ với Q.',
    'Hệ số 1/2 biết trước (từ sin² = (1 − cos 2θ)/2) nên nhân bù 2 là ra đúng Q.'], 'may-thu-iq.html'],
  [3, 'So sánh M-PSK và M-QAM khi tăng M. Vì sao hệ tốc độ cao chọn QAM, và phải trả giá gì?', [
    'M-PSK chỉ đổi pha nên mọi điểm nằm trên một vòng tròn; tăng M thì các điểm sít lại rất nhanh.',
    'M-QAM đổi cả biên độ và pha nên các điểm rải đều trên cả mặt phẳng, khoảng cách giảm chậm hơn.',
    'Cùng năng lượng trung bình, với M = 16 thì d_min của QAM là 0,63 còn của PSK là 0,39, nên QAM chống nhiễu tốt hơn.',
    'Cái giá: biên độ của QAM thay đổi nên cần bộ khuếch đại tuyến tính và máy thu phải ước lượng cả biên độ kênh; M càng lớn vẫn cần SNR càng cao.'], 'psk-qam.html'],
  [3, 'Kênh rộng 20 MHz, SNR = 20 dB. (a) Tính dung lượng Shannon. (b) Hệ 15 Mbaud, 64-QAM, mã 3/4 có chạy được không? Tăng M mãi có vượt được Shannon không?', [
    'Đổi SNR = 20 dB thành 10^2 = 100 lần.',
    'C = 20 × log_2(101) ≈ 133 Mbit/s.',
    'Tốc độ dữ liệu của hệ: 15 × 6 × 3/4 = 67,5 Mbit/s, nhỏ hơn 133 nên về nguyên tắc chạy được.',
    'Không vượt được: M lớn thì các điểm sít lại, đòi SNR lớn hơn; với SNR cho trước thì C là trần.']],

  [4, 'Có người nói: “Ăng-ten 10 dBi khuếch đại công suất lên 10 lần.” Câu này sai ở đâu? Nói lại cho đúng.', [
    'Ăng-ten là thiết bị thụ động, không tạo thêm công suất; tổng công suất bức xạ không vượt công suất đưa vào.',
    'Độ lợi là do dồn công suất về một hướng.',
    '10 dBi nghĩa là theo hướng mạnh nhất, công suất gấp 10 lần so với ăng-ten đẳng hướng được cấp cùng công suất.',
    'Đổi lại các hướng khác yếu đi, búp sóng (HPBW) hẹp hơn nên phải ngắm đúng hướng.']],
  [4, 'Máy phát 250 mW, cáp mất 2 dB, ăng-ten 10 dBi. Tính EIRP theo dBm và W. Nếu luật giới hạn 30 dBm thì phải làm gì?', [
    'Đổi 250 mW ≈ 24 dBm.',
    'EIRP = 24 − 2 + 10 = 32 dBm ≈ 1,6 W.',
    'So với giới hạn 30 dBm (1 W) thì vượt 2 dB.',
    'Phải giảm 2 dB: hạ công suất phát xuống khoảng 22 dBm (gần 160 mW), hoặc thay ăng-ten 8 dBi.']],
  [4, 'Đang xem video, bạn xoay ngang điện thoại thì sóng WiFi yếu hẳn. Giải thích bằng phân cực, nêu mức mất khi lệch 45° và 90°.', [
    'Phân cực là hướng của điện trường; ăng-ten thu chỉ lấy được thành phần điện trường song song với nó.',
    'Công suất thu tỉ lệ với cos² của góc lệch.',
    'Lệch 45° mất một nửa công suất (3 dB); lệch 90° về lý thuyết mất hoàn toàn.',
    'Thực tế lệch 90° vẫn thu được một ít vì phản xạ trong phòng làm xoay phân cực.']],

  [5, 'Liên kết 5 GHz dài 50 m, công suất phát 17 dBm, hai ăng-ten 3 dBi, độ nhạy −70 dBm. Tính suy hao không gian tự do, công suất thu và độ dự trữ. Thêm một bức tường mất 10 dB thì sao?', [
    'L = 20 log(5 × 10^9) + 20 log 50 − 147,56 ≈ 80,4 dB.',
    'P_r = 17 + 3 + 3 − 80,4 = −57,4 dBm.',
    'Độ dự trữ = −57,4 − (−70) = 12,6 dB.',
    'Qua tường chỉ còn 2,6 dB: vẫn thu được nhưng rất mong manh, một lần fading là mất.']],
  [5, 'Phân biệt phản xạ, nhiễu xạ và tán xạ. Mỗi hiện tượng cho một ví dụ trong thành phố và cho biết nó giúp hay hại việc thu sóng.', [
    'Phản xạ: gặp bề mặt nhẵn, lớn hơn nhiều so với λ, ví dụ tường kính, mặt đường.',
    'Nhiễu xạ: gặp cạnh của vật lớn so với λ, ví dụ mép toà nhà; sóng bẻ vòng ra sau.',
    'Tán xạ: gặp vật cỡ λ hoặc nhỏ hơn, bề mặt gồ ghề, ví dụ lá cây, cột đèn; năng lượng toả ra nhiều hướng và yếu.',
    'Tác dụng: cả ba giúp thu được khi không nhìn thấy trạm, nhưng cũng tạo ra nhiều bản sao gây đa đường, fading và ISI.']],
  [5, 'Đo được suy hao 40 dB ở 1 m và 110 dB ở 100 m. Tính số mũ suy hao n, suy hao ở 50 m, và cho biết đây có thể là môi trường nào.', [
    'Dùng mô hình L(d) = L_0 + 10n log(d/d_0) với d_0 = 1 m.',
    '110 − 40 = 10n × 2, suy ra n = 3,5.',
    'L(50) = 40 + 35 log 50 ≈ 99,5 dB.',
    'n lớn hơn 2 nhiều nên không phải không gian tự do; đây là đô thị bị che khuất hoặc trong nhà nhiều tường.']],

  [6, 'Đứng yên ở một chỗ thì mất sóng, nhích sang vài xentimét lại có sóng. Giải thích hiện tượng này.', [
    'Tín hiệu tới máy thu theo nhiều đường do phản xạ, nhiễu xạ, tán xạ, tạo thành nhiều bản sao.',
    'Mỗi bản sao đi quãng đường khác nhau nên tới với pha khác nhau; cùng pha thì cộng, ngược pha thì triệt tiêu.',
    'Dịch cỡ λ/2 là đủ đổi từ triệt tiêu sang cộng; ở 2,4 GHz λ/2 chỉ khoảng 6 cm.',
    'Đây là fading nhanh (quy mô nhỏ), khác với suy hao theo khoảng cách vốn thay đổi chậm.'], 'da-duong.html'],
  [6, 'Tín hiệu yếu do ở xa, tín hiệu chập chờn do fading và ký hiệu nhoè do ISI: tăng công suất phát có chữa được từng trường hợp không? Nếu không thì dùng cách gì?', [
    'Ở xa (suy hao): tăng công suất giúp được vì nhiễu nền không đổi nên SNR tăng; còn có thể tăng độ lợi ăng-ten hoặc đặt trạm gần hơn.',
    'Fading: tăng công suất chỉ là thêm độ dự trữ, giúp một phần; cách hiệu quả là phân tập, FEC kèm xáo trộn, thích ứng tốc độ.',
    'ISI: tăng công suất không giúp vì bản sao trễ cũng mạnh lên cùng tỉ lệ.',
    'Chữa ISI bằng ký hiệu dài hơn (OFDM), tiền tố vòng, hoặc bộ cân bằng.'], 'da-duong.html'],
  [6, 'Bản sao trễ nhất đi dài hơn đường thẳng 90 m, ký hiệu dài 1 µs. Tính độ trễ, tỉ lệ chồng lấn và băng thông kết hợp. Tín hiệu 20 MHz qua kênh này chịu fading phẳng hay chọn lọc?', [
    'Độ trễ τ = 90/(3 × 10^8) = 300 ns.',
    'Tỉ lệ chồng lấn = 300/1000 = 30% ký hiệu.',
    'Băng thông kết hợp B_c ≈ 1/τ ≈ 3,3 MHz.',
    '20 MHz lớn hơn 3,3 MHz nên fading chọn lọc tần số.'], 'da-duong.html'],

  [7, 'Dữ liệu đã có mã FEC nhưng không xáo trộn, đi qua một hố fading thì vẫn hỏng. Vì sao? Xáo trộn giúp gì và tốn gì?', [
    'Hố fading kéo dài nên lỗi đến thành cụm, nhiều bit liên tiếp cùng hỏng.',
    'Mỗi mã FEC chỉ sửa được số lỗi có hạn trong một từ mã; cả cụm rơi vào một từ mã thì vượt khả năng sửa.',
    'Xáo trộn gửi xen kẽ các từ mã để cụm lỗi rải ra nhiều từ mã, mỗi từ chỉ còn vài lỗi và FEC sửa được (xáo trộn tự nó không sửa lỗi).',
    'Cái giá là độ trễ và bộ nhớ: phải nhận đủ khối mới sắp lại được, nên thoại chỉ xáo trộn nông.']],
  [7, 'Hai ăng-ten thu có hệ số kênh h_1 = 1 + 2j và h_2 = 2 − 2j. Tính hệ số tín hiệu sau MRC, so với chỉ chọn ăng-ten tốt nhất thì lợi bao nhiêu dB? Vì sao không cộng thẳng hai tín hiệu?', [
    '|h_1|² = 1 + 4 = 5 và |h_2|² = 4 + 4 = 8.',
    'MRC cho 5 + 8 = 13; chọn lọc chỉ được 8.',
    'Lợi 10 log(13/8) ≈ 2,1 dB về SNR.',
    'Hai tín hiệu lệch pha nhau nên cộng thẳng có thể triệt tiêu; MRC xoay về cùng pha rồi mới cộng, có trọng số theo độ mạnh.']],
  [7, 'Nhiều ăng-ten có thể dùng để phân tập, tạo búp sóng, ghép kênh không gian (SU-MIMO) hoặc MU-MIMO. Chọn cách phù hợp cho từng tình huống và giải thích: (a) máy hay rơi vào hố fading; (b) máy ở rất xa trạm; (c) laptop nhiều ăng-ten ở gần AP, phòng nhiều phản xạ, muốn tải nhanh; (d) ô đông điện thoại ít ăng-ten.', [
    '(a) Phân tập: gửi cùng dữ liệu qua nhiều đường hỏng độc lập nên liên kết bền hơn.',
    '(b) Tạo búp sóng: dồn năng lượng về một hướng, tăng công suất thu nên phủ xa hơn.',
    '(c) Ghép kênh không gian: SNR cao và nhiều phản xạ nên tách được nhiều luồng khác nhau, nhanh hơn trong cùng băng thông.',
    '(d) MU-MIMO: gửi nhiều luồng tới nhiều máy cùng lúc, tăng dung lượng cả ô dù mỗi máy ít ăng-ten.']],

  [8, 'Cùng kênh rộng 20 MHz và tiếng vọng trễ 200 ns, vì sao hệ OFDM 64 sóng mang con chịu đa đường tốt hơn hệ một sóng mang?', [
    'Hệ một sóng mang có ký hiệu rất ngắn, cỡ 1/20 MHz = 50 ns, nên tiếng vọng 200 ns đè lên khoảng 4 ký hiệu sau.',
    'OFDM chia dữ liệu cho 64 sóng mang con chạy song song, ký hiệu dài gấp 64 lần, tức 3,2 µs; 200 ns chỉ còn là phần nhỏ.',
    'Tiền tố vòng 0,8 µs dài hơn 200 ns nên nuốt trọn phần chồng lấn, hết ISI.',
    'Mỗi sóng mang con chỉ rộng 312,5 kHz, nhỏ hơn băng thông kết hợp (khoảng 5 MHz) nên chịu fading phẳng, cân bằng bằng một phép chia.'], 'ofdm.html'],
  [8, 'WiFi kênh 40 MHz, khoảng cách sóng mang con 312,5 kHz, 108 sóng mang con dữ liệu, CP 0,8 µs, 64-QAM mã 5/6, một luồng. Tính tổng số sóng mang con, độ dài ký hiệu, tốc độ dữ liệu và hiệu suất thời gian.', [
    'Tổng số sóng mang con: 40 MHz/312,5 kHz = 128.',
    'T_u = 1/312,5 kHz = 3,2 µs, thêm CP được 4 µs.',
    'Tốc độ = 108 × 6 × 5/6 / 4 µs = 135 Mbit/s.',
    'Hiệu suất thời gian = 3,2/4 = 80%, mất 20% cho CP.'], 'ofdm.html'],
  [8, 'Vì sao LTE dùng OFDMA ở đường xuống nhưng lại dùng SC-FDMA ở đường lên?', [
    'OFDM có PAPR cao: nhiều sóng mang con tình cờ cùng pha làm đỉnh công suất vọt lên so với trung bình.',
    'Bộ khuếch đại phải tuyến tính tới đỉnh nên phần lớn thời gian chạy dưới xa mức tối đa, hiệu suất thấp, tốn điện.',
    'Trạm gốc có nguồn điện và bộ khuếch đại tốt nên chấp nhận được PAPR cao ở đường xuống.',
    'Điện thoại chạy pin nên đường lên dùng SC-FDMA, thêm một khối DFT trước OFDM để giảm PAPR.']],
  [8, 'Nếu mang nguyên thông số WiFi (CP 0,8 µs, khoảng cách sóng mang con 312,5 kHz) ra dùng cho tế bào bán kính vài kilômét thì hỏng ở đâu? LTE sửa thế nào?', [
    'Ở tế bào lớn, tiếng vọng đi xa hơn hàng trăm mét tới hơn 1 km nên trễ tới vài µs.',
    'Trễ lớn hơn CP 0,8 µs (chỉ chịu được 240 m) nên gây ISI và mất trực giao giữa các sóng mang con.',
    'Chỉ kéo dài CP mà giữ ký hiệu 3,2 µs thì CP chiếm phần lớn thời gian, nên phải kéo dài cả ký hiệu.',
    'LTE dùng Δf = 15 kHz, ký hiệu 66,7 µs, CP khoảng 4,7 µs (chịu 1,4 km); đổi lại nhạy hơn với lệch tần số.'], 'ofdm.html'],

  [9, 'Mã A = (1; 1; −1; −1), mã B = (1; −1; 1; −1). Bit 1 gửi đúng mã, bit 0 gửi mã đảo dấu. A gửi bit 1, B gửi bit 0 cùng lúc. Chứng tỏ hai mã trực giao, viết tín hiệu tổng và giải mã cho từng người.', [
    'Trực giao: 1 × 1 + 1 × (−1) + (−1) × 1 + (−1) × (−1) = 0.',
    'Tín hiệu tổng: (1; 1; −1; −1) + (−1; 1; −1; 1) = (0; 2; −2; 0).',
    'Nhân với mã A rồi cộng: 0 + 2 + 2 + 0 = +4, dương nên A gửi bit 1.',
    'Nhân với mã B rồi cộng: 0 − 2 − 2 + 0 = −4, âm nên B gửi bit 0.'], 'cdma.html'],
  [9, 'Lò vi sóng gây nhiễu một phần của băng 2,4 GHz. Một hệ FHSS và một hệ DSSS đối phó khác nhau thế nào?', [
    'FHSS nhảy qua nhiều kênh hẹp theo dãy giả ngẫu nhiên, mỗi lúc chỉ chiếm một kênh.',
    'Với FHSS, chỉ những bước nhảy rơi vào phần bị nhiễu mới mất; phần còn lại đi bình thường, bù bằng FEC hoặc gửi lại.',
    'DSSS thay mỗi bit bằng một chuỗi chip nên chiếm toàn dải rộng mọi lúc.',
    'Với DSSS, khi giải trải thì tín hiệu gom lại còn nhiễu băng hẹp bị trải loãng, nên phần nhiễu còn lại trong băng dữ liệu rất nhỏ.']],
  [9, 'Trong ô CDMA, máy A cách trạm 100 m, máy B cách 1 km, cùng phát 200 mW, số mũ suy hao n = 4. Tín hiệu của A tới trạm mạnh hơn B bao nhiêu dB? Hậu quả là gì và xử lý ra sao?', [
    'Chênh lệch = 10n log(1000/100) = 40 dB, tức A mạnh hơn 10 000 lần.',
    'Mọi máy phát cùng dải tần, cùng lúc, mã thực tế không trực giao hoàn hảo ở đường lên, nên A nhấn chìm B (bài toán gần–xa).',
    'Xử lý bằng điều khiển công suất: máy gần phát nhỏ, máy xa phát lớn để tới trạm gốc bằng nhau; ở đây A phải giảm 40 dB so với B.',
    'Phải điều chỉnh nhanh và liên tục vì kênh thay đổi nhanh do fading và di chuyển.'], 'cdma.html'],

  [10, 'Mô tả trình tự thời gian khi một trạm gửi khung DATA có bật RTS/CTS: khoảng chờ trước mỗi khung là gì, các trạm khác biết phải im lặng nhờ đâu?', [
    'Kênh rảnh liên tục đủ DIFS, rồi trạm đếm lùi ngẫu nhiên (backoff) về 0 mới gửi RTS.',
    'Sau đó CTS, DATA, ACK nối tiếp nhau, mỗi khung cách khung trước một SIFS.',
    'SIFS ngắn hơn DIFS nên không trạm nào chen được vào giữa chuỗi trao đổi.',
    'RTS và CTS mang trường Duration; trạm khác đọc được thì nạp NAV và im lặng. Trạm ẩn không nghe RTS nhưng nghe được CTS.'], 'csma-ca.html'],
  [10, 'Mạng 802.11a có SIFS = 16 µs, khe = 9 µs. Kênh vừa rảnh, A rút số 5, B rút số 8. A phát lúc nào? Khi đó bộ đếm của B còn bao nhiêu và B đếm tiếp khi nào?', [
    'DIFS = 16 + 2 × 9 = 34 µs.',
    'A phát sau 34 + 5 × 9 = 79 µs kể từ lúc kênh rảnh.',
    'B đã đếm 5 khe nên còn 8 − 5 = 3 và đóng băng.',
    'Khi A trao đổi xong (gồm cả ACK) và kênh rảnh thêm một DIFS, B đếm tiếp từ 3, không rút số mới.'], 'csma-ca.html'],
  [10, 'Mạng có 20 trạm, mỗi trạm gửi 2 khung/s (tính cả gửi lại), mỗi khung phát mất 10 ms. Tính thông lượng của ALOHA thuần và Slotted ALOHA. Vì sao Slotted tốt hơn, và nó đòi hỏi thêm gì?', [
    'Tải đưa vào G = 20 × 2 × 0,01 = 0,4.',
    'ALOHA thuần: S = 0,4 × e^−0,8 ≈ 0,18. Slotted: S = 0,4 × e^−0,4 ≈ 0,27.',
    'Slotted chỉ cho phát ở đầu khe nên khoảng nguy hiểm giảm từ 2T xuống T, ít va chạm hơn.',
    'Đổi lại phải đồng bộ thời gian giữa các trạm và khung phải vừa một khe.']],
  [10, 'Khách trong quán cà phê than WiFi ghi 54 Mbit/s nhưng tải chỉ được chừng 20 Mbit/s hoặc thấp hơn. Nêu bốn nguyên nhân ở tầng vật lý và tầng liên kết.', [
    'Thời gian phụ của mỗi khung: DIFS, backoff, SIFS và ACK đều không chở dữ liệu.',
    'Phần đầu PLCP và các khung điều khiển gửi ở tốc độ thấp nên chiếm nhiều thời gian, nhất là khi khung ngắn.',
    'Mọi máy chia nhau một kênh; càng đông càng va chạm, mỗi lần va chạm phải gửi lại và cửa sổ tranh chấp nhân đôi.',
    'Kênh xấu hoặc ở xa thì thích ứng tốc độ hạ xuống mức điều chế thấp hơn 54 Mbit/s.'], 'csma-ca.html'],
  [10, 'Công ty 200 người đang dùng WPA2-PSK. Một nhân viên nghỉ việc thì nảy sinh vấn đề gì? WPA2-Enterprise giải quyết thế nào? Thay bằng lọc địa chỉ MAC có được không?', [
    'PSK là một khoá chung cho mọi người, nên người nghỉ việc vẫn vào mạng được; muốn chặn phải đổi khoá trên toàn bộ thiết bị của 200 người.',
    'Với PSK cũng không biết ai đang dùng mạng, chỉ biết người đó có khoá.',
    'Enterprise cho mỗi người một danh tính, xác thực qua EAP và máy chủ RADIUS; chỉ cần khoá tài khoản của người nghỉ việc và ghi nhận được từng người.',
    'Lọc MAC không thay được: địa chỉ MAC đi công khai trong khung nên dễ bị nghe và giả mạo, và nó định danh thiết bị chứ không định danh người.']],

  [11, 'Hệ thống có 420 kênh, bán kính ô 2 km. So sánh N = 4 và N = 7 về số kênh mỗi ô, khoảng cách ô đồng kênh, nhiễu và dung lượng.', [
    'Số kênh mỗi ô: N = 4 được 105, N = 7 được 60.',
    'D = R√(3N): N = 4 được 2√12 ≈ 6,9 km; N = 7 được 2√21 ≈ 9,2 km.',
    'N = 7 có ô đồng kênh ở xa hơn nên nhiễu đồng kênh ít hơn, C/I cao hơn.',
    'N = 4 cho dung lượng mỗi ô cao hơn; nên chọn N nhỏ nhất mà vẫn đạt C/I yêu cầu.'], 'tai-su-dung.html'],
  [11, 'Một ô có 10 kênh, nhận 150 cuộc gọi mỗi giờ, mỗi cuộc trung bình 2 phút. Bảng Erlang B: 10 kênh chịu 5,08 Erlang ở mức nghẽn 2% và 4,46 Erlang ở mức 1%. Ô này đạt mức nào? Nghẽn 2% nghĩa là gì, và làm gì nếu cần đạt 1%?', [
    'Đổi 150 cuộc/giờ = 2,5 cuộc/phút, A = 2,5 × 2 = 5 Erlang.',
    '5 < 5,08 nên đạt mức 2%; 5 > 4,46 nên không đạt mức 1%.',
    'Nghẽn 2% nghĩa là khoảng 2 trong 100 cuộc gọi mới bị từ chối vì hết kênh.',
    'Muốn đạt 1% phải thêm kênh, hoặc giảm tải mỗi ô bằng cách chia ô, phân sector, thêm ô nhỏ.']],
  [11, 'Một người đứng ở biên hai ô, máy chuyển qua lại giữa hai trạm nhiều lần trong một phút. Hiện tượng này là gì, do đâu, khắc phục thế nào, và cách khắc phục có mặt trái gì?', [
    'Đây là hiện tượng ping-pong trong chuyển giao.',
    'Do ở biên ô hai tín hiệu mạnh gần bằng nhau và dao động vì fading, nên quy tắc “mạnh hơn là chuyển” đổi ý liên tục.',
    'Khắc phục bằng biên trễ H: chỉ chuyển khi trạm mới mạnh hơn trạm cũ ít nhất H; có thể kết hợp ngưỡng, chỉ chuyển khi trạm cũ đã yếu.',
    'Mặt trái: H quá lớn hoặc ngưỡng quá thấp làm chuyển giao muộn, chất lượng xuống và cuộc gọi có thể rớt.'], 'chuyen-giao.html'],
  [11, 'Điều khiển công suất vòng hở dựa vào giả định nào? Khi giả định đó sai thì vòng kín sửa thế nào? Vì sao thực tế dùng cả hai?', [
    'Vòng hở: máy tự đo pilot của trạm gốc, pilot mạnh thì phát nhỏ, pilot yếu thì phát lớn.',
    'Nó giả định đường lên và đường xuống suy hao như nhau; giả định này sai khi hai chiều dùng hai tần số khác nhau, fading mỗi chiều một khác.',
    'Vòng kín: trạm gốc đo tín hiệu thật nhận được rồi ra lệnh cho máy tăng hoặc giảm, nên chính xác hơn nhưng cần phản hồi, chậm hơn.',
    'Dùng cả hai: vòng hở đặt mức ban đầu thật nhanh, vòng kín tinh chỉnh tiếp.']],

  [12, 'Một máy GSM của thuê bao ở Hà Nội vừa bay vào Đà Nẵng và bật lên. Mạng cập nhật những gì? Khi có người từ mạng cố định gọi tới thì cuộc gọi tìm đến máy thế nào?', [
    'Máy thấy vùng định vị (LA) mới nên báo cập nhật vị trí tới MSC ở Đà Nẵng, VLR của MSC này lưu máy và LA.',
    'HLR được sửa để ghi MSC đang phục vụ là MSC ở Đà Nẵng.',
    'Cuộc gọi tới MSC cổng, MSC cổng hỏi HLR rồi chuyển cuộc gọi tới MSC ở Đà Nẵng.',
    'MSC đó tra VLR để biết LA, nhắn gọi mọi ô trong LA, máy trả lời thì nối.']],
  [12, 'So sánh kiến trúc mạng truy nhập của UMTS và LTE. RNC làm gì, đi đâu trong LTE, và lợi ích là gì?', [
    'UMTS: Node B lo thu phát vô tuyến, RNC điều khiển nhiều Node B.',
    'RNC quản lý tài nguyên, cho phép người dùng mới, quyết định chuyển giao và kết hợp luồng khi chuyển giao mềm.',
    'LTE bỏ RNC, gộp các việc đó vào eNodeB, thành kiến trúc phẳng; các eNodeB nói chuyện trực tiếp với nhau qua X2.',
    'Lợi ích: quyết định ngay cạnh ăng-ten nên trễ thấp, lập lịch được mỗi 1 ms; đổi lại LTE chỉ dùng chuyển giao cứng.']],
  [12, 'Kênh LTE 20 MHz có 100 khối tài nguyên, mỗi khối 12 sóng mang con, mỗi 0,5 ms có 7 ký hiệu. Tính tốc độ thô khi dùng 16-QAM với 1 lớp và 2 lớp. Vì sao tốc độ thực thấp hơn?', [
    'Mỗi khối trong 0,5 ms có 12 × 7 = 84 phần tử tài nguyên; 100 khối có 8400.',
    '1 lớp: 8400 × 4 bit / 0,5 ms = 67,2 Mbit/s.',
    '2 lớp: 134,4 Mbit/s.',
    'Thực tế thấp hơn vì một phần tài nguyên dành cho tín hiệu tham chiếu và kênh điều khiển, cộng với bit dư thừa của FEC.']],
  [12, 'Xếp ba ứng dụng sau vào lớp dịch vụ 5G và nêu mỗi lớp cần gì: cảm biến bãi đỗ xe toàn thành phố, robot nhà máy điều khiển qua mạng, phát trực tiếp lễ hội 4K. Cắt lát mạng giúp gì?', [
    'Cảm biến bãi đỗ xe: mMTC, cần kết nối rất nhiều thiết bị, mỗi thiết bị ít dữ liệu và tiết kiệm pin.',
    'Robot nhà máy: URLLC, cần trễ rất thấp và độ tin cậy rất cao.',
    'Phát trực tiếp 4K: eMBB, cần tốc độ cao.',
    'Các nhu cầu này mâu thuẫn nhau; cắt lát tạo nhiều mạng logic cách ly trên cùng phần cứng, mỗi lát chỉnh theo một loại nhu cầu.']],
  [12, 'Sóng milimét có lợi gì, khó gì? 5G làm gì để dùng được nó?', [
    'Lợi: rất nhiều băng thông (kênh tới 400 MHz) nên tốc độ cao; ăng-ten rất nhỏ.',
    'Khó: suy hao lớn, dễ bị tường, cây, cơ thể người chặn; nhiễu pha và lệch tần số lớn hơn.',
    'Dùng mảng ăng-ten lớn tạo búp sóng hẹp để bù suy hao, và dùng ô nhỏ.',
    'Tăng khoảng cách sóng mang con (120 kHz) để chịu lệch tần số; ký hiệu ngắn đi vẫn ổn vì ô nhỏ nên tiếng vọng trễ ít.']],

  // Bổ sung
  [1, 'WiFi trong lớp học yếu, có người đề nghị mua AP phát mạnh gấp 10 lần. Nêu bốn lý do cách này không ổn.', [
    'Luật giới hạn công suất bức xạ (EIRP) theo từng băng tần, không được phát tuỳ ý.',
    'Môi trường dùng chung: phát mạnh hơn thì gây nhiễu nhiều hơn cho các mạng xung quanh.',
    'Liên lạc có hai chiều: laptop, điện thoại vẫn phát yếu như cũ nên AP không nghe rõ chúng, đường lên không khá hơn.',
    'Hiệu quả thấp: thêm 10 dB với n = 3 chỉ xa hơn khoảng 2,2 lần, và không chữa được ISI vì bản sao trễ cũng mạnh lên cùng tỉ lệ.']],
  [2, 'So sánh sóng âm và sóng vô tuyến về bản chất, khả năng truyền trong chân không, tốc độ và kiểu dao động.', [
    'Bản chất: sóng âm là dao động cơ học của vật chất; sóng vô tuyến là điện trường và từ trường dao động.',
    'Trong chân không: sóng âm không truyền được, sóng vô tuyến truyền được.',
    'Tốc độ: sóng âm khoảng 340 m/s trong không khí, sóng vô tuyến 3 × 10^8 m/s.',
    'Kiểu dao động: sóng âm trong không khí là sóng dọc, không phân cực; sóng vô tuyến là sóng ngang, có phân cực.']],
  [3, 'Giọng nói có tần số tới 4 kHz. Nếu phát thẳng ra ăng-ten λ/4 thì ăng-ten dài bao nhiêu? Đưa lên sóng mang 900 MHz thì sao? Nêu thêm hai lợi ích khác của điều chế.', [
    'Ở 4 kHz: λ = 75 km, ăng-ten λ/4 dài khoảng 19 km, không làm được.',
    'Ở 900 MHz: λ ≈ 33 cm, ăng-ten λ/4 chỉ khoảng 8,3 cm.',
    'Chia sẻ phổ: mỗi người dùng một sóng mang khác nhau nên không chồng lên nhau.',
    'Chọn được đặc tính lan truyền hợp nhu cầu: băng thấp phủ xa, băng cao nhiều băng thông.']],
  [3, 'Cần truyền 100 Mbit/s dữ liệu với mã 5/6, tốc độ ký hiệu 20 Mbaud trên kênh 20 MHz. Phải dùng QAM bậc mấy? Theo Shannon, SNR tối thiểu là bao nhiêu dB? Thực tế có chạy được ở đúng mức đó không?', [
    'Tốc độ thô = 100/(5/6) = 120 Mbit/s.',
    '120/20 = 6 bit mỗi ký hiệu, tức 64-QAM.',
    'Shannon: 100 = 20 log_2(1 + SNR) nên SNR = 2^5 − 1 = 31, tức khoảng 14,9 dB.',
    'Không: Shannon là giới hạn lý tưởng, 64-QAM mã 5/6 thực tế cần SNR cao hơn vài dB trở lên.'], 'psk-qam.html'],
  [4, 'Ăng-ten 8 dBi đặt ngoài trời, nối với AP 100 mW trong nhà qua 10 m cáp mất 0,4 dB/m. Tính EIRP. Nếu đặt AP ngay cạnh ăng-ten (coi như không mất cáp) thì EIRP là bao nhiêu? Rút ra điều gì?', [
    'Đổi 100 mW = 20 dBm, cáp mất 10 × 0,4 = 4 dB.',
    'Có cáp: EIRP = 20 − 4 + 8 = 24 dBm ≈ 250 mW.',
    'Không cáp: EIRP = 20 + 8 = 28 dBm ≈ 630 mW.',
    'Chênh 4 dB, tức 2,5 lần công suất, chỉ vì cáp; nên đặt máy phát gần ăng-ten hoặc dùng cáp tốt, ngắn.']],
  [5, 'Công thức suy hao không gian tự do tăng theo f². Vì sao 5G vẫn dùng được sóng milimét?', [
    'Trong chân không, sóng loãng ra theo 1/d² như nhau ở mọi tần số, tần số cao không tự mất năng lượng nhanh hơn.',
    'Thừa số f² xuất hiện vì giả định ăng-ten thu có độ lợi cố định, khi đó diện tích hứng sóng Gλ²/4π nhỏ đi.',
    'Nếu giữ nguyên diện tích ăng-ten thì độ lợi tăng theo f² và bù lại được.',
    'Vì λ rất ngắn nên ghép được hàng chục đến hàng trăm ăng-ten thành mảng, tạo búp sóng hẹp để bù suy hao.']],
  [5, 'Kho hàng có suy hao 40 dB ở 1 m và n = 3. Máy phát 20 dBm, hai ăng-ten 2 dBi, độ nhạy −70 dBm. Tính tầm phủ khi yêu cầu dự trữ 10 dB và khi không chừa dự trữ. Nhận xét.', [
    'Suy hao tối đa khi chừa 10 dB: 20 + 2 + 2 + 70 − 10 = 84 dB.',
    'd = 10^(44/30) = 10^1,467 ≈ 29 m.',
    'Không chừa dự trữ: suy hao tối đa 94 dB, d = 10^1,8 ≈ 63 m.',
    'Dự trữ 10 dB làm tầm phủ còn chưa tới một nửa, nhưng nhờ đó liên kết không đứt khi có fading hay xe nâng đi qua.']],
  [6, 'So sánh kênh Rayleigh và kênh Rician. Hệ số K nói lên điều gì? Kênh nào cần độ dự trữ lớn hơn?', [
    'Rayleigh: không có đường nào trội, chỉ gồm các đường tán xạ; thường gặp ở phố đông không nhìn thấy trạm.',
    'Rician: có thêm một đường trực tiếp mạnh; thường gặp trong phòng, vùng thoáng.',
    'K = công suất đường trội chia cho công suất các đường tán xạ; K = 0 là Rayleigh, K rất lớn thì gần như không có fading.',
    'Rayleigh dao động sâu hơn nên cần độ dự trữ lớn hơn.']],
  [6, 'Sóng 2 GHz. Tính độ dịch Doppler lớn nhất khi đi ô tô 108 km/h và khi đi bộ 3,6 km/h. Kết quả cho biết điều gì về việc đo kênh?', [
    'Đổi đơn vị: 108 km/h = 30 m/s, 3,6 km/h = 1 m/s; λ = 0,15 m.',
    'Ô tô: f_d = 30/0,15 = 200 Hz.',
    'Đi bộ: f_d = 1/0,15 ≈ 6,7 Hz.',
    'Kênh của người đi ô tô thay đổi nhanh gấp 30 lần, nên phải đo kênh và điều chỉnh thường xuyên hơn nhiều.']],
  [7, 'Hệ MIMO 2 × 2 có y_1 = x_1 + x_2 và y_2 = x_1 − x_2. Thu được y_1 = 0, y_2 = 2 (bỏ qua nhiễu). Tìm x_1, x_2. Nếu kênh là y_1 = x_1 + x_2, y_2 = x_1 + 1,01x_2 thì có vấn đề gì?', [
    'Ma trận kênh có hai hàng (1; 1) và (1; −1), định thức bằng −2 khác 0 nên tách được hai luồng.',
    'x_1 = (y_1 + y_2)/2 = 1 và x_2 = (y_1 − y_2)/2 = −1.',
    'Kênh thứ hai có định thức chỉ 0,01, hai phương trình gần như trùng nhau vì hai đường truyền quá giống nhau.',
    'Nghịch đảo có phần tử cỡ 100 nên nhiễu bị khuếch đại rất mạnh (nhược điểm của zero forcing); MIMO cần đa đường phong phú.']],
  [8, 'Fading chọn lọc làm vài sóng mang con gần như mất hẳn. OFDM bảo vệ dữ liệu bằng những cách nào?', [
    'Nếu đặt cả một từ mã lên một sóng mang con thì sóng đó hỏng là mất trọn từ mã.',
    'OFDM mã hoá FEC rồi rải các bit của mỗi từ mã qua nhiều sóng mang con cách xa nhau (xáo trộn theo tần số).',
    'Mỗi từ mã chỉ mất vài bit nên FEC sửa được; đây là phân tập tần số.',
    'Nếu biết trạng thái kênh, máy phát dùng điều chế thấp hơn hoặc bỏ qua các sóng mang con yếu.'], 'ofdm.html'],
  [8, 'Một ký hiệu OFDM dài 4 µs có 20 sóng mang con dùng 64-QAM, 20 dùng 16-QAM và 8 dùng QPSK, mã FEC 3/4. Tính số bit thô mỗi ký hiệu và tốc độ dữ liệu. Vì sao không cho cả 48 sóng mang con dùng 64-QAM?', [
    'Số bit thô = 20 × 6 + 20 × 4 + 8 × 2 = 216 bit.',
    'Sau mã 3/4 còn 216 × 3/4 = 162 bit dữ liệu.',
    'Tốc độ = 162 bit / 4 µs = 40,5 Mbit/s.',
    'Mỗi sóng mang con có SNR khác nhau do fading chọn lọc; sóng yếu mà dùng 64-QAM thì lỗi nhiều, nên phải chia bit theo chất lượng từng sóng.'], 'ofdm.html'],
  [9, 'Ba máy dùng mã A = (1; 1; 1; 1), B = (1; −1; 1; −1), C = (1; 1; −1; −1). Bit 1 gửi đúng mã, bit 0 gửi mã đảo. Trạm gốc thu được (−1; 1; 1; 3). Mỗi máy đã gửi bit gì? Vì sao tách được?', [
    'Máy A: −1 + 1 + 1 + 3 = +4, là bit 1.',
    'Máy B: −1 − 1 + 1 − 3 = −4, là bit 0.',
    'Máy C: −1 + 1 − 1 − 3 = −4, là bit 0.',
    'Tách được vì ba mã trực giao từng đôi: nhân với mã của một máy rồi cộng thì phần của hai máy kia bằng 0.'], 'cdma.html'],
  [9, 'So sánh dung lượng cứng của TDMA/FDMA với dung lượng mềm của CDMA. Điều gì xảy ra khi có thêm một người gọi vào lúc đông?', [
    'TDMA/FDMA có số khe hoặc số tần số cố định.',
    'Khi hết khe, người gọi tiếp theo bị từ chối, còn người đang gọi không bị ảnh hưởng.',
    'CDMA không có số khe cố định; mỗi người thêm vào làm nền nhiễu tăng một chút.',
    'Vì vậy chất lượng của mọi người giảm dần, vùng phủ co lại khi quá đông.']],
  [10, 'Trình bày cách WiFi giúp điện thoại tiết kiệm pin: beacon, TIM, PS-Poll, DTIM. Cái giá là gì?', [
    'Điện thoại tắt thu phần lớn thời gian, AP giữ hộ khung và phát beacon đều đặn (thường mỗi 100 ms).',
    'Beacon chứa TIM, danh sách trạm đang có khung chờ; điện thoại thức dậy nghe, thấy tên mình thì gửi PS-Poll để lấy khung, không thì ngủ tiếp.',
    'Khung quảng bá được gửi sau beacon DTIM, lúc mọi trạm đều phải thức.',
    'Cái giá là độ trễ: khung phải đợi tới lần thức dậy kế tiếp.']],
  [10, 'Một laptop vừa mở ở thư viện cần qua những bước nào để vào được Internet bằng WiFi? Quét chủ động khác quét thụ động thế nào?', [
    'Quét tìm mạng, rồi liên kết với một AP (tầng 2).',
    'Quét thụ động đợi beacon, ít nhất 100 ms mỗi kênh; quét chủ động gửi probe và chờ trả lời, chỉ 10 đến 20 ms mỗi kênh nhưng tốn thêm thời gian chiếm kênh.',
    'Lấy địa chỉ IP, tiền tố mạng con và router cổng qua DHCP (tầng 3).',
    'Xác thực để được dùng dịch vụ, tuỳ mạng dùng khoá chung hay tài khoản riêng.']],
  [11, 'Hệ thống yêu cầu C/I ≥ 15 dB, n = 4, tính 6 ô nhiễu, có 350 kênh. Tìm cỡ cụm N nhỏ nhất dùng được và số kênh mỗi ô. Vì sao không chọn N = 5?', [
    '15 dB = 31,6 lần, điều kiện là (3N)²/6 ≥ 31,6.',
    'N ≥ (1/3)√(6 × 31,6) ≈ 4,6.',
    'N = 5 không hợp lệ vì không có số nguyên i, j để i² + ij + j² = 5; giá trị hợp lệ kế tiếp là 7.',
    'Chọn N = 7: C/I ≈ 18,7 dB, đạt yêu cầu; mỗi ô có 350/7 = 50 kênh.'], 'tai-su-dung.html'],
  [11, 'Kể các bước chính của một cuộc gọi giữa hai máy di động. Bước nào chạy trên kênh điều khiển, bước nào trên kênh lưu lượng?', [
    'Khởi tạo và gọi đi: máy đã chọn trạm mạnh nhất và đăng ký; máy gọi gửi số bị gọi qua trạm gốc tới tổng đài (MTSO).',
    'Nhắn gọi và chấp nhận: MTSO phát bản tin tìm máy bị gọi ở một số ô, máy trả lời, MTSO cấp kênh lưu lượng cho mỗi bên.',
    'Đàm thoại qua hai trạm gốc và MTSO, chuyển giao khi máy sang ô khác.',
    'Các bước thiết lập chạy trên kênh điều khiển; từ lúc đàm thoại chạy trên kênh lưu lượng.']],
  [12, 'Ba máy A, B, C lúc này có thể đạt 30, 10 và 5 Mbit/s; tốc độ trung bình gần đây của chúng là 20, 4 và 5 Mbit/s. Bộ lập lịch thông lượng cực đại chọn máy nào? Công bằng tỉ lệ chọn máy nào? Nhận xét.', [
    'Thông lượng cực đại chọn A vì 30 Mbit/s là lớn nhất.',
    'Công bằng tỉ lệ tính tỉ số hiện tại/trung bình: A 1,5; B 2,5; C 1.',
    'Vì vậy công bằng tỉ lệ chọn B, máy đang tốt nhất so với chính nó.',
    'Thông lượng cực đại cho tổng tốc độ cao nhưng B và C có thể bị bỏ đói; vòng tròn thì chia đều nhưng không tận dụng lúc kênh tốt; công bằng tỉ lệ nằm giữa.']],
  [12, 'WiFi và GSM trả lời câu hỏi “ai được phát” khác nhau thế nào? Cách nào hợp với thoại hơn, vì sao?', [
    'WiFi tranh chấp: mỗi trạm tự nghe kênh và tự quyết định, phải tranh cho từng khung.',
    'Vì vậy có va chạm và độ trễ thay đổi, càng đông càng khó đoán.',
    'GSM lập lịch: trạm gốc cấp cho mỗi cuộc gọi một khe TDMA cố định, chỉ yêu cầu ban đầu mới phải tranh chấp.',
    'Thoại cần trễ nhỏ và đều nên hợp với lập lịch; đổi lại khe bị bỏ phí khi không ai nói.']]
];

// Đề thi thử: mỗi đề 5 câu, mỗi câu hai ý A và B, tổng 2 điểm, cả đề 10 điểm
const DE_THI = [
  [
    ['A. Ethernet, TCP và IP mỗi giao thức dựa vào giả định nào của mạng có dây?\nB. Trên vô tuyến, giả định của TCP sai thế nào? Tầng liên kết làm gì để TCP đỡ bị ảnh hưởng?', [
      [0.5, 'A. Ethernet giả định máy phát vừa phát vừa nghe được va chạm, vì trên cáp tín hiệu suy hao ít.'],
      [0.5, 'A. TCP giả định mất gói nghĩa là tắc nghẽn, vì cáp rất ít lỗi bit.'],
      [0.25, 'A. IP giả định địa chỉ gắn với vị trí, máy đứng yên một chỗ.'],
      [0.5, 'B. Trên vô tuyến gói còn mất vì nhiễu và fading, TCP vẫn coi là tắc nghẽn nên giảm tốc oan, thông lượng thấp dù đường truyền còn rảnh.'],
      [0.25, 'B. Tầng liên kết dùng FEC và ACK, gửi lại ngay tại chặng vô tuyến để che bớt lỗi khỏi TCP.']]],
    ['A. Máy phát I/Q tạo ra ký hiệu có biên độ và pha mong muốn thế nào?\nB. Vì sao 16-QAM chống nhiễu tốt hơn 16-PSK? Vì sao không thể tăng M mãi để tăng tốc độ?', [
      [0.5, 'A. Phát s(t) = I cos(2πf_c t) − Q sin(2πf_c t): hai sóng tham chiếu cố định, chỉ hai mức I và Q thay đổi theo ký hiệu.'],
      [0.5, 'A. Tổng hai nhánh tự có biên độ A = √(I² + Q²) và pha θ với cos θ = I/A, sin θ = Q/A; không cần mạch xoay pha.'],
      [0.5, 'B. 16-QAM rải điểm trên cả mặt phẳng (đổi cả biên độ và pha) nên d_min = 0,63; 16-PSK dồn trên một vòng tròn, d_min chỉ 0,39 ở cùng năng lượng trung bình.'],
      [0.5, 'B. M lớn thì các điểm sít lại nên cần SNR cao hơn; với băng thông và SNR cho trước, Shannon C = B log_2(1 + SNR) là trần.']], 'psk-qam.html'],
    ['A. ISI là gì? Vì sao tăng công suất phát không chữa được ISI?\nB. OFDM và tiền tố vòng chống ISI thế nào? Vì sao chép phần cuối ký hiệu mà không để khoảng lặng?', [
      [0.5, 'A. ISI là nhiễu giữa các ký hiệu: đa đường tạo bản sao trễ của ký hiệu trước đè lên ký hiệu sau.'],
      [0.5, 'A. Tăng công suất thì bản sao trễ cũng mạnh lên đúng tỉ lệ, tỉ số giữa hai bên không đổi.'],
      [0.25, 'B. OFDM chia dữ liệu cho nhiều sóng mang con song song nên ký hiệu dài ra, độ trễ chỉ còn là phần nhỏ.'],
      [0.25, 'B. CP dài hơn độ trễ lớn nhất thì phần chồng lấn rơi hết vào CP và bị bỏ đi.'],
      [0.5, 'B. Khoảng lặng cũng chặn ISI nhưng làm bản sao trễ khuyết một đoạn trong cửa sổ FFT, mất trực giao; chép phần cuối thì bản sao vẫn trọn chu kỳ.']], 'ofdm.html'],
    ['A. Trình bày các bước của CSMA/CA từ lúc trạm có khung tới lúc nhận được ACK.\nB. Trạm ẩn là gì? RTS/CTS xử lý thế nào và vì sao thực tế ít bật?', [
      [0.5, 'A. Nghe kênh; kênh rảnh đủ DIFS thì đếm lùi một số khe ngẫu nhiên, kênh bận thì đóng băng bộ đếm.'],
      [0.5, 'A. Đếm về 0 thì phát; máy thu chờ SIFS rồi gửi ACK. Không có ACK thì coi như hỏng, cửa sổ tranh chấp nhân đôi và thử lại.'],
      [0.25, 'B. Trạm ẩn: hai trạm không nghe thấy nhau nhưng cùng gửi tới một máy thu, gây va chạm tại máy thu.'],
      [0.5, 'B. A gửi RTS, B đáp CTS; trạm ẩn không nghe A nhưng nghe CTS, đọc Duration, nạp NAV và im lặng.'],
      [0.25, 'B. Ít bật vì RTS và CTS tốn thêm thời gian (lại gửi ở tốc độ thấp), chỉ đáng khi khung dài và nhiều trạm ẩn.']], 'csma-ca.html'],
    ['A. Vì sao chia vùng phủ thành tế bào làm tăng dung lượng? Chọn cỡ cụm N lớn hay nhỏ thì đánh đổi gì?\nB. So sánh chuyển giao cứng và mềm. LTE dùng loại nào, và vì sao địa chỉ IP của máy không đổi?', [
      [0.5, 'A. Mỗi kênh được dùng lại ở các ô đủ xa nhau, nên dung lượng = số kênh × số lần tái sử dụng, thay vì mỗi kênh chỉ dùng một lần.'],
      [0.5, 'A. N lớn: ô đồng kênh xa hơn, nhiễu ít hơn nhưng mỗi ô ít kênh. N nhỏ thì ngược lại.'],
      [0.5, 'B. Cứng: mỗi lúc nối một trạm, cắt rồi mới nối, có gián đoạn ngắn. Mềm: nối với hai trạm trong một khoảng, ít gián đoạn nhưng tốn tài nguyên của cả hai.'],
      [0.25, 'B. LTE dùng chuyển giao cứng.'],
      [0.25, 'B. PGW cấp địa chỉ IP và đứng yên; dữ liệu đi trong đường hầm GTP, chuyển giao chỉ dời đầu đường hầm phía trạm gốc.']], 'tai-su-dung.html']
  ],
  [
    ['A. So sánh băng tần cấp phép và không cấp phép: ai được dùng, nhiễu, cách truy nhập, ví dụ.\nB. Vì sao không có công nghệ không dây nào vừa xa, vừa nhanh, vừa tiết kiệm pin? Nêu ví dụ.', [
      [0.5, 'A. Cấp phép: một nhà mạng trả tiền và độc quyền dùng, kiểm soát được nhiễu, trạm gốc lập lịch; ví dụ 4G, 5G.'],
      [0.5, 'A. Không cấp phép: ai cũng dùng được nếu theo giới hạn công suất, không kiểm soát được nhiễu, phải tranh chấp và nghe trước khi nói; ví dụ WiFi, Bluetooth, ZigBee.'],
      [0.5, 'B. Đi xa thì công suất thu nhỏ, SNR thấp; muốn nhanh thì cần SNR cao hoặc băng thông rộng (Shannon); muốn cả hai phải tăng công suất, tức tốn pin.'],
      [0.5, 'B. Mỗi công nghệ chọn một điểm đánh đổi: WiFi nhanh nhưng gần, ZigBee tiết kiệm nhưng chậm, mạng tế bào phủ xa nhưng cần hạ tầng.']]],
    ['Liên kết 2,4 GHz dài 200 m, công suất phát 20 dBm, hai ăng-ten 5 dBi, độ nhạy −80 dBm.\nA. Tính suy hao không gian tự do, công suất thu và độ dự trữ.\nB. Nếu môi trường có n = 3,5 thì kết quả thay đổi thế nào? Vì sao thiết kế phải có độ dự trữ?', [
      [0.5, 'A. L = 20 log(2,4 × 10^9) + 20 log 200 − 147,56 ≈ 86,1 dB.'],
      [0.5, 'A. P_r = 20 + 5 + 5 − 86,1 = −56,1 dBm; độ dự trữ = −56,1 + 80 = 23,9 dB.'],
      [0.5, 'B. Với n = 3,5: L = 20 log(2,4 × 10^9) + 35 log 200 − 147,56 ≈ 120,6 dB, P_r ≈ −90,6 dBm, thấp hơn độ nhạy nên mất liên lạc.'],
      [0.5, 'B. Cần độ dự trữ vì fading, người đi qua hay cửa đóng có thể làm tín hiệu tụt 10 đến 30 dB so với mức trung bình.']]],
    ['A. Phân tập là gì? Nêu ba trục phân tập, mỗi trục một ví dụ. Vì sao hai ăng-ten nên cách nhau khoảng λ/2?\nB. So sánh FEC và ARQ. Xáo trộn đóng vai trò gì?', [
      [0.25, 'A. Phân tập là gửi hoặc nhận cùng thông tin qua nhiều đường hỏng độc lập, để khó có chuyện tất cả hỏng cùng lúc.'],
      [0.5, 'A. Ba trục: không gian (nhiều ăng-ten), tần số (rải qua nhiều sóng mang con, nhảy tần), thời gian (xáo trộn).'],
      [0.25, 'A. Cách λ/2 thì các bản sao đổi từ triệt tiêu sang cộng, nên hai ăng-ten khó cùng rơi vào hố fading.'],
      [0.5, 'B. FEC gửi sẵn bit dư thừa để máy thu tự sửa, không cần kênh ngược, trễ gần cố định nhưng luôn tốn bit. ARQ phát hiện lỗi rồi gửi lại, cần kênh ngược, thêm ít nhất một vòng khứ hồi.'],
      [0.5, 'B. Xáo trộn rải cụm lỗi ra nhiều từ mã để FEC sửa được; tự nó không sửa lỗi, và tốn thêm độ trễ.']]],
    ['A. So sánh FHSS và DSSS: cách trải, dải chiếm mỗi lúc, khi gặp nhiễu hẹp, ví dụ.\nB. Bài toán gần–xa trong CDMA là gì, giải quyết thế nào? “Dung lượng mềm” nghĩa là gì?', [
      [0.5, 'A. FHSS nhảy qua nhiều tần số theo dãy giả ngẫu nhiên, mỗi lúc chiếm một kênh hẹp, gặp nhiễu hẹp thì mất vài bước nhảy; ví dụ Bluetooth.'],
      [0.5, 'A. DSSS thay mỗi bit bằng chuỗi chip, chiếm cả dải rộng mọi lúc, nhiễu hẹp bị trải loãng khi giải trải; ví dụ 802.11 đời đầu.'],
      [0.5, 'B. Gần–xa: máy gần trạm tới mạnh hơn nhiều, nhấn chìm máy ở xa vì mọi máy cùng dải tần; giải quyết bằng điều khiển công suất để tới trạm gốc bằng nhau.'],
      [0.5, 'B. Dung lượng mềm: không có số khe cố định, thêm người thì nền nhiễu tăng và chất lượng mọi người giảm dần, khác TDMA/FDMA hết khe là từ chối.']], 'cdma.html'],
    ['A. Trong lõi EPC của LTE, nút nào thuộc mặt phẳng điều khiển, nút nào thuộc mặt phẳng người dùng? Tách ra để làm gì?\nB. Nêu ba lớp dịch vụ của 5G. Vì sao 5G cần nhiều khoảng cách sóng mang con khác nhau?', [
      [0.5, 'A. Điều khiển: MME (theo dõi máy, nhắn gọi) và HSS (dữ liệu thuê bao, xác thực). Người dùng: SGW (điểm neo khi đổi trạm) và PGW (cửa ra Internet, cấp IP).'],
      [0.5, 'A. Tách ra để mở rộng riêng: dữ liệu tăng thì thêm gateway, thuê bao tăng thì thêm MME.'],
      [0.5, 'B. eMBB cần tốc độ cao; URLLC cần trễ thấp, tin cậy cao; mMTC cần rất nhiều thiết bị, mỗi thiết bị ít dữ liệu.'],
      [0.5, 'B. Ô lớn ở băng thấp có tiếng vọng trễ nhiều nên cần khoảng cách hẹp, ký hiệu dài; băng milimét và ứng dụng trễ thấp cần khoảng cách rộng, ký hiệu và slot ngắn, chịu lệch tần số tốt hơn.']]]
  ],
  [
    ['A. So sánh dải tần thấp và dải tần cao khi làm mạng không dây.\nB. Phân biệt phản xạ, nhiễu xạ, tán xạ và cho ví dụ.', [
      [0.5, 'A. Tần số thấp: suy hao ít, vòng qua và xuyên vật cản tốt nên phủ xa; nhưng băng thông hẹp, ăng-ten lớn.'],
      [0.5, 'A. Tần số cao: nhiều băng thông nên nhanh, ăng-ten nhỏ ghép được thành mảng; nhưng tầm ngắn, dễ bị chặn.'],
      [0.25, 'B. Phản xạ: gặp bề mặt nhẵn, lớn hơn nhiều so với λ, ví dụ tường, mặt nước.'],
      [0.5, 'B. Nhiễu xạ: gặp cạnh của vật lớn, sóng bẻ vòng ra sau, ví dụ mép toà nhà, đỉnh đồi.'],
      [0.25, 'B. Tán xạ: gặp vật cỡ λ hoặc nhỏ hơn, năng lượng toả nhiều hướng, ví dụ lá cây, cột đèn.']]],
    ['A. So sánh ASK, FSK và PSK: thay đổi gì, ưu điểm, nhược điểm.\nB. Vì sao máy thu I/Q phải có bộ tích phân? Nếu sóng mang máy thu lệch pha thì sao?', [
      [0.25, 'A. ASK đổi biên độ: đơn giản nhưng nhạy với nhiễu và fading.'],
      [0.25, 'A. FSK đổi tần số: biên độ không đổi, ít lỗi hơn ASK nhưng tốn băng thông.'],
      [0.5, 'A. PSK đổi pha: bền hơn ASK, tiết kiệm băng thông nhưng cần mốc pha, M lớn thì các điểm chen nhau.'],
      [0.5, 'B. Nhân với sóng tham chiếu cho ra một hằng số tỉ lệ với I (hoặc Q) cộng các thành phần ở 2f_c; tích phân trên một ký hiệu xoá các thành phần đó.'],
      [0.5, 'B. Lệch pha làm chòm sao quay một góc, I và Q lẫn vào nhau; sửa bằng cách ước lượng góc nhờ pilot rồi quay ngược lại, hoặc dùng DPSK.']], 'may-thu-iq.html'],
    ['A. Phân loại fading theo hai câu hỏi “nhanh hay chậm” và “phẳng hay chọn lọc”.\nB. OFDM phải trả những cái giá nào? PAPR là gì và LTE xử lý ở đường lên thế nào?', [
      [0.5, 'A. Chậm: mức trung bình trôi dần theo khoảng cách và vật cản. Nhanh: mức gợn mạnh khi dịch cỡ λ/2 do các bản sao đổi từ cộng sang triệt.'],
      [0.5, 'A. Phẳng: cả dải giảm như nhau, khi tín hiệu hẹp hơn băng thông kết hợp. Chọn lọc: chỉ một phần dải bị hố, khi tín hiệu rộng hơn.'],
      [0.5, 'B. Cái giá: tốn thời gian cho CP, tốn sóng mang con cho pilot và dải bảo vệ hai biên, nhạy với lệch tần số.'],
      [0.5, 'B. PAPR là tỉ số công suất đỉnh trên công suất trung bình; PAPR cao làm bộ khuếch đại kém hiệu quả, tốn pin. LTE dùng SC-FDMA ở đường lên để giảm.']], 'ofdm.html'],
    ['A. SIFS, DIFS và NAV phối hợp thế nào để cặp DATA–ACK không bị chen ngang?\nB. Thích ứng tốc độ là gì? So sánh cách dựa trên ACK, RSSI và CSI.', [
      [0.5, 'A. Máy thu chỉ chờ SIFS rồi gửi ACK, còn trạm khác phải thấy kênh rảnh đủ DIFS (dài hơn), nên ACK luôn chiếm kênh trước.'],
      [0.5, 'A. Trường Duration trong khung DATA cho trạm khác nạp NAV và im lặng tới hết ACK, kể cả khi không đo thấy sóng.'],
      [0.25, 'B. Thích ứng tốc độ là chọn điều chế và tỉ lệ mã theo chất lượng kênh hiện tại.'],
      [0.75, 'B. ACK: đếm khung mất, không cần phần cứng thêm nhưng chậm và dễ nhầm va chạm với kênh xấu. RSSI: đo cường độ, nhanh hơn nhưng mạnh chưa chắc tốt. CSI: biết từng sóng mang con, chính xác nhất nhưng cần phần cứng nhiều nhất.']], 'csma-ca.html'],
    ['A. HLR và VLR lưu gì? Khi nào máy GSM phải cập nhật vị trí, vì sao không cập nhật mỗi khi đổi ô?\nB. Lõi 5G khác lõi 4G thế nào? Các nút MME, SGW, PGW, HSS chuyển thành chức năng nào?', [
      [0.5, 'A. HLR: một cho cả mạng, lưu mọi thuê bao, dịch vụ và MSC đang phục vụ. VLR: gắn với từng MSC, lưu tạm các máy trong vùng và vùng định vị của chúng.'],
      [0.5, 'A. Cập nhật khi sang vùng định vị mới. Báo mỗi lần đổi ô thì tốn báo hiệu và pin; không báo thì phải nhắn gọi khắp mạng; vùng định vị là điểm cân bằng.'],
      [0.5, 'B. Các hộp phần cứng trở thành chức năng phần mềm chạy trên đám mây, gọi nhau như dịch vụ, cắt lát được.'],
      [0.5, 'B. MME thành AMF và SMF; SGW và PGW thành UPF (việc cấp IP chuyển sang SMF); HSS thành UDM và AUSF.']]]
  ]
];

// Bài tập theo bối cảnh: các câu trong một bộ dùng chung tình huống và số liệu ở "mo"
const BOI_CANH = [
  {
    ten: 'Văn phòng 1: tính tốc độ và băng thông',
    mo: `Công ty thuê một tầng văn phòng có 40 nhân viên, dùng WiFi 6 ở băng 5 GHz.
• AP: công suất phát 20 dBm, ăng-ten 4 dBi. Laptop: ăng-ten 0 dBi, dùng một luồng.
• Suy hao trong phòng: L(d) = 46,4 + 30 log d (d tính bằng mét). Vách thạch cao mất thêm 5 dB, tường bê tông mất thêm 12 dB.
• Kênh rộng 80 MHz, có 980 sóng mang con dữ liệu, mỗi ký hiệu OFDM dài 12,8 + 0,8 = 13,6 µs.
• Mức điều chế theo công suất thu: từ −46 dBm dùng 1024-QAM mã 5/6; từ −58 dBm dùng 64-QAM mã 5/6; từ −67 dBm dùng 16-QAM mã 1/2; từ −73 dBm dùng QPSK mã 1/2.
• Do phải tranh chấp và chờ ACK, thông lượng thật chỉ bằng 60% tốc độ ghi.
• An ngồi cách AP 4 m, không có vật cản. Bình ở phòng họp, cách 10 m, qua một vách thạch cao. Cường ở phòng giám đốc, cách 18 m, qua một tường bê tông.
• Đường Internet của công ty: 500 Mbit/s.`,
    tn: [
      ['Tính tốc độ ghi của một luồng khi dùng 1024-QAM mã 5/6.', ['Khoảng 600 Mbit/s', 'Khoảng 721 Mbit/s', 'Khoảng 638 Mbit/s', 'Khoảng 60 Mbit/s'], '980 × 10 × 5/6 / 13,6 µs ≈ 600 Mbit/s. 721 là quên nhân tỉ lệ mã, 638 là quên cộng CP vào độ dài ký hiệu.', 'ofdm.html'],
      ['EIRP của AP là bao nhiêu?', ['24 dBm, khoảng 250 mW', '24 dBm, khoảng 2,5 W', '16 dBm, khoảng 40 mW', '80 dBm, khoảng 100 kW'], '20 dBm + 4 dBi = 24 dBm; 10^2,4 ≈ 251 mW.'],
      ['Tại một bàn làm việc, SNR đo được là 30 dB. Dung lượng Shannon của kênh 80 MHz với một luồng là bao nhiêu?', ['Khoảng 797 Mbit/s', 'Khoảng 396 Mbit/s', 'Khoảng 2400 Mbit/s', 'Khoảng 80 Mbit/s'], '30 dB = 1000 lần; 80 × log_2(1001) ≈ 797 Mbit/s. 396 là do thay thẳng số 30 vào công thức.'],
      ['Tiếng vọng từ bức tường cuối tầng đi dài hơn đường thẳng 60 m. CP 0,8 µs có đủ không?', ['Đủ, vì tiếng vọng chỉ trễ 0,2 µs', 'Không đủ, vì tiếng vọng trễ 2 µs', 'Đủ, nhưng chỉ khi tăng công suất phát', 'Không đủ, vì trong nhà không dùng được CP'], '60/(3 × 10^8) = 0,2 µs, nhỏ hơn 0,8 µs. CP này chịu được tới 240 m.', 'ofdm.html']
    ],
    tl: [
      ['Tính công suất thu của An, Bình và Cường. Mỗi người dùng được mức điều chế nào?', [
        'Công thức: P_r = 20 + 4 + 0 − L(d) − suy hao vật cản.',
        'An: L = 46,4 + 30 log 4 ≈ 64,5 dB, P_r ≈ −40,5 dBm, dùng 1024-QAM mã 5/6.',
        'Bình: L = 76,4 dB, cộng vách 5 dB, P_r ≈ −57,4 dBm, dùng 64-QAM mã 5/6.',
        'Cường: L = 46,4 + 30 log 18 ≈ 84,1 dB, cộng tường 12 dB, P_r ≈ −72,1 dBm, chỉ dùng được QPSK mã 1/2.']],
      ['Tính tốc độ ghi của An, Bình và Cường. Bình tải một tệp 1 GB (8000 Mbit) khi chỉ có một mình dùng mạng thì mất bao lâu?', [
        'Số ký hiệu điều chế mỗi giây: 980/13,6 µs ≈ 72 triệu.',
        'An: 72 × 10 × 5/6 ≈ 600 Mbit/s. Bình: 72 × 6 × 5/6 ≈ 360 Mbit/s. Cường: 72 × 2 × 1/2 ≈ 72 Mbit/s.',
        'Thông lượng thật của Bình: 360 × 60% ≈ 216 Mbit/s, thấp hơn đường Internet 500 Mbit/s nên WiFi là chỗ nghẽn.',
        'Thời gian tải: 8000/216 ≈ 37 giây.'], 'ofdm.html'],
      ['Giờ cao điểm cả 40 người họp trực tuyến, mỗi người cần 5 Mbit/s. Coi tốc độ ghi trung bình là 360 Mbit/s. Một AP có đủ không? Nên lắp mấy AP, và đường Internet có đủ không?', [
        'Nhu cầu: 40 × 5 = 200 Mbit/s.',
        'Một AP cho 360 × 60% = 216 Mbit/s, chia đều được 5,4 Mbit/s mỗi người: vừa đủ trên giấy.',
        'Tải tới hơn 90% nên không còn dự trữ; thêm vài người, hoặc có người ở xa tốc độ thấp là thiếu. Nên lắp ít nhất 2 AP trên hai kênh khác nhau, tổng khoảng 432 Mbit/s, tải mỗi AP dưới 50%.',
        'Internet 500 Mbit/s đủ, chỉ dùng khoảng 40%.']],
      ['An và Cường cùng tải 90 Mbit dữ liệu qua một AP (bỏ qua thời gian phụ), An ở 600 Mbit/s, Cường ở 72 Mbit/s. Mỗi người chiếm kênh bao lâu? Thông lượng chung là bao nhiêu? Rút ra điều gì và xử lý thế nào?', [
        'An chiếm kênh 90/600 = 0,15 s; Cường chiếm 90/72 = 1,25 s.',
        'Tổng 1,4 s cho 180 Mbit nên thông lượng chung chỉ khoảng 129 Mbit/s.',
        'Kênh dùng chung: máy ở xa, tốc độ thấp chiếm gần 90% thời gian và kéo chậm cả phòng.',
        'Xử lý: đặt thêm AP gần phòng giám đốc, dùng kênh khác, để Cường có tín hiệu mạnh và tốc độ cao hơn.']],
      ['Công ty muốn mọi chỗ ngồi thu được ít nhất −67 dBm. Tính tầm phủ của AP trong phòng mở, khi có một tường bê tông chắn, và khi phòng mở nhưng chừa thêm 10 dB dự trữ. Nên đặt AP thế nào?', [
        'Phòng mở: suy hao tối đa 24 + 67 = 91 dB, d = 10^(44,6/30) ≈ 31 m.',
        'Qua tường bê tông: còn 79 dB, d = 10^(32,6/30) ≈ 12 m.',
        'Phòng mở, chừa 10 dB: còn 81 dB, d = 10^(34,6/30) ≈ 14 m.',
        'Đặt AP trên trần, giữa khu làm việc, cách chỗ ngồi xa nhất không quá khoảng 14 m; phòng có tường bê tông nên có AP riêng.']]
    ]
  },
  {
    ten: 'Văn phòng 2: tranh chấp kênh và bảo mật',
    mo: `Một văn phòng luật có 30 người, nằm trên một tầng dài 50 m, có 3 AP cùng tên mạng và cùng mạng con.
• Ở băng 2,4 GHz, cả ba AP đều đặt kênh 6 và bật độ rộng 40 MHz.
• Ở băng 5 GHz có một máy quét tài liệu đời cũ chuẩn 802.11a, chạy ở 24 Mbit/s.
• Số liệu 802.11a: SIFS 16 µs, khe 9 µs, phần đầu PHY 20 µs, ACK 25 µs, backoff trung bình 7,5 khe, header và FCS thêm 34 byte mỗi khung.
• Phòng họp A ở đầu tầng, phòng họp B ở cuối tầng. Máy ở hai phòng này không nghe thấy nhau nhưng đều nghe được AP giữa tầng.
• Bếp có lò vi sóng. Cả nhân viên lẫn khách dùng chung một mật khẩu WiFi.`,
    tn: [
      ['Cứ tới giờ trưa, WiFi 2,4 GHz gần bếp rất chậm. Cách xử lý nào đúng nguyên nhân nhất?', ['Chuyển các máy gần bếp sang băng 5 GHz', 'Đổi mật khẩu WiFi mỗi ngày', 'Tăng cửa sổ tranh chấp của các máy', 'Bật thêm lọc địa chỉ MAC'], 'Lò vi sóng gây nhiễu ở băng 2,4 GHz. Đổi băng tần là né hẳn nguồn nhiễu.'],
      ['Một luật sư vừa gọi video vừa đi từ đầu tầng tới cuối tầng. Điều gì xảy ra?', ['Máy đổi AP, địa chỉ IP giữ nguyên, cuộc gọi vẫn tiếp tục', 'Máy đổi AP và nhận IP mới, cuộc gọi bị đứt', 'Máy giữ nguyên AP cũ cho tới khi tắt WiFi', 'Máy nối đồng thời cả ba AP để cộng tốc độ'], 'Ba AP cùng một ESS và cùng mạng con nên chỉ đổi ở tầng 2.'],
      ['Máy ở phòng A và phòng B cùng gửi dữ liệu lên AP giữa tầng, khung hay bị hỏng. Đây là hiện tượng gì?', ['Trạm ẩn', 'Trạm phơi', 'Ping-pong', 'Gần–xa'], 'Hai máy không nghe thấy nhau nên cùng phát, va chạm xảy ra tại AP.', 'csma-ca.html'],
      ['Điện thoại quét thụ động 11 kênh của băng 2,4 GHz, mỗi kênh chờ một beacon (100 ms). Mất ít nhất bao lâu?', ['1,1 giây', '110 ms', '100 ms', '11 giây'], '11 × 100 ms = 1,1 s. Quét chủ động chỉ mất khoảng 110 đến 220 ms.']
    ],
    tl: [
      ['Máy quét tài liệu gửi khung có 1500 byte dữ liệu. Tính thời gian trọn vẹn của một lần gửi (kể cả backoff trung bình) và thông lượng thật. Bao nhiêu phần trăm tốc độ ghi 24 Mbit/s bị mất?', [
        'DIFS = 16 + 2 × 9 = 34 µs; backoff trung bình = 7,5 × 9 = 67,5 µs.',
        'Khung dữ liệu: 20 + 1534 × 8 / 24 ≈ 531 µs.',
        'Tổng = 34 + 67,5 + 531 + 16 + 25 ≈ 674 µs.',
        'Thông lượng = 12 000 bit / 674 µs ≈ 17,8 Mbit/s, mất khoảng 26% so với 24 Mbit/s.'], 'csma-ca.html'],
      ['Giải thích vì sao máy ở phòng A và phòng B hay va chạm dù cả hai đều nghe kênh trước khi phát. RTS/CTS giúp thế nào? Nêu một cách khác không cần RTS/CTS.', [
        'Hai máy ở xa, không nghe thấy nhau nên đều tưởng kênh rảnh; va chạm xảy ra ở AP (trạm ẩn).',
        'Máy phòng A gửi RTS, AP trả lời CTS; máy phòng B không nghe RTS nhưng nghe CTS, nạp NAV theo Duration và im lặng.',
        'RTS/CTS tốn thêm thời gian ở tốc độ thấp, nên chỉ đáng bật khi khung dài và va chạm nhiều.',
        'Cách khác: cho mỗi phòng họp nối với AP gần nó, đặt trên các kênh khác nhau, để hai máy không còn chung một kênh.'], 'csma-ca.html'],
      ['Cấu hình băng 2,4 GHz hiện tại (ba AP cùng kênh 6, rộng 40 MHz) sai ở đâu? Đề xuất cấu hình đúng và giải thích.', [
        'Ba AP cùng kênh nên phải nghe và nhường nhau, cả ba chia chung dung lượng của một kênh.',
        'Băng 2,4 GHz chỉ rộng khoảng 84 MHz; một kênh 40 MHz chiếm gần nửa băng, không còn chỗ cho kênh 40 MHz thứ hai không chồng lấn.',
        'Nên đặt độ rộng 20 MHz và cho ba AP dùng ba kênh 1, 6, 11 không chồng lấn.',
        'Muốn kênh rộng thì chuyển sang băng 5 GHz, nơi đủ phổ để vừa rộng vừa tái sử dụng.']],
      ['Một nhân viên vừa nghỉ việc và nhiều khách vẫn nhớ mật khẩu WiFi. Đề xuất cách tổ chức bảo mật WiFi cho văn phòng luật này.', [
        'Vấn đề của PSK: một khoá chung, ai biết khoá cũng vào được, muốn chặn một người phải đổi khoá cho tất cả.',
        'Nhân viên dùng WPA2-Enterprise: mỗi người một tài khoản, xác thực qua RADIUS, khoá riêng được người nghỉ việc và biết ai đang dùng.',
        'Khách dùng một mạng riêng (SSID khác), chỉ ra Internet, tách khỏi máy chủ hồ sơ; đổi mật khẩu khách thường xuyên.',
        'Không dựa vào lọc MAC, vì địa chỉ MAC đi công khai trong khung nên dễ bị giả mạo.']]
    ]
  },
  {
    ten: 'Nhà mạng phủ sóng một thị trấn',
    mo: `Nhà mạng cần phủ sóng di động cho một thị trấn rộng 104 km².
• Ô lục giác bán kính R = 2 km, diện tích mỗi ô là 2,6R².
• Thoại GSM: có 56 sóng mang 200 kHz, mỗi sóng mang 8 khe, cỡ cụm N = 7. Mỗi ô dành 4 khe cho điều khiển.
• Mỗi thuê bao gọi trung bình 1 cuộc mỗi giờ, mỗi cuộc 90 giây. Bảng Erlang B: 60 kênh chịu được 49,6 Erlang ở mức nghẽn 2%.
• Trạm gốc phát 43 dBm, ăng-ten 15 dBi, điện thoại 0 dBi, độ nhạy −102 dBm. Suy hao 126 dB ở 1 km, số mũ n = 3,5. Vào trong nhà mất thêm 15 dB.
• Dữ liệu LTE: kênh 20 MHz có 100 khối tài nguyên, mỗi khối 12 sóng mang con, 7 ký hiệu mỗi 0,5 ms.`,
    tn: [
      ['Sóng LTE phản xạ từ một ngọn đồi, đi dài hơn đường thẳng 1,2 km. CP dài 4,7 µs có đủ không?', ['Đủ, vì tiếng vọng trễ 4 µs', 'Không đủ, vì tiếng vọng trễ 12 µs', 'Đủ, vì tiếng vọng trễ 0,4 µs', 'Không đủ, vì tiếng vọng trễ 40 µs'], '1200/(3 × 10^8) = 4 µs < 4,7 µs. Nếu dùng CP 0,8 µs của WiFi thì hỏng.', 'ofdm.html'],
      ['Giảm bán kính ô từ 2 km xuống 1 km thì số trạm cần cho thị trấn tăng mấy lần?', ['4 lần', '2 lần', '8 lần', '1,4 lần'], 'Diện tích ô tỉ lệ với R². Dung lượng cả vùng cũng tăng 4 lần vì mỗi ô vẫn có chừng ấy kênh.', 'tai-su-dung.html'],
      ['Thị trấn mở hội chợ ba ngày, một khu phố đông đột biến. Cách tăng dung lượng nào hợp nhất?', ['Đặt thêm ô nhỏ (picocell) tạm thời ở khu hội chợ', 'Tăng cỡ cụm N của toàn mạng', 'Tăng công suất phát của mọi trạm', 'Tăng bán kính ô ở khu hội chợ'], 'Ô nhỏ tăng số lần tái sử dụng đúng chỗ đông. Tăng N làm mỗi ô ít kênh hơn, tăng công suất chỉ thêm nhiễu.'],
      ['Điện lực muốn hàng vạn công tơ ở thị trấn gửi số liệu mỗi giờ qua 5G. Đó là lớp dịch vụ nào?', ['mMTC', 'eMBB', 'URLLC', 'VoLTE'], 'Rất nhiều thiết bị, mỗi thiết bị gửi rất ít, không cần nhanh.']
    ],
    tl: [
      ['Tính số ô cần để phủ thị trấn, số kênh thoại mỗi ô và khoảng cách giữa hai ô đồng kênh.', [
        'Diện tích mỗi ô = 2,6 × 2² = 10,4 km², cần 104/10,4 = 10 ô.',
        'Mỗi ô có 56/7 = 8 sóng mang.',
        '8 × 8 = 64 khe, trừ 4 khe điều khiển còn 60 kênh thoại.',
        'D = R√(3N) = 2√21 ≈ 9,2 km.'], 'tai-su-dung.html'],
      ['Mạng phục vụ được bao nhiêu thuê bao ở mức nghẽn 2%? Thị trấn có 30 000 thuê bao thì đủ không, và nên làm gì?', [
        'Mỗi thuê bao: 1 × 90/3600 = 0,025 Erlang.',
        'Mỗi ô: 49,6/0,025 ≈ 1980 thuê bao; 10 ô được khoảng 19 800.',
        '30 000 thuê bao cần 750 Erlang, vượt 496 Erlang của 10 ô, nên không đủ.',
        'Chia nhỏ ô: R = 1 km cần 40 ô, phục vụ được khoảng 79 000 thuê bao; hoặc phân sector, thêm ô nhỏ ở khu đông.']],
      ['Tính công suất thu ở biên ô (2 km) khi đứng ngoài trời và khi ở trong nhà. Độ dự trữ mỗi trường hợp là bao nhiêu? Có đáng lo không?', [
        'Suy hao ở 2 km: 126 + 35 log 2 ≈ 136,5 dB.',
        'Ngoài trời: P_r = 43 + 15 − 136,5 = −78,5 dBm, dự trữ 23,5 dB.',
        'Trong nhà: −93,5 dBm, dự trữ 8,5 dB.',
        'Trong nhà ở biên ô dễ rớt vì fading có thể làm tụt 10 đến 30 dB; cần ô nhỏ hơn hoặc femtocell trong nhà.']],
      ['Tính tốc độ thô của một ô LTE khi dùng 64-QAM với 2 lớp. Nếu 25% tài nguyên dành cho điều khiển và pilot, 50 người cùng tải thì mỗi người được khoảng bao nhiêu? Vì sao thực tế người ở biên ô được ít hơn?', [
        'Mỗi 0,5 ms có 100 × 12 × 7 = 8400 phần tử tài nguyên.',
        'Tốc độ thô = 8400 × 6 × 2 / 0,5 ms = 201,6 Mbit/s.',
        'Trừ 25% còn khoảng 151 Mbit/s, chia 50 người được khoảng 3 Mbit/s mỗi người.',
        'Người ở biên ô có SNR thấp nên phải dùng QPSK hoặc 16-QAM và mã mạnh hơn, mỗi khối chở ít bit hơn; phần được chia còn tuỳ bộ lập lịch.']],
      ['Một người đi ô tô 72 km/h trên quốc lộ qua nhiều ô LTE, dùng sóng 1,8 GHz, đang gọi VoLTE. Tính độ dịch Doppler. Khi sang ô mới, chuyển giao diễn ra thế nào và vì sao cuộc gọi không đứt?', [
        '72 km/h = 20 m/s, λ ≈ 0,167 m, f_d = 20/0,167 = 120 Hz.',
        'Máy đo tín hiệu các ô và báo cáo; chỉ chuyển khi ô mới mạnh hơn ô cũ một biên trễ, để tránh ping-pong.',
        'LTE chuyển giao cứng; nếu hai trạm có liên kết X2 thì trạm nguồn chuyển tiếp các gói chưa được xác nhận sang trạm đích, nên chỉ gián đoạn rất ngắn.',
        'Địa chỉ IP không đổi vì PGW cấp IP và đứng yên, chỉ đầu đường hầm phía trạm gốc được dời.'], 'chuyen-giao.html']
    ]
  }
];

// Gộp thành một danh sách chung. Câu tự luận có y = [{d: điểm, t: nội dung}].
const CAU = (() => {
  const list = [], dem = {};
  const them = (loai, c, q) => { const k = c + loai; dem[k] = (dem[k] || 0) + 1; list.push({ id: k + dem[k], c, loai, ...q }); };
  const y = ds => ds.map(v => Array.isArray(v) ? { d: v[0], t: v[1] } : { d: 1, t: v });
  for (const [c, q, o, e, mp] of TRAC_NGHIEM) them('tn', c, { q, o, dung: 0, e, mp });
  for (const [c, q, d, e, mp] of DUNG_SAI) them('ds', c, { q, o: ['Đúng', 'Sai'], dung: d ? 0 : 1, e, mp });
  for (const [c, q, ds, mp] of TU_LUAN) them('tl', c, { q, y: y(ds), mp });
  DE_THI.forEach((de, i) => de.forEach(([q, ds, mp]) => them('de', i + 1, { q, y: y(ds), mp })));
  BOI_CANH.forEach((b, i) => {
    for (const [q, o, e, mp] of b.tn) them('bc', i + 1, { bc: b.mo, q, o, dung: 0, e, mp });
    for (const [q, ds, mp] of b.tl) them('bc', i + 1, { bc: b.mo, q, y: y(ds), mp });
  });
  return list;
})();
