/* 轉場：畫面切換、元件開合 */
window.LIB = window.LIB || [];
{
  const add = (c, list) => list.forEach(x => LIB.push(Object.assign({ c }, x)));

  /* ---------- 畫面切換：兩張畫面 A → B，點一下切換 ---------- */
  const EASE = 'cubic-bezier(.7,0,.2,1)';
  const scene = (id, n, e, d, css, more = {}) => ({
    id, n, e, d, toggle: 1, full: 1, k: '換頁 切換 換圖 投影片 ' + (more.k || ''), b: more.b,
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
    scene('tr-fade', '交叉淡化', 'Crossfade', '一張淡出、一張淡入，最安全的轉場。',
      `.tr-fade .b { opacity: 0; transition: opacity .7s ease }
.tr-fade.on .b { opacity: 1 }`),
    scene('tr-dip', '先暗再亮', 'Dip to black', '中間經過一片黑，表示換了時間或地點。',
      `.tr-dip .b { opacity: 0; transition: opacity 0s .45s }
.tr-dip.on .b { opacity: 1 }
.tr-dip::after { content: ""; position: absolute; inset: 0; background: #000; opacity: 0 }
.tr-dip.on::after { animation: tr-dip .9s ease-in-out }
.tr-dip:not(.on)::after { animation: tr-dip2 .9s ease-in-out }
@keyframes tr-dip { 40%, 60% { opacity: 1 } }
@keyframes tr-dip2 { 40%, 60% { opacity: 1 } }`, { k: '黑 電影' }),
    scene('tr-push', '推走', 'Push', '新畫面把舊畫面推出去，適合上一頁、下一頁。',
      `.tr-push img { transition: transform .7s ${EASE} }
.tr-push .b { transform: translateX(100%) }
.tr-push.on .a { transform: translateX(-100%) }
.tr-push.on .b { transform: none }`, { k: '滑動 左右' }),
    scene('tr-cover', '蓋上來', 'Cover', '新畫面從下面蓋上來，舊畫面稍微縮小變暗。',
      `.tr-cover img { transition: transform .8s ${EASE}, filter .8s, border-radius .8s }
.tr-cover .b { transform: translateY(100%) }
.tr-cover.on .a { transform: scale(.88); filter: brightness(.5); border-radius: 24px }
.tr-cover.on .b { transform: none }`, { k: '手機 app 層疊', box: '; background: #000' }),
    scene('tr-wipe', '擦過去', 'Wipe', '像用布擦過去，露出下一張。',
      `.tr-wipe .b { clip-path: inset(0 0 0 100%); transition: clip-path .8s ${EASE} }
.tr-wipe.on .b { clip-path: inset(0) }`),
    scene('tr-diagonal', '斜切', 'Diagonal wipe', '斜斜地切過去，動感比較強。',
      `.tr-diagonal .b { clip-path: polygon(100% 0, 140% 0, 140% 100%, 140% 100%); transition: clip-path .9s ${EASE} }
.tr-diagonal.on .b { clip-path: polygon(-40% 0, 140% 0, 140% 100%, 0 100%) }`, { k: '運動 斜線' }),
    scene('tr-iris', '圓形打開', 'Circle reveal', '圓形從正中間往外打開。',
      `.tr-iris .b { clip-path: circle(0 at 50% 50%); transition: clip-path .9s ${EASE} }
.tr-iris.on .b { clip-path: circle(75% at 50% 50%) }`, { k: '深色切換 圓' }),
    scene('tr-curtain', '拉開布幕', 'Curtain', '從中間往左右兩邊打開，像舞台開場。',
      `.tr-curtain .b { clip-path: inset(0 50%); transition: clip-path .9s ${EASE} }
.tr-curtain.on .b { clip-path: inset(0) }`, { k: '舞台 開場' }),
    scene('tr-blinds', '百葉窗', 'Blinds', '一條一條同時打開。',
      `.tr-blinds .b {
  --w: 0%;
  -webkit-mask: linear-gradient(90deg, #000 var(--w), transparent 0) 0 0 / 12.5% 100%;
  mask: linear-gradient(90deg, #000 var(--w), transparent 0) 0 0 / 12.5% 100%;
  transition: --w .8s ${EASE};
}
.tr-blinds.on .b { --w: 101% }`, { pre: `@property --w { syntax: "<percentage>"; inherits: false; initial-value: 0% }\n`, k: '條紋 窗簾' }),
    scene('tr-dots', '圓點長大', 'Dot halftone', '滿版的小圓點一起長大，直到蓋滿。',
      `.tr-dots .b {
  --r: 0%;
  -webkit-mask: radial-gradient(circle, #000 var(--r), transparent calc(var(--r) + 1%)) 0 0 / 36px 36px;
  mask: radial-gradient(circle, #000 var(--r), transparent calc(var(--r) + 1%)) 0 0 / 36px 36px;
  transition: --r .9s ease-in-out;
}
.tr-dots.on .b { --r: 101% }`, { pre: `@property --r { syntax: "<percentage>"; inherits: false; initial-value: 0% }\n`, k: '網點 漫畫 普普' }),
    scene('tr-soft', '柔邊擦除', 'Soft gradient wipe', '邊緣是霧霧的，比一般擦除溫柔。',
      `.tr-soft .b {
  --s: -30%;
  -webkit-mask: linear-gradient(100deg, #000 var(--s), transparent calc(var(--s) + 30%));
  mask: linear-gradient(100deg, #000 var(--s), transparent calc(var(--s) + 30%));
  transition: --s 1.1s ease-in-out;
}
.tr-soft.on .b { --s: 100% }`, { pre: `@property --s { syntax: "<percentage>"; inherits: false; initial-value: -30% }\n`, k: '漸層 柔和' }),
    scene('tr-zoom', '穿過去', 'Zoom through', '鏡頭往前衝，穿過這張進到下一張。',
      `.tr-zoom img { transition: transform .8s ${EASE}, opacity .5s .1s }
.tr-zoom .b { transform: scale(.6); opacity: 0 }
.tr-zoom.on .a { transform: scale(2.4); opacity: 0 }
.tr-zoom.on .b { transform: none; opacity: 1 }`, { k: '鏡頭 放大', box: '; background: #000' }),
    scene('tr-blur', '糊掉再清楚', 'Blur dissolve', '先失焦、換圖、再對焦，像夢境或回憶。',
      `.tr-blur img { transition: opacity .8s, filter .8s, transform .8s }
.tr-blur .b { opacity: 0; filter: blur(24px); transform: scale(1.1) }
.tr-blur.on .a { filter: blur(24px); transform: scale(1.1) }
.tr-blur.on .b { opacity: 1; filter: none; transform: none }`, { k: '夢 回憶 失焦' }),
    scene('tr-flip', '翻面', 'Flip', '整個畫面翻到背面。',
      `.tr-flip img { backface-visibility: hidden; transition: transform .9s ${EASE} }
.tr-flip .b { transform: perspective(1200px) rotateY(180deg) }
.tr-flip.on .a { transform: perspective(1200px) rotateY(-180deg) }
.tr-flip.on .b { transform: perspective(1200px) }`, { k: '3D 翻轉', box: '; background: #111' }),
    scene('tr-cube', '立方體轉動', 'Cube rotate', '像轉動一個方塊，看到另一面。',
      `.tr-cube { perspective: 1000px }
.tr-cube img { transition: transform .9s ${EASE} }
.tr-cube .a { transform-origin: 100% 50% }
.tr-cube .b { transform-origin: 0 50%; transform: translateX(100%) rotateY(90deg) }
.tr-cube.on .a { transform: translateX(-100%) rotateY(-90deg) }
.tr-cube.on .b { transform: none }`, { k: '3D 方塊', box: '; background: #111' }),
    scene('tr-stairs', '階梯色塊', 'Staggered columns', '幾條色塊依序蓋上來再收走，品牌感很強。',
      `.tr-stairs .b { opacity: 0; transition: opacity 0s .6s }
.tr-stairs.on .b { opacity: 1 }
.tr-stairs i { position: absolute; top: 0; bottom: 0; left: calc(var(--i) * 20%); width: 20.5%; background: var(--link); transform: translateY(100%) }
.tr-stairs.on i { animation: tr-stairs 1.1s ${EASE} calc(var(--i) * 60ms) }
.tr-stairs:not(.on) i { animation: tr-stairs2 1.1s ${EASE} calc(var(--i) * 60ms) }
@keyframes tr-stairs { 45%, 55% { transform: none } to { transform: translateY(-100%) } }
@keyframes tr-stairs2 { 45%, 55% { transform: none } to { transform: translateY(-100%) } }`,
      { h: '\n  <i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i><i style="--i:3"></i><i style="--i:4"></i>', k: '品牌 色塊 作品集' })
  ].map(x => ({ ...x, j: SCENE_JS(x.id) })));

  /* 每個轉場的 JS 都一樣：點一下就切換 on */
  function SCENE_JS(id) {
    const f = root => {
      const box = root.querySelector('.' + id);
      box.addEventListener('click', () => box.classList.toggle('on'));
    };
    f.text = `const box = document.querySelector('.${id}');\nbox.addEventListener('click', () => box.classList.toggle('on'));`;
    return f;
  }

  add('page', [
    { id: 'tr-shared', n: '縮圖變大圖', e: 'Shared element (FLIP)', d: '點縮圖，它自己長成大圖，不會迷路。', k: '共享元素 相簿 展開 morph', toggle: 1, full: 1,
      h: `<div class="tr-shared"><img src="photo-3.svg" alt="咖啡杯"></div>`,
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
    { id: 'tr-native', n: '換頁不閃白', e: 'Cross-document view transition', d: '兩行 CSS，讓真的換網址時也有轉場。', k: '換頁 view transition 閃 MPA', toggle: 1, full: 1,
      h: `<div class="tr-native"><section>首頁</section><section>作品頁</section></div>`,
      s: `.tr-native { position: relative; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; overflow: hidden; cursor: pointer }
.tr-native section { position: absolute; inset: 18px; display: grid; place-items: center; border-radius: 22px; background: var(--card); font-size: 26px; font-weight: 700; transition: opacity .35s, transform .35s }
.tr-native section + section, .tr-native.on section { opacity: 0; transform: translateX(30px) }
.tr-native.on section { transform: translateX(-30px) }
.tr-native.on section + section { opacity: 1; transform: none }`,
      j: SCENE_JS('tr-native'),
      code: { css: `/* 兩個網頁都要放，而且要是同一個網站 */
@view-transition { navigation: auto }
::view-transition-old(root) { animation: vt-out .3s ease both }
::view-transition-new(root) { animation: vt-in .3s ease both }
@keyframes vt-out { to { opacity: 0; transform: translateX(-30px) } }
@keyframes vt-in { from { opacity: 0; transform: translateX(30px) } }

/* 兩頁都有的東西（例如封面圖）取同一個名字，就會自己移動過去 */
.cover { view-transition-name: cover }

@media (prefers-reduced-motion: reduce) {
  @view-transition { navigation: none }
}` },
      b: 'Chrome、Edge 與 Safari 支援；Firefox 對跨頁轉場的支援還不完整，會直接換頁，不影響使用。' }
  ]);

  /* ---------- 元件開合 ---------- */
  const BTN = 'padding: 11px 22px; border: 0; border-radius: 999px; background: var(--btn); color: var(--btn-ink); font: inherit; font-size: 15px; font-weight: 600; cursor: pointer;';
  add('open', [
    { id: 'op-accordion', n: '手風琴', e: 'Accordion', d: '點標題展開內容，常見問題最常用。', k: '展開 收合 FAQ 折疊', full: 1,
      h: `<div class="op-accordion">
  <button aria-expanded="false">可以改時間嗎？</button>
  <div><p>可以，前一天晚上八點前告訴我們就好。</p></div>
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
    { id: 'op-modal', n: '彈出視窗', e: 'Modal dialog', d: '背景變暗，視窗從中間放大出現。', k: '對話框 確認 popup', full: 1, toggle: 1,
      h: `<div class="op-modal">
  <button>刪除相簿</button>
  <div class="back"><div role="dialog" aria-label="確認"><b>確定要刪除嗎？</b><button>先不要</button></div></div>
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
      }, b: '正式網站建議外層用 <dialog> 和 showModal()，Esc 關閉和焦點會自動處理。' },
    { id: 'op-drawer', n: '側邊抽屜', e: 'Drawer', d: '從右邊滑出來，適合購物車和篩選。', k: '側欄 購物車 選單', full: 1, toggle: 1,
      h: `<div class="op-drawer"><button>打開購物車</button><aside><b>購物車</b><span>陶杯 × 1</span><button>關閉</button></aside></div>`,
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
    { id: 'op-sheet', n: '底部面板', e: 'Bottom sheet', d: '手機上從下面滑上來，拇指按得到。', k: '手機 選單 分享', full: 1, toggle: 1,
      h: `<div class="op-sheet"><button>分享</button><div><i></i><b>分享給朋友</b><button>複製連結</button></div></div>`,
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
    { id: 'op-menu', n: '下拉選單', e: 'Dropdown menu', d: '從按鈕底下長出來，選好就收起來。', k: '選單 導覽', toggle: 1,
      h: `<div class="op-menu"><button aria-expanded="false">排序方式 ▾</button><ul><li>最新</li><li>最多人喜歡</li><li>價格低到高</li></ul></div>`,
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
    { id: 'op-tabs', n: '分頁滑塊', e: 'Sliding tabs', d: '白色底塊滑到選中的分頁，位置關係很清楚。', k: '頁籤 切換 segmented',
      h: `<div class="op-tabs" style="--n:3">
  <button aria-pressed="true">全部</button><button aria-pressed="false">作品</button><button aria-pressed="false">文章</button>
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
    { id: 'op-carousel', n: '左右滑動相簿', e: 'Snap carousel', d: '手機可以直接滑，電腦按箭頭，不用套件。', k: '輪播 相簿 投影片 slider', full: 1,
      h: `<div class="op-carousel">
  <div><img src="photo-1.svg" alt="山"><img src="photo-2.svg" alt="夜景"><img src="photo-3.svg" alt="咖啡"><img src="photo-4.svg" alt="海邊"></div>
  <button aria-label="上一張">‹</button><button aria-label="下一張">›</button>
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
    { id: 'op-details', n: '看更多', e: 'Read more', d: '先露出一部分，按了再慢慢展開。', k: '展開 文章 interpolate-size', toggle: 1,
      h: `<div class="op-details"><p>這間小店在巷子裡開了很多年，每天早上七點開始烤麵包，下午三點通常就賣完了。如果想吃到剛出爐的，早一點來比較好。</p><button>看更多</button></div>`,
      s: `.op-details { width: 270px; font-size: 15px; interpolate-size: allow-keywords }
.op-details p { height: 72px; margin: 0; overflow: hidden; transition: height .4s cubic-bezier(.2,.7,.2,1) }
.op-details:not(.on) p { -webkit-mask: linear-gradient(#000 40%, transparent); mask: linear-gradient(#000 40%, transparent) }
.op-details.on p { height: auto }
.op-details button { margin-top: 6px; padding: 6px 0; border: 0; background: none; color: var(--link); font: inherit; font-weight: 600; cursor: pointer }`,
      j(root) {
        const box = root.querySelector('.op-details'), btn = box.querySelector('button');
        btn.addEventListener('click', () => { btn.textContent = box.classList.toggle('on') ? '收起來' : '看更多'; });
      }, b: '展開的動畫目前只有 Chrome、Edge 129 以上看得到，其他瀏覽器會直接展開。' }
  ]);
}
