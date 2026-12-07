/* Share by email */
/* ---------- Share by email ---------- */
$('#bSh').onclick=()=>{const p=cur(),st=ST(p.id),n=rowsFor(p).length;
  const fl=Object.entries(st.f).filter(([,v])=>v).map(([k,v])=>`${k}: ${v}`);if(st.from)fl.push('From '+st.from);if(st.to)fl.push('To '+st.to);if(st.q)fl.push('Search: '+st.q);
  const body=`Hello,\n\nHere is the latest ${p.title} view from the OVS CRM Cambodia Agriculture Report.\n\nRecords in view: ${n}\nFilters: ${fl.length?fl.join('; '):'none'}\n\nKey figures:\n${lastKpis.map(([a,b])=>`- ${a}: ${fmt(b)===''?b:fmt(b)}`).join('\n')}\n\nThe exported file is attached.\n\nRegards`;
  const o=modal(`<h3>Share by email</h3><p>${esc(p.nav)} · ${n} records in the current view</p>
  <div class="fld"><label for="to">To (separate several with commas)</label><input id="to" type="email" multiple placeholder="name@company.com"></div>
  <div class="fld"><label for="su">Subject</label><input id="su" type="text" value="${esc(p.title)} - ${new Date().toLocaleDateString()}"></div>
  <div class="fld"><label for="bd">Message</label><textarea id="bd" rows="9">${esc(body)}</textarea></div>
  <p style="font-size:12.5px">Email apps cannot receive attachments from a web page. Save the file first, then attach it to the message.</p>
  <div class="row"><button class="btn" id="sx">Save Excel to attach</button><button class="btn" id="sc2">Copy message</button><a class="btn pri" id="ml" href="#" style="text-decoration:none">Open in email app</a><span style="flex:1"></span><button class="btn" data-close>Close</button></div>`);
  const ml=$('#ml',o),upd=()=>{ml.href='mailto:'+encodeURIComponent($('#to',o).value.replace(/\s/g,'')).replace(/%2C/g,',').replace(/%40/g,'@')+'?subject='+encodeURIComponent($('#su',o).value)+'&body='+encodeURIComponent($('#bd',o).value.slice(0,1500))};
  ['to','su','bd'].forEach(i=>$('#'+i,o).addEventListener('input',upd));upd();
  ml.onclick=e=>{if(!$('#to',o).value.trim()){e.preventDefault();toast('Enter at least one email address.')}else toast('If nothing opened, use Copy message and paste it into your email.')};
  $('#sx',o).onclick=()=>doExport('view','xlsx');
  $('#sc2',o).onclick=async()=>{const t=`To: ${$('#to',o).value}\nSubject: ${$('#su',o).value}\n\n${$('#bd',o).value}`;try{await navigator.clipboard.writeText(t);toast('Message copied')}catch{const a=$('#bd',o);a.select();toast('Press Ctrl+C to copy the selected text')}}};
