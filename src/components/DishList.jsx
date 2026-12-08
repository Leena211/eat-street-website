import { formatINR, stalls } from '../data'
import { useTray } from '../context/TrayContext'
import { stallPhotos } from '../data/images'
import Photo from './Photo'
import AddToTrayButton from './AddToTrayButton'

export default function DishList({list,showImages=false}){
 const {change,items}=useTray()
 return <ul className="recommendations-grid">{list.map((dish,index)=>{
  const stall=stalls.find(item=>item.id===dish.stall)
  return <li key={dish.id} className="recommendation-card" style={{'--recommendation-delay':`${index*70}ms`}}>
   {showImages&&<Photo name={dish.image||stallPhotos[dish.stall]} alt={`Representative food photography for ${dish.name}`} className="recommendation-photo"/>}
   <div className="recommendation-copy">
    <span className={`diet-label ${dish.veg?'diet-vegetarian':'diet-non-vegetarian'}`}>{dish.veg?'Vegetarian':'Non-vegetarian'}</span>
    <h3>{dish.name}</h3>
    <p className="recommendation-meta">{stall?.name} <span aria-hidden="true">·</span> {dish.category}</p>
    <div className="recommendation-actions">
     <b className="recommendation-price">{formatINR(dish.price)}</b>
     <AddToTrayButton className="btn recommendation-add" label="Add to tray" count={items[dish.id]} onAdd={()=>change(dish.id,1)} ariaLabel={`Add ${dish.name} to the food tray`}/>
    </div>
   </div>
  </li>
 })}</ul>
}
