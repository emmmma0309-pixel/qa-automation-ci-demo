# qa-automation-ci-demo

展示 **QA 自動化**、**Playwright 端對端測試** 與 **GitHub Actions CI/CD** 的作品集範例專案。

## 技術棧

- HTML / CSS / JavaScript（靜態前端）
- [Playwright](https://playwright.dev/)
- GitHub Actions

## 專案結構

```
app/                 # 待測網頁
  login.html
  index.html
  serve.json         # 靜態伺服器設定（關閉 cleanUrls，保留 .html 路徑）
  css/style.css
  js/login.js
  js/task.js
tests/               # Playwright 測試
  login.spec.js
  task.spec.js
.github/workflows/
  playwright.yml     # CI：push / PR 自動跑測試
```

## 本機執行

需求：Node.js 20+

```bash
npm ci
npx playwright install
npm test
```

測試會自動啟動靜態伺服器（`serve`）提供 `app/` 目錄，無須手動開瀏覽器。

手動預覽應用程式：

```bash
npm start
```

瀏覽器開啟 `http://127.0.0.1:4173/login.html`。

### 測試帳號

| Username | Password    |
|----------|-------------|
| admin    | password123 |

## 功能說明

- **Login**：成功導向任務頁；失敗或空欄位顯示對應錯誤訊息。
- **Task Management**：新增、標記完成、刪除任務；任務名稱空白時顯示錯誤。

## CI/CD

每次 **push** 或 **pull request** 會觸發 `Playwright Tests` workflow：使用 Node.js 20、`npm ci`、安裝 Playwright 瀏覽器後執行 `npm test`。

## 授權

僅供作品集展示使用。
