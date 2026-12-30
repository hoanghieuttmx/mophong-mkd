// Dùng chung cho các trang ôn tập: định dạng chữ, đọc ghi localStorage và lịch sử làm bài. Nạp sau cau-hoi.js.
const esc = s => String(s).replace(/[&<>"]/g, k => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[k]));
const dep = s => esc(s).replace(/\^(?:\(([^)]*)\)|(−?\w+(?:,\d+)?))/g, (_, a, b) => `<sup>${a || b}</sup>`).replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>');
const so = v => String(Math.round(v * 100) / 100).replace('.', ',');
const cong = ds => ds.reduce((a, b) => a + b, 0);
const tron = ds => { const a = [...ds]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const doc = (kho, k) => { try { return JSON.parse(kho.getItem(k)); } catch { return null; } };
const ghi = (kho, k, v) => { try { v === null ? kho.removeItem(k) : kho.setItem(k, JSON.stringify(v)); } catch { /* trình duyệt chặn lưu thì vẫn làm bài được */ } };

/* ---------- Lịch sử làm câu hỏi ----------
   daRa:  { id: số lần đã nộp }
   suLam: { id: [[mã bài, phần điểm đạt được từ 0 đến 1], …] }, cũ trước mới sau, giữ 6 lần gần nhất */
let daRa = doc(localStorage, 'mkd-lam') || {}, suLam = doc(localStorage, 'mkd-su') || {};
const DAT = .7, LAN_DUNG = 2;

function themLan(id) { daRa[id] = (daRa[id] || 0) + 1; ghi(localStorage, 'mkd-lam', daRa); }
// Chấm lại cùng một bài thì thay điểm cũ; phan = null là chưa chấm
function ghiKQ(id, ma, phan) {
  const ds = (suLam[id] || []).filter(l => l[0] !== ma);
  if (phan !== null) ds.push([ma, phan]);
  if (ds.length) suLam[id] = ds.sort((a, b) => a[0] - b[0]).slice(-6); else delete suLam[id];
  ghi(localStorage, 'mkd-su', suLam);
}
function xoaLichSu() { daRa = {}; suLam = {}; ghi(localStorage, 'mkd-lam', null); ghi(localStorage, 'mkd-su', null); }

// Còn phải đạt thêm mấy lần liên tiếp thì câu ra khỏi sổ; 0 là không có trong sổ
function conNo(id) {
  const ds = suLam[id] || [], i = ds.findLastIndex(l => l[1] < DAT);
  return i < 0 ? 0 : Math.max(0, LAN_DUNG - (ds.length - 1 - i));
}
// Câu trong sổ, câu lâu chưa gặp lại đứng trước
const soSai = tuLuan => CAU.filter(c => !!c.y === tuLuan && conNo(c.id)).sort((a, b) => suLam[a.id].at(-1)[0] - suLam[b.id].at(-1)[0]).map(c => c.id);

// Lấy n câu ngẫu nhiên. Mỗi lần đã làm thì khả năng ra lại còn 1/10, trừ câu đang nằm trong sổ
const layCau = (loai, ch, n) => CAU.filter(c => c.loai === loai && ch.includes(c.c))
  .map(c => [-Math.log(1 - Math.random()) * 10 ** (conNo(c.id) ? 0 : daRa[c.id] || 0), c.id]).sort((a, b) => a[0] - b[0]).slice(0, n).map(c => c[1]);
// Khoảng 1/10 là đúng/sai, chỉ nhiều hơn khi các chương đã chọn không đủ câu trắc nghiệm
function layTN(ch, n) {
  const tn = layCau('tn', ch, n), ds = layCau('ds', ch, n), soDS = Math.max(Math.round(n / 10), n - tn.length);
  return tron([...tn.slice(0, n - soDS), ...ds.slice(0, soDS)]);
}

// Từng chương: tổng số câu, số câu đã làm, số câu đã chấm, tỉ lệ đúng (lấy lần làm gần nhất của mỗi câu).
// Đề thi thử và bối cảnh trộn nhiều chương nên không tính.
const thongKe = () => Object.entries(CHUONG).map(([ch, ten]) => {
  const kho = CAU.filter(c => ['tn', 'ds', 'tl'].includes(c.loai) && c.c === +ch).map(c => c.id), cham = kho.filter(id => suLam[id]);
  return { ch: +ch, ten, tong: kho.length, lam: kho.filter(id => daRa[id]).length, cham: cham.length, tiLe: cham.length ? cong(cham.map(id => suLam[id].at(-1)[1])) / cham.length : null };
});
// Chương yếu nhất, chỉ xét chương đã chấm từ 3 câu và đúng dưới 90%
const chuongYeu = tk => tk.filter(t => t.cham >= 3 && t.tiLe < .9).sort((a, b) => a.tiLe - b.tiLe)[0];
