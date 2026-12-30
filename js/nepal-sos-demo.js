let dsvc="police";
try{dsvc=localStorage.getItem("nepal-sos-dsvc")||"police"}catch(e){}

{
const STATIONS=[
["ktm1","Kathmandu – Hanuman Dhoka area","काठमाडौं",27.7045,85.3075],
["ktm2","Kathmandu – Baneshwor area","काठमाडौं",27.6890,85.3420],
["ktm3","Kathmandu – Maharajgunj area","काठमाडौं",27.7380,85.3300],
["ltp","Lalitpur – Jawalakhel area","ललितपुर",27.6730,85.3140],
["bkt","Bhaktapur","भक्तपुर",27.6720,85.4280],
["ctw1","Chitwan – Bharatpur","चितवन",27.6830,84.4320],
["ctw2","Chitwan – Ratnanagar","चितवन",27.5820,84.4980],
["pkr","Pokhara (Kaski)","पोखरा",28.2096,83.9856],
["btl","Butwal (Rupandehi)","बुटवल",27.7000,83.4480],
["brg","Birgunj (Parsa)","वीरगंज",27.0120,84.8770],
["jnk","Janakpur (Dhanusha)","जनकपुर",26.7280,85.9260],
["brt","Biratnagar (Morang)","विराटनगर",26.4550,87.2800],
["drn","Dharan (Sunsari)","धरान",26.8120,87.2840],
["npj","Nepalgunj (Banke)","नेपालगन्ज",28.0500,81.6170],
["sur","Birendranagar (Surkhet)","सुर्खेत",28.6010,81.6340],
["dng","Dhangadhi (Kailali)","धनगढी",28.6940,80.5930]
].map(([id,name,np,lat,lon])=>({id,name,np,lat,lon,kind:"police"}));
const mk=(kind,arr)=>arr.map(([id,name,lat,lon])=>({id,name,np:"",lat,lon,kind}));
const AMB=mk("amb",[["amb-ktm","Kathmandu ambulance base",27.700,85.322],["amb-ltp","Lalitpur ambulance base",27.668,85.318],["amb-bkt","Bhaktapur ambulance base",27.675,85.420],["amb-ctw","Chitwan ambulance base (Bharatpur)",27.688,84.425],["amb-pkr","Pokhara ambulance base",28.215,83.990],["amb-btl","Butwal ambulance base",27.705,83.455],["amb-brg","Birgunj ambulance base",27.015,84.870],["amb-jnk","Janakpur ambulance base",26.725,85.930],["amb-brt","Biratnagar ambulance base",26.460,87.275],["amb-npj","Nepalgunj ambulance base",28.055,81.620],["amb-dng","Dhangadhi ambulance base",28.700,80.590],["amb-sur","Surkhet ambulance base",28.605,81.630]]);
const FIRE=mk("fire",[["fire-ktm","Kathmandu fire station",27.705,85.312],["fire-ltp","Lalitpur fire station",27.676,85.320],["fire-bkt","Bhaktapur fire station",27.670,85.432],["fire-ctw","Chitwan fire station (Bharatpur)",27.680,84.440],["fire-pkr","Pokhara fire station",28.205,83.980],["fire-btl","Butwal fire station",27.695,83.450],["fire-brg","Birgunj fire station",27.008,84.882],["fire-brt","Biratnagar fire station",26.450,87.285],["fire-npj","Nepalgunj fire station",28.045,81.612],["fire-dng","Dhangadhi fire station",28.690,80.598]]);
const UNITS=STATIONS.concat(AMB,FIRE);
const SERVICES=[["police","Police","प्रहरी"],["amb","Ambulance","एम्बुलेन्स"],["fire","Fire & rescue","दमकल"]];
const svcName=k=>(SERVICES.find(x=>x[0]===k)||SERVICES[0])[1];
const PLACES=[
["Ratna Park, Kathmandu",27.7050,85.3150],["Thamel, Kathmandu",27.7150,85.3110],["Koteshwor, Kathmandu",27.6780,85.3490],["Patan Durbar Square, Lalitpur",27.6730,85.3250],["Bhaktapur Durbar Square",27.6720,85.4290],
["Bharatpur, Chitwan",27.6840,84.4300],["Sauraha, Chitwan",27.5770,84.4950],["Lakeside, Pokhara",28.2090,83.9590],["Butwal",27.7010,83.4630],["Birgunj",27.0110,84.8780],
["Janakpur",26.7290,85.9250],["Biratnagar",26.4530,87.2710],["Dharan",26.8130,87.2830],["Nepalgunj",28.0530,81.6170],["Dhangadhi",28.6900,80.5950],["Mugling (highway)",27.8540,84.5600]
];
const TYPES={police:[["violence","Violence / attack","हिंसा / आक्रमण"],["domestic","Domestic violence","घरेलु हिंसा"],["robbery","Theft / robbery","चोरी / डकैती"],["accident","Road accident","सडक दुर्घटना"],["missing","Missing person","हराएको व्यक्ति"],["other","Other","अन्य"]],
amb:[["injury","Serious injury","गम्भीर चोट"],["unconscious","Unconscious / not breathing","बेहोस"],["birth","Pregnancy / birth","सुत्केरी"],["accident","Road accident","सडक दुर्घटना"],["illness","Sudden illness","अचानक बिरामी"],["other","Other","अन्य"]],
fire:[["house","Building fire","घरमा आगो"],["forest","Forest fire","डढेलो"],["gas","Gas leak","ग्यास चुहावट"],["rescue","Flood / landslide rescue","बाढी / पहिरो उद्धार"],["other","Other","अन्य"]]};
const OUTLINE=[[80.06,28.84],[80.5,29.6],[80.8,30.2],[81.2,30.0],[81.6,30.42],[82.2,30.1],[83.0,29.4],[83.6,29.2],[84.2,28.8],[85.0,28.6],[85.4,28.3],[86.0,27.95],[86.7,28.1],[87.2,27.85],[88.1,27.9],[88.2,27.4],[88.0,26.6],[87.3,26.4],[86.6,26.55],[85.8,26.6],[85.2,26.85],[84.6,27.35],[84.1,27.5],[83.3,27.35],[82.7,27.5],[81.9,27.85],[81.3,28.15],[80.6,28.6]];
const LABELS=["ktm1","ctw1","pkr","btl","brg","jnk","brt","npj","dng","sur"];
const BACKUP_MS=60000;
const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const X=lon=>(lon-79.9)*88,Y=lat=>(30.6-lat)*100;
const LON=x=>x/88+79.9,LAT=y=>30.6-y/100;
const km=(a,b,c,d)=>{const r=Math.PI/180,dl=(c-a)*r,dn=(d-b)*r,h=Math.sin(dl/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin(dn/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const ranked=(lat,lon,k)=>UNITS.filter(s=>s.kind===(k||"police")).map(s=>({s,d:km(lat,lon,s.lat,s.lon)})).sort((a,b)=>a.d-b.d);
const inside=(lon,lat)=>{let c=false;for(let i=0,j=OUTLINE.length-1;i<OUTLINE.length;j=i++){const[xi,yi]=OUTLINE[i],[xj,yj]=OUTLINE[j];if((yi>lat)!==(yj>lat)&&lon<(xj-xi)*(lat-yi)/(yj-yi)+xi)c=!c}return c};
const st=id=>UNITS.find(s=>s.id===id);
const ago=t=>{const s=Math.round((Date.now()-t)/1000);return s<60?s+" s ago":s<3600?Math.round(s/60)+" min ago":new Date(t).toLocaleString()};
const tName=(sv,k)=>{const l=TYPES[sv||"police"]||TYPES.police;return l.find(t=>t[0]===k)||l[l.length-1]};

let alerts=[],db=null,local=false,pick=null,who="me",svc="police",type="violence",myAlert=null;

/* storage */
const LS="nepal-sos-alerts";
const lsRead=()=>{try{return JSON.parse(localStorage.getItem(LS)||"[]")}catch(e){return[]}};
const lsWrite=a=>{try{localStorage.setItem(LS,JSON.stringify(a))}catch(e){}};
const goLocal=why=>{local=true;$("#mode").textContent="Local demo mode: "+why+" Alerts stay in this browser only, so open both views on the same device.";alerts=lsRead();render()};
async function save(a){if(local){const l=lsRead().filter(x=>x.id!==a.id);l.push(a);lsWrite(l);alerts=l;render();return}
 await db.doc("alerts/"+a.id).set(a)}
async function patch(a,ch,msg){const n=Object.assign({},a,ch);n.log=(a.log||[]).concat([{t:Date.now(),m:msg}]).slice(-30);
 try{await save(n)}catch(e){$("#mode").textContent="Couldn't save that change. Try again."}}
async function removeAll(){if(local){lsWrite([]);alerts=[];render();return}
 for(const a of alerts){try{await db.doc("alerts/"+a.id).delete()}catch(e){}}}
window.addEventListener("storage",e=>{if(local&&e.key===LS){alerts=lsRead();render()}});

(async()=>{try{
 await null; /* let the rest of the script finish setting up first */
 if(!window.claude||!claude.use){local=true;$("#mode").textContent="Demo mode: alerts stay in this browser. Send an SOS, then open the Dashboards tab to see it arrive.";alerts=lsRead();render();return}
 const timer=setTimeout(()=>{if(!db)goLocal("shared storage didn't answer.")},12000);
 const d=await claude.use("db");
 if(!d){clearTimeout(timer);goLocal("you're not signed in, or shared storage isn't on for this view.");return}
 if(local){clearTimeout(timer);return}
 db=d;
 const t2=setTimeout(()=>{$("#mode").textContent="Shared storage is slow to answer. Alerts may be out of date."},10000);
 db.collection("alerts").orderBy("createdAt","desc").limit(200).onSnapshot(s=>{
  clearTimeout(timer);if(!s.metadata.fromCache){clearTimeout(t2);$("#mode").textContent="Live: alerts are shared between this page's views and your devices."}
  alerts=s.docs.map(x=>x.data()).filter(Boolean);render()
 },e=>{clearTimeout(timer);clearTimeout(t2);goLocal("shared storage stopped ("+(e&&e.code||"error")+").")});
}catch(e){goLocal("shared storage isn't available here.")}})();

/* map drawing */
function drawMap(svg,opts){
 const pts=OUTLINE.map(([lo,la])=>X(lo).toFixed(1)+","+Y(la).toFixed(1)).join(" ");
 let h='<polygon class="land" points="'+pts+'"/>';
 if(opts.line)h+='<line class="ln" x1="'+X(opts.line[0].lon)+'" y1="'+Y(opts.line[0].lat)+'" x2="'+X(opts.line[1].lon)+'" y2="'+Y(opts.line[1].lat)+'"/>';
 h+=(opts.kind?UNITS.filter(s=>s.kind===opts.kind):UNITS).map(s=>'<circle class="st '+s.kind+(opts.sel===s.id?' sel':'')+'" cx="'+X(s.lon)+'" cy="'+Y(s.lat)+'" r="'+(opts.sel===s.id?7:4.5)+'"><title>'+esc(s.name)+'</title></circle>').join("");
 h+=LABELS.map(id=>{const s=st(id);return '<text class="lbl" x="'+(X(s.lon)+7)+'" y="'+(Y(s.lat)-6)+'">'+esc(s.name.split(/ [–(]/)[0])+'</text>'}).join("");
 if(opts.alerts)h+=opts.alerts.map(a=>'<circle class="al'+(a.status==="new"?" new":"")+'" cx="'+X(+a.lon)+'" cy="'+Y(+a.lat)+'" r="7"><title>'+esc(svcName(a.service)+": "+tName(a.service,a.type)[1]+" · "+a.place)+'</title></circle>').join("");
 if(opts.pin)h+='<circle class="pin" cx="'+X(opts.pin.lon)+'" cy="'+Y(opts.pin.lat)+'" r="9"/>';
 svg.innerHTML=h;
}
function drawSos(){
 let line=null,sel=null;
 if(pick){const r=ranked(pick.lat,pick.lon,svc)[0];sel=r.s.id;line=[pick,r.s]}
 drawMap($("#mapSos"),{pin:pick,sel,line,kind:svc});
}
$("#mapSos").addEventListener("click",e=>{
 const svg=e.currentTarget,p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;
 const q=p.matrixTransform(svg.getScreenCTM().inverse()),lon=LON(q.x),lat=LAT(q.y);
 if(!inside(lon,lat)){$("#locTxt").textContent="that's outside Nepal, tap inside the outline";return}
 setPick(lat,lon,"Map point "+lat.toFixed(3)+", "+lon.toFixed(3));$("#place").value="";
});

/* caller view */
$("#place").innerHTML+=PLACES.map((p,i)=>'<option value="'+i+'">'+esc(p[0])+'</option>').join("");
$("#place").addEventListener("change",e=>{const p=PLACES[e.target.value];if(p)setPick(p[1],p[2],p[0])});
function setPick(lat,lon,label){pick={lat,lon,label};const r=ranked(lat,lon,svc)[0];
 $("#locTxt").textContent=label+" → nearest: "+r.s.name+" ("+r.d.toFixed(1)+" km)";upd();drawSos()}
function drawTypes(){const l=TYPES[svc];if(!l.some(t=>t[0]===type))type=l[0][0];
 $("#types").innerHTML=l.map(t=>'<button type="button" data-t="'+t[0]+'" aria-pressed="'+(t[0]===type)+'">'+t[1]+'<span>'+t[2]+'</span></button>').join("")}
$("#svc").innerHTML=SERVICES.map(x=>'<button type="button" data-s="'+x[0]+'" aria-pressed="'+(x[0]===svc)+'">'+x[1]+' <span class="np" style="color:inherit">'+x[2]+'</span></button>').join("");
$("#svc").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;svc=b.dataset.s;
 for(const x of $("#svc").children)x.setAttribute("aria-pressed",x===b);drawTypes();if(pick)setPick(pick.lat,pick.lon,pick.label);else drawSos()});
drawTypes();
$("#types").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;type=b.dataset.t;
 for(const x of $("#types").children)x.setAttribute("aria-pressed",x===b)});
$("#who").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;who=b.dataset.w;
 for(const x of $("#who").children)x.setAttribute("aria-pressed",x===b);
 $("#whoHint").textContent=who==="me"?"Pick where you are. The alert goes to the station nearest to you.":"Pick where THEY are, not where you are. The alert goes to the station nearest to them, and you stay the contact."});
