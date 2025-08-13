
# 發佈與上架 Checklist（Android / iOS）

---

## Android：產生 Keystore 與簽署 APK / AAB

### 1) 產生 Keystore（只要一次）
```bash
keytool -genkey -v -keystore urgecare.keystore -alias urgecare -keyalg RSA -keysize 2048 -validity 36500
```
- `urgecare.keystore`：檔案名稱
- `urgecare`：alias 名稱
- `-validity 36500`：有效期（天）
- 請牢記密碼與 alias，後續簽署會用到。

### 2) Android Studio 內簽署
1. **Build → Generate Signed Bundle / APK…**
2. 選擇 Android App Bundle（AAB，Play Store 要求）或 APK（測試用）
3. 選擇剛剛的 keystore
4. 填入 alias 與密碼
5. 確認 Build Variant 為 `release`
6. 產出檔案在 `app/release/`

### 3) 上傳 Google Play Console
- 新增 App → 上傳 AAB
- 填寫商店資訊（名稱、說明、截圖、分級、隱私權政策 URL）
- 設定內容分級與定價
- 送出審核

---

## iOS：Xcode 打包與上架 App Store

### 1) Apple Developer 帳號
- 個人 $99/年 或 公司 $99/年
- 公司帳號需 D-U-N-S 編號（向 Dun & Bradstreet 免費申請）

### 2) Xcode 設定
1. 開啟專案 `ios/App` 資料夾
2. 選擇 Target「App」→ **Signing & Capabilities**
3. Team 選你的 Apple Developer 帳號
4. Bundle Identifier 改成唯一（例：`com.yourcompany.urgecare`）
5. 設定版本號與 Build 號（General 分頁）

### 3) 測試與修正
- 實機測試確保功能正常（推播、廣告、PWA 功能）
- 檢查隱私權權限描述（`Info.plist` 中對應 key 要有中文說明）

### 4) 打包上傳
1. Xcode → Product → Archive
2. Archive 完成後會開啟 Organizer
3. 點「Distribute App」
4. 選 App Store Connect
5. 登入 Apple ID，依提示上傳

### 5) App Store Connect
- 上傳後到 App Store Connect 網站填寫商店資料
- 上傳截圖、描述、關鍵字、分級
- 填寫隱私權政策 URL
- 送出審核

---

## 審核注意事項（兩平台）
- 禁止成人內容或過於露骨的描述（你的 App 是幫助戒除壞習慣，需強調正向、健康）
- 廣告不可過度影響使用（已限制為底部 Banner，符合規範）
- 推播需有正當用途（提醒代辦、紀錄等，勿濫用）
- 需有隱私權政策（可放在 GitHub Pages 或公司網站）

---

## 發佈前自查清單
- [ ] Web 與原生功能都測試過（代辦、日記、推播、廣告）
- [ ] 所有按鈕與文字皆為繁體中文且無錯字
- [ ] CSV 匯出 Excel 不亂碼
- [ ] 推播權限與通知正常
- [ ] 廣告可顯示且不干擾使用
- [ ] 版本號與 Build 號已更新
- [ ] 上架素材（截圖、圖標、描述、隱私權政策）已備妥
