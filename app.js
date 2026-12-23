{
'use strict';
/* ---------- 即時預覽：每個素材放在自己的 shadow root，樣式不會互相影響 ---------- */
{
  /* @property 只有寫在整份文件才有效，先收集起來 */
  const s = el('style'); s.textContent = LIB.flatMap(x => x.s.match(/@property[^}]+\}/g) || []).join('\n'); document.head.append(s);
}
let paused = RM.matches;
const rAF = window.requestAnimationFrame.bind(window), held = [];
let forceUntil = 0;
window.requestAnimationFrame = f => paused && performance.now() > forceUntil ? (held.push(f), 0) : rAF(f);

const BASE = `:host{color:var(--ink);font:17px/1.55 var(--font);overflow:hidden}
*,::before,::after{box-sizing:border-box}
.__s{position:relative;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);align-items:safe center;justify-items:safe center;width:100%;height:100%}
.__sc{width:100%;height:100%;container-type:size;overflow:hidden}
.__sp{height:75cqh;display:grid;place-items:center;color:var(--ink-3);font-size:15px}
:focus-visible{outline:3px solid var(--link);outline-offset:2px}`;
const scrollers = new Set();

function mount(host, it, o = {}) {
  unmount(host);
  const root = host.shadowRoot || host.attachShadow({ mode: 'open' });
  const still = o.still ?? paused;
  const no = (o.bad ?? host.bad) && it.bad, js = no ? no.j === 1 ? it.j : no.j : it.j;   /* 「沒做」的對照版 */
  let css = tune(it.s + (no?.s ? '\n' + no.s : ''), o.speed).replace(/photo-(\d)\.svg/g, 'img/photo-$1.svg');
  let html = (no?.h ?? it.h).replace(/photo-(\d)\.svg/g, 'img/photo-$1.svg');
  if (it.tile) {
    html = html.replace('你的內容', o.frog ? FROG : '<img src="img/frog.svg" alt="" width="66">');
    css += o.frog
      ? `.${it.id}{width:min(66%,270px)}svg{display:block;width:100%;overflow:visible;transform-origin:50% 100%}${still ? '' : 'svg{animation:_br 2.8s ease-in-out infinite}.eye{transform-box:fill-box;transform-origin:center;animation:_bl 5.2s infinite}'}@keyframes _br{50%{transform:scale(1.025,.97)}}@keyframes _bl{0%,95%,100%{transform:none}97%{transform:scaleY(.1)}}`
      : `.${it.id}{display:grid;place-items:center;width:136px;height:98px;border-radius:22px;background:var(--card);box-shadow:var(--shadow)}`;
  }
  if (it.w) {
    css = css.replace(/(\d)vh\b/g, '$1cqh');
    html = `<div class="__sc" tabindex="${o.big ? 0 : -1}" aria-label="往下捲看效果">${it.bare ? '' : '<div class="__sp">往下捲</div>'}${html}${it.own ? '' : `<div class="__sp"${it.bare ? ' style="height:140cqh"' : ''}></div>`}</div>`;
    if (o.big) css += `.__sc{overflow-y:auto}`; else if (it.own) css += `.${it.id}{overflow:hidden}`;
  }
  if (still) css += it.w ? '' : it.loop ? '*,::before,::after{animation-play-state:paused!important;animation-delay:-.6s!important}' : '*,::before,::after{animation:none!important}';
  /* 版面類一律預覽電腦版的樣子，窄螢幕上等比縮小；複製出去的程式碼仍保留手機版規則 */
  const W = host.clientWidth || 390, narrow = W < 500;
  if (it.z) css = css.replace(/@media \(max-width: \d+px\)/g, '@media not all');
  const zoom = o.big && !narrow ? Math.min(1, (it.z || .74) * 1.8) * (it.z ? 1 : it.full ? .8 : 1.35) : it.z ? it.z * (narrow ? Math.min(1, W / 390) : 1) : 1;
  root.innerHTML = `<style>${BASE}\n${css}\n.__s{zoom:${zoom}${it.end ? ';align-items:end' : ''}}</style><div class="__s">${html}</div>`;
  if (o.accent) host.style.setProperty('--link', o.accent); else host.style.removeProperty('--link');
  host.on = it;
  if (js && !(still && it.auto)) js(root);
  if (it.w) {
    const sc = it.own ? root.querySelector('.' + it.id) : root.querySelector('.__sc');
    const s = { sc, host, own: it.own, at: 0, dir: 1, wait: 700, still };
    if (o.big) for (const ev of ['wheel', 'pointerdown', 'keydown', 'touchstart']) sc.addEventListener(ev, () => scrollers.delete(s), { passive: true });
    if (still) rAF(() => { sc.scrollTop = (sc.scrollHeight - sc.clientHeight) * (it.bare ? 0 : .5); }); else { scrollers.add(s); run(); }
    host.scroller = s;
  }
  if (it.toggle && !still) host.timer = setTimeout(() => poke(host), 650);
}
function unmount(host) {
  clearTimeout(host.timer);
  if (host.scroller) { scrollers.delete(host.scroller); host.scroller = null; }
  if (host.shadowRoot) host.shadowRoot.innerHTML = '';
  host.on = null;
}
function poke(host) { const e = host.shadowRoot?.querySelector('.__s')?.firstElementChild; if (e) (e.querySelector('button') || e).click(); }

