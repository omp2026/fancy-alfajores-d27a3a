/* Home page: language, clocks, stacked cards, glowing tiles, swinging passes. The 3D bust itself lives in footer.js and avatar.js. */
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,$=i=>document.getElementById(i),all=q=>[...document.querySelectorAll(q)];
const hero=$('top'),swap=$('swap'),lang=$('lang');
/* Nepali and English */
const words=all('[data-ne]').map(e=>({e,en:e.innerHTML,ne:e.dataset.ne}));let ne=false;
const face=()=>{const real=hero.classList.contains('real');swap.textContent=ne?(real?'थ्रीडी रूप हेर्नुहोस्':'वास्तविक तस्बिर हेर्नुहोस्'):(real?'See the 3D me':'See the real me')};
const say=v=>{ne=v;document.documentElement.lang=ne?'ne':'en';words.forEach(w=>{w.e.innerHTML=ne?w.ne:w.en});lang.textContent=ne?'EN':'ने';lang.lang=ne?'en':'ne';lang.setAttribute('aria-label',ne?'View in English':'नेपालीमा हेर्नुहोस्');face();tock();try{localStorage.omLang=ne?'ne':'en'}catch(e){}};
/* clocks */
/* Nepali is spelled out here because many browsers have no Nepali dates */
const WD=['आइतबार','सोमबार','मंगलबार','बुधबार','बिहीबार','शुक्रबार','शनिबार'],MO=['जनवरी','फेब्रुअरी','मार्च','अप्रिल','मे','जुन','जुलाई','अगस्ट','सेप्टेम्बर','अक्टोबर','नोभेम्बर','डिसेम्बर'],dg=n=>String(n).replace(/\d/g,d=>'०१२३४५६७८९'[d]);
const parts=z=>{const p={};new Intl.DateTimeFormat('en-GB',{timeZone:z,year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).forEach(x=>{p[x.type]=x.value});return p};
const clock=z=>{if(!ne)return new Intl.DateTimeFormat('en-AU',{timeZone:z,hour:'numeric',minute:'2-digit'}).format(new Date());const p=parts(z),h=+p.hour;return (h<4?'राति':h<12?'बिहान':h<16?'दिउँसो':h<20?'साँझ':'राति')+' '+dg((h%12||12)+':'+p.minute)};
const day=(z,long)=>{if(!ne)return new Intl.DateTimeFormat('en-AU',{timeZone:z,weekday:long?'long':'short',day:'numeric',month:long?'long':'short',...(long?{year:'numeric'}:{})}).format(new Date());const p=parts(z),w=new Date(Date.UTC(p.year,p.month-1,p.day)).getUTCDay();return WD[w]+', '+dg(p.day)+' '+MO[p.month-1]+(long?' '+dg(p.year):'')};
/* Bikram Sambat: days in each month from 1 Baisakh 2083 (14 April 2026) to the end of 2089, where two published calendars agree every day */
const BS={2083:[31,31,32,31,31,31,30,29,30,29,30,30],2084:[31,31,32,31,31,30,30,30,29,30,30,30],2085:[31,32,31,32,30,31,30,30,29,30,30,30],2086:[30,32,31,32,31,30,30,30,29,30,30,30],2087:[31,31,32,31,31,31,30,30,29,30,30,30],2088:[30,31,32,32,30,31,30,30,29,30,30,30],2089:[30,32,31,32,31,30,30,30,29,30,30,30]};
const BN=['वैशाख','जेठ','असार','साउन','भदौ','असोज','कात्तिक','मंसिर','पुस','माघ','फागुन','चैत'],BE=['Baisakh','Jestha','Asar','Saun','Bhadau','Asoj','Kattik','Mangsir','Poush','Magh','Falgun','Chait'];
const sambat=z=>{const p=parts(z);let n=Math.round((Date.UTC(p.year,p.month-1,p.day)-Date.UTC(2026,3,14))/864e5);if(n<0)return null;for(const y in BS)for(let m=0;m<12;m++){if(n<BS[y][m])return{y,m,d:n+1};n-=BS[y][m]}return null};
const miti=z=>{const s=sambat(z);return s?(ne?dg(s.d)+' '+BN[s.m]+' '+dg(s.y):s.d+' '+BE[s.m]+' '+s.y+' BS'):''};
const PZ='Australia/Perth',NZ='Asia/Kathmandu',tock=()=>{$('tp').textContent=$('c1').textContent=clock(PZ);$('c2').textContent=clock(NZ);const w=ne&&miti(PZ);$('dp').textContent=w?day(PZ).split(',')[0]+', '+w:day(PZ);$('d1').textContent=day(PZ,1);$('d2').textContent=day(NZ,1);$('b1').textContent=ne&&miti(PZ)?'वि.सं. '+miti(PZ):'';$('b2').textContent=miti(NZ)&&(ne?'वि.सं. ':'')+miti(NZ)};
lang.addEventListener('click',()=>{const go=()=>say(!ne);document.startViewTransition&&!calm?document.startViewTransition(go):go()});
addEventListener('load',()=>swap.addEventListener('click',face));
let first='en';try{first=localStorage.omLang||'en'}catch(e){}
if(first==='ne')say(true);else tock();setInterval(tock,10000);
/* a tap skips the welcome */
const boot=$('boot');boot.addEventListener('pointerdown',()=>boot.classList.add('off'));boot.addEventListener('animationend',e=>{if(e.target===boot)boot.remove()});
/* copy email */
const cp=$('cp');cp.addEventListener('click',()=>{const ok=()=>{cp.textContent=ne?'कपी भयो':'Copied';setTimeout(()=>{cp.innerHTML=ne?cp.dataset.ne:'Copy my email'},1800)};navigator.clipboard?navigator.clipboard.writeText('contact@ompoudel.name.np').then(ok,()=>{cp.textContent='contact@ompoudel.name.np'}):cp.textContent='contact@ompoudel.name.np'});
/* scroll: hero depth, cards sinking under the next one, lit row on touch screens, a nudge for the passes */
const cards=all('.pj'),rows=all('.rows li'),hangs=all('.hang').map(e=>({e,a:0,v:0,d:false}));let due=false,ly=scrollY;
const onScroll=()=>{due=false;const y=scrollY,h=innerHeight;if(!calm){hero.style.setProperty('--sy',Math.min(1,y/h).toFixed(3));
  cards.forEach((c,i)=>{const n=cards[i+1];if(!n)return;const r=n.getBoundingClientRect().top,t=Math.max(0,Math.min(1,1-(r-120)/(h*.8)));c.style.setProperty('--sc',(1-t*.06).toFixed(4));c.style.setProperty('--br',(1-t*.5).toFixed(3))});
  hangs.forEach((g,i)=>{if(!g.d)g.v+=Math.max(-1,Math.min(1,(y-ly)*.012))*(i?-1:1)});wake()}
  ly=y;if(!fine){let b=null,m=h*.32;rows.forEach(r=>{const q=r.getBoundingClientRect(),d=Math.abs(q.top+q.height/2-h/2);if(d<m){m=d;b=r}});rows.forEach(r=>r.classList.toggle('lit',r===b))}};
addEventListener('scroll',()=>{if(!due){due=true;requestAnimationFrame(onScroll)}},{passive:true});
/* passes: two damped pendulums you can grab */
let id=0,last=0;const swing=ms=>{const dt=Math.min(.033,(ms-last)/1000||.016);last=ms;let on=false;
  hangs.forEach(g=>{if(!g.d){g.v+=(-g.a*26-g.v*1.5)*dt;g.a+=g.v*dt*6;g.a=Math.max(-34,Math.min(34,g.a))}g.e.style.setProperty('--a',g.a.toFixed(2)+'deg');if(g.d||Math.abs(g.v)>.02||Math.abs(g.a)>.03)on=true});id=on?requestAnimationFrame(swing):0};
const wake=()=>{if(!id){last=performance.now();id=requestAnimationFrame(swing)}};
hangs.forEach(g=>{const p=g.e.querySelector('.pass');let px=0,pa=0;const ang=e=>{const r=g.e.parentNode.getBoundingClientRect(),x=r.left+g.e.offsetLeft-g.e.parentNode.offsetLeft+g.e.offsetWidth/2;return -Math.atan2(e.clientX-x,Math.max(120,e.clientY-r.top))*57.3};
  p.addEventListener('pointerdown',e=>{if(e.button)return;g.d=true;px=ang(e);pa=g.a;try{p.setPointerCapture(e.pointerId)}catch(_){}wake()});
  p.addEventListener('pointermove',e=>{if(!g.d)return;const n=Math.max(-34,Math.min(34,pa+ang(e)-px));g.v=(n-g.a)*2.2;g.a=n});
  for(const k of['pointerup','pointercancel','lostpointercapture'])p.addEventListener(k,()=>{g.d=false;wake()})});
/* pointer: hero depth, tile glow, buttons that lean towards the cursor */
if(fine&&!calm){hero.addEventListener('pointermove',e=>hero.style.setProperty('--mx',(e.clientX/innerWidth*2-1).toFixed(3)));
  all('.sk').forEach(k=>k.addEventListener('pointermove',e=>{const r=k.getBoundingClientRect();k.style.setProperty('--x',e.clientX-r.left+'px');k.style.setProperty('--y',e.clientY-r.top+'px')}));
  all('.pill').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener('pointerleave',()=>{b.style.transform=''})})}
onScroll();
}
