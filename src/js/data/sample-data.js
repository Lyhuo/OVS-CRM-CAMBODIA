/* Sample data generators and the data normalizers used by uploads */
/* ---------- Sample data (replace with your own through Upload) ---------- */
const PROV={'Banteay Meanchey':[13.75,102.99],'Battambang':[13.02,103.2],'Kampong Cham':[12.0,105.46],'Kampong Chhnang':[12.25,104.67],'Kampong Speu':[11.46,104.52],'Kampong Thom':[12.71,104.89],'Kampot':[10.61,104.18],'Kandal':[11.22,105.12],'Koh Kong':[11.6,103.0],'Kratie':[12.49,106.02],'Mondulkiri':[12.46,107.19],'Phnom Penh':[11.56,104.92],'Preah Vihear':[13.8,104.98],'Prey Veng':[11.49,105.32],'Pursat':[12.53,103.92],'Ratanakiri':[13.74,107.0],'Siem Reap':[13.36,103.86],'Stung Treng':[13.53,105.97],'Svay Rieng':[11.09,105.8],'Takeo':[10.99,104.78],'Oddar Meanchey':[14.16,103.82],'Kep':[10.48,104.32],'Pailin':[12.85,102.61],'Tboung Khmum':[11.9,105.65],'Preah Sihanouk':[10.63,103.5]};
const PN=Object.keys(PROV);
const DIST=['Bakan','Preah Netr Preah','Moung Ruessei','Bavel','Sangkae','Svay Antor','Kralanh','Svay Chek','Batheay','Chong Kal','Thma Puok','Treang','Phnum Srok','Banteay Meas','Kaoh Andaet'];
const COMM=['Ou Ta Paong','Ruessei Krang','Cheung Tien','Beng','Me Tuek','Kampong Prieng','Khnach Romeas','Samraong','Damrei Puon','Sambuor','Spean Tnaot','Prey Svay','Ponley','Svay Doun Kaev','Srae Sdok','Prey Khla','Tuek Chour','Reang Kesei','Melum','Angkor Tret'];
const VILL=['Thmei','Kandal','Svay Sa','Samraong','Lvea','Prey Totueng','Kanlang','Prasat','Svay','Char Leu','Ta Nouk','Sameakki','Snuol','Saray','Pou','Kouk'];
const TR=['Kubota','John Deere','Ford','Yanmar','Belarus'], CB=['Kubota','Lovol','Yanmar','Saphathana','Iseki'];
const iso=d=>d.toISOString().slice(0,10);

