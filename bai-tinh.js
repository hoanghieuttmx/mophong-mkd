// Các dạng bài tính của bai-tinh.html. Mỗi dạng có hai hàm:
//   ra():  chọn ngẫu nhiên số liệu p
//   lam(p): trả về { de, goi: [công thức], hoi: [ô trả lời], giai: [các bước] }
// Ô trả lời: { t: tên đại lượng, dv: đơn vị, dung: đáp số, nham: [[số sai hay gặp, lý do]], le: sai số tuyệt đối cho phép }.
// Không ghi le thì cho lệch 2%. Mức dB, dBm cho lệch 0,5; số nguyên phải đúng hẳn (le: 0).
const mot = ds => ds[Math.floor(Math.random() * ds.length)];
const khoang = (a, b, buoc = 1) => +(a + buoc * Math.floor(Math.random() * ((b - a) / buoc + 1))).toFixed(6);
// Viết số kiểu Việt Nam với n chữ số có nghĩa; số rất nhỏ viết dạng a × 10^n
function vi(v, n = 4) {
  if (v && Math.abs(v) < 1e-3) { const [a, b] = v.toExponential(2).split('e'); return `${String(+a).replace('.', ',').replace('-', '−')} × 10^${String(+b).replace('-', '−')}`; }
  const [ng, le] = String(+v.toPrecision(Math.max(n, String(Math.trunc(Math.abs(v))).length))).split('.');
  return ((ng.replace('-', '').length > 4 ? ng.replace(/\B(?=(\d{3})+$)/g, '\u00a0') : ng) + (le ? ',' + le : '')).replace('-', '−');
}
const lg = Math.log10, DB = .5;
const cap = v => v < 0 ? `(${vi(v)})` : vi(v); // số âm đặt trong ngoặc khi đứng sau dấu cộng, trừ
const QAM = { 2: 'BPSK', 4: 'QPSK', 16: '16-QAM', 64: '64-QAM', 256: '256-QAM' }, MA = { '1/2': 1 / 2, '2/3': 2 / 3, '3/4': 3 / 4, '5/6': 5 / 6 };

