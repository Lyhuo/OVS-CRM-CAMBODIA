/* Page: area */
PAGES.push({id:'area',grp:'Agri - Price and goods',nav:'Agri-Cultivated Area 2024',title:'Agri-Cultivated Area 2024',sub:'Hectares and type of crop in Cambodia within 2024.',filters:['Crop','Province'],gen:genArea,
 cols:[{k:'Province'},{k:'Crop'},num('Area (ha)'),num('Lat'),num('Lng')],
 render(h,rows){const bp={};rows.forEach(r=>{(bp[r.Province]=bp[r.Province]||{name:r.Province,v:0,lat:+r.Lat,lng:+r.Lng}).v+=+r['Area (ha)']||0});const P=Object.values(bp).sort((a,b)=>b.v-a.v),
   bc={};rows.forEach(r=>bc[r.Crop]=(bc[r.Crop]||0)+(+r['Area (ha)']||0));const top=P[0];
  h.innerHTML=`<div class="kpis">${kpi('Total area',fmt(sum(rows,'Area (ha)')),'hectares')}${kpi('Provinces',P.length)}${kpi('Crop types',Object.keys(bc).length)}${kpi('Largest province',top?top.name:'-',top?fmt(top.v)+' ha':'')}</div>
  <div class="grid g2">${panel('Map by province',geo(P.map(p=>({...p}))))}<div class="grid">${panel('Top 10 provinces (ha)',barChart(P.slice(0,10).map(p=>p.name.slice(0,9)),[{name:'Hectares',v:P.slice(0,10).map(p=>p.v)}],{h:230}))}${panel('Area by crop',donut(Object.entries(bc).map(([name,v])=>({name,v})),{sub:'hectares'}))}</div></div>${panel('Area records','','t1')}`;
  table($('#t1',h),this.cols,rows,{size:10});return[['Total hectares',sum(rows,'Area (ha)')],['Provinces',P.length],['Largest province',top?top.name:'-']]}});
