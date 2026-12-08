import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { business, reviews } from '../data'

const cardsForWidth=()=>window.innerWidth>=1024?3:window.innerWidth>=640?2:1
const initialsFor=name=>name.split(/\s+/).map(part=>part[0]).slice(0,2).join('').toUpperCase()

export default function Reviews(){
 const [page,setPage]=useState(0)
 const [visibleCount,setVisibleCount]=useState(cardsForWidth)
 useEffect(()=>{
  const resize=()=>setVisibleCount(cardsForWidth())
  window.addEventListener('resize',resize)
  return()=>window.removeEventListener('resize',resize)
 },[])
 const pageCount=Math.ceil(reviews.length/visibleCount)
 useEffect(()=>setPage(0),[visibleCount])
 const move=step=>setPage(current=>(current+step+pageCount)%pageCount)
 const visibleReviews=Array.from({length:visibleCount},(_,offset)=>reviews[(page*visibleCount+offset)%reviews.length])
 return <section id="reviews" className="reviews-section">
  <div className="wrap sec">
   <div className="reviews-heading">
    <div><p className="section-eyebrow">Visitor perspectives</p><h2>Table Talk</h2><p className="reviews-subtitle">A mix of appreciated moments and constructive feedback, paraphrased from Google Reviews.</p></div>
    <div className="rating-summary" aria-label="Overall Google rating: 3.7 out of 5 from 1,233 reviews">
     <strong>3.7<span>/5</span></strong><span>Overall Google rating</span><b>1,233 reviews</b>
    </div>
   </div>
   <div className="review-grid" key={`${visibleCount}-${page}`} role="region" aria-roledescription="carousel" aria-live="polite" aria-label="Review summaries">
    {visibleReviews.map(review=><article key={review.reviewer} className="review-card">
     <div className="reviewer-heading"><span className="review-avatar" aria-hidden="true">{initialsFor(review.reviewer)}</span><h3>{review.reviewer}</h3></div>
     <p className="review-summary">{review.summary}</p>
    </article>)}
   </div>
   <div className="review-carousel-controls">
    <div className="review-arrows">
     <button type="button" className="review-arrow" onClick={()=>move(-1)} aria-label="Previous review summaries"><ChevronLeft size={20}/></button>
     <button type="button" className="review-arrow" onClick={()=>move(1)} aria-label="Next review summaries"><ChevronRight size={20}/></button>
    </div>
    <div className="review-pagination" role="group" aria-label="Review pages">
     {Array.from({length:pageCount},(_,index)=><button type="button" key={index} className={`review-page-dot${page===index?' active':''}`} aria-label={`Show review page ${index+1}`} aria-pressed={page===index} onClick={()=>setPage(index)}/>)}
    </div>
    <span className="review-page-count">{page+1} / {pageCount}</span>
   </div>
   <div className="review-footer">
    <p className="review-source">Summaries of Google Reviews. Source: Google Reviews, supplied by the project creator.</p>
    <a className="btn review-maps-link" target="_blank" rel="noreferrer" href={business.mapsUrl}>View on Google Maps <ChevronRight size={16}/></a>
   </div>
  </div>
 </section>
}
