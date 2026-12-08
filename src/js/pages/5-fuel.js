/* Page: fuel */
PAGES.push({id:'fuel',grp:'Agri - Price and goods',nav:'Fuel Price 2022-2025',title:'Fuel Price 2022-2025',sub:"Cambodia's diesel, regular and super fuel market price (Riel / L).",filters:['Month','Year'],gen:genFuel,
 cols:[{k:'Year'},{k:'Month'},num('Diesel'),num('Regular'),num('Super')],
 render(h,rows){const F=['Diesel','Regular','Super'],ys=[...new Set(rows.map(r=>r.Year))].sort(),ms=MONTHS.filter(m=>rows.some(r=>r.Month===m));
  h.innerHTML=`<div class="kpis">${F.map(f=>kpi(f,fmt(avg(rows,f)),'avg Riel / L')).join('')}</div><div class="grid g2">${panel('Average price by year',barChart(ys.map(String),F.map(f=>({name:f,v:ys.map(y=>avg(rows.filter(r=>r.Year===y),f))}))))}${panel('Average price by month',lineChart(ms,F.map(f=>({name:f,v:ms.map(m=>avg(rows.filter(r=>r.Month===m),f))}))))}</div>${panel('Price records','','t1')}`;
  table($('#t1',h),this.cols,rows,{size:10});return F.map(f=>['Avg '+f,Math.round(avg(rows,f))])}});
