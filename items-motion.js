/* 動畫：進場、強調、文字、滑過與點擊、捲動、載入與狀態
   每一筆：id（也是 class 名稱）、n 中文名、e 英文術語、d 說明、k 搜尋用的別名、h HTML、s CSS、j JS（root 就是 document）
   once 播一次、loop 一直動、auto 自動播放的 JS（減少動態時不執行）、toggle 點一下切換、w:'scroll' 放在可捲動的框裡、b 瀏覽器支援 */
window.LIB = window.LIB || [];
{
  const add = (c, list) => list.forEach(x => LIB.push(Object.assign({ c }, x)));
  const OUT = 'cubic-bezier(.2,.7,.2,1)';

  /* ---------- 進場 ---------- */
  add('enter', [
    ['fade-in', '淡入', 'Fade in', '慢慢出現，最安靜的進場。', 'opacity:0', '.8s', 'ease-out'],
    ['fade-up', '淡入上移', 'Fade up', '一邊出現一邊往上浮，標題和卡片都適合。', 'opacity:0;transform:translateY(28px)', '.8s', OUT],
    ['fade-down', '淡入下移', 'Fade down', '從上面落下來，適合導覽列和通知。', 'opacity:0;transform:translateY(-28px)', '.8s', OUT],
    ['slide-left', '從左滑入', 'Slide in left', '從左邊滑進來，適合圖文並排的左半邊。', 'opacity:0;transform:translateX(-90px)', '.8s', OUT],
    ['slide-right', '從右滑入', 'Slide in right', '從右邊滑進來，和從左滑入成對使用。', 'opacity:0;transform:translateX(90px)', '.8s', OUT],
    ['zoom-in', '放大進場', 'Zoom in', '由小變大，把注意力帶到中間。', 'opacity:0;transform:scale(.6)', '.6s', OUT],
    ['zoom-out', '縮小落定', 'Zoom out', '由大縮回原位，像鏡頭拉遠。', 'opacity:0;transform:scale(1.5)', '.7s', OUT],
    ['blur-in', '由糊變清楚', 'Blur in', '像對焦一樣變清楚，適合照片和大標題。', 'opacity:0;filter:blur(18px)', '.9s', 'ease-out'],
    ['flip-x', '上下翻入', 'Flip in X', '沿水平軸翻進來，有立體感。', 'opacity:0;transform:perspective(600px) rotateX(-90deg)', '.8s', OUT],
    ['flip-y', '左右翻入', 'Flip in Y', '沿垂直軸翻進來，像翻一張卡。', 'opacity:0;transform:perspective(600px) rotateY(90deg)', '.8s', OUT],
    ['rotate-in', '旋轉進場', 'Rotate in', '轉一點角度再擺正，比較活潑。', 'opacity:0;transform:rotate(-25deg) scale(.8)', '.7s', OUT],
    ['clip-up', '由下揭開', 'Clip reveal', '內容不動，像拉開布幕一樣露出來。', 'clip-path:inset(100% 0 0 0 round 22px)', '.9s', OUT],
    ['iris-in', '圓形展開', 'Iris in', '從中間的圓往外打開。', 'clip-path:circle(0 at 50% 50%)', '.9s', OUT]
  ].map(([id, n, e, d, from, t, z]) => ({
    id, n, e, d, once: 1, tile: 1, h: `<div class="${id}">你的內容</div>`,
    b: id === 'slide-right' || id === 'zoom-out' ? '播放時會短暫超出畫面，外層請加上 overflow-x: clip，才不會出現左右捲軸。' : '',
    s: `.${id} {\n  animation: ${id} ${t} ${z} both;\n}\n@keyframes ${id} {\n  from { ${from.replace(/;/g, '; ')} }\n}`
  })));
  add('enter', [
    { id: 'bounce-in', n: '彈跳進場', e: 'Bounce in', d: '跳出來再彈幾下，適合徽章和慶祝畫面。', k: '可愛 活潑', once: 1, tile: 1, h: `<div class="bounce-in">你的內容</div>`,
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
    { id: 'spring-pop', n: '彈簧彈出', e: 'Spring pop', d: '用 linear() 描出真的彈簧曲線，比一般彈跳自然。', k: '果凍 物理', once: 1, tile: 1, h: `<div class="spring-pop">你的內容</div>`,
      s: `.spring-pop {
  animation: spring-pop .9s linear(0, .25 5%, .9 14%, 1.22 22%, 1.24 26%, 1.02 38%, .94 46%, .96 54%, 1.01 66%, 1.01 76%, 1) both;
}
@keyframes spring-pop {
  from { transform: scale(0) }
}` },
    { id: 'drop-in', n: '掉下來', e: 'Drop in', d: '從上面掉下來，落地時壓扁一下。', k: '重力 可愛', once: 1, tile: 1, h: `<div class="drop-in">你的內容</div>`,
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
    { id: 'stagger', n: '一個接一個', e: 'Staggered list', d: '清單依序進場，每一項慢一點點。', k: '錯開 清單 卡片 依序', once: 1,
      h: `<ul class="stagger">
  <li>先畫草圖</li>
  <li>再挑顏色</li>
  <li>最後加動畫</li>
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

  /* ---------- 強調 ---------- */
  add('attn', [
    ['pulse', '脈動', 'Pulse', '輕輕放大縮小，提醒這裡可以按。', '50% { transform: scale(1.08) }', '1.6s', 1],
    ['float', '漂浮', 'Float', '緩慢上下飄，適合插圖和手機畫面。', '50% { transform: translateY(-12px) }', '4s', 1],
    ['shake', '左右搖頭', 'Shake', '快速左右晃，填錯或不允許時用。', '20%, 60% { transform: translateX(-10px) }\n  40%, 80% { transform: translateX(10px) }', '.45s'],
    ['wiggle', '歪頭', 'Wiggle', '左右歪一歪，像在打招呼。', '25% { transform: rotate(-9deg) }\n  75% { transform: rotate(9deg) }', '.5s'],
    ['jelly', '果凍', 'Jelly', '壓扁又拉長，按下後的回饋很好用。', '25% { transform: scale(1.2,.8) }\n  50% { transform: scale(.88,1.12) }\n  75% { transform: scale(1.05,.95) }', '.6s'],
    ['heartbeat', '心跳', 'Heartbeat', '連跳兩下再休息，適合收藏和按讚。', '14%, 42% { transform: scale(1.18) }\n  28%, 70% { transform: scale(1) }', '1.5s', 1],
    ['hop', '跳一下', 'Hop', '往上跳再落地，適合吉祥物和圖示。', '20% { transform: scale(1.1,.88) }\n  50% { transform: translateY(-34px) scale(.95,1.06) }\n  80% { transform: scale(1.08,.9) }', '.7s'],
    ['swing', '吊牌擺動', 'Swing', '像掛著的吊牌，從上方擺動。', '20% { transform: rotate(14deg) }\n  40% { transform: rotate(-10deg) }\n  60% { transform: rotate(6deg) }\n  80% { transform: rotate(-3deg) }', '1s'],
    ['tada', '登登', 'Tada', '縮一下再放大搖晃，適合宣布好消息。', '15% { transform: scale(.9) rotate(-4deg) }\n  35%, 65% { transform: scale(1.12) rotate(4deg) }\n  50%, 80% { transform: scale(1.12) rotate(-4deg) }', '.9s']
  ].map(([id, n, e, d, f, t, loop]) => ({
    id, n, e, d, tile: 1, once: loop ? 0 : 1, loop, k: '強調 提醒 注意', h: `<div class="${id}">你的內容</div>`,
    s: `.${id} {\n${id === 'swing' ? '  transform-origin: 50% 0;\n' : ''}  animation: ${id} ${t} ease-in-out${loop ? ' infinite' : ''};\n}\n@keyframes ${id} {\n  ${f}\n}`
  })));
  add('attn', [
    { id: 'ping', n: '擴散光圈', e: 'Ping ring', d: '小圓點往外擴散，表示「正在進行」或「有新的」。', k: '通知 線上 直播', loop: 1,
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

  /* ---------- 文字 ---------- */
  const T = 'font-size: 34px; font-weight: 700; letter-spacing: -.02em; line-height: 1.25;';
  add('text', [
    { id: 'typewriter', n: '打字機', e: 'Typewriter', d: '一個字一個字打出來，後面有游標。', k: '打字 游標', once: 1, auto: 1,
      h: `<p class="typewriter">你好，歡迎光臨</p>`,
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
    { id: 'char-rise', n: '逐字升起', e: 'Split text reveal', d: '每個字從底線下面升上來，大標題最好看。', k: '拆字 標題', once: 1, auto: 1,
      h: `<h2 class="char-rise">今天想做什麼</h2>`,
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
    { id: 'word-blur', n: '逐詞對焦', e: 'Blur word reveal', d: '一個詞一個詞變清楚，適合一句話的引言。', k: '模糊 引言', once: 1,
      h: `<p class="word-blur"><span>把想法</span><span>變成</span><span>真的東西</span></p>`,
      s: `.word-blur { width: fit-content; margin: 0; ${T} }
.word-blur span { display: inline-block; animation: word-blur .8s ease-out both }
.word-blur span:nth-child(2) { animation-delay: .25s }
.word-blur span:nth-child(3) { animation-delay: .5s }
@keyframes word-blur { from { opacity: 0; filter: blur(12px) } }` },
    { id: 'text-flow', n: '流動漸層字', e: 'Animated gradient text', d: '顏色在字裡慢慢流動，一頁用一次就好。', k: '彩色 漸層', loop: 1,
      h: `<h2 class="text-flow">夏天的海</h2>`,
      s: `.text-flow {
  width: fit-content;
  margin: 0; ${T}
  background: linear-gradient(90deg, #0a84c6, #14a58d, #e5734a, #0a84c6) 0 0 / 300% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: text-flow 6s linear infinite;
}
@keyframes text-flow { to { background-position: -300% 0 } }` },
    { id: 'text-shine', n: '掃光字', e: 'Text shimmer', d: '一道光掃過文字，表示「正在想」或「處理中」。', k: '閃光 思考 載入', loop: 1,
      h: `<p class="text-shine">正在幫你整理</p>`,
      s: `.text-shine {
  width: fit-content;
  margin: 0; font-size: 24px; font-weight: 600;
  background: linear-gradient(100deg, var(--ink-3) 40%, var(--ink) 50%, var(--ink-3) 60%) 100% 0 / 250% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: text-shine 2.2s linear infinite;
}
@keyframes text-shine { to { background-position: -50% 0 } }` },
    { id: 'marker', n: '螢光筆', e: 'Highlighter sweep', d: '像用螢光筆畫過重點，由左到右。', k: '重點 標記 黃色', once: 1,
      h: `<p class="marker">這句話<mark>最重要</mark></p>`,
      s: `.marker { width: fit-content; margin: 0; ${T} }
.marker mark {
  color: inherit; background: linear-gradient(#ffd84d, #ffd84d) 0 88% / 100% 42% no-repeat;
  animation: marker .8s .3s cubic-bezier(.6,0,.2,1) both;
}
@keyframes marker { from { background-size: 0 42% } }` },
    { id: 'draw-line', n: '手繪底線', e: 'Drawn underline', d: '一條手繪線畫在字下面，親切又有重點。', k: '畫線 手寫', once: 1,
      h: `<h2 class="draw-line">慢慢來
  <svg viewBox="0 0 200 16" aria-hidden="true"><path pathLength="1" d="M4 11C46 3 88 4 118 8s52 5 78-3"/></svg>
</h2>`,
      s: `.draw-line { width: fit-content; position: relative; margin: 0; ${T} }
.draw-line svg { position: absolute; left: 0; top: 96%; width: 100%; overflow: visible }
.draw-line path {
  fill: none; stroke: var(--link); stroke-width: 5; stroke-linecap: round;
  stroke-dasharray: 1; animation: draw-line .9s .3s ease-out both;
}
@keyframes draw-line { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }` },
    { id: 'scramble', n: '亂碼解碼', e: 'Text scramble', d: '先是亂碼，再一格一格變成正確的字。', k: '駭客 科技 解密', once: 1, auto: 1,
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
    { id: 'word-swap', n: '輪流換字', e: 'Rotating words', d: '同一句話只換一個詞，一次講完好幾個重點。', k: '切換 輪播 標語', loop: 1,
      h: `<p class="word-swap">我想做
  <span><i>網站</i><i>機器人</i><i>小遊戲</i><i>網站</i></span>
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
    { id: 'count-up', n: '數字往上跳', e: 'Count up', d: '數字從 0 跑到目標值，適合成果和統計。', k: '統計 計數', once: 1, auto: 1,
      h: `<p class="count-up"><b data-to="1280">1,280</b><span>杯咖啡</span></p>`,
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
    { id: 'text-wave', n: '波浪字', e: 'Wave text', d: '每個字輪流跳起來，像波浪。', k: '可愛 跳動', loop: 1,
      h: `<p class="text-wave"><i>一</i><i>起</i><i>來</i><i>玩</i><i>吧</i></p>`,
      s: `.text-wave { width: fit-content; margin: 0; ${T} }
.text-wave i { display: inline-block; font-style: normal; animation: text-wave 1.8s ease-in-out infinite }
.text-wave i:nth-child(2) { animation-delay: .1s }
.text-wave i:nth-child(3) { animation-delay: .2s }
.text-wave i:nth-child(4) { animation-delay: .3s }
.text-wave i:nth-child(5) { animation-delay: .4s }
@keyframes text-wave { 0%, 45%, 100% { transform: none } 20% { transform: translateY(-14px) } }` },
    { id: 'text-fill', n: '空心字填色', e: 'Outline fill text', d: '滑過去時，顏色從左邊填滿空心字。', k: '描邊 選單 滑過',
      h: `<a class="text-fill" href="#">滑過來看</a>`,
      s: `.text-fill {
  ${T} font-size: 42px; text-decoration: none; color: transparent;
  -webkit-text-stroke: 1.5px var(--ink);
  background: linear-gradient(var(--ink), var(--ink)) 0 0 / 0 100% no-repeat;
  -webkit-background-clip: text; background-clip: text;
  transition: background-size .6s cubic-bezier(.2,.7,.2,1);
}
.text-fill:hover, .text-fill:focus-visible { background-size: 100% 100% }` },
    { id: 'glitch', n: '故障字', e: 'Glitch text', d: '紅藍錯位的訊號不良感，電玩和科技主題適合。', k: '電玩 雜訊 科技', loop: 1,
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
    { id: 'marquee', n: '跑馬燈', e: 'Marquee', d: '一行大字一直往左跑，滑過去會停。', k: '捲動 滾動 橫幅', loop: 1, full: 1,
      h: `<div class="marquee">
  <div>新品上市・免費試喝・週末市集・</div>
  <div aria-hidden="true">新品上市・免費試喝・週末市集・</div>
</div>`,
      s: `.marquee { display: flex; width: 100%; overflow: hidden; white-space: nowrap; font-size: 38px; font-weight: 700 }
.marquee div { flex: none; animation: marquee 12s linear infinite }
.marquee:hover div { animation-play-state: paused }
@keyframes marquee { to { transform: translateX(-100%) } }` },
    { id: 'text-photo', n: '照片填字', e: 'Image text mask', d: '把照片裝進字裡，字越粗越清楚。', k: '圖片 遮罩 文字', loop: 1,
      h: `<h2 class="text-photo">SUMMER</h2>`,
      s: `.text-photo {
  width: fit-content;
  margin: 0; font-size: 72px; font-weight: 900; line-height: 1; letter-spacing: -.03em;
  background: url(photo-4.svg) 50% 60% / 130%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: text-photo 10s ease-in-out infinite alternate;
}
@keyframes text-photo { to { background-position: 90% 80% } }` },
    { id: 'weight-wave', n: '粗細呼吸', e: 'Variable font motion', d: '字的粗細輪流變化，要用可變字型。', k: '字重 可變字體', loop: 1,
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
      b: '字型要載入整段粗細，例如 Google Fonts 的 Noto Sans TC:wght@100..900。' }
  ]);

  /* ---------- 滑過與點擊 ---------- */
  const BTN = 'padding: 13px 26px; border: 0; border-radius: 999px; font: inherit; font-size: 16px; font-weight: 600; cursor: pointer;';
  add('hover', [
    { id: 'lift', n: '卡片浮起', e: 'Hover lift', d: '滑過時往上浮、影子變深，最常用的卡片效果。', k: '卡片 陰影',
      h: `<article class="lift"><b>手沖咖啡</b><span>滑過來看看</span></article>`,
      s: `.lift {
  width: fit-content;
  display: grid; gap: 2px; padding: 24px 30px; border-radius: 22px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033;
  box-shadow: 0 1px 2px #0000000a, 0 14px 34px -14px #00000029;
  transition: transform .35s cubic-bezier(.2,.7,.2,1), box-shadow .35s;
}
.lift span { color: var(--ink-2); font-size: 14px }
.lift:hover { transform: translateY(-6px); box-shadow: 0 2px 4px #0000000d, 0 26px 50px -18px #00000052 }` },
    { id: 'btn-sweep', n: '填色按鈕', e: 'Fill sweep button', d: '顏色從左邊掃進來填滿按鈕。', k: '按鈕 填滿',
      h: `<button class="btn-sweep">立即預約</button>`,
      s: `.btn-sweep {
  ${BTN}
  color: var(--ink); box-shadow: inset 0 0 0 2px var(--ink);
  background: linear-gradient(var(--ink), var(--ink)) 0 0 / 0 100% no-repeat;
  transition: background-size .4s cubic-bezier(.2,.7,.2,1), color .25s;
}
.btn-sweep:hover, .btn-sweep:focus-visible { background-size: 100% 100%; color: var(--card) }` },
    { id: 'link-line', n: '底線滑入', e: 'Sliding underline', d: '底線從左邊長出來，離開時往右收。', k: '連結 選單 導覽',
      h: `<a class="link-line" href="#">關於我們</a>`,
      s: `.link-line {
  color: var(--ink); font-size: 24px; font-weight: 600; text-decoration: none; padding-bottom: 4px;
  background: linear-gradient(currentColor, currentColor) 100% 100% / 0 2px no-repeat;
  transition: background-size .35s cubic-bezier(.2,.7,.2,1);
}
.link-line:hover, .link-line:focus-visible { background-position: 0 100%; background-size: 100% 2px }` },
    { id: 'btn-arrow', n: '箭頭前進', e: 'Arrow nudge', d: '滑過時箭頭往前走一步，暗示會去下一頁。', k: '按鈕 箭頭',
      h: `<button class="btn-arrow">看看作品 <span>→</span></button>`,
      s: `.btn-arrow { ${BTN} background: var(--btn); color: var(--btn-ink) }
.btn-arrow span { display: inline-block; margin-left: 4px; transition: transform .25s cubic-bezier(.2,.7,.2,1) }
.btn-arrow:hover span, .btn-arrow:focus-visible span { transform: translateX(7px) }` },
    { id: 'btn-press', n: '立體按下去', e: '3D press button', d: '有厚度的按鈕，按下去會陷下去。', k: '按鈕 遊戲 立體',
      h: `<button class="btn-press">開始遊戲</button>`,
      s: `.btn-press {
  ${BTN} border-radius: 16px;
  background: #ffc83d; color: #3b2a00; box-shadow: 0 7px 0 #c98f00;
  transition: transform .1s, box-shadow .1s;
}
.btn-press:active { transform: translateY(6px); box-shadow: 0 1px 0 #c98f00 }` },
    { id: 'btn-ripple', n: '水波紋', e: 'Ripple', d: '從點下去的位置擴散出一圈水波。', k: '按鈕 Material 漣漪',
      h: `<button class="btn-ripple">點我一下</button>`,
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
    { id: 'btn-shine', n: '反光掃過', e: 'Shine sweep', d: '滑過時一道亮光斜斜掃過按鈕。', k: '按鈕 閃光',
      h: `<button class="btn-shine">加入會員</button>`,
      s: `.btn-shine { ${BTN} position: relative; overflow: hidden; background: var(--link); color: #fff }
.btn-shine::after {
  content: ""; position: absolute; inset: 0; transform: translateX(-120%) skewX(-20deg);
  background: linear-gradient(90deg, transparent, #ffffff80, transparent);
}
.btn-shine:hover::after, .btn-shine:focus-visible::after { transform: translateX(120%) skewX(-20deg); transition: transform .7s }` },
    { id: 'magnetic', n: '磁鐵按鈕', e: 'Magnetic button', d: '滑鼠靠近時，按鈕會被吸過去一點。', k: '按鈕 吸附 滑鼠',
      h: `<div class="magnetic"><button>靠近我</button></div>`,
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
    { id: 'tilt', n: '立體傾斜', e: '3D tilt card', d: '卡片跟著滑鼠傾斜，像拿在手上看。', k: '卡片 3D 視差',
      h: `<div class="tilt"><img src="photo-1.svg" alt="山景"></div>`,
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
    { id: 'spotlight', n: '聚光燈卡片', e: 'Spotlight card', d: '一圈光跟著滑鼠走，深色卡片特別明顯。', k: '卡片 光 滑鼠',
      h: `<div class="spotlight"><b>移動滑鼠</b><span>光會跟著你走</span></div>`,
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
    { id: 'border-spin', n: '光繞著邊框跑', e: 'Rotating gradient border', d: '一道光沿著外框繞圈，標示推薦方案。', k: '邊框 漸層 發光', loop: 1,
      h: `<div class="border-spin">推薦方案</div>`,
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
    { id: 'like-pop', n: '按讚爆開', e: 'Like burst', d: '按下愛心會彈起來，旁邊噴出小點。', k: '愛心 收藏 讚',
      h: `<button class="like-pop" aria-pressed="false" aria-label="喜歡">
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
    { id: 'burger', n: '選單變叉叉', e: 'Hamburger to X', d: '三條線變成叉叉，手機選單必備。', k: '漢堡 選單 關閉',
      h: `<button class="burger" aria-expanded="false" aria-label="選單"><i></i><i></i><i></i></button>`,
      s: `.burger { display: grid; gap: 8px; padding: 18px; border: 0; border-radius: 18px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033; cursor: pointer }
.burger i { width: 38px; height: 4px; border-radius: 2px; background: var(--ink); transition: transform .3s cubic-bezier(.2,.7,.2,1), opacity .2s }
.burger[aria-expanded=true] i:nth-child(1) { transform: translateY(12px) rotate(45deg) }
.burger[aria-expanded=true] i:nth-child(2) { opacity: 0 }
.burger[aria-expanded=true] i:nth-child(3) { transform: translateY(-12px) rotate(-45deg) }`,
      j(root) {
        const btn = root.querySelector('.burger');
        btn.addEventListener('click', () => btn.setAttribute('aria-expanded', btn.getAttribute('aria-expanded') !== 'true'));
      } },
    { id: 'switch', n: '開關', e: 'Toggle switch', d: '圓鈕滑到另一邊，按住時稍微拉長。', k: '切換 設定 深色',
      h: `<label class="switch"><input type="checkbox" checked><span></span>接收通知</label>`,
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
    { id: 'flip-card', n: '翻面卡片', e: 'Flip card', d: '滑過或點一下翻到背面，適合單字卡和介紹。', k: '卡片 翻轉 3D',
      h: `<button class="flip-card"><span><b>正面</b><b>背面的內容</b></span></button>`,
      s: `.flip-card { width: 210px; height: 130px; padding: 0; border: 0; background: none; font: inherit; perspective: 800px; cursor: pointer }
.flip-card span { display: grid; height: 100%; transform-style: preserve-3d; transition: transform .7s cubic-bezier(.2,.7,.2,1) }
.flip-card b {
  grid-area: 1/1; display: grid; place-items: center; border-radius: 22px;
  background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033; color: var(--ink); backface-visibility: hidden;
}
.flip-card b + b { transform: rotateY(180deg); background: var(--btn); color: var(--btn-ink) }
.flip-card:hover span, .flip-card:focus-visible span { transform: rotateY(180deg) }` },
    { id: 'dim-others', n: '其他變淡', e: 'Dim siblings', d: '滑到哪一個，其他的就變淡，焦點很清楚。', k: '清單 has 聚焦',
      h: `<ul class="dim-others"><li>義式濃縮</li><li>拿鐵</li><li>手沖</li></ul>`,
      s: `.dim-others { width: fit-content; margin: 0; padding: 0; list-style: none; font-size: 26px; font-weight: 700; text-align: center }
.dim-others li { padding: 4px 30px; transition: opacity .25s, transform .25s }
.dim-others:has(li:hover) li:not(:hover) { opacity: .28 }
.dim-others li:hover { transform: scale(1.06) }` },
    { id: 'tooltip', n: '提示泡泡', e: 'Tooltip', d: '滑過時跳出一句說明，鍵盤也看得到。', k: '說明 泡泡 提示',
      h: `<button class="tooltip" data-tip="會寄到你的信箱">寄給我</button>`,
      s: `.tooltip { ${BTN} position: relative; background: var(--btn); color: var(--btn-ink) }
.tooltip::after {
  content: attr(data-tip); position: absolute; left: 50%; bottom: calc(100% + 10px);
  padding: 7px 13px; border-radius: 12px; background: var(--card); color: var(--ink); font-size: 14px; white-space: nowrap;
  box-shadow: 0 8px 24px -8px #00000059;
  opacity: 0; transform: translate(-50%, 6px) scale(.94); transition: opacity .18s, transform .25s cubic-bezier(.2,1.5,.4,1);
}
.tooltip:hover::after, .tooltip:focus-visible::after { opacity: 1; transform: translate(-50%, 0) }` },
    { id: 'copy-done', n: '複製變打勾', e: 'Copy feedback', d: '按下後文字換成「好了」，過一下再變回來。', k: '複製 成功 回饋',
      h: `<button class="copy-done"><span>複製連結</span><span>✓ 好了</span></button>`,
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

  /* ---------- 捲動 ---------- */
  const SD = 'Chrome、Edge 115、Safari 26、Firefox 159（2026 年 10 月）起支援；更舊的瀏覽器會直接顯示內容，不影響閱讀。';
  add('scroll', [
    { id: 'sc-reveal', n: '捲到才浮現', e: 'Reveal on scroll', d: '內容捲進畫面時浮上來，不用寫 JavaScript。', k: '出現 進場 view',
      h: `<div class="sc-reveal">第一段</div>
<div class="sc-reveal">第二段</div>
<div class="sc-reveal">第三段</div>`,
      s: `.sc-reveal {
  display: grid; place-items: center; min-height: 110px; margin: 14px 24px; border-radius: 22px;
  background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033; font-weight: 700;
  animation: sc-reveal linear both; animation-timeline: view(); animation-range: entry 0% entry 90%;
}
@keyframes sc-reveal { from { opacity: 0; transform: translateY(50px) scale(.94) } }`, b: SD },
    { id: 'sc-progress', n: '閱讀進度條', e: 'Scroll progress bar', d: '上方的線會隨著捲動變長，適合長文章。', k: '進度 文章',
      h: `<div class="sc-progress"></div>
<article style="padding:24px">長文章的內容放在這裡。讀到哪裡，上面的線就走到哪裡。</article>`,
      s: `.sc-progress {
  position: sticky; top: 0; z-index: 9; height: 6px; background: var(--link); transform-origin: 0 50%;
  animation: sc-progress linear both; animation-timeline: scroll();
}
@keyframes sc-progress { from { transform: scaleX(0) } }`, b: SD, bare: 1 },
    { id: 'sc-parallax', n: '視差捲動', e: 'Parallax', d: '背景比文字動得慢，畫面有前後距離感。', k: '深度 背景 圖片',
      h: `<section class="sc-parallax"><img src="photo-1.svg" alt=""><h2>走進山裡</h2></section>`,
      s: `.sc-parallax { position: relative; display: grid; place-items: center; height: 85vh; overflow: hidden; view-timeline: --sec }
.sc-parallax img {
  position: absolute; inset: -30% 0; width: 100%; height: 160%; object-fit: cover;
  animation: sc-parallax linear both; animation-timeline: --sec;
}
.sc-parallax h2 { position: relative; margin: 0; color: #fff; font-size: 40px; text-shadow: 0 2px 18px #00000080 }
@keyframes sc-parallax { from { transform: translateY(-17%) } to { transform: translateY(17%) } }`, b: SD },
    { id: 'sc-stack', n: '卡片疊起來', e: 'Sticky stacking cards', d: '卡片一張一張黏在上面疊起來，適合講步驟。', k: '堆疊 步驟 sticky',
      h: `<div class="sc-stack">
  <section style="background:#bfe3ff">一、想清楚</section>
  <section style="background:#ffe08a">二、做出來</section>
  <section style="background:#ffc2b4">三、給人用</section>
</div>`,
      s: `.sc-stack { padding: 0 24px }
.sc-stack section {
  position: sticky; top: 16px; display: grid; place-items: center; height: 64vh; margin-bottom: 24vh;
  border-radius: 22px; color: #1d1d1f; font-size: 24px; font-weight: 700; box-shadow: 0 -8px 24px -12px #00000040;
}
.sc-stack section:nth-child(2) { top: 30px }
.sc-stack section:nth-child(3) { top: 44px }` },
    { id: 'sc-side', n: '往下捲變橫移', e: 'Horizontal scroll section', d: '往下捲時畫面往旁邊走，像翻一卷膠卷。', k: '橫向 水平 作品集',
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
    { id: 'sc-words', n: '文字隨捲動變亮', e: 'Scroll text fill', d: '捲到哪，字就亮到哪，讓人慢慢讀。', k: '逐字 點亮 閱讀',
      h: `<p class="sc-words">好的動畫不會搶戲，它只是讓人知道，下一步該看哪裡。</p>`,
      s: `.sc-words { margin: 0; padding: 24px 28px; color: var(--ink); font-size: 28px; font-weight: 700; line-height: 1.5 }
/* 不支援或不想看動畫時，就是一般的深色字 */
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
    { id: 'sc-grow', n: '圖片放大到滿版', e: 'Scale to full bleed', d: '小圖越捲越大，最後占滿整個寬度。', k: '圖片 滿版 放大',
      h: `<div class="sc-grow"><img src="photo-2.svg" alt="夜景"></div>`,
      s: `.sc-grow { view-timeline: --grow }
.sc-grow img {
  display: block; width: 100%; height: 90vh; object-fit: cover;
  animation: sc-grow linear both; animation-timeline: --grow; animation-range: entry 10% cover 50%;
}
@keyframes sc-grow { from { clip-path: inset(18% 26% round 28px) } to { clip-path: inset(0 round 0) } }`, b: SD },
    { id: 'sc-shrink', n: '標題列縮小', e: 'Shrinking header', d: '一開始標題很大，往下捲就縮成窄窄一條。', k: '導覽列 sticky 頁首',
      h: `<header class="sc-shrink">小島日記</header>
<article style="padding:20px 24px">往下捲，標題會變小並留在上面。</article>`,
      s: `.sc-shrink {
  position: sticky; top: 0; z-index: 2; padding: 34px 24px; background: var(--card); font-size: 34px; font-weight: 700; line-height: 1.2;
  animation: sc-shrink linear both; animation-timeline: scroll(); animation-range: 0 140px;
}
@keyframes sc-shrink { to { padding-block: 10px; font-size: 18px; box-shadow: 0 8px 20px -14px #00000080 } }`, b: SD, bare: 1 },
    { id: 'sc-snap', n: '一頁一頁停', e: 'Scroll snap', d: '捲動會自動停在整頁的位置，像看簡報。', k: '吸附 整頁 簡報',
      h: `<div class="sc-snap">
  <section style="background:#bfe3ff">第一頁</section>
  <section style="background:#ffe08a">第二頁</section>
  <section style="background:#ffc2b4">第三頁</section>
</div>`,
      s: `.sc-snap { height: 100vh; overflow-y: auto; scroll-snap-type: y mandatory }
.sc-snap section {
  display: grid; place-items: center; height: 100%; scroll-snap-align: start;
  color: #1d1d1f; font-size: 28px; font-weight: 700;
}`, bare: 1, own: 1 }
  ].map(x => ({ w: 'scroll', ...x })));

  /* ---------- 載入與狀態 ---------- */
  add('load', [
    { id: 'ld-ring', n: '轉圈圈', e: 'Spinner', d: '最常見的等待圖示，等 1 秒以上才需要。', k: '載入 等待', loop: 1, h: `<div class="ld-ring" role="status" aria-label="載入中"></div>`,
      s: `.ld-ring {
  width: 54px; height: 54px; border: 5px solid var(--line); border-top-color: var(--ink); border-radius: 50%;
  animation: ld-ring .8s linear infinite;
}
@keyframes ld-ring { to { transform: rotate(1turn) } }` },
    { id: 'ld-dots', n: '三個點', e: 'Bouncing dots', d: '三個點輪流跳，像對方正在打字。', k: '輸入中 聊天', loop: 1, h: `<div class="ld-dots" role="status" aria-label="輸入中"><i></i><i></i><i></i></div>`,
      s: `.ld-dots { width: fit-content; display: flex; gap: 8px; padding: 20px 22px; border-radius: 26px 26px 26px 8px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033 }
.ld-dots i { width: 13px; height: 13px; border-radius: 50%; background: var(--ink-2); animation: ld-dots 1.2s ease-in-out infinite }
.ld-dots i:nth-child(2) { animation-delay: .15s }
.ld-dots i:nth-child(3) { animation-delay: .3s }
@keyframes ld-dots { 0%, 60%, 100% { transform: none; opacity: .5 } 30% { transform: translateY(-9px); opacity: 1 } }` },
    { id: 'ld-bars', n: '音量條', e: 'Equalizer bars', d: '高高低低的長條，適合音樂和錄音。', k: '音樂 錄音 聲音', loop: 1, h: `<div class="ld-bars" role="status" aria-label="播放中"><i></i><i></i><i></i><i></i><i></i></div>`,
      s: `.ld-bars { width: fit-content; display: flex; align-items: center; gap: 6px; height: 60px }
.ld-bars i { width: 9px; height: 100%; border-radius: 5px; background: var(--ink); animation: ld-bars .9s ease-in-out infinite alternate }
.ld-bars i:nth-child(2) { animation-delay: -.7s }
.ld-bars i:nth-child(3) { animation-delay: -.35s }
.ld-bars i:nth-child(4) { animation-delay: -.55s }
.ld-bars i:nth-child(5) { animation-delay: -.2s }
@keyframes ld-bars { from { transform: scaleY(.2) } }` },
    { id: 'ld-skeleton', n: '骨架屏', e: 'Skeleton screen', d: '先顯示灰色的形狀，內容來了再換上去。', k: '載入 佔位 灰色', loop: 1,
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
    { id: 'ld-line', n: '不定進度線', e: 'Indeterminate bar', d: '不知道要等多久時，用一條來回跑的線。', k: '進度 頁首', loop: 1, h: `<div class="ld-line" role="progressbar" aria-label="載入中"></div>`,
      s: `.ld-line { position: relative; width: 240px; height: 6px; border-radius: 3px; overflow: hidden; background: var(--line) }
.ld-line::after { content: ""; position: absolute; inset: 0; width: 40%; border-radius: 3px; background: var(--link); animation: ld-line 1.4s ease-in-out infinite }
@keyframes ld-line { from { transform: translateX(-110%) } to { transform: translateX(260%) } }` },
    { id: 'ld-percent', n: '圓形百分比', e: 'Progress ring', d: '知道進度時用這個，數字和圓圈一起走。', k: '進度 圓環 上傳', once: 1, h: `<div class="ld-percent"><b>72%</b></div>`,
      s: `@property --p { syntax: "<percentage>"; inherits: true; initial-value: 72% }
.ld-percent {
  --p: 72%; display: grid; place-items: center; width: 116px; aspect-ratio: 1; border-radius: 50%; font-size: 24px;
  background: radial-gradient(closest-side, var(--card) 82%, transparent 83%), conic-gradient(var(--link) var(--p), var(--line) 0);
  animation: ld-percent 1.4s cubic-bezier(.2,.7,.2,1);
}
@keyframes ld-percent { from { --p: 0% } }` },
    { id: 'ld-morph', n: '方塊變形', e: 'Morphing shape', d: '圓形和方形來回變，比轉圈圈有趣。', k: '載入 形狀', loop: 1, h: `<div class="ld-morph" role="status" aria-label="載入中"></div>`,
      s: `.ld-morph { width: 58px; height: 58px; background: var(--link); border-radius: 14px; animation: ld-morph 2s ease-in-out infinite }
@keyframes ld-morph { 50% { border-radius: 50%; transform: rotate(180deg) scale(.7) } 100% { transform: rotate(360deg) } }` },
    { id: 'ld-orbit', n: '繞軌道', e: 'Orbit loader', d: '兩個小球繞著中心轉。', k: '載入 星球', loop: 1, h: `<div class="ld-orbit" role="status" aria-label="載入中"></div>`,
      s: `.ld-orbit { position: relative; width: 22px; height: 22px; margin: 34px; border-radius: 50%; background: var(--ink) }
.ld-orbit::before, .ld-orbit::after {
  content: ""; position: absolute; inset: 4px; border-radius: 50%; background: var(--link);
  animation: ld-orbit 1.4s linear infinite;
}
.ld-orbit::after { background: var(--warn); animation: ld-orbit 2.2s linear infinite reverse }
@keyframes ld-orbit { from { transform: rotate(0) translateX(38px) } to { transform: rotate(1turn) translateX(38px) } }` },
    { id: 'st-check', n: '打勾完成', e: 'Success check', d: '圓圈畫完接著打勾，付款或送出成功時用。', k: '成功 完成 勾勾', once: 1,
      h: `<svg class="st-check" viewBox="0 0 60 60" role="img" aria-label="完成"><circle cx="30" cy="30" r="26" pathLength="1"/><path d="m18 31 8 8 16-18" pathLength="1"/></svg>`,
      s: `.st-check { width: 96px; fill: none; stroke: #34a853; stroke-width: 4.5; stroke-linecap: round; stroke-linejoin: round }
.st-check > * { stroke-dasharray: 1; animation: st-check .6s ease-out both }
.st-check path { animation-delay: .45s; animation-duration: .35s }
@keyframes st-check { from { stroke-dashoffset: 1.02 } to { stroke-dashoffset: 0 } }` },
    { id: 'st-error', n: '填錯提醒', e: 'Error shake field', d: '輸入框晃一下並變紅，下面說明怎麼改。', k: '錯誤 表單 紅色', once: 1,
      h: `<label class="st-error">電子郵件<input value="cindy@" aria-invalid="true"><small>少了 @ 後面的部分</small></label>`,
      s: `.st-error { display: grid; gap: 6px; width: 240px; font-size: 14px; font-weight: 600; animation: st-error .4s ease-in-out .3s }
.st-error input { padding: 12px 14px; border: 2px solid var(--red); border-radius: 12px; background: var(--card); color: var(--ink); font: inherit; font-size: 16px }
.st-error small { color: var(--red); font-size: 14px }
@keyframes st-error { 20%, 60% { transform: translateX(-8px) } 40%, 80% { transform: translateX(8px) } }` },
    { id: 'st-toast', n: '小提示訊息', e: 'Toast', d: '角落跳出一句話，過幾秒自己消失。', k: '通知 已儲存 復原', once: 1,
      h: `<div class="st-toast" role="status">已經存好了 <button>復原</button></div>`,
      s: `.st-toast {
  width: fit-content;
  display: flex; align-items: center; gap: 16px; padding: 12px 14px 12px 20px; border-radius: 999px;
  background: var(--btn); color: var(--btn-ink); font-size: 15px; font-weight: 600; box-shadow: 0 18px 40px -16px #00000080;
  animation: st-toast .5s cubic-bezier(.2,1.3,.4,1) both;
}
.st-toast button { padding: 6px 12px; border: 0; border-radius: 999px; background: #80808059; color: inherit; font: inherit; font-size: 14px; cursor: pointer }
@keyframes st-toast { from { opacity: 0; transform: translateY(60px) scale(.9) } }` },
    { id: 'st-submit', n: '送出按鈕變打勾', e: 'Submit button states', d: '按鈕縮成圓圈轉一下，再變成打勾。', k: '按鈕 送出 載入 成功',
      h: `<button class="st-submit"><span>送出報名</span></button>`,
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
