import { useState } from 'react'
import { menuItems, menuItemById } from '../data'
import DishList from './DishList'

const choices={
 Spicy:['pavbhaji-saoji-pav-bhaji','rolls-chicken-saoji-kathi-roll','momo-chilly-veg'],
 Cheesy:['pavbhaji-cheese-pav-bhaji','momo-steam-cheese','paratha-paneer-cheese-tandoori'],
 'Comfort Food':['pavbhaji-chole-bhature','paratha-aloo-pyaaz-paratha','pavbhaji-amul-pav-bhaji'],
 'Quick Bites':['awesamosa-awesome-samosa','rolls-egg-bhurji-roll','momo-steam-veg'],
 Refreshing:['eataly-classic-cold-coffee','pavbhaji-mango-lassi','eataly-cranberry-cold-brew'],
 'Budget Friendly':['awesamosa-awesome-samosa','awesamosa-veg-keema-samosa','eataly-classic-cold-coffee'],
}

const pick=(mood,previous=[])=>{
 if(mood!=='Surprise Me')return choices[mood].map(id=>menuItemById[id]).filter(Boolean)
 const pool=[...menuItems]
 for(let index=pool.length-1;index>0;index--){
  const other=Math.floor(Math.random()*(index+1))
  ;[pool[index],pool[other]]=[pool[other],pool[index]]
 }
 const selected=pool.slice(0,3)
 if(previous.length===3&&selected.every(dish=>previous.some(old=>old.id===dish.id))){
  selected[2]=pool.find(dish=>!selected.some(item=>item.id===dish.id))
 }
 return selected
}

export default function Craving(){
 const [selection,setSelection]=useState(()=>({mood:'Spicy',list:pick('Spicy'),version:0}))
 const choose=mood=>setSelection(current=>({mood,list:pick(mood,current.list),version:current.version+1}))
 return <section className="band craving-section">
  <div className="wrap sec craving-content">
   <p className="section-eyebrow">Follow the feeling</p>
   <h2>What’s your craving today?</h2>
   <div className="craving-chips" role="group" aria-label="Choose a craving">
    {[...Object.keys(choices),'Surprise Me'].map(mood=><button className="craving-chip" key={mood} aria-pressed={selection.mood===mood} onClick={()=>choose(mood)}>{mood}</button>)}
   </div>
   <div key={selection.version} className="craving-results" aria-live="polite"><DishList list={selection.list} showImages/></div>
  </div>
 </section>
}