function upd(){$("#sosBtn").disabled=!pick;$("#sosHint").textContent=pick?"Ready. Tap SOS to send to the demo dashboard.":"Pick a place first."}
$("#gps").addEventListener("click",()=>{
 $("#locTxt").textContent="asking for location…";
 try{navigator.geolocation.getCurrentPosition(p=>{const la=p.coords.latitude,lo=p.coords.longitude;
  if(inside(lo,la))setPick(la,lo,"My location");else $("#locTxt").textContent="you're outside Nepal right now, so pick a place in Nepal for the demo";},
  ()=>{$("#locTxt").textContent="this preview page can't read location. Pick a place or tap the map (a real app would use the phone's GPS)"},{timeout:8000})}
 catch(e){$("#locTxt").textContent="this preview page can't read location. Pick a place or tap the map"}
});
$("#demoBtn").addEventListener("click",()=>{
 $("#svc").querySelector('[data-s="police"]').click();$("#who").querySelector('[data-w="other"]').click();$("#place").value="0";setPick(PLACES[0][1],PLACES[0][2],PLACES[0][0]);
 $("#types").querySelector('[data-t="violence"]').click();
 $("#note").value="My friend called me from Ratna Park. Someone is following her. I'm in Chitwan.";
 $("#sosBtn").scrollIntoView({behavior:"smooth",block:"center"});
});
$("#sosBtn").addEventListener("click",async()=>{
 if(!pick)return;$("#sosBtn").disabled=true;
 const a=makeAlert({service:svc,type,who,place:pick.label,lat:pick.lat,lon:pick.lon,note:$("#note").value.trim(),phone:$("#phone").value.trim(),via:"SOS button"});
 try{await save(a);myAlert=a.id;$("#note").value="";render();$("#result").scrollIntoView({behavior:"smooth",block:"nearest"})}
 catch(e){$("#result").innerHTML='<div class="result">Couldn\'t send to the demo dashboard. Try again.</div>'}
 upd();
});
function makeAlert(o){const r=ranked(o.lat,o.lon,o.service);
 const id="a"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
 return{id,createdAt:Date.now(),service:o.service,type:o.type,who:o.who,via:o.via,place:o.place,lat:+o.lat.toFixed(5),lon:+o.lon.toFixed(5),
  note:(o.note||"").slice(0,280),phone:(o.phone||"").slice(0,20),station:r[0].s.id,distanceKm:+r[0].d.toFixed(1),backup:r[1].s.id,status:"new",handoverTo:"",
  log:[{t:Date.now(),m:svcName(o.service)+" SOS sent by "+o.via+(o.who==="other"?" on behalf of someone else":"")+". Routed to "+r[0].s.name+" ("+r[0].d.toFixed(1)+" km)."}]}}
