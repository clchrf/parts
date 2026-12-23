/* 產生英文版：node tools/build-en.js
   中文版是原稿，翻譯放在 tools/en.json（句子）和 tools/en-words.json（搜尋別名）。
   有漏翻的會列出來並停下，不會產生中英混雜的網頁。 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'en');
const ITEMS = ['ux', 'motion', 'transition', 'layout', 'assets'].map(f => `items-${f}.js`);
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const json = f => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, f), 'utf8')); } catch { return {}; } };
const DICT = json('en.json'), WORDS = json('en-words.json'), FIX = json('en-fix.json');

/* 圖文以外的類別，英文版直接用英文術語當名稱 */
global.window = global;
ITEMS.forEach(f => vm.runInThisContext(read(f)));
const NAMES = {};
LIB.forEach(x => { if (!x.say) NAMES[x.n] = x.e; });

const C = '\\u3000-\\u303f\\u3100-\\u312f\\u3400-\\u9fff\\uff00-\\uffef\\u30fb';
const HAS = new RegExp(`[${C}]`);
const PH = '\\$\\{[^{}`\\n]*\\}';
const RUN = `(?:\\w[\\w.,%+–-]* ?)?[${C}](?:(?:${PH}|(?!\\*/|//|/\\*)[^<>'"\`{}\\n$])*[${C}])?`;
const TOKEN = new RegExp(`(\\bk: ')([^'\\n]*)'|'((?:[^'\\\\\\n]|\\\\.)*)'|${RUN}`, 'g');
const missing = new Set(), missWords = new Set();
const say = zh => {
  const en = DICT[zh] ?? NAMES[zh];
  if (en == null) { missing.add(zh); return zh; }
  return en;
};
function translate(src, isHtml) {
  src = src.split('\n').filter(l => !/^\s*\/\* -{5,}.*\*\/$/.test(l)).join('\n');
  const re = isHtml ? new RegExp(RUN, 'g') : TOKEN;
  return src.replace(re, (m, k, words, lit, at) => {
    if (isHtml) return HAS.test(m) ? say(m) : m;
    if (k) return `${k}${[...new Set(words.split(/\s+/).map(w => !HAS.test(w) ? w : WORDS[w] ?? (missWords.add(w), w)))].join(' ')}'`;
    if (lit != null) return HAS.test(lit) ? `'${say(lit)}'` : m;
    const en = say(m), key = /^:\s*'/.test(src.slice(at + m.length)) && /[{,]\s*$/.test(src.slice(0, at));
    return key && !/^\w+$/.test(en) ? `'${en}'` : en;
  });
}
const fixed = (f, s) => (FIX[f] || []).reduce((t, [a, b]) => { if (!t.includes(a)) throw new Error(`${f} 找不到要替換的：${a}`); return t.split(a).join(b); }, s);

const out = {};
for (const f of [...ITEMS, 'app.js']) out[f] = translate(fixed(f, read(f)));
out['app.js'] = out['app.js'].replace(/img\//g, '../img/');
out['index.html'] = translate(fixed('index.html', read('index.html')), true).replace(/(href|src)="(img\/|style\.css)/g, '$1="../$2');

if (missing.size || missWords.size) {
  if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify({ missing: [...missing], words: [...missWords] }));
  console.log(`還有 ${missing.size} 句、${missWords.size} 個別名沒翻`);
  if (!process.argv[2]) console.log([...missing, ...missWords].join('\n'));
  process.exit(1);
}
fs.mkdirSync(OUT, { recursive: true });
for (const [f, s] of Object.entries(out)) fs.writeFileSync(path.join(OUT, f), s);
const n = Object.keys(out).length;
console.log(`英文版好了：en/ 裡 ${n} 個檔案`);
