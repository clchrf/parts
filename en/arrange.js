/* Inside the layout canvas: drag whole blocks, click to select, edit text in place.
   This runs inside the preview frame only and never ends up in the copied page */
'use strict';
const ARRANGE_CSS = `
html{--u:1.4}
body{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
[data-b],[data-b] *{cursor:grab!important}
[data-b].mk-pin,[data-b].mk-pin *{cursor:pointer!important}
.mk-on [data-w],.mk-on .block-title{cursor:text!important}
@media (hover:hover){.mk-on [data-w]:hover,.mk-on .block-title:hover{outline:calc(var(--u)*1.5px) dashed #0a84ff;outline-offset:calc(var(--u)*3px)}}
.mk-writing{user-select:text!important;-webkit-user-select:text!important;white-space:pre-wrap!important;cursor:text!important;outline:calc(var(--u)*2.5px) solid #0a84ff!important;outline-offset:calc(var(--u)*4px)!important}
.mk-moving,.mk-moving *{cursor:grabbing!important}
.mk-moving [data-r]{transition:translate .2s cubic-bezier(.2,.7,.2,1)}
.mk-moving .play-wait{visibility:visible!important}
.mk-lift{position:relative!important;z-index:99;border-radius:28px;background:var(--bg);box-shadow:0 0 0 5px #0a84ff,0 60px 120px -30px #0009;opacity:.9;pointer-events:none}
.mk-land{transition:translate .16s cubic-bezier(.2,.7,.2,1)}
.mk-ui{position:absolute;left:0;top:0;width:0;height:0;z-index:2147483647;pointer-events:none;color:#fff;font:600 calc(var(--u)*14px)/1.2 -apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif;letter-spacing:0;text-align:left}
.mk-ui *{box-sizing:border-box}
.mk-ui>*{position:absolute;left:0;top:0;visibility:hidden}
.mk-hov{box-shadow:inset 0 0 0 calc(var(--u)*2px) #0a84ff}
.mk-sel{box-shadow:inset 0 0 0 calc(var(--u)*3px) #0a84ff}
.mk-slot{border:calc(var(--u)*2.5px) dashed #0a84ff;border-radius:calc(var(--u)*12px);background:#0a84ff24}
.mk-slot.on{transition:transform .2s cubic-bezier(.2,.7,.2,1),width .2s,height .2s}
.mk-tag{padding:.35em .8em;border-radius:99px;background:#0a84ff;white-space:nowrap}
.mk-bar{display:flex;align-items:center;gap:.1em;padding:.25em;border-radius:99px;background:#1d1d1f;box-shadow:0 0 0 1px #ffffff80,0 .6em 1.8em -.5em #0009;white-space:nowrap;pointer-events:auto}
.mk-bar button,.mk-plus{display:grid;place-items:center;width:2.5em;height:2.5em;margin:0;padding:0;border:0;border-radius:50%;background:none;color:#fff;font:inherit;cursor:pointer!important}
.mk-bar button:hover{background:#ffffff2e}
.mk-bar button:disabled{opacity:.3;cursor:default!important}
.mk-ui :focus-visible{outline:calc(var(--u)*3px) solid #6cb8ff;outline-offset:1px}
.mk-ui svg{width:1.3em;height:1.3em;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.mk-name{display:flex;align-items:center;gap:.5em;height:2.5em;padding:0 .7em 0 .6em;cursor:grab;touch-action:none}
.mk-name b{max-width:9em;overflow:hidden;text-overflow:ellipsis;font-weight:600}
.mk-name svg{stroke-width:3.4}
.mk-plus{width:2.3em;height:2.3em;background:#0a84ff;box-shadow:0 0 0 .15em #fff,0 .4em 1em -.3em #0008;pointer-events:auto}
.mk-plus:hover{background:#0066cc}
@media (pointer:coarse){.mk-bar button,.mk-name{height:3em}.mk-bar button{width:3em}.mk-plus{width:2.8em;height:2.8em}}
.mk-moving .mk-hov,.mk-moving .mk-sel,.mk-moving .mk-tag,.mk-moving .mk-bar,.mk-moving .mk-plus,.mk-edit .mk-bar,.mk-edit .mk-plus,.mk-edit .mk-tag{visibility:hidden!important}
@media (prefers-reduced-motion:reduce){.mk-moving [data-r],.mk-slot.on,.mk-land{transition:none!important}}`;

