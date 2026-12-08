import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
export default function useReveal(){
 const ref=useRef()
 useLayoutEffect(()=>{const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   gsap.utils.toArray('[data-reveal]',ref.current).forEach(el=>gsap.from(el,{y:50,opacity:0,duration:.7,delay:Number(el.dataset.revealDelay)||0,clearProps:'all',scrollTrigger:{trigger:el,start:'top 92%'}}))
   gsap.utils.toArray('[data-parallax]',ref.current).forEach(el=>gsap.to(el,{yPercent:+el.dataset.parallax,ease:'none',scrollTrigger:{trigger:el,start:'top 70%',end:'bottom top',scrub:true}}))
  })
  return()=>mm.revert()},[])
 return ref
}
