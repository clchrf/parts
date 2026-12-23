/* Page builder: arrange parts into a page, or change your own page. The preview and the copied result are the same document */
{
'use strict';
const PALS = LIB.filter(x => x.pal), EASES = LIB.filter(x => x.c === 'ease'), MOVES = LIB.filter(x => x.tile), BGS = LIB.filter(x => x.c === 'bg');
const kindOf = it => it.pal ? 'color' : it.c === 'ease' ? 'ease' : it.tile ? 'move' : it.c === 'bg' ? 'bg' : it.id === 'tr-native' ? 'rule' : 'block';
const TOP = ['sc-progress', 'sc-shrink'];
const WIDE = ['bl-full', 'marquee', 'sh-wave', 'sh-slant', 'sh-scallop', 'sc-snap', 'sc-side', 'sc-grow'];
const DARK_BG = ['bg-aurora', 'bg-stars', 'bg-scope'], BUSY_BG = ['bg-waves', 'bg-flow', 'bg-scope', 'bg-stripes', 'bg-moving', 'bg-checker', 'bg-rays', 'bg-scallop'], PLAIN_BG = ['bg-dots', 'bg-grid'];
/* The text in these parts relies on the background behind it, so adding motion would hide it */
const STILL = ['ty-overlap'];
const NIGHT = { ink: '#f5f5f7', 'ink-2': '#c9c9ce', 'ink-3': '#a1a1a6', card: '#1c1c1e', fill: '#2c2c2e', 'fill-2': '#242426', line: '#48484a', link: '#6cb8ff', btn: '#f5f5f7', 'btn-ink': '#1d1d1f', red: '#ff6961', ok: '#4cc67f' };
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ICON = { cut: 'M6 6l12 12M18 6 6 18', grip: 'M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01' };
const iconBtn = (name, label, f) => { const b = el('button', 'icon-btn'); b.type = 'button'; b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[name]}"/></svg>`; b.title = label; b.setAttribute('aria-label', label); b.addEventListener('click', f); return b; };
const press = (box, key, val) => box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset[key] === val));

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

/* Start moving once scrolled into view; the content still shows without JavaScript or with reduced motion */
const PLAY_CSS = '/* Start moving only when scrolled into view */\n.play-wait { animation: none !important; visibility: hidden }';
const PLAY_JS = `if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const seen = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove('play-wait'); seen.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.play-in').forEach(e => { e.classList.add('play-wait'); seen.observe(e); });
}`;
const curveOf = id => ((BY.get(id)?.code.css || '').match(/transform [\d.]+m?s ([^;]+);/) || [])[1];
const needFont = css => /Noto Serif|font-variation|weight-wave/.test(css) ? '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@100..900&family=Noto+Serif+TC:wght@400;700&display=swap">\n' : '';
const partOf = it => codeOf(it, { part: 1 });
/* Take only the motion itself, not the sample box */
const scriptOf = it => it.code ? it.code.js || '' : jsOf(it);
const scriptsOf = (it, times) => times < 2 ? scriptOf(it) : [...Array(times).keys()].map(i => scriptOf(it).split(`document.querySelector('.${it.id}')`).join(`document.querySelectorAll('.${it.id}')[${i}]`)).join('\n\n');
const cssOf = it => it.code ? it.code.css : it.tile ? it.s : partOf(it).css;

const BLANK = { theme: '', ease: '', about: '', blocks: [] };
const B = (id, o) => ({ id, t: '', move: '', bg: '', by: 0, ...o });
const STARTS = [
  ['Shop page', 'pal-pottery', [B('sc-shrink'), B('bl-hero', { move: 'fade-up' }), B('bl-cards', { t: 'What we offer', move: 'fade-up' }), B('bl-quote', { bg: 'bg-paper' }), B('op-accordion', { t: 'Common questions' }), B('bl-cta', { move: 'zoom-in' })]],
  ['Portfolio', '', [B('ty-hero', { bg: 'bg-mesh', move: 'blur-in' }), B('bl-masonry', { t: 'Recent work', move: 'fade-up' }), B('bl-stats'), B('bl-quote'), B('btn-arrow', { t: 'Want to make something together?' })]],
  ['Event sign-up', 'pal-sea', [B('bl-full'), B('ty-steps', { t: 'How to join', move: 'fade-up' }), B('bl-timeline', { t: 'On the day' }), B('bl-price', { t: 'Choose a ticket' }), B('ux-label', { t: 'Leave your details' }), B('bl-cta')]],
  ['Article', 'pal-linen', [B('sc-progress'), B('ty-hero', { move: 'fade-in' }), B('ty-dropcap'), B('ph-kenburns'), B('ty-quote', { move: 'fade-up' }), B('ty-columns')]]
];
/* One part per line, or two side by side. by is 1 when it sits to the right of the one before */
const pinned = id => TOP.includes(id) || kindOf(BY.get(id)) === 'rule';
const canPair = id => !pinned(id) && !WIDE.includes(id) && BY.get(id).c !== 'scroll' && id !== 'ux-thumb';
const linesOf = list => list.reduce((o, b) => { if (b.by && o.length) o[o.length - 1].push(b); else o.push([b]); return o; }, []);
const flat = lines => lines.filter(l => l.length).flatMap(l => l.map((b, i) => ({ ...b, by: i ? 1 : 0 })));
/* Parts fixed to the top go first, page-change rules go last */
const inOrder = list => { const lines = linesOf(list).flatMap(l => l.length === 2 && l.every(b => canPair(b.id)) ? [l] : l.map(b => [b])), rank = l => TOP.includes(l[0].id) ? 0 : pinned(l[0].id) ? 2 : 1; return flat(lines.sort((a, b) => rank(a) - rank(b))); };
/* Put the part id above, below, left or right of ref */
function place(list, id, ref, where) {
  const b = list.find(x => x.id === id), lines = linesOf(list).map(l => l.filter(x => x !== b)).filter(l => l.length), n = lines.findIndex(l => l.some(x => x.id === ref));
  if (!b || n < 0 || pinned(id)) return list;
  if (where === 'left' || where === 'right') { if (lines[n].length > 1 || !canPair(id) || !canPair(ref)) return list; lines[n].splice(where === 'left' ? 0 : 1, 0, b); } else lines.splice(where === 'above' ? n : n + 1, 0, [b]);
  return inOrder(flat(lines));
}
/* Keep what is usable in old or broken data and skip the rest */
const str = x => typeof x === 'string' ? x : '', known = (id, k) => BY.has(id) && kindOf(BY.get(id)) === k ? id : '';
const fixNew = s => ({ theme: known(s?.theme, 'color'), ease: known(s?.ease, 'ease'), about: str(s?.about),
  blocks: inOrder((Array.isArray(s?.blocks) ? s.blocks : []).filter((b, i, a) => b && ['block', 'rule'].includes(BY.has(b.id) && kindOf(BY.get(b.id))) && a.findIndex(x => x && x.id === b.id) === i).map(b => B(b.id, { t: str(b.t), move: known(b.move, 'move'), bg: known(b.bg, 'bg'), by: b.by ? 1 : 0 }))) });
let now = fixNew(load('mk-new', BLANK)), open = -1, goTo = null;