/* 捲動類素材：自動慢慢捲下去再捲回來 */
let running = false, lastT = 0;
function run() { if (!running) { running = true; lastT = 0; rAF(step); } }
function step(t) {
  const dt = Math.min(lastT ? t - lastT : 16, 50); lastT = t;
  for (const s of scrollers) {
    if ((s.wait -= dt) > 0) continue;
    const max = s.sc.scrollHeight - s.sc.clientHeight;
    if (s.own) {
      const n = Math.round(max / s.sc.clientHeight), at = Math.round(s.sc.scrollTop / s.sc.clientHeight);
      if (at >= n) s.dir = -1; else if (at <= 0) s.dir = 1;
      s.sc.scrollTo({ top: (at + s.dir) * s.sc.clientHeight, behavior: 'smooth' }); s.wait = 1700;
    } else {
      s.at += s.dir * dt * Math.max(.07, max / 9000);
      if (s.at >= max || s.at <= 0) { s.at = Math.max(0, Math.min(max, s.at)); s.dir *= -1; s.wait = 900; }
      s.sc.scrollTop = s.at;
    }
  }
  if (scrollers.size) rAF(step); else running = false;
}

/* 看得到才播放，離開畫面就清掉，頁面再長也不會卡 */
const io = new IntersectionObserver(es => es.forEach(e => {
  const h = e.target;
  if (e.isIntersecting && e.intersectionRatio >= .2) { if (!h.on) mount(h, h.item); }
  else if (!e.isIntersecting && h.on) unmount(h);
}), { threshold: [0, .2], rootMargin: '40px 0px' });

function replay(host, o = {}) {
  forceUntil = performance.now() + 3000;
  mount(host, host.item, { ...o, still: false });
}

/* ---------- 卡片 ---------- */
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
  io.observe(host);
  return c;
}
function fill(grid, list) {
  grid.querySelectorAll('.host').forEach(h => { io.unobserve(h); unmount(h); });
  grid.replaceChildren(...list.map(card)); drawPicks();
}

/* ---------- 收藏 ---------- */
function togglePick(id) { picks = picks.includes(id) ? picks.filter(x => x !== id) : [...picks, id]; save('lib-picks', picks); drawPicks(); }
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
$('listClear').addEventListener('click', () => { picks = []; save('lib-picks', picks); drawPicks(); $('listDlg').close(); });

/* ---------- 放大看 ---------- */
const dHost = el('div', 'host'); $('dStage').append(dHost);
const TABS = { ai: '給 AI 的提示詞', all: '完整程式碼', html: 'HTML', css: 'CSS', js: 'JS' };
const textOf = t => t === 'ai' ? promptOf(cur, opt) : t === 'all' ? joinCode(codeOf(cur, opt)) : codeOf(cur, opt)[t];
function drawCode() {
  const c = codeOf(cur, opt);
  const keys = Object.keys(TABS).filter(k => k === 'ai' || (k === 'all' ? c.html : c[k]));
  if (!keys.includes(tab)) tab = 'ai';
  $('dTabs').replaceChildren(...keys.map(k => { const b = el('button', '', TABS[k]); b.type = 'button'; b.setAttribute('aria-pressed', k === tab); b.addEventListener('click', () => { tab = k; drawCode(); $('dTabs').querySelector('[aria-pressed=true]').focus(); }); return b; }));
  $('dCode').textContent = textOf(tab);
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
  cur = it; opt = {};
  $('dTerm').textContent = it.n === it.e ? CAT[it.c] : `${CAT[it.c]}・${it.e}`; $('dName').textContent = it.n; $('dDesc').textContent = it.d;
  $('dStage').classList.toggle('tall', !!it.say);
  $('dSay').textContent = it.say ? `「${it.say}」` : ''; $('dSay').hidden = !it.say;
  $('dDoBox').hidden = !it.do; $('dDo').replaceChildren(...(it.do || []).map(t => el('li', '', t)));
  $('dVs').replaceChildren(...(it.bad ? [compare(false, bad => { opt.bad = bad; again(); }, it.n)] : []));
  $('dSupport').textContent = it.b || '';
  $('dSpeedBox').hidden = !!(it.noTune || it.code || it.say) || tune(it.s, 2) === it.s;
  $('dSpeed').value = 1; $('dSpeedV').textContent = '1×';
  $('dReplay').hidden = !(it.once || it.toggle || it.w || it.loop) || !!it.pal;
  drawAccent(); again(); drawPicks();
}
function openItem(id, list) {
  order = list || (query ? shown : ORDER.filter(x => x.c === BY.get(id).c));
  show(BY.get(id));
  if (!$('dlg').open) $('dlg').showModal();
  $('dlg').firstElementChild.scrollTop = 0;
  history.replaceState(null, '', '#i-' + id);
}
const near = d => { const i = order.indexOf(cur); openItem(order[(i + d + order.length) % order.length].id, order); };
$('dPrev').addEventListener('click', () => near(-1));
$('dNext').addEventListener('click', () => near(1));
$('dPick').addEventListener('click', () => togglePick(cur.id));
$('dReplay').addEventListener('click', () => again(true));
$('dSpeed').addEventListener('input', e => { opt.speed = +e.target.value; $('dSpeedV').textContent = opt.speed + '×'; again(true); });
$('dCopy').addEventListener('click', () => copy(textOf(tab), tab === 'ai' ? '複製好了，貼給你的 AI 吧' : `${TABS[tab]} 複製好了`));
$('dlg').addEventListener('close', () => { unmount(dHost); cur = null; history.replaceState(null, '', location.pathname + location.search); });

