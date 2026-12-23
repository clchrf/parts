/* Layouts: photo effects, headings and text, page sections (z is the preview scale. The copied code is full size) */
window.LIB = window.LIB || [];
{
  const add = (c, list) => list.forEach(x => LIB.push(Object.assign({ c }, x)));

  add('photo', [
    { id: 'ph-kenburns', n: 'Ken Burns', e: 'Ken Burns', d: 'The photo slowly zooms and pans, bringing a still picture to life.', k: 'documentary cover zoom', loop: 1, full: 1,
      h: `<div class="ph-kenburns"><img src="photo-1.svg" alt="Mountain view"></div>`,
      s: `.ph-kenburns { width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; overflow: hidden }
.ph-kenburns img { display: block; width: 100%; height: 100%; object-fit: cover; animation: ph-kenburns 14s ease-in-out infinite alternate }
@keyframes ph-kenburns { to { transform: scale(1.3) translate(-5%, 3%) } }` },
    { id: 'ph-compare', n: 'Before / after slider', e: 'Before / after slider', d: 'Drag left and right to compare before and after. A must for makeover work.', k: 'drag compare retouch', full: 1,
      h: `<div class="ph-compare">
  <img src="photo-4.svg" alt="After"><img src="photo-4.svg" alt="Before">
  <input type="range" value="50" aria-label="Drag to compare">
</div>`,
      s: `.ph-compare { --at: 50%; position: relative; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; overflow: hidden }
.ph-compare img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover }
.ph-compare img + img { filter: grayscale(1) contrast(.8); clip-path: inset(0 calc(100% - var(--at)) 0 0) }
.ph-compare::after { content: "↔"; position: absolute; top: 50%; left: var(--at); width: 44px; height: 44px; margin: -22px; border-radius: 50%; background: #fff; color: #1d1d1f; text-align: center; line-height: 44px; font-weight: 700; box-shadow: 0 0 0 100vmax transparent, 0 4px 16px #00000066; pointer-events: none }
.ph-compare::before { content: ""; position: absolute; z-index: 1; inset: 0 auto 0 var(--at); width: 3px; margin-left: -1.5px; background: #fff; pointer-events: none }
.ph-compare input { position: absolute; z-index: 2; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize }
.ph-compare:focus-within::after { outline: 3px solid var(--link) }`,
      j(root) {
        const box = root.querySelector('.ph-compare');
        box.querySelector('input').addEventListener('input', e => box.style.setProperty('--at', e.target.value + '%'));
      } },
    { id: 'ph-color', n: 'Grayscale to color', e: 'Grayscale to color', d: 'Black and white until you hover, which keeps a team photo wall tidy.', k: 'greyscale hover team', full: 1,
      h: `<img class="ph-color" src="photo-3.svg" alt="Coffee cup">`,
      s: `.ph-color { display: block; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; object-fit: cover; filter: grayscale(1); transition: filter .5s, scale .8s cubic-bezier(.2,.7,.2,1) }
.ph-color:hover { filter: none; scale: 1.05 }` },
    { id: 'ph-duotone', n: 'Duotone', e: 'Duotone', d: 'Only two colours remain, so different photos look like one set.', k: 'unified brand-colour poster', full: 1,
      h: `<div class="ph-duotone"><img src="photo-2.svg" alt="Night view"></div>`,
      s: `.ph-duotone { position: relative; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; background: #ff7a59; isolation: isolate }
.ph-duotone img { display: block; width: 100%; height: 100%; object-fit: cover; filter: grayscale(1) contrast(1.3); mix-blend-mode: multiply }
.ph-duotone::after { content: ""; position: absolute; inset: 0; background: #2b1a6b; mix-blend-mode: lighten }` },
    { id: 'ph-scrim', n: 'Gradient scrim', e: 'Gradient scrim', d: 'A fade to black at the bottom keeps white text readable.', k: 'mask cover text contrast', full: 1,
      h: `<figure class="ph-scrim"><img src="photo-1.svg" alt="Mountain view"><figcaption><b>The hills at 5 am</b>A three-hour walk to get here</figcaption></figure>`,
      s: `.ph-scrim { position: relative; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; margin: 0 }
.ph-scrim img { display: block; width: 100%; height: 100%; object-fit: cover }
.ph-scrim figcaption { position: absolute; inset: auto 0 0; padding: 70px 22px 18px; color: #fff; font-size: 14px; background: linear-gradient(transparent, #000000c7) }
.ph-scrim b { display: block; font-size: 24px; line-height: 1.3 }` },
    { id: 'ph-glass', n: 'Frosted caption', e: 'Frosted caption', d: 'The caption sits on frosted glass, with colour showing through.', k: 'glassmorphism frosted', full: 1,
      h: `<figure class="ph-glass"><img src="photo-4.svg" alt="Seaside"><figcaption>To the sea this weekend</figcaption></figure>`,
      s: `.ph-glass { position: relative; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; margin: 0 }
.ph-glass img { display: block; width: 100%; height: 100%; object-fit: cover }
.ph-glass figcaption {
  position: absolute; left: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; color: #14323f; font-size: 15px; font-weight: 600;
  background: #ffffffa6; -webkit-backdrop-filter: blur(14px) saturate(1.6); backdrop-filter: blur(14px) saturate(1.6); box-shadow: inset 0 0 0 1px #ffffff99;
}` },
    { id: 'ph-slide', n: 'Caption slide up', e: 'Caption slide up', d: 'Text slides up from below when you hover over the photo.', k: 'hover portfolio caption', full: 1,
      h: `<figure class="ph-slide" tabindex="0"><img src="photo-3.svg" alt="Coffee cup"><figcaption><b>Clay cup</b>Shaped by hand, no two alike</figcaption></figure>`,
      s: `.ph-slide { position: relative; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; margin: 0; overflow: hidden }
.ph-slide img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .5s cubic-bezier(.2,.7,.2,1) }
.ph-slide figcaption { position: absolute; inset: auto 0 0; padding: 16px 22px; background: var(--card); font-size: 14px; transform: translateY(100%); transition: transform .45s cubic-bezier(.2,.7,.2,1) }
.ph-slide b { display: block; font-size: 18px }
.ph-slide:is(:hover, :focus-visible) img { transform: translateY(-8%) scale(1.04) }
.ph-slide:is(:hover, :focus-visible) figcaption { transform: none }` },
    { id: 'ph-blob', n: 'Blob mask', e: 'Blob mask', d: 'The photo is cut into a drop that slowly changes shape.', k: 'crop drop organic', loop: 1,
      h: `<img class="ph-blob" src="photo-1.svg" alt="Mountain view">`,
      s: `.ph-blob { width: 210px; aspect-ratio: 1.15; object-fit: cover; border-radius: 58% 42% 38% 62% / 52% 56% 44% 48%; animation: ph-blob 8s ease-in-out infinite alternate }
@keyframes ph-blob { 50% { border-radius: 40% 60% 60% 40% / 60% 38% 62% 40% } to { border-radius: 62% 38% 46% 54% / 40% 60% 40% 60% } }` },
    { id: 'ph-arch', n: 'Arch frame', e: 'Arch frame', d: 'Round on top and flat below, like a window. Very gentle.', k: 'crop window wedding',
      h: `<img class="ph-arch" src="photo-4.svg" alt="Seaside">`,
      s: `.ph-arch { width: 128px; height: 176px; object-fit: cover; object-position: 78% 50%; border-radius: 999px 999px 14px 14px; outline: 2px solid var(--ink); outline-offset: 7px }` },
    { id: 'ph-polaroid', n: 'Polaroid stack', e: 'Polaroid stack', d: 'A few photos piled at angles that spread out on hover.', k: 'photo memory pile',
      h: `<div class="ph-polaroid"><img src="photo-2.svg" alt="Night view"><img src="photo-4.svg" alt="Seaside"><img src="photo-1.svg" alt="Mountains"></div>`,
      s: `.ph-polaroid { width: fit-content; display: grid; place-items: center; padding: 10px 70px }
.ph-polaroid img {
  grid-area: 1/1; width: 132px; aspect-ratio: 1; object-fit: cover; border: solid #fff; border-width: 9px 9px 28px;
  box-shadow: 0 10px 24px -8px #00000066; transition: transform .45s cubic-bezier(.2,1.3,.4,1);
}
.ph-polaroid img:nth-child(1) { transform: rotate(-9deg) translateX(-10px) }
.ph-polaroid img:nth-child(2) { transform: rotate(7deg) translateX(10px) }
.ph-polaroid:hover img:nth-child(1) { transform: rotate(-14deg) translateX(-66px) }
.ph-polaroid:hover img:nth-child(2) { transform: rotate(13deg) translateX(66px) }` },
    { id: 'ph-slices', n: 'Sliced image', e: 'Sliced image', d: 'One picture cut into strips set at different heights.', k: 'split strip puzzle',
      h: `<div class="ph-slices"><i></i><i></i><i></i><i></i></div>`,
      s: `.ph-slices { width: fit-content; display: grid; grid-template-columns: repeat(4, 58px); gap: 8px }
.ph-slices i { height: 142px; border-radius: 14px; background: url(photo-1.svg) 0 50% / auto 100% }
.ph-slices i:nth-child(2) { background-position: 28% 50%; translate: 0 16px }
.ph-slices i:nth-child(3) { background-position: 56% 50%; translate: 0 -10px }
.ph-slices i:nth-child(4) { background-position: 84% 50%; translate: 0 10px }` },
    { id: 'ph-grain', n: 'Film grain', e: 'Film grain', d: 'Fine grain and darker corners, like a film photo.', k: 'retro noise texture', full: 1,
      h: `<div class="ph-grain"><img src="photo-3.svg" alt="Coffee cup"></div>`,
      s: `.ph-grain { position: relative; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3 }
.ph-grain img { display: block; width: 100%; height: 100%; object-fit: cover; filter: sepia(.28) contrast(1.08) saturate(.9) }
.ph-grain::before { content: ""; position: absolute; z-index: 1; inset: 0; background: radial-gradient(transparent 45%, #0000008c) }
.ph-grain::after {
  content: ""; position: absolute; inset: 0; mix-blend-mode: overlay; opacity: .5;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='3 0 0 0 -1 3 0 0 0 -1 3 0 0 0 -1 0 0 0 0 1'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E");
}` }
  ]);

  add('type', [
    { id: 'ty-hero', n: 'Headline + lead', e: 'Headline + lead', d: 'A big size difference between heading and text shows where to look first.', k: 'home heading hierarchy', z: .55,
      h: `<header class="ty-hero"><h1>Make a cup this weekend</h1><p>Two hours, starting from a lump of clay. No experience needed, and the tools are ready.</p></header>`,
      s: `.ty-hero { max-width: 560px }
.ty-hero h1 { margin: 0; font-size: 60px; font-weight: 700; letter-spacing: -.025em; line-height: 1.1; text-wrap: balance }
.ty-hero p { margin: 18px 0 0; color: var(--ink-2); font-size: 21px; font-weight: 500 }` },
    { id: 'ty-dropcap', n: 'Drop cap', e: 'Drop cap', d: 'The first letter is three lines tall, like the start of a magazine story.', k: 'magazine article opening', z: .75,
      h: `<p class="ty-dropcap">The hills are quiet in spring, with only the sound of water. We followed the narrow path, and at the third bend the fog lifted and the whole tea field opened out below us.</p>`,
      s: `.ty-dropcap { max-width: 380px; margin: 0; font-size: 19px; line-height: 1.75 }
.ty-dropcap::first-letter { float: left; margin: 6px 12px 0 0; font-size: 92px; font-weight: 700; line-height: 1 }` },
    { id: 'ty-quote', n: 'Pull quote', e: 'Pull quote', d: 'Enlarge the best sentence on its own to make people pause.', k: 'citation saying', z: .7,
      h: `<blockquote class="ty-quote">Meet the problem first, then choose the solution.</blockquote>`,
      s: `.ty-quote { position: relative; max-width: 420px; margin: 0; padding: 56px 0 0; font-size: 38px; font-weight: 700; line-height: 1.35; letter-spacing: -.01em; text-wrap: balance }
.ty-quote::before { content: "“"; position: absolute; left: -6px; top: -18px; color: var(--link); font: 700 130px/1 Georgia, serif }` },
    { id: 'ty-number', n: 'Big number', e: 'Big number', d: 'A very large number, with small text beside it saying what it is.', k: 'statistics results data', z: .7,
      h: `<div class="ty-number"><b>92<small>%</small></b><p>finish signing up on their first try</p></div>`,
      s: `.ty-number { width: fit-content; display: flex; align-items: end; gap: 20px }
.ty-number b { font-size: 150px; line-height: .85; letter-spacing: -.05em }
.ty-number small { font-size: .45em; letter-spacing: 0 }
.ty-number p { max-width: 6.5em; margin: 0; color: var(--ink-2); font-size: 20px; font-weight: 500; line-height: 1.4 }` },
    { id: 'ty-vertical', n: 'Vertical writing', e: 'Vertical writing', d: 'Reads top to bottom and right to left, for Chinese and Japanese. Suits poems, tea and bookshops.', k: 'vertical-text japanese literary book', z: .8,
      h: `<div class="ty-vertical"><h2>山裡有茶</h2><p>霧散之前，先喝一口熱的。</p></div>`,
      s: `.ty-vertical { writing-mode: vertical-rl; height: 220px; font-family: "Noto Serif TC", "PMingLiU", serif }
.ty-vertical h2 { margin: 0; font-size: 40px; font-weight: 700; letter-spacing: .12em; line-height: 1.3 }
.ty-vertical p { margin: 0 18px 0 0; padding-top: 34px; color: var(--ink-2); font-size: 17px; letter-spacing: .1em; line-height: 2 }` },
    { id: 'ty-overlap', n: 'Overlapping title', e: 'Overlapping title', d: 'The title sits half on the photo and half off it, adding layers.', k: 'overlap magazine fashion', z: .6,
      h: `<div class="ty-overlap"><img src="photo-2.svg" alt="Night view"><h2>The city<br>after dark</h2></div>`,
      s: `.ty-overlap { width: fit-content; position: relative; padding: 0 0 46px 120px }
.ty-overlap img { display: block; width: 380px; aspect-ratio: 8/5; object-fit: cover; border-radius: 22px }
.ty-overlap h2 { position: absolute; left: 0; bottom: 0; margin: 0; font-size: 72px; line-height: 1.1; letter-spacing: -.03em; color: #fff; mix-blend-mode: difference }
/* The page needs a background colour, or the text outside the image will not show */
:where(body) { background: #fff }` },
    { id: 'ty-ghost', n: 'Ghost lettering', e: 'Ghost lettering', d: 'Huge pale letters behind, with a normal heading in front.', k: 'layers decoration english', full: 1,
      h: `<div class="ty-ghost" data-word="STUDIO"><h2>Our studio</h2></div>`,
      s: `.ty-ghost { position: relative; display: grid; place-items: center; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; overflow: hidden }
.ty-ghost::before { content: attr(data-word); position: absolute; font-size: 104px; font-weight: 900; letter-spacing: -.05em; color: var(--ink); opacity: .08 }
.ty-ghost h2 { position: relative; margin: 0; font-size: 30px }` },
    { id: 'ty-wrap', n: 'Shape outside', e: 'Shape outside', d: 'Text flows around a circle instead of a plain box.', k: 'text-wrap circular magazine', z: .72,
      h: `<div class="ty-wrap"><img src="photo-3.svg" alt="Coffee cup"><p>There is no rush to drink the first coffee of the morning. Smell it first, watch the steam rise, and think about the day ahead. When the cup is just cool enough to hold, the day has really begun.</p></div>`,
      s: `.ty-wrap { max-width: 420px; font-size: 18px; line-height: 1.7 }
.ty-wrap img { float: left; width: 168px; height: 168px; margin: 0 20px 6px 0; border-radius: 50%; object-fit: cover; object-position: 32% 50%; shape-outside: circle(50%); shape-margin: 18px }
.ty-wrap p { margin: 0 }` },
    { id: 'ty-ruby', n: 'Ruby text', e: 'Ruby text', d: 'Puts pinyin or another reading above each character. Built into HTML.', k: 'bopomofo pinyin japanese-text children',
      h: `<p class="ty-ruby"><ruby>青<rt>qīng</rt></ruby><ruby>蛙<rt>wā</rt></ruby><ruby>跳<rt>tiào</rt></ruby></p>`,
      s: `.ty-ruby { width: fit-content; margin: 0; font-size: 54px; font-weight: 700; letter-spacing: .14em; line-height: 1.7 }
.ty-ruby rt { font-family: Arial, sans-serif; color: var(--link); font-size: .27em; font-weight: 500; letter-spacing: 0 }` },
    { id: 'ty-spec', n: 'Definition rows', e: 'Definition rows', d: 'Names on the left, details on the right, with thin lines between.', k: 'table information thin-line', z: .8,
      h: `<dl class="ty-spec"><div><dt>Time</dt><dd>Sat 14:00</dd></div><div><dt>Place</dt><dd>Room 2, upstairs</dd></div><div><dt>Price</dt><dd>$30</dd></div></dl>`,
      s: `.ty-spec { width: 320px; margin: 0; font-size: 18px }
.ty-spec div { display: flex; justify-content: space-between; padding: 14px 0; border-top: 1px solid var(--line) }
.ty-spec div:first-child { border: 0 }
.ty-spec dt { color: var(--ink-2) }
.ty-spec dd { margin: 0; font-weight: 600 }` },
    { id: 'ty-columns', n: 'Multi-column text', e: 'Multi-column text', d: 'Splits long text into two columns with shorter lines, so it reads easily.', k: 'two-column newspaper long-text', z: .62,
      h: `<article class="ty-columns"><h2>The bakery on the corner</h2><p>At seven in the morning the shutter is half open and the smell is already out on the street. The baker says dough has moods. In hot weather you coax it, in cold weather you wait. Regulars know the last tray of cinnamon rolls comes out at three, and anyone late finds only sugar on the plate.</p></article>`,
      s: `.ty-columns { width: min(480px, 100%) }
.ty-columns h2 { margin: 0 0 14px; font-size: 36px; letter-spacing: -.02em }
.ty-columns p { margin: 0; columns: 2 200px; column-gap: 36px; column-rule: 1px solid var(--line); font-size: 17px; line-height: 1.75 }` },
    { id: 'ty-steps', n: 'Numbered steps', e: 'Numbered steps', d: 'Number things only when order matters. CSS counts for you.', k: 'steps process list', z: .78,
      h: `<ol class="ty-steps"><li>Pick a date you like</li><li>Enter your name and phone number</li><li>Get a confirmation email and you’re done</li></ol>`,
      s: `.ty-steps { width: fit-content; display: grid; gap: 16px; margin: 0; padding: 0; list-style: none; counter-reset: n; font-size: 20px; font-weight: 600 }
.ty-steps li { display: flex; align-items: center; gap: 16px; counter-increment: n }
.ty-steps li::before { content: counter(n); flex: none; width: 42px; height: 42px; border-radius: 50%; background: var(--btn); color: var(--btn-ink); text-align: center; line-height: 42px }` }
  ]);

  const img = n => `<img src="photo-${n}.svg" alt="">`;
  add('block', [
    { id: 'bl-hero', n: 'Split hero', e: 'Split hero', d: 'The safest first screen: a line of text and a button on the left, a large photo on the right.', k: 'home hero left-right',
      h: `<section class="bl-hero"><div><h1>Live a little<br>slower</h1><p>A small inn by the hills with only six rooms.</p><button>See the rooms</button></div>${img(1)}</section>`,
      s: `.bl-hero { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; padding: 40px 48px }
.bl-hero h1 { margin: 0; font-size: 58px; line-height: 1.1; letter-spacing: -.025em }
.bl-hero p { margin: 18px 0 26px; color: var(--ink-2); font-size: 20px }
.bl-hero button { padding: 14px 26px; border: 0; border-radius: 999px; background: var(--btn); color: var(--btn-ink); font: inherit; font-weight: 600 }
.bl-hero img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 28px }
@media (max-width: 700px) { .bl-hero { grid-template-columns: 1fr; padding: 24px 20px } }` },
    { id: 'bl-full', n: 'Full-bleed hero', e: 'Full-bleed hero', d: 'One good photo fills the screen, with text in the lower corner.', k: 'home hero fullscreen large-photo',
      h: `<section class="bl-full">${img(2)}<div><h1>The city at night</h1><button>Start the trip</button></div></section>`,
      s: `.bl-full { position: relative; width: 100%; height: 100%; min-height: 480px }
.bl-full img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover }
.bl-full div { position: absolute; inset: auto 0 0; display: flex; flex-wrap: wrap; gap: 20px; align-items: end; justify-content: space-between; padding: 120px 48px 40px; background: linear-gradient(transparent, #000000b3) }
.bl-full h1 { margin: 0; color: #fff; font-size: 72px; line-height: 1.05; letter-spacing: -.03em }
.bl-full button { padding: 14px 26px; border: 0; border-radius: 999px; background: #fff; color: #1d1d1f; font: inherit; font-weight: 600 }` },
    { id: 'bl-bento', n: 'Bento grid', e: 'Bento grid', d: 'Boxes of different sizes fit together, and the most important gets the largest.', k: 'grid card apple',
      h: `<section class="bl-bento">
  <article>${img(3)}<h3>Brewed fresh daily</h3></article>
  <article><b>6</b>kinds of beans</article>
  <article><h3>Dogs OK</h3></article>
  <article><h3>Closed Wednesdays</h3></article>
</section>`,
      s: `.bl-bento { display: grid; grid-template-columns: 2fr 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 18px; width: 100%; height: 100%; min-height: 440px; padding: 28px }
.bl-bento article { position: relative; display: flex; flex-direction: column; justify-content: end; padding: 24px; overflow: hidden; border-radius: 28px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033; font-size: 18px }
.bl-bento h3 { position: relative; margin: 0; font-size: 26px }
.bl-bento b { font-size: 76px; line-height: 1 }
.bl-bento article:first-child { grid-row: span 2; color: #fff }
.bl-bento article:first-child::after { content: ""; position: absolute; inset: 55% 0 0; background: linear-gradient(transparent, #000000a6) }
.bl-bento article:first-child h3 { z-index: 1 }
.bl-bento article:last-child { grid-column: span 2; background: var(--btn); color: var(--btn-ink) }
.bl-bento img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover }
@media (max-width: 700px) { .bl-bento { grid-template: none; grid-auto-rows: minmax(150px, auto) } .bl-bento article:last-child { grid-column: auto } }` },
    { id: 'bl-zigzag', n: 'Alternating rows', e: 'Alternating rows', d: 'Photo left and text right, then the other way round. Great for introducing features.', k: 'z-pattern features introduction',
      h: `<section class="bl-zigzag">
  <div>${img(3)}<div><h3>Choose your own cup</h3><p>Forty on the shelf, each one different.</p></div></div>
  <div>${img(4)}<div><h3>Take it with you</h3><p>The sea is two minutes away.</p></div></div>
</section>`,
      s: `.bl-zigzag { display: grid; gap: 24px; padding: 28px 48px }
.bl-zigzag > div { display: grid; grid-template-columns: 1fr 1fr; gap: 44px; align-items: center }
.bl-zigzag > div:nth-child(even) img { order: 1 }
.bl-zigzag img { width: 100%; aspect-ratio: 2; object-fit: cover; border-radius: 24px }
.bl-zigzag h3 { margin: 0; font-size: 34px; letter-spacing: -.02em }
.bl-zigzag p { margin: 8px 0 0; color: var(--ink-2); font-size: 19px }
@media (max-width: 700px) { .bl-zigzag > div { grid-template-columns: 1fr; gap: 14px } .bl-zigzag > div:nth-child(even) img { order: 0 } }` },
    { id: 'bl-cards', n: 'Card row', e: 'Card row', d: 'Things of equal importance side by side: a photo, a title and one line.', k: 'card list product',
      h: `<section class="bl-cards"><article>${img(1)}<h3>Mountains</h3><p>Two days, one night</p></article><article>${img(4)}<h3>Sea</h3><p>A day trip</p></article><article>${img(2)}<h3>The city</h3><p>Leaves at night</p></article></section>`,
      s: `.bl-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 22px; width: 100%; padding: 32px }
.bl-cards article { overflow: hidden; border-radius: 28px; background: var(--card); box-shadow: 0 14px 34px -14px #00000029 }
.bl-cards img { display: block; width: 100%; aspect-ratio: 4/3; object-fit: cover }
.bl-cards h3 { margin: 20px 24px 0; font-size: 26px }
.bl-cards p { margin: 2px 24px 24px; color: var(--ink-2); font-size: 18px }` },
    { id: 'bl-magazine', n: 'Asymmetric editorial', e: 'Asymmetric editorial', d: 'One large, one small, set at different heights. Doesn’t look like a template.', k: 'magazine asymmetric editorial',
      h: `<section class="bl-magazine">${img(1)}<div><h2>Into the fog</h2><p>Three days, no signal, just a notebook and a pair of wet shoes.</p></div>${img(3)}</section>`,
      s: `.bl-magazine { display: grid; grid-template-columns: repeat(12, 1fr); gap: 20px; padding: 32px 40px }
.bl-magazine img { width: 100%; height: 100%; object-fit: cover }
.bl-magazine img:first-child { grid-area: 1 / 1 / 3 / 8; aspect-ratio: 5/4 }
.bl-magazine div { grid-area: 1 / 8 / 2 / 13; padding-top: 10px; border-top: 2px solid var(--ink) }
.bl-magazine h2 { margin: 0; font-size: 44px; letter-spacing: -.02em }
.bl-magazine p { margin: 10px 0 0; color: var(--ink-2); font-size: 18px; line-height: 1.8 }
.bl-magazine img:last-child { grid-area: 2 / 9 / 3 / 13; aspect-ratio: 4/3 }` },
    { id: 'bl-masonry', n: 'Masonry', e: 'Masonry', d: 'Photos of different heights stack naturally. Good for a portfolio.', k: 'album photo-wall Pinterest',
      h: `<section class="bl-masonry">${img(1)}${img(2)}${img(3)}${img(4)}${img(2)}${img(1)}</section>`,
      s: `.bl-masonry { columns: 3; column-gap: 16px; width: 100%; padding: 28px }
.bl-masonry img { display: block; width: 100%; aspect-ratio: 1; margin-bottom: 16px; object-fit: cover; border-radius: 20px }
.bl-masonry img:nth-child(3n+1) { aspect-ratio: 4/5 }
.bl-masonry img:nth-child(4n) { aspect-ratio: 3/2 }
@media (max-width: 700px) { .bl-masonry { columns: 2 } }` },
    { id: 'bl-timeline', n: 'Timeline', e: 'Timeline', d: 'One line joins every stage. Good for histories and itineraries.', k: 'history itinerary process',
      h: `<ol class="bl-timeline"><li><time>09:00</time><b>Meet</b>In the square by the station</li><li><time>10:30</time><b>Head up</b>On the trail, about 2 km</li><li><time>12:30</time><b>Lunch</b>Make your own rice balls</li></ol>`,
      s: `.bl-timeline { margin: 0; padding: 0; list-style: none; font-size: 20px; color: var(--ink-2) }
.bl-timeline li { position: relative; padding: 0 0 34px 150px }
.bl-timeline li:last-child { padding: 0 0 0 150px }
.bl-timeline time { position: absolute; left: 0; font-weight: 600; font-variant-numeric: tabular-nums }
.bl-timeline b { display: block; color: var(--ink); font-size: 28px; line-height: 1.2 }
.bl-timeline li::before { content: ""; position: absolute; left: 100px; top: 8px; width: 18px; height: 18px; border-radius: 50%; background: var(--ink) }
.bl-timeline li:not(:last-child)::after { content: ""; position: absolute; left: 108px; top: 34px; bottom: 0; width: 2px; background: var(--line) }` },
    { id: 'bl-stats', n: 'Stats band', e: 'Stats band', d: 'Three or four numbers in a row build trust quickly.', k: 'statistics results trust',
      h: `<section class="bl-stats"><div><b>12</b>years</div><div><b>340</b>classes</div><div><b>4.9</b>average rating</div></section>`,
      s: `.bl-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); width: 100%; padding: 60px 40px; text-align: center; color: var(--ink-2); font-size: 20px }
.bl-stats b { display: block; color: var(--ink); font-size: 88px; line-height: 1.05; letter-spacing: -.04em; font-variant-numeric: tabular-nums }
.bl-stats div + div { border-left: 1px solid var(--line) }
@media (max-width: 560px) { .bl-stats { gap: 28px } .bl-stats div + div { border-left: 0 } }` },
    { id: 'bl-quote', n: 'Testimonial', e: 'Testimonial', d: 'One sentence, one face, one name. Don’t add too much.', k: 'review recommended testimonial',
      h: `<figure class="bl-quote"><blockquote>“It worked on my first try. Now I drink tea from it every day.”</blockquote><figcaption>${img(4)}<span><b>Sample Name</b>Saturday class</span></figcaption></figure>`,
      s: `.bl-quote { max-width: 640px; margin: 0; padding: 44px 48px; border-radius: 28px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033 }
.bl-quote blockquote { margin: 0; font-size: 36px; font-weight: 700; line-height: 1.4; text-indent: -.5em; text-wrap: balance }
.bl-quote figcaption { display: flex; align-items: center; gap: 14px; margin-top: 28px; color: var(--ink-2); font-size: 17px }
.bl-quote img { width: 58px; height: 58px; border-radius: 50%; object-fit: cover }
.bl-quote b { display: block; color: var(--ink) }` },
    { id: 'bl-price', n: 'Pricing cards', e: 'Pricing cards', d: 'Side by side, with the recommended one in a dark colour.', k: 'price plan paid',
      h: `<section class="bl-price"><article><h3>Single</h3><b>$30</b><p>One class<br>All tools and clay included</p><button>Choose</button></article><article><h3>Four classes</h3><b>$100</b><p>$25 per class<br>Use within three months</p><button>Choose</button></article></section>`,
      s: `.bl-price { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; width: 100%; max-width: 720px; padding: 24px }
.bl-price article { padding: 32px; border-radius: 28px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033; font-size: 18px }
.bl-price article:nth-child(2) { background: var(--btn); color: var(--btn-ink) }
.bl-price h3 { margin: 0; font-size: 22px }
.bl-price b { display: block; margin: 8px 0; font-size: 60px; line-height: 1.1; letter-spacing: -.03em }
.bl-price p { margin: 0 0 24px; opacity: .8 }
.bl-price button { width: 100%; padding: 14px; border: 0; border-radius: 999px; background: var(--fill); color: var(--ink); font: inherit; font-weight: 600 }` },
    { id: 'bl-cta', n: 'Closing CTA', e: 'Closing CTA', d: 'A large block before the footer with one sentence and one button.', k: 'call-to-action signup footer',
      h: `<section class="bl-cta"><h2>Free this weekend?</h2><p>Three places left.</p><button>Sign me up</button></section>`,
      s: `.bl-cta { width: calc(100% - 48px); margin: 24px; padding: 72px min(32px, 6vw); border-radius: 36px; text-align: center; background: #ffc83d; color: #2b1f00 }
.bl-cta h2 { margin: 0; font-size: min(60px, 12vw); line-height: 1.1; letter-spacing: -.03em }
.bl-cta p { margin: 14px 0 28px; font-size: 21px }
.bl-cta button { padding: 16px 34px; border: 0; border-radius: 999px; background: #2b1f00; color: #fff; font: inherit; font-weight: 600 }` }
  ].map(x => ({ z: .42, full: 1, k2: 1, ...x })));
}