function pageOf(s, live) {
  const used = s.blocks.map(b => BY.get(b.id)), rules = used.filter(it => kindOf(it) === 'rule'), blocks = s.blocks.filter(b => kindOf(BY.get(b.id)) === 'block');
  blocks.sort((a, b) => TOP.includes(b.id) - TOP.includes(a.id));
  const colors = colorsOf(s.theme), night = lum(colors.bg) < .2, extra = [], movesUsed = new Set(), bgs = new Set(), parts = blocks.map(b => BY.get(b.id));
  const mark = b => live ? ` data-b="${s.blocks.indexOf(b)}"` : '';
  /* Keep one main heading on the page; later ones become h2 */
  const big = parts.filter(it => /<h1/.test(partOf(it).html)).slice(1), h2 = (it, t) => big.includes(it) ? t.replace(/\bh1\b/g, 'h2') : t;
  const pairs = linesOf(blocks).some(l => l.length > 1);
  const body = blocks.map((b, i) => {
    const it = BY.get(b.id), c = { html: h2(it, partOf(it).html) }, note = `<!-- ${i + 1}. ${it.n} -->\n`;
    /* These two sit at the top level of the page so they can stay stuck to the top */
    if (TOP.includes(b.id)) return note + c.html.split('\n<article')[0].replace('>', mark(b) + '>');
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
    `/* Change the colours of the whole page here */\n:root {\n${varsOf(colors)}\n}`,
    `*, ::before, ::after { box-sizing: border-box }
body { margin: 0; background: var(--bg); color: var(--ink); font: 17px/1.6 ${html.lang === 'en' ? '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' : '-apple-system, BlinkMacSystemFont, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif'}; overflow-x: clip }
img { max-width: 100% }
.block { position: relative; padding: clamp(40px, 7vw, 84px) max(20px, (100% - 1080px) / 2) }
.wide { padding: 0; overflow-x: clip }
.wide .block-title { padding-top: 40px }
.in { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); justify-items: center }
.mid { max-width: 760px; margin-inline: auto }
.block-title { max-width: 100%; margin: 0 0 28px; overflow-wrap: anywhere; font-size: clamp(26px, 4vw, 38px); line-height: 1.25; text-align: center }`,
    pairs && `/* Two blocks side by side; they stack on phones */
@media (min-width: 900px) {
  .pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); padding-inline: max(0px, (100% - 1120px) / 2) }
  .pair > .block { display: grid; grid-template-columns: minmax(0, 1fr); align-items: center }
}`,
    bgs.size && '/* Background behind a section */\n.block > .back { position: absolute; inset: 0; width: 100%; height: 100%; min-height: 0; aspect-ratio: auto }',
    s.blocks.some(b => BUSY_BG.includes(b.bg)) && '/* A card on top of busy backgrounds, so the text stays readable */\n.panel { padding: clamp(24px, 5vw, 48px); border-radius: 28px; background: var(--card) }',
    ...css, ...extra, s.theme && s.blocks.some(b => b.id === 'bl-cta') && `/* Make this section follow the page colours too */\n.bl-cta { background: ${colors.fill}; color: ${colors.ink} }\n.bl-cta button { background: ${colors.btn}; color: ${colors['btn-ink']} }`,
    movesUsed.size && PLAY_CSS,
    movesUsed.size && curve && `/* Timing of the entrance motion: ${BY.get(s.ease).n} */\n.play-in { animation-timing-function: ${curve} }`,
    moving.length && calmOf(moving)
  ].filter(Boolean).join('\n\n');
  const js = [...all.map(scriptOf), movesUsed.size && PLAY_JS].filter(Boolean).join('\n\n');
  return `<!DOCTYPE html>
<html lang="${html.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>My page</title>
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
  const it = BY.get(b.id), more = [b.by && `to the right of number ${i}, side by side, stacked on phones`, b.t && `heading “${b.t}”`, b.move && `entrance ${nameOf(BY.get(b.move))}`, b.bg && `background ${nameOf(BY.get(b.bg))}`].filter(Boolean);
  return `${i + 1}. ${nameOf(it)}${more.length ? ': ' + more.join(', ') : ''}`;
};
function promptNew(s) {
  const list = s.blocks.map(b => BY.get(b.id)), ux = list.filter(it => it.say), tips = [...new Set(list.map(it => it.b).filter(Boolean))];
  return `Below is a page I arranged. Please turn it into a real page I can use. Keep the layout, order, colours and movement exactly the same. Do not redesign it.

${s.about.trim() ? `About me: ${s.about.trim()}` : 'About me: [write who you are, what you do, and what visitors should do after reading]'}

From top to bottom, the page has:
${s.blocks.map(orderLine).join('\n')}

Please do this:
- The text, numbers and photos are samples. Replace them with my own content.
- Mark anything you do not know as “to be added” and list those at the end. Do not make things up.
- Use my photos and add alt text. Where I have not given a photo yet, keep the sample image. Do not use file names that do not exist.
- Use only one main heading (h1) on the page.
- Make it easy to read on both computers and phones, and keep the “reduce motion” setting.
${ux.length ? `
These sections are about being easy to use, so please really do each point:
${ux.map(it => `${it.n}: \n${it.do.map(d => '- ' + d).join('\n')}`).join('\n')}
` : ''}${tips.length ? `
More notes:
${tips.map(t => '- ' + t).join('\n')}
` : ''}
Here is the arranged page:
\`\`\`html
${pageOf(s)}
\`\`\``;
}

let mine = { src: '', list: [], ...(() => { try { return JSON.parse(sessionStorage.getItem('mk-mine')) } catch { return null } })() };
const WAYS = ['on', 'below', 'above', 'replace', 'ask'];
let mode = 'new', picking = true, at = -1, warn = [];
mine.src = str(mine.src); mine.list = (Array.isArray(mine.list) ? mine.list : []).filter(c => c && BY.has(c.id) && Number.isInteger(c.n) && WAYS.includes(c.how));
const DRESS = ['typewriter', 'char-rise', 'text-flow', 'text-shine', 'draw-line', 'scramble', 'text-fill', 'glitch', 'btn-sweep', 'link-line', 'btn-press', 'btn-ripple', 'btn-shine', 'border-spin', 'st-submit', 'sc-words', 'ty-dropcap', 'ty-quote', 'sh-bubble', 'sh-tape'];
const VOID = /^(IMG|INPUT|BR|HR|VIDEO|IFRAME|SELECT|TEXTAREA|CANVAS|PICTURE|SVG)$/i;
/* Keep noscript as a comment so its content does not spill onto the page; it is put back on output */
const parse = s => new DOMParser().parseFromString(s.replace(/<noscript\b[\s\S]*?<\/noscript>/gi, m => `<!--ns:${encodeURIComponent(m).replace(/-/g, '%2D')}-->`), 'text/html');
const spots = d => [...d.body.querySelectorAll('*:not(script):not(style):not(link):not(meta):not(br):not(template):not(noscript)')].filter(e => !e.ownerSVGElement);
const snip = (s, n = /[\u3400-\u9fff]/.test(s) ? 16 : 30) => { s = s.replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n) + '…' : s; };
const TAGS = { h1: 'Main heading', h2: 'Heading', h3: 'Small heading', h4: 'Small heading', h5: 'Small heading', h6: 'Small heading', p: 'Text', img: 'Image', picture: 'Image', svg: 'Icon', a: 'Link', button: 'Button', nav: 'Menu', header: 'Page header', footer: 'Page footer', main: 'Main content', section: 'Section', article: 'Articles', ul: 'List', ol: 'List', li: 'List item', form: 'Form', input: 'Input', textarea: 'Input', select: 'Dropdown menu', label: 'Field label', table: 'Table', video: 'Video', figure: 'Image', blockquote: 'Quote' };
const labelOf = e => { const t = TAGS[e.localName] || 'Section', head = /^(header|footer|section|article|main|nav|div|form)$/.test(e.localName) && e.querySelector('h1,h2,h3,h4'), w = snip(e.getAttribute('alt') || e.getAttribute('placeholder') || (head || e).textContent || ''); return w ? `${t} “${w}”` : t; };
/* When several places look the same, say which one */
const nameIn = (all, e) => { const l = labelOf(e), same = all.filter(x => x.localName === e.localName && labelOf(x) === l); return same.length > 1 ? `${l} (no. ${same.indexOf(e) + 1})` : l; };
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
/* Paragraphs, headings and buttons cannot hold block content */
const tight = e => { let p = null; for (let x = e.parentElement; x; x = x.parentElement) if (/^(p|h\d|button|label|pre)$/.test(x.localName)) p = x; return p; };
const CELLS = /^(tr|tbody|thead|tfoot|caption|colgroup|col|option|optgroup|dt|dd|summary|source|track)$/;
/* How this part can be used at this place; the first one is the default */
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
const WAY = { on: 'Use it here', below: 'Add below it', above: 'Add above it', replace: 'Replace it', ask: 'Ask AI to change it this way' };
/* These two are effects on top of a button, so its own colour and size stay */
const OVER = ['btn-ripple', 'btn-shine'];
const dressCss = it => OVER.includes(it.id) ? cssOf(it).replace(new RegExp(`(\\.${it.id} \\{)[^}]*`), '$1 position: relative; overflow: hidden ') : ['text', 'type', 'scroll'].includes(it.c) ? cssOf(it).replace(new RegExp(`(\\.${it.id} \\{)([^}]*)`), (m, a, b) => a + b.replace(/\s*font-size:[^;}]*;?/, '')) : cssOf(it);
/* When the original photo is used, the small sample size grows to fit a real photo */
const photoCss = it => cssOf(it).replace(/width: (\d+)px; height: (\d+)px/, 'width: min(100%, 360px); height: auto; aspect-ratio: $1 / $2');
const cssFor = c => { const it = BY.get(c.id); return c.how !== 'on' ? cssOf(it) : DRESS.includes(c.id) ? dressCss(it) : it.c === 'photo' ? photoCss(it) : cssOf(it); };
const HELP_BG = '/* Background behind the content */\n.has-back { position: relative; isolation: isolate }\n.has-back > .back { position: absolute; inset: 0; z-index: -1; width: 100%; height: 100%; min-height: 0; aspect-ratio: auto; border-radius: inherit }';
function sharedFor(list) {
  const its = [...new Set(list.map(c => BY.get(c.id)))].filter(it => !it.code), on = new Set(list.filter(c => c.how === 'on').map(c => c.id)), moving = its.filter(moves);
  const box = its.filter(it => !on.has(it.id) && !it.tile), root = rootOf(its.map(it => cssOf(it) + it.h).join('\n'), its.filter(it => /var\(--/.test(cssOf(it) + it.h)));
  return [box.length && boxOf(box), root, list.some(c => c.how === 'on' && kindOf(BY.get(c.id)) === 'bg') && HELP_BG, list.some(c => BY.get(c.id).tile) && PLAY_CSS, moving.length && calmOf(moving)].filter(Boolean).join('\n\n');
}
/* Use one part at one place and return what that place becomes. Shared by the preview and the AI request */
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
  if (n > mine.list.length) toast(`This place was replaced, so ${n - mine.list.length} earlier changes inside it were removed`);
}
function applyMine(pick) {
  const d = parse(mine.src), all = spots(d);
  if (pick) { all.forEach((e, i) => e.setAttribute('data-mk', i)); d.body.setAttribute('data-mk', -1); }
  /* Looks first, then motion and background, then parts above and below, and replacing last, so nothing overwrites another */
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
  move: 'Make this place move in this way. Adding the class is enough. Do not change its layout or size.', bg: 'Put this behind the place as a background. The text in front must stay easy to read.', photo: 'Keep the original photo and change only how it is shown.', dress: 'Keep the original words and change only the look.',
  below: 'Add this below it and keep what is there. Use content that fits my page.', above: 'Add this above it and keep what is there. Use content that fits my page.', replace: 'Replace it with this, but bring over the original text, links and photos.', ask: 'Change this place in this way, matching the current look of my page.'
};
const doOf = c => { const it = BY.get(c.id), k = kindOf(it); return k === 'color' ? COLOR_NOTE : k === 'ease' ? EASE_NOTE : c.how === 'on' ? DO[k === 'move' ? 'move' : k === 'bg' ? 'bg' : it.c === 'photo' ? 'photo' : 'dress'] : DO[c.how]; };
const hasCsp = d => !!d.querySelector('meta[http-equiv="Content-Security-Policy" i]');
function promptMine(attach) {
  const d = parse(mine.src), shared = sharedFor(mine.list), done = new Set(), sameName = [...new Set(mine.list.map(c => c.id))].filter(id => d.querySelector('.' + id) || [...d.querySelectorAll('style')].some(e => new RegExp(`\\.${id}(?![\\w-])`).test(e.textContent))).map(id => '.' + id);
  return `Please change my page in ${mine.list.length} places. Do every one of them, and do not touch anything that is not listed.

${mine.list.map((c, i) => {
    const it = BY.get(c.id), p = placeOf(c, d), again = done.has(c.id); done.add(c.id);
    const whole = kindOf(it) === 'color' || kindOf(it) === 'rule', k = kindOf(it);
    /* Write out the finished result, so there is no guessing which words are samples */
    const h = c.how !== 'on' || k === 'bg' ? partOf(it).html : k === 'move' ? '' : put(parse(''), c, p.e.cloneNode(true)).outerHTML;
    return `## ${i + 1}. ${whole ? 'The whole page' : p.name}
${whole ? '' : `Place: \`${p.sel}\`, starting with \`${p.open}\`\n`}Part to use: ${nameOf(it)}. ${lookOf(it)}
How to use it: ${doOf(c)}
${it.say ? it.do.map(s => '- ' + s).join('\n') + '\n' : ''}${again ? 'The code is the same as the same part above. No need to add it again.' : `\`\`\`html\n${joinCode({ html: h, css: cssFor(c), js: scriptsOf(it, mine.list.filter(x => x.id === c.id && x.how !== 'ask').length) })}\n\`\`\``}`;
  }).join('\n\n')}
${shared || mine.list.some(c => BY.get(c.id).tile) ? `
## Shared by the parts above. Add it once for the whole page
\`\`\`html
${joinCode({ css: shared, js: mine.list.some(c => BY.get(c.id).tile) ? PLAY_JS.replace('.play-in', mine.list.filter(c => BY.get(c.id).tile).map(c => '.' + c.id).filter((x, i, a) => a.indexOf(x) === i).join(', ')) : '' })}
\`\`\`
` : ''}
Notes:
- Class names can change, but do not affect the rest of the page.
- Replace sample text and numbers with content from my page. Mark anything missing as “to be added”. Do not make things up. Keep the sample image where there is no photo yet.
- Keep the “reduce motion” setting, and make it easy to read on phones.
${sameName.length ? `- My page already uses these class names: ${sameName.join(', ')}. Please rename the new ones.\n` : ''}${hasCsp(d) ? '- My page has a security setting (CSP). Please let the new styles and scripts work, but do not turn the whole setting off.\n' : ''}
${attach ? `This is my page now. Please give me the complete HTML after the changes:\n${fence(mine.src)}html\n${mine.src.trim()}\n${fence(mine.src)}` : 'Please make the changes directly in my files. When done, tell me in simple words what changed in each place.'}`;
}

const frame = $('frame'); let keepY = 0, size = 'wide', drawT, putT;
const BRIDGE = (y, to) => `<script>(() => {
  /* Scroll only the preview, not the page around it */
  const to = e => scrollTo({ top: e.getBoundingClientRect().top + scrollY, behavior: 'instant' }), say = m => parent.postMessage(m, '*'), show = n => { const e = document.querySelector('[data-b="' + n + '"]'); if (e) to(e); };
  addEventListener('submit', e => e.preventDefault());
  addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented) return; e.preventDefault(); const h = a.getAttribute('href'); if (h.length > 1 && h[0] === '#') { const t = document.getElementById(h.slice(1)); if (t) to(t); } });
  addEventListener('scroll', () => say({ y: scrollY }), { passive: true });
  addEventListener('message', e => { if (e.source === parent && e.data && 'to' in e.data) show(e.data.to); });
  const back = () => ${to == null ? `scrollTo(0, ${y})` : `show(${to})`};
  back(); addEventListener('load', back, { once: true });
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
/* Drag inside the preview: the page shrinks, the picked block follows your hand, and the blue line shows where it lands */
const MOVER = list => `<style>
.mk-tag,.mk-line{position:fixed;left:0;top:0;z-index:2147483647;visibility:hidden}
.mk-tag{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 20px 0 14px;border-radius:99px;background:#1d1d1f;color:#fff;font:600 16px/1.2 sans-serif;white-space:nowrap;box-shadow:0 0 0 2px #fff,0 10px 30px -8px #0009;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.mk-tag svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round}
.mk-line{border-radius:9px;background:#0a84ff;pointer-events:none}
@media (min-width:1000px){.mk-tag{min-height:54px;font-size:22px}.mk-tag svg{width:28px;height:28px}}
.mk-moving,.mk-moving *{cursor:grabbing!important;user-select:none!important;-webkit-user-select:none!important}
.mk-moving body{transform:scale(var(--mk-k));transition:transform .22s cubic-bezier(.2,.7,.2,1)}
.mk-moving [data-b]:not(.mk-lift){transition:translate .22s cubic-bezier(.2,.7,.2,1)}
.mk-moving .play-wait{visibility:visible!important}
.mk-lift{position:relative;z-index:99;border-radius:28px;background:var(--bg);box-shadow:0 0 0 4px #0a84ff,0 60px 120px -30px #0008;opacity:.86;pointer-events:none}
@media (prefers-reduced-motion:reduce){.mk-moving body,.mk-moving [data-b]{transition:none!important}}
</style><script>(() => {
  const P = ${JSON.stringify(list).replace(/</g, '\\u003c')}, K = innerWidth < 700 ? .4 : .5, root = document.documentElement, of = e => P[e.dataset.b], all = [...document.querySelectorAll('[data-b]')].filter(e => of(e).m);
  const tag = document.createElement('div'), name = document.createElement('span'), line = document.createElement('div'); let cur, d;
  tag.className = 'mk-tag'; line.className = 'mk-line'; tag.setAttribute('aria-hidden', 'true');
  tag.innerHTML = '<svg viewBox="0 0 24 24"><path d="${ICON.grip}"/></svg>'; tag.append(name); root.append(line, tag);
  const go = y => scrollTo({ top: y, behavior: 'instant' });
  const put = () => {
    if (d && d.on) return;
    const r = cur && cur.getBoundingClientRect(); tag.style.visibility = r && r.bottom > 40 && r.top < innerHeight - 40 ? 'visible' : 'hidden';
    if (r) tag.style.transform = 'translate(' + (r.left + r.width / 2) + 'px,' + Math.max(8, Math.min(r.top + 8, r.bottom - 60)) + 'px) translateX(-50%)';
  };
  const aim = e => { if (d || e === cur) return; cur = e; if (e) name.textContent = of(e).n; put(); };
  addEventListener('pointerover', e => { const b = e.target.closest && e.target.closest('[data-b]'); if (b && all.includes(b)) aim(b); });
  root.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') aim(null); });
  addEventListener('scroll', put, { passive: true }); addEventListener('resize', () => cur ? put() : first());
  const first = () => { if (innerHeight > 80) aim(all.find(e => e.getBoundingClientRect().bottom > 80)); }; addEventListener('load', first);
  const alone = e => !e.parentElement.matches('.pair') || [...e.parentElement.children].every(x => x === e || x === d.e);
  const rest = () => [...document.querySelectorAll('[data-b]')].filter(e => d.e.compareDocumentPosition(e) & 4);
  const lift = () => {
    const r = d.e.getBoundingClientRect(); d.on = 1; d.y0 = scrollY; d.o = scrollY + d.y; d.h = root.scrollHeight;
    d.cx = r.left + r.width / 2; d.top = r.top + scrollY;
    document.body.style.transformOrigin = '50% ' + d.o + 'px'; root.style.setProperty('--mk-k', K); root.classList.add('mk-moving');
    /* Once it is picked up, the ones below close the gap */
    if (!d.e.parentElement.matches('.pair')) { d.h -= r.height; rest().forEach(e => { e.style.translate = '0 ' + -r.height + 'px'; }); } d.e.classList.add('mk-lift'); tick();
  };
  const look = () => {
    const mid = innerWidth / 2, X = mid + (d.cx - mid) * K, Y = d.o + (d.top - d.o) * K;
    d.e.style.translate = (d.x - X) / K + 'px ' + (d.y + scrollY - Y - 14) / K + 'px';
    tag.style.transform = 'translate(' + d.x + 'px,' + (d.y - 27) + 'px) translateX(-50%)';
    let best, far = 1e9;
    all.forEach(e => {
      if (e === d.e) return;
      const r = e.getBoundingClientRect(), dy = Math.max(r.top - d.y, d.y - r.bottom, 0), dx = Math.max(r.left - d.x, d.x - r.right, 0), n = dy * 1e4 + dx;
      if (n < far) { far = n; best = { e, r, dy }; }
    });
    d.to = null; line.style.visibility = 'hidden';
    if (!best) return;
    const { e, r } = best, at = (d.x - r.left) / r.width, side = innerWidth >= 900 && !best.dy && of(d.e).p && of(e).p && alone(e) && (at < .27 ? 'left' : at > .73 ? 'right' : '');
    const where = side || (d.y < r.top + r.height / 2 ? 'above' : 'below'), box = side || !e.parentElement.matches('.pair') ? r : e.parentElement.getBoundingClientRect(), T = 8;
    d.to = { ref: +e.dataset.b, where };
    const [x, y, w, h] = side ? [side === 'left' ? r.left : r.right - T, r.top, T, r.height] : [box.left, (where === 'above' ? box.top : box.bottom) - T / 2, box.width, T];
    line.style.cssText = 'visibility:visible;width:' + w + 'px;height:' + h + 'px;transform:translate(' + x + 'px,' + y + 'px)';
  };
  const tick = () => {
    if (!d || !d.on) return;
    const edge = Math.min(110, innerHeight / 5), v = d.y < edge ? d.y - edge : d.y > innerHeight - edge ? d.y - innerHeight + edge : 0;
    if (v) { const lo = d.o * (1 - K) - edge * 1.5, hi = d.o + (d.h - d.o) * K - innerHeight + edge * 1.5; if (v < 0 ? scrollY > lo : scrollY < hi) go(scrollY + Math.max(-22, Math.min(22, v / 4))); }
    look(); requestAnimationFrame(tick);
  };
  const stop = send => {
    const o = d; d = null;
    if (!o) return;
    if (!o.on) { if (send) parent.postMessage({ open: +o.e.dataset.b }, '*'); return; }
    root.classList.remove('mk-moving'); o.e.classList.remove('mk-lift'); document.querySelectorAll('[data-b]').forEach(e => { e.style.translate = ''; }); line.style.visibility = 'hidden'; document.body.style.transformOrigin = ''; go(o.y0); put();
    if (send && o.to) parent.postMessage({ move: +o.e.dataset.b, ref: o.to.ref, where: o.to.where }, '*');
  };
  tag.addEventListener('pointerdown', e => { if (e.button || !cur || d) return; e.preventDefault(); focus(); tag.setPointerCapture(e.pointerId); d = { e: cur, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY }; });
  tag.addEventListener('pointermove', e => { if (!d) return; d.x = e.clientX; d.y = e.clientY; if (!d.on && Math.hypot(d.x - d.sx, d.y - d.sy) > 5) lift(); });
  tag.addEventListener('pointerup', () => { if (d && d.on) look(); stop(1); });
  tag.addEventListener('pointercancel', () => stop()); addEventListener('blur', () => stop());
  addEventListener('keydown', e => { if (e.key === 'Escape') stop(); });
})()<\/script>`;
const tail = (doc, more) => { const i = Math.max(-1, ...[...doc.matchAll(/<\/body>/gi)].map(m => m.index)); return i < 0 ? doc + more : doc.slice(0, i) + more + doc.slice(i); };
function draw(to) {
  clearTimeout(drawT);
  const pick = mode === 'mine' && picking; let doc = '';
  if (mode === 'new') doc = now.blocks.length ? tail(pageOf(now, true), BRIDGE(keepY, to) + MOVER(now.blocks.map(b => ({ n: BY.get(b.id).n, m: !pinned(b.id), p: canPair(b.id) })))) : '';
  else if (mine.src) {
    const d = applyMine(pick);
    if (pick) {
      d.querySelectorAll('script,meta[http-equiv],base').forEach(e => e.remove());
      d.querySelectorAll('*').forEach(e => [...e.attributes].forEach(a => { if (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value)) e.removeAttribute(a.name); }));
    }
    doc = tail(htmlOf(d), BRIDGE(keepY, null) + (pick ? PICKER.replace('AT', at) : ''));
  }
  /* When many changes happen at once, draw only the last one */
  const page = doc || `<!DOCTYPE html><html lang="${html.lang}"><body style="display:grid;place-items:center;min-height:90vh;margin:0;padding:24px;color:#6e6e73;font:18px/1.6 sans-serif;text-align:center">${mode === 'new' ? 'Choose a starting point and the whole page will appear here.' : 'Paste your page, then press Start.'}</body></html>`;
  clearTimeout(putT); putT = setTimeout(() => { frame.srcdoc = page; });
  fit(); drawOut();
}
const later = () => { clearTimeout(drawT); drawT = setTimeout(draw, 350); };
function fit() {
  const box = $('frameBox'), w = box.clientWidth, h = box.clientHeight;
  if (!w) return;
  const small = matchMedia('(max-width: 900px)').matches, want = small ? w : size === 'phone' ? 390 : Math.max(1180, w), k = Math.min(1, w / want);
  frame.style.width = want + 'px'; frame.style.height = h / k + 'px'; frame.style.transform = `scale(${k})`; frame.style.left = Math.max(0, (w - want * k) / 2) + 'px';
}
new ResizeObserver(fit).observe($('frameBox'));
addEventListener('message', e => {
  if (e.source !== frame.contentWindow || !e.data) return;
  if (typeof e.data.y === 'number') keepY = e.data.y;
  if (Number.isInteger(e.data.pick) && mode === 'mine') aim(e.data.pick);
  if (mode !== 'new') return;
  const [b, ref] = [now.blocks[e.data.move], now.blocks[e.data.ref]];
  if (b && ref) moveTo(b.id, ref.id, e.data.where);
  if (now.blocks[e.data.open]) { open = e.data.open; drawNew(); if (matchMedia('(max-width: 900px)').matches) setView('edit'); $('rows').children[open].scrollIntoView({ block: 'center' }); }
});
function drawOut() {
  const n = mode === 'new' ? now.blocks.length : mine.list.length;
  $('out').hidden = !n;
}

