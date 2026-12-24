/* Shared by both pages: draws what each part looks like */
'use strict';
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
/* Phones have no mouse: parts that react to hover take turns showing themselves; a touch stops that so you can play */
const NO_MOUSE = matchMedia('(hover: none)');
function showHover(host, it, root) {
  if (it.w || it.toggle) return;
  const names = [...new Set([...it.s.matchAll(/([.\w-]+):hover/g)].map(m => m[1]))].filter(q => q !== 'html');
  const all = names.map(q => root.querySelector(q)).filter(Boolean), zone = /pointermove/.test(String(it.j)) && ['magnetic', 'tilt', 'spotlight'].includes(it.id) && root.querySelector('.' + it.id);
  if (!all.length && !zone) return;
  let n = 0;
  const step = zone ? () => {
    const b = zone.getBoundingClientRect(), a = n++ / 9;
    zone.dispatchEvent(new PointerEvent('pointermove', { clientX: b.left + b.width * (.5 + .4 * Math.cos(a)), clientY: b.top + b.height * (.5 + .4 * Math.sin(a * 1.4)) }));
  } : () => { n++; all.forEach(e => e.classList.toggle('__hv', n % 2 === 1)); };
  host.demo = setInterval(step, zone ? 70 : 1500);
  root.querySelector('.__s').addEventListener('pointerdown', () => { clearInterval(host.demo); all.forEach(e => e.classList.remove('__hv')); }, { passive: true });
}

function mount(host, it, o = {}) {
  unmount(host);
  const root = host.shadowRoot || host.attachShadow({ mode: 'open' });
  const still = o.still ?? paused;
  const no = (o.bad ?? host.bad) && it.bad, js = no ? no.j === 1 ? it.j : no.j : it.j;   /* The version without the fix */
  let css = tune(it.s + (no?.s ? '\n' + no.s : ''), o.speed).replace(/photo-(\d)\.svg/g, '../img/photo-$1.svg');
  if (NO_MOUSE.matches) css = css.replace(/:hover/g, ':is(:hover, .__hv)');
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
    if (still) rAF(() => { sc.scrollTop = (sc.scrollHeight - sc.clientHeight) * (it.bare ? 0 : .5); }); else { scrollers.add(s); startCrawl(); }
    host.scroller = s;
  }
  if (!still && NO_MOUSE.matches) showHover(host, it, root);
  if (it.toggle && !still) host.timer = setTimeout(() => poke(host), 650);
}
function unmount(host) {
  clearTimeout(host.timer); clearInterval(host.demo);
  if (host.scroller) { scrollers.delete(host.scroller); host.scroller = null; }
  if (host.shadowRoot) host.shadowRoot.innerHTML = '';
  host.on = null;
}
function poke(host) { const e = host.shadowRoot?.querySelector('.__s')?.firstElementChild; if (e) (e.querySelector('button') || e).click(); }

/* Scroll items: slowly scroll down and back by themselves */
let running = false, lastT = 0;
function startCrawl() { if (!running) { running = true; lastT = 0; rAF(crawl); } }
function crawl(t) {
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
  if (scrollers.size) rAF(crawl); else running = false;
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
