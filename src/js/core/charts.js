/* SVG chart builders: bar, line, donut, level chart */
/* ---------- Charts (SVG strings) ---------- */
function nice(x){const p=Math.pow(10,Math.floor(Math.log10(x||1))),m=x/p;return(m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*p}
function scale(lo,hi){if(hi===lo)hi=lo+1;const st=nice((hi-lo)/4);lo=Math.floor(lo/st)*st;hi=Math.ceil(hi/st)*st;const t=[];for(let v=lo;v<=hi+st/2;v+=st)t.push(v);return{lo,hi,t}}
function legend(s){return s.length>1?`<div class="lg">${s.map((x,i)=>`<span><i style="background:${x.c||COL[i%6]}"></i>${esc(x.name)}</span>`).join('')}</div>`:''}
function frame(sc,W,H,L,T,B,cats,pw,xs){let g='';const ph=H-T-B;
  for(const v of sc.t){const y=T+ph-(v-sc.lo)/(sc.hi-sc.lo)*ph;g+=`<line x1="${L}" x2="${W-8}" y1="${y}" y2="${y}" stroke="var(--line)"/><text x="${L-6}" y="${y+4}" text-anchor="end">${short(v)}</text>`}
  const k=Math.ceil(cats.length/Math.floor(pw/42));cats.forEach((c,i)=>{if(i%k===0)g+=`<text x="${xs(i)}" y="${H-8}" text-anchor="middle">${esc(c)}</text>`});return g}
function barChart(cats,series,o={}){if(!cats.length)return'<div class="empty">No data for the current filter.</div>';
  const W=o.w||680,H=o.h||270,L=46,T=10,B=26,pw=W-L-8,ph=H-T-B,all=series.flatMap(s=>s.v),sc=scale(0,Math.max(...all,1));
  const gw=pw/cats.length,bw=Math.min(26,gw*.8/series.length),xs=i=>L+gw*i+gw/2;let g=frame(sc,W,H,L,T,B,cats,pw,xs);
  const lab=cats.length*series.length<=24;
  series.forEach((s,j)=>s.v.forEach((v,i)=>{const h=(v-sc.lo)/(sc.hi-sc.lo)*ph,x=xs(i)-bw*series.length/2+j*bw,y=T+ph-h;
    g+=`<rect x="${x}" y="${y}" width="${bw-1}" height="${Math.max(h,0)}" rx="2" fill="${s.c||COL[j%6]}"><title>${esc(cats[i])} · ${esc(s.name)}: ${fmt(v)}</title></rect>`;
    if(lab)g+=`<text class="v" x="${x+bw/2}" y="${y-3}" text-anchor="middle" style="font-size:10px">${short(v)}</text>`}));
  return legend(series)+`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label||'Bar chart')}">${g}</svg>`}
function lineChart(cats,series,o={}){if(!cats.length)return'<div class="empty">No data for the current filter.</div>';
  const W=o.w||680,H=o.h||270,L=46,T=12,B=26,pw=W-L-14,ph=H-T-B,all=series.flatMap(s=>s.v),sc=scale(Math.min(...all)*(o.zero?0:.92),Math.max(...all));
  const xs=i=>L+8+(cats.length>1?i*(pw-8)/(cats.length-1):pw/2),ys=v=>T+ph-(v-sc.lo)/(sc.hi-sc.lo)*ph;let g=frame(sc,W,H,L,T,B,cats,pw,xs);
  series.forEach((s,j)=>{const c=s.c||COL[j%6];g+=`<polyline fill="none" stroke="${c}" stroke-width="2" points="${s.v.map((v,i)=>xs(i)+','+ys(v)).join(' ')}"/>`;
    s.v.forEach((v,i)=>{const last=i===s.v.length-1;g+=`<circle cx="${xs(i)}" cy="${ys(v)}" r="${last?4:2.5}" fill="${c}"><title>${esc(cats[i])} · ${esc(s.name)}: ${fmt(v)}</title></circle>`});
    const e=s.v.length-1;if(e>=0)g+=`<text class="v" x="${xs(e)}" y="${ys(s.v[e])-8}" text-anchor="end" style="font-size:10px">${short(s.v[e])}</text>`});
  return legend(series)+`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label||'Line chart')}">${g}</svg>`}
function donut(items,o={}){items=items.filter(i=>i.v>0);const tot=items.reduce((a,b)=>a+b.v,0);if(!tot)return'<div class="empty">No data for the current filter.</div>';
  const R=90,r=60,C=110,n=items.length,gp=n>1?.05:0;let a0=-Math.PI/2,g=`<circle cx="${C}" cy="${C}" r="${R+9}" fill="none" stroke="var(--line)" stroke-dasharray="1.5 5" stroke-linecap="round"/><circle cx="${C}" cy="${C}" r="${r-8}" fill="color-mix(in srgb,var(--pa) 8%,transparent)"/>`;
  items.forEach((it,i)=>{const c=it.c||COL[i%6],a1=a0+it.v/tot*Math.PI*2;
    if(n===1)g+=`<circle cx="${C}" cy="${C}" r="${(R+r)/2}" fill="none" stroke="${c}" stroke-width="${R-r}"><title>${esc(it.name)}: ${fmt(it.v)} (100%)</title></circle>`;
    else{const s=a0+gp/2,e=Math.max(a1-gp/2,s+.04),p=(a,rr)=>`${(C+rr*Math.cos(a)).toFixed(2)} ${(C+rr*Math.sin(a)).toFixed(2)}`,big=e-s>Math.PI?1:0;
      g+=`<path d="M${p(s,R)} A${R} ${R} 0 ${big} 1 ${p(e,R)} L${p(e,r)} A${r} ${r} 0 ${big} 0 ${p(s,r)}Z" fill="${c}" stroke="var(--panel)" stroke-width="1.5" stroke-linejoin="round"><title>${esc(it.name)}: ${fmt(it.v)} (${(it.v/tot*100).toFixed(1)}%)</title></path>`}a0=a1});
  g+=`<text class="v" x="${C}" y="${C+4}" text-anchor="middle" style="font-size:30px;font-weight:700;font-family:var(--f-head)">${esc(o.center||short(tot))}</text><text x="${C}" y="${C+24}" text-anchor="middle" style="font-size:12px">${esc(o.sub||'total')}</text>`;
  return`<div class="dn"><svg viewBox="0 0 220 220" role="img" aria-label="${esc(o.label||'Donut chart')}">${g}</svg>
  <div class="dl">${items.map((it,i)=>{const c=it.c||COL[i%6],pc=it.v/tot*100;return`<div class="dr"><div class="dh"><i style="background:${c}"></i><span>${esc(it.name)}</span><b>${pc.toFixed(1)}%</b></div><div class="db"><u style="width:${Math.max(pc,2)}%;background:${c}"></u></div><small>${fmt(it.v)} of ${fmt(tot)}</small></div>`}).join('')}</div></div>`}
function levelChart(cats,vals,lims){if(!cats.length)return'<div class="empty">No data for the current filter.</div>';
  const W=1100,H=380,L=100,T=18,B=112,pw=W-L-12,all=vals.concat(lims),sc=scale(Math.min(0,...all),Math.max(...all)),ph=H-T-B;
  const gw=pw/cats.length,bw=Math.min(34,gw*.58),xs=i=>L+gw*i+gw/2,ys=v=>T+ph-(v-sc.lo)/(sc.hi-sc.lo)*ph;let g='';
  sc.t.forEach(v=>{const y=ys(v);g+=`<line x1="${L}" x2="${W-12}" y1="${y}" y2="${y}" stroke="${v===0?'var(--muted)':'var(--line)'}"${v===0?'':' stroke-dasharray="3 4"'}/><text x="${L-8}" y="${y+4}" text-anchor="end">${short(v)}</text>`});
  cats.forEach((c,i)=>{const v=vals[i],l=lims[i],over=v>l,y0=ys(0),y1=ys(v),col=over?'var(--s4)':'var(--s3)',x=xs(i);
    g+=`<rect x="${x-bw/2}" y="${Math.min(y0,y1)}" width="${bw}" height="${Math.max(Math.abs(y0-y1),1)}" rx="5" fill="${col}" fill-opacity=".88"><title>${esc(c)}: ${fmt(v)} m (warning at ${fmt(l)} m)</title></rect>`;
    g+=`<line x1="${x-bw/2-5}" x2="${x+bw/2+5}" y1="${ys(l)}" y2="${ys(l)}" stroke="var(--s2)" stroke-width="3" stroke-linecap="round"><title>Warning level ${fmt(l)} m</title></line>`;
    g+=`<text class="v" x="${x}" y="${v>=0?y1-7:y1+15}" text-anchor="middle" style="font-size:11px;font-weight:600">${fmt(v)}</text>`;
    g+=`<text x="${x+4}" y="${H-B+16}" text-anchor="end" transform="rotate(-38 ${x+4} ${H-B+16})">${esc(c)}</text>`});
  return`<div class="lg"><span><i style="background:var(--s3)"></i>Water level</span><span><i style="background:var(--s4)"></i>Over warning level</span><span><i style="background:var(--s2);height:4px;width:16px;border-radius:2px;vertical-align:middle"></i>Warning level</span></div><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Water level against warning level by station">${g}</svg>`}
const stLabel=s=>{const t=x=>x.length>24?x.slice(0,23)+'…':x;const m=s.match(/^(.*?)\s*\((.*)\)/);return t(m?m[1].replace(/ River| Canal/,'')+' · '+m[2].replace(/ City| Structure| Station/,''):s)};
