import { ArrowUp, ArrowUpRight, Clock3, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { business } from '../data'
import Photo from './Photo'

const quickLinks=[
 ['Home','/'],
 ['Explore stalls','/?s=stalls'],
 ['Menu','/menu'],
 ['Street combos','/?s=offers'],
 ['Beyond the Plate','/?s=experience'],
 ['Table talk','/?s=reviews'],
 ['Enquire','/?s=reserve'],
]

export default function Footer(){
 const scrollToTop=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
 return <footer id="visit" className="site-footer">
  <div className="wrap footer-main">
   <div className="footer-brand">
    <p className="footer-wordmark">EAT STREET</p>
    <p className="footer-byline">by Heritage</p>
    <p>{business.tagline}</p>
    <p>{business.description}</p>
   </div>
   <div className="footer-detail">
    <h3><MapPin size={18} aria-hidden="true"/>Location</h3>
    <p>{business.address}</p>
    <figure className="footer-location-photo">
     <Photo name="venue-exterior" alt="Exterior entrance of EAT STREET by Heritage" loading="lazy"/>
     <figcaption>EAT STREET by Heritage · exterior</figcaption>
    </figure>
    <a className="btn footer-directions" target="_blank" rel="noreferrer" href={business.mapsUrl}>Get directions <ArrowUpRight size={17} aria-hidden="true"/></a>
   </div>
   <div className="footer-detail">
    <h3><Clock3 size={18} aria-hidden="true"/>Opening hours</h3>
    <p>{business.hours}</p>
    <p className="footer-confirm">Publicly listed hours; please confirm before visiting.</p>
   </div>
   <nav className="footer-detail footer-navigation" aria-label="Footer navigation">
    <h3>Quick links</h3>
    <ul>{quickLinks.map(([label,to])=><li key={label}><Link to={to}>{label}</Link></li>)}</ul>
   </nav>
  </div>
  <div className="footer-bottom">
   <div className="wrap footer-bottom-content">
    <div className="footer-disclosures">
     <p>Unofficial student project by <a target="_blank" rel="noreferrer" href="https://github.com/Leena211">Leena211</a>; not endorsed by the business. The six featured menus may not represent every food court brand.</p>
     <p>Food photos are illustrative, not verified photographs of dishes served. <a href={import.meta.env.BASE_URL+'images/CREDITS.md'}>Photo credits</a></p>
    </div>
    <button type="button" className="footer-top-button" onClick={scrollToTop}><ArrowUp size={16} aria-hidden="true"/>Back to top</button>
   </div>
  </div>
 </footer>
}
