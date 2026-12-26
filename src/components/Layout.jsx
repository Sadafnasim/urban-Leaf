import {useEffect,useState} from 'react';import {Link,useLocation} from 'react-router-dom';
import {motion,AnimatePresence} from 'framer-motion';import {Menu,X,Leaf,ArrowUp} from 'lucide-react';
import {site,services} from '../data/site';import {Btn} from './ui';
const nav=[['Home','/'],['About Us','/#about'],['Services','/#services'],['Projects','/#projects'],['Our Process','/#process'],['Contact','/#contact']];
const Logo=()=><Link to="/" className="flex items-center gap-2 font-display text-xl"><Leaf size={22} strokeWidth={1.2} aria-hidden/>Urban Leaf</Link>;
export default function Layout({children}){
 const [open,setOpen]=useState(false),[solid,setSolid]=useState(false),[load,setLoad]=useState(true),loc=useLocation();
 useEffect(()=>{const f=()=>setSolid(scrollY>40);f();addEventListener('scroll',f,{passive:true});const t=setTimeout(()=>setLoad(false),1300);return()=>{removeEventListener('scroll',f);clearTimeout(t)}},[]);
 useEffect(()=>{setOpen(false);const t=setTimeout(()=>{const el=loc.hash&&document.querySelector(loc.hash);window.lenis?.resize();window.lenis?window.lenis.scrollTo(el||0,{immediate:!el,force:true}):el?el.scrollIntoView():window.scrollTo(0,0)},550);return()=>clearTimeout(t)},[loc.key]);
 useEffect(()=>{document.body.style.overflow=open?'hidden':'';open?window.lenis?.stop():window.lenis?.start();const k=e=>e.key==='Escape'&&setOpen(false);addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[open]);
 return <>
 <AnimatePresence>{load&&<motion.div exit={{y:'-100%'}} transition={{duration:.8,ease:[.76,0,.24,1]}} className="fixed inset-0 z-50 grid place-items-center bg-forest text-ivory" role="status">
  <div><p className="font-display text-4xl">Urban Leaf</p><motion.div initial={{scaleX:0}} animate={{scaleX:1}} transition={{duration:1.1}} className="mt-4 h-px origin-left bg-brass"/></div></motion.div>}</AnimatePresence>
 <header className={`wrap fixed inset-x-0 top-0 z-40 flex items-center justify-between py-5 transition-colors duration-500 ${solid||open||loc.pathname!=='/'?'bg-forest':''} text-ivory`}>
  <Logo/><nav className="hidden gap-7 text-sm lg:flex" aria-label="Main">{nav.map(([n,h])=><Link key={n} to={h} className="nav-a py-1">{n}</Link>)}</nav>
  <Link to="/#contact" className="hidden border border-ivory/60 px-5 py-2 text-sm hover:bg-ivory hover:text-char lg:block">Start Your Project</Link>
  <button className="lg:hidden" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Menu">{open?<X/>:<Menu/>}</button></header>
 <AnimatePresence>{open&&<motion.nav data-lenis-prevent initial={{clipPath:'inset(0 0 100% 0)'}} animate={{clipPath:'inset(0 0 0% 0)'}} exit={{clipPath:'inset(0 0 100% 0)'}} transition={{duration:.6}} className="fixed inset-0 z-30 flex flex-col justify-center gap-4 overflow-y-auto bg-forest px-8 text-ivory lg:hidden">
  {nav.map(([n,h])=><Link key={n} to={h} onClick={()=>setOpen(false)} className="font-display text-4xl font-light">{n}</Link>)}<Link to="/#contact" className="mt-6 text-brass">Start Your Project</Link></motion.nav>}</AnimatePresence>
 {children}
 <footer className="wrap bg-char pt-24 pb-8 text-ivory">
  <div className="grid gap-10 md:grid-cols-4 text-sm"><div><h3 className="mb-4 text-lg">Explore</h3>{nav.map(([n,h])=><Link className="block py-1" key={n} to={h}>{n}</Link>)}</div>
  <div><h3 className="mb-4 text-lg">Services</h3>{services.map(s=><p className="py-1" key={s[0]}>{s[0]}</p>)}</div>
  <address className="not-italic"><h3 className="mb-4 text-lg">Contact</h3>{['phone','email','address'].filter(k=>site[k]).map(k=><p className="py-1" key={k}>{site[k]}</p>)}<Link className="block py-1" to="/#contact">Send an inquiry</Link></address>
  <div><h3 className="mb-4 text-lg">Follow</h3>{Object.entries(site.socials).map(([n,u])=><a className="block py-1" key={n} href={u||`https://www.${n.toLowerCase()}.com`} target="_blank" rel="noreferrer">{n}</a>)}</div></div>
  <p aria-hidden className="mt-20 whitespace-nowrap font-display font-light leading-none text-[14.5vw] text-stone">Urban Leaf</p>
  <div className="mt-8 flex justify-between border-t border-ivory/20 pt-6 text-sm"><span>© {new Date().getFullYear()} Urban Leaf</span><button className="flex gap-2" onClick={()=>window.scrollTo({top:0})}>Back to top<ArrowUp size={16}/></button></div></footer></>}