/* lock screen */
$("#lockPlace").innerHTML=PLACES.map((p,i)=>'<option value="'+i+'">'+esc(p[0])+'</option>').join("");$("#lockPlace").value="5";
const tick=()=>{$("#clock").textContent=new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})};tick();setInterval(tick,20000);
document.querySelector(".lockbtns").addEventListener("click",async e=>{const b=e.target.closest("button[data-lock]");if(!b)return;
 const p=PLACES[$("#lockPlace").value],k=b.dataset.lock,t=TYPES[k][TYPES[k].length-1][0];
 const a=makeAlert({service:k,type:t,who:"me",place:p[0]+" (phone GPS, simulated)",lat:p[1],lon:p[2],note:"Sent from a locked phone. No details typed.",phone:"",via:"locked phone"});
 b.disabled=true;$("#lockMsg").textContent="Sending…";
 try{await save(a);myAlert=a.id;$("#lockMsg").textContent=svcName(k)+" alerted: "+st(a.station).name+", "+a.distanceKm+" km away (demo)";render()}
 catch(x){$("#lockMsg").textContent="Couldn't send to the demo dashboard."}
 b.disabled=false});
$("#result").addEventListener("click",e=>{if(!e.target.closest('a[href="#dashboard"]'))return;const m=alerts.find(x=>x.id===myAlert);
 if(m){const b=$("#dsvc").querySelector('[data-s="'+(m.service||"police")+'"]');if(b)b.click()}});
