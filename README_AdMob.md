# 原生 App 版 AdMob（只顯示底部 Banner）

> 我們只使用底部固定 Banner，不做彈窗/插頁。

## 安裝
```bash
npm run admob:install
# 之後若已加入平台，記得同步
npx cap sync
```

## Android / iOS 原生注意
- 確認有 Google Play 服務（Android）或正確的 App Tracking 設定（iOS）。
- 真機測試前，可先在 AdMob 後台建立 Banner 廣告單元，拿到 **ad unit ID**（格式：`ca-app-pub-xxx/yyy`）。

## 顯示 Banner
- App 內打開「設定」頁，按「顯示底部廣告」，輸入你的 **ad unit ID** 即可。
- 隱藏：按「隱藏底部廣告」。

程式碼位置：
- `src/cap/admob.ts`：封裝初始化/顯示/隱藏函式（自動在瀏覽器/PWA 略過）。
- `src/pages/Settings.tsx`：提供 UI 觸發按鈕。
