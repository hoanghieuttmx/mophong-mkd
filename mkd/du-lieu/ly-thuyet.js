// Lý thuyết chương 1 đến 12 cho popup "Lý thuyết" (cong-cu.js dựng giao diện).
// Mỗi chương là một chuỗi, mỗi dòng một ý:
//   "## " tiêu đề nhỏ   "- " gạch đầu dòng   "| a | b |" hàng của bảng (hàng đầu là tiêu đề cột, dòng trống ngăn hai bảng)
//   "? " câu hỏi hay gặp, các dòng "> " ngay sau là ý trả lời
//   "@ " tên một cơ chế, các dòng "> " ngay sau là các bước theo thứ tự
// **chữ đậm**; công thức đặt giữa hai dấu $, cách viết xem hàm tex() trong cong-cu.js.
const LY_THUYET = [
String.raw`
| | Có dây (cáp CAT6) | Không dây | Hệ quả |
| Môi trường | Riêng, mỗi máy một cáp | Chung, ai trong tầm cũng nghe | Phải chia sẻ, dễ bị nghe lén |
| Chất lượng | Ổn định | Đổi theo thời gian, vị trí | Tốc độ phải thích ứng |
| Lỗi bit | Rất ít (BER khoảng $10^{-10}$) | Nhiều ($10^{-6}$ đến $10^{-2}$) | Cần FEC và ACK |
| Vị trí | Cố định | Di động | Chuyển giao, đổi địa chỉ IP |
- **Cáp tốt hơn nhờ ba điều:** lõi dẫn giữ năng lượng trong cáp; vỏ chắn và dây xoắn đôi cản nhiễu ngoài; hai đầu cắm cố định.
- **Bỏ dây thì ba giao thức gặp khó:** Ethernet không nghe được va chạm; TCP tưởng mất gói do nhiễu là tắc nghẽn nên giảm tốc oan; IP gắn địa chỉ với vị trí nên di chuyển sang mạng khác là phải đổi.
- **BER điển hình:** cáp quang $10^{-12}$, CAT6 $10^{-10}$, WiFi khoẻ $10^{-6}$, WiFi yếu $10^{-3}$, 4G ở rìa vùng phủ $3×10^{-2}$.
- **Không dùng được CSMA/CD:** tín hiệu tự phát mạnh hơn tín hiệu đến khoảng 100 dB ($10^{10}$ lần) nên máy "điếc" khi đang phát. Phải tránh va chạm (CSMA/CA) và dùng ACK.
- **Không tăng công suất mãi được:** luật giới hạn, gây nhiễu cho người khác, tốn pin, và không chữa được ISI.
- **Phổ cấp phép** (4G, 5G): nhà mạng độc quyền trong vùng, ít nhiễu, bảo đảm được chất lượng. **Phổ miễn phép** (WiFi, Bluetooth): ai cũng dùng được trong giới hạn công suất, không kiểm soát được nhiễu. Khác nhau ở quyền phát, không phải ở vật lý.
- Không công nghệ nào vừa phủ xa, vừa nhanh, vừa ít tốn pin.
? Vì sao kênh không dây lỗi nhiều, biến động và khó dự đoán?
> Năng lượng toả ra không gian nên tín hiệu thu yếu, giảm nhanh theo khoảng cách và vật cản.
> Môi trường chung nên có nhiễu từ thiết bị khác.
> Đa đường: các bản sao cộng hoặc triệt nhau.
> Người và vật di chuyển nên mọi yếu tố trên đổi theo thời gian, có khi chỉ cần dịch vài cm.
? Tái sử dụng tần số theo không gian là gì, cần điều kiện gì?
> Hai nơi đủ xa nhau dùng cùng một tần số cùng lúc.
> Suy hao theo khoảng cách phải đủ lớn, và hai vùng đồng kênh phải đủ xa so với bán kính vùng phủ.
> Công suất phát và ăng-ten ở các vùng tương đương nhau.
> Tỉ số tín hiệu trên nhiễu tại máy thu vẫn trên ngưỡng giải điều chế.
`,
String.raw`
- **Sóng sinh ra thế nào:** dòng điện biến thiên tạo từ trường biến thiên, từ trường sinh điện trường biến thiên, hai trường nuôi nhau lan đi với tốc độ $c$, không cần môi trường. Dòng một chiều không phát sóng.
- **Điện trường, từ trường và hướng truyền** đôi một vuông góc. **Phân cực** là phương của điện trường.
- **Ba thuộc tính mang được dữ liệu:** biên độ, tần số, pha. Pha chỉ có nghĩa khi so với một mốc; trễ một phần tư chu kỳ là lệch 90°.
- **Khác sóng âm:** sóng vô tuyến truyền được trong chân không, là sóng ngang, có phân cực.
| | Tần số thấp | Tần số cao |
| Tầm xa, xuyên vật cản | Xa, xuyên tốt | Gần, dễ bị chắn |
| Băng thông có sẵn | Hẹp | Rộng |
| Ăng-ten | To | Nhỏ, dễ ghép thành mảng |

| Tần số | $λ$ | $λ/2$ | $λ/4$ |
| 900 MHz | 33,3 cm | 16,7 cm | 8,3 cm |
| 2,4 GHz | 12,5 cm | 6,25 cm | 3,1 cm |
| 5 GHz | 6 cm | 3 cm | 1,5 cm |
| 28 GHz | 1,07 cm | 0,54 cm | 0,27 cm |
? Vì sao dải dưới 1 GHz được coi là quý?
> Phủ xa và xuyên tường tốt nên cần ít trạm gốc.
> Nhưng cả dải không rộng quá 1 GHz và đã chia cho nhiều dịch vụ, nên phổ rất khan hiếm.
`,
String.raw`
- **Vì sao cần sóng mang:** ăng-ten ngắn lại, nhiều người chia nhau phổ, chọn được đặc tính lan truyền.
- **Symbol (ký hiệu)** là một trạng thái của sóng mang, giữ trong thời gian $T_s$. **Baud** là số symbol mỗi giây, khác bit/s.
| Kiểu | Thay đổi | Ưu điểm | Nhược điểm |
| ASK | Biên độ | Đơn giản | Nhạy với nhiễu và fading |
| FSK | Tần số | Biên độ không đổi, bền | Tốn băng thông |
| PSK | Pha | Biên độ không đổi | Cần mốc pha; $M$ lớn thì điểm chen nhau trên vòng tròn |
| QAM | Biên độ và pha | Dùng cả mặt phẳng nên các điểm cách xa nhau | Cần khuếch đại tuyến tính, công suất đỉnh cao |
- **Hai cách tăng tốc độ bit:** thêm bit mỗi symbol (cần SNR cao) hoặc rút ngắn symbol (tốn băng thông, dễ bị ISI).
- **Hai giới hạn:** Nyquist chặn tốc độ symbol theo băng thông; Shannon chặn tốc độ bit theo băng thông và SNR.
? Vì sao khi tăng $M$ thì QAM vượt M-PSK?
> Cùng năng lượng trung bình, PSK chỉ xếp điểm trên một vòng tròn nên $d_\min$ giảm cỡ $1/M$.
> QAM xếp trên cả mặt phẳng nên $d_\min$ chỉ giảm cỡ $1/\sqrt{M}$. $d_\min$ lớn thì nhiễu khó đẩy điểm thu sang ô bên cạnh.
> Với $M=16$: 0,632 so với 0,390. Với $M=4$ hai kiểu trùng nhau.
? Máy phát I/Q hoạt động thế nào? Vì sao 16-QAM dùng cùng phần cứng?
> Bit → bảng tra ra hai mức $I$, $Q$ → $I$ nhân cos, $Q$ nhân −sin → cộng lại → khuếch đại → ăng-ten. Không có khối chỉnh pha.
> 16-QAM chỉ cần mỗi nhánh có 4 mức (4 × 4 = 16 điểm), sơ đồ khối giữ nguyên.
? Máy thu tách I và Q ra sao?
> Nhân tín hiệu thu với cos (hoặc −sin) rồi tích phân trên một symbol.
> Thành phần ở tần số $2f_c$ có trung bình bằng 0 nên biến mất, còn lại $I/2$ (hoặc $Q/2$); nhân 2 để bù.
> Tách được vì cos và sin trực giao.
? Sóng mang máy thu lệch pha một góc $φ$ thì sao?
> Cả chòm sao quay góc $φ$: biên độ không đổi nhưng $I$ và $Q$ trộn vào nhau. M-PSK bắt đầu sai khi góc lệch vượt $π/M$ (QPSK là 45°).
> Khắc phục: vòng khoá pha (PLL, Costas), ký hiệu dẫn đường (pilot), hoặc điều chế vi sai (DQPSK).
`,
String.raw`
- **Ăng-ten** đổi dòng điện thành sóng và ngược lại. Giản đồ khi phát và khi thu giống nhau (thuận nghịch).
- **Giản đồ bức xạ:** công suất theo từng hướng. Đẳng hướng là ăng-ten lý tưởng dùng làm chuẩn; đa hướng phát đều theo phương ngang; định hướng dồn vào một búp.
- **HPBW** (độ rộng búp nửa công suất): góc giữa hai hướng mà công suất còn một nửa (−3 dB). Búp càng hẹp, độ lợi càng lớn.
- **Các loại:** lưỡng cực Hertz dài $λ/2$, giản đồ hình bánh vòng, không bức xạ dọc trục dây. Đơn cực Marconi dài $λ/4$, dùng mặt đất hoặc nóc xe làm gương. Parabol gom chùm song song về tiêu điểm, độ lợi rất cao.
- **Phân cực:** ăng-ten thu cần song song với điện trường. Lệch 45° mất 3 dB; lệch 90° mất từ 20 dB trở lên.
| Đơn vị | Nghĩa | Loại |
| dB | Tỉ số giữa hai công suất | Tỉ số |
| dBi | Độ lợi so với ăng-ten đẳng hướng | Tỉ số |
| dBm | Công suất so với 1 mW | Mức tuyệt đối |
| dBW | Công suất so với 1 W | Mức tuyệt đối |

| dB | 0 | 1 | 3 | 6 | 7 | 10 | 20 | 30 |
| Số lần | 1 | 1,26 | 2 | 4 | 5 | 10 | 100 | 1000 |
- **Quy tắc:** dBm ± dB ra dBm; dBm − dBm ra dB; không bao giờ cộng dBm với dBm.
? Vì sao nói độ lợi ăng-ten không phải là khuếch đại?
> Ăng-ten là linh kiện thụ động, tổng công suất phát ra không lớn hơn công suất đưa vào. Độ lợi chỉ là dồn công suất về một hướng, nên hướng khác yếu đi.
> Bộ khuếch đại thì lấy thêm năng lượng từ nguồn.
? EIRP là gì?
> Công suất mà một ăng-ten đẳng hướng phải phát để tạo cùng cường độ ở hướng mạnh nhất. Luật thường giới hạn EIRP chứ không chỉ công suất máy phát.
`,
String.raw`
- **Suy hao không gian tự do** tăng theo $d^2$ và $f^2$: gấp đôi một trong hai thì mất thêm 6 dB. Nguyên nhân là năng lượng trải ra và ăng-ten ở tần số cao hứng được ít diện tích sóng hơn, không phải do không khí hấp thụ.
- **Quỹ đường truyền:** công suất phát + độ lợi − suy hao = công suất thu, rồi so với **độ nhạy** (công suất nhỏ nhất còn giải mã được; tốc độ càng cao thì cần càng lớn).
- **Dự trữ** = công suất thu − độ nhạy. Không để bằng 0, vì fading, người đi qua hay cửa đóng làm tín hiệu tụt là đứt.
| Hiện tượng | Khi nào | Ví dụ |
| Phản xạ | Mặt nhẵn, lớn hơn nhiều so với bước sóng | Mặt kính, mặt hồ; sinh ra đa đường |
| Nhiễu xạ | Sóng vòng qua cạnh vật | Vẫn thu được sóng sau mép nhà |
| Tán xạ | Vật cỡ bước sóng hoặc nhỏ hơn | Lá cây, cột đèn; sóng toả nhiều hướng |

| Môi trường | Số mũ suy hao $n$ |
| Không gian tự do | 2 |
| Trong nhà, nhìn thẳng (hành lang dẫn sóng) | 1,6 đến 1,8 |
| Nhà máy, bị chắn | 2 đến 3 |
| Đô thị | 2,7 đến 3,5 |
| Đô thị, bị che khuất | 3 đến 5 |
| Trong nhà, bị chắn | 4 đến 6 |
? Vì sao WiFi 5 GHz phủ hẹp hơn 2,4 GHz mà vẫn dùng?
> Suy hao tỉ lệ $f^2$: 5 GHz mất thêm 6,4 dB ở cùng khoảng cách, lại xuyên tường kém hơn.
> Đổi lại băng 5 GHz rộng: kênh rộng hơn, nhiều kênh không chồng lấn, ít nhiễu.
> Băng 2,4 GHz chỉ có 3 kênh 20 MHz không chồng nhau (1, 6, 11), nên không hợp với kênh 40 MHz.
`,
String.raw`
- **Đa đường:** máy thu nhận tổng nhiều bản sao. Lệch nguyên lần $λ$ thì cộng, lệch nửa $λ$ thì triệt. Ở 2,4 GHz chỉ cần dịch vài cm là từ đỉnh sang hố.
- **ISI (nhiễu liên ký hiệu):** bản sao trễ của symbol trước đè lên symbol sau. Symbol càng ngắn càng nặng, nên môi trường đặt trần cho tốc độ symbol.
- **Tăng công suất không chữa được ISI**, vì bản sao trễ cũng mạnh lên đúng tỉ lệ.
- **Chậm hay nhanh:** fading chậm do che khuất, khoảng cách; fading nhanh do dịch chuyển cỡ nửa bước sóng.
- **Phẳng hay chọn lọc:** phẳng khi tín hiệu hẹp hơn băng thông kết hợp $B_c$, cả dải giảm như nhau; chọn lọc khi tín hiệu rộng hơn $B_c$, chỉ một phần dải bị hố.
| | Phẳng | Chọn lọc tần số |
| Chậm | Cả tín hiệu lên xuống từ từ; chữa bằng điều khiển công suất, đổi tốc độ | Một số tần số mất lâu; chữa bằng OFDM và FEC |
| Nhanh | Lên xuống nhanh; chữa bằng phân tập, xáo trộn | Khó nhất: vừa đổi nhanh vừa méo phổ |
- **Rayleigh:** không có đường nhìn thẳng, dao động mạnh, cần dự trữ lớn. **Rician:** có một đường trội; $K$ càng lớn kênh càng ổn định, $K=0$ trở về Rayleigh.
| Tổn hại | Ảnh hưởng | Cách chữa |
| Suy hao | Công suất thu thấp | Độ lợi ăng-ten, tăng công suất, đặt trạm gần |
| Fading | Công suất thu lên xuống | Phân tập, dự trữ, FEC kèm xáo trộn, đổi tốc độ |
| ISI | Symbol nhoè sang nhau | OFDM có CP, bộ cân bằng |
`,
String.raw`
| | FEC | ARQ |
| Cách làm | Gửi sẵn bit dư, máy thu tự sửa | Phát hiện lỗi rồi xin gửi lại |
| Kênh ngược | Không cần, trễ cố định | Bắt buộc, thêm ít nhất một vòng khứ hồi |
| Chi phí | Luôn tốn băng thông, kể cả khi kênh tốt | Chỉ tốn khi có lỗi |
| Hợp với | Vệ tinh, thoại, di động | Cáp, nơi lỗi hiếm |
- **Xáo trộn (interleaving):** hố fading làm lỗi đến theo cụm, vượt sức sửa của một từ mã. Đổi thứ tự gửi để rải cụm lỗi ra nhiều từ mã. Tự nó không sửa lỗi nào, phải đi kèm FEC; cái giá là độ trễ.
- **Phân tập:** nhận cùng dữ liệu qua nhiều đường hỏng độc lập. Ba trục: **không gian** (ăng-ten cách nhau ít nhất $λ/2$), **tần số**, **thời gian**.
- **Chọn lọc:** chỉ dùng ăng-ten mạnh nhất, đơn giản nhưng phí năng lượng của ăng-ten kia. **MRC:** xoay các nhánh về cùng pha rồi cộng có trọng số, SNR bằng tổng các nhánh. Không cộng thẳng được vì các nhánh có thể ngược pha.
| Cách dùng nhiều ăng-ten | Được gì |
| Phân tập | Bền hơn, ít rơi vào hố fading |
| Tạo búp sóng | Phủ xa hơn |
| SU-MIMO | Nhiều luồng cho một người, nhanh hơn |
| MU-MIMO | Phục vụ nhiều người cùng lúc, tăng dung lượng cả ô |
- **Zero forcing:** nhân với ma trận nghịch đảo để tách luồng. Nếu các đường gần giống nhau (định thức gần 0) thì nhiễu bị khuếch đại mạnh.
? Vì sao MIMO tăng tốc nhiều hơn phân tập?
> Phân tập chỉ tăng SNR, nằm trong $\log_2$ nên dung lượng tăng chậm.
> MIMO ghép kênh gửi $N$ luồng song song, hệ số $N$ nằm ngoài $\log_2$ nên tăng tuyến tính.
> Điều kiện: nhiều phản xạ để các đường độc lập, ma trận kênh khả nghịch, SNR đủ cao.
`,
String.raw`
- **Ý tưởng:** chia kênh rộng thành $N$ sóng mang con hẹp, truyền song song. Mỗi sóng mang con chỉ gặp fading phẳng; symbol dài gấp $N$ lần nên ít ISI. **Tổng tốc độ không đổi: OFDM không nhanh hơn trên mỗi Hz, nó bền hơn.**
- **Trực giao:** $Δf=1/T$, nên tại đỉnh phổ của một sóng mang con, các sóng mang con khác bằng 0. Phổ chồng nhau mà vẫn tách được.
- **Tiền tố vòng (CP):** chép phần cuối symbol lên đầu. Bản sao trễ không quá $T_"CP"$ thì phần bị đè nằm trọn trong CP và bị bỏ đi. Không để khoảng trống, vì bản sao trễ sẽ khuyết một đoạn và mất trực giao.
- **IFFT ở máy phát, FFT ở máy thu:** tính mọi hình sin từ một đồng hồ nên tần số khớp nhau, lại rẻ và gọn.
- **Cái giá:** tốn CP và pilot; rất nhạy với lệch tần số; **PAPR cao** (công suất đỉnh lớn hơn nhiều so với trung bình) nên bộ khuếch đại phải chạy dưới xa mức tối đa, hao pin.
| | FDM | OFDM | OFDMA |
| Ai dùng | Nhiều nguồn, mỗi nguồn một kênh | Một nguồn chia thành nhiều luồng | Nhiều người, mỗi người một nhóm sóng mang con |
| Khoảng cách kênh | Cách xa, có dải bảo vệ | Chồng nhau, trực giao | Chồng nhau, trực giao |

| Hệ thống | $Δf$ | $T$ | $T_"CP"$ |
| WiFi 802.11a/g | 312,5 kHz | 3,2 µs | 0,8 µs |
| WiFi 802.11ax | 78,125 kHz | 12,8 µs | 0,8 (hoặc 1,6; 3,2) µs |
| LTE | 15 kHz | 66,7 µs | 4,7 µs |
- LTE cần symbol và CP dài hơn WiFi vì ô rộng, tiếng vọng tới trễ hơn (CP 4,7 µs chịu được đường dài thêm 1,41 km).
? OFDM giải quyết đa đường như thế nào?
> Fading chọn lọc: mỗi sóng mang con hẹp hơn nhiều so với $B_c$ nên chỉ gặp fading phẳng, cân bằng bằng một phép nhân.
> Sóng mang con rơi vào hố: mã sửa lỗi kèm xáo trộn theo tần số bù lại.
> ISI: symbol dài gấp $N$ lần, cộng CP dài hơn trải trễ, nên phần đè lên nhau bị bỏ đi.
? Vì sao không chọn $N$ thật lớn?
> $Δf$ quá nhỏ thì lệch tần và Doppler dễ phá tính trực giao, PAPR cao hơn, độ trễ xử lý mỗi symbol tăng.
> Ngược lại $N$ quá nhỏ thì CP ngắn hơn trải trễ.
`,
String.raw`
- **Trải phổ:** dùng băng thông rộng hơn nhiều so với mức cần, để chống nhiễu băng hẹp, khó bị nghe lén và cho nhiều người dùng chung.
| | FHSS (nhảy tần) | DSSS (chuỗi trực tiếp) |
| Cách trải | Đổi tần số theo dãy giả ngẫu nhiên | Thay mỗi bit bằng một chuỗi chip |
| Dải chiếm mỗi lúc | Một kênh hẹp | Toàn bộ dải |
| Gặp nhiễu hẹp | Chỉ hỏng vài bước nhảy | Nhiễu bị trải loãng khi giải trải |
| Ví dụ | Bluetooth: 79 kênh 1 MHz, 1600 lần nhảy mỗi giây | 802.11 gốc: 11 chip mỗi symbol, kênh 22 MHz |
- **CDMA:** mọi người phát cùng lúc, cùng tần số, mỗi người một mã trực giao. Nhân với đúng mã thì ra dữ liệu của người đó, tín hiệu người khác triệt tiêu.
- **Gần–xa:** mã ở đường lên không trực giao hoàn hảo, máy gần trạm quá mạnh lấn át máy ở xa. Bắt buộc phải điều khiển công suất để mọi máy tới trạm mạnh bằng nhau.
| | Dung lượng cứng (TDMA, FDMA) | Dung lượng mềm (CDMA) |
| Khi thêm người | Hết khe thì từ chối | Nhiễu nền tăng, mọi người kém dần |
| Người đang gọi | Không bị ảnh hưởng | Chất lượng giảm, vùng phủ co lại khi đông |
? Hai người phát cùng lúc, cùng tần số, sao vẫn tách được?
> Hai mã trực giao: tổng các tích từng chip bằng 0.
> Nhân tín hiệu tổng với mã của A rồi cộng lại: phần của B triệt tiêu, phần của A cộng dồn thành $+k$ (bit 1) hoặc $-k$ (bit 0).
`,
String.raw`
## Truy nhập ngẫu nhiên
- **Chức năng tầng liên kết:** đóng khung, kiểm soát lỗi (CRC, ACK, gửi lại), điều khiển truy nhập. IEEE 802 tách thành LLC (chung) và MAC (riêng từng loại mạng).
- **Pure ALOHA:** có dữ liệu là phát, khoảng dễ va chạm là 2 lần thời gian khung, tối đa 18,4%. **Slotted ALOHA:** chỉ phát ở đầu khe, khoảng dễ va chạm giảm nửa, tối đa 36,8%, cần đồng bộ.
| Kiểu CSMA | Kênh rảnh | Kênh bận | Nhận xét |
| 1-persistent | Phát ngay | Chờ sát tới lúc rảnh | Hai trạm cùng đợi thì chắc chắn va chạm |
| Nonpersistent | Phát ngay | Hẹn thử lại sau thời gian ngẫu nhiên | Ít va chạm, phí kênh |
| p-persistent | Phát với xác suất $p$ | Chờ sát tới lúc rảnh | Cân bằng hai cách trên |
- **CSMA/CD (Ethernet):** nghe trước khi phát, vừa phát vừa nghe, va chạm thì dừng, gửi tín hiệu nghẽn, lùi ngẫu nhiên theo hàm mũ, bỏ sau 16 lần.
| | Trạm ẩn | Trạm phơi |
| Tình huống | A và C không nghe thấy nhau, cùng gửi cho B | C nghe thấy B đang gửi cho A nên nhịn, dù gửi cho D không hại ai |
| Hậu quả | Va chạm tại B, hỏng khung | Phí kênh, giảm thông lượng |
| Xử lý | RTS/CTS | 802.11 chấp nhận, không giải quyết |
- **Hiệu ứng chiếm giữ:** khi va chạm, trạm gần máy thu thường thắng, gây bất công.
## WiFi 802.11
- **CSMA/CA:** kênh rảnh đủ DIFS → đếm lùi ngẫu nhiên → phát → máy thu chờ SIFS rồi gửi ACK. Kênh bận thì bộ đếm **đóng băng**, rảnh lại đếm tiếp. Không có ACK thì coi là va chạm, cửa sổ CW nhân đôi: 15, 31, 63… 1023.
- **SIFS ngắn hơn DIFS** nên ACK luôn chiếm được kênh trước, không ai chen vào giữa.
- **Cảm nhận vật lý:** nhận ra khung WiFi từ −82 dBm, mọi năng lượng khác từ −62 dBm. **Cảm nhận ảo:** đọc trường Duration, nạp đồng hồ NAV; NAV lớn hơn 0 thì coi kênh là bận.
- **RTS/CTS:** trạm ẩn không nghe được RTS nhưng nghe được CTS từ máy thu nên im lặng. Ít bật vì tốn thêm hai khung, chỉ đáng khi khung dài và nhiều trạm ẩn.
- **Thích ứng tốc độ** dựa trên ACK (đơn giản, dễ nhầm va chạm với kênh xấu), RSSI (nhanh, nhưng mạnh chưa chắc tốt) hoặc CSI (chính xác nhất). Phần đầu khung luôn gửi chậm để mọi trạm đọc được.
- **BSS** là một AP và các trạm của nó. **ESS** là nhiều BSS cùng tên mạng (SSID) nối qua hệ thống phân phối. Đổi AP trong một ESS thì giữ nguyên IP; sang ESS khác thì phải xin IP mới.
- **Vào mạng:** quét (thụ động: chờ beacon, khoảng 100 ms mỗi kênh; chủ động: gửi probe, 10 đến 20 ms) → liên kết với AP → lấy IP qua DHCP → xác thực.
- **Tiết kiệm pin:** AP giữ hộ khung cho trạm ngủ và báo trong **TIM** của beacon; trạm gửi **PS-Poll** để lấy. **DTIM** dành cho khung quảng bá. Cái giá là độ trễ.
- **Bảo mật:** WEP (đã bị phá) → WPA → WPA2 (AES) → WPA3. **PSK:** một khoá chung, có người rời đi phải đổi khoá. **Enterprise:** mỗi người một tài khoản qua EAP và RADIUS. Lọc MAC không an toàn vì địa chỉ MAC dễ giả mạo.
- **Ba họ khung:** quản lý (beacon, probe, association, authentication), điều khiển (RTS, CTS, ACK), dữ liệu.
| To DS | From DS | Trường hợp | Địa chỉ 1 | Địa chỉ 2 | Địa chỉ 3 | Địa chỉ 4 |
| 0 | 0 | Trạm tới trạm | DA | SA | BSSID | – |
| 1 | 0 | Trạm lên AP | BSSID | SA | DA | – |
| 0 | 1 | AP xuống trạm | DA | BSSID | SA | – |
| 1 | 1 | AP tới AP qua sóng | RA | TA | DA | SA |
- RA, TA: máy nhận, máy phát của chặng này. DA, SA: đích, nguồn cuối cùng. BSSID: địa chỉ MAC của AP. Gửi ra Internet thì đích trong khung là router cổng, không phải máy chủ.
| Chuẩn | Băng (GHz) | Kỹ thuật chính | Tối đa |
| 802.11b | 2,4 | DSSS | 11 Mbit/s |
| 802.11a / g | 5 / 2,4 | OFDM | 54 Mbit/s |
| 802.11n | 2,4; 5 | MIMO, kênh 40 MHz | 450 Mbit/s |
| 802.11ac | 5 | MU-MIMO, kênh 160 MHz | 3,5 Gbit/s |
| 802.11ax | 2,4; 5; 6 | OFDMA, 1024-QAM | 9,6 Gbit/s |
| 802.11be | 2,4; 5; 6 | Multi-link, kênh 320 MHz | 46 Gbit/s |
? WiFi khắc phục từng khó khăn của kênh vô tuyến bằng cơ chế nào?
> Không nghe được va chạm: dùng ACK và lùi ngẫu nhiên.
> Trạm ẩn: RTS/CTS và NAV.
> Trạm phơi: chưa có lời giải trọn vẹn, chấp nhận mất thông lượng.
> Kênh thay đổi: thích ứng tốc độ.
`,
String.raw`
- **Ý tưởng:** thay một trạm công suất lớn bằng nhiều trạm nhỏ để dùng lại tần số. Dung lượng = số kênh × số lần tái sử dụng.
- **Vì sao vẽ ô lục giác:** lát kín mặt phẳng, gần hình tròn nhất, cách đều 6 ô láng giềng. Đó chỉ là mô hình quy hoạch, vùng phủ thật méo mó.
- **Hệ số tái sử dụng $N$:** số ô trong một cụm dùng hết các kênh. $N$ nhỏ thì nhiều kênh mỗi ô nhưng nhiễu đồng kênh lớn; $N$ lớn thì ngược lại.
- **Tăng dung lượng:** thêm kênh, mượn kênh, chia nhỏ ô, chia sector (thường 3 ăng-ten định hướng), ô nhỏ (pico, femto).
- **Các bước cuộc gọi:** bật máy, chọn trạm mạnh nhất và đăng ký → gọi đi → nhắn tìm (paging) ở nhiều ô → máy kia trả lời, mạng cấp kênh lưu lượng → đàm thoại → chuyển giao nếu di chuyển.
- **Hai loại kênh:** kênh điều khiển để thiết lập và duy trì cuộc gọi, kênh lưu lượng để chở thoại và dữ liệu.
- **Điều khiển công suất:** **vòng hở** là máy tự ước lượng từ đường xuống, nhanh nhưng thô; **vòng kín** là trạm đo rồi ra lệnh, chính xác hơn nhưng chậm hơn. Thực tế dùng cả hai.
- **Hết kênh thì sao:** LCC bỏ cuộc gọi (dùng Erlang B), LCD xếp hàng chờ, LCH gọi lại liên tục.
| Chuyển giao A sang B | Điều kiện | Nhận xét |
| Tương đối | $P_B>P_A$ | Sớm nhất, dễ nhảy qua lại (ping-pong) |
| Có ngưỡng | $P_A<T_h$ và $P_B>P_A$ | Không chuyển khi A còn tốt; ngưỡng quá thấp thì rớt cuộc gọi |
| Có biên trễ | $P_B>P_A+H$ | Chống ping-pong |
| Kết hợp | $P_A<T_h$ và $P_B>P_A+H$ | Ít chuyển thừa nhất |
- **Chuyển giao cứng:** ngắt trạm cũ rồi mới nối trạm mới (GSM, LTE, 5G). **Chuyển giao mềm:** nối cả hai rồi mới bỏ trạm cũ (CDMA, WCDMA), tốt ở biên ô nhưng tốn tài nguyên hai trạm.
? Ping-pong là gì, vì sao biên trễ $H$ chặn được?
> Ở rìa ô, tín hiệu hai trạm lên xuống quanh nhau do fading nên máy bị chuyển qua lại liên tục, tốn báo hiệu và dễ rớt cuộc gọi.
> Khi yêu cầu trạm mới mạnh hơn trạm cũ $H$ dB ở cả hai chiều, dao động nhỏ hơn $H$ không còn gây chuyển giao.
? Vì sao CDMA dùng được $N=1$ còn GSM thì không?
> GSM phân biệt ô bằng tần số, hai ô kề dùng chung sóng mang sẽ nhiễu nhau.
> CDMA phân biệt bằng mã, tín hiệu ô khác chỉ như nhiễu nền. Đổi lại phải điều khiển công suất chặt, và dung lượng bị nhiễu giới hạn.
`,
String.raw`
| | 2G (GSM) | 3G (UMTS) | 4G (LTE) | 5G (NR) |
| Đa truy nhập | TDMA/FDMA | WCDMA | OFDMA xuống, SC-FDMA lên | OFDMA |
| Độ rộng sóng mang | 200 kHz | 5 MHz | Tới 20 MHz | 100 MHz; 400 MHz ở mmWave |
| Trạm gốc | BTS + BSC | Node B + RNC | eNodeB | gNB = CU + DU |
| Chuyển mạch | Kênh | Kênh và gói | Chỉ gói | Chỉ gói |
| Lõi điều khiển | MSC, VLR | MSC, SGSN | MME | AMF, SMF |
| Lõi dữ liệu | MSC | SGSN, GGSN | SGW, PGW | UPF |
| Thuê bao | HLR, AuC | HLR | HSS | UDM, AUSF |
| Thoại | Qua MSC | Qua MSC | VoLTE (IMS) | VoNR (IMS) |
| Chuyển giao | Cứng | Mềm | Cứng, qua X2 | Cứng, qua Xn |

| Cơ chế | 2G (GSM) | 3G (UMTS) | 4G (LTE) | 5G (NR) |
| Chia kênh cho người dùng | Mỗi người một khe thời gian trên một tần số | Cùng tần số, cùng lúc, mỗi người một mã | Chia lại các khối tần số–thời gian mỗi 1 ms | Như 4G, khe ngắn tới 0,125 ms, thêm chia theo búp sóng |
| Ai quyết định | BSC; khe được giữ suốt cuộc gọi | RNC; Node B chỉnh công suất nhanh | eNodeB | gNB |
| Khi kênh xấu đi | Bit sửa lỗi, tăng công suất | Tăng công suất, tăng hệ số trải phổ | Hạ điều chế, thêm mã sửa lỗi, gửi lại (HARQ) | Như 4G, thêm đổi búp sóng |
| Tránh nhiễu ô bên | Ô kề dùng tần số khác (ví dụ N = 7) | N = 1, mỗi ô một mã xáo trộn | N = 1, hai trạm phối hợp qua X2 | Búp hẹp chỉ hướng vào máy cần phục vụ |
| Tìm máy đang rỗi | MSC nhắn gọi cả vùng định vị | Như 2G; với dữ liệu là SGSN | MME nhắn gọi cả vùng theo dõi | AMF nhắn gọi; có thêm trạng thái ngủ nhẹ |
## 2G GSM
- **Đường đi của cuộc gọi:** máy → (Um) → BTS → (Abis) → BSC → (A) → MSC → mạng điện thoại cố định.
- **Ba phân hệ:** máy di động và SIM, BSS (BTS và BSC), NS (MSC và các cơ sở dữ liệu). **Ba giao diện:** Um (vô tuyến), Abis (BTS–BSC), A (BSS–MSC).
- **HLR** biết thuê bao đang ở MSC nào; **VLR** biết vùng định vị; **AuC** giữ khoá; **EIR** chặn máy bị trộm. A3 để xác thực; A5 chỉ mã hoá đoạn vô tuyến.
- **Vị trí:** máy chỉ báo khi đổi vùng định vị, không báo ở từng ô.
- **GMSK:** biên độ không đổi nên dùng được khuếch đại hiệu suất cao, đỡ pin; phổ gọn.
@ Truyền thoại bằng khe thời gian (TDMA)
> Bộ mã hoá tiếng nói đổi giọng nói thành bit, thêm bit kiểm soát lỗi, rồi mã hoá bảo mật bằng A5.
> Bit được điều chế GMSK lên một sóng mang rộng 200 kHz, tốc độ 270,833 kbit/s.
> Mỗi khung dài 4,615 ms chia thành 8 khe. Mỗi máy chỉ bật máy phát trong khe của mình (0,577 ms), nên một sóng mang chở được 8 cuộc gọi.
> Đường lên và đường xuống ở hai băng cách nhau 45 MHz. Khung đường lên trễ 3 khe (1,73 ms): máy nghe, đổi tần số, rồi mới phát, nên không phải vừa phát vừa thu.
> Khe và mạch nối qua MSC được giữ suốt cuộc gọi, kể cả lúc im lặng. Đó là chuyển mạch kênh.
@ Bật máy: xác thực và ghi vị trí
> Máy chọn một ô rồi báo vùng định vị cho MSC.
> Mạng gửi một số ngẫu nhiên. SIM dùng khoá bí mật và thuật toán A3 tính ra đáp số, gửi lại. Khớp với kết quả của AuC thì được vào mạng; khoá bí mật không bao giờ đi qua sóng.
> Cũng từ khoá đó, hai bên tạo khoá phiên cho A5 để mã hoá đoạn vô tuyến.
> VLR ghi máy đang ở vùng định vị nào; HLR ghi MSC nào đang phục vụ máy.
@ Gọi đi
> Máy gửi yêu cầu xin kênh. Chỉ yêu cầu đầu tiên này phải tranh chấp với máy khác.
> BSC cấp kênh; mạng xác thực máy; MSC tra VLR xem thuê bao được dùng dịch vụ gì.
> MSC nối mạch tới số được gọi, BSC giao một khe thoại trong 8 khe cho máy.
@ Cuộc gọi đến
> Cuộc gọi từ mạng cố định tới MSC cổng.
> MSC cổng hỏi HLR: MSC nào đang phục vụ máy này?
> Cuộc gọi được chuyển tới MSC đó. MSC tra VLR để biết vùng định vị.
> Mọi ô trong vùng định vị cùng nhắn gọi. Máy trả lời ở ô nào thì được cấp khe ở ô đó.
@ Chuyển giao cứng
> Trong các khe rỗi, máy đo sóng của các ô bên cạnh và gửi kết quả về BSC.
> BSC chọn ô mới và giữ sẵn một khe ở đó. Hai ô thuộc hai BSC khác nhau thì MSC điều hành.
> Máy nhận lệnh, cắt kênh cũ rồi mới sang tần số và khe mới, nên có một khoảng ngắt rất ngắn.
> Kênh cũ được giải phóng cho người khác.
## 3G UMTS
- **Đường đi:** máy → (Uu) → Node B → (Iub) → RNC, rồi tách hai lõi: thoại → (Iu-CS) → MSC; dữ liệu → (Iu-PS) → SGSN → GGSN → Internet.
- **RNC** quản lý tài nguyên vô tuyến, quyết định chuyển giao và kết hợp luồng khi chuyển giao mềm. **Node B** thu phát và điều khiển công suất nhanh. **SGSN** theo dõi máy, **GGSN** nối ra Internet.
@ Truyền bằng mã (WCDMA)
> Thêm mã sửa lỗi: mã chập cho thoại, mã turbo cho dữ liệu.
> Nhân mỗi symbol với mã trải phổ riêng của người dùng, thành 3,84 Mchip/s trên kênh 5 MHz. Thoại chậm dùng hệ số trải phổ 128; dữ liệu nhanh dùng tới 4, đổi lại cần kênh tốt hơn.
> Cộng các luồng lại, nhân với mã xáo trộn của ô, điều chế QPSK rồi phát. Mọi ô dùng chung tần số, máy phân biệt ô bằng mã xáo trộn.
> Máy thu nhân lại đúng mã của mình rồi cộng dồn: tín hiệu của mình nổi lên, tín hiệu người khác chỉ còn như nhiễu nền.
> Các bản đa đường lệch nhau hơn một chip (0,26 µs) được máy thu RAKE tách ra rồi cộng lại, nên đa đường thành có ích.
@ Điều khiển công suất nhanh
> Mọi máy phát cùng tần số, nên máy ở gần có thể át máy ở xa (hiệu ứng gần–xa).
> RNC đặt mức chất lượng tín hiệu cần đạt cho từng máy.
> Node B đo tín hiệu trong từng khe, tức 1500 lần mỗi giây. Thấp hơn mức cần thì bảo máy tăng công suất, cao hơn thì bảo giảm.
> Mỗi người mới làm nhiễu nền tăng thêm, nên ô không có số chỗ cố định. RNC từ chối người mới khi nhiễu quá cao.
@ Chuyển giao mềm
> Máy đo thấy Node B mới đủ mạnh và báo cho RNC.
> RNC cho máy nối thêm Node B mới, vẫn giữ Node B cũ. Làm được vì hai ô dùng chung tần số.
> Cả hai Node B cùng chuyển tín hiệu của máy về, RNC kết hợp hai luồng. Hai Node B thuộc hai RNC thì luồng đi qua giao diện Iur về RNC phục vụ.
> Khi Node B cũ quá yếu, RNC mới cắt nó. Máy không lúc nào bị ngắt.
@ Truyền dữ liệu gói
> Máy mở phiên dữ liệu và được cấp địa chỉ IP. GGSN nhớ SGSN nào đang phục vụ máy.
> Gói từ Internet tới GGSN → SGSN → RNC → Node B → máy. SGSN theo dõi máy đang ở vùng nào.
> Người dùng chỉ chiếm tài nguyên khi có gói, khác với thoại giữ kênh suốt cuộc gọi.
> HSPA tăng tốc trên cùng mạng: đổi điều chế và mã theo kênh, gửi lại nhanh (HARQ), lập lịch nhanh. HSPA+ thêm 64-QAM, MIMO và nhiều sóng mang.
## 4G LTE
- **Đường đi của dữ liệu:** máy → (Uu) → eNodeB → (S1-U) → SGW → (S5/S8) → PGW → Internet. **Báo hiệu** đi riêng: eNodeB → (S1-MME) → MME → HSS.
- **MME** theo dõi máy, nhắn tìm; **HSS** giữ dữ liệu thuê bao; **SGW** là điểm neo khi đổi trạm; **PGW** cấp IP và nối ra Internet.
- **SC-FDMA** ở đường lên vì PAPR thấp hơn, tiết kiệm pin. Máy báo CQI: kênh tốt dùng 64-QAM, xấu dùng QPSK, chọn lại mỗi 1 ms.
- **Bearer mặc định** có ngay khi vào mạng, không bảo đảm tốc độ; **bearer dành riêng** cho luồng cần chất lượng như thoại.
- **Bộ lập lịch:** vòng tròn (công bằng, chậm); thông lượng cực đại (nhanh, bỏ đói người ở xa); công bằng tỉ lệ (cân bằng hai cách).
@ Vào mạng (attach)
> Truy nhập ngẫu nhiên: máy gửi một chuỗi mở đầu, eNodeB trả lời.
> Lập kết nối RRC: máy yêu cầu, eNodeB thiết lập, rồi chuyển yêu cầu vào mạng của máy tới MME.
> MME xác thực máy nhờ HSS và lấy dữ liệu thuê bao.
> MME yêu cầu SGW và PGW lập bearer mặc định. PGW cấp địa chỉ IP.
> Từ đây máy luôn có IP, không phải quay số hay mở phiên mỗi lần dùng.
@ Truyền dữ liệu, lặp lại mỗi 1 ms
> Máy đo kênh và báo chỉ số chất lượng CQI từ 1 đến 15.
> Bộ lập lịch trong eNodeB chia các khối tài nguyên (12 sóng mang con × 7 symbol) cho các máy, ưu tiên cho mỗi máy những khối mà kênh của nó đang tốt.
> eNodeB chọn điều chế theo CQI: 1–6 dùng QPSK, 7–9 dùng 16-QAM, 10–15 dùng 64-QAM; mục tiêu là không quá 10% khối lỗi ở lần gửi đầu.
> Dữ liệu qua mã turbo, IFFT thành tín hiệu OFDM, thêm tiền tố vòng rồi phát. Có MIMO thì phát nhiều luồng cùng lúc.
> Máy trả lời đúng hay sai. Sai thì eNodeB gửi lại, máy ghép bản cũ với bản mới để giải mã (HARQ).
> Đường lên cũng do eNodeB cấp khối, nhưng máy phát bằng SC-FDMA để đỡ tốn pin.
@ Gói IP đi trong đường hầm GTP
> eNodeB nhận gói IP của máy, bọc thêm phần đầu GTP, UDP và một phần đầu IP ngoài.
> Các bộ định tuyến ở giữa chỉ đọc phần IP ngoài, là địa chỉ hai đầu đường hầm.
> Gói qua SGW tới PGW, được bóc ra và gửi vào Internet.
> Máy đổi trạm thì chỉ dời đầu đường hầm phía trạm, nên địa chỉ IP của máy giữ nguyên.
@ Máy đang rỗi mà có gói đến
> Gói tới SGW. SGW giữ tạm gói và báo cho MME.
> MME nhắn gọi mọi ô trong vùng theo dõi của máy.
> Máy nghe thấy, truy nhập ngẫu nhiên và nối lại với eNodeB, rồi SGW gửi gói xuống.
@ Chuyển giao X2 (cứng)
> Chuẩn bị: máy gửi kết quả đo; trạm nguồn chọn trạm đích và gửi yêu cầu qua X2; trạm đích giữ sẵn tài nguyên và đồng ý.
> Thực hiện: trạm nguồn ra lệnh cho máy chuyển, đồng thời gửi các gói chưa được xác nhận sang trạm đích để không mất gói.
> Hoàn tất: máy báo đã tới; SGW dời đường hầm GTP sang trạm đích; trạm nguồn giải phóng tài nguyên.
> Không có X2 hoặc phải đổi MME thì chuyển giao qua S1, do MME điều hành.
@ Gọi thoại (VoLTE)
> Máy báo hiệu cuộc gọi với IMS bằng các gói IP.
> Mạng lập thêm bearer dành riêng QCI 1, có bảo đảm tốc độ, cho luồng thoại.
> Giọng nói được chia thành các gói IP nhỏ, đi qua eNodeB, SGW, PGW như dữ liệu nhưng được ưu tiên.
## 5G NR
- **Đường đi của dữ liệu:** máy → gNB (DU rồi CU) → UPF → Internet, chỉ một đường hầm GTP. **Báo hiệu:** máy → gNB → AMF, rồi AMF gọi các chức năng khác (SMF, AUSF, UDM).
- **eMBB** tốc độ cao (video); **URLLC** trễ thấp, tin cậy cao (robot); **mMTC** rất nhiều thiết bị (cảm biến).
- **Kỹ thuật chính:** sóng milimét, massive MIMO và búp sóng, $Δf$ linh hoạt (numerology: 15, 30, 60, 120 kHz), mã LDPC (dữ liệu) và polar (điều khiển), lõi hướng dịch vụ, cắt lát mạng, điện toán biên.
- **CU** lo các lớp trên, đặt xa được; **DU** lo phần nhạy thời gian, đặt gần ăng-ten.
- **Cắt lát:** nhiều mạng logic cách ly trên cùng phần cứng, mỗi lát một nhu cầu. **Điện toán biên:** đặt UPF và máy chủ gần người dùng để giảm trễ.
@ Tạo búp sóng (massive MIMO)
> Trạm có mảng nhiều ăng-ten nhỏ, ví dụ 8 × 8 = 64 phần tử. Các phần tử phát cùng tín hiệu nhưng lệch pha có tính toán, để sóng cộng cùng pha ở một hướng.
> Trạm phát lần lượt các búp theo nhiều hướng; máy đo và báo búp nào mạnh nhất.
> Trạm dùng búp đó cho máy. Máy di chuyển hoặc bị che thì đổi sang búp khác.
> Búp hẹp dồn công suất nên bù được suy hao lớn của sóng milimét. Nhiều búp tách nhau phục vụ nhiều máy trên cùng tần số.
@ Lưới linh hoạt để giảm trễ
> Mỗi băng tần chọn một khoảng cách sóng mang con: 15 kHz cho băng thấp, 30 kHz cho băng giữa, 120 kHz cho sóng milimét.
> Khoảng cách gấp đôi thì symbol ngắn đi một nửa. Khe luôn có 14 symbol nên cũng ngắn theo: 1 ms ở 15 kHz, còn 0,125 ms ở 120 kHz.
> Khe ngắn thì trạm gửi, nghe phản hồi và gửi lại sớm hơn. Khe nhỏ (mini-slot) còn bắt đầu được ở bất kỳ symbol nào, hợp với URLLC.
> Máy chỉ mở phần băng thông đang cần (ví dụ 40 MHz lúc tải, 10 MHz lúc yên) để đỡ pin.
> Dữ liệu dùng mã LDPC vì giải mã song song kịp tốc độ Gbit/s; bản tin điều khiển ngắn dùng mã polar.
@ Đăng ký rồi mở phiên dữ liệu
> Máy nối vô tuyến với gNB và gửi yêu cầu đăng ký tới AMF.
> AUSF và máy xác thực lẫn nhau, thông qua AMF. AMF ghi nhận máy ở UDM rồi chấp nhận đăng ký.
> Khi cần dữ liệu, máy xin mở phiên PDU. AMF chuyển yêu cầu cho SMF.
> SMF kiểm tra thuê bao ở UDM, chọn UPF, lập đường hầm và cấp địa chỉ IP cho máy.
> Gói đầu tiên đi từ máy qua gNB tới UPF. Khác 4G: đăng ký và mở phiên là hai bước riêng.
@ Chất lượng dịch vụ và cắt lát
> UPF xếp gói vào các luồng QoS và đánh dấu. Nhiều luồng đi chung một đường hầm.
> gNB đọc dấu, ánh xạ các luồng lên bearer vô tuyến phù hợp. Ở 4G thì mỗi bearer phải có một đường hầm riêng.
> Mỗi lát mạng có SMF và UPF riêng, dùng chung trạm gốc và đường truyền. Các lát không thấy lưu lượng của nhau.
@ Chuyển giao Xn (cứng)
> Máy gửi kết quả đo; trạm nguồn yêu cầu, trạm đích đồng ý qua Xn.
> Trạm nguồn ra lệnh cho máy chuyển, gửi trạng thái và các gói còn lại sang trạm đích.
> Trạm đích báo AMF; AMF báo SMF; SMF bảo UPF dời đường hầm sang trạm đích.
> UPF giữ nguyên nên địa chỉ IP không đổi.
@ Ngủ nhẹ (Inactive)
> Hết dữ liệu, máy vào trạng thái Inactive: ngừng gửi nhận nhưng mạng vẫn giữ thông tin kết nối.
> Có dữ liệu mới thì máy nối lại nhanh, ít bản tin, không phải thiết lập từ đầu như khi ở Idle.
> Nhờ vậy trễ thấp và đỡ pin, hợp với cảm biến gửi ít và thưa.
- Có vài ý không có trên slide, bổ sung theo chuẩn để cơ chế liền mạch: số ngẫu nhiên khi xác thực và việc máy đo ô bên trong khe rỗi (2G), máy thu RAKE (3G), quét búp sóng (5G).
? Từ 3G lên 4G thay đổi gì lớn nhất?
> Bỏ lõi chuyển mạch kênh: toàn IP, thoại thành VoIP qua IMS.
> Bỏ RNC: chức năng chuyển vào eNodeB, giảm trễ.
> WCDMA thành OFDMA kết hợp MIMO, vì symbol dài và CP xử lý đa đường tốt hơn ở kênh rộng.
? Từ 4G lên 5G mạng lõi đổi thế nào?
> Từ các "hộp" nối từng cặp sang các chức năng phần mềm gọi nhau qua một giao diện dịch vụ chung.
> MME tách thành AMF và SMF; HSS thành UDM và AUSF; SGW và PGW gộp thành UPF; PCRF thành PCF.
> Nhờ vậy đặt được UPF ở biên và cắt lát mạng cho từng nhóm dịch vụ.
`
];