function renderResult(){
 const a=alerts.find(x=>x.id===myAlert);if(!a){$("#result").innerHTML="";return}
 const s=st(a.station),stTxt={new:"Waiting for them to acknowledge",acknowledged:"They have seen your alert",dispatched:"Help is on the way (demo)",resolved:"Closed by the unit"}[a.status]||"";
 $("#result").innerHTML='<div class="result"><b>Sent to '+esc(s?s.name:a.station)+'</b>, '+esc(a.distanceKm)+' km from the emergency.<br><span class="badge b-'+esc(a.status)+'">'+esc(a.status)+'</span> '+esc(stTxt)+
 '<p class="hint">Open the <a href="#dashboard">Dashboards</a> (here or on another device) to act as the receiving unit.</p></div>';
}

/* dashboard */
const DS=[["police","Police","प्रहरी"],["amb","Ambulance","एम्बुलेन्स"],["fire","Fire & rescue","दमकल"],["all","All services","सबै"]];
$("#dsvc").innerHTML=DS.map(x=>'<button type="button" data-s="'+x[0]+'" aria-pressed="'+(x[0]===dsvc)+'">'+x[1]+' <span class="np" style="color:inherit">'+x[2]+'</span></button>').join("");
function fillStations(keep){
 const list=dsvc==="all"?SERVICES:SERVICES.filter(x=>x[0]===dsvc);
 $("#station").innerHTML='<option value="all">'+(dsvc==="all"?"All services (national control room)":"All "+svcName(dsvc).toLowerCase()+" units (control room)")+'</option>'+list.map(x=>'<optgroup label="'+x[1]+'">'+UNITS.filter(u=>u.kind===x[0]).map(s=>'<option value="'+s.id+'">'+esc(s.name)+'</option>').join("")+'</optgroup>').join("");
 if(keep&&[...$("#station").options].some(o=>o.value===keep))$("#station").value=keep}
