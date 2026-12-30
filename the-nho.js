// Thẻ thuật ngữ của the-nho.html, mỗi dòng: chương | mặt trước | mặt sau. Thẻ công thức lấy từ CONG_THUC trong cong-cu.js.
// Mặt trước là mã của thẻ khi lưu tiến độ: sửa mặt trước thì thẻ đó tính lại từ đầu.
const THUAT_NGU = `
1 | BER | Bit error rate, tỉ lệ lỗi bit. Cáp quang rất nhỏ, vô tuyến sóng yếu có thể cỡ 10^−3.
1 | Phổ cấp phép | Nhà mạng trả tiền để độc quyền dùng, kiểm soát được nhiễu. Ví dụ băng của 4G, 5G.
1 | Phổ miễn phép | Ai cũng dùng được nếu theo giới hạn công suất, không ai bảo đảm hết nhiễu. Ví dụ WiFi ở 2,4 và 5 GHz.
1 | Vì sao WiFi không dùng CSMA/CD? | Tín hiệu tự phát mạnh hơn tín hiệu từ xa khoảng 100 dB nên không vừa phát vừa nghe được, và va chạm xảy ra ở máy thu.
1 | Vì sao TCP chậm oan trên vô tuyến? | TCP coi mọi gói mất là do tắc nghẽn nên giảm tốc, dù gói mất vì nhiễu hoặc fading.
1 | Vì sao đổi mạng thì phiên TCP đứt? | Phiên TCP gắn với địa chỉ IP. Sang mạng khác máy nhận IP mới.
1 | Tái sử dụng tần số theo không gian | Hai nơi đủ xa nhau dùng cùng tần số, cùng lúc, vì nhiễu tới nơi kia đã rất yếu.
2 | Phân cực | Phương dao động của điện trường. Ăng-ten thu nên đặt song song với phương này.
2 | Vì sao dòng một chiều không phát sóng? | Nó chỉ tạo từ trường không đổi, không sinh ra điện trường biến thiên để lan đi.
2 | Ba thuộc tính của sóng sin mang được dữ liệu | Biên độ, tần số và pha.
2 | Pha | Vị trí của sóng trong chu kỳ, chỉ có nghĩa khi so với một sóng tham chiếu.
2 | Ba hướng vuông góc nhau trong sóng điện từ | Điện trường, từ trường và hướng truyền.
2 | Vì sao băng dưới 1 GHz quý? | Phủ xa và xuyên vật cản tốt, nhưng lượng phổ ít.
2 | Sóng vô tuyến khác sóng âm ở đâu? | Truyền được trong chân không, nhanh cỡ 3 × 10^8 m/s, là sóng ngang nên có phân cực.
3 | Ký hiệu (symbol) và baud | Ký hiệu là một trạng thái sóng mang log_2 M bit. Baud là số ký hiệu mỗi giây.
3 | ASK, FSK, PSK | Mang dữ liệu bằng biên độ, bằng tần số, bằng pha.
3 | QAM | Đổi cả biên độ và pha, các điểm rải trên lưới của mặt phẳng I/Q.
3 | DPSK | Mang tin bằng độ đổi pha so với ký hiệu ngay trước, nên không cần sóng tham chiếu tuyệt đối.
3 | I và Q | Biên độ của hai sóng cùng tần số lệch nhau 90°: cos và sin. Chọn I, Q là chọn được mọi biên độ và pha.
3 | Vì sao 16-QAM chống nhiễu tốt hơn 16-PSK? | Các điểm rải trên cả mặt phẳng nên cách xa nhau hơn: d_min 0,63 so với 0,39 ở cùng năng lượng trung bình.
3 | Bộ tích phân ở máy thu làm gì? | Lấy trung bình trên một ký hiệu để xoá thành phần ở 2f_c và phần của nhánh kia, chỉ giữ I hoặc Q.
3 | Sóng mang máy thu lệch pha thì chòm sao thế nào? | Quay một góc, I và Q lẫn vào nhau. QPSK giải sai khi lệch quá 45°.
3 | Pilot | Ký hiệu biết trước, giúp máy thu ước lượng biên độ và góc lệch pha của kênh.
3 | Nyquist và Shannon khác nhau ở đâu? | Nyquist cho kênh không nhiễu, theo số mức M. Shannon là trần khi có nhiễu, theo SNR.
4 | dBm và dBW | Mức công suất so với 1 mW và so với 1 W. 0 dBW = 30 dBm.
4 | dB và dBi | Đều là tỉ số. dB so hai công suất, dBi so độ lợi với ăng-ten đẳng hướng.
4 | EIRP | Công suất mà ăng-ten đẳng hướng phải phát để tạo cùng cường độ ở hướng mạnh nhất. Bằng công suất phát − mất cáp + độ lợi.
4 | HPBW | Độ rộng búp sóng: góc giữa hai hướng mà công suất giảm 3 dB so với hướng mạnh nhất.
4 | Độ lợi ăng-ten có phải khuếch đại không? | Không. Ăng-ten chỉ dồn công suất về một hướng, các hướng khác yếu đi, tổng không tăng.
4 | Ăng-ten đẳng hướng | Ăng-ten lý tưởng phát đều mọi hướng, chỉ dùng làm chuẩn so sánh.
4 | Ăng-ten Marconi | Ăng-ten phần tư sóng đặt trên một mặt dẫn điện, mặt này đóng vai nửa còn lại.
4 | +3 dB và +10 dB là mấy lần? | Khoảng 2 lần và 10 lần công suất.
4 | Lệch phân cực góc θ thì còn bao nhiêu? | Công suất thu tỉ lệ với cos²θ: lệch 45° mất 3 dB, lệch 60° còn 1/4.
5 | Độ nhạy máy thu | Mức công suất thu nhỏ nhất để vẫn giải đúng ở một tốc độ. Tốc độ càng cao càng cần mức lớn.
5 | Độ dự trữ (fade margin) | Công suất thu trừ độ nhạy, để dành cho lúc fading hoặc có vật che.
5 | Phản xạ | Sóng gặp bề mặt nhẵn, lớn hơn nhiều so với λ. Ví dụ tường kính, mặt nước.
5 | Nhiễu xạ | Sóng gặp cạnh của vật lớn rồi bẻ vòng ra sau. Ví dụ mép toà nhà, đỉnh đồi.
5 | Tán xạ | Sóng gặp vật cỡ λ hoặc nhỏ hơn, bề mặt gồ ghề, năng lượng toả nhiều hướng. Ví dụ lá cây.
5 | Số mũ suy hao n | Suy hao tăng 10n dB khi khoảng cách tăng 10 lần. Không gian tự do n = 2, đô thị bị che thường 3 đến 5, hành lang có thể dưới 2.
5 | Vì sao suy hao tự do tăng theo tần số? | Vì giả định độ lợi ăng-ten thu cố định, khi đó diện tích hứng sóng nhỏ đi theo λ². Không phải do không khí hấp thụ.
5 | Ba kênh không chồng nhau ở 2,4 GHz | 1, 6 và 11, mỗi kênh rộng 20 MHz.
6 | Đa đường | Sóng tới máy thu theo nhiều đường dài khác nhau, tạo nhiều bản sao lệch thời gian và lệch pha.
6 | ISI | Nhiễu liên ký hiệu: bản sao trễ của ký hiệu trước đè lên ký hiệu sau.
6 | Fading nhanh và fading chậm | Nhanh: gợn mạnh khi dịch cỡ λ/2 do các bản sao cộng hoặc triệt. Chậm: mức trung bình trôi theo khoảng cách và vật che.
6 | Fading phẳng và chọn lọc | Phẳng: cả dải giảm như nhau, tín hiệu hẹp hơn B_c. Chọn lọc: chỉ một phần dải bị hố, tín hiệu rộng hơn B_c.
6 | Băng thông kết hợp B_c | Dải tần mà kênh gần như giống nhau, xấp xỉ nghịch đảo của trải trễ.
6 | Kênh Rayleigh | Không có đường nào trội, chỉ gồm các đường tán xạ. Dao động sâu, cần dự trữ lớn.
6 | Kênh Rician và hệ số K | Có thêm một đường trội. K là công suất đường trội chia cho công suất tán xạ, K = 0 là Rayleigh.
6 | Độ dịch Doppler | Tần số thu lệch đi do di chuyển. Càng lớn thì kênh đổi càng nhanh.
6 | Tăng công suất có chữa được ISI không? | Không, vì bản sao trễ cũng mạnh lên cùng tỉ lệ. Dùng OFDM kèm CP hoặc bộ cân bằng.
7 | FEC | Gửi kèm bit dư để máy thu tự sửa lỗi, không cần kênh ngược.
7 | ARQ | Máy thu phát hiện lỗi rồi máy phát gửi lại. Cần kênh ngược và thêm ít nhất một vòng khứ hồi.
7 | Tỉ lệ mã 3/4 | Cứ 4 bit gửi đi có 3 bit dữ liệu và 1 bit dư.
7 | Xáo trộn (interleaving) | Đổi thứ tự gửi để cụm lỗi rải ra nhiều từ mã, mỗi từ mã chỉ còn vài lỗi cho FEC sửa. Đổi lại thêm trễ.
7 | Phân tập | Gửi hoặc nhận cùng thông tin qua nhiều đường hỏng độc lập: không gian, tần số, thời gian.
7 | Phân tập chọn lọc | Chỉ dùng ăng-ten đang mạnh nhất. Rẻ, nhưng bỏ phí các nhánh khác.
7 | MRC | Kết hợp tỉ số cực đại: xoay các nhánh về cùng pha, nhân trọng số theo độ mạnh rồi cộng. SNR bằng tổng SNR các nhánh.
7 | Tạo búp sóng (beamforming) | Chỉnh pha các ăng-ten để sóng cộng nhau ở một hướng, tăng công suất thu và tầm phủ.
7 | Ghép kênh không gian | Gửi nhiều luồng khác nhau cùng lúc, cùng băng thông. Cần SNR cao và nhiều phản xạ.
7 | Số luồng MIMO tối đa | Số nhỏ hơn giữa số ăng-ten phát và số ăng-ten thu.
7 | MU-MIMO | Trạm gửi các luồng tới nhiều máy cùng lúc, trên cùng tần số.
7 | Zero forcing | Nhân với nghịch đảo của ma trận kênh để tách luồng. Khuếch đại nhiễu khi định thức gần 0.
8 | OFDM | Chia dữ liệu cho nhiều sóng mang con hẹp, trực giao, chạy song song. Ký hiệu dài ra nên bền với đa đường.
8 | Trực giao giữa các sóng mang con | Khoảng cách Δf = 1/T nên đỉnh của sóng này rơi đúng vào điểm 0 của các sóng kia.
8 | Tiền tố vòng (CP) | Chép phần cuối ký hiệu lên đầu. Che hết tiếng vọng trễ ngắn hơn CP và giữ trực giao.
8 | Vì sao không dùng khoảng lặng thay CP? | Bản sao trễ sẽ khuyết một đoạn trong cửa sổ FFT, không còn trọn chu kỳ nên mất trực giao.
8 | IFFT và FFT trong OFDM | IFFT ở máy phát cộng các sóng mang con thành tín hiệu thời gian. FFT ở máy thu tách chúng ra.
8 | PAPR | Tỉ số công suất đỉnh trên trung bình. OFDM có PAPR cao nên bộ khuếch đại chạy kém hiệu quả.
8 | SC-FDMA | Thêm khối DFT trước OFDM để giảm PAPR. LTE dùng ở đường lên để tiết kiệm pin điện thoại.
8 | OFDMA | Chia các sóng mang con cho nhiều người dùng cùng lúc.
8 | OFDM nhạy với sai lệch nào? | Lệch tần số giữa máy phát và máy thu, vì làm mất trực giao.
9 | FHSS | Nhảy qua nhiều kênh hẹp theo dãy giả ngẫu nhiên, mỗi lúc chỉ chiếm một kênh. Ví dụ Bluetooth.
9 | DSSS | Thay mỗi bit bằng một chuỗi chip, chiếm cả dải rộng mọi lúc. Ví dụ 802.11 đời đầu.
9 | Chip và hệ số trải phổ SF | Chip là phần tử của mã trải. SF là số chip mỗi ký hiệu dữ liệu.
9 | Độ lợi xử lý | 10 log SF: mức tín hiệu được nâng lên so với nhiễu sau khi giải trải.
9 | Hai mã trực giao | Nhân từng chip rồi cộng lại bằng 0, nên tách được hai người phát cùng lúc.
9 | Bài toán gần–xa | Máy ở gần tới trạm quá mạnh, nhấn chìm máy ở xa. Chữa bằng điều khiển công suất nhanh.
9 | Dung lượng mềm của CDMA | Không có số khe cố định. Thêm người thì nền nhiễu tăng, chất lượng mọi người giảm dần, vùng phủ co lại.
9 | FDMA, TDMA, CDMA | Phân biệt người dùng bằng tần số, bằng khe thời gian, bằng mã.
10 | CSMA/CA | Nghe trước, kênh rảnh đủ DIFS thì đếm lùi ngẫu nhiên rồi mới phát. Biết thành công nhờ ACK.
10 | SIFS và DIFS | SIFS ngắn, dùng trước CTS, DATA trong chuỗi và ACK. DIFS = SIFS + 2 khe, dùng trước khi bắt đầu tranh kênh.
10 | NAV | Bộ đếm nạp từ trường Duration. Còn lớn hơn 0 thì trạm coi kênh là bận dù không đo thấy sóng.
10 | Trạm ẩn | Hai máy không nghe thấy nhau nhưng cùng gửi tới một máy thu, va chạm ở máy thu. Chữa bằng RTS/CTS.
10 | Trạm phơi | Máy nghe thấy người khác phát nên nhịn, dù phát cũng không hại ai. Lãng phí kênh.
10 | RTS/CTS | Hai khung ngắn giữ chỗ trước khi gửi DATA. Đáng dùng khi khung dài và nhiều trạm ẩn.
10 | Backoff nhị phân | Mỗi lần hỏng thì cửa sổ tranh chấp nhân đôi: 15, 31, 63… Thành công thì quay về nhỏ nhất.
10 | ALOHA thuần và slotted ALOHA | Đỉnh 18,4% tại G = 0,5 và 36,8% tại G = 1. Slotted chỉ cho phát ở đầu khe nên cần đồng bộ.
10 | 1-persistent, nonpersistent, p-persistent | Kênh rảnh là phát ngay; kênh bận thì hẹn ngẫu nhiên rồi nghe lại; kênh rảnh thì phát với xác suất p.
10 | BSS, ESS | BSS: một AP và các máy của nó. ESS: nhiều BSS cùng tên mạng, nối chung một mạng.
10 | BSSID | Địa chỉ MAC của AP, định danh một BSS.
10 | Địa chỉ 1, 2, 3 trong khung 802.11 | 1 là máy nhận, 2 là máy phát của chặng vô tuyến. 3 giữ đích cuối hoặc nguồn gốc ở phía bên kia AP.
10 | Beacon | Khung AP phát định kỳ, thường mỗi 100 ms, báo tên mạng và thông số.
10 | TIM và DTIM | TIM báo máy nào đang có khung chờ ở AP. Khung quảng bá được gửi sau beacon DTIM.
10 | PS-Poll | Khung máy đang tiết kiệm pin gửi để lấy khung AP giữ hộ.
10 | WPA2-PSK và WPA2-Enterprise | PSK: một khoá chung cho mọi người. Enterprise: mỗi người một tài khoản, xác thực qua RADIUS.
10 | Ba họ khung 802.11 | Dữ liệu, điều khiển (RTS, CTS, ACK, PS-Poll), quản lý (beacon, probe, liên kết).
10 | Quét chủ động và thụ động | Thụ động chờ beacon, khoảng 100 ms mỗi kênh. Chủ động gửi probe, chỉ 10 đến 20 ms mỗi kênh.
10 | Thích ứng tốc độ | Chọn điều chế và tỉ lệ mã theo chất lượng kênh, dựa vào ACK, RSSI hoặc CSI.
11 | Cỡ cụm N | Số ô chia nhau toàn bộ kênh. Phải có dạng i² + ij + j²: 1, 3, 4, 7, 9, 12…
11 | N lớn thì được gì, mất gì? | Ô đồng kênh xa hơn nên C/I cao hơn, nhưng mỗi ô ít kênh hơn.
11 | Chuyển giao cứng và mềm | Cứng: cắt trạm cũ rồi nối trạm mới. Mềm: nối cả hai trạm rồi mới bỏ trạm cũ.
11 | Ping-pong | Máy chuyển qua lại liên tục giữa hai trạm mạnh gần bằng nhau. Chữa bằng biên trễ H.
11 | Biên trễ H quá lớn thì sao? | Chuyển giao muộn, tín hiệu trạm cũ quá yếu, cuộc gọi có thể rớt.
11 | Erlang | Đơn vị lưu lượng: tốc độ cuộc gọi × thời gian giữ. Một kênh bận liên tục là 1 Erlang.
11 | Xác suất nghẽn (GoS) | Phần cuộc gọi mới bị từ chối vì hết kênh, tính theo Erlang B.
11 | LCC, LCD, LCH | Ba cách xử lý khi hết kênh: bỏ cuộc gọi (LCC, dùng Erlang B), xếp hàng chờ (LCD), gọi lại liên tục (LCH).
11 | Chia nhỏ ô | Thay ô lớn bằng nhiều ô nhỏ công suất thấp để dùng lại tần số nhiều lần hơn. Bán kính còn một nửa thì cần gấp 4 trạm.
11 | Phân sector | Thay ăng-ten đa hướng bằng ba ăng-ten 120° để giảm nhiễu đồng kênh.
11 | Vòng hở và vòng kín | Vòng hở: máy tự đo pilot rồi chỉnh, nhanh nhưng thô. Vòng kín: trạm đo rồi ra lệnh, chính xác hơn.
11 | Nhắn gọi (paging) | Mạng phát bản tin tìm máy bị gọi ở một số ô.
11 | MTSO | Tổng đài của mạng tế bào: nối cuộc gọi, cấp kênh và điều khiển chuyển giao.
11 | Femtocell | Ô rất nhỏ đặt trong nhà, nối về nhà mạng qua Internet, thường chỉ phục vụ một nhóm thuê bao.
12 | BTS, BSC, MSC | Trạm thu phát, bộ điều khiển nhiều trạm, tổng đài của GSM.
12 | HLR và VLR | HLR: một cho cả mạng, lưu mọi thuê bao và nơi đang ở. VLR: lưu tạm các máy trong vùng của một MSC.
12 | AuC và EIR | AuC giữ khoá để xác thực thuê bao. EIR giữ danh sách máy, để chặn máy mất cắp.
12 | Vùng định vị (LA) | Nhóm ô mà máy chỉ phải báo khi ra khỏi. Cân bằng giữa báo vị trí và nhắn gọi.
12 | GMSK | Điều chế biên độ không đổi, pha trơn. Dùng được khuếch đại hiệu suất cao và phổ gọn.
12 | Một sóng mang GSM | Rộng 200 kHz, chia 8 khe TDMA, tốc độ 270,833 kbit/s.
12 | Node B và RNC | Trạm gốc và bộ điều khiển trạm gốc của UMTS (3G).
12 | SGSN và GGSN | Hai nút lõi chuyển mạch gói của 2,5G và 3G: phục vụ máy trong vùng, và cổng ra Internet.
12 | eNodeB | Trạm gốc LTE, gộp cả việc của RNC nên trễ thấp.
12 | MME | Nút điều khiển của lõi 4G: theo dõi vị trí, nhắn gọi, chọn gateway. Không chở dữ liệu người dùng.
12 | HSS | Cơ sở dữ liệu thuê bao và xác thực của 4G.
12 | SGW và PGW | SGW là điểm neo khi đổi trạm. PGW cấp địa chỉ IP và nối ra Internet.
12 | X2 và S1 | X2 nối trực tiếp các eNodeB. S1 nối eNodeB về mạng lõi.
12 | Bearer | Đường ống dữ liệu có mức chất lượng riêng. VoLTE dùng bearer dành riêng QCI 1, có bảo đảm tốc độ.
12 | VoLTE | Thoại đi bằng gói IP trên LTE, không còn chuyển mạch kênh.
12 | Khối tài nguyên LTE | 12 sóng mang con × 0,5 ms, rộng 180 kHz, có 84 phần tử tài nguyên.
12 | Ba bộ lập lịch | Vòng tròn: chia đều. Thông lượng cực đại: chọn máy nhanh nhất. Công bằng tỉ lệ: chọn máy có tốc độ hiện tại/trung bình lớn nhất.
12 | eMBB, URLLC, mMTC | Tốc độ cao; trễ rất thấp và tin cậy cao; rất nhiều thiết bị ít dữ liệu.
12 | AMF, SMF, UPF | Đăng ký và di động; quản lý phiên và cấp IP; chuyển dữ liệu người dùng.
12 | UDM và AUSF | Dữ liệu thuê bao và xác thực trong lõi 5G, thay cho HSS.
12 | CU và DU | Hai phần của trạm gốc 5G. DU lo việc nhạy thời gian ở gần ăng-ten, CU gom phần xử lý chung.
12 | Cắt lát mạng | Nhiều mạng logic cách ly trên cùng phần cứng, mỗi lát chỉnh cho một loại dịch vụ.
12 | Điện toán biên | Đặt UPF và máy chủ gần người dùng để bỏ quãng cáp dài, giảm trễ khứ hồi.
12 | Trạng thái Inactive của 5G | Giữ sẵn thiết lập kết nối để máy thức dậy gửi nhanh, ít bản tin, đỡ tốn pin.
12 | Vì sao 5G có nhiều khoảng cách sóng mang con? | Ô lớn, băng thấp cần khoảng cách hẹp để chịu tiếng vọng trễ. Băng milimét và trễ thấp cần khoảng cách rộng.
`.trim().split('\n').map(d => { const [ch, truoc, sau] = d.split(' | '); return { ma: `${ch}:${truoc}`, ch: +ch, truoc, sau }; });
