// 只在原生平台才載入 AdMob，避免 Web 開發報錯白屏
import { Capacitor } from '@capacitor/core'

let AdMob: any, BannerAdSize: any, BannerAdPosition: any
const isNative = Capacitor.isNativePlatform?.()

async function ensureAdmob() {
  if (!isNative || AdMob) return
  // 動態載入，Web/PWA 不會去解析套件
  const m = await import('@capacitor-community/admob')
  AdMob = m.AdMob
  BannerAdSize = m.BannerAdSize
  BannerAdPosition = m.BannerAdPosition
}

export async function admobInit() {
  if (!isNative) return
  await ensureAdmob()
  try {
    await AdMob.initialize({ requestTrackingAuthorization: true, initializeForTesting: false })
  } catch (e) {
    console.warn('AdMob init failed', e)
  }
}

export async function showBottomBanner(adId: string) {
  if (!isNative) return
  await ensureAdmob()
  try {
    await AdMob.showBanner({
      adId,
      adSize: BannerAdSize.BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
    })
  } catch (e) {
    console.warn('AdMob show banner failed', e)
  }
}

export async function hideBanner() {
  if (!isNative) return
  await ensureAdmob()
  try {
    await AdMob.hideBanner()
  } catch (e) {}
}
