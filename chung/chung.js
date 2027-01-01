// Dùng chung cho mọi trang: các môn, danh sách mô phỏng, điều hướng, hàm vẽ và ô điều khiển.

/* ---------- Các môn ----------
   Mỗi môn một thư mục cùng tên với mã môn: index.html là trang chủ, mo-phong/ chứa các mô phỏng, du-lieu/ chứa
   cau-hoi.js, goi-y.js, the-nho.js, ly-thuyet.js, cong-thuc.js. Thêm môn mới: tạo thư mục như vậy, thêm một mục vào CAC_MON và một thẻ ở index.html gốc.
   hoc.html, on-tap.html và the-nho.html dùng chung cho mọi môn, chọn môn bằng ?mon=…; không ghi thì là mkd.
   goi: tên gọi một chương. tim: ví dụ trong ô tìm của popup. tuDai: trong công thức, từ hai chữ cái trở lên là một tên.
   baiTinh: môn có công thức tính toán và trang bài tính số (mkd/bai-tinh.html). Máy tính thì môn nào cũng có.
   songNgu: có bản tiếng Anh song song, khi đó du-lieu/ có thêm tu-khoa.js và các tệp …-en.js. Trong tệp này và ở các trang
   mô phỏng, chữ hai thứ tiếng viết liền nhau: 'tiếng Việt @@ tiếng Anh'.
   Mã môn là phần đầu của khoá localStorage, đổi mã là mất tiến độ của người đang học. */
const CAC_MON = {
  mkd: {
    ten: 'Mạng không dây', goi: 'Chương', baiTinh: true, tim: ['trạm ẩn, chuyển giao', 'Shannon, suy hao'],
    chuong: ['Có dây và không dây', 'Sóng vô tuyến', 'Điều chế và I/Q', 'Ăng-ten và dB', 'Suy hao đường truyền', 'Đa đường và fading',
      'FEC, phân tập, MIMO', 'OFDM', 'Trải phổ và CDMA', 'Tầng liên kết và WiFi', 'Mạng tế bào', 'Từ 2G đến 5G']
  },
  attt: {
    ten: 'An toàn an ninh mạng', goi: 'Phần', tuDai: true, songNgu: true, tim: ['bộ xác thực, phiên', 'vé, key_block'],
    viDu: 'Viết 3 đến 5 ý, bằng tiếng Anh hoặc tiếng Việt. Bản tin gõ bằng chữ thường, ví dụ E(Kv, [IDc || ADc || IDv]).',
    chuong: ['Phân phối khoá đối xứng @@ Symmetric key distribution', 'Kerberos v4', 'Liên miền và Kerberos v5 @@ Interrealm authentication and Kerberos v5',
      'Khoá công khai và chữ ký số @@ Public keys and digital signatures', 'Chứng chỉ X.509 @@ X.509 certificates', 'Kiến trúc TLS @@ TLS architecture',
      'Bản ghi, đổi khoá, cảnh báo TLS @@ TLS Record, Change Cipher Spec and Alert', 'Bắt tay TLS và sinh khoá @@ TLS handshake and key generation']
  }
};

