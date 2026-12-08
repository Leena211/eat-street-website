import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { categoryNotes, menuItems, stalls } from '../data'
import { stallPhotos } from '../data/images'
import MenuItem from '../components/MenuItem'
import MomoSelector from '../components/MomoSelector'
import Photo from '../components/Photo'

export default function MenuPage(){
 const {stall:routeStall}=useParams()
 const navigate=useNavigate()
 const selectedStall=stalls.find(item=>item.id===routeStall)||stalls[0]
 const [query,setQuery]=useState('')
 const [diet,setDiet]=useState('all')
 const [sort,setSort]=useState('featured')
 const [category,setCategory]=useState('all')
 const searching=Boolean(query.trim())

 useEffect(()=>{
  if(routeStall!==selectedStall.id)navigate(`/menu/${selectedStall.id}`,{replace:true})
 },[routeStall,selectedStall.id,navigate])
 useEffect(()=>{window.scrollTo(0,0)},[selectedStall.id])
 useEffect(()=>setCategory('all'),[selectedStall.id])

 const candidates=useMemo(()=>{
  const search=query.trim().toLocaleLowerCase()
  return menuItems.filter(item=>(searching||item.stall===selectedStall.id)
   &&(diet==='all'||item.diet===(diet==='veg'?'vegetarian':'non-vegetarian'))
   &&(!search||item.name.toLocaleLowerCase().includes(search)))
 },[query,searching,diet,selectedStall.id])
 const categories=useMemo(()=>Array.from(new Set(candidates.map(item=>item.category))),[candidates])
 const selectedCategory=categories.includes(category)?category:'all'
 const visibleItems=useMemo(()=>{
  const matching=candidates.filter(item=>selectedCategory==='all'||item.category===selectedCategory)
  if(sort==='featured')return matching
  return [...matching].sort((a,b)=>(a.price-b.price)*(sort==='low'?1:-1))
 },[candidates,selectedCategory,sort])
 const resultStalls=searching
  ?stalls.filter(item=>visibleItems.some(dish=>dish.stall===item.id))
  :[selectedStall]

 const resetFilters=()=>{
  setQuery('')
  setDiet('all')
  setSort('featured')
  setCategory('all')
 }
 const selectStall=()=>{
  setQuery('')
  setCategory('all')
 }

 return <section className="menu-page wrap">
  <header className="menu-intro">
   <p className="menu-eyebrow">EAT STREET BY HERITAGE · NAGPUR</p>
   <h1>Find your next favourite</h1>
   <p>Explore a selection of six featured stall menus. Search across stalls or browse one menu at a time.</p>
  </header>

  <div className="menu-toolbar">
   <label className="menu-search">Search all stalls
    <input type="search" value={query} onChange={event=>{setQuery(event.target.value);setCategory('all')}} placeholder="Search by dish name" aria-label="Search dishes across all stalls"/>
   </label>
   <fieldset className="diet-filter">
    <legend>Dietary preference</legend>
    <div>{[['all','All'],['veg','Vegetarian'],['non','Non-vegetarian']].map(([value,label])=><button type="button" key={value} aria-pressed={diet===value} onClick={()=>setDiet(value)}>{label}</button>)}</div>
   </fieldset>
   <label className="menu-sort">Price
    <select value={sort} onChange={event=>setSort(event.target.value)}>
     <option value="featured">Featured order</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
    </select>
   </label>
  </div>
  <p className="menu-disclaimer">Menu prices are based on available menu photographs and may change. Please confirm at the outlet.</p>

  <div className="menu-layout">
   <aside className="menu-sidebar" aria-label="Choose a food stall">
    <h2>Explore stalls</h2>
    <nav className="stall-navigation">
     {stalls.map(item=><Link key={item.id} to={`/menu/${item.id}`} onClick={selectStall} className={`stall-navigation-link${selectedStall.id===item.id?' active':''}`} aria-current={selectedStall.id===item.id?'page':undefined}>
      <Photo name={stallPhotos[item.id]} alt={`Representative food for ${item.name}`} className="stall-navigation-photo"/>
      <span>{item.name}</span>
     </Link>)}
    </nav>
   </aside>

   <main className="menu-main">
    {searching
     ?<header className="search-heading"><p className="menu-eyebrow">SEARCHING ALL SIX STALLS</p><h2>Results for “{query.trim()}”</h2></header>
     :<header className="menu-banner">
       <div className="menu-banner-copy"><p className="menu-eyebrow">THE MENU</p><h2>{selectedStall.name}</h2><p>{selectedStall.line}</p><small>{menuItems.filter(item=>item.stall===selectedStall.id).length} listed menu options</small></div>
       <Photo key={selectedStall.id} name={stallPhotos[selectedStall.id]} alt={`Representative food photography for ${selectedStall.name}; not a verified image of a dish served there`} className="menu-banner-photo"/>
      </header>}

    {categories.length>0&&<nav className="category-navigation" aria-label="Filter by category">
     <button type="button" aria-pressed={selectedCategory==='all'} onClick={()=>setCategory('all')}>All categories</button>
     {categories.map(item=><button type="button" key={item} aria-pressed={selectedCategory===item} onClick={()=>setCategory(item)}>{item}</button>)}
    </nav>}

    {!visibleItems.length
     ?<div className="menu-empty"><h2>No dishes found</h2><p>Try a different dish name or clear the dietary and category filters.</p><button className="btn" type="button" onClick={resetFilters}>Clear filters</button></div>
     :<div className="menu-results" key={`${selectedStall.id}-${selectedCategory}-${query}-${diet}-${sort}`}>
       {resultStalls.map(item=>{
        const stallItems=visibleItems.filter(dish=>dish.stall===item.id)
        const stallCategories=Array.from(new Set(stallItems.map(dish=>dish.category)))
        return <section className="menu-result-stall" key={item.id}>
         {searching&&<h2 className="search-stall-title">{item.name}</h2>}
         {stallCategories.map(group=>{
          const groupItems=stallItems.filter(dish=>dish.category===group)
          const momoItems=groupItems.filter(dish=>dish.type==='momo')
          const regularItems=groupItems.filter(dish=>dish.type!=='momo')
          return <section className="menu-category" key={`${item.id}-${group}`}>
           <header className="menu-category-heading"><h3>{group}</h3><span>{groupItems.length} items</span></header>
           {categoryNotes[group]&&<p className="menu-note">{categoryNotes[group]}</p>}
           {item.id==='eataly'&&(group==='Frappe / Cold Coffee'||group==='Coffee & Espresso')&&<p className="menu-note">{categoryNotes['Flavour Add-ons']}</p>}
           {momoItems.length>0&&<MomoSelector items={momoItems}/>}
           {regularItems.length>0&&<ul className="menu-items">{regularItems.map(dish=><MenuItem key={dish.id} item={dish}/>)}</ul>}
          </section>
         })}
        </section>
       })}
      </div>}
   </main>
  </div>
 </section>
}
