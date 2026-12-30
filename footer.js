/* The 3D Om. One 3D canvas is shared: it moves to whichever place is on screen (top of the home page or the footer).
   The still pictures stay if 3D is not available. */
{
const hosts=[...document.querySelectorAll('.me3,.fbig,.chef3')],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const load=(src,ok)=>ok()?Promise.resolve():new Promise((y,n)=>{const s=document.createElement('script');s.src=src;s.onload=y;s.onerror=n;document.head.append(s)});
const pic=h=>h.querySelector('img');
let S=null,c=null,host=null,id=0,mx=0,my=0,x=0,y=0,touch=-1e5,busy=false;const on=new Set();
const fit=()=>{const p=pic(host);if(p.offsetWidth)S.size(p.offsetWidth,p.offsetHeight,Math.min(devicePixelRatio||1,2))};
const tick=ms=>{const t=ms/1000,idle=ms-touch>2500,lost=host.classList.contains('lost'),X=idle?(lost?Math.sin(t*1.15)*1.15:Math.sin(t*.7)*.5):mx,Y=idle?(lost?Math.sin(t*1.9)*.3:Math.sin(t*.45)*.12):my;x+=(X-x)*.07;y+=(Y-y)*.07;
  const w=S.move();S.head.rotation.set(y*.38-w*.06,x*.62*(1-w*.6)-w*.16,Math.sin(t*.9)*.025+w*(.07+Math.sin(t*5.5)*.035));S.root.rotation.y=x*.16;S.root.position.y=Math.sin(t*1.5)*.018;S.eyes.forEach(e=>e.rotation.set(y*.3,x*.42,0));{const q=t%4.3,k=q<.16?1-Math.abs(q/.08-1):0;S.blink(k)}if(!(host.classList.contains('me3')&&host.parentNode.classList.contains('real'))){S.draw();if(self.omFrame)omFrame(c,host)}id=on.has(host)?requestAnimationFrame(tick):0};
const seat=h=>{if(host===h||!S)return;if(host)pic(host).style.visibility='';host=h;S.hat(h.classList.contains('chef3'));pic(h).after(c);fit();S.draw();pic(h).style.visibility='hidden'};
const start=async h=>{if(S){seat(h);if(!id)id=requestAnimationFrame(tick);return}if(busy)return;busy=true;
  await load('vendor/three.min.js',()=>window.THREE);await load('avatar.js?v=4',()=>window.OmScene);
  c=document.createElement('canvas');c.className='om';S=OmScene(THREE,c);seat([...on][0]||h);
  const ro=new ResizeObserver(()=>{fit();S.draw()});hosts.forEach(k=>ro.observe(k));
  addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();touch=performance.now();mx=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/(innerWidth*.5)));my=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height*.42)/(innerHeight*.6)))},{passive:true});
  if(!id)id=requestAnimationFrame(tick)};
if(!calm){const eye=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){on.add(e.target);start(e.target).catch(()=>{hosts.forEach(h=>pic(h).style.visibility='')})}else on.delete(e.target)}),{rootMargin:'60px'});hosts.forEach(h=>eye.observe(h))}
/* tap him and he waves, with a word in one of three languages */
const says=['नमस्ते!','G\u2019day!','Hello!'];let n=0,off=0;
const talk=(h,t,ms)=>{let b=h.querySelector('.say');if(!b){b=document.createElement('span');b.className='say';h.append(b)}b.textContent=t;b.classList.add('on');clearTimeout(off);off=setTimeout(()=>b.classList.remove('on'),ms)};self.omTalk=talk;
const hi=h=>{if(calm||!S||host!==h||S.waving()||h.scratched)return;S.wave();talk(h,h.classList.contains('chef3')?['Order up!','खाना तयार!'][n%2]:h.classList.contains('lost')?'Lost too?':says[n%3],2200);n++;if(self.omHint)omHint(h)};
hosts.forEach(h=>h.addEventListener('click',()=>hi(h)));
/* he says hello once, after the welcome screen has gone */
{const m=document.querySelector('.hero3 .me3,.lost');if(m)setTimeout(()=>{if(!document.hidden&&scrollY<innerHeight*.5)hi(m)},document.documentElement.classList.contains('seen')?2600:5600)}
/* top of the home page: switch between the 3D Om and the real photo */
const b=document.getElementById('swap'),hero=document.getElementById('top');
if(b)b.addEventListener('click',()=>{const real=hero.classList.toggle('real');b.textContent=real?'See the 3D me':'See the real me'});
}
