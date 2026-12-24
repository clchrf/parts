/* Change my page: drag, edit text and remove things right on your own page.
   This runs inside the preview frame only and never ends up in the copied page */
'use strict';
const MINE_CSS = `
html{scroll-behavior:auto!important}
body{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
body *{cursor:grab!important}
iframe,video,audio,object,embed,:disabled{pointer-events:none!important}
[data-mk-show]{opacity:1!important;visibility:visible!important;transform:none!important;translate:none!important;scale:none!important;filter:none!important;clip-path:none!important}
[data-mk-gone]{display:none!important}
[data-mk-hole]{opacity:0!important;pointer-events:none!important;transition:none!important;animation:none!important}
[data-mk-gap]{min-width:80px;min-height:130px;margin:8px 0;pointer-events:none!important}
[data-mk-write]{user-select:text!important;-webkit-user-select:text!important;white-space:pre-wrap!important;cursor:text!important;outline:none!important}
[data-mk-write] *{cursor:text!important}
.mk-moving body{transition:none!important}
.mk-moving,.mk-moving *{cursor:grabbing!important}`;
const MINE_UI = `
:host{all:initial;position:absolute!important;left:0;top:0;width:0;height:0;z-index:2147483647;pointer-events:none}
*{box-sizing:border-box}
.ui{position:absolute;left:0;top:0;color:#fff;font:600 calc(var(--u)*14px)/1.2 -apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif}
.ui>*{position:absolute;left:0;top:0;visibility:hidden}
.hov{box-shadow:0 0 0 calc(var(--u)*2px) #0a84ff;border-radius:2px}
.sel{box-shadow:0 0 0 calc(var(--u)*3px) #0a84ff;border-radius:2px}
.dot{border:calc(var(--u)*1.5px) dashed #0a84ff}
.slot{border:calc(var(--u)*2.5px) dashed #0a84ff;border-radius:calc(var(--u)*10px);background:#0a84ff24}
.tag{padding:.35em .8em;border-radius:99px;background:#0a84ff;white-space:nowrap}
.bar{display:flex;align-items:center;gap:.1em;padding:.25em;border-radius:99px;background:#1d1d1f;box-shadow:0 0 0 1px #ffffff80,0 .6em 1.8em -.5em #0009;white-space:nowrap;pointer-events:auto}
button{display:grid;place-items:center;width:2.5em;height:2.5em;margin:0;padding:0;border:0;border-radius:50%;background:none;color:#fff;font:inherit;cursor:pointer}
.bar button:hover{background:#ffffff2e}
button:disabled{opacity:.3;cursor:default}
:focus-visible{outline:calc(var(--u)*3px) solid #6cb8ff;outline-offset:1px}
svg{width:1.3em;height:1.3em;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.name{display:flex;align-items:center;gap:.5em;height:2.5em;padding:0 .7em 0 .6em;cursor:grab;touch-action:none}
.name b{max-width:9em;overflow:hidden;text-overflow:ellipsis;font-weight:600}
.name svg{stroke-width:3.4}
.plus{width:2.3em;height:2.3em;background:#0a84ff;box-shadow:0 0 0 .15em #fff,0 .4em 1em -.3em #0008;pointer-events:auto}
.plus:hover{background:#0066cc}
@media (pointer:coarse){.bar button,.name{height:3em}.bar button{width:2.8em}.plus{width:2.8em;height:2.8em}}
.moving .hov,.moving .sel,.moving .dot,.moving .tag,.moving .bar,.moving .plus,.edit .bar,.edit .plus,.edit .tag,.edit .hov,.edit .dot{visibility:hidden!important}`;

