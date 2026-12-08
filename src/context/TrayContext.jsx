import { createContext, useContext, useEffect, useState } from 'react'
import { trayCatalog } from '../data'
const C=createContext()
export const useTray=()=>useContext(C)
const validIds=new Set(trayCatalog.map(item=>item.id))
const load=()=>{
 try{
  const saved=JSON.parse(localStorage.getItem('tray')||'{}')
  if(!saved||typeof saved!=='object'||Array.isArray(saved))return {}
  return Object.fromEntries(Object.entries(saved).filter(([id,count])=>validIds.has(id)&&Number.isSafeInteger(count)&&count>0))
 }catch{return {}}
}
export function TrayProvider({children}){
 const [items,setItems]=useState(load), [open,setOpen]=useState(false), [storageError,setStorageError]=useState('')
 useEffect(()=>{try{localStorage.setItem('tray',JSON.stringify(items));setStorageError('')}catch{setStorageError('Tray changes could not be saved in this browser session.')}},[items])
 const change=(id,d)=>{if(!validIds.has(id)||!Number.isSafeInteger(d)||d===0)return
  setItems(p=>{const n={...p,[id]:(p[id]||0)+d};if(n[id]<1)delete n[id];return n})}
 const count=Object.values(items).reduce((a,b)=>a+b,0)
 return <C.Provider value={{items,change,count,open,setOpen,storageError,clear:()=>setItems({})}}>{children}</C.Provider>
}
