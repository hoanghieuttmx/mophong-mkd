// Dùng chung cho mọi trang: danh sách mô phỏng, điều hướng, hàm vẽ và ô điều khiển.
// Thêm mô phỏng mới: tạo file .html rồi thêm một dòng vào PAGES.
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
  { f: 'chuyen-giao.html', ch: 'Chương 11. Mạng tế bào', t: 'Chuyển giao và ping-pong', q: 'Vì sao biên trễ H chặn được ping-pong?' }
];

const $ = id => document.getElementById(id);
const num = (v, d) => (Math.round(v * 10 ** d) / 10 ** d || 0).toFixed(d).replace('.', ',').replace('-', '−');
const line = (x1, y1, x2, y2, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${extra}/>`;
const text = (x, y, s, extra = '') => `<text x="${x}" y="${y}" ${extra}>${s}</text>`;
const curve = (pts, color, width = 2) => `<path d="M${pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L')}" fill="none" stroke="var(${color})" stroke-width="${width}" stroke-linejoin="round"/>`;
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
    ? `<div><label for="${d.k}">${d.label}</label><select id="${d.k}">${d.options.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></div>`
    : `<div class="range"><label for="${d.k}">${d.label} = <output id="${d.k}Out"></output></label><input type="range" id="${d.k}" min="${d.min}" max="${d.max}" step="${d.step || 1}"></div>`).join(''));
  if (presets.length) box.insertAdjacentHTML('beforeend', `<div class="presets"><span>Thử ngay:</span>${presets.map((p, i) => `<button type="button" data-p="${i}">${p[0]}</button>`).join('')}</div>`);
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

// Thanh đầu trang, liên kết trang trước và trang sau, các nút mở popup lý thuyết, công thức, máy tính
(() => {
  const i = PAGES.findIndex(p => p.f === location.pathname.split('/').pop());
  if (i >= 0) {
    const link = (p, t) => p ? `<a href="${p.f}">${t(p.t)}</a>` : '<span></span>';
    document.body.insertAdjacentHTML('afterbegin', `<nav class="top"><div><a href="index.html">← Trang chủ</a><a href="on-tap.html?c=${parseInt(PAGES[i].ch.slice(7))}">Câu hỏi ôn tập ${PAGES[i].ch.split('.')[0].toLowerCase()} →</a></div></nav>`);
    document.querySelector('main').insertAdjacentHTML('afterend', `<nav class="bottom">${link(PAGES[i - 1], t => '← ' + t)}${link(PAGES[i + 1], t => t + ' →')}</nav>`);
  }
  if (!document.querySelector('.top')) document.body.insertAdjacentHTML('afterbegin', '<nav class="top"><div></div></nav>');
  document.querySelector('.top div').insertAdjacentHTML('beforeend', '<span class="mo"><button type="button" data-mo="cc-lt" aria-expanded="false">Lý thuyết</button><button type="button" data-mo="cc-ct" aria-expanded="false">Công thức</button><button type="button" data-mo="cc-mt" aria-expanded="false">Máy tính</button></span>');
  // async = false để cong-cu.js luôn chạy sau ly-thuyet.js
  for (const src of ['ly-thuyet.js', 'cong-cu.js']) document.body.append(Object.assign(document.createElement('script'), { src, async: false }));
})();
