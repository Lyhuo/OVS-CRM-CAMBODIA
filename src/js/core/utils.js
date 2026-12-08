/* Core helpers: DOM, formatting, months, random sample helpers */
const $=(s,e=document)=>e.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=n=>(n===''||n==null||isNaN(n))?'':Number(n).toLocaleString('en-US',{maximumFractionDigits:1});
const short=n=>Math.abs(n)>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,'')+'M':Math.abs(n)>=1e4?(n/1e3).toFixed(0)+'K':Math.abs(n)>=1e3?(n/1e3).toFixed(1).replace(/\.0$/,'')+'K':String(Math.round(n*10)/10);
const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const sum=(a,k)=>a.reduce((t,r)=>t+(+r[k]||0),0);
const avg=(a,k)=>{const v=a.filter(r=>r[k]!==''&&r[k]!=null&&!isNaN(r[k]));return v.length?sum(v,k)/v.length:0};
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
const pick=a=>a[Math.floor(rnd()*a.length)];
const ri=(a,b,step=1)=>Math.round((a+rnd()*(b-a))/step)*step;
const wpick=(it,w)=>{let r=rnd()*w.reduce((a,b)=>a+b,0);for(let i=0;i<it.length;i++){if((r-=w[i])<0)return it[i]}return it[it.length-1]};
const COL=['var(--s1)','var(--s2)','var(--s3)','var(--s4)','var(--s5)','var(--s6)'];
