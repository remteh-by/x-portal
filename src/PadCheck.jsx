import {useEffect,useState} from 'react'

import {captions} from './pad-captions.js'

function readPad(){
 const pad=Array.from(navigator.getGamepads?.()||[]).find(p=>p?.connected)
 if(!pad)return null
 return {name:pad.id,
  buttons:Array.from(pad.buttons,b=>Math.round(100*(b.value||Number(b.pressed)))),
  axes:Array.from(pad.axes,v=>Math.round(v*100))}
}

export default function PadCheck({lang,hint}){
 const [pad,setPad]=useState(readPad)
 useEffect(()=>{
  const timer=setInterval(()=>{if(!document.hidden)setPad(readPad())},60)
  return ()=>clearInterval(timer)
 },[])
 const [,buttons,axes,close]=captions[lang]||captions.en
 return <div data-pad-check>
  <p>{pad?.name||hint}</p>
  {pad&&<>{[[buttons,pad.buttons,'B'],[axes,pad.axes,'A']].map(([title,values,prefix])=>
   <section key={prefix}><h3>{title}</h3><div className="pad-readings">
    {values.map((value,i)=><span key={i} data-active={Math.abs(value)>0}>
      {prefix}{i} <b>{value}%</b>
    </span>)}
   </div></section>)}</>}
  <p>{close}</p>
 </div>
}
