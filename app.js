{
'use strict';
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* 沒有儲存空間也能用 */ } };

const GROUPS = [
  ['ux', '體驗', '說不出哪裡怪，就是不順手。從你的感覺開始找。', { react: '有沒有反應', find: '找不找得到', form: '填表累不累', safe: '怕不怕按錯', read: '看不看得懂', wait: '等得煩不煩', hand: '順不順手', trust: '安不安心' }],
  ['motion', '動畫', '東西怎麼出現、怎麼回應你。', { enter: '進場', attn: '強調', text: '文字', hover: '滑過與點擊', scroll: '捲動', load: '載入與狀態' }],
  ['transition', '轉場', '從一個畫面，走到下一個畫面。', { page: '畫面切換', open: '打開與收起' }],
  ['layout', '圖文', '照片和文字，怎麼放在一起才好看。', { photo: '照片效果', type: '標題與文字', block: '版面區塊' }],
  ['assets', '素材', '背景、圖形、配色，拿了就能用。', { bg: '背景', shape: '圖形裝飾', color: '配色', ease: '速度曲線' }]
];
const CAT = Object.assign({}, ...GROUPS.map(g => g[3]));
const BY = new Map(LIB.map(x => [x.id, x]));
const ORDER = GROUPS.flatMap(g => Object.keys(g[3])).flatMap(c => LIB.filter(x => x.c === c));
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const FROG = `<svg viewBox="-0.5 2 80.7 58.1" aria-hidden="true"><path d="M76.2 10.7Q75.0 9.1 73.0 7.4Q71.0 5.7 68.9 4.7Q66.8 3.6 65.3 3.3Q63.9 3.0 62.5 3.1Q61.0 3.3 59.4 4.1Q57.8 4.9 55.5 6.8Q53.3 8.8 52.2 10.4Q51.1 12.1 47.2 11.8Q43.3 11.5 39.2 11.6Q35.2 11.6 32.3 12.0Q29.4 12.4 27.3 13.2Q25.2 14.0 24.7 13.9Q24.2 13.9 23.3 11.8Q22.4 9.8 20.8 8.5Q19.2 7.2 17.4 6.7Q15.5 6.1 13.3 6.5Q11.2 6.8 9.7 7.7Q8.1 8.6 6.3 10.4Q4.5 12.3 3.2 14.3Q2.0 16.4 1.4 18.3Q0.7 20.2 0.7 22.1Q0.6 23.9 1.0 25.5Q1.4 27.1 2.2 28.6Q3.0 30.0 4.2 31.2Q5.4 32.4 5.4 32.8Q5.4 33.2 4.3 35.5Q3.2 37.7 2.8 39.6Q2.4 41.5 2.5 43.1Q2.6 44.7 3.0 45.9Q3.4 47.1 5.0 49.1Q6.5 51.2 8.8 52.8Q11.2 54.4 14.1 55.6Q17.0 56.8 20.7 57.6Q24.4 58.4 29.6 58.7Q34.8 59.0 41.8 58.8Q48.7 58.5 54.0 57.5Q59.2 56.5 62.5 55.3Q65.9 54.1 68.2 52.8Q70.4 51.5 71.5 50.5Q72.7 49.5 74.0 47.6Q75.4 45.7 76.0 43.9Q76.7 42.1 76.9 39.5Q77.1 36.8 76.5 33.5Q75.9 30.1 76.8 28.4Q77.8 26.7 78.5 24.1Q79.1 21.4 79.0 19.4Q79.0 17.3 78.2 14.8Q77.3 12.3 76.2 10.7Z" fill="#c4cc83"/><g transform="rotate(33 12.56 18.11)"><ellipse class="eye" cx="12.56" cy="18.11" rx="3.74" ry="4.30" fill="#596239"/></g><g transform="rotate(165 64.40 16.43)"><ellipse class="eye" cx="64.40" cy="16.43" rx="3.85" ry="4.28" fill="#596239"/></g><path d="M41.1 19.4Q40.9 19.2 40.2 19.6Q39.6 19.9 39.0 20.1Q38.3 20.2 37.5 20.2Q36.6 20.2 35.6 19.9Q34.7 19.5 34.4 19.5Q34.1 19.5 34.0 19.8Q33.9 20.1 34.1 20.3Q34.3 20.5 35.1 20.8Q36.0 21.1 37.2 21.1Q38.4 21.2 39.6 20.9Q40.8 20.5 41.0 20.3Q41.3 20.1 41.4 19.8Q41.4 19.5 41.1 19.4Z" fill="#596239"/></svg>`;
const I = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>',
  replay: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.3-5.2M5 4v4h4"/></svg>',
  big: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M10 19H5v-5M19 5l-6 6M5 19l6-6"/></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15.3 4 9.4A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.4C20 15.3 12 20 12 20z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/></svg>'
};

