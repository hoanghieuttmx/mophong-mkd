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

/* ---------- Máy tính ----------
   Tự đọc biểu thức, không dùng eval. Lỗi do gõ chưa xong có cờ dang = true để lúc đang gõ không báo đỏ. */
const loi = (s, dang) => Object.assign(new Error(s), { dang });
const HAM = /arctan|arcsin|arccos|atan|asin|acos|tan⁻¹|sin⁻¹|cos⁻¹|sqrt|log|lg|ln|sin|cos|tan|abs|exp|√/iy;
const NGUOC = { tan: 'arctan', sin: 'arcsin', cos: 'arccos' };

function tachTu(s) {
  s = s.replace(/[−–]/g, '-').replace(/[×·⋅]/g, '*').replace(/[÷:]/g, '/').replace(/²/g, '^2').replace(/³/g, '^3').replace(/log₂/gi, 'log_2').replace(/log₁₀/gi, 'log_10');
  const ds = [];
  let i = 0, m;
  const khop = re => { re.lastIndex = i; m = re.exec(s); if (m) i = re.lastIndex; return m; };
  while (i < s.length) {
    if (khop(/\s+/y)) continue;
    // 10 000 viết cách hàng nghìn vẫn là một số; phẩy và chấm đều là dấu thập phân
    if (khop(/(?:\d{1,3}(?:\s\d{3})+(?!\d)|\d+)(?:[.,]\d+)?(?:e[+-]?\d+)?|[.,]\d+(?:e[+-]?\d+)?/iy)) ds.push({ so: +m[0].replace(/\s/g, '').replace(',', '.') });
    // log2(8), log_2 8, log2 8 là cơ số 2; còn log2 đứng một mình là log của 2
    else if (khop(/log(?:_(\d+)|(\d+)(?=\s*\()|(2|10)(?=\s+[\d.,πa-z√]))/iy)) ds.push({ ham: 'log', coSo: +(m[1] || m[2] || m[3]) });
    else if (khop(HAM)) {
      const h = m[0].toLowerCase();
      ds.push({ ham: h === 'lg' ? 'log' : h === '√' ? 'sqrt' : h.endsWith('⁻¹') ? NGUOC[h.slice(0, 3)] : /^a(tan|sin|cos)$/.test(h) ? 'arc' + h.slice(1) : h });
    }
    else if (khop(/ans|pi|π|e/iy)) ds.push({ hang: m[0].toLowerCase().replace('pi', 'π') });
    else if (khop(/[-+*/^()!;,]/y)) ds.push({ dau: m[0] === ',' ? ';' : m[0] });
    else throw loi(`Không hiểu “${s.slice(i).match(/^[\p{L}\d]+|^./u)[0]}”`);
  }
  return ds;
}

function tinh(bieuThuc, ans, theoDo) {
  const tk = tachTu(bieuThuc);
  let i = 0;
  const la = d => tk[i]?.dau === d;
  const an = d => la(d) && !!++i;
  const goc = theoDo ? Math.PI / 180 : 1;
  const lamTron0 = v => Math.abs(v) < 1e-14 ? 0 : v;
  const log = (x, coSo) => {
    if (x <= 0) throw loi('Chỉ lấy được logarit của số dương');
    if (coSo === undefined || coSo === 10) return Math.log10(x);
    if (coSo <= 0 || coSo === 1) throw loi('Cơ số logarit phải dương và khác 1');
    return coSo === 2 ? Math.log2(x) : Math.log(x) / Math.log(coSo);
  };
  const cung = (f, ten) => x => { if (Math.abs(x) > 1) throw loi(`${ten} chỉ nhận số từ −1 đến 1`); return f(x) / goc; };
  const F = {
    log, ln: x => log(x, Math.E), exp: Math.exp, abs: Math.abs,
    sqrt: x => { if (x < 0) throw loi('Không lấy được căn của số âm'); return Math.sqrt(x); },
    sin: x => lamTron0(Math.sin(x * goc)), cos: x => lamTron0(Math.cos(x * goc)),
    tan: x => { const c = F.cos(x); if (!c) throw loi('tan không xác định tại góc này'); return F.sin(x) / c; },
    arctan: x => Math.atan(x) / goc, arcsin: cung(Math.asin, 'arcsin'), arccos: cung(Math.acos, 'arccos')
  };
  const dongNgoac = () => { if (i < tk.length && !an(')')) throw loi('Thiếu dấu )'); };   // thiếu ngoặc đóng ở cuối thì tự đóng

  function tong() {
    let v = tich();
    for (;;) { if (an('+')) v += tich(); else if (an('-')) v -= tich(); else return v; }
  }
  function tich() {
    let hamTran = tranKe(), v = motNgoi(), sauChia = false;
    for (;;) {
      if (an('*')) { hamTran = tranKe(); v *= motNgoi(); sauChia = false; }
      else if (an('/')) { hamTran = tranKe(); const m = motNgoi(); if (!m) throw loi('Không chia được cho 0'); v /= m; sauChia = true; }
      else if (tk[i] && (!tk[i].dau || la('('))) {   // nhân ngầm: 2π, 10log(5), 3(4)
        if (tk[i].so !== undefined && tk[i - 1].so !== undefined) throw loi('Thiếu phép tính giữa hai số');
        if (sauChia) throw loi('Chưa rõ mẫu số gồm những gì. Hãy thêm ngoặc, ví dụ 1/(2π)');
        if (hamTran) throw loi('Hãy đặt ngoặc cho phần nằm trong hàm, ví dụ log(2π)');
        hamTran = tranKe(); v *= motNgoi();
      } else return v;
    }
  }
  const tranKe = () => !!tk[i]?.ham && tk[i + 1]?.dau !== '(';   // hàm viết không ngoặc, như log 2
  function motNgoi() { return an('-') ? -motNgoi() : an('+') ? motNgoi() : luyThua(); }
  function luyThua() {
    const v = giaiThua();
    if (!an('^')) return v;
    const m = motNgoi();
    if (!v && m < 0) throw loi('Không chia được cho 0');
    const r = v ** m;
    if (isNaN(r)) throw loi('Số âm không có luỹ thừa lẻ như vậy');
    return r;
  }
  function giaiThua() {
    let v = goc1();
    while (an('!')) {
      if (v < 0 || !Number.isInteger(v)) throw loi('Giai thừa chỉ nhận số nguyên không âm');
      let r = 1;
      for (let k = 2; k <= v && r < Infinity; k++) r *= k;
      v = r;
    }
    return v;
  }
  function goc1() {
    const t = tk[i++];
    if (!t) throw loi('Biểu thức chưa đủ', true);
    if (t.so !== undefined) return t.so;
    if (t.hang) return { π: Math.PI, e: Math.E, ans }[t.hang];
    if (t.dau === '(') { const v = tong(); dongNgoac(); return v; }
    if (!t.ham) { i--; throw loi(i ? `Thừa hoặc đặt sai dấu “${t.dau}”` : `Biểu thức không bắt đầu bằng “${t.dau}” được`, true); }
    if (!an('(')) return F[t.ham](motNgoi(), t.coSo);
    const x = tong();
    let coSo = t.coSo;
    if (t.ham === 'log' && coSo === undefined && an(';')) coSo = tong();
    dongNgoac();
    return F[t.ham](x, coSo);
  }
  const v = tong();
  if (i < tk.length) throw loi(la(';') ? 'Dấu ; chỉ dùng trong log(x; cơ số)' : la(')') ? 'Thừa dấu )' : 'Biểu thức sai');
  if (!isFinite(v)) throw loi('Kết quả quá lớn');
  return v;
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
// [nhãn, chữ chèn vào, tên đọc]. Dấu | trong chữ chèn là chỗ đặt con trỏ.
const PHIM = [
  ['log', 'log(', 'log cơ số 10'], ['ln', 'ln(', 'log tự nhiên'], ['log<sub>2</sub>', 'log₂(', 'log cơ số 2'], ['log<sub>a</sub>', 'log(|; )', 'log cơ số bất kỳ'], ['√', '√(', 'căn bậc hai'],
  ['x<sup>2</sup>', '^2', 'bình phương'], ['x<sup>y</sup>', '^', 'luỹ thừa'], ['10<sup>x</sup>', '10^(', '10 mũ x'], ['x!', '!', 'giai thừa'], ['π', 'π', 'pi'],
  ['sin', 'sin('], ['cos', 'cos('], ['tan', 'tan('], ['tan<sup>−1</sup>', 'arctan(', 'arctan'], ['e', 'e', 'số e'],
  ['(', '(', 'mở ngoặc'], [')', ')', 'đóng ngoặc'], [';', '; ', 'chấm phẩy'], ['Ans', 'Ans', 'kết quả trước'], ['×10<sup>n</sup>', 'E', 'nhân 10 mũ n'],
  ['7', '7'], ['8', '8'], ['9', '9'], ['⌫', '', 'xoá một ký tự'], ['AC', '', 'xoá hết'],
  ['4', '4'], ['5', '5'], ['6', '6'], ['×', '×', 'nhân'], ['÷', '÷', 'chia'],
  ['1', '1'], ['2', '2'], ['3', '3'], ['+', '+', 'cộng'], ['−', '−', 'trừ'],
  ['0', '0'], [',', ',', 'dấu phẩy thập phân'], ['=', '', 'bằng']
];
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
  + hop('cc-mt', 'Máy tính', `
    <input type="text" id="mt-bt" inputmode="none" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Biểu thức" placeholder="Ví dụ: 10log(4)">
    <div id="mt-kq" role="status"></div>
    <div class="mt-phim">${PHIM.map(([n, , ten], i) => `<button type="button" data-phim="${i}" ${ten ? `aria-label="${ten}" title="${ten}"` : ''}${n === '=' ? ' class="bang"' : ''}>${n}</button>`).join('')}</div>
    <div class="mt-goc"><span>Góc tính theo</span><label><input type="radio" name="mt-goc" value="do" checked> độ</label><label><input type="radio" name="mt-goc" value="rad"> radian</label></div>
    <details><summary>Cách gõ</summary><ul class="sub"><li>log là cơ số 10, ln là cơ số e.</li><li>Cơ số khác: log(8; 2) = 3. Ngăn bằng dấu chấm phẩy.</li><li>Dấu phẩy và dấu chấm đều là dấu thập phân.</li><li>2,4E9 nghĩa là 2,4 × 10<sup>9</sup>.</li><li>Nhấn Enter để tính, Esc để đóng.</li></ul></details>`));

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

/* Máy tính */
const bt = $('mt-bt'), kq = $('mt-kq');
let ans = 0, vuaTinh = false;
const theoDo = () => mt.querySelector('[name=mt-goc]:checked').value === 'do';
function hien(chot) {
  kq.className = '';
  if (!bt.value.trim()) { kq.textContent = ''; return; }
  try {
    const v = tinh(bt.value, ans, theoDo());
    kq.innerHTML = '= ' + hienSo(v);
    if (chot) { ans = v; vuaTinh = true; bt.select(); }
    else kq.className = 'tam';
  } catch (e) {
    kq.textContent = chot || !e.dang ? e.message : '…';
    kq.className = chot ? 'loi' : 'tam';
    if (!chot && !e.dang) kq.classList.add('nho');
  }
}
function chen(chu) {
  // Vừa bấm = xong: bấm phép tính thì tính tiếp từ kết quả, bấm phím khác thì sang phép mới
  if (vuaTinh) { bt.value = /^[+−×÷^!]/.test(chu) ? 'Ans' : ''; bt.setSelectionRange(bt.value.length, bt.value.length); }
  const [dau, sau = ''] = chu.split('|'), tu = bt.selectionStart;
  // log(8|; ) đã có sẵn dấu ; thì bấm ; chỉ nhảy qua nó
  if (chu === '; ' && bt.value.startsWith('; ', tu)) return bt.setSelectionRange(tu + 2, tu + 2);
  const nhan = chu === '10^(' && /\d$/.test(bt.value.slice(0, tu)) ? '×' : '';   // 2 rồi 10^x là 2×10^x, không phải 210^x
  bt.setRangeText(nhan + dau + sau, tu, bt.selectionEnd, 'end');
  bt.setSelectionRange(tu + nhan.length + dau.length, tu + nhan.length + dau.length);
}
function bam(i) {
  const [n, chu] = PHIM[i];
  if (n === '=') return hien(true);
  if (n === 'AC') bt.value = '';
  else if (n === '⌫') {
    // Xoá cả tên hàm một lần: "log(" mất hết chứ không mất từng chữ
    const cuoi = bt.selectionEnd, tu = bt.selectionStart < cuoi ? bt.selectionStart
      : cuoi - (bt.value.slice(0, cuoi).match(/(?:arctan|log₂|log|ln|sin|cos|tan|√)\($|Ans$|; $|.$/)?.[0].length || 0);
    bt.setRangeText('', tu, cuoi, 'end');
  } else chen(chu);
  vuaTinh = false;
  hien();
}
const khungPhim = mt.querySelector('.mt-phim');
khungPhim.addEventListener('pointerdown', e => e.preventDefault());   // giữ con trỏ trong ô biểu thức
khungPhim.addEventListener('click', e => { const b = e.target.closest('[data-phim]'); if (b) bam(+b.dataset.phim); });
bt.addEventListener('keydown', e => {
  if (e.key === 'Enter' || (e.key === '=' && !e.ctrlKey)) { e.preventDefault(); hien(true); }
  // Sau khi ra kết quả, gõ phép tính trên bàn phím cũng tính tiếp từ kết quả
  else if (vuaTinh && /^[-+*/^!]$/.test(e.key) && !e.ctrlKey) { bt.value = 'Ans'; vuaTinh = false; }
});
bt.addEventListener('input', () => { vuaTinh = false; hien(); });
mt.querySelector('.mt-goc').onchange = () => hien();

// Cho trang bài tính và trang thẻ ghi nhớ dùng chung
window.CONG_CU = { CONG_THUC, tex, giai, tinh: s => tinh(s, 0, true) };
})();