const USAGE_FILE={"s":[],"r":[]};
const tc=x=>String(x==null?'':x).trim().toLowerCase().replace(/(^|[\s(-])([a-z])/g,(m,a,b)=>a+b.toUpperCase());
const PALIAS={'stueng treng':'Stung Treng','sihanoukville':'Preah Sihanouk','preah sihanoukville':'Preah Sihanouk','ratanak kiri':'Ratanakiri','tbong khmum':'Tboung Khmum'};
const BALIAS={'john deer':'John Deere','john deere':'John Deere','yanmmar':'Yanmar','yanmar':'Yanmar'};
const U=r=>r.Units===''||r.Units==null||isNaN(r.Units)?1:+r.Units;
function fixUsage(r){const o={...r};o.Province=PALIAS[String(o.Province).trim().toLowerCase()]||tc(o.Province);['District','Commune','Village'].forEach(k=>o[k]=tc(o[k]));
  o.Machine=/combine/i.test(o.Machine)?'Combine':'Tractor';const b=String(o.Brand).trim().toLowerCase();o.Brand=BALIAS[b]||tc(o.Brand);
  o.Units=U(o);if(o.Year===''||o.Year==null||isNaN(o.Year))o.Year=+String(o.Date).slice(0,4)||'';o['Name souce']=String(o['Name souce']||'').trim();o['Own or not']=String(o['Own or not']||'').trim();
  if(o.Lat==null)o.Lat='';if(o.Lng==null)o.Lng='';return o}
function genUsage(){const s=USAGE_FILE.s;return USAGE_FILE.r.map(a=>fixUsage({Date:s[a[0]],Province:s[a[1]],District:s[a[2]],Commune:s[a[3]],Village:s[a[4]],Year:a[5],Machine:s[a[6]],Brand:s[a[7]],Units:a[8],'Name souce':s[a[9]],'Own or not':s[a[10]],Lat:'',Lng:''})).sort((x,y)=>x.Date<y.Date?-1:1)}
function genHiring(){const bl=v=>rnd()<.38?'':v;const out=[];const t0=Date.parse('2025-11-27');
  for(let i=0;i<120;i++){out.push({Date:iso(new Date(t0+i*2.6*864e5)),Province:pick(PN),District:pick(DIST),Commune:pick(COMM),
    'Rainy rice':ri(710000,7170000,10000),'Dried rice':ri(580000,2800000,10000),'Plow DH':ri(250000,2850000,10000),RX:ri(430000,2910000,10000),DP:rnd()<.25?ri(240000,350000,10000):'',
    'Disc Harrow':bl(ri(600000,2000000,10000)),'Rotary Axle':bl(ri(500000,1700000,10000)),'Disc Plow':bl(ri(60000,220000,10000)),'Primary Season':bl(ri(1500000,3300000,10000)),'Secondary Season':bl(ri(900000,2200000,10000))})}
  return out}
const YIELD_FILE={"s":[],"r":[]};
function fixYield(r){const o={...r};o.Province=o.Province===''||o.Province==null?'Unknown':(PALIAS[String(o.Province).trim().toLowerCase()]||tc(o.Province));['District','Commune','Village'].forEach(k=>o[k]=o[k]===''||o[k]==null?'Unknown':tc(o[k]));
  o.Rice=tc(o.Rice);o.Timestamp=String(o.Timestamp).slice(0,10);['Price Of Rice','Price Cassava Freshen','Price Cassava Dried','Price of Cashew Nut','Price Of Rubber','Price Of Mize'].forEach(k=>{const x=parseFloat(String(o[k]).replace(/,/g,''));o[k]=o[k]===''||o[k]==null||isNaN(x)?'':x});return o}
function genYield(){const s=YIELD_FILE.s,K=['Price Of Rice','Price Cassava Freshen','Price Cassava Dried','Price of Cashew Nut','Price Of Rubber','Price Of Mize'];
  return YIELD_FILE.r.map(a=>{const o={Timestamp:s[a[0]],Village:s[a[1]],Commune:s[a[2]],District:s[a[3]],Province:s[a[4]],Rice:s[a[5]]};K.forEach((k,i)=>o[k]=a[6+i]==null?'':a[6+i]);return fixYield(o)}).sort((x,y)=>x.Timestamp<y.Timestamp?-1:1)}
const CP=['#2d5fc8','#14b886','#8b4dd8','#ff7a2f','#e0509a','#1fa5c8','#f2b61c','#d9342b'],cm=(c,pc,m='#fff')=>`color-mix(in srgb,${c} ${pc}%,${m})`;
const chip=t=>{t=String(t||'');let h=0;for(const ch of t)h=(h*31+ch.charCodeAt(0))%997;const c=CP[h%CP.length];return t?`<span class="cpl" style="background:${cm(c,15)};color:${cm(c,78,'#000')}">${esc(t)}</span>`:''};
const CASE_TY=['Inquiry','Assistance','Complaint','Suggestion'],CASE_CH=['Facebook','Phone','Line','Other','Unknown'],CASE_PT=['Not specified','TRACTOR','COMBINE HARVESTER','DIESEL ENGINE','IMPLEMENT','Other'],CASE_RS=['CRM','Marketing','Service','Spare part','SKC-CRM','KLC'],CASE_ST=['Pending','Resolve'];
function fixCase(r){const o={...r};if((o.Opened==null||o.Opened==='')&&o.Date)o.Opened=o.Date;delete o.Date;let d=String(o.Opened==null?'':o.Opened).slice(0,10);if(!/^\d{4}-\d\d-\d\d$/.test(d)){const t=Date.parse(o.Opened);d=isNaN(t)?'':iso(new Date(t-new Date(t).getTimezoneOffset()*6e4))}
  if(d){o.Opened=d;o.Year=+d.slice(0,4);o.Month=MONTHS[+d.slice(5,7)-1];o['Month Key']=d.slice(0,7)}
  const st=String(o['Case Status']||'').trim().toLowerCase();o['Case Status']=/resol|clos|done|complete/.test(st)?'Resolve':'Pending';
  ['Case No','Type','Customer','Province','Product','Description','Channel','Product Type','Related Section'].forEach(k=>o[k]=o[k]==null?'':String(o[k]).trim());return o}
function genCase(){const V=[17,189,187,159,113,76,89,140,124,104,91,96,174,127,200,99,34,19,17,44,17,26,21,38,58,32,31,8,10,6,66,53,38,30,27,44,75,18,25,32,19,22,35,60,7,15,13,9,2,9,1,2,8,5,3,27,13,32,21,36,11,7,21,24,7,16,9,21,26,10,14,9,29,40,29,17];
  const NM=['Sok Dara','Chan Vireak','Kim Srey','Heng Sophea','Lim Rithy','Chea Sokha','Meas Vanna','Prak Sothy','Ouk Samnang','Nhem Bopha','Sao Kosal','Yim Chenda','Pich Vuthy','Hun Sreyneang','Keo Rattana','Tith Sovann','Mao Channary','Seng Piseth','Ly Davin','Som Nika'],
  PW=PN.map(n=>({'Prey Veng':10,Takeo:9,Battambang:7,'Kampong Thom':7,'Siem Reap':6,'Kampong Cham':6,'Kampong Chhnang':6}[n]||3)),
  MD={'Not specified':['DC-108X-KHDC-108X','DC70H-3KHDC-70H PRO','DC-98X-KHDC-98X'],TRACTOR:['TRACTOR M6240SUH-B+FD20','M6040SU-FG KHMM6040','L4508 KHL4508'],'COMBINE HARVESTER':['DC-70G-KHDC-70G','DC-105X-KHDC-105X'],'DIESEL ENGINE':['DIESEL ENGINE GH-WE','DIESEL ENGINE D1105'],IMPLEMENT:['ROTARY TILLER RT-200'],Other:['Other product']},
  DS={Inquiry:['Customer asks about the price and stock of the machine.','Inquiry about the warranty and service schedule.','Asks where to buy spare parts near the province.'],Assistance:['Dear Marketing team, please help update new customer information.','Update New customer data in the CRM system.','KLC Tax Paper needed for the delivery.'],Complaint:['Complaint: the machine stopped working after two weeks.','Complaint: service technician was late.'],Suggestion:['Suggestion: add more service points in the province.']};
  const out=[];let y=2020,m=7;
  V.forEach((cnt,mi)=>{const mx=(y===2026&&m===10)?16:28,rec=mi>=V.length-12,last2=mi>=V.length-2;
    for(let k=0;k<cnt;k++){const ty=wpick(CASE_TY,rec?[30,62,8,.1]:[87,11,2,.1]),pt=wpick(CASE_PT,[79,11,9,1,.2,.15]);
      out.push({Opened:`${y}-${String(m+1).padStart(2,'0')}-${String(ri(1,mx)).padStart(2,'0')}`,Type:ty,'Case Status':rnd()<(last2?.55:.004)?'Pending':'Resolve',Customer:pick(NM),Province:wpick(PN,PW),Product:pick(MD[pt]),Description:pick(DS[ty]),Channel:wpick(CASE_CH,[84,16,.3,.1,.03]),'Product Type':pt,'Related Section':wpick(CASE_RS,[89,9,2,.5,.15,.03])})}
    if(++m>11){m=0;y++}});
  out.sort((a,b)=>a.Opened<b.Opened?-1:a.Opened>b.Opened?1:0);let no=205976-(out.length-1)*3;out.forEach(o=>{o['Case No']=String(no).padStart(8,'0');no+=3});return out.map(fixCase)}
const RICE=['Phka Mlis','Romdoul','Sen Kra ohb','OM','IR','Normal'], OTH=['Cassava Fresh','Cassava Dried','Cashew Nut','Maize','Bean','Mango'];
function genCrop(){const out=[];const base={'Phka Mlis':5600,Romdoul:6400,'Sen Kra ohb':7000,OM:5400,IR:5800,Normal:5200,'Cassava Fresh':2200,'Cassava Dried':5200,'Cashew Nut':9500,Maize:1300,Bean:2800,Mango:2300};
  for(let y=2018;y<=2026;y++)for(let m=0;m<12;m++){if(y===2026&&m>10)break;const r={Year:y,Month:MONTHS[m]};
    for(const c of RICE.concat(OTH)){const v=Math.round(base[c]*(1+(y-2018)*.045)*(0.88+rnd()*.28)/10)*10;r[c]=(y===2018&&m===0)||rnd()>.22?v:''}out.push(r)}
  return out}
function genFuel(){const out=[];for(let y=2022;y<=2025;y++)for(let m=0;m<12;m++){const k=y===2022?1.12:y===2023?1.0:y===2024?.95:.9,w=1+Math.sin(m/2)*.05;
  out.push({Year:y,Month:MONTHS[m],Diesel:Math.round(4100*k*w/50)*50,Regular:Math.round(4300*k*w/50)*50,Super:Math.round(4600*k*w/50)*50})}return out}
function genFert(){const out=[];for(let y=2023;y<=2026;y++)for(let m=0;m<12;m++){if(y===2026&&m>3)break;out.push({Year:y,Month:MONTHS[m],DAP:+(40+rnd()*5).toFixed(1),'Urea 46':+(28+rnd()*6).toFixed(1),NPK:+(34+rnd()*5).toFixed(1)})}return out}
function genArea(){const out=[],CR=['Rice','Cassava','Cashew Nut','Beans','Maize'];
  for(const p of PN)for(const c of CR){if(rnd()<.12)continue;out.push({Province:p,Crop:c,'Area (ha)':ri(300,90000,10)*(c==='Rice'?3:1),Lat:PROV[p][0],Lng:PROV[p][1]})}return out}
function genKapp(){const out=[];for(let i=0;i<190;i++){const m=rnd()<.55?'Tractor':'Combine';out.push({Province:pick(PN),Machine:m,
  Brand:m==='Tractor'?wpick(['John Deere','Ford','Yanmar','Belarus'],[10,2,2,2]):wpick(['Lovol','Yanmar','Saphathana','Iseki'],[3,2,1,1]),Count:ri(1,9)})}return out}
function genWater(){const ST=[['Siem Reap','Siem Reap River (Ang Krapeu)'],['Battambang','Sangker River (Battambang City)'],['Kampong Thom','Sen River (Kampong Thom City)'],['Preah Vihear','Sen River (Preah Vihear City)'],['Phnom Penh','Phnom Penh (Port Station)'],['Battambang','Sangker River (Sala Ta On)'],['Phnom Penh','Tonle Basak River (Chaktomuk)'],['Banteay Meanchey','Mongkol Borei River (Ta Haen)'],['Kratie','Srepok River (Kratie)'],['Stung Treng','Sekong River (Stung Treng)'],['Kampong Cham','Mekong River (Kampong Cham)'],['Kandal','Bassac River (Koh Khel)'],['Pursat','Pursat River (Pursat City)'],['Kampong Chhnang','Tonle Sap (Kampong Chhnang)'],['Takeo','Takeo Canal (Takeo City)'],['Prey Veng','Mekong River (Neak Loeung)'],['Koh Kong','Koh Kong River (Koh Kong City)'],['Kampot','Praek Tuek Chhu (Kampot)'],['Svay Rieng','Vaico River (Svay Rieng)'],['Pailin','Stung Pailin (Pailin City)']];
  const out=[];for(const mo of ['Sep','Oct','Nov'])for(const [p,s] of ST){const warn=+(7+rnd()*6.5).toFixed(1);out.push({Province:p,Station:s,Year:2026,Month:mo,'Water Level (m)':+(-2.3+rnd()*(mo==='Nov'?14:11)).toFixed(2),'Warning Level (m)':warn})}return out}