const DANG = {
  ber: { ch: 1, ten: 'Bit lỗi và khung lỗi',
    ra: () => ({ L: mot([250, 500, 800, 1000, 1250, 1500]), a: mot([1, 2, 5]), e: mot([4, 5, 6]) }),
    lam({ L, a, e }) {
      const p = a * 10 ** -e, n = 8 * L, dung = (1 - p) ** n;
      return { de: `Khung dài ${vi(L)} byte đi qua kênh có tỉ lệ lỗi bit BER = ${a === 1 ? '' : a + ' × '}10^−${e}. Tính số bit lỗi trung bình mỗi khung và xác suất khung bị lỗi.`,
        goi: ['1 byte = 8 bit', 'Số bit lỗi trung bình = L × p', 'P(khung lỗi) = 1 − (1 − p)^L, với L tính bằng bit'],
        hoi: [{ t: 'Số bit lỗi trung bình', dv: 'bit', dung: n * p, nham: [[L * p, 'Bạn chưa đổi byte ra bit.']] },
          { t: 'Xác suất khung lỗi', dv: '%', dung: (1 - dung) * 100, nham: [[dung * 100, 'Đây là xác suất khung đúng. Lấy 100% trừ đi.'], [(1 - (1 - p) ** L) * 100, 'Bạn chưa đổi byte ra bit.'], [1 - dung, 'Đổi ra phần trăm: nhân với 100.']] }],
        giai: [`L = ${vi(L)} × 8 = ${vi(n)} bit.`, `Số bit lỗi trung bình = ${vi(n)} × ${vi(p)} = ${vi(n * p)}.`, `Khung đúng: (1 − p)^L = ${vi(dung)}. Khung lỗi: 1 − ${vi(dung)} = ${vi((1 - dung) * 100)}%.`] };
    } },
  song: { ch: 2, ten: 'Bước sóng, ăng-ten, lệch pha',
    ra: () => ({ f: mot([.7, .9, 1.8, 2.1, 2.4, 2.6, 3.5, 5, 5.8, 6, 10, 28]), k: mot([.1, .125, .2, .25, .3, .4, .5, .75]) }),
    lam({ f, k }) {
      const dt = +(k / f).toPrecision(2), l = 30 / f;
      return { de: `Sóng có tần số ${vi(f)} GHz. Tính bước sóng và chiều dài ăng-ten phần tư sóng. Một bản sao tới trễ ${vi(dt)} ns thì lệch pha bao nhiêu độ?`,
        goi: ['λ = c/f, hoặc λ (cm) = 30/f (GHz)', 'Ăng-ten phần tư sóng dài λ/4', 'Δφ = 360° × f × Δt'],
        hoi: [{ t: 'Bước sóng', dv: 'cm', dung: l, nham: [[l / 100, 'Số này tính bằng mét. Đề hỏi xentimét.'], [l * 10, 'Số này tính bằng milimét.']] }, { t: 'Ăng-ten λ/4', dv: 'cm', dung: l / 4, nham: [[l / 2, 'Đây là λ/2. Phần tư sóng là λ/4.']] },
          { t: 'Độ lệch pha', dv: '°', dung: 360 * f * dt, nham: [[2 * Math.PI * f * dt, 'Số này tính bằng radian. Đề hỏi độ.']] }],
        giai: [`λ = 30/${vi(f)} = ${vi(l)} cm.`, `λ/4 = ${vi(l / 4)} cm.`, `Δφ = 360° × ${vi(f)} × ${vi(dt)} = ${vi(360 * f * dt)}° (GHz nhân ns thì các luỹ thừa của 10 triệt tiêu).`] };
    } },
  shannon: { ch: 3, ten: 'Shannon và tốc độ điều chế',
    ra: () => ({ B: mot([5, 10, 20, 40, 80]), S: khoang(11, 30), M: mot([4, 16, 64, 256]), r: mot(Object.keys(MA)) }),
    lam({ B, S, M, r }) {
      const s = 10 ** (S / 10), C = B * Math.log2(1 + s), b = Math.log2(M), R = B * b * MA[r];
      return { de: `Kênh rộng ${B} MHz có SNR = ${S} dB. Tính SNR theo số lần và dung lượng Shannon. Hệ thống gửi ${B} Mbaud bằng ${QAM[M]} mã ${r} thì tốc độ dữ liệu là bao nhiêu?`,
        goi: ['SNR (số lần) = 10^(SNR_dB/10)', 'C = B log_2(1 + SNR)', 'R = R_s × log_2 M × tỉ lệ mã'],
        hoi: [{ t: 'SNR', dv: 'lần', dung: s }, { t: 'Dung lượng Shannon', dv: 'Mbit/s', dung: C, nham: [[B * Math.log2(1 + S), 'Bạn thay thẳng số dB vào công thức. Phải đổi ra số lần trước.'], [B * lg(1 + s), 'Bạn dùng log cơ số 10. Công thức Shannon dùng log cơ số 2.']] },
          { t: 'Tốc độ dữ liệu', dv: 'Mbit/s', dung: R, nham: [[B * b, 'Bạn chưa nhân tỉ lệ mã.'], [B * M * MA[r], 'Mỗi ký hiệu mang log_2 M bit, không phải M bit.']] }],
        giai: [`SNR = 10^(${vi(S / 10)}) ≈ ${vi(s)} lần.`, `C = ${B} × log_2(1 + ${vi(s)}) ≈ ${vi(C)} Mbit/s.`, `R = ${B} × ${b} × ${r} = ${vi(R)} Mbit/s, ${R < C ? 'dưới trần Shannon nên về lý thuyết chạy được.' : 'vượt trần Shannon nên không thể chạy đúng.'}`] };
    } },
  eirp: { ch: 4, ten: 'Đổi dBm và tính EIRP',
    ra: () => ({ P: mot([50, 100, 200, 250, 400, 500, 1000, 2000]), G: khoang(3, 16), l: mot([5, 10, 15, 20]), a: mot([.2, .3, .4]) }),
    lam({ P, G, l, a }) {
      const p = 10 * lg(P), c = l * a, E = p - c + G;
      return { de: `Máy phát ${vi(P)} mW nối với ăng-ten ${G} dBi qua ${l} m cáp, mỗi mét cáp mất ${vi(a)} dB. Tính công suất phát theo dBm, rồi EIRP theo dBm và theo mW.`,
        goi: ['P (dBm) = 10 log(P tính bằng mW)', 'EIRP = P_t − suy hao cáp + độ lợi', 'P (mW) = 10^(dBm/10)'],
        hoi: [{ t: 'Công suất phát', dv: 'dBm', dung: p, le: DB, nham: [[p - 30, 'Đây là dBW. Muốn ra dBm thì cộng thêm 30.'], [2 * p, 'Công suất dùng 10 log, không phải 20 log.']] }, { t: 'EIRP', dv: 'dBm', dung: E, le: DB, nham: [[p + G, 'Bạn quên trừ suy hao cáp.'], [p - c - G, 'Độ lợi ăng-ten phải cộng vào.'], [p + c + G, 'Suy hao cáp phải trừ đi.']] },
          { t: 'EIRP', dv: 'mW', dung: 10 ** (E / 10), le: 10 ** (E / 10) * .05, nham: [[10 ** (E / 10) / 1000, 'Số này tính bằng W. Đề hỏi mW.']] }],
        giai: [`P = 10 log ${vi(P)} ≈ ${vi(p)} dBm.`, `Cáp mất ${l} × ${vi(a)} = ${vi(c)} dB.`, `EIRP = ${vi(p)} − ${vi(c)} + ${G} ≈ ${vi(E)} dBm.`, `10^(${vi(E / 10)}) ≈ ${vi(10 ** (E / 10))} mW.`] };
    } },
  fspl: { ch: 5, ten: 'Suy hao tự do và độ dự trữ',
    ra: () => ({ f: mot([.9, 1.8, 2.4, 3.5, 5, 5.8]), d: mot([50, 100, 200, 300, 500, 1000, 2000]), P: khoang(15, 30), Gt: khoang(2, 15), Gr: khoang(0, 6), S: -khoang(70, 95) }),
    lam({ f, d, P, Gt, Gr, S }) {
      const L = 20 * lg(f * 1e9) + 20 * lg(d) - 147.56, r = P + Gt + Gr - L;
      return { de: `Liên kết ${vi(f)} GHz dài ${vi(d)} m trong không gian tự do. Máy phát ${P} dBm, ăng-ten phát ${Gt} dBi, ăng-ten thu ${Gr} dBi, độ nhạy ${vi(S)} dBm. Tính suy hao, công suất thu và độ dự trữ.`,
        goi: ['L = 20 log f + 20 log d − 147,56 (f tính bằng Hz, d tính bằng m)', 'P_r = P_t + G_t + G_r − L', 'Độ dự trữ = P_r − độ nhạy'],
        hoi: [{ t: 'Suy hao', dv: 'dB', dung: L, le: DB, nham: [[L - 180, 'Bạn để f theo GHz. Công thức này cần f tính bằng Hz.'], [L - 60, 'Bạn để f theo MHz. Công thức này cần f tính bằng Hz.'], [(L + 147.56) / 2 - 147.56, 'Suy hao tự do dùng 20 log, không phải 10 log.']] },
          { t: 'Công suất thu', dv: 'dBm', dung: r, le: DB, nham: [[P - L, 'Bạn quên cộng độ lợi hai ăng-ten.'], [P + Gt - L, 'Bạn quên độ lợi ăng-ten thu.'], [-r, 'Sai dấu: công suất thu là P_t + G_t + G_r − L.']] }, { t: 'Độ dự trữ', dv: 'dB', dung: r - S, le: DB, nham: [[S - r, 'Đảo lại: lấy công suất thu trừ độ nhạy.'], [r + S, 'Trừ một số âm là cộng: P_r − (−S) = P_r + S.']] }],
        giai: [`L = 20 log(${vi(f)} × 10^9) + 20 log ${vi(d)} − 147,56 ≈ ${vi(L)} dB.`, `P_r = ${P} + ${Gt} + ${Gr} − ${vi(L)} ≈ ${vi(r)} dBm.`, `Dự trữ = ${vi(r)} − (${vi(S)}) ≈ ${vi(r - S)} dB${r < S ? ', âm nên không liên lạc được.' : '.'}`] };
    } },
  mun: { ch: 5, ten: 'Số mũ suy hao và tầm phủ',
    ra: () => ({ L0: mot([40, 43, 46]), n: mot([2.5, 3, 3.5, 4]), d: mot([10, 20, 50, 100, 200]), Lm: khoang(95, 125) }),
    lam({ L0, n, d, Lm }) {
      const L = L0 + 10 * n * lg(d), x = 10 ** ((Lm - L0) / (10 * n));
      return { de: `Suy hao đo được ở 1 m là ${L0} dB, môi trường có số mũ n = ${vi(n)}. Tính suy hao ở ${d} m. Nếu liên kết chịu được suy hao tối đa ${Lm} dB thì tầm phủ là bao nhiêu mét?`,
        goi: ['L(d) = L_0 + 10n log(d/d_0)', 'd = d_0 × 10^((L − L_0)/(10n))'],
        hoi: [{ t: `Suy hao ở ${d} m`, dv: 'dB', dung: L, le: DB, nham: [[L0 + 20 * lg(d), 'Bạn dùng n = 2. Thay n của đề vào 10n log d.'], [L - L0, 'Bạn quên cộng suy hao ở mốc 1 m.']] }, { t: 'Tầm phủ', dv: 'm', dung: x, le: x * .04, nham: [[10 ** ((Lm - L0) / 20), 'Bạn dùng n = 2. Thay n của đề vào.'], [10 ** (Lm / (10 * n)), 'Bạn quên trừ L_0.']] }],
        giai: [`L(${d}) = ${L0} + ${vi(10 * n)} log ${d} ≈ ${vi(L)} dB.`, `log d = (${Lm} − ${L0})/${vi(10 * n)} ≈ ${vi((Lm - L0) / (10 * n))}.`, `d = 10^(${vi((Lm - L0) / (10 * n))}) ≈ ${vi(x)} m.`] };
    } },
  vong: { ch: 6, ten: 'Trễ, ISI và băng thông kết hợp',
    ra: () => ({ d: mot([15, 30, 45, 60, 90, 120, 150, 240]), T: mot([1, 2, 3.2, 4, 5]) }),
    lam({ d, T }) {
      const t = d / .3, k = t / (T * 1000) * 100;
      return { de: `Tiếng vọng đi dài hơn đường thẳng ${d} m. Ký hiệu dài ${vi(T)} µs. Tính độ trễ, phần ký hiệu bị đè và băng thông kết hợp của kênh.`,
        goi: ['τ = ΔL/c', 'Tỉ lệ chồng lấn = τ/T_s', 'B_c ≈ 1/τ'],
        hoi: [{ t: 'Độ trễ', dv: 'ns', dung: t, nham: [[t / 1000, 'Số này tính bằng µs. Đề hỏi ns.']] }, { t: 'Phần bị đè', dv: '%', dung: k, nham: [[k / 100, 'Đổi ra phần trăm: nhân với 100.']] }, { t: 'Băng thông kết hợp', dv: 'MHz', dung: 1000 / t, nham: [[1 / t, 'Với τ tính bằng ns thì 1/τ ra GHz. Nhân 1000 để ra MHz.']] }],
        giai: [`τ = ${d}/(3 × 10^8) = ${vi(t)} ns.`, `Tỉ lệ = ${vi(t)}/${vi(T * 1000)} ≈ ${vi(k)}%.`, `B_c ≈ 1/(${vi(t)} ns) ≈ ${vi(1000 / t)} MHz. Tín hiệu rộng hơn mức này thì gặp fading chọn lọc.`] };
    } },
  doppler: { ch: 6, ten: 'Độ dịch Doppler',
    ra: () => ({ v: mot([3.6, 18, 36, 54, 72, 90, 108, 144, 300]), f: mot([.9, 1.8, 2.1, 2.4, 2.6, 3.5, 5, 28]) }),
    lam({ v, f }) {
      const m = v / 3.6, l = .3 / f, D = m / l;
      return { de: `Xe chạy ${vi(v)} km/h, dùng sóng ${vi(f)} GHz. Tính tốc độ theo m/s, bước sóng và độ dịch Doppler lớn nhất.`,
        goi: ['m/s = km/h chia 3,6', 'λ = c/f', 'f_D = v/λ'],
        hoi: [{ t: 'Tốc độ', dv: 'm/s', dung: m, nham: [[v * 3.6, 'Đổi km/h ra m/s thì chia 3,6, không nhân.']] }, { t: 'Bước sóng', dv: 'cm', dung: l * 100, nham: [[l, 'Số này tính bằng mét. Đề hỏi xentimét.']] }, { t: 'Độ dịch Doppler', dv: 'Hz', dung: D, nham: [[v / l, 'Bạn chưa đổi km/h ra m/s.'], [D / 100, 'Đổi bước sóng ra mét trước khi chia.']] }],
        giai: [`v = ${vi(v)}/3,6 = ${vi(m)} m/s.`, `λ = 0,3/${vi(f)} = ${vi(l * 100)} cm.`, `f_D = ${vi(m)}/${vi(l)} ≈ ${vi(D)} Hz.`] };
    } },
  mrc: { ch: 7, ten: 'Phân tập chọn lọc và MRC',
    ra: () => { const h = () => [khoang(1, 4), mot([-1, 1]) * khoang(1, 4)]; let a = h(), b = h(); while (a[0] ** 2 + a[1] ** 2 === b[0] ** 2 + b[1] ** 2) b = h(); return { a, b }; },
    lam({ a, b }) {
      const viet = ([x, y]) => `${x} ${y < 0 ? '−' : '+'} ${Math.abs(y) === 1 ? '' : Math.abs(y)}j`, A = a[0] ** 2 + a[1] ** 2, B = b[0] ** 2 + b[1] ** 2, m = Math.max(A, B), db = 10 * lg((A + B) / m);
      return { de: `Máy thu có hai ăng-ten với hệ số kênh h_1 = ${viet(a)} và h_2 = ${viet(b)}, nhiễu hai nhánh như nhau. Tính hệ số công suất khi dùng phân tập chọn lọc, khi dùng MRC, và MRC lợi hơn bao nhiêu dB.`,
        goi: ['|h|² = phần thực² + phần ảo²', 'Chọn lọc: lấy |h|² lớn nhất', 'MRC: cộng các |h|²', 'Lợi = 10 log(tỉ số hai kết quả)'],
        hoi: [{ t: 'Chọn lọc', dv: '', dung: m, le: 0, nham: [[Math.min(A, B), 'Chọn lọc lấy nhánh mạnh nhất.'], [A + B, 'Cộng cả hai nhánh là MRC.']] }, { t: 'MRC', dv: '', dung: A + B, le: 0, nham: [[(a[0] + b[0]) ** 2 + (a[1] + b[1]) ** 2, 'Đây là cộng thẳng hai tín hiệu. MRC xoay về cùng pha rồi mới cộng, nên cộng các |h|².']] }, { t: 'MRC lợi hơn', dv: 'dB', dung: db, le: .06, nham: [[2 * db, 'Đây là tỉ số công suất nên dùng 10 log.'], [(A + B) / m, 'Đây là số lần. Đổi ra dB bằng 10 log.']] }],
        giai: [`|h_1|² = ${a[0]}² + ${Math.abs(a[1])}² = ${A}; |h_2|² = ${b[0]}² + ${Math.abs(b[1])}² = ${B}.`, `Chọn lọc lấy ${m}.`, `MRC: ${A} + ${B} = ${A + B}.`, `10 log(${A + B}/${m}) ≈ ${vi(db)} dB.`] };
    } },
  ofdm: { ch: 8, ten: 'Thông số và tốc độ OFDM',
    ra: () => { const [B, D, n, cp] = mot([[20, 312.5, 48, [.8]], [20, 312.5, 52, [.4, .8]], [40, 312.5, 108, [.4, .8]], [80, 312.5, 234, [.4, .8]], [20, 78.125, 234, [.8, 1.6, 3.2]], [40, 78.125, 468, [.8, 1.6, 3.2]], [80, 78.125, 980, [.8, 1.6, 3.2]]]); return { B, D, n, cp: mot(cp), M: mot([4, 16, 64]), r: mot(['1/2', '3/4']), s: mot([1, 1, 2, 4]) }; },
    lam({ B, D, n, cp, M, r, s }) {
      const N = B * 1000 / D, T = 1000 / D, b = Math.log2(M), R = n * b * MA[r] * s / (T + cp);
      return { de: `Kênh OFDM rộng ${B} MHz, khoảng cách sóng mang con ${vi(D, 6)} kHz, CP dài ${vi(cp)} µs, có ${n} sóng mang con dữ liệu. Dùng ${QAM[M]} mã ${r}, ${s} luồng. Tính tổng số sóng mang con, phần có ích của ký hiệu và tốc độ dữ liệu.`,
        goi: ['N = B/Δf', 'T = 1/Δf', 'R = số sóng mang con dữ liệu × log_2 M × tỉ lệ mã × số luồng/(T + T_CP)'],
        hoi: [{ t: 'Tổng số sóng mang con', dv: '', dung: N, le: 0, nham: [[n, 'Đây chỉ là số sóng mang con chở dữ liệu.']] }, { t: 'Phần có ích', dv: 'µs', dung: T, nham: [[T + cp, 'Bạn đã cộng CP. Phần có ích chỉ là 1/Δf.']] },
          { t: 'Tốc độ dữ liệu', dv: 'Mbit/s', dung: R, nham: [[R * (T + cp) / T, 'Bạn quên cộng CP vào độ dài ký hiệu.'], [R / MA[r], 'Bạn quên nhân tỉ lệ mã.'], [R / s, 'Bạn quên nhân số luồng.'], [R / n * N, 'Chỉ tính sóng mang con chở dữ liệu, không lấy tổng số.']].filter(x => x[0] !== R) }],
        giai: [`N = ${vi(B * 1000)}/${vi(D, 6)} = ${N}.`, `T = 1/${vi(D, 6)} kHz = ${vi(T)} µs, cả ký hiệu dài ${vi(T + cp)} µs.`, `R = ${n} × ${b} × ${r}${s > 1 ? ' × ' + s : ''}/${vi(T + cp)} µs ≈ ${vi(R)} Mbit/s.`] };
    } },
  cp: { ch: 8, ten: 'Chọn số sóng mang con theo trải trễ',
    ra: () => ({ B: mot([5, 10, 20, 40]), t: mot([.2, .4, .5, .8, 1, 2, 4]), a: mot([4, 8, 16]) }),
    lam({ B, t, a }) {
      const x = t * B * a, N = 2 ** Math.ceil(Math.log2(x) - 1e-9), T = N / B;
      return { de: `Thiết kế OFDM cho kênh ${B} MHz có trải trễ ${vi(t)} µs, CP bằng 1/${a} phần có ích. Chọn số sóng mang con N là luỹ thừa của 2 nhỏ nhất. Tính N, độ dài CP và hiệu suất thời gian.`,
        goi: ['T_CP = αT phải ít nhất bằng τ', 'T = N/B, suy ra N ≥ τB/α', 'Hiệu suất = T/(T + T_CP)'],
        hoi: [{ t: 'N', dv: '', dung: N, le: 0, nham: x === N ? [] : [[x, 'Đây là giới hạn dưới. Làm tròn lên luỹ thừa của 2.'], [N / 2, 'N này còn nhỏ hơn τB/α. Phải làm tròn lên.']] }, { t: 'Độ dài CP', dv: 'µs', dung: T / a, nham: [[T, 'Đây là phần có ích T. CP chỉ bằng một phần của nó.'], [t, 'Tính lại theo N đã chọn: CP = αN/B.']].filter(y => Math.abs(y[0] - T / a) > 1e-9) }, { t: 'Hiệu suất thời gian', dv: '%', dung: a / (a + 1) * 100, le: .3, nham: [[(1 - 1 / a) * 100, 'Mẫu số là cả ký hiệu T + T_CP, không phải T.']] }],
        giai: [`N ≥ ${vi(t)} × ${B} × ${a} = ${vi(x)}, chọn N = ${N}.`, `T = ${N}/${B} = ${vi(T)} µs, CP = ${vi(T)}/${a} = ${vi(T / a)} µs, đủ che ${vi(t)} µs.`, `Hiệu suất = ${vi(T)}/${vi(T + T / a)} ≈ ${vi(a / (a + 1) * 100)}%.`] };
    } },
  cdma: { ch: 9, ten: 'Giải mã CDMA',
    ra: () => { const W = [[1, 1, 1, 1], [1, -1, 1, -1], [1, 1, -1, -1], [1, -1, -1, 1]], i = khoang(0, 3), j = (i + khoang(1, 3)) % 4; let x, y; do { x = mot([1, -1, 1, -1, 0]); y = mot([1, -1, 1, -1, 0]); } while (!x && !y); return { A: W[i], B: W[j], x, y }; },
    lam({ A, B, x, y }) {
      const d = A.map((a, i) => a * x + B[i] * y), v = c => `(${c.map(k => vi(k)).join('; ')})`, bit = s => s > 0 ? 'gửi bit 1' : s < 0 ? 'gửi bit 0' : 'không phát', nhan = c => d.map((k, i) => cap(k * c[i])).join(' + ');
      return { de: `Mã của A là ${v(A)}, mã của B là ${v(B)}. Bit 1 gửi đúng mã, bit 0 gửi mã đảo, không phát thì là 0. Trạm gốc thu được ${v(d)}. Tính tương quan của tín hiệu thu với mã A và với mã B, rồi tự kết luận mỗi máy gửi gì.`,
        goi: ['Nhân từng chip thu được với chip của mã, rồi cộng lại', '+4 là bit 1, −4 là bit 0, 0 là không phát'],
        hoi: [{ t: 'Tương quan với mã A', dv: '', dung: 4 * x, le: 0, nham: x ? [[-4 * x, 'Sai dấu. Kiểm tra lại từng tích.'], [x, 'Đừng chia cho 4: đề hỏi tổng các tích.']] : [] }, { t: 'Tương quan với mã B', dv: '', dung: 4 * y, le: 0, nham: y ? [[-4 * y, 'Sai dấu. Kiểm tra lại từng tích.'], [y, 'Đừng chia cho 4: đề hỏi tổng các tích.']] : [] }],
        giai: [`Với mã A: ${nhan(A)} = ${vi(4 * x)}, A ${bit(x)}.`, `Với mã B: ${nhan(B)} = ${vi(4 * y)}, B ${bit(y)}.`] };
    } },
  traipho: { ch: 9, ten: 'Hệ số trải phổ và độ lợi xử lý',
    ra: () => ({ c: mot([1.2288, 3.84, 7.68]), k: khoang(2, 9) }),
    lam({ c, k }) {
      const F = 2 ** k, R = c * 1000 / F, g = 10 * lg(F);
      return { de: `Hệ CDMA có tốc độ chip ${vi(c, 5)} Mchip/s, hệ số trải phổ SF = ${F}. Tính tốc độ ký hiệu và độ lợi xử lý.`,
        goi: ['Tốc độ ký hiệu = tốc độ chip/SF', 'Độ lợi xử lý = 10 log SF'],
        hoi: [{ t: 'Tốc độ ký hiệu', dv: 'ksym/s', dung: R, nham: [[R / 1000, 'Số này tính bằng Msym/s. Đề hỏi ksym/s.'], [R * 1000, 'Số này tính bằng sym/s. Đề hỏi ksym/s.']] }, { t: 'Độ lợi xử lý', dv: 'dB', dung: g, le: DB, nham: [[2 * g, 'Dùng 10 log, không phải 20 log.'], [k, 'Đây là log_2 SF. Độ lợi dùng 10 log cơ số 10.']] }],
        giai: [`R_s = ${vi(c * 1000, 6)}/${F} = ${vi(R)} ksym/s.`, `G = 10 log ${F} ≈ ${vi(g)} dB.`] };
    } },
  wifi: { ch: 10, ten: 'Thông lượng 802.11a',
    ra: () => ({ R: mot([6, 12, 24, 36, 48, 54]), L: mot([100, 200, 500, 1000, 1500]), b: khoang(0, 15) }),
    lam({ R, L, b }) {
      const D = 20 + 8 * (L + 34) / R, T = 34 + 9 * b + D + 16 + 25, th = 8 * L / T;
      return { de: `Mạng 802.11a có SIFS 16 µs, khe 9 µs, phần đầu PHY 20 µs, ACK 25 µs, mỗi khung thêm 34 byte. Trạm rút được ${b} khe, gửi ${vi(L)} byte dữ liệu ở ${R} Mbit/s. Tính DIFS, thời gian phát khung DATA (kể cả phần đầu PHY) và thông lượng.`,
        goi: ['DIFS = SIFS + 2 × khe', 't_DATA = t_PHY + 8(L + 34)/R', 'Tổng = DIFS + số khe × khe + t_DATA + SIFS + t_ACK', 'Thông lượng = 8L/tổng'],
        hoi: [{ t: 'DIFS', dv: 'µs', dung: 34, le: 0, nham: [[25, 'DIFS cộng hai khe, không phải một.']] }, { t: 'Thời gian khung DATA', dv: 'µs', dung: D, le: 5, nham: [[20 + 8 * L / R, 'Bạn quên cộng 34 byte.'], [D - 20, 'Bạn quên phần đầu PHY 20 µs.'], [20 + (L + 34) / R, 'Bạn chưa đổi byte ra bit.']] },
          { t: 'Thông lượng', dv: 'Mbit/s', dung: th, nham: [[8 * (L + 34) / T, 'Chỉ tính dữ liệu có ích, không tính 34 byte thêm.'], [8 * L / D, 'Chia cho tổng thời gian, gồm cả DIFS, lùi, SIFS và ACK.'], [8 * L / (T - 9 * b), 'Bạn quên thời gian đếm lùi.']].filter(x => x[0] !== th) }],
        giai: ['DIFS = 16 + 2 × 9 = 34 µs.', `t_DATA = 20 + 8 × ${vi(L + 34)}/${R} ≈ ${vi(D)} µs.`, `Tổng = 34 + ${b} × 9 + ${vi(D)} + 16 + 25 ≈ ${vi(T)} µs.`, `Thông lượng = ${vi(8 * L)}/${vi(T)} ≈ ${vi(th)} Mbit/s, bằng ${vi(th / R * 100, 2)}% của ${R} Mbit/s.`] };
    } },
  aloha: { ch: 10, ten: 'Thông lượng ALOHA',
    ra: () => ({ N: mot([10, 20, 25, 40, 50]), k: mot([1, 2, 4, 5]), m: mot([2, 4, 5, 8]) }),
    lam({ N, k, m }) {
      const G = N * k * m / 1000, p = G * Math.exp(-2 * G) * 100, s = G * Math.exp(-G) * 100;
      return { de: `Có ${N} trạm, mỗi trạm cố gửi ${k} khung mỗi giây, mỗi khung dài ${m} ms. Tính tải đưa vào G và thông lượng của ALOHA thuần, của slotted ALOHA (theo phần trăm).`,
        goi: ['G = số trạm × số khung mỗi giây × độ dài khung (giây)', 'ALOHA thuần: S = G e^(−2G)', 'Slotted: S = G e^(−G)'],
        hoi: [{ t: 'Tải G', dv: '', dung: G, nham: [[G * 1000, 'Đổi độ dài khung từ ms ra giây.']] }, { t: 'ALOHA thuần', dv: '%', dung: p, le: p * .01, nham: [[s, 'Đây là slotted. ALOHA thuần có số mũ −2G.'], [p / 100, 'Đổi ra phần trăm: nhân với 100.']] }, { t: 'Slotted ALOHA', dv: '%', dung: s, le: s * .01, nham: [[p, 'Đây là ALOHA thuần. Slotted có số mũ −G.'], [s / 100, 'Đổi ra phần trăm: nhân với 100.']] }],
        giai: [`G = ${N} × ${k} × ${vi(m / 1000)} = ${vi(G)}.`, `Thuần: ${vi(G)} × e^(−${vi(2 * G)}) ≈ ${vi(p)}%.`, `Slotted: ${vi(G)} × e^(−${vi(G)}) ≈ ${vi(s)}%.`] };
    } },
  cum: { ch: 11, ten: 'Chọn cỡ cụm N theo C/I',
    ra: () => ({ c: khoang(10, 20), i: mot([1, 6]), R: mot([.5, 1, 1.5, 2, 3]), k: mot([15, 20, 30, 40, 50]) }),
    lam({ c, i, R, k }) {
      const x = Math.sqrt(i * 10 ** (c / 10)) / 3, N = [1, 3, 4, 7, 9, 12, 13, 16, 19, 21].find(n => n >= x - 1e-9), K = k * N, D = R * Math.sqrt(3 * N);
      return { de: `Hệ thống có ${vi(K)} kênh, ô bán kính ${vi(R)} km, cần C/I ít nhất ${c} dB, số mũ suy hao n = 4, tính ${i} ô gây nhiễu. Tìm cỡ cụm N nhỏ nhất, số kênh mỗi ô và khoảng cách hai ô đồng kênh gần nhất.`,
        goi: ['C/I = (3N)^(n/2)/i_0, với i_0 là số ô gây nhiễu', 'N phải có dạng i² + ij + j²: 1, 3, 4, 7, 9, 12, 13…', 'Kênh mỗi ô = K/N, D = R√(3N)'],
        hoi: [{ t: 'Cỡ cụm N', dv: '', dung: N, le: 0, nham: [[Math.ceil(x), 'Số này không có dạng i² + ij + j². Lấy giá trị hợp lệ kế tiếp.'], [[1, 3, 4, 7, 9, 12, 13, 16, 19, 21].find(n => n >= Math.sqrt((7 - i) * 10 ** (c / 10)) / 3), `Đề cho ${i} ô gây nhiễu, hãy kiểm tra lại số ô bạn đã dùng.`]].filter(y => y[0] !== N) }, { t: 'Số kênh mỗi ô', dv: 'kênh', dung: k, le: 0 }, { t: 'Khoảng cách D', dv: 'km', dung: D, nham: [[R * Math.sqrt(N), 'D = R√(3N), bạn thiếu số 3 trong căn.'], [3 * N * R, 'Bạn quên lấy căn.']] }],
        giai: [`${c} dB ≈ ${vi(10 ** (c / 10))} lần. (3N)²${i > 1 ? '/' + i : ''} ≥ ${vi(10 ** (c / 10))}, suy ra N ≥ ${vi(x)}.`, `Giá trị hợp lệ nhỏ nhất là N = ${N}.`, `Mỗi ô có ${vi(K)}/${N} = ${k} kênh.`, `D = ${vi(R)} × √${3 * N} ≈ ${vi(D)} km.`] };
    } },
  erlang: { ch: 11, ten: 'Lưu lượng Erlang và số thuê bao',
    ra: () => ({ k: mot([[10, 5.08], [20, 13.2], [30, 21.9], [40, 31], [50, 40.3], [60, 49.6]]), g: mot([1, 2, 3]), s: mot([60, 90, 120, 180]), o: mot([4, 7, 10, 20]) }),
    lam({ k: [C, A], g, s, o }) {
      const a = g * s / 3600, n = Math.floor(A / a + 1e-9);
      return { de: `Mỗi thuê bao gọi trung bình ${g} cuộc mỗi giờ, mỗi cuộc ${s} giây. Mỗi ô có ${C} kênh, chịu được ${vi(A)} Erlang ở mức nghẽn 2%. Tính lưu lượng mỗi thuê bao, số thuê bao mỗi ô, và số thuê bao của mạng ${o} ô.`,
        goi: ['A = số cuộc mỗi giờ × thời gian giữ (giờ)', 'Số thuê bao mỗi ô = tải ô chịu được/tải mỗi thuê bao'],
        hoi: [{ t: 'Mỗi thuê bao', dv: 'Erlang', dung: a, le: a * .03, nham: [[g * s, 'Số giây gọi mỗi giờ phải chia cho 3600.'], [g * s / 60, 'Đưa về cùng đơn vị giờ: chia cho 3600.']] }, { t: 'Thuê bao mỗi ô', dv: 'thuê bao', dung: n, nham: [[C / a, 'Dùng tải chịu được theo bảng Erlang B, không dùng số kênh.']] }, { t: 'Cả mạng', dv: 'thuê bao', dung: n * o }],
        giai: [`A = ${g} × ${s}/3600 = ${vi(a)} Erlang.`, `Mỗi ô: ${vi(A)}/${vi(a)} ≈ ${vi(n)} thuê bao.`, `Cả mạng: ${o} × ${vi(n)} = ${vi(n * o)} thuê bao.`] };
    } },
  lte: { ch: 12, ten: 'Tốc độ LTE theo khối tài nguyên',
    ra: () => ({ b: mot([[5, 25], [10, 50], [15, 75], [20, 100]]), M: mot([4, 16, 64, 256]), s: mot([1, 2, 4]), r: mot(['1/2', '3/4']) }),
    lam({ b: [B, n], M, s, r }) {
      const k = Math.log2(M), e = n * 84, R = e * k * s / 500, u = R * MA[r] * .75;
      return { de: `Kênh LTE ${B} MHz có ${n} khối tài nguyên, mỗi khối 12 sóng mang con và 7 ký hiệu trong 0,5 ms. Dùng ${QAM[M]}, ${s} lớp MIMO. Tính số phần tử tài nguyên trong 0,5 ms, tốc độ thô, và tốc độ còn lại sau khi nhân mã ${r} và trừ 25% cho điều khiển.`,
        goi: ['Số phần tử = số khối × 12 × 7', 'Tốc độ thô = số phần tử × log_2 M × số lớp/0,5 ms', 'Còn lại = thô × tỉ lệ mã × 0,75'],
        hoi: [{ t: 'Số phần tử tài nguyên', dv: '', dung: e, le: 0, nham: [[2 * e, 'Đây là số phần tử trong 1 ms. Đề hỏi 0,5 ms.']] }, { t: 'Tốc độ thô', dv: 'Mbit/s', dung: R, nham: [[R / 2, 'Chia cho 0,5 ms, không phải 1 ms.'], ...(s > 1 ? [[R / s, 'Bạn quên nhân số lớp MIMO.']] : [])] }, { t: 'Tốc độ còn lại', dv: 'Mbit/s', dung: u, nham: [[R * MA[r], 'Bạn quên trừ 25% cho điều khiển.'], [R * .75, 'Bạn quên nhân tỉ lệ mã.'], [R * MA[r] * .25, 'Trừ 25% nghĩa là còn 75%.']].filter(x => x[0] !== u) }],
        giai: [`${n} × 12 × 7 = ${vi(e)} phần tử.`, `${vi(e)} × ${k} × ${s}/0,5 ms = ${vi(R)} Mbit/s.`, `${vi(R)} × ${r} × 0,75 ≈ ${vi(u)} Mbit/s.`] };
    } },
  nr: { ch: 12, ten: 'Numerology và độ trễ 5G',
    ra: () => ({ m: khoang(0, 3), d: mot([100, 200, 300, 500, 800, 1000, 1500]), x: mot([2, 4, 5]) }),
    lam({ m, d, x }) {
      const D = 15 * 2 ** m, T = 1000 / D, s = 1 / 2 ** m, t = 2 * d / 200;
      return { de: `Mạng 5G dùng khoảng cách sóng mang con ${D} kHz. Tính phần có ích của ký hiệu và độ dài một slot. Máy chủ cách ${vi(d)} km, cáp quang truyền 200 km mỗi ms, phần vô tuyến và xử lý mất ${x} ms. Tính tổng trễ khứ hồi.`,
        goi: ['T = 1/Δf', 'Slot = 1 ms/2^μ, với Δf = 15 × 2^μ kHz', 'Trễ cáp khứ hồi = 2 × quãng đường/tốc độ'],
        hoi: [{ t: 'Phần có ích của ký hiệu', dv: 'µs', dung: T }, { t: 'Độ dài slot', dv: 'ms', dung: s, nham: [[2 ** m, 'Đây là số slot trong 1 ms.']].filter(y => y[0] !== s) }, { t: 'Tổng trễ khứ hồi', dv: 'ms', dung: t + x, nham: [[t / 2 + x, 'Khứ hồi là cả đi và về, nhân đôi quãng đường.'], [t, 'Bạn quên phần vô tuyến và xử lý.']] }],
        giai: [`T = 1/${D} kHz ≈ ${vi(T)} µs.`, `${D} = 15 × 2^${m} nên slot dài 1/${2 ** m} = ${vi(s)} ms.`, `Cáp: 2 × ${vi(d)}/200 = ${vi(t)} ms, cộng ${x} ms được ${vi(t + x)} ms.`] };
    } }
};

// So câu trả lời với đáp số. Trả về { dung, vi: lý do nếu trùng một lỗi hay gặp }
function chamO(o, v) {
  const gan = (dich, le) => Math.abs(v - dich) <= le + 1e-9;
  if (gan(o.dung, o.le ?? Math.abs(o.dung) * .02)) return { dung: true };
  const n = (o.nham || []).find(([x]) => gan(x, o.le || Math.abs(x) * .02));
  return { dung: false, vi: n?.[1] };
}
