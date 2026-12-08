/* Menu, hash routing and click handlers */
function renderNav(){let h='',g='';for(const p of PAGES){if(p.grp!==g){g=p.grp;h+=`<div class="grp">${esc(g)}</div>`}h+=`<a href="#${p.id}" style="--pa:${p.color}" ${p.id===S.page?'aria-current="page"':''}><span class="ni${p.logo?' lg':''}${p.logo===2?' wh':''}">${p.logo?`<img src="${LOGOS[p.logo]}" alt="">`:ic(p.icon)}</span>${esc(p.nav)}</a>`}
  $('#nav').innerHTML=`<div class="brand"><img class="blogo" src="assets/img/ovs-crm-logo.png" alt="OVS CRM Cambodia"><small>Cambodia · Agriculture Report</small></div>`+h+'<div class="acct" id="acct"></div>';renderAcct()}
addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(PAGES.some(p=>p.id===id)){S.page=id;renderNav();refresh()}});
$('#q').oninput=e=>{ST(S.page).q=e.target.value;renderView()};
$('#bRs').onclick=()=>{STATE[S.page]={q:'',f:{},from:'',to:''};refresh();toast('Filters reset')};
$('#view').addEventListener('click',e=>{const cb=e.target.closest('[data-crop]');if(cb){ST(S.page).crop=cb.dataset.crop;renderView();return}const sb=e.target.closest('[data-sort]');if(sb){ST(S.page).sort=sb.dataset.sort;renderView();return}const vb=e.target.closest('[data-svc]');if(vb){ST(S.page).svc=vb.dataset.svc;renderView();return}const lb=e.target.closest('[data-lvl]');if(lb){ST(S.page).lvl=lb.dataset.lvl;renderView();return}const b=e.target.closest('[data-f]');if(!b)return;const f=JSON.parse(b.dataset.f),st=ST(S.page),same=Object.entries(f).every(([k,v])=>st.f[k]===v);
  Object.entries(f).forEach(([k,v])=>st.f[k]=same?'':v);refresh()});