// Thêm mô phỏng mới: tạo file .html trong mo-phong/ của môn rồi thêm một dòng vào đây. Không ghi mon thì thuộc môn mkd.
const PAGES = [
  { f: 'psk-qam.html', ch: 'Chương 3. Điều chế và I/Q', t: 'PSK và QAM dưới nhiễu', q: 'Vì sao khi tăng M thì QAM vượt M-PSK?' },
  { f: 'may-phat-iq.html', ch: 'Chương 3. Điều chế và I/Q', t: 'Máy phát I/Q', q: 'Từ bit ra sóng thế nào, và vì sao 16-QAM dùng cùng phần cứng?' },
  { f: 'may-thu-iq.html', ch: 'Chương 3. Điều chế và I/Q', t: 'Máy thu I/Q và phép tích phân', q: 'Nhân rồi tích phân sao lại tách được I và Q?' },
  { f: 'lech-pha.html', ch: 'Chương 3. Điều chế và I/Q', t: 'Sóng mang máy thu lệch pha', q: 'Chòm sao quay ra sao, và sửa bằng cách nào?' },
  { f: 'da-duong.html', ch: 'Chương 6. Đa đường và fading', t: 'Giao thoa hai đường và ISI', q: 'Vì sao dịch vài cm là mất sóng, và khi nào symbol đè lên nhau?' },
  { f: 'ofdm.html', ch: 'Chương 8. OFDM', t: 'Trực giao và tiền tố vòng', q: 'Vì sao phổ chồng nhau mà không nhiễu, và CP chặn ISI thế nào?' },
  { f: 'cdma.html', ch: 'Chương 9. Trải phổ và CDMA', t: 'Mã hoá, giải mã CDMA', q: 'Hai người phát cùng lúc, cùng tần số, sao vẫn tách được?' },
  { f: 'csma-ca.html', ch: 'Chương 10. WiFi', t: 'CSMA/CA, đếm lùi và trạm ẩn', q: 'Ai được phát trước, và RTS/CTS cứu trạm ẩn ra sao?' },
  { f: 'tai-su-dung.html', ch: 'Chương 11. Mạng tế bào', t: 'Tái sử dụng tần số', q: 'Chọn N lớn hay nhỏ thì được gì, mất gì?' },
  { f: 'chuyen-giao.html', ch: 'Chương 11. Mạng tế bào', t: 'Chuyển giao và ping-pong', q: 'Vì sao biên trễ H chặn được ping-pong?' },
  { mon: 'attt', f: 'kerberos.html', ch: 'Phần 2. Kerberos v4', t: 'Kerberos từng bước @@ Kerberos step by step', q: 'Mỗi bản tin chứa gì, ai mở được, và kẻ nghe lén lấy được gì?' },
  { mon: 'attt', f: 'x509.html', ch: 'Phần 5. Chứng chỉ X.509', t: 'Chuỗi chứng thực @@ Certification path', q: 'A chưa từng biết CA của B, sao vẫn tin được khoá của B?' },
  { mon: 'attt', f: 'tls.html', ch: 'Phần 8. Bắt tay TLS và sinh khoá', t: 'Bắt tay TLS từng bước @@ TLS handshake step by step', q: 'Đổi cách trao đổi khoá thì những bản tin nào thêm vào, bớt đi?' }
];

