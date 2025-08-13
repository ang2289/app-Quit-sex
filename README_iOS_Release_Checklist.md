# iOS 上架 Checklist（App Store）

## 前置
- Apple Developer Program 有效
- Bundle Identifier 與 `capacitor.config.ts` / Xcode 專案一致（例：`com.yourcompany.urgecare`）
- 版本號（`CFBundleShortVersionString`）與 Build（`CFBundleVersion`）已更新

## 專案設定（Xcode）
- **Signing & Capabilities**：Team、Provisioning Profile OK
- **Push Notifications** / **Background Modes > Remote notifications**（若用 FCM 推播）
- **Info.plist**：填入 `GADApplicationIdentifier`（若用 AdMob）
- `GoogleService-Info.plist` 已加入專案（FCM）

## 打包與送審
1. Product → **Archive**（選擇 Generic iOS Device 或真機）
2. Archive 完成後，Organizer → **Distribute App** → App Store Connect → **Upload**
3. App Store Connect 完成處理後，建立新版本：填寫描述、隱私權政策 URL、隱私營養標示、截圖、審查資訊等
4. 送審（Submit for Review）

## 提交注意
- **隱私權政策 URL**：需可公開存取，與 App 內聲明一致
- **廣告**：若使用 AdMob，遵循蘋果與 Google 政策（如未使用 IDFA，可不彈 ATT）
- **內容分級**：依實際功能與內容填寫
- **推播**：確保首次啟動時有合理的「允許通知」時機與說明

## 版本更新
- 遞增版本與 Build
- 重新 Archive / Upload
- 在 App Store Connect 中提交版本變更說明
