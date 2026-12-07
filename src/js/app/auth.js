/* Theme switch, Firebase sign-in screens, roles and Manage users */
/* ---------- Theme, sign-in and roles ---------- */
const AUTH={signed:false,email:'',name:'',avatar:'',uid:null,canEdit:false,roles:{},db:null,user:null,preview:false};
AUTH.role=AUTH.preview?'admin':'guest';
const IS_ADMIN=()=>AUTH.role==='admin';
let DC=p=>{};/* data-change hook: the GitHub build saves the page's records to Firebase here */
let THEME='auto';try{THEME=localStorage.getItem('oc-theme')||'auto'}catch(e){}
function setTheme(t){THEME=t;const r=document.documentElement;if(t==='auto')r.removeAttribute('data-theme');else r.setAttribute('data-theme',t);try{localStorage.setItem('oc-theme',t)}catch(e){}renderAcct()}
function computeRole(){return AUTH.siteRole||'guest'}
function applyRole(){const r=computeRole(),ch=r!==AUTH.role;AUTH.role=r;const up=$('#bUp');if(up)up.style.display=IS_ADMIN()?'':'none';renderAcct();if(ch)refresh()}
function renderAcct(){const a=$('#acct');if(!a)return;const r=AUTH.role,nm=AUTH.name||AUTH.email||(AUTH.preview?'Preview':'Guest');
  a.innerHTML=`<div class="who"><img alt="" src="${esc(AUTH.avatar||'data:image/svg+xml,'+encodeURIComponent('<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 32 32\'><rect width=\'32\' height=\'32\' fill=\'#9aa8b5\'/><circle cx=\'16\' cy=\'13\' r=\'6\' fill=\'#fff\'/><path d=\'M4 30c2-8 22-8 24 0\' fill=\'#fff\'/></svg>'))}"><div><b>${esc(nm)}</b><small>${esc(AUTH.email||(AUTH.signed?'Signed in':'Not signed in'))}</small></div><span class="role r-${r}">${r}</span></div>
  <div class="tgl" role="group" aria-label="Theme">${[['light','sun','Light'],['dark','moon','Dark'],['auto','auto','Auto']].map(([k,i,l])=>`<button data-th="${k}" class="${THEME===k?'on':''}" aria-pressed="${THEME===k}">${ic(i)}${l}</button>`).join('')}</div>
  ${IS_ADMIN()?'<button class="mu" id="bUsers">Manage users</button>':''}<button class="mu" id="bOut">Sign out</button>
  <div class="note">${r==='admin'?'Admin: you can add, edit, delete and upload on every page.':r==='viewer'?'Viewer: read-only. Ask an admin for edit access.':'Read-only.'}</div>`;
  a.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>setTheme(b.dataset.th));
  const u=$('#bUsers',a);if(u)u.onclick=usersModal;const g=$('#bOut',a);if(g)g.onclick=async()=>{try{await (await FBready).signOut()}catch(e){}location.reload()}}
