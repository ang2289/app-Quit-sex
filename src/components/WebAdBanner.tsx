import { useEffect } from 'react'
export function WebAdBanner(){
  useEffect(()=>{ /* if (window.adsbygoogle) (window.adsbygoogle = window.adsbygoogle || []).push({}) */ },[])
  return (<div className="ad-placeholder" style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
    {/* <ins className="adsbygoogle" style={{display:'block',width:'100%',maxWidth:640,minHeight:90}} data-ad-client="ca-pub-XXXX" data-ad-slot="1234567890"></ins> */}
    <span className="caption">（廣告版位：頁內橫幅，無彈窗/插頁）</span>
  </div>)
}
