import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ShoppingBag } from 'lucide-react'
import { useTray } from '../context/TrayContext'

const links=[['Home','/'],['Explore Stalls','/?s=stalls'],['Menu','/menu'],['Street Combos','/?s=offers'],['Experience','/?s=experience'],['Reviews','/?s=reviews'],['Visit Us','/?s=visit'],['Reserve / Enquire','/?s=reserve']]
const sectionIds=['stalls','offers','experience','reviews','reserve','visit']

export default function Nav(){
 const [open,setOpen]=useState(false)
 const [currentSection,setCurrentSection]=useState('')
 const tray=useTray()
 const location=useLocation()
 const headerRef=useRef(null)
 useEffect(()=>{
  const header=headerRef.current
  if(!header)return
  const updateHeight=()=>document.documentElement.style.setProperty('--sticky-header-height',`${Math.ceil(header.getBoundingClientRect().height)}px`)
  updateHeight()
  const observer=new ResizeObserver(updateHeight)
  observer.observe(header)
  return()=>{
   observer.disconnect()
   document.documentElement.style.removeProperty('--sticky-header-height')
  }
 },[])
 useEffect(()=>{
  if(location.pathname.startsWith('/menu')){
   setCurrentSection('')
   return
  }
  let frame=0
  const update=()=>{
   frame=0
   const offset=(headerRef.current?.getBoundingClientRect().height||0)+24
   let next=''
   for(const id of sectionIds){
    const section=document.getElementById(id)
    if(section&&section.getBoundingClientRect().top<=offset)next=id
   }
   if(window.scrollY<offset)next=''
   setCurrentSection(current=>current===next?current:next)
  }
  const scheduleUpdate=()=>{
   if(!frame)frame=requestAnimationFrame(update)
  }
  window.addEventListener('scroll',scheduleUpdate,{passive:true})
  window.addEventListener('resize',scheduleUpdate)
  update()
  return()=>{
   window.removeEventListener('scroll',scheduleUpdate)
   window.removeEventListener('resize',scheduleUpdate)
   if(frame)cancelAnimationFrame(frame)
  }
 },[location.pathname])
 return <header ref={headerRef} className="nav">
  <Link to="/" className="logo">EAT STREET <small>by Heritage</small></Link>
  <nav className={open?'links open':'links'}>{links.map(([name,to])=>{
   const section=to==='/menu'?'menu':to==='/'?'':new URLSearchParams(to.split('?')[1]).get('s')||''
   const active=section==='menu'?location.pathname.startsWith('/menu'):location.pathname==='/'&&currentSection===section
   return <Link key={name} to={to} className={active?'active':''} aria-current={active?(section==='menu'?'page':'location'):undefined} onClick={()=>setOpen(false)}>{name}</Link>
  })}</nav>
  <button className="btn !px-3" onClick={()=>tray.setOpen(true)} aria-label={`Food Tray, ${tray.count} items`}><ShoppingBag size={18}/> {tray.count}</button>
  <button className="burger" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
 </header>
}
