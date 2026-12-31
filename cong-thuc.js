// Công thức môn Mạng không dây, dùng cho popup Công thức và thẻ ghi nhớ.
// Mỗi dòng: [chương, tên, [công thức], giải thích]. Công thức viết kiểu LaTeX rút gọn, xem hàm tex() trong cong-cu.js.
// Chữ thường đặt trong "ngoặc kép"; trong phần giải thích, công thức đặt giữa hai dấu $.
const CONG_THUC = (R => [
  [1, 'Xác suất khung đúng, khung lỗi, số bit sai trung bình', [R`P_"đúng"=(1-p)^L`, R`P_"lỗi"=1-(1-p)^L≈Lp`, R`\bar{n}_e=Lp`],
    R`$p$: tỉ lệ lỗi bit (BER). $L$: độ dài khung, tính bằng bit (1 byte = 8 bit). Dạng gần đúng chỉ dùng khi $Lp$ nhỏ hơn 1 nhiều.`],
  [1, 'Thời gian trung bình giữa hai bit sai', [R`t_e=\frac{1}{R_b p}`], R`$R_b$: tốc độ bit (bit/s).`],

  [2, 'Bước sóng, tần số, chu kỳ', [R`λ=\frac{c}{f}=cT`, R`f=\frac{1}{T}`, R`λ_"[cm]"≈\frac{30}{f_"[GHz]"}`], R`$c=3×10^8$ m/s. Ăng-ten thường dài $λ/2$ hoặc $λ/4$.`],
  [2, 'Độ lệch pha do trễ thời gian', [R`Δφ=360°·\frac{Δt}{T}=360°·fΔt`], R`$Δt$: thời gian trễ (s). Kết quả tính bằng độ.`],

  [3, 'Tín hiệu điều chế dạng I/Q', [R`s(t)=A\cos(2πf_c t+θ)=I\cos(2πf_c t)-Q\sin(2πf_c t)`, R`I=A\cosθ`, R`Q=A\sinθ`, R`A=\sqrt{I^2+Q^2}`, R`θ=\arctan\frac{Q}{I}`],
    R`$f_c$: tần số sóng mang. Khi $I<0$ phải cộng thêm 180° vào kết quả arctan.`],
  [3, 'Symbol, bit và tốc độ', [R`k=\log_2 M`, R`R_s=\frac{1}{T_s}`, R`R_b=R_s\log_2 M`, R`R_"dữ liệu"=R_b·r`, R`B≈R_s`],
    R`$M$: số điểm chòm sao. $k$: số bit mỗi symbol. $R_s$: tốc độ symbol (baud). $r$: tỉ lệ mã sửa lỗi, ví dụ 3/4.`],
  [3, 'Giới hạn Nyquist (kênh không nhiễu)', [R`R_{s,\max}=2B`, R`C_"Nyq"=2B\log_2 M`], R`$B$: băng thông (Hz).`],
  [3, 'Dung lượng Shannon (kênh có nhiễu)', [R`C=B\log_2(1+"SNR")`, R`"SNR"=\frac{S}{N}=10^{"SNR"_"dB"/10}`], R`Phải đổi SNR từ dB ra số lần rồi mới thay vào. 20 dB là 100 lần, 30 dB là 1000 lần.`],
  [3, 'Khoảng cách nhỏ nhất giữa hai điểm chòm sao', [R`d_\min^"PSK"=2A\sin\frac{π}{M}`, R`d_\min^"QAM"=\sqrt{\frac{6E_s}{M-1}}`],
    R`$A=\sqrt{E_s}$, với $E_s$ là năng lượng trung bình mỗi symbol. Công thức QAM dùng cho QAM vuông: $M$ = 4, 16, 64… Đổi tỉ số hai khoảng cách ra dB thì dùng 20 log.`],
  [3, 'Máy thu: nhân rồi tích phân', [R`r(t)\cos(2πf_c t)=\frac{I}{2}+\frac{I}{2}\cos(4πf_c t)-\frac{Q}{2}\sin(4πf_c t)`, R`\frac{1}{T_s}\int_0^{T_s}r(t)\cos(2πf_c t)dt=\frac{I}{2}`],
    R`Hai thành phần ở tần số $2f_c$ có trung bình bằng 0. Nhân đôi kết quả thì được $I$. Muốn lấy $Q$ thì nhân với $-\sin(2πf_c t)$.`],
  [3, 'Lệch pha và lệch tần sóng mang', [R`I^′=I\cosφ-Q\sinφ`, R`Q^′=I\sinφ+Q\cosφ`, R`φ(t)=2πΔf t`],
    R`$φ$: góc lệch giữa sóng mang tới và sóng mang nội của máy thu. $Δf$: độ lệch tần.`],
  [3, 'MFSK: tần số của trạng thái thứ i', [R`f_i=f_c+(2i-1-M)f_d`, R`M=2^L`, R`T_s=LT`], R`Hai tần số liền nhau cách nhau $2f_d$. $L$: số bit mỗi symbol. $T$: thời gian một bit.`],

  [4, 'Đổi công suất sang dB và ngược lại', [R`P_"dBm"=10\log\frac{P}{"1 mW"}`, R`P_"dBW"=10\log\frac{P}{"1 W"}`, R`P_"dBm"=P_"dBW"+30`, R`P_"[mW]"=10^{P_"dBm"/10}`, R`X_"dB"=10\log\frac{P_1}{P_2}=20\log\frac{V_1}{V_2}`],
    R`Công suất dùng 10 log, biên độ hoặc điện áp dùng 20 log. dBm cộng trừ với dB ra dBm; dBm trừ dBm ra dB; không cộng dBm với dBm. Nhớ nhanh: +3 dB là gấp 2 lần, +10 dB là gấp 10 lần.`],
  [4, 'Mật độ công suất ở khoảng cách d', [R`S=\frac{P_t G_t}{4πd^2}`], R`$P_t$: công suất phát (W). $G_t$: độ lợi dạng số lần, ăng-ten đẳng hướng có $G_t=1$. $S$ tính bằng W/m².`],
  [4, 'Độ lợi và EIRP', [R`G_"dBi"=10\log G`, R`"EIRP"_"dBm"=P_{t,"dBm"}+G_{t,"dBi"}-L_{c,"dB"}`], R`$L_c$: suy hao cáp và đầu nối.`],

  [5, 'Suy hao không gian tự do (FSPL)', [R`L_"FS"=\left(\frac{4πd}{λ}\right)^2=\left(\frac{4πfd}{c}\right)^2`, R`L_"FS,dB"=20\log f_"[Hz]"+20\log d_"[m]"-147,56`, R`L_"FS,dB"=32,45+20\log f_"[MHz]"+20\log d_"[km]"`, R`L_"FS,dB"=-20\logλ+20\log d+21,98`],
    R`Ba dạng dB cho cùng kết quả, chỉ khác đơn vị của $f$ và $d$. Dạng cuối tính $λ$ và $d$ bằng mét.`],
  [5, 'Công thức Friis', [R`P_r=P_t G_t G_r\left(\frac{λ}{4πd}\right)^2=\frac{P_t G_t G_r}{L_"FS"}`], R`Mọi đại lượng ở dạng số lần và W, không phải dB.`],
  [5, 'Quỹ đường truyền theo dB', [R`P_r=P_t+G_t+G_r-L`, R`"Dự trữ"=P_r-S_"rx"`, R`L_\max=P_t+G_t+G_r-S_"rx"`], R`$L$: tổng suy hao. $S_"rx"$: độ nhạy máy thu. Dự trữ phải từ 0 dB trở lên mới liên lạc được.`],
  [5, 'Mô hình suy hao theo số mũ n', [R`L=20\log f_"[Hz]"+10n\log d_"[m]"-147,56`, R`L(d)=L_0+10n\log\frac{d}{d_0}`, R`d_\max=d_0·10^{(L_\max-L_0)/(10n)}`],
    R`$n=2$ là không gian tự do, có vật cản thì $n$ lớn hơn. $L_0$: suy hao tại $d_0$, thường lấy $d_0=1$ m.`],

  [6, 'Giao thoa hai đường', [R`ΔL=L_2-L_1`, R`"cộng:" ΔL=mλ`, R`"triệt:" ΔL=\left(m+\frac{1}{2}\right)λ`, R`Δφ=\frac{2πΔL}{λ}`], R`$ΔL$: hiệu đường đi. $m$ = 0, 1, 2… $Δφ$ tính bằng rad.`],
  [6, 'Trễ, ISI và băng thông kết hợp', [R`τ=\frac{ΔL}{c}`, R`"tỉ lệ chồng lấn"=\frac{τ}{T_s}`, R`B_c≈\frac{1}{τ}`], R`Kênh rộng hơn $B_c$ thì fading chọn lọc tần số, hẹp hơn nhiều thì fading phẳng.`],
  [6, 'Độ dịch Doppler', [R`f_D=\frac{v}{λ}=\frac{vf}{c}`], R`$v$ tính bằng m/s: lấy km/h chia 3,6.`],
  [6, 'Hệ số Rician và fading chậm', [R`K=\frac{P_"LOS"}{P_"tán xạ"}`, R`\frac{P_r(t)}{P_t}=\frac{G_t G_r λ^2}{(4πd)^n}`], R`$K=0$ là Rayleigh (không có đường nhìn thẳng). $K$ càng lớn kênh càng ổn định.`],

  [7, 'Tỉ lệ mã', [R`r=\frac{k}{n}`, R`R_"dữ liệu"=rR_b`], R`$k$ bit dữ liệu được mã thành $n$ bit gửi đi.`],
  [7, 'Mô hình kênh và kết hợp MRC', [R`y_i=h_i x+n_i`, R`\sum_{i=1}^N h_i^* y_i=\left(\sum_{i=1}^N|h_i|^2\right)x+"nhiễu"`], R`$h_i=a+jb$: hệ số kênh tới ăng-ten $i$; $h_i^*=a-jb$; $|h_i|^2=a^2+b^2$.`],
  [7, 'Dung lượng khi dùng nhiều ăng-ten', [R`"SISO:" C=B\log_2(1+ρ)`, R`"Phân tập 1×N:" C=B\log_2(1+Nρ)`, R`"Phân tập N×N:" C=B\log_2(1+N^2 ρ)`, R`"MIMO ghép kênh N×N:" C=NB\log_2(1+ρ)`],
    R`$ρ$: SNR của một đường, dạng số lần. Số luồng tối đa là số nhỏ hơn giữa số ăng-ten phát và số ăng-ten thu.`],
  [7, 'MIMO dạng ma trận, bộ thu zero forcing', [R`\vec{y}=H\vec{x}+\vec{n}`, R`\hat{x}=H^{-1}\vec{y}=\vec{x}+H^{-1}\vec{n}`], R`Chỉ tách được đủ các luồng khi $H$ khả nghịch ($\det H≠0$).`],

  [8, 'Khoảng cách sóng mang con, symbol, tiền tố vòng', [R`Δf=\frac{B}{N}`, R`T=\frac{1}{Δf}`, R`T_"sym"=T+T_"CP"`, R`η=\frac{T}{T+T_"CP"}`, R`d_"echo"=cT_"CP"`],
    R`$N$: tổng số sóng mang con. $T$: phần có ích của symbol. $d_"echo"$: quãng đường dài thêm lớn nhất mà CP còn chịu được.`],
  [8, 'Tốc độ dữ liệu OFDM', [R`R=\frac{N_"sd"·\log_2 M·r·N_"ss"}{T+T_"CP"}`], R`$N_"sd"$: số sóng mang con chở dữ liệu (802.11a: 48). $r$: tỉ lệ mã. $N_"ss"$: số luồng MIMO.`],
  [8, 'Chọn N để CP dài hơn trải trễ', [R`T_"CP"≥τ`, R`T_"CP"=αT=α\frac{N}{B}`, R`N≥\frac{τB}{α}`], R`$τ$: trải trễ của kênh. $α$: tỉ lệ CP trên phần có ích, 802.11a là 1/4.`],

  [9, 'Nhảy tần (FHSS)', [R`T_"dwell"=\frac{1}{R_"hop"}`, R`W=N_"ch"B_"ch"`], R`$R_"hop"$: số lần nhảy mỗi giây (Bluetooth: 1600). $W$: tổng dải tần nhảy qua.`],
  [9, 'Hệ số trải phổ và độ lợi xử lý', [R`"SF"=\frac{R_c}{R_s}`, R`G_p=10\log"SF"`], R`$R_c$: tốc độ chip. $R_s$: tốc độ symbol dữ liệu. $G_p$ tính bằng dB.`],
  [9, 'Giải mã CDMA', [R`S_u=\sum_{i=1}^k d_i c_i^{(u)}`, R`"trực giao:" \sum_{i=1}^k c_i^{(A)}c_i^{(B)}=0`], R`$d_i$: chip thu được, là tổng của mọi người đang phát. $S_u=+k$ là bit 1, $S_u=-k$ là bit 0, $S_u=0$ là người đó không phát.`],

  [10, 'Lưu lượng đến theo Poisson', [R`P(k)=\frac{(λT)^k e^{-λT}}{k!}`], R`Xác suất có đúng $k$ khung đến trong thời gian $T$. $λ$ ở đây là tốc độ đến, không phải bước sóng.`],
  [10, 'Thông lượng ALOHA', [R`G=Nλ^′m`, R`S_"pure"=Ge^{-2G}`, R`S_"slotted"=Ge^{-G}`, R`S_{"pure",\max}=\frac{1}{2e}≈18,4%`, R`S_{"slotted",\max}=\frac{1}{e}≈36,8%`],
    R`$N$ trạm, mỗi trạm cố gửi $λ^′$ khung/s, mỗi khung dài $m$ giây. Pure ALOHA đạt đỉnh tại $G=0,5$, slotted tại $G=1$.`],
  [10, 'Lùi theo hàm mũ nhị phân của Ethernet', [R`K∈\left\{0;1;…;2^{\min(n;10)}-1\right\}`, R`t_"chờ"=K×512×t_"bit"`, R`t_"bit"=\frac{1}{R_b}`], R`$n$: số lần va chạm liên tiếp của khung này, tối đa 16.`],
  [10, 'Thời gian một lần trao đổi WiFi và thông lượng', [R`"DIFS"="SIFS"+2t_"slot"`, R`t_"bo"=b t_"slot"`, R`t_"DATA"=t_"PHY"+\frac{8L_"MAC"}{R}`, R`t_"tổng"="DIFS"+t_"bo"+t_"DATA"+"SIFS"+t_"ACK"`, R`"Duration"="SIFS"+t_"ACK"`, R`"Th"=\frac{8L}{t_"tổng"}`],
    R`$b$ rút ngẫu nhiên từ 0 đến CW, trung bình CW/2; CW lúc đầu là 15. 802.11a: SIFS 16 µs, khe 9 µs, DIFS 34 µs. $L$: tải tính bằng byte, $L_"MAC"=L+34$ byte. $R$ tính bằng Mbit/s thì thời gian ra µs.`],
  [10, 'Tỉ lệ tầm phủ khi độ nhạy khác nhau', [R`\frac{d_1}{d_2}=10^{(S_2-S_1)/(10n)}`], R`$S_1$, $S_2$: độ nhạy (dBm) ứng với tầm phủ $d_1$, $d_2$.`],

  [11, 'Hình học tái sử dụng tần số', [R`d=\sqrt{3}R`, R`N=I^2+J^2+IJ`, R`\frac{D}{R}=\sqrt{3N}`, R`\frac{D}{d}=\sqrt{N}`, R`k=\frac{K}{N}`],
    R`$R$: bán kính ô. $d$: khoảng cách hai ô kề nhau. $D$: khoảng cách hai ô đồng kênh. $N$: số ô mỗi cụm (1, 3, 4, 7, 9, 12…). $K$: tổng số kênh, $k$: số kênh mỗi ô.`],
  [11, 'Tỉ số tín hiệu trên nhiễu đồng kênh', [R`\frac{C}{I}=\frac{1}{i_0}\left(\frac{D}{R}\right)^n=\frac{(3N)^{n/2}}{i_0}`, R`\left(\frac{C}{I}\right)_"dB"=5n\log(3N)-10\log i_0`, R`N≥\frac{1}{3}\left(i_0·10^{(C/I)_"dB"/10}\right)^{2/n}`],
    R`$n$: số mũ suy hao. $i_0$: số ô gây nhiễu được xét, là 1 hoặc 6 tuỳ đề, nên ghi rõ giả thiết. $N$ làm tròn lên giá trị hợp lệ kế tiếp.`],
  [11, 'Chia nhỏ ô', [R`R^′=\frac{R}{F}`, R`N^′_"trạm"=F^2 N_"trạm"`, R`ΔP=10n\log F`], R`$F$: hệ số chia nhỏ. $ΔP$: số dB công suất phát giảm được.`],
  [11, 'Lưu lượng Erlang và xác suất nghẽn', [R`A=λh`, R`P_B=\frac{A^N/N!}{\sum_{x=0}^N A^x/x!}`, R`A_c=A(1-P_B)`, R`ρ=\frac{A}{N}`],
    R`$λ$: số cuộc gọi mỗi đơn vị thời gian, $h$: thời gian giữ một cuộc, dùng cùng đơn vị. $N$: số kênh của ô, không phải hệ số tái sử dụng. $A_c$: lưu lượng được phục vụ. Ở mức nghẽn 2%: 10 kênh chịu 5,08 Erlang, 20 kênh chịu 13,19 Erlang.`],

  [12, 'Dung lượng và khung GSM', [R`N_c=\frac{B}{B_c}`, R`N_"khe"=8N_c`, R`R_"người"=\frac{R}{8}`, R`f_"DL"=f_"UL"+45" MHz"`], R`$B$ = 25 MHz mỗi hướng, $B_c$ = 200 kHz. $R$ = 270,833 kbit/s mỗi sóng mang.`],
  [12, 'MSK và GMSK', [R`Δf_"MSK"=\frac{R_b}{2}`, R`B_"3dB"="BT"·R_b`], R`GSM dùng BT = 0,3.`],
  [12, 'Khối tài nguyên LTE (resource block)', [R`N_"RE"=12×7=84`, R`B_"RB"=12Δf=180" kHz"`, R`R_"thô"=\frac{N_"RB"·84·\log_2 M}{0,5" ms"}`],
    R`$N_"RB"$ là 6, 15, 25, 50, 75, 100 ứng với kênh 1,4; 3; 5; 10; 15; 20 MHz. Tốc độ thô tính cho một lớp MIMO, chưa trừ mã sửa lỗi và kênh điều khiển.`],
  [12, 'Numerology 5G', [R`Δf=15·2^μ" kHz"`, R`T=\frac{1}{Δf}`, R`t_"slot"=\frac{1" ms"}{2^μ}`], R`$μ$ = 0, 1, 2, 3… Mỗi slot có 14 symbol. $T$ chưa kể CP.`],
  [12, 'Thời gian khứ hồi qua cáp quang', [R`"RTT"=\frac{2ℓ}{v}`], R`$ℓ$: khoảng cách tới máy chủ (km). $v$ khoảng 200 km/ms.`]
])(String.raw);
