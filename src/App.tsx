import { useState } from 'react'
import { WebAdBanner } from './components/WebAdBanner'
import { SOS } from './components/SOS'
import { Feed } from './pages/Feed'
import { Stats } from './pages/Stats'
import { Privacy } from './pages/Privacy'
import { WishWall } from './pages/WishWall'
import { Settings } from './pages/Settings'
import { Diary } from './pages/Diary'
import { Todos } from './pages/Todos'
import { LockGate } from './components/LockGate'
import { InstallPrompt } from './components/InstallPrompt'

export function App(){
  const [tab,setTab]=useState<'home'|'sos'|'feed'|'stats'|'wish'|'diary'|'todos'|'privacy'|'settings'>('home')
  const labels:Record<string,string>={home:'首頁',sos:'SOS 延遲',feed:'心得牆',stats:'統計',wish:'許願牆',diary:'日記',todos:'代辦',privacy:'隱私',settings:'設定'}
  return (<LockGate><div className="container">
    <h1 className="h1">戒習助手 UrgeCare</h1>
    <nav className="nav">{['home','sos','feed','stats','wish','diary','todos','privacy','settings'].map(k=>(<button key={k} className="btn" onClick={()=>setTab(k as any)}>{labels[k]}</button>))}</nav>
    {tab==='home' && (<section className="card"><h2 className="h2">今日目標</h2><p>延遲 2 分鐘並完成一項替代行為。</p><WebAdBanner/></section>)}
    {tab==='sos' && <SOS/>}
    {tab==='feed' && <Feed/>}
    {tab==='stats' && <Stats/>}
    {tab==='wish' && <WishWall/>}
    {tab==='diary' && <Diary/>}
    {tab==='todos' && <Todos/>}
    {tab==='privacy' && <Privacy/>}
    {tab==='settings' && <Settings/>}
    <footer style={{marginTop:20}} className="caption">© {new Date().getFullYear()} UrgeCare • 僅供自助，非醫療建議</footer>
    <InstallPrompt/>
  </div></LockGate>)
}
