/* 擺擺看：把零件排成一整頁，或改自己的網頁。預覽和複製出去的是同一份 */
{
'use strict';
const PALS = LIB.filter(x => x.pal), EASES = LIB.filter(x => x.c === 'ease'), MOVES = LIB.filter(x => x.tile), BGS = LIB.filter(x => x.c === 'bg');
const kindOf = it => it.pal ? 'color' : it.c === 'ease' ? 'ease' : it.tile ? 'move' : it.c === 'bg' ? 'bg' : it.id === 'tr-native' ? 'rule' : 'block';
const TOP = ['sc-progress', 'sc-shrink'];
const WIDE = ['bl-full', 'marquee', 'sh-wave', 'sh-slant', 'sh-scallop', 'sc-snap', 'sc-side', 'sc-grow'];
const DARK_BG = ['bg-aurora', 'bg-stars', 'bg-scope'], BUSY_BG = ['bg-waves', 'bg-flow', 'bg-scope', 'bg-stripes', 'bg-moving', 'bg-checker', 'bg-rays', 'bg-scallop'], PLAIN_BG = ['bg-dots', 'bg-grid'];
/* 這個零件的字要靠後面的底色襯出來，加動作會看不見 */
const STILL = ['ty-overlap'];
const NIGHT = { ink: '#f5f5f7', 'ink-2': '#c9c9ce', 'ink-3': '#a1a1a6', card: '#1c1c1e', fill: '#2c2c2e', 'fill-2': '#242426', line: '#48484a', link: '#6cb8ff', btn: '#f5f5f7', 'btn-ink': '#1d1d1f', red: '#ff6961', ok: '#4cc67f' };
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ICON = { cut: 'M6 6l12 12M18 6 6 18', grip: 'M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01' };
const iconBtn = (name, label, f) => { const b = el('button', 'icon-btn'); b.type = 'button'; b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[name]}"/></svg>`; b.title = label; b.setAttribute('aria-label', label); b.addEventListener('click', f); return b; };
const press = (box, key, val) => box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset[key] === val));

