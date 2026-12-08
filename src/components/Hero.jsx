import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { business } from '../data'
import Photo from './Photo'

const food=[
 ['samosa','Crisp samosas with chutney','samosa','🥟'],
 ['momos','Steamed momos with red chutney','momos','🥟'],
 ['pav-bhaji','Pav bhaji served with buttered rolls','pav-bhaji','🍛'],
 ['kathi-roll','A freshly wrapped kathi roll','kathi-roll','🌯'],
 ['paratha','Golden parathas with accompaniments','paratha','🫓'],
 ['coffee','Iced coffee topped with foam','coffee','☕'],
]
const words='Samosas ✦ Momos ✦ Pav Bhaji ✦ Kathi Rolls ✦ Shawarma ✦ Cold Coffee ✦ Family Tables ✦ '

export default function Hero(){
 const [doorOpened,setDoorOpened]=useState(()=>sessionStorage.getItem('entered')==='1')
 useEffect(()=>{
  if(doorOpened)return
  const onEntered=()=>setDoorOpened(true)
  window.addEventListener('eatstreet:entered',onEntered)
  if(sessionStorage.getItem('entered')==='1')onEntered()
  return()=>window.removeEventListener('eatstreet:entered',onEntered)
 },[doorOpened])
 return <>
  <section className={`hero wrap${doorOpened?' hero-ready':''}`}>
   <div className="hero-copy">
    <p className="hero-kicker">EAT STREET BY HERITAGE · NAGPUR</p>
    <h1 className="display">
     <span className="hero-line">Good <em>food.</em></span>
     <span className="hero-line">Great <em>moods.</em></span>
     <span className="hero-line">One <em>street.</em></span>
    </h1>
    <p className="hero-description">{business.tagline}</p>
    <div className="hero-actions">
     <Link className="btn hero-primary" to="/?s=stalls">Explore stalls</Link>
     <Link className="btn alt hero-secondary" to="/menu">View menu</Link>
    </div>
    <Link className="hero-scroll" to="/?s=stalls"><span>Scroll to discover</span><i aria-hidden="true"/></Link>
   </div>
   <div className="collage" role="group" aria-label="A collage of representative street-food photography">
    {food.map(([name,alt,image,icon],index)=><div key={name} className={`collage-item collage-item-${index}`} style={{'--shot-delay':`${index*85}ms`}}>
     <Photo name={image} icon={icon} alt={`${alt}; representative food photography`} loading={index<2?'eager':'lazy'} className="hero-shot-photo"/>
    </div>)}
   </div>
  </section>
  <div className="marquee" aria-hidden="true"><div><span>{words}</span><span>{words}</span></div></div>
 </>
}
