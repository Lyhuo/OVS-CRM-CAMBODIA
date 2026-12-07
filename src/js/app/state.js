/* Page defaults, state, filters and the main render loop */
const META={usage:['pin','#1f7a5c'],hiring:['users','#c77d0a'],yield:['wheat','#5f8f1f'],cropprice:['sprout','#0f8b8d'],fuel:['fuel','#e2622b'],fertilizer:['flask','#7a5bb5'],area:['map','#2e9e5b'],kapp:['phone','#e9730c'],water:['waves','#2478c4'],cases:['mail','#0a63c9']};
PAGES.forEach(p=>{p.rows=p.gen();[p.icon,p.color]=META[p.id]});

/* ---------- State, filters ---------- */
const STATE={};const cur=()=>PAGES.find(p=>p.id===S.page)||PAGES[0];
const S={page:(location.hash||'').slice(1)};if(!PAGES.some(p=>p.id===S.page))S.page='usage';
const ST=id=>STATE[id]=STATE[id]||{q:'',f:{},from:'',to:''};
function rowsFor(p,ignore=[],useSearch=true){const st=ST(p.id);let r=p.rows;
  for(const[k,v]of Object.entries(st.f))if(v&&!ignore.includes(k))r=r.filter(x=>String(x[k])===v);
  if(p.date){if(st.from)r=r.filter(x=>String(x[p.date])>=st.from);if(st.to)r=r.filter(x=>String(x[p.date])<=st.to)}
  if(useSearch&&st.q){const q=st.q.toLowerCase();r=r.filter(x=>p.cols.some(c=>String(x[c.k]??'').toLowerCase().includes(q)))}return r}
let lastKpis=[];
function renderView(){const p=cur(),st=ST(p.id);const rows=rowsFor(p);
  $('.app').style.setProperty('--pa',p.color);$('.app').classList.toggle('ocase',p.id==='cases');$('#hico').className='hico'+(p.logo?' lg':'')+(p.logo===2?' wh':'');$('#hico').innerHTML=p.logo?`<img src="${LOGOS[p.logo]}" alt="Logo">`:ic(p.icon);$('#hbg').innerHTML=ic(p.icon);
  $('#ttl').textContent=p.title;$('#sub').textContent=p.sub;document.title='Cambodia Agriculture Report';
  lastKpis=p.render($('#view'),rows,{st,ignoring:ig=>rowsFor(p,ig)})||[];
  {let ab=$('#bAdd');if(ab)ab.remove();if(IS_ADMIN()&&p.id!=='cases'){ab=document.createElement('button');ab.className='btn';ab.id='bAdd';ab.innerHTML=ic('plus')+'Add record';ab.onclick=()=>recForm(p,null);$('#bUp').before(ab)}}
  $('#foot').textContent=`${rows.length} of ${p.rows.length} records shown · ${p.src||('Sample data loaded '+new Date().toLocaleString())} · Use Upload to load your own Excel or CSV file.`}
function renderBar(){const p=cur(),st=ST(p.id);$('#q').value=st.q;
  const opt=k=>{let v=[...new Set(rowsFor(p,[k],false).map(r=>r[k]))].filter(x=>x!==''&&x!=null);return k==='Month'?v.sort((a,b)=>MONTHS.indexOf(a)-MONTHS.indexOf(b)):k==='Year'?v.sort((a,b)=>b-a):v.sort()};
  let h=p.filters.map(k=>`<div class="fld"><label for="f_${k}">${esc((p.fl&&p.fl[k])||k)}</label><select id="f_${k}" data-k="${esc(k)}"><option value="">All</option>${opt(k).map(o=>`<option ${String(o)===st.f[k]?'selected':''}>${esc(o)}</option>`).join('')}</select></div>`).join('');
  if(p.date)h+=`<div class="fld"><label for="d1">From</label><input id="d1" type="date" value="${st.from}"></div><div class="fld"><label for="d2">To</label><input id="d2" type="date" value="${st.to}"></div>`;
  if(p.date)h+=`<div class="fld"><label>Quick range</label><div class="seg">${[['30','30 days'],['90','3 months'],['180','6 months'],['0','All dates']].map(([d,l])=>`<button data-pr="${d}">${l}</button>`).join('')}</div></div>`;
  $('#flt').innerHTML=h;
  $('#flt').querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>{const mx=p.rows.reduce((m,r)=>String(r[p.date])>m?String(r[p.date]):m,''),n=+b.dataset.pr;st.from=n&&mx?iso(new Date(Date.parse(mx)-n*864e5)):'';st.to='';refresh()});
  $('#flt').querySelectorAll('select').forEach(s=>s.onchange=()=>{st.f[s.dataset.k]=s.value;refresh()});
  if(p.date){$('#d1').onchange=e=>{st.from=e.target.value;refresh()};$('#d2').onchange=e=>{st.to=e.target.value;refresh()}}}
function refresh(){renderBar();renderView()}
