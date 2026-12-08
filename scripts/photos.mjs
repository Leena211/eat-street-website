// npm run photos              -> download any missing photos
// npm run photos -- momos 2   -> swap "momos" for the 2nd search result
import { readFile, writeFile, access } from 'node:fs/promises'
const dir='public/images/'
// search term, then every filename that uses the photo
const list=[
 ['samosa',['samosa','awesamosa']],['momo dumplings',['momos','momo']],['pav bhaji',['pav-bhaji','pavbhaji']],
 ['kathi roll',['kathi-roll','rolls']],['paratha',['paratha']],['cappuccino',['coffee','eataly']],
 ['shawarma',['shawarma']],['pulao rice',['tawa-pulav']]]
const [only,nth='1']=process.argv.slice(2)
const headers={'User-Agent':'EatStreetStudentProject/1.0 (educational use)'}
const exists=f=>access(f).then(()=>true,()=>false)
const strip=s=>(s||'Unknown').replace(/<[^>]+>/g,'').trim()
let credits={};try{credits=JSON.parse(await readFile(dir+'credits.json','utf8'))}catch{}
for(const [term,names] of list){
 if(only&&!names.includes(only))continue
 const missing=[];for(const n of names)if(only||!await exists(dir+n+'.jpg'))missing.push(n)
 if(!missing.length)continue
 try{
  const q=new URLSearchParams({action:'query',format:'json',generator:'search',gsrnamespace:'6',gsrsearch:term+' filetype:bitmap',gsrlimit:'30',prop:'imageinfo',iiprop:'url|mime|size|extmetadata',iiurlwidth:'1280'})
  const data=await (await fetch('https://commons.wikimedia.org/w/api.php?'+q,{headers})).json()
  const found=Object.values(data.query?.pages||{}).sort((a,b)=>a.index-b.index).map(p=>p.imageinfo?.[0]).filter(i=>i&&i.mime==='image/jpeg'&&i.width>=800&&/^(cc0|cc by|public domain)/i.test(i.extmetadata.LicenseShortName?.value||''))
  const pick=found[Number(nth)-1];if(!pick)throw new Error('no suitable result')
  const res=await fetch(pick.thumburl,{headers});if(!res.ok)throw new Error('HTTP '+res.status)
  const bytes=Buffer.from(await res.arrayBuffer()), m=pick.extmetadata
  for(const n of missing){await writeFile(dir+n+'.jpg',bytes);credits[n]=`${strip(m.Artist?.value)}, ${m.LicenseShortName.value}, ${pick.descriptionurl}`}
  console.log('Saved',missing.join(', '))
 }catch(e){console.log('Could not get',term+':',e.message)}
}
await writeFile(dir+'credits.json',JSON.stringify(credits,null,1))
await writeFile(dir+'CREDITS.md','# Photo credits (Wikimedia Commons)\n\n'+Object.entries(credits).map(([n,c])=>`- ${n}.jpg: ${c}`).join('\n')+'\n')
