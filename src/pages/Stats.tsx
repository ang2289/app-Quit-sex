import { useAppStore } from '../store'
export function Stats(){ const logs=useAppStore(s=>s.logs); const streak=useAppStore(s=>s.streak)
  const urges=logs.filter(l=>l.type==='urge').length, relapses=logs.filter(l=>l.type==='relapse').length, practices=logs.filter(l=>l.type==='practice').length
  return (<section className="card"><h2 className="h2">統計</h2><ul><li>清醒天數：<b>{streak}</b></li><li>衝動事件：{urges}</li><li>復發事件：{relapses}</li><li>完成練習：{practices}</li></ul><p className="caption">（日後可改為圖表與熱力圖）</p></section>)
}
