import { Link } from 'react-router-dom'
import { formatINR, menuItems, stalls } from '../data'
import { stallPhotos } from '../data/images'
import Photo from './Photo'

const foodPriceFor=stallId=>{
 const items=menuItems.filter(item=>
  item.stall===stallId&&
  !/beverage|cold brew|coffee|frappe|espresso|extras/i.test(item.category)&&
  !/^extra\b/i.test(item.name)
 )
 const prices=items.length?items:menuItems.filter(item=>item.stall===stallId)
 return Math.min(...prices.map(item=>item.price))
}

export default function FoodStreet(){
 return <section id="stalls" className="wrap sec food-street">
  <div className="food-street-heading" data-reveal>
   <p className="section-eyebrow">Six kitchens. Plenty to crave.</p>
   <h2>Walk the street</h2>
  </div>
  <div className="stall-showcase-grid">{stalls.map((stall,index)=><article key={stall.id} className="stall-showcase" data-reveal style={{'--stall-accent':stall.accent}}>
   <Link to={`/menu/${stall.id}`} className="stall-showcase-link" aria-label={`Explore ${stall.name} menu`}>
    <div className="stall-showcase-image">
     <Photo name={stallPhotos[stall.id]} icon={stall.icon} alt={`Representative ${stall.name} food photography`} loading="lazy" className="stall-showcase-photo"/>
     <span className="stall-showcase-index" aria-hidden="true">{String(index+1).padStart(2,'0')}</span>
    </div>
    <div className="stall-showcase-copy">
     <p className="stall-speciality">{stall.line}</p>
     <h3>{stall.name}</h3>
     <div className="stall-showcase-bottom">
      <span className="stall-starting-price">From {formatINR(foodPriceFor(stall.id))}</span>
      <span className="stall-menu-link">Explore menu <span aria-hidden="true">↗</span></span>
     </div>
    </div>
   </Link>
  </article>)}</div>
 </section>
}
