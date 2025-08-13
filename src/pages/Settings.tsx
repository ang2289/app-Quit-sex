import { useState } from 'react'
import { usePinStore } from '../store'
import { WebAdBanner } from '../components/WebAdBanner'
import { admobInit, showBottomBanner, hideBanner } from '../cap/admob'
import { Capacitor } from '@capacitor/core'
// 可選：Firebase 推播（如需背景準時提醒）
// @ts-ignore
import { enableFCM, listenForegroundMessages } from '../push/client'

function copyToClipboard(text:string){ try{ navigator.clipboard.writeText(text); alert('已複製分享連結，貼給朋友吧！') }catch{ const ta=document.createElement('textarea'); ta.value=text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); alert('已複製分享連結，貼給朋友吧！') } }

export function Settings(){
  const { pinHash, setPin, clearPin, verifyPin } = usePinStore()
  const [pin1,setPin1]=useState(''); const [pin2,setPin2]=useState(''); const [pinTry,setPinTry]=useState('')
  const share=async()=>{ const title='我在用 UrgeCare 練習延遲衝動，培養好習慣 💪'; const text='一個幫助自我管理、匿名、安全的工具，陪你練習 2 分鐘延遲與替代行為。'; const url=location.origin; if(navigator.share){ try{ await navigator.share({title,text,url}); return }catch{} } copyToClipboard(`${title}\n${text}\n${url}`) }
  const setNewPin=()=>{ if(!pin1||pin1!==pin2) return alert('兩次輸入的 PIN 不一致'); if(pin1.length<4) return alert('PIN 至少 4 碼'); setPin(pin1); setPin1(''); setPin2(''); alert('已設定 App 鎖 PIN。') }
  const removePin=()=>{ if(!pinTry) return alert('請輸入目前的 PIN 以解除'); if(!verifyPin(pinTry)) return alert('PIN 不正確'); clearPin(); setPinTry(''); alert('已移除 App 鎖。') }

  return (<section className="card"><h2 className="h2">設定</h2>
    <div className="card"><h3 className="h2">推播提醒（可選）</h3><p className="caption">先在 Firebase Console 設定 Web Push，替換專案設定後再啟用。</p><button className="btn" onClick={async()=>{ try{ await enableFCM(); listenForegroundMessages() }catch(e:any){ alert(e?.message||String(e)) } }}>啟用推播</button></div>
    <div className="card"><h3 className="h2">一鍵分享</h3><p className="caption">使用系統原生分享選單（LINE / FB / Messenger 等），不會分享你的個人紀錄。</p><button className="btn" onClick={share}>分享給朋友</button></div>
    <div className="card"><h3 className="h2">（App 版可選）底部廣告 Banner</h3><p className="caption">只使用底部固定 Banner，不會彈窗或插頁。需在原生端安裝 AdMob 套件。</p><div className="row"><button className="btn" onClick={()=>{ admobInit(); const adId = prompt('輸入你的 AdMob Banner 廣告 ID（例如：ca-app-pub-xxx/yyy）')||''; if(adId) showBottomBanner(adId) }}>顯示底部廣告</button><button className="btn secondary" onClick={()=>hideBanner()}>隱藏底部廣告</button></div><p className="caption">目前平台：{Capacitor?.isNativePlatform?.() ? '原生 App' : '瀏覽器/PWA'}</p></div>
    <div className="card"><h3 className="h2">App 鎖（PIN）</h3>{pinHash? (<><p className="caption">目前已啟用 App 鎖。若要移除，請輸入 PIN：</p><input placeholder="輸入目前 PIN" value={pinTry} onChange={e=>setPinTry(e.target.value)} /><button className="btn" onClick={removePin}>移除 PIN</button></>) : (<><p className="caption">設定 4 碼以上的 PIN，保護你的隱私（本機驗證，非雲端登入）。</p><input placeholder="設定 PIN" value={pin1} onChange={e=>setPin1(e.target.value)} /><input placeholder="再次輸入 PIN" value={pin2} onChange={e=>setPin2(e.target.value)} /><button className="btn" onClick={setNewPin}>啟用 App 鎖</button></>)} </div>
    <WebAdBanner /></section>)
}