const past = { new: [], mine: [] };
const keep = () => { if (mode === 'new') save('mk-new', now); else try { sessionStorage.setItem('mk-mine', JSON.stringify(mine)); } catch { /* Pages that are too large are not remembered */ } };
function change(f, to) {
  const p = past[mode]; p.push(JSON.stringify(mode === 'new' ? now : mine)); if (p.length > 40) p.shift();
  f(); if (mode === 'new') now.blocks = inOrder(now.blocks); keep(); drawSide(); draw(typeof to === 'function' ? to() : to);
}
document.querySelectorAll('.undo').forEach(b => b.addEventListener('click', () => {
  const s = JSON.parse(past[mode].pop()), spare = mode === 'new' ? $('addBtn') : $('places'); if (mode === 'new') { now = { ...s, about: now.about }; open = -1; } else { mine = s; at = -1; }
  keep(); drawSide(); draw(); if (b.disabled) spare.focus({ preventScroll: true }); toast('Went back one step');
}));

/* After redrawing a list, keep the keyboard focus where it was instead of jumping to the top */
function fill(box, kids, spare) {
  const a = document.activeElement, all = () => [...box.querySelectorAll('button,select,input')], i = box.contains(a) ? all().indexOf(a) : -1;
  box.replaceChildren(...kids);
  if (i < 0) return;
  const now = all(), to = now[i] && !now[i].disabled ? now[i] : now.slice(0, i + 1).reverse().concat(now).find(b => !b.disabled);
  (to || spare)?.focus({ preventScroll: true });
}

