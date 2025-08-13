import { useEffect, useRef, useState } from 'react'
import { useAppStore, useTodoStore } from '../store'
import { WebAdBanner } from './WebAdBanner'

export function SOS(){
  const [seconds,setSeconds]=useState(120)
  const [running,setRunning]=useState(false)
  const addLog = useAppStore(s=>s.addLog)
  const timer = useRef<number|null>(null)

  useEffect(()=>{ if(!running) return; timer.current=window.setInterval(()=>setSeconds(s=>Math.max(0,s-1)),1000); return ()=>{ if(timer.current) clearInterval(timer.current) } },[running])
  useEffect(()=>{ if(seconds===0 && running){ setRunning(false); addLog({ ts: Date.now(), type:'practice', notes:'完成延遲練習' }); alert('做得好！你已完成延遲練習。去做一個替代行為：喝水、走動、冷水洗臉。') } },[seconds,running,addLog])

  return (<section className="card">
    <h2 className="h2">衝動延遲訓練</h2>
    <p>先撐過 <b>{Math.floor(seconds/60)}:{(seconds%60).toString().padStart(2,'0')}</b> 再決定下一步。</p>
    <div className="row" style={{margin:'8px 0'}}>
      <button className="btn" onClick={()=>setRunning(true)}>開始</button>
      <button className="btn secondary" onClick={()=>{setRunning(false);setSeconds(120)}}>重設</button>
    </div>
    <details><summary>替代行為建議</summary><ul><li>喝一杯水、站起來走 3 分鐘</li><li>冷水洗臉 / 沖澡 30 秒</li><li>做 10 下伏地挺身</li><li>打給朋友或寫下想法重構句</li></ul></details>
    <QuickTodo />
    <WebAdBanner />
  </section>)
}

function QuickTodo(){
  const add = useTodoStore(s=>s.addTodo)
  const [txt,setTxt]=useState('喝一杯水')
  const [min,setMin]=useState(15)
  const onAdd = async () => {
    const custom = (window as any)._customDueTs as number|undefined
    const dueTs = custom ?? (min>0? Date.now()+min*60*1000 : undefined)
    add({ text: txt, dueTs, remind: true })
    try{
      const reg = await navigator.serviceWorker.getRegistration()
      if('Notification' in window && reg && dueTs){
        const perm = await Notification.requestPermission()
        if(perm==='granted'){ setTimeout(()=> reg.showNotification('待辦提醒',{ body: txt, icon:'/icon-192.png' }), Math.max(0,dueTs-Date.now())) }
      }
    }catch{}
    alert('已把這股衝動轉成代辦：'+txt)
    setTxt('喝一杯水'); (window as any)._customDueTs=undefined; setMin(15)
  }
  return (<div className="card">
    <h3 className="h2">把這股衝動轉成代辦</h3><p className="caption">也可以從下面「選擇一項待辦去完成」直接開始。</p>
    <div className='row'>
      <input value={txt} onChange={e=>setTxt(e.target.value)} placeholder='輸入要做的事' />
      <select value={min} onChange={e=>setMin(parseInt(e.target.value))} className="btn secondary">
        <option value={0}>不提醒</option><option value={5}>5 分鐘後</option><option value={15}>15 分鐘後</option><option value={30}>30 分鐘後</option>
      </select>
      <input type='datetime-local' className='btn secondary' onChange={(e)=>{ const v=e.currentTarget.value; (window as any)._customDueTs = v? new Date(v).getTime() : undefined; if(v) setMin(0) }} />
      <button className="btn" onClick={onAdd}>加入代辦</button>
    </div>
    <div className='row' style={{marginTop:6}}>
      <button className="btn secondary" onClick={()=>setTxt('沖冷水澡 30 秒')}>沖冷水澡 30 秒</button>
      <button className="btn secondary" onClick={()=>setTxt('走路 3 分鐘')}>走路 3 分鐘</button>
      <button className="btn secondary" onClick={()=>setTxt('喝 300ml 水')}>喝 300ml 水</button>
    </div>
    <PickExisting />
  </div>)
}

function PickExisting(){
  const todos = useTodoStore(s=>s.todos.filter(t=>!t.done))
  const toggle = useTodoStore(s=>s.toggleTodo)
  const [id,setId] = useState('')
  const [preset,setPreset] = useState(15)
  const start = async ()=>{
    const t = todos.find(x=>x.id===id)
    if(!t) return alert('請先選一項待辦')
    const dueTs = preset>0? Date.now()+preset*60*1000 : undefined
    if(dueTs){ try{ const reg = await navigator.serviceWorker.getRegistration(); if('Notification' in window && reg){ const perm = await Notification.requestPermission(); if(perm==='granted'){ setTimeout(()=> reg.showNotification('待辦提醒',{ body: t.text, icon:'/icon-192.png' }), Math.max(0,dueTs-Date.now())) } } }catch{} }
    alert('加油！現在就去完成：「'+t.text+'」'); toggle(t.id)
  }
  return (<div className="card" style={{marginTop:8}}>
    <h4 className="h2">選擇一項待辦去完成</h4>
    <select value={id} onChange={e=>setId(e.target.value)} className="btn secondary">
      <option value="">請選擇</option>
      {todos.map(t=> <option key={t.id} value={t.id}>{t.text}</option>)}
    </select>
    <div className="row">
      <label className="caption">提醒：
        <select value={preset} onChange={e=>setPreset(parseInt(e.target.value))} className="btn secondary">
          <option value={0}>不提醒</option><option value={5}>5 分鐘後</option><option value={15}>15 分鐘後</option><option value={30}>30 分鐘後</option>
        </select>
      </label>
      <button className="btn" onClick={start}>開始這項任務</button>
    </div>
  </div>)
}
