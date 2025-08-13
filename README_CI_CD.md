# 自動版號與 GitHub Actions 打包發佈流程

## 一、快速遞增版本
```bash
node scripts/bump-version.js patch   # 遞增修訂號 (1.0.0 -> 1.0.1)
node scripts/bump-version.js minor   # 遞增次版本 (1.0.0 -> 1.1.0)
node scripts/bump-version.js major   # 遞增主版本 (1.0.0 -> 2.0.0)
```
- 同步更新 `package.json` 與（若存在）`capacitor.config.ts` 的版本號。

## 二、GitHub Actions（自動打包）
- 工作流程檔：`.github/workflows/build-release.yml`
- 當推送 Tag（例如 `v1.2.3`）時會觸發：
  1. 安裝依賴、`npm run build`
  2. 打包 `dist` 為 ZIP
  3. 上傳為 Release 附件

### 使用方式
```bash
# 本地 bump 版本 & commit
node scripts/bump-version.js patch
git add package.json capacitor.config.ts
git commit -m "chore: bump version"
# 推送 tag
git tag v1.0.1
git push origin v1.0.1
```
- 推送 tag 後，GitHub Actions 會自動在 Release 頁面產生附件檔。

## 三、延伸
- 可擴充工作流程加入 Android / iOS 的 Capacitor 打包（需配置 macOS runner 或外部 CI 服務）。
- 可整合 Firebase Hosting / Vercel / Netlify 做 Web 版自動部署。
