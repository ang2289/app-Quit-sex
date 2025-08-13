import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.yourcompany.urgecare',  // App ID
  appName: 'UrgeCare',                 // App 名稱
  webDir: 'dist',                      // 打包輸出資料夾
  server: { androidScheme: 'https' }
};

export default config;