/* O: sel is what is selected, y the scroll position, u the zoom, say the button labels, names the added parts, tags what each tag is called */
function onMine(O) {
  const root = document.documentElement, body = document.body, post = m => parent.postMessage(m, '*'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const idOf = e => /^-?\d+$/.test(e.dataset.mk) ? +e.dataset.mk : e.dataset.mk, get = i => i === -1 || i == null ? null : document.querySelector('[data-mk="' + i + '"]');
  const rect = e => e.getBoundingClientRect(), css = e => getComputedStyle(e), go = y => scrollTo({ top: y, behavior: 'instant' });
  const marked = e => e && e.dataset && e.dataset.mk != null && e !== body, flow = e => !/^(absolute|fixed)$/.test(css(e).position), seen = e => { const r = rect(e); return r.width > 0 && r.height > 0; };
  const kids = p => [...p.children].filter(e => marked(e) && seen(e) && flow(e));
  const ownText = e => [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim());

  /* Show content that normally needs a script to appear; put away loading screens that cover the page */
  function reveal() {
    document.querySelectorAll('[data-mk]').forEach(e => {
      if (e === body) return; const c = css(e);
      if (c.position === 'fixed' && c.display !== 'none' && /load|splash|spinner/i.test(e.id + ' ' + e.getAttribute('class'))) { const r = rect(e); if (r.width > innerWidth * .9 && r.height > innerHeight * .9) return e.setAttribute('data-mk-gone', ''); }
      if ((c.opacity < .05 || c.visibility === 'hidden') && /^(static|relative)$/.test(c.position) && !(c.visibility === 'hidden' && css(e.parentElement).visibility === 'hidden')) { for (let p = e.parentElement; p && p !== body; p = p.parentElement) if (!flow(p)) return; e.setAttribute('data-mk-show', ''); }
    });
  }

  /* ---------- Which elements are whole blocks ----------
     Go in level by level until we find the blocks stacked from top to bottom */
  let blocks = [];
  function findBlocks() {
    const out = [], walk = (p, deep) => kids(p).forEach(e => {
      const k = kids(e), r = rect(e), only = kids(p).length === 1;
      const wrap = deep < 5 && k.length && !ownText(e) && !/^(section|article|header|footer|nav|form|ul|ol|table|a|aside|figure)$/.test(e.localName) && typeof idOf(e) === 'number' && (e.localName === 'main' || only || r.height > innerHeight * 1.4) && k.every((x, i) => rect(x).width > r.width * .5 && (!i || rect(x).top >= rect(k[i - 1]).bottom - 4)) && (k.length > 1 || e.localName === 'main' || only);
      if (wrap) walk(e, deep + 1); else out.push(e);
    });
    walk(body, 0); blocks = out;
  }
  const blockOf = t => { for (let e = t; e && e !== body; e = e.parentElement) if (blocks.includes(e)) return e; return null; };
  /* Several alike in one row, such as cards, list items or photos */
  const sig = e => e.localName + '.' + ([...e.classList][0] || '');
  const isItem = e => marked(e) && !blocks.includes(e) && /^(div|li|article|a|figure|img|section|tr|button|picture|details)$/.test(e.localName) && !ownText(e.parentElement) && (e.classList.length || !/^(div|section)$/.test(e.localName) || /flex|grid/.test(css(e.parentElement).display)) && [...e.parentElement.children].filter(x => x.localName === e.localName && sig(x) === sig(e)).length > 1;
  const fixedCell = e => /^(td|th|tbody|thead|tfoot|caption|colgroup|col|option|optgroup|source|track|summary|legend)$/.test(e.localName);
  /* The smallest thing you can click: bold text or an icon in a button counts as its container */
  function small(t) {
    let e = t && t.closest && t.closest('[data-mk]'); if (!marked(e)) return null;
    while (marked(e.parentElement) && ((/^(strong|em|b|i|u|s|small|mark|sub|sup|span|code|time|abbr|svg|font)$/.test(e.localName) && ownText(e.parentElement)) || (/^(svg|i|span)$/.test(e.localName) && /^(button|a)$/.test(e.parentElement.localName)))) e = e.parentElement;
    return e;
  }
  /* What a drag picks up when nothing is selected: a card for cards, otherwise the whole block */
  /* firm: a larger area was picked on purpose, so drag all of it; otherwise grabbing a card inside drags just the card */
  let firm = false;
  function unit(t, fresh) {
    const s = get(sel); if (!fresh && s && s.contains(t) && !fixedCell(s) && flow(s) && (firm || !(blocks.includes(s) || isItem(s)))) return s;
    for (let e = small(t); marked(e); e = e.parentElement) { if (!flow(e)) return null; if (blocks.includes(e) || isItem(e)) return e; }
    return null;
  }

  const host = document.createElement('mk-tools'), sh = host.attachShadow({ mode: 'open' }), st = document.createElement('style'), ui = document.createElement('div'); st.textContent = O.css; ui.className = 'ui'; sh.append(st, ui); root.append(host);
  const mk = (cls, tag) => { const e = document.createElement(tag || 'div'); e.className = cls; ui.append(e); return e; }, svg = d => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
  const hovBox = mk('hov'), dot = mk('dot'), selBox = mk('sel'), tag = mk('tag'), slot = mk('slot'), plus = mk('plus', 'button'), bar = mk('bar');
  bar.innerHTML = '<div class="name">' + svg('M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01') + '<b></b></div>'; bar.setAttribute('role', 'toolbar'); const name = bar.firstChild, word = name.lastChild;
  const btn = (key, d, f) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = svg(d); b.title = O.say[key]; b.setAttribute('aria-label', O.say[key]); b.dataset.do = key; b.addEventListener('click', f); bar.append(b); return b; };
  const bigger = btn('big', 'M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6', () => wider()), up = btn('up', 'M12 19V5M6 11l6-6 6 6', () => step(-1)), down = btn('down', 'M12 5v14M6 13l6 6 6-6', () => step(1));
  btn('set', 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5', () => post({ setN: sel })); btn('cut', 'M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7', () => cut());
  plus.type = 'button'; plus.innerHTML = svg('M12 5v14M5 12h14'); plus.title = O.say.add; plus.setAttribute('aria-label', O.say.add);
  const zoom = u => host.style.setProperty('--u', u); zoom(O.u);
  const nm = e => { const h = !/^h\d$/.test(e.localName) && e.querySelector('h1,h2,h3,h4,h5'), t = h ? h.textContent.replace(/\s+/g, ' ').trim() : ''; return O.names[idOf(e)] || (t ? (t.length > 14 ? t.slice(0, 14) + '…' : t) : O.tags[e.localName] || O.say.block); }, inUi = e => e.target === host, path = (e, q) => { const x = e.composedPath()[0]; return x && x.closest && x.closest(q); };

  let sel = -1, hov = null, inner = null, d = null, edit = null, low = true;
  const lay = (e, x, y, w, h) => { e.style.visibility = 'visible'; e.style.transform = 'translate(' + x + 'px,' + y + 'px)'; if (w != null) { e.style.width = w + 'px'; e.style.height = h + 'px'; } }, hide = (...l) => l.forEach(e => { e.style.visibility = 'hidden'; });
  const around = (box, e) => { const r = rect(e); lay(box, r.left + scrollX, r.top + scrollY, r.width, r.height); }, em = () => parseFloat(css(ui).fontSize);
  function put() {
    if (d && d.on) return;
    const s = get(sel), m = em(), sx = scrollX, sy = scrollY; if (hov && !hov.isConnected) hov = inner = null;
    if (hov && hov !== s) { const r = rect(hov); around(hovBox, hov); tag.textContent = nm(hov); lay(tag, Math.max(0, r.left) + sx + m * .5, Math.max(r.top, 0) + sy + m * .5); } else hide(hovBox, tag);
    if (inner && inner !== hov && inner !== s) around(dot, inner); else hide(dot);
    if (s) {
      const r = rect(s), h = bar.offsetHeight, over = r.top - h - m * .5, y = r.height > h * 3 ? Math.max(m * .6, Math.min(r.top + m * .6, r.bottom - h - m * .5)) : over > m * .3 ? over : r.bottom + m * .5; around(selBox, s);
      if (r.bottom > 0 && r.top < innerHeight) lay(bar, Math.max(m * .5, Math.min(r.left + (r.height > h * 3 ? m * .6 : 0), innerWidth - bar.offsetWidth - m * .5)) + sx, y + sy); else hide(bar);
    } else hide(selBox, bar);
    const near = blockOf(hov) || blockOf(s);
    if (near) {
      const r = rect(near), y = low ? r.bottom : r.top;
      if (y > -m && y < innerHeight + m) lay(plus, r.left + r.width / 2 - m * 1.15 + sx, Math.max(m * .2, Math.min(y + sy - m * 1.15, root.scrollHeight - m * 2.5))); else hide(plus);
      plus.onclick = () => post({ addN: idOf(near), where: low ? 'below' : 'above' });
    } else hide(plus);
  }
  function choose(i, tell) {
    const e = get(i), now = e ? idOf(e) : -1; if (now !== sel) firm = false; sel = now;
    if (e) { word.textContent = nm(e); bigger.disabled = !marked(e.parentElement); up.disabled = !next(e, -1); down.disabled = !next(e, 1); const can = !fixedCell(e); name.firstChild.style.display = up.style.display = down.style.display = can ? '' : 'none'; bar.setAttribute('aria-label', nm(e)); }
    put(); if (tell) post({ pick: sel });
  }
  const wider = () => { const e = get(sel), p = e && e.parentElement; if (marked(p)) { choose(idOf(p), 1); firm = true; } };
  addEventListener('pointermove', e => {
    if (d || e.pointerType === 'touch' || inUi(e)) return;
    const h = unit(e.target), i = small(e.target), b = blockOf(e.target), r = b && rect(b), l = r ? e.clientY > r.top + r.height / 2 : low;
    if (h !== hov || i !== inner || l !== low) { hov = h; inner = i; low = l; put(); }
  }, { passive: true });
  root.addEventListener('pointerleave', () => { if (!d) { hov = inner = null; put(); } });
  addEventListener('scroll', put, { passive: true, capture: true }); addEventListener('resize', put);

  function next(e, way) {
    if (fixedCell(e)) return null;
    if (blocks.includes(e)) return blocks[blocks.indexOf(e) + way] || null;
    const k = kids(e.parentElement), i = k.indexOf(e); return i < 0 ? null : k[i + way] || null;
  }
  /* What it sits next to. Keep a few, in case one of them goes away later */
  function spot(e) {
    const to = []; let p = e.previousElementSibling, n = e.nextElementSibling;
    while (p && (!marked(p) || p.hasAttribute('data-mk-gap'))) p = p.previousElementSibling; while (n && (!marked(n) || n.hasAttribute('data-mk-gap'))) n = n.nextElementSibling;
    if (p) to.push([idOf(p), 'below']); if (n) to.push([idOf(n), 'above']); if (e.parentElement.dataset.mk != null) to.push([idOf(e.parentElement), 'in']); return to;
  }
  const flip = (list, f, k = 1) => { const was = list.map(rect); list.forEach(e => e.getAnimations().forEach(a => { if (a.id === 'mk') a.cancel(); })); f(); if (!calm) list.forEach((e, i) => { const r = rect(e), x = (was[i].left - r.left) / k, y = (was[i].top - r.top) / k; if (Math.abs(x) + Math.abs(y) > 1 && was[i].bottom > -innerHeight && was[i].top < innerHeight * 2) e.animate([{ translate: x + 'px ' + y + 'px' }, { translate: '0 0' }], { duration: 200, easing: 'cubic-bezier(.2,.7,.2,1)' }).id = 'mk'; }); };
  const around2 = (...ps) => [...new Set([...ps.flatMap(p => p ? kids(p) : []), ...blocks])].slice(0, 200);
  function step(way) {
    const e = get(sel), t = e && next(e, way); if (!t) return;
    const y = rect(e).top; flip(around2(e.parentElement, t.parentElement), () => { t[way < 0 ? 'before' : 'after'](e); go(scrollY + rect(e).top - y); });
    post({ mv: sel, to: spot(e) }); findBlocks(); choose(sel); setTimeout(put, 220);
  }
  function cut() {
    const e = get(sel); if (!e) return; const id = sel; flip(around2(e.parentElement).filter(x => x !== e), () => e.remove()); hov = inner = null; post({ rm: id }); findBlocks(); choose(-1, 1); setTimeout(put, 220);
  }

  const canWrite = e => marked(e) && typeof idOf(e) === 'number' && e.textContent.trim() && !/^(svg|select|textarea|input|script|style|ul|ol|table|tr|iframe|canvas)$/.test(e.localName) && [...e.querySelectorAll('*')].every(x => x.ownerSVGElement || /^(a|b|strong|em|i|u|s|small|mark|sub|sup|span|br|code|time|abbr|svg|img|font)$/.test(x.localName));
  const save = e => { const out = []; for (const n of e.childNodes) { if (n.nodeType === 3) n.data.split('\n').forEach((x, i) => { if (i) out.push(0); if (x) out.push(x); }); else if (n.nodeType === 1) out.push(n.localName === 'br' ? 0 : n.dataset.mk != null ? [idOf(n), ...(n.localName === 'svg' ? [] : save(n))] : n.textContent); } return out; };
  function write(t) {
    if (edit || !t || !t.closest) return false;
    const w = t.closest('[data-w]'), e = w || (canWrite(small(t)) ? small(t) : null); if (!e) return false;
    const old = [...e.childNodes].map(n => n.cloneNode(true)), pre = /pre/.test(css(e).whiteSpace);
    if (!pre) { const tw = document.createTreeWalker(e, 4); let n; while ((n = tw.nextNode())) if (!n.parentElement.ownerSVGElement) n.data = n.data.replace(/\s+/g, ' '); if (e.firstChild && e.firstChild.nodeType === 3) e.firstChild.data = e.firstChild.data.trimStart(); if (e.lastChild && e.lastChild.nodeType === 3) e.lastChild.data = e.lastChild.data.trimEnd(); }
    edit = { e, w, old, was: JSON.stringify(save(e)) }; e.setAttribute('data-mk-write', ''); e.contentEditable = 'plaintext-only'; if (e.contentEditable !== 'plaintext-only') e.contentEditable = 'true';
    ui.classList.add('edit'); around(selBox, e); e.focus({ preventScroll: true }); getSelection().selectAllChildren(e); post({ busy: 1 }); return true;
  }
  function wrote(ok) {
    const o = edit; if (!o) return; edit = null; const e = o.e, tree = save(e); if (tree[tree.length - 1] === 0) tree.pop();
    e.removeAttribute('contenteditable'); e.removeAttribute('data-mk-write'); ui.classList.remove('edit'); getSelection().removeAllRanges(); e.blur();
    if (ok && e.textContent.trim() && JSON.stringify(tree) !== o.was) {
      const br = [...e.childNodes].filter(n => n.nodeType === 3 && n.data.includes('\n')); br.forEach(n => n.replaceWith(...n.data.split('\n').flatMap((x, i) => i ? [document.createElement('br'), x] : [x])));
      if (o.w) post({ wd: idOf(e.closest('[data-mk]')), w: +o.w.dataset.w, text: tree.map(x => x === 0 ? '\n' : x).join('') }); else post({ txt: idOf(e), tree });
    } else e.replaceChildren(...o.old);
    post({ busy: 0 }); put();
  }
  addEventListener('focusout', e => { if (edit && e.target === edit.e) wrote(true); });
  addEventListener('input', () => { if (edit) around(selBox, edit.e); });
  addEventListener('paste', e => { if (edit && edit.e.contentEditable === 'true') { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); } }, true);

  /* ---------- Dragging ----------
     Really move the element, so its neighbours make room the way the page already lays things out */
  const K = innerWidth < 700 ? .42 : .5;
  function ghostOf(e) {
    let top = e.cloneNode(true); const g = top, r = rect(e), c = css(e), set = (x, o) => Object.entries(o).forEach(([k, v]) => x.style.setProperty(k, v, 'important'));
    [g, ...g.querySelectorAll('[data-mk]')].forEach(x => x.removeAttribute('data-mk'));
    let bg = ''; if (c.backgroundImage === 'none' && /, 0\)|transparent/.test(c.backgroundColor)) for (let p = e.parentElement; p && !bg; p = p.parentElement) { const b = css(p).backgroundColor; if (!/, 0\)|transparent/.test(b)) bg = b; }
    set(g, { position: 'fixed', left: 0, top: 0, right: 'auto', bottom: 'auto', margin: 0, width: r.width + 'px', height: r.height + 'px', 'max-width': 'none', 'max-height': 'none', 'box-sizing': 'border-box', transform: 'none', transition: 'none', animation: 'none', 'transform-origin': '0 0', opacity: .92, 'z-index': 2147483646, 'pointer-events': 'none', 'box-shadow': '0 0 0 3px #0a84ff, 0 30px 60px -20px #0009', ...(/^(inline|contents)/.test(c.display) ? { display: 'inline-block' } : {}), ...(bg || e.localName !== 'img' ? { 'background-color': bg || c.backgroundColor } : {}), ...(!bg && c.backgroundColor === 'rgba(0, 0, 0, 0)' && e.localName !== 'img' && c.backgroundImage === 'none' ? { 'background-color': '#fff' } : {}) });
    /* Wrap it in the same ancestors so its styles stay the same */
    for (let p = e.parentElement; p && p !== root; p = p.parentElement) { const s = p.cloneNode(false); s.removeAttribute('data-mk'); set(s, { display: 'contents' }); s.append(top); top = s; }
    top.setAttribute('aria-hidden', 'true'); root.append(top); return { g, top };
  }
  function start() {
    const e = d.e; d.on = 1; d.y0 = scrollY; d.k = 1; d.t0 = performance.now(); d.fx = d.x; d.fy = d.y; d.dx = d.dy = 0; findBlocks();
    d.block = d.add ? d.kind === 'block' : blocks.includes(e); d.min = d.block ? K : 1; d.item = !d.add && isItem(e) && sig(e);
    if (e) { const r = rect(e); d.home = [e.parentElement, e.nextSibling]; d.gx = d.x - r.left; d.gy = d.y - r.top; if (d.block) d.gy = Math.min(d.gy, r.height); const g = ghostOf(e); d.g = g.g; d.top = g.top; e.setAttribute('data-mk-hole', ''); }
    if (d.block) { d.pins = [...document.querySelectorAll('[data-mk]')].filter(x => css(x).position === 'sticky'); d.pins.forEach(x => x.style.setProperty('position', 'relative', 'important')); d.o = scrollY + d.y; body.style.transformOrigin = '50% ' + (d.o - rect(body).top - scrollY) + 'px'; }
    root.classList.add('mk-moving'); ui.classList.add('moving'); post({ busy: 1 }); try { navigator.vibrate && navigator.vibrate(8); } catch { /* Some browsers don’t allow vibration */ }
    tick();
  }
  const tightIn = p => { for (let x = p; x && x !== body; x = x.parentElement) if (/^(p|h[1-6]|button|a|label|pre|summary)$/.test(x.localName)) return true; return false; };
  /* Whether the thing being dragged can sit next to t */
  function fits(t) {
    const e = d.e, p = t.parentElement; if (!marked(t) || t === e || t.contains(e) || e.contains(t) || !flow(t)) return false;
    if (d.block) return blocks.includes(t); if (fixedCell(t)) return false;
    if (p === d.home0) return true;
    if (d.item && [...p.children].some(x => x !== e && sig(x) === d.item) && !blocks.includes(t)) return true;
    /* Cards only line up with cards; they never fall inside another card */
    if (d.item || /^(li|tr)$/.test(e.localName) || /^(ul|ol|table|tbody|thead|tr|select|dl|picture)$/.test(p.localName) || tightIn(p) || (blocks.includes(t) && !d.add) || isItem(t)) return false;
    return !ownText(p) && (css(t).display !== 'inline' || /^(a|button|img|span)$/.test(e.localName));
  }
  const gapTo = (r, x, y) => Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
  function targetAt(x, y) {
    const u = document.elementFromPoint(Math.max(0, Math.min(innerWidth - 1, x)), Math.max(0, Math.min(innerHeight - 1, y)));
    if (d.block) {
      const L = blocks.filter(b => b !== d.e && b.isConnected); let t = L.find(b => { const r = rect(b); return y >= r.top && y < r.bottom; });
      if (!t && L.length) { const a = L[0], z = L[L.length - 1]; if (y < rect(a).top) return { t: a, edge: 'above' }; if (y > rect(z).bottom) return { t: z, edge: 'below' }; }
      return t && { t };
    }
    if (!u || u === host) return null;
    /* An empty column can take it too */
    const own = u.closest('[data-mk]');
    /* While still at the original level, swap with the neighbours first */
    for (let t = own; marked(t); t = t.parentElement) if (t.parentElement === d.home0 && fits(t)) return { t };
    if (marked(own) && !own.contains(d.e) && !own.children.length && !own.textContent.trim() && /^(div|ul|ol|section|td)$/.test(own.localName) && (d.e.localName === 'li') === /^(ul|ol)$/.test(own.localName)) return { t: own, edge: 'in' };
    if (marked(own) && !own.contains(d.e)) { const k = kids(own).filter(fits).sort((a, b) => gapTo(rect(a), x, y) - gapTo(rect(b), x, y))[0]; if (k) return { t: k }; }
    for (let t = own; marked(t); t = t.parentElement) if (fits(t)) return { t };
    return null;
  }
  /* Compare left and right in rows, top and bottom in stacks */
  const sideways = t => { const r = rect(t); return [t.previousElementSibling, t.nextElementSibling].some(s => { if (!s || !seen(s) || !flow(s)) return false; const q = rect(s), h = Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top); return h > Math.min(q.height, r.height) * .5 && (q.left >= r.right - 4 || q.right <= r.left + 4); }); };
  function seat(t, where) {
    const e = d.e, p0 = e.parentElement; if (where === 'above' ? t.previousElementSibling === e : where === 'below' ? t.nextElementSibling === e : e.parentElement === t) return;
    flip(around2(p0, where === 'in' ? t : t.parentElement).filter(x => x !== e), () => { if (where === 'in') t.append(e); else t[where === 'above' ? 'before' : 'after'](e); }, d.k); d.last = t; d.cool = performance.now() + 150; d.turned = false;
  }
  function look() {
    const e = d.e, x = d.x; let y = d.y;
    if (d.g) d.g.style.setProperty('transform', 'translate(' + (x - d.gx * d.k) + 'px,' + (y - d.gy * d.k) + 'px) scale(' + d.k + ')', 'important');
    if (d.kind === 'on') { const u = d.away ? null : document.elementFromPoint(x, y), t = u && (d.want === 'block' ? blockOf(u) : d.want === 'unit' ? unit(u, 1) || small(u) : small(u)); d.to = t || null; if (t) around(slot, t); else hide(slot); return; }
    if (d.add) { if (d.away) { if (e.isConnected) e.remove(); hide(slot); return; } if (!e.isConnected) { const f = document.elementFromPoint(x, y), t = blockOf(f) || blocks[blocks.length - 1]; if (t) t[y < rect(t).top + rect(t).height / 2 ? 'before' : 'after'](e); else body.append(e); } }
    for (const [f, p, v] of [['fx', 'dx', x], ['fy', 'dy', y]]) { if (d[p] > 0 ? v > d[f] : d[p] < 0 && v < d[f]) d[f] = v; else if (Math.abs(v - d[f]) > (d[p] ? 24 : 4)) { d[p] = v > d[f] ? 1 : -1; d[f] = v; d.turned = true; } }
    const r0 = rect(e), home = x > r0.left && x < r0.right && y > r0.top && y < r0.bottom;
    /* Small things go by their edge, so neighbours move before the finger reaches them */
    if (home && !d.block && d.g && d.dy) y += d.dy < 0 ? -Math.min(60, d.gy) : Math.min(60, r0.height - d.gy);
    const hit = performance.now() < d.cool || (home && y >= r0.top && y <= r0.bottom) ? null : targetAt(x, y), near = home ? 30 : d.block ? 60 : 12;
    if (hit && !(home && (hit.edge || sideways(hit.t)))) {
      const { t, edge } = hit, r = rect(t);
      if (edge) seat(t, edge);
      else {
        const side = !d.block && sideways(t), same = t.parentElement === e.parentElement || d.block, before = !!(e.compareDocumentPosition(t) & 4);
        if (side) { if (!same) seat(t, x < r.left + r.width / 2 ? 'above' : 'below'); else if (d.last !== t || d.turned) seat(t, before ? 'below' : 'above'); }
        else if (!same) { const w = y < r.top + r.height / 2 ? 'above' : 'below'; if (d.last !== t || d.turned) seat(t, w); }
        else { const deep = Math.min(r.height / 2, near); if (before ? d.dy >= 0 && y - r.top > deep : d.dy <= 0 && r.bottom - y > deep) seat(t, before ? 'below' : 'above'); }
      }
    }
    if (d.last && d.last.isConnected) { const r = rect(d.last); if (x < r.left || x > r.right || y < r.top || y > r.bottom) d.last = null; }
    around(slot, e);
  }
  const scroller = () => { for (let p = document.elementFromPoint(d.x, d.y); p && p !== body && p !== root; p = p.parentElement) if (p.scrollHeight > p.clientHeight + 20 && /auto|scroll/.test(css(p).overflowY)) return p; return null; };
  function tick() {
    if (!d || !d.on || d.done) return;
    const t = calm ? 1 : Math.min(1, (performance.now() - d.t0) / 220); if (d.block) { d.k = t === 1 ? d.min : 1 + (d.min - 1) * (1 - (1 - t) ** 3); body.style.transform = 'scale(' + d.k + ')'; }
    const edge = Math.min(90, innerHeight / 6), v = d.y < edge ? d.y - edge : d.y > innerHeight - edge ? d.y - innerHeight + edge : 0;
    if (v && !d.away && t === 1) { const by = Math.max(-22, Math.min(22, v / 4)), b = rect(body), box = d.block ? null : scroller(); if (box) box.scrollTop += by; else if (!d.block || (v < 0 ? b.top < edge * 1.5 : b.bottom > innerHeight - edge * 1.5)) go(scrollY + by); }
    look(); requestAnimationFrame(tick);
  }
  /* On release: fly to the spot, then the page grows back */
  function finish(o, then) {
    o.done = 1; const e = o.e, r = e && e.isConnected ? rect(e) : null, land = () => {
      if (o.top) o.top.remove(); if (e) e.removeAttribute('data-mk-hole'); hide(slot);
      const at = r && e.isConnected ? rect(e) : null; body.style.transform = body.style.transformOrigin = ''; (o.pins || []).forEach(x => x.style.removeProperty('position')); root.classList.remove('mk-moving'); ui.classList.remove('moving');
      const end = () => { d = null; findBlocks(); then && then(); post({ busy: 0 }); choose(sel); };
      if (!o.block) return end();
      if (!at) { go(o.y0); return end(); }
      const T = rect(e).top + scrollY, h = rect(e).height; go(T - (h > innerHeight - 160 ? 90 : (innerHeight - h) / 2)); const Y = (at.top + scrollY - T * o.k) / (1 - o.k);
      if (calm || o.k > .98) return end(); body.animate([{ transform: 'scale(' + o.k + ')', transformOrigin: '50% ' + Y + 'px' }, { transform: 'none', transformOrigin: '50% ' + Y + 'px' }], { duration: 280, easing: 'cubic-bezier(.2,.7,.2,1)' }).finished.then(end, end);
    };
    if (o.g && r && !calm) { o.g.style.setProperty('transition', 'transform .16s cubic-bezier(.2,.7,.2,1)', 'important'); o.g.style.setProperty('transform', 'translate(' + r.left + 'px,' + r.top + 'px) scale(' + o.k + ')', 'important'); setTimeout(land, 170); } else land();
  }
  function back() { const o = d; if (!o || o.done) return; if (o.add) { if (o.e) o.e.remove(); } else if (o.home[1] && o.home[1].parentNode === o.home[0]) o.home[1].before(o.e); else o.home[0].append(o.e); finish(o); }
  function drop() {
    const o = d; if (o.done) return; look();
    if (o.kind === 'on') { const t = o.to; return finish(o, () => post(t ? { dropN: o.add, on: idOf(t) } : { stop: 1 })); }
    if (o.add) { const to = o.e.isConnected ? spot(o.e) : null; finish(o, () => { post({ dropN: o.add, to }); setTimeout(() => o.e.remove(), 1500); }); return; }
    const [p, n] = o.home, same = o.e.parentElement === p && (o.e.nextElementSibling === (n && n.nodeType !== 1 ? n.nextElementSibling : n)); if (same) return finish(o);
    const id = idOf(o.e), to = spot(o.e); finish(o, () => { post({ mv: id, to }); choose(id, 1); });
  }
  addEventListener('pointerdown', e => {
    if (edit && !edit.e.contains(e.target)) wrote(true);
    if (e.button || !e.isPrimary || d || edit || path(e, 'button')) return; focus();
    const grip = path(e, '.name'), t = grip ? get(sel) : inUi(e) ? null : unit(e.target); if (!t || fixedCell(t) || !flow(t)) return;
    d = { e: t, home0: t.parentElement, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, id: e.pointerId, now: e.pointerType === 'mouse' || !!grip }; if (!d.now) d.timer = setTimeout(start, 320);
  }, true);
  addEventListener('pointermove', e => {
    if (!d || d.add || e.pointerId !== d.id) return; d.x = e.clientX; d.y = e.clientY; if (d.on) return;
    const far = Math.hypot(d.x - d.sx, d.y - d.sy); if (d.now && far > 5) { try { root.setPointerCapture(e.pointerId); } catch { /* The pointer was already released */ } start(); } else if (!d.now && far > 9) { clearTimeout(d.timer); d = null; }
  });
  let quiet = 0; const letGo = (e, ok) => { if (!d || d.add || d.done || (e && e.pointerId !== d.id)) return; clearTimeout(d.timer); if (!d.on) { d = null; return; } if (ok) { quiet = performance.now(); drop(); } else back(); };
  addEventListener('pointerup', e => letGo(e, 1)); addEventListener('pointercancel', e => letGo(e)); addEventListener('blur', () => letGo());
  addEventListener('touchmove', e => { if (d && d.on) e.preventDefault(); }, { passive: false });
  for (const ev of ['contextmenu', 'dragstart', 'selectstart']) addEventListener(ev, e => { if (!edit) e.preventDefault(); });
  addEventListener('mousedown', e => { if (!(edit && edit.e.contains(e.target)) && !inUi(e)) e.preventDefault(); }, true);
  addEventListener('submit', e => e.preventDefault(), true);

  addEventListener('click', e => {
    if (inUi(e)) return; e.preventDefault(); if (edit && edit.e.contains(e.target)) return; e.stopImmediatePropagation(); if (performance.now() - quiet < 80 || d) return;
    const s = small(e.target); if (s && idOf(s) === sel && write(e.target)) return; choose(s ? idOf(s) : -1, 1);
  }, true);
  addEventListener('dblclick', e => { if (!edit && !inUi(e)) { e.preventDefault(); write(e.target); } }, true);
  addEventListener('keydown', e => {
    if (edit) {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Escape') { e.preventDefault(); wrote(false); } else if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); wrote(true); } else if (e.key === ' ' && edit.e.closest('button,summary')) { e.preventDefault(); document.execCommand('insertText', false, ' '); }
      e.stopImmediatePropagation(); return;
    }
    if (d && d.on) { if (e.key === 'Escape') { e.preventDefault(); if (d.add) post({ stop: 1 }); back(); } return; }
    const cmd = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
    if (cmd && (k === 'z' || k === 'y')) { e.preventDefault(); post({ past: k === 'y' || e.shiftKey ? 'redo' : 'undo' }); } else if (e.key === 'Escape' && sel !== -1) choose(-1, 1);
    else if (sel !== -1 && !inUi(e) && (e.key === 'Delete' || e.key === 'Backspace')) { e.preventDefault(); cut(); } else if (sel !== -1 && e.altKey && /^Arrow(Up|Down)$/.test(e.key)) { e.preventDefault(); step(e.key === 'ArrowUp' ? -1 : 1); }
  }, true);
  addEventListener('keyup', e => { if (edit && e.key === ' ') e.preventDefault(); }, true);

  const show = (e, soft) => { const r = rect(e); if (r.top < 60 || r.bottom > innerHeight - 40) scrollTo({ top: r.top + scrollY - Math.max(70, (innerHeight - r.height) / 2), behavior: soft && !calm ? 'smooth' : 'instant' }); };
  addEventListener('message', e => {
    const m = e.data; if (e.source !== parent || !m) return;
    if (m.u) { zoom(m.u); put(); }
    if ('sel' in m) { choose(m.sel); if (m.firm) firm = true; const b = get(sel); if (b && m.go) show(b, 1); }
    if (m.wider) wider();
    if (m.carry) { const c = m.carry; if (!d) { const g = c.kind === 'on' ? null : document.createElement('div'); if (g) { g.setAttribute('data-mk-gap', ''); g.setAttribute('data-mk-hole', ''); body.append(g); } d = { add: c.id, kind: c.kind, want: c.want, e: g, x: c.x, y: c.y }; start(); d.g = d.top = null; } else if (d.add && !d.done) { d.x = c.x; d.y = c.y; d.away = c.away; } }
    if (m.land && d && d.add) { if (d.away) back(); else drop(); }
    if (m.quit) { if (d && d.add) back(); else document.querySelectorAll('[data-mk-gap]').forEach(x => x.remove()); }
  });
  const ready = () => { reveal(); findBlocks(); choose(sel); };
  let moved = false; for (const ev of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(ev, () => { moved = true; }, { passive: true, once: true });
  sel = O.sel; ready(); addEventListener('load', () => { ready(); if (!moved) go(O.y); const s = get(sel); if (s && O.go) show(s); post({ ready: 1 }); setTimeout(() => { if (!d) ready(); }, 400); });
  new ResizeObserver(() => { if (!d) put(); }).observe(body);
}
