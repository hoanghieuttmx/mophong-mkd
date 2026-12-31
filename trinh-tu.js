// Sơ đồ trao đổi bản tin đi từng bước, dùng cho kerberos.html và tls.html.
// trinhTu(lay) dựng khung trong #trinh-tu và trả về hàm nạp lại từ đầu. lay() trả về một kịch bản:
//   { cot: { mã: tên bên }, co: { mã: [thứ bên đó có sẵn] }, ket: kết luận ở cuối,
//     buoc: [{ tu, den, nhan, gd: giai đoạn, nd: nội dung, y: giải thích, lo: kẻ nghe lén thấy gì, co: { mã: [thứ vừa có thêm] } }] }
// Chữ viết theo kiểu của dep(): K_(c,v) là chỉ số dưới.
function trinhTu(lay) {
  $('trinh-tu').innerHTML = `<div class="cols tt-cot"><div class="panel"><div class="scroll" tabindex="0" role="img" aria-labelledby="tt-ten"><svg id="tt-hinh"></svg></div>
    <div class="tt-nut"><button type="button" id="tt-lui">← Lùi</button><button type="button" id="tt-tiep" class="tt-chinh">Bước tiếp →</button><button type="button" id="tt-het">Xem hết</button></div></div>
    <div><div class="panel" id="tt-y" role="status"></div><div class="panel"><h2>Mỗi bên đang có gì</h2><table id="tt-co"></table></div></div></div>`;
  let k = lay(), n = 0;
  const cao = 46, tren = 58;
  function ve() {
    const ma = Object.keys(k.cot), rong = { 2: 380, 3: 500, 4: 620, 5: 740 }[ma.length], x = Object.fromEntries(ma.map((m, i) => [m, 66 + i * (rong - 132) / (ma.length - 1)]));
    const H = tren + k.buoc.length * cao + 14, dang = k.buoc[n - 1];
    $('tt-hinh').setAttribute('viewBox', `0 0 ${rong} ${H}`); Object.assign($('tt-hinh').style, ma.length > 2 ? { minWidth: rong * .78 + 'px', maxWidth: '' } : { minWidth: 0, maxWidth: '480px', margin: 'auto' });
    $('tt-hinh').innerHTML = ma.map(m => line(x[m], 38, x[m], H, 'stroke="var(--axis)" stroke-dasharray="4 4"')
      + `<rect x="${x[m] - 60}" y="6" width="120" height="32" rx="6" fill="var(--page)" stroke="var(${dang && (dang.tu === m || dang.den === m) ? '--ink' : '--axis'})"/>` + text(x[m], 27, k.cot[m], 'text-anchor="middle" class="v"')).join('')
      + k.buoc.slice(0, n).map((b, i) => {
        const y = tren + i * cao + 26, a = x[b.tu], z = x[b.den], h = Math.sign(z - a), mau = i === n - 1 ? '--c1' : '--ink2';
        return `<g data-b="${i + 1}" style="cursor:pointer"><rect x="${Math.min(a, z)}" y="${y - 24}" width="${Math.abs(z - a)}" height="34" fill="transparent"/>`
          + line(a, y, z - h * 8, y, `stroke="var(${mau})" stroke-width="${i === n - 1 ? 3 : 1.5}"`) + `<path d="M${z} ${y}l${-h * 11} -6v12z" fill="var(${mau})"/>`
          + text((a + z) / 2, y - 7, `${i + 1}. ${b.nhan}`, `text-anchor="middle" ${i === n - 1 ? 'class="v"' : ''} style="paint-order:stroke;stroke:var(--surface);stroke-width:5px"`) + '</g>';
      }).join('');
    // Màn hình hẹp: cuộn ngang tới mũi tên đang xem
    const o = $('tt-hinh').parentElement;
    if (n) o.scrollLeft = (x[dang.tu] + x[dang.den]) / 2 / rong * o.scrollWidth - o.clientWidth / 2;
    const them = n ? dang.co || {} : {}, co = Object.fromEntries(ma.map(m => [m, [...(k.co[m] || [])]]));
    k.buoc.slice(0, n).forEach(b => Object.entries(b.co || {}).forEach(([m, ds]) => co[m].push(...ds.filter(t => !co[m].includes(t)))));
    $('tt-co').innerHTML = ma.map(m => `<tr><th scope="row">${k.cot[m]}</th><td>${co[m].map(t => (them[m] || []).includes(t) ? `<b class="tt-moi">${dep(t)}</b>` : dep(t)).join(', ') || '–'}</td></tr>`).join('');
    $('tt-y').innerHTML = n ? `<p class="sub">${dep(dang.gd)}</p><h2 id="tt-ten">Bước ${n}/${k.buoc.length}: ${k.cot[dang.tu]} → ${k.cot[dang.den]}</h2><p class="tt-nd">${dep(dang.nd)}</p><p>${dep(dang.y)}</p>`
      + (dang.lo ? `<p class="tt-lo"><b>Kẻ nghe lén:</b> ${dep(dang.lo)}</p>` : '') + (n === k.buoc.length ? `<p class="tt-ket"><b>Kết luận:</b> ${dep(k.ket)}</p>` : '')
      : `<h2 id="tt-ten">Chưa bắt đầu</h2><p>${dep(k.mo)}</p><p class="sub">Bấm “Bước tiếp”, hoặc dùng phím mũi tên phải và trái.</p>`;
    $('tt-lui').disabled = !n; $('tt-tiep').disabled = $('tt-het').disabled = n === k.buoc.length;
  }
  const den = v => {
    n = Math.max(0, Math.min(k.buoc.length, v)); ve();
    // Màn hình rộng: thanh nút ghim ở đáy, cuộn dọc để mũi tên đang xem không bị nó che
    const g = n && innerWidth > 800 && $('tt-hinh').querySelector(`[data-b="${n}"]`)?.getBoundingClientRect();
    if (g) scrollBy(0, Math.max(0, g.bottom + 90 - innerHeight) || Math.min(0, g.top - 80));
  };
  $('tt-lui').onclick = () => den(n - 1); $('tt-tiep').onclick = () => den(n + 1); $('tt-het').onclick = () => den(k.buoc.length);
  $('tt-hinh').onclick = e => { const g = e.target.closest('[data-b]'); if (g) den(+g.dataset.b); };
  document.addEventListener('keydown', e => {
    if (e.target.closest('input, select, textarea, dialog, .scroll') || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key === 'ArrowRight') den(n + 1); if (e.key === 'ArrowLeft') den(n - 1);
  });
  return () => { k = lay(); n = 0; ve(); };
}
