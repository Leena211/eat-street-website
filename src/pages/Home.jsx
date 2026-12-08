import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import useReveal from '../hooks/useReveal'
import Hero from '../components/Hero'
import FoodStreet from '../components/FoodStreet'
import Craving from '../components/Craving'
import Offers from '../components/Offers'
import Gallery from '../components/Gallery'
import Reviews from '../components/Reviews'
import Reserve from '../components/Reserve'
export default function Home(){const ref=useReveal(), loc=useLocation()
 useEffect(()=>{
  const id=new URLSearchParams(loc.search).get('s')
  if(!id){window.scrollTo({top:0,behavior:'auto'});return}
  const frame=requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start'}))
  return()=>cancelAnimationFrame(frame)
 },[loc.key,loc.search])
 return <div ref={ref}><Hero/><FoodStreet/><Craving/><Offers/><Gallery/><Reviews/><Reserve/></div>}
