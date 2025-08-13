# 平台原生設定速查表（Android / iOS）

## Android
### 1. Firebase 設定（推播）
1. 在 Firebase Console → 專案設定 → 「雲端推播」啟用 Cloud Messaging。
2. 點「專案設定」→「一般」→「Android」新增應用（填寫包名與 SHA-1，包名需與 `capacitor.config.ts` 的 `appId` 一致，例如：`com.yourcompany.urgecare`）。
3. 下載 `google-services.json`。
4. 放到專案的：
   ```
   android/app/google-services.json
   ```
5. 在 `android/build.gradle` 與 `android/app/build.gradle` 確保已套用 `com.google.gms.google-services` 外掛（AdMob 也需要）。

### 2. AdMob 設定
1. 到 AdMob 後台建立「App」，選擇 Android。
2. 複製 **App ID**（格式：`ca-app-pub-xxx~yyy`）。
3. 在 `android/app/src/main/AndroidManifest.xml` 的 `<application>` 標籤內加：
   ```xml
   <meta-data
       android:name="com.google.android.gms.ads.APPLICATION_ID"
       android:value="你的APP_ID" />
   ```
4. 在 AdMob 建立「Banner 廣告單元」，記下 **ad unit ID**（格式：`ca-app-pub-xxx/zzz`）。
5. 在 App 設定頁輸入 ad unit ID 顯示底部廣告。

---

## iOS
### 1. Firebase 設定（推播）
1. Firebase Console → 新增 iOS App（填寫 Bundle ID 與 `capacitor.config.ts` 相同，例如：`com.yourcompany.urgecare`）。
2. 下載 `GoogleService-Info.plist`。
3. 在 Xcode 專案樹中拖曳到 `App/App` 目錄，確保「Copy items if needed」有勾選。
4. 在 Apple Developer 帳號啟用 Push Notifications 與 Background Modes（Remote notifications）。

### 2. AdMob 設定
1. AdMob 後台建立 iOS App。
2. 取得 **App ID**（格式：`ca-app-pub-xxx~yyy`）。
3. 在 Xcode `Info.plist` 加入：
   ```xml
   <key>GADApplicationIdentifier</key>
   <string>你的APP_ID</string>
   ```
4. 在 AdMob 建立「Banner 廣告單元」，取得 ad unit ID。
5. 在 App 設定頁輸入 ad unit ID 顯示底部廣告。

---

## 共通注意
- 真機測試前，先在 AdMob 後台將測試裝置加入，避免違反政策。
- 開發測試時可使用官方測試 ad unit ID：
  - Android Banner 測試 ID: `ca-app-pub-3940256099942544/6300978111`
  - iOS Banner 測試 ID: `ca-app-pub-3940256099942544/2934735716`
- 推播需使用實體裝置（模擬器不支援）。

