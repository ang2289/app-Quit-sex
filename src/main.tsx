import React from 'react'
import ReactDOM from 'react-dom/client'
import { App } from './App'
import './styles.css'

import { registerSW } from './sw'

// 只在正式環境註冊 SW，避免 dev 時被快取/重整干擾
if (import.meta.env.PROD) {
  registerSW()
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App/>
  </React.StrictMode>
)

// === 全域「按壓」回饋（行動/桌面統一）：pointerdown 加 .pressed，放開移除 ===
;(function attachGlobalPressFeedback(){
  // 防止重複掛載（HMR）
  // @ts-ignore
  if (window.__pressFeedbackAttached) return;
  // @ts-ignore
  window.__pressFeedbackAttached = true;

  const add = (el: Element | null) => {
    const btn = (el as HTMLElement)?.closest?.('.btn') as HTMLElement | null
    if (btn) btn.classList.add('pressed')
  }
  const removeAll = () => {
    document.querySelectorAll('.btn.pressed').forEach(el => el.classList.remove('pressed'))
  }
  document.addEventListener('pointerdown', e => add(e.target as Element), { passive: true })
  document.addEventListener('pointerup', removeAll, { passive: true })
  document.addEventListener('pointercancel', removeAll, { passive: true })
  document.addEventListener('pointerleave', removeAll, { passive: true })
  window.addEventListener('blur', removeAll)
})()

attachGlobalPressFeedback()
