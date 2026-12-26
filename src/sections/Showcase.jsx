import {useRef,useLayoutEffect} from 'react';import {gsap} from 'gsap';import {img} from '../data/site';
export default function Showcase(){const ref=useRef();
 useLayoutEffect(()=>{const mm=gsap.matchMedia(ref);mm.add('(prefers-reduced-motion: no-preference)',()=>{
  const t=gsap.timeline({scrollTrigger:{trigger:ref.current,start:'top top',end:'bottom bottom',scrub:true}});
  t.fromTo('.frame',{clipPath:'inset(22% 28% 22% 28%)'},{clipPath:'inset(0% 0% 0% 0%)',ease:'none'}).fromTo('.pic',{scale:1.3},{scale:1,ease:'none'},0).fromTo('.say',{opacity:0,y:60},{opacity:1,y:0,duration:.3})});return()=>mm.revert()},[]);
 return <section ref={ref} id="craft" className="relative h-[240vh] bg-char motion-reduce:h-svh"><div className="sticky top-0 h-svh overflow-hidden">
  <div className="frame absolute inset-0 bg-forest"><img className="pic h-full w-full object-cover" src={img.tower} alt="Glass facade seen from below" loading="lazy"/><div className="absolute inset-0 bg-char/45"/></div>
  <div className="say wrap absolute inset-x-0 bottom-16 text-ivory"><h2 className="h2">Designed for light.<br/>Built to last.</h2><p className="mt-6 max-w-md">Orientation, shade, airflow and durable materials are considered from the first drawing.</p></div></div></section>}
