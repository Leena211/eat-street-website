import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { TrayProvider } from './context/TrayContext'
import Entrance from './components/Entrance'
import Nav from './components/Nav'
import TrayDrawer from './components/TrayDrawer'
import Footer from './components/Footer'
import Home from './pages/Home'
import MenuPage from './pages/MenuPage'
import './styles/index.css'
function App(){const {pathname}=useLocation()
 return <><Entrance/><Nav/><main key={pathname} className="page"><Routes><Route path="/menu/:stall?" element={<MenuPage/>}/><Route path="*" element={<Home/>}/></Routes></main><Footer/><TrayDrawer/></>}
createRoot(document.getElementById('root')).render(<HashRouter><TrayProvider><App/></TrayProvider></HashRouter>)
