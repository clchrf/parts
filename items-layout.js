/* 圖文：圖片效果、標題與文字、版面區塊（z 是縮圖比例，複製出來的程式碼是原本大小） */
window.LIB = window.LIB || [];
{
  const add = (c, list) => list.forEach(x => LIB.push(Object.assign({ c }, x)));

  /* ---------- 圖片效果 ---------- */
  add('photo', [
    { id: 'ph-kenburns', n: '緩慢推近', e: 'Ken Burns', d: '照片慢慢放大平移，靜態圖也有生命。', k: '紀錄片 封面 推鏡', loop: 1, full: 1,
      h: `<div class="ph-kenburns"><img src="photo-1.svg" alt="山景"></div>`,
      s: `.ph-kenburns { width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; overflow: hidden }
.ph-kenburns img { display: block; width: 100%; height: 100%; object-fit: cover; animation: ph-kenburns 14s ease-in-out infinite alternate }
@keyframes ph-kenburns { to { transform: scale(1.3) translate(-5%, 3%) } }` },
    { id: 'ph-compare', n: '前後對比', e: 'Before / after slider', d: '左右拖曳比較修改前後，改造類作品必用。', k: '拖曳 比較 修圖', full: 1,
      h: `<div class="ph-compare">
  <img src="photo-4.svg" alt="修改後"><img src="photo-4.svg" alt="修改前">
  <input type="range" value="50" aria-label="左右拖曳比較">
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
    { id: 'ph-color', n: '黑白變彩色', e: 'Grayscale to color', d: '平常黑白，滑過才上色，團隊照片牆很整齊。', k: '灰階 滑過 團隊', full: 1,
      h: `<img class="ph-color" src="photo-3.svg" alt="咖啡杯">`,
      s: `.ph-color { display: block; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; object-fit: cover; filter: grayscale(1); transition: filter .5s, scale .8s cubic-bezier(.2,.7,.2,1) }
.ph-color:hover { filter: none; scale: 1.05 }` },
    { id: 'ph-duotone', n: '雙色調', e: 'Duotone', d: '整張圖只剩兩個顏色，不同照片也能看起來同一套。', k: '統一 品牌色 海報', full: 1,
      h: `<div class="ph-duotone"><img src="photo-2.svg" alt="夜景"></div>`,
      s: `.ph-duotone { position: relative; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; background: #ff7a59; isolation: isolate }
.ph-duotone img { display: block; width: 100%; height: 100%; object-fit: cover; filter: grayscale(1) contrast(1.3); mix-blend-mode: multiply }
.ph-duotone::after { content: ""; position: absolute; inset: 0; background: #2b1a6b; mix-blend-mode: lighten }` },
    { id: 'ph-scrim', n: '照片上放字', e: 'Gradient scrim', d: '底部加一層由淡到深的黑，白字就看得清楚。', k: '遮罩 封面 文字 對比', full: 1,
      h: `<figure class="ph-scrim"><img src="photo-1.svg" alt="山景"><figcaption><b>清晨五點的山</b>走三個小時才看得到</figcaption></figure>`,
      s: `.ph-scrim { position: relative; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; margin: 0 }
.ph-scrim img { display: block; width: 100%; height: 100%; object-fit: cover }
.ph-scrim figcaption { position: absolute; inset: auto 0 0; padding: 70px 22px 18px; color: #fff; font-size: 14px; background: linear-gradient(transparent, #000000c7) }
.ph-scrim b { display: block; font-size: 24px; line-height: 1.3 }` },
    { id: 'ph-glass', n: '毛玻璃說明', e: 'Frosted caption', d: '說明放在霧面玻璃上，看得到後面的顏色。', k: '玻璃擬態 霧面', full: 1,
      h: `<figure class="ph-glass"><img src="photo-4.svg" alt="海邊"><figcaption>週末去海邊</figcaption></figure>`,
      s: `.ph-glass { position: relative; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; margin: 0 }
.ph-glass img { display: block; width: 100%; height: 100%; object-fit: cover }
.ph-glass figcaption {
  position: absolute; left: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; color: #14323f; font-size: 15px; font-weight: 600;
  background: #ffffffa6; -webkit-backdrop-filter: blur(14px) saturate(1.6); backdrop-filter: blur(14px) saturate(1.6); box-shadow: inset 0 0 0 1px #ffffff99;
}` },
    { id: 'ph-slide', n: '說明滑上來', e: 'Caption slide up', d: '滑過圖片時，文字從下面滑上來。', k: '滑過 作品集 說明', full: 1,
      h: `<figure class="ph-slide" tabindex="0"><img src="photo-3.svg" alt="咖啡杯"><figcaption><b>陶杯</b>手捏，每個都不一樣</figcaption></figure>`,
      s: `.ph-slide { position: relative; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; margin: 0; overflow: hidden }
.ph-slide img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .5s cubic-bezier(.2,.7,.2,1) }
.ph-slide figcaption { position: absolute; inset: auto 0 0; padding: 16px 22px; background: var(--card); font-size: 14px; transform: translateY(100%); transition: transform .45s cubic-bezier(.2,.7,.2,1) }
.ph-slide b { display: block; font-size: 18px }
.ph-slide:is(:hover, :focus-visible) img { transform: translateY(-8%) scale(1.04) }
.ph-slide:is(:hover, :focus-visible) figcaption { transform: none }` },
    { id: 'ph-blob', n: '不規則形狀', e: 'Blob mask', d: '照片裁成會慢慢變形的水滴形。', k: '裁切 水滴 有機', loop: 1,
      h: `<img class="ph-blob" src="photo-1.svg" alt="山景">`,
      s: `.ph-blob { width: 210px; aspect-ratio: 1.15; object-fit: cover; border-radius: 58% 42% 38% 62% / 52% 56% 44% 48%; animation: ph-blob 8s ease-in-out infinite alternate }
@keyframes ph-blob { 50% { border-radius: 40% 60% 60% 40% / 60% 38% 62% 40% } to { border-radius: 62% 38% 46% 54% / 40% 60% 40% 60% } }` },
    { id: 'ph-arch', n: '拱門形', e: 'Arch frame', d: '上面圓、下面平，像一扇窗，很溫柔。', k: '裁切 窗 婚禮',
      h: `<img class="ph-arch" src="photo-4.svg" alt="海邊">`,
      s: `.ph-arch { width: 128px; height: 176px; object-fit: cover; object-position: 78% 50%; border-radius: 999px 999px 14px 14px; outline: 2px solid var(--ink); outline-offset: 7px }` },
    { id: 'ph-polaroid', n: '拍立得疊放', e: 'Polaroid stack', d: '幾張照片歪歪疊在一起，滑過會散開。', k: '相片 回憶 疊',
      h: `<div class="ph-polaroid"><img src="photo-2.svg" alt="夜景"><img src="photo-4.svg" alt="海邊"><img src="photo-1.svg" alt="山"></div>`,
      s: `.ph-polaroid { width: fit-content; display: grid; place-items: center; padding: 10px 70px }
.ph-polaroid img {
  grid-area: 1/1; width: 132px; aspect-ratio: 1; object-fit: cover; border: solid #fff; border-width: 9px 9px 28px;
  box-shadow: 0 10px 24px -8px #00000066; transition: transform .45s cubic-bezier(.2,1.3,.4,1);
}
.ph-polaroid img:nth-child(1) { transform: rotate(-9deg) translateX(-10px) }
.ph-polaroid img:nth-child(2) { transform: rotate(7deg) translateX(10px) }
.ph-polaroid:hover img:nth-child(1) { transform: rotate(-14deg) translateX(-66px) }
.ph-polaroid:hover img:nth-child(2) { transform: rotate(13deg) translateX(66px) }` },
    { id: 'ph-slices', n: '切片錯位', e: 'Sliced image', d: '一張圖切成幾條，高低錯開排。', k: '分割 條 拼圖',
      h: `<div class="ph-slices"><i></i><i></i><i></i><i></i></div>`,
      s: `.ph-slices { width: fit-content; display: grid; grid-template-columns: repeat(4, 58px); gap: 8px }
.ph-slices i { height: 142px; border-radius: 14px; background: url(photo-1.svg) 0 50% / auto 100% }
.ph-slices i:nth-child(2) { background-position: 28% 50%; translate: 0 16px }
.ph-slices i:nth-child(3) { background-position: 56% 50%; translate: 0 -10px }
.ph-slices i:nth-child(4) { background-position: 84% 50%; translate: 0 10px }` },
    { id: 'ph-grain', n: '底片顆粒', e: 'Film grain', d: '加一層細細的雜點和暗角，像底片拍的。', k: '復古 雜訊 質感', full: 1,
      h: `<div class="ph-grain"><img src="photo-3.svg" alt="咖啡杯"></div>`,
      s: `.ph-grain { position: relative; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3 }
.ph-grain img { display: block; width: 100%; height: 100%; object-fit: cover; filter: sepia(.28) contrast(1.08) saturate(.9) }
.ph-grain::before { content: ""; position: absolute; z-index: 1; inset: 0; background: radial-gradient(transparent 45%, #0000008c) }
.ph-grain::after {
  content: ""; position: absolute; inset: 0; mix-blend-mode: overlay; opacity: .5;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='3 0 0 0 -1 3 0 0 0 -1 3 0 0 0 -1 0 0 0 0 1'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E");
}` }
  ]);

  /* ---------- 標題與文字 ---------- */
  add('type', [
    { id: 'ty-hero', n: '大標加小說明', e: 'Headline + lead', d: '標題和說明的大小差很多，一眼就知道先看哪。', k: '首頁 標題 階層', z: .55,
      h: `<header class="ty-hero"><h1>週末來做一個杯子</h1><p>兩個小時，從一團土開始。不用經驗，工具都準備好了。</p></header>`,
      s: `.ty-hero { max-width: 560px }
.ty-hero h1 { margin: 0; font-size: 60px; font-weight: 700; letter-spacing: -.025em; line-height: 1.1; text-wrap: balance }
.ty-hero p { margin: 18px 0 0; color: var(--ink-2); font-size: 21px; font-weight: 500 }` },
    { id: 'ty-dropcap', n: '首字放大', e: 'Drop cap', d: '第一個字放大三行高，像雜誌開頭。', k: '雜誌 文章 開頭', z: .75,
      h: `<p class="ty-dropcap">春天的山裡很安靜，只有水聲。我們沿著小路走，走到第三個彎，霧就散了，整片茶園在腳下打開。</p>`,
      s: `.ty-dropcap { max-width: 380px; margin: 0; font-size: 19px; line-height: 1.75 }
.ty-dropcap::first-letter { float: left; margin: 6px 12px 0 0; font-size: 92px; font-weight: 700; line-height: 1 }` },
    { id: 'ty-quote', n: '引言放大', e: 'Pull quote', d: '把最好的一句話單獨放大，讓人停下來。', k: '引用 金句', z: .7,
      h: `<blockquote class="ty-quote">先遇到問題，再決定要用什麼解。</blockquote>`,
      s: `.ty-quote { position: relative; max-width: 420px; margin: 0; padding: 56px 0 0; font-size: 38px; font-weight: 700; line-height: 1.35; letter-spacing: -.01em; text-wrap: balance }
.ty-quote::before { content: "“"; position: absolute; left: -6px; top: -18px; color: var(--link); font: 700 130px/1 Georgia, serif }` },
    { id: 'ty-number', n: '數字當主角', e: 'Big number', d: '數字放很大，旁邊小字說明它是什麼。', k: '統計 成果 數據', z: .7,
      h: `<div class="ty-number"><b>92<small>%</small></b><p>的人第一次就完成報名</p></div>`,
      s: `.ty-number { width: fit-content; display: flex; align-items: end; gap: 20px }
.ty-number b { font-size: 150px; line-height: .85; letter-spacing: -.05em }
.ty-number small { font-size: .45em; letter-spacing: 0 }
.ty-number p { max-width: 6.5em; margin: 0; color: var(--ink-2); font-size: 20px; font-weight: 500; line-height: 1.4 }` },
    { id: 'ty-vertical', n: '中文直排', e: 'Vertical writing', d: '由上到下、由右到左，適合詩、茶和書店。', k: '直書 日式 文青 書', z: .8,
      h: `<div class="ty-vertical"><h2>山裡有茶</h2><p>霧散之前，先喝一口熱的。</p></div>`,
      s: `.ty-vertical { writing-mode: vertical-rl; height: 220px; font-family: "Noto Serif TC", "PMingLiU", serif }
.ty-vertical h2 { margin: 0; font-size: 40px; font-weight: 700; letter-spacing: .12em; line-height: 1.3 }
.ty-vertical p { margin: 0 18px 0 0; padding-top: 34px; color: var(--ink-2); font-size: 17px; letter-spacing: .1em; line-height: 2 }` },
    { id: 'ty-overlap', n: '標題壓在圖上', e: 'Overlapping title', d: '標題一半在圖上、一半在外面，有層次。', k: '重疊 雜誌 時尚', z: .6,
      h: `<div class="ty-overlap"><img src="photo-2.svg" alt="夜景"><h2>城市<br>睡著以後</h2></div>`,
      s: `.ty-overlap { width: fit-content; position: relative; padding: 0 0 46px 120px }
.ty-overlap img { display: block; width: 380px; aspect-ratio: 8/5; object-fit: cover; border-radius: 22px }
.ty-overlap h2 { position: absolute; left: 0; bottom: 0; margin: 0; font-size: 72px; line-height: 1.1; letter-spacing: -.03em; color: #fff; mix-blend-mode: difference }
/* 網頁要有底色，圖片外面的字才看得到 */
:where(body) { background: #fff }` },
    { id: 'ty-ghost', n: '背景大字', e: 'Ghost lettering', d: '後面放超大的淡色字，前面放正常標題。', k: '層次 裝飾 英文', full: 1,
      h: `<div class="ty-ghost" data-word="STUDIO"><h2>我們的工作室</h2></div>`,
      s: `.ty-ghost { position: relative; display: grid; place-items: center; width: 100%; height: 100%; min-height: 200px; aspect-ratio: 5 / 3; overflow: hidden }
.ty-ghost::before { content: attr(data-word); position: absolute; font-size: 104px; font-weight: 900; letter-spacing: -.05em; color: var(--ink); opacity: .08 }
.ty-ghost h2 { position: relative; margin: 0; font-size: 30px }` },
    { id: 'ty-wrap', n: '文字繞著圖', e: 'Shape outside', d: '文字沿著圓形排，不再是方方正正。', k: '繞排 圓形 雜誌', z: .72,
      h: `<div class="ty-wrap"><img src="photo-3.svg" alt="咖啡杯"><p>每天早上的第一杯咖啡，不急著喝。先聞一聞，看熱氣往上飄，再想想今天要做的事。等杯子剛好不燙手的時候，一天才算真的開始。</p></div>`,
      s: `.ty-wrap { max-width: 420px; font-size: 18px; line-height: 1.7 }
.ty-wrap img { float: left; width: 168px; height: 168px; margin: 0 20px 6px 0; border-radius: 50%; object-fit: cover; object-position: 32% 50%; shape-outside: circle(50%); shape-margin: 18px }
.ty-wrap p { margin: 0 }` },
    { id: 'ty-ruby', n: '注音標註', e: 'Ruby text', d: '在字的上面放注音或讀音，HTML 原生就有。', k: '注音 拼音 日文 兒童',
      h: `<p class="ty-ruby"><ruby>青<rt>ㄑㄧㄥ</rt></ruby><ruby>蛙<rt>ㄨㄚ</rt></ruby><ruby>跳<rt>ㄊㄧㄠˋ</rt></ruby></p>`,
      s: `.ty-ruby { width: fit-content; margin: 0; font-size: 54px; font-weight: 700; letter-spacing: .14em; line-height: 1.7 }
.ty-ruby rt { color: var(--link); font-size: .27em; font-weight: 500; letter-spacing: 0 }` },
    { id: 'ty-spec', n: '規格列表', e: 'Definition rows', d: '左邊名稱、右邊內容，用細線分開。', k: '表格 資訊 細線', z: .8,
      h: `<dl class="ty-spec"><div><dt>時間</dt><dd>週六 14:00</dd></div><div><dt>地點</dt><dd>二樓教室</dd></div><div><dt>費用</dt><dd>900 元</dd></div></dl>`,
      s: `.ty-spec { width: 320px; margin: 0; font-size: 18px }
.ty-spec div { display: flex; justify-content: space-between; padding: 14px 0; border-top: 1px solid var(--line) }
.ty-spec div:first-child { border: 0 }
.ty-spec dt { color: var(--ink-2) }
.ty-spec dd { margin: 0; font-weight: 600 }` },
    { id: 'ty-columns', n: '雜誌分欄', e: 'Multi-column text', d: '長文分成兩欄，每行比較短，好讀。', k: '兩欄 報紙 長文', z: .62,
      h: `<article class="ty-columns"><h2>巷口的麵包店</h2><p>早上七點，鐵門拉開一半，香味先跑出來。老闆說，麵糰有自己的脾氣，天氣熱的時候要哄，天氣冷的時候要等。常來的人都知道，最後一盤肉桂捲在下午三點出爐，晚到就只剩下盤子上的糖霜。</p></article>`,
      s: `.ty-columns { width: min(480px, 100%) }
.ty-columns h2 { margin: 0 0 14px; font-size: 36px; letter-spacing: -.02em }
.ty-columns p { margin: 0; columns: 2 200px; column-gap: 36px; column-rule: 1px solid var(--line); font-size: 17px; line-height: 1.75 }` },
    { id: 'ty-steps', n: '步驟編號', e: 'Numbered steps', d: '有先後順序時才編號，用 CSS 自動算。', k: '步驟 流程 清單', z: .78,
      h: `<ol class="ty-steps"><li>選一個喜歡的日期</li><li>填名字和電話</li><li>收到確認信就完成</li></ol>`,
      s: `.ty-steps { width: fit-content; display: grid; gap: 16px; margin: 0; padding: 0; list-style: none; counter-reset: n; font-size: 20px; font-weight: 600 }
.ty-steps li { display: flex; align-items: center; gap: 16px; counter-increment: n }
.ty-steps li::before { content: counter(n); flex: none; width: 42px; height: 42px; border-radius: 50%; background: var(--btn); color: var(--btn-ink); text-align: center; line-height: 42px }` }
  ]);

  /* ---------- 版面區塊 ---------- */
  const img = n => `<img src="photo-${n}.svg" alt="">`;
  add('block', [
    { id: 'bl-hero', n: '左文右圖開場', e: 'Split hero', d: '最穩的首頁第一屏：左邊一句話加按鈕，右邊大圖。', k: '首頁 hero 左右',
      h: `<section class="bl-hero"><div><h1>把日子<br>過得慢一點</h1><p>山邊的小旅館，只有六個房間。</p><button>看看房間</button></div>${img(1)}</section>`,
      s: `.bl-hero { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; padding: 40px 48px }
.bl-hero h1 { margin: 0; font-size: 58px; line-height: 1.1; letter-spacing: -.025em }
.bl-hero p { margin: 18px 0 26px; color: var(--ink-2); font-size: 20px }
.bl-hero button { padding: 14px 26px; border: 0; border-radius: 999px; background: var(--btn); color: var(--btn-ink); font: inherit; font-weight: 600 }
.bl-hero img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 28px }
@media (max-width: 700px) { .bl-hero { grid-template-columns: 1fr; padding: 24px 20px } }` },
    { id: 'bl-full', n: '滿版圖開場', e: 'Full-bleed hero', d: '一張好照片撐滿畫面，字放在下面角落。', k: '首頁 hero 全螢幕 大圖',
      h: `<section class="bl-full">${img(2)}<div><h1>夜裡的城市</h1><button>開始旅程</button></div></section>`,
      s: `.bl-full { position: relative; width: 100%; height: 100%; min-height: 480px }
.bl-full img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover }
.bl-full div { position: absolute; inset: auto 0 0; display: flex; flex-wrap: wrap; gap: 20px; align-items: end; justify-content: space-between; padding: 120px 48px 40px; background: linear-gradient(transparent, #000000b3) }
.bl-full h1 { margin: 0; color: #fff; font-size: 72px; line-height: 1.05; letter-spacing: -.03em }
.bl-full button { padding: 14px 26px; border: 0; border-radius: 999px; background: #fff; color: #1d1d1f; font: inherit; font-weight: 600 }` },
    { id: 'bl-bento', n: '便當格', e: 'Bento grid', d: '大小不同的格子拼在一起，最重要的占最大格。', k: '格子 卡片 蘋果 網格',
      h: `<section class="bl-bento">
  <article>${img(3)}<h3>每天現沖</h3></article>
  <article><b>6</b>款豆子</article>
  <article><h3>可以帶狗</h3></article>
  <article><h3>週三公休</h3></article>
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
    { id: 'bl-zigzag', n: '圖文左右交錯', e: 'Alternating rows', d: '一段圖左文右、一段圖右文左，介紹特色很好讀。', k: 'Z字形 特色 介紹',
      h: `<section class="bl-zigzag">
  <div>${img(3)}<div><h3>自己挑杯子</h3><p>架上有四十個，每個都不同。</p></div></div>
  <div>${img(4)}<div><h3>帶著走</h3><p>兩分鐘就到海邊。</p></div></div>
</section>`,
      s: `.bl-zigzag { display: grid; gap: 24px; padding: 28px 48px }
.bl-zigzag > div { display: grid; grid-template-columns: 1fr 1fr; gap: 44px; align-items: center }
.bl-zigzag > div:nth-child(even) img { order: 1 }
.bl-zigzag img { width: 100%; aspect-ratio: 2; object-fit: cover; border-radius: 24px }
.bl-zigzag h3 { margin: 0; font-size: 34px; letter-spacing: -.02em }
.bl-zigzag p { margin: 8px 0 0; color: var(--ink-2); font-size: 19px }
@media (max-width: 700px) { .bl-zigzag > div { grid-template-columns: 1fr; gap: 14px } .bl-zigzag > div:nth-child(even) img { order: 0 } }` },
    { id: 'bl-cards', n: '三欄卡片', e: 'Card row', d: '同一層級的東西並排，圖、標題、一句話。', k: '卡片 列表 商品',
      h: `<section class="bl-cards"><article>${img(1)}<h3>山</h3><p>兩天一夜</p></article><article>${img(4)}<h3>海</h3><p>當天來回</p></article><article>${img(2)}<h3>城市</h3><p>晚上出發</p></article></section>`,
      s: `.bl-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 22px; width: 100%; padding: 32px }
.bl-cards article { overflow: hidden; border-radius: 28px; background: var(--card); box-shadow: 0 14px 34px -14px #00000029 }
.bl-cards img { display: block; width: 100%; aspect-ratio: 4/3; object-fit: cover }
.bl-cards h3 { margin: 20px 24px 0; font-size: 26px }
.bl-cards p { margin: 2px 24px 24px; color: var(--ink-2); font-size: 18px }` },
    { id: 'bl-magazine', n: '雜誌不對稱', e: 'Asymmetric editorial', d: '一大一小、上下錯開，不像範本。', k: '雜誌 不對稱 編輯',
      h: `<section class="bl-magazine">${img(1)}<div><h2>走進霧裡</h2><p>三天，沒有訊號，只有一本筆記本和一雙濕掉的鞋。</p></div>${img(3)}</section>`,
      s: `.bl-magazine { display: grid; grid-template-columns: repeat(12, 1fr); gap: 20px; padding: 32px 40px }
.bl-magazine img { width: 100%; height: 100%; object-fit: cover }
.bl-magazine img:first-child { grid-area: 1 / 1 / 3 / 8; aspect-ratio: 5/4 }
.bl-magazine div { grid-area: 1 / 8 / 2 / 13; padding-top: 10px; border-top: 2px solid var(--ink) }
.bl-magazine h2 { margin: 0; font-size: 44px; letter-spacing: -.02em }
.bl-magazine p { margin: 10px 0 0; color: var(--ink-2); font-size: 18px; line-height: 1.8 }
.bl-magazine img:last-child { grid-area: 2 / 9 / 3 / 13; aspect-ratio: 4/3 }` },
    { id: 'bl-masonry', n: '瀑布流', e: 'Masonry', d: '高度不同的圖片自然往下排，適合作品牆。', k: '相簿 圖牆 Pinterest',
      h: `<section class="bl-masonry">${img(1)}${img(2)}${img(3)}${img(4)}${img(2)}${img(1)}</section>`,
      s: `.bl-masonry { columns: 3; column-gap: 16px; width: 100%; padding: 28px }
.bl-masonry img { display: block; width: 100%; aspect-ratio: 1; margin-bottom: 16px; object-fit: cover; border-radius: 20px }
.bl-masonry img:nth-child(3n+1) { aspect-ratio: 4/5 }
.bl-masonry img:nth-child(4n) { aspect-ratio: 3/2 }
@media (max-width: 700px) { .bl-masonry { columns: 2 } }` },
    { id: 'bl-timeline', n: '時間軸', e: 'Timeline', d: '一條線串起每個階段，適合歷程和行程。', k: '歷程 行程 流程',
      h: `<ol class="bl-timeline"><li><time>09:00</time><b>集合</b>在車站前廣場</li><li><time>10:30</time><b>上山</b>走步道，約兩公里</li><li><time>12:30</time><b>午餐</b>自己包飯糰</li></ol>`,
      s: `.bl-timeline { margin: 0; padding: 0; list-style: none; font-size: 20px; color: var(--ink-2) }
.bl-timeline li { position: relative; padding: 0 0 34px 150px }
.bl-timeline li:last-child { padding: 0 0 0 150px }
.bl-timeline time { position: absolute; left: 0; font-weight: 600; font-variant-numeric: tabular-nums }
.bl-timeline b { display: block; color: var(--ink); font-size: 28px; line-height: 1.2 }
.bl-timeline li::before { content: ""; position: absolute; left: 100px; top: 8px; width: 18px; height: 18px; border-radius: 50%; background: var(--ink) }
.bl-timeline li:not(:last-child)::after { content: ""; position: absolute; left: 108px; top: 34px; bottom: 0; width: 2px; background: var(--line) }` },
    { id: 'bl-stats', n: '數字一排', e: 'Stats band', d: '三四個數字排成一排，快速建立信任。', k: '統計 成果 信任',
      h: `<section class="bl-stats"><div><b>12</b>年經驗</div><div><b>340</b>場課程</div><div><b>4.9</b>平均評分</div></section>`,
      s: `.bl-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); width: 100%; padding: 60px 40px; text-align: center; color: var(--ink-2); font-size: 20px }
.bl-stats b { display: block; color: var(--ink); font-size: 88px; line-height: 1.05; letter-spacing: -.04em; font-variant-numeric: tabular-nums }
.bl-stats div + div { border-left: 1px solid var(--line) }
@media (max-width: 560px) { .bl-stats { gap: 28px } .bl-stats div + div { border-left: 0 } }` },
    { id: 'bl-quote', n: '客人說的話', e: 'Testimonial', d: '一句話、一張臉、一個名字，不要放太多。', k: '評價 推薦 見證',
      h: `<figure class="bl-quote"><blockquote>「第一次做就成功，現在每天用它喝茶。」</blockquote><figcaption>${img(4)}<span><b>範例姓名</b>週六班學員</span></figcaption></figure>`,
      s: `.bl-quote { max-width: 640px; margin: 0; padding: 44px 48px; border-radius: 28px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033 }
.bl-quote blockquote { margin: 0; font-size: 36px; font-weight: 700; line-height: 1.4; text-indent: -.5em; text-wrap: balance }
.bl-quote figcaption { display: flex; align-items: center; gap: 14px; margin-top: 28px; color: var(--ink-2); font-size: 17px }
.bl-quote img { width: 58px; height: 58px; border-radius: 50%; object-fit: cover }
.bl-quote b { display: block; color: var(--ink) }` },
    { id: 'bl-price', n: '方案比較', e: 'Pricing cards', d: '並排比較，推薦的那個用深色突出。', k: '價格 方案 付費',
      h: `<section class="bl-price"><article><h3>單次</h3><b>900</b><p>一堂課<br>工具材料全包</p><button>選這個</button></article><article><h3>四堂</h3><b>3,200</b><p>平均一堂 800<br>三個月內用完</p><button>選這個</button></article></section>`,
      s: `.bl-price { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; width: 100%; max-width: 720px; padding: 24px }
.bl-price article { padding: 32px; border-radius: 28px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033; font-size: 18px }
.bl-price article:nth-child(2) { background: var(--btn); color: var(--btn-ink) }
.bl-price h3 { margin: 0; font-size: 22px }
.bl-price b { display: block; margin: 8px 0; font-size: 60px; line-height: 1.1; letter-spacing: -.03em }
.bl-price p { margin: 0 0 24px; opacity: .8 }
.bl-price button { width: 100%; padding: 14px; border: 0; border-radius: 999px; background: var(--fill); color: var(--ink); font: inherit; font-weight: 600 }` },
    { id: 'bl-cta', n: '最後一推', e: 'Closing CTA', d: '頁尾前的一大塊，只放一句話和一個按鈕。', k: '行動呼籲 報名 頁尾',
      h: `<section class="bl-cta"><h2>這週末有空嗎？</h2><p>還有三個位子。</p><button>我要報名</button></section>`,
      s: `.bl-cta { width: calc(100% - 48px); margin: 24px; padding: 72px min(32px, 6vw); border-radius: 36px; text-align: center; background: #ffc83d; color: #2b1f00 }
.bl-cta h2 { margin: 0; font-size: min(60px, 12vw); line-height: 1.1; letter-spacing: -.03em }
.bl-cta p { margin: 14px 0 28px; font-size: 21px }
.bl-cta button { padding: 16px 34px; border: 0; border-radius: 999px; background: #2b1f00; color: #fff; font: inherit; font-weight: 600 }` }
  ].map(x => ({ z: .42, full: 1, k2: 1, ...x })));
}
