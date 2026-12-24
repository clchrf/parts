# 網頁零件行

體驗、動畫、轉場、圖文和素材，做網頁的零件都在這裡。

網站：https://parts.clchrf.com/（英文版 https://parts.clchrf.com/en/）

純 HTML、CSS、JavaScript，不需要安裝或建置，直接打開 `index.html` 就能看。

- `items-*.js`：每一類的素材
- `base.js`：兩頁共用的部分（分類、產生程式碼、搜尋、複製）
- `stage.js`：兩頁共用，把零件的樣子畫出來
- `app.js`：首頁的卡片、收藏、展開
- `make.html`、`make.js`、`make.css`：「擺擺看」，把零件排成一整頁，或貼上自己的網頁來改
- `arrange.js`：「擺擺看」畫面裡面的拖動、選取和改字
- `mypage.js`：「改我的網頁」畫面裡面的拖動、選取和改字
- `style.css`：網站外觀

## 英文版

`en/` 是程式產生的，不要直接改裡面的檔案。每次改完都要執行（也會順便換版本號，舊訪客才不會新舊混用）：

    node tools/build-en.js

有漏翻的句子會列出來，補進 `tools/en.json` 再跑一次就好。
- `tools/en.json`：句子對照
- `tools/en-words.json`：搜尋用的別名
- `tools/en-fix.json`：英文版特別不同的地方（電話格式、價錢、網址）
- `tools/check.js`：檢查有沒有字超出卡片
