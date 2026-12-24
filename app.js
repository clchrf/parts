{
'use strict';
/* ---------- 卡片 ---------- */
const phone = matchMedia('(max-width: 640px)');
let cur = null, tab = 'ai', opt = {}, order = ORDER, query = '', shown = [];
let picks = loadPicks();
/* 同時開好幾個分頁時，收藏保持一樣 */
addEventListener('storage', e => { if (e.key === 'lib-picks') { picks = loadPicks(); drawPicks(); } });
/* 體驗類：切換「沒做」和「有做」 */
function compare(bad, set, name) {
  const g = el('div', 'seg vs'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', '對照：' + name);
  [['沒做', true], ['有做', false]].forEach(([t, v]) => {
    const b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', !!bad === v);
    b.addEventListener('click', () => { g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); set(v); });
    g.append(b);
  });
  return g;
}
function card(it) {
  const c = el('article', 'card tool-card'), st = el('div', 'stage'), host = el('div', 'host'), tools = el('div', 'tools');
  host.item = it;
  host.addEventListener('pointerenter', e => {
    if (e.pointerType !== 'mouse' || paused || !host.on) return;
    if (it.c === 'page') poke(host); else if (it.once) mount(host, it);
  });
  const tool = (icon, label, f) => { const b = el('button'); b.type = 'button'; b.innerHTML = I[icon]; b.title = label; b.setAttribute('aria-label', `${label}：${it.n}`); b.addEventListener('click', f); tools.append(b); };
  if (it.once || it.toggle || it.w || it.loop) tool('replay', '再播一次', () => replay(host));
  tool('big', '放大看', () => openItem(it.id));
  st.append(host, tools);
  /* 預覽裡沒有東西可以按的，點圖就放大 */
  if (!it.say && !it.toggle && !it.j && !it.pal && !['hover', 'open', 'page'].includes(it.c) && !/<(button|a|input|summary|label)\b/.test(it.h) && !/:hover|data-copy/.test(it.s + it.h)) { st.classList.add('zoom'); st.addEventListener('click', e => { if (!e.target.closest('.tools')) openItem(it.id); }); }
  const b = el('div', 'tool-body'), h = el('h3'), open = el('button', '', it.n), acts = el('div', 'acts');
  open.type = 'button'; open.addEventListener('click', () => openItem(it.id)); h.append(open);
  const act = (cls, text, f) => { const x = el('button', cls, text); x.type = 'button'; x.addEventListener('click', f); acts.append(x); return x; };
  act('chip dark', '複製給 AI', () => copy(promptOf(it), `「${it.n}」好了，貼給你的 AI 吧`));
  act('chip', it.c === 'color' ? '複製 CSS' : '複製程式碼', () => copy(it.code && !it.code.html ? it.code.css : joinCode(codeOf(it)), `「${it.n}」的程式碼複製好了`));
  const heart = act('heart', '', () => togglePick(it.id));
  heart.innerHTML = I.heart; heart.dataset.pick = it.id;
  if (it.say) {
    const row = el('div', 'vs-row'); c.classList.add('ux');
    row.append(compare(host.bad, bad => { host.bad = bad; mount(host, it); }, it.n), tools); b.append(row);
  }
  b.append(el('div', 'label', it.n === it.e ? CAT[it.c] : it.e), h);
  if (it.say) b.append(el('p', 'say', `「${it.say}」`));
  b.append(el('p', '', it.d), acts);
  c.append(st, b);
  /* 手機的小卡片整張都能點 */
  c.addEventListener('click', e => { if (phone.matches && c.parentElement.classList.contains('mini') && !e.target.closest('button')) openItem(it.id); });
  io.observe(host);
  return c;
}
/* 手機上，一排左右滑的大卡片是「先看幾個」，兩欄的小卡片（mini）是「看全部」 */
const MOST = 6;
const gridSize = new ResizeObserver(es => es.forEach(e => { const w = e.target.querySelector('.stage')?.clientWidth; if (w) e.target.style.setProperty('--thumb', w / 360); }));
/* most：先放幾個，其他的按了再出現 */
function fill(grid, list, most = Infinity) {
  grid.querySelectorAll('.host').forEach(h => { io.unobserve(h); unmount(h); });
  grid.classList.toggle('mini', most !== MOST); grid.scrollLeft = 0; gridSize.observe(grid);
  const rest = list.length > most + 2 ? list.slice(most) : [];
  grid.replaceChildren(...(rest.length ? list.slice(0, most) : list).map(card)); drawPicks();
  if (grid.nextElementSibling?.matches('.more')) grid.nextElementSibling.remove();
  if (!rest.length) return;
  const m = el('div', 'more'), b = el('button', 'pill gray', phone.matches && most === MOST ? `看全部 ${list.length} 個` : `再看 ${rest.length} 個`); b.type = 'button'; m.append(b); grid.after(m);
  b.addEventListener('click', () => { const cards = rest.map(card); grid.classList.add('mini'); grid.append(...cards); drawPicks(); m.remove(); (phone.matches ? grid : cards[0]).querySelector('h3 button').focus({ preventScroll: true, focusVisible: false }); });
}

/* ---------- 收藏 ---------- */
const setPicks = l => { picks = l; save('lib-picks', picks); drawPicks(); };
function togglePick(id) {
  const old = picks, off = picks.includes(id); setPicks(off ? picks.filter(x => x !== id) : [...picks, id]);
  if (off) toast(`拿掉「${BY.get(id).n}」了`, ['復原', () => setPicks(old)]);
  else if (!load('lib-tip', false)) { save('lib-tip', true); toast('收藏好了。多挑幾個，下面可以一起擺成一頁'); }
}
function drawPicks() {
  document.querySelectorAll('[data-pick]').forEach(b => { const on = picks.includes(b.dataset.pick); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', (on ? '取消收藏：' : '收藏：') + BY.get(b.dataset.pick).n); });
  $('tray').hidden = !picks.length;
  $('trayN').textContent = `挑了 ${picks.length} 個`;
  if (cur) { const on = picks.includes(cur.id); $('dPick').setAttribute('aria-pressed', on); $('dPick').textContent = on ? '已收藏' : '收藏'; }
  $('pickList').replaceChildren(...picks.map(id => {
    const it = BY.get(id), li = el('li'), s = el('span', '', it.n), x = el('button', 'chip', '拿掉');
    s.append(el('small', '', it.n === it.e ? CAT[it.c] : it.e)); x.type = 'button'; x.setAttribute('aria-label', '拿掉：' + it.n);
    x.addEventListener('click', () => { togglePick(id); if (!picks.length) $('listDlg').close(); }); li.append(s, x); return li;
  }));
}
const copyPicks = () => copy(promptAll(picks.map(id => BY.get(id))), `${picks.length} 個一起複製好了，貼給你的 AI 吧`);
$('trayCopy').addEventListener('click', copyPicks);
$('listCopy').addEventListener('click', copyPicks);
$('trayList').addEventListener('click', () => $('listDlg').showModal());
$('listClear').addEventListener('click', () => { const old = picks; setPicks([]); $('listDlg').close(); toast('全部清掉了', ['復原', () => setPicks(old)]); });

/* ---------- 放大看 ---------- */
const dHost = el('div', 'host'); $('dStage').append(dHost);
const TABS = { ai: '給 AI 的提示詞', all: '完整程式碼', html: 'HTML', css: 'CSS', js: 'JS' };
const textOf = t => t === 'ai' ? promptOf(cur, opt) : t === 'all' ? joinCode(codeOf(cur, opt)) : codeOf(cur, opt)[t];
function drawCode() {
  const c = codeOf(cur, opt);
  const keys = Object.keys(TABS).filter(k => k === 'ai' || (k === 'all' ? c.html : c[k]));
  if (!keys.includes(tab)) tab = 'ai';
  $('dTabs').replaceChildren(...keys.map(k => { const b = el('button', '', TABS[k]); b.type = 'button'; b.setAttribute('aria-pressed', k === tab); b.addEventListener('click', () => { tab = k; drawCode(); $('dTabs').querySelector('[aria-pressed=true]').focus(); }); return b; }));
  $('dCode').textContent = textOf(tab); $('dCopy').textContent = tab === 'ai' ? '複製給 AI' : tab === 'all' ? '複製程式碼' : `複製 ${TABS[tab]}`;
}
const ACC = [['', '原本'], ['#e0452b', '橘紅'], ['#2f7d4f', '綠'], ['#c2367a', '莓紅'], ['#b36b00', '琥珀']];
const noAccent = it => !!it.code || !/var\(--link\)/.test(it.s);
function drawAccent() {
  $('dColorBox').hidden = noAccent(cur) || !!cur.say;
  $('dColorBox').replaceChildren(...ACC.map(([v, n]) => { const b = el('button'); b.type = 'button'; b.style.background = v || 'var(--link)'; b.title = n; b.setAttribute('aria-label', '主色：' + n); b.setAttribute('aria-pressed', (opt.accent || '') === v);
    b.addEventListener('click', () => { opt.accent = v; drawAccent(); again(); }); return b; }));
}
const again = force => { dHost.item = cur; if (force) forceUntil = performance.now() + 3000; mount(dHost, cur, { ...opt, big: 1, still: force ? false : paused }); drawCode(); };
function show(it) {
  cur = it; opt = {}; $('dMake').href = 'make.html#add-' + it.id;
  $('dTerm').textContent = it.n === it.e ? CAT[it.c] : `${CAT[it.c]}・${it.e}`; $('dName').textContent = it.n; $('dDesc').textContent = it.d;
  $('dStage').classList.toggle('tall', !!it.say);
  $('dSay').textContent = it.say ? `「${it.say}」` : ''; $('dSay').hidden = !it.say;
  $('dDoBox').hidden = !it.do; $('dDo').replaceChildren(...(it.do || []).map(t => el('li', '', t)));
  $('dVs').replaceChildren(...(it.bad ? [compare(false, bad => { opt.bad = bad; again(); }, it.n)] : []));
  $('dSupport').textContent = [it.b, NO_MOUSE.matches && it.c === 'hover' ? '手機沒有滑鼠，所以在手機上要點一下才看得到這個效果。' : ''].filter(Boolean).join(' ');
  $('dSpeedBox').hidden = !!(it.noTune || it.code || it.say) || tune(it.s, 2) === it.s;
  $('dSpeed').value = 1; $('dSpeedV').textContent = '1×';
  $('dReplay').hidden = !(it.once || it.toggle || it.w || it.loop) || !!it.pal;
  drawAccent(); again(); drawPicks();
}
function openItem(id, list) {
  order = list || (query ? shown : ORDER.filter(x => x.c === BY.get(id).c));
  show(BY.get(id));
  const wasOpen = $('dlg').open || location.hash === '#i-' + id;
  if (!$('dlg').open) $('dlg').showModal();
  $('dlg').firstElementChild.scrollTop = 0;
  if (wasOpen) history.replaceState(history.state, '', '#i-' + id); else history.pushState({ item: 1 }, '', '#i-' + id);
}
/* 手機按「上一頁」是關掉介紹，不是離開網站 */
let going = false;
addEventListener('popstate', () => { if ($('dlg').open && !location.hash.startsWith('#i-')) $('dlg').close(); });
const near = d => { const i = order.indexOf(cur); openItem(order[(i + d + order.length) % order.length].id, order); };
$('dPrev').addEventListener('click', () => near(-1));
$('dNext').addEventListener('click', () => near(1));
$('dPick').addEventListener('click', () => togglePick(cur.id));
$('dReplay').addEventListener('click', () => again(true));
$('dSpeed').addEventListener('input', e => { opt.speed = +e.target.value; $('dSpeedV').textContent = opt.speed + '×'; again(true); });
$('dMake').addEventListener('click', () => { going = true; $('dlg').close(); });
$('dCopy').addEventListener('click', () => copy(textOf(tab), tab === 'ai' ? '複製好了，貼給你的 AI 吧' : `${TABS[tab]} 複製好了`));
$('dlg').addEventListener('close', () => { unmount(dHost); cur = null;
  if (location.hash.startsWith('#i-')) { if (history.state?.item && !going) history.back(); else history.replaceState(null, '', location.pathname + location.search); }
  going = false; });

/* ---------- 分類 ---------- */
for (const [id, name, sub, cats] of GROUPS) {
  const s = el('section', 'sec'), head = el('div', 'sec-head'), chips = el('div', 'chips cats'), grid = el('div', 'tool-grid'); let first;
  s.id = id; head.append(el('h2', '', name), el('p', '', sub));
  chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', name + '的分類');
  Object.entries(cats).forEach(([c, label], i) => {
    const list = LIB.filter(x => x.c === c), b = el('button', 'chip', label);
    b.type = 'button'; b.append(el('small', '', list.length)); b.setAttribute('aria-pressed', !i);
    b.addEventListener('click', () => { chips.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); fill(grid, list, MOST); chips.scrollTo({ left: b.offsetLeft - chips.offsetLeft - (chips.clientWidth - b.offsetWidth) / 2, behavior: RM.matches ? 'instant' : 'smooth' }); });
    chips.append(b); if (!i) first = list;
  });
  if (id === 'ux') {
    const ask = el('div', 'btns'), all = el('button', 'pill dark', '請 AI 檢查我的網站'), one = el('button', 'pill gray', '只檢查這一類');
    all.type = one.type = 'button';
    all.addEventListener('click', () => copy(promptCheck(Object.keys(cats)), '檢查清單複製好了，貼給你的 AI 吧'));
    one.addEventListener('click', () => { const at = [...chips.children].findIndex(x => x.getAttribute('aria-pressed') === 'true'), c = Object.keys(cats)[at]; copy(promptCheck([c]), `「${cats[c]}」的檢查清單複製好了`); });
    ask.append(all, one); head.append(ask);
  }
  s.append(head, chips, grid); $('groups').append(s); fill(grid, first, MOST);
}

/* ---------- 搜尋 ---------- */
function search(q) {
  query = q.trim().toLowerCase();
  $('results').hidden = !query; $('groups').hidden = !!query; $('hero').classList.toggle('finding', !!query);
  $('hints').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.textContent === q));
  if (!query) { fill($('resGrid'), []); return; }
  shown = find(query);
  $('resTitle').textContent = q.trim();
  $('resSub').textContent = shown.length ? `找到 ${shown.length} 個` : '沒有找到。換個說法試試，例如「標題」「照片」「等待」。';
  fill($('resGrid'), shown, 24);
}
let qT;
$('q').addEventListener('input', e => { clearTimeout(qT); qT = setTimeout(() => search(e.target.value), 140); });
['沒反應', '找不到', '看不懂', '等很久', '怕按錯', '按鈕', '照片', '可愛'].forEach(w => {
  const b = el('button', 'chip', w); b.type = 'button'; b.setAttribute('aria-pressed', false);
  b.addEventListener('click', () => { const v = $('q').value === w ? '' : w; $('q').value = v; search(v); }); $('hints').append(b);
});
/* 不管捲到哪，都能馬上搜尋 */
const goFind = () => { scrollTo({ top: 0, behavior: 'instant' }); $('q').focus({ preventScroll: true }); $('q').select(); };
$('findBtn').addEventListener('click', goFind);
$('q').addEventListener('keydown', e => { if (e.key === 'Escape' && $('q').value) { e.preventDefault(); $('q').value = ''; search(''); } if (e.key === 'Enter' && query) { if (matchMedia('(pointer: coarse)').matches) $('q').blur(); $('results').scrollIntoView({ block: 'start', behavior: RM.matches ? 'instant' : 'smooth' }); } });
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => { if (query) { $('q').value = ''; search(''); } closeMenu(); }));

