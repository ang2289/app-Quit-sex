import { useRef, useState } from 'react'
import { useDiaryStore } from '../store'

declare global { interface Window { webkitSpeechRecognition?: any } }

export function Diary(){
  const { diary, addEntry, updateEntry, deleteEntry } = useDiaryStore()
  const [text,setText]=useState('')
  const [mood,setMood]=useState('平靜')

  // 單純 MVP：只有開始語音，一次說完自動結束
  const [listening,setListening]=useState(false)
  const [micMsg,setMicMsg]=useState<string>('')    // 權限/支援提示
  const recogRef=useRef<any>(null)

  const startVoice = async () => {
    setMicMsg('')
    // 先要麥克風權限（使用者手勢觸發）
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch {
      setMicMsg('無法使用麥克風，請在瀏覽器權限中允許此網站使用麥克風。')
      return
    }

    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SR) {
      setMicMsg('此瀏覽器未提供語音辨識（建議 Android Chrome）。')
      return
    }

    // 若有舊實例先停掉
    try { recogRef.current?.stop?.() } catch {}

    // 建立「單輪」辨識器：有聲音→辨識，無聲音→自動關閉
    const recog = new SR()
    recog.lang = 'zh-TW'
    recog.continuous = false         // 單輪
    recog.interimResults = false     // 直接給最終文字
    recog.maxAlternatives = 1 as any

    recog.onstart = () => setListening(true)

    recog.onresult = (e:any) => {
      // 單輪只會回一段最終結果
      const r = e.results?.[0]?.[0]
      const txt = (r?.transcript || '').trim()
      if (txt) setText(t => (t ? t + ' ' : '') + txt)
    }

    recog.onerror = () => {
      setListening(false)
      setMicMsg('麥克風或權限異常，請確認已允許麥克風存取。')
    }

    recog.onend = () => {
      // 無聲音約 3–6 秒後會走到這裡（由瀏覽器決定）
      setListening(false)
    }

    recogRef.current = recog
    try { recog.start() } catch {
      setMicMsg('啟動語音失敗，請確認已允許麥克風。')
      setListening(false)
    }
  }

  const save = () => {
    const t = text.trim()
    if (t.length < 5) return alert('至少寫 5 個字吧～')
    addEntry({ ts: Date.now(), mood, text: t })
    setText('')
  }

  return (
    <section className="card">
      <h2 className="h2">日記</h2>

      <div className="card">
        <div className="row" style={{marginBottom:8}}>
          <select value={mood} onChange={e=>setMood(e.target.value)} className="btn secondary" style={{padding:'8px'}}>
            <option>平靜</option><option>焦慮</option><option>疲累</option><option>有希望</option><option>開心</option>
          </select>

          <button className="btn icon-btn" type="button" onClick={startVoice} disabled={listening}>
            {listening ? <>🎤 正在聆聽…（說完停 3–6 秒自動關閉）</> : <>🎤 開始語音</>}
          </button>
        </div>

        {micMsg && <p className="caption" style={{color:'#b91c1c', margin:'6px 0'}}>{micMsg}</p>}

        <textarea rows={4}
          placeholder="用語音或文字寫下今天的想法、誘因、替代行為或下一步..."
          value={text} onChange={e=>setText(e.target.value)} />

        <button className="btn" type="button" onClick={save} style={{marginTop:8}}>寫入日記</button>
        <p className="caption">日記僅儲存在本機（除非你未來開啟雲端備份）。</p>
      </div>

      <div style={{display:'grid',gap:12,marginTop:12}}>
        {diary.map(d=>(
          <article key={d.id} className="card">
            <header style={{display:'flex',justifyContent:'space-between'}} className="caption">
              <span>心情：{d.mood||'—'}</span>
              <time>{new Date(d.ts).toLocaleString()}</time>
            </header>
            <Editable text={d.text} onChange={(val)=>updateEntry(d.id,{text:val})} />
            <div className="row" style={{marginTop:8}}>
              <button className="btn secondary" type="button" onClick={()=>deleteEntry(d.id)}>刪除</button>
            </div>
          </article>
        ))}
        {diary.length===0 && <p className="caption">還沒有日記，點「🎤 開始語音」就能快速記一筆。</p>}
      </div>
    </section>
  )
}

function Editable({ text, onChange }:{ text:string, onChange:(t:string)=>void }){
  const [edit,setEdit]=useState(false)
  const [val,setVal]=useState(text)
  const save=()=>{ if(val.trim().length<1) return; onChange(val.trim()); setEdit(false) }
  return edit? (
    <div>
      <textarea rows={4} value={val} onChange={e=>setVal(e.target.value)} />
      <div className="row" style={{marginTop:8}}>
        <button className='btn' type="button" onClick={save}>儲存</button>
        <button className='btn secondary' type="button" onClick={()=>{setVal(text);setEdit(false)}}>取消</button>
      </div>
    </div>
  ) : (
    <div onDoubleClick={()=>setEdit(true)} style={{whiteSpace:'pre-wrap',cursor:'text'}}>{text}</div>
  )
}
