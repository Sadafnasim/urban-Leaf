import {useParams,Link} from 'react-router-dom';import {projects,details} from '../data/site';import {Pic,Lines,Btn} from '../components/ui';
const List=({title,items})=><div className="border-t border-char/30 pt-5"><h3 className="mb-4 text-xl">{title}</h3><ul className="space-y-2">{items.map(x=><li key={x}>{x}</li>)}</ul></div>;
export default function Project(){const {id}=useParams(),i=projects.findIndex(p=>p.id===id),p=projects[i];
 if(!p)return <div className="sec"><h1 className="h2 mb-8">Project not found</h1><Btn to="/#projects">View projects</Btn></div>;
 const d=details[p.id],next=projects[(i+1)%projects.length];document.title=p.name+' | Urban Leaf';
 return <article><Pic eager parallax src={p.img} alt={p.name} className="h-[75svh]"/>
  <div className="sec"><Lines as="h1" className="h2" lines={[p.name]}/><p className="mt-4 text-brass">{p.type} design concept</p><p className="mt-10 max-w-3xl font-display text-2xl font-light leading-relaxed md:text-4xl">{d.intro}</p>
  <div className="mt-20 grid gap-12 md:grid-cols-2">{[['The challenge',d.challenge],['Our approach',d.approach]].map(([t,x])=><div key={t}><h2 className="mb-4 text-3xl">{t}</h2><p className="text-lg leading-relaxed">{x}</p></div>)}</div></div>
  <div className="wrap grid gap-6 md:grid-cols-12"><Pic src={d.gallery[0]} alt={`${p.name} mood reference`} className="h-[60vh] md:col-span-7"/><Pic src={d.gallery[1]} alt={`${p.name} mood reference`} className="h-[45vh] md:col-span-5 md:mt-32"/></div>
  <div className="sec"><div className="grid gap-10 md:grid-cols-3"><List title="Spaces" items={d.spaces}/><List title="Materials" items={d.materials}/><List title="Sustainability" items={d.green}/></div>
  <div className="mt-20"><Btn to="/#contact">Start Your Project</Btn></div><Link to={`/projects/${next.id}`} className="nav-a mt-16 inline-block font-display text-3xl">Next: {next.name}</Link></div></article>}
