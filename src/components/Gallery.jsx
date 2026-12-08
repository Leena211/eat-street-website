import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { business, gallery } from '../data'
import Photo from './Photo'

const captionFor=alt=>alt.replace(/^Representative food photograph:\s*/,'')

export default function Gallery(){
 const [activeIndex,setActiveIndex]=useState(null)
 const dialogRef=useRef(null)
 useEffect(()=>{
  const dialog=dialogRef.current
  if(activeIndex!==null&&!dialog.open)dialog.showModal()
  else if(activeIndex===null&&dialog.open)dialog.close()
 },[activeIndex])
 useEffect(()=>{
  if(activeIndex===null)return
  const move=step=>setActiveIndex(index=>(index+step+gallery.length)%gallery.length)
  const onKeyDown=event=>{
   if(event.key==='ArrowLeft'){event.preventDefault();move(-1)}
   if(event.key==='ArrowRight'){event.preventDefault();move(1)}
  }
  window.addEventListener('keydown',onKeyDown)
  return()=>window.removeEventListener('keydown',onKeyDown)
 },[activeIndex])
 const close=()=>setActiveIndex(null)
 const activeImage=activeIndex===null?null:gallery[activeIndex]
 return <section id="experience" className="wrap sec experience-section">
  <div className="experience-heading" data-reveal>
   <p className="section-eyebrow">More Than Just Food</p>
   <h2>Beyond the Plate</h2>
   <p>Come for the cravings. Stay for the experience.</p>
  </div>
  <div className="gallery-grid" aria-label="Representative food photography gallery">
   {gallery.map(([name,alt],index)=>{
    const caption=captionFor(alt)
    const isFood=alt.startsWith('Representative food photograph:')
    return <figure key={name} className={`gallery-tile gallery-tile-${index}`} data-reveal data-reveal-delay={index*.08}>
     <button type="button" className="gallery-trigger" onClick={()=>setActiveIndex(index)} aria-label={`Open image: ${caption}`}>
      <Photo name={name} alt={alt} loading={index<2?'eager':'lazy'} className="gallery-photo"/>
      <span className="gallery-caption"><span>{isFood?'Representative food imagery':'Dining atmosphere'}</span><strong>{caption}</strong></span>
     </button>
    </figure>
   })}
  </div>
  <div className="about-court" data-reveal>
   <h3>About the court</h3>
   <p>{business.description}</p>
   <p>Explore a selection of six featured menus; they may not represent every stall in the food court.</p>
  </div>
  <dialog ref={dialogRef} className="gallery-lightbox" aria-labelledby="gallery-lightbox-caption" onClose={close} onCancel={event=>{event.preventDefault();close()}} onClick={event=>{if(event.target===event.currentTarget)close()}}>
   {activeImage&&<div className="lightbox-panel">
    <div className="lightbox-toolbar">
     <p>{activeIndex+1} / {gallery.length}</p>
     <button type="button" className="lightbox-close" onClick={close} aria-label="Close image preview"><X size={22}/></button>
    </div>
    <div className="lightbox-image-wrap">
     <button type="button" className="lightbox-nav lightbox-prev" onClick={()=>setActiveIndex(index=>(index-1+gallery.length)%gallery.length)} aria-label="Previous image"><ChevronLeft size={24}/></button>
     <Photo name={activeImage[0]} alt={activeImage[1]} loading="eager" className="lightbox-photo"/>
     <button type="button" className="lightbox-nav lightbox-next" onClick={()=>setActiveIndex(index=>(index+1)%gallery.length)} aria-label="Next image"><ChevronRight size={24}/></button>
    </div>
    <p id="gallery-lightbox-caption" className="lightbox-caption" aria-live="polite">{captionFor(activeImage[1])}</p>
   </div>}
  </dialog>
 </section>
}