/* ---------- 青蛙示範 ---------- */
const frogHost = $('frogHost').appendChild(el('div', 'host')); frogHost.style.cssText = 'position:absolute;inset:0';
let frogIt = null;
function frogDo(id, user) {
  frogIt = BY.get(id);
  if (user) forceUntil = performance.now() + 3000;
  mount(frogHost, frogIt, { frog: 1, still: user ? false : paused });
  $('frogSay').textContent = user ? `這叫「${frogIt.n}」，英文是 ${frogIt.e}。` : '點一個動作，我做給你看！';
  $('frogMoves').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', !!user && b.dataset.id === id));
}
['hop', 'jelly', 'spring-pop', 'drop-in', 'wiggle', 'flip-y', 'blur-in', 'tada'].forEach(id => {
  const b = el('button', 'chip', BY.get(id).n); b.type = 'button'; b.dataset.id = id; b.setAttribute('aria-pressed', false);
  b.addEventListener('click', () => frogDo(id, true)); $('frogMoves').append(b);
});
frogDo('spring-pop');
$('luckyBtn').addEventListener('click', () => openItem(ORDER[Math.floor(Math.random() * ORDER.length)].id, ORDER));

/* ---------- 暫停、主題、選單 ---------- */
/* 手機的上方放不下，暫停就放進選單 */
const placePause = () => { if (phone.matches) $('mainNav').append($('pauseBtn')); else $('langBtn').before($('pauseBtn')); };
phone.addEventListener('change', placePause); placePause();
function drawPause() { $('pauseBtn').setAttribute('aria-pressed', paused); const t = paused ? '播放動態' : '暫停動態'; $('pauseBtn').innerHTML = `${paused ? I.play : I.pause}<span>${t}</span>`; $('pauseBtn').setAttribute('aria-label', t); $('pauseBtn').title = t; }
function setPaused(v) {
  paused = v; drawPause();
  document.querySelectorAll('.host').forEach(h => { if (h.on && h !== frogHost && h !== dHost) mount(h, h.on); });
  if (!paused) held.splice(0).forEach(f => rAF(f));
}
$('pauseBtn').addEventListener('click', () => { setPaused(!paused); frogDo(frogIt.id); });
RM.addEventListener('change', () => setPaused(RM.matches));
drawPause();

