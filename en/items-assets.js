/* Assets: backgrounds, shapes, line icons, palettes, easing curves */
window.LIB = window.LIB || [];
{
  const add = (c, list) => list.forEach(x => LIB.push(Object.assign({ c }, x)));

  const bg = (id, n, e, d, k, css, more = {}) => ({
    id, n, e, d, k, full: 1, ...more,
    h: more.h || `<div class="${id}"></div>`,
    s: `${more.pre || ''}.${id} {\n  width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3;\n${css}`
  });
  add('bg', [
    bg('bg-mesh', 'Mesh gradient', 'Mesh gradient', 'A few blobs of colour blurred together. Soft, with depth.', 'gradient dreamy soft',
      `  background:
    radial-gradient(at 18% 22%, #ffd9a8, transparent 55%),
    radial-gradient(at 82% 12%, #ffb3a7, transparent 50%),
    radial-gradient(at 70% 88%, #8fd3e8, transparent 55%),
    radial-gradient(at 12% 90%, #cfe8b9, transparent 50%), #fff4e6;
}`),
    bg('bg-aurora', 'Aurora', 'Aurora', 'Bands of light drift slowly. Good for a dark home page.', 'aurora dark glow',
      `  position: relative; overflow: hidden; background: #06121f;
}
.bg-aurora::before, .bg-aurora::after {
  content: ""; position: absolute; inset: -20% -30%; filter: blur(28px);
  background:
    radial-gradient(38% 26% at 30% 42%, #1fd1a5, transparent),
    radial-gradient(34% 22% at 66% 34%, #2a8bf2, transparent);
  animation: bg-aurora 12s ease-in-out infinite alternate;
}
.bg-aurora::after {
  background: radial-gradient(44% 18% at 52% 62%, #6fe3c1, transparent);
  opacity: .7; animation-duration: 17s; animation-direction: alternate-reverse;
}
@keyframes bg-aurora { from { transform: translateX(-9%) rotate(-9deg) } to { transform: translateX(9%) rotate(7deg) scale(1.1) } }`, { loop: 1 }),
    bg('bg-flow', 'Flowing gradient', 'Flowing gradient', 'A gradient that slowly moves. Works on buttons and banners.', 'gradient animated',
      `  background: linear-gradient(120deg, #ffb38a, #ff8fa3, #7cc6e8, #9ad9b5, #ffb38a) 0 50% / 400% 100%;
  animation: bg-flow 16s linear infinite;
}
@keyframes bg-flow { to { background-position: 133.33% 50% } }`, { loop: 1 }),
    bg('bg-dots', 'Dot grid', 'Dot grid', 'Small dots all over. Clean, with a designed feel.', 'dots notebook grid',
      `  background: radial-gradient(circle, var(--ink-3) 1.4px, transparent 1.6px) 0 0 / 20px 20px var(--card);
}`),
    bg('bg-grid', 'Line grid', 'Line grid', 'Thin square lines that fade out at the edges.', 'grid engineering tech',
      `  background:
    linear-gradient(var(--line) 1px, transparent 1px) 0 0 / 28px 28px,
    linear-gradient(90deg, var(--line) 1px, transparent 1px) 0 0 / 28px 28px;
  -webkit-mask: radial-gradient(closest-side, #000 40%, transparent); mask: radial-gradient(closest-side, #000 40%, transparent);
}`),
    bg('bg-scope', 'Oscilloscope', 'Oscilloscope', 'The grid of a lab instrument with a wave running across it.', 'electronics waveform instrument tech',
      `  position: relative; overflow: hidden;
  background:
    linear-gradient(#5b6b5f 1px, transparent 1px) 0 50% / 100% 40px,
    linear-gradient(90deg, #5b6b5f 1px, transparent 1px) 50% 0 / 40px 100%, #0d1a12;
}
.bg-scope svg { position: absolute; top: 50%; left: 0; width: 200%; height: 110px; margin-top: -55px; animation: bg-scope 5s linear infinite }
.bg-scope path { fill: none; stroke: #7dffa1; stroke-width: 3; vector-effect: non-scaling-stroke; filter: drop-shadow(0 0 6px #7dffa1) }
@keyframes bg-scope { to { transform: translateX(-50%) } }`,
      { loop: 1, h: `<div class="bg-scope"><svg viewBox="0 0 800 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50c25-60 75-60 100 0s75 60 100 0 75-60 100 0 75 60 100 0 75-60 100 0 75 60 100 0 75-60 100 0 75 60 100 0"/></svg></div>` }),
    bg('bg-stripes', 'Diagonal stripes', 'Diagonal stripes', 'Thick slanted lines. Lively and bold.', 'stripes playful sale',
      `  background: repeating-linear-gradient(-45deg, #ffd84d 0 22px, #ffcb1f 22px 44px);
}`),
    bg('bg-moving', 'Barber stripes', 'Barber stripes', 'Stripes keep moving forward to show work in progress.', 'progress stripes animated',
      `  background: linear-gradient(-45deg, #2a8bf2 25%, #4aa3ff 0 50%, #2a8bf2 0 75%, #4aa3ff 0) 0 0 / 56px 56px;
  animation: bg-moving 1.6s linear infinite;
}
@keyframes bg-moving { to { background-position: 56px 0 } }`, { loop: 1 }),
    bg('bg-checker', 'Checkerboard', 'Checkerboard', 'Feels like a retro diner. Can also stand for transparent areas.', 'retro checked transparent',
      `  background: repeating-conic-gradient(#e8553d 0 25%, #fff4e2 0 50%) 0 0 / 56px 56px;
}`),
    bg('bg-rays', 'Sun rays', 'Sun rays', 'Rays from the centre, slowly turning.', 'sun retro celebrate',
      `  position: relative; overflow: hidden; background: #ffcf56;
}
.bg-rays::before {
  content: ""; position: absolute; left: 50%; top: 50%; width: 200vmax; height: 200vmax; margin: -100vmax;
  background: repeating-conic-gradient(#ff9d47 0 10deg, transparent 0 20deg); animation: bg-rays 40s linear infinite;
}
@keyframes bg-rays { to { transform: rotate(1turn) } }`, { loop: 1 }),
    bg('bg-scallop', 'Scallops', 'Scallops', 'Rows of half circles, like fish scales or waves.', 'japanese waves seigaiha',
      `  background:
    radial-gradient(circle at 50% 100%, #2f7f93 24%, #d8eef0 25% 40%, #2f7f93 41% 56%, #d8eef0 57% 69%, transparent 70%) 0 0 / 56px 28px,
    radial-gradient(circle at 50% 100%, #2f7f93 24%, #d8eef0 25% 40%, #2f7f93 41% 56%, #d8eef0 57% 69%, transparent 70%) 28px 14px / 56px 28px, #d8eef0;
}`),
    bg('bg-paper', 'Paper texture', 'Paper texture', 'Off-white paper with a little fibre. Warm, never flat white.', 'paper texture grain handmade',
      `  background:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.04 .5' numOctaves='4'/%3E%3CfeColorMatrix values='0 0 0 0 .42 0 0 0 0 .34 0 0 0 0 .22 .5 0 0 0 -.14'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23p)'/%3E%3C/svg%3E"), #f6efe1;
}`),
    bg('bg-waves', 'Layered waves', 'Layered waves', 'Layers of waves drift sideways at the bottom of a section.', 'waves sea footer',
      `  position: relative; overflow: hidden; background: linear-gradient(#cdeaf3, #f3fbfc);
}
.bg-waves i {
  position: absolute; left: 0; bottom: 0; width: 200%; height: 50%; background: #2b93b8;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 100' preserveAspectRatio='none'%3E%3Cpath d='M0 30c60-40 140-40 200 0s140 40 200 0v70H0z'/%3E%3C/svg%3E") 0 0 / 25% 100%;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 100' preserveAspectRatio='none'%3E%3Cpath d='M0 30c60-40 140-40 200 0s140 40 200 0v70H0z'/%3E%3C/svg%3E") 0 0 / 25% 100%;
  animation: bg-waves 9s linear infinite;
}
.bg-waves i:nth-child(1) { height: 66%; opacity: .3; animation-duration: 15s; animation-direction: reverse }
.bg-waves i:nth-child(2) { height: 54%; opacity: .5; animation-duration: 12s }
.bg-waves i:nth-child(3) { height: 38% }
@keyframes bg-waves { to { transform: translateX(-25%) } }`, { loop: 1, h: `<div class="bg-waves"><i></i><i></i><i></i></div>` }),
    bg('bg-stars', 'Starfield', 'Starfield', 'Stars drawn on a canvas, slowly flying towards you.', 'space night canvas particles',
      `  display: block; background: #0a0f1f;
}`, { loop: 1, h: `<canvas class="bg-stars"></canvas>`,
        j(root) {
          const cv = root.querySelector('.bg-stars'), cx = cv.getContext('2d');
          const W = cv.width = 800, H = cv.height = 480;
          const stars = Array.from({ length: 170 }, () => ({ x: Math.random() - .5, y: Math.random() - .5, z: Math.random() * .95 + .05 }));
          const draw = () => {
            cx.clearRect(0, 0, W, H);
            cx.fillStyle = '#fff';
            for (const s of stars) {
              if ((s.z -= .002) < .05) s.z = 1;
              cx.globalAlpha = 1 - s.z;
              cx.beginPath();
              cx.arc(W / 2 + s.x / s.z * W * .5, H / 2 + s.y / s.z * H * .5, (1 - s.z) * 3.4, 0, 7);
              cx.fill();
            }
            if (cv.isConnected && !matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(draw);
          };
          draw();
        } }),
    bg('bg-net', 'Particle network', 'Particle network', 'Dots drift around and join up with lines when they get close.', 'tech network canvas particles AI',
      `  display: block; background: #f3f6f8;
}`, { loop: 1, h: `<canvas class="bg-net"></canvas>`,
        j(root) {
          const cv = root.querySelector('.bg-net'), cx = cv.getContext('2d');
          const W = cv.width = 800, H = cv.height = 480, v = () => (Math.random() - .5) * 1.1;
          const dots = Array.from({ length: 46 }, () => ({ x: Math.random() * W, y: Math.random() * H, a: v(), b: v() }));
          const draw = () => {
            cx.clearRect(0, 0, W, H);
            cx.fillStyle = cx.strokeStyle = '#1f5f8b';
            dots.forEach((p, i) => {
              p.x += p.a; p.y += p.b;
              if (p.x < 0 || p.x > W) p.a *= -1;
              if (p.y < 0 || p.y > H) p.b *= -1;
              cx.globalAlpha = .9;
              cx.beginPath(); cx.arc(p.x, p.y, 4, 0, 7); cx.fill();
              for (const q of dots.slice(i + 1)) {
                const d = Math.hypot(p.x - q.x, p.y - q.y);
                if (d > 130) continue;
                cx.globalAlpha = (1 - d / 130) * .6;
                cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(q.x, q.y); cx.stroke();
              }
            });
            if (cv.isConnected && !matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(draw);
          };
          draw();
        } })
  ]);

  const svg = (id, n, e, d, k, body, css, more = {}) => ({ id, n, e, d, k, h: `<svg class="${id}" ${body}</svg>`, s: css, ...more });
  add('shape', [
    svg('sh-wave', 'Wave divider', 'Wave divider', 'Joins two coloured sections with a wave.', 'divider section waves',
      `viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70c200-90 400-90 600 0s400 90 600 0v90H0z"/>`,
      `.sh-wave { display: block; width: 100%; height: 100px; fill: var(--link) }`, { full: 1, end: 1 }),
    { id: 'sh-slant', n: 'Slanted section', e: 'Slanted section', d: 'A section with slanted top and bottom edges, in one line of clip-path.', k: 'divider slanted section', full: 1,
      h: `<section class="sh-slant">The next section</section>`,
      s: `.sh-slant { display: grid; place-items: center; width: 100%; min-height: 150px; background: var(--ink); color: var(--card); font-weight: 700; clip-path: polygon(0 22%, 100% 0, 100% 78%, 0 100%) }` },
    { id: 'sh-scallop', n: 'Scalloped edge', e: 'Scalloped edge', d: 'A row of small curves, like lace or an awning.', k: 'lace cute dessert divider', full: 1,
      h: `<div class="sh-scallop"></div>`,
      s: `.sh-scallop { width: 100%; height: 120px; background: #ff8fa3; -webkit-mask: radial-gradient(circle at 50% 0, #000 70%, transparent 72%) 50% 100% / 36px 25px repeat-x, linear-gradient(#000 0 0) 0 0 / 100% calc(100% - 24px) no-repeat; mask: radial-gradient(circle at 50% 0, #000 70%, transparent 72%) 50% 100% / 36px 25px repeat-x, linear-gradient(#000 0 0) 0 0 / 100% calc(100% - 24px) no-repeat }` },
    svg('sh-blob', 'Blob', 'Blob', 'Sits behind photos or text to soften the page.', 'drop organic background',
      `viewBox="0 0 200 200" aria-hidden="true"><path d="M52 34C78 10 126 14 154 38s38 64 22 100-58 48-94 40S20 142 16 104 28 56 52 34z"/>`,
      `.sh-blob { width: 170px; fill: #ffc83d }`),
    svg('sh-arrow', 'Hand-drawn arrow', 'Hand-drawn arrow', 'Points at what matters, next to a handwritten-style note.', 'pointer doodle handwritten',
      `viewBox="0 0 180 120" role="img" aria-label="Arrow"><path d="M14 20c20 62 74 84 146 66M136 62l26 23-30 20"/>`,
      `.sh-arrow { width: 180px; fill: none; stroke: var(--ink); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round }`),
    svg('sh-circle', 'Scribble circle', 'Scribble circle', 'Circles the key point with a line that draws itself.', 'circle highlight doodle',
      `viewBox="0 0 260 120" role="img" aria-label="Free, circled"><text x="130" y="76" text-anchor="middle">Free</text><path pathLength="1" d="M196 20C120-4 20 16 16 62s110 54 172 40 68-62 24-80S90 8 48 30"/>`,
      `.sh-circle { width: 240px; overflow: visible }
.sh-circle text { fill: var(--ink); font-size: 46px; font-weight: 700 }
.sh-circle path { fill: none; stroke: #ff5a3c; stroke-width: 5; stroke-linecap: round; stroke-dasharray: 1; animation: sh-circle 1.1s ease-in-out both }
@keyframes sh-circle { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }`, { once: 1 }),
    { id: 'sh-badge', n: 'Starburst badge', e: 'Starburst badge', d: 'A slowly turning label for sales and anything new.', k: 'sale new-item label sticker', loop: 1,
      h: `<div class="sh-badge"><b>New</b></div>`,
      s: `.sh-badge { position: relative; display: grid; place-items: center; width: 130px; aspect-ratio: 1; color: #fff; font-size: 42px }
.sh-badge::before {
  content: ""; position: absolute; inset: 0; background: #ff5a3c; animation: sh-badge 16s linear infinite;
  clip-path: polygon(50% 0, 59% 15%, 75% 7%, 76% 24%, 93% 25%, 85% 41%, 100% 50%, 85% 59%, 93% 75%, 76% 76%, 75% 93%, 59% 85%, 50% 100%, 41% 85%, 25% 93%, 24% 76%, 7% 75%, 15% 59%, 0 50%, 15% 41%, 7% 25%, 24% 24%, 25% 7%, 41% 15%);
}
.sh-badge b { position: relative; z-index: 1 }
@keyframes sh-badge { to { transform: rotate(1turn) } }` },
    { id: 'sh-bubble', n: 'Speech bubble', e: 'Speech bubble', d: 'A box with one sharp corner, as if the frog is talking.', k: 'conversation frog caption',
      h: `<p class="sh-bubble">Ribbit! How was your day?</p>`,
      s: `.sh-bubble { width: fit-content; margin: 0; padding: 12px 20px; border: 2px solid var(--ink); border-radius: 20px 20px 20px 5px; background: var(--card); font-size: 18px; font-weight: 600 }` },
    { id: 'sh-ticket', n: 'Ticket notch', e: 'Ticket notch', d: 'A bite out of each side and a dashed line in the middle.', k: 'ticket coupon event',
      h: `<div class="sh-ticket"><b>Open day</b><span>Admit one</span></div>`,
      s: `.sh-ticket {
  width: fit-content;
  display: grid; grid-template-columns: 170px 90px; place-items: center; height: 110px; border-radius: 16px; background: #ffc83d; color: #2b1f00; font-size: 22px;
  -webkit-mask: radial-gradient(circle at 170px 0, transparent 13px, #000 14px) 0 0 / 100% 51% no-repeat, radial-gradient(circle at 170px 100%, transparent 13px, #000 14px) 0 100% / 100% 51% no-repeat;
  mask: radial-gradient(circle at 170px 0, transparent 13px, #000 14px) 0 0 / 100% 51% no-repeat, radial-gradient(circle at 170px 100%, transparent 13px, #000 14px) 0 100% / 100% 51% no-repeat;
}
.sh-ticket span { display: grid; place-items: center; align-self: center; width: 100%; height: 62%; border-left: 2px dashed #2b1f0080; font-size: 15px }` },
    { id: 'sh-tape', n: 'Washi tape', e: 'Washi tape', d: 'Tape for the top of a photo or note, like a scrapbook.', k: 'scrapbook sticky-note tape',
      h: `<div class="sh-tape">Buy milk</div>`,
      s: `.sh-tape { width: fit-content; position: relative; padding: 38px 32px 28px; background: #fff3b0; color: #3d3410; font-weight: 600; transform: rotate(-2deg); box-shadow: 0 12px 22px -12px #00000066 }
.sh-tape::before { content: ""; position: absolute; left: 50%; top: -14px; width: 96px; height: 28px; margin-left: -48px; background: repeating-linear-gradient(90deg, #7cc6e8cc 0 8px, #a9dcf2cc 8px 16px); transform: rotate(3deg) }` },
    { id: 'sh-corner', n: 'Viewfinder corners', e: 'Viewfinder corners', d: 'Lines at the four corners, like a camera focusing.', k: 'camera focus scan frame',
      h: `<div class="sh-corner"><img src="photo-3.svg" alt="Coffee cup"></div>`,
      s: `.sh-corner {
  width: fit-content;
  --c: var(--ink); padding: 14px;
  background:
    linear-gradient(var(--c) 0 0) 0 0 / 30px 4px, linear-gradient(var(--c) 0 0) 0 0 / 4px 30px,
    linear-gradient(var(--c) 0 0) 100% 0 / 30px 4px, linear-gradient(var(--c) 0 0) 100% 0 / 4px 30px,
    linear-gradient(var(--c) 0 0) 0 100% / 30px 4px, linear-gradient(var(--c) 0 0) 0 100% / 4px 30px,
    linear-gradient(var(--c) 0 0) 100% 100% / 30px 4px, linear-gradient(var(--c) 0 0) 100% 100% / 4px 30px;
  background-repeat: no-repeat;
}
.sh-corner img { display: block; width: 180px; aspect-ratio: 3/2; object-fit: cover }` },
    { id: 'sh-ribbon', n: 'Corner ribbon', e: 'Corner ribbon', d: 'Hangs across a card’s corner to mark a favourite or sold out.', k: 'recommended sold-out label',
      h: `<div class="sh-ribbon" data-tag="Top pick"><b>Four-class course</b></div>`,
      s: `.sh-ribbon { position: relative; display: grid; place-items: center; width: 210px; height: 130px; overflow: hidden; border-radius: 22px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033 }
.sh-ribbon::after { content: attr(data-tag); position: absolute; right: -36px; top: 18px; width: 136px; padding: 4px 0; background: #ff5a3c; color: #fff; font-size: 14px; font-weight: 700; text-align: center; transform: rotate(45deg) }` },
    { id: 'sh-confetti', n: 'Confetti', e: 'Confetti', d: 'Coloured paper bursts out on click. Use once, for something big.', k: 'celebrate confetti done', toggle: 1,
      h: `<button class="sh-confetti">All done!</button>`,
      s: `.sh-confetti { padding: 13px 26px; border: 0; border-radius: 999px; background: var(--btn); color: var(--btn-ink); font: inherit; font-weight: 600; cursor: pointer }`,
      j(root) {
        const btn = root.querySelector('.sh-confetti');
        const colors = ['#ff5a3c', '#ffc83d', '#2a8bf2', '#34a853', '#ff8fa3'];
        btn.addEventListener('click', () => {
          for (let i = 0; i < 40; i++) {
            const bit = document.createElement('i');
            const angle = Math.random() * 6.28, far = 60 + Math.random() * 110;
            bit.style.cssText = `position:absolute;left:50%;top:50%;width:9px;height:13px;border-radius:2px;pointer-events:none;background:${colors[i % 5]}`;
            btn.after(bit);
            bit.animate([
              { transform: 'translate(-50%,-50%)', opacity: 1 },
              { transform: `translate(${Math.cos(angle) * far}px, ${Math.sin(angle) * far - 40}px) rotate(${angle * 200}deg)`, opacity: 1, offset: .6, easing: 'ease-in' },
              { transform: `translate(${Math.cos(angle) * far * 1.1}px, ${Math.sin(angle) * far + 70}px) rotate(${angle * 400}deg)`, opacity: 0 }
            ], { duration: 1100 + Math.random() * 500, easing: 'cubic-bezier(.1,.8,.4,1)' }).onfinish = () => bit.remove();
          }
        });
      }, b: 'The button’s wrapper needs position: relative so the paper bursts from the middle of the button.' }
  ]);

  const icons = {
    ui: ['ic-ui', 'Interface icons', 'Interface icons', 'Eight icons every site needs, such as search, menu and close.', 'search settings home menu icon', {
      Home: 'M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z', Search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4.5 4.5', Menu: 'M4 7h16M4 12h16M4 17h16', Close: 'M6 6l12 12M18 6 6 18',
      Add: 'M12 5v14M5 12h14', Tick: 'm5 12.5 4.5 4.5L19 7.5', User: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4.5 20c.8-4 4-5.5 7.5-5.5s6.7 1.5 7.5 5.5', Adjust: 'M4 8h9M17 8h3M4 16h3M11 16h9M15 5.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM9 13.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z' }],
    go: ['ic-go', 'Action icons', 'Action icons', 'Eight icons: download, share, copy and arrows.', 'arrow download upload share copy icon', {
      Right: 'M5 12h14M13 6l6 6-6 6', 'External link': 'M7 17 17 7M9 7h8v8', Expand: 'm6 9.5 6 6 6-6', Download: 'M12 4v11M7 11l5 5 5-5M5 20h14',
      Upload: 'M12 16V5M7 9l5-5 5 5M5 20h14', Share: 'M8 11H6v9h12v-9h-2M12 15V3.5M8.5 7 12 3.5 15.5 7', Copy: 'M9 9h10v11H9zM15 9V4H5v11h4', Replay: 'M5 12a7 7 0 1 0 2.3-5.2M5 4v4h4' }],
    life: ['ic-life', 'Everyday icons', 'Everyday icons', 'Eight icons such as time, place, coffee and heart. For events and shops.', 'place time calendar coffee heart icon', {
      Time: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2', Calendar: 'M4 6h16v14H4zM4 10.5h16M8 3.5V7M16 3.5V7', Place: 'M12 21c5-5.5 7-8.5 7-11.5A7 7 0 0 0 5 9.5C5 12.5 7 15.5 12 21zM12 7.3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z', Mail: 'M4 6h16v12H4zM4 7l8 6.5L20 7',
      Coffee: 'M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3.5v2.5M12.5 3.5v2.5', Heart: 'M12 20S4 15.3 4 9.4A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.4C20 15.3 12 20 12 20z', Photo: 'M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.5L20 17M15.5 7.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z', 'Light bulb': 'M9 17.5h6M10 20.5h4M12 3.5a5.8 5.8 0 0 0-3.5 10.4c.5.400.7 1 .7 1.6h5.6c0-.600.2-1.200.7-1.6A5.8 5.8 0 0 0 12 3.5z' }]
  };
  const one = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg>`;
  add('shape', Object.values(icons).map(([id, n, e, d, k, set]) => ({
    id, n, e, d: d + ' Click one to copy its SVG.', k,
    h: `<div class="${id}">\n${Object.entries(set).map(([name, p]) => `  <button data-copy='${one(p)}' aria-label="${name}" title="${name}">${one(p)}</button>`).join('\n')}\n</div>`,
    s: `.${id} { display: grid; grid-template-columns: repeat(4, 56px); gap: 10px }
.${id} button { display: grid; place-items: center; height: 56px; padding: 0; border: 0; border-radius: 16px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033; color: var(--ink); cursor: pointer }
.${id} button:hover { background: var(--line) }
.${id} svg { width: 26px }`
  })));

  const onColor = x => { const [r, g, b] = [1, 3, 5].map(i => (parseInt(x.slice(i, i + 2), 16) / 255) ** 2.2); return .2126 * r + .7152 * g + .0722 * b > .2 ? '#1d1d1f' : '#ffffff'; };
  add('color', [
    ['pal-site', 'Site neutral', 'Site neutral', 'Grey ground, white cards and near-black text, like this site.', 'clean apple minimal', '#f5f5f7', '#1d1d1f', '#0066cc', '#e8e8ed', '#c4cc83'],
    ['pal-pottery', 'Terracotta', 'Terracotta', 'Warm and handmade. Suits pottery and gift shops.', 'warm handmade coffee', '#f7efe6', '#3a241b', '#b04a2c', '#e6cfb8', '#4d6b5c'],
    ['pal-sea', 'Seaside', 'Seaside', 'Fresh and summery. Suits travel and drinks.', 'fresh summer travel', '#f2fafb', '#103441', '#0b6f8f', '#bfe6ea', '#ff7a59'],
    ['pal-forest', 'Forest', 'Forest', 'Calm and natural. Suits the outdoors, tea and skincare.', 'nature green tea', '#f3f5ec', '#1f2d22', '#2f6b46', '#cddcc0', '#d98e2b'],
    ['pal-candy', 'Candy', 'Candy', 'Sweet and friendly. Suits desserts and children.', 'cute pink dessert', '#fff5f7', '#4a1f35', '#c42f6b', '#ffd3df', '#2f9fb0'],
    ['pal-night', 'Night sky', 'Night sky', 'Deep blue with moon yellow. Suits events and music.', 'dark night music', '#10182f', '#eef2ff', '#ffd98a', '#26355f', '#7fb4ff'],
    ['pal-news', 'Newsprint', 'Newsprint', 'Mostly black and white with one true red. Serious and weighty.', 'news monochrome red', '#ffffff', '#111111', '#c8102e', '#ececec', '#5a5a5a'],
    ['pal-sun', 'Sunny', 'Sunny', 'Bright, eye-catching yellow. Suits sales and children’s events.', 'yellow playful sale', '#ffd23f', '#2a2000', '#2a2000', '#fff1b8', '#e4572e'],
    ['pal-retro', 'Retro diner', 'Retro diner', 'Tomato red with cream. Suits food and markets.', 'retro red restaurant', '#fff4e2', '#2d2320', '#c93a25', '#f3d9a4', '#1f7a78'],
    ['pal-lab', 'Lab screen', 'Lab screen', 'Near-black with neon green. Suits engineering and data.', 'tech dark engineer', '#0d1a12', '#e4f3e8', '#7dffa1', '#1d3325', '#ffb84d'],
    ['pal-linen', 'Linen', 'Linen', 'Muted and relaxed. Suits homes and photography.', 'japanese home beige', '#ebe6dc', '#3a352e', '#5d6a48', '#d8cfbf', '#a0563c'],
    ['pal-berry', 'Berry', 'Berry', 'Rich and grown-up. Suits wine, beauty and events.', 'purple mature beauty', '#fbf1f3', '#2f0f22', '#8a1c4a', '#eccbd6', '#c77d1e']
  ].map(([id, n, e, d, k, ...c]) => ({
    /* Dark text on light swatches, white text on dark ones */
    id, n, e, d: d + ' Click a swatch to copy its code.', k: 'palette colour swatch ' + k, full: 1, noTune: 1, pal: c,
    h: `<div class="${id}">${c.map((x, i) => `<button data-copy="${x}" aria-label="Copy ${x}" style="background:${x};color:${onColor(x)}">${['Background', 'Text', 'Main', 'Soft', 'Accent'][i]}<b>${x}</b></button>`).join('')}</div>`,
    s: `.${id} { display: grid; grid-template-columns: 1.5fr 1.1fr 1.1fr 1fr 1fr; width: 100%; height: 100% }
.${id} button { display: flex; flex-direction: column; justify-content: end; padding: 10px 0 12px 7px; border: 0; font: inherit; font-size: 12px; font-weight: 600; line-height: 1.4; text-align: left; cursor: pointer; overflow: hidden }
.${id} b { font-size: 11px; font-weight: 500 }`,
    code: { html: '', css: `:root {\n  --bg: ${c[0]};      /* Background */\n  --text: ${c[1]};    /* Text */\n  --main: ${c[2]};    /* Main: buttons and links */\n  --soft: ${c[3]};    /* Soft: cards and dividers */\n  --accent: ${c[4]};  /* Accent: use sparingly */\n}\n\n/* How to use it */\nbody { background: var(--bg); color: var(--text) }\na { color: var(--main) }\nbutton { background: var(--main); color: ${onColor(c[2])} }` }
  })));

  add('ease', [
    ['ez-out', 'Ease out', 'Ease out', 'Fast at first, then slows to a stop. Use it for every entrance.', .2, .7, .2, 1, '.5s'],
    ['ez-in', 'Ease in', 'Ease in', 'Starts slowly and speeds up. For things leaving.', .6, 0, .9, .4, '.3s'],
    ['ez-inout', 'Ease in-out', 'Ease in-out', 'For moving from one place to another.', .7, 0, .2, 1, '.6s'],
    ['ez-snap', 'Snappy', 'Snappy', 'Arrives almost at once. For button and menu feedback.', .1, .9, .2, 1, '.25s'],
    ['ez-over', 'Overshoot', 'Overshoot', 'Goes slightly too far and springs back. Playful.', .2, 1.6, .4, 1, '.5s'],
    ['ez-back', 'Anticipate', 'Anticipate', 'Crouches before the jump. Good for leaving or launching.', .6, -.5, .4, 1, '.6s'],
    ['ez-linear', 'Linear', 'Linear', 'Constant speed. Only for spinners and marquees.', 0, 0, 1, 1, '1s'],
    ['ez-soft', 'Gentle', 'Gentle', 'For slow changes in large photos and backgrounds.', .4, 0, .4, 1, '1.2s']
  ].map(([id, n, e, d, a, b, x, y, t]) => {
    const f = `cubic-bezier(${[a, b, x, y].join(', ').replace(/\b0\./g, '.')})`;
    return { id, n, e, d, k: 'curve speed easing time', loop: 1, noTune: 1,
      h: `<div class="${id}"><svg viewBox="-8 -40 116 190" aria-hidden="true"><path class="ax" d="M0 0v100h100"/><path d="M0 100C${a * 100} ${100 - b * 100} ${x * 100} ${100 - y * 100} 100 0"/></svg><div><i></i></div></div>`,
      s: `.${id} { display: flex; align-items: center; gap: 22px }
.${id} svg { width: 104px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 5; stroke-linecap: round }
.${id} .ax { stroke: var(--line); stroke-width: 2 }
.${id} div { width: 150px; height: 46px; border-radius: 23px; background: var(--fill); box-shadow: inset 0 0 0 1px var(--line) }
.${id} i { display: block; width: 46px; height: 46px; border-radius: 50%; background: var(--ink); animation: ${id} 2.4s infinite }
@keyframes ${id} { 0%, 15% { transform: none; animation-timing-function: ${f} } 60%, 85% { transform: translateX(104px) } 100% { transform: translateX(104px) } }`,
      code: { html: '', css: `.${id} {\n  transition: transform ${t} ${f};\n}` } };
  }));
}