/* P describes each block: n name, m movable, p can sit side by side, u and d can go up or down, w original text, x can take effects */
function onPage(P, O) {
  const root = document.documentElement, body = document.body, post = m => parent.postMessage(m, '*'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const all = [...document.querySelectorAll('[data-b]')], of = e => P[+e.dataset.b], blockAt = i => all.find(e => +e.dataset.b === i), rowOf = e => e.parentElement.matches('.pair') ? e.parentElement : e;
  const rows = [...new Set(all.filter(e => of(e).m).map(rowOf))], K = innerWidth < 700 ? .42 : .5, wide = () => innerWidth >= 900;
  const mk = (cls, tag) => { const e = document.createElement(tag || 'div'); e.className = cls; return e; };
  const svg = d => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
  const ui = mk('mk-ui'), hovBox = mk('mk-hov'), selBox = mk('mk-sel'), slot = mk('mk-slot'), tag = mk('mk-tag'), bar = mk('mk-bar'), plus = mk('mk-plus', 'button');
  const name = mk('mk-name'), word = document.createElement('b'); name.innerHTML = svg('M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01'); name.append(word);
  const btn = (key, label, d, f) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = svg(d); b.title = label; b.setAttribute('aria-label', label); b.dataset.do = key; b.addEventListener('click', f); bar.append(b); return b; };
  bar.setAttribute('role', 'toolbar'); bar.append(name);
  const topOf = i => blockAt(i).getBoundingClientRect().top;
  const up = btn('up', O.say.up, 'M12 19V5M6 11l6-6 6 6', () => post({ step: sel, way: 'up', at: topOf(sel) })), down = btn('down', O.say.down, 'M12 5v14M6 13l6 6 6-6', () => post({ step: sel, way: 'down', at: topOf(sel) }));
  btn('set', O.say.set, 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5', () => post({ set: sel }));
  btn('cut', O.say.cut, 'M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7', () => post({ cut: sel }));
  plus.type = 'button'; plus.innerHTML = svg('M12 5v14M5 12h14'); plus.title = O.say.add; plus.setAttribute('aria-label', O.say.add);
  ui.append(hovBox, selBox, tag, slot, plus, bar); root.append(ui);
  root.style.setProperty('--u', O.u);
  rows.forEach(r => r.setAttribute('data-r', '')); all.forEach(e => e.classList.toggle('mk-pin', !of(e).m));

  let sel = -1, hov = null, d = null, edit = null, lower = true;
  const lay = (e, x, y, w, h) => { e.style.visibility = 'visible'; e.style.transform = 'translate(' + x + 'px,' + y + 'px)'; if (w != null) { e.style.width = w + 'px'; e.style.height = h + 'px'; } }, hide = (...l) => l.forEach(e => { e.style.visibility = 'hidden'; });
  const go = y => scrollTo({ top: y, behavior: 'instant' }), em = () => parseFloat(getComputedStyle(ui).fontSize);
  /* Outlines scroll with the page; the toolbar sits at the top of the block and sticks to the top of the view */
  function put() {
    if (d && d.on) return;
    const s = blockAt(sel), h = hov && hov !== s ? hov : null, m = em(), sy = scrollY, wideAs = e => e.getBoundingClientRect();
    if (h) { const r = wideAs(h); lay(hovBox, r.left, r.top + sy, r.width, r.height); tag.textContent = of(h).n; lay(tag, r.left + m * .7, Math.max(r.top, 0) + sy + m * .7); } else hide(hovBox, tag);
    if (s) {
      const r = wideAs(s); lay(selBox, r.left, r.top + sy, r.width, r.height);
      const x = Math.max(m * .5, Math.min(r.left + m * .7, innerWidth - bar.offsetWidth - m * .5)), y = Math.max(m * .6, Math.min(r.top + m * .8, r.bottom - bar.offsetHeight - m * .5));
      if (r.bottom > m * 2 && r.top < innerHeight - m * 2) lay(bar, x, y + sy); else hide(bar);
    } else hide(selBox, bar);
    const near = hov || s;
    if (near) {
      const r = rowOf(near).getBoundingClientRect(), low = lower || !of(near).m, y = low ? r.bottom : r.top, end = root.scrollHeight - m * 1.3;
      if (y > -m && y < innerHeight + m) lay(plus, r.left + r.width / 2 - m * 1.15, Math.max(m * .2, Math.min(y + sy - m * 1.15, end - m * 1.2))); else hide(plus);
      plus.onclick = () => post({ addAt: +near.dataset.b, where: low ? 'below' : 'above' });
    } else hide(plus);
  }
  function choose(i, tell) {
    all.forEach(e => e.classList.toggle('mk-on', +e.dataset.b === i));
    sel = blockAt(i) ? i : -1;
    if (sel >= 0) { const p = P[sel]; word.textContent = p.n; name.style.cursor = p.m ? '' : 'default'; name.firstChild.style.display = up.style.display = down.style.display = p.m ? '' : 'none'; up.disabled = !p.u; down.disabled = !p.d; bar.setAttribute('aria-label', p.n); }
    put(); if (tell) post({ open: sel });
  }
  const over = e => { const b = e.target.closest && e.target.closest('[data-b]'); if (e.pointerType === 'touch' || e.target.closest('.mk-ui')) return; const r = b && b.getBoundingClientRect(), low = r ? e.clientY > r.top + r.height / 2 : lower; if (b !== hov || low !== lower) { hov = b; lower = low; put(); } };
  addEventListener('pointermove', e => { if (!d) over(e); }, { passive: true });
  root.addEventListener('pointerleave', () => { if (!d) { hov = null; put(); } });
  addEventListener('scroll', put, { passive: true }); addEventListener('resize', put); addEventListener('load', put); new ResizeObserver(put).observe(body);

  function write(target) {
    const e = target.closest && target.closest('[data-w],.block-title'), box = e && e.closest('[data-b]');
    if (!e || !box || edit) return false;
    const key = e.matches('.block-title') ? 't' : +e.dataset.w, was = key === 't' ? e.textContent : of(box).w[key], text = e.innerText.replace(/\s+/g, ''), old = e.innerHTML;
    /* Text that changes by itself (like a typewriter) would be overwritten, so it can’t be edited */
    if (was == null || (text.toLowerCase() !== was.replace(/\s+/g, '').toLowerCase())) return false;
    edit = { e, box, key, was, old }; e.textContent = was; e.contentEditable = 'plaintext-only'; if (e.contentEditable !== 'plaintext-only') e.contentEditable = 'true';
    e.classList.add('mk-writing'); root.classList.add('mk-edit'); e.focus({ preventScroll: true }); getSelection().selectAllChildren(e); post({ busy: 1 });
    return true;
  }
  function wrote(ok) {
    const o = edit; if (!o) return; edit = null;
    const text = o.e.textContent.replace(/\r/g, '').replace(/[ \t\u00a0]+/g, ' ').trim();
    o.e.removeAttribute('contenteditable'); o.e.classList.remove('mk-writing'); root.classList.remove('mk-edit'); getSelection().removeAllRanges(); o.e.blur();
    if (ok && text !== o.was && (text || o.key === 't')) { o.e.innerText = text; post({ text, b: +o.box.dataset.b, w: o.key }); } else o.e.innerHTML = o.old;
    post({ busy: 0 }); put();
  }
  addEventListener('focusout', e => { if (edit && e.target === edit.e) wrote(true); });
  addEventListener('paste', e => { if (edit && edit.e.contentEditable === 'true') { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); } }, true);

  /* ---------- Dragging ----------
     The page shrinks first so you can see around it; blocks make room as you pass */
  const start = () => {
    const sy = scrollY, box = e => { const r = e.getBoundingClientRect(); return { top: r.top + sy, bottom: r.bottom + sy, left: r.left, width: r.width, height: r.height }; };
    d.on = 1; d.y0 = sy; d.o = sy + d.y; d.k = 1; d.t0 = performance.now(); d.mid = root.clientWidth / 2; d.H = root.scrollHeight;
    d.rows = rows.map(el => ({ el, ...box(el), items: el.matches('.pair') ? [...el.children].filter(x => x.dataset.b) : [el] }));
    d.from = d.e ? d.rows.findIndex(r => r.items.includes(d.e)) : -1; const own = d.rows[d.from]; d.alone = own && own.items.length === 1; d.h = d.alone ? own.height : 0;
    d.list = d.rows.filter(r => !(d.alone && r === own)).map(r => ({ ...r, i: d.rows.indexOf(r), items: r.items.filter(x => x !== d.e) }));
    d.gap = Math.min(d.alone ? d.h : 320, innerWidth < 700 ? 240 : 320); d.n = d.alone ? d.from : -1; d.side = ''; d.to = null; d.key = ''; d.dir = d.add ? 0 : Math.sign(d.y - d.sy);
    if (d.e) { const r = box(d.e); d.L = r.left; d.T = r.top; d.W = r.width; d.gx = d.x - r.left; d.gy = Math.min(d.y + sy - r.top, r.height); d.e.classList.add('mk-lift'); }
    /* Put sticky headers back in the flow so they don’t cover the drop spot */
    d.pins = all.filter(e => getComputedStyle(e).position === 'sticky'); d.pins.forEach(e => { e.style.position = 'relative'; });
    body.style.transformOrigin = '50% ' + d.o + 'px'; root.classList.add('mk-moving'); post({ busy: 1 });
    try { navigator.vibrate && navigator.vibrate(8); } catch { /* Some browsers don’t allow vibration */ }
    tick();
  };
  const base = r => r.top - (d.alone && r.i > d.from ? d.h : 0), sx = X => d.mid + (X - d.mid) * d.k, syOf = Y => d.o + (Y - d.o) * d.k;
  function look() {
    const Y = (d.y + scrollY - d.o) / d.k + d.o, X = (d.x - d.mid) / d.k + d.mid, L = d.list;
    if (d.e) d.e.style.translate = X - d.L - d.gx + 'px ' + (Y - d.T - d.gy) + 'px';
    if (d.away) { d.to = null; d.side = ''; d.n = -1; shift(); hide(slot); return; }
    if (d.kind === 'on') {
      const r = L.find(r => Y >= base(r) && Y < base(r) + r.height), at = r && r.items.find((e, i) => i === r.items.length - 1 || X < e.getBoundingClientRect().right / 1 && X < r.left + r.width / 2), ok = at && of(at).x;
      d.to = ok ? { ref: +at.dataset.b, where: 'on' } : null;
      if (ok) { const half = r.items.length > 1, w = half ? r.width / 2 : r.width; spot(r.left + (half && at === r.items[1] ? w : 0), base(r), w, r.height); } else hide(slot);
      return;
    }
    if (d.far == null) d.far = Y; const turn = 24 / d.k; if (d.dir > 0 ? Y > d.far : d.dir < 0 && Y < d.far) d.far = Y; else if (Math.abs(Y - d.far) > turn) { d.dir = Y > d.far ? 1 : -1; d.far = Y; }
    let hit = null; const down = i => d.n >= 0 && i >= d.n ? d.gap : 0;
    L.forEach((r, i) => { const t = base(r) + down(i); if (Y >= t && Y < t + r.height) hit = { r, i, t }; });
    if (hit) {
      /* Side by side only counts after a clear sideways pull, so dragging straight down never pairs by accident */
      const { r, i, t } = hit, mate = r.items[0], own = !d.alone && r.i === d.from;
      const at = d.add ? (X - r.left) / r.width - .5 : own ? (X - d.gx + d.W / 2 - r.left) / r.width - .5 : (d.x - d.sx) / d.k / r.width, far = d.add ? .2 : own ? .1 : .16;
      d.side = d.p && wide() && r.items.length === 1 && of(mate).p && Math.abs(at) > far ? (at < 0 ? 'left' : 'right') : '';
      if (d.side) { d.to = { ref: +mate.dataset.b, where: d.side }; shift(); spot(r.left + (d.side === 'right' ? r.width / 2 : 0), t, r.width / 2, r.height); return; }
      /* A tall block gives way after a short push instead of halfway; it takes a clear pull back to undo that */
      const half = Math.min(r.height / 2, 90 / d.k), off = Y - t;
      if (d.n < 0) d.n = off < r.height / 2 ? i : i + 1;
      else {
        d.n = Math.max(i, Math.min(i + 1, d.n));
        if (d.n === i ? d.dir >= 0 && off > (d.dir ? half : r.height / 2) : d.dir <= 0 && r.height - off > (d.dir ? half : r.height / 2)) d.n = d.n === i ? i + 1 : i;
      }
    } else { d.side = ''; if (L.length && Y < base(L[0])) d.n = 0; else if (L.length && Y >= base(L[L.length - 1]) + L[L.length - 1].height + down(L.length - 1)) d.n = L.length; else if (d.n < 0) d.n = L.findIndex(r => Y < base(r)); }
    if (d.n < 0) d.n = L.length;
    shift();
    const next = L[d.n], last = L[d.n - 1], x = next || last;
    d.to = x ? { ref: +x.items[next ? 0 : x.items.length - 1].dataset.b, where: next ? 'above' : 'below' } : null;
    if (x) spot(x.left, next ? base(next) : base(last) + last.height, x.width, d.gap); else hide(slot);
  }
  function shift() { const key = d.n + ''; if (key === d.key) return; d.key = key; d.list.forEach((r, i) => { const y = (d.alone && r.i > d.from ? -d.h : 0) + (d.n >= 0 && i >= d.n ? d.gap : 0); r.el.style.translate = y ? '0 ' + y + 'px' : ''; }); }
  function spot(X, Y, w, h) { const g = 6; d.spot = syOf(Y); lay(slot, sx(X) + g, syOf(Y) + g, w * d.k - g * 2, h * d.k - g * 2); if (!slot.matches('.on') && d.k === K) slot.classList.add('on'); }
  function tick() {
    if (!d || !d.on || d.done) return;
    const t = calm ? 1 : Math.min(1, (performance.now() - d.t0) / 220); d.k = t === 1 ? K : 1 + (K - 1) * (1 - (1 - t) ** 3); body.style.transform = 'scale(' + d.k + ')';
    const edge = Math.min(110, innerHeight / 5), v = d.y < edge ? d.y - edge : d.y > innerHeight - edge ? d.y - innerHeight + edge : 0;
    if (v && !d.away && t === 1) { const lo = d.o * (1 - K) - edge * 1.5, hi = d.o + (d.H - d.o) * K - innerHeight + edge * 1.5; if (v < 0 ? scrollY > lo : scrollY < hi) go(scrollY + Math.max(-24, Math.min(24, v / 4))); }
    look(); requestAnimationFrame(tick);
  }
  /* Nothing moved, so ease back to how it was */
  function back() {
    const o = d; if (!o) return; o.done = 1; hide(slot); slot.classList.remove('on');
    const s0 = scrollY, k0 = o.k, t0 = performance.now();
    if (o.e) { o.e.classList.add('mk-land'); o.e.style.translate = ''; } o.list.forEach(r => { r.el.style.translate = ''; });
    const end = () => { d = null; body.style.transform = body.style.transformOrigin = ''; root.classList.remove('mk-moving'); if (o.e) o.e.classList.remove('mk-lift', 'mk-land'); o.pins.forEach(e => { e.style.position = ''; }); go(o.y0); post({ busy: 0 }); put(); };
    const run = () => { const t = calm ? 1 : Math.min(1, (performance.now() - t0) / 200), e = 1 - (1 - t) ** 3, k = k0 + (1 - k0) * e; if (t === 1) return end(); body.style.transform = 'scale(' + k + ')'; go(s0 + (o.y0 - s0) * e); requestAnimationFrame(run); };
    run();
  }
  function drop() {
    look(); const o = d, to = o.to; if (!to) { back(); if (o.add) post({ drop: o.add }); return; }
    o.done = 1; o.list.forEach(r => { r.el.style.transition = 'none'; });
    if (o.e) { o.e.classList.add('mk-land'); const r = slot.getBoundingClientRect(), X = (r.left - 6 - o.mid) / o.k + o.mid, Y = (r.top - 6 + scrollY - o.o) / o.k + o.o; o.e.style.translate = X - o.L + 'px ' + (Y - o.T) + 'px'; }
    const from = { y: o.spot - scrollY, k: o.k };
    post(o.add ? { drop: o.add, ...to, from } : { move: +o.e.dataset.b, ...to, from });
  }
  /* A mouse drags at once; a finger has to hold first so it isn’t mistaken for scrolling */
  addEventListener('pointerdown', e => {
    if (edit && !edit.e.contains(e.target)) wrote(true);
    if (e.button || !e.isPrimary || d || edit || e.target.closest('.mk-bar button,.mk-plus')) return;
    focus();
    const b = e.target.closest('.mk-name') ? blockAt(sel) : e.target.closest('[data-b]'); if (!b || !of(b).m) return;
    const now = e.pointerType === 'mouse' || !!e.target.closest('.mk-name');
    d = { e: b, p: of(b).p, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, id: e.pointerId, now };
    if (!now) d.timer = setTimeout(start, 320);
  }, true);
  addEventListener('pointermove', e => {
    if (!d || d.add || e.pointerId !== d.id) return;
    d.x = e.clientX; d.y = e.clientY; if (d.on) return;
    const far = Math.hypot(d.x - d.sx, d.y - d.sy);
    if (d.now && far > 5) { try { root.setPointerCapture(e.pointerId); } catch { /* The pointer was already released */ } start(); } else if (!d.now && far > 9) { clearTimeout(d.timer); d = null; }
  });
  let quiet = 0;
  addEventListener('pointerup', e => { if (!d || d.add || d.done || e.pointerId !== d.id) return; clearTimeout(d.timer); if (d.on) { quiet = performance.now(); drop(); } else d = null; });
  addEventListener('pointercancel', e => { if (!d || d.add || d.done || e.pointerId !== d.id) return; clearTimeout(d.timer); if (d.on) back(); else d = null; });
  addEventListener('blur', () => { if (d && !d.add && !d.done) { clearTimeout(d.timer); if (d.on) back(); else d = null; } });
  addEventListener('touchmove', e => { if (d && d.on) e.preventDefault(); }, { passive: false });
  for (const ev of ['contextmenu', 'dragstart', 'selectstart']) addEventListener(ev, e => { if (!edit) e.preventDefault(); });
  addEventListener('mousedown', e => { if (!(edit && edit.e.contains(e.target))) e.preventDefault(); }, true);

  addEventListener('click', e => {
    if (e.target.closest('.mk-ui')) return;
    if (edit && edit.e.contains(e.target)) { e.preventDefault(); return; }
    e.preventDefault(); e.stopImmediatePropagation();
    if (performance.now() - quiet < 80) return;
    const b = e.target.closest('[data-b]'), i = b ? +b.dataset.b : -1;
    if (i >= 0 && i === sel) write(under(e)); else choose(i, 1);
  }, true);
  /* Finds the text even when something else covers it */
  const under = e => document.elementsFromPoint(e.clientX, e.clientY).find(x => x.closest('[data-w],.block-title') && !x.closest('.mk-ui')) || e.target;
  addEventListener('dblclick', e => { if (!edit && !e.target.closest('.mk-ui')) write(under(e)); }, true);
  addEventListener('keydown', e => {
    if (edit) {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Escape') { e.preventDefault(); wrote(false); } else if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); wrote(true); }
      /* Space inside a button normally presses it; type a space instead */
      else if (e.key === ' ' && edit.e.closest('button,summary')) { e.preventDefault(); document.execCommand('insertText', false, ' '); }
      e.stopImmediatePropagation(); return;
    }
    if (d && d.on) { if (e.key === 'Escape') { e.preventDefault(); if (d.add) post({ stop: 1 }); if (!d.done) back(); } return; }
    const cmd = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
    if (cmd && (k === 'z' || k === 'y')) { e.preventDefault(); post({ past: k === 'y' || e.shiftKey ? 'redo' : 'undo' }); }
    else if (e.key === 'Escape' && sel >= 0) choose(-1, 1);
    else if (sel >= 0 && !e.target.closest('.mk-ui') && (e.key === 'Delete' || e.key === 'Backspace')) { e.preventDefault(); post({ cut: sel }); }
    else if (sel >= 0 && e.altKey && /^Arrow(Up|Down)$/.test(e.key)) { e.preventDefault(); post({ step: sel, way: e.key === 'ArrowUp' ? 'up' : 'down', at: topOf(sel) }); }
  }, true);
  addEventListener('keyup', e => { if (edit && e.key === ' ') e.preventDefault(); }, true);

  addEventListener('message', e => {
    const m = e.data; if (e.source !== parent || !m) return;
    if (m.u) { root.style.setProperty('--u', m.u); put(); }
    if ('sel' in m) { choose(m.sel); const b = blockAt(m.sel); if (b && m.go) { const r = b.getBoundingClientRect(); scrollTo({ top: r.top + scrollY - Math.max(24, (innerHeight - r.height) / 2), behavior: calm || m.go === 2 ? 'instant' : 'smooth' }); } }
    if (m.back) back();
    /* A part being dragged in from the list */
    if (m.carry) { const c = m.carry; if (!d) { d = { add: c.id, kind: c.kind, p: c.p, x: c.x, y: c.y }; start(); } else if (d.add) { d.x = c.x; d.y = c.y; d.away = c.away; if (d.done) return; } }
    if (m.land && d && d.add && !d.done) { if (d.away) back(); else drop(); }
    if (m.quit && d && d.add && !d.done) back();
  });

  /* The block just dropped grows back from where it was released */
  function arrive() {
    const b = blockAt(O.to), r = b && b.getBoundingClientRect();
    if (b && r.height) {
      const T = r.top + scrollY, head = Math.max(0, ...all.filter(e => getComputedStyle(e).position === 'sticky').map(e => e.offsetHeight)) + 24;
      go(O.at != null ? T - O.at : T - (r.height > innerHeight - head * 2 ? head : (innerHeight - r.height) / 2));
      if (O.from && !calm) { const k = O.from.k; body.animate([{ transform: 'scale(' + k + ')', transformOrigin: '50% ' + (O.from.y + scrollY - T * k) / (1 - k) + 'px' }, { transform: 'none', transformOrigin: '50% ' + (O.from.y + scrollY - T * k) / (1 - k) + 'px' }], { duration: 300, easing: 'cubic-bezier(.2,.7,.2,1)' }).finished.then(put, put); }
    }
    put();
  }
  choose(O.sel); arrive();
}
