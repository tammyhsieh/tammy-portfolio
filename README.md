# Tammy Hsieh 作品集

純 HTML / CSS / JavaScript，不需要安裝任何套件或建置。

## 預覽
直接雙擊 `index.html`，或在 Cursor 的終端機執行 `python3 -m http.server 8000`，打開 http://localhost:8000 。
字型來自 Google Fonts，需要網路。

## 要改什麼，開哪個檔案
| 想改的內容 | 檔案 |
|---|---|
| 作品（卡片、內頁、順序） | `js/projects.js` |
| 首屏、流程、AI、About、完整履歷、聯絡方式 | `index.html` |
| 顏色、字級、版面 | `css/style.css`（主色在最上方的 `:root`） |
| 全站字級、行高、區塊間距 | `css/style.css` 最後面的「字體系統」變數 |
| 滾動動畫、頁面切換 | `js/main.js` |
| 圖片 | `img/` |

`js/render.js` 負責把作品資料變成畫面，通常不用改。

## projects.js 欄位
| 欄位 | 說明 |
|---|---|
| `id` | 網址代號（例如 `#mesh`），英文小寫、不可重複，也不要用 `works`、`process`、`ai`、`about`、`contact`、`profile`、`top` |
| `name` | 內頁大標 |
| `headline` | 作品總覽卡片的標題 |
| `tag` | 卡片下方的類型 |
| `color` | 作品圖的底色 |
| `cover` | 封面圖路徑，圖片會完整顯示不裁切；留空 `""` 會排到小卡片區 |
| `stat` | 卡片上的成果數字 `{ "number": "7", "label": "hospitals using it" }`，可省略 |
| `meta` | 內頁的角色、期間等資訊，可省略 |
| `sections` | 內頁段落：`title` 加上 `text`（段落）、`list`（條列）、`stats`（數字成果）、`images`（圖片與說明），需要哪個放哪個 |
| `hidden` | 設為 `true` 可暫時隱藏 |

完整段落範例：

```js
{ "title": "Overview",
  "text": ["第一段。", "第二段。"],
  "list": ["重點一", "重點二"],
  "stats": [{ "number": "30%", "label": "fewer clicks" }],
  "images": [{ "src": "img/mesh_01.jpg", "caption": "圖片說明" }] }
```

## 注意
- 首屏在 `index.html`：`ico` 是名字周圍的圖示（`--x`、`--y` 是電腦版位置，`--mx`、`--my` 是手機版位置，`<em>` 是標籤文字）；樣式和 hover 動畫在 `css/style.css`。

## 可以直接貼給 Cursor 的指令
- 「讀 README.md，幫我在 projects.js 的 mesh 專案加上 Overview、Challenge、Screens 三段，內容如下：…」
- 「把 img/ 裡 mesh_ 開頭的圖片加到 mesh 的 Screens 段落。」

## 中英雙語

右上角「EN／中」切換，預設英文；網址加 `?lang=zh` 可直接開中文版。

- 首頁與經歷文字在 `index.html`，寫法是 `<t-zh>中文</t-zh><t-en>English</t-en>`。
- 作品內容在 `js/projects.js`，寫法是 `{ "zh": "中文", "en": "English" }`。
- 改完中文後，在 Cursor 對 AI 說「同步英文」（規則在 `.cursor/rules/i18n.mdc`）。
- 檢查漏改：`python3 tools/check_i18n.py`；確認沒問題後 `python3 tools/check_i18n.py --ok`。

手動打字修改時英文不會自動更新，要請 Cursor 同步，發布前請看過翻譯。

## 專案內頁架構

摘要 → 背景與角色 → 問題 → 限制 → 過程與取捨 → 解法 → 成果 → 回顧。

- 每個區塊是 `js/projects.js` 裡 `sections` 的一項；區塊內的小標寫在 `groups`。
- 還沒寫的區塊標了 `"draft": true`，一般訪客看不到。網址加 `?draft=1`（例如 `index.html?draft=1#icd`）可以看到黃底的提示問題。
- 填寫時：把提示問題換成你的內容（中英文都要），刪掉 `"draft": true`。
