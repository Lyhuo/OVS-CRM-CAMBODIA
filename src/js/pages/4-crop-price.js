/* Page: cropprice */
PAGES.push({id:'cropprice',grp:'Agri - Price and goods',nav:'Crop Price 2018-Present',logo:2,title:'Crop Price 2018-Present',sub:"Cambodia's crop price market (Riel/Kg). Each crop shows its last updated price; blank months show the last known price.",filters:['Month','Year'],gen:genCrop,
 cols:[{k:'Year'},{k:'Month'},...RICE.concat(OTH).map(c=>({k:c,num:true,render:null}))],
 render(h,rows){const ALL=RICE.concat(OTH),ord=r=>(+r.Year)*12+MONTHS.indexOf(r.Month),lab=o=>MONTHS[o%12]+' '+Math.floor(o/12),srt=rows.slice().sort((a,b)=>ord(a)-ord(b));
  const PC=['#d9a21a','#3a9a55','#2a9aa8','#d9642b','#7f62c0','#c4487f','#8fb12f','#6b7a86','#2f6fcf','#b8892a','#d9342b','#1a7fc0'],cc=Object.fromEntries(ALL.map((c,i)=>[c,PC[i%PC.length]]));
  const last=c=>{const w=srt.filter(r=>hasP(r,c));if(!w.length)return{none:true};const l=w[w.length-1],pv=w.length>1?w[w.length-2]:null,mx=ord(srt[srt.length-1]);return{p:+l[c],o:ord(l),fb:ord(l)<mx,d:pv?(+l[c]-+pv[c])/+pv[c]*100:null,mx}};
  const L=Object.fromEntries(ALL.map(c=>[c,last(c)])),mxo=srt.length?ord(srt[srt.length-1]):0;
  const lp=(r,c)=>{if(hasP(r,c))return null;const o=ord(r);let b=null;for(const q of srt){if(!hasP(q,c))continue;if(ord(q)<=o)b=q;else{if(!b)b=q;break}}return b?{p:+b[c],o:ord(b)}:null};
  const kp=c=>{const l=L[c];if(l.none)return kpi(c,'–','no price in view');const dl=l.d==null?'':` · ${l.d>=0?'▲':'▼'} ${Math.abs(l.d).toFixed(1)}%`;return kpi(c,fmt(l.p),`Riel/kg · ${lab(l.o)}${l.fb?' (earlier)':''}${dl}`)};
  const yrs=[...new Set(srt.map(r=>r.Year))].sort(),carry=c=>{let v=null;return yrs.map(y=>{const w=srt.filter(r=>+r.Year===+y&&hasP(r,c));if(w.length)v=+w[w.length-1][c];return v})};
  const lastBars=B=>barChart(B,[{name:'Last price (Riel/kg)',v:B.map(c=>L[c].none?0:L[c].p)}],{label:'Last price by crop',w:560,h:300});
  h.innerHTML=`<div class="ksec">${ic('wheat')}Rice varieties · last updated price</div><div class="kpis">${RICE.map(kp).join('')}</div>
  <div class="ksec">${ic('sprout')}Other crops · last updated price</div><div class="kpis">${OTH.map(kp).join('')}</div>
  <div class="grid g2">${panel('Rice varieties: last price',lastBars(RICE),null,srt.length?'Latest update '+lab(mxo):'')}${panel('Other crops: last price',lastBars(OTH),null,srt.length?'Latest update '+lab(mxo):'')}</div>
  ${panel('Rice price trend by year',lineChart(yrs.map(String),RICE.map(c=>({name:c,v:carry(c)})),{w:1100,h:300}),null,'last price in each year')}
  ${panel('Other crops price trend by year',lineChart(yrs.map(String),OTH.map(c=>({name:c,v:carry(c)})),{w:1100,h:300}),null,'last price in each year')}
  ${panel('Price records','','t1','Riel/kg · ↩ grey = last known price')}`;
  const cols=this.cols.map(c=>ALL.includes(c.k)?{k:c.k,num:true,render:r=>{if(hasP(r,c.k))return fmt(r[c.k]);const l=lp(r,c.k);return l?`<span class="fillp" title="No price on this record. Last known price from ${lab(l.o)}">${fmt(l.p)} <small>↩ ${MONTHS[l.o%12]} '${String(Math.floor(l.o/12)).slice(2)}</small></span>`:'<span style="color:var(--muted)">–</span>'}}:c);
  table($('#t1',h),cols,rows.slice().sort((a,b)=>ord(b)-ord(a)),{size:10});return ALL.map(c=>['Last '+c,L[c].none?'':Math.round(L[c].p)])}});
