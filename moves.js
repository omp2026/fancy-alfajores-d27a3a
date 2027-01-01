/* Page transitions. Each page says which opening it gets, and moves.css draws it. */
{
const KIND={'':'home',index:'home',projects:'projects',movies:'movies',books:'books',interests:'interests',journey:'journey',about:'about',contact:'contact','nepal-nitro':'nitro','aangan-desk':'aangan','nepal-sos':'sos','nepal-sos-demo':'sos'};
const FX={home:['home'],sos:['sos'],movies:['cl','cr'],aangan:['dl','dr'],journey:['plane'],nitro:['flag']};
const PLANE='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 16v-2l-8-5V3.500a1.500 1.500 0 0 0-3 0V9l-8 5v2l8-2.500V19l-2 1.500V22l3.500-1 3.500 1v-1.500L13 19v-5.500z"/></svg>';
const root=document.documentElement;
/* The welcome on the home page is for people who start there, not for those who come from another page. */
const here=()=>KIND[location.pathname.split('/').pop().replace(/\.html$/,'')]||'page';
if(here()!=='home')try{sessionStorage.om=1}catch(_){}
/* Remember where the press was, so a ring can start there on the next page. */
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
  let x=e.clientX,y=e.clientY;if(!x&&!y){const r=a.getBoundingClientRect();x=r.left+r.width/2;y=r.top+r.height/2}
  try{sessionStorage.omAt=(x/innerWidth*100).toFixed(1)+'% '+(y/innerHeight*100).toFixed(1)+'%'}catch(_){}},true);
/* The new page is about to show. */
addEventListener('pagereveal',e=>{
  const vt=e.viewTransition;if(!vt)return;vt.ready.catch(()=>{});
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){vt.skipTransition();return}
  const kind=here();
  let at='';try{at=sessionStorage.omAt||'';delete sessionStorage.omAt}catch(_){}
  const m=/^([\d.]+%) ([\d.]+%)$/.exec(at);if(m){root.style.setProperty('--gx',m[1]);root.style.setProperty('--gy',m[2])}
  root.dataset.go=kind;root.classList.add('went'); // text is already in place, so nothing enters twice
  let box;
  if(FX[kind]){box=document.createElement('div');box.id='fx';box.setAttribute('aria-hidden','true');
    FX[kind].forEach((n,i)=>{const p=document.createElement('i');p.className='fx-'+n;p.style.viewTransitionName=i?'fx-b':'fx-a';if(n==='plane')p.innerHTML=PLANE;box.append(p)});
    root.append(box);
    /* The curtains, doors and plane are gone before the end, so they can't show again. */
    vt.ready.then(()=>{const ms=parseFloat(getComputedStyle(root).getPropertyValue('--t'))*1000||600;box.querySelectorAll('i').forEach(p=>p.animate([{opacity:1},{opacity:1,offset:.82},{opacity:0,offset:.94},{opacity:0}],{duration:ms,fill:'forwards'}))},()=>box.remove())}
  const end=()=>{setTimeout(()=>root.classList.remove('went'),500);box&&box.remove();delete root.dataset.go;root.style.removeProperty('--gx');root.style.removeProperty('--gy')};
  vt.finished.then(end,end)});
}