const option = (v, t, on, off) => { const o = el('option', '', t); o.value = v; o.selected = on; o.disabled = !!off; return o; };
const field = (text, input) => { const l = el('label'); l.append(el('span', '', text), input); return l; };
const pickOf = (list, val, none, set, taken = () => false) => { const s = el('select'); s.append(option('', none, !val), ...list.map(x => option(x.id, x.n, x.id === val, taken(x)))); s.addEventListener('change', () => set(s.value)); return s; };
const whereIs = id => now.blocks.findIndex(b => b.id === id), orderKey = list => list.map(b => b.id + b.by).join();
function moveTo(id, ref, where) {
  const next = place(now.blocks, id, ref, where);
  if (orderKey(next) === orderKey(now.blocks)) return false;
  const was = now.blocks[open]?.id;
  change(() => { now.blocks = next; open = was ? whereIs(was) : -1; }, () => whereIs(id));
  const i = whereIs(id), mate = now.blocks[i].by ? now.blocks[i - 1] : now.blocks[i + 1]?.by && now.blocks[i + 1];
  $('say').textContent = mate ? `“${BY.get(id).n}” and “${BY.get(mate.id).n}” are side by side` : `“${BY.get(id).n}” moved to position ${i + 1}`;
  return true;
}
/* Moving without dragging: arrow keys and buttons share this. Returns which part to go next to, and on which side */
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
function drawNew() {
  if (drag) endDrag();
  $('rowsEmpty').hidden = !!now.blocks.length; $('rowsHint').hidden = now.blocks.length < 2;
  fill($('rows'), now.blocks.map((b, i) => {
    const it = BY.get(b.id), li = el('li'), top = el('div', 'r-top'), name = el('button', 'r-name', it.n), plain = kindOf(it) === 'block' && !TOP.includes(b.id);
    const about = [b.t, b.move && BY.get(b.move).n, b.bg && BY.get(b.bg).n].filter(Boolean).join(' · ') || CAT[it.c];
    name.type = 'button'; name.append(el('small', '', about)); name.setAttribute('aria-expanded', open === i);
    name.addEventListener('click', () => { open = open === i ? -1 : i; drawNew(); frame.contentWindow.postMessage({ to: i }, '*'); $('rows').children[i].querySelector('.r-name').focus(); });
    li.dataset.id = b.id; li.classList.toggle('half', !!(b.by || now.blocks[i + 1]?.by));
    const grip = pinned(b.id) ? el('span', 'r-pin') : iconBtn('grip', `Move: ${it.n}`, () => name.click());
    if (pinned(b.id)) li.classList.add('pinned');
    else { grip.classList.add('grip'); grip.title = 'Drag to move, or use the arrow keys'; grip.addEventListener('keydown', e => { const way = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[e.key]; if (way) { e.preventDefault(); step(b.id, way); } }); }
    top.append(grip, name, iconBtn('cut', `Remove: ${it.n}`, () => { open = -1; change(() => { if (now.blocks[i + 1]?.by && !b.by) now.blocks[i + 1].by = 0; now.blocks.splice(i, 1); }); toast(`Removed “${it.n}”. You can undo this`); }));
    li.append(top);
    if (open === i) {
      const more = el('div', 'r-more');
      if (!pinned(b.id)) {
        const go = el('div', 'chips full'), mate = li.classList.contains('half');
        [['up', 'Move up'], ['down', 'Move down'], ...(mate ? [b.by ? ['left', 'Swap to left'] : ['right', 'Swap to right']] : canPair(b.id) ? [['right', 'Put side by side']] : [])].forEach(([way, text]) => { const x = el('button', 'chip go-' + way, text); x.type = 'button'; x.disabled = !stepOf(b.id, way); x.addEventListener('click', () => step(b.id, way, 'go-' + way)); go.append(x); });
        more.append(go);
      }
      if (plain) {
        const t = el('input'); t.type = 'text'; t.value = b.t; t.maxLength = 60; t.placeholder = 'Optional';
        t.addEventListener('focus', () => past.new.push(JSON.stringify(now)), { once: true });
        t.addEventListener('input', () => { b.t = t.value; keep(); later(); drawUndo(); });
        const wide = field('Add a heading above this part', t); wide.className = 'full';
        more.append(wide, ...(STILL.includes(b.id) ? [] : [field('Entrance', pickOf(MOVES, b.move, 'None', v => change(() => { b.move = v; }, i)))]),
          field('Backgrounds', pickOf(BGS, b.bg, 'None', v => change(() => { b.bg = v; }, i), x => x.id !== b.bg && x.j && now.blocks.some(o => o.bg === x.id))));
        more.append(el('p', 'mk-note full', 'The words in the part are samples. Your AI will replace them with yours.'));
      } else more.append(el('p', 'mk-note', TOP.includes(b.id) ? 'This part stays at the very top of the page.' : 'This part works when changing pages, so the preview can’t show it.'));
      li.append(more);
    }
    return li;
  }), $('addBtn'));
  press($('pals'), 'pal', now.theme);
  $('easeBox').hidden = !now.blocks.some(b => b.move); $('easeSel').value = now.ease;
  if ($('about').value !== now.about) $('about').value = now.about;
}
/* ---------- Drag to move ----------
   With a mouse, grab the whole card. On a phone, grab the dots or hold the card. The others make room; let go to place it */
