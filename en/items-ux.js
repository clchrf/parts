/* UX patterns: each item has say (what a visitor would complain about), do (the rules) and bad (the version without the fix, for comparison only, never copied) */
window.LIB = window.LIB || [];
{
  const add = (c, list) => list.forEach(x => LIB.push(Object.assign({ c }, x)));

  const FONT = 'font: inherit; font-size: 15px; font-weight: 600; cursor: pointer';
  const BTN = `min-height: 44px; padding: 10px 20px; border: 0; border-radius: 999px; background: var(--btn); color: var(--btn-ink); ${FONT}`;
  const SUB = `min-height: 44px; padding: 10px 20px; border: 0; border-radius: 999px; background: var(--fill); color: var(--ink); ${FONT}`;
  const INP = 'width: 100%; min-height: 44px; padding: 9px 14px; border: 1.5px solid var(--ink-3); border-radius: 12px; background: var(--card); color: var(--ink); font: inherit; font-size: 16px';
  const BOX = 'width: 290px; padding: 18px; border-radius: 20px; background: var(--card); box-shadow: 0 1px 2px #0000000f, 0 12px 28px -14px #00000033; font-size: 15px';

  add('react', [
    { id: 'ux-press', n: 'Buttons you can feel', e: 'Press feedback', say: 'I tapped it, but I can’t tell if it worked.',
      d: 'The moment a finger lands, the button shrinks a little and changes colour.', k: 'unresponsive button click feedback',
      do: ['Show a change within 0.1 seconds of the press.', 'Make four states look different: normal, hover, pressed and disabled.', 'Use the same reaction on everything that can be pressed.'],
      h: `<button class="ux-press">Book a table</button>`,
      s: `.ux-press { ${BTN}; transition: transform .1s, background-color .15s }
.ux-press:hover { background: color-mix(in srgb, var(--btn) 80%, var(--card)) }
.ux-press:active { transform: scale(.92); background: color-mix(in srgb, var(--btn) 65%, var(--card)) }`,
      bad: { s: `.ux-press, .ux-press:hover, .ux-press:active { transform: none; background: var(--btn); cursor: default }` } },
    { id: 'ux-saving', n: 'See that it’s saved', e: 'Save status', say: 'Did my changes actually get saved?',
      d: 'Shows “Saving” while you type and “Saved” once it’s done.', k: 'save automatic status unresponsive',
      do: ['Save automatically when typing stops, so nobody has to look for a save button.', 'Always show the status nearby: saving, saved or not saved.', 'If saving fails, say why and offer another try.'],
      h: `<div class="ux-saving">
  <label for="memo">Today’s notes</label>
  <textarea id="memo" rows="2">Type a few words here</textarea>
  <span role="status">Saved</span>
</div>`,
      s: `.ux-saving { ${BOX}; display: grid; gap: 8px }
.ux-saving label { font-weight: 600 }
.ux-saving textarea { ${INP}; resize: none }
.ux-saving span { color: var(--ink-2); font-size: 14px }`,
      j(root) {
        const box = root.querySelector('.ux-saving'), note = box.querySelector('span');
        let timer;
        box.querySelector('textarea').addEventListener('input', () => {
          note.textContent = 'Saving…';
          clearTimeout(timer);
          timer = setTimeout(() => {
            // Save the content for real here, then change the text once it succeeds
            note.textContent = 'Saved';
          }, 800);
        });
      }, bad: { s: `.ux-saving span { display: none }` } },
    { id: 'ux-added', n: 'See what you added', e: 'Visible result', say: 'I pressed Add. Now what?',
      d: 'The basket number gives a little jump and the button changes to “Added”.', k: 'basket unresponsive add number',
      do: ['Show the result of an action where the visitor can see it.', 'Give the number a small jump when it changes, to draw the eye.', 'Change the button text too, then switch it back after a moment.'],
      h: `<div class="ux-added">
  <header><b>Island Goods</b><span aria-label="Basket">Basket <i role="status">0</i></span></header>
  <div><span>Handmade cup</span><button>Add</button></div>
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
          btn.textContent = 'Added';
          clearTimeout(timer);
          timer = setTimeout(() => { btn.textContent = 'Add'; }, 1500);
        });
      }, bad: { s: `.ux-added i { display: none }` } },
    { id: 'ux-selected', n: 'See your choice at a glance', e: 'Selected state', say: 'Which one have I picked?',
      d: 'The chosen one turns solid dark and gets a tick.', k: 'option size select indistinct',
      do: ['Make chosen and not chosen look very different, not just a slightly darker grey.', 'Add a tick or a thick border as well as colour, so people with colour blindness can tell too.', 'Use aria-pressed or radio buttons so screen readers know as well.'],
      h: `<div class="ux-selected" role="group" aria-label="Cup size">
  <button aria-pressed="false">Small</button><button aria-pressed="true">Medium</button><button aria-pressed="false">Large</button>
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
    { id: 'ux-done', n: 'Say when it’s done', e: 'Completion message', say: 'I sent it and the page went blank. Did it work?',
      d: 'Say clearly that it arrived, what happens next, and offer a next step.', k: 'send success done form unresponsive',
      do: ['Say “We got it”. Don’t just empty the form.', 'Explain what happens next and roughly when.', 'Offer a natural next step so nobody hits a dead end.'],
      h: `<div class="ux-done">
  <form><b>What would you like to ask?</b><input aria-label="Your question" value="Can I bring my dog?"><button>Send</button></form>
  <div role="status" hidden><b>We got your question</b><span>We’ll reply by noon tomorrow.</span><button type="button">Read common questions</button></div>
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
          // Send the form for real here, then change the screen once it succeeds
          form.hidden = true; done.hidden = false;
        });
      }, bad: { j(root) { const f = root.querySelector('.ux-done form'); f.addEventListener('submit', e => { e.preventDefault(); f.reset(); f.querySelector('input').value = ''; }); } } },
    { id: 'ux-empty', n: 'Give empty pages a direction', e: 'Empty state', say: 'It opened to a blank page. Is it broken?',
      d: 'Say why it’s empty and give a button to get started.', k: 'blank empty favourite beginner',
      do: ['Explain what goes here and why it’s empty right now.', 'Give a button that leads straight to the first thing to do.', 'Do the same when a search finds nothing: always offer another way forward.'],
      h: `<div class="ux-empty">
  <svg viewBox="0 0 48 48" width="52" aria-hidden="true"><path d="M24 40S7 30.5 7 18.5A9 9 0 0 1 24 14a9 9 0 0 1 17 4.5C41 30.5 24 40 24 40z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="5 5"/></svg>
  <b>No favourites yet</b><span>Tap the heart on anything you like and it will show up here.</span><button>Browse around</button>
</div>`,
      s: `.ux-empty { width: fit-content; display: grid; justify-items: center; gap: 6px; font-size: 15px; text-align: center }
.ux-empty svg { color: var(--ink-3) }
.ux-empty b { font-size: 19px }
.ux-empty span { color: var(--ink-2) }
.ux-empty button { ${BTN}; margin-top: 8px }`,
      bad: { h: `<div class="ux-empty"><span>No data found</span></div>` } }
  ]);

  add('find', [
    { id: 'ux-here', n: 'Know where you are', e: 'You are here', say: 'I clicked through, but which page is this?',
      d: 'The menu marks the current page, with a path back above the title.', k: 'lost navigation breadcrumbs menu',
      do: ['Mark the current page in the menu and add aria-current="page".', 'If the site is more than two levels deep, add breadcrumbs with every step clickable.', 'Make the page title match the words people clicked to get there.'],
      h: `<div class="ux-here">
  <nav aria-label="Main menu"><a href="#">Work</a><a href="#" aria-current="page">Classes</a><a href="#">About</a></nav>
  <p><a href="#">Home</a> › <span>Classes</span></p>
  <h3>Classes</h3>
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
.ux-here h3::before { content: "Welcome"; font-size: 26px }` } },
    { id: 'ux-wording', n: 'Buttons that say where they go', e: 'Descriptive labels', say: 'They all say “Learn more”. Which one do I press?',
      d: 'Buttons say what will happen, like See the menu or Book a table.', k: 'copywriting link learn-more lost',
      do: ['Write a verb plus a thing, such as “See the menu”.', 'Don’t repeat “Learn more” or “Click here” on one page.', 'The words on the button alone should tell people where it goes.'],
      h: `<div class="ux-wording">
  <p>What’s on today<a href="#">See the menu</a></p>
  <p>Busy at weekends<a href="#">Book ahead</a></p>
  <p>Down a small lane<a href="#">Open the map</a></p>
</div>`,
      s: `.ux-wording { ${BOX}; padding: 8px 18px }
.ux-wording p { display: flex; align-items: center; justify-content: space-between; margin: 0; padding: 12px 0 }
.ux-wording p + p { border-top: 1px solid var(--line) }
.ux-wording a { color: var(--link); font-weight: 600; text-underline-offset: 4px }`,
      bad: { h: `<div class="ux-wording"><p>What’s on today<a href="#">Learn more</a></p><p>Busy at weekends<a href="#">Learn more</a></p><p>Down a small lane<a href="#">Learn more</a></p></div>` } },
    { id: 'ux-primary', n: 'Spot the main button', e: 'Primary action', say: 'So many buttons. Which one comes first?',
      d: 'Only the most important one is dark. The rest stay quiet.', k: 'button priority lost too-many',
      do: ['Keep just one standout button per screen.', 'Use a light fill for the second choice and plain text for the rest.', 'Make the main button look the same across the whole site.'],
      h: `<div class="ux-primary">
  <b>Pottery taster class</b><span>Saturday afternoon, two hours</span>
  <button>Book this class</button>
  <div><button>Ask</button><button>Share</button><button>Save</button></div>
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
    { id: 'ux-search', n: 'Find it by any name', e: 'Forgiving search', say: 'I know they sell it, but search says no.',
      d: 'Other names for a thing work too, and if there’s no match it suggests something else.', k: 'search lost typo no-results',
      do: ['Store a few other names, common terms and spellings for each item.', 'When nothing matches, keep what the person typed and suggest popular items.', 'Ignore capital letters and extra spaces.'],
      h: `<div class="ux-search">
  <input type="search" aria-label="Search drinks" value="milk" placeholder="Try: coffee, latte, cola">
  <p role="status"></p><ul></ul>
</div>`,
      s: `.ux-search { ${BOX}; min-height: 178px }
.ux-search input { ${INP} }
.ux-search p { margin: 10px 0 6px; color: var(--ink-2); font-size: 14px }
.ux-search ul { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; list-style: none }
.ux-search li { padding: 6px 14px; border-radius: 999px; background: var(--fill); font-weight: 600 }`,
      j(root) {
        // Put other names for each item after it
        const items = { Latte: 'coffee milk white latte', Americano: 'coffee black americano', Cocoa: 'chocolate milk cocoa', Oolong: 'tea oolong' };
        const popular = ['Latte', 'Oolong'];
        const [input, note, list] = root.querySelector('.ux-search').children;
        const draw = () => {
          const q = input.value.trim().toLowerCase();
          const found = Object.keys(items).filter(name => `${name} ${items[name]}`.includes(q));
          note.textContent = found.length ? `${found.length} found` : `No match for “${input.value.trim()}”. Popular choices:`;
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
        const draw = () => { const f = ['Latte', 'Americano', 'Cocoa', 'Oolong'].filter(n => input.value === n); note.textContent = f.length ? '' : 'No results'; list.innerHTML = f.length ? `<li>${f[0]}</li>` : ''; };
        input.addEventListener('input', draw); draw();
      } } },
    { id: 'ux-filter', n: 'See your filters', e: 'Visible filters', say: 'Why are there only a few left? What did I pick?',
      d: 'Shows what you picked and how many are left, with one tap to clear it all.', k: 'filter condition lost clear',
      do: ['Keep chosen filters visible, and let a second tap remove them.', 'Show the number of results straight away.', 'Show “Clear all” only when a filter is on.'],
      h: `<div class="ux-filter">
  <div><button aria-pressed="true">Sockets</button><button aria-pressed="false">Veggie</button><button aria-pressed="false">Dogs OK</button></div>
  <p><span role="status"></span><button>Clear all</button></p>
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
        const shops = [['Corner Coffee', 'Sockets Veggie'], ['Hillside Books', 'Sockets Dogs OK'], ['Slow Breakfast', 'Veggie Dogs OK']];
        const box = root.querySelector('.ux-filter'), chips = [...box.querySelectorAll(':scope > div button')], clear = box.querySelector('p button');
        const draw = () => {
          const on = chips.filter(c => c.getAttribute('aria-pressed') === 'true').map(c => c.textContent);
          const found = shops.filter(shop => on.every(word => shop[1].includes(word)));
          box.querySelector('span').textContent = found.length ? `${found.length} found` : 'No exact match. Try fewer filters.';
          box.querySelector('ul').innerHTML = found.map(shop => `<li>${shop[0]}</li>`).join('');
          clear.hidden = !on.length;
        };
        chips.forEach(c => c.addEventListener('click', () => { c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true'); draw(); }));
        clear.addEventListener('click', () => { chips.forEach(c => c.setAttribute('aria-pressed', false)); draw(); });
        draw();
      }, bad: { j: 1, s: `.ux-filter > div [aria-pressed=true] { background: var(--fill); color: var(--ink) }
.ux-filter p { visibility: hidden }` } },
    { id: 'ux-back', n: 'Come back to the same spot', e: 'Keep my place', say: 'I went back and it jumped to the top. Now I have to start over.',
      d: 'Going back lands on the item you just opened, and marks it.', k: 'previous back scroll position lost',
      do: ['Remember the scroll position when leaving a list, and restore it on return.', 'Lightly mark the item that was just opened.', 'Keep filters, sorting and page number too, ideally in the web address.'],
      h: `<div class="ux-back">
  <ul>${Array.from({ length: 12 }, (_, i) => `<li><button>Article ${i + 1}</button></li>`).join('')}</ul>
  <div hidden><button>‹ Back to list</button><b></b><span>The article goes here.</span></div>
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

  add('form', [
    { id: 'ux-label', n: 'Labels stay above the box', e: 'Persistent labels', say: 'Halfway through, I forgot what this box was for.',
      d: 'The field name is always there. It doesn’t vanish when you type.', k: 'form field placeholder label',
      do: ['Put the field name in a label outside the box, always visible.', 'Use the pale text inside only for examples, never for anything important.', 'Clicking the field name should start typing too.'],
      h: `<div class="ux-label">
  <label>Name for the booking<input value="Mimi"></label>
  <label>Adults<input value="3"></label>
  <label>Children<input value="2"></label>
</div>`,
      s: `.ux-label { ${BOX}; display: grid; grid-template-columns: 1fr 1fr; gap: 12px }
.ux-label label { font-size: 14px; font-weight: 600 }
.ux-label label:first-child { grid-column: 1 / -1 }
.ux-label input { ${INP}; margin-top: 4px }`,
      bad: { h: `<div class="ux-label"><label><input value="Mimi" placeholder="Name for the booking"></label><label><input value="3" placeholder="Adults"></label><label><input value="2" placeholder="Children"></label></div>` } },
    { id: 'ux-inline', n: 'Know right away if it’s right', e: 'Inline validation', say: 'I filled in everything, and only then did it say I got one wrong.',
      d: 'Checks when you leave the box, says how to fix it, and clears once fixed.', k: 'form error validation email',
      do: ['Check after leaving the box, not on the first keystroke.', 'Put the error under that box and say how to fix it.', 'Remove the error as soon as it’s corrected.'],
      h: `<div class="ux-inline">
  <label for="mail">Email</label>
  <input id="mail" type="email" value="mimi.example.com" aria-describedby="mail-note">
  <span id="mail-note" role="status">Click in, then click outside</span>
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
          note.textContent = ok ? '✓ Looks good' : 'The @ is missing, e.g. mimi@example.com';
        };
        input.addEventListener('blur', check);
        input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') check(); });
      }, bad: { h: `<div class="ux-inline"><span></span><label for="mail">Email</label><input id="mail" value="mimi.example.com"><button>Send</button></div>`,
        s: `.ux-inline button { ${BTN} } .ux-inline span { color: var(--red) }`,
        j(root) { const b = root.querySelector('.ux-inline'); b.querySelector('button').addEventListener('click', () => { b.querySelector('span').textContent = 'Invalid format'; b.querySelector('input').value = ''; }); } } },
    { id: 'ux-format', n: 'We’ll tidy the format', e: 'Forgiving format', say: 'One extra space in my phone number and it won’t let me through.',
      d: 'Type it any way you like. It tidies itself when you leave the box.', k: 'form phone format number',
      do: ['Accept spaces, dashes and full-width digits.', 'Let the code turn it into one format after the person leaves the box.', 'If digits are missing, say how many. Don’t just say invalid format.'],
      h: `<div class="ux-format">
  <label for="phone">Mobile number</label>
  <input id="phone" type="tel" inputmode="tel" autocomplete="tel" value="91 234567" aria-describedby="phone-note">
  <span id="phone-note" role="status">Add odd spaces or dashes, then click outside</span>
</div>`,
      s: `.ux-format { ${BOX}; display: grid; gap: 6px }
.ux-format label { font-weight: 600 }
.ux-format input { ${INP} }
.ux-format span { min-height: 23px; color: var(--ink-2); font-size: 14px }`,
      j(root) {
        const input = root.querySelector('.ux-format input'), note = root.querySelector('.ux-format span');
        input.addEventListener('blur', () => {
          const digits = input.value.normalize('NFKC').replace(/\D/g, '');
          if (digits.length === 8) {
            input.value = digits.replace(/(\d{4})(\d{4})/, '$1 $2');
            note.textContent = '✓ Tidied up for you';
          } else {
            note.textContent = digits.length < 8 ? `${8 - digits.length} more digits needed` : `${digits.length - 8} digits too many`;
          }
        });
      }, bad: { j(root) { const i = root.querySelector('.ux-format input'), n = root.querySelector('.ux-format span'); i.addEventListener('blur', () => { const ok = /^\d{8}$/.test(i.value); n.textContent = ok ? '' : 'Invalid format. Do not enter spaces or symbols.'; n.style.color = 'var(--red)'; }); } } },
    { id: 'ux-short', n: 'Ask only what you need now', e: 'Ask less', say: 'I just want a newsletter. Why all these questions?',
      d: 'Asks for one thing now, and leaves the rest until it’s needed.', k: 'form too-long field reduce',
      do: ['For each box, ask: what breaks without it? If nothing, remove it.', 'Mark anything that isn’t required as “optional”.', 'Don’t ask for things you can work out yourself.'],
      h: `<form class="ux-short">
  <label for="news">One email a week. Where to?</label>
  <input id="news" type="email" autocomplete="email" placeholder="e.g. mimi@example.com">
  <button>Subscribe</button>
</form>`,
      s: `.ux-short { ${BOX}; display: grid; gap: 10px }
.ux-short label { font-size: 17px; font-weight: 600 }
.ux-short input { ${INP} }
.ux-short button { ${BTN} }`,
      j(root) {
        // Replace this with a real submit on your live site
        root.querySelector('.ux-short').addEventListener('submit', e => e.preventDefault());
      }, bad: { j: 1, h: `<form class="ux-short"><div>${['Name *', 'Birthday *', 'Email *', 'Phone *', 'Address *', 'Job *', 'How you found us *', 'Height *'].map(t => `<input aria-label="${t}" placeholder="${t}">`).join('')}</div><button>Subscribe</button></form>`,
        s: `.ux-short div { display: grid; grid-template-columns: 1fr 1fr; gap: 5px } .ux-short { gap: 6px; padding: 12px } .ux-short input { min-height: 0; padding: 3px 8px; font-size: 13px }` } },
    { id: 'ux-steps', n: 'Break it into small steps', e: 'Step by step', say: 'It opened as one long page and I gave up.',
      d: 'Asks one thing at a time and says which step you’re on.', k: 'form steps too-long progress',
      do: ['Ask one thing per screen, and group only what belongs together.', 'Always show the current step and the total.', 'Let people go back without losing their answers.'],
      h: `<div class="ux-steps">
  <p role="status"></p><i><u></u></i><b></b>
  <div></div>
  <button>‹ Back</button>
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
        const steps = [['How many people?', ['1', '2', '3 or more']], ['Which day?', ['Fri', 'Sat', 'Sun']], ['What time?', ['Noon', 'Afternoon', 'Evening']]];
        const answers = [];
        const box = root.querySelector('.ux-steps'), back = box.querySelector(':scope > button');
        let at = 0;
        const draw = () => {
          const done = at === steps.length;
          box.querySelector('p').textContent = done ? 'All done' : `Step ${at + 1} of ${steps.length}`;
          box.querySelector('u').style.width = `${at / steps.length * 100}%`;
          box.querySelector('b').textContent = done ? answers.join(', ') : steps[at][0];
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
      }, bad: { h: `<div class="ux-steps">${['How many people?', 'Which day?', 'What time?', 'Any allergies?', 'Children?', 'Parking?', 'Other requests?'].map(t => `<label>${t}<input></label>`).join('')}</div>`,
        s: `.ux-steps { padding: 10px 18px } .ux-steps label { display: flex; justify-content: space-between; font-size: 13px; line-height: 1.9 } .ux-steps input { width: 140px; height: 20px; margin: 2px 0; border: 1px solid var(--line); background: none }` } },
    { id: 'ux-password', n: 'Password rules up front', e: 'Show password rules', say: 'It keeps saying my password breaks the rules. What rules?',
      d: 'Rules are shown first, each gets a tick when met, and you can see what you typed.', k: 'password form rules show',
      do: ['Show the rules before typing starts, and tick them off as they’re met.', 'Let people show or hide the password.', 'Allow pasting, so password managers work.'],
      h: `<div class="ux-password">
  <label for="pass">Set a password</label>
  <div><input id="pass" type="password" autocomplete="new-password"><button type="button" aria-pressed="false">Show</button></div>
  <ul><li>At least 8 characters</li><li>Has a letter</li><li>Has a number</li></ul>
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
          show.textContent = open ? 'Hide' : 'Show';
          show.setAttribute('aria-pressed', open);
        });
      }, b: 'This is only a demo. Please don’t type a password you really use.',
      bad: { h: `<div class="ux-password"><label for="pass">Set a password</label><div><input id="pass" type="password" autocomplete="new-password"></div><button type="button">Send</button><p role="status"></p></div>`,
        s: `.ux-password button { position: static; ${BTN} } .ux-password p { margin: 8px 0 0; color: var(--red); font-size: 14px }`,
        j(root) { const b = root.querySelector('.ux-password'); b.querySelector('button').addEventListener('click', () => { b.querySelector('p').textContent = 'Password does not meet requirements'; b.querySelector('input').value = ''; }); } } }
  ]);

  add('safe', [
    { id: 'ux-undo', n: 'Undo a slip', e: 'Undo', say: 'I deleted it by accident and can’t get it back.',
      d: 'Deletes right away but leaves a few seconds to undo, so there’s no need to ask each time.', k: 'delete undo mistake slip',
      do: ['If it can be undone, just do it. Don’t keep asking in pop-ups.', 'Keep “Undo” for at least 6 seconds, or until the next action.', 'Say exactly which item was deleted.'],
      h: `<div class="ux-undo">
  <ul><li><span>Kyoto trip</span><button>Delete</button></li><li><span>My cat</span><button>Delete</button></li></ul>
  <p role="status" hidden><span></span><button>Undo</button></p>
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
          bar.querySelector('span').textContent = `Deleted “${last.querySelector('span').textContent}”`;
          bar.hidden = false;
          clearTimeout(timer);
          // Only delete it from the database once the time is up
          timer = setTimeout(() => { bar.hidden = true; }, 8000);
        }));
        bar.querySelector('button').addEventListener('click', () => { last.hidden = false; bar.hidden = true; clearTimeout(timer); });
      }, bad: { j(root) { root.querySelectorAll('.ux-undo li button').forEach(b => b.addEventListener('click', () => b.parentElement.remove())); } } },
    { id: 'ux-confirm', n: 'Spell out risky actions', e: 'Clear confirmation', say: '“Are you sure you want to cancel?” Does OK cancel it or keep it?',
      d: 'Says what will be lost, and the buttons name the action.', k: 'confirm delete window mistake afraid',
      do: ['Name the item in the title and say what will be lost.', 'Put the action on the button, such as “Delete album”, not “OK”.', 'Only ask when it can’t be undone.'],
      h: `<div class="ux-confirm" role="group" aria-label="Confirm delete">
  <b>Delete “Kyoto trip”?</b>
  <p>The 48 photos inside will be deleted too. You can’t get them back.</p>
  <div><button>Keep it</button><button>Delete album</button></div>
</div>`,
      s: `.ux-confirm { ${BOX} }
.ux-confirm b { font-size: 19px }
.ux-confirm p { margin: 6px 0 16px; color: var(--ink-2) }
.ux-confirm div { display: grid; grid-template-columns: 1fr 1fr; gap: 10px }
.ux-confirm button { ${SUB} }
.ux-confirm button:last-child { background: #c81e1e; color: #fff }`,
      bad: { h: `<div class="ux-confirm"><b>Warning</b><p>Are you sure you want to cancel the deletion?</p><div><button>Cancel</button><button>OK</button></div></div>`, s: `.ux-confirm button:last-child { background: var(--fill); color: var(--ink) }` } },
    { id: 'ux-apart', n: 'Keep risky buttons apart', e: 'Separate danger', say: 'Delete is right next to Save. I’m scared of hitting it.',
      d: 'Everyday buttons sit together. Delete sits alone and looks different.', k: 'delete mistake afraid position',
      do: ['Don’t put Delete or Clear right beside everyday buttons.', 'Make them look different too. Position alone isn’t enough.', 'Tuck rarely used risky actions under “More”.'],
      h: `<div class="ux-apart"><button>Delete</button><button>Preview</button><button>Save</button></div>`,
      s: `.ux-apart { ${BOX}; display: flex; gap: 8px }
.ux-apart button { ${SUB}; padding: 10px 18px }
.ux-apart button:first-child { margin-right: auto; padding-inline: 4px; background: none; color: var(--red) }
.ux-apart button:last-child { background: var(--btn); color: var(--btn-ink) }`,
      bad: { h: `<div class="ux-apart"><button>Preview</button><button>Save</button><button>Delete</button></div>`, s: `.ux-apart { gap: 2px; justify-content: center } .ux-apart button, .ux-apart button:first-child, .ux-apart button:last-child { margin: 0; padding: 10px 18px; background: var(--btn); color: var(--btn-ink) }` } },
    { id: 'ux-draft', n: 'Close it and lose nothing', e: 'Saved draft', say: 'I wrote for ages, closed it by accident and lost it all.',
      d: 'Keeps a draft as you write, so it’s still there next time.', k: 'draft disappeared automatic save afraid',
      do: ['Save the draft while typing, with nothing to press.', 'Bring it back on return, and say it’s from last time.', 'Clear the draft only after it’s been sent.'],
      h: `<div class="ux-draft">
  <label for="draft">Message</label>
  <textarea id="draft" rows="2" placeholder="Type a few words"></textarea>
  <span role="status"></span>
  <button type="button">Pretend to close and reopen</button>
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
          try { text.value = localStorage.getItem(key) || ''; } catch { /* If storage isn’t available, act as if there is no draft */ }
          note.textContent = text.value ? 'We kept what you were writing' : '';
        };
        text.addEventListener('input', () => { try { localStorage.setItem(key, text.value); } catch { /* Same as above */ } note.textContent = 'Draft kept'; });
        // This button is only for the demo. Remove it on your live site
        box.querySelector('button').addEventListener('click', () => { text.value = ''; note.textContent = ''; setTimeout(open, 500); });
        open();
      }, bad: { j(root) { const b = root.querySelector('.ux-draft'); b.querySelector('button').addEventListener('click', () => { b.querySelector('textarea').value = ''; }); } } },
    { id: 'ux-human', n: 'Errors in plain words', e: 'Helpful errors', say: 'A string of codes popped up. Did I do something wrong?',
      d: 'Says what happened, whether your work is safe, and what to do next.', k: 'error message failed confusing afraid',
      do: ['In order: what happened, whether anything was lost, what to do.', 'Don’t blame the visitor or show only an error code.', 'Put “Try again” right there.'],
      h: `<div class="ux-human" role="alert">
  <b>Not sent yet</b>
  <p>The connection seems to have dropped. What you wrote is safe. Try again once you’re back online.</p>
  <button>Try again</button>
</div>`,
      s: `.ux-human { ${BOX} }
.ux-human b { font-size: 19px }
.ux-human p { margin: 6px 0 14px; color: var(--ink-2) }
.ux-human button { ${BTN} }`,
      bad: { h: `<div class="ux-human"><b>Error 500</b><p>Uncaught exception: request failed (code: 0x80072EE7)</p><button>OK</button></div>` } },
    { id: 'ux-why-off', n: 'Say why it’s greyed out', e: 'Explain disabled', say: 'The button is grey and I don’t know what’s missing.',
      d: 'Says what’s still missing beside the button, which lights up once it’s complete.', k: 'button grey disabled inactive unresponsive',
      do: ['When a button is disabled, list what’s still needed next to it.', 'Remove each item as it’s done, and enable the button right away.', 'Even better: let people press it, then point out what’s missing.'],
      h: `<div class="ux-why-off">
  <div><button aria-pressed="false">Pick a date</button><button aria-pressed="false">Party size</button></div>
  <button disabled>Book</button>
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
          box.querySelector('p').textContent = left.length ? `Still needed: ${left.join(', ')}` : 'All set. You can book now.';
        };
        picks.forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); draw(); }));
        draw();
      }, bad: { j: 1, s: `.ux-why-off p { visibility: hidden } .ux-why-off [aria-pressed=true]::before { content: none }` } }
  ]);

  add('read', [
    { id: 'ux-answer', n: 'Answer first', e: 'Answer first', say: 'I just want to know if you’re open today. It took ages.',
      d: 'The thing people ask most goes first, in the biggest letters.', k: 'key-point information opening-hours confusing lost',
      do: ['Work out what most people came for and put it on the first line.', 'Answer in one sentence and put the details below.', 'If it changes, such as opening hours, work out the answer for them.'],
      h: `<div class="ux-answer"><b>Open now</b><span>Until 9 pm today</span><p>Closed on Tuesdays. Other days from 11 am.</p></div>`,
      s: `.ux-answer { ${BOX}; display: grid; gap: 2px }
.ux-answer b { color: var(--ok); font-size: 32px; line-height: 1.25 }
.ux-answer span { font-size: 19px; font-weight: 600 }
.ux-answer p { margin: 10px 0 0; color: var(--ink-2) }`,
      bad: { h: `<div class="ux-answer"><p>Thank you for visiting our official website. Since our founding we have been dedicated to serving every valued guest. Our opening hours are in principle Wednesday to Monday 11:00–21:00 (last orders 20:30), closed on Tuesdays, subject to further notice in special circumstances.</p></div>`, s: `.ux-answer p { margin: 0 }` } },
    { id: 'ux-scan', n: 'Easy to skim', e: 'Scannable text', say: 'It’s a wall of text. I don’t want to read it.',
      d: 'Split into small headings and short lines, so a quick skim finds the point.', k: 'text typography too-long paragraph confusing',
      do: ['One idea per paragraph, three lines at most.', 'Start each part with a small heading that says the point, not “Information”.', 'Turn three or more parallel items into a list.'],
      h: `<div class="ux-scan"><b>What to bring</b><p>An apron and a towel. We have the rest.</p><b>How long</b><p>Two hours to make one cup.</p><b>When it’s ready</b><p>About three weeks. We can post it to you.</p></div>`,
      s: `.ux-scan { ${BOX}; line-height: 1.5 }
.ux-scan p { margin: 0 0 10px; color: var(--ink-2) }
.ux-scan p:last-child { margin: 0 }`,
      bad: { h: `<div class="ux-scan"><p>When you come to class please remember to bring an apron and a towel, as we will prepare all the other tools and materials, and the class takes around two hours in which each person can make one cup, which then has to dry and be fired so it takes about three weeks before you can have it, and if you can’t collect it you can choose to have it posted to your home.</p></div>`, s: `.ux-scan { line-height: 1.35 }` } },
    { id: 'ux-contrast', n: 'Text you can read', e: 'Readable contrast', say: 'The text is so pale and tiny I have to squint.',
      d: 'Body text is big enough and stands out clearly from the background.', k: 'contrast font-size grey hard-to-read eyesight',
      do: ['Use at least 16px for body text, with a line height of 1.5 to 1.7.', 'Keep contrast between text and background at 4.5 to 1 or more.', 'Nothing should be cut off when zoomed to 200%.'],
      h: `<div class="ux-contrast"><b>The little inn by the hill</b><p>Only six rooms. Birds in the morning, stars at night.</p></div>`,
      s: `.ux-contrast { ${BOX} }
.ux-contrast b { font-size: 21px }
.ux-contrast p { margin: 8px 0 0; color: var(--ink); font-size: 17px; line-height: 1.65 }`,
      bad: { s: `.ux-contrast b { font-size: 14px; font-weight: 400; color: color-mix(in srgb, var(--ink) 38%, var(--card)) } .ux-contrast p { font-size: 11px; line-height: 1.3; color: color-mix(in srgb, var(--ink) 28%, var(--card)) }` } },
    { id: 'ux-group', n: 'Keep related things close', e: 'Proximity', say: 'Does this price go with the one above or below?',
      d: 'Items in a group sit close and groups sit apart, so no lines are needed.', k: 'spacing grouping typography confusing proximity',
      do: ['Make the space inside a group clearly smaller than the space between groups.', 'Put headings nearer to their own text than to the text above.', 'Stick to a few set spacings, such as 4, 8, 16 and 32.'],
      h: `<div class="ux-group"><p><b>Latte</b><span>$5</span></p><p><b>Cinnamon roll</b><span>$4</span></p><p><b>Lemon tart</b><span>$6</span></p></div>`,
      s: `.ux-group { ${BOX}; display: grid; gap: 18px; text-align: center }
.ux-group p { display: grid; margin: 0; line-height: 1.4 }
.ux-group span { color: var(--ink-2) }`,
      bad: { s: `.ux-group { gap: 8px } .ux-group p { gap: 8px } .ux-group span { color: var(--ink) } .ux-group b { font-weight: 400 }` } },
    { id: 'ux-plain', n: 'Use everyday words', e: 'Plain language', say: 'I know every word, but not what it means.',
      d: 'Swaps technical terms for words people use every day.', k: 'copywriting jargon confusing plain-words',
      do: ['Read it aloud. Does it sound like talking to a friend?', 'Replace a term with what it does, such as “Enter the 6 numbers in the text message”.', 'Use the same words in buttons, headings and error messages.'],
      h: `<div class="ux-plain"><b>Let’s check it’s you</b><p>We sent you a text message. Please enter the 6 numbers in it.</p><button>Didn’t get it? Send again</button></div>`,
      s: `.ux-plain { ${BOX} }
.ux-plain b { font-size: 19px }
.ux-plain p { margin: 6px 0 14px; color: var(--ink-2) }
.ux-plain button { ${SUB} }`,
      bad: { h: `<div class="ux-plain"><b>Identity verification</b><p>An OTP has been dispatched to your mobile device. Enter it within the validity period to complete two-factor authentication.</p><button>Request new code</button></div>` } },
    { id: 'ux-compare', n: 'Compare side by side', e: 'Side-by-side compare', say: 'What’s the difference between these two? I keep scrolling back and forth.',
      d: 'Puts the same detail on the same row, and lists only the differences.', k: 'compare plan table confusing choose',
      do: ['Put the same detail on one row, so eyes only move left and right.', 'Show the differences first and tuck away what’s the same.', 'Say which one suits most people, and why.'],
      h: `<table class="ux-compare">
  <tr><td></td><th scope="col">Taster</th><th scope="col">Six weeks</th></tr>
  <tr><th scope="row">Time</th><td>2 hours</td><td>3 hours a week</td></tr>
  <tr><th scope="row">You make</th><td>1</td><td>As many as you like</td></tr>
  <tr><th scope="row">Good for</th><td>First-timers</td><td>Learning the wheel</td></tr>
</table>`,
      s: `.ux-compare { ${BOX}; padding: 8px 14px; border-spacing: 0 }
.ux-compare td, .ux-compare th { padding: 9px 6px; text-align: left; font-weight: 600 }
.ux-compare tr + tr > * { border-top: 1px solid var(--line) }
.ux-compare [scope=col] { font-size: 17px }
.ux-compare [scope=row] { color: var(--ink-2); font-weight: 400; font-size: 14px }`,
      bad: { h: `<div class="ux-compare"><p>The taster class is a 2-hour session in which 1 piece can be made, suitable for students who are new to pottery.</p><p>The six-week class suits students who want to learn the wheel. The number of pieces is up to you, with 3 hours of class each week.</p></div>` } }
  ]);

  add('wait', [
    { id: 'ux-progress', n: 'Tell me how long', e: 'Progress estimate', say: 'It just keeps spinning. Is it working or stuck?',
      d: 'Shows how far along it is and roughly how many seconds are left.', k: 'waiting progress upload loading',
      do: ['If it takes under 1 second, show nothing special.', 'Over 1 second, show movement. For longer waits, show progress.', 'Say what it’s doing, and only let progress move forward.'],
      h: `<div class="ux-progress"><button>Upload 12 photos</button><i><u></u></i><span role="status">Press to try it</span></div>`,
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
          // A timer for the demo. Use the real upload progress on your live site
          const timer = setInterval(() => {
            done++;
            bar.style.width = `${done / 12 * 100}%`;
            note.textContent = done < 12 ? `Photo ${done} of 12, about ${Math.ceil((12 - done) * .4)} seconds left` : 'All 12 photos uploaded';
            if (done === 12) { clearInterval(timer); btn.disabled = false; btn.textContent = 'Upload again'; }
          }, 400);
        });
      }, bad: { h: `<div class="ux-progress"><button>Upload 12 photos</button><span></span></div>`, j(root) { const b = root.querySelector('.ux-progress button'), n = root.querySelector('.ux-progress span'); b.addEventListener('click', () => { b.disabled = true; n.textContent = 'Please wait'; setTimeout(() => { b.disabled = false; n.textContent = 'Done'; }, 4800); }); } } },
    { id: 'ux-instant', n: 'Change first, save after', e: 'Optimistic update', say: 'Even a like makes me wait. It feels slow.',
      d: 'The screen changes at once and saves in the background, undoing only if it fails.', k: 'waiting like slow instant',
      do: ['For small actions that rarely fail, change the screen first and send after.', 'If it didn’t save, change it back and say so.', 'Don’t do this for important things like paying or deleting.'],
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
          // Send it here. If it fails, call show(!on) and tell the visitor
        });
      }, bad: { j(root) { const b = root.querySelector('.ux-instant'); let busy; b.addEventListener('click', () => { if (busy) return; busy = 1; setTimeout(() => { busy = 0; const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.querySelector('span').textContent = on ? '♥' : '♡'; b.querySelector('b').textContent = on ? 28 : 27; }, 1500); }); } } },
    { id: 'ux-first', n: 'Show what’s ready first', e: 'Load in order', say: 'I have to wait for everything before I see a single word.',
      d: 'Text comes first and photos fill in later, so the page doesn’t wait as one.', k: 'loading waiting spinner skeleton', once: 1,
      do: ['Show text and the main button first.', 'Fill in photos and extras later, with their space already set aside.', 'Don’t cover ready content with a full-page spinner.'],
      h: `<div class="ux-first"><div><img src="photo-1.svg" alt="Mountains"></div><b>Into the hills</b><span>Three days, two nights, at a slower pace.</span></div>`,
      s: `.ux-first { ${BOX}; display: grid; gap: 4px; padding: 14px }
.ux-first div { height: 104px; margin-bottom: 8px; border-radius: 12px; background: var(--fill); overflow: hidden }
.ux-first img { display: block; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity .4s }
.ux-first .on img { opacity: 1 }
.ux-first b { font-size: 18px }
.ux-first span { color: var(--ink-2) }`,
      j(root) {
        const box = root.querySelector('.ux-first div'), img = box.querySelector('img');
        // The demo waits 1.8 seconds on purpose. On your live site, show the photo as soon as it loads
        const show = () => box.classList.add('on');
        setTimeout(() => img.complete ? show() : img.addEventListener('load', show), 1800);
      }, bad: { s: `.ux-first { position: relative } .ux-first > * { visibility: hidden } .ux-first::after { content: ""; position: absolute; inset: 0; width: 34px; height: 34px; margin: auto; border: 4px solid var(--fill); border-top-color: var(--ink); border-radius: 50%; animation: ux-spin 1s linear infinite } .ux-first.on > * { visibility: visible } .ux-first.on img { opacity: 1 } .ux-first.on::after { content: none } @keyframes ux-spin { to { rotate: 1turn } }`, j(root) { setTimeout(() => root.querySelector('.ux-first')?.classList.add('on'), 3000); } } },
    { id: 'ux-stable', n: 'No sudden jumps', e: 'No layout shift', say: 'I was about to tap, the page dropped, and I hit something else.',
      d: 'The space is saved before the photo arrives.', k: 'jump shift photo mistake CLS', once: 1,
      do: ['Give photos a width and height, or hold the space with aspect-ratio.', 'Float late notices on top instead of pushing content down.', 'Check with CLS and aim for 0.1 or less.'],
      h: `<div class="ux-stable"><div><img src="photo-3.svg" alt="Coffee"></div><button>Order this cup</button></div>`,
      s: `.ux-stable { ${BOX}; display: grid; gap: 10px; align-content: start; height: 186px; padding: 14px }
.ux-stable div { aspect-ratio: 5 / 2; border-radius: 12px; background: var(--fill); overflow: hidden }
.ux-stable img { display: block; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity .3s }
.ux-stable .on img { opacity: 1 }
.ux-stable button { ${BTN} }`,
      j(root) {
        const box = root.querySelector('.ux-stable div'), img = box.querySelector('img');
        const show = () => box.classList.add('on');
        // The demo waits 1.5 seconds on purpose
        setTimeout(() => img.complete ? show() : img.addEventListener('load', show), 1500);
      }, bad: { j: 1, s: `.ux-stable div:not(.on) { display: none } .ux-stable img { transition: none }` } },
    { id: 'ux-once', n: 'Never sent twice', e: 'Prevent double submit', say: 'Nothing happened, so I pressed again and bought two.',
      d: 'Locks as soon as it’s pressed and says it’s working.', k: 'duplicate send pay unresponsive waiting',
      do: ['Lock the button on the first press until there’s a result.', 'Change the button text to what’s happening now.', 'Block duplicate orders on the server too. A button alone isn’t enough.'],
      h: `<div class="ux-once"><button>Pay $16</button><span role="status">Press it several times quickly</span></div>`,
      s: `.ux-once { ${BOX}; display: grid; gap: 12px; text-align: center }
.ux-once button { ${BTN} }
.ux-once button:disabled { opacity: .6; cursor: default }
.ux-once span { color: var(--ink-2) }`,
      j(root) {
        const btn = root.querySelector('.ux-once button'), note = root.querySelector('.ux-once span');
        btn.addEventListener('click', () => {
          btn.disabled = true;
          btn.textContent = 'Paying. Please stay here';
          note.textContent = 'The shop got 1 order';
          // Unlock the button once the server replies
          setTimeout(() => { btn.disabled = false; btn.textContent = 'Pay $16'; }, 2500);
        });
      }, bad: { j(root) { let n = 0; root.querySelector('.ux-once button').addEventListener('click', () => { n++; root.querySelector('.ux-once span').textContent = `Orders the shop got: ${n}`; }); } } },
    { id: 'ux-cancel', n: 'Let long waits be cancelled', e: 'Cancelable wait', say: 'I’m stuck here. I had to close the whole thing.',
      d: 'Cancel is always there during the wait, and it says what happens after.', k: 'waiting cancel stop loading',
      do: ['Anything that may take over 10 seconds must be cancellable.', 'After cancelling, say what was done and what wasn’t.', 'If possible, run it in the background so people can do other things.'],
      h: `<div class="ux-cancel"><b role="status">Sorting your photos</b><i></i><button>Cancel</button></div>`,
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
          box.querySelector('b').textContent = off ? 'Stopped. No photos were changed' : 'Sorting your photos';
          box.querySelector('button').textContent = off ? 'Start again' : 'Cancel';
        });
      }, bad: { h: `<div class="ux-cancel"><b>Processing. Do not close this window</b><i></i></div>` } }
  ]);

  const PHONE = 'position: relative; width: 118px; height: 188px; border: 5px solid var(--ink); border-radius: 22px; background: var(--card); overflow: hidden';
  add('hand', [
    { id: 'ux-target', n: 'Big enough to tap', e: 'Touch target', say: 'The text is tiny and cramped. I keep hitting the wrong one.',
      d: 'Anything you tap is at least 44px, with a little space between.', k: 'mobile button too-small mistake touch',
      do: ['Make tap areas 44 × 44px, and never below 24 × 24px.', 'Icons can be small, but the space around them should be tappable.', 'Leave at least 8px between buttons that sit side by side.'],
      h: `<div class="ux-target"><div><button>Edit</button><button>Share</button><button>Delete</button></div><span role="status">Try tapping with a finger</span></div>`,
      s: `.ux-target { ${BOX}; display: grid; gap: 12px; text-align: center }
.ux-target div { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px }
.ux-target button { min-height: 48px; border: 0; border-radius: 14px; background: var(--fill); color: var(--ink); ${FONT} }
.ux-target span { color: var(--ink-2); font-size: 14px }`,
      j(root) {
        root.querySelectorAll('.ux-target button').forEach(btn => btn.addEventListener('click', () => {
          root.querySelector('.ux-target span').textContent = `You tapped “${btn.textContent}”`;
        }));
      }, bad: { j: 1, s: `.ux-target div { display: flex; justify-content: flex-end; gap: 1px } .ux-target button { min-height: 0; padding: 0 2px; border-radius: 2px; font-size: 10px; line-height: 1.3 }` } },
    { id: 'ux-thumb', n: 'Main button within reach', e: 'Thumb zone', say: 'I hold my phone in one hand and can’t reach the top button.',
      d: 'The main button stays at the bottom, right where the thumb is.', k: 'mobile one-hand thumb bottom',
      do: ['On phones, fix the main button to the bottom of the screen.', 'Avoid the bar at the bottom of the phone with safe-area-inset-bottom.', 'Add extra space at the end of the page so the last line isn’t covered.'],
      h: `<div class="ux-thumb"><p></p><p></p><p></p><i></i><button>Book</button></div>`,
      s: `.ux-thumb { ${PHONE}; padding: 34px 12px }
.ux-thumb p { height: 8px; margin: 0 0 8px; border-radius: 4px; background: var(--fill) }
.ux-thumb p:nth-child(3) { width: 60% }
.ux-thumb i { position: absolute; right: -70px; bottom: -70px; width: 210px; height: 210px; border-radius: 50%; background: color-mix(in srgb, var(--ok) 22%, transparent) }
.ux-thumb button { position: absolute; inset: auto 8px 10px; min-height: 36px; border: 0; border-radius: 999px; background: var(--btn); color: var(--btn-ink); ${FONT}; font-size: 14px }`,
      b: 'The phone frame is only a picture. What you copy is a button that stays at the bottom on phones. The green area is easy to reach with your right thumb.',
      code: { html: `<div class="ux-thumb"><button>Book</button></div>`, css: `/* Fixed to the bottom on phones, normal layout on computers */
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
    { id: 'ux-keyboard', n: 'The right keyboard', e: 'Right keyboard', say: 'I need to type a phone number and get a keyboard full of letters.',
      d: 'Number boxes bring up a number pad, and email boxes include @.', k: 'mobile keyboard number form inputmode',
      do: ['Use type="tel" for phone numbers and type="email" for email.', 'Use inputmode="numeric" for codes and quantities.', 'Add autocomplete so the phone can fill it in.'],
      h: `<div class="ux-keyboard"><span>Mobile number</span><b>9123|</b><div>${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(n => `<i>${n}</i>`).join('')}</div></div>`,
      s: `.ux-keyboard { width: 220px; padding: 12px; border-radius: 20px; background: var(--card); font-size: 14px }
.ux-keyboard span { color: var(--ink-2) }
.ux-keyboard b { display: block; margin: 2px 0 8px; padding: 6px 12px; border: 1.5px solid var(--ink-3); border-radius: 10px; font-size: 16px }
.ux-keyboard div { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px }
.ux-keyboard i { display: grid; place-items: center; height: 23px; border-radius: 6px; background: var(--fill); font-style: normal; font-weight: 600 }`,
      b: 'The keyboard here is only a picture. Open it on a phone to see the real effect.',
      code: { css: `.ux-keyboard { display: grid; gap: 12px; width: min(100%, 320px); padding: 18px; border-radius: 20px; background: #fff; box-sizing: border-box }
.ux-keyboard label { color: #6e6e73; font-size: 14px }
.ux-keyboard input { display: block; box-sizing: border-box; width: 100%; min-height: 48px; margin-top: 2px; padding: 6px 12px; border: 1.5px solid #86868b; border-radius: 10px; background: #fff; color: #1d1d1f; font: inherit; font-size: 16px; font-weight: 600 }`, html: `<div class="ux-keyboard">
<label>Mobile number
  <input type="tel" inputmode="tel" autocomplete="tel">
</label>
<label>Email
  <input type="email" inputmode="email" autocomplete="email">
</label>
<label>Code from text message
  <input inputmode="numeric" autocomplete="one-time-code" maxlength="6">
</label>
<label>Quantity
  <input inputmode="numeric" value="1">
</label>
</div>` },
      bad: { h: `<div class="ux-keyboard"><span>Mobile number</span><b>9123|</b><div>${[...'qwertyuiopasdfghjkl↵zxcvbnm,.⌫'].map(n => `<i>${n}</i>`).join('')}</div></div>`, s: `.ux-keyboard div { grid-template-columns: repeat(10, 1fr); gap: 3px } .ux-keyboard i { height: 32px; font-size: 12px }` } },
    { id: 'ux-visible', n: 'Visible without hovering', e: 'No hover-only actions', say: 'My friend says there’s a button there. Why can’t I see it on my phone?',
      d: 'Important buttons are always there, not hidden until the mouse passes over.', k: 'mobile hover hidden lost',
      do: ['Phones have no hover, so show important actions directly.', 'To hide them on computers, wrap the rule in @media (hover: hover).', 'Show them when reached by keyboard too.'],
      h: `<ul class="ux-visible"><li>Kyoto trip<button>Share</button></li><li>My cat<button>Share</button></li><li>Weekend market<button>Share</button></li></ul>`,
      s: `.ux-visible { ${BOX}; margin: 0; padding: 8px 18px; list-style: none }
.ux-visible li { display: flex; align-items: center; justify-content: space-between; min-height: 54px; font-weight: 600 }
.ux-visible li + li { border-top: 1px solid var(--line) }
.ux-visible button { min-height: 44px; padding: 8px; border: 0; background: none; color: var(--link); ${FONT} }`,
      bad: { s: `.ux-visible button { opacity: 0 } .ux-visible li:hover button { opacity: 1 }` } },
    { id: 'ux-focus', n: 'See where the keyboard is', e: 'Visible focus', say: 'I’m moving with the Tab key and I’ve lost track of where I am.',
      d: 'The current spot has a clear outline, so it works without a mouse.', k: 'keyboard accessibility focus tab frame',
      do: ['Don’t just remove the outline. Replace it with a clearer one.', 'Use :focus-visible so it doesn’t show on mouse clicks.', 'Make the order match what people see on screen.'],
      h: `<div class="ux-focus"><div><button>Home</button><button>Work</button><button>Contact</button></div><button>Click here to act like Tab</button></div>`,
      s: `.ux-focus { ${BOX}; display: grid; gap: 16px }
.ux-focus div { display: flex; justify-content: space-between }
.ux-focus div button { min-height: 44px; padding: 8px 18px; border: 0; border-radius: 12px; background: var(--fill); color: var(--ink); ${FONT} }
.ux-focus div button:focus { outline: 3px solid var(--link); outline-offset: 3px }
.ux-focus > button { min-height: 44px; border: 0; background: none; color: var(--link); ${FONT} }
/* The line below is for the whole site. Add it once */
:focus-visible { outline: 3px solid var(--link, #0066cc); outline-offset: 3px }`,
      j(root) {
        const all = [...root.querySelectorAll('.ux-focus div button')];
        let at = -1;
        const next = root.querySelector('.ux-focus > button');
        next.addEventListener('mousedown', e => e.preventDefault());
        next.addEventListener('click', () => { at = (at + 1) % all.length; all[at].focus(); });
      },
      bad: { j: 1, s: `.ux-focus div button:focus { outline: none }` } },
    { id: 'ux-stepper', n: 'The right control for the job', e: 'Right control', say: 'I only want 2, but the list runs from 1 to 99.',
      d: 'For small numbers, plus and minus get there in a tap or two.', k: 'quantity stepper dropdown choose annoying',
      do: ['Use plus and minus when numbers are usually small, and allow typing too.', 'With five options or fewer, show them all instead of a drop-down.', 'Start with the most common answer so most people change nothing.'],
      h: `<div class="ux-stepper"><span>How many?</span><button aria-label="One fewer">−</button><b role="status">2</b><button aria-label="One more">+</button></div>`,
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
      }, bad: { h: `<div class="ux-stepper"><span>How many?</span><select aria-label="How many people">${Array.from({ length: 99 }, (_, i) => `<option>${i + 1}</option>`).join('')}</select></div>`, s: `.ux-stepper select { min-height: 32px; padding: 4px 10px; font: inherit }` } }
  ]);

  add('trust', [
    { id: 'ux-price', n: 'Full price up front', e: 'Upfront pricing', say: 'Extra charges only showed up at the last step.',
      d: 'Shows the total and what each part is for from the start.', k: 'price fee delivery checkout trick',
      do: ['The first time a price appears, say if delivery and fees are included.', 'List every item before payment, with the total in the largest text.', 'If delivery depends on the address, give a rough range first.'],
      h: `<div class="ux-price"><p>Pottery class<span>$40</span></p><p>Clay and firing<span>$8</span></p><p><b>Total</b><b>$48</b></p><button>Pay $48</button></div>`,
      s: `.ux-price { ${BOX}; padding: 14px 18px }
.ux-price p { display: flex; justify-content: space-between; align-items: baseline; margin: 0; line-height: 1.8; color: var(--ink-2) }
.ux-price p:nth-of-type(3) { margin: 6px 0 12px; border-top: 1px solid var(--line); color: var(--ink); font-size: 20px }
.ux-price button { ${BTN}; width: 100% }`,
      bad: { h: `<div class="ux-price"><p>Pottery class<span>$40</span></p><p><small>*Additional charges may apply</small></p><button>Pay</button><p role="status"></p></div>`, s: `.ux-price small { font-size: 10px; color: var(--ink-3) } .ux-price p:last-child { margin-top: 8px; border: 0; color: var(--red); font-size: 15px }`, j(root) { root.querySelector('.ux-price button').addEventListener('click', () => { root.querySelector('.ux-price p:last-child').textContent = 'Plus $8 for materials and a $2 fee'; }); } } },
    { id: 'ux-decline', n: 'Saying no is just as easy', e: 'Equal choices', say: 'All I see is Accept all. Where’s the other choice?',
      d: 'Yes and no are the same size and just as clear.', k: 'cookie agree refuse privacy trick',
      do: ['Put yes and no side by side, with the same size and weight.', 'Saying no shouldn’t take extra taps.', 'Don’t guilt people with lines like “No, I don’t want to save money”.'],
      h: `<div class="ux-decline"><b>May we record which pages you visit?</b><p>It shows us what people read. Everything still works if you say no.</p><div><button>No</button><button>Yes</button></div></div>`,
      s: `.ux-decline { ${BOX} }
.ux-decline b { font-size: 17px }
.ux-decline p { margin: 6px 0 14px; color: var(--ink-2) }
.ux-decline div { display: grid; grid-template-columns: 1fr 1fr; gap: 8px }
.ux-decline button { ${SUB} }`,
      bad: { h: `<div class="ux-decline"><b>We value your privacy</b><p>By continuing you agree to us sharing data with our 318 partners.</p><button>Accept all</button><small>Manage preferences</small></div>`, s: `.ux-decline button { width: 100%; background: var(--btn); color: var(--btn-ink) } .ux-decline small { display: block; margin-top: 8px; color: var(--ink-3); font-size: 10px; text-align: center }` } },
    { id: 'ux-uncheck', n: 'No sneaky ticks', e: 'No pre-checked boxes', say: 'I never asked for adverts. Why do they keep coming?',
      d: 'People tick the box themselves. It starts empty.', k: 'checkbox subscribe advert agree default trick',
      do: ['Leave every consent box unticked at the start.', 'Use positive wording, never “untick to refuse”.', 'Keep what’s required apart from what’s optional.'],
      h: `<div class="ux-uncheck"><label><input type="checkbox"><span>Tell me about new classes<small>Two emails a month at most. Stop any time.</small></span></label><button>Sign up</button></div>`,
      s: `.ux-uncheck { ${BOX}; display: grid; gap: 16px }
.ux-uncheck label { display: flex; gap: 12px; font-weight: 600; cursor: pointer }
.ux-uncheck input { flex: none; width: 24px; height: 24px; margin: 0; accent-color: var(--link) }
.ux-uncheck small { display: block; margin-top: 2px; color: var(--ink-2); font-size: 14px; font-weight: 400 }
.ux-uncheck button { ${BTN} }`,
      bad: { h: `<div class="ux-uncheck"><button>Sign up</button><label><input type="checkbox" checked><span><small>Untick if you do not wish to not receive offers from us and our partners</small></span></label></div>`, s: `.ux-uncheck input { width: 12px; height: 12px } .ux-uncheck small { margin: -2px 0 0; font-size: 11px; line-height: 1.4; color: var(--ink-3) } .ux-uncheck label { gap: 6px }` } },
    { id: 'ux-quit', n: 'As easy to leave as to join', e: 'Easy to cancel', say: 'Joining took a second. Cancelling took half an hour.',
      d: 'Cancel sits right beside the plan and says how long you can still use it.', k: 'cancel subscribe unsubscribe member trick',
      do: ['Let people cancel in the same place they signed up.', 'Say how long it still works and whether they’ll be charged again.', 'Ask them to stay once at most, then let them go.'],
      h: `<div class="ux-quit"><b>Monthly plan</b><p>Next payment: 15 January, $5</p><div><button>Change plan</button><button>Cancel plan</button></div><span role="status"></span></div>`,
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
          btn.textContent = on ? 'Cancel plan' : 'Keep it';
          box.querySelector('p').textContent = on ? 'Next payment: 15 January, $5' : 'You won’t be charged again';
          box.querySelector('span').textContent = on ? '' : 'Cancelled. You can use it until 14 January.';
        });
      }, bad: { h: `<div class="ux-quit"><b>Monthly plan</b><p>Enjoying exclusive premium privileges</p><button>Upgrade</button><small>To end your service, please call on working days 10:00–12:00</small></div>`, s: `.ux-quit button { width: 100%; background: var(--btn); color: var(--btn-ink) } .ux-quit small { display: block; margin-top: 10px; color: var(--ink-3); font-size: 10px }` } },
    { id: 'ux-reason', n: 'Say why you’re asking', e: 'Explain the ask', say: 'Why do you need my number? Will you keep calling?',
      d: 'Says what it’s for, right next to the box.', k: 'privacy phone personal-data form worry',
      do: ['When asking for personal details, give the reason in one sentence.', 'Saying what you won’t do with it helps too.', 'Ask for location or camera only when someone uses that feature.'],
      h: `<div class="ux-reason"><label for="tel">Mobile number</label><input id="tel" type="tel" autocomplete="tel" aria-describedby="tel-why"><p id="tel-why">Only to text you when your parcel arrives. No sales calls.</p></div>`,
      s: `.ux-reason { ${BOX} }
.ux-reason label { font-weight: 600 }
.ux-reason input { ${INP}; margin: 6px 0 8px }
.ux-reason p { margin: 0; color: var(--ink-2); font-size: 14px }`,
      bad: { h: `<div class="ux-reason"><label for="tel">Mobile number (required)</label><input id="tel" type="tel"></div>` } },
    { id: 'ux-next', n: 'Say what happens next', e: 'What happens next', say: 'I’ve paid. Now what? When will it arrive?',
      d: 'Lists each step and date to come, and marks where you are now.', k: 'order progress shipping process worry',
      do: ['After payment or sending, list every step that follows.', 'Give a date or day, not “as soon as possible”.', 'Send an update at each step so nobody has to check.'],
      h: `<ol class="ux-next"><li class="done"><b>Order received</b><span>Today</span></li><li aria-current="step"><b>Packing now</b><span>Ships tomorrow</span></li><li><b>At your door</b><span>By Friday afternoon</span></li></ol>`,
      s: `.ux-next { ${BOX}; display: grid; gap: 14px; margin: 0; padding-left: 50px; list-style: none }
.ux-next li { position: relative; display: flex; justify-content: space-between }
.ux-next li::before { content: ""; position: absolute; left: -31px; top: 3px; width: 17px; height: 17px; border: 2px solid var(--ink-3); border-radius: 50%; background: var(--card); z-index: 1 }
.ux-next li + li::after { content: ""; position: absolute; left: -23.5px; bottom: 50%; width: 2px; height: 36px; background: var(--line) }
.ux-next .done::before { border-color: var(--ok); background: var(--ok) }
.ux-next [aria-current]::before { border: 5px solid var(--link) }
.ux-next span { color: var(--ink-2) }`,
      bad: { h: `<div class="ux-next"><b>Order confirmed</b><span>We will process it as soon as possible.</span></div>`, s: `.ux-next { gap: 4px; padding-left: 18px }` } }
  ]);
}
