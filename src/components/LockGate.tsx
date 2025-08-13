import { useState } from 'react'
import { usePinStore } from '../store'
export function LockGate({ children }:{ children: React.ReactNode }){
  const { pinHash, verifyPin } = usePinStore()
  const [pin,setPin] = useState('')
  const [ok,setOk] = useState(!pinHash)
  if (!pinHash) return <>{children}</>
  const submit = ()=>{ if (verifyPin(pin)) setOk(true); else alert('PIN 不正確'); setPin('') }
  return ok? <>{children}</> : (
    <div className="container" style={{ display:'grid', placeItems:'center', minHeight:'100vh' }}>
      <div className="card" style={{ maxWidth:360 }}>
        <h2 className="h2">輸入 PIN 解鎖</h2>
        <input value={pin} onChange={e=>setPin(e.target.value)} placeholder="PIN" />
        <button className="btn" onClick={submit} style={{ marginTop:8 }}>解鎖</button>
      </div>
    </div>
  )
}
