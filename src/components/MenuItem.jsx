import { useState } from 'react'
import { formatINR, trayItemById } from '../data'
import { useTray } from '../context/TrayContext'
import AddToTrayButton from './AddToTrayButton'
export default function MenuItem({item}){
 const {change,items}=useTray()
 const [addOnId,setAddOnId]=useState('')
 const addOnItems=(item.addOnIds||[]).map(id=>trayItemById[id])
 const selected=addOnItems.find(option=>option.addOnId===addOnId)||item
 return <li className="menu-item">
  <div className="menu-item-main">
   <div className="menu-item-heading"><span className="menu-diet"><i className={'diet-mark '+(item.veg?'veg':'non')} aria-hidden="true"/><span>{item.veg?'Veg':'Non-veg'}</span></span><h4>{item.name}</h4></div>
   {item.note&&<small className="menu-note">{item.note}</small>}
  </div>
  {addOnItems.length>0&&<label className="menu-addon">Flavour add-on
   <select value={addOnId} onChange={event=>setAddOnId(event.target.value)}>
    <option value="">None</option>
    {addOnItems.map(option=><option key={option.id} value={option.addOnId}>{option.addOnName} (+{formatINR(option.price-item.price)})</option>)}
   </select>
  </label>}
  <div className="menu-item-actions"><b>{formatINR(selected.price)}</b>
   <AddToTrayButton onAdd={()=>change(selected.id,1)} label="Add" count={items[selected.id]} ariaLabel={`Add ${selected.name} to the food tray`}/>
  </div>
 </li>
}
