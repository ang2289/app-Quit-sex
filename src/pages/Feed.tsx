import { useState } from 'react'
interface Post { id:string; alias:string; text:string; ts:number; cheers:number }
const demo:Post[]=[{id:'1',alias:'雲鶴-3f2',text:'今天撐過 2 分鐘，去沖了冷水澡。',ts:Date.now()-3600_000,cheers:3},{id:'2',alias:'青石-a1b',text:'半夜刷短片快失守，改做 10 下伏地挺身。',ts:Date.now()-7200_000,cheers:5}]
export function Feed(){ const [posts,setPosts]=useState<Post[]>(demo); const [text,setText]=useState('')
  const publish=()=>{ const t=text.trim(); if(t.length<10) return alert('請至少寫 10 個字'); if(/(https?:\/\/|www\.|@)/i.test(t)) return alert('禁止放連結/帳號'); setPosts([{id:crypto.randomUUID(),alias:'松風-'+Math.random().toString(16).slice(2,5),text:t,ts:Date.now(),cheers:0},...posts]); setText('') }
  return (<section className="card"><h2 className="h2">匿名鼓勵牆</h2><p className="caption">僅文字心得，無圖片/連結。</p>
    <div className="row" style={{margin:'8px 0'}}><textarea rows={3} value={text} onChange={e=>setText(e.target.value)} placeholder="完成微目標後寫一句心得（20–200字）" /><button className="btn" onClick={publish}>發佈</button></div>
    <div style={{display:'grid',gap:12}}>{posts.map(p=>(<article key={p.id} className="card"><header style={{display:'flex',justifyContent:'space-between'}} className="caption"><span>{p.alias}</span><time>{new Date(p.ts).toLocaleString()}</time></header><p style={{margin:'8px 0'}}>{p.text}</p><button className="btn" onClick={()=>setPosts(ps=>ps.map(x=>x.id===p.id?{...x,cheers:x.cheers+1}:x))}>👍 加油（{p.cheers}）</button></article>))}</div>
  </section>) }
