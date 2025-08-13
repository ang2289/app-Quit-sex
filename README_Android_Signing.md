# Android 簽章與上架（AAB/APK）

## 1) 產生 Keystore（僅第一次）
```bash
# 請自行替換密碼/名稱；有效期建議 25~50 年
keytool -genkey -v   -keystore urgecare.keystore   -alias urgecare   -keyalg RSA -keysize 2048 -validity 36500
```
- 會詢問：名稱/組織/城市/省份/國家碼（TW）等，照實填。
- 請妥善保管 keystore 與密碼（上架與後續更新都會用到）。

## 2) 在 Android Studio 設定「簽章」
1. 打開 `android/` 專案（`npm run cap:open:android`）。
2. File → Project Structure → **Signing**：新增一個 **release** 簽章設定：  
   - Keystore path：`<你的路徑>/urgecare.keystore`  
   - Keystore password：`******`  
   - Key alias：`urgecare`  
   - Key password：`******`
3. 在 **Build Types** 把 **release** 綁定你剛新增的簽章設定。

## 3) 產出 AAB / APK（正式）
- Android Studio → Build → **Generate Signed Bundle / APK…**  
  選擇 **Android App Bundle（.aab）**（上架 Play 最推薦），或 **APK**（側載/測試）。

## 4) Play Console 上架重點
- App 名稱、套件 ID 必須與 `capacitor.config.ts` 的 `appId` 一致（例如 `com.yourcompany.urgecare`）。
- 準備：應用內容（隱私政策 URL）、分級問卷、圖示、螢幕截圖、隱私權說明等。
- 若使用 AdMob：同意廣告相關政策。
- 若使用通知：Android 13+ 需於 App 內請求 `POST_NOTIFICATIONS` 權限（已於前端實作彈出同意框）。

## 5) 版本更新
- 每次更新需增加 `versionCode`（`android/app/build.gradle`）與 `versionName`。
- 重新 `npm run build && npx cap copy` 後，在 Android Studio **Build > Generate Signed** 產出新的 AAB。
