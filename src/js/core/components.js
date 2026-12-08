/* Icons, KPI cards, panels and price helpers shared by the pages */
/* ---------- Page definitions ---------- */
const ICONS={
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>',
 auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6Z"/><path d="M9 12l2 2 4-4"/>',
 trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
 chat:'<path d="M4 5h16v11H9l-5 4Z"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 leaf:'<path d="M5 20c0-9 5-15 15-16 0 10-6 15-14 15"/><path d="M5 20c2-5 5-8 9-10"/>',
 tractor:'<circle cx="7" cy="16" r="4"/><circle cx="19" cy="18" r="2"/><path d="M11 16h6M3 12V6h6l2 4h4v6M15 10V5h2"/>',
 combine:'<circle cx="8" cy="17" r="3"/><circle cx="18" cy="18" r="2"/><path d="M3 14V8h9v6M12 8l4 2v6M3 11H1"/>',
 wheat:'<path d="M12 22V8"/><path d="M12 8c-3 0-4-2-4-4 3 0 4 2 4 4zM12 8c3 0 4-2 4-4-3 0-4 2-4 4zM12 14c-3 0-4-2-4-4 3 0 4 2 4 4zM12 14c3 0 4-2 4-4-3 0-4 2-4 4zM12 20c-3 0-4-2-4-4 3 0 4 2 4 4zM12 20c3 0 4-2 4-4-3 0-4 2-4 4z"/>',
 pin:'<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2.2.6 3.5 2.4 3.5 5.5"/>',
 sprout:'<path d="M12 21v-9"/><path d="M12 12C12 8 9 6 4 6c0 4 3 6 8 6zM12 14c0-3 2.5-5 7-5 0 3-2.5 5-7 5z"/>',
 fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3M7 8h4"/>',
 flask:'<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7.5 14h9"/>',
 map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
 phone:'<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
 droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
 waves:'<path d="M3 8c2 0 2-2 4.5-2S10 8 12 8s2-2 4.5-2S19 8 21 8M3 14c2 0 2-2 4.5-2S10 14 12 14s2-2 4.5-2S19 14 21 14M3 20c2 0 2-2 4.5-2S10 20 12 20s2-2 4.5-2S19 20 21 20"/>',
 database:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
 coins:'<circle cx="12" cy="12" r="8.5"/><path d="M14.5 9.2c-.6-.8-1.5-1.2-2.5-1.2-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1 0-2-.4-2.5-1.2M12 6.5V8M12 16v1.5"/>',
 chart:'<path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3"/>',
 pie:'<path d="M12 3v9h9"/><path d="M20.5 15A9 9 0 1 1 9 3.5"/>',
 list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
 alert:'<path d="M12 3 2 20h20zM12 10v4M12 17h.01"/>',
 upload:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
 download:'<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
 reset:'<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4h4"/>',corn:'<path d="M12 3c2.2 2 3.2 5 3.2 8.2S14 17.5 12 21c-2-3.5-3.2-6.6-3.2-9.8S9.800 5 12 3zM8.8 9h6.4M8.8 13h6.4M12 3v18"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||ICONS.chart}</svg>`;
const kicon=l=>/combine/i.test(l)?'combine':/tractor|harrow|plow|axle|season/i.test(l)?'tractor':/record/i.test(l)?'database':/warning/i.test(l)?'alert':/water|level|station/i.test(l)?'droplet':/area|hectare|province|crop types|largest/i.test(l)?'map':/diesel|regular|super/i.test(l)?'fuel':/dap|urea|npk/i.test(l)?'flask':/rice|cassava|cashew|maize|bean|mango|phka|romdoul|sen kra|^om$|^ir$|normal|rubber/i.test(l)?'sprout':'coins';
const kinner=(l,v,s)=>`<span class="ki">${ic(kicon(l))}</span><span class="kt"><span class="l">${esc(l)}</span><span class="v">${esc(v)}</span>${s?`<span class="s">${esc(s)}</span>`:''}</span>`;
const kpi=(l,v,s='',f=null,on=false)=>f?`<button class="kpi${on?' on':''}" data-f='${esc(JSON.stringify(f))}'>${kinner(l,v,s)}</button>`:`<div class="kpi">${kinner(l,v,s)}</div>`;
const picon=(t,id)=>id?'list':/tractor/i.test(t)?'tractor':/combine/i.test(t)?'combine':/records per/i.test(t)?'chart':/map/i.test(t)?'map':/status|warning/i.test(t)?'alert':/share|by crop|donut/i.test(t)?'pie':'chart';
const panel=(t,b,id,x)=>`<section class="panel"><h2><span class="pi">${ic(picon(t,id))}</span>${esc(t)}${x?`<span class="pc">${esc(x)}</span>`:''}</h2>${id?`<div id="${id}"></div>`:`<div class="in">${b}</div>`}</section>`;
const loc=[{k:'Province'},{k:'District'},{k:'Commune'},{k:'Village'}];
const byMonth=(rows,key)=>{const m={};rows.forEach(r=>{const k=r[key].slice(0,7);m[k]=(m[k]||0)+U(r)});const ks=Object.keys(m).sort();return{ks,v:ks.map(k=>m[k])}};
const num=(k,label)=>({k,label:label||k,num:true});
const rangeAvg=(rows,keys)=>keys.map(k=>avg(rows,k));

/* ---- Crop price helpers: latest price per area, falling back to earlier dates when blank ---- */
const CROPS=[{k:'Price Of Rice',n:'Rice',c:'#d9a21a',i:'wheat'},{k:'Price Cassava Freshen',n:'Cassava fresh',c:'#3a9a55',i:'sprout'},{k:'Price Cassava Dried',n:'Cassava dried',c:'#8a7350',i:'sprout'},{k:'Price of Cashew Nut',n:'Cashew nut',c:'#d9642b',i:'leaf'},{k:'Price Of Mize',n:'Maize',c:'#8fb12f',i:'corn'},{k:'Price Of Rubber',n:'Rubber',c:'#6b7a86',i:'droplet'}];
const hasP=(r,k)=>r[k]!==''&&r[k]!=null&&!isNaN(r[k]);
const dd=s=>{const[y,m,d]=String(s).split('-');return `${+d} ${MONTHS[+m-1]} ${y}`},dsh=s=>{const[y,m,d]=String(s).split('-');return `${+d} ${MONTHS[+m-1]}`};
function pstat(R,k,dk='Timestamp'){const last=R.reduce((m,r)=>r[dk]>m?r[dk]:m,''),w=R.filter(r=>hasP(r,k));if(!w.length)return{none:true,last,n:0};
  const d=w.reduce((m,r)=>r[dk]>m?r[dk]:m,''),at=w.filter(r=>r[dk]===d);
  return{p:at.reduce((t,r)=>t+ +r[k],0)/at.length,d,n:w.length,nd:at.length,last,fb:d<last,avg:w.reduce((t,r)=>t+ +r[k],0)/w.length}}
const LOGO='assets/img/kubota-logo.png';
const LOGO2='assets/img/crop-logo.png';
const LOGOS={1:LOGO,2:LOGO2};

/* Every page registers itself here from src/js/pages/*.js */
const PAGES=[];
