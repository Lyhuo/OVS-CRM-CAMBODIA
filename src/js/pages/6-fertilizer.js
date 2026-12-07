/* Page: fertilizer */
PAGES.push({id:'fertilizer',grp:'Agri - Price and goods',nav:'Fertilizer Price 2023-2026',title:'Fertilizer Price 2023-2026',sub:'Price of fertilizer per 50 kg pack (USD).',filters:['Month','Year'],gen:genFert,
 cols:[{k:'Year'},{k:'Month'},num('DAP'),num('Urea 46'),num('NPK')],
 render(h,rows){const F=['DAP','Urea 46','NPK'],ys=[...new Set(rows.map(r=>r.Year))].sort(),ms=MONTHS.filter(m=>rows.some(r=>r.Month===m));
  h.innerHTML=`<div class="kpis">${F.map(f=>kpi(f,'$'+fmt(avg(rows,f)),'avg per 50 kg')).join('')}</div><div class="grid g2">${panel('Average by year',barChart(ys.map(String),F.map(f=>({name:f,v:ys.map(y=>avg(rows.filter(r=>r.Year===y),f))}))))}${panel('Share of average price',donut(F.map(f=>({name:f,v:avg(rows,f)})),{center:'$'+fmt(F.reduce((t,f)=>t+avg(rows,f),0)),sub:'combined avg'}))}</div>${panel('Average by month',lineChart(ms,F.map(f=>({name:f,v:ms.map(m=>avg(rows.filter(r=>r.Month===m),f))})),{w:1100,h:300}))}${panel('Price records','','t1')}`;
  table($('#t1',h),this.cols,rows,{size:10});return F.map(f=>['Avg '+f+' (USD)',avg(rows,f).toFixed(1)])}});
