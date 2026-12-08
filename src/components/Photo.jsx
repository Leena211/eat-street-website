import { useState } from 'react'
import { imageAssets } from '../data/images'
export default function Photo({name,icon='🍽️',alt,className='',loading='lazy'}){
 const [bad,setBad]=useState(false)
 const asset=imageAssets[name]
 const src=asset
  ?`${import.meta.env.BASE_URL}images/hero/${encodeURIComponent(asset.file)}`
  :`${import.meta.env.BASE_URL}images/${encodeURIComponent(name)}.jpg`
 return <div className={'photo '+className}>{bad
  ?<div className="ph" role="img" aria-label={alt+' (photo placeholder)'}><span>{icon}</span><small>{name}.jpg</small></div>
  :<img src={src} alt={alt} loading={loading} style={{objectPosition:asset?.position||'center'}} onError={()=>setBad(true)}/>}</div>
}
