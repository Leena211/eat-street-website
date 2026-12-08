import { useState } from 'react'
import { formatINR } from '../data'
import { useTray } from '../context/TrayContext'
import AddToTrayButton from './AddToTrayButton'
export default function MomoSelector({items}){
 const {change,items:tray}=useTray()
 const [preparationId,setPreparationId]=useState('')
 const [fillingId,setFillingId]=useState('')
 const preparations=Array.from(new Map(items.map(item=>[item.preparationId,{id:item.preparationId,name:item.preparation}])).values())
 const preparation=preparations.find(option=>option.id===preparationId)||preparations[0]
 const fillings=preparation?items.filter(item=>item.preparationId===preparation.id):[]
 const filling=fillings.find(item=>item.fillingId===fillingId)||fillings[0]
 if(!preparation||!filling)return <p>No momo combinations match these filters.</p>
 return <div className="momo-selector">
  <p className="momo-serving">Tibetan momos · 8 pieces per serving</p>
  <fieldset className="momo-choice">
   <legend>Preparation</legend>
   <div className="momo-options">{preparations.map(option=><button type="button" key={option.id} className="momo-option" aria-pressed={preparation.id===option.id} onClick={()=>{setPreparationId(option.id);setFillingId('')}}>{option.name}</button>)}</div>
  </fieldset>
  <fieldset className="momo-choice">
   <legend>Filling</legend>
   <div className="momo-options">{fillings.map(option=><button type="button" key={option.fillingId} className="momo-option" aria-pressed={filling.fillingId===option.fillingId} onClick={()=>setFillingId(option.fillingId)}>{option.filling}</button>)}</div>
  </fieldset>
  <div className="momo-selected">
   <div><h4>{filling.name}</h4><small>{filling.veg?'Vegetarian':'Non-vegetarian'} · 8 pcs</small></div>
   <b>{formatINR(filling.price)}</b>
   <AddToTrayButton onAdd={()=>change(filling.id,1)} label="Add to tray" count={tray[filling.id]} ariaLabel={`Add ${filling.name} to the food tray`}/>
  </div>
 </div>
}
