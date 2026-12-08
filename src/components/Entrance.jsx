import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
export default function Entrance(){
 const [show,setShow]=useState(()=>!sessionStorage.getItem('entered')), ref=useRef(), busy=useRef(false)
 useEffect(()=>{if(show&&!ref.current.open)ref.current.showModal()},[show])
 if(!show)return null
 const done=()=>{sessionStorage.setItem('entered','1');ref.current.close();setShow(false);window.dispatchEvent(new Event('eatstreet:entered'))}
 const enter=()=>{if(busy.current)return;busy.current=true
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return done()
  const q=gsap.utils.selector(ref), a=innerWidth<640?80:105
  gsap.timeline({onComplete:done})
   .to(q('.sign'),{scale:1.25,opacity:0,duration:.5,ease:'power2.in'})
   .to(q('.left'),{rotateY:-a,duration:1,ease:'power3.inOut'},.4)
   .to(q('.right'),{rotateY:a,duration:1,ease:'power3.inOut'},.4)
   .to(ref.current,{opacity:0,duration:.3},1.2)}
 return <dialog ref={ref} className="entrance" onCancel={done} aria-label="Eat Street entrance">
  <div className="door left"/><div className="door right"/>
  <div className="sign"><h1>EAT<br/>STREET</h1><p>by Heritage</p><p>Step inside. Find your flavour.</p>
   <button className="btn" onClick={enter}>Step inside</button><button className="underline p-3" onClick={done}>Skip intro</button></div>
 </dialog>
}
