import {useState} from 'react';import {motion,AnimatePresence,useScroll,useTransform,useReducedMotion} from 'framer-motion';
import {img,stats,services} from '../data/site';import {Btn,Lines,Pic,Counter} from '../components/ui';
export function Hero(){const {scrollY}=useScroll(),reduce=useReducedMotion(),y=useTransform(scrollY,[0,900],[0,220]);
 return <section className="relative flex h-svh min-h-[600px] items-end overflow-hidden bg-char text-ivory">
  <motion.img src={img.hero} alt="Contemporary house lit at dusk" fetchPriority="high" style={{y:reduce?0:y}} initial={{scale:1.15}} animate={{scale:1}} transition={{duration:2.4}} className="absolute inset-0 h-full w-full object-cover"/>
  <div className="absolute inset-0 bg-char/45"/><div className="wrap relative w-full pb-20">
  <Lines as="h1" delay={1.4} className="hero text-[10vw] leading-[1.02] md:text-[7.5vw]" lines={['Building spaces.','Shaping tomorrow.']}/>
  <div className="mt-10 flex flex-wrap gap-4"><Btn to="/#projects" light>Explore Projects</Btn><Btn to="/#contact">Start Your Project</Btn></div>
  <ul className="mt-14 hidden grid-cols-3 border-t border-ivory/30 md:grid">{['Residential','Commercial','Interiors'].map(t=><li key={t} className="pt-5 font-display text-lg font-light">{t}</li>)}</ul></div>
  <motion.span aria-hidden className="absolute bottom-0 right-8 h-24 w-px origin-top bg-ivory" animate={reduce?{}:{scaleY:[0,1,0]}} transition={{repeat:Infinity,duration:2.4}}/></section>}
export function About(){return <section id="about" className="sec grid gap-12 md:grid-cols-12">
  <Lines className="h2 md:col-span-10" lines={['We build for the long view,','where craft meets climate.']}/>
  <Pic parallax src={img.about} alt="Architectural drawings on a desk" className="h-[65vh] md:col-span-5"/>
  <div className="self-end md:col-span-5 md:col-start-7"><p className="text-lg leading-relaxed">Urban Leaf brings design and construction together. Our aim is simple: spaces that are well made, comfortable to use and responsible to build. We pair modern methods with durable materials and honest site practice.</p>
  <Pic src={img.crew} alt="Construction crew at work" className="mt-10 h-64"/></div>
  {stats.some(s=>s[1]!=null)&&<dl className="grid gap-6 border-t border-char/30 pt-8 sm:grid-cols-3 md:col-span-12">{stats.filter(s=>s[1]!=null).map(([l,v])=><div key={l} className="flex flex-col-reverse"><dt>{l}</dt><dd className="font-display text-6xl font-light"><Counter value={v}/></dd></div>)}</dl>}</section>}
export function Services(){const [a,set]=useState(0);
 return <section id="services" className="sec bg-forest text-ivory"><Lines className="h2 mb-16" lines={['From first sketch','to final key.']}/>
  <div className="grid gap-10 md:grid-cols-2"><ul>{services.map(([n,d,src],i)=><li key={n} className="border-t border-ivory/25"><button aria-expanded={a===i} onClick={()=>set(i)} onMouseEnter={()=>set(i)} onFocus={()=>set(i)} className={`w-full py-6 text-left font-display text-2xl font-light transition-all md:text-3xl ${a===i?'pl-4 text-brass':''}`}>{n}</button>
   {a===i&&<motion.div initial={{opacity:0}} animate={{opacity:1}} className="pb-6 pl-4"><p>{d}</p><img src={src} alt="" loading="lazy" className="mt-4 h-56 w-full object-cover md:hidden"/></motion.div>}</li>)}</ul>
  <div className="relative hidden md:block"><div className="sticky top-28 h-[70vh] overflow-hidden"><AnimatePresence><motion.img key={a} src={services[a][2]} alt={services[a][0]} initial={{clipPath:'inset(0 0 0 100%)'}} animate={{clipPath:'inset(0 0 0 0%)'}} exit={{opacity:.99}} transition={{duration:.8}} className="absolute inset-0 h-full w-full object-cover"/></AnimatePresence></div></div></div></section>}
