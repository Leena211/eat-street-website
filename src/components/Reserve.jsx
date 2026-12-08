import { useState } from 'react'
import Photo from './Photo'

const localDate=()=>{
 const date=new Date()
 date.setMinutes(date.getMinutes()-date.getTimezoneOffset())
 return date.toISOString().slice(0,10)
}

export default function Reserve(){
 const [error,setError]=useState('')
 const [message,setMessage]=useState('')
 const today=localDate()
 const submit=event=>{
  event.preventDefault()
  const form=event.currentTarget
  const date=form.elements.namedItem('date')
  date.setCustomValidity(date.value&&date.value<today?'Choose today or a future date.':'')
  if(!form.checkValidity()){
   form.reportValidity()
   setError('Please correct the highlighted fields before continuing.')
   setMessage('')
   return
  }
  form.reset()
  setError('')
  setMessage('Details validated for this demonstration only. No enquiry was submitted or reservation confirmed.')
 }
 const clearMessages=()=>{setError('');setMessage('')}
 return <section id="reserve" className="wrap sec reservation-section">
  <div className="reservation-heading">
   <p className="section-eyebrow">Make it a gathering</p>
   <h2>Good food. Better together.</h2>
   <p>Planning a visit? Bring your favourite people and explore a world of flavours together.</p>
  </div>
  <div className="reserve-layout">
   <figure className="reserve-visual" data-reveal>
    <Photo name="ambience" alt="Guests dining beside food counters inside EAT STREET by Heritage" loading="eager"/>
    <figcaption>Dining ambience at EAT STREET by Heritage.</figcaption>
   </figure>
   <div className="reserve-form-panel">
    <div className="reserve-form-heading"><h3>Enquiry details</h3><p>This form does not submit or confirm an actual reservation.</p></div>
    <form noValidate onSubmit={submit} onChange={clearMessages} className={`reserve-form${error?' has-errors':''}`} aria-describedby={error?'reserve-error':undefined}>
     <label>Name<input name="name" required minLength="2" pattern=".*\S.*" autoComplete="name"/></label>
     <label>Mobile number<input name="mobile" required type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a 10-digit Indian mobile number starting with 6, 7, 8 or 9" autoComplete="tel"/></label>
     <label>Preferred date<input name="date" required type="date" min={today} onChange={event=>event.target.setCustomValidity('')}/></label>
     <label>Preferred time<input name="time" required type="time"/></label>
     <label>Number of guests<input name="guests" required type="number" min="1" max="30" step="1"/></label>
     <label className="reserve-message-field">Message <span>(optional)</span><textarea name="message" rows="3" maxLength="500"/></label>
     <button className="btn reserve-submit" type="submit">Check enquiry</button>
    </form>
    {error&&<p id="reserve-error" role="alert" className="reserve-feedback reserve-error">{error}</p>}
    {message&&<p role="status" className="reserve-feedback">{message}</p>}
   </div>
  </div>
 </section>
}
