import {useState} from 'react';import {site} from '../data/site';import {Btn,Lines} from '../components/ui';
const fields=[['name','Name','text'],['email','Email','email'],['phone','Phone number','tel'],['type','Project type',['Residential','Commercial','Interior','Renovation','Other']],['budget','Estimated budget','text'],['location','Project location','text'],['message','Message','area']];
export default function Contact(){const [v,set]=useState({}),[err,setErr]=useState({}),[note,setNote]=useState('');
 const submit=e=>{e.preventDefault();const x={};fields.forEach(([k,l])=>{if(!v[k]?.trim())x[k]=`Enter ${l.toLowerCase()}.`});
  if(v.email&&!/^\S+@\S+\.\S+$/.test(v.email))x.email='Enter a valid email address.';if(v.phone&&!/^\+?[\d\s()-]{7,18}$/.test(v.phone))x.phone='Enter a valid phone number.';
  setErr(x);if(Object.keys(x).length){setNote('Check the highlighted fields.');return}
  if(!site.whatsapp){setNote('Online inquiries are not open yet, so your message was not sent.');return}
  window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(fields.map(([k,l])=>`${l}: ${v[k]}`).join('\n'))}`,'_blank','noopener');setNote('WhatsApp opened. Press send there to deliver your inquiry.')};
 return <section id="contact" className="sec grid gap-16 md:grid-cols-2"><div><Lines className="h2 mb-8" lines={['Tell us about','your project.']}/>
  {['phone','email','address'].map(k=><p key={k} className="py-1">{site[k]}</p>)}
  <iframe title="Map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-8 h-96 w-full border border-char/20" src={`https://www.google.com/maps?q=${encodeURIComponent(site.address||site.mapCity)}&z=${site.address?16:11}&output=embed`}/>
  {site.address&&<a className="nav-a mt-4 inline-block font-semibold" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address)}`}>Get directions</a>}</div>
  <form noValidate onSubmit={submit} className="space-y-5">{fields.map(([k,l,t])=>{const p={id:k,className:'field',value:v[k]||'',onChange:e=>set({...v,[k]:e.target.value}),'aria-invalid':!!err[k],'aria-describedby':err[k]?k+'-e':undefined};
   return <div key={k}><label htmlFor={k} className="text-sm font-semibold">{l}</label>{Array.isArray(t)?<select {...p}><option value="">Choose one</option>{t.map(o=><option key={o}>{o}</option>)}</select>:t==='area'?<textarea rows="4" {...p}/>:<input type={t} {...p}/>}{err[k]&&<p id={k+'-e'} className="mt-1 text-sm text-red-800">{err[k]}</p>}</div>})}
   <Btn type="submit">Send via WhatsApp</Btn><p role="status">{note}</p></form></section>}
