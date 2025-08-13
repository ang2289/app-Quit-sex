import { useMemo, useState } from 'react'
import { useTodoStore } from '../store'

export function Todos(){
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodoStore()
  const [text,setText]=useState(''); const [minutes,setMinutes]=useState(30); const [remind,setRemind]=useState(true); const [customDue,setCustomDue]=useState<string>('')
  const add=async()=>{ const t=text.trim(); if(!t) return; const dueTs = customDue? new Date(customDue).getTime() : (minutes>0? Date.now()+minutes*60*1000 : undefined); addTodo({ text:t, dueTs, remind }); setText(''); setCustomDue(''); if(remind && dueTs) await scheduleLocalNotification('待辦提醒',t,dueTs) }
  const pending=useMemo(()=> todos.filter(t=>!t.done).sort((a,b)=>(a.dueTs||0)-(b.dueTs||0)),[todos]); const done=useMemo(()=> todos.filter(t=>t.done),[todos])
  return (<section className="card"><h2 className="h2">代辦事項</h2>
    <div className="card"><input placeholder="寫下你想做的事（例：洗澡、走路 10 分鐘、倒垃圾）" value={text} onChange={e=>setText(e.target.value)} />
      <div className="row" style={{marginTop:6}}><label className="caption">提醒我（預設）：<select value={minutes} onChange={e=>{setMinutes(parseInt(e.target.value)); setCustomDue('')}} className="btn" style={{marginLeft:6}}><option value={0}>不提醒</option><option value={5}>5 分鐘後</option><option value={15}>15 分鐘後</option><option value={30}>30 分鐘後</option><option value={60}>1 小時後</option></select></label>
      <label className="caption">或自訂時間：<input type='datetime-local' value={customDue} onChange={e=>{setCustomDue(e.target.value); setMinutes(0)}} className="btn secondary"/></label>
      <label className="caption" style={{display:'flex',alignItems:'center',gap:6}}><input type="checkbox" checked={remind} onChange={e=>setRemind(e.target.checked)} />允許通知</label><button className="btn" onClick={add}>加入</button></div>
      <div className="row" style={{marginTop:6}}><Quick t="沖冷水澡 30 秒" onPick={setText}/><Quick t="走路 3 分鐘" onPick={setText}/><Quick t="喝 300ml 水" onPick={setText}/><Quick t="收拾書桌 2 分鐘" onPick={setText}/></div></div>
    <div className="row" style={{marginTop:8}}><button className="btn" onClick={()=>exportTodoCSV(todos)}>匯出 CSV</button></div>
    <h3 className="h2" style={{marginTop:12}}>未完成</h3>
    {pending.length===0 && <p className="caption">暫無待辦，挑一個小任務開始吧。</p>}
    <ul style={{listStyle:'none',padding:0,display:'grid',gap:8}}>{pending.map(t=>(<li key={t.id} className="card"><div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><div><label style={{display:'flex',gap:8,alignItems:'center'}}><input type="checkbox" checked={t.done} onChange={()=>toggleTodo(t.id)} /><span>{t.text}</span></label><div className="caption">{t.dueTs? '到期：'+new Date(t.dueTs).toLocaleString() : '無期限'}</div></div><div className="row"><button className="btn secondary" onClick={()=>deleteTodo(t.id)}>刪除</button></div></div></li>))}</ul>
    {done.length>0 && (<><h3 className="h2" style={{marginTop:12}}>已完成</h3><ul style={{listStyle:'none',padding:0,display:'grid',gap:8}}>{done.map(t=>(<li key={t.id} className="card caption" style={{textDecoration:'line-through'}}>{t.text}</li>))}</ul></>)}
  </section>)
}
function Quick({t,onPick}:{t:string,onPick:(v:string)=>void}){ return <button className="btn secondary" onClick={()=>onPick(t)}>{t}</button> }
async function scheduleLocalNotification(title:string, body:string, whenTs:number){ if(!('Notification' in window)) return; const perm=await Notification.requestPermission(); if(perm!=='granted') return; const delay=Math.max(0, whenTs-Date.now()); const reg=await navigator.serviceWorker.getRegistration(); if(reg && reg.showNotification){ setTimeout(()=>{ reg.showNotification(title,{body,icon:'/icon-192.png'}) }, delay) } else { setTimeout(()=> new Notification(title,{body,icon:'/icon-192.png'}), delay) } }
function exportTodoCSV(todos:any[]){ const header=['文字','完成','建立時間','到期時間']; const rows=todos.map(t=>[t.text,t.done?'是':'否',new Date(t.createdAt).toLocaleString(),t.dueTs?new Date(t.dueTs).toLocaleString():'']); const csv=[header,...rows].map(r=>r.map(x=>'"'+String(x).replace('"','""')+'"').join(',')).join('\n'); const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='todos.csv'; a.click(); URL.revokeObjectURL(url) }