const navWatch = new IntersectionObserver(es => es.forEach(e => {
  const a = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
  if (e.isIntersecting) { document.querySelectorAll('.nav-links a').forEach(x => x.removeAttribute('aria-current')); a.setAttribute('aria-current', 'true'); }
}), { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('#groups > .sec').forEach(s => navWatch.observe(s));

/* 預覽裡的連結不要跳走；帶 data-copy 的東西點了就複製 */
document.addEventListener('click', e => {
  const t = e.composedPath()[0];
  if (!(t.getRootNode() instanceof ShadowRoot)) return;
  if (t.closest('a')) e.preventDefault();
  const c = t.closest('[data-copy]');
  if (c) copy(c.dataset.copy, c.dataset.copy.startsWith('#') ? `${c.dataset.copy} 複製好了` : `「${c.title}」圖示複製好了`);
});
document.addEventListener('keydown', e => {
  if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && !document.querySelector('dialog[open]')) { e.preventDefault(); goFind(); }
  if ($('dlg').open && e.composedPath()[0] === document.activeElement && !/INPUT|PRE/.test(document.activeElement.tagName) && !document.activeElement.classList.contains('host')) { if (e.key === 'ArrowRight') near(1); if (e.key === 'ArrowLeft') near(-1); }
});

drawPicks();
const fromHash = () => { const id = location.hash.slice(3); if (location.hash.startsWith('#i-') && BY.has(id)) openItem(id); };
addEventListener('hashchange', fromHash); fromHash();
}
