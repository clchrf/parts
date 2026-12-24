/* Shared by both pages (parts and page builder): categories, code output, copy, theme, menu */
'use strict';
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* Still works without storage */ } };

const GROUPS = [
  ['ux', 'Experience', 'Something feels off, but it’s hard to say what. Start from the feeling.', { react: 'Does it respond?', find: 'Can I find it?', form: 'Easy to fill in?', safe: 'Safe from slips?', read: 'Easy to understand?', wait: 'Worth the wait?', hand: 'Easy to use?', trust: 'Can I trust it?' }],
  ['motion', 'Motion', 'How things appear and respond to you.', { enter: 'Entrances', attn: 'Attention', text: 'Text', hover: 'Hover & click', scroll: 'Scroll', load: 'Loading & status' }],
  ['transition', 'Transitions', 'Moving from one screen to the next.', { page: 'Screen changes', open: 'Open & close' }],
  ['layout', 'Layouts', 'How to put photos and text together well.', { photo: 'Photo effects', type: 'Headings & text', block: 'Page sections' }],
  ['assets', 'Assets', 'Backgrounds, shapes and palettes, ready to use.', { bg: 'Backgrounds', shape: 'Shapes', color: 'Colours', ease: 'Easing curves' }]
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
/* Settings every part needs; included only once when copying several. They apply to the part only, never to the rest of the page */
const rootOf = (text, list, accent) => {
  const used = Object.keys(TOKENS).filter(t => text.includes(`var(--${t})`));
  return used.length ? `/* Change colours here */\n${list.map(({ id }) => '.' + id).join(', ')} {\n${used.map(t => `  --${t}: ${t === 'link' && accent || TOKENS[t]};`).join('\n')}\n}` : '';
};
const calmOf = list => `/* Motion makes some people dizzy. Nothing moves when the system is set to reduce motion */\n@media (prefers-reduced-motion: reduce) {\n${list.map(({ id }) => `  .${id}, .${id} *, .${id}::before, .${id}::after`).join(',\n')} { animation: none !important; transition: none !important }\n}`;
/* Motions applied to your own content skip this rule, so the layout inside is not affected */
const boxOf = all => { const list = all.filter(it => !it.tile); return list.length ? `${list.map(({ id }) => `.${id}, .${id} *, .${id}::before, .${id}::after, .${id} *::before, .${id} *::after`).join(',\n')} { box-sizing: border-box }` : ''; };
function codeOf(it, o = {}) {
  if (it.code) return { html: it.code.html || '', css: it.code.css || '', js: it.code.js || '' };
  const photo = s => s.replace(/photo-(\d)\.svg/g, 'https://parts.clchrf.com/img/photo-$1.svg');
  let css = photo(tune(it.s, o.speed));
  if (it.tile) css = `/* A sample box. Remove this once you add your own content */\n.${it.id} { display: grid; place-items: center; width: 136px; height: 98px; border-radius: 22px; background: var(--card); box-shadow: 0 1px 2px #0000000a, 0 14px 34px -14px #00000029 }\n\n${css}`;
  if (!o.part) {
    css = [boxOf([it]), rootOf(css + it.h, [it], o.accent), css, moves(it) && calmOf([it])].filter(Boolean).join('\n\n');
  }
  return { html: photo(it.h).replace(/ data-copy='[^']*'/g, ''), css, js: jsOf(it) };
}
const joinCode = c => [c.html, c.css && `<style>\n${c.css}\n</style>`, c.js && `<script>\n${c.js}\n</script>`].filter(Boolean).join('\n\n');
const usesPhoto = it => /photo-\d/.test(it.h + it.s);
const COLOR_NOTE = 'Replace the colours on my page with this set according to their purpose, and check that text stays readable.';
const EASE_NOTE = 'This is the timing of a movement, not a new component. Apply it to the movement at the place I named.';
function notes(it) {
  return [
    it.c === 'color' ? COLOR_NOTE : it.c === 'ease' ? EASE_NOTE : 'You may rename the classes, but don’t affect styles elsewhere on my page.',
    usesPhoto(it) && 'The images are samples. Replace them with photos from my page and add alt text.',
    it.tile && 'The white box is only a sample. Just apply the motion to the place I named.',
    moves(it) && it.c !== 'ease' && 'Keep the “reduce motion” setting.',
    it.b
  ].filter(Boolean).map(s => '- ' + s).join('\n');
}
/* When the name and the term are the same, write it only once */
const nameOf = it => it.n === it.e ? `“${it.n}”` : `“${it.n}” (${it.e})`;
const uxAsk = it => `What visitors feel: “${it.say}”
What I want instead: ${it.d}
Where to change it: [write the place here, e.g. the form on the booking page]

Please follow these rules:
${it.do.map(s => '- ' + s).join('\n')}`;
const lookOf = it => it.d.replace(/ Click (one to copy its SVG|a swatch to copy its code)\.$/, '');
const promptOf = (it, o) => it.say ? `Please improve the user experience of my web page: ${nameOf(it)}.

${uxAsk(it)}
- Match the current look of my page. The code below is only a reference.

When you’re done, tell me in simple words what you changed and how I can try it myself.

Reference code:
\`\`\`html
${joinCode(codeOf(it, o))}
\`\`\`` : `Please add ${nameOf(it)} to my web page.

What it looks like: ${lookOf(it)}
Where to put it: [write the place here, e.g. the home page heading]

Notes:
${notes(it)}

Please use this code as a reference:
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
  return `Please add the ${list.length} effects below to my web page. Do every one of them and do not skip any. Keep one consistent style across the page, avoid clashing class names, and keep the reduced-motion settings. Replace the sample images and white boxes with my own content.
${shared && `
## Shared part (add it once for the whole page)
\`\`\`html
<style>
${shared}
</style>
\`\`\`
`}${list.map((it, i) => `
## ${i + 1}. ${nameOf(it)}
${it.say ? uxAsk(it) : `What it looks like: ${lookOf(it)}
${it.c === 'color' ? COLOR_NOTE : it.c === 'ease' ? EASE_NOTE + '\nWhere to apply it: [write the place here]' : 'Where to put it: [write the place here]'}`}
\`\`\`html
${joinCode(codeOf(it, { part: 1 }))}
\`\`\``).join('\n')}`;
};

/* Asks the AI to check the site against this list without changing code */
const promptCheck = cats => {
  const list = cats.map(c => [CAT[c], LIB.filter(x => x.c === c)]);
  return `Please check my web page against the list below. Don’t change anything yet.

Act as a first-time visitor on both computer and phone, and go through the list item by item. Then give me:
1. The 5 problems that hurt usability most, from worst to mildest. For each, say where it is, what visitors run into and how to fix it.
2. What already works well.
3. Anything you can’t confirm and I need to test myself.
Skip items that don’t apply, and say so when you’re not sure.
${list.map(([name, items]) => `\n## ${name}\n${items.map(it => `- ${it.n} (visitors would say: “${it.say}”)\n${it.do.map(s => '  - ' + s).join('\n')}`).join('\n')}`).join('\n')}`;
};

let toastT;
/* Saved parts; skip broken data and parts that no longer exist */
const loadPicks = () => { const p = load('lib-picks', []); return Array.isArray(p) ? [...new Set(p)].filter(id => BY.has(id)) : []; };
/* Search: exact matches first; if there are none, split the sentence and look for close ones */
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
/* act is [button label, what it does], for example undo */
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
  toast(ok ? msg : 'Copying isn’t available here. Open the item and select the text yourself');
}

const dark = matchMedia('(prefers-color-scheme: dark)'), html = document.documentElement;
const theme = () => /^(dark|light)$/.test(html.dataset.theme) ? html.dataset.theme : dark.matches ? 'dark' : 'light';
function drawTheme() { const d = theme() === 'dark'; $('themeBtn').innerHTML = d ? I.sun : I.moon; $('themeBtn').setAttribute('aria-label', d ? 'Switch to light mode' : 'Switch to dark mode'); }
const saved = load('lib-theme', '');
if (!html.dataset.theme && /^(dark|light)$/.test(saved)) html.dataset.theme = saved;
$('themeBtn').addEventListener('click', () => { html.dataset.theme = theme() === 'dark' ? 'light' : 'dark'; save('lib-theme', html.dataset.theme); });
const themeWatch = new MutationObserver(drawTheme); themeWatch.observe(html, { attributes: true, attributeFilter: ['data-theme'] });
dark.addEventListener('change', drawTheme); drawTheme();

function closeMenu() { $('mainNav').classList.remove('open'); $('menuBtn').setAttribute('aria-expanded', false); }
$('menuBtn').addEventListener('click', () => $('menuBtn').setAttribute('aria-expanded', $('mainNav').classList.toggle('open')));
/* When the menu is open, tapping outside or pressing Esc closes it */
document.addEventListener('pointerdown', e => { if ($('mainNav').classList.contains('open') && !e.target.closest('.nav')) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('mainNav').classList.contains('open')) { closeMenu(); $('menuBtn').focus(); } });
document.querySelectorAll('dialog').forEach(d => {
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
  d.addEventListener('close', () => document.body.append($('toast')));
});
