import { useEffect, useRef, useState } from 'react'
export default function AddToTrayButton({onAdd,label='Add to tray',count,className='btn alt',ariaLabel}){
 const [added,setAdded]=useState(false)
 const timeout=useRef(null)
 useEffect(()=>()=>window.clearTimeout(timeout.current),[])
 const add=()=>{
  onAdd()
  setAdded(true)
  window.clearTimeout(timeout.current)
  timeout.current=window.setTimeout(()=>setAdded(false),900)
 }
 return <button type="button" className={`${className}${added?' is-added':''}`} onClick={add} aria-label={ariaLabel?`${ariaLabel}${added?' — added':''}`:undefined} aria-live="polite">
  {added?'Added ✓':label}{count?` (${count})`:''}
 </button>
}
