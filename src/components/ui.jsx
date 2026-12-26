import {useRef,useEffect,useState} from 'react';
import {motion,useMotionValue,useSpring,useScroll,useTransform,useInView,useReducedMotion,animate} from 'framer-motion';
import {Link} from 'react-router-dom';
const ease=[.22,1,.36,1];
export const Lines=({lines,as:T='h2',className,delay=0})=><T className={className}>{lines.map((l,i)=><motion.span key={l} className="block overflow-hidden pb-1" initial="hide" whileInView="show" viewport={{once:true}}><motion.span className="block" variants={{hide:{y:'110%'},show:{y:0}}} transition={{duration:1,ease,delay:delay+i*.12}}>{l} </motion.span></motion.span>)}</T>;
export function Pic({src,alt,className='',eager,parallax}){
 const ref=useRef(),reduce=useReducedMotion();const {scrollYProgress:p}=useScroll({target:ref,offset:['start end','end start']});
 const y=useTransform(p,[0,1],['-8%','8%']);
 return <motion.div ref={ref} className={`overflow-hidden bg-forest ${className}`} initial="hide" whileInView="show" viewport={{once:true,amount:.1}}><motion.div className="h-full w-full" variants={{hide:{clipPath:'inset(100% 0 0 0)'},show:{clipPath:'inset(0% 0 0 0)'}}} transition={{duration:1.2,ease}}>
 <motion.img src={src} alt={alt} loading={eager?'eager':'lazy'} style={parallax&&!reduce?{y,scale:1.18}:{}} className="h-full w-full object-cover"/></motion.div></motion.div>}
export function Btn({to,children,light,...p}){
 const x=useSpring(useMotionValue(0)),y=useSpring(useMotionValue(0)),reduce=useReducedMotion();
 const move=e=>{if(reduce||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.x-r.width/2)*.25);y.set((e.clientY-r.y-r.height/2)*.25)};
 const c=`inline-block border px-7 py-4 text-sm font-semibold transition-colors ${light?'border-ivory text-ivory hover:bg-ivory hover:text-char':'border-forest bg-forest text-ivory hover:bg-char'}`;
 return <motion.span className="inline-block" style={{x,y}} onPointerMove={move} onPointerLeave={()=>{x.set(0);y.set(0)}}>{to?<Link to={to} className={c}>{children}</Link>:<button className={c} {...p}>{children}</button>}</motion.span>}
export function Counter({value}){
 const ref=useRef(),seen=useInView(ref,{once:true}),[n,setN]=useState(0),reduce=useReducedMotion();
 useEffect(()=>{if(!seen||value==null)return;if(reduce){setN(value);return}const a=animate(0,value,{duration:1.8,onUpdate:v=>setN(Math.round(v))});return()=>a.stop()},[seen,value,reduce]);
 return <span ref={ref}>{value==null?'—':n}</span>}
