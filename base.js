/* 兩個頁面（零件、擺擺看）共用：分類、產生程式碼、複製、主題、選單 */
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
/* 每個零件都會用到的設定；一次複製很多個時只放一次。只作用在零件自己身上，不會動到網頁其他地方 */
const rootOf = (text, list, accent) => {
  const used = Object.keys(TOKENS).filter(t => text.includes(`var(--${t})`));
  return used.length ? `/* 顏色在這裡改 */\n${list.map(({ id }) => '.' + id).join(', ')} {\n${used.map(t => `  --${t}: ${t === 'link' && accent || TOKENS[t]};`).join('\n')}\n}` : '';
};
const calmOf = list => `/* 有人看到動畫會暈，系統設定「減少動態效果」時就不動 */\n@media (prefers-reduced-motion: reduce) {\n${list.map(({ id }) => `  .${id}, .${id} *, .${id}::before, .${id}::after`).join(',\n')} { animation: none !important; transition: none !important }\n}`;
/* 套在你自己內容上的動作不用這一條，免得影響裡面的排版 */
const boxOf = all => { const list = all.filter(it => !it.tile); return list.length ? `${list.map(({ id }) => `.${id}, .${id} *, .${id}::before, .${id}::after, .${id} *::before, .${id} *::after`).join(',\n')} { box-sizing: border-box }` : ''; };
function codeOf(it, o = {}) {
  if (it.code) return { html: it.code.html || '', css: it.code.css || '', js: it.code.js || '' };
  const photo = s => s.replace(/photo-(\d)\.svg/g, 'https://parts.clchrf.com/img/photo-$1.svg');
  let css = photo(tune(it.s, o.speed));
  if (it.tile) css = `/* 示範用的方塊，換成你的內容後可以刪掉 */\n.${it.id} { display: grid; place-items: center; width: 136px; height: 98px; border-radius: 22px; background: var(--card); box-shadow: 0 1px 2px #0000000a, 0 14px 34px -14px #00000029 }\n\n${css}`;
  if (!o.part) {
    css = [boxOf([it]), rootOf(css + it.h, [it], o.accent), css, moves(it) && calmOf([it])].filter(Boolean).join('\n\n');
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
  return [boxOf(own), rootOf(own.map(it => codeOf(it, { part: 1 }).css + it.h).join('\n'), own), moving.length && calmOf(moving)].filter(Boolean).join('\n\n');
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
/* 收藏的零件；存壞了或零件已經不在了就略過 */
const loadPicks = () => { const p = load('lib-picks', []); return Array.isArray(p) ? [...new Set(p)].filter(id => BY.has(id)) : []; };
/* 搜尋：先找完全符合的，沒有的話把整句拆開，找意思接近的 */
const HAY = new Map(LIB.map(x => [x, [x.n, x.e, x.d, x.say || '', x.k || '', CAT[x.c], GROUPS.find(g => x.c in g[3])[1]].join(' ').toLowerCase()]));
const SKIP = /^(the|and|for|but|not|its|it's|does|doesn't|don't|did|was|are|has|have|with|that|this|when|what|how|can|can't|you|your|want|need|some)$/;
function find(q, list = ORDER) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean), first = words[0];
  if (!first) return list;
  const all = list.filter(x => words.every(w => HAY.get(x).includes(w))), near = x => ` ${x.n} ${x.e}`.toLowerCase().includes(' ' + first) * 2 + x.n.toLowerCase().includes(first);
  if (all.length) return all.sort((a, b) => near(b) - near(a));
  const bits = [...new Set(words.flatMap(w => /[\u3400-\u9fff]/.test(w) ? [...w].slice(1).map((c, i) => w[i] + c) : w.length > 2 && !SKIP.test(w) ? [w] : []))];
  const worth = bits.map(b => { const n = list.filter(x => HAY.get(x).includes(b)).length; return n ? Math.log(1 + list.length / n) : 0; });
  const score = new Map(list.map(x => [x, bits.reduce((s, b, i) => s + (HAY.get(x).includes(b) ? worth[i] : 0), 0)])), best = Math.max(0, ...score.values());
  return best ? list.filter(x => score.get(x) >= best * .6).sort((a, b) => score.get(b) - score.get(a)).slice(0, 24) : [];
}
/* act 是 [按鈕上的字, 要做的事]，例如復原 */
function toast(msg, act) {
  const t = $('toast'); (document.querySelector('dialog[open]') || document.body).append(t); t.textContent = msg; t.classList.toggle('act', !!act);
  if (act) { const b = el('button', '', act[0]); b.type = 'button'; b.addEventListener('click', () => { t.classList.remove('on'); act[1](); }); t.append(b); }
  void t.offsetWidth; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), act ? 5000 : Math.max(2200, msg.length * 130));
}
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

/* ---------- 主題、選單、視窗 ---------- */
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
/* 選單打開時，點旁邊或按 Esc 就收起來 */
document.addEventListener('pointerdown', e => { if ($('mainNav').classList.contains('open') && !e.target.closest('.nav')) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('mainNav').classList.contains('open')) { closeMenu(); $('menuBtn').focus(); } });
document.querySelectorAll('dialog').forEach(d => {
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
  d.addEventListener('close', () => document.body.append($('toast')));
});
