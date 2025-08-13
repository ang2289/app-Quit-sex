# 戒習助手 UrgeCare（含 Capacitor 設定）
- React + Vite + TypeScript（PWA）
- 手機友善 UI（繁中＋大字大按鈕）
- 功能：SOS 延遲、心得牆、統計、許願牆、日記（語音＋CSV）、代辦（提醒＋自訂時間＋CSV）、分享、PIN 鎖、安裝橫幅、（可選）FCM 推播
- 只用頁內橫幅廣告，無彈窗/插頁

## 開始
```bash
npm install
npm run dev
```

## 打包 Web
```bash
npm run build
npm run preview
```

## Capacitor（Android/iOS）常用指令
```bash
npm run cap:init
npm run cap:add:android
npm run cap:add:ios
npm run cap:copy
npm run cap:open:android
npm run cap:open:ios
npm run android   # build+copy+open Android Studio
npm run ios       # build+copy+open Xcode
```
