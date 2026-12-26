import {createRoot} from 'react-dom/client';import {BrowserRouter,Routes,Route,useLocation} from 'react-router-dom';
import {AnimatePresence,motion,MotionConfig} from 'framer-motion';import './index.css';
import Lenis from 'lenis';import 'lenis/dist/lenis.css';import {gsap} from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const l=window.lenis=new Lenis({lerp:.09});l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0)}
addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.style.opacity=0},true);
import Layout from './components/Layout';import Home from './pages/Home';import Project from './pages/Project';
function App(){const loc=useLocation();return <Layout><AnimatePresence mode="wait"><motion.main key={loc.pathname} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.4}}>
 <Routes location={loc}><Route path="/projects/:id" element={<Project/>}/><Route path="*" element={<Home/>}/></Routes></motion.main></AnimatePresence></Layout>}
createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><BrowserRouter><App/></BrowserRouter></MotionConfig>);