let drag = null;
const rowsBox = $('rows'), calm = matchMedia('(prefers-reduced-motion: reduce)'), cards = () => [...rowsBox.children].filter(li => li.dataset.id);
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
  drag.lines = lines.map(l => ({ ids: l.map(b => b.id), top: box.get(l[0].id).top + scrollY, bottom: Math.max(...l.map(b => box.get(b.id).bottom)) + scrollY }));
  navigator.vibrate?.(8); follow();
}
/* Positions are measured at pick-up, so cards do not jump back and forth */
function spotOf() {
  const { lines, n, id } = drag, y = drag.y + scrollY, dx = drag.x - drag.sx, far = Math.abs(dx) > 48 * drag.z, side = dx < 0 ? 'left' : 'right';
  let k = lines.findIndex(l => y < l.bottom + 5); if (k < 0) k = lines.length - 1;
  const l = lines[k], mate = l.ids.find(x => x !== id);
  if (k === n) return mate && far && (l.ids[0] === mate) === (side === 'left') ? [mate, side] : null;
  if (far && l.ids.length === 1 && canPair(id) && canPair(mate)) return [mate, side];
  return [mate, y < (l.top + l.bottom) / 2 ? 'above' : 'below'];
}
function follow() {
  if (!drag?.on) return;
  const top = 130, low = innerHeight - 100, v = drag.y < top ? drag.y - top : drag.y > low ? drag.y - low : 0;
  if (v) scrollBy({ top: Math.max(-14, Math.min(14, v / 5)), behavior: 'instant' });
  drag.ghost.style.transform = `translate(${(drag.x + drag.ox) / drag.z}px,${(drag.y + drag.oy) / drag.z}px)`;
  const to = spotOf(), key = String(to);
  if (key !== drag.key) { drag.key = key; drag.to = to; drag.next = to ? place(now.blocks, drag.id, ...to) : now.blocks; arrange(drag.next, to && /left|right/.test(to[1]) && drag.lines[drag.n].ids.length === 1); }
  requestAnimationFrame(follow);
}
/* drop means place it; otherwise it goes back */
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
  /* Letting go should not count as a click */
  if (drag.on) { const no = c => { c.preventDefault(); c.stopPropagation(); }; addEventListener('click', no, { capture: true, once: true }); setTimeout(() => removeEventListener('click', no, true), 50); }
  endDrag(true);
});
addEventListener('pointercancel', e => { if (drag && e.pointerId === drag.pid) endDrag(); });
addEventListener('blur', () => { if (drag) endDrag(); });
addEventListener('keydown', e => { if (drag?.on && e.key === 'Escape') { e.preventDefault(); endDrag(); } });
rowsBox.addEventListener('touchmove', e => { if (drag?.on) e.preventDefault(); }, { passive: false });
rowsBox.addEventListener('contextmenu', e => { if (drag) e.preventDefault(); });

