import { combos, formatINR, menuItemById } from '../data'
import { useTray } from '../context/TrayContext'
import AddToTrayButton from './AddToTrayButton'
import Photo from './Photo'

export default function Offers(){
 const {change}=useTray()
 return <section id="offers" className="band combo-section">
  <div className="wrap sec">
   <div className="combo-heading" data-reveal>
    <p className="section-eyebrow">Good things go together</p>
    <h2>Street Combos</h2>
    <p>Suggested meal combinations at listed menu prices, not confirmed promotional offers or discounts.</p>
   </div>
   <div className="combo-grid">{combos.map((combo,index)=>{
    const items=combo.itemIds.map(id=>menuItemById[id])
    const total=items.reduce((sum,item)=>sum+item.price,0)
    return <article key={combo.id} className={`combo-campaign combo-tone-${index%4}`} data-reveal style={{'--combo-index':index}}>
     <Photo name={combo.image} alt={`Representative food photography for the ${combo.name} meal combination`} className="offer-photo"/>
     <div className="combo-campaign-copy">
      <p className="combo-kicker">A little street-food pairing</p>
      <h3>{combo.name}</h3>
      <ul className="combo-items">{items.map(item=><li key={item.id}><span>{item.name}</span><b>{formatINR(item.price)}</b></li>)}</ul>
      <div className="combo-campaign-total"><span>Suggested total</span><b>{formatINR(total)}</b></div>
      <AddToTrayButton className="btn combo-add" label="Add combo to tray" onAdd={()=>items.forEach(item=>change(item.id,1))}/>
     </div>
    </article>
   })}</div>
  </div>
 </section>
}