// Trang nằm ở nhiều tầng thư mục nên mọi liên kết do mã tạo ra đều tính từ GOC, địa chỉ thư mục gốc của web.
// TRANG là đường dẫn từ gốc, như 'hoc.html' hay 'attt/mo-phong/tls.html'.
const GOC = new URL('..', document.currentScript.src).href;
const TRANG = location.href.split(/[?#]/)[0].slice(GOC.length).replace(/(^|\/)$/, '$1index.html');
const MA_MON = [TRANG.split('/')[0], new URLSearchParams(location.search).get('mon')].find(k => Object.hasOwn(CAC_MON, k)) || 'mkd';
const MON = CAC_MON[MA_MON];
const MO_PHONG = PAGES.filter(p => (p.mon || 'mkd') === MA_MON);
const lkMP = f => `${GOC}${MA_MON}/mo-phong/${f}`;
const laTrangNay = p => lkMP(p.f) === GOC + TRANG;
const CHUONG = Object.fromEntries(MON.chuong.map((t, i) => [i + 1, t]));
const soChuong = p => parseInt(p.ch.match(/\d+/));
// Đổi chữ "chương" theo cách gọi của môn
const doiChu = s => s.replace(/Chương/g, MON.goi).replace(/chương/g, MON.goi.toLowerCase());
// Khoá localStorage riêng của môn, và địa chỉ một trang dùng chung có kèm môn và chương
const KHOA = k => `${MA_MON}-${k}`;
const lk = (f, ch) => { const q = new URLSearchParams({ ...(MA_MON !== 'mkd' && { mon: MA_MON }), ...(ch && { c: ch }) }).toString(); return GOC + f + (q && '?' + q); };
// Gọi trong <script> của trang để nạp dữ liệu của môn trước các tệp đứng sau
const napMon = (...tep) => document.write(tep.flatMap(tepMon).map(f => `<script src="${f}"><\/script>`).join(''));
// Môn song ngữ: kèm bản tiếng Anh của tệp (gợi ý nằm chung trong cau-hoi-en.js), và bảng từ khoá đi cùng câu hỏi
function tepMon(f) {
  const en = MON.songNgu && !['goi-y.js', 'tu-khoa.js'].includes(f) ? [f.replace('.js', '-en.js')] : [];
  return [f, ...en, ...(MON.songNgu && f === 'cau-hoi.js' ? ['tu-khoa.js'] : [])].map(t => `${GOC}${MA_MON}/du-lieu/${t}`);
}

const $ = id => document.getElementById(id);
const num = (v, d) => (Math.round(v * 10 ** d) / 10 ** d || 0).toFixed(d).replace('.', ',').replace('-', '−');
const line = (x1, y1, x2, y2, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${extra}/>`;
const text = (x, y, s, extra = '') => `<text x="${x}" y="${y}" ${extra}>${s}</text>`;
const curve = (pts, color, width = 2) => `<path d="M${pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L')}" fill="none" stroke="var(${color})" stroke-width="${width}" stroke-linejoin="round"/>`;
// Chữ của người soạn: x_c thành chỉ số dưới, x_(c,v) cũng vậy, 10^−3 thành số mũ. Tên có gạch dưới như client_hello giữ nguyên.
const esc = s => String(s).replace(/[&<>"]/g, k => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[k]));
const dep = s => esc(s).replace(/\^(?:\(([^)]*)\)|(−?\w+(?:,\d+)?))/g, (_, a, b) => `<sup>${a || b}</sup>`)
  .replace(/\b[a-z]{2,}(?:_[A-Za-z]{3,})+|_(?:\(([^)]*)\)|([A-Za-z0-9]+))/g, (m, a, b) => a || b ? `<sub>${a || b}</sub>` : m);

/* ---------- Hai thứ tiếng ----------
   Trang luôn chứa cả hai bản; style.css ẩn hiện theo <html data-ngu>: hai (song ngữ), en, vi. Nhờ vậy đổi tiếng giữa chừng không mất bài đang làm. */
let NGU = MON.songNgu ? 'hai' : 'vi';
try { const luu = MON.songNgu && localStorage.getItem(KHOA('ngu')); if (['hai', 'en', 'vi'].includes(luu)) NGU = luu; } catch { /* trình duyệt chặn đọc */ }
document.documentElement.dataset.ngu = NGU;
const hai = (vi, en) => !en || en === vi ? vi : `<span class="en" lang="en">${en}</span><span class="vi">${vi}</span>`;
// Chuỗi 'tiếng Việt @@ tiếng Anh': hd ra cả hai bản, motBan ra một bản theo tiếng đang chọn, f là hàm đổi chữ sang HTML
const tachNgu = s => s.split(' @@ ');
const hd = (s, f = x => x) => { const [vi, en] = tachNgu(s); return hai(f(vi), en && f(en)); };
const motBan = s => { const [vi, en] = tachNgu(s); return NGU !== 'vi' && en || vi; };
// Thẻ <option> không chứa được hai bản nên đổi chữ khi đổi tiếng. truoc là phần chung đứng trước, như "3. "
const tuyChon = (v, s, truoc = '') => { const [vi, en] = tachNgu(s); return `<option value="${v}"${en ? ` data-vi="${esc(truoc + vi)}" data-en="${esc(truoc + en)}"` : ''}>${truoc}${motBan(s)}</option>`; };
// Trong SVG chỉ đủ chỗ cho một thứ tiếng, song ngữ thì hiện tiếng Anh
const svgHai = s => { const [vi, en] = tachNgu(s); return en ? `<tspan class="en">${en}</tspan><tspan class="vi">${vi}</tspan>` : vi; };
function doiNgu(ngu) {
  NGU = document.documentElement.dataset.ngu = ngu;
  try { localStorage.setItem(KHOA('ngu'), ngu); } catch { /* trình duyệt chặn lưu */ }
  document.querySelectorAll('option[data-en]').forEach(o => { o.textContent = ngu === 'vi' ? o.dataset.vi : o.dataset.en; });
  document.querySelectorAll('details.tkd').forEach(d => { d.open = ngu === 'hai'; });
}

const toView = (svg, e) => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
const stats = list => list.map(([k, v]) => `<div><span>${k}</span><strong>${v}</strong></div>`).join('');

// Bộ sinh số ngẫu nhiên có hạt giống, để kéo thanh trượt không làm dữ liệu nhảy
function random(seed) {
  const u = () => {
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const gauss = () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u());
  return { u, gauss };
}

// Dựng ô điều khiển trong #controls. Mục có options là hộp chọn, còn lại là thanh trượt.
// presets: [[nhãn, {giá trị}], ...]. Trả về hàm đồng bộ giao diện sau khi tự đổi state.
function controls(state, defs, render, presets = []) {
  const box = $('controls');
  box.insertAdjacentHTML('afterbegin', defs.map(d => d.options
    ? `<div><label for="${d.k}">${hd(d.label)}</label><select id="${d.k}">${d.options.map(([v, t]) => tuyChon(v, String(t))).join('')}</select></div>`
    : `<div class="range"><label for="${d.k}">${d.label} = <output id="${d.k}Out"></output></label><input type="range" id="${d.k}" min="${d.min}" max="${d.max}" step="${d.step || 1}"></div>`).join(''));
  if (presets.length) box.insertAdjacentHTML('beforeend', `<div class="presets"><span>Thử ngay:</span>${presets.map((p, i) => `<button type="button" data-p="${i}">${hd(p[0])}</button>`).join('')}</div>`);
  const sync = () => {
    for (const d of defs) {
      $(d.k).value = state[d.k];
      if (!d.options) $(d.k + 'Out').textContent = d.fmt ? d.fmt(state[d.k]) : state[d.k];
    }
    render();
  };
  for (const d of defs) $(d.k).oninput = e => { state[d.k] = isNaN(+e.target.value) ? e.target.value : +e.target.value; sync(); };
  box.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { Object.assign(state, presets[b.dataset.p][1]); sync(); });
  sync();
  return sync;
}

// Trang chủ của môn: các chương để học, mỗi chương kèm mô phỏng của nó
if ($('ds-chuong')) $('ds-chuong').innerHTML = MON.chuong.map((t, i) => `<li><a class="ten" href="${lk('hoc.html', i + 1)}">${i + 1}. <span>${hd(t)}</span></a>${MO_PHONG.filter(p => soChuong(p) === i + 1)
  .map(p => `<a class="mp" href="${lkMP(p.f)}">Mô phỏng: <span class="lien">${hd(p.t)}</span></a>`).join('')}</li>`).join('');

// Thanh đầu trang: về trang chủ của môn, hai phần Học và Ôn tập, các nút mở popup lý thuyết, công thức, máy tính
if (TRANG !== 'index.html') (() => {
  const i = MO_PHONG.findIndex(laTrangNay), nha = TRANG === `${MA_MON}/index.html`, ch = i >= 0 ? soChuong(MO_PHONG[i]) : +new URLSearchParams(location.search).get('c');
  const hoc = i >= 0 || TRANG === 'hoc.html', goi = MON.goi.toLowerCase();
  const nut = [['cc-lt', 'Lý thuyết'], ['cc-ct', 'Công thức'], ['cc-mt', 'Máy tính']];
  const phan = (f, chu, dang) => `<a href="${lk(f, CHUONG[ch] && ch)}"${dang ? ' aria-current="true"' : ''}>${chu}</a>`;
  document.body.insertAdjacentHTML('afterbegin', `<nav class="top"><div><a href="${GOC}${nha ? '' : MA_MON + '/'}index.html">← ${nha ? 'Chọn môn' : MON.ten}</a>${nha ? ''
    : `<span class="phan">${phan('hoc.html', 'Học<span> kiến thức</span>', hoc)}${phan('on-tap.html', '<span>Ôn tập </span>làm bài', !hoc)}</span>`}<span class="mo">${MON.songNgu
    ? `<select id="ngu" aria-label="Ngôn ngữ nội dung">${[['hai', 'Song ngữ'], ['en', 'English'], ['vi', 'Tiếng Việt']].map(([v, t]) => `<option value="${v}"${v === NGU ? ' selected' : ''}>${t}</option>`).join('')}</select>` : ''}${nut.map(([id, t]) => `<button type="button" data-mo="${id}" aria-expanded="false">${t}</button>`).join('')}</span></div></nav>`);
  if (MON.songNgu) $('ngu').onchange = e => doiNgu(e.target.value);
  if (i >= 0) {
    const link = (p, t) => p ? `<a href="${lkMP(p.f)}">${t(`<span class="lien">${hd(p.t)}</span>`)}</a>` : '<span></span>';
    document.querySelector('main').insertAdjacentHTML('afterend', `<nav class="bottom">${link(MO_PHONG[i - 1], t => '← ' + t)}<a href="${lk('on-tap.html', ch)}">Làm câu hỏi ${goi} ${ch}</a>${link(MO_PHONG[i + 1], t => t + ' →')}</nav>`);
  }
  if (new URLSearchParams(location.search).get('mon') === MA_MON) {
    // Trang dùng chung viết sẵn cho môn mkd: đổi tên môn, chữ "chương" và các liên kết
    document.title = document.title.replace(CAC_MON.mkd.ten, MON.ten);
    const w = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT);
    while (w.nextNode()) w.currentNode.data = doiChu(w.currentNode.data);
    document.querySelectorAll('a[href="on-tap.html"], a[href="the-nho.html"]').forEach(a => { a.href = lk(a.getAttribute('href')); });
  }
  // async = false để cong-cu.js luôn chạy sau dữ liệu của môn
  for (const src of [...['ly-thuyet.js', 'cong-thuc.js'].flatMap(tepMon), GOC + 'chung/cong-cu.js']) document.body.append(Object.assign(document.createElement('script'), { src, async: false }));
})();
