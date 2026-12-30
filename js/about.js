document.querySelectorAll('.yr').forEach(e=>e.textContent=new Date().getFullYear());
const hd=document.querySelector('header.top');const solid=()=>hd.classList.toggle('solid',scrollY>20);solid();addEventListener('scroll',solid,{passive:true});
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'}):null;
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=(el.dataset.d||0)+'ms';io?io.observe(el):el.classList.add('in')});
const shots=[...document.querySelectorAll('.shot img')],lb=document.getElementById('lb'),lbi=lb.querySelector('img');let cur=0;
function show(n){cur=(n+shots.length)%shots.length;lbi.src=shots[cur].src;lbi.alt=shots[cur].alt;lb.classList.add('open')}
{ /* 3D ring: drag, swipe, arrows or tap. It turns slowly by itself until someone uses it. */
const stage=document.getElementById('stage'),ring=document.getElementById('ring'),cap=document.getElementById('gcap'),cards=[...ring.querySelectorAll('.shot')];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let a=0,to=0,auto=!calm,over=false,seen=false,down=false,moved=false,x0=0,a0=0,v=0,lx=0,front=-1,id=0,last=0;
const paint=()=>{ring.style.setProperty('--a',a.toFixed(2)+'deg');
  cards.forEach((c,i)=>c.style.setProperty('--dim',((1-Math.cos((a+i*60)*Math.PI/180))*.36).toFixed(3)));
  const f=((Math.round(-a/60)%6)+6)%6;if(f!==front){front=f;cards.forEach((c,i)=>c.classList.toggle('front',i===f));cap.textContent=shots[f].alt}};
const tick=t=>{id=0;const dt=Math.min(50,t-last||16);last=t;
  if(!down){if(auto){if(!over&&!lb.classList.contains('open'))a=to=a-dt*.011}else a+=(to-a)*(1-Math.exp(-dt/110))}
  paint();if(seen&&(auto||down||Math.abs(to-a)>.05))id=requestAnimationFrame(tick)};
const wake=()=>{if(!id&&seen){last=performance.now();id=requestAnimationFrame(tick)}};
const go=d=>{auto=false;to=d;if(calm){a=to;paint()}else wake()};
const step=n=>go((Math.round((auto?a:to)/60)-n)*60);
const face=i=>{const t=-i*60;go(t+Math.round((a-t)/360)*360)};
document.getElementById('gprev').onclick=()=>step(-1);document.getElementById('gnext').onclick=()=>step(1);
stage.addEventListener('pointerdown',e=>{if(e.button)return;down=true;moved=false;x0=lx=e.clientX;a0=a;v=0});
addEventListener('pointermove',e=>{if(!down)return;const d=e.clientX-x0;if(!moved&&Math.abs(d)<7)return;moved=true;auto=false;stage.classList.add('drag');v=v*.6+(e.clientX-lx)*.4;lx=e.clientX;a=to=a0+d*.32;wake()},{passive:true});
const up=()=>{if(!down)return;down=false;stage.classList.remove('drag');if(moved)go(Math.round((a+v*3)/60)*60)};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
cards.forEach((c,i)=>{c.addEventListener('click',e=>{if(moved&&e.detail){moved=false;return}if(i===front){auto=false;go(-i*60+Math.round((a+i*60)/360)*360);show(i)}else face(i)});
  c.addEventListener('focus',()=>{if(c.matches(':focus-visible'))face(i)});c.addEventListener('dragstart',e=>e.preventDefault())});
stage.addEventListener('pointerenter',e=>{over=e.pointerType==='mouse'});stage.addEventListener('pointerleave',()=>{over=false});
const eye=new IntersectionObserver(e=>{seen=e[0].isIntersecting;wake()});eye.observe(stage);paint();
}
document.getElementById('lbx').onclick=()=>lb.classList.remove('open');
document.getElementById('lbp').onclick=e=>{e.stopPropagation();show(cur-1)};
document.getElementById('lbn').onclick=e=>{e.stopPropagation();show(cur+1)};
lb.addEventListener('click',e=>{if(e.target===lb)lb.classList.remove('open')});
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')lb.classList.remove('open');if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