let keep0="";try{keep0=localStorage.getItem("nepal-sos-station")||""}catch(e){}
fillStations(keep0);
$("#dsvc").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;dsvc=b.dataset.s;
 for(const x of $("#dsvc").children)x.setAttribute("aria-pressed",x===b);
 try{localStorage.setItem("nepal-sos-dsvc",dsvc)}catch(x){}fillStations("");render()});
$("#station").addEventListener("change",e=>{try{localStorage.setItem("nepal-sos-station",e.target.value)}catch(x){}render()});
$("#clearBtn").addEventListener("click",async e=>{const b=e.currentTarget;
 if(b.dataset.c!=="1"){b.dataset.c="1";b.textContent="Tap again to delete all demo alerts";setTimeout(()=>{b.dataset.c="";b.textContent="Clear demo alerts"},4000);return}
 b.dataset.c="";b.textContent="Clear demo alerts";await removeAll()});
const overdue=a=>a.status==="new"&&Date.now()-a.createdAt>BACKUP_MS;
function card(a,role){
 const s=st(a.station),t=tName(a.service,a.type),h=a.handoverTo?st(a.handoverTo):null,kind=a.service||"police";
 let acts="";
 if(role==="owner"||role==="all"){
  if(a.status==="new")acts+='<button class="pri" data-act="ack" data-id="'+esc(a.id)+'">Acknowledge</button>';
  if(a.status==="acknowledged")acts+='<button class="pri" data-act="dispatch" data-id="'+esc(a.id)+'">Dispatch '+(kind==="amb"?"ambulance":kind==="fire"?"fire crew":"patrol")+'</button>';
  if(a.status==="dispatched")acts+='<button data-act="resolve" data-id="'+esc(a.id)+'">Mark resolved</button>';
  if(a.status!=="resolved"&&!a.handoverTo)acts+='<select data-ho="'+esc(a.id)+'" aria-label="Request handover"><option value="">Request handover to…</option>'+UNITS.filter(x=>x.kind===kind&&x.id!==a.station).map(x=>'<option value="'+x.id+'">'+esc(x.name)+'</option>').join("")+'</select>';
 }
 if(role==="backup"&&a.status==="new")acts+='<button class="pri" data-act="take" data-id="'+esc(a.id)+'">Take over as backup</button>';
 if(role==="handover"||(role==="all"&&h))acts+='<button class="pri" data-act="accept" data-id="'+esc(a.id)+'">Accept handover'+(role==="all"&&h?" for "+esc(h.name):"")+'</button><button data-act="decline" data-id="'+esc(a.id)+'">Decline</button>';
 const note=role==="backup"?'<p><b>Backup:</b> not yet acknowledged by '+esc(s?s.name:"")+' after 60 s.</p>':role==="handover"?'<p><b>Handover asked</b> by '+esc(s?s.name:"")+'. It stays theirs until you accept.</p>':h?'<p><b>Handover requested</b> to '+esc(h.name)+'. Still owned by '+esc(s?s.name:"")+' until they accept.</p>':"";
 return '<div class="al-card'+(a.status==="new"?" urgent":"")+'"><div class="top"><b>'+esc(svcName(kind))+': '+esc(t[1])+' <span class="np">'+esc(t[2])+'</span></b><span class="badge b-'+esc(a.status)+'">'+esc(a.status)+'</span></div>'+
 '<div>'+esc(a.place)+' · '+esc(a.distanceKm)+' km from '+esc(s?s.name:"")+' · '+ago(a.createdAt)+'</div>'+
 (a.via==="locked phone"?'<div class="hint">Sent with one tap from a locked phone.</div>':"")+(a.who==="other"?'<div class="hint">Reported by someone at another location on behalf of the person in danger.</div>':"")+
 (a.note?'<div>“'+esc(a.note)+'”</div>':"")+(a.phone?'<div class="hint">Callback: '+esc(a.phone)+'</div>':"")+note+
 '<div class="acts">'+acts+'</div><ul class="log">'+(a.log||[]).slice(-4).map(l=>'<li>'+new Date(l.t).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit",second:"2-digit"})+' '+esc(l.m)+'</li>').join("")+'</ul></div>';
}
function render(){
 renderResult();
 const v=$("#station").value,svcOf=a=>a.service||"police",pool=dsvc==="all"?alerts:alerts.filter(a=>svcOf(a)===dsvc),open=pool.filter(a=>a.status!=="resolved");
 let mine,backup=[],ho=[];
 if(v==="all"){mine=pool;$("#dashTitle").textContent=dsvc==="all"?"All alerts (national control room)":svcName(dsvc)+" alerts (all units)"}
 else{const s=st(v);$("#dashTitle").textContent="Alerts for "+s.name;mine=alerts.filter(a=>a.station===v);
  backup=open.filter(a=>a.backup===v&&a.station!==v&&overdue(a));ho=open.filter(a=>a.handoverTo===v)}
 $("#stats").innerHTML=[["New",open.filter(a=>a.status==="new").length],["Being handled",open.filter(a=>a.status!=="new").length],["Resolved",pool.filter(a=>a.status==="resolved").length],["Waiting over 60 s",open.filter(overdue).length]].map(x=>'<div>'+x[0]+'<b>'+x[1]+'</b></div>').join("");
 const role=v==="all"?"all":"owner";
 let h=ho.map(a=>card(a,"handover")).join("")+backup.map(a=>card(a,"backup")).join("")+mine.map(a=>card(a,role)).join("");
 $("#alerts").innerHTML=h||'<div class="empty">No alerts here yet. Send one from the SOS tab.</div>';
 drawMap($("#mapDash"),{alerts:open,sel:v==="all"?null:v,kind:dsvc==="all"?null:dsvc});
}
$("#alerts").addEventListener("click",async e=>{
 const b=e.target.closest("button[data-act]");if(!b)return;const a=alerts.find(x=>x.id===b.dataset.id);if(!a)return;
 const v=$("#station").value,me=st(v),own=st(a.station);b.disabled=true;
 const act=b.dataset.act;
 if(act==="ack")await patch(a,{status:"acknowledged"},"Acknowledged by "+own.name+".");
 if(act==="dispatch")await patch(a,{status:"dispatched"},(a.service==="amb"?"Ambulance":a.service==="fire"?"Fire crew":"Patrol")+" dispatched by "+own.name+" (demo).");
 if(act==="resolve")await patch(a,{status:"resolved"},"Resolved by "+own.name+".");
 if(act==="take")await patch(a,{station:v,status:"acknowledged",backup:a.station,handoverTo:""},"Not acknowledged in 60 s. Taken over by backup "+me.name+".");
 if(act==="accept"){const to=st(a.handoverTo);await patch(a,{station:a.handoverTo,handoverTo:"",backup:a.station,status:a.status==="new"?"acknowledged":a.status},"Handover accepted by "+to.name+". It now owns the alert.")}
 if(act==="decline"){const to=st(a.handoverTo);await patch(a,{handoverTo:""},"Handover declined by "+to.name+". Still owned by "+own.name+".")}
});
$("#alerts").addEventListener("change",async e=>{const s=e.target.closest("select[data-ho]");if(!s||!s.value)return;
 const a=alerts.find(x=>x.id===s.dataset.ho);const to=st(s.value);s.disabled=true;
 await patch(a,{handoverTo:s.value},"Handover to "+to.name+" requested. "+st(a.station).name+" keeps it until accepted.")});

/* tabs */
function route(){const v=["sos","dashboard","how"].includes(location.hash.slice(1))?location.hash.slice(1):"sos";
 document.querySelectorAll("section[data-v]").forEach(s=>s.classList.toggle("show",s.dataset.v===v));
 document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.dataset.n===v))}
window.addEventListener("hashchange",route);route();
setInterval(()=>{if(alerts.some(a=>a.status==="new"))render()},10000);
upd();drawSos();render();
}