[['', 'Original'], ...PALS.map(p => [p.id, p.n])].forEach(([id, n]) => {
  const c = colorsOf(id), b = el('button', '', ''), i = el('i'); b.type = 'button'; b.dataset.pal = id;
  (id ? BY.get(id).pal : [c.bg, c.ink, c.link, c.fill]).forEach(v => { const x = el('b'); x.style.background = v; i.append(x); });
  b.append(i, n); b.addEventListener('click', () => change(() => { now.theme = id; })); $('pals').append(b);
});
$('easeSel').append(option('', 'Original timing'), ...EASES.map(x => option(x.id, x.n)));
$('easeSel').addEventListener('change', e => change(() => { now.ease = e.target.value; }));
$('about').addEventListener('input', e => { now.about = e.target.value; keep(); });

/* Saved parts go to a fitting place by themselves: motions on sections, backgrounds behind them, colours for the whole page */
const RANK = it => TOP.includes(it.id) ? 0 : /^(bl-hero|bl-full|ty-hero)$/.test(it.id) ? 1 : /^(bl-cta|ux-next)$/.test(it.id) ? 8 : /^(ux-thumb|tr-native)$/.test(it.id) ? 9 : 5;
function putIn(s, ids) {
  const its = ids.map(id => BY.get(id)).filter(Boolean), by = k => its.filter(it => kindOf(it) === k), has = id => s.blocks.some(b => b.id === id);
  const fresh = [...by('block'), ...by('rule')].filter(it => !has(it.id)).sort((a, b) => RANK(a) - RANK(b)).map(it => B(it.id));
  /* When only small parts are saved, start with a headline so it looks like a page */
  if (!s.blocks.length) s.blocks = fresh.some(b => RANK(BY.get(b.id)) === 1) ? fresh : [...fresh.filter(b => TOP.includes(b.id)), B('ty-hero'), ...fresh.filter(b => !TOP.includes(b.id))]; else { let end = s.blocks.findIndex(b => RANK(BY.get(b.id)) >= 8); while (s.blocks[end]?.by) end--; s.blocks.splice(end < 0 ? s.blocks.length : end, 0, ...fresh); }
  const plain = () => s.blocks.filter(b => kindOf(BY.get(b.id)) === 'block' && !TOP.includes(b.id) && b.id !== 'ux-thumb'), left = [];
  if (!plain().length && by('move').concat(by('bg')).length) s.blocks.push(B('ty-hero'));
  const lay = (k, key) => by(k).filter(it => !s.blocks.some(b => b[key] === it.id)).forEach(it => { const spot = plain().find(b => !b[key] && (key !== 'move' || (BY.get(b.id).c !== 'scroll' && !STILL.includes(b.id)))); if (spot) spot[key] = it.id; else left.push(it.n); });
  lay('move', 'move'); lay('bg', 'bg');
  /* Timing only shows when something moves */
  if (by('ease')[0] && !s.blocks.some(b => b.move)) { const b = plain().find(b => !STILL.includes(b.id) && BY.get(b.id).c !== 'scroll'); if (b) b.move = 'fade-up'; }
  if (by('color')[0]) s.theme = by('color')[0].id;
  if (by('ease')[0]) s.ease = by('ease')[0].id;
  return left.concat(by('color').slice(1).map(x => x.n), by('ease').slice(1).map(x => x.n));
}
const faves = loadPicks;
/* With two tabs open, keep both the same so neither overwrites the other */
addEventListener('storage', e => { if (mode !== 'new') return; if (e.key === 'mk-new') { now = fixNew(load('mk-new', BLANK)); drawSide(); draw(); } if (e.key === 'lib-picks') drawStarts(); });
function usePicks() {
  const ids = faves(); let left = []; open = -1;
  change(() => { left = putIn(now, ids); });
  toast(left.length ? `Done. No place was left for: ${left.join(', ')}` : `All ${ids.length} saved parts are in place`);
}
function drawStarts() {
  const chip = (t, f, on) => { const b = el('button', 'chip', t); b.type = 'button'; if (on != null) b.setAttribute('aria-pressed', on); b.addEventListener('click', f); return b; };
  const n = faves().length;
  const same = JSON.stringify([now.theme, now.blocks]);
  fill($('starts'), [...STARTS.map(([name, theme, blocks]) => chip(name, () => { open = -1; keepY = 0; change(() => { now = { ...fixNew({ theme, blocks }), about: now.about }; }); toast(`“${name}” is ready. Use Undo if you don’t like it`); }, same === JSON.stringify([theme, fixNew({ blocks }).blocks]))), ...(n ? [chip(`My ${n} saved parts`, usePicks)] : [])]);
}

