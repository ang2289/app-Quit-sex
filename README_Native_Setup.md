
# 平台原生設定速查表（Android / iOS）

> 這份文件教你把 FCM 與 AdMob 在 **原生專案** 內完成最後配置。請先完成：
> 1) `npm run build`
> 2) `npm run cap:add:android`（與/或 `npm run cap:add:ios`）
> 3) `npm run cap:copy`

---

## ANDROID

### 1) 放置 `google-services.json`（FCM）
- 下載自 Firebase Console（Project Settings → Your apps → Android）
- 放到：`android/app/google-services.json`（**app 模組根目錄**）
- 新增或確認 `android/build.gradle` 與 `android/app/build.gradle`：

**`android/build.gradle`（Project 級別）**
```gradle
buildscript {
  dependencies {
    classpath 'com.google.gms:google-services:4.4.2'
  }
}
```

**`android/app/build.gradle`（Module: app）**
```gradle
plugins {
  id 'com.android.application'
  id 'com.google.gms.google-services'  // <— 加這行
}
```

> 完成後執行 `npx cap sync android`。

### 2) AdMob：設定 **App ID** 與 Banner 單元
- 從 AdMob 後台取得 **App ID**（格式：`ca-app-pub-xxxx~yyyy`）與 **Banner 廣告單元 ID**（格式：`ca-app-pub-xxxx/zzzz`）。
- 在 `android/app/src/main/AndroidManifest.xml` 的 `<application>` 區塊加入：
```xml
<meta-data
    android:name="com.google.android.gms.ads.APPLICATION_ID"
    android:value="你的 AdMob App ID" />
```

### 3) 開發期測試裝置
- 依 Google 指南把你的裝置設為測試裝置，以免誤點擊。

### 4) 通知權限（Android 13+）
- 目標 SDK 33+ 時，首次啟動建議主動請求 `POST_NOTIFICATIONS` 權限（Capacitor 插件或自寫邏輯均可）。

---

## iOS（僅 macOS）

### 1) 放置 `GoogleService-Info.plist`（FCM）
- 下載自 Firebase Console（Project Settings → Your apps → iOS）
- 放到：`ios/App/App/GoogleService-Info.plist`（Xcode 內拖進 App 專案，勾選「Copy items if needed」）

### 2) AdMob：設定 **GADApplicationIdentifier**
- 在 Xcode 開啟 `ios/App/App/Info.plist`，加入：
```xml
<key>GADApplicationIdentifier</key>
<string>你的 AdMob App ID（ca-app-pub-xxxx~yyyy）</string>
<key>GADIsAdManagerApp</key>
<false/>
```
- iOS 14+ 若使用追蹤，請確認 App Tracking 相關設定（若僅顯示 banner、且未用 IDFA 可不彈 ATT）。

### 3) 推播能力與權限
- Xcode → Signing & Capabilities → 加入 **Push Notifications** 與 **Background Modes > Remote notifications**。
- iOS 16.4+ 的 Web Push 僅限 **PWA 安裝**；原生 App 的推播用 FCM（APNs）即可。

### 4) 測試推播
- 先在 App 設定頁點「啟用推播」取得 Token；用專案內腳本發送：
```bash
# Legacy
npm i node-fetch@3
node scripts/send-fcm-legacy.js "<SERVER_KEY>" "<DEVICE_TOKEN>" "Hello" "From FCM"
# HTTP v1（建議）
npm i google-auth-library node-fetch@3
export GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json
node scripts/send-fcm-v1.js "<PROJECT_ID>" "<DEVICE_TOKEN>" "Hello" "From FCM v1"
```

---

## AdMob（只用底部 Banner，不做彈窗/插頁）

- **Web / PWA：** 使用 `src/components/WebAdBanner.tsx` 的頁內橫幅（AdSense）。
- **原生 App：** 使用 Capacitor 社群 AdMob：
  ```bash
  npm run admob:install
  npx cap sync
  ```
- App 內「設定」頁 → **顯示底部廣告** → 輸入你的 **Banner 廣告單元 ID** 即可顯示。

---

## 每次前端改動後，別忘了：
```bash
npm run build
npm run cap:copy
# 已加入平台的話，打開 IDE 或直接重新 Run
npm run cap:open:android  # 或 npm run cap:open:ios
```

---

## 常見問題
- **App 啟動空白頁**：忘了 `npm run build` 或 `capacitor.config.ts` 的 `webDir` 不是 `dist`。
- **推播收不到**：檢查 JSON/Plist 放置路徑、`cap sync` 是否成功、APNs 設定（iOS）、權限是否允許。
- **廣告不顯示**：確保使用真機、已放入正確的 **App ID / 廣告單元 ID**、且已安裝 `@capacitor-community/admob` 並 `npx cap sync`。
