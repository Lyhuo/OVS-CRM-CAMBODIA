/* Upload dialog: Excel, CSV or JSON into the current page */
/* ---------- Upload ---------- */
function coerce(p,raw){const map={};p.cols.filter(c=>c.k!=='Status'&&c.k[0]!=='_').forEach(c=>{map[c.k.toLowerCase()]=c;if(c.label)map[c.label.toLowerCase()]=c});Object.entries(p.alias||{}).forEach(([a,k])=>{const c=p.cols.find(x=>x.k===k);if(c)map[a]=c});
  const hdr=Object.keys(raw[0]||{}),hit=hdr.filter(h=>map[String(h).trim().toLowerCase()]);if(!hit.length)return{error:'No column headers matched this page. Download the template to see the expected columns.'};
  const rows=raw.map(r=>{const o={};p.cols.filter(c=>c.k!=='Status'&&c.k[0]!=='_').forEach(c=>o[c.k]='');
    hit.forEach(h=>{const c=map[String(h).trim().toLowerCase()];let v=r[h];
      if(v instanceof Date)v=new Date(v.getTime()-v.getTimezoneOffset()*6e4).toISOString().slice(0,10);else if(c.num){const x=parseFloat(String(v).replace(/,/g,''));v=v===''||isNaN(x)?'':x}
      else if(c.k===p.date)v=String(v).slice(0,10);
      else if(c.k==='Month'&&!isNaN(v)&&v!=='')v=MONTHS[(+v-1)%12];else if(c.k==='Year')v=Number(v)||v;else v=String(v).trim();o[c.k]=v});return o}).filter(o=>Object.values(o).some(v=>v!==''));
  return{rows,matched:hit.length,total:p.cols.filter(c=>c.k!=='Status'&&c.k[0]!=='_').length}}
$('#bUp').onclick=()=>{if(!IS_ADMIN())return toast('Only admins can upload data.');const p=cur(),o=modal(`<h3>Upload data</h3><p>Load an Excel (.xlsx, .xls), CSV or JSON file into <b>${esc(p.nav)}</b>. Columns are matched by header name.</p>
  <label class="drop" id="dz" for="fi">Drop a file here or click to choose<input id="fi" type="file" accept=".xlsx,.xls,.csv,.json" hidden></label>
  <div class="row"><label><input type="radio" name="md" value="replace" checked> Replace current data</label><label><input type="radio" name="md" value="append"> Add to current data</label></div>
  <div class="row"><button class="btn" id="tpl">Download template</button><span style="flex:1"></span><button class="btn" data-close>Close</button></div><div id="us" class="foot"></div>`);
  const go=async f=>{if(!f)return;const us=$('#us',o);us.textContent='Reading '+f.name+'…';
    try{let raw;if(/\.json$/i.test(f.name)){raw=JSON.parse(await f.text());if(!Array.isArray(raw))throw Error('JSON must be an array of records.')}
      else{if(typeof XLSX==='undefined')throw Error('Excel library did not load. Check your connection.');const wb=XLSX.read(await f.arrayBuffer(),{type:'array',cellDates:true});raw=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:''})}
      if(!raw.length)throw Error('The file has no rows.');const r=coerce(p,raw);if(r.error)throw Error(r.error);
      p.srcName=f.name;p.syncAt=new Date();if(p.fix)r.rows=r.rows.map(p.fix);p.rows=$('input[name=md]:checked',o).value==='append'?p.rows.concat(r.rows):r.rows;STATE[p.id]={q:'',f:{},from:'',to:''};DC(p);refresh();
      toast(`Loaded ${r.rows.length} rows, ${r.matched} of ${r.total} columns matched`);o.close()}catch(e){us.textContent='Could not load: '+e.message}};
  $('#fi',o).onchange=e=>go(e.target.files[0]);const dz=$('#dz',o);
  ['dragenter','dragover'].forEach(t=>dz.addEventListener(t,e=>{e.preventDefault();dz.classList.add('over')}));['dragleave','drop'].forEach(t=>dz.addEventListener(t,e=>{e.preventDefault();dz.classList.remove('over')}));
  dz.addEventListener('drop',e=>go(e.dataTransfer.files[0]));
  $('#tpl',o).onclick=()=>saveFile(`${p.id}-template.csv`,toCSV(plain(p,p.rows.slice(0,3))))};
