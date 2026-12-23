/* 體驗：每個素材都有 say（使用者會怎麼抱怨）、do（做法）和 bad（沒做的樣子，只用來對照，不會被複製） */
window.LIB = window.LIB || [];
{
  const add = (c, list) => list.forEach(x => LIB.push(Object.assign({ c }, x)));

  const FONT = 'font: inherit; font-size: 15px; font-weight: 600; cursor: pointer';
  const BTN = `min-height: 44px; padding: 10px 20px; border: 0; border-radius: 999px; background: var(--btn); color: var(--btn-ink); ${FONT}`;
  const SUB = `min-height: 44px; padding: 10px 20px; border: 0; border-radius: 999px; background: var(--fill); color: var(--ink); ${FONT}`;
  const INP = 'width: 100%; min-height: 44px; padding: 9px 14px; border: 1.5px solid var(--ink-3); border-radius: 12px; background: var(--card); color: var(--ink); font: inherit; font-size: 16px';
  const BOX = 'width: 290px; padding: 18px; border-radius: 20px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033; font-size: 15px';

  /* ---------- 有沒有反應 ---------- */
  add('react', [
    { id: 'ux-press', n: '按下去有感覺', e: 'Press feedback', say: '我按了，可是不知道有沒有按到。',
      d: '手指一按下去，按鈕馬上縮小一點、變色。', k: '沒反應 按鈕 點擊 回饋',
      do: ['按下去 0.1 秒內就要看得到變化。', '一般、滑過、按下、不能按，四種樣子要分得出來。', '所有能按的東西都用同一種反應。'],
      h: `<button class="ux-press">預約座位</button>`,
      s: `.ux-press { ${BTN}; transition: transform .1s, background-color .15s }
.ux-press:hover { background: color-mix(in srgb, var(--btn) 80%, var(--card)) }
.ux-press:active { transform: scale(.92); background: color-mix(in srgb, var(--btn) 65%, var(--card)) }`,
      bad: { s: `.ux-press, .ux-press:hover, .ux-press:active { transform: none; background: var(--btn); cursor: default }` } },
    { id: 'ux-saving', n: '看得到有沒有存', e: 'Save status', say: '我改的東西，到底有沒有存起來？',
      d: '打字時顯示「正在儲存」，存好就說「已儲存」。', k: '儲存 自動 狀態 沒反應',
      do: ['停止打字後自動儲存，不用另外找儲存鈕。', '旁邊固定顯示：正在儲存、已儲存、沒存到。', '沒存到時要說原因，並讓人再試一次。'],
      h: `<div class="ux-saving">
  <label for="memo">今天的筆記</label>
  <textarea id="memo" rows="2">在這裡打幾個字試試</textarea>
  <span role="status">已儲存</span>
</div>`,
      s: `.ux-saving { ${BOX}; display: grid; gap: 8px }
.ux-saving label { font-weight: 600 }
.ux-saving textarea { ${INP}; resize: none }
.ux-saving span { color: var(--ink-2); font-size: 14px }`,
      j(root) {
        const box = root.querySelector('.ux-saving'), note = box.querySelector('span');
        let timer;
        box.querySelector('textarea').addEventListener('input', () => {
          note.textContent = '正在儲存…';
          clearTimeout(timer);
          timer = setTimeout(() => {
            // 在這裡把內容真的存起來，成功之後再改文字
            note.textContent = '已儲存';
          }, 800);
        });
      }, bad: { s: `.ux-saving span { display: none }` } },
    { id: 'ux-added', n: '加進去看得到', e: 'Visible result', say: '我按了加入，然後呢？',
      d: '購物車的數字跟著跳一下，按鈕也改成「已加入」。', k: '購物車 沒反應 加入 數字',
      do: ['動作的結果要出現在使用者看得到的地方。', '數字變動時輕輕跳一下，把視線帶過去。', '按鈕上的字也跟著換，過一下再換回來。'],
      h: `<div class="ux-added">
  <header><b>小島選物</b><span aria-label="購物車">購物車 <i role="status">0</i></span></header>
  <div><span>手捏陶杯</span><button>加入</button></div>
</div>`,
      s: `.ux-added { ${BOX}; display: grid; gap: 16px }
.ux-added header, .ux-added div { display: flex; align-items: center; justify-content: space-between }
.ux-added i { display: inline-grid; place-items: center; min-width: 26px; height: 26px; border-radius: 13px; background: var(--link); color: #fff; font-style: normal; font-size: 14px; font-weight: 700 }
.ux-added i.bump { animation: ux-bump .4s cubic-bezier(.2, 1.6, .4, 1) }
.ux-added button { ${BTN}; min-width: 96px }
@keyframes ux-bump { 40% { transform: scale(1.5) } }`,
      j(root) {
        const box = root.querySelector('.ux-added'), count = box.querySelector('i'), btn = box.querySelector('button');
        let timer;
        btn.addEventListener('click', () => {
          count.textContent = +count.textContent + 1;
          count.classList.remove('bump'); void count.offsetWidth; count.classList.add('bump');
          btn.textContent = '已加入';
          clearTimeout(timer);
          timer = setTimeout(() => { btn.textContent = '加入'; }, 1500);
        });
      }, bad: { s: `.ux-added i { display: none }` } },
    { id: 'ux-selected', n: '選到哪個一眼看出', e: 'Selected state', say: '我現在選的是哪一個？',
      d: '選中的那個整塊變深，還多一個勾。', k: '選項 尺寸 選取 分不出來',
      do: ['選中和沒選中要差很多，不能只差一點點灰。', '除了顏色，再加一個勾或粗框，色弱的人也看得出來。', '用 aria-pressed 或 radio，讓報讀軟體也知道。'],
      h: `<div class="ux-selected" role="group" aria-label="杯子大小">
  <button aria-pressed="false">小杯</button><button aria-pressed="true">中杯</button><button aria-pressed="false">大杯</button>
</div>`,
      s: `.ux-selected { width: fit-content; display: flex; gap: 8px }
.ux-selected button { ${SUB}; padding: 10px 18px; background: var(--card); box-shadow: inset 0 0 0 1.5px var(--ink-3) }
.ux-selected [aria-pressed=true] { background: var(--btn); color: var(--btn-ink); box-shadow: none }
.ux-selected [aria-pressed=true]::before { content: "✓ " }`,
      j(root) {
        const all = root.querySelectorAll('.ux-selected button');
        all.forEach(btn => btn.addEventListener('click', () => all.forEach(b => b.setAttribute('aria-pressed', b === btn))));
      }, bad: { j: 1, s: `.ux-selected [aria-pressed=true] { background: color-mix(in srgb, var(--card) 94%, var(--ink)); color: var(--ink); box-shadow: inset 0 0 0 1.5px var(--ink-3) }
.ux-selected [aria-pressed=true]::before { content: none }` } },
    { id: 'ux-done', n: '做完了要說一聲', e: 'Completion message', say: '送出後畫面就空了，是成功了嗎？',
      d: '清楚說收到了、接下來會怎樣，再給一個下一步。', k: '送出 成功 完成 表單 沒反應',
      do: ['直接說「收到了」，不要只清空表單。', '說明接下來會發生什麼事、大概什麼時候。', '給一個自然的下一步，不要讓人停在死路。'],
      h: `<div class="ux-done">
  <form><b>想問什麼？</b><input aria-label="想問什麼" value="週末可以帶狗嗎？"><button>送出</button></form>
  <div role="status" hidden><b>收到你的問題了</b><span>明天中午以前會回信給你。</span><button type="button">先看常見問題</button></div>
</div>`,
      s: `.ux-done { ${BOX} }
.ux-done form, .ux-done div { display: grid; gap: 10px; justify-items: start }
.ux-done [hidden] { display: none }
.ux-done b { font-size: 18px }
.ux-done input { ${INP} }
.ux-done button { ${BTN} }
.ux-done div button { background: var(--fill); color: var(--ink) }`,
      j(root) {
        const form = root.querySelector('.ux-done form'), done = root.querySelector('.ux-done div');
        form.addEventListener('submit', e => {
          e.preventDefault();
          // 在這裡把表單真的送出去，成功之後再換畫面
          form.hidden = true; done.hidden = false;
        });
      }, bad: { j(root) { const f = root.querySelector('.ux-done form'); f.addEventListener('submit', e => { e.preventDefault(); f.reset(); f.querySelector('input').value = ''; }); } } },
    { id: 'ux-empty', n: '空的時候給方向', e: 'Empty state', say: '打開是一片空白，是壞掉了嗎？',
      d: '說明為什麼是空的，再給一個按鈕開始。', k: '空白 沒有資料 收藏 新手',
      do: ['說清楚這裡是放什麼的、現在為什麼是空的。', '給一個按鈕，直接帶人去做第一件事。', '搜尋不到東西時也一樣，要給別的路可以走。'],
      h: `<div class="ux-empty">
  <svg viewBox="0 0 48 48" width="52" aria-hidden="true"><path d="M24 40S7 30.5 7 18.5A9 9 0 0 1 24 14a9 9 0 0 1 17 4.5C41 30.5 24 40 24 40z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="5 5"/></svg>
  <b>還沒有收藏</b><span>看到喜歡的，按愛心就會放在這裡。</span><button>去逛逛</button>
</div>`,
      s: `.ux-empty { width: fit-content; display: grid; justify-items: center; gap: 6px; font-size: 15px; text-align: center }
.ux-empty svg { color: var(--ink-3) }
.ux-empty b { font-size: 19px }
.ux-empty span { color: var(--ink-2) }
.ux-empty button { ${BTN}; margin-top: 8px }`,
      bad: { h: `<div class="ux-empty"><span>查無資料</span></div>` } }
  ]);

  /* ---------- 找不找得到 ---------- */
  add('find', [
    { id: 'ux-here', n: '知道自己在哪裡', e: 'You are here', say: '我點進來了，可是這是哪一頁？',
      d: '選單標出現在這頁，上面再寫一條回去的路。', k: '迷路 找不到 導覽 麵包屑 選單',
      do: ['選單上標出目前這一頁，並加上 aria-current="page"。', '頁面有兩層以上時，上方放麵包屑，每一段都能點。', '頁面大標題要和點進來的那個字一樣。'],
      h: `<div class="ux-here">
  <nav aria-label="主選單"><a href="#">作品</a><a href="#" aria-current="page">課程</a><a href="#">關於</a></nav>
  <p><a href="#">首頁</a> › <span>課程</span></p>
  <h3>課程</h3>
</div>`,
      s: `.ux-here { ${BOX} }
.ux-here nav { display: flex; gap: 6px }
.ux-here nav a { padding: 8px 14px; border-radius: 999px; color: var(--ink-2); text-decoration: none }
.ux-here nav [aria-current] { background: var(--btn); color: var(--btn-ink); font-weight: 600 }
.ux-here p { margin: 16px 0 2px; color: var(--ink-2); font-size: 14px }
.ux-here p a { color: var(--link) }
.ux-here h3 { margin: 0; font-size: 26px }`,
      j(root) {
        const links = root.querySelectorAll('.ux-here nav a');
        links.forEach(link => link.addEventListener('click', () => {
          links.forEach(a => a === link ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
          root.querySelector('.ux-here span').textContent = root.querySelector('.ux-here h3').textContent = link.textContent;
        }));
      }, bad: { j: 1, s: `.ux-here nav [aria-current] { background: none; color: var(--ink-2); font-weight: 400 }
.ux-here p { visibility: hidden }
.ux-here h3 { font-size: 0 }
.ux-here h3::before { content: "歡迎光臨"; font-size: 26px }` } },
    { id: 'ux-wording', n: '按鈕寫清楚會去哪', e: 'Descriptive labels', say: '每個都寫「了解更多」，我要按哪一個？',
      d: '按鈕直接寫會發生的事，像是看菜單、訂位。', k: '文案 連結 了解更多 找不到',
      do: ['用動詞加東西來寫，例如「看菜單」。', '同一頁不要出現好幾個「了解更多」「點這裡」。', '只看按鈕上的字，也要猜得到會去哪。'],
      h: `<div class="ux-wording">
  <p>今天賣什麼<a href="#">看菜單</a></p>
  <p>週末人很多<a href="#">先訂位</a></p>
  <p>在巷子裡面<a href="#">打開地圖</a></p>
</div>`,
      s: `.ux-wording { ${BOX}; padding: 8px 18px }
.ux-wording p { display: flex; align-items: center; justify-content: space-between; margin: 0; padding: 12px 0 }
.ux-wording p + p { border-top: 1px solid var(--line) }
.ux-wording a { color: var(--link); font-weight: 600; text-underline-offset: 4px }`,
      bad: { h: `<div class="ux-wording"><p>今天賣什麼<a href="#">了解更多</a></p><p>週末人很多<a href="#">了解更多</a></p><p>在巷子裡面<a href="#">了解更多</a></p></div>` } },
    { id: 'ux-primary', n: '一眼看到該按哪個', e: 'Primary action', say: '按鈕好多，我不知道要先按哪一個。',
      d: '最重要的只有一顆是深色，其他安靜一點。', k: '按鈕 主次 找不到 太多',
      do: ['一個畫面只留一顆最顯眼的按鈕。', '第二重要的用淺色，再其次的只用文字。', '整個網站的主要按鈕長得都一樣。'],
      h: `<div class="ux-primary">
  <b>陶藝體驗課</b><span>週六下午，兩個小時</span>
  <button>預約這堂課</button>
  <div><button>問問題</button><button>分享</button><button>收藏</button></div>
</div>`,
      s: `.ux-primary { ${BOX}; display: grid; gap: 4px }
.ux-primary b { font-size: 19px }
.ux-primary span { color: var(--ink-2) }
.ux-primary > button { ${BTN}; margin-top: 12px }
.ux-primary div { display: flex; justify-content: space-around }
.ux-primary div button { min-height: 44px; border: 0; background: none; color: var(--ink-2); ${FONT} }`,
      bad: { s: `.ux-primary > button { margin: 12px 0 4px }
.ux-primary div { gap: 4px }
.ux-primary div button { flex: 1; padding: 0; border-radius: 999px; background: var(--btn); color: var(--btn-ink) }` } },
    { id: 'ux-search', n: '說法不同也找得到', e: 'Forgiving search', say: '明明有賣，搜尋卻說沒有。',
      d: '別的說法也找得到，真的沒有就推薦別的。', k: '搜尋 找不到 錯字 沒有結果',
      do: ['每樣東西多存幾個別名、常見說法和英文。', '找不到時保留使用者打的字，並推薦熱門的。', '不分大小寫，也不管前後的空白。'],
      h: `<div class="ux-search">
  <input type="search" aria-label="搜尋飲料" value="牛奶" placeholder="試試：咖啡、latte、可樂">
  <p role="status"></p><ul></ul>
</div>`,
      s: `.ux-search { ${BOX}; min-height: 178px }
.ux-search input { ${INP} }
.ux-search p { margin: 10px 0 6px; color: var(--ink-2); font-size: 14px }
.ux-search ul { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; list-style: none }
.ux-search li { padding: 6px 14px; border-radius: 999px; background: var(--fill); font-weight: 600 }`,
      j(root) {
        // 每樣東西後面放它的別名
        const items = { 拿鐵: '咖啡 牛奶 latte coffee', 美式: '咖啡 黑咖啡 americano coffee', 熱可可: '巧克力 牛奶 cocoa', 烏龍茶: '茶 oolong tea' };
        const popular = ['拿鐵', '烏龍茶'];
        const [input, note, list] = root.querySelector('.ux-search').children;
        const draw = () => {
          const q = input.value.trim().toLowerCase();
          const found = Object.keys(items).filter(name => `${name} ${items[name]}`.includes(q));
          note.textContent = found.length ? `找到 ${found.length} 個` : `沒有「${input.value.trim()}」，很多人點這些：`;
          list.replaceChildren(...(found.length ? found : popular).map(name => {
            const li = document.createElement('li');
            li.textContent = name;
            return li;
          }));
        };
        input.addEventListener('input', draw);
        draw();
      }, bad: { j(root) {
        const [input, note, list] = root.querySelector('.ux-search').children;
        const draw = () => { const f = ['拿鐵', '美式', '熱可可', '烏龍茶'].filter(n => input.value === n); note.textContent = f.length ? '' : '查無結果'; list.innerHTML = f.length ? `<li>${f[0]}</li>` : ''; };
        input.addEventListener('input', draw); draw();
      } } },
    { id: 'ux-filter', n: '篩選條件看得到', e: 'Visible filters', say: '怎麼只剩這幾家？我剛剛選了什麼？',
      d: '選了哪些、剩幾個都寫出來，一鍵全部清掉。', k: '篩選 條件 找不到 清除',
      do: ['選中的條件一直看得到，再按一次就取消。', '馬上寫出剩下幾個結果。', '有選條件時，才出現「全部清掉」。'],
      h: `<div class="ux-filter">
  <div><button aria-pressed="true">有插座</button><button aria-pressed="false">有素食</button><button aria-pressed="false">可以帶狗</button></div>
  <p><span role="status"></span><button>全部清掉</button></p>
  <ul></ul>
</div>`,
      s: `.ux-filter { ${BOX}; min-height: 186px }
.ux-filter > div { display: flex; gap: 6px }
.ux-filter > div button { min-height: 40px; padding: 8px 12px; border: 0; border-radius: 999px; background: var(--fill); color: var(--ink); ${FONT}; font-size: 14px }
.ux-filter > div [aria-pressed=true] { background: var(--btn); color: var(--btn-ink) }
.ux-filter p { display: flex; justify-content: space-between; align-items: center; min-height: 40px; margin: 6px 0 0; color: var(--ink-2) }
.ux-filter p button { border: 0; padding: 8px 0; background: none; color: var(--link); ${FONT}; font-size: 14px }
.ux-filter ul { margin: 0; padding: 0; list-style: none; line-height: 1.7; font-weight: 600 }`,
      j(root) {
        const shops = [['巷口咖啡', '有插座 有素食'], ['山腳書店', '有插座 可以帶狗'], ['慢慢早餐', '有素食 可以帶狗']];
        const box = root.querySelector('.ux-filter'), chips = [...box.querySelectorAll(':scope > div button')], clear = box.querySelector('p button');
        const draw = () => {
          const on = chips.filter(c => c.getAttribute('aria-pressed') === 'true').map(c => c.textContent);
          const found = shops.filter(shop => on.every(word => shop[1].includes(word)));
          box.querySelector('span').textContent = found.length ? `找到 ${found.length} 家` : '沒有完全符合的，少選一個試試';
          box.querySelector('ul').innerHTML = found.map(shop => `<li>${shop[0]}</li>`).join('');
          clear.hidden = !on.length;
        };
        chips.forEach(c => c.addEventListener('click', () => { c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true'); draw(); }));
        clear.addEventListener('click', () => { chips.forEach(c => c.setAttribute('aria-pressed', false)); draw(); });
        draw();
      }, bad: { j: 1, s: `.ux-filter > div [aria-pressed=true] { background: var(--fill); color: var(--ink) }
.ux-filter p { visibility: hidden }` } },
    { id: 'ux-back', n: '回來還在原本位置', e: 'Keep my place', say: '按上一頁又跑回最上面，要重找一次。',
      d: '回到列表時停在剛剛那一個，還標出來。', k: '上一頁 返回 捲動 位置 找不到',
      do: ['離開列表前記下捲動位置，回來時還原。', '剛剛看過的那一個稍微標記一下。', '篩選、排序、頁碼也要留著，最好寫進網址。'],
      h: `<div class="ux-back">
  <ul>${Array.from({ length: 12 }, (_, i) => `<li><button>第 ${i + 1} 篇文章</button></li>`).join('')}</ul>
  <div hidden><button>‹ 回列表</button><b></b><span>文章內容在這裡。</span></div>
</div>`,
      s: `.ux-back { ${BOX}; height: 190px; padding: 0; overflow: hidden }
.ux-back ul { height: 100%; margin: 0; padding: 8px; overflow: auto; list-style: none }
.ux-back li button { width: 100%; min-height: 44px; padding: 8px 14px; border: 0; border-radius: 12px; background: none; color: var(--ink); text-align: left; ${FONT} }
.ux-back li button:hover, .ux-back li .seen { background: var(--fill) }
.ux-back div { display: grid; gap: 8px; justify-items: start; padding: 16px 20px }
.ux-back div button { padding: 8px 0; border: 0; background: none; color: var(--link); ${FONT} }
.ux-back b { font-size: 20px }
.ux-back [hidden] { display: none }`,
      j(root) {
        const list = root.querySelector('.ux-back ul'), page = root.querySelector('.ux-back div');
        let top = 0;
        list.addEventListener('click', e => {
          const btn = e.target.closest('button');
          if (!btn) return;
          top = list.scrollTop;
          list.querySelector('.seen')?.classList.remove('seen');
          btn.classList.add('seen');
          page.querySelector('b').textContent = btn.textContent;
          list.hidden = true; page.hidden = false;
        });
        page.querySelector('button').addEventListener('click', () => {
          page.hidden = true; list.hidden = false;
          list.scrollTop = top;
        });
      }, bad: { j(root) {
        const list = root.querySelector('.ux-back ul'), page = root.querySelector('.ux-back div');
        list.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; page.querySelector('b').textContent = b.textContent; list.hidden = true; page.hidden = false; });
        page.querySelector('button').addEventListener('click', () => { page.hidden = true; list.hidden = false; list.scrollTop = 0; });
      } } }
  ]);

  /* ---------- 填表累不累 ---------- */
  add('form', [
    { id: 'ux-label', n: '標題留在欄位上面', e: 'Persistent labels', say: '填到一半，忘記這格是要填什麼。',
      d: '欄位名稱一直在，不會打字後就消失。', k: '表單 欄位 placeholder 標籤',
      do: ['欄位名稱用 label 寫在框外面，一直看得到。', '框裡的淡字只用來舉例，不放重要的事。', '點欄位名稱也能直接開始打字。'],
      h: `<div class="ux-label">
  <label>訂位姓名<input value="米米"></label>
  <label>大人<input value="3"></label>
  <label>小孩<input value="2"></label>
</div>`,
      s: `.ux-label { ${BOX}; display: grid; grid-template-columns: 1fr 1fr; gap: 12px }
.ux-label label { font-size: 14px; font-weight: 600 }
.ux-label label:first-child { grid-column: 1 / -1 }
.ux-label input { ${INP}; margin-top: 4px }`,
      bad: { h: `<div class="ux-label"><label><input value="米米" placeholder="訂位姓名"></label><label><input value="3" placeholder="大人"></label><label><input value="2" placeholder="小孩"></label></div>` } },
    { id: 'ux-inline', n: '填完就知道對不對', e: 'Inline validation', say: '全部填完送出，才說我前面填錯了。',
      d: '離開欄位時檢查，錯了就說怎麼改，改好馬上消失。', k: '表單 錯誤 驗證 信箱',
      do: ['離開欄位後才檢查，不要一打字就說錯。', '錯誤寫在那個欄位下面，並說怎麼改。', '使用者一改對，錯誤馬上消失。'],
      h: `<div class="ux-inline">
  <label for="mail">電子信箱</label>
  <input id="mail" type="email" value="mimi.example.com" aria-describedby="mail-note">
  <span id="mail-note" role="status">點進去，再點旁邊試試</span>
</div>`,
      s: `.ux-inline { ${BOX}; display: grid; gap: 6px }
.ux-inline label { font-weight: 600 }
.ux-inline input { ${INP} }
.ux-inline span { min-height: 23px; color: var(--ink-2); font-size: 14px }
.ux-inline [aria-invalid=true] { border-color: var(--red) }
.ux-inline [aria-invalid=true] + span { color: var(--red) }
.ux-inline .good + span { color: var(--ok) }`,
      j(root) {
        const input = root.querySelector('.ux-inline input'), note = root.querySelector('.ux-inline span');
        const check = () => {
          const ok = /^\S+@\S+\.\S+$/.test(input.value);
          input.setAttribute('aria-invalid', !ok);
          input.classList.toggle('good', ok);
          note.textContent = ok ? '✓ 可以用' : '少了 @，例如 mimi@example.com';
        };
        input.addEventListener('blur', check);
        input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') check(); });
      }, bad: { h: `<div class="ux-inline"><span></span><label for="mail">電子信箱</label><input id="mail" value="mimi.example.com"><button>送出</button></div>`,
        s: `.ux-inline button { ${BTN} } .ux-inline span { color: var(--red) }`,
        j(root) { const b = root.querySelector('.ux-inline'); b.querySelector('button').addEventListener('click', () => { b.querySelector('span').textContent = '格式錯誤'; b.querySelector('input').value = ''; }); } } },
    { id: 'ux-format', n: '格式我幫你整理', e: 'Forgiving format', say: '電話多打一個空格，就不讓我過。',
      d: '怎麼打都收，離開欄位後自動排整齊。', k: '表單 電話 格式 數字',
      do: ['空格、橫線、全形數字都接受。', '離開欄位後，由程式整理成同一種格式。', '真的少字時，說還差幾個，不要只說格式錯誤。'],
      h: `<div class="ux-format">
  <label for="phone">手機號碼</label>
  <input id="phone" type="tel" inputmode="tel" autocomplete="tel" value="0912 345678" aria-describedby="phone-note">
  <span id="phone-note" role="status">亂打空格和橫線，再點旁邊試試</span>
</div>`,
      s: `.ux-format { ${BOX}; display: grid; gap: 6px }
.ux-format label { font-weight: 600 }
.ux-format input { ${INP} }
.ux-format span { min-height: 23px; color: var(--ink-2); font-size: 14px }`,
      j(root) {
        const input = root.querySelector('.ux-format input'), note = root.querySelector('.ux-format span');
        input.addEventListener('blur', () => {
          const digits = input.value.normalize('NFKC').replace(/\D/g, '');
          if (digits.length === 10) {
            input.value = digits.replace(/(\d{4})(\d{3})(\d{3})/, '$1-$2-$3');
            note.textContent = '✓ 幫你排好了';
          } else {
            note.textContent = digits.length < 10 ? `還差 ${10 - digits.length} 個數字` : `多了 ${digits.length - 10} 個數字`;
          }
        });
      }, bad: { j(root) { const i = root.querySelector('.ux-format input'), n = root.querySelector('.ux-format span'); i.addEventListener('blur', () => { const ok = /^\d{10}$/.test(i.value); n.textContent = ok ? '' : '格式錯誤，請勿輸入空格或符號'; n.style.color = 'var(--red)'; }); } } },
    { id: 'ux-short', n: '只問現在要用的', e: 'Ask less', say: '只是想訂個電子報，為什麼要填這麼多？',
      d: '現在只問一格，其他等真的需要再問。', k: '表單 太長 欄位 減少',
      do: ['每一格都問自己：現在沒有它會怎樣？不會怎樣就拿掉。', '不一定要填的，標「可以不填」。', '能自動知道的，不要再問一次。'],
      h: `<form class="ux-short">
  <label for="news">每週一封，寄到哪裡？</label>
  <input id="news" type="email" autocomplete="email" placeholder="例如 mimi@example.com">
  <button>訂閱</button>
</form>`,
      s: `.ux-short { ${BOX}; display: grid; gap: 10px }
.ux-short label { font-size: 17px; font-weight: 600 }
.ux-short input { ${INP} }
.ux-short button { ${BTN} }`,
      j(root) {
        // 正式使用時，把這裡換成真的送出
        root.querySelector('.ux-short').addEventListener('submit', e => e.preventDefault());
      }, bad: { j: 1, h: `<form class="ux-short"><div>${['姓名 *', '生日 *', '信箱 *', '電話 *', '地址 *', '職業 *', '怎麼知道我們 *', '身高 *'].map(t => `<input aria-label="${t}" placeholder="${t}">`).join('')}</div><button>訂閱</button></form>`,
        s: `.ux-short div { display: grid; grid-template-columns: 1fr 1fr; gap: 5px } .ux-short { gap: 6px; padding: 12px } .ux-short input { min-height: 0; padding: 3px 8px; font-size: 13px }` } },
    { id: 'ux-steps', n: '拆成幾小步', e: 'Step by step', say: '一打開好長一頁，看了就不想填。',
      d: '一次只問一件事，並說現在第幾步、總共幾步。', k: '表單 步驟 太長 進度',
      do: ['一個畫面只問一件事，相關的才放一起。', '一直顯示第幾步、總共幾步。', '可以往回走，而且之前填的還在。'],
      h: `<div class="ux-steps">
  <p role="status"></p><i><u></u></i><b></b>
  <div></div>
  <button>‹ 上一步</button>
</div>`,
      s: `.ux-steps { ${BOX} }
.ux-steps p { margin: 0 0 8px; color: var(--ink-2); font-size: 14px }
.ux-steps i { display: block; height: 6px; border-radius: 3px; background: var(--fill); overflow: hidden }
.ux-steps u { display: block; height: 100%; border-radius: 3px; background: var(--link); transition: width .35s cubic-bezier(.2, .7, .2, 1) }
.ux-steps b { display: block; margin: 14px 0 10px; font-size: 18px }
.ux-steps div { display: flex; gap: 8px }
.ux-steps div button { ${SUB}; padding: 10px 16px }
.ux-steps div .on { background: var(--btn); color: var(--btn-ink) }
.ux-steps > button { padding: 12px 0 0; border: 0; background: none; color: var(--link); ${FONT}; font-size: 14px }
.ux-steps > button:disabled { visibility: hidden }`,
      j(root) {
        const steps = [['幾個人？', ['1 個', '2 個', '3 個以上']], ['哪一天？', ['週五', '週六', '週日']], ['什麼時候？', ['中午', '下午', '晚上']]];
        const answers = [];
        const box = root.querySelector('.ux-steps'), back = box.querySelector(':scope > button');
        let at = 0;
        const draw = () => {
          const done = at === steps.length;
          box.querySelector('p').textContent = done ? '都好了' : `第 ${at + 1} 步，共 ${steps.length} 步`;
          box.querySelector('u').style.width = `${at / steps.length * 100}%`;
          box.querySelector('b').textContent = done ? answers.join('、') : steps[at][0];
          box.querySelector('div').replaceChildren(...(done ? [] : steps[at][1]).map(text => {
            const btn = document.createElement('button');
            btn.textContent = text;
            btn.classList.toggle('on', answers[at] === text);
            btn.addEventListener('click', () => { answers[at] = text; at++; draw(); });
            return btn;
          }));
          back.disabled = at === 0;
        };
        back.addEventListener('click', () => { at--; draw(); });
        draw();
      }, bad: { h: `<div class="ux-steps">${['幾個人？', '哪一天？', '什麼時候？', '有過敏嗎？', '要帶小孩嗎？', '要停車嗎？', '其他需求？'].map(t => `<label>${t}<input></label>`).join('')}</div>`,
        s: `.ux-steps { padding: 10px 18px } .ux-steps label { display: flex; justify-content: space-between; font-size: 13px; line-height: 1.9 } .ux-steps input { width: 140px; height: 20px; margin: 2px 0; border: 1px solid var(--line); background: none }` } },
    { id: 'ux-password', n: '密碼規則先講', e: 'Show password rules', say: '一直說密碼不符合規定，是什麼規定？',
      d: '規則先寫出來，做到一條打一個勾，還能看到自己打什麼。', k: '密碼 表單 規則 顯示',
      do: ['規則在打字前就看得到，做到就打勾。', '可以切換顯示或隱藏密碼。', '允許貼上，讓密碼管理員能用。'],
      h: `<div class="ux-password">
  <label for="pass">設定密碼</label>
  <div><input id="pass" type="password" autocomplete="new-password"><button type="button" aria-pressed="false">顯示</button></div>
  <ul><li>至少 8 個字</li><li>有英文字母</li><li>有數字</li></ul>
</div>`,
      s: `.ux-password { ${BOX} }
.ux-password label { font-weight: 600 }
.ux-password div { position: relative; margin: 6px 0 12px }
.ux-password input { ${INP}; padding-right: 64px }
.ux-password button { position: absolute; inset: 0 4px 0 auto; min-width: 52px; border: 0; background: none; color: var(--link); ${FONT}; font-size: 14px }
.ux-password ul { display: grid; gap: 2px; margin: 0; padding: 0; list-style: none; color: var(--ink-2); font-size: 14px }
.ux-password li::before { content: "○ " }
.ux-password .ok { color: var(--ok) }
.ux-password .ok::before { content: "✓ " }`,
      j(root) {
        const box = root.querySelector('.ux-password'), input = box.querySelector('input'), show = box.querySelector('button');
        const rules = [v => v.length >= 8, v => /[a-z]/i.test(v), v => /\d/.test(v)];
        input.addEventListener('input', () => box.querySelectorAll('li').forEach((li, i) => li.classList.toggle('ok', rules[i](input.value))));
        show.addEventListener('click', () => {
          const open = input.type === 'password';
          input.type = open ? 'text' : 'password';
          show.textContent = open ? '隱藏' : '顯示';
          show.setAttribute('aria-pressed', open);
        });
      }, b: '示範而已，請不要輸入你真的在用的密碼。',
      bad: { h: `<div class="ux-password"><label for="pass">設定密碼</label><div><input id="pass" type="password" autocomplete="new-password"></div><button type="button">送出</button><p role="status"></p></div>`,
        s: `.ux-password button { position: static; ${BTN} } .ux-password p { margin: 8px 0 0; color: var(--red); font-size: 14px }`,
        j(root) { const b = root.querySelector('.ux-password'); b.querySelector('button').addEventListener('click', () => { b.querySelector('p').textContent = '密碼不符合規定'; b.querySelector('input').value = ''; }); } } }
  ]);

  /* ---------- 怕不怕按錯 ---------- */
  add('safe', [
    { id: 'ux-undo', n: '按錯可以復原', e: 'Undo', say: '手滑刪掉了，救不回來。',
      d: '先刪掉，但留幾秒可以復原，不用每次都問。', k: '刪除 復原 按錯 手滑',
      do: ['能復原的事就直接做，不要跳視窗一直問。', '「復原」至少留 6 秒，或留到下一個動作。', '說清楚剛剛刪掉的是哪一個。'],
      h: `<div class="ux-undo">
  <ul><li><span>京都旅行</span><button>刪除</button></li><li><span>家裡的貓</span><button>刪除</button></li></ul>
  <p role="status" hidden><span></span><button>復原</button></p>
</div>`,
      s: `.ux-undo { ${BOX}; min-height: 176px; padding: 8px 18px }
.ux-undo ul { margin: 0; padding: 0; list-style: none }
.ux-undo li, .ux-undo p { display: flex; align-items: center; justify-content: space-between }
.ux-undo li { min-height: 50px; font-weight: 600 }
.ux-undo button { min-height: 44px; padding: 8px 4px; border: 0; background: none; color: var(--red); ${FONT} }
.ux-undo p { margin: 6px -8px 8px; padding: 2px 16px; border-radius: 14px; background: var(--btn); color: var(--btn-ink) }
.ux-undo p button { color: inherit; text-decoration: underline; text-underline-offset: 4px }
.ux-undo [hidden] { display: none }`,
      j(root) {
        const bar = root.querySelector('.ux-undo p');
        let last, timer;
        root.querySelectorAll('.ux-undo li button').forEach(btn => btn.addEventListener('click', () => {
          last = btn.parentElement;
          last.hidden = true;
          bar.querySelector('span').textContent = `已刪除「${last.querySelector('span').textContent}」`;
          bar.hidden = false;
          clearTimeout(timer);
          // 時間到了，才真的從資料庫刪掉
          timer = setTimeout(() => { bar.hidden = true; }, 8000);
        }));
        bar.querySelector('button').addEventListener('click', () => { last.hidden = false; bar.hidden = true; clearTimeout(timer); });
      }, bad: { j(root) { root.querySelectorAll('.ux-undo li button').forEach(b => b.addEventListener('click', () => b.parentElement.remove())); } } },
    { id: 'ux-confirm', n: '危險的事說清楚', e: 'Clear confirmation', say: '「確定要取消嗎？」按確定是取消還是不取消？',
      d: '寫出會少掉什麼，按鈕直接寫要做的事。', k: '確認 刪除 視窗 按錯 怕',
      do: ['標題寫出是哪一個、會少掉什麼。', '按鈕寫動作，例如「刪除相簿」，不寫「確定」。', '只有救不回來的事才問。'],
      h: `<div class="ux-confirm" role="group" aria-label="刪除確認">
  <b>刪除「京都旅行」？</b>
  <p>裡面的 48 張照片也會一起刪掉，之後找不回來。</p>
  <div><button>留著</button><button>刪除相簿</button></div>
</div>`,
      s: `.ux-confirm { ${BOX} }
.ux-confirm b { font-size: 19px }
.ux-confirm p { margin: 6px 0 16px; color: var(--ink-2) }
.ux-confirm div { display: grid; grid-template-columns: 1fr 1fr; gap: 10px }
.ux-confirm button { ${SUB} }
.ux-confirm button:last-child { background: #c81e1e; color: #fff }`,
      bad: { h: `<div class="ux-confirm"><b>警告</b><p>確定要取消刪除嗎？</p><div><button>取消</button><button>確定</button></div></div>`, s: `.ux-confirm button:last-child { background: var(--fill); color: var(--ink) }` } },
    { id: 'ux-apart', n: '危險按鈕離遠一點', e: 'Separate danger', say: '儲存旁邊就是刪除，好怕按錯。',
      d: '常按的放一起，刪除自己放一邊，長得也不一樣。', k: '刪除 按錯 怕 位置',
      do: ['刪除、清空這類按鈕，不要緊貼常用的按鈕。', '樣子和顏色也要不同，不能只靠位置。', '不常用的危險動作，收進「更多」裡。'],
      h: `<div class="ux-apart"><button>刪除</button><button>預覽</button><button>儲存</button></div>`,
      s: `.ux-apart { ${BOX}; display: flex; gap: 8px }
.ux-apart button { ${SUB}; padding: 10px 18px }
.ux-apart button:first-child { margin-right: auto; padding-inline: 4px; background: none; color: var(--red) }
.ux-apart button:last-child { background: var(--btn); color: var(--btn-ink) }`,
      bad: { h: `<div class="ux-apart"><button>預覽</button><button>儲存</button><button>刪除</button></div>`, s: `.ux-apart { gap: 2px; justify-content: center } .ux-apart button, .ux-apart button:first-child, .ux-apart button:last-child { margin: 0; padding: 10px 18px; background: var(--btn); color: var(--btn-ink) }` } },
    { id: 'ux-draft', n: '關掉也不會不見', e: 'Saved draft', say: '寫了好久，不小心關掉就全沒了。',
      d: '邊寫邊留草稿，下次打開還在。', k: '草稿 不見 自動 儲存 怕',
      do: ['邊打邊存草稿，不用按任何東西。', '再打開時自動放回來，並說這是上次寫的。', '送出成功後才把草稿清掉。'],
      h: `<div class="ux-draft">
  <label for="draft">留言</label>
  <textarea id="draft" rows="2" placeholder="先打幾個字"></textarea>
  <span role="status"></span>
  <button type="button">假裝關掉再打開</button>
</div>`,
      s: `.ux-draft { ${BOX}; display: grid; gap: 6px }
.ux-draft label { font-weight: 600 }
.ux-draft textarea { ${INP}; resize: none }
.ux-draft span { min-height: 22px; color: var(--ink-2); font-size: 14px }
.ux-draft button { ${SUB} }`,
      j(root) {
        const box = root.querySelector('.ux-draft'), text = box.querySelector('textarea'), note = box.querySelector('span');
        const key = 'ux-draft';
        const open = () => {
          try { text.value = localStorage.getItem(key) || ''; } catch { /* 不能儲存時就當作沒有草稿 */ }
          note.textContent = text.value ? '上次寫到一半的，幫你留著了' : '';
        };
        text.addEventListener('input', () => { try { localStorage.setItem(key, text.value); } catch { /* 同上 */ } note.textContent = '草稿已留著'; });
        // 示範用的按鈕，正式網站可以拿掉
        box.querySelector('button').addEventListener('click', () => { text.value = ''; note.textContent = ''; setTimeout(open, 500); });
        open();
      }, bad: { j(root) { const b = root.querySelector('.ux-draft'); b.querySelector('button').addEventListener('click', () => { b.querySelector('textarea').value = ''; }); } } },
    { id: 'ux-human', n: '出錯時說人話', e: 'Helpful errors', say: '跳出一串英文和數字，我做錯什麼了嗎？',
      d: '說發生什麼事、東西還在不在、接下來怎麼辦。', k: '錯誤 訊息 失敗 看不懂 怕',
      do: ['依序說：發生什麼、有沒有損失、可以怎麼做。', '不要怪使用者，也不要只丟錯誤代碼。', '旁邊直接放「再試一次」。'],
      h: `<div class="ux-human" role="alert">
  <b>還沒送出去</b>
  <p>網路好像斷了。你寫的內容都還在，連上之後再試一次就好。</p>
  <button>再試一次</button>
</div>`,
      s: `.ux-human { ${BOX} }
.ux-human b { font-size: 19px }
.ux-human p { margin: 6px 0 14px; color: var(--ink-2) }
.ux-human button { ${BTN} }`,
      bad: { h: `<div class="ux-human"><b>Error 500</b><p>Uncaught exception: request failed (code: 0x80072EE7)</p><button>OK</button></div>` } },
    { id: 'ux-why-off', n: '不能按要說原因', e: 'Explain disabled', say: '按鈕是灰的，我不知道少了什麼。',
      d: '按鈕旁邊寫還差什麼，補齊就亮起來。', k: '按鈕 灰色 不能按 停用 沒反應',
      do: ['按鈕不能按時，旁邊寫出還差哪些。', '補一項就少一項，全部好了按鈕馬上能按。', '更好的做法：讓它可以按，按了再指出缺的地方。'],
      h: `<div class="ux-why-off">
  <div><button aria-pressed="false">選日期</button><button aria-pressed="false">選人數</button></div>
  <button disabled>預約</button>
  <p role="status"></p>
</div>`,
      s: `.ux-why-off { ${BOX}; display: grid; gap: 10px; text-align: center }
.ux-why-off > div { display: grid; grid-template-columns: 1fr 1fr; gap: 8px }
.ux-why-off > div button { ${SUB} }
.ux-why-off [aria-pressed=true]::before { content: "✓ " }
.ux-why-off > button { ${BTN} }
.ux-why-off > button:disabled { background: var(--fill); color: var(--ink-3); cursor: not-allowed }
.ux-why-off p { min-height: 23px; margin: 0; color: var(--ink-2); font-size: 14px }`,
      j(root) {
        const box = root.querySelector('.ux-why-off'), picks = [...box.querySelectorAll(':scope > div button')], go = box.querySelector(':scope > button');
        const draw = () => {
          const left = picks.filter(b => b.getAttribute('aria-pressed') !== 'true').map(b => b.textContent);
          go.disabled = left.length > 0;
          box.querySelector('p').textContent = left.length ? `還差：${left.join('、')}` : '都選好了，可以預約';
        };
        picks.forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); draw(); }));
        draw();
      }, bad: { j: 1, s: `.ux-why-off p { visibility: hidden } .ux-why-off [aria-pressed=true]::before { content: none }` } }
  ]);

  /* ---------- 看不看得懂 ---------- */
  add('read', [
    { id: 'ux-answer', n: '答案放最前面', e: 'Answer first', say: '我只想知道今天有沒有開，找了好久。',
      d: '大家最常問的那件事，用最大的字先講。', k: '重點 資訊 營業時間 看不懂 找不到',
      do: ['先想大家打開這頁最想知道什麼，放在第一行。', '答案用一句話講完，細節放下面。', '會變的資訊，例如有沒有開，直接算好給人看。'],
      h: `<div class="ux-answer"><b>現在有開</b><span>今天到晚上 9 點</span><p>週二公休。其他日子上午 11 點開始。</p></div>`,
      s: `.ux-answer { ${BOX}; display: grid; gap: 2px }
.ux-answer b { color: var(--ok); font-size: 32px; line-height: 1.25 }
.ux-answer span { font-size: 19px; font-weight: 600 }
.ux-answer p { margin: 10px 0 0; color: var(--ink-2) }`,
      bad: { h: `<div class="ux-answer"><p>感謝您蒞臨本店官方網站。本店自開業以來秉持熱忱服務每一位貴賓，營業時間原則上為週三至週一 11:00–21:00（最後點餐 20:30），週二公休，如遇特殊狀況將另行公告。</p></div>`, s: `.ux-answer p { margin: 0 }` } },
    { id: 'ux-scan', n: '分段讓人好掃', e: 'Scannable text', say: '一大坨字，看了就不想看。',
      d: '拆成小標題和短句，用掃的也抓得到重點。', k: '文字 排版 太長 段落 看不懂',
      do: ['一段只講一件事，最多三行。', '每段前面放小標題，寫重點，不寫「說明」。', '三個以上並列的東西改成清單。'],
      h: `<div class="ux-scan"><b>帶什麼</b><p>圍裙和毛巾，其他我們準備。</p><b>多久</b><p>兩個小時，做一個杯子。</p><b>什麼時候拿</b><p>燒好大約要三週，可以寄到家。</p></div>`,
      s: `.ux-scan { ${BOX}; line-height: 1.5 }
.ux-scan p { margin: 0 0 10px; color: var(--ink-2) }
.ux-scan p:last-child { margin: 0 }`,
      bad: { h: `<div class="ux-scan"><p>上課的時候請記得攜帶圍裙和毛巾，其他的工具和材料我們都會準備，課程時間大約是兩個小時，每個人可以做一個杯子，做好之後因為需要陰乾和燒製所以大約要三週才能拿到成品，如果不方便過來拿的話也可以選擇寄到家裡。</p></div>`, s: `.ux-scan { line-height: 1.35 }` } },
    { id: 'ux-contrast', n: '字要看得清楚', e: 'Readable contrast', say: '字好淡好小，我要瞇著眼睛看。',
      d: '內文夠大，顏色和背景差得夠多。', k: '對比 字體大小 灰色 看不清楚 老花',
      do: ['內文至少 16px，行高約 1.5 到 1.7。', '文字和背景的對比至少 4.5 比 1。', '放大到 200% 時，內容不會被切掉。'],
      h: `<div class="ux-contrast"><b>山邊的小旅館</b><p>只有六個房間。早上會有鳥叫，晚上看得到星星。</p></div>`,
      s: `.ux-contrast { ${BOX} }
.ux-contrast b { font-size: 21px }
.ux-contrast p { margin: 8px 0 0; color: var(--ink); font-size: 17px; line-height: 1.65 }`,
      bad: { s: `.ux-contrast b { font-size: 14px; font-weight: 400; color: color-mix(in srgb, var(--ink) 38%, var(--card)) } .ux-contrast p { font-size: 11px; line-height: 1.3; color: color-mix(in srgb, var(--ink) 28%, var(--card)) }` } },
    { id: 'ux-group', n: '相關的靠在一起', e: 'Proximity', say: '這個價錢是上面那個的，還是下面那個的？',
      d: '同一組靠近，不同組拉開，不用畫線也分得出來。', k: '間距 分組 排版 看不懂 靠近',
      do: ['同一組裡的間距，要明顯小於組和組之間的間距。', '標題要離自己的內容近，離上一段遠。', '間距只用固定幾種，例如 4、8、16、32。'],
      h: `<div class="ux-group"><p><b>拿鐵</b><span>120 元</span></p><p><b>肉桂捲</b><span>90 元</span></p><p><b>檸檬塔</b><span>150 元</span></p></div>`,
      s: `.ux-group { ${BOX}; display: grid; gap: 18px; text-align: center }
.ux-group p { display: grid; margin: 0; line-height: 1.4 }
.ux-group span { color: var(--ink-2) }`,
      bad: { s: `.ux-group { gap: 8px } .ux-group p { gap: 8px } .ux-group span { color: var(--ink) } .ux-group b { font-weight: 400 }` } },
    { id: 'ux-plain', n: '用平常說話的字', e: 'Plain language', say: '每個字都認識，合起來看不懂。',
      d: '把專有名詞換成大家平常會說的話。', k: '文案 術語 看不懂 白話',
      do: ['寫完唸出來，像不像在跟朋友說話？', '專有名詞換成它的作用，例如「輸入簡訊裡的 6 個數字」。', '按鈕、標題、錯誤訊息用同一種說法。'],
      h: `<div class="ux-plain"><b>確認是你本人</b><p>我們傳了簡訊給你，請輸入裡面的 6 個數字。</p><button>沒收到，再傳一次</button></div>`,
      s: `.ux-plain { ${BOX} }
.ux-plain b { font-size: 19px }
.ux-plain p { margin: 6px 0 14px; color: var(--ink-2) }
.ux-plain button { ${SUB} }`,
      bad: { h: `<div class="ux-plain"><b>身分驗證程序</b><p>系統已發送 OTP 至您之行動裝置，請於時效內輸入以完成雙重驗證。</p><button>重新請求驗證碼</button></div>` } },
    { id: 'ux-compare', n: '幫我排在一起比', e: 'Side-by-side compare', say: '兩個方案差在哪？要一直來回看。',
      d: '同一件事排同一列，只列出不一樣的地方。', k: '比較 方案 表格 看不懂 選擇',
      do: ['同一個項目放在同一列，眼睛只要左右看。', '先列不一樣的，一樣的收起來。', '最多人適合哪一個，直接說原因。'],
      h: `<table class="ux-compare">
  <tr><td></td><th scope="col">體驗課</th><th scope="col">六週班</th></tr>
  <tr><th scope="row">時間</th><td>2 小時</td><td>每週 3 小時</td></tr>
  <tr><th scope="row">做幾個</th><td>1 個</td><td>自己決定</td></tr>
  <tr><th scope="row">適合</th><td>第一次玩</td><td>想學會拉坯</td></tr>
</table>`,
      s: `.ux-compare { ${BOX}; padding: 8px 14px; border-spacing: 0 }
.ux-compare td, .ux-compare th { padding: 9px 6px; text-align: left; font-weight: 600 }
.ux-compare tr + tr > * { border-top: 1px solid var(--line) }
.ux-compare [scope=col] { font-size: 17px }
.ux-compare [scope=row] { color: var(--ink-2); font-weight: 400; font-size: 14px }`,
      bad: { h: `<div class="ux-compare"><p>體驗課為 2 小時的課程，可製作 1 個作品，適合第一次接觸的學員。</p><p>六週班適合想學會拉坯的學員，作品數量可自行決定，每週上課 3 小時。</p></div>` } }
  ]);

  /* ---------- 等得煩不煩 ---------- */
  add('wait', [
    { id: 'ux-progress', n: '告訴我還要多久', e: 'Progress estimate', say: '一直轉，不知道是在跑還是當機。',
      d: '顯示做到哪裡、大概還要幾秒。', k: '等待 進度 上傳 等很久 載入',
      do: ['1 秒內會好的，不用特別顯示。', '超過 1 秒給動態提示，等更久的就要有進度。', '寫出正在做什麼，進度只能往前，不能倒退。'],
      h: `<div class="ux-progress"><button>上傳 12 張照片</button><i><u></u></i><span role="status">按一下試試</span></div>`,
      s: `.ux-progress { ${BOX}; display: grid; gap: 12px }
.ux-progress button { ${BTN} }
.ux-progress button:disabled { background: var(--fill); color: var(--ink-2); cursor: default }
.ux-progress i { height: 8px; border-radius: 4px; background: var(--fill); overflow: hidden }
.ux-progress u { display: block; width: 0; height: 100%; border-radius: 4px; background: var(--link); transition: width .3s linear }
.ux-progress span { color: var(--ink-2); font-size: 14px }`,
      j(root) {
        const box = root.querySelector('.ux-progress'), btn = box.querySelector('button'), bar = box.querySelector('u'), note = box.querySelector('span');
        btn.addEventListener('click', () => {
          let done = 0;
          btn.disabled = true; bar.style.width = 0;
          // 示範用計時器，正式網站換成真的上傳進度
          const timer = setInterval(() => {
            done++;
            bar.style.width = `${done / 12 * 100}%`;
            note.textContent = done < 12 ? `第 ${done} 張，共 12 張，大約還要 ${Math.ceil((12 - done) * .4)} 秒` : '12 張都傳好了';
            if (done === 12) { clearInterval(timer); btn.disabled = false; btn.textContent = '再傳一次'; }
          }, 400);
        });
      }, bad: { h: `<div class="ux-progress"><button>上傳 12 張照片</button><span></span></div>`, j(root) { const b = root.querySelector('.ux-progress button'), n = root.querySelector('.ux-progress span'); b.addEventListener('click', () => { b.disabled = true; n.textContent = '請稍候'; setTimeout(() => { b.disabled = false; n.textContent = '完成'; }, 4800); }); } } },
    { id: 'ux-instant', n: '先變，再慢慢存', e: 'Optimistic update', say: '按個讚也要等，感覺好鈍。',
      d: '畫面馬上變，背後再去存，失敗才改回來。', k: '等待 按讚 慢 即時 等很久',
      do: ['很少失敗的小動作，畫面先變再送出去。', '如果沒存到，改回原樣並說一聲。', '付款、刪除這種重要的事，不要用這招。'],
      h: `<button class="ux-instant" aria-pressed="false"><span>♡</span> <b>27</b></button>`,
      s: `.ux-instant { display: flex; align-items: center; gap: 10px; min-height: 56px; padding: 10px 26px; border: 0; border-radius: 999px; background: var(--card); color: var(--ink); font: inherit; font-size: 20px; cursor: pointer; transition: transform .15s }
.ux-instant:active { transform: scale(.94) }
.ux-instant span { font-size: 28px; line-height: 1 }
.ux-instant[aria-pressed=true] span { color: #ff453a }`,
      j(root) {
        const btn = root.querySelector('.ux-instant');
        const show = on => {
          btn.setAttribute('aria-pressed', on);
          btn.querySelector('span').textContent = on ? '♥' : '♡';
          btn.querySelector('b').textContent = on ? 28 : 27;
        };
        btn.addEventListener('click', () => {
          const on = btn.getAttribute('aria-pressed') !== 'true';
          show(on);
          // 在這裡送出，如果失敗就 show(!on) 並告訴使用者
        });
      }, bad: { j(root) { const b = root.querySelector('.ux-instant'); let busy; b.addEventListener('click', () => { if (busy) return; busy = 1; setTimeout(() => { busy = 0; const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.querySelector('span').textContent = on ? '♥' : '♡'; b.querySelector('b').textContent = on ? 28 : 27; }, 1500); }); } } },
    { id: 'ux-first', n: '好了的先給我看', e: 'Load in order', say: '要等全部好了，才看得到第一個字。',
      d: '文字先出來，照片慢慢補，不用整頁一起等。', k: '載入 等待 轉圈 骨架 等很久', once: 1,
      do: ['文字和主要按鈕最先出現。', '照片和次要內容晚一點補上，位置先留好。', '不要用整頁的轉圈圈擋住已經好的內容。'],
      h: `<div class="ux-first"><div><img src="photo-1.svg" alt="山"></div><b>走進山裡</b><span>三天兩夜，走得慢一點。</span></div>`,
      s: `.ux-first { ${BOX}; display: grid; gap: 4px; padding: 14px }
.ux-first div { height: 104px; margin-bottom: 8px; border-radius: 12px; background: var(--fill); overflow: hidden }
.ux-first img { display: block; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity .4s }
.ux-first .on img { opacity: 1 }
.ux-first b { font-size: 18px }
.ux-first span { color: var(--ink-2) }`,
      j(root) {
        const box = root.querySelector('.ux-first div'), img = box.querySelector('img');
        // 示範時故意晚 1.8 秒；正式網站改成圖片載入完就顯示
        const show = () => box.classList.add('on');
        setTimeout(() => img.complete ? show() : img.addEventListener('load', show), 1800);
      }, bad: { s: `.ux-first { position: relative } .ux-first > * { visibility: hidden } .ux-first::after { content: ""; position: absolute; inset: 0; width: 34px; height: 34px; margin: auto; border: 4px solid var(--fill); border-top-color: var(--ink); border-radius: 50%; animation: ux-spin 1s linear infinite } .ux-first.on > * { visibility: visible } .ux-first.on img { opacity: 1 } .ux-first.on::after { content: none } @keyframes ux-spin { to { rotate: 1turn } }`, j(root) { setTimeout(() => root.querySelector('.ux-first')?.classList.add('on'), 3000); } } },
    { id: 'ux-stable', n: '畫面不會突然跳', e: 'No layout shift', say: '正要按，畫面忽然往下掉，按到別的。',
      d: '照片還沒來，先把位子留好。', k: '跳動 位移 圖片 按錯 CLS', once: 1,
      do: ['照片都寫 width 和 height，或用 aspect-ratio 留位子。', '晚到的通知用浮的，不要把內容往下推。', '用 CLS 檢查，目標是 0.1 以下。'],
      h: `<div class="ux-stable"><div><img src="photo-3.svg" alt="咖啡"></div><button>訂這一杯</button></div>`,
      s: `.ux-stable { ${BOX}; display: grid; gap: 10px; align-content: start; height: 186px; padding: 14px }
.ux-stable div { aspect-ratio: 5 / 2; border-radius: 12px; background: var(--fill); overflow: hidden }
.ux-stable img { display: block; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity .3s }
.ux-stable .on img { opacity: 1 }
.ux-stable button { ${BTN} }`,
      j(root) {
        const box = root.querySelector('.ux-stable div'), img = box.querySelector('img');
        const show = () => box.classList.add('on');
        // 示範時故意晚 1.5 秒
        setTimeout(() => img.complete ? show() : img.addEventListener('load', show), 1500);
      }, bad: { j: 1, s: `.ux-stable div:not(.on) { display: none } .ux-stable img { transition: none }` } },
    { id: 'ux-once', n: '不會送出兩次', e: 'Prevent double submit', say: '按了沒動靜，又按一次，結果買了兩份。',
      d: '按下去就鎖住，並寫「送出中」。', k: '重複 送出 付款 沒反應 等待',
      do: ['第一次按下後馬上鎖住，直到有結果。', '按鈕上的字改成正在做的事。', '伺服器也要擋重複的訂單，不能只靠按鈕。'],
      h: `<div class="ux-once"><button>付款 480 元</button><span role="status">連按幾下試試</span></div>`,
      s: `.ux-once { ${BOX}; display: grid; gap: 12px; text-align: center }
.ux-once button { ${BTN} }
.ux-once button:disabled { opacity: .6; cursor: default }
.ux-once span { color: var(--ink-2) }`,
      j(root) {
        const btn = root.querySelector('.ux-once button'), note = root.querySelector('.ux-once span');
        btn.addEventListener('click', () => {
          btn.disabled = true;
          btn.textContent = '付款中，請不要關掉';
          note.textContent = '店家收到 1 張訂單';
          // 等伺服器回覆後再打開按鈕
          setTimeout(() => { btn.disabled = false; btn.textContent = '付款 480 元'; }, 2500);
        });
      }, bad: { j(root) { let n = 0; root.querySelector('.ux-once button').addEventListener('click', () => { n++; root.querySelector('.ux-once span').textContent = `店家收到 ${n} 張訂單`; }); } } },
    { id: 'ux-cancel', n: '等太久可以取消', e: 'Cancelable wait', say: '卡在這裡出不去，只好整個關掉。',
      d: '等的時候一直有取消，並說取消後會怎樣。', k: '等待 取消 停止 載入 等很久',
      do: ['可能超過 10 秒的事，一定要能取消。', '取消後說清楚哪些做了、哪些沒做。', '可以的話，讓它在背後做，人先去做別的。'],
      h: `<div class="ux-cancel"><b role="status">正在整理照片</b><i></i><button>取消</button></div>`,
      s: `.ux-cancel { ${BOX}; display: grid; gap: 16px; text-align: center }
.ux-cancel b { font-size: 17px }
.ux-cancel i { height: 6px; border-radius: 3px; background: linear-gradient(90deg, var(--fill) 30%, var(--link) 50%, var(--fill) 70%) 100% 0 / 300% 100%; animation: ux-run 1.6s linear infinite }
.ux-cancel.off i { background: var(--fill); animation: none }
.ux-cancel button { ${SUB} }
@keyframes ux-run { to { background-position: 0 0 } }`,
      j(root) {
        const box = root.querySelector('.ux-cancel');
        box.querySelector('button').addEventListener('click', () => {
          const off = box.classList.toggle('off');
          box.querySelector('b').textContent = off ? '停下來了，照片都沒有動到' : '正在整理照片';
          box.querySelector('button').textContent = off ? '重新開始' : '取消';
        });
      }, bad: { h: `<div class="ux-cancel"><b>處理中，請勿關閉視窗</b><i></i></div>` } }
  ]);

  /* ---------- 用起來順不順手 ---------- */
  const PHONE = 'position: relative; width: 118px; height: 188px; border: 5px solid var(--ink); border-radius: 22px; background: var(--card); overflow: hidden';
  add('hand', [
    { id: 'ux-target', n: '按鈕夠大才好按', e: 'Touch target', say: '字太小又擠在一起，一直按到旁邊。',
      d: '能按的地方至少 44px，彼此留一點距離。', k: '手機 按鈕 太小 按錯 觸控',
      do: ['能按的範圍做到 44 × 44px，最少也要 24 × 24px。', '圖示可以小，但周圍的空白也要按得到。', '並排的按鈕之間至少留 8px。'],
      h: `<div class="ux-target"><div><button>編輯</button><button>分享</button><button>刪除</button></div><span role="status">用手指按按看</span></div>`,
      s: `.ux-target { ${BOX}; display: grid; gap: 12px; text-align: center }
.ux-target div { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px }
.ux-target button { min-height: 48px; border: 0; border-radius: 14px; background: var(--fill); color: var(--ink); ${FONT} }
.ux-target span { color: var(--ink-2); font-size: 14px }`,
      j(root) {
        root.querySelectorAll('.ux-target button').forEach(btn => btn.addEventListener('click', () => {
          root.querySelector('.ux-target span').textContent = `你按到「${btn.textContent}」`;
        }));
      }, bad: { j: 1, s: `.ux-target div { display: flex; justify-content: flex-end; gap: 1px } .ux-target button { min-height: 0; padding: 0 2px; border-radius: 2px; font-size: 10px; line-height: 1.3 }` } },
    { id: 'ux-thumb', n: '常按的放在下面', e: 'Thumb zone', say: '手機一隻手拿，按不到最上面那顆。',
      d: '主要按鈕固定在底部，大拇指剛好碰得到。', k: '手機 單手 拇指 底部',
      do: ['手機版的主要按鈕固定在畫面底部。', '避開手機最底下的橫條，用 safe-area-inset-bottom 留空。', '頁面底部多留空間，最後一行才不會被擋住。'],
      h: `<div class="ux-thumb"><p></p><p></p><p></p><i></i><button>預約</button></div>`,
      s: `.ux-thumb { ${PHONE}; padding: 34px 12px }
.ux-thumb p { height: 8px; margin: 0 0 8px; border-radius: 4px; background: var(--fill) }
.ux-thumb p:nth-child(3) { width: 60% }
.ux-thumb i { position: absolute; right: -70px; bottom: -70px; width: 210px; height: 210px; border-radius: 50%; background: color-mix(in srgb, var(--ok) 22%, transparent) }
.ux-thumb button { position: absolute; inset: auto 8px 10px; min-height: 36px; border: 0; border-radius: 999px; background: var(--btn); color: var(--btn-ink); ${FONT}; font-size: 14px }`,
      b: '手機外框只是示意，複製到的是手機上會固定在底部的按鈕。綠色的範圍，是右手拿手機時大拇指比較好按的地方。',
      code: { html: `<div class="ux-thumb"><button>預約</button></div>`, css: `/* 手機上固定在底部，電腦上照一般排版 */
@media (max-width: 700px) {
  body { padding-bottom: 96px }
  .ux-thumb {
    position: fixed; inset: auto 0 0; z-index: 10;
    padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 0px));
    background: #ffffffe6; backdrop-filter: blur(12px);
  }
  .ux-thumb button { width: 100% }
}
.ux-thumb button { min-height: 48px; padding: 12px 28px; border: 0; border-radius: 999px; background: #1d1d1f; color: #fff; font: inherit; font-weight: 600; cursor: pointer }` },
      bad: { s: `.ux-thumb button { inset: 6px 6px auto auto; min-height: 20px; padding: 2px 8px; font-size: 11px }` } },
    { id: 'ux-keyboard', n: '跳出對的鍵盤', e: 'Right keyboard', say: '要打電話號碼，卻跳出一整排英文。',
      d: '填數字就跳數字鍵盤，填信箱就有 @。', k: '手機 鍵盤 數字 表單 inputmode',
      do: ['電話用 type="tel"，信箱用 type="email"。', '驗證碼、數量用 inputmode="numeric"。', '加上 autocomplete，手機可以自動帶入。'],
      h: `<div class="ux-keyboard"><span>手機號碼</span><b>0912|</b><div>${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(n => `<i>${n}</i>`).join('')}</div></div>`,
      s: `.ux-keyboard { width: 220px; padding: 12px; border-radius: 20px; background: var(--card); font-size: 14px }
.ux-keyboard span { color: var(--ink-2) }
.ux-keyboard b { display: block; margin: 2px 0 8px; padding: 6px 12px; border: 1.5px solid var(--ink-3); border-radius: 10px; font-size: 16px }
.ux-keyboard div { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px }
.ux-keyboard i { display: grid; place-items: center; height: 23px; border-radius: 6px; background: var(--fill); font-style: normal; font-weight: 600 }`,
      b: '圖裡的鍵盤只是示意，效果要用手機打開才看得到。',
      code: { css: `.ux-keyboard { display: grid; gap: 12px; width: min(100%, 320px); padding: 18px; border-radius: 20px; background: #fff; box-sizing: border-box }
.ux-keyboard label { color: #6e6e73; font-size: 14px }
.ux-keyboard input { display: block; box-sizing: border-box; width: 100%; min-height: 48px; margin-top: 2px; padding: 6px 12px; border: 1.5px solid #86868b; border-radius: 10px; background: #fff; color: #1d1d1f; font: inherit; font-size: 16px; font-weight: 600 }`, html: `<div class="ux-keyboard">
<label>手機號碼
  <input type="tel" inputmode="tel" autocomplete="tel">
</label>
<label>電子信箱
  <input type="email" inputmode="email" autocomplete="email">
</label>
<label>簡訊驗證碼
  <input inputmode="numeric" autocomplete="one-time-code" maxlength="6">
</label>
<label>數量
  <input inputmode="numeric" value="1">
</label>
</div>` },
      bad: { h: `<div class="ux-keyboard"><span>手機號碼</span><b>0912|</b><div>${[...'qwertyuiopasdfghjkl↵zxcvbnm,.⌫'].map(n => `<i>${n}</i>`).join('')}</div></div>`, s: `.ux-keyboard div { grid-template-columns: repeat(10, 1fr); gap: 3px } .ux-keyboard i { height: 32px; font-size: 12px }` } },
    { id: 'ux-visible', n: '不用滑過才看得到', e: 'No hover-only actions', say: '朋友說那裡有按鈕，我手機上怎麼沒有？',
      d: '重要的按鈕一直都在，不要藏在滑鼠底下。', k: '手機 滑過 隱藏 找不到 hover',
      do: ['手機沒有滑過這個動作，重要功能要直接看得到。', '電腦上想藏起來，用 @media (hover: hover) 包住。', '用鍵盤移到時也要出現。'],
      h: `<ul class="ux-visible"><li>京都旅行<button>分享</button></li><li>家裡的貓<button>分享</button></li><li>週末市集<button>分享</button></li></ul>`,
      s: `.ux-visible { ${BOX}; margin: 0; padding: 8px 18px; list-style: none }
.ux-visible li { display: flex; align-items: center; justify-content: space-between; min-height: 54px; font-weight: 600 }
.ux-visible li + li { border-top: 1px solid var(--line) }
.ux-visible button { min-height: 44px; padding: 8px; border: 0; background: none; color: var(--link); ${FONT} }`,
      bad: { s: `.ux-visible button { opacity: 0 } .ux-visible li:hover button { opacity: 1 }` } },
    { id: 'ux-focus', n: '用鍵盤也知道在哪', e: 'Visible focus', say: '我用 Tab 鍵移動，不知道跑到哪了。',
      d: '選到的地方有明顯的框，不用滑鼠也能操作。', k: '鍵盤 無障礙 焦點 tab 框',
      do: ['不要直接拿掉 outline，要換成更清楚的框。', '用 :focus-visible，滑鼠點的時候就不會出現。', '移動順序要和畫面看到的順序一樣。'],
      h: `<div class="ux-focus"><div><button>首頁</button><button>作品</button><button>聯絡</button></div><button>按一下，等於按 Tab 鍵</button></div>`,
      s: `.ux-focus { ${BOX}; display: grid; gap: 16px }
.ux-focus div { display: flex; justify-content: space-between }
.ux-focus div button { min-height: 44px; padding: 8px 18px; border: 0; border-radius: 12px; background: var(--fill); color: var(--ink); ${FONT} }
.ux-focus div button:focus { outline: 3px solid var(--link); outline-offset: 3px }
.ux-focus > button { min-height: 44px; border: 0; background: none; color: var(--link); ${FONT} }
/* 下面這一行整個網站共用，放一次就好 */
:focus-visible { outline: 3px solid var(--link, #0066cc); outline-offset: 3px }`,
      j(root) {
        const all = [...root.querySelectorAll('.ux-focus div button')];
        let at = -1;
        const next = root.querySelector('.ux-focus > button');
        next.addEventListener('mousedown', e => e.preventDefault());
        next.addEventListener('click', () => { at = (at + 1) % all.length; all[at].focus(); });
      },
      bad: { j: 1, s: `.ux-focus div button:focus { outline: none }` } },
    { id: 'ux-stepper', n: '用對的工具選', e: 'Right control', say: '只是要選 2 個，選單卻從 1 排到 99。',
      d: '數量少就用加減，一兩下就好。', k: '數量 加減 下拉選單 選擇 麻煩',
      do: ['數量通常很少時用加減，也讓人可以直接打數字。', '選項在五個以內，全部攤開，不用下拉。', '先放最多人選的答案，大部分人就不用改。'],
      h: `<div class="ux-stepper"><span>幾位？</span><button aria-label="少一位">−</button><b role="status">2</b><button aria-label="多一位">+</button></div>`,
      s: `.ux-stepper { ${BOX}; display: flex; align-items: center; gap: 6px }
.ux-stepper span { margin-right: auto; font-size: 17px; font-weight: 600 }
.ux-stepper button { width: 48px; height: 48px; padding: 0; border: 0; border-radius: 50%; background: var(--fill); color: var(--ink); font: inherit; font-size: 24px; cursor: pointer }
.ux-stepper button:disabled { opacity: .35; cursor: default }
.ux-stepper b { min-width: 40px; font-size: 22px; text-align: center; font-variant-numeric: tabular-nums }`,
      j(root) {
        const [less, more] = root.querySelectorAll('.ux-stepper button'), num = root.querySelector('.ux-stepper b');
        const MIN = 1, MAX = 12;
        const move = d => {
          const n = Math.min(MAX, Math.max(MIN, +num.textContent + d));
          num.textContent = n;
          less.disabled = n === MIN; more.disabled = n === MAX;
        };
        less.addEventListener('click', () => move(-1));
        more.addEventListener('click', () => move(1));
      }, bad: { h: `<div class="ux-stepper"><span>幾位？</span><select aria-label="幾位">${Array.from({ length: 99 }, (_, i) => `<option>${i + 1}</option>`).join('')}</select></div>`, s: `.ux-stepper select { min-height: 32px; padding: 4px 10px; font: inherit }` } }
  ]);

  /* ---------- 安不安心 ---------- */
  add('trust', [
    { id: 'ux-price', n: '總共多少先講', e: 'Upfront pricing', say: '到最後一步，才多出一堆費用。',
      d: '一開始就看得到總價，和每一筆是什麼。', k: '價格 費用 運費 結帳 騙',
      do: ['第一次出現價錢時，就寫含不含運費和手續費。', '結帳前列出每一筆，總共多少放最大。', '運費要看地址才知道時，先說大概的範圍。'],
      h: `<div class="ux-price"><p>陶藝課<span>1,200 元</span></p><p>材料和燒製<span>200 元</span></p><p><b>總共</b><b>1,400 元</b></p><button>付款 1,400 元</button></div>`,
      s: `.ux-price { ${BOX}; padding: 14px 18px }
.ux-price p { display: flex; justify-content: space-between; align-items: baseline; margin: 0; line-height: 1.8; color: var(--ink-2) }
.ux-price p:nth-of-type(3) { margin: 6px 0 12px; border-top: 1px solid var(--line); color: var(--ink); font-size: 20px }
.ux-price button { ${BTN}; width: 100% }`,
      bad: { h: `<div class="ux-price"><p>陶藝課<span>1,200 元</span></p><p><small>*費用依實際狀況計算</small></p><button>付款</button><p role="status"></p></div>`, s: `.ux-price small { font-size: 10px; color: var(--ink-3) } .ux-price p:last-child { margin-top: 8px; border: 0; color: var(--red); font-size: 15px }`, j(root) { root.querySelector('.ux-price button').addEventListener('click', () => { root.querySelector('.ux-price p:last-child').textContent = '另收材料費 200、手續費 60'; }); } } },
    { id: 'ux-decline', n: '拒絕也一樣好按', e: 'Equal choices', say: '只看到全部同意，不要的那個藏在哪？',
      d: '同意和不同意一樣大、一樣清楚。', k: 'cookie 同意 拒絕 隱私 騙',
      do: ['同意和拒絕放在同一層，大小、顏色一樣明顯。', '拒絕不需要多按好幾下。', '不要寫讓人有罪惡感的字，例如「不，我不想省錢」。'],
      h: `<div class="ux-decline"><b>可以記錄你看了哪些頁面嗎？</b><p>用來知道哪些內容有人看。不同意也能正常使用。</p><div><button>不要</button><button>可以</button></div></div>`,
      s: `.ux-decline { ${BOX} }
.ux-decline b { font-size: 17px }
.ux-decline p { margin: 6px 0 14px; color: var(--ink-2) }
.ux-decline div { display: grid; grid-template-columns: 1fr 1fr; gap: 8px }
.ux-decline button { ${SUB} }`,
      bad: { h: `<div class="ux-decline"><b>我們重視您的隱私</b><p>繼續使用即表示您同意我們與 318 家夥伴共享資料。</p><button>全部接受</button><small>管理偏好設定</small></div>`, s: `.ux-decline button { width: 100%; background: var(--btn); color: var(--btn-ink) } .ux-decline small { display: block; margin-top: 8px; color: var(--ink-3); font-size: 10px; text-align: center }` } },
    { id: 'ux-uncheck', n: '不偷偷幫我勾', e: 'No pre-checked boxes', say: '我沒說要收廣告信，怎麼一直寄來？',
      d: '要不要都讓人自己勾，一開始是空的。', k: '勾選 訂閱 廣告 同意 預設 騙',
      do: ['需要同意的選項，一開始都不勾。', '用正面的句子，不寫「不勾選表示同意」。', '必須同意的和可以不要的，分開寫。'],
      h: `<div class="ux-uncheck"><label><input type="checkbox"><span>我想收到新課程通知<small>一個月最多兩封，隨時可以取消</small></span></label><button>完成報名</button></div>`,
      s: `.ux-uncheck { ${BOX}; display: grid; gap: 16px }
.ux-uncheck label { display: flex; gap: 12px; font-weight: 600; cursor: pointer }
.ux-uncheck input { flex: none; width: 24px; height: 24px; margin: 0; accent-color: var(--link) }
.ux-uncheck small { display: block; margin-top: 2px; color: var(--ink-2); font-size: 14px; font-weight: 400 }
.ux-uncheck button { ${BTN} }`,
      bad: { h: `<div class="ux-uncheck"><button>完成報名</button><label><input type="checkbox" checked><span><small>如不希望不收到本公司及合作夥伴之優惠訊息，請取消勾選</small></span></label></div>`, s: `.ux-uncheck input { width: 12px; height: 12px } .ux-uncheck small { margin: -2px 0 0; font-size: 11px; line-height: 1.4; color: var(--ink-3) } .ux-uncheck label { gap: 6px }` } },
    { id: 'ux-quit', n: '取消跟訂閱一樣快', e: 'Easy to cancel', say: '訂閱一秒鐘，取消找了半小時。',
      d: '取消就放在方案旁邊，還說可以用到哪一天。', k: '取消 訂閱 退訂 會員 騙',
      do: ['在哪裡訂的，就能在那裡取消。', '取消前說清楚可以用到哪天、會不會再扣款。', '最多留一次，之後就讓人走。'],
      h: `<div class="ux-quit"><b>每月方案</b><p>下次扣款：1 月 15 日，150 元</p><div><button>換方案</button><button>取消訂閱</button></div><span role="status"></span></div>`,
      s: `.ux-quit { ${BOX} }
.ux-quit b { font-size: 19px }
.ux-quit p { margin: 4px 0 14px; color: var(--ink-2) }
.ux-quit div { display: grid; grid-template-columns: 1fr 1fr; gap: 8px }
.ux-quit button { ${SUB}; padding-inline: 10px }
.ux-quit span { display: block; min-height: 23px; margin-top: 10px; font-size: 14px }`,
      j(root) {
        const box = root.querySelector('.ux-quit'), btn = box.querySelector('button:last-child');
        let on = true;
        btn.addEventListener('click', () => {
          on = !on;
          btn.textContent = on ? '取消訂閱' : '還是留著';
          box.querySelector('p').textContent = on ? '下次扣款：1 月 15 日，150 元' : '不會再扣款';
          box.querySelector('span').textContent = on ? '' : '取消好了，可以用到 1 月 14 日。';
        });
      }, bad: { h: `<div class="ux-quit"><b>每月方案</b><p>尊榮會員專屬禮遇中</p><button>升級方案</button><small>如需終止服務，請於上班日 10:00–12:00 來電洽詢</small></div>`, s: `.ux-quit button { width: 100%; background: var(--btn); color: var(--btn-ink) } .ux-quit small { display: block; margin-top: 10px; color: var(--ink-3); font-size: 10px }` } },
    { id: 'ux-reason', n: '要資料先說原因', e: 'Explain the ask', say: '為什麼要我的電話？會不會一直打來？',
      d: '在欄位旁邊寫清楚拿來做什麼。', k: '隱私 電話 個資 表單 擔心',
      do: ['要個人資料時，旁邊用一句話說用途。', '說明不會拿來做什麼，也很有用。', '要開定位、相機時，等人按了相關功能再問。'],
      h: `<div class="ux-reason"><label for="tel">手機號碼</label><input id="tel" type="tel" autocomplete="tel" aria-describedby="tel-why"><p id="tel-why">只在包裹送到時傳簡訊給你，不會打電話推銷。</p></div>`,
      s: `.ux-reason { ${BOX} }
.ux-reason label { font-weight: 600 }
.ux-reason input { ${INP}; margin: 6px 0 8px }
.ux-reason p { margin: 0; color: var(--ink-2); font-size: 14px }`,
      bad: { h: `<div class="ux-reason"><label for="tel">手機號碼（必填）</label><input id="tel" type="tel"></div>` } },
    { id: 'ux-next', n: '說清楚接下來會怎樣', e: 'What happens next', say: '錢付了，然後呢？東西什麼時候會來？',
      d: '把接下來每一步和日子排出來，標出現在在哪。', k: '訂單 進度 配送 流程 擔心',
      do: ['付款或送出後，列出接下來的每一步。', '寫日期或星期，不寫「儘速處理」。', '每走一步就主動通知，不用人自己來查。'],
      h: `<ol class="ux-next"><li class="done"><b>收到訂單</b><span>今天</span></li><li aria-current="step"><b>正在包裝</b><span>明天寄出</span></li><li><b>送到你家</b><span>週五下午前</span></li></ol>`,
      s: `.ux-next { ${BOX}; display: grid; gap: 14px; margin: 0; padding-left: 50px; list-style: none }
.ux-next li { position: relative; display: flex; justify-content: space-between }
.ux-next li::before { content: ""; position: absolute; left: -31px; top: 3px; width: 17px; height: 17px; border: 2px solid var(--ink-3); border-radius: 50%; background: var(--card); z-index: 1 }
.ux-next li + li::after { content: ""; position: absolute; left: -23.5px; bottom: 50%; width: 2px; height: 36px; background: var(--line) }
.ux-next .done::before { border-color: var(--ok); background: var(--ok) }
.ux-next [aria-current]::before { border: 5px solid var(--link) }
.ux-next span { color: var(--ink-2) }`,
      bad: { h: `<div class="ux-next"><b>訂單已成立</b><span>我們將儘速為您處理。</span></div>`, s: `.ux-next { gap: 4px; padding-left: 18px }` } }
  ]);
}
