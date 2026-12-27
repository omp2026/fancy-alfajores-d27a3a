/* The woollen Om. One 3D canvas is shared: it moves to whichever place is on screen (top of the home page or the footer).
   The still pictures stay if 3D is not available. */
{
const hosts=[...document.querySelectorAll('.me3,.fbig')],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const load=(src,ok)=>ok()?Promise.resolve():new Promise((y,n)=>{const s=document.createElement('script');s.src=src;s.onload=y;s.onerror=n;document.head.append(s)});
const pic=h=>h.querySelector('img');
let S=null,c=null,host=null,id=0,mx=0,my=0,x=0,y=0,touch=-1e5,busy=false;const on=new Set();
const fit=()=>{const p=pic(host);if(p.offsetWidth)S.size(p.offsetWidth,p.offsetHeight,Math.min(devicePixelRatio||1,2))};
const tick=ms=>{const t=ms/1000,idle=ms-touch>2500,X=idle?Math.sin(t*.7)*.5:mx,Y=idle?Math.sin(t*.45)*.12:my;x+=(X-x)*.07;y+=(Y-y)*.07;
  S.head.rotation.set(y*.38,x*.62,Math.sin(t*.9)*.025);S.root.rotation.y=x*.16;S.root.position.y=Math.sin(t*1.5)*.018;S.eyes.forEach(e=>e.rotation.set(y*.3,x*.42,0));{const q=t%4.3,k=q<.16?1-Math.abs(q/.08-1):0;S.blink(k)}if(!(host.className==='me3'&&host.parentNode.classList.contains('real')))S.draw();id=on.has(host)?requestAnimationFrame(tick):0};
const seat=h=>{if(host===h||!S)return;if(host)pic(host).style.visibility='';host=h;pic(h).after(c);fit();S.draw();pic(h).style.visibility='hidden'};
const start=async h=>{if(S){seat(h);if(!id)id=requestAnimationFrame(tick);return}if(busy)return;busy=true;
  await load('vendor/three.min.js',()=>window.THREE);await load('avatar.js',()=>window.OmScene);
  c=document.createElement('canvas');c.className='om';S=OmScene(THREE,c);seat([...on][0]||h);
  const ro=new ResizeObserver(()=>{fit();S.draw()});hosts.forEach(k=>ro.observe(k));
  addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();touch=performance.now();mx=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/(innerWidth*.5)));my=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height*.42)/(innerHeight*.6)))},{passive:true});
  if(!id)id=requestAnimationFrame(tick)};
if(!calm){const eye=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){on.add(e.target);start(e.target).catch(()=>{hosts.forEach(h=>pic(h).style.visibility='')})}else on.delete(e.target)}),{rootMargin:'60px'});hosts.forEach(h=>eye.observe(h))}
/* top of the home page: switch between the woollen Om and the real photo */
const b=document.getElementById('swap'),hero=document.getElementById('top');
if(b)b.addEventListener('click',()=>{const real=hero.classList.toggle('real');b.textContent=real?'See the woollen me':'See the real me'});
}
