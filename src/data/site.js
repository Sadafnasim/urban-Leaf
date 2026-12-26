// Replace every empty value with verified business details.
export const site={phone:'',email:'',address:'', mapCity:'New Delhi, India', /* map shows this until address is filled */ whatsapp:'', /* digits with country code */ socials:{Instagram:'',LinkedIn:'',Facebook:''}};
export const testimonials=[]; // {quote,name,type}
export const stats=[['Years of experience',null],['Projects completed',null],['Team members',null]];
const u=id=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=75`;
export const img={hero:u('1600585154340-be6161a56a0c'),about:u('1503387762-592deb58ef4e'),site:u('1541888946425-d81bb19240f5'),tower:u('1486406146926-c627a92ad1ab'),interior:u('1600607687939-ce8a6c25118c'),home:u('1600566753190-17f0baa2a6c3'),office:u('1497366216548-37526070297c'),crew:u('1504307651254-35680f356dfd')};
export const services=[
['Residential Construction','Homes built around how you live, from foundations to final finishes.',img.home],
['Commercial Construction','Workplaces and retail spaces planned for durability and daily use.',img.tower],
['Architecture & Planning','Site studies, layouts and drawings that settle decisions before work begins.',img.about],
['Interior Design','Materials, light and joinery chosen as one composition.',img.interior],
['Renovation & Remodeling','Older spaces reworked while keeping what is worth keeping.',img.crew],
['Project Management','One accountable view of schedule, budget and quality.',img.site]];
export const projects=[
{id:'residence',name:'Courtyard Residence',type:'Residential',img:img.hero},
{id:'workplace',name:'Glass Workplace',type:'Commercial',img:img.office},
{id:'living',name:'Quiet Living Room',type:'Interior',img:img.interior},
{id:'house',name:'Garden House',type:'Residential',img:img.home}];
export const steps=[['Consultation','We listen to your goals, site, budget and timing.'],['Planning & Design','Drawings, scope and schedule are agreed with you.'],['Material Selection','Compare samples for performance, cost and environmental impact.'],['Construction','Work proceeds in stages with regular progress updates.'],['Quality Inspection','Each system and finish is checked and snags are fixed.'],['Final Handover','Walkthrough, documents and keys.']];
export const reasons=[['Construction quality','Specifications are written down and checked on site.'],['Transparent communication','You know what changed, why, and what it costs.'],['Modern architecture','Clear plans, good light and proportion over ornament.'],['Sustainable practice','Passive design, durable materials and less waste.'],['Attention to detail','Junctions and edges get the same care as the facade.'],['Timeline commitment','Milestones are set early and tracked openly.']];

export const details={
residence:{intro:'A concept for a family home arranged around a planted courtyard, so that daylight and air reach the main rooms from two sides.',
 challenge:'Give a family privacy from the street without making the house feel closed or dark.',
 approach:'Living, dining and kitchen open onto the courtyard. Bedrooms sit on the quieter upper level, with deep overhangs shading the glass.',
 materials:['Exposed concrete','Natural stone flooring','Timber screens','Low-E glazing'],green:['Cross ventilation','Rainwater harvesting','Solar-ready roof','Native planting'],
 spaces:['Courtyard','Open living and dining','Family bedrooms','Roof terrace'],gallery:[img.home,img.interior]},
workplace:{intro:'A concept for a flexible office with a transparent front and a calm, efficient floor plan behind it.',
 challenge:'Bring daylight deep into the floor while keeping heat and glare under control.',
 approach:'Desks line the bright perimeter, meeting rooms form a central core, and external fins shade the most exposed faces.',
 materials:['Structural steel','High-performance glass','Acoustic ceiling panels','Terrazzo'],green:['External sun shading','Efficient lighting with sensors','Water-saving fixtures','Recyclable partitions'],
 spaces:['Reception','Open work area','Meeting rooms','Breakout lounge'],gallery:[img.tower,img.about]},
living:{intro:'A concept for a restrained living room where texture and light do the work of decoration.',
 challenge:'Create a room that suits both quiet evenings and gatherings without filling it with furniture.',
 approach:'A low seating group anchors the room, built-in joinery hides storage, and layered warm lighting changes the mood through the day.',
 materials:['Oak veneer','Lime plaster','Linen upholstery','Brass accents'],green:['Low-VOC paints','Responsibly sourced timber','LED lighting','Long-life furnishings'],
 spaces:['Lounge seating','Reading corner','Display wall','Concealed storage'],gallery:[img.hero,img.home]},
house:{intro:'A concept for a compact home that treats the garden as its largest room.',
 challenge:'Make a modest footprint feel generous and connected to the outdoors.',
 approach:'Wide sliding doors join the living space to a shaded deck. A simple rectangular plan keeps structure economical and circulation short.',
 materials:['Brick masonry','Timber decking','Clay tiles','Powder-coated aluminium'],green:['Shaded openings','Permeable paving','Rainwater recharge','Drought-tolerant garden'],
 spaces:['Garden deck','Living room','Kitchen and dining','Two bedrooms'],gallery:[img.hero,img.interior]}};
