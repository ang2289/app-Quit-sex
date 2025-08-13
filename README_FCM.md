# FCM 推播（後端發送）

## 取得使用者裝置 Token
- 前端：Settings →「啟用推播」會印出 token（或以 alert 顯示）。

## 快速發送（Legacy HTTP API）
> 簡單好用，但未來官方建議改 HTTP v1。

```bash
npm i node-fetch@3
node scripts/send-fcm-legacy.js "<SERVER_KEY>" "<DEVICE_TOKEN>" "測試標題" "內容文字"
```

- SERVER_KEY：Firebase Console → 專案設定 → Cloud Messaging → 伺服器金鑰（Legacy）

## 正式做法（HTTP v1 + 服務帳戶）
```bash
npm i google-auth-library node-fetch@3
export GOOGLE_APPLICATION_CREDENTIALS=/path/service-account.json
node scripts/send-fcm-v1.js "<PROJECT_ID>" "<DEVICE_TOKEN>" "標題" "內容"
```

- 服務帳戶：Firebase Console 下載 JSON 憑證
- PROJECT_ID：你的 Firebase 專案 ID
