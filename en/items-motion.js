/* Motion: entrances, attention, text, hover and click, scroll, loading and status
   Fields: id (also the class name), n name, e term, d description, k search words, h HTML, s CSS, j JS (root is document)
   once plays once, loop keeps moving, auto is JS that plays by itself (skipped with reduced motion), toggle switches on click, w:'scroll' sits in a scrollable frame, b browser support */
window.LIB = window.LIB || [];
{
  const add = (c, list) => list.forEach(x => LIB.push(Object.assign({ c }, x)));
  const OUT = 'cubic-bezier(.2,.7,.2,1)';

  add('enter', [
    ['fade-in', 'Fade in', 'Fade in', 'Appears slowly. The quietest entrance.', 'opacity:0', '.8s', 'ease-out'],
    ['fade-up', 'Fade up', 'Fade up', 'Floats up as it appears. Good for headings and cards.', 'opacity:0;transform:translateY(28px)', '.8s', OUT],
    ['fade-down', 'Fade down', 'Fade down', 'Drops in from above. Good for navigation bars and notices.', 'opacity:0;transform:translateY(-28px)', '.8s', OUT],
    ['slide-left', 'Slide in left', 'Slide in left', 'Slides in from the left. Good for the left half of a photo and text pair.', 'opacity:0;transform:translateX(-90px)', '.8s', OUT],
    ['slide-right', 'Slide in right', 'Slide in right', 'Slides in from the right. Pairs with Slide in left.', 'opacity:0;transform:translateX(90px)', '.8s', OUT],
    ['zoom-in', 'Zoom in', 'Zoom in', 'Grows from small to full size and draws the eye to the middle.', 'opacity:0;transform:scale(.6)', '.6s', OUT],
    ['zoom-out', 'Zoom out', 'Zoom out', 'Shrinks into place, like a camera pulling back.', 'opacity:0;transform:scale(1.5)', '.7s', OUT],
    ['blur-in', 'Blur in', 'Blur in', 'Comes into focus like a lens. Good for photos and big headings.', 'opacity:0;filter:blur(18px)', '.9s', 'ease-out'],
    ['flip-x', 'Flip in X', 'Flip in X', 'Flips in around a horizontal line, with depth.', 'opacity:0;transform:perspective(600px) rotateX(-90deg)', '.8s', OUT],
    ['flip-y', 'Flip in Y', 'Flip in Y', 'Flips in around a vertical line, like turning a card.', 'opacity:0;transform:perspective(600px) rotateY(90deg)', '.8s', OUT],
    ['rotate-in', 'Rotate in', 'Rotate in', 'Turns a little, then straightens up. More playful.', 'opacity:0;transform:rotate(-25deg) scale(.8)', '.7s', OUT],
    ['clip-up', 'Clip reveal', 'Clip reveal', 'The content stays still and is uncovered like a curtain.', 'clip-path:inset(100% 0 0 0 round 22px)', '.9s', OUT],
    ['iris-in', 'Iris in', 'Iris in', 'Opens outwards from a circle in the middle.', 'clip-path:circle(0 at 50% 50%)', '.9s', OUT]
  ].map(([id, n, e, d, from, t, z]) => ({
    id, n, e, d, once: 1, tile: 1, h: `<div class="${id}">Your content</div>`,
    b: id === 'slide-right' || id === 'zoom-out' ? 'It briefly goes past the edge while playing. Add overflow-x: clip to the wrapper to avoid a sideways scrollbar.' : '',
    s: `.${id} {\n  animation: ${id} ${t} ${z} both;\n}\n@keyframes ${id} {\n  from { ${from.replace(/;/g, '; ')} }\n}`
  })));
  add('enter', [
    { id: 'bounce-in', n: 'Bounce in', e: 'Bounce in', d: 'Pops out and bounces a few times. Good for badges and celebrations.', k: 'cute playful', once: 1, tile: 1, h: `<div class="bounce-in">Your content</div>`,
      s: `.bounce-in {
  animation: bounce-in .9s ease-out both;
}
@keyframes bounce-in {
  0% { opacity: 0; transform: scale(.3) }
  45% { opacity: 1; transform: scale(1.12) }
  65% { transform: scale(.93) }
  82% { transform: scale(1.04) }
  100% { transform: none }
}` },
    { id: 'spring-pop', n: 'Spring pop', e: 'Spring pop', d: 'Uses linear() to draw a real spring curve, more natural than a plain bounce.', k: 'jelly physics', once: 1, tile: 1, h: `<div class="spring-pop">Your content</div>`,
      s: `.spring-pop {
  animation: spring-pop .9s linear(0, .25 5%, .9 14%, 1.22 22%, 1.24 26%, 1.02 38%, .94 46%, .96 54%, 1.01 66%, 1.01 76%, 1) both;
}
@keyframes spring-pop {
  from { transform: scale(0) }
}` },
    { id: 'drop-in', n: 'Drop in', e: 'Drop in', d: 'Falls from above and squashes a little on landing.', k: 'gravity cute', once: 1, tile: 1, h: `<div class="drop-in">Your content</div>`,
      s: `.drop-in {
  transform-origin: 50% 100%;
  animation: drop-in .8s both;
}
@keyframes drop-in {
  0% { transform: translateY(-220px); animation-timing-function: cubic-bezier(.5,0,.9,.6) }
  50% { transform: scale(1.14,.8) }
  70% { transform: translateY(-14px) scale(.97,1.04) }
  86% { transform: scale(1.03,.96) }
  100% { transform: none }
}` },
    { id: 'stagger', n: 'Staggered list', e: 'Staggered list', d: 'List items enter one after another, each a touch later.', k: 'stagger list card sequence', once: 1,
      h: `<ul class="stagger">
  <li>Sketch it first</li>
  <li>Pick the colours</li>
  <li>Add motion last</li>
</ul>`,
      s: `.stagger {
  display: grid; gap: 8px; width: 210px; margin: 0; padding: 0; list-style: none;
}
.stagger li {
  padding: 10px 16px; border-radius: 14px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033;
  font-size: 15px; font-weight: 600;
  animation: stagger .6s cubic-bezier(.2,.7,.2,1) both;
}
.stagger li:nth-child(2) { animation-delay: .12s }
.stagger li:nth-child(3) { animation-delay: .24s }
@keyframes stagger {
  from { opacity: 0; transform: translateY(18px) }
}` }
  ]);

  add('attn', [
    ['pulse', 'Pulse', 'Pulse', 'Gently grows and shrinks to hint that it can be pressed.', '50% { transform: scale(1.08) }', '1.6s', 1],
    ['float', 'Float', 'Float', 'Drifts slowly up and down. Good for illustrations and phone mock-ups.', '50% { transform: translateY(-12px) }', '4s', 1],
    ['shake', 'Shake', 'Shake', 'Shakes quickly from side to side when something is wrong or not allowed.', '20%, 60% { transform: translateX(-10px) }\n  40%, 80% { transform: translateX(10px) }', '.45s'],
    ['wiggle', 'Wiggle', 'Wiggle', 'Tilts left and right, like a wave hello.', '25% { transform: rotate(-9deg) }\n  75% { transform: rotate(9deg) }', '.5s'],
    ['jelly', 'Jelly', 'Jelly', 'Squashes and stretches. Great feedback after a press.', '25% { transform: scale(1.2,.8) }\n  50% { transform: scale(.88,1.12) }\n  75% { transform: scale(1.05,.95) }', '.6s'],
    ['heartbeat', 'Heartbeat', 'Heartbeat', 'Beats twice, then rests. Good for favourites and likes.', '14%, 42% { transform: scale(1.18) }\n  28%, 70% { transform: scale(1) }', '1.5s', 1],
    ['hop', 'Hop', 'Hop', 'Jumps up and lands. Good for mascots and icons.', '20% { transform: scale(1.1,.88) }\n  50% { transform: translateY(-34px) scale(.95,1.06) }\n  80% { transform: scale(1.08,.9) }', '.7s'],
    ['swing', 'Swing', 'Swing', 'Swings from the top like a hanging tag.', '20% { transform: rotate(14deg) }\n  40% { transform: rotate(-10deg) }\n  60% { transform: rotate(6deg) }\n  80% { transform: rotate(-3deg) }', '1s'],
    ['tada', 'Tada', 'Tada', 'Shrinks, then grows and shakes. Good for sharing good news.', '15% { transform: scale(.9) rotate(-4deg) }\n  35%, 65% { transform: scale(1.12) rotate(4deg) }\n  50%, 80% { transform: scale(1.12) rotate(-4deg) }', '.9s']
  ].map(([id, n, e, d, f, t, loop]) => ({
    id, n, e, d, tile: 1, once: loop ? 0 : 1, loop, k: 'emphasis remind attention', h: `<div class="${id}">Your content</div>`,
    s: `.${id} {\n${id === 'swing' ? '  transform-origin: 50% 0;\n' : ''}  animation: ${id} ${t} ease-in-out${loop ? ' infinite' : ''};\n}\n@keyframes ${id} {\n  ${f}\n}`
  })));
  add('attn', [
    { id: 'ping', n: 'Ping ring', e: 'Ping ring', d: 'A small dot sends out rings to show something is live or new.', k: 'notification online live', loop: 1,
      h: `<span class="ping"></span>`,
      s: `.ping {
  position: relative; display: block; width: 22px; height: 22px;
  border-radius: 50%; background: var(--link);
}
.ping::after {
  content: ""; position: absolute; inset: 0; border-radius: 50%; background: inherit;
  animation: ping 1.6s ease-out infinite;
}
@keyframes ping {
  from { transform: scale(1); opacity: .5 }
  to { transform: scale(4); opacity: 0 }
}` }
  ]);

  const T = 'font-size: 34px; font-weight: 700; letter-spacing: -.02em; line-height: 1.25;';
  add('text', [
    { id: 'typewriter', n: 'Typewriter', e: 'Typewriter', d: 'Types one letter at a time, with a cursor behind it.', k: 'typing cursor', once: 1, auto: 1,
      h: `<p class="typewriter">Hello and welcome</p>`,
      s: `.typewriter { width: fit-content; margin: 0; ${T} min-height: 1.25em }
.typewriter::after {
  content: ""; display: inline-block; width: 3px; height: 1em; margin-left: 4px;
  vertical-align: -.12em; background: var(--link); animation: caret 1s steps(1) infinite;
}
@keyframes caret { 50% { opacity: 0 } }`,
      j(root) {
        const el = root.querySelector('.typewriter');
        const text = el.textContent;
        let i = 0;
        el.setAttribute('aria-label', text);
        el.textContent = '';
        const timer = setInterval(() => {
          el.textContent = text.slice(0, ++i);
          if (i >= text.length) clearInterval(timer);
        }, 130);
      } },
    { id: 'char-rise', n: 'Split text reveal', e: 'Split text reveal', d: 'Each letter rises from below the line. Best on large headings.', k: 'split-letters heading', once: 1, auto: 1,
      h: `<h2 class="char-rise">Make something</h2>`,
      s: `.char-rise { width: fit-content; margin: 0; ${T} overflow: hidden }
.char-rise span {
  display: inline-block; white-space: pre;
  animation: char-rise .7s cubic-bezier(.2,.7,.2,1) calc(var(--i) * 60ms) both;
}
@keyframes char-rise { from { transform: translateY(110%) } }`,
      j(root) {
        const el = root.querySelector('.char-rise');
        const letters = [...el.textContent];
        el.setAttribute('aria-label', el.textContent);
        el.replaceChildren(...letters.map((c, i) => {
          const s = document.createElement('span');
          s.textContent = c;
          s.ariaHidden = 'true';
          s.style.setProperty('--i', i);
          return s;
        }));
      } },
    { id: 'word-blur', n: 'Blur word reveal', e: 'Blur word reveal', d: 'Words come into focus one by one. Good for a one-line quote.', k: 'blur quote', once: 1,
      h: `<p class="word-blur"><span>Turn ideas</span> <span>into</span> <span>real things</span></p>`,
      s: `.word-blur { width: fit-content; margin: 0; ${T} }
.word-blur span { display: inline-block; animation: word-blur .8s ease-out both }
.word-blur span:nth-child(2) { animation-delay: .25s }
.word-blur span:nth-child(3) { animation-delay: .5s }
@keyframes word-blur { from { opacity: 0; filter: blur(12px) } }` },
    { id: 'text-flow', n: 'Animated gradient text', e: 'Animated gradient text', d: 'Colour flows slowly through the letters. Once per page is enough.', k: 'colourful gradient', loop: 1,
      h: `<h2 class="text-flow">Summer sea</h2>`,
      s: `.text-flow {
  width: fit-content;
  margin: 0; ${T}
  background: linear-gradient(90deg, #0a84c6, #14a58d, #e5734a, #0a84c6) 0 0 / 300% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: text-flow 6s linear infinite;
}
@keyframes text-flow { to { background-position: -300% 0 } }` },
    { id: 'text-shine', n: 'Text shimmer', e: 'Text shimmer', d: 'A light sweeps across the text to show it’s thinking or working.', k: 'flash thinking loading', loop: 1,
      h: `<p class="text-shine">Sorting things out for you</p>`,
      s: `.text-shine {
  width: fit-content;
  margin: 0; font-size: 24px; font-weight: 600;
  background: linear-gradient(100deg, var(--ink-3) 40%, var(--ink) 50%, var(--ink-3) 60%) 100% 0 / 250% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: text-shine 2.2s linear infinite;
}
@keyframes text-shine { to { background-position: -50% 0 } }` },
    { id: 'marker', n: 'Highlighter sweep', e: 'Highlighter sweep', d: 'Like marking a key point with a highlighter, from left to right.', k: 'key-point mark yellow', once: 1,
      h: `<p class="marker">This part <mark>matters most</mark></p>`,
      s: `.marker { width: fit-content; margin: 0; ${T} }
.marker mark {
  color: inherit; background: linear-gradient(#ffd84d, #ffd84d) 0 88% / 100% 42% no-repeat;
  animation: marker .8s .3s cubic-bezier(.6,0,.2,1) both;
}
@keyframes marker { from { background-size: 0 42% } }` },
    { id: 'draw-line', n: 'Drawn underline', e: 'Drawn underline', d: 'A hand-drawn line under the words. Friendly, with a clear focus.', k: 'drawing handwritten', once: 1,
      h: `<h2 class="draw-line">Take it slow
  <svg viewBox="0 0 200 16" aria-hidden="true"><path pathLength="1" d="M4 11C46 3 88 4 118 8s52 5 78-3"/></svg>
</h2>`,
      s: `.draw-line { width: fit-content; position: relative; margin: 0; ${T} }
.draw-line svg { position: absolute; left: 0; top: 96%; width: 100%; overflow: visible }
.draw-line path {
  fill: none; stroke: var(--link); stroke-width: 5; stroke-linecap: round;
  stroke-dasharray: 1; animation: draw-line .9s .3s ease-out both;
}
@keyframes draw-line { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }` },
    { id: 'scramble', n: 'Text scramble', e: 'Text scramble', d: 'Starts as nonsense, then turns into the right letters one by one.', k: 'hacker tech decode', once: 1, auto: 1,
      h: `<p class="scramble">HELLO WORLD</p>`,
      s: `.scramble { width: fit-content; margin: 0; font: 700 28px/1.3 ui-monospace, Consolas, monospace; letter-spacing: .04em }`,
      j(root) {
        const el = root.querySelector('.scramble');
        const text = el.textContent;
        const pool = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*';
        let step = 0;
        el.setAttribute('aria-label', text);
        const timer = setInterval(() => {
          el.textContent = [...text].map((c, i) =>
            c === ' ' || i < step / 3 ? c : pool[Math.floor(Math.random() * pool.length)]).join('');
          if (++step > text.length * 3) clearInterval(timer);
        }, 45);
      } },
    { id: 'word-swap', n: 'Rotating words', e: 'Rotating words', d: 'Swaps one word in the same sentence to make several points at once.', k: 'switch carousel slogan', loop: 1,
      h: `<p class="word-swap">I make
  <span><i>websites</i><i>chatbots</i><i>mini games</i><i>websites</i></span>
</p>`,
      s: `.word-swap { width: fit-content; display: flex; gap: .3em; margin: 0; ${T} }
.word-swap span { height: 1.25em; overflow: hidden; color: var(--link) }
.word-swap i { display: block; height: 1.25em; font-style: normal; animation: word-swap 6s cubic-bezier(.7,0,.2,1) infinite }
@keyframes word-swap {
  0%, 25% { transform: none }
  33%, 58% { transform: translateY(-100%) }
  66%, 91% { transform: translateY(-200%) }
  100% { transform: translateY(-300%) }
}` },
    { id: 'count-up', n: 'Count up', e: 'Count up', d: 'Runs from 0 to the final number. Good for results and statistics.', k: 'statistics counter', once: 1, auto: 1,
      h: `<p class="count-up"><b data-to="1280">1,280</b><span>cups of coffee</span></p>`,
      s: `.count-up { width: fit-content; display: grid; justify-items: center; margin: 0; color: var(--ink-2); font-size: 15px }
.count-up b { color: var(--ink); font-size: 56px; line-height: 1.1; letter-spacing: -.03em; font-variant-numeric: tabular-nums }`,
      j(root) {
        const el = root.querySelector('.count-up b');
        const to = Number(el.dataset.to);
        const start = performance.now();
        const tick = now => {
          const t = Math.min((now - start) / 1400, 1);
          el.textContent = Math.round(to * (1 - (1 - t) ** 4)).toLocaleString();
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      } },
    { id: 'text-wave', n: 'Wave text', e: 'Wave text', d: 'Letters jump one after another, like a wave.', k: 'cute jump', loop: 1,
      h: `<p class="text-wave"><i>P</i><i>l</i><i>a</i><i>y</i><i>!</i></p>`,
      s: `.text-wave { width: fit-content; margin: 0; ${T} }
.text-wave i { display: inline-block; font-style: normal; animation: text-wave 1.8s ease-in-out infinite }
.text-wave i:nth-child(2) { animation-delay: .1s }
.text-wave i:nth-child(3) { animation-delay: .2s }
.text-wave i:nth-child(4) { animation-delay: .3s }
.text-wave i:nth-child(5) { animation-delay: .4s }
@keyframes text-wave { 0%, 45%, 100% { transform: none } 20% { transform: translateY(-14px) } }` },
    { id: 'text-fill', n: 'Outline fill text', e: 'Outline fill text', d: 'On hover, colour fills the outlined letters from the left.', k: 'outline menu hover',
      h: `<a class="text-fill" href="#">Hover over me</a>`,
      s: `.text-fill {
  ${T} font-size: 42px; text-decoration: none; color: transparent;
  -webkit-text-stroke: 1.5px var(--ink);
  background: linear-gradient(var(--ink), var(--ink)) 0 0 / 0 100% no-repeat;
  -webkit-background-clip: text; background-clip: text;
  transition: background-size .6s cubic-bezier(.2,.7,.2,1);
}
.text-fill:hover, .text-fill:focus-visible { background-size: 100% 100% }` },
    { id: 'glitch', n: 'Glitch text', e: 'Glitch text', d: 'Red and blue misaligned like a bad signal. Suits games and tech.', k: 'gaming noise tech', loop: 1,
      h: `<h2 class="glitch" data-text="SIGNAL LOST">SIGNAL LOST</h2>`,
      s: `.glitch { width: fit-content; position: relative; margin: 0; ${T} letter-spacing: .02em }
.glitch::before, .glitch::after { content: attr(data-text); position: absolute; inset: 0; white-space: nowrap; mix-blend-mode: difference }
.glitch::before { color: #f33; animation: glitch 2.6s steps(2) infinite }
.glitch::after { color: #0cf; animation: glitch 2.6s steps(2) infinite reverse }
@keyframes glitch {
  0%, 70%, 100% { transform: none; clip-path: inset(0) }
  76% { transform: translate(-5px,1px); clip-path: inset(12% 0 58% 0) }
  84% { transform: translate(5px,-1px); clip-path: inset(62% 0 8% 0) }
  92% { transform: translate(-3px,0); clip-path: inset(40% 0 34% 0) }
}` },
    { id: 'marquee', n: 'Marquee', e: 'Marquee', d: 'A line of large text runs left forever and stops on hover.', k: 'scroll scrolling banner', loop: 1, full: 1,
      h: `<div class="marquee">
  <div>New arrivals · Free tasting · Weekend market · </div>
  <div aria-hidden="true">New arrivals · Free tasting · Weekend market · </div>
</div>`,
      s: `.marquee { display: flex; width: 100%; overflow: hidden; white-space: nowrap; font-size: 38px; font-weight: 700 }
.marquee div { flex: none; animation: marquee 12s linear infinite }
.marquee:hover div { animation-play-state: paused }
@keyframes marquee { to { transform: translateX(-100%) } }` },
    { id: 'text-photo', n: 'Image text mask', e: 'Image text mask', d: 'Puts a photo inside the letters. The bolder the font, the clearer it looks.', k: 'photo mask text', loop: 1,
      h: `<h2 class="text-photo">SUMMER</h2>`,
      s: `.text-photo {
  width: fit-content;
  margin: 0; font-size: 72px; font-weight: 900; line-height: 1; letter-spacing: -.03em;
  background: url(photo-4.svg) 50% 60% / 130%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: text-photo 10s ease-in-out infinite alternate;
}
@keyframes text-photo { to { background-position: 90% 80% } }` },
    { id: 'weight-wave', n: 'Variable font motion', e: 'Variable font motion', d: 'Letters take turns getting bolder and lighter. Needs a variable font.', k: 'font-weight variable-font', loop: 1,
      h: `<p class="weight-wave"><i>B</i><i>R</i><i>E</i><i>A</i><i>T</i><i>H</i><i>E</i></p>`,
      s: `.weight-wave { width: fit-content; margin: 0; font-family: "Noto Sans TC", sans-serif; font-size: 44px; line-height: 1.2 }
.weight-wave i { display: inline-block; width: .8em; text-align: center; font-style: normal; animation: weight-wave 2.4s ease-in-out infinite alternate }
.weight-wave i:nth-child(2) { animation-delay: -.3s }
.weight-wave i:nth-child(3) { animation-delay: -.6s }
.weight-wave i:nth-child(4) { animation-delay: -.9s }
.weight-wave i:nth-child(5) { animation-delay: -1.2s }
.weight-wave i:nth-child(6) { animation-delay: -1.5s }
.weight-wave i:nth-child(7) { animation-delay: -1.8s }
@keyframes weight-wave { from { font-weight: 100 } to { font-weight: 900 } }`,
      b: 'Load the font’s full weight range, for example Noto Sans TC:wght@100..900 on Google Fonts.' }
  ]);

  const BTN = 'padding: 13px 26px; border: 0; border-radius: 999px; font: inherit; font-size: 16px; font-weight: 600; cursor: pointer;';
  add('hover', [
    { id: 'lift', n: 'Hover lift', e: 'Hover lift', d: 'Rises on hover with a deeper shadow. The most common card effect.', k: 'card shadow',
      h: `<article class="lift"><b>Pour-over coffee</b><span>Hover to see</span></article>`,
      s: `.lift {
  width: fit-content;
  display: grid; gap: 2px; padding: 24px 30px; border-radius: 22px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033;
  box-shadow: 0 1px 2px #0000000a, 0 14px 34px -14px #00000029;
  transition: transform .35s cubic-bezier(.2,.7,.2,1), box-shadow .35s;
}
.lift span { color: var(--ink-2); font-size: 14px }
.lift:hover { transform: translateY(-6px); box-shadow: 0 2px 4px #0000000d, 0 26px 50px -18px #00000052 }` },
    { id: 'btn-sweep', n: 'Fill sweep button', e: 'Fill sweep button', d: 'Colour sweeps in from the left and fills the button.', k: 'button fill',
      h: `<button class="btn-sweep">Book now</button>`,
      s: `.btn-sweep {
  ${BTN}
  color: var(--ink); box-shadow: inset 0 0 0 2px var(--ink);
  background: linear-gradient(var(--ink), var(--ink)) 0 0 / 0 100% no-repeat;
  transition: background-size .4s cubic-bezier(.2,.7,.2,1), color .25s;
}
.btn-sweep:hover, .btn-sweep:focus-visible { background-size: 100% 100%; color: var(--card) }` },
    { id: 'link-line', n: 'Sliding underline', e: 'Sliding underline', d: 'A line grows from the left and leaves to the right.', k: 'link menu navigation',
      h: `<a class="link-line" href="#">About us</a>`,
      s: `.link-line {
  color: var(--ink); font-size: 24px; font-weight: 600; text-decoration: none; padding-bottom: 4px;
  background: linear-gradient(currentColor, currentColor) 100% 100% / 0 2px no-repeat;
  transition: background-size .35s cubic-bezier(.2,.7,.2,1);
}
.link-line:hover, .link-line:focus-visible { background-position: 0 100%; background-size: 100% 2px }` },
    { id: 'btn-arrow', n: 'Arrow nudge', e: 'Arrow nudge', d: 'The arrow steps forward on hover, hinting at the next page.', k: 'button arrow',
      h: `<button class="btn-arrow">See our work <span>→</span></button>`,
      s: `.btn-arrow { ${BTN} background: var(--btn); color: var(--btn-ink) }
.btn-arrow span { display: inline-block; margin-left: 4px; transition: transform .25s cubic-bezier(.2,.7,.2,1) }
.btn-arrow:hover span, .btn-arrow:focus-visible span { transform: translateX(7px) }` },
    { id: 'btn-press', n: '3D press button', e: '3D press button', d: 'A button with thickness that sinks when pressed.', k: 'button game 3d',
      h: `<button class="btn-press">Start game</button>`,
      s: `.btn-press {
  ${BTN} border-radius: 16px;
  background: #ffc83d; color: #3b2a00; box-shadow: 0 7px 0 #c98f00;
  transition: transform .1s, box-shadow .1s;
}
.btn-press:active { transform: translateY(6px); box-shadow: 0 1px 0 #c98f00 }` },
    { id: 'btn-ripple', n: 'Ripple', e: 'Ripple', d: 'A ripple spreads from where you click.', k: 'button Material ripple',
      h: `<button class="btn-ripple">Click me</button>`,
      s: `.btn-ripple { ${BTN} position: relative; overflow: hidden; background: var(--btn); color: var(--btn-ink) }
.btn-ripple i {
  position: absolute; width: 20px; height: 20px; margin: -10px; border-radius: 50%;
  background: currentColor; opacity: .35; pointer-events: none;
  animation: btn-ripple .7s ease-out forwards;
}
@keyframes btn-ripple { to { transform: scale(22); opacity: 0 } }`,
      j(root) {
        root.querySelector('.btn-ripple').addEventListener('click', e => {
          const btn = e.currentTarget, box = btn.getBoundingClientRect();
          const dot = document.createElement('i');
          dot.style.left = (e.clientX - box.left) / box.width * 100 + '%';
          dot.style.top = (e.clientY - box.top) / box.height * 100 + '%';
          btn.append(dot);
          dot.addEventListener('animationend', () => dot.remove());
        });
      } },
    { id: 'btn-shine', n: 'Shine sweep', e: 'Shine sweep', d: 'A slanted glint sweeps across the button on hover.', k: 'button flash',
      h: `<button class="btn-shine">Join us</button>`,
      s: `.btn-shine { ${BTN} position: relative; overflow: hidden; background: var(--link); color: #fff }
.btn-shine::after {
  content: ""; position: absolute; inset: 0; transform: translateX(-120%) skewX(-20deg);
  background: linear-gradient(90deg, transparent, #ffffff80, transparent);
}
.btn-shine:hover::after, .btn-shine:focus-visible::after { transform: translateX(120%) skewX(-20deg); transition: transform .7s }` },
    { id: 'magnetic', n: 'Magnetic button', e: 'Magnetic button', d: 'The button is pulled slightly towards a nearby mouse.', k: 'button snap mouse',
      h: `<div class="magnetic"><button>Come closer</button></div>`,
      s: `.magnetic { width: fit-content; padding: 40px 60px }
.magnetic button { ${BTN} background: var(--btn); color: var(--btn-ink); transition: transform .35s cubic-bezier(.2,.7,.2,1) }`,
      j(root) {
        const zone = root.querySelector('.magnetic'), btn = zone.firstElementChild;
        zone.addEventListener('pointermove', e => {
          const b = zone.getBoundingClientRect();
          const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
          btn.style.transform = `translate(${x * 46}px, ${y * 34}px)`;
        });
        zone.addEventListener('pointerleave', () => { btn.style.transform = ''; });
      } },
    { id: 'tilt', n: '3D tilt card', e: '3D tilt card', d: 'The card tilts with the mouse, as if held in your hand.', k: 'card 3D parallax',
      h: `<div class="tilt"><img src="photo-1.svg" alt="Mountain view"></div>`,
      s: `.tilt { width: 220px; border-radius: 22px; overflow: hidden; box-shadow: 0 20px 40px -18px #00000066; transition: transform .25s ease-out }
.tilt img { display: block; width: 100%; aspect-ratio: 8/5; object-fit: cover }`,
      j(root) {
        const card = root.querySelector('.tilt');
        card.addEventListener('pointermove', e => {
          const b = card.getBoundingClientRect();
          const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
          card.style.transform = `perspective(700px) rotateX(${-y * 22}deg) rotateY(${x * 22}deg) scale(1.04)`;
        });
        card.addEventListener('pointerleave', () => { card.style.transform = ''; });
      } },
    { id: 'spotlight', n: 'Spotlight card', e: 'Spotlight card', d: 'A circle of light follows the mouse. Especially clear on dark cards.', k: 'card light mouse',
      h: `<div class="spotlight"><b>Move the mouse</b><span>The light follows you</span></div>`,
      s: `.spotlight {
  --x: 70%; --y: 20%;
  display: grid; gap: 4px; width: 240px; padding: 40px 28px; border-radius: 22px; color: #f5f5f7;
  background: radial-gradient(circle 130px at var(--x) var(--y), #ffffff38, transparent), #1d1d1f;
  box-shadow: inset 0 0 0 1px #ffffff1f;
}
.spotlight span { color: #c7c7cc; font-size: 14px }`,
      j(root) {
        const card = root.querySelector('.spotlight');
        card.addEventListener('pointermove', e => {
          const b = card.getBoundingClientRect();
          card.style.setProperty('--x', (e.clientX - b.left) / b.width * 100 + '%');
          card.style.setProperty('--y', (e.clientY - b.top) / b.height * 100 + '%');
        });
      } },
    { id: 'border-spin', n: 'Rotating gradient border', e: 'Rotating gradient border', d: 'A light circles the border to mark a recommended plan.', k: 'border gradient glow', loop: 1,
      h: `<div class="border-spin">Recommended</div>`,
      s: `@property --turn { syntax: "<angle>"; inherits: false; initial-value: 0deg }
.border-spin {
  width: fit-content;
  padding: 26px 40px; border: 3px solid transparent; border-radius: 22px; font-weight: 700;
  background:
    linear-gradient(var(--card), var(--card)) padding-box,
    conic-gradient(from var(--turn), var(--line) 60%, var(--link) 85%, var(--line)) border-box;
  animation: border-spin 3s linear infinite;
}
@keyframes border-spin { to { --turn: 360deg } }` },
    { id: 'like-pop', n: 'Like burst', e: 'Like burst', d: 'The heart springs up when pressed and small dots burst out.', k: 'heart favourite thumbs-up',
      h: `<button class="like-pop" aria-pressed="false" aria-label="Like">
  <svg viewBox="0 0 24 24"><path d="M12 20.5S3.5 15.6 3.5 9.3A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.3c0 6.3-8.5 11.2-8.5 11.2z"/></svg>
</button>`,
      s: `.like-pop { position: relative; padding: 14px; border: 0; background: none; cursor: pointer }
.like-pop svg { display: block; width: 58px; fill: none; stroke: var(--ink); stroke-width: 1.8; stroke-linejoin: round }
.like-pop::after {
  content: ""; position: absolute; left: 50%; top: 50%; width: 7px; height: 7px; margin: -3.5px; border-radius: 50%; opacity: 0;
  box-shadow: 0 -46px #ff453a, 40px -23px #ff9f0a, 40px 23px #ff453a, 0 46px #ff9f0a, -40px 23px #ff453a, -40px -23px #ff9f0a;
}
.like-pop[aria-pressed=true] svg { fill: #ff453a; stroke: #ff453a; animation: like-pop .5s cubic-bezier(.2,1.6,.4,1) }
.like-pop[aria-pressed=true]::after { animation: like-dots .6s ease-out }
@keyframes like-pop { from { transform: scale(.4) } }
@keyframes like-dots { from { transform: scale(.3); opacity: 1 } to { transform: scale(1.25); opacity: 0 } }`,
      j(root) {
        const btn = root.querySelector('.like-pop');
        btn.addEventListener('click', () => btn.setAttribute('aria-pressed', btn.getAttribute('aria-pressed') !== 'true'));
      } },
    { id: 'burger', n: 'Hamburger to X', e: 'Hamburger to X', d: 'Three lines turn into a cross. A must for phone menus.', k: 'hamburger menu close',
      h: `<button class="burger" aria-expanded="false" aria-label="Menu"><i></i><i></i><i></i></button>`,
      s: `.burger { display: grid; gap: 8px; padding: 18px; border: 0; border-radius: 18px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033; cursor: pointer }
.burger i { width: 38px; height: 4px; border-radius: 2px; background: var(--ink); transition: transform .3s cubic-bezier(.2,.7,.2,1), opacity .2s }
.burger[aria-expanded=true] i:nth-child(1) { transform: translateY(12px) rotate(45deg) }
.burger[aria-expanded=true] i:nth-child(2) { opacity: 0 }
.burger[aria-expanded=true] i:nth-child(3) { transform: translateY(-12px) rotate(-45deg) }`,
      j(root) {
        const btn = root.querySelector('.burger');
        btn.addEventListener('click', () => btn.setAttribute('aria-expanded', btn.getAttribute('aria-expanded') !== 'true'));
      } },
    { id: 'switch', n: 'Toggle switch', e: 'Toggle switch', d: 'The knob slides across and stretches a little while pressed.', k: 'switch settings dark',
      h: `<label class="switch"><input type="checkbox" checked><span></span>Get notifications</label>`,
      s: `.switch { width: fit-content; display: flex; align-items: center; gap: 14px; font-size: 18px; font-weight: 600; cursor: pointer }
.switch input { position: absolute; opacity: 0 }
.switch span { width: 64px; height: 38px; padding: 4px; border-radius: 19px; background: var(--ink-3); transition: background-color .25s }
.switch span::after {
  content: ""; display: block; width: 30px; height: 30px; border-radius: 15px; background: #fff;
  box-shadow: 0 2px 5px #0000004d; transition: transform .3s cubic-bezier(.2,.7,.2,1), width .2s;
}
.switch input:checked + span { background: #34a853 }
.switch input:checked + span::after { transform: translateX(26px) }
.switch:active span::after { width: 36px }
.switch input:focus-visible + span { outline: 3px solid var(--link); outline-offset: 2px }` },
    { id: 'flip-card', n: 'Flip card', e: 'Flip card', d: 'Flips to the back on hover or tap. Good for flash cards and introductions.', k: 'card flip 3D',
      h: `<button class="flip-card"><span><b>Front</b><b>Text on the back</b></span></button>`,
      s: `.flip-card { width: 210px; height: 130px; padding: 0; border: 0; background: none; font: inherit; perspective: 800px; cursor: pointer }
.flip-card span { display: grid; height: 100%; transform-style: preserve-3d; transition: transform .7s cubic-bezier(.2,.7,.2,1) }
.flip-card b {
  grid-area: 1/1; display: grid; place-items: center; border-radius: 22px;
  background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033; color: var(--ink); backface-visibility: hidden;
}
.flip-card b + b { transform: rotateY(180deg); background: var(--btn); color: var(--btn-ink) }
.flip-card:hover span, .flip-card:focus-visible span { transform: rotateY(180deg) }` },
    { id: 'dim-others', n: 'Dim siblings', e: 'Dim siblings', d: 'Hover one and the others fade, so the focus is clear.', k: 'list has focus',
      h: `<ul class="dim-others"><li>Espresso</li><li>Latte</li><li>Pour-over</li></ul>`,
      s: `.dim-others { width: fit-content; margin: 0; padding: 0; list-style: none; font-size: 26px; font-weight: 700; text-align: center }
.dim-others li { padding: 4px 30px; transition: opacity .25s, transform .25s }
.dim-others:has(li:hover) li:not(:hover) { opacity: .28 }
.dim-others li:hover { transform: scale(1.06) }` },
    { id: 'tooltip', n: 'Tooltip', e: 'Tooltip', d: 'A short explanation pops up on hover, and by keyboard too.', k: 'caption bubble hint',
      h: `<button class="tooltip" data-tip="It goes to your inbox">Send it to me</button>`,
      s: `.tooltip { ${BTN} position: relative; background: var(--btn); color: var(--btn-ink) }
.tooltip::after {
  content: attr(data-tip); position: absolute; left: 50%; bottom: calc(100% + 10px);
  padding: 7px 13px; border-radius: 12px; background: var(--card); color: var(--ink); font-size: 14px; white-space: nowrap;
  box-shadow: 0 8px 24px -8px #00000059;
  opacity: 0; transform: translate(-50%, 6px) scale(.94); transition: opacity .18s, transform .25s cubic-bezier(.2,1.5,.4,1);
}
.tooltip:hover::after, .tooltip:focus-visible::after { opacity: 1; transform: translate(-50%, 0) }` },
    { id: 'copy-done', n: 'Copy feedback', e: 'Copy feedback', d: 'The text changes to “Copied” after a press, then changes back.', k: 'copy success feedback',
      h: `<button class="copy-done"><span>Copy link</span><span>✓ Copied</span></button>`,
      s: `.copy-done { ${BTN} display: grid; overflow: hidden; background: var(--btn); color: var(--btn-ink) }
.copy-done span { grid-area: 1/1; transition: transform .3s cubic-bezier(.2,.7,.2,1), opacity .2s }
.copy-done span + span, .copy-done.ok span { transform: translateY(-130%); opacity: 0 }
.copy-done span + span { transform: translateY(130%) }
.copy-done.ok span + span { transform: none; opacity: 1 }`,
      j(root) {
        const btn = root.querySelector('.copy-done');
        btn.addEventListener('click', () => {
          btn.classList.add('ok');
          setTimeout(() => btn.classList.remove('ok'), 1500);
        });
      } }
  ]);

  const SD = 'Works in Chrome and Edge 115, Safari 26 and Firefox 159 (October 2026) or later. Older browsers simply show the content, so nothing is lost.';
  add('scroll', [
    { id: 'sc-reveal', n: 'Reveal on scroll', e: 'Reveal on scroll', d: 'Floats up as it scrolls into view, with no JavaScript.', k: 'appear entrance view',
      h: `<div class="sc-reveal">Part one</div>
<div class="sc-reveal">Part two</div>
<div class="sc-reveal">Part three</div>`,
      s: `.sc-reveal {
  display: grid; place-items: center; min-height: 110px; margin: 14px 24px; border-radius: 22px;
  background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033; font-weight: 700;
  animation: sc-reveal linear both; animation-timeline: view(); animation-range: entry 0% entry 90%;
}
@keyframes sc-reveal { from { opacity: 0; transform: translateY(50px) scale(.94) } }`, b: SD },
    { id: 'sc-progress', n: 'Scroll progress bar', e: 'Scroll progress bar', d: 'The line at the top grows as you scroll. Good for long articles.', k: 'progress article',
      h: `<div class="sc-progress"></div>
<article style="padding:24px">Your long article goes here. The line at the top follows how far you have read.</article>`,
      s: `.sc-progress {
  position: sticky; top: 0; z-index: 9; height: 6px; background: var(--link); transform-origin: 0 50%;
  animation: sc-progress linear both; animation-timeline: scroll();
}
@keyframes sc-progress { from { transform: scaleX(0) } }`, b: SD, bare: 1 },
    { id: 'sc-parallax', n: 'Parallax', e: 'Parallax', d: 'The background moves slower than the text, giving a sense of depth.', k: 'depth background photo',
      h: `<section class="sc-parallax"><img src="photo-1.svg" alt=""><h2>Into the hills</h2></section>`,
      s: `.sc-parallax { position: relative; display: grid; place-items: center; height: 85vh; overflow: hidden; view-timeline: --sec }
.sc-parallax img {
  position: absolute; inset: -30% 0; width: 100%; height: 160%; object-fit: cover;
  animation: sc-parallax linear both; animation-timeline: --sec;
}
.sc-parallax h2 { position: relative; margin: 0; color: #fff; font-size: 40px; text-shadow: 0 2px 18px #00000080 }
@keyframes sc-parallax { from { transform: translateY(-17%) } to { transform: translateY(17%) } }`, b: SD },
    { id: 'sc-stack', n: 'Sticky stacking cards', e: 'Sticky stacking cards', d: 'Cards stick to the top and stack up one by one. Good for explaining steps.', k: 'stack steps sticky',
      h: `<div class="sc-stack">
  <section style="background:#bfe3ff">1. Think it through</section>
  <section style="background:#ffe08a">2. Build it</section>
  <section style="background:#ffc2b4">3. Let people use it</section>
</div>`,
      s: `.sc-stack { padding: 0 24px }
.sc-stack section {
  position: sticky; top: 16px; display: grid; place-items: center; height: 64vh; margin-bottom: 24vh;
  border-radius: 22px; color: #1d1d1f; font-size: 24px; font-weight: 700; box-shadow: 0 -8px 24px -12px #00000040;
}
.sc-stack section:nth-child(2) { top: 30px }
.sc-stack section:nth-child(3) { top: 44px }` },
    { id: 'sc-side', n: 'Horizontal scroll section', e: 'Horizontal scroll section', d: 'Scrolling down moves the view sideways, like a roll of film.', k: 'horizontal sideways portfolio',
      h: `<section class="sc-side"><div>
  <img src="photo-1.svg" alt=""><img src="photo-2.svg" alt=""><img src="photo-3.svg" alt=""><img src="photo-4.svg" alt="">
</div></section>`,
      s: `.sc-side { height: 300vh; overflow-x: clip; view-timeline: --side }
.sc-side div {
  position: sticky; top: 0; display: flex; gap: 16px; width: max-content; height: 100vh; padding: 20px 24px;
  animation: sc-side linear both; animation-timeline: --side; animation-range: contain;
}
.sc-side img { height: 100%; aspect-ratio: 8/5; object-fit: cover; border-radius: 22px }
@keyframes sc-side { to { transform: translateX(-62%) } }`, b: SD },
    { id: 'sc-words', n: 'Scroll text fill', e: 'Scroll text fill', d: 'Words light up as you scroll, which invites slow reading.', k: 'word-by-word light-up reading',
      h: `<p class="sc-words">Good motion never steals the show. It simply lets people know where to look next.</p>`,
      s: `.sc-words { margin: 0; padding: 24px 28px; color: var(--ink); font-size: 28px; font-weight: 700; line-height: 1.5 }
/* Without support, or when motion is reduced, it is plain dark text */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .sc-words {
      color: transparent;
      background: linear-gradient(var(--ink) 0 0) 0 0 / 100% 0% no-repeat content-box, var(--line);
      -webkit-background-clip: text; background-clip: text;
      animation: sc-words linear both; animation-timeline: view(); animation-range: entry 60% cover 65%;
    }
  }
}
@keyframes sc-words { from { background-size: 100% 0%, auto } to { background-size: 100% 100%, auto } }`, b: SD },
    { id: 'sc-grow', n: 'Scale to full bleed', e: 'Scale to full bleed', d: 'A small photo grows as you scroll until it fills the full width.', k: 'photo full-width enlarge',
      h: `<div class="sc-grow"><img src="photo-2.svg" alt="Night view"></div>`,
      s: `.sc-grow { view-timeline: --grow }
.sc-grow img {
  display: block; width: 100%; height: 90vh; object-fit: cover;
  animation: sc-grow linear both; animation-timeline: --grow; animation-range: entry 10% cover 50%;
}
@keyframes sc-grow { from { clip-path: inset(18% 26% round 28px) } to { clip-path: inset(0 round 0) } }`, b: SD },
    { id: 'sc-shrink', n: 'Shrinking header', e: 'Shrinking header', d: 'The title starts large and shrinks to a slim bar as you scroll.', k: 'navbar sticky header',
      h: `<header class="sc-shrink">Island Diary</header>
<article style="padding:20px 24px">Scroll down. The title shrinks and stays at the top.</article>`,
      s: `.sc-shrink {
  position: sticky; top: 0; z-index: 2; padding: 34px 24px; background: var(--card); font-size: 34px; font-weight: 700; line-height: 1.2;
  animation: sc-shrink linear both; animation-timeline: scroll(); animation-range: 0 140px;
}
@keyframes sc-shrink { to { padding-block: 10px; font-size: 18px; box-shadow: 0 8px 20px -14px #00000080 } }`, b: SD, bare: 1 },
    { id: 'sc-snap', n: 'Scroll snap', e: 'Scroll snap', d: 'Scrolling stops at each full page, like a slide show.', k: 'snap full-page presentation',
      h: `<div class="sc-snap">
  <section style="background:#bfe3ff">Page one</section>
  <section style="background:#ffe08a">Page two</section>
  <section style="background:#ffc2b4">Page three</section>
</div>`,
      s: `.sc-snap { height: 100vh; overflow-y: auto; scroll-snap-type: y mandatory }
.sc-snap section {
  display: grid; place-items: center; height: 100%; scroll-snap-align: start;
  color: #1d1d1f; font-size: 28px; font-weight: 700;
}`, bare: 1, own: 1 }
  ].map(x => ({ w: 'scroll', ...x })));

  add('load', [
    { id: 'ld-ring', n: 'Spinner', e: 'Spinner', d: 'The most common waiting sign. Only needed after 1 second or more.', k: 'loading waiting', loop: 1, h: `<div class="ld-ring" role="status" aria-label="Loading"></div>`,
      s: `.ld-ring {
  width: 54px; height: 54px; border: 5px solid var(--line); border-top-color: var(--ink); border-radius: 50%;
  animation: ld-ring .8s linear infinite;
}
@keyframes ld-ring { to { transform: rotate(1turn) } }` },
    { id: 'ld-dots', n: 'Bouncing dots', e: 'Bouncing dots', d: 'Three dots bounce in turn, as if someone is typing.', k: 'typing chat', loop: 1, h: `<div class="ld-dots" role="status" aria-label="Typing"><i></i><i></i><i></i></div>`,
      s: `.ld-dots { width: fit-content; display: flex; gap: 8px; padding: 20px 22px; border-radius: 26px 26px 26px 8px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033 }
.ld-dots i { width: 13px; height: 13px; border-radius: 50%; background: var(--ink-2); animation: ld-dots 1.2s ease-in-out infinite }
.ld-dots i:nth-child(2) { animation-delay: .15s }
.ld-dots i:nth-child(3) { animation-delay: .3s }
@keyframes ld-dots { 0%, 60%, 100% { transform: none; opacity: .5 } 30% { transform: translateY(-9px); opacity: 1 } }` },
    { id: 'ld-bars', n: 'Equalizer bars', e: 'Equalizer bars', d: 'Bars that rise and fall. Good for music and recording.', k: 'music recording sound', loop: 1, h: `<div class="ld-bars" role="status" aria-label="Playing"><i></i><i></i><i></i><i></i><i></i></div>`,
      s: `.ld-bars { width: fit-content; display: flex; align-items: center; gap: 6px; height: 60px }
.ld-bars i { width: 9px; height: 100%; border-radius: 5px; background: var(--ink); animation: ld-bars .9s ease-in-out infinite alternate }
.ld-bars i:nth-child(2) { animation-delay: -.7s }
.ld-bars i:nth-child(3) { animation-delay: -.35s }
.ld-bars i:nth-child(4) { animation-delay: -.55s }
.ld-bars i:nth-child(5) { animation-delay: -.2s }
@keyframes ld-bars { from { transform: scaleY(.2) } }` },
    { id: 'ld-skeleton', n: 'Skeleton screen', e: 'Skeleton screen', d: 'Shows grey shapes first, then swaps in the content when it arrives.', k: 'loading placeholder grey', loop: 1,
      h: `<div class="ld-skeleton" aria-hidden="true"><i></i><i></i><i></i></div>`,
      s: `.ld-skeleton { display: grid; grid-template-columns: 64px 1fr; gap: 10px 14px; width: 270px; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033 }
.ld-skeleton i {
  height: 22px; border-radius: 8px;
  background: linear-gradient(100deg, var(--fill) 40%, var(--fill-2) 50%, var(--fill) 60%) 100% 0 / 300% 100%;
  animation: ld-skeleton 1.6s linear infinite;
}
.ld-skeleton i:first-child { grid-row: span 2; height: 64px; border-radius: 18px }
.ld-skeleton i:last-child { width: 60% }
@keyframes ld-skeleton { to { background-position: -50% 0 } }` },
    { id: 'ld-line', n: 'Indeterminate bar', e: 'Indeterminate bar', d: 'A line that runs back and forth when you don’t know how long it will take.', k: 'progress header', loop: 1, h: `<div class="ld-line" role="progressbar" aria-label="Loading"></div>`,
      s: `.ld-line { position: relative; width: 240px; height: 6px; border-radius: 3px; overflow: hidden; background: var(--line) }
.ld-line::after { content: ""; position: absolute; inset: 0; width: 40%; border-radius: 3px; background: var(--link); animation: ld-line 1.4s ease-in-out infinite }
@keyframes ld-line { from { transform: translateX(-110%) } to { transform: translateX(260%) } }` },
    { id: 'ld-percent', n: 'Progress ring', e: 'Progress ring', d: 'Use it when progress is known. The number and ring move together.', k: 'progress ring upload', once: 1, h: `<div class="ld-percent"><b>72%</b></div>`,
      s: `@property --p { syntax: "<percentage>"; inherits: true; initial-value: 72% }
.ld-percent {
  --p: 72%; display: grid; place-items: center; width: 116px; aspect-ratio: 1; border-radius: 50%; font-size: 24px;
  background: radial-gradient(closest-side, var(--card) 82%, transparent 83%), conic-gradient(var(--link) var(--p), var(--line) 0);
  animation: ld-percent 1.4s cubic-bezier(.2,.7,.2,1);
}
@keyframes ld-percent { from { --p: 0% } }` },
    { id: 'ld-morph', n: 'Morphing shape', e: 'Morphing shape', d: 'Shifts between circle and square. More fun than a spinner.', k: 'loading shape', loop: 1, h: `<div class="ld-morph" role="status" aria-label="Loading"></div>`,
      s: `.ld-morph { width: 58px; height: 58px; background: var(--link); border-radius: 14px; animation: ld-morph 2s ease-in-out infinite }
@keyframes ld-morph { 50% { border-radius: 50%; transform: rotate(180deg) scale(.7) } 100% { transform: rotate(360deg) } }` },
    { id: 'ld-orbit', n: 'Orbit loader', e: 'Orbit loader', d: 'Two small balls circle the centre.', k: 'loading planet', loop: 1, h: `<div class="ld-orbit" role="status" aria-label="Loading"></div>`,
      s: `.ld-orbit { position: relative; width: 22px; height: 22px; margin: 34px; border-radius: 50%; background: var(--ink) }
.ld-orbit::before, .ld-orbit::after {
  content: ""; position: absolute; inset: 4px; border-radius: 50%; background: var(--link);
  animation: ld-orbit 1.4s linear infinite;
}
.ld-orbit::after { background: var(--warn); animation: ld-orbit 2.2s linear infinite reverse }
@keyframes ld-orbit { from { transform: rotate(0) translateX(38px) } to { transform: rotate(1turn) translateX(38px) } }` },
    { id: 'st-check', n: 'Success check', e: 'Success check', d: 'A circle is drawn, then a tick. For a payment or form that went through.', k: 'success done tick', once: 1,
      h: `<svg class="st-check" viewBox="0 0 60 60" role="img" aria-label="Done"><circle cx="30" cy="30" r="26" pathLength="1"/><path d="m18 31 8 8 16-18" pathLength="1"/></svg>`,
      s: `.st-check { width: 96px; fill: none; stroke: #34a853; stroke-width: 4.5; stroke-linecap: round; stroke-linejoin: round }
.st-check > * { stroke-dasharray: 1; animation: st-check .6s ease-out both }
.st-check path { animation-delay: .45s; animation-duration: .35s }
@keyframes st-check { from { stroke-dashoffset: 1.02 } to { stroke-dashoffset: 0 } }` },
    { id: 'st-error', n: 'Error shake field', e: 'Error shake field', d: 'The box shakes and turns red, with how to fix it below.', k: 'error form red', once: 1,
      h: `<label class="st-error">Email<input value="cindy@" aria-invalid="true"><small>Add the part after the @</small></label>`,
      s: `.st-error { display: grid; gap: 6px; width: 240px; font-size: 14px; font-weight: 600; animation: st-error .4s ease-in-out .3s }
.st-error input { padding: 12px 14px; border: 2px solid var(--red); border-radius: 12px; background: var(--card); color: var(--ink); font: inherit; font-size: 16px }
.st-error small { color: var(--red); font-size: 14px }
@keyframes st-error { 20%, 60% { transform: translateX(-8px) } 40%, 80% { transform: translateX(8px) } }` },
    { id: 'st-toast', n: 'Toast', e: 'Toast', d: 'A short message pops up in the corner and leaves after a few seconds.', k: 'notification saved undo', once: 1,
      h: `<div class="st-toast" role="status">Saved <button>Undo</button></div>`,
      s: `.st-toast {
  width: fit-content;
  display: flex; align-items: center; gap: 16px; padding: 12px 14px 12px 20px; border-radius: 999px;
  background: var(--btn); color: var(--btn-ink); font-size: 15px; font-weight: 600; box-shadow: 0 18px 40px -16px #00000080;
  animation: st-toast .5s cubic-bezier(.2,1.3,.4,1) both;
}
.st-toast button { padding: 6px 12px; border: 0; border-radius: 999px; background: #80808059; color: inherit; font: inherit; font-size: 14px; cursor: pointer }
@keyframes st-toast { from { opacity: 0; transform: translateY(60px) scale(.9) } }` },
    { id: 'st-submit', n: 'Submit button states', e: 'Submit button states', d: 'The button shrinks to a spinning circle, then becomes a tick.', k: 'button send loading success',
      h: `<button class="st-submit"><span>Send my booking</span></button>`,
      s: `.st-submit {
  display: grid; place-items: center; width: 180px; height: 54px; padding: 0; border: 0; border-radius: 27px;
  background: var(--btn); color: var(--btn-ink); font: inherit; font-weight: 600; cursor: pointer;
  transition: width .35s cubic-bezier(.2,.7,.2,1), background-color .3s;
}
.st-submit > * { grid-area: 1/1 }
.st-submit.busy, .st-submit.done { width: 54px }
.st-submit.busy span, .st-submit.done span { opacity: 0 }
.st-submit.busy::after {
  content: ""; grid-area: 1/1; width: 24px; height: 24px; border: 3px solid; border-top-color: transparent; border-radius: 50%;
  animation: st-spin .8s linear infinite;
}
.st-submit.done { background: #2c8f47; color: #fff }
.st-submit.done::after { content: "✓"; grid-area: 1/1; font-size: 24px }
@keyframes st-spin { to { transform: rotate(1turn) } }`,
      j(root) {
        const btn = root.querySelector('.st-submit');
        btn.addEventListener('click', () => {
          if (btn.className !== 'st-submit') return;
          btn.classList.add('busy');
          setTimeout(() => btn.classList.replace('busy', 'done'), 1400);
          setTimeout(() => btn.classList.remove('done'), 3200);
        });
      } }
  ]);
}
