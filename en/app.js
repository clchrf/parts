{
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
/* Settings every part needs; included only once when copying several */
const rootOf = (text, accent) => {
  const used = Object.keys(TOKENS).filter(t => text.includes(`var(--${t})`));
  return used.length ? `/* Change colours here */\n:root {\n${used.map(t => `  --${t}: ${t === 'link' && accent || TOKENS[t]};`).join('\n')}\n}` : '';
};
const calmOf = list => `/* Motion makes some people dizzy. Nothing moves when the system is set to reduce motion */\n@media (prefers-reduced-motion: reduce) {\n${list.map(({ id }) => `  .${id}, .${id} *, .${id}::before, .${id}::after`).join(',\n')} { animation: none !important; transition: none !important }\n}`;
const BOX_RULE = '*, ::before, ::after { box-sizing: border-box }';
function codeOf(it, o = {}) {
  if (it.code) return { html: it.code.html || '', css: it.code.css || '', js: it.code.js || '' };
  const photo = s => s.replace(/photo-(\d)\.svg/g, 'https://parts.clchrf.com/../img/photo-$1.svg');
  let css = photo(tune(it.s, o.speed));
  if (it.tile) css = `/* A sample box. Remove this once you add your own content */\n.${it.id} { display: grid; place-items: center; width: 136px; height: 98px; border-radius: 22px; background: var(--card); box-shadow: 0 1px 2px #0000000a, 0 14px 34px -14px #00000029 }\n\n${css}`;
  if (!o.part) {
    const root = rootOf(css + it.h, o.accent);
    css = [BOX_RULE + (root && '\n' + root), css, moves(it) && calmOf([it])].filter(Boolean).join('\n\n').replace(BOX_RULE + '\n\n', BOX_RULE + '\n');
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
  return [BOX_RULE, rootOf(own.map(it => codeOf(it, { part: 1 }).css + it.h).join('\n')), moving.length && calmOf(moving)].filter(Boolean).join('\n\n');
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
function toast(msg) { const t = $('toast'); (document.querySelector('dialog[open]') || document.body).append(t); t.textContent = msg; void t.offsetWidth; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200); }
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

{
  /* @property only works at document level, so collect them first */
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
  const no = (o.bad ?? host.bad) && it.bad, js = no ? no.j === 1 ? it.j : no.j : it.j;   /* The version without the fix */
  let css = tune(it.s + (no?.s ? '\n' + no.s : ''), o.speed).replace(/photo-(\d)\.svg/g, '../img/photo-$1.svg');
  let html = (no?.h ?? it.h).replace(/photo-(\d)\.svg/g, '../img/photo-$1.svg');
  if (it.tile) {
    html = html.replace('Your content', o.frog ? FROG : '<img src="../img/frog.svg" alt="" width="66">');
    css += o.frog
      ? `.${it.id}{width:min(66%,270px)}svg{display:block;width:100%;overflow:visible;transform-origin:50% 100%}${still ? '' : 'svg{animation:_br 2.8s ease-in-out infinite}.eye{transform-box:fill-box;transform-origin:center;animation:_bl 5.2s infinite}'}@keyframes _br{50%{transform:scale(1.025,.97)}}@keyframes _bl{0%,95%,100%{transform:none}97%{transform:scaleY(.1)}}`
      : `.${it.id}{display:grid;place-items:center;width:136px;height:98px;border-radius:22px;background:var(--card);box-shadow:var(--shadow)}`;
  }
  if (it.w) {
    css = css.replace(/(\d)vh\b/g, '$1cqh');
    html = `<div class="__sc" tabindex="${o.big ? 0 : -1}" aria-label="Scroll to see the effect">${it.bare ? '' : '<div class="__sp">Scroll down</div>'}${html}${it.own ? '' : `<div class="__sp"${it.bare ? ' style="height:140cqh"' : ''}></div>`}</div>`;
    if (o.big) css += `.__sc{overflow-y:auto}`; else if (it.own) css += `.${it.id}{overflow:hidden}`;
  }
  if (still) css += it.w ? '' : it.loop ? '*,::before,::after{animation-play-state:paused!important;animation-delay:-.6s!important}' : '*,::before,::after{animation:none!important}';
  /* Layouts always preview the desktop version, scaled down on narrow screens. Copied code keeps the phone rules */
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

/* Scroll items: slowly scroll down and back by themselves */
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

/* Play only while visible and clear when off screen, so long pages stay fast */
const io = new IntersectionObserver(es => es.forEach(e => {
  const h = e.target;
  if (e.isIntersecting && e.intersectionRatio >= .2) { if (!h.on) mount(h, h.item); }
  else if (!e.isIntersecting && h.on) unmount(h);
}), { threshold: [0, .2], rootMargin: '40px 0px' });

function replay(host, o = {}) {
  forceUntil = performance.now() + 3000;
  mount(host, host.item, { ...o, still: false });
}

let cur = null, tab = 'ai', opt = {}, order = ORDER, query = '', shown = [];
let picks = load('lib-picks', []).filter(id => BY.has(id));
/* Experience items: switch between without and with the fix */
function compare(bad, set, name) {
  const g = el('div', 'seg vs'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Compare: ' + name);
  [['Without', true], ['With', false]].forEach(([t, v]) => {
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
  const tool = (icon, label, f) => { const b = el('button'); b.type = 'button'; b.innerHTML = I[icon]; b.title = label; b.setAttribute('aria-label', `${label}: ${it.n}`); b.addEventListener('click', f); tools.append(b); };
  if (it.once || it.toggle || it.w || it.loop) tool('replay', 'Replay', () => replay(host));
  tool('big', 'Enlarge', () => openItem(it.id));
  st.append(host, tools);
  const b = el('div', 'tool-body'), h = el('h3'), open = el('button', '', it.n), acts = el('div', 'acts');
  open.type = 'button'; open.addEventListener('click', () => openItem(it.id)); h.append(open);
  const act = (cls, text, f) => { const x = el('button', cls, text); x.type = 'button'; x.addEventListener('click', f); acts.append(x); return x; };
  act('chip dark', 'Copy for AI', () => copy(promptOf(it), `“${it.n}” copied. Paste it to your AI`));
  act('chip', it.c === 'color' ? 'Copy CSS' : 'Copy code', () => copy(it.code && !it.code.html ? it.code.css : joinCode(codeOf(it)), `Code for “${it.n}” copied`));
  const heart = act('heart', '', () => togglePick(it.id));
  heart.innerHTML = I.heart; heart.dataset.pick = it.id;
  if (it.say) {
    const row = el('div', 'vs-row'); c.classList.add('ux');
    row.append(compare(host.bad, bad => { host.bad = bad; mount(host, it); }, it.n), tools); b.append(row);
  }
  b.append(el('div', 'label', it.n === it.e ? CAT[it.c] : it.e), h);
  if (it.say) b.append(el('p', 'say', `“${it.say}”`));
  b.append(el('p', '', it.d), acts);
  c.append(st, b);
  io.observe(host);
  return c;
}
function fill(grid, list) {
  grid.querySelectorAll('.host').forEach(h => { io.unobserve(h); unmount(h); });
  grid.replaceChildren(...list.map(card)); drawPicks();
}

function togglePick(id) { picks = picks.includes(id) ? picks.filter(x => x !== id) : [...picks, id]; save('lib-picks', picks); drawPicks(); }
function drawPicks() {
  document.querySelectorAll('[data-pick]').forEach(b => { const on = picks.includes(b.dataset.pick); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', (on ? 'Remove from picks: ' : 'Add to picks: ') + BY.get(b.dataset.pick).n); });
  $('tray').hidden = !picks.length;
  $('trayN').textContent = `${picks.length} picked`;
  if (cur) { const on = picks.includes(cur.id); $('dPick').setAttribute('aria-pressed', on); $('dPick').textContent = on ? 'Picked' : 'Save'; }
  $('pickList').replaceChildren(...picks.map(id => {
    const it = BY.get(id), li = el('li'), s = el('span', '', it.n), x = el('button', 'chip', 'Remove');
    s.append(el('small', '', it.n === it.e ? CAT[it.c] : it.e)); x.type = 'button'; x.setAttribute('aria-label', 'Remove: ' + it.n);
    x.addEventListener('click', () => { togglePick(id); if (!picks.length) $('listDlg').close(); }); li.append(s, x); return li;
  }));
}
const copyPicks = () => copy(promptAll(picks.map(id => BY.get(id))), `${picks.length} copied together. Paste them to your AI`);
$('trayCopy').addEventListener('click', copyPicks);
$('listCopy').addEventListener('click', copyPicks);
$('trayList').addEventListener('click', () => $('listDlg').showModal());
$('listClear').addEventListener('click', () => { picks = []; save('lib-picks', picks); drawPicks(); $('listDlg').close(); });

const dHost = el('div', 'host'); $('dStage').append(dHost);
const TABS = { ai: 'AI prompt', all: 'Full code', html: 'HTML', css: 'CSS', js: 'JS' };
const textOf = t => t === 'ai' ? promptOf(cur, opt) : t === 'all' ? joinCode(codeOf(cur, opt)) : codeOf(cur, opt)[t];
function drawCode() {
  const c = codeOf(cur, opt);
  const keys = Object.keys(TABS).filter(k => k === 'ai' || (k === 'all' ? c.html : c[k]));
  if (!keys.includes(tab)) tab = 'ai';
  $('dTabs').replaceChildren(...keys.map(k => { const b = el('button', '', TABS[k]); b.type = 'button'; b.setAttribute('aria-pressed', k === tab); b.addEventListener('click', () => { tab = k; drawCode(); $('dTabs').querySelector('[aria-pressed=true]').focus(); }); return b; }));
  $('dCode').textContent = textOf(tab);
}
const ACC = [['', 'Original'], ['#e0452b', 'Orange red'], ['#2f7d4f', 'Green'], ['#c2367a', 'Berry'], ['#b36b00', 'Amber']];
const noAccent = it => !!it.code || !/var\(--link\)/.test(it.s);
function drawAccent() {
  $('dColorBox').hidden = noAccent(cur) || !!cur.say;
  $('dColorBox').replaceChildren(...ACC.map(([v, n]) => { const b = el('button'); b.type = 'button'; b.style.background = v || 'var(--link)'; b.title = n; b.setAttribute('aria-label', 'Main colour: ' + n); b.setAttribute('aria-pressed', (opt.accent || '') === v);
    b.addEventListener('click', () => { opt.accent = v; drawAccent(); again(); }); return b; }));
}
const again = force => { dHost.item = cur; if (force) forceUntil = performance.now() + 3000; mount(dHost, cur, { ...opt, big: 1, still: force ? false : paused }); drawCode(); };
function show(it) {
  cur = it; opt = {};
  $('dTerm').textContent = it.n === it.e ? CAT[it.c] : `${CAT[it.c]} · ${it.e}`; $('dName').textContent = it.n; $('dDesc').textContent = it.d;
  $('dStage').classList.toggle('tall', !!it.say);
  $('dSay').textContent = it.say ? `“${it.say}”` : ''; $('dSay').hidden = !it.say;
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
$('dCopy').addEventListener('click', () => copy(textOf(tab), tab === 'ai' ? 'Copied. Paste it to your AI' : `${TABS[tab]} copied`));
$('dlg').addEventListener('close', () => { unmount(dHost); cur = null; history.replaceState(null, '', location.pathname + location.search); });
document.querySelectorAll('dialog').forEach(d => {
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
  d.addEventListener('close', () => document.body.append($('toast')));
});

for (const [id, name, sub, cats] of GROUPS) {
  const s = el('section', 'sec'), head = el('div', 'sec-head'), chips = el('div', 'chips cats'), grid = el('div', 'tool-grid');
  s.id = id; head.append(el('h2', '', name), el('p', '', sub));
  chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', name + ' categories');
  Object.entries(cats).forEach(([c, label], i) => {
    const list = LIB.filter(x => x.c === c), b = el('button', 'chip', label);
    b.type = 'button'; b.append(el('small', '', list.length)); b.setAttribute('aria-pressed', !i);
    b.addEventListener('click', () => { chips.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); fill(grid, list); });
    chips.append(b); if (!i) fill(grid, list);
  });
  if (id === 'ux') {
    const ask = el('div', 'btns'), all = el('button', 'pill dark', 'Ask AI to check my site'), one = el('button', 'pill gray', 'Only this category');
    all.type = one.type = 'button';
    all.addEventListener('click', () => copy(promptCheck(Object.keys(cats)), 'Checklist copied. Paste it to your AI'));
    one.addEventListener('click', () => { const at = [...chips.children].findIndex(x => x.getAttribute('aria-pressed') === 'true'), c = Object.keys(cats)[at]; copy(promptCheck([c]), `“${cats[c]}” checklist copied`); });
    ask.append(all, one); head.append(ask);
  }
  s.append(head, chips, grid); $('groups').append(s);
}

const HAY = new Map(LIB.map(x => [x, [x.n, x.e, x.d, x.say || '', x.k || '', CAT[x.c], GROUPS.find(g => x.c in g[3])[1]].join(' ').toLowerCase()]));
function search(q) {
  query = q.trim().toLowerCase();
  $('results').hidden = !query; $('groups').hidden = !!query;
  $('hints').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.textContent === q));
  if (!query) { fill($('resGrid'), []); return; }
  const words = query.split(/\s+/);
  shown = ORDER.filter(x => words.every(w => HAY.get(x).includes(w))).sort((a, b) => b.n.toLowerCase().includes(words[0]) - a.n.toLowerCase().includes(words[0]));
  $('resTitle').textContent = q.trim();
  $('resSub').textContent = shown.length ? `${shown.length} found` : 'Nothing found. Try another word, such as “heading”, “photo” or “waiting”.';
  fill($('resGrid'), shown);
}
let qT;
$('q').addEventListener('input', e => { clearTimeout(qT); qT = setTimeout(() => search(e.target.value), 140); });
['Unresponsive', 'Lost', 'Confusing', 'Waiting', 'Mistake', 'Button', 'Photo', 'Cute'].forEach(w => {
  const b = el('button', 'chip', w); b.type = 'button'; b.setAttribute('aria-pressed', false);
  b.addEventListener('click', () => { const v = $('q').value === w ? '' : w; $('q').value = v; search(v); }); $('hints').append(b);
});
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => { if (query) { $('q').value = ''; search(''); } closeMenu(); }));

const frogHost = $('frogHost').appendChild(el('div', 'host')); frogHost.style.cssText = 'position:absolute;inset:0';
let frogIt = null;
function frogDo(id, user) {
  frogIt = BY.get(id);
  if (user) forceUntil = performance.now() + 3000;
  mount(frogHost, frogIt, { frog: 1, still: user ? false : paused });
  $('frogSay').textContent = user ? `This one is called “${frogIt.n}”.` : 'Pick a move and I’ll show you!';
  $('frogMoves').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', !!user && b.dataset.id === id));
}
['hop', 'jelly', 'spring-pop', 'drop-in', 'wiggle', 'flip-y', 'blur-in', 'tada'].forEach(id => {
  const b = el('button', 'chip', BY.get(id).n); b.type = 'button'; b.dataset.id = id; b.setAttribute('aria-pressed', false);
  b.addEventListener('click', () => frogDo(id, true)); $('frogMoves').append(b);
});
frogDo('spring-pop');
$('luckyBtn').addEventListener('click', () => openItem(ORDER[Math.floor(Math.random() * ORDER.length)].id, ORDER));

function drawPause() { $('pauseBtn').setAttribute('aria-pressed', paused); const t = paused ? 'Play motion' : 'Pause motion'; $('pauseBtn').innerHTML = `${paused ? I.play : I.pause}<span>${t}</span>`; $('pauseBtn').setAttribute('aria-label', t); $('pauseBtn').title = t; }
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
function drawTheme() { const d = theme() === 'dark'; $('themeBtn').innerHTML = d ? I.sun : I.moon; $('themeBtn').setAttribute('aria-label', d ? 'Switch to light mode' : 'Switch to dark mode'); }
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

/* Links inside previews don’t leave the page. Anything with data-copy copies on click */
document.addEventListener('click', e => {
  const t = e.composedPath()[0];
  if (!(t.getRootNode() instanceof ShadowRoot)) return;
  if (t.closest('a')) e.preventDefault();
  const c = t.closest('[data-copy]');
  if (c) copy(c.dataset.copy, c.dataset.copy.startsWith('#') ? `${c.dataset.copy} copied` : `“${c.title}” icon copied`);
});
document.addEventListener('keydown', e => {
  if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && !document.querySelector('dialog[open]')) { e.preventDefault(); $('q').focus(); }
  if ($('dlg').open && e.composedPath()[0] === document.activeElement && !/INPUT|PRE/.test(document.activeElement.tagName) && !document.activeElement.classList.contains('host')) { if (e.key === 'ArrowRight') near(1); if (e.key === 'ArrowLeft') near(-1); }
});

drawPicks();
const fromHash = () => { const id = location.hash.slice(3); if (location.hash.startsWith('#i-') && BY.has(id)) openItem(id); };
addEventListener('hashchange', fromHash); fromHash();
}
