/* Transitions: switching screens, opening and closing components */
window.LIB = window.LIB || [];
{
  const add = (c, list) => list.forEach(x => LIB.push(Object.assign({ c }, x)));

  const EASE = 'cubic-bezier(.7,0,.2,1)';
  const scene = (id, n, e, d, css, more = {}) => ({
    id, n, e, d, toggle: 1, full: 1, k: 'page-change switch image-change slideshow ' + (more.k || ''), b: more.b,
    h: `<div class="${id}">
  <img class="a" src="photo-1.svg" alt="">
  <img class="b" src="photo-2.svg" alt="">${more.h || ''}
</div>`,
    s: `${more.pre || ''}.${id} { position: relative; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; overflow: hidden; cursor: pointer${more.box || ''} }
.${id} img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover }
${css}`,
    j: more.j
  });
  add('page', [
    scene('tr-fade', 'Crossfade', 'Crossfade', 'One fades out as the other fades in. The safest transition.',
      `.tr-fade .b { opacity: 0; transition: opacity .7s ease }
.tr-fade.on .b { opacity: 1 }`),
    scene('tr-dip', 'Dip to black', 'Dip to black', 'Passes through black to show a change of time or place.',
      `.tr-dip .b { opacity: 0; transition: opacity 0s .45s }
.tr-dip.on .b { opacity: 1 }
.tr-dip::after { content: ""; position: absolute; inset: 0; background: #000; opacity: 0 }
.tr-dip.on::after { animation: tr-dip .9s ease-in-out }
.tr-dip:not(.on)::after { animation: tr-dip2 .9s ease-in-out }
@keyframes tr-dip { 40%, 60% { opacity: 1 } }
@keyframes tr-dip2 { 40%, 60% { opacity: 1 } }`, { k: 'black film' }),
    scene('tr-push', 'Push', 'Push', 'The new screen pushes the old one out. Good for previous and next.',
      `.tr-push img { transition: transform .7s ${EASE} }
.tr-push .b { transform: translateX(100%) }
.tr-push.on .a { transform: translateX(-100%) }
.tr-push.on .b { transform: none }`, { k: 'swipe left-right' }),
    scene('tr-cover', 'Cover', 'Cover', 'The new screen covers from below while the old one shrinks and darkens.',
      `.tr-cover img { transition: transform .8s ${EASE}, filter .8s, border-radius .8s }
.tr-cover .b { transform: translateY(100%) }
.tr-cover.on .a { transform: scale(.88); filter: brightness(.5); border-radius: 24px }
.tr-cover.on .b { transform: none }`, { k: 'mobile app layered', box: '; background: #000' }),
    scene('tr-wipe', 'Wipe', 'Wipe', 'Like wiping with a cloth to reveal the next picture.',
      `.tr-wipe .b { clip-path: inset(0 0 0 100%); transition: clip-path .8s ${EASE} }
.tr-wipe.on .b { clip-path: inset(0) }`),
    scene('tr-diagonal', 'Diagonal wipe', 'Diagonal wipe', 'Cuts across at an angle, with more energy.',
      `.tr-diagonal .b { clip-path: polygon(100% 0, 140% 0, 140% 100%, 140% 100%); transition: clip-path .9s ${EASE} }
.tr-diagonal.on .b { clip-path: polygon(-40% 0, 140% 0, 140% 100%, 0 100%) }`, { k: 'sport diagonal' }),
    scene('tr-iris', 'Circle reveal', 'Circle reveal', 'A circle opens outward from the centre.',
      `.tr-iris .b { clip-path: circle(0 at 50% 50%); transition: clip-path .9s ${EASE} }
.tr-iris.on .b { clip-path: circle(75% at 50% 50%) }`, { k: 'dark-mode circle' }),
    scene('tr-curtain', 'Curtain', 'Curtain', 'Opens from the middle to both sides, like a stage curtain.',
      `.tr-curtain .b { clip-path: inset(0 50%); transition: clip-path .9s ${EASE} }
.tr-curtain.on .b { clip-path: inset(0) }`, { k: 'stage opening' }),
    scene('tr-blinds', 'Blinds', 'Blinds', 'Strips open all at the same time.',
      `.tr-blinds .b {
  --w: 0%;
  -webkit-mask: linear-gradient(90deg, #000 var(--w), transparent 0) 0 0 / 12.5% 100%;
  mask: linear-gradient(90deg, #000 var(--w), transparent 0) 0 0 / 12.5% 100%;
  transition: --w .8s ${EASE};
}
.tr-blinds.on .b { --w: 101% }`, { pre: `@property --w { syntax: "<percentage>"; inherits: false; initial-value: 0% }\n`, k: 'stripes curtain' }),
    scene('tr-dots', 'Dot halftone', 'Dot halftone', 'Small dots across the screen grow together until they cover it.',
      `.tr-dots .b {
  --r: 0%;
  -webkit-mask: radial-gradient(circle, #000 var(--r), transparent calc(var(--r) + 1%)) 0 0 / 36px 36px;
  mask: radial-gradient(circle, #000 var(--r), transparent calc(var(--r) + 1%)) 0 0 / 36px 36px;
  transition: --r .9s ease-in-out;
}
.tr-dots.on .b { --r: 101% }`, { pre: `@property --r { syntax: "<percentage>"; inherits: false; initial-value: 0% }\n`, k: 'halftone comic pop-art' }),
    scene('tr-soft', 'Soft gradient wipe', 'Soft gradient wipe', 'The edge is misty, softer than a normal wipe.',
      `.tr-soft .b {
  --s: -30%;
  -webkit-mask: linear-gradient(100deg, #000 var(--s), transparent calc(var(--s) + 30%));
  mask: linear-gradient(100deg, #000 var(--s), transparent calc(var(--s) + 30%));
  transition: --s 1.1s ease-in-out;
}
.tr-soft.on .b { --s: 100% }`, { pre: `@property --s { syntax: "<percentage>"; inherits: false; initial-value: -30% }\n`, k: 'gradient soft' }),
    scene('tr-zoom', 'Zoom through', 'Zoom through', 'The camera rushes forward, through this picture into the next.',
      `.tr-zoom img { transition: transform .8s ${EASE}, opacity .5s .1s }
.tr-zoom .b { transform: scale(.6); opacity: 0 }
.tr-zoom.on .a { transform: scale(2.4); opacity: 0 }
.tr-zoom.on .b { transform: none; opacity: 1 }`, { k: 'camera enlarge', box: '; background: #000' }),
    scene('tr-blur', 'Blur dissolve', 'Blur dissolve', 'Blurs, swaps the picture, then sharpens, like a dream or memory.',
      `.tr-blur img { transition: opacity .8s, filter .8s, transform .8s }
.tr-blur .b { opacity: 0; filter: blur(24px); transform: scale(1.1) }
.tr-blur.on .a { filter: blur(24px); transform: scale(1.1) }
.tr-blur.on .b { opacity: 1; filter: none; transform: none }`, { k: 'dream memory defocus' }),
    scene('tr-flip', 'Flip', 'Flip', 'The whole screen flips to its back.',
      `.tr-flip img { backface-visibility: hidden; transition: transform .9s ${EASE} }
.tr-flip .b { transform: perspective(1200px) rotateY(180deg) }
.tr-flip.on .a { transform: perspective(1200px) rotateY(-180deg) }
.tr-flip.on .b { transform: perspective(1200px) }`, { k: '3D flip', box: '; background: #111' }),
    scene('tr-cube', 'Cube rotate', 'Cube rotate', 'Like turning a block to see another side.',
      `.tr-cube { perspective: 1000px }
.tr-cube img { transition: transform .9s ${EASE} }
.tr-cube .a { transform-origin: 100% 50% }
.tr-cube .b { transform-origin: 0 50%; transform: translateX(100%) rotateY(90deg) }
.tr-cube.on .a { transform: translateX(-100%) rotateY(-90deg) }
.tr-cube.on .b { transform: none }`, { k: '3D block', box: '; background: #111' }),
    scene('tr-stairs', 'Staggered columns', 'Staggered columns', 'Coloured columns cover the screen in turn, then leave. Strong for branding.',
      `.tr-stairs .b { opacity: 0; transition: opacity 0s .6s }
.tr-stairs.on .b { opacity: 1 }
.tr-stairs i { position: absolute; top: 0; bottom: 0; left: calc(var(--i) * 20%); width: 20.5%; background: var(--link); transform: translateY(100%) }
.tr-stairs.on i { animation: tr-stairs 1.1s ${EASE} calc(var(--i) * 60ms) }
.tr-stairs:not(.on) i { animation: tr-stairs2 1.1s ${EASE} calc(var(--i) * 60ms) }
@keyframes tr-stairs { 45%, 55% { transform: none } to { transform: translateY(-100%) } }
@keyframes tr-stairs2 { 45%, 55% { transform: none } to { transform: translateY(-100%) } }`,
      { h: '\n  <i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i><i style="--i:3"></i><i style="--i:4"></i>', k: 'brand colour-block portfolio' })
  ].map(x => ({ ...x, j: SCENE_JS(x.id) })));

  /* The JS is the same for every transition: a click switches it on or off on */
  function SCENE_JS(id) {
    const f = root => {
      const box = root.querySelector('.' + id);
      box.addEventListener('click', () => box.classList.toggle('on'));
    };
    f.text = `const box = document.querySelector('.${id}');\nbox.addEventListener('click', () => box.classList.toggle('on'));`;
    return f;
  }

  add('page', [
    { id: 'tr-shared', n: 'Shared element (FLIP)', e: 'Shared element (FLIP)', d: 'Click a thumbnail and it grows into the large photo, so nobody gets lost.', k: 'shared-element album expand morph', toggle: 1, full: 1,
      h: `<div class="tr-shared"><img src="photo-3.svg" alt="Coffee cup"></div>`,
      s: `.tr-shared { width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; padding: 20px; cursor: pointer }
.tr-shared img { display: block; width: 96px; height: 96px; object-fit: cover; border-radius: 22px }
.tr-shared.on img { width: 100%; height: 100% }`,
      j(root) {
        const box = root.querySelector('.tr-shared'), img = box.firstElementChild;
        box.addEventListener('click', () => {
          const from = img.getBoundingClientRect();
          box.classList.toggle('on');
          const to = img.getBoundingClientRect();
          img.animate([
            { transformOrigin: '0 0', transform: `scale(${from.width / to.width}, ${from.height / to.height})` },
            { transformOrigin: '0 0', transform: 'none' }
          ], { duration: 500, easing: 'cubic-bezier(.2,.7,.2,1)' });
        });
      } },
    { id: 'tr-native', n: 'Cross-document view transition', e: 'Cross-document view transition', d: 'Two lines of CSS give you a transition even when the address really changes.', k: 'page-change view transition flicker MPA', toggle: 1, full: 1,
      h: `<div class="tr-native"><section>Home</section><section>Work page</section></div>`,
      s: `.tr-native { position: relative; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; overflow: hidden; cursor: pointer }
.tr-native section { position: absolute; inset: 18px; display: grid; place-items: center; border-radius: 22px; background: var(--card); font-size: 26px; font-weight: 700; transition: opacity .35s, transform .35s }
.tr-native section + section, .tr-native.on section { opacity: 0; transform: translateX(30px) }
.tr-native.on section { transform: translateX(-30px) }
.tr-native.on section + section { opacity: 1; transform: none }`,
      j: SCENE_JS('tr-native'),
      code: { css: `/* Add this to both pages. They must be on the same site */
@view-transition { navigation: auto }
::view-transition-old(root) { animation: vt-out .3s ease both }
::view-transition-new(root) { animation: vt-in .3s ease both }
@keyframes vt-out { to { opacity: 0; transform: translateX(-30px) } }
@keyframes vt-in { from { opacity: 0; transform: translateX(30px) } }

/* Give the same name to anything on both pages, such as a cover photo, and it moves by itself */
.cover { view-transition-name: cover }

@media (prefers-reduced-motion: reduce) {
  @view-transition { navigation: none }
}` },
      b: 'Works in Chrome, Edge and Safari. Firefox support for transitions between pages is incomplete, so it just changes page, which is fine.' }
  ]);

  const BTN = 'padding: 11px 22px; border: 0; border-radius: 999px; background: var(--btn); color: var(--btn-ink); font: inherit; font-size: 15px; font-weight: 600; cursor: pointer;';
  add('open', [
    { id: 'op-accordion', n: 'Accordion', e: 'Accordion', d: 'Click a heading to open its content. Most common for FAQs.', k: 'expand collapse FAQ fold', full: 1,
      h: `<div class="op-accordion">
  <button aria-expanded="false">Can I change the time?</button>
  <div><p>Yes. Just tell us before 8 pm the day before.</p></div>
</div>`,
      s: `.op-accordion { width: min(100% - 40px, 380px); margin: auto; padding: 4px 20px; border-radius: 22px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033 }
.op-accordion button { display: flex; justify-content: space-between; width: 100%; padding: 14px 0; border: 0; background: none; color: inherit; font: inherit; font-weight: 600; cursor: pointer }
.op-accordion button::after { content: "+"; font-size: 24px; line-height: 1; transition: transform .3s }
.op-accordion button[aria-expanded=true]::after { transform: rotate(45deg) }
.op-accordion div { display: grid; grid-template-rows: 0fr; visibility: hidden; transition: grid-template-rows .35s cubic-bezier(.2,.7,.2,1), visibility .35s }
.op-accordion button[aria-expanded=true] + div { grid-template-rows: 1fr; visibility: visible }
.op-accordion p { overflow: hidden; margin: 0; color: var(--ink-2); font-size: 15px }
.op-accordion p::after { content: ""; display: block; height: 16px }`,
      j(root) {
        root.querySelectorAll('.op-accordion button').forEach(btn =>
          btn.addEventListener('click', () => btn.setAttribute('aria-expanded', btn.getAttribute('aria-expanded') !== 'true')));
      }, toggle: 1 },
    { id: 'op-modal', n: 'Modal dialog', e: 'Modal dialog', d: 'The background dims and a window grows from the middle.', k: 'dialog confirm popup', full: 1, toggle: 1,
      h: `<div class="op-modal">
  <button>Delete album</button>
  <div class="back"><div role="dialog" aria-label="Confirm"><b>Really delete it?</b><button>Not now</button></div></div>
</div>`,
      s: `.op-modal { position: relative; display: grid; place-items: center; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3 }
.op-modal button { ${BTN} }
.op-modal .back {
  position: absolute; inset: 0; display: grid; place-items: center; background: #0000008c;
  opacity: 0; visibility: hidden; transition: opacity .25s, visibility .25s;
}
.op-modal [role=dialog] {
  display: grid; gap: 16px; justify-items: center; padding: 24px 32px; border-radius: 22px; background: var(--card);
  transform: translateY(16px) scale(.92); transition: transform .35s cubic-bezier(.2,1.3,.4,1);
}
.op-modal.on .back { opacity: 1; visibility: visible }
.op-modal.on [role=dialog] { transform: none }`,
      j(root) {
        const box = root.querySelector('.op-modal');
        box.querySelectorAll('button').forEach(b => b.addEventListener('click', () => box.classList.toggle('on')));
      }, b: 'On a live site, use <dialog> and showModal() for the wrapper. Esc to close and focus are then handled for you.' },
    { id: 'op-drawer', n: 'Drawer', e: 'Drawer', d: 'Slides out from the right. Good for baskets and filters.', k: 'sidebar basket menu', full: 1, toggle: 1,
      h: `<div class="op-drawer"><button>Open basket</button><aside><b>Basket</b><span>Clay cup × 1</span><button>Close</button></aside></div>`,
      s: `.op-drawer { position: relative; display: grid; place-items: center; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; overflow: hidden }
.op-drawer button { ${BTN} }
.op-drawer aside {
  position: absolute; inset: 0 0 0 auto; display: grid; align-content: start; justify-items: start; gap: 10px;
  width: 62%; padding: 24px; background: var(--card); box-shadow: -20px 0 50px -20px #00000073;
  transform: translateX(110%); visibility: hidden; transition: transform .45s cubic-bezier(.2,.7,.2,1), visibility .45s;
}
.op-drawer.on aside { transform: none; visibility: visible }`,
      j(root) {
        const box = root.querySelector('.op-drawer');
        box.querySelectorAll('button').forEach(b => b.addEventListener('click', () => box.classList.toggle('on')));
      } },
    { id: 'op-sheet', n: 'Bottom sheet', e: 'Bottom sheet', d: 'Slides up from the bottom on phones, within reach of the thumb.', k: 'mobile menu share', full: 1, toggle: 1,
      h: `<div class="op-sheet"><button>Share</button><div><i></i><b>Share with friends</b><button>Copy link</button></div></div>`,
      s: `.op-sheet { position: relative; display: grid; place-items: center; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; overflow: hidden }
.op-sheet button { ${BTN} }
.op-sheet div {
  position: absolute; inset: auto 0 0; display: grid; justify-items: center; gap: 14px; padding: 12px 24px 24px;
  border-radius: 28px 28px 0 0; background: var(--card); box-shadow: 0 -20px 50px -20px #00000073;
  transform: translateY(110%); visibility: hidden; transition: transform .45s cubic-bezier(.2,.9,.2,1), visibility .45s;
}
.op-sheet i { width: 40px; height: 5px; border-radius: 3px; background: var(--line) }
.op-sheet.on div { transform: none; visibility: visible }`,
      j(root) {
        const box = root.querySelector('.op-sheet');
        box.querySelectorAll('button').forEach(b => b.addEventListener('click', () => box.classList.toggle('on')));
      } },
    { id: 'op-menu', n: 'Dropdown menu', e: 'Dropdown menu', d: 'Grows from under the button and closes once you choose.', k: 'menu navigation', toggle: 1,
      h: `<div class="op-menu"><button aria-expanded="false">Sort by ▾</button><ul><li>Newest</li><li>Most liked</li><li>Price: low to high</li></ul></div>`,
      s: `.op-menu { width: fit-content; position: relative; height: 170px }
.op-menu button { ${BTN} }
.op-menu ul {
  position: absolute; left: 0; top: 52px; min-width: 170px; margin: 0; padding: 6px; list-style: none;
  border-radius: 18px; background: var(--card); box-shadow: 0 18px 40px -16px #00000066; font-size: 15px;
  transform-origin: 20% 0; transform: scale(.85); opacity: 0; visibility: hidden;
  transition: transform .25s cubic-bezier(.2,1.2,.4,1), opacity .15s, visibility .25s;
}
.op-menu li { padding: 7px 14px; border-radius: 12px; cursor: pointer }
.op-menu li:hover { background: var(--fill) }
.op-menu [aria-expanded=true] + ul { transform: none; opacity: 1; visibility: visible }`,
      j(root) {
        const btn = root.querySelector('.op-menu button');
        btn.addEventListener('click', () => btn.setAttribute('aria-expanded', btn.getAttribute('aria-expanded') !== 'true'));
      } },
    { id: 'op-tabs', n: 'Sliding tabs', e: 'Sliding tabs', d: 'A white block slides to the chosen tab, so it’s clear where you are.', k: 'tabs switch segmented',
      h: `<div class="op-tabs" style="--n:3">
  <button aria-pressed="true">All</button><button aria-pressed="false">Work</button><button aria-pressed="false">Articles</button>
</div>`,
      s: `.op-tabs { width: fit-content; --at: 0; position: relative; display: grid; grid-template-columns: repeat(var(--n), 84px); padding: 4px; border-radius: 999px; background: var(--fill) }
.op-tabs::before {
  content: ""; position: absolute; inset: 4px auto 4px 4px; width: 84px; border-radius: 999px; background: var(--card);
  box-shadow: 0 1px 4px #00000033; transform: translateX(calc(var(--at) * 100%)); transition: transform .35s cubic-bezier(.2,.9,.3,1.1);
}
.op-tabs button { position: relative; padding: 10px 0; border: 0; background: none; color: var(--ink); font: inherit; font-size: 15px; font-weight: 600; cursor: pointer }`,
      j(root) {
        const tabs = root.querySelector('.op-tabs');
        [...tabs.children].forEach((btn, i, all) => btn.addEventListener('click', () => {
          tabs.style.setProperty('--at', i);
          all.forEach(b => b.setAttribute('aria-pressed', b === btn));
        }));
      } },
    { id: 'op-carousel', n: 'Snap carousel', e: 'Snap carousel', d: 'Swipe on phones, use arrows on computers. No library needed.', k: 'carousel album slideshow slider', full: 1,
      h: `<div class="op-carousel">
  <div><img src="photo-1.svg" alt="Mountains"><img src="photo-2.svg" alt="Night view"><img src="photo-3.svg" alt="Coffee"><img src="photo-4.svg" alt="Seaside"></div>
  <button aria-label="Previous photo">‹</button><button aria-label="Next photo">›</button>
</div>`,
      s: `.op-carousel { position: relative; width: 100% }
.op-carousel div { display: flex; gap: 14px; padding: 0 14%; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none }
.op-carousel img { flex: 0 0 100%; aspect-ratio: 8/5; object-fit: cover; border-radius: 22px; scroll-snap-align: center }
.op-carousel button {
  position: absolute; top: 50%; left: 12px; width: 44px; height: 44px; margin-top: -22px; border: 0; border-radius: 50%;
  background: var(--card); color: var(--ink); font-size: 24px; line-height: 1; cursor: pointer; box-shadow: 0 6px 18px -6px #00000080;
}
.op-carousel button:last-child { left: auto; right: 12px }`,
      j(root) {
        const [prev, next] = root.querySelectorAll('.op-carousel button');
        const row = root.querySelector('.op-carousel div');
        const go = d => row.scrollBy({ left: d * row.firstElementChild.offsetWidth, behavior: 'smooth' });
        prev.addEventListener('click', () => go(-1));
        next.addEventListener('click', () => go(1));
      } },
    { id: 'op-details', n: 'Read more', e: 'Read more', d: 'Shows a part first, then opens slowly when pressed.', k: 'expand article interpolate-size', toggle: 1,
      h: `<div class="op-details"><p>This little shop has been down the lane for many years. Bread goes in the oven at seven every morning and is usually sold out by three. If you want it fresh and warm, it’s best to come early.</p><button>Read more</button></div>`,
      s: `.op-details { width: 270px; font-size: 15px; interpolate-size: allow-keywords }
.op-details p { height: 72px; margin: 0; overflow: hidden; transition: height .4s cubic-bezier(.2,.7,.2,1) }
.op-details:not(.on) p { -webkit-mask: linear-gradient(#000 40%, transparent); mask: linear-gradient(#000 40%, transparent) }
.op-details.on p { height: auto }
.op-details button { margin-top: 6px; padding: 6px 0; border: 0; background: none; color: var(--link); font: inherit; font-weight: 600; cursor: pointer }`,
      j(root) {
        const box = root.querySelector('.op-details'), btn = box.querySelector('button');
        btn.addEventListener('click', () => { btn.textContent = box.classList.toggle('on') ? 'Show less' : 'Read more'; });
      }, b: 'For now the opening animation only shows in Chrome and Edge 129 or later. Other browsers open it straight away.' }
  ]);
}