/* ---------- 配色 ---------- */
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const lum = h => { const [r, g, b] = rgb(h).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const readable = (c, to, on, min) => { for (let t = 0; t <= 1; t += .1) { const m = mix(c, to, t); if (on.every(b => contrast(m, b) >= min)) return m; } return to; };
function colorsOf(id) {
  const p = BY.get(id);
  if (!p) return { bg: '#f5f5f7', ...TOKENS };
  const [bg, ink, main, soft] = p.pal, night = lum(bg) < .2, card = mix(bg, '#ffffff', night ? .08 : .72), on = [bg, card];
  return { bg, ink, 'ink-2': readable(mix(ink, bg, .34), ink, [...on, soft], 4.5), 'ink-3': readable(mix(ink, bg, .44), ink, on, 4.5), card, fill: soft, 'fill-2': mix(soft, bg, .5), line: mix(ink, bg, .8),
    link: readable(main, ink, on, 4.5), btn: main, 'btn-ink': (p.code.css.match(/button \{[^}]*[^-]color: (#\w{6})/) || [])[1] || '#ffffff', warn: TOKENS.warn, red: night ? NIGHT.red : TOKENS.red, ok: night ? NIGHT.ok : TOKENS.ok };
}
const varsOf = (o, pad = '  ') => Object.entries(o).map(([k, v]) => `${pad}--${k}: ${v};`).join('\n');

/* ---------- 兩種用法共用 ---------- */
/* 捲到才開始動；沒有 JavaScript 或不想看動畫時，內容照樣看得到 */
const PLAY_CSS = '/* 捲到看得見的時候才開始動 */\n.play-wait { animation: none !important; visibility: hidden }';
const PLAY_JS = `if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const seen = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove('play-wait'); seen.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.play-in').forEach(e => { e.classList.add('play-wait'); seen.observe(e); });
}`;
const curveOf = id => ((BY.get(id)?.code.css || '').match(/transform [\d.]+m?s ([^;]+);/) || [])[1];
const needFont = css => /Noto Serif|font-variation|weight-wave/.test(css) ? '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@100..900&family=Noto+Serif+TC:wght@400;700&display=swap">\n' : '';
const partOf = it => codeOf(it, { part: 1 });
/* 動作只拿動畫本身，不拿示範用的方塊 */
const scriptOf = it => it.code ? it.code.js || '' : jsOf(it);
const scriptsOf = (it, times) => times < 2 ? scriptOf(it) : [...Array(times).keys()].map(i => scriptOf(it).split(`document.querySelector('.${it.id}')`).join(`document.querySelectorAll('.${it.id}')[${i}]`)).join('\n\n');
const cssOf = it => it.code ? it.code.css : it.tile ? it.s : partOf(it).css;

/* ---------- 從零件開始排 ---------- */
const BLANK = { theme: '', ease: '', about: '', blocks: [] };
const B = (id, o) => ({ id, t: '', move: '', bg: '', by: 0, w: {}, ...o });
const STARTS = [
  ['店家介紹', 'pal-pottery', [B('sc-shrink'), B('bl-hero', { move: 'fade-up' }), B('bl-cards', { t: '我們有什麼', move: 'fade-up' }), B('bl-quote', { bg: 'bg-paper' }), B('op-accordion', { t: '常見問題' }), B('bl-cta', { move: 'zoom-in' })]],
  ['作品集', '', [B('ty-hero', { bg: 'bg-mesh', move: 'blur-in' }), B('bl-masonry', { t: '最近的作品', move: 'fade-up' }), B('bl-stats'), B('bl-quote'), B('btn-arrow', { t: '想一起做點什麼嗎？' })]],
  ['活動報名', 'pal-sea', [B('bl-full'), B('ty-steps', { t: '怎麼參加', move: 'fade-up' }), B('bl-timeline', { t: '當天流程' }), B('bl-price', { t: '選一種票' }), B('ux-label', { t: '留下資料' }), B('bl-cta')]],
  ['一篇文章', 'pal-linen', [B('sc-progress'), B('ty-hero', { move: 'fade-in' }), B('ty-dropcap'), B('ph-kenburns'), B('ty-quote', { move: 'fade-up' }), B('ty-columns')]]
];
/* 一行放一個零件，或左右並排兩個。by 是 1，就是放在前一個的右邊 */
const pinned = id => TOP.includes(id) || kindOf(BY.get(id)) === 'rule';
const canPair = id => !pinned(id) && !WIDE.includes(id) && BY.get(id).c !== 'scroll' && id !== 'ux-thumb';
const linesOf = list => list.reduce((o, b) => { if (b.by && o.length) o[o.length - 1].push(b); else o.push([b]); return o; }, []);
const flat = lines => lines.filter(l => l.length).flatMap(l => l.map((b, i) => ({ ...b, by: i ? 1 : 0 })));
/* 固定在最上面的排最前，管換頁的排最後 */
const inOrder = list => { const lines = linesOf(list).flatMap(l => l.length === 2 && l.every(b => canPair(b.id)) ? [l] : l.map(b => [b])), rank = l => TOP.includes(l[0].id) ? 0 : pinned(l[0].id) ? 2 : 1; return flat(lines.sort((a, b) => rank(a) - rank(b))); };
/* 把 id 這個零件放到 ref 的上面、下面、左邊或右邊 */
function place(list, id, ref, where) {
  const b = list.find(x => x.id === id), lines = linesOf(list).map(l => l.filter(x => x !== b)).filter(l => l.length), n = lines.findIndex(l => l.some(x => x.id === ref));
  if (!b || n < 0 || pinned(id)) return list;
  if (where === 'left' || where === 'right') { if (lines[n].length > 1 || !canPair(id) || !canPair(ref)) return list; lines[n].splice(where === 'left' ? 0 : 1, 0, b); } else lines.splice(where === 'above' ? n : n + 1, 0, [b]);
  return inOrder(flat(lines));
}
/* 舊的或存壞的資料，能用的留著，其他的略過 */
const words = w => Object.fromEntries(Object.entries(w && typeof w === 'object' ? w : {}).filter(([k, v]) => /^\d+$/.test(k) && typeof v === 'string' && v.trim()).map(([k, v]) => [k, v.slice(0, 2000)]));
const str = x => typeof x === 'string' ? x : '', known = (id, k) => BY.has(id) && kindOf(BY.get(id)) === k ? id : '';
const fixNew = s => ({ theme: known(s?.theme, 'color'), ease: known(s?.ease, 'ease'), about: str(s?.about),
  blocks: inOrder((Array.isArray(s?.blocks) ? s.blocks : []).filter((b, i, a) => b && ['block', 'rule'].includes(BY.has(b.id) && kindOf(BY.get(b.id))) && a.findIndex(x => x && x.id === b.id) === i).map(b => B(b.id, { t: str(b.t), move: known(b.move, 'move'), bg: known(b.bg, 'bg'), by: b.by ? 1 : 0, w: words(b.w) }))) });
let now = fixNew(load('mk-new', BLANK)), open = -1, goTo = null;

/* 零件裡可以直接改的字：整段都是字的地方，換行算在裡面 */
const holder = h => { const t = document.implementation.createHTMLDocument('').createElement('template'); t.innerHTML = h; return t; };
const textsIn = t => [...t.content.querySelectorAll('*')].filter(e => !e.closest('svg,script,style,select,textarea,canvas,option') && e.textContent.trim() && [...e.children].every(x => x.localName === 'br'));
const wordOf = e => [...e.childNodes].map(n => n.nodeType === 1 ? '\n' : n.nodeType === 3 ? n.data.replace(/\s+/g, ' ') : '').join('').split('\n').map(x => x.trim()).join('\n').trim();
const wordsOf = (b, it = BY.get(b.id)) => textsIn(holder(partOf(it).html)).map((e, i) => b.w[i] ?? wordOf(e));
function withWords(h, b, live) {
  if (!live && !Object.keys(b.w).length) return h;
  const t = holder(h);
  textsIn(t).forEach((e, i) => {
    const w = b.w[i];
    if (w != null) { const was = wordOf(e); if (e.dataset.text === was) e.dataset.text = w; e.replaceChildren(...w.split('\n').flatMap((x, n) => n ? [e.ownerDocument.createElement('br'), x] : [x])); }
    if (live) e.setAttribute('data-w', i);
  });
  return t.innerHTML;
}

function pageOf(s, live) {
  const used = s.blocks.map(b => BY.get(b.id)), rules = used.filter(it => kindOf(it) === 'rule'), blocks = s.blocks.filter(b => kindOf(BY.get(b.id)) === 'block');
  blocks.sort((a, b) => TOP.includes(b.id) - TOP.includes(a.id));
  const colors = colorsOf(s.theme), night = lum(colors.bg) < .2, extra = [], movesUsed = new Set(), bgs = new Set(), parts = blocks.map(b => BY.get(b.id));
  const mark = b => live ? ` data-b="${s.blocks.indexOf(b)}"` : '';
  /* 整頁只留一個最大的標題，後面的改成 h2 */
  const big = parts.filter(it => /<h1/.test(partOf(it).html)).slice(1), h2 = (it, t) => big.includes(it) ? t.replace(/\bh1\b/g, 'h2') : t;
  const pairs = linesOf(blocks).some(l => l.length > 1);
  const body = blocks.map((b, i) => {
    const it = BY.get(b.id), c = { html: h2(it, TOP.includes(b.id) ? partOf(it).html : withWords(partOf(it).html, b, live)) }, note = `<!-- ${i + 1}. ${it.n} -->\n`;
    /* 這兩個要直接放在頁面最外層，才會一直黏在上面 */
    if (TOP.includes(b.id)) return note + withWords(c.html.split('\n<article')[0], b, live).replace('>', mark(b) + '>');
    const cls = ['block', WIDE.includes(b.id) && 'wide', b.bg && `b${i + 1}`].filter(Boolean).join(' ');
    const mv = b.move && !STILL.includes(b.id) && BY.get(b.move), bg = b.bg && BY.get(b.bg);
    if (mv) movesUsed.add(mv);
    if (bg) {
      bgs.add(bg);
      const darkBg = DARK_BG.includes(bg.id), panel = BUSY_BG.includes(bg.id);
      if (!panel && !PLAIN_BG.includes(bg.id)) {
        const base = darkBg ? NIGHT : night ? TOKENS : { ink: colors.ink };
        extra.push(`.b${i + 1} {\n${varsOf({ ...base, 'ink-2': mix(base.ink, darkBg ? '#000000' : '#ffffff', .14), 'ink-3': mix(base.ink, darkBg ? '#000000' : '#ffffff', .2) })}\n  color: var(--ink);\n}`);
      }
    }
    const inner = ['in', bg && BUSY_BG.includes(bg.id) && 'panel', ['photo', 'page', 'open'].includes(it.c) && 'mid', mv && `play-in ${mv.id}`].filter(Boolean).join(' ');
    const duo = blocks[i + 1]?.by;
    return `${duo ? '<div class="pair">\n' : ''}${note}<section class="${cls}"${mark(b)}>\n${bg ? partOf(bg).html.replace(/class="([^"]*)"/, 'class="$1 back" aria-hidden="true"') + '\n' : ''}<div class="${inner}">\n${b.t ? `<h2 class="block-title">${esc(b.t)}</h2>\n` : ''}${c.html}\n</div>\n</section>${b.by ? '\n</div>' : ''}`;
  }).join('\n\n');
  const all = [...movesUsed, ...bgs, ...parts, ...rules], css = all.map(it => `/* ${it.n} */\n${h2(it, cssOf(it))}`), moving = all.filter(it => !it.code && moves(it)), curve = curveOf(s.ease);
  const style = [
    `/* 整頁的顏色在這裡改 */\n:root {\n${varsOf(colors)}\n}`,
    `*, ::before, ::after { box-sizing: border-box }
body { margin: 0; background: var(--bg); color: var(--ink); font: 17px/1.6 ${html.lang === 'en' ? '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' : '-apple-system, BlinkMacSystemFont, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif'}; overflow-x: clip }
img { max-width: 100% }
.block { position: relative; padding: clamp(40px, 7vw, 84px) max(20px, (100% - 1080px) / 2) }
.wide { padding: 0; overflow-x: clip }
.wide .block-title { padding-top: 40px }
.in { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); justify-items: center }
.mid { max-width: 760px; margin-inline: auto }
.block-title { max-width: 100%; margin: 0 0 28px; overflow-wrap: anywhere; font-size: clamp(26px, 4vw, 38px); line-height: 1.25; text-align: center }`,
    pairs && `/* 左右並排的兩塊，手機上會變成上下 */
@media (min-width: 900px) {
  .pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); padding-inline: max(0px, (100% - 1120px) / 2) }
  .pair > .block { display: grid; grid-template-columns: minmax(0, 1fr); align-items: center }
}`,
    bgs.size && '/* 鋪在區塊後面的背景 */\n.block > .back { position: absolute; inset: 0; width: 100%; height: 100%; min-height: 0; aspect-ratio: auto }',
    s.blocks.some(b => BUSY_BG.includes(b.bg)) && '/* 花的背景上面墊一張卡，字才看得清楚 */\n.panel { padding: clamp(24px, 5vw, 48px); border-radius: 28px; background: var(--card) }',
    ...css, ...extra, s.theme && s.blocks.some(b => b.id === 'bl-cta') && `/* 這一塊也跟著整頁的配色 */\n.bl-cta { background: ${colors.fill}; color: ${colors.ink} }\n.bl-cta button { background: ${colors.btn}; color: ${colors['btn-ink']} }`,
    movesUsed.size && PLAY_CSS,
    movesUsed.size && curve && `/* 出場動畫的速度感：${BY.get(s.ease).n} */\n.play-in { animation-timing-function: ${curve} }`,
    moving.length && calmOf(moving)
  ].filter(Boolean).join('\n\n');
  const js = [...all.map(scriptOf), movesUsed.size && PLAY_JS].filter(Boolean).join('\n\n');
  return `<!DOCTYPE html>
<html lang="${html.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>我的網頁</title>
${needFont(style)}<style>
${style}
</style>
</head>
<body>
${body}
${js ? `\n<script>\n${js}\n</script>\n` : ''}</body>
</html>`;
}
const orderLine = (b, i) => {
  const it = BY.get(b.id), more = [b.by && `放在第 ${i} 個的右邊，兩個左右並排，手機上改成上下`, b.t && `標題寫「${b.t}」`, b.move && `出場方式是${nameOf(BY.get(b.move))}`, b.bg && `背景是${nameOf(BY.get(b.bg))}`].filter(Boolean);
  return `${i + 1}. ${nameOf(it)}${more.length ? '：' + more.join('、') : ''}`;
};
function promptNew(s) {
  const list = s.blocks.map(b => BY.get(b.id)), ux = list.filter(it => it.say), tips = [...new Set(list.map(it => it.b).filter(Boolean))], own = s.blocks.flatMap(b => Object.values(b.w).map(t => t.replace(/\n/g, ' / ')));
  return `下面是我排好的網頁，請照著它做成我真正可以用的網頁。版面、順序、配色和會動的地方都要跟它一樣，不要自己重新設計。

${s.about.trim() ? `關於我：${s.about.trim()}` : '關於我：【在這裡寫你是誰、做什麼、想讓人看完之後做什麼】'}

這一頁從上到下是：
${s.blocks.map(orderLine).join('\n')}

請這樣做：
- ${own.length ? '下面列出來的字是我自己寫的，請照著用。其他的文字、數字、照片都是示範，請換成我的內容。' : '裡面的文字、數字、照片都是示範，請換成我的內容。'}
- 你不知道的資料先用「待補」標出來，最後列給我，不要自己編。
- 照片換成我的，並補上圖片說明（alt）。我還沒給照片的地方先留著示範圖，不要寫不存在的檔名。
- 整頁只有一個最大的標題（h1）。
- 電腦和手機都要好讀，請保留「減少動態效果」的設定。
${own.length ? `
我自己寫的字：
${own.map(t => '- ' + t).join('\n')}
` : ''}${ux.length ? `
這幾個地方特別注重好不好用，請確實做到：
${ux.map(it => `${it.n}：\n${it.do.map(d => '- ' + d).join('\n')}`).join('\n')}
` : ''}${tips.length ? `
補充：
${tips.map(t => '- ' + t).join('\n')}
` : ''}
這是排好的網頁：
\`\`\`html
${pageOf(s)}
\`\`\``;
}

/* ---------- 改我的網頁 ---------- */
let mine = { src: '', list: [], ...(() => { try { return JSON.parse(sessionStorage.getItem('mk-mine')) } catch { return null } })() };
const WAYS = ['on', 'below', 'above', 'replace', 'ask'];
let mode = 'new', picking = true, at = -1, warn = [];
mine.src = str(mine.src); mine.list = (Array.isArray(mine.list) ? mine.list : []).filter(c => c && BY.has(c.id) && Number.isInteger(c.n) && WAYS.includes(c.how));
const DRESS = ['typewriter', 'char-rise', 'text-flow', 'text-shine', 'draw-line', 'scramble', 'text-fill', 'glitch', 'btn-sweep', 'link-line', 'btn-press', 'btn-ripple', 'btn-shine', 'border-spin', 'st-submit', 'sc-words', 'ty-dropcap', 'ty-quote', 'sh-bubble', 'sh-tape'];
const VOID = /^(IMG|INPUT|BR|HR|VIDEO|IFRAME|SELECT|TEXTAREA|CANVAS|PICTURE|SVG)$/i;
/* noscript 先收成註解，不然裡面的東西會跑到頁面上；輸出時再放回去 */
const parse = s => new DOMParser().parseFromString(s.replace(/<noscript\b[\s\S]*?<\/noscript>/gi, m => `<!--ns:${encodeURIComponent(m).replace(/-/g, '%2D')}-->`), 'text/html');
const spots = d => [...d.body.querySelectorAll('*:not(script):not(style):not(link):not(meta):not(br):not(template):not(noscript)')].filter(e => !e.ownerSVGElement);
const snip = (s, n = /[\u3400-\u9fff]/.test(s) ? 16 : 30) => { s = s.replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n) + '…' : s; };
const TAGS = { h1: '最大的標題', h2: '標題', h3: '小標題', h4: '小標題', h5: '小標題', h6: '小標題', p: '一段文字', img: '圖片', picture: '圖片', svg: '圖示', a: '連結', button: '按鈕', nav: '選單', header: '頁首', footer: '頁尾', main: '主要內容', section: '區塊', article: '文章', ul: '清單', ol: '清單', li: '清單裡的一項', form: '表單', input: '輸入欄', textarea: '輸入欄', select: '下拉選單', label: '欄位名稱', table: '表格', video: '影片', figure: '圖片', blockquote: '引言' };
const labelOf = e => { const t = TAGS[e.localName] || '區塊', head = /^(header|footer|section|article|main|nav|div|form)$/.test(e.localName) && e.querySelector('h1,h2,h3,h4'), w = snip(e.getAttribute('alt') || e.getAttribute('placeholder') || (head || e).textContent || ''); return w ? `${t}「${w}」` : t; };
/* 一樣的地方有好幾個時，寫清楚是第幾個 */
const nameIn = (all, e) => { const l = labelOf(e), same = all.filter(x => x.localName === e.localName && labelOf(x) === l); return same.length > 1 ? `${l}（第 ${same.indexOf(e) + 1} 個）` : l; };
function selOf(e) {
  const d = e.ownerDocument, one = s => { try { return d.querySelectorAll(s).length === 1; } catch { return false; } };
  if (e === d.body) return 'body';
  if (e.id && one('#' + CSS.escape(e.id))) return '#' + CSS.escape(e.id);
  if (one(`body ${e.localName}`)) return e.localName;
  for (const c of e.classList) { const s = `${e.localName}.${CSS.escape(c)}`; if (one(s)) return s; }
  const same = [...e.parentElement.children].filter(x => x.localName === e.localName);
  return `${selOf(e.parentElement)} > ${e.localName}${same.length > 1 ? `:nth-of-type(${same.indexOf(e) + 1})` : ''}`;
}
const INLINE = /^(a|b|strong|em|i|u|s|small|mark|sub|sup|span|br|code|time|abbr|svg|img)$/;
const onlyClass = it => { const r = parse(partOf(it).html).body.firstElementChild; return !r.firstElementChild && !scriptOf(it) && ![...r.attributes].some(a => /^data-/.test(a.name)); };
const canDress = (it, e) => {
  const n = e.textContent.trim().length;
  if (!n || n >= 400 || !/^(h\d|p|a|button|span|strong|em|b|i|small|label|li|td|th|dt|dd|blockquote|figcaption|div)$/.test(e.localName)) return false;
  return onlyClass(it) ? [...e.querySelectorAll('*')].every(x => x.ownerSVGElement || INLINE.test(x.localName)) : !e.firstElementChild;
};
/* 段落、標題、按鈕裡面不能放整塊的東西 */
const tight = e => { let p = null; for (let x = e.parentElement; x; x = x.parentElement) if (/^(p|h\d|button|label|pre)$/.test(x.localName)) p = x; return p; };
const CELLS = /^(tr|tbody|thead|tfoot|caption|colgroup|col|option|optgroup|dt|dd|summary|source|track)$/;
/* 這個零件可以怎麼用在這個位置，第一個是預設 */
function waysOf(it, e) {
  const k = kindOf(it), add = ['below', 'above'], swap = tight(e) || CELLS.test(e.localName) ? [] : ['replace'], solid = !VOID.test(e.localName);
  if (k === 'color' || k === 'ease' || k === 'rule') return ['ask'];
  if (k === 'move') return ['on'];
  if (k === 'bg') return solid ? ['on', 'below'] : ['below'];
  if (it.say) return ['ask', ...add];
  if (it.c === 'photo' && e.localName === 'img' && partOf(it).html.split('<img').length === 2) return ['on', ...add, ...swap];
  if (DRESS.includes(it.id) && canDress(it, e) && (!/^btn-/.test(it.id) || /^(a|button)$/.test(e.localName))) return ['on', 'ask', ...add];
  if (TOP.includes(it.id)) return ['ask'];
  return [...(['hover', 'text'].includes(it.c) ? ['ask'] : []), ...add, ...swap, 'ask'].filter((x, i, a) => a.indexOf(x) === i);
}
const WAY = { on: '用在這裡', below: '加在它下面', above: '加在它上面', replace: '換掉它', ask: '請 AI 照這樣改' };
/* 這兩個是加在按鈕上的效果，按鈕原本的顏色和大小留著 */
const OVER = ['btn-ripple', 'btn-shine'];
const dressCss = it => OVER.includes(it.id) ? cssOf(it).replace(new RegExp(`(\\.${it.id} \\{)[^}]*`), '$1 position: relative; overflow: hidden ') : ['text', 'type', 'scroll'].includes(it.c) ? cssOf(it).replace(new RegExp(`(\\.${it.id} \\{)([^}]*)`), (m, a, b) => a + b.replace(/\s*font-size:[^;}]*;?/, '')) : cssOf(it);
/* 照片用原本那一張時，示範的小尺寸放大到適合真的照片 */
const photoCss = it => cssOf(it).replace(/width: (\d+)px; height: (\d+)px/, 'width: min(100%, 360px); height: auto; aspect-ratio: $1 / $2');
const cssFor = c => { const it = BY.get(c.id); return c.how !== 'on' ? cssOf(it) : DRESS.includes(c.id) ? dressCss(it) : it.c === 'photo' ? photoCss(it) : cssOf(it); };
const HELP_BG = '/* 背景鋪在內容後面 */\n.has-back { position: relative; isolation: isolate }\n.has-back > .back { position: absolute; inset: 0; z-index: -1; width: 100%; height: 100%; min-height: 0; aspect-ratio: auto; border-radius: inherit }';
function sharedFor(list) {
  const its = [...new Set(list.map(c => BY.get(c.id)))].filter(it => !it.code), on = new Set(list.filter(c => c.how === 'on').map(c => c.id)), moving = its.filter(moves);
  const box = its.filter(it => !on.has(it.id) && !it.tile), root = rootOf(its.map(it => cssOf(it) + it.h).join('\n'), its.filter(it => /var\(--/.test(cssOf(it) + it.h)));
  return [box.length && boxOf(box), root, list.some(c => c.how === 'on' && kindOf(BY.get(c.id)) === 'bg') && HELP_BG, list.some(c => BY.get(c.id).tile) && PLAY_CSS, moving.length && calmOf(moving)].filter(Boolean).join('\n\n');
}
/* 把一個零件用在一個地方，回傳那個地方變成什麼。預覽和給 AI 的指令都用這一段 */
function put(d, c, e, pick) {
  const it = BY.get(c.id), t = d.createElement('template'); t.innerHTML = partOf(it).html;
  const root = t.content.firstElementChild, k = kindOf(it);
  if (c.how === 'on' && k === 'move') e.classList.add('play-in', it.id);
  else if (c.how === 'on' && k === 'bg') { root.classList.add('back'); root.setAttribute('aria-hidden', 'true'); e.classList.add('has-back'); e.prepend(root); }
  else if (c.how === 'on' && it.c === 'photo') {
    const img = root.matches('img') ? root : root.querySelector('img');
    for (const a of e.attributes) if (a.name === 'class') img.classList.add(...e.classList); else if (!/^(style|width|height|data-mk)$/.test(a.name)) img.setAttribute(a.name, a.value);
    if (pick) root.setAttribute('data-mk', c.n);
    e.replaceWith(root); return root;
  } else if (c.how === 'on') {
    if (!onlyClass(it)) {
      const words = e.textContent.replace(/\s+/g, ' ').trim(), w = d.createTreeWalker(root, 4); let n; while ((n = w.nextNode())) if (n.data.trim()) { n.data = words; break; }
      for (const a of root.attributes) if (/^data-/.test(a.name)) e.setAttribute(a.name, a.name === 'data-text' ? words : a.value);
      e.replaceChildren(...root.childNodes);
    }
    e.classList.add(...root.classList);
  } else if (c.how === 'replace') { if (/^(li|td|th)$/.test(e.localName)) e.replaceChildren(t.content); else { e.replaceWith(t.content); return root; } }
  else {
    const up = c.how === 'above', box = tight(e);
    if (!box && /^(td|th)$/.test(e.localName)) e[up ? 'prepend' : 'append'](t.content);
    else if (!box && e.localName === 'li') { const li = d.createElement('li'); li.append(t.content); e[up ? 'before' : 'after'](li); }
    else (box || (CELLS.test(e.localName) && e.closest('table,select,dl,details,picture,video')) || e)[up ? 'before' : 'after'](t.content);
  }
  return e;
}
const inside = (all, c, n) => !!all[c.n] && !!all[n] && all[c.n].contains(all[n]);
function tidy() {
  const all = spots(parse(mine.src)), n = mine.list.length;
  for (const c of mine.list.filter(c => c.how === 'replace')) if (mine.list.includes(c)) mine.list = mine.list.filter(x => x === c || !inside(all, c, x.n));
  if (n > mine.list.length) toast(`這裡整個換掉了，裡面原本的 ${n - mine.list.length} 個改動也一起拿掉`);
}
function applyMine(pick) {
  const d = parse(mine.src), all = spots(d);
  if (pick) { all.forEach((e, i) => e.setAttribute('data-mk', i)); d.body.setAttribute('data-mk', -1); }
  /* 先換外觀，再加動作和背景，接著加上下的東西，最後才換掉，才不會互相蓋掉 */
  const step = c => { const k = kindOf(BY.get(c.id)); return c.how === 'replace' ? 4 : c.how !== 'on' ? 3 : k === 'bg' ? 2 : k === 'move' ? 1 : 0; };
  const jobs = mine.list.filter(c => all[c.n] && c.how !== 'ask').sort((a, b) => step(a) - step(b)).map(c => [c]);
  jobs.forEach(([c]) => { all[c.n] = put(d, c, all[c.n], pick); });
  const its = [...new Set(jobs.map(([c]) => c.id))];
  if (its.length) {
    const list = jobs.map(([c]) => c), css = [sharedFor(list), ...its.map(id => `/* ${BY.get(id).n} */\n${cssFor(list.find(c => c.id === id))}`)].filter(Boolean).join('\n\n');
    const st = d.createElement('style'); st.textContent = `\n${css}\n`; d.head.append(st);
    const js = [...its.map(id => scriptsOf(BY.get(id), list.filter(c => c.id === id).length)), list.some(c => BY.get(c.id).tile) && PLAY_JS].filter(Boolean).join('\n\n');
    if (js && !pick) { const sc = d.createElement('script'); sc.textContent = `\n${js}\n`; d.body.append(sc); }
  }
  return d;
}
const htmlOf = d => (d.doctype || !/<html[\s>]/i.test(mine.src) ? `${d.doctype ? new XMLSerializer().serializeToString(d.doctype) : '<!DOCTYPE html>'}\n` : '') + d.documentElement.outerHTML.replace(/<!--ns:([^>]*)-->/g, (m, x) => decodeURIComponent(x));
const fence = t => '`'.repeat(Math.max(3, ...(t.match(/`+/g) || []).map(x => x.length + 1)));
const placeOf = (c, d = parse(mine.src)) => { const all = spots(d), e = all[c.n]; return e ? { e, name: nameIn(all, e), sel: selOf(e), open: snip(e.cloneNode(false).outerHTML.replace(/<\/[^>]+>$/, ''), 160) } : null; };
const DO = {
  move: '讓這個地方照這個方式動。加上 class 就好，原本的排版和大小不要變。', bg: '鋪在這個地方的後面當背景，前面的字一定要看得清楚。', photo: '照片用原本這一張，只換呈現的方式。', dress: '文字保持原本的，只換成這個樣子。',
  below: '加在它的下面，原本的東西留著。內容換成我網頁用得到的。', above: '加在它的上面，原本的東西留著。內容換成我網頁用得到的。', replace: '用這個取代它，但把原本的文字、連結和照片放進來。', ask: '照這個做法改這裡，外觀配合我網頁現有的樣子。'
};
const doOf = c => { const it = BY.get(c.id), k = kindOf(it); return k === 'color' ? COLOR_NOTE : k === 'ease' ? EASE_NOTE : c.how === 'on' ? DO[k === 'move' ? 'move' : k === 'bg' ? 'bg' : it.c === 'photo' ? 'photo' : 'dress'] : DO[c.how]; };
const hasCsp = d => !!d.querySelector('meta[http-equiv="Content-Security-Policy" i]');
function promptMine(attach) {
  const d = parse(mine.src), shared = sharedFor(mine.list), done = new Set(), sameName = [...new Set(mine.list.map(c => c.id))].filter(id => d.querySelector('.' + id) || [...d.querySelectorAll('style')].some(e => new RegExp(`\\.${id}(?![\\w-])`).test(e.textContent))).map(id => '.' + id);
  return `請幫我改網頁，一共 ${mine.list.length} 個地方。每一個都要改到，沒有寫到的地方請完全不要動。

${mine.list.map((c, i) => {
    const it = BY.get(c.id), p = placeOf(c, d), again = done.has(c.id); done.add(c.id);
    const whole = kindOf(it) === 'color' || kindOf(it) === 'rule', k = kindOf(it);
    /* 直接寫出改好的樣子，不用再猜哪些字是示範 */
    const h = c.how !== 'on' || k === 'bg' ? partOf(it).html : k === 'move' ? '' : put(parse(''), c, p.e.cloneNode(true)).outerHTML;
    return `## ${i + 1}. ${whole ? '整個網頁' : p.name}
${whole ? '' : `位置：\`${p.sel}\`，開頭是 \`${p.open}\`\n`}要用的零件：${nameOf(it)}，${lookOf(it)}
怎麼用：${doOf(c)}
${it.say ? it.do.map(s => '- ' + s).join('\n') + '\n' : ''}${again ? '程式碼和前面同一個零件一樣，不用重複放。' : `\`\`\`html\n${joinCode({ html: h, css: cssFor(c), js: scriptsOf(it, mine.list.filter(x => x.id === c.id && x.how !== 'ask').length) })}\n\`\`\``}`;
  }).join('\n\n')}
${shared || mine.list.some(c => BY.get(c.id).tile) ? `
## 上面會共用的部分，整個網頁放一次就好
\`\`\`html
${joinCode({ css: shared, js: mine.list.some(c => BY.get(c.id).tile) ? PLAY_JS.replace('.play-in', mine.list.filter(c => BY.get(c.id).tile).map(c => '.' + c.id).filter((x, i, a) => a.indexOf(x) === i).join(', ')) : '' })}
\`\`\`
` : ''}
注意：
- class 名稱可以改，但不要影響網頁其他地方。
- 示範的文字和數字換成我網頁裡的內容，沒有的先標「待補」，不要自己編。還沒有的照片先留著示範圖。
- 請保留「減少動態效果」的設定，手機上也要好讀。
${sameName.length ? `- 我的網頁已經有同名的 class（${sameName.join('、')}），新加的請換一個名字。\n` : ''}${hasCsp(d) ? '- 我的網頁有安全設定（CSP），請讓新加的樣式和程式可以正常使用，但不要把整個設定關掉。\n' : ''}
${attach ? `這是我現在的網頁，請給我改好之後的完整 HTML：\n${fence(mine.src)}html\n${mine.src.trim()}\n${fence(mine.src)}` : '請直接在我的檔案裡改。改完之後，用簡單的話告訴我每個地方改了什麼。'}`;
}

/* ---------- 預覽 ---------- */
let keepY = 0, size = 'wide', drawT, putT;
/* quiet：重畫時不要整頁的出場動作又跑一次，只讓剛改的那一塊動 */
const BRIDGE = (y, quiet) => `${quiet == null ? '' : `<style>[data-b]${quiet < 0 ? '' : `:not([data-b="${quiet}"])`} .play-in{animation:none!important}[data-b]${quiet < 0 ? '' : `:not([data-b="${quiet}"])`} .play-wait{visibility:visible!important}</style>`}<script>(() => {
  /* 只捲預覽，不要連外面的頁面一起捲 */
  const to = e => scrollTo({ top: e.getBoundingClientRect().top + scrollY, behavior: 'smooth' }), say = m => parent.postMessage(m, '*');
  addEventListener('submit', e => e.preventDefault());
  addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented) return; e.preventDefault(); const h = a.getAttribute('href'); if (h.length > 1 && h[0] === '#') { const t = document.getElementById(h.slice(1)); if (t) to(t); } });
  addEventListener('scroll', () => say({ y: scrollY }), { passive: true });
  scrollTo(0, ${y});
  let told; const ready = () => { if (!told) { told = 1; say({ ready: 1 }); } };
  requestAnimationFrame(() => requestAnimationFrame(ready)); setTimeout(ready, 150);
})()<\/script>`;
const PICKER = `<style>[data-mk]{cursor:pointer!important}.mk-over{outline:3px solid #0a84ff!important;outline-offset:2px!important}.mk-on{outline:4px solid #ff6b00!important;outline-offset:2px!important}</style><script>(() => {
  const near = t => t.closest && t.closest('[data-mk]:not(body)'); let over;
  const lit = e => { if (over) over.classList.remove('mk-over'); over = e; if (e) e.classList.add('mk-over'); };
  addEventListener('pointerover', e => lit(near(e.target)));
  addEventListener('click', e => { e.preventDefault(); e.stopImmediatePropagation(); const t = near(e.target); if (t) parent.postMessage({ pick: +t.dataset.mk }, '*'); }, true);
  const mark = (n, move) => { document.querySelectorAll('.mk-on').forEach(x => x.classList.remove('mk-on')); const t = document.querySelector('[data-mk="' + n + '"]:not(body)'); if (t) { t.classList.add('mk-on'); if (move) { const r = t.getBoundingClientRect(); scrollTo({ top: r.top + scrollY - Math.max(20, (innerHeight - r.height) / 2), behavior: 'instant' }); } } };
  addEventListener('message', e => { if (e.source === parent && e.data && 'mark' in e.data) mark(e.data.mark, e.data.move); });
  mark(AT);
})()<\/script>`;
const SAY = { up: '往上移', down: '往下移', set: '設定', cut: '拿掉', add: '在這裡加一個零件' };
const ARRANGE = o => `<style>${ARRANGE_CSS}</style><script>(${onPage})(${JSON.stringify(now.blocks.map(b => { const it = BY.get(b.id); return { n: it.n, m: !pinned(b.id), p: canPair(b.id), u: !!stepOf(b.id, 'up'), d: !!stepOf(b.id, 'down'), x: takes(b), w: wordsOf(b) }; })).replace(/</g, '\\u003c')}, ${JSON.stringify(o)})<\/script>`;
const tail = (doc, more) => { const i = Math.max(-1, ...[...doc.matchAll(/<\/body>/gi)].map(m => m.index)); return i < 0 ? doc + more : doc.slice(0, i) + more + doc.slice(i); };
/* 新的畫面先在底下準備好再換上去，才不會每改一次就閃一下 */
const small = matchMedia('(max-width: 900px)'), box = $('frameBox');
const newFrame = () => { const f = el('iframe'); f.title = '網頁預覽'; f.setAttribute('sandbox', 'allow-scripts allow-forms'); return f; };
let frame = box.insertBefore(newFrame(), box.firstChild), coming = null, busy = false, ready = false, want = {}, scaleNow = 1; frame.id = 'frame';
const tell = m => frame.contentWindow?.postMessage(m, '*');
function swap() {
  if (!coming || !ready || busy) return;
  const old = frame, focus = document.activeElement === old; frame = coming; coming = null; old.removeAttribute('id'); frame.id = 'frame'; frame.classList.remove('under');
  if (focus) frame.focus({ preventScroll: true }); setTimeout(() => old.remove(), 30);
}
/* to：畫好之後停在第幾塊；at：那一塊留在畫面的哪個高度；from：從拖著的樣子接回來；play：'all' 或第幾塊要重播 */
function draw(o = {}) {
  clearTimeout(drawT); want = { ...want, ...o };
  clearTimeout(putT); putT = setTimeout(() => {
    const o = want; want = {};
    /* 手機上沒打開畫面時先不畫，打開再畫 */
    if (!box.clientWidth) { want = { ...o, from: null }; return; }
    const pick = mode === 'mine' && picking, quiet = o.play === 'all' ? null : o.play ?? -1; let doc = '';
    if (mode === 'new') doc = now.blocks.length ? tail(pageOf(now, true), BRIDGE(keepY, picking ? quiet : null) + (picking ? ARRANGE({ sel: open, to: o.to ?? -1, at: o.at ?? null, from: o.from || null, u: 1 / scaleNow, say: SAY }) : '')) : '';
    else if (mine.src) {
      const d = applyMine(pick);
      if (pick) {
        d.querySelectorAll('script,meta[http-equiv],base').forEach(e => e.remove());
        d.querySelectorAll('*').forEach(e => [...e.attributes].forEach(a => { if (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value)) e.removeAttribute(a.name); }));
      }
      doc = tail(htmlOf(d), BRIDGE(keepY, null) + (pick ? PICKER.replace('AT', at) : ''));
    }
    const page = doc || `<!DOCTYPE html><html lang="${html.lang}"><body style="display:grid;place-items:center;min-height:90vh;margin:0;padding:24px;color:#6e6e73;font:${Math.round(18 / scaleNow)}px/1.6 sans-serif;text-align:center">${mode === 'new' ? '還是空的。到「加零件」挑一個，或先挑一種開頭。' : '貼上網頁之後，會顯示在這裡。'}</body></html>`;
    coming?.remove(); ready = false; const f = coming = newFrame(); f.className = 'under'; f.srcdoc = page; box.insertBefore(f, frame); fit();
    f.addEventListener('load', () => setTimeout(() => { if (f === coming) { ready = true; swap(); } }, 80));
  });
  fit(); drawOut();
}
const later = () => { clearTimeout(drawT); drawT = setTimeout(draw, 300); };
function fit() {
  const w = box.clientWidth, h = box.clientHeight;
  if (!w) return;
  const full = small.matches ? w : size === 'phone' ? 390 : Math.max(1180, w), k = Math.min(1, w / full);
  for (const f of [frame, coming]) if (f) { f.style.width = full + 'px'; f.style.height = h / k + 'px'; f.style.transform = `scale(${k})`; f.style.left = Math.max(0, (w - full * k) / 2) + 'px'; }
  box.classList.toggle('phone', full < w); if (k !== scaleNow) { scaleNow = k; tell({ u: 1 / k }); }
}
let shownW = 0; new ResizeObserver(() => { const w = box.clientWidth; fit(); if (w && !shownW) draw(); shownW = w; }).observe(box);
addEventListener('message', e => {
  const m = e.data; if (!m || typeof m !== 'object') return;
  if (coming && e.source === coming.contentWindow) { if (m.ready) { ready = true; swap(); } return; }
  if (e.source !== frame.contentWindow) return;
  if (typeof m.y === 'number') keepY = m.y;
  if (Number.isInteger(m.pick) && mode === 'mine') aim(m.pick);
  if ('busy' in m) { busy = !!m.busy; if (busy) { tipDone(); $('toast').classList.remove('on'); } else swap(); }
  if (m.past === 'undo' || m.past === 'redo') travel(m.past);
  if (mode !== 'new') return;
  const at = i => Number.isInteger(i) ? now.blocks[i] : undefined, ref = at(m.ref);
  if ('move' in m) { const b = at(m.move); busy = false; if (!b || !ref || !moveTo(b.id, ref.id, m.where, { from: m.from })) tell({ back: 1 }); }
  if (at(m.step)) { const to = stepOf(at(m.step).id, m.way); if (to) moveTo(at(m.step).id, ...to, { at: m.at }); }
  if (at(m.cut)) cutOut(m.cut);
  if (Number.isInteger(m.open)) { open = m.open; drawNew(); if (open >= 0) { tipDone(); if (!small.matches) setView('order'); showRow(); } }
  if (at(m.set)) { open = m.set; setView('order'); drawNew(); showRow(); }
  if (at(m.addAt)) { spotAt = { id: at(m.addAt).id, where: m.where === 'above' ? 'above' : 'below' }; setView('add'); drawSpot(); $('side').scrollTop = 0; if (matchMedia('(pointer: fine)').matches) $('partQ').focus({ preventScroll: true }); }
  if (typeof m.text === 'string' && at(m.b)) { const b = at(m.b); busy = false; change(() => { if (m.w === 't') b.t = m.text.slice(0, 60); else if (Number.isInteger(m.w)) b.w = words({ ...b.w, [m.w]: m.text }); }); }
  if (m.drop && carry?.done) { const c = carry; carry = null; busy = false; if (BY.has(c.id)) usePart(c.id, ref && { id: ref.id, where: m.where }, m.from); }
  if (m.stop) endCarry();
});
const showRow = () => { const li = $('rows').children[open]; if (li) li.scrollIntoView({ block: 'nearest' }); };
function drawOut() {
  const n = mode === 'new' ? now.blocks.length : mine.list.length;
  $('out').hidden = !n;
}

/* ---------- 復原 ---------- */
const past = { new: [], mine: [] }, ahead = { new: [], mine: [] }, stateNow = () => JSON.stringify(mode === 'new' ? now : mine);
const keep = () => { if (mode === 'new') save('mk-new', now); else try { sessionStorage.setItem('mk-mine', JSON.stringify(mine)); } catch { /* 網頁太大就不記了 */ } };
const remember = () => { const p = past[mode]; p.push(stateNow()); if (p.length > 60) p.shift(); ahead[mode] = []; };
function change(f, o) {
  remember(); f(); if (mode === 'new') now.blocks = inOrder(now.blocks); keep(); drawSide(); draw(typeof o === 'function' ? o() : o);
}
function travel(way) {
  const [a, b] = way === 'undo' ? [past, ahead] : [ahead, past], s = a[mode].pop();
  if (!s) return;
  b[mode].push(stateNow()); const was = now.blocks[open]?.id;
  if (mode === 'new') { now = { ...JSON.parse(s), about: now.about }; open = was ? whereIs(was) : -1; } else { mine = JSON.parse(s); at = -1; }
  keep(); drawSide(); draw(); $('say').textContent = way === 'undo' ? '回到上一步了' : '重做了';
}
$('undoBtn').addEventListener('click', () => travel('undo')); $('redoBtn').addEventListener('click', () => travel('redo'));
const undoIt = ['復原', () => travel('undo')];
addEventListener('keydown', e => {
  if (!(e.ctrlKey || e.metaKey) || document.querySelector('dialog[open]') || /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) return;
  const k = e.key.toLowerCase(); if (k === 'z' || k === 'y') { e.preventDefault(); travel(k === 'y' || e.shiftKey ? 'redo' : 'undo'); }
});

/* 重畫清單之後，鍵盤的位置留在原來的地方，不會跳回最上面 */
function fill(box, kids, spare) {
  const a = document.activeElement, all = () => [...box.querySelectorAll('button,select,input')], i = box.contains(a) ? all().indexOf(a) : -1;
  box.replaceChildren(...kids);
  if (i < 0) return;
  const now = all(), to = now[i] && !now[i].disabled ? now[i] : now.slice(0, i + 1).reverse().concat(now).find(b => !b.disabled);
  (to || spare)?.focus({ preventScroll: true });
}

/* ---------- 左邊：排零件 ---------- */
const option = (v, t, on, off) => { const o = el('option', '', t); o.value = v; o.selected = on; o.disabled = !!off; return o; };
const field = (text, input) => { const l = el('label'); l.append(el('span', '', text), input); return l; };
const pickOf = (list, val, none, set, taken = () => false) => { const s = el('select'); s.append(option('', none, !val), ...list.map(x => option(x.id, x.n, x.id === val, taken(x)))); s.addEventListener('change', () => set(s.value)); return s; };
const whereIs = id => now.blocks.findIndex(b => b.id === id), orderKey = list => list.map(b => b.id + b.by).join();
function moveTo(id, ref, where, o) {
  const next = place(now.blocks, id, ref, where);
  if (orderKey(next) === orderKey(now.blocks)) return false;
  const was = now.blocks[open]?.id;
  change(() => { now.blocks = next; open = was ? whereIs(was) : -1; }, () => ({ to: whereIs(id), ...o }));
  const i = whereIs(id), mate = now.blocks[i].by ? now.blocks[i - 1] : now.blocks[i + 1]?.by && now.blocks[i + 1];
  $('say').textContent = mate ? `「${BY.get(id).n}」和「${BY.get(mate.id).n}」左右並排` : `「${BY.get(id).n}」移到第 ${i + 1} 個`;
  return true;
}
/* 不用拖也能移：方向鍵和按鈕走同一套。回傳要放到誰的哪一邊 */
function stepOf(id, way) {
  const lines = linesOf(now.blocks), n = lines.findIndex(l => l.some(b => b.id === id)), l = lines[n], mate = l.find(b => b.id !== id), ok = m => m && !pinned(m[0].id);
  if (way === 'up') return mate ? [mate.id, 'above'] : ok(lines[n - 1]) && [lines[n - 1][0].id, 'above'];
  if (way === 'down') return mate ? [mate.id, 'below'] : ok(lines[n + 1]) && [lines[n + 1][0].id, 'below'];
  if (mate) return (l[0] === mate) === (way === 'left') && [mate.id, way];
  const m = canPair(id) && [lines[n - 1], lines[n + 1]].find(m => m && m.length === 1 && canPair(m[0].id));
  return m && [m[0].id, way];
}
function step(id, way, cls = 'grip') {
  const to = stepOf(id, way);
  if (!to || !moveTo(id, ...to)) return;
  const li = $('rows').children[whereIs(id)], b = li.querySelector('.' + cls); (b && !b.disabled ? b : li.querySelector('.grip')).focus();
}
function cutOut(i) {
  const b = now.blocks[i], n = BY.get(b.id).n, was = now.blocks[open]?.id;
  change(() => { if (now.blocks[i + 1]?.by && !b.by) now.blocks[i + 1].by = 0; now.blocks.splice(i, 1); open = was && was !== b.id ? whereIs(was) : -1; });
  toast(`拿掉「${n}」了`, undoIt);
}
function drawNew() {
  if (drag) endDrag();
  $('rowsEmpty').hidden = !!now.blocks.length; $('rowsHint').hidden = !now.blocks.length; markParts();
  fill($('rows'), now.blocks.map((b, i) => {
    const it = BY.get(b.id), li = el('li'), top = el('div', 'r-top'), name = el('button', 'r-name', it.n), plain = kindOf(it) === 'block' && !TOP.includes(b.id);
    const about = [b.t, b.move && BY.get(b.move).n, b.bg && BY.get(b.bg).n].filter(Boolean).join('・') || CAT[it.c];
    name.type = 'button'; name.append(el('small', '', about)); name.setAttribute('aria-expanded', open === i);
    name.addEventListener('click', () => { open = open === i ? -1 : i; drawNew(); tell({ sel: open, go: 1 }); $('rows').children[i].querySelector('.r-name').focus(); });
    li.dataset.id = b.id; li.classList.toggle('half', !!(b.by || now.blocks[i + 1]?.by));
    const grip = pinned(b.id) ? el('span', 'r-pin') : iconBtn('grip', `移動：${it.n}`, () => name.click());
    if (pinned(b.id)) li.classList.add('pinned');
    else { grip.classList.add('grip'); grip.title = '拖著移動，也可以用方向鍵'; grip.addEventListener('keydown', e => { const way = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[e.key]; if (way) { e.preventDefault(); step(b.id, way); } }); }
    top.append(grip, name, iconBtn('cut', `拿掉：${it.n}`, () => cutOut(i)));
    li.append(top);
    if (open === i) {
      const more = el('div', 'r-more');
      if (!pinned(b.id)) {
        const go = el('div', 'chips full'), mate = li.classList.contains('half');
        [['up', '往上移'], ['down', '往下移'], ...(mate ? [b.by ? ['left', '換到左邊'] : ['right', '換到右邊']] : canPair(b.id) ? [['right', '和旁邊並排']] : [])].forEach(([way, text]) => { const x = el('button', 'chip go-' + way, text); x.type = 'button'; x.disabled = !stepOf(b.id, way); x.addEventListener('click', () => step(b.id, way, 'go-' + way)); go.append(x); });
        more.append(go);
      }
      if (plain) {
        const t = el('input'); t.type = 'text'; t.value = b.t; t.maxLength = 60; t.placeholder = '可以不寫';
        let first = true;
        t.addEventListener('input', () => { if (first) { remember(); first = false; } b.t = t.value; keep(); later(); drawUndo(); });
        const wide = field('在這個零件上面加標題', t); wide.className = 'full';
        more.append(wide, ...(STILL.includes(b.id) ? [] : [field('出場方式', pickOf(MOVES, b.move, '不動', v => change(() => { b.move = v; }, { play: i })))]),
          field('背景', pickOf(BGS, b.bg, '沒有', v => change(() => { b.bg = v; }), x => x.id !== b.bg && x.j && now.blocks.some(o => o.bg === x.id))));
        if (Object.keys(b.w).length) { const x = el('button', 'chip full', '把字改回原本的'); x.type = 'button'; x.addEventListener('click', () => change(() => { b.w = {}; })); more.append(x); }
        more.append(el('p', 'mk-note full', '在畫面上點這一塊的字，就能直接改。沒改到的字是示範，AI 會換成你的內容。'));
      } else more.append(el('p', 'mk-note', TOP.includes(b.id) ? '這個零件會固定在整頁的最上面。' : '這個零件管的是換頁的時候，預覽裡看不到。'));
      li.append(more);
    }
    return li;
  }), $('addBtn'));
  press($('pals'), 'pal', now.theme);
  $('easeBox').hidden = !now.blocks.some(b => b.move); $('easeSel').value = now.ease;
  if ($('about').value !== now.about) $('about').value = now.about;
}
/* ---------- 拖著移動 ----------
   滑鼠抓整張卡，手機抓左邊的點點，或按住卡片。其他卡片會讓出位置，放手就排好 */
let drag = null;
const noClick = () => { const no = c => { c.preventDefault(); c.stopPropagation(); }; addEventListener('click', no, { capture: true, once: true }); setTimeout(() => removeEventListener('click', no, true), 50); };
const rowsBox = $('rows'), side = $('side'), offY = z => small.matches ? scrollY : side.scrollTop * z, calm = matchMedia('(prefers-reduced-motion: reduce)'), cards = () => [...rowsBox.children].filter(li => li.dataset.id);
const slide = (li, was, z, ms = 200) => { const r = li.getBoundingClientRect(), x = was.left - r.left, y = was.top - r.top; if (!calm.matches && (x || y)) li.animate([{ transform: `translate(${x / z}px,${y / z}px)` }, { transform: 'none' }], { duration: ms, easing: 'cubic-bezier(.2,.7,.2,1)' }); };
function arrange(next, spare) {
  const z = drag.z, all = cards(), was = all.map(li => li.getBoundingClientRect());
  all.forEach(li => { li.getAnimations().forEach(a => a.cancel()); const i = next.findIndex(b => b.id === li.dataset.id); li.style.order = i * 2; li.classList.toggle('half', !!(next[i].by || next[i + 1]?.by)); });
  drag.spare.hidden = !spare;
  if (spare) { const i = Math.max(-1, ...drag.prev.map(id => { const n = next.findIndex(b => b.id === id); return next[n + 1]?.by ? n + 1 : n; })); drag.spare.style.order = i * 2 + 1; }
  all.forEach((li, i) => { if (li !== drag.li) slide(li, was[i], z); });
}
function lift() {
  const { li, id } = drag, lines = linesOf(now.blocks), n = lines.findIndex(l => l.some(b => b.id === id)), r = li.getBoundingClientRect(), z = r.width / li.offsetWidth;
  clearTimeout(drag.timer); getSelection().removeAllRanges();
  const ghost = el('ol', 'rows r-ghost'), copy = li.cloneNode(true); copy.querySelector('.r-more')?.remove(); ghost.append(copy); ghost.setAttribute('aria-hidden', 'true'); ghost.inert = true; ghost.style.width = r.width / z + 'px'; document.body.append(ghost);
  li.classList.add('slot'); document.documentElement.classList.add('dragging');
  const spare = el('li', 'r-spare'); spare.style.height = li.getBoundingClientRect().height / z + 'px'; spare.hidden = true; rowsBox.append(spare);
  Object.assign(drag, { on: true, ghost, spare, z, n, key: '', next: now.blocks, ox: r.left - drag.sx, oy: r.top - drag.sy, prev: (lines[n - 1] || []).map(b => b.id) });
  const box = new Map(cards().map(c => [c.dataset.id, c.getBoundingClientRect()]));
  drag.lines = lines.map(l => ({ ids: l.map(b => b.id), top: box.get(l[0].id).top + offY(z), bottom: Math.max(...l.map(b => box.get(b.id).bottom)) + offY(z) }));
  navigator.vibrate?.(8); follow();
}
/* 位置用抓起來那一刻量的，卡片讓位時才不會跳來跳去 */
function spotOf() {
  const { lines, n, id } = drag, y = drag.y + offY(drag.z), dx = drag.x - drag.sx, far = Math.abs(dx) > 48 * drag.z, side = dx < 0 ? 'left' : 'right';
  let k = lines.findIndex(l => y < l.bottom + 5); if (k < 0) k = lines.length - 1;
  const l = lines[k], mate = l.ids.find(x => x !== id);
  if (k === n) return mate && far && (l.ids[0] === mate) === (side === 'left') ? [mate, side] : null;
  if (far && l.ids.length === 1 && canPair(id) && canPair(mate)) return [mate, side];
  return [mate, y < (l.top + l.bottom) / 2 ? 'above' : 'below'];
}
function follow() {
  if (!drag?.on) return;
  const s = side.getBoundingClientRect(), top = small.matches ? 160 : s.top + 60, low = small.matches ? innerHeight - 100 : s.bottom - 60, v = drag.y < top ? drag.y - top : drag.y > low ? drag.y - low : 0;
  if (v) (small.matches ? window : side).scrollBy({ top: Math.max(-14, Math.min(14, v / 5)), behavior: 'instant' });
  drag.ghost.style.transform = `translate(${(drag.x + drag.ox) / drag.z}px,${(drag.y + drag.oy) / drag.z}px)`;
  const to = spotOf(), key = String(to);
  if (key !== drag.key) { drag.key = key; drag.to = to; drag.next = to ? place(now.blocks, drag.id, ...to) : now.blocks; arrange(drag.next, to && /left|right/.test(to[1]) && drag.lines[drag.n].ids.length === 1); }
  rAF(follow);
}
/* drop 是真的放下；不是的話，回到原來的地方 */
function endDrag(drop) {
  if (drop && drag.on) drag.to = spotOf();
  const d = drag; drag = null; clearTimeout(d.timer);
  if (!d.on) return;
  const from = d.ghost.firstChild.getBoundingClientRect();
  d.li.classList.remove('slot'); d.spare.remove(); cards().forEach(li => { li.style.order = ''; const i = whereIs(li.dataset.id); li.classList.toggle('half', !!(now.blocks[i]?.by || now.blocks[i + 1]?.by)); });
  document.documentElement.classList.remove('dragging'); d.ghost.remove();
  if (drop && d.to) moveTo(d.id, ...d.to);
  const li = cards().find(x => x.dataset.id === d.id);
  if (li) { slide(li, from, d.z, 240); if (drop) li.querySelector('.grip').focus({ preventScroll: true, focusVisible: false }); }
}
rowsBox.addEventListener('pointerdown', e => {
  const li = e.target.closest('li');
  if (drag || mode !== 'new' || e.button || !e.isPrimary || !li?.dataset.id || li.classList.contains('pinned') || e.target.closest('.r-more,.icon-btn:not(.grip)')) return;
  const now = !!e.target.closest('.grip') || e.pointerType === 'mouse';
  drag = { id: li.dataset.id, li, now, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, pid: e.pointerId };
  if (!now) drag.timer = setTimeout(lift, 320);
});
addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.pid) return;
  drag.x = e.clientX; drag.y = e.clientY;
  if (drag.on) return;
  const go = Math.hypot(drag.x - drag.sx, drag.y - drag.sy);
  if (drag.now && go > 5) { rowsBox.setPointerCapture?.(e.pointerId); lift(); } else if (!drag.now && go > 9) endDrag();
});
addEventListener('pointerup', e => {
  if (!drag || e.pointerId !== drag.pid) return;
  /* 放手那一下不要又當成點擊 */
  if (drag.on) noClick();
  endDrag(true);
});
addEventListener('pointercancel', e => { if (drag && e.pointerId === drag.pid) endDrag(); });
addEventListener('blur', () => { if (drag) endDrag(); });
addEventListener('keydown', e => { if (drag?.on && e.key === 'Escape') { e.preventDefault(); endDrag(); } });
rowsBox.addEventListener('touchmove', e => { if (drag?.on) e.preventDefault(); }, { passive: false });
rowsBox.addEventListener('contextmenu', e => { if (drag) e.preventDefault(); });

[['', '原本'], ...PALS.map(p => [p.id, p.n])].forEach(([id, n]) => {
  const c = colorsOf(id), b = el('button', '', ''), i = el('i'); b.type = 'button'; b.dataset.pal = id;
  (id ? BY.get(id).pal : [c.bg, c.ink, c.link, c.fill]).forEach(v => { const x = el('b'); x.style.background = v; i.append(x); });
  b.append(i, n); b.addEventListener('click', () => change(() => { now.theme = id; })); $('pals').append(b);
});
$('easeSel').append(option('', '零件原本的'), ...EASES.map(x => option(x.id, x.n)));
$('easeSel').addEventListener('change', e => change(() => { now.ease = e.target.value; }, { play: 'all' }));
$('about').addEventListener('input', e => { now.about = e.target.value; keep(); });

/* 收藏的零件自動放到合適的位置：動作套在區塊上，背景鋪在後面，配色管整頁 */
const RANK = it => TOP.includes(it.id) ? 0 : /^(bl-hero|bl-full|ty-hero)$/.test(it.id) ? 1 : /^(bl-cta|ux-next)$/.test(it.id) ? 8 : /^(ux-thumb|tr-native)$/.test(it.id) ? 9 : 5;
function putIn(s, ids) {
  const its = ids.map(id => BY.get(id)).filter(Boolean), by = k => its.filter(it => kindOf(it) === k), has = id => s.blocks.some(b => b.id === id);
  const fresh = [...by('block'), ...by('rule')].filter(it => !has(it.id)).sort((a, b) => RANK(a) - RANK(b)).map(it => B(it.id));
  /* 只收藏了小零件時，先放一個開頭，才像一頁 */
  if (!s.blocks.length) s.blocks = fresh.some(b => RANK(BY.get(b.id)) === 1) ? fresh : [...fresh.filter(b => TOP.includes(b.id)), B('ty-hero'), ...fresh.filter(b => !TOP.includes(b.id))]; else { let end = s.blocks.findIndex(b => RANK(BY.get(b.id)) >= 8); while (s.blocks[end]?.by) end--; s.blocks.splice(end < 0 ? s.blocks.length : end, 0, ...fresh); }
  const plain = () => s.blocks.filter(b => kindOf(BY.get(b.id)) === 'block' && !TOP.includes(b.id) && b.id !== 'ux-thumb'), left = [];
  if (!plain().length && by('move').concat(by('bg')).length) s.blocks.push(B('ty-hero'));
  const lay = (k, key) => by(k).filter(it => !s.blocks.some(b => b[key] === it.id)).forEach(it => { const spot = plain().find(b => !b[key] && (key !== 'move' || (BY.get(b.id).c !== 'scroll' && !STILL.includes(b.id)))); if (spot) spot[key] = it.id; else left.push(it.n); });
  lay('move', 'move'); lay('bg', 'bg');
  /* 速度感要有東西在動才看得出來 */
  if (by('ease')[0] && !s.blocks.some(b => b.move)) { const b = plain().find(b => !STILL.includes(b.id) && BY.get(b.id).c !== 'scroll'); if (b) b.move = 'fade-up'; }
  if (by('color')[0]) s.theme = by('color')[0].id;
  if (by('ease')[0]) s.ease = by('ease')[0].id;
  return left.concat(by('color').slice(1).map(x => x.n), by('ease').slice(1).map(x => x.n));
}
const faves = loadPicks;
/* 同時開兩個分頁時，兩邊保持一樣，不會互相蓋掉 */
addEventListener('storage', e => { if (mode !== 'new') return; if (e.key === 'mk-new') { now = fixNew(load('mk-new', BLANK)); drawSide(); draw(); } if (e.key === 'lib-picks') drawStarts(); });
function usePicks() {
  const ids = faves(); let left = []; open = -1;
  change(() => { left = putIn(now, ids); }, { play: 'all' });
  toast(left.length ? `放好了。這幾個沒有位置：${left.join('、')}` : `收藏的 ${ids.length} 個都放好了`);
}
function drawStarts() {
  const chip = (t, f, on) => { const b = el('button', 'chip', t); b.type = 'button'; if (on != null) b.setAttribute('aria-pressed', on); b.addEventListener('click', f); return b; };
  const n = faves().length;
  const same = JSON.stringify([now.theme, now.blocks]);
  fill($('starts'), [...STARTS.map(([name, theme, blocks]) => chip(name, () => { open = -1; keepY = 0; change(() => { now = { ...fixNew({ theme, blocks }), about: now.about }; }, { play: 'all' }); if (small.matches) setView('see'); toast(`「${name}」排好了`, undoIt); }, same === JSON.stringify([theme, fixNew({ blocks }).blocks]))), ...(n ? [chip(`我收藏的 ${n} 個`, usePicks)] : [])]);
}

/* ---------- 左邊：改我的網頁 ---------- */
const TIPS = [
  [/^h\d$/, ['fade-up', 'char-rise', 'draw-line', 'typewriter', 'text-fill']], [/^(p|span|blockquote|em|strong)$/, ['fade-up', 'blur-in', 'ty-dropcap', 'ux-scan', 'ux-plain']],
  [/^button$/, ['btn-sweep', 'ux-press', 'btn-ripple', 'pulse', 'ux-primary', 'ux-wording']], [/^a$/, ['link-line', 'btn-sweep', 'text-fill', 'ux-wording']],
  [/^(img|picture|figure|video)$/, ['ph-kenburns', 'ph-arch', 'ph-blob', 'ph-color', 'iris-in']], [/^(form|input|textarea|select|label)$/, ['ux-label', 'ux-inline', 'ux-keyboard', 'ux-short', 'ux-reason']],
  [/^(nav|header)$/, ['sc-shrink', 'burger', 'ux-here', 'fade-down']], [/^(ul|ol|li|table|tr|td|th|tbody)$/, ['fade-up', 'bl-cards', 'op-accordion', 'ux-scan', 'ux-group']],
  [/^footer$/, ['bl-cta', 'sh-wave', 'ux-next']], [/./, ['fade-up', 'bg-mesh', 'bg-paper', 'bl-cards', 'bl-quote', 'sh-wave', 'ux-scan']]
];
function aim(n) {
  at = n; drawMine();
  tell({ mark: n });
  if (small.matches) { setView('edit'); $('target').scrollIntoView({ block: 'center' }); }
}
function addMine(id) {
  const spot = spots(parse(mine.src)), e = spot[at], it = BY.get(id), whole = ['color', 'rule'].includes(kindOf(it)), n = whole ? -1 : at, how = whole ? 'ask' : waysOf(it, e)[0];
  if (it.j && how !== 'ask' && !DRESS.includes(id) && mine.list.some(c => c.id === id && c.how !== 'ask')) return toast(`「${it.n}」一頁放一次就好`);
  if (mine.list.some(c => c.how === 'replace' && inside(spot, c, n))) return toast('這裡已經整個換掉了，先拿掉那一個再加');
  if (mine.list.some(c => c.n === n && c.id === id)) return toast(`這裡已經有「${it.n}」了`);
  change(() => {
    /* 同一個地方只能有一種動作、一種外觀 */
    if (how === 'on') mine.list = mine.list.filter(c => !(c.n === n && c.how === 'on' && kindOf(BY.get(c.id)) === kindOf(it)));
    mine.list.push({ n, id, how });
  });
  toast(how === 'ask' ? `記下來了，「${it.n}」會寫在給 AI 的指令裡` : `加上「${it.n}」了`);
}
function drawMine() {
  const has = !!mine.src; $('pasteBox').hidden = has; $('changeBox').hidden = !has; 
  if (!has) return;
  const d = parse(mine.src), all = spots(d), e = all[at];
  $('places').replaceChildren(option('', '也可以從這裡選', !e), ...all.map((x, i) => [x, i]).filter(([x]) => /^(h\d|p|img|svg|button|a|nav|header|footer|main|section|form|ul|ol|table|article|blockquote|input|textarea|select|label)$/.test(x.localName) || [...x.childNodes].some(n => n.nodeType === 3 && n.data.trim())).slice(0, 400).map(([x, i]) => option(i, labelOf(x), i === at)));
  $('target').hidden = !e;
  if (e) {
    $('tName').textContent = nameIn(all, e); $('tUp').disabled = e.parentElement === d.body;
    fill($('tTips'), TIPS.find(([r]) => r.test(e.localName))[1].map(id => { const b = el('button', 'chip', BY.get(id).n); b.type = 'button'; b.addEventListener('click', () => addMine(id)); return b; }));
  }
  const nth = new Map(), total = new Map(), places = $('places');
  [...places.options].forEach(o => total.set(o.text, (total.get(o.text) || 0) + 1));
  [...places.options].forEach(o => { const t = o.text; if (total.get(t) > 1) { nth.set(t, (nth.get(t) || 0) + 1); o.text = `${t}（第 ${nth.get(t)} 個）`; } });
  fill($('changes'), mine.list.map((c, i) => {
    const it = BY.get(c.id), li = el('li'), top = el('div', 'r-top'), whole = c.n < 0, t = all[c.n], name = el('button', 'r-name', it.n), more = el('div', 'r-more');
    name.type = 'button'; name.append(el('small', '', whole ? '整個網頁' : nameIn(all, t))); name.addEventListener('click', () => { if (whole) return; at = c.n; drawMine(); tell({ mark: c.n, move: 1 }); });
    top.append(name, iconBtn('cut', `拿掉：${it.n}`, () => { change(() => mine.list.splice(i, 1)); toast(`拿掉「${it.n}」了`, undoIt); })); li.append(top);
    const ways = whole ? ['ask'] : waysOf(it, t);
    if (ways.length > 1) { const s = el('select'); s.append(...ways.map(w => option(w, WAY[w], w === c.how))); s.addEventListener('change', () => change(() => { c.how = s.value; tidy(); })); const f = field('怎麼用', s); f.className = 'full'; more.append(f); }
    if (c.how === 'ask') { const p = el('p', 'mk-note full', '預覽裡看不到，會寫清楚請 AI 改。'); more.append(p); }
    if (more.childNodes.length) li.append(more);
    return li;
  }), $('places'));
  $('mineNote').hidden = !warn.length; $('mineNote').textContent = warn.join(' ');
}
function checkSrc(s) {
  warn = [];
  if (!s.trim()) return '先貼上網頁的 HTML 程式碼。';
  if (/^\s*https?:\/\/\S+\s*$/.test(s)) return '這是網址，我們讀不到裡面的內容。請在電腦上打開那個網頁，按右鍵選「檢視網頁原始碼」，全部複製過來。用手機的話，可以改用「從零件開始排」。';
  if (!/<[a-z][^>]*>/i.test(s)) return '這看起來不是 HTML。HTML 會有像 <h1>、<p> 這樣的標記。';
  const d = parse(s), scripted = !!d.querySelector('script');
  d.body.querySelectorAll('script,style').forEach(e => e.remove());
  if (!d.body.textContent.trim() && !d.body.querySelector('img,svg,video,canvas,input,button')) return scripted ? '這個網頁的畫面是程式另外產生的，原始碼裡沒有內容，所以這裡看不到。可以改用「從零件開始排」，再把指令給你的 AI。' : '裡面沒有可以顯示的內容，檢查一下是不是只複製到一半。';
  const far = parse(s);
  if (hasCsp(far)) warn.push('這個網頁有安全設定（CSP），加上去的樣式可能會被擋住。建議用「複製給 AI」。');
  if ([...far.querySelectorAll('link[rel~=stylesheet]')].some(l => !/^(https?:)?\/\//.test(l.getAttribute('href') || ''))) warn.push('這個網頁的樣式放在另一個檔案，這裡讀不到，所以看起來會比較陽春。不影響複製給 AI。');
  else if ([...far.querySelectorAll('img')].some(l => !/^(https?:|\/\/|data:)/.test(l.getAttribute('src') || 'data:'))) warn.push('有些圖片放在你的電腦裡，這裡看不到。不影響複製給 AI。');
  return '';
}
function startMine(s) {
  const err = checkSrc(s); $('srcErr').textContent = err;
  if (err) return;
  mine = { src: s, list: [] }; past.mine = []; ahead.mine = []; at = -1; picking = true; keepY = 0; press($('pickMode'), 'pickmode', 'pick'); keep(); drawSide(); draw();
  if (small.matches) { setView('see'); $('views').querySelector('[data-view=see]').focus(); } else $('places').focus();
}
const DEMO = `<!DOCTYPE html>
<html lang="${html.lang}">
<head>
<meta charset="utf-8">
<title>小島工作室</title>
<style>
body { margin: 0; font: 17px/1.7 sans-serif; color: #333; background: #fbfaf7 }
header, section, footer { max-width: 860px; margin: 0 auto; padding: 40px 24px }
h1 { font-size: 44px; line-height: 1.2; margin: 0 0 12px }
img { width: 100%; max-width: 420px; border-radius: 8px }
button { padding: 12px 24px; border: 0; border-radius: 8px; background: #2f5d50; color: #fff; font: inherit }
</style>
</head>
<body>
<header>
<h1>小島工作室</h1>
<p>我們在巷子裡教大家做陶，週末開課。</p>
<button>預約體驗</button>
</header>
<section>
<h2>關於我們</h2>
<p>從揉土開始，兩個小時做出你的第一個杯子。不用經驗，工具都準備好了。</p>
<img src="https://parts.clchrf.com/img/photo-3.svg" alt="工作室的杯子">
</section>
<footer>
<p>海邊路 12 號</p>
<a href="#">怎麼來</a>
</footer>
</body>
</html>`;
$('srcGo').addEventListener('click', () => startMine($('src').value));
$('srcDemo').addEventListener('click', () => startMine(DEMO));
$('srcFile').addEventListener('click', () => $('file').click());
$('file').addEventListener('change', async e => { const f = e.target.files[0]; if (f) { $('src').value = await f.text(); startMine($('src').value); } e.target.value = ''; });
$('srcBack').addEventListener('click', () => { $('src').value = mine.src; mine = { src: '', list: [] }; past.mine = []; ahead.mine = []; at = -1; keep(); drawSide(); draw(); $('src').focus(); });
$('tUp').addEventListener('click', () => { const all = spots(parse(mine.src)), i = all.indexOf(all[at].parentElement); if (i >= 0) { aim(i); $('tUp').focus(); } });
$('places').addEventListener('change', e => { if (e.target.value === '') return; at = +e.target.value; drawMine(); tell({ mark: at, move: 1 }); $('places').focus(); });

/* ---------- 挑零件 ---------- */
let cat = '', partCat = 'block', spotAt = null, carry = null;
/* 出場方式和背景要套在一塊上面，這些塊可以套 */
const takes = b => kindOf(BY.get(b.id)) === 'block' && !TOP.includes(b.id);
const partIn = it => { const k = kindOf(it), b = now.blocks[open]; return k === 'color' ? now.theme === it.id : k === 'ease' ? now.ease === it.id : k === 'move' ? b?.move === it.id : k === 'bg' ? b?.bg === it.id : whereIs(it.id) >= 0; };
/* 小圖：和零件頁畫的是同一份，平常不動，滑過去才動 */
const thumbs = new IntersectionObserver(es => es.forEach(e => { const h = e.target.host_; if (e.isIntersecting) { if (!h.on) mount(h, h.item, { still: true }); } else if (h.on) unmount(h); }), { rootMargin: '200px 0px' });
function thumb(it, f) {
  const li = el('li'), b = el('button', 'th'), pic = el('span', 'th-pic'), h = el('span', 'host'); b.type = 'button'; b.dataset.id = it.id; b.title = it.d;
  h.item = it; h.inert = true; pic.host_ = h; pic.setAttribute('aria-hidden', 'true'); pic.append(h); b.append(pic, el('b', '', it.n)); li.append(b); thumbs.observe(pic);
  b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !RM.matches && h.on && !carry) mount(h, it, { still: false }); });
  b.addEventListener('pointerleave', () => { if (h.on && !RM.matches) mount(h, it, { still: true }); });
  b.addEventListener('click', f); return li;
}
const thSize = new ResizeObserver(es => es.forEach(e => { const p = e.target.querySelector('.th-pic'); if (p?.clientWidth) e.target.style.setProperty('--thumb', p.clientWidth / 360); }));
thSize.observe($('partList')); thSize.observe($('addList'));
function showThumbs(ul, list, f) {
  ul.querySelectorAll('.th-pic').forEach(p => { thumbs.unobserve(p); unmount(p.host_); });
  ul.replaceChildren(...list.map(it => thumb(it, () => f(it.id)))); const p = ul.querySelector('.th-pic'); if (p?.clientWidth) ul.style.setProperty('--thumb', p.clientWidth / 360);
}
const countOf = (words, list) => words ? list.length ? `找到 ${list.length} 個` : '沒有找到，換個說法試試。' : '';
function drawParts() {
  const q = $('partQ').value.trim(), list = find(q, ORDER.filter(it => q || !partCat || it.c === partCat));
  $('partCat').value = q ? '' : partCat; $('partN').textContent = countOf(q, list); showThumbs($('partList'), list, id => usePart(id)); markParts();
}
function markParts() { $('partList').querySelectorAll('.th').forEach(b => b.classList.toggle('in', partIn(BY.get(b.dataset.id)))); }
$('partCat').append(option('', '全部零件'), ...GROUPS.map(([, name, , cats]) => { const g = el('optgroup'); g.label = name; g.append(...Object.entries(cats).map(([c, n]) => option(c, n))); return g; }));
$('partCat').addEventListener('change', e => { partCat = e.target.value; $('partQ').value = ''; drawParts(); });
$('partQ').addEventListener('input', drawParts);
function drawSpot() { if (spotAt && whereIs(spotAt.id) < 0) spotAt = null; $('spotBar').hidden = !spotAt; $('startBox').hidden = !!spotAt; if (spotAt) $('spotText').textContent = (spotAt.where === 'above' ? '選一個，加在這塊上面：' : '選一個，加在這塊下面：') + BY.get(spotAt.id).n; }
$('spotNo').addEventListener('click', () => { spotAt = null; drawSpot(); });

/* 用一個零件：版面放進頁面，出場方式和背景套在一塊上，配色和速度感管整頁 */
function usePart(id, spot, from) {
  const it = BY.get(id), k = kindOf(it), off = partIn(it) && !spot;
  if (k === 'color') { change(() => { now.theme = off ? '' : id; }); return toast(off ? '配色改回原本的' : `整頁換成「${it.n}」了`, undoIt); }
  if (k === 'ease') { change(() => { now.ease = off ? '' : id; }, { play: 'all' }); return toast(now.blocks.some(b => b.move) ? `出場的速度感換成「${it.n}」了` : '記下來了。先幫零件選一種出場方式，才看得出差別', undoIt); }
  if (k === 'move' || k === 'bg') {
    const key = k === 'move' ? 'move' : 'bg', b = spot ? now.blocks[whereIs(spot.id)] : now.blocks[open];
    if (!b || !takes(b)) { if (small.matches) setView('see'); return toast(k === 'move' ? '先在畫面上點一塊，再選它的出場方式' : '先在畫面上點一塊，再選它的背景'); }
    const n = BY.get(b.id).n;
    if (k === 'move' && STILL.includes(b.id)) return toast(`「${n}」加上動作會看不清楚，換一塊試試`);
    if (k === 'bg' && it.j && now.blocks.some(o => o !== b && o.bg === id)) return toast(`「${it.n}」一頁放一次就好`);
    change(() => { b[key] = off ? '' : id; open = whereIs(b.id); }, { play: whereIs(b.id), to: small.matches ? whereIs(b.id) : undefined }); if (small.matches) setView('see');
    return toast(off ? `拿掉「${it.n}」了` : `「${n}」加上「${it.n}」了`, undoIt);
  }
  const old = whereIs(id);
  if (old >= 0) {
    if (spot) { spotAt = null; moveTo(id, spot.id, spot.where, { from }); drawSpot(); return tell({ quit: 1 }); }
    open = old; drawNew(); if (small.matches) { setView('see'); draw({ to: old }); } else tell({ sel: old, go: 1 });
    return toast(`「${it.n}」已經在頁面上了`);
  }
  const near = spot || spotAt || (now.blocks[open] && !pinned(now.blocks[open].id) && { id: now.blocks[open].id, where: 'below' });
  let next;
  if (near && !pinned(id)) next = place([...now.blocks, B(id)], id, near.id, near.where);
  else { let end = now.blocks.findIndex(x => RANK(BY.get(x.id)) >= 8); while (now.blocks[end]?.by) end--; const n = TOP.includes(id) ? 0 : end < 0 || RANK(it) >= 8 ? now.blocks.length : end; next = inOrder([...now.blocks.slice(0, n), B(id), ...now.blocks.slice(n)]); }
  spotAt = null; change(() => { now.blocks = next; open = whereIs(id); }, () => ({ to: whereIs(id), from, play: whereIs(id) })); drawSpot(); if (small.matches) setView('see');
  toast(`加上「${it.n}」了`, undoIt);
}

/* 從清單拖進畫面：手一直抓著，位置告訴畫面，由畫面決定放哪 */
const inBox = (x, y) => { const r = box.getBoundingClientRect(); return x > r.left && x < r.right && y > r.top && y < r.bottom; };
function endCarry(drop) {
  const c = carry; if (!c || c.done) return; clearTimeout(c.timer);
  if (!c.on) { carry = null; return; }
  c.ghost.remove(); unmount(c.pic); document.documentElement.classList.remove('dragging'); box.classList.remove('over');
  const hit = drop && inBox(c.x, c.y);
  if (hit && c.seen) { c.done = true; tell({ land: 1 }); setTimeout(() => { if (carry === c) carry = null; }, 1500); } else { carry = null; if (c.seen) tell({ quit: 1 }); if (hit) usePart(c.id); }
}
function carryOn() {
  const c = carry, it = BY.get(c.id), r = c.th.querySelector('.th-pic').getBoundingClientRect(), z = r.width / c.th.querySelector('.th-pic').offsetWidth;
  c.on = true; clearTimeout(c.timer); c.z = z; c.ghost = el('div', 'th-ghost'); const p = el('span', 'th-pic'), h = c.pic = el('span', 'host'); p.append(h); c.ghost.append(p, el('b', '', it.n)); c.ghost.setAttribute('aria-hidden', 'true'); c.ghost.inert = true; document.body.append(c.ghost); mount(h, it, { still: true });
  document.documentElement.classList.add('dragging'); getSelection().removeAllRanges(); carryMove();
}
function carryMove() {
  const c = carry, it = BY.get(c.id), k = kindOf(it), over = inBox(c.x, c.y), can = now.blocks.length && picking && !coming && !['color', 'ease', 'rule'].includes(k) && !TOP.includes(c.id);
  c.ghost.style.transform = `translate(${c.x / c.z}px,${c.y / c.z}px)`; c.ghost.classList.toggle('in', over && !!c.seen); box.classList.toggle('over', over && !can);
  if (!can || (!over && !c.seen)) return;
  const r = frame.getBoundingClientRect(), s = r.width / frame.offsetWidth; c.seen = true;
  tell({ carry: { id: c.id, kind: k === 'move' || k === 'bg' ? 'on' : '', p: canPair(c.id), x: (c.x - r.left) / s, y: (c.y - r.top) / s, away: !over } });
}
$('partList').addEventListener('pointerdown', e => {
  const th = e.target.closest('.th'); if (!th || carry || e.button || !e.isPrimary || small.matches) return;
  carry = { id: th.dataset.id, th, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, pid: e.pointerId, now: e.pointerType === 'mouse' };
  if (!carry.now) carry.timer = setTimeout(carryOn, 320);
});
addEventListener('pointermove', e => {
  const c = carry; if (!c || c.done || e.pointerId !== c.pid) return;
  c.x = e.clientX; c.y = e.clientY; if (c.on) return carryMove();
  const go = Math.hypot(c.x - c.sx, c.y - c.sy);
  if (c.now && go > 5) { $('partList').setPointerCapture?.(e.pointerId); carryOn(); } else if (!c.now && go > 9) endCarry();
});
addEventListener('pointerup', e => { if (!carry || carry.done || e.pointerId !== carry.pid) return; if (carry.on) noClick(); endCarry(true); });
addEventListener('pointercancel', e => { if (carry && e.pointerId === carry.pid) endCarry(); });
addEventListener('keydown', e => { if (carry?.on && e.key === 'Escape') { e.preventDefault(); endCarry(); } });
addEventListener('blur', () => { if (carry && !carry.done && document.activeElement !== frame) endCarry(); });
$('partList').addEventListener('dragstart', e => e.preventDefault());
$('partList').addEventListener('touchmove', e => { if (carry?.on) e.preventDefault(); }, { passive: false });
$('partList').addEventListener('contextmenu', e => { if (carry) e.preventDefault(); });

/* 「改我的網頁」用的挑零件視窗 */
function drawAdd() {
  const words = $('addQ').value.trim(), list = find(words, ORDER.filter(it => words || !cat || it.c === cat));
  fill($('addCats'), ['', ...Object.keys(CAT)].map(c => { const b = el('button', 'chip', c ? CAT[c] : '全部'); b.type = 'button'; b.setAttribute('aria-pressed', !words && cat === c); b.addEventListener('click', () => { cat = c; $('addQ').value = ''; drawAdd(); }); return b; }));
  $('addN').textContent = countOf(words, list); showThumbs($('addList'), list, id => { $('addDlg').close(); addMine(id); });
}
$('tMore').addEventListener('click', () => { cat = 'enter'; $('addQ').value = ''; $('addT').textContent = '這裡要用哪個零件'; $('addDlg').showModal(); drawAdd(); if (matchMedia('(pointer: fine)').matches) $('addQ').focus(); });
$('addQ').addEventListener('input', drawAdd);
$('addDlg').addEventListener('close', () => showThumbs($('addList'), [], () => {}));
$('addBtn').addEventListener('click', () => { spotAt = null; drawSpot(); setView('add'); });

/* ---------- 上面的切換 ---------- */
const drawUndo = () => { $('undoBtn').disabled = !past[mode].length; $('redoBtn').disabled = !ahead[mode].length; };
let tab = 'add', view = 'see';
function drawViews() {
  const shown = small.matches ? view : tab, cols = $('cols'); cols.dataset.view = view === 'see' ? 'see' : 'edit'; cols.dataset.tab = tab; $('addHint').textContent = small.matches ? '點一下就會放進畫面。' : '拖進右邊的畫面，或點一下。'; press($('views'), 'view', mode === 'mine' && view !== 'see' ? 'edit' : shown);
  $('views').querySelectorAll('button').forEach(b => { const v = b.dataset.view; b.hidden = v === 'see' ? false : (v === 'edit') !== (mode === 'mine'); });
  $('newBox').querySelectorAll('[data-tabbox]').forEach(d => { d.hidden = d.dataset.tabbox !== tab; });
}
function drawSide() {
  $('newBox').hidden = mode !== 'new'; $('mineBox').hidden = mode !== 'mine'; $('pickMode').hidden = mode === 'mine' && !mine.src; $('pickMode').firstElementChild.textContent = mode === 'new' ? '擺放' : '點選';
  if (mode === 'new') { drawStarts(); drawNew(); drawSpot(); } else drawMine(); drawUndo(); drawTip();
}
function setView(v) {
  const was = view; view = v; if (v !== 'see' && v !== 'edit') tab = v; drawViews(); if (small.matches && was !== v) scrollTo(0, 0);
  /* 小圖要看得到大小才畫得出來 */
  if (tab === 'add' && mode === 'new' && !$('partList').children.length && $('partList').offsetParent) drawParts();
}
function setMode(m) { mode = m; keepY = 0; open = -1; picking = true; press($('pickMode'), 'pickmode', 'pick'); press($('modes'), 'mode', m); save('mk-mode', m); view = m === 'mine' && !mine.src ? 'edit' : 'see'; drawViews(); drawSide(); setView(view); draw({ play: 'all' }); }
small.addEventListener('change', () => { drawViews(); setView(view); fit(); });
const tabs = (b0, key, f) => $(b0).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { press($(b0), key, b.dataset[key]); f(b.dataset[key]); } });
tabs('modes', 'mode', setMode);
tabs('views', 'view', setView);
tabs('sizes', 'size', v => { size = v; fit(); });
tabs('pickMode', 'pickmode', v => { picking = v === 'pick'; drawTip(); draw(picking ? {} : { play: 'all' }); });
$('again').addEventListener('click', () => draw({ play: 'all' }));
/* 第一次來的提示，會拖會點之後就不再出現 */
function drawTip() { $('tip').hidden = mode !== 'new' || !picking || !now.blocks.length || load('mk-tip', false); }
function tipDone() { if (mode === 'new' && !load('mk-tip', false)) { save('mk-tip', true); drawTip(); } }
$('tipNo').addEventListener('click', tipDone);

/* ---------- 拿走 ---------- */
$('outAi').addEventListener('click', () => copy(mode === 'new' ? promptNew(now) : promptMine($('attach').checked), mode === 'new' && !now.about.trim() ? '複製好了。貼上之後，記得把【】裡換成你的介紹' : '整頁都複製好了，貼給你的 AI 吧'));
const result = () => mode === 'new' ? pageOf(now) : htmlOf(applyMine(false));
const leftOver = () => { const n = mode === 'mine' ? mine.list.filter(c => c.how === 'ask').length : 0; return n ? `。有 ${n} 個要請 AI 改，不在裡面` : ''; };
$('outCode').addEventListener('click', () => copy(result(), '網頁的程式碼複製好了' + leftOver()));
$('outFile').addEventListener('click', () => {
  const a = el('a'); a.href = URL.createObjectURL(new Blob([result()], { type: 'text/html' })); a.download = 'my-page.html'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast('下載好了，打開 my-page.html 就看得到' + leftOver());
});

if (mine.src) { const e = checkSrc(mine.src); if (e) mine = { src: '', list: [] }; else { const n = spots(parse(mine.src)).length; mine.list = mine.list.filter(c => c.n < n && (c.n >= 0 || c.how === 'ask')); } } else mine.list = [];
const first = mode === 'new' && !load('mk-new', null);
if (first) now = fixNew({ theme: STARTS[0][1], blocks: STARTS[0][2] });
setMode(location.hash === '#picks' ? 'new' : location.hash === '#mine' ? 'mine' : load('mk-mode', 'new') === 'mine' ? 'mine' : 'new');
if (location.hash === '#picks') { history.replaceState(null, '', location.pathname); if (faves().length) { if (first) now = fixNew(BLANK); usePicks(); } }
/* 從零件頁按「放進我的網頁」過來的 */
const bring = location.hash.startsWith('#add-') ? location.hash.slice(5) : '';
if (BY.has(bring)) { history.replaceState(null, '', location.pathname); if (mode !== 'new') setMode('new'); usePart(bring); }
}
