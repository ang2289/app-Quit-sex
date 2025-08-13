import { useMemo, useState } from 'react'
import { useWishStore } from '../store'
export function WishWall(){ const { wishes, addWish, voteWish } = useWishStore()
  const [text,setText]=useState(''); const [category,setCategory]=useState<'feature'|'bug'|'idea'>('feature'); const [author,setAuthor]=useState('')
  const submit=()=>{ const t=text.trim(); if(t.length<8) return alert('至少 8 個字'); if(t.length>200) return alert('最多 200 字'); if(/(https?:\/\/|www\.|@)/i.test(t)) return alert('不接受連結/帳號'); addWish({ text:t, category, author: author.trim().slice(0,16)||undefined }); setText(''); setAuthor('') }
  const sorted=useMemo(()=>[...wishes].sort((a,b)=> b.votes-a.votes || b.createdAt-a.createdAt),[wishes])
  return (<section className="card"><h2 className="h2">許願牆｜你希望新增什麼功能？</h2><div className="card" style={{marginTop:8}}>
    <div className="row" style={{margin:'6px 0'}}><select value={category} onChange={e=>setCategory(e.target.value as any)} className="btn secondary" style={{minWidth:140}}><option value="feature">新功能</option><option value="bug">問題/修正</option><option value="idea">點子/體驗</option></select><input value={author} onChange={e=>setAuthor(e.target.value)} placeholder="你的匿名名（選填）" /></div>
    <textarea rows={3} value={text} onChange={e=>setText(e.target.value)} placeholder="例如：希望有 5 分鐘正念音檔；或：高風險時段自動鎖 App。" />
    <div className="row" style={{marginTop:8}}><button className="btn" onClick={submit}>送出願望</button></div></div>
    <div style={{display:'grid',gap:12,marginTop:12}}>{sorted.map(w=>(<article key={w.id} className="card"><header style={{display:'flex',justifyContent:'space-between'}} className="caption"><span><b>{w.category==='feature'?'新功能':w.category==='bug'?'問題':'點子'}</b>{w.author?` · 由 ${w.author}`:''}</span><time>{new Date(w.createdAt).toLocaleString()}</time></header><p style={{margin:'8px 0'}}>{w.text}</p><button className="btn" onClick={()=>voteWish(w.id)}>👍 支持（{w.votes}）</button></article>))}
    {sorted.length===0 && <p className="caption">還沒有願望，成為第一個提出建議的人吧！</p>}</div></section>) }
