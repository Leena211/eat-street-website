import { useEffect, useRef } from 'react'
import { formatINR, trayCatalog } from '../data'
import { useTray } from '../context/TrayContext'
export default function TrayDrawer(){const t=useTray(), ref=useRef()
 useEffect(()=>{const d=ref.current;if(t.open&&!d.open)d.showModal();if(!t.open&&d.open)d.close()},[t.open])
 const list=trayCatalog.filter(d=>t.items[d.id])
 return <dialog ref={ref} className="drawer" onClose={()=>t.setOpen(false)} aria-label="My Food Tray">
  <div className="flex justify-between items-center"><h2>My Food Tray</h2><button className="p-3" onClick={()=>t.setOpen(false)}>Close</button></div>
  <p>For meal planning only. No order is placed.</p>{t.storageError&&<p role="status">{t.storageError}</p>}
  {!list.length&&<p className="my-8">Your tray is empty. Add a dish from the menu.</p>}
  {list.map(d=><div key={d.id} className="row"><span className="flex-1">{d.name}<br/>{formatINR(d.price*t.items[d.id])}</span>
   <button aria-label={'Remove one '+d.name} onClick={()=>t.change(d.id,-1)}>−</button><b>{t.items[d.id]}</b>
   <button aria-label={'Add one '+d.name} onClick={()=>t.change(d.id,1)}>+</button>
   <button aria-label={'Delete '+d.name} onClick={()=>t.change(d.id,-t.items[d.id])}>✕</button></div>)}
  <h3 className="my-4">Estimated total: {formatINR(list.reduce((a,d)=>a+d.price*t.items[d.id],0))}</h3>
  <button className="btn" onClick={t.clear}>Clear tray</button></dialog>}