/* ---------- 產生要複製的程式碼 ---------- */
const TOKENS = { ink: '#1d1d1f', 'ink-2': '#6e6e73', 'ink-3': '#86868b', card: '#ffffff', fill: '#e8e8ed', 'fill-2': '#f2f2f4', line: '#d2d2d7', link: '#0066cc', btn: '#1d1d1f', 'btn-ink': '#ffffff', warn: '#ff9f0a', red: '#d70015', ok: '#1f7a45' };
const DUR = /(^|[\s:,(])(-?)(\d*\.?\d+)(ms|s)(?![\w-])/g;
const tune = (css, speed = 1) => speed === 1 ? css : css.replace(DUR, (m, a, neg, n, u) => `${a}${neg}${+(n / speed).toFixed(u === 's' ? 2 : 0)}${u}`);
const moves = it => /animation|transition/.test(it.s);

function jsOf(it) {
  if (!it.j) return '';
  let body = it.j.text;
  if (!body) {
    const src = it.j.toString();
    const lines = src.slice(src.indexOf('{') + 1, src.lastIndexOf('}')).replace(/^\s*\n/, '').trimEnd().split('\n');
    const pad = Math.min(...lines.filter(l => l.trim()).map(l => l.match(/^ */)[0].length));
    body = lines.map(l => l.slice(pad)).join('\n').replace(/\broot\b/g, 'document');
  }
  const inner = body.split('\n').map(l => l && '  ' + l).join('\n');
  return (it.auto ? "if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {\n" : '{\n') + inner + '\n}';
}
/* 每個零件都會用到的設定；一次複製很多個時只放一次 */
const rootOf = (text, accent) => {
  const used = Object.keys(TOKENS).filter(t => text.includes(`var(--${t})`));
  return used.length ? `/* 顏色在這裡改 */\n:root {\n${used.map(t => `  --${t}: ${t === 'link' && accent || TOKENS[t]};`).join('\n')}\n}` : '';
};
const calmOf = list => `/* 有人看到動畫會暈，系統設定「減少動態效果」時就不動 */\n@media (prefers-reduced-motion: reduce) {\n${list.map(({ id }) => `  .${id}, .${id} *, .${id}::before, .${id}::after`).join(',\n')} { animation: none !important; transition: none !important }\n}`;
const BOX_RULE = '*, ::before, ::after { box-sizing: border-box }';
function codeOf(it, o = {}) {
  if (it.code) return { html: it.code.html || '', css: it.code.css || '', js: it.code.js || '' };
  const photo = s => s.replace(/photo-(\d)\.svg/g, 'https://parts.clchrf.com/img/photo-$1.svg');
  let css = photo(tune(it.s, o.speed));
  if (it.tile) css = `/* 示範用的方塊，換成你的內容後可以刪掉 */\n.${it.id} { display: grid; place-items: center; width: 136px; height: 98px; border-radius: 22px; background: var(--card); box-shadow: 0 1px 2px #0000000a, 0 14px 34px -14px #00000029 }\n\n${css}`;
  if (!o.part) {
    const root = rootOf(css + it.h, o.accent);
    css = [BOX_RULE + (root && '\n' + root), css, moves(it) && calmOf([it])].filter(Boolean).join('\n\n').replace(BOX_RULE + '\n\n', BOX_RULE + '\n');
  }
  return { html: photo(it.h).replace(/ data-copy='[^']*'/g, ''), css, js: jsOf(it) };
}
const joinCode = c => [c.html, c.css && `<style>\n${c.css}\n</style>`, c.js && `<script>\n${c.js}\n</script>`].filter(Boolean).join('\n\n');
const usesPhoto = it => /photo-\d/.test(it.h + it.s);
const COLOR_NOTE = '請把我網頁現有的顏色，依照用途換成這一組，並確認文字看得清楚。';
const EASE_NOTE = '這是動作的速度感，不是新的元件。請套用在我指定位置的動作上。';
function notes(it) {
  return [
    it.c === 'color' ? COLOR_NOTE : it.c === 'ease' ? EASE_NOTE : 'class 名稱可以改，但不要影響我網頁其他地方的樣式。',
    usesPhoto(it) && '圖片是示範用的，請換成我網頁裡的照片，並補上圖片說明（alt）。',
    it.tile && '白色方塊只是示範，把動作套用在我指定的地方就好。',
    moves(it) && it.c !== 'ease' && '請保留「減少動態效果」的設定。',
    it.b
  ].filter(Boolean).map(s => '- ' + s).join('\n');
}
/* 中文版寫成「淡入」（Fade in）；英文版的名稱和術語相同時只寫一次 */
const nameOf = it => it.n === it.e ? `「${it.n}」` : `「${it.n}」（${it.e}）`;
const uxAsk = it => `使用者的感覺：「${it.say}」
我想要變成：${it.d}
要改的地方：【在這裡寫位置，例如：訂位頁的表單】

請照這樣做：
${it.do.map(s => '- ' + s).join('\n')}`;
const lookOf = it => it.d.replace(/點(一個就複製那個 SVG|色塊複製色碼)。$/, '');
const promptOf = (it, o) => it.say ? `請幫我改善網頁的使用體驗：${nameOf(it)}。

${uxAsk(it)}
- 外觀要配合我網頁現有的樣子，下面的程式碼只是參考做法。

改完之後，請用簡單的話告訴我改了哪裡，還有我可以怎麼自己試試看。

參考程式碼：
\`\`\`html
${joinCode(codeOf(it, o))}
\`\`\`` : `請在我的網頁加上${nameOf(it)}。

它的樣子：${lookOf(it)}
要放在哪裡：【在這裡寫位置，例如：首頁的標題】

注意：
${notes(it)}

請參考這段程式碼：
\`\`\`html
${joinCode(codeOf(it, o))}
\`\`\``;
const sharedOf = list => {
  const own = list.filter(it => !it.code), moving = own.filter(moves);
  if (!own.length) return '';
  return [BOX_RULE, rootOf(own.map(it => codeOf(it, { part: 1 }).css + it.h).join('\n')), moving.length && calmOf(moving)].filter(Boolean).join('\n\n');
};
const promptAll = list => {
  const shared = sharedOf(list);
  return `請在我的網頁加上下面 ${list.length} 種效果，每一個都要做到，不要漏掉。整個網頁的風格要一致，class 名稱不要互相衝突，也請保留「減少動態效果」的設定。示範用的圖片和白色方塊，請換成我網頁自己的內容。
${shared && `
## 共用的部分（整個網頁放一次就好）
\`\`\`html
<style>
${shared}
</style>
\`\`\`
`}${list.map((it, i) => `
## ${i + 1}. ${nameOf(it)}
${it.say ? uxAsk(it) : `它的樣子：${lookOf(it)}
${it.c === 'color' ? COLOR_NOTE : it.c === 'ease' ? EASE_NOTE + '\n要套用在哪裡：【在這裡寫位置】' : '要放在哪裡：【在這裡寫位置】'}`}
\`\`\`html
${joinCode(codeOf(it, { part: 1 }))}
\`\`\``).join('\n')}`;
};

/* 不改程式，先請 AI 用這份清單檢查網站 */
const promptCheck = cats => {
  const list = cats.map(c => [CAT[c], LIB.filter(x => x.c === c)]);
  return `請用下面的清單檢查我的網頁，先不要改任何東西。

請把自己當成第一次來的使用者，電腦和手機都看，一項一項對照。最後給我：
1. 最影響使用的 5 個問題，從嚴重到輕微。每個都寫在哪裡、使用者會遇到什麼、建議怎麼改。
2. 已經做得好的地方。
3. 你沒辦法確認、需要我自己試的項目。
用不到的項目直接跳過，沒有把握的請說不確定。
${list.map(([name, items]) => `\n## ${name}\n${items.map(it => `- ${it.n}（使用者會說：「${it.say}」）\n${it.do.map(s => '  - ' + s).join('\n')}`).join('\n')}`).join('\n')}`;
};

/* ---------- 複製與提示 ---------- */
let toastT;
function toast(msg) { const t = $('toast'); (document.querySelector('dialog[open]') || document.body).append(t); t.textContent = msg; void t.offsetWidth; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200); }
async function copy(text, msg) {
  let ok = true;
  try { await navigator.clipboard.writeText(text); }
  catch {
    const a = el('textarea'); a.value = text; a.style.cssText = 'position:fixed;opacity:0';
    (document.querySelector('dialog[open]') || document.body).append(a); a.select();
    ok = document.execCommand('copy'); a.remove();
  }
  toast(ok ? msg : '這裡不能自動複製，請打開素材後自己選取文字');
}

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
let picks = load('lib-picks', []).filter(id => BY.has(id));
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
document.querySelectorAll('dialog').forEach(d => {
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
  d.addEventListener('close', () => document.body.append($('toast')));
});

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
const HAY = new Map(LIB.map(x => [x, [x.n, x.e, x.d, x.say || '', x.k || '', CAT[x.c], GROUPS.find(g => x.c in g[3])[1]].join(' ').toLowerCase()]));
function search(q) {
  query = q.trim().toLowerCase();
  $('results').hidden = !query; $('groups').hidden = !!query;
  $('hints').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.textContent === q));
  if (!query) { fill($('resGrid'), []); return; }
  const words = query.split(/\s+/);
  shown = ORDER.filter(x => words.every(w => HAY.get(x).includes(w))).sort((a, b) => b.n.toLowerCase().includes(words[0]) - a.n.toLowerCase().includes(words[0]));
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

const dark = matchMedia('(prefers-color-scheme: dark)'), html = document.documentElement;
const theme = () => /^(dark|light)$/.test(html.dataset.theme) ? html.dataset.theme : dark.matches ? 'dark' : 'light';
function drawTheme() { const d = theme() === 'dark'; $('themeBtn').innerHTML = d ? I.sun : I.moon; $('themeBtn').setAttribute('aria-label', d ? '切換成淺色' : '切換成深色'); }
const saved = load('lib-theme', '');
if (!html.dataset.theme && /^(dark|light)$/.test(saved)) html.dataset.theme = saved;
$('themeBtn').addEventListener('click', () => { html.dataset.theme = theme() === 'dark' ? 'light' : 'dark'; save('lib-theme', html.dataset.theme); });
const themeWatch = new MutationObserver(drawTheme); themeWatch.observe(html, { attributes: true, attributeFilter: ['data-theme'] });
dark.addEventListener('change', drawTheme); drawTheme();

function closeMenu() { $('mainNav').classList.remove('open'); $('menuBtn').setAttribute('aria-expanded', false); }
$('menuBtn').addEventListener('click', () => $('menuBtn').setAttribute('aria-expanded', $('mainNav').classList.toggle('open')));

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
