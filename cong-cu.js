// Ba popup dùng chung cho mọi trang: lý thuyết, công thức và máy tính. chung.js nạp tệp này và tạo các nút mở.
// Nội dung lý thuyết nằm ở ly-thuyet.js.
(() => {
/* ---------- Bảng công thức ----------
   Mỗi dòng: [chương, tên, [công thức], giải thích]. Công thức viết kiểu LaTeX rút gọn, xem hàm tex().
   Chữ thường đặt trong "ngoặc kép"; trong phần giải thích, công thức đặt giữa hai dấu $. */
const R = String.raw;
const TEN_CHUONG = ['Có dây và không dây', 'Sóng vô tuyến', 'Điều chế và I/Q', 'Ăng-ten và dB', 'Suy hao đường truyền', 'Đa đường và fading',
  'FEC, phân tập, MIMO', 'OFDM', 'Trải phổ và CDMA', 'Tầng liên kết và WiFi', 'Mạng tế bào', 'Từ 2G đến 5G'];
const CONG_THUC = [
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
];

// Đổi LaTeX rút gọn sang MathML. Hiểu: \frac \sqrt \sum \int \left \right \bar \hat \vec, tên hàm (\log…), ^ _ { } và "chữ thường".
function tex(s, khoi) {
  const tk = s.match(/"[^"]*"|\\[a-z]+|\\[{}]|\d+(?:,\d+)?|\S/gi);
  const DAU = { '\\bar': '¯', '\\hat': '^', '\\vec': '→' };
  let i = 0;
  const mo = (c, them = 'stretchy="false"') => `<mo ${them}>${c === '<' ? '&lt;' : c}</mo>`;
  const rong = '<mspace width=".17em"/>';
  const ngoac = () => tk[i++].replace('\\', '');
  function nguyenTu() {
    const t = tk[i++];
    if (t === '{') { const r = day('}'); i++; return `<mrow>${r}</mrow>`; }
    if (t === '\\frac') return `<mfrac>${nguyenTu()}${nguyenTu()}</mfrac>`;
    if (t === '\\sqrt') return `<msqrt>${nguyenTu()}</msqrt>`;
    if (DAU[t]) return `<mover accent="true">${nguyenTu()}${mo(DAU[t])}</mover>`;
    if (t === '\\left') { const m = ngoac(), r = day('\\right'); i++; return `<mrow>${mo(m, 'stretchy="true"')}${r}${mo(ngoac(), 'stretchy="true"')}</mrow>`; }
    if (t === '\\sum') return '<mo>∑</mo>';
    if (t === '\\int') return '<mo>∫</mo>';
    if (t[0] === '"') return `<mtext>${t.slice(1, -1).replace(/^ | $/g, '\u00a0')}</mtext>`;
    if (t[0] === '\\') return `<mi>${t.slice(1)}</mi>`;
    if (/^\d/.test(t)) return `<mn>${t}</mn>`;
    if (/[\p{L}°%′…]/u.test(t)) return `<mi>${t}</mi>`;
    // Gạch chéo, trị tuyệt đối và dấu + − đứng đầu (như = −k) không có khoảng trắng hai bên
    const sat = /[|/]/.test(t) || (/[-+]/.test(t) && /^[=(]?$/.test(tk[i - 2] || ''));
    return mo(t === '-' ? '−' : t, sat ? 'stretchy="false" lspace="0" rspace="0"' : undefined);
  }
  function day(het) {
    let r = '', truoc = '';
    while (i < tk.length && tk[i] !== het) {
      const t = tk[i], ham = /^\\(log|sin|cos|arctan|det|min|max)$/.test(t);
      let a = nguyenTu(), duoi, tren;
      while (tk[i] === '^' || tk[i] === '_') { if (tk[i++] === '_') duoi = nguyenTu(); else tren = nguyenTu(); }
      const [d, tr, dt] = t === '\\sum' ? ['munder', 'mover', 'munderover'] : ['msub', 'msup', 'msubsup'];
      if (duoi && tren) a = `<${dt}>${a}${duoi}${tren}</${dt}>`;
      else if (duoi) a = `<${d}>${a}${duoi}</${d}>`;
      else if (tren) a = `<${tr}>${a}${tren}</${tr}>`;
      if (ham && /[\p{L}\d}"]$/u.test(truoc)) r += rong;
      r += a;
      if ((ham && i < tk.length && !/^([(}]|\\left)$/.test(tk[i])) || (t[0] === '"' && t.endsWith(':"'))) r += rong;
      truoc = tk[i - 1];
    }
    return r;
  }
  return `<math${khoi ? ' displaystyle="true"' : ''}><mrow>${day()}</mrow></math>`;
}

/* ---------- Bộ tính ----------
   Tự đọc biểu thức, không dùng eval. Lỗi do gõ chưa xong có cờ dang = true để lúc đang gõ không báo đỏ. */
const loi = (s, dang) => Object.assign(new Error(s), { dang });
// Lỗi do giá trị (chia cho 0, log số âm) chứ không phải do viết sai
const loiToan = s => Object.assign(new Error(s), { toan: true });
const HAM = /canbac|arctan|arcsin|arccos|atan|asin|acos|tan⁻¹|sin⁻¹|cos⁻¹|sqrt|log|lg|ln|sin|cos|tan|abs|exp|√/iy;
const NGUOC = { tan: 'arctan', sin: 'arcsin', cos: 'arccos' };

// Đổi đơn vị (phím CONV): [nhóm, [từ, sang, hệ số hoặc hàm, hàm ngược]…]. Có hàm là phép đổi không tỉ lệ (dB, bước sóng, nhiệt độ).
const db = (x, k = 1) => { if (x <= 0) throw loiToan('Chỉ đổi được số dương sang dB'); return 10 * Math.log10(x / k); };
const song = x => { if (x <= 0) throw loiToan('Tần số và bước sóng phải dương'); return 30 / x; };   // λ (cm) = 30/f (GHz), với c = 3×10⁸ m/s
const DOI = [
  ['dB và sóng', ['dBm', 'mW', x => 10 ** (x / 10), x => db(x)], ['dBm', 'W', x => 10 ** (x / 10 - 3), x => db(x, 1e-3)], ['dBW', 'W', x => 10 ** (x / 10), x => db(x)], ['dB', 'lần', x => 10 ** (x / 10), x => db(x)], ['GHz', 'cm (λ)', song, song]],
  ['Độ dài', ['in', 'cm', 2.54], ['ft', 'm', .3048], ['yd', 'm', .9144], ['mile', 'km', 1.609344], ['n mile', 'm', 1852], ['pc', 'km', 3.0856775814914e13]],
  ['Diện tích', ['acre', 'm²', 4046.8564224]], ['Thể tích', ['gal(US)', 'L', 3.785411784], ['gal(UK)', 'L', 4.54609]],
  ['Khối lượng', ['oz', 'g', 28.349523125], ['lb', 'kg', .45359237]], ['Tốc độ', ['km/h', 'm/s', 1 / 3.6]],
  ['Áp suất', ['atm', 'Pa', 101325], ['mmHg', 'Pa', 133.322387415], ['kgf/cm²', 'Pa', 98066.5], ['lbf/in²', 'kPa', 6.894757293168]],
  ['Năng lượng', ['kgf·m', 'J', 9.80665], ['cal', 'J', 4.184]], ['Công suất', ['hp', 'kW', .745699871582]],
  ['Nhiệt độ', ['°F', '°C', x => (x - 32) / 1.8, x => x * 1.8 + 32]]
].map(([ten, ...ds]) => [ten, ds.flatMap(([a, b, xuoi, nguoc]) => typeof xuoi === 'number'
  ? [{ ten: `${a}▶${b}`, f: x => xuoi === 1 / 3.6 ? x / 3.6 : x * xuoi }, { ten: `${b}▶${a}`, f: x => xuoi === 1 / 3.6 ? x * 3.6 : x / xuoi }]
  : [{ ten: `${a}▶${b}`, f: xuoi, cong: true }, { ten: `${b}▶${a}`, f: nguoc, cong: true }])]);

function tachTu(s) {
  s = s.replace(/[−–]/g, '-').replace(/[×·⋅]/g, '*').replace(/[÷:]/g, '/').replace(/²/g, '^2').replace(/³/g, '^3').replace(/log₂/gi, 'log_2').replace(/log₁₀/gi, 'log_10');
  const ds = [];
  let i = 0, m;
  const khop = re => { re.lastIndex = i; m = re.exec(s); if (m) i = re.lastIndex; return m; };
  while (i < s.length) {
    if (khop(/\s+/y)) continue;
    // 10 000 viết cách hàng nghìn vẫn là một số; phẩy và chấm đều là dấu thập phân
    if (khop(/(?:\d{1,3}(?:\s\d{3})+(?!\d)|\d+)(?:[.,]\d+)?(?:e[+-]?\d+)?|[.,]\d+(?:e[+-]?\d+)?/iy)) ds.push({ so: +m[0].replace(/\s/g, '').replace(',', '.') });
    else if (khop(/\{([A-FMxy])\}/y)) ds.push({ hang: m[1], bien: true });   // biến nhớ
    else if (khop(/⟦(\d+)\.(\d+)⟧/y)) ds.push({ dau: '▶', doi: DOI[m[1]][1][m[2]] });
    else if (khop(/n([CP])r/y)) ds.push({ dau: m[1] });
    // log2(8), log_2 8, log2 8 là cơ số 2; còn log2 đứng một mình là log của 2
    else if (khop(/log(?:_(\d+)|(\d+)(?=\s*\()|(2|10)(?=\s+[\d.,πa-z√]))/iy)) ds.push({ ham: 'log', coSo: +(m[1] || m[2] || m[3]) });
    else if (khop(HAM)) {
      const h = m[0].toLowerCase();
      ds.push({ ham: h === 'lg' ? 'log' : h === '√' ? 'sqrt' : h.endsWith('⁻¹') ? NGUOC[h.slice(0, 3)] : /^a(tan|sin|cos)$/.test(h) ? 'arc' + h.slice(1) : h });
    }
    else if (khop(/ans|pi|π|e/iy)) ds.push({ hang: m[0].toLowerCase().replace('pi', 'π') });
    else if (khop(/[-+*/^()!;,%↑]/y)) ds.push({ dau: m[0] === ',' ? ';' : m[0] });
    else throw loi(`Không hiểu “${s.slice(i).match(/^[\p{L}\d]+|^./u)[0]}”`);
  }
  return ds;
}

function tinh(bieuThuc, ans, theoDo, bien = {}) {
  const tk = Array.isArray(bieuThuc) ? bieuThuc : tachTu(bieuThuc);   // SOLVE tính nhiều lần nên tách sẵn một lần
  let i = 0;
  const la = d => tk[i]?.dau === d;
  const an = d => la(d) && !!++i;
  const goc = theoDo ? Math.PI / 180 : 1;
  const lamTron0 = v => Math.abs(v) < 1e-14 ? 0 : v;
  const log = (x, coSo) => {
    if (x <= 0) throw loiToan('Chỉ lấy được logarit của số dương');
    if (coSo === undefined || coSo === 10) return Math.log10(x);
    if (coSo <= 0 || coSo === 1) throw loiToan('Cơ số logarit phải dương và khác 1');
    return coSo === 2 ? Math.log2(x) : Math.log(x) / Math.log(coSo);
  };
  const cung = (f, ten) => x => { if (Math.abs(x) > 1) throw loiToan(`${ten} chỉ nhận số từ −1 đến 1`); return f(x) / goc; };
  const mu = (v, m) => {
    if (!v && m < 0) throw loiToan('Không chia được cho 0');
    const r = v ** m;
    if (isNaN(r)) throw loiToan('Số âm không có luỹ thừa lẻ như vậy');
    return r;
  };
  const canBac = (n, x) => {
    if (!n) throw loiToan('Không có căn bậc 0');
    const am = x < 0 && Math.abs(n % 2) === 1;
    if (x < 0 && !am) throw loiToan('Không lấy được căn của số âm');
    return am ? -canBac(n, -x) : n === 3 ? Math.cbrt(x) : mu(x, 1 / n);
  };
  const F = {
    canbac: canBac,
    log, ln: x => log(x, Math.E), exp: Math.exp, abs: Math.abs,
    sqrt: x => { if (x < 0) throw loiToan('Không lấy được căn của số âm'); return Math.sqrt(x); },
    sin: x => lamTron0(Math.sin(x * goc)), cos: x => lamTron0(Math.cos(x * goc)),
    tan: x => { const c = F.cos(x); if (!c) throw loiToan('tan không xác định tại góc này'); return F.sin(x) / c; },
    arctan: x => Math.atan(x) / goc, arcsin: cung(Math.asin, 'arcsin'), arccos: cung(Math.acos, 'arccos')
  };
  const dongNgoac = () => { if (i < tk.length && !an(')')) throw loi('Thiếu dấu )'); };   // thiếu ngoặc đóng ở cuối thì tự đóng

  function tong() {
    let v = tich();
    for (;;) { if (an('+')) v += tich(true); else if (an('-')) v -= tich(true); else return v; }
  }
  function tich(sauPhep) {
    let hamTran = tranKe(), v = doiDonVi(sauPhep), sauChia = false;
    for (;;) {
      if (an('*')) { hamTran = tranKe(); v *= doiDonVi(true); sauChia = false; }
      else if (an('/')) { hamTran = tranKe(); const m = doiDonVi(true); if (!m) throw loiToan('Không chia được cho 0'); v /= m; sauChia = true; }
      else if (tk[i] && (!tk[i].dau || la('('))) {   // nhân ngầm: 2π, 10log(5), 3(4)
        if (tk[i].so !== undefined && tk[i - 1].so !== undefined) throw loi('Thiếu phép tính giữa hai số');
        if (tk[i].so !== undefined && tk[i - 1].bien) throw loi('Muốn nhân thì dùng dấu ×, đừng dùng chữ x');
        if (sauChia) throw loi('Chưa rõ mẫu số gồm những gì. Hãy thêm ngoặc, ví dụ 1/(2π)');
        if (hamTran) throw loi('Hãy đặt ngoặc cho phần nằm trong hàm, ví dụ log(2π)');
        hamTran = tranKe(); v *= doiDonVi(true);
      } else return v;
    }
  }
  const tranKe = () => !!tk[i]?.ham && tk[i + 1]?.dau !== '(';   // hàm viết không ngoặc, như log 2
  // −70 dBm▶W đổi cả số âm. 20+3 dBm▶W thì chưa rõ đổi 23 hay chỉ 3, nên với dB bắt đặt ngoặc
  function doiDonVi(sauPhep) {
    let v = motNgoi();
    while (la('▶')) {
      const { doi } = tk[i++];
      if (sauPhep && doi.cong) throw loi(`Đặt ngoặc cho phần cần đổi ${doi.ten}, hoặc bấm = rồi mới đổi`);
      v = doi.f(v);
    }
    return v;
  }
  function motNgoi() { return an('-') ? -motNgoi() : an('+') ? motNgoi() : toHop(); }
  function toHop() {   // n nCr r, n nPr r
    let n = luyThua();
    while (la('C') || la('P')) {
      const laC = tk[i++].dau === 'C';
      let r = luyThua(), v = 1;
      if (![n, r].every(Number.isInteger) || r < 0 || r > n) throw loiToan('nCr và nPr cần số nguyên, 0 ≤ r ≤ n');
      if (laC) r = Math.min(r, n - r);
      for (let k = 1; k <= r && v < Infinity; k++) v = laC ? v * (n - r + k) / k : v * (n - k + 1);
      n = v < 2 ** 53 ? Math.round(v) : v;
    }
    return n;
  }
  function luyThua() {
    const v = giaiThua();
    if (!an('^')) return v;
    return mu(v, motNgoi());
  }
  function giaiThua() {
    let v = goc1();
    for (;;) {
      if (an('%')) { v /= 100; continue; }
      if (an('↑')) { an('('); v = mu(v, tong()); dongNgoac(); continue; }   // số mũ viết trên cao, tính ngay cho số đứng trước
      if (!an('!')) return v;
      if (v < 0 || !Number.isInteger(v)) throw loiToan('Giai thừa chỉ nhận số nguyên không âm');
      let r = 1;
      for (let k = 2; k <= v && r < Infinity; k++) r *= k;
      v = r;
    }
  }
  function goc1() {
    const t = tk[i++];
    if (!t) throw loi('Biểu thức chưa đủ', true);
    if (t.so !== undefined) return t.so;
    if (t.hang) return { π: Math.PI, e: Math.E, ans }[t.hang] ?? bien[t.hang] ?? 0;
    if (t.dau === '(') { const v = tong(); dongNgoac(); return v; }
    if (!t.ham) { i--; throw loi(i ? `Thừa hoặc đặt sai dấu “${t.dau}”` : `Biểu thức không bắt đầu bằng “${t.dau}” được`, true); }
    if (!an('(')) return F[t.ham](motNgoi(), t.coSo);
    const x = tong();
    let coSo = t.coSo;
    if (t.ham === 'log' && coSo === undefined && an(';')) coSo = tong();
    if (t.ham === 'canbac' && an(';')) coSo = tong();
    dongNgoac();
    return F[t.ham](x, coSo);
  }
  const v = tong();
  if (i < tk.length) throw loi(la(';') ? 'Dấu ; chỉ dùng trong log(x; cơ số)' : la(')') ? 'Thừa dấu )' : 'Biểu thức sai');
  if (!isFinite(v)) throw loiToan('Kết quả quá lớn');
  return v;
}

/* Tìm nghiệm của trai = phai theo ẩn an, gần x0 nhất. Dò dấu trên một lưới rộng (10^−40 đến 10^40) rồi chia đôi,
   nên không phụ thuộc giá trị đầu nhiều như cách Newton. Trả về { v, lr, khac }: nghiệm, hiệu hai vế, vài nghiệm khác. */
function giaiPT(trai, phai, an, x0, bien, ans, theoDo) {
  const tk = [trai, phai].map(tachTu);
  const f = x => {
    try { const [t, p] = tk.map(k => tinh(k, ans, theoDo, { ...bien, [an]: x })); return { x, y: t - p, co: Math.abs(t) + Math.abs(p) }; }
    catch (e) { if (!e.toan) throw e; return { x, y: NaN }; }
  };
  const luoi = new Set([0, x0]);
  for (let k = -160; k <= 160; k++) { const m = 10 ** (k / 4); luoi.add(m).add(-m); }
  for (let k = 1; k <= 100; k++) luoi.add(x0 + k / 4).add(x0 - k / 4);
  const d = [...luoi].sort((a, b) => a - b).map(f), dung = [], doan = [];
  if (d.every(p => !p.y) && d.some(p => p.y === 0)) throw loiToan('Hai vế luôn bằng nhau, không cần tìm ẩn');
  for (let i = 0; i < d.length; i++) {
    const [a, b, c] = [d[i - 1], d[i], d[i + 1]];
    if (b.y === 0 && (!b.x || (a?.y !== 0 && c?.y !== 0))) dung.push(b);   // nhiều điểm liền nhau cùng bằng 0 là do làm tròn, không phải nghiệm
    if (c && b.y * c.y < 0) doan.push([b, c]);
    if (a && c && a.y * b.y > 0 && b.y * c.y > 0 && Math.abs(b.y) < Math.abs(a.y) && Math.abs(b.y) <= Math.abs(c.y)) doan.push([a, c, true]);   // chạm trục mà không cắt, như (x−3)² = 0
  }
  const xa = x => Math.abs(x - x0), gan = ([a, b]) => a.x <= x0 && x0 <= b.x ? 0 : Math.min(xa(a.x), xa(b.x));
  const nho = p => Math.abs(p.y) <= 1e-10 * p.co;
  for (const [a0, b0, cham] of doan.sort((p, q) => gan(p) - gan(q)).slice(0, 40)) {
    if (dung.length >= 6 && gan([a0, b0]) > Math.max(...dung.map(p => xa(p.x)))) break;
    let a = a0, b = b0, r;
    if (cham) {
      for (let k = 0; k < 120; k++) {
        const p = f(a.x + (b.x - a.x) / 3), q = f(b.x - (b.x - a.x) / 3);
        if (Math.abs(p.y) < Math.abs(q.y)) b = q; else a = p;
      }
      r = f((a.x + b.x) / 2);
    } else for (let k = 0; k < 400; k++) {
      // Hai đầu cùng dấu và cách nhau nhiều bậc thì chia đôi theo số mũ cho nhanh
      const g = a.x * b.x > 0 && (b.x / a.x > 4 || a.x / b.x > 4) ? Math.sign(a.x) * Math.sqrt(a.x * b.x) : (a.x + b.x) / 2;
      r = f(g);
      if (!r.y || g === a.x || g === b.x || isNaN(r.y)) break;
      if (r.y * a.y > 0) a = r; else b = r;
    }
    // Bỏ sai số làm tròn ở các chữ số cuối nếu số gọn hơn vẫn đúng
    for (const n of [6, 9, 12]) { const g = f(+r.x.toPrecision(n)); if (Math.abs(g.y) <= Math.max(Math.abs(r.y), 4e-16 * g.co)) { r = g; break; } }
    if (nho(r) || Math.abs(r.y) <= (cham ? 1e-14 : 1e-9) * (Math.abs(a0.y) + Math.abs(b0.y))) dung.push(r);   // không nhỏ lại là chỗ đứt đoạn, như 1/x tại 0
  }
  const ng = dung.sort((p, q) => xa(p.x) - xa(q.x) || q.x - p.x).filter((p, i, t) => t.findIndex(q => Math.abs(q.x - p.x) <= 1e-7 * Math.abs(p.x)) === i);
  if (!ng.length) throw Object.assign(loiToan('Không tìm được nghiệm. Kiểm tra lại phương trình'), { ten: 'Cannot Solve' });
  return { v: ng[0].x, lr: nho(ng[0]) ? 0 : ng[0].y, khac: ng.slice(1, 4).map(p => p.x) };
}

// 10 chữ số có nghĩa, phẩy thập phân, cách hàng nghìn; số rất lớn hoặc rất nhỏ viết dạng a × 10^n
function hienSo(v) {
  const viet = s => s.replace('.', ',').replace('-', '−');
  const a = Math.abs(v);
  if (a && (a >= 1e10 || a < 1e-4)) {
    const [m, n] = v.toExponential(9).split('e');
    return `${viet(String(+m))} × 10<sup>${viet(String(+n))}</sup>`;
  }
  const [n, le] = String(+v.toPrecision(10)).split('.');
  return viet((n.length > 4 ? n.replace(/\B(?=(\d{3})+$)/g, '\u00a0') : n) + (le ? '.' + le : ''));
}

/* ---------- Giao diện ---------- */
// [khối, nhãn, nhãn vàng (SHIFT), tên đọc, việc, việc khi SHIFT, chữ đỏ (ALPHA)].
// Việc bắt đầu bằng ":" là lệnh hoặc khuôn (xem LENH, KHUON), còn lại là chữ chèn vào biểu thức.
const O = '<u></u>';
const PHIM = [
  ['tren', 'SHIFT', '', 'SHIFT, chọn chức năng vàng', ':shift'], ['tren', 'ALPHA', '', 'ALPHA, chọn chữ đỏ', ':alpha'],
  ['pad', '▲', '', 'lên', ':len'], ['pad', '◀', '', 'sang trái', ':trai'], ['pad', '▶', '', 'sang phải', ':phai'], ['pad', '▼', '', 'xuống', ':xuong'],
  ['tren', 'MENU', 'SETUP', 'cài đặt', ':menu', ':menu'], ['tren', 'ON', '', 'bật lại từ đầu', ':on'],
  ['tren', 'CALC', 'SOLVE', 'tính với giá trị khác của các biến', ':calc', ':solve', '='], ['tren', '<i>x</i>', '', 'ẩn x', '{x}'],
  ['ham', `<span class="ps"><span>${O}</span><span>${O}</span></span>`, '', 'phân số', ':ps'], ['ham', `√${O}`, `<sup>3</sup>√${O}`, 'căn bậc hai', ':can', ':can3'], ['ham', 'x<sup>2</sup>', 'x<sup>3</sup>', 'bình phương', '²', '³'],
  ['ham', `x<sup>${O}</sup>`, `<sup>${O}</sup>√${O}`, 'luỹ thừa', ':mu', ':canN'], ['ham', `log<sub>${O}</sub>${O}`, `10<sup>${O}</sup>`, 'log cơ số bất kỳ', ':logc', ':muoi'], ['ham', 'ln', `e<sup>${O}</sup>`, 'log tự nhiên', 'ln(', ':emu'],
  ['ham', '(−)', 'log', 'dấu âm', '⁻', 'log(', 'A'], ['ham', 'log', '', 'log cơ số 10', 'log(', '', 'B'], ['ham', 'x<sup>−1</sup>', 'x!', 'nghịch đảo', '⁻¹', '!', 'C'],
  ['ham', 'sin', 'sin<sup>−1</sup>', 'sin', 'sin(', 'arcsin(', 'D'], ['ham', 'cos', 'cos<sup>−1</sup>', 'cos', 'cos(', 'arccos(', 'E'], ['ham', 'tan', 'tan<sup>−1</sup>', 'tan', 'tan(', 'arctan(', 'F'],
  ['ham', 'STO', 'RECALL', 'lưu vào biến nhớ', ':sto', ':nho'], ['ham', 'ENG', '←', 'dạng kỹ thuật, số mũ bội của 3', ':eng', ':engTrai'], ['ham', '(', 'Abs', 'mở ngoặc', '(', ':abs'],
  ['ham', ')', '', 'đóng ngoặc', ')', '', 'x'], ['ham', 'S⇔D', '', 'đổi phân số và số thập phân', ':sd', '', 'y'], ['ham', 'M+', 'M−', 'cộng vào bộ nhớ M', ':cong', ':tru', 'M'],
  ['so', '7', '', '', '7'], ['so', '8', 'CONV', '', '8', ':conv'], ['so', '9', '', '', '9'], ['so', 'DEL', '', 'xoá một ký tự', ':del'], ['so', 'AC', 'OFF', 'xoá hết', ':ac', ':off'],
  ['so', '4', '', '', '4'], ['so', '5', '', '', '5'], ['so', '6', '', '', '6'], ['so', '×', 'nPr', 'nhân', '×', 'nPr'], ['so', '÷', 'nCr', 'chia', '÷', 'nCr'],
  ['so', '1', '', '', '1'], ['so', '2', '', '', '2'], ['so', '3', '', '', '3'], ['so', '+', '', 'cộng', '+'], ['so', '−', '', 'trừ', '−'],
  ['so', '0', '', '', '0'], ['so', ',', '', 'dấu phẩy thập phân', ','], ['so', '×10<sup>x</sup>', 'π', 'nhân 10 mũ', '⏨', 'π', 'e'], ['so', 'Ans', '%', 'kết quả trước', 'Ans', '%'], ['so', '=', '≈', 'bằng', ':bang', ':xapXi']
];
const TEN_VANG = { ':solve': 'giải phương trình tìm ẩn', ':conv': 'đổi đơn vị', ':can3': 'căn bậc ba', '³': 'lập phương', ':canN': 'căn bậc n', ':muoi': '10 mũ', ':emu': 'e mũ', 'log(': 'log cơ số 10', '!': 'giai thừa', 'arcsin(': 'arcsin', 'arccos(': 'arccos', 'arctan(': 'arctan', ':nho': 'xem các biến nhớ', ':engTrai': 'ENG chiều ngược', ':abs': 'giá trị tuyệt đối', ':tru': 'trừ khỏi bộ nhớ M', ':off': 'tắt', nPr: 'chỉnh hợp', nCr: 'tổ hợp', π: 'pi', '%': 'phần trăm', ':xapXi': 'ra số thập phân', ':menu': 'cài đặt' };
const cacPhim = khoi => PHIM.map(([k, nhan, vang, ten, viec, viecV, chu], i) => {
  if (k !== khoi) return '';
  const moTa = [ten || nhan, viecV && `SHIFT: ${TEN_VANG[viecV]}`, chu && `ALPHA: ${chu}`].filter(Boolean).join('. ');
  const cheDo = { ':shift': 'S', ':alpha': 'A' }[viec];
  return `<button type="button" data-phim="${i}" aria-label="${moTa}" title="${moTa}"${cheDo ? ` data-che="${cheDo}" aria-pressed="false"` : ''}>${k === 'pad' ? nhan : `<span class="chu"><span>${vang}</span><span>${chu || ''}</span></span><span class="nap"><span>${nhan}</span></span>`}</button>`;
}).join('');
const MAY_TINH = () => `
    <div class="mt-may">
      <div class="mt-lcd">
        <div class="mt-bao" aria-hidden="true">${['S', 'A', 'STO', 'M', 'D', 'R'].map(k => `<span data-den-bao="${k}" hidden>${k}</span>`).join('')}</div>
        <div id="mt-bt" tabindex="0" role="textbox" aria-readonly="true" aria-label="Biểu thức, gõ được bằng bàn phím"></div>
        <div id="mt-kq" aria-hidden="true"></div>
        <div id="mt-phu" hidden></div>
        <div id="mt-doc" class="an" role="status"></div>
      </div>
      <div class="mt-tren">${cacPhim('tren')}<div class="mt-pad">${cacPhim('pad')}</div></div>
      <div class="mt-ham">${cacPhim('ham')}</div>
      <div class="mt-so">${cacPhim('so')}</div>
    </div>
    <details><summary>Cách bấm</summary><ul class="sub">
      <li>Chữ vàng: bấm SHIFT trước. Chữ đỏ: bấm ALPHA trước.</li>
      <li>Ra khỏi phân số, căn hay số mũ: bấm ▶. Trong phân số, ▲▼ đổi giữa tử và mẫu.</li>
      <li><b>Tìm ẩn:</b> gõ phương trình, ẩn là phím <i>x</i>, dấu = bằng ALPHA CALC. Ví dụ 20log(<i>x</i>) = 80. Bấm = để giải luôn, hoặc SHIFT CALC (SOLVE) để nhập giá trị đầu.</li>
      <li><b>CALC:</b> gõ công thức có A, B, <i>x</i>… rồi bấm CALC để nhập số cho từng biến.</li>
      <li><b>Đổi đơn vị:</b> gõ số, SHIFT 8 (CONV), chọn nhóm rồi chọn đơn vị. Nhóm 1 có dBm, W, dB và bước sóng.</li>
      <li>Kết quả là phân số: bấm S⇔D để đổi sang số thập phân. Muốn luôn ra số thập phân: MENU rồi 4.</li>
      <li>ENG đổi sang số mũ bội của 3: 2 400 000 000 thành 2,4 × 10<sup>9</sup>.</li>
      <li>STO rồi phím có chữ đỏ để lưu kết quả vào A, B, C… Lấy ra bằng ALPHA rồi phím đó.</li>
      <li>▲ sau khi tính: xem lại các phép trước. ◀ để sửa biểu thức vừa tính.</li>
      <li>Gõ bàn phím được: log(8; 2), 2,4E9, x là ẩn, * là nhân, ^ là số mũ, Enter là bằng, Delete là AC, Esc để đóng.</li></ul></details>`;
const hop = (id, ten, ruot) => `<dialog class="pop" id="${id}" aria-labelledby="${id}-ten"><div class="pop-dau"><h2 id="${id}-ten">${ten}</h2><button type="button" data-dong aria-label="Đóng">✕</button></div>${ruot}</dialog>`;
const giai = s => s.replace(/\$([^$]+)\$/g, (_, t) => tex(t));

// Popup có danh sách chia theo chương, lọc theo chương và tìm theo chữ. Mỗi mục lọc được mang class "muc".
const hopChuong = (id, ten, goiY, noiDung) => hop(id, ten, `
    <div class="ct-loc"><select aria-label="Chương"><option value="0">Tất cả các chương</option>${TEN_CHUONG.map((t, i) => `<option value="${i + 1}">${i + 1}. ${t}</option>`).join('')}</select>
    <input type="text" placeholder="Tìm: ${goiY}…" aria-label="Tìm trong ${ten.toLowerCase()}" autocomplete="off"></div>
    <div class="ct-ds" tabindex="0">${TEN_CHUONG.map((t, i) => `<div data-chuong="${i + 1}"><h3>Chương ${i + 1}. ${t}</h3>${noiDung(i + 1)}</div>`).join('')}
    <p class="trong" role="status" hidden>Không tìm thấy mục nào. Thử từ khoá ngắn hơn.</p></div>`);
const cacCongThuc = ch => CONG_THUC.filter(c => c[0] === ch)
  .map(([, t, f, k]) => `<div class="ct muc"><b>${t}</b><div class="ct-f">${f.map(x => `<span>${tex(x, true)}</span>`).join('')}</div><p class="sub">${giai(k)}</p></div>`).join('');

// Đổi một chương trong ly-thuyet.js sang HTML, cách viết ghi ở đầu tệp đó
function lyThuyet(ch) {
  const chu = s => giai(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const LOAI = [
    [/^- /, ds => `<ul>${ds.map(d => `<li class="muc">${chu(d)}</li>`).join('')}</ul>`],
    [/^\|/, ds => `<div class="muc bang-lt"><table>${ds.map((d, i) => `<tr>${d.replace(/\|\s*$/, '').split('|').map(o => i ? `<td>${chu(o.trim())}</td>` : `<th>${chu(o.trim())}</th>`).join('')}</tr>`).join('')}</table></div>`],
    [/^## /, ds => ds.map(d => `<h4>${chu(d)}</h4>`).join('')],
    [/^\? /, ds => `<div class="muc hoi"><b>${chu(ds[0])}</b><ul>${ds.slice(1).map(d => `<li>${chu(d.slice(2))}</li>`).join('')}</ul></div>`],
    [/^@ /, ds => `<div class="muc hoi"><b>${chu(ds[0])}</b><ol>${ds.slice(1).map(d => `<li>${chu(d.slice(2))}</li>`).join('')}</ol></div>`]
  ];
  const nhom = [];
  for (const d of LY_THUYET[ch - 1].trim().split('\n')) {
    const loai = LOAI.find(([re]) => re.test(d)), cuoi = nhom.at(-1);
    if (d.startsWith('> ')) cuoi.ds.push(d);
    else if (!loai) nhom.push({ ds: [] });
    else if (cuoi?.loai === loai && !/^[?@] /.test(d)) cuoi.ds.push(d.replace(loai[0], ''));
    else nhom.push({ loai, ds: [d.replace(loai[0], '')] });
  }
  return nhom.map(n => n.loai ? n.loai[1](n.ds) : '').join('')
    + `<p class="tiep"><button type="button" class="lk" data-den="cc-ct" data-ch="${ch}">Xem công thức chương ${ch}</button><a href="on-tap.html?c=${ch}">Làm câu hỏi chương ${ch}</a></p>`;
}

document.body.insertAdjacentHTML('beforeend',
  hopChuong('cc-lt', 'Lý thuyết', 'trạm ẩn, chuyển giao', lyThuyet)
  + hopChuong('cc-ct', 'Tổng hợp công thức', 'Shannon, suy hao', cacCongThuc)
  + hop('cc-mt', 'Máy tính <small>bố cục fx-580VN X</small>', MAY_TINH()));

const lt = $('cc-lt'), ct = $('cc-ct'), mt = $('cc-mt');
const nut = d => document.querySelector(`[data-mo="${d.id}"]`);
const dong = d => { if (d.open) { d.close(); nut(d).setAttribute('aria-expanded', 'false'); } };
function mo(d) {
  // Lý thuyết và công thức dùng chung chỗ bên trái; màn hình hẹp thì mỗi lúc chỉ mở một popup
  const hep = matchMedia('(max-width: 1000px)').matches;
  for (const k of [lt, ct, mt]) if (k !== d && (hep || (k !== mt && d !== mt))) dong(k);
  if (!d.open) d.show();
  nut(d).setAttribute('aria-expanded', 'true');
  (d === mt ? $('mt-bt') : d.querySelector('.ct-ds')).focus();
}
for (const d of [lt, ct, mt]) {
  nut(d).onclick = () => d.open ? dong(d) : mo(d);
  d.querySelector('[data-dong]').onclick = () => { dong(d); nut(d).focus(); };
  d.addEventListener('keydown', e => { if (e.key === 'Escape') { dong(d); nut(d).focus(); } });
}

/* Lọc theo chương và tìm theo chữ, không cần gõ dấu. Trả về hàm mở đúng một chương. */
const boDau = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').replace(/[–−]/g, '-').toLowerCase();
function boLoc(d) {
  const chon = d.querySelector('select'), tim = d.querySelector('input'), ds = d.querySelector('.ct-ds');
  const muc = [...d.querySelectorAll('.muc')].map(el => {
    const ch = el.closest('[data-chuong]');
    return { el, ch: ch.dataset.chuong, chu: boDau(ch.querySelector('h3').textContent + ' ' + el.textContent) };
  });
  const loc = () => {
    const tu = boDau(tim.value).split(/\s+/).filter(Boolean);
    for (const m of muc) m.el.hidden = !tu.every(t => m.chu.includes(t)) || (chon.value !== '0' && m.ch !== chon.value);
    d.querySelectorAll('[data-chuong]').forEach(c => { c.hidden = !c.querySelector('.muc:not([hidden])'); });
    d.querySelectorAll('h4, .tiep').forEach(h => { h.hidden = tu.length > 0; });
    d.querySelector('.trong').hidden = muc.some(m => !m.el.hidden);
    ds.scrollTop = 0;
  };
  const den = ch => { chon.value = ch; tim.value = ''; loc(); };
  chon.onchange = () => den(chon.value);
  tim.oninput = () => { chon.value = '0'; loc(); };   // tìm thì tìm trong mọi chương
  return den;
}
const denChuong = { 'cc-lt': boLoc(lt), 'cc-ct': boLoc(ct) };
// Nút ở nơi khác mở popup tại một chương: <button data-den="cc-lt" data-ch="8">
document.addEventListener('click', e => {
  const b = e.target.closest('[data-den]');
  if (b) { denChuong[b.dataset.den](b.dataset.ch); mo($(b.dataset.den)); }
});
// Ở trang mô phỏng thì mở sẵn chương của trang đó
const trang = PAGES.find(p => p.f === location.pathname.split('/').pop());
if (trang) for (const den of Object.values(denChuong)) den(parseInt(trang.ch.slice(7)));

/* ---------- Máy tính ----------
   Bố cục và cách bấm theo Casio fx-580VN X, chỉ giữ các phím dùng trong môn.
   Biểu thức là một "hàng": mảng các mục. Mục là chuỗi (một chữ số, "log(", "{A}") hoặc khuôn { k, o } có các ô con,
   mỗi ô lại là một hàng. Khi tính thì đổi cả cây thành chữ rồi đưa cho tinh(). */
const bt = $('mt-bt'), kq = $('mt-kq'), manPhu = $('mt-phu'), docKq = $('mt-doc');
const dat = { rad: false, tp: false }, bien = {}, lich = [];
try { Object.assign(dat, JSON.parse(localStorage.getItem('mkd-mt'))); } catch { /* không đọc được thì dùng mặc định */ }
let goc = [], tro = { h: goc, i: 0 }, xong = null, sai = null, ans = 0, che = '', phu = '', xemLich = 0;
let hoi = null, nhomDoi = -1;   // hoi: đang hỏi giá trị biến cho CALC hoặc SOLVE { giu: biểu thức gốc, ds: các biến, giai }

const laySo = m => /^[\d,.]$/.test(m);
const laHau = m => m?.k === 'mu' || ['²', '³', '⁻¹', '!', '%'].includes(m);   // đứng sau và gắn vào số trước nó
const VIET = { '⁻': '-', '²': '↑(2)', '³': '↑(3)', '⁻¹': '↑(-1)' };
function thanhChu(h) {
  if (!h.length) throw loi('Còn ô chưa điền');
  const s = h.map(m => {
    if (typeof m === 'string') return VIET[m] ?? m;
    const [a, b] = m.o.map(thanhChu);
    return { ps: `((${a})/(${b}))`, can: `√(${a})`, canN: `canbac(${a}; ${b})`, mu: `↑(${a})`, logc: `log(${b}; ${a})`, abs: `abs(${a})` }[m.k];
  }).join('');
  if (/(^|[^\d,.])⏨|⏨(?![-−+]?\d)|⏨[-−+]?\d+⏨/.test(s)) throw loi('Phím ×10ˣ phải nằm giữa hai số, ví dụ 2,4×10ˣ9');
  return s.replace(/⏨/g, 'E').replace(/\{.\}|exp|[xy]/g, m => m.length > 1 ? m : `{${m}}`);   // x gõ từ bàn phím
}

/* Vẽ */
const NHAN = { '⏨': '<small>×10</small>', '⁻': '-', '⁻¹': '<sup>−1</sup>', '²': '<sup>2</sup>', '³': '<sup>3</sup>', 'nPr': '<b>P</b>', 'nCr': '<b>C</b>', 'arcsin(': 'sin<sup>−1</sup>(', 'arccos(': 'cos<sup>−1</sup>(', 'arctan(': 'tan<sup>−1</sup>(' };
const veChu = m => NHAN[m] ?? (m[0] === '⟦' ? `<small class="dv">${DOI[m[1]][1][m.slice(3, -1)].ten}</small>` : /^\{.\}$/.test(m) ? `<i>${m[1]}</i>` : m.replace(/[&<]/g, c => ({ '&': '&amp;', '<': '&lt;' })[c]));
const CAN = '<svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12 L3 10 L6 19 L10 .8" vector-effect="non-scaling-stroke"/></svg>';
const khung = (k, o) => ({
  ps: () => `<span class="ps"><span>${o[0]}</span><span>${o[1]}</span></span>`, can: () => `<span class="can">${CAN}<span>${o[0]}</span></span>`,
  canN: () => `<span class="nho-tren">${o[0]}</span><span class="can">${CAN}<span>${o[1]}</span></span>`, mu: () => `<span class="mu">${o[0]}</span>`,
  logc: () => `log<span class="nho-duoi">${o[0]}</span>(${o[1]})`, abs: () => `<span class="tri">${o[0]}</span>`
})[k]();
let cho = [];   // mọi chỗ đặt được con trỏ, theo thứ tự từ trái sang phải
function veHang(h) {
  const con = i => { cho.push({ h, i }); return !xong && !sai && tro.h === h && tro.i === i ? '<span class="tro"></span>' : ''; };
  let s = con(0);
  h.forEach((m, i) => {
    const p = cho.length - 1;
    s += typeof m === 'string' ? `<span data-p="${p}">${veChu(m)}</span>` : `<span data-p="${p}"${m.k === 'mu' && typeof h[i - 1] === 'object' ? ' class="cao"' : ''}>${khung(m.k, m.o.map(veHang))}</span>`;
    s += con(i + 1);
  });
  return `<span class="hang">${h.length ? s : `<span class="rong" data-p="${cho.length - 1}"></span>${s}`}</span>`;
}

// Phân số tối giản bằng v (mẫu tới 9999), không có thì trả về undefined
function phanSo(v) {
  let x = Math.abs(v), [p0, q0, p1, q1] = [0, 1, 1, 0];
  if (Number.isInteger(v) || x > 1e6 || x < 1e-6) return;
  for (let y = x; ;) {
    const a = Math.floor(y);
    [p0, q0, p1, q1] = [p1, q1, a * p1 + p0, a * q1 + q0];
    if (q1 > 9999) return;
    if (Math.abs(p1 / q1 - x) <= 1e-13 * x) return q1 > 1 ? [p1, q1] : undefined;
    y = 1 / (y - a);
  }
}
function veSo(v) {
  const am = v < 0 ? '−' : '', ps = xong.kieu === 'ps' && phanSo(v);
  if (ps) return [`${am}${khung('ps', ps)}`, `${am}${ps[0]}/${ps[1]}`];
  let s = hienSo(v);
  if (xong.kieu === 'eng') s = `${hienSo(+(v / 10 ** xong.e).toPrecision(10))} × 10<sup>${String(xong.e).replace('-', '−')}</sup>`;
  return [s, s.replace('<sup>', '^').replace('</sup>', '')];
}
function ve() {
  cho = [];
  bt.innerHTML = (hoi ? `<span class="hoi-bien"><i>${hoi.ds[0]}</i> =</span>` : '') + veHang(goc);
  mt.querySelector('.mt-lcd').dataset.phu = phu;
  let doc = '';
  kq.className = sai ? 'loi' : '';
  if (sai) { kq.innerHTML = `<b>${sai.ten || (sai.toan ? 'Math ERROR' : 'Syntax ERROR')}</b>${sai.message}`; doc = sai.message; }
  else if (hoi) {
    const [b] = hoi.ds, dau = hoi.giai && hoi.ds.length === 1;
    kq.innerHTML = `<small>${dau ? 'Giá trị đầu, bấm = để giải' : 'Nhập số rồi bấm ='}</small>${hienSo(bien[b] || 0)}`;
    doc = `${b} bằng bao nhiêu? Đang là ${hienSo(bien[b] || 0)}`;
  } else if (xong) {
    const [html, chu] = veSo(xong.v), g = xong.giai;
    kq.innerHTML = g ? `<div class="nghiem"><span><i>${g.an}</i> =</span><span>${html}</span></div><small>L−R = ${hienSo(g.lr)}${g.khac.length ? `<span>Nghiệm khác: ${g.khac.map(hienSo).join('; ')}</span>` : ''}</small>` : html;
    doc = (g ? g.an + ' ' : '') + '= ' + chu;
  }
  else kq.textContent = '';
  if (docKq.textContent !== doc) docKq.textContent = doc;
  try { bt.dataset.bt = goc.length ? thanhChu(goc) : ''; } catch { bt.dataset.bt = '?'; }
  bt.setAttribute('aria-valuetext', bt.dataset.bt);
  for (const [k, bat] of Object.entries({ S: che === 'S', A: che === 'A', STO: che === 'STO', M: !!bien.M, D: !dat.rad, R: dat.rad })) mt.querySelector(`[data-den-bao="${k}"]`).hidden = !bat;
  mt.querySelectorAll('[data-che]').forEach(b => b.setAttribute('aria-pressed', che === b.dataset.che));
  manPhu.hidden = !phu;
  if (phu === 'dat') manPhu.innerHTML = [['1', 'Góc: độ (D)', !dat.rad], ['2', 'Góc: radian (R)', dat.rad], ['3', 'Kết quả: phân số', !dat.tp], ['4', 'Kết quả: số thập phân', dat.tp]].map(([n, t, c]) => `<button type="button" data-chon="${n}" aria-pressed="${c}">${n}: ${t}</button>`).join('');
  if (phu === 'doi') manPhu.innerHTML = (nhomDoi < 0 ? DOI.map(n => n[0]) : DOI[nhomDoi][1].map(n => n.ten)).map((t, i) => `<button type="button" data-chon="${SO_MUC[i]}">${SO_MUC[i]}: ${t}</button>`).join('');
  if (phu === 'nho') manPhu.innerHTML = [...'ABCDEFMxy'].map(b => `<button type="button" data-chon="{${b}}">${b} = ${hienSo(+(bien[b] || 0).toPrecision(6))}</button>`).join('');
  // Kéo khung theo con trỏ khi biểu thức dài hoặc cao hơn màn hình
  const t = bt.querySelector('.tro'), k = bt.getBoundingClientRect(), r = t?.getBoundingClientRect();
  if (!t) { if (xong) bt.scrollLeft = 0; return; }
  if (r.right > k.right - 8) bt.scrollLeft += r.right - k.right + 24; else if (r.left < k.left + 4) bt.scrollLeft -= k.left - r.left + 24;
  if (r.bottom > k.bottom) bt.scrollTop += r.bottom - k.bottom; else if (r.top < k.top) bt.scrollTop -= k.top - r.top;
}

const SO_MUC = '1234567890AB';
/* Sửa biểu thức */
const moi = (h = []) => { goc = h; tro = { h: goc, i: goc.length }; xong = sai = null; xemLich = 0; };
function them(m, o) {
  tro.h.splice(tro.i, 0, m);
  tro = o === undefined ? { h: tro.h, i: tro.i + 1 } : { h: m.o[o], i: m.o[o].length };
}
// Vừa ra kết quả: bấm phép tính thì tính tiếp từ Ans, bấm phím khác thì sang phép mới
function chuanBi(noiTiep) { if (xong) moi(noiTiep ? ['Ans'] : []); sai = null; }
function chen(m) {
  chuanBi(['+', '−', '×', '÷', '⏨', 'nPr', 'nCr', '^', '*', '/', '-', '='].includes(m) || m[0] === '⟦' || laHau(m));
  them(m);
}
// Phần đứng ngay trước con trỏ, để phím phân số lấy làm tử số
function layTruoc() {
  const h = tro.h;
  let j = tro.i;
  while (j && laHau(h[j - 1])) j--;
  if (laySo(h[j - 1])) while (j && laySo(h[j - 1])) j--;
  else if (h[j - 1] === ')') { let sau = 0; do { j--; sau += h[j] === ')' ? 1 : /\($/.test(h[j]) ? -1 : 0; } while (j && sau); if (sau) j = tro.i; }
  else if (typeof h[j - 1] === 'object' || /^(\{.\}|Ans|π|e|x)$/.test(h[j - 1])) j--;
  else j = tro.i;
  const lay = h.splice(j, tro.i - j);
  tro.i = j;
  return lay;
}
const KHUON = {
  ps() { chuanBi(true); const tu = layTruoc(); them({ k: 'ps', o: [tu, []] }, tu.length ? 1 : 0); },
  can() { chuanBi(); them({ k: 'can', o: [[]] }, 0); },
  can3() { chuanBi(); them({ k: 'canN', o: [['3'], []] }, 1); },
  canN() { chuanBi(true); const n = layTruoc(); them({ k: 'canN', o: [n, []] }, n.length ? 1 : 0); },
  mu() { chuanBi(true); them({ k: 'mu', o: [[]] }, 0); },
  logc() { chuanBi(); them({ k: 'logc', o: [[], []] }, 0); },
  abs() { chuanBi(); them({ k: 'abs', o: [[]] }, 0); },
  muoi() { chuanBi(); if (laySo(tro.h[tro.i - 1])) them('×'); them('1'); them('0'); KHUON.mu(); },   // 2 rồi 10^■ là 2×10^■, không phải 210^■
  emu() { chuanBi(); them('e'); KHUON.mu(); }
};
// Khuôn đang chứa hàng h: { h: hàng ngoài, i: vị trí, m: khuôn, o: ô thứ mấy }
function chaCua(h, trong = goc) {
  for (let i = 0; i < trong.length; i++) if (trong[i].o) for (let o = 0; o < trong[i].o.length; o++) {
    if (trong[i].o[o] === h) return { h: trong, i, m: trong[i], o };
    const c = chaCua(h, trong[i].o[o]);
    if (c) return c;
  }
}
function xoa() {
  if (xong) { xong = null; tro = { h: goc, i: goc.length }; }
  sai = null;
  const { h, i } = tro, m = h[i - 1];
  if (!i) {   // đầu một ô: bỏ khuôn, giữ lại những gì đã gõ
    const c = chaCua(h);
    if (!c) return;
    c.h.splice(c.i, 1, ...c.m.o.flat());
    tro = { h: c.h, i: c.i + c.m.o.slice(0, c.o).flat().length };
  } else if (typeof m === 'object' && m.o.some(o => o.length)) tro = { h: m.o.at(-1), i: m.o.at(-1).length };
  else { h.splice(i - 1, 1); tro.i--; }
}
function di(huong) {
  if (xong || sai) {   // sau kết quả: ◀ về cuối, ▶ về đầu biểu thức để sửa
    if (huong === 'len' || huong === 'xuong') return xemLai(huong === 'len' ? 1 : -1);
    if (xong) tro = { h: goc, i: huong === 'trai' ? goc.length : 0 };
    xong = sai = null;
    return;
  }
  const p = cho.findIndex(c => c.h === tro.h && c.i === tro.i);
  if (huong === 'trai' || huong === 'phai') {
    tro = { ...(cho[p + (huong === 'trai' ? -1 : 1)] || cho[huong === 'trai' ? cho.length - 1 : 0]) };
    return;
  }
  for (let c = chaCua(tro.h); c; c = chaCua(c.h)) if (c.m.k === 'ps' && c.o === (huong === 'len' ? 1 : 0)) {
    const o = c.m.o[1 - c.o];
    tro = { h: o, i: o.length };
    return;
  }
  xemLai(huong === 'len' ? 1 : -1);
}
function xemLai(b) {
  const n = xemLich + b, c = lich[lich.length - n];
  if (!c || hoi) return;
  moi(structuredClone(c.h));
  xemLich = n;
  xong = { v: c.v, giai: c.giai, kieu: dat.tp ? 'tp' : 'ps' };
}
function tinhRa(kieu) {
  if (hoi) return traLoi();
  if (!goc.length) return;
  try {
    const s = thanhChu(goc);
    if (s.includes('=')) return giai1();
    raKetQua(tinh(s, ans, !dat.rad, bien), kieu);
    return true;
  } catch (e) { xong = null; sai = e; }
}
function raKetQua(v, kieu, giai) {
  ans = v; xong = { v, giai, kieu: kieu || (dat.tp ? 'tp' : 'ps') }; sai = null; xemLich = 1;
  lich.push({ h: structuredClone(goc), v, giai });
  if (lich.length > 30) lich.shift();
}
// Các biến có trong biểu thức, và ẩn cần tìm: x nếu có, không thì biến duy nhất
const cacBien = s => [...new Set([...s.matchAll(/\{(.)\}/g)].map(m => m[1]))].sort();
function anCua(s) {
  const b = cacBien(s);
  if (!b.length) throw loi('Chưa có ẩn. Bấm phím x ở chỗ cần tìm');
  if (!b.includes('x') && b.length > 1) throw loi('Có nhiều biến. Dùng x cho ẩn cần tìm');
  return b.includes('x') ? 'x' : b[0];
}
// Giải phương trình đang gõ. Không có dấu = thì coi vế phải là 0
function giai1(x0 = 0) {
  try {
    const s = thanhChu(goc), ve2 = s.split('=');
    if (ve2.length > 2 || ve2.length - 1 !== goc.filter(m => m === '=').length) throw loi('Phương trình chỉ có một dấu =, nằm ngoài phân số, căn và số mũ');
    if (ve2.some(v => !v.trim())) throw loi('Còn thiếu một vế của phương trình');
    const an = anCua(s), g = giaiPT(ve2[0], ve2[1] ?? '0', an, x0, bien, ans, !dat.rad);
    bien[an] = g.v;
    raKetQua(g.v, '', { an, lr: g.lr, khac: g.khac });
    return true;
  } catch (e) { xong = null; sai = e; }
}
// CALC và SOLVE: hỏi lần lượt giá trị từng biến, bấm = để giữ giá trị cũ
function batDauHoi(giai) {
  if (hoi || !goc.length) return;
  try {
    const s = thanhChu(goc);
    giai ||= s.includes('=');
    const an = giai && anCua(s), ds = cacBien(s).filter(b => b !== an);
    if (an) ds.push(an);
    if (!ds.length) return tinhRa();
    const giu = goc;
    moi();
    hoi = { giu, ds, giai };
  } catch (e) { xong = null; sai = e; }
}
function traLoi() {
  try { if (goc.length) bien[hoi.ds[0]] = tinh(thanhChu(goc), ans, !dat.rad, bien); } catch (e) { sai = e; return; }
  const { giu, ds, giai } = hoi, b = ds.shift();
  if (ds.length) return moi();
  hoi = null;
  moi(giu);
  if (giai) giai1(bien[b] || 0); else tinhRa();
}
function thoiHoi() { const h = hoi?.giu; hoi = null; moi(h); }
function luu(b, viec) {   // STO, M+, M−: chưa bấm = thì tính luôn
  if (hoi) return;
  if (!xong && !tinhRa()) return;
  bien[b] = viec ? (bien[b] || 0) + viec * xong.v : xong.v;
}
const LENH = {
  shift: () => { che = che === 'S' ? '' : 'S'; }, alpha: () => { che = che === 'A' ? '' : 'A'; },
  menu: () => { phu = phu ? '' : 'dat'; }, on: () => { hoi = null; moi(); phu = ''; }, off: () => dong(mt),
  trai: () => di('trai'), phai: () => di('phai'), len: () => di('len'), xuong: () => di('xuong'),
  del: xoa, ac: thoiHoi, calc: () => batDauHoi(), solve: () => batDauHoi(true), conv: () => { phu = 'doi'; nhomDoi = -1; }, bang: () => tinhRa(), xapXi: () => tinhRa('tp'),
  sto: () => { che = 'STO'; }, nho: () => { phu = 'nho'; }, cong: () => luu('M', 1), tru: () => luu('M', -1),
  sd: () => { if (xong) xong.kieu = xong.kieu === 'ps' && phanSo(xong.v) ? 'tp' : 'ps'; },
  eng: () => doiEng(-3), engTrai: () => doiEng(3)
};
// Số mũ là bội của 3 (kilo, mega, mili). Bấm tiếp thì dời dấu phẩy 3 chữ số
function doiEng(b) {
  if (!xong || !xong.v) return;
  const e = xong.kieu === 'eng' ? xong.e + b : Math.floor(Math.log10(Math.abs(xong.v)) / 3 + 1e-12) * 3 + (b > 0 ? 3 : 0);
  const a = Math.abs(xong.v / 10 ** e);
  if (a < 1e10 && a >= 1e-4) xong = { v: xong.v, kieu: 'eng', e };
}
function chonPhu(c) {
  if (phu === 'dat' && '1234'.includes(c)) {
    if (c < 3) dat.rad = c === '2'; else dat.tp = c === '4';
    try { localStorage.setItem('mkd-mt', JSON.stringify(dat)); } catch { /* không lưu được thì chỉ dùng trong lần này */ }
    if (xong && c > 2) xong.kieu = dat.tp ? 'tp' : 'ps';
  } else if (phu === 'nho' && c[0] === '{') chen(c);
  else if (phu === 'doi') {
    const i = SO_MUC.indexOf(c);
    if (nhomDoi < 0) { if (DOI[i]) nhomDoi = i; return; }
    if (!DOI[nhomDoi][1][i]) return;
    chen(`⟦${nhomDoi}.${i}⟧`);
  }
  else return;
  phu = '';
}
function lam(viec) {
  if (viec[0] !== ':') return chen(viec);
  const v = viec.slice(1);
  (LENH[v] || KHUON[v])();
}
function bam(i) {
  const [, , , , viec, vang, chuDo] = PHIM[i], cu = che;
  if (![':shift', ':alpha'].includes(viec)) che = '';
  const ten = chuDo === '=' ? '' : chuDo || (viec === '{x}' ? 'x' : '');
  if (cu === 'STO' && ten) luu(ten);
  else if (phu && !(cu === 'S' && vang) && ![':menu', ':on'].includes(viec)) {
    if (phu === 'nho' && ten) chonPhu(`{${ten}}`); else if (/^\d$/.test(viec)) chonPhu(viec); else if (phu === 'doi' && 'AB'.includes(chuDo || '-')) chonPhu(chuDo); else phu = '';
  } else if (cu === 'S' && vang) lam(vang);
  else if (cu === 'A' && chuDo) chen('e='.includes(chuDo) ? chuDo : `{${chuDo}}`);
  else lam(viec);
  ve();
}
const may = mt.querySelector('.mt-may');
may.addEventListener('pointerdown', e => { if (e.target.closest('button')) e.preventDefault(); });   // giữ tiêu điểm ở màn hình
may.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.chon) { chonPhu(b.dataset.chon); ve(); } else bam(+b.dataset.phim);
  if (e.detail && mt.open) bt.focus({ preventScroll: true });
});
// Chạm vào biểu thức để đặt con trỏ
bt.addEventListener('click', e => {
  const m = e.target.closest('[data-p]');
  let c = { h: goc, i: goc.length };
  if (m) {
    const r = m.getBoundingClientRect(), d = cho[+m.dataset.p];
    c = { h: d.h, i: Math.min(d.h.length, d.i + (e.clientX > r.left + r.width / 2 ? 1 : 0)) };
  }
  xong = sai = null; tro = c; ve();
});
const PHIM_THAT = { Enter: ':bang', '=': ':bang', Backspace: ':del', Delete: ':ac', ArrowLeft: ':trai', ArrowRight: ':phai', ArrowUp: ':len', ArrowDown: ':xuong', '^': ':mu', '*': '×', '/': '÷', '-': '−', '.': ',' };
bt.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || !(PHIM_THAT[e.key] || /^[\p{L}\d+(),;!%π√² ]$/u.test(e.key))) return;
  e.preventDefault();
  che = '';
  if (phu) { if (/^\d$/.test(e.key)) chonPhu(e.key); else phu = ''; }
  else if (e.key === '=' && !hoi && !goc.includes('=') && /[xy]/.test(bt.dataset.bt) && !xong) chen('=');   // đang gõ phương trình
  else lam(PHIM_THAT[e.key] || e.key);
  ve();
});
document.addEventListener('paste', e => {
  if (document.activeElement !== bt) return;
  e.preventDefault();
  chuanBi();
  const chu = e.clipboardData.getData('text').trim().slice(0, 200).replace(/\s+/g, ' ').replace(/(sin|cos|tan)⁻¹/g, 'arc$1');
  for (const c of chu.match(/⁻¹|./gu) || []) them(c);
  ve();
});
document.addEventListener('copy', e => {
  if (document.activeElement !== bt || !xong || String(getSelection())) return;
  e.preventDefault();
  e.clipboardData.setData('text/plain', docKq.textContent.slice(2).replace(/\u00a0/g, ''));
});
ve();

// Cho trang bài tính và trang thẻ ghi nhớ dùng chung
window.CONG_CU = { CONG_THUC, tex, giai, tinh: s => tinh(s, 0, true) };
})();
