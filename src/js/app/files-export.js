/* Toast, modal, file saving and the Export dialog */
/* ---------- Helpers: toast, modal, files ---------- */
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,3200)}
function modal(html){const o=document.createElement('div');o.className='ov';o.innerHTML=`<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
  const close=()=>{o.remove();removeEventListener('keydown',k)};const k=e=>{if(e.key==='Escape')close()};addEventListener('keydown',k);
  o.addEventListener('mousedown',e=>{if(e.target===o)close()});document.body.appendChild(o);o.querySelectorAll('[data-close]').forEach(b=>b.onclick=close);o.close=close;return o}
const plain=(p,rows)=>rows.map(r=>{const o={};p.cols.filter(c=>c.k!=='Status'&&c.k[0]!=='_').forEach(c=>o[c.k]=r[c.k]??'');return o});
const sheetName=s=>s.replace(/[\\/?*\[\]:]/g,' ').slice(0,31);
async function saveFile(name,data){try{const b=data instanceof Blob?data:new Blob([data],{type:/\.csv$/i.test(name)?'text/csv;charset=utf-8':/\.json$/i.test(name)?'application/json':'application/octet-stream'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Saved '+name);return true}catch(e){toast('Could not save: '+(e.message||e));return false}}
function toCSV(rows){if(!rows.length)return'';const k=Object.keys(rows[0]),q=v=>{v=String(v??'');return/[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};return'﻿'+[k.map(q).join(','),...rows.map(r=>k.map(c=>q(r[c])).join(','))].join('\n')}
async function doExport(scope,fmtKey){const p=cur(),stamp=new Date().toISOString().slice(0,10);
  if(scope==='book'){if(typeof XLSX==='undefined')return toast('Excel library did not load. Check your connection.');const wb=XLSX.utils.book_new();PAGES.forEach(pg=>XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(plain(pg,pg.rows)),sheetName(pg.nav)));
    return saveFile(`cambodia-agriculture-all-pages-${stamp}.xlsx`,XLSX.write(wb,{type:'array',bookType:'xlsx'}))}
  const rows=plain(p,scope==='view'?rowsFor(p):p.rows),base=`${p.id}-${scope==='view'?'filtered':'all'}-${stamp}`;
  if(!rows.length)return toast('No records to export for this view.');
  if(fmtKey==='csv')return saveFile(base+'.csv',toCSV(rows));
  if(fmtKey==='json')return saveFile(base+'.json',JSON.stringify(rows,null,2));
  if(typeof XLSX==='undefined')return toast('Excel library did not load. Use CSV instead.');
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(rows),sheetName(p.nav));return saveFile(base+'.xlsx',XLSX.write(wb,{type:'array',bookType:'xlsx'}))}

/* ---------- Export dialog ---------- */
$('#bEx').onclick=()=>{const p=cur(),n=rowsFor(p).length,o=modal(`<h3>Export data</h3><p>${esc(p.nav)}</p>
  <div class="fld"><label for="sc">What to export</label><select id="sc"><option value="view">Current view, with filters and search (${n} records)</option><option value="all">All records on this page (${p.rows.length})</option><option value="book">Every page, one Excel sheet each</option></select></div>
  <div class="row"><button class="btn pri" data-x="xlsx">Excel (.xlsx)</button><button class="btn" data-x="csv">CSV</button><button class="btn" data-x="json">JSON</button><span style="flex:1"></span><button class="btn" data-close>Close</button></div>`);
  o.querySelectorAll('[data-x]').forEach(b=>b.onclick=async()=>{if(await doExport($('#sc',o).value,b.dataset.x))o.close()})};
