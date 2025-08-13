# 用 Capacitor 打包成 Android / iOS App（完整步驟）

1) 先打包 Web：
```bash
npm install
npm run build
```
2) 安裝 Capacitor 與平台：
```bash
npm i @capacitor/core
npm i -D @capacitor/cli @capacitor/android @capacitor/ios
npm run cap:init
npm run cap:add:android
#（macOS 可選）
npm run cap:add:ios
```
3) 每次前端改動後同步：
```bash
npm run build
npm run cap:copy
```
4) 打開平台專案：
```bash
npm run cap:open:android
npm run cap:open:ios
```
5) FCM 推播：填好 `src/push/firebase.ts` 與 `public/firebase-messaging-sw.js`，Android 專案放入 `google-services.json` 後 `npx cap sync`。

問題排查：若 App 空白，確認 `capacitor.config.ts` 的 `webDir` 為 `dist` 並已執行 `npm run build`。
