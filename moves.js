/* The page transition: a curved wave carries the name of the next page. moves.css draws it. */
{
const NAME={'':['Home','गृहपृष्ठ'],projects:['Projects','परियोजना'],movies:['Movies','चलचित्र'],books:['Books','पुस्तक'],interests:['Interests','रुचि'],journey:['Journey','यात्रा'],about:['About','मेरोबारे'],contact:['Contact','सम्पर्क'],'nepal-nitro':['Nepal Nitro','Nepal Nitro'],'aangan-desk':['Aangan Desk','Aangan Desk'],'nepal-sos':['Nepal SOS','Nepal SOS'],'nepal-sos-demo':['Nepal SOS','Nepal SOS']};
const root=document.documentElement;
const page=u=>u.split('/').pop().replace(/\.html$/,'').replace(/^index$/,'');
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* The welcome on the home page is for people who start there, not for those who come from another page. */
if(page(location.pathname))try{sessionStorage.om=1}catch(_){}
/* Fetch a page as soon as someone points at its link, so the wave starts without a wait. */
const got=new Set();
addEventListener('pointerover',e=>{const a=e.target.closest&&e.target.closest('a[href]');
  if(!a||a.origin!==location.origin||a.hasAttribute('download')||a.target||a.pathname===location.pathname||!(page(a.pathname) in NAME)||got.has(a.pathname))return;
  got.add(a.pathname);const l=document.createElement('link');l.rel='prefetch';l.href=a.pathname;document.head.append(l)},{passive:true});
/* The new page is about to show. */
addEventListener('pagereveal',e=>{
  const vt=e.viewTransition;if(!vt)return;vt.ready.catch(()=>{});
  if(calm()){vt.skipTransition();return}
  const act=window.navigation&&navigation.activation;
  const back=act&&act.navigationType==='traverse'&&act.from&&act.entry&&act.entry.index<act.from.index;
  let ne=false;try{ne=localStorage.omLang==='ne'}catch(_){}
  const n=NAME[page(location.pathname)]||['Om Poudel','ओम पौडेल'],text=n[ne?1:0];
  const box=document.createElement('div');box.id='fx';box.setAttribute('aria-hidden','true');
  box.innerHTML='<div class="wave"></div><div class="word" translate="no"></div>';
  const w=box.lastChild;w.textContent=text;if(/[\u0900-\u097f]/.test(text))w.lang='ne';
  root.append(box);root.dataset.go=back?'back':'on';
  root.classList.add('went'); // text is already in place, so nothing enters twice
  /* The wave has left the screen by now. Hide the real one too, so it can't flash when the transition ends. */
  vt.ready.then(()=>{const hide=box.animate([{opacity:1},{opacity:1,offset:.94},{opacity:0,offset:.96},{opacity:0}],{duration:1100,fill:'forwards'});
    const wave=document.getAnimations().find(x=>x.animationName==='mv-wave');
    if(wave)wave.ready.then(()=>{hide.startTime=wave.startTime}).catch(()=>{})},()=>box.remove());
  const end=()=>{box.remove();delete root.dataset.go;setTimeout(()=>root.classList.remove('went'),500)};
  vt.finished.then(end,end)});
}
