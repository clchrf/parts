# 網頁零件行

體驗、動畫、轉場、圖文和素材，做網頁的零件都在這裡。

網站：https://parts.clchrf.com/（英文版 https://parts.clchrf.com/en/）

純 HTML、CSS、JavaScript，不需要安裝或建置，直接打開 `index.html` 就能看。

- `items-*.js`：每一類的素材
- `app.js`：卡片、搜尋、收藏、複製
- `style.css`：網站外觀

## 英文版

`en/` 是程式產生的，不要直接改裡面的檔案。改完中文版後執行：

    node tools/build-en.js

有漏翻的句子會列出來，補進 `tools/en.json` 再跑一次就好。
- `tools/en.json`：句子對照
- `tools/en-words.json`：搜尋用的別名
- `tools/en-fix.json`：英文版特別不同的地方（電話格式、價錢、網址）
- `tools/check.js`：檢查有沒有字超出卡片
