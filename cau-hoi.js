// Ngân hàng câu hỏi của trang on-tap.html. Thêm câu mới: thêm một dòng vào đúng mảng.
// Cách gõ: x_c hiện thành chỉ số dưới, 10^−3 hiện thành số mũ.
const CHUONG = {
  1: 'Có dây và không dây', 2: 'Sóng vô tuyến', 3: 'Điều chế và I/Q', 4: 'Ăng-ten và dB', 5: 'Suy hao đường truyền',
  6: 'Đa đường và fading', 7: 'FEC, phân tập, MIMO', 8: 'OFDM', 9: 'Trải phổ và CDMA', 10: 'Tầng liên kết và WiFi',
  11: 'Mạng tế bào', 12: 'Từ 2G đến 5G', 13: 'Bluetooth, ZigBee, RFID'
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

  [9, 'Bluetooth nhảy tần 1600 lần mỗi giây. Mỗi lần dừng ở một tần số bao lâu?', ['625 µs', '1,6 ms', '160 µs', '6,25 ms'], '1/1600 s = 625 µs, bằng một khe thời gian của Bluetooth.'],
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

  [13, 'Slave trong piconet biết dãy nhảy tần nhờ thông tin nào?', ['Mã thiết bị của master', 'Mã thiết bị của chính nó', 'Bản tin TIM trong beacon', 'Bảng tần số do người dùng nhập'], 'Mã thiết bị 48 bit của master quyết định dãy, đồng hồ của master quyết định đang ở bước nào.'],
  [13, 'Tai nghe thoại Bluetooth dùng loại liên kết nào?', ['SCO', 'ACL', 'TDD', 'RFD'], 'SCO đặt trước khe theo chu kỳ, 64 kbit/s, không gửi lại, hợp với thoại. ACL dành cho dữ liệu.'],
  [13, 'Loại thiết bị ZigBee nào ngủ được nhiều nhất và rẻ nhất?', ['End device (ZED)', 'Coordinator (ZC)', 'Router (ZR)', 'Cả ba như nhau'], 'ZED chỉ gửi nhận dữ liệu của mình. Coordinator và router phải thức để chuyển tiếp cho máy khác.'],
  [13, 'Thẻ RFID thụ động lấy năng lượng từ đâu?', ['Sóng của đầu đọc', 'Pin gắn trong thẻ', 'Mạng WiFi gần đó', 'Tấm pin mặt trời nhỏ'], 'Không có pin nên thẻ rẻ và bền, nhưng chỉ đọc được ở gần.'],
  [13, 'Gói DM khác gói DH của Bluetooth ở điểm nào?', ['DM có FEC 2/3, chở ít dữ liệu hơn', 'DM không có FEC, chở nhiều dữ liệu hơn', 'DM dùng cho thoại, DH dùng cho dữ liệu', 'DM chiếm nhiều khe hơn DH cùng số'], 'DM bền hơn khi kênh xấu; DH nhanh hơn khi kênh tốt. Con số 1, 3, 5 phía sau là số khe.'],
  [13, 'Hệ 802.15.4 có 40 kbaud, 1 bit mỗi ký hiệu, 15 chip mỗi ký hiệu. Tốc độ chip là bao nhiêu?', ['600 kchip/s', '40 kchip/s', '2 Mchip/s', '2,7 kchip/s'], 'R_c = 40 × 15 = 600 kchip/s. 2 Mchip/s là của băng 2,4 GHz.']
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
  [13, 'Thiết bị ZigBee loại RFD làm được coordinator.', false, 'Coordinator và router phải là FFD. RFD chỉ làm end device.'],
  [13, 'Scatternet gồm nhiều piconet nối với nhau qua một thiết bị tham gia cả hai.', true, 'Thiết bị đó luân phiên giữa các piconet.'],
  [13, 'Thẻ RFID chủ động rẻ và bền hơn thẻ thụ động.', false, 'Thẻ chủ động có pin và bộ thu phát riêng nên đắt hơn, phải thay pin, đổi lại đọc được từ 30 đến 100 m.']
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

  [13, 'Bluetooth truyền chiều đi bằng gói DM5 (224 byte), chiều về bằng DM1 (17 byte), mỗi khe 625 µs. Tính tốc độ hai chiều. So với DH5/DH1 (723,2 và 57,6 kbit/s) thì được gì, mất gì?', [
    'Một lượt gồm 5 + 1 = 6 khe, dài 3,75 ms.',
    'Chiều đi: 224 × 8 / 3,75 ms ≈ 477,9 kbit/s.',
    'Chiều về: 17 × 8 / 3,75 ms ≈ 36,3 kbit/s.',
    'Mất: chậm hơn DH vì tốn bit cho FEC 2/3. Được: bền hơn, hợp khi kênh nhiễu; kênh tốt thì nên dùng DH.']],
  [13, 'Chọn công nghệ phù hợp và giải thích cho từng việc: (a) 200 cảm biến nhiệt độ chạy pin hai năm; (b) tai nghe không dây; (c) kiểm kê quần áo trong cửa hàng; (d) theo dõi container trong bãi rộng.', [
    '(a) ZigBee: tốc độ thấp nhưng pin rất lâu, một mạng chứa được hàng trăm nút, có dạng lưới để đi nhiều chặng.',
    '(b) Bluetooth: thay cáp ở cự ly gần, có liên kết SCO 64 kbit/s cho thoại.',
    '(c) RFID thụ động: thẻ rất rẻ, không cần pin, đọc ở cự ly gần.',
    '(d) RFID chủ động: thẻ có pin, đọc được từ 30 đến 100 m, đắt hơn nhưng hợp với tài sản lớn.']],
  [13, 'Vì sao một piconet chỉ có tối đa 7 slave hoạt động? Muốn nối thêm thiết bị thứ 8 thì làm thế nào? Các slave giữ đồng bộ nhảy tần với master nhờ đâu?', [
    'Địa chỉ thành viên hoạt động dài 3 bit nên có 8 giá trị; một giá trị dành cho quảng bá, còn 7.',
    'Có thể cho một slave tạm chuyển sang trạng thái park (địa chỉ 8 bit, hơn 200 máy) để nhường chỗ cho thiết bị mới.',
    'Hoặc lập thêm một piconet và nối hai piconet qua thiết bị chung, thành scatternet.',
    'Mã thiết bị 48 bit của master quyết định dãy nhảy tần, đồng hồ của master quyết định đang ở bước nào trong dãy.']]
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
  ]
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
  return list;
})();
