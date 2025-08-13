import { useEffect, useState } from 'react'
let deferredPrompt:any=null
export function InstallPrompt(){
  const [ready,setReady]=useState(false)
  useEffect(()=>{ const h=(e:any)=>{ e.preventDefault(); deferredPrompt=e; setReady(true) }; window.addEventListener('beforeinstallprompt',h); return ()=>window.removeEventListener('beforeinstallprompt',h) },[])
  const onInstall=async()=>{ if(!deferredPrompt) return; deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt=null; setReady(false) }
  if(!ready) return null
  return (<div style={{position:'fixed',left:0,right:0,bottom:12,display:'flex',justifyContent:'center',zIndex:50}}>
    <div style={{background:'#0ea5e9',color:'#041b26',borderRadius:12,padding:'10px 12px',boxShadow:'0 6px 24px rgba(0,0,0,.25)',display:'flex',gap:8,alignItems:'center'}}>
      <span>將 UrgeCare 安裝到主畫面，離線更方便</span>
      <button onClick={onInstall} style={{background:'#fff',border:'none',padding:'6px 10px',borderRadius:8,cursor:'pointer'}}>安裝</button>
      <button onClick={()=>{deferredPrompt=null;setReady(false)}} style={{background:'transparent',color:'#fff',border:'1px solid #fff',padding:'6px 10px',borderRadius:8,cursor:'pointer'}}>稍後</button>
    </div>
  </div>)
}
