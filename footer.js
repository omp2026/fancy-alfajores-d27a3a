/* Brings the woollen Om to life when the footer comes near. The still picture stays if 3D is not available. */
{
const box=document.querySelector('.fbig'),still=box&&box.querySelector('img'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const load=(src,ok)=>ok()?Promise.resolve():new Promise((y,n)=>{const s=document.createElement('script');s.src=src;s.onload=y;s.onerror=n;document.head.append(s)});
const start=async()=>{
  await load('vendor/three.min.js',()=>window.THREE);await load('avatar.js',()=>window.OmScene);
  const c=document.createElement('canvas');c.className='om';const S=OmScene(THREE,c);
  let id=0,seen=false,mx=0,my=0,x=0,y=0,touch=-1e5;
  const fit=()=>{const r=still.getBoundingClientRect();if(r.width)S.size(Math.round(still.offsetWidth),Math.round(still.offsetHeight),Math.min(devicePixelRatio||1,2))};
  const tick=ms=>{const t=ms/1000,idle=ms-touch>2500;const X=idle?Math.sin(t*.7)*.5:mx,Y=idle?Math.sin(t*.45)*.12:my;x+=(X-x)*.07;y+=(Y-y)*.07;
    S.head.rotation.set(y*.38,x*.62,Math.sin(t*.9)*.025);S.root.rotation.y=x*.16;S.root.position.y=Math.sin(t*1.5)*.018;S.draw();id=seen?requestAnimationFrame(tick):0};
  addEventListener('pointermove',e=>{const r=box.getBoundingClientRect();touch=performance.now();mx=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/(innerWidth*.5)));my=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height*.45)/(innerHeight*.6)))},{passive:true});
  fit();S.draw();still.after(c);still.style.visibility='hidden';
  const ro=new ResizeObserver(()=>{fit();S.draw()});ro.observe(box);
  const eye=new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!id)id=requestAnimationFrame(tick)});eye.observe(box);
};
if(box&&!calm){const near=new IntersectionObserver(e=>{if(e[0].isIntersecting){near.disconnect();start().catch(()=>{still.style.visibility=''})}},{rootMargin:'500px'});near.observe(box)}
}
