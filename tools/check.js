/* 排版檢查：在瀏覽器的主控台貼上 await (await import('/library/tools/check.js')).default()
   一張一張捲到畫面裡，列出文字超出預覽框、或把按鈕撐破的素材 */
export default async function check(groups) {
  const wait = ms => new Promise(r => setTimeout(r, ms)), out = [];
  const pause = document.getElementById('pauseBtn');
  if (pause.getAttribute('aria-pressed') !== 'true') pause.click();
  let n = 0;
  for (const chips of document.querySelectorAll('.cats')) {
    if (groups && !groups.includes(chips.parentElement.id)) continue;
    for (const chip of chips.children) {
      chip.click();
      for (const host of chips.parentElement.querySelectorAll('.host')) {
        host.scrollIntoView({ block: 'center' });
        for (let i = 0; i < 40 && !host.on; i++) await wait(20);
        if (!host.on) { out.push('沒有出現：' + host.item.id); continue; }
        n++;
        await wait(15);
        const box = host.getBoundingClientRect(), it = host.item, bad = new Set();
        if (it.w) continue;
        const walk = document.createTreeWalker(host.shadowRoot, NodeFilter.SHOW_TEXT);
        for (let t; t = walk.nextNode();) {
          const p = t.parentElement;
          if (!t.data.trim() || p.closest('style,option,textarea') || getComputedStyle(p).visibility === 'hidden') continue;
          const r = document.createRange(); r.selectNodeContents(t);
          for (const q of r.getClientRects()) if (q.width && (q.left < box.left - 1 || q.right > box.right + 1 || q.top < box.top - 1 || q.bottom > box.bottom + 1)) bad.add('超出預覽框：' + t.data.trim().slice(0, 24));
          const b = p.closest('button,a'); if (b) {
            const c = b.getBoundingClientRect(), q = r.getBoundingClientRect();
            if (q.width && (q.right > c.right + 1 || q.left < c.left - 1)) bad.add('超出按鈕：' + t.data.trim().slice(0, 24));
          }
        }
        if (bad.size) out.push(it.id + ' → ' + [...bad].join('；'));
      }
    }
  }
  return { checked: n, side: document.documentElement.scrollWidth - innerWidth, out };
}