const TIPS = [
  [/^h\d$/, ['fade-up', 'char-rise', 'draw-line', 'typewriter', 'text-fill']], [/^(p|span|blockquote|em|strong)$/, ['fade-up', 'blur-in', 'ty-dropcap', 'ux-scan', 'ux-plain']],
  [/^button$/, ['btn-sweep', 'ux-press', 'btn-ripple', 'pulse', 'ux-primary', 'ux-wording']], [/^a$/, ['link-line', 'btn-sweep', 'text-fill', 'ux-wording']],
  [/^(img|picture|figure|video)$/, ['ph-kenburns', 'ph-arch', 'ph-blob', 'ph-color', 'iris-in']], [/^(form|input|textarea|select|label)$/, ['ux-label', 'ux-inline', 'ux-keyboard', 'ux-short', 'ux-reason']],
  [/^(nav|header)$/, ['sc-shrink', 'burger', 'ux-here', 'fade-down']], [/^(ul|ol|li|table|tr|td|th|tbody)$/, ['fade-up', 'bl-cards', 'op-accordion', 'ux-scan', 'ux-group']],
  [/^footer$/, ['bl-cta', 'sh-wave', 'ux-next']], [/./, ['fade-up', 'bg-mesh', 'bg-paper', 'bl-cards', 'bl-quote', 'sh-wave', 'ux-scan']]
];
function aim(n) {
  at = n; drawMine();
  frame.contentWindow.postMessage({ mark: n }, '*');
  if (matchMedia('(max-width: 900px)').matches) { setView('edit'); $('target').scrollIntoView({ block: 'center' }); }
}
function addMine(id) {
  const spot = spots(parse(mine.src)), e = spot[at], it = BY.get(id), whole = ['color', 'rule'].includes(kindOf(it)), n = whole ? -1 : at, how = whole ? 'ask' : waysOf(it, e)[0];
  if (it.j && how !== 'ask' && !DRESS.includes(id) && mine.list.some(c => c.id === id && c.how !== 'ask')) return toast(`Use “${it.n}” only once on a page`);
  if (mine.list.some(c => c.how === 'replace' && inside(spot, c, n))) return toast('This place has been replaced. Remove that change first');
  if (mine.list.some(c => c.n === n && c.id === id)) return toast(`“${it.n}” is already here`);
  change(() => {
    /* One place can have only one motion and one look */
    if (how === 'on') mine.list = mine.list.filter(c => !(c.n === n && c.how === 'on' && kindOf(BY.get(c.id)) === kindOf(it)));
    mine.list.push({ n, id, how });
  });
  toast(how === 'ask' ? `Noted. “${it.n}” will be in the request for your AI` : `Added “${it.n}”`);
}
function drawMine() {
  const has = !!mine.src; $('pasteBox').hidden = has; $('changeBox').hidden = !has; $('pickMode').hidden = !has;
  if (!has) return;
  const d = parse(mine.src), all = spots(d), e = all[at];
  $('places').replaceChildren(option('', 'Or choose from this list', !e), ...all.map((x, i) => [x, i]).filter(([x]) => /^(h\d|p|img|svg|button|a|nav|header|footer|main|section|form|ul|ol|table|article|blockquote|input|textarea|select|label)$/.test(x.localName) || [...x.childNodes].some(n => n.nodeType === 3 && n.data.trim())).slice(0, 400).map(([x, i]) => option(i, labelOf(x), i === at)));
  $('target').hidden = !e;
  if (e) {
    $('tName').textContent = nameIn(all, e); $('tUp').disabled = e.parentElement === d.body;
    fill($('tTips'), TIPS.find(([r]) => r.test(e.localName))[1].map(id => { const b = el('button', 'chip', BY.get(id).n); b.type = 'button'; b.addEventListener('click', () => addMine(id)); return b; }));
  }
  const nth = new Map(), total = new Map(), places = $('places');
  [...places.options].forEach(o => total.set(o.text, (total.get(o.text) || 0) + 1));
  [...places.options].forEach(o => { const t = o.text; if (total.get(t) > 1) { nth.set(t, (nth.get(t) || 0) + 1); o.text = `${t} (no. ${nth.get(t)})`; } });
  fill($('changes'), mine.list.map((c, i) => {
    const it = BY.get(c.id), li = el('li'), top = el('div', 'r-top'), whole = c.n < 0, t = all[c.n], name = el('button', 'r-name', it.n), more = el('div', 'r-more');
    name.type = 'button'; name.append(el('small', '', whole ? 'The whole page' : nameIn(all, t))); name.addEventListener('click', () => { if (whole) return; at = c.n; drawMine(); frame.contentWindow.postMessage({ mark: c.n, move: 1 }, '*'); });
    top.append(name, iconBtn('cut', `Remove: ${it.n}`, () => { change(() => mine.list.splice(i, 1)); toast(`Removed “${it.n}”. You can undo this`); })); li.append(top);
    const ways = whole ? ['ask'] : waysOf(it, t);
    if (ways.length > 1) { const s = el('select'); s.append(...ways.map(w => option(w, WAY[w], w === c.how))); s.addEventListener('change', () => change(() => { c.how = s.value; tidy(); })); const f = field('How to use it', s); f.className = 'full'; more.append(f); }
    if (c.how === 'ask') { const p = el('p', 'mk-note full', 'The preview can’t show this. The request will tell your AI what to change.'); more.append(p); }
    if (more.childNodes.length) li.append(more);
    return li;
  }), $('places'));
  $('mineNote').hidden = !warn.length; $('mineNote').textContent = warn.join(' ');
}
function checkSrc(s) {
  warn = [];
  if (!s.trim()) return 'Paste the HTML code of your page first.';
  if (/^\s*https?:\/\/\S+\s*$/.test(s)) return 'This is a web address, and we can’t read what’s inside. On a computer, open that page, right-click, choose “View page source”, and copy all of it. On a phone, try “Start from parts” instead.';
  if (!/<[a-z][^>]*>/i.test(s)) return 'This doesn’t look like HTML. HTML has tags such as <h1> and <p>.';
  const d = parse(s), scripted = !!d.querySelector('script');
  d.body.querySelectorAll('script,style').forEach(e => e.remove());
  if (!d.body.textContent.trim() && !d.body.querySelector('img,svg,video,canvas,input,button')) return scripted ? 'This page is drawn by a script, so its source has no content and can’t be shown here. Try “Start from parts” instead, then give the request to your AI.' : 'There is nothing to show. Check that you copied the whole page.';
  const far = parse(s);
  if (hasCsp(far)) warn.push('This page has a security setting (CSP) that may block the new styles. “Copy for AI” is the better choice.');
  if ([...far.querySelectorAll('link[rel~=stylesheet]')].some(l => !/^(https?:)?\/\//.test(l.getAttribute('href') || ''))) warn.push('The styles of this page are in another file we can’t read, so it looks plainer here. Copying for AI still works.');
  else if ([...far.querySelectorAll('img')].some(l => !/^(https?:|\/\/|data:)/.test(l.getAttribute('src') || 'data:'))) warn.push('Some images are on your computer and can’t be shown here. Copying for AI still works.');
  return '';
}
function startMine(s) {
  const err = checkSrc(s); $('srcErr').textContent = err;
  if (err) return;
  mine = { src: s, list: [] }; past.mine = []; at = -1; picking = true; keepY = 0; press($('pickMode'), 'pickmode', 'pick'); keep(); drawSide(); draw();
  if (matchMedia('(max-width: 900px)').matches) { setView('see'); $('views').querySelector('[data-view=see]').focus(); } else $('places').focus();
}
const DEMO = `<!DOCTYPE html>
<html lang="${html.lang}">
<head>
<meta charset="utf-8">
<title>Little Island Studio</title>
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
<h1>Little Island Studio</h1>
<p>We teach pottery in a small lane. Classes every weekend.</p>
<button>Book a class</button>
</header>
<section>
<h2>About us</h2>
<p>Start from a lump of clay and make your first cup in two hours. No experience needed, tools are ready.</p>
<img src="https://parts.clchrf.com/img/photo-3.svg" alt="Cups in the studio">
</section>
<footer>
<p>12 Seaside Road</p>
<a href="#">How to get here</a>
</footer>
</body>
</html>`;
$('srcGo').addEventListener('click', () => startMine($('src').value));
$('srcDemo').addEventListener('click', () => startMine(DEMO));
$('srcFile').addEventListener('click', () => $('file').click());
$('file').addEventListener('change', async e => { const f = e.target.files[0]; if (f) { $('src').value = await f.text(); startMine($('src').value); } e.target.value = ''; });
$('srcBack').addEventListener('click', () => { $('src').value = mine.src; mine = { src: '', list: [] }; past.mine = []; at = -1; keep(); drawSide(); draw(); $('src').focus(); });
$('tUp').addEventListener('click', () => { const all = spots(parse(mine.src)), i = all.indexOf(all[at].parentElement); if (i >= 0) { aim(i); $('tUp').focus(); } });
$('places').addEventListener('change', e => { if (e.target.value === '') return; at = +e.target.value; drawMine(); frame.contentWindow.postMessage({ mark: at, move: 1 }, '*'); $('places').focus(); });

let cat = '';
function drawAdd() {
  const words = $('addQ').value.trim(), mineMode = mode === 'mine';
  const ok = it => mineMode || ['block', 'rule'].includes(kindOf(it));
  const list = find($('addQ').value, ORDER.filter(it => ok(it) && (words || !cat || it.c === cat)));
  fill($('addCats'), ['', ...Object.keys(CAT).filter(c => ORDER.some(it => it.c === c && ok(it)))].map(c => { const b = el('button', 'chip', c ? CAT[c] : 'All'); b.type = 'button'; b.setAttribute('aria-pressed', !words && cat === c); b.addEventListener('click', () => { cat = c; $('addQ').value = ''; drawAdd(); }); return b; }));
  $('addN').textContent = words ? list.length ? `${list.length} found` : 'Nothing found. Try another word.' : '';
  $('addList').replaceChildren(...(list.length ? list.map(it => {
    const li = el('li'), used = !mineMode && now.blocks.some(b => b.id === it.id), b = el('button', '', it.n); b.type = 'button'; b.disabled = used;
    b.append(el('small', '', used ? 'Already on the page' : it.d));
    b.addEventListener('click', () => { $('addDlg').close(); if (mineMode) return addMine(it.id); let end = now.blocks.findIndex(x => RANK(BY.get(x.id)) >= 8); while (now.blocks[end]?.by) end--; const n = TOP.includes(it.id) ? 0 : end < 0 || RANK(it) >= 8 ? now.blocks.length : end; change(() => { now.blocks = inOrder([...now.blocks.slice(0, n), B(it.id), ...now.blocks.slice(n)]); open = whereIs(it.id); }, () => open); toast(`Added “${it.n}”`); }); li.append(b); return li;
  }) : []));
}
const openAdd = () => { cat = mode === 'new' ? 'block' : ''; $('addQ').value = ''; $('addT').textContent = mode === 'new' ? 'Add a part' : 'Which part to use here'; drawAdd(); $('addDlg').showModal(); $('addDlg').firstElementChild.scrollTop = 0; if (matchMedia('(pointer: fine)').matches) $('addQ').focus(); };
$('addBtn').addEventListener('click', openAdd); $('tMore').addEventListener('click', openAdd); $('addQ').addEventListener('input', drawAdd);

const drawUndo = () => document.querySelectorAll('.undo').forEach(b => { b.disabled = !past[mode].length; });
function drawSide() { $('newBox').hidden = mode !== 'new'; $('mineBox').hidden = mode !== 'mine'; $('pickMode').hidden = mode !== 'mine' || !mine.src; if (mode === 'new') { drawStarts(); drawNew(); } else drawMine(); drawUndo(); }
function setMode(m) { mode = m; keepY = 0; press($('modes'), 'mode', m); save('mk-mode', m); drawSide(); draw(); }
function setView(v) { $('cols').dataset.view = v; press($('views'), 'view', v); fit(); }
const tabs = (box, key, f) => $(box).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { press($(box), key, b.dataset[key]); f(b.dataset[key]); } });
tabs('modes', 'mode', setMode);
tabs('views', 'view', v => { setView(v); scrollTo(0, 0); });
tabs('sizes', 'size', v => { size = v; fit(); });
tabs('pickMode', 'pickmode', v => { picking = v === 'pick'; draw(); });
$('again').addEventListener('click', () => draw());