const FBready=new Promise(r=>{window.__fbres=r});
const FERR=c=>({'auth/invalid-credential':'Wrong email or password.','auth/invalid-login-credentials':'Wrong email or password.','auth/invalid-email':'That email address is not valid.','auth/user-not-found':'No account with this email.','auth/wrong-password':'Wrong email or password.','auth/email-already-in-use':'An account with this email already exists. Sign in instead.','auth/weak-password':'Use a password with at least 6 characters.','auth/too-many-requests':'Too many attempts. Try again later.','auth/network-request-failed':'Network problem. Check your connection.','auth/operation-not-allowed':'Email sign-in is not turned on in Firebase yet.','auth/unauthorized-domain':'This website address is not in the Firebase authorized domains.','permission-denied':'Your account is not allowed to read this data yet.'}[c]||'Something went wrong ('+c+').');
/* ---------- Animated sign-in screen ---------- */
const GI=n=>`<svg class="gic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${({
  mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3.5 7 8.5 6 8.5-6"/>',
  lock:'<rect x="4" y="10.5" width="16" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4.5 14.5-4.5 16 0"/>',
  eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff:'<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.2 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4-.8"/>',
  pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  trend:'<path d="M3 17l6-6 4 4 8-9"/><path d="M15 6h6v6"/>',
  chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  shield:'<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'
})[n]}</svg>`;
function gateShell(){
  const leaves=Array.from({length:16},(_,i)=>`<s style="--x:${(i*37+11)%100}%;--s:${10+(i*7)%16}px;--d:${12+(i*5)%11}s;--dl:-${(i*3)%13}s"></s>`).join('');
  const wave=(c,o,sp,dl)=>`<svg class="gw" viewBox="0 0 1200 120" preserveAspectRatio="none" style="--sp:${sp}s;--dl:${dl}s" aria-hidden="true"><path fill="${c}" fill-opacity="${o}" d="M0 62q75 -42 150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0V120H0Z"/></svg>`;
  return `<div class="gbg"><i class="b1"></i><i class="b2"></i><i class="b3"></i><div class="gleaves">${leaves}</div></div>
<div class="gwrap"><aside class="ghero"><div class="gbrand"><img class="gbig" src="assets/img/ovs-crm-logo.png" alt="OVS CRM Cambodia"><p>Cambodia · Agriculture Report</p></div>
<ul class="gfeat"><li style="--i:0">${GI('pin')}<span><b>Province maps</b><small>Usage and competitor areas</small></span></li><li style="--i:1">${GI('trend')}<span><b>Crop prices</b><small>2018 to present, always the last update</small></span></li><li style="--i:2">${GI('chat')}<span><b>Case report</b><small>Salesforce cases by month and status</small></span></li></ul>
<div class="gsun"></div><div class="gwaves">${wave('#0c3b2c','.5',17,0)}${wave('#0e4635','.75',12,-3)}${wave('#0a3326','1',8,-5)}</div></aside>
<main class="gcard"><div class="gbody"></div><div class="gsec">${GI('shield')}Secure sign-in with email</div></main></div>`}
function gate(mode,arg){let g=$('#gate');if(!mode){if(g){g.classList.add('out');setTimeout(()=>g.remove(),400)}return}
  if(g&&g.classList.contains('out')){g.remove();g=null}
  if(!g){g=document.createElement('div');g.id='gate';document.body.appendChild(g)}
  const card=h=>{if(!g.querySelector('.gwrap'))g.innerHTML=gateShell();const b=g.querySelector('.gbody');b.classList.remove('swap');b.innerHTML=h;b.querySelectorAll('h3,p,.gfld,.gbtn,.gl,.gload').forEach((e,i)=>e.style.setProperty('--n',i));void b.offsetWidth;b.classList.add('swap')},
  err=(m,ok)=>{const e=$('#gerr',g);if(e){e.textContent=m||'';e.className='gerr'+(ok?' ok':'')}if(m&&!ok){const c=$('.gcard',g);if(c){c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake')}}};
  const out=async()=>{try{await (await FBready).signOut()}catch(e){}location.reload()};
  if(mode==='loading')return card('<div class="gload"><i></i><i></i><i></i></div><p class="gt" style="text-align:center">Opening the report…</p>');
  if(mode==='login'||mode==='signup'){const su=mode==='signup';
    card(`<h3>${su?'Create your account':'Welcome back'}</h3><p class="gt">${su?'Register with your work email. An admin will approve your access.':'Sign in to open the agriculture report.'}</p><form id="gf" novalidate>${su?`<div class="gfld"><input id="gn" type="text" placeholder=" " autocomplete="name"><label for="gn">Your name</label>${GI('user')}</div>`:''}<div class="gfld"><input id="ge" type="email" required placeholder=" " autocomplete="email" inputmode="email"><label for="ge">Email address</label>${GI('mail')}</div><div class="gfld"><input id="gp" type="password" required minlength="6" placeholder=" " autocomplete="${su?'new-password':'current-password'}"><label for="gp">Password</label>${GI('lock')}<button type="button" class="geye" aria-label="Show password">${GI('eye')}</button></div><div id="gerr" class="gerr" role="alert"></div><button class="gbtn gb" type="submit">${su?'Create account':'Sign in'}</button></form><div class="gl">${su?'<a href="#" id="g2">I already have an account</a>':'<a href="#" id="g2">Create account</a><a href="#" id="g3">Forgot password?</a>'}</div>`);
    const eye=$('.geye',g);eye.onclick=()=>{const p=$('#gp',g),sh=p.type==='password';p.type=sh?'text':'password';eye.innerHTML=GI(sh?'eyeoff':'eye');eye.setAttribute('aria-label',sh?'Hide password':'Show password');p.focus()};
    $('#gf',g).onsubmit=async e=>{e.preventDefault();const em=$('#ge',g).value.trim(),pw=$('#gp',g).value,b=$('.gb',g);err('');
      if(!/^\S+@\S+\.\S+$/.test(em)){err('Enter a valid email address.');$('#ge',g).focus();return}
      if(pw.length<6){err('Password must have at least 6 characters.');$('#gp',g).focus();return}
      b.disabled=true;b.classList.add('busy');try{const FB=await FBready;if(su)await FB.signUp(em,pw,$('#gn',g).value.trim());else await FB.signIn(em,pw)}catch(x){err(FERR(x.code));b.disabled=false;b.classList.remove('busy')}};
    $('#g2',g).onclick=e=>{e.preventDefault();gate(su?'login':'signup')};
    const f=$('#g3',g);if(f)f.onclick=async e=>{e.preventDefault();const em=$('#ge',g).value.trim();if(!em){err('Type your email first.');$('#ge',g).focus();return}try{await (await FBready).reset(em);err('We sent a password reset link to '+em+'.',1)}catch(x){err(FERR(x.code))}};
    setTimeout(()=>{const f=$('#gn',g)||$('#ge',g);if(f&&!matchMedia('(pointer:coarse)').matches)f.focus()},600);return}
  if(mode==='verify'){card(`<h3>Verify your email</h3><p class="gt">We sent a link to <b id="gem"></b>. Open it, then press the button below.</p><div id="gerr" class="gerr" role="alert"></div><button class="gbtn gb" id="gv">I have verified</button><div class="gl"><a href="#" id="gr">Send the email again</a><a href="#" id="go">Sign out</a></div>`);$('#gem',g).textContent=arg.email;
    $('#gv',g).onclick=async()=>{try{err('');const u=await (await FBready).recheck();if(u.emailVerified)handleUser(u);else err('Not verified yet. Open the link in the email first.')}catch(x){err(FERR(x.code))}};
    $('#gr',g).onclick=async e=>{e.preventDefault();try{await (await FBready).resend();err('Email sent again.',1)}catch(x){err(FERR(x.code))}};$('#go',g).onclick=e=>{e.preventDefault();out()};return}
  if(mode==='pending'){card(`<h3>Waiting for approval</h3><p class="gt">You are signed in as <b id="gem"></b>, but this email has not been given access yet. Ask an admin to add it under <b>Manage users</b>.</p><div id="gerr" class="gerr" role="alert"></div><button class="gbtn gb" id="gv">Check again</button><div class="gl"><a href="#" id="go">Sign out</a></div>`);$('#gem',g).textContent=arg.email;
    $('#gv',g).onclick=()=>handleUser(arg);$('#go',g).onclick=e=>{e.preventDefault();out()};return}
  card(`<h3>Could not open the report</h3><p class="gt" id="gem"></p><div class="gl"><a href="#" id="go">Sign out</a></div>`);$('#gem',g).textContent=arg||'Unknown error';$('#go',g).onclick=e=>{e.preventDefault();out()}}
async function handleUser(u){const FB=await FBready;
  if(!u){AUTH.signed=false;AUTH.siteRole='guest';gate('login');return}
  if(!u.emailVerified){gate('verify',u);return}
  let m=null;try{m=await FB.getMember(u.email)}catch(e){gate('error',FERR(e.code)+' '+(e.message||''));return}
  if(!m){gate('pending',u);return}
  AUTH.signed=true;AUTH.email=u.email;AUTH.name=u.displayName||u.email;AUTH.uid=u.uid;AUTH.siteRole=m.role==='admin'?'admin':'viewer';AUTH.canEdit=AUTH.siteRole==='admin';
  gate(null);applyRole();loadAll()}
async function loadAll(){const FB=await FBready;await Promise.all(PAGES.map(async p=>{try{const rows=await FB.loadDataset(p.id);if(rows)p.rows=rows}catch(e){console.warn('Could not load',p.id,e)}}));refresh()}
DC=p=>{if(!IS_ADMIN())return;clearTimeout(p._sv);p._sv=setTimeout(async()=>{try{const FB=await FBready;await FB.saveDataset(p.id,p.rows);toast('Saved to Firebase')}catch(e){toast('Could not save: '+(e.code||e.message))}},700)};
async function usersModal(){const FB=await FBready,o=modal(`<h3>Manage users</h3><p>Add the emails of people who may open this report. Admins can edit everything. Viewers can only look, search, filter and export.</p><div class="ulist" id="ul">Loading…</div><div class="fld"><label for="ue">Add person by email</label><input id="ue" type="email" placeholder="name@example.com"></div><div class="row"><select id="ur"><option value="viewer">Viewer</option><option value="admin">Admin</option></select><button class="btn pri" id="ua">Add</button><span style="flex:1"></span><button class="btn" data-close>Close</button></div>`),ul=$('#ul',o),er=e=>toast('Could not save: '+(e.code||e.message));
  const draw=async()=>{let L=[];try{L=await FB.listMembers()}catch(e){ul.textContent='Could not load users: '+(e.code||e.message);return}L.sort((a,b)=>a.email<b.email?-1:1);ul.innerHTML=L.length?'':'<small>No users yet.</small>';
    L.forEach(m=>{const d=document.createElement('div');d.className='urow';d.innerHTML='<div><b></b></div><select aria-label="Role"><option value="admin">Admin</option><option value="viewer">Viewer</option></select><button class="btn">Remove</button>';d.querySelector('b').textContent=m.email;const se=d.querySelector('select'),bt=d.querySelector('button'),me=m.email===AUTH.email;se.value=m.role;se.disabled=me;bt.disabled=me;se.onchange=async()=>{try{await FB.setMember(m.email,se.value)}catch(e){er(e)}};bt.onclick=async()=>{try{await FB.delMember(m.email);draw()}catch(e){er(e)}};ul.appendChild(d)})};
  draw();$('#ua',o).onclick=async()=>{const em=$('#ue',o).value.trim().toLowerCase();if(!/^\S+@\S+\.\S+$/.test(em))return toast('Enter a valid email.');try{await FB.setMember(em,$('#ur',o).value);$('#ue',o).value='';draw()}catch(e){er(e)}}}
async function initAuth(){gate('loading');setTimeout(()=>{if(!window.__fbok)gate('error','Could not reach Firebase. Check your connection and reload the page.')},12000);const FB=await FBready;FB.onUser(handleUser)}
