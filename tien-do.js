// Dùng chung cho các trang ôn tập: gộp câu hỏi, đọc ghi localStorage và lịch sử làm bài. Nạp sau cau-hoi.js.

// Gộp thành một danh sách chung. Câu tự luận có y = [{d: điểm, t: nội dung}].
const CAU = (() => {
  const list = [], dem = {};
  const them = (loai, c, q) => { const k = c + loai; dem[k] = (dem[k] || 0) + 1; list.push({ id: k + dem[k], c, loai, ...q }); };
  const y = ds => ds.map(v => Array.isArray(v) ? { d: v[0], t: v[1] } : { d: 1, t: v });
  for (const [c, q, o, e, mp] of TRAC_NGHIEM) them('tn', c, { q, o, dung: 0, e, mp });
  for (const [c, q, d, e, mp] of DUNG_SAI) them('ds', c, { q, o: ['Đúng', 'Sai'], dung: d ? 0 : 1, e, mp });
  for (const [c, q, ds, mp] of TU_LUAN) them('tl', c, { q, y: y(ds), mp });
  DE_THI.forEach((de, i) => de.forEach(([q, ds, mp]) => them('de', i + 1, { q, y: y(ds), mp })));
  BOI_CANH.forEach((b, i) => {
    for (const [q, o, e, mp] of b.tn) them('bc', i + 1, { bc: b.mo, q, o, dung: 0, e, mp });
    for (const [q, ds, mp] of b.tl) them('bc', i + 1, { bc: b.mo, q, y: y(ds), mp });
  });
  // Môn song ngữ: câu nào cũng có en = { q, o, e, y, g, bc } lấy từ cau-hoi-en.js
  if (MON.songNgu) for (const c of list) { c.en = { ...CAU_EN[c.id], ...(c.bc && { bc: CAU_EN['bc' + c.c].m }) }; if (c.loai === 'ds') c.en.o = ['True', 'False']; }
  return list;
})();

/* ---------- Hai thứ tiếng và từ khoá ---------- */
// Chữ của người soạn, tiếng Việt và tiếng Anh. Từ khoá *…* trong bản tiếng Anh thành chữ đậm có gạch chân, đưa chuột vào là thấy nghĩa
const damTu = s => s.split('*').map((w, i) => i % 2 ? `<b class="tk" title="${esc(traTu(w)?.vi || '')}">${dep(w)}</b>` : dep(w)).join('');
const sn = (vi, en) => hai(dep(vi), en && damTu(en));
// Các từ khoá có trong những đoạn tiếng Anh này, mỗi từ một lần
const layTu = (...doan) => [...new Set(doan.flat().join(' ').match(/\*[^*]+\*/g)?.map(w => traTu(w.slice(1, -1))))].filter(Boolean);
const veTu = (ds, co = () => false) => ds.map(t => `<span class="tu${co(t) ? ' co' : ''}">${co(t) ? '✓ ' : ''}<b lang="en">${dep(t.en)}</b> <span class="nghia">${dep(t.vi)}</span></span>`).join('');

const so = v => String(Math.round(v * 100) / 100).replace('.', ',');
const cong = ds => ds.reduce((a, b) => a + b, 0);
const tron = ds => { const a = [...ds]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const doc = (kho, k) => { try { return JSON.parse(kho.getItem(k)); } catch { return null; } };
const ghi = (kho, k, v) => { try { v === null ? kho.removeItem(k) : kho.setItem(k, JSON.stringify(v)); } catch { /* trình duyệt chặn lưu thì vẫn làm bài được */ } };

/* ---------- Lịch sử làm câu hỏi ----------
   daRa:  { id: số lần đã nộp }
   suLam: { id: [[mã bài, phần điểm đạt được từ 0 đến 1], …] }, cũ trước mới sau, giữ 6 lần gần nhất */
let daRa = doc(localStorage, KHOA('lam')) || {}, suLam = doc(localStorage, KHOA('su')) || {};
const DAT = .7, LAN_DUNG = 2;

function themLan(id) { daRa[id] = (daRa[id] || 0) + 1; ghi(localStorage, KHOA('lam'), daRa); }
// Chấm lại cùng một bài thì thay điểm cũ; phan = null là chưa chấm
function ghiKQ(id, ma, phan) {
  const ds = (suLam[id] || []).filter(l => l[0] !== ma);
  if (phan !== null) ds.push([ma, phan]);
  if (ds.length) suLam[id] = ds.sort((a, b) => a[0] - b[0]).slice(-6); else delete suLam[id];
  ghi(localStorage, KHOA('su'), suLam);
}
function xoaLichSu() { daRa = {}; suLam = {}; ghi(localStorage, KHOA('lam'), null); ghi(localStorage, KHOA('su'), null); }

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