$('outAi').addEventListener('click', () => copy(mode === 'new' ? promptNew(now) : promptMine($('attach').checked), mode === 'new' && !now.about.trim() ? 'Copied. After pasting, fill in the part in [ ] about yourself' : 'The whole page is copied. Paste it to your AI'));
const result = () => mode === 'new' ? pageOf(now) : htmlOf(applyMine(false));
const leftOver = () => { const n = mode === 'mine' ? mine.list.filter(c => c.how === 'ask').length : 0; return n ? `. ${n} left for your AI, not included` : ''; };
$('outCode').addEventListener('click', () => copy(result(), 'Page code copied' + leftOver()));
$('outFile').addEventListener('click', () => {
  const a = el('a'); a.href = URL.createObjectURL(new Blob([result()], { type: 'text/html' })); a.download = 'my-page.html'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast('Downloaded. Open my-page.html to see it' + leftOver());
});

if (mine.src) { const e = checkSrc(mine.src); if (e) mine = { src: '', list: [] }; else { const n = spots(parse(mine.src)).length; mine.list = mine.list.filter(c => c.n < n && (c.n >= 0 || c.how === 'ask')); } } else mine.list = [];
const first = mode === 'new' && !load('mk-new', null);
if (first) now = fixNew({ theme: STARTS[0][1], blocks: STARTS[0][2] });
setMode(location.hash === '#picks' ? 'new' : location.hash === '#mine' ? 'mine' : load('mk-mode', 'new') === 'mine' ? 'mine' : 'new');
if (location.hash === '#picks') { history.replaceState(null, '', location.pathname); if (faves().length) { if (first) now = fixNew(BLANK); usePicks(); } }
}
