import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js'
import { getMessaging, getToken, onMessage } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging.js'
import { firebaseConfig, publicVapidKey } from './firebase'

export async function enableFCM(){
  if(!('Notification' in window)) throw new Error('此瀏覽器不支援通知')
  const permission = await Notification.requestPermission()
  if(permission!=='granted') throw new Error('使用者未允許通知')
  const app = initializeApp(firebaseConfig); const messaging = getMessaging(app)
  const token = await getToken(messaging, { vapidKey: publicVapidKey, serviceWorkerRegistration: await navigator.serviceWorker.getRegistration() })
  console.log('FCM token:', token); alert('推播已啟用（token 已產生）'); return token
}
export function listenForegroundMessages(){ try{ const app=initializeApp(firebaseConfig); const messaging=getMessaging(app); onMessage(messaging,(payload:any)=>{ new Notification(payload?.notification?.title||'提醒',{ body:payload?.notification?.body||'', icon:'/icon-192.png' }) }) }catch{} }