/* ---------- 分類 ---------- */
for (const [id, name, sub, cats] of GROUPS) {
  const s = el('section', 'sec'), head = el('div', 'sec-head'), chips = el('div', 'chips cats'), grid = el('div', 'tool-grid');
  s.id = id; head.append(el('h2', '', name), el('p', '', sub));
  chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', name + '的分類');
  Object.entries(cats).forEach(([c, label], i) => {
    const list = LIB.filter(x => x.c === c), b = el('button', 'chip', label);
    b.type = 'button'; b.append(el('small', '', list.length)); b.setAttribute('aria-pressed', !i);
    b.addEventListener('click', () => { chips.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); fill(grid, list); });
    chips.append(b); if (!i) fill(grid, list);
  });
  if (id === 'ux') {
    const ask = el('div', 'btns'), all = el('button', 'pill dark', '請 AI 檢查我的網站'), one = el('button', 'pill gray', '只檢查這一類');
    all.type = one.type = 'button';
    all.addEventListener('click', () => copy(promptCheck(Object.keys(cats)), '檢查清單複製好了，貼給你的 AI 吧'));
    one.addEventListener('click', () => { const at = [...chips.children].findIndex(x => x.getAttribute('aria-pressed') === 'true'), c = Object.keys(cats)[at]; copy(promptCheck([c]), `「${cats[c]}」的檢查清單複製好了`); });
    ask.append(all, one); head.append(ask);
  }
  s.append(head, chips, grid); $('groups').append(s);
}

/* ---------- 搜尋 ---------- */
function search(q) {
  query = q.trim().toLowerCase();
  $('results').hidden = !query; $('groups').hidden = !!query;
  $('hints').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.textContent === q));
  if (!query) { fill($('resGrid'), []); return; }
  shown = find(query);
  $('resTitle').textContent = q.trim();
  $('resSub').textContent = shown.length ? `找到 ${shown.length} 個` : '沒有找到。換個說法試試，例如「標題」「照片」「等待」。';
  fill($('resGrid'), shown);
}
let qT;
$('q').addEventListener('input', e => { clearTimeout(qT); qT = setTimeout(() => search(e.target.value), 140); });
['沒反應', '找不到', '看不懂', '等很久', '怕按錯', '按鈕', '照片', '可愛'].forEach(w => {
  const b = el('button', 'chip', w); b.type = 'button'; b.setAttribute('aria-pressed', false);
  b.addEventListener('click', () => { const v = $('q').value === w ? '' : w; $('q').value = v; search(v); }); $('hints').append(b);
});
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
  if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && !document.querySelector('dialog[open]')) { e.preventDefault(); $('q').focus(); }
  if ($('dlg').open && e.composedPath()[0] === document.activeElement && !/INPUT|PRE/.test(document.activeElement.tagName) && !document.activeElement.classList.contains('host')) { if (e.key === 'ArrowRight') near(1); if (e.key === 'ArrowLeft') near(-1); }
});

drawPicks();
const fromHash = () => { const id = location.hash.slice(3); if (location.hash.startsWith('#i-') && BY.has(id)) openItem(id); };
addEventListener('hashchange', fromHash); fromHash();
}
