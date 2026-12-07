/* Data table: sorting, paging, heat colors, admin edit buttons */
/* ---------- Tables ---------- */
function table(host,cols,rows,o={}){const st={pg:0,sort:o.sort||null,dir:o.dir||1},PS=o.size||12,PG=cur(),ed=IS_ADMIN()&&o.edit!==false&&PG.id!=='cases'&&rows.length>0&&(()=>{const set=new Set(PG.rows);return rows.every(r=>set.has(r))})();
  const heat={};(o.heat||[]).forEach(k=>{const v=rows.map(r=>+r[k]).filter(x=>!isNaN(x)&&x!=='');heat[k]=[Math.min(...v),Math.max(...v)]});
  function draw(){let rs=rows.slice();if(st.sort){const k=st.sort;rs.sort((a,b)=>{const x=a[k],y=b[k];return(typeof x==='number'&&typeof y==='number'?x-y:String(x??'').localeCompare(String(y??'')))*st.dir})}
    const pages=Math.max(1,Math.ceil(rs.length/PS));st.pg=Math.min(st.pg,pages-1);const s=st.pg*PS,sl=rs.slice(s,s+PS);
    host.innerHTML=`<div class="tw"><table><thead><tr><th class="n" style="text-align:right">#</th>${cols.map(c=>`<th class="${c.num?'n':''}" data-k="${esc(c.k)}">${esc(c.label||c.k)}${st.sort===c.k?(st.dir>0?' ▲':' ▼'):''}</th>`).join('')}${ed?'<th></th>':''}</tr></thead><tbody>${
      sl.length?sl.map((r,i)=>`<tr><td class="n" style="color:var(--muted)">${s+i+1}</td>${cols.map(c=>{let v=r[c.k],h='';
        if(heat[c.k]&&v!==''&&v!=null){const[a,b]=heat[c.k],p=b>a?(v-a)/(b-a):0;h=` style="background:color-mix(in srgb,var(--heat) ${Math.round(p*55)}%,transparent)"`}
        return`<td class="${c.num?'n':''}"${h}>${c.render?c.render(r):c.num?fmt(v):esc(v)}</td>`}).join('')}${ed?`<td class="ract"><button data-re="${rows.indexOf(r)}" title="Edit record" aria-label="Edit record">${ic('edit')}</button><button data-rx="${rows.indexOf(r)}" title="Delete record" aria-label="Delete record">${ic('trash')}</button></td>`:''}</tr>`).join(''):`<tr><td colspan="${cols.length+2}" class="empty">No records match the current search and filters.</td></tr>`}</tbody></table></div>
      <div class="pg"><span>${rs.length?s+1:0} – ${Math.min(s+PS,rs.length)} / ${rs.length}</span><button data-p="-1" ${st.pg===0?'disabled':''} aria-label="Previous page">‹</button><button data-p="1" ${st.pg>=pages-1?'disabled':''} aria-label="Next page">›</button></div>`;
    if(ed)host.onclick=e=>{const b=e.target.closest('[data-re],[data-rx]');if(!b)return;const r=rows[+(b.dataset.re??b.dataset.rx)];if(!r)return;if(b.dataset.re!=null)recForm(PG,r);else recDel(PG,r)};
    host.querySelectorAll('th[data-k]').forEach(th=>th.onclick=()=>{const k=th.dataset.k;st.dir=st.sort===k?-st.dir:1;st.sort=k;draw()});
    host.querySelectorAll('.pg button').forEach(b=>b.onclick=()=>{st.pg+=+b.dataset.p;draw()})}
  draw()}
