/* Project clips: they play only while on screen, and each has a pause button. */
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.clip').forEach(c=>{const v=c.querySelector('video'),b=c.querySelector('button'),name=b.getAttribute('aria-label').split(': ')[1];let held=calm;
  const show=()=>{c.classList.toggle('on',!v.paused);b.setAttribute('aria-label',(v.paused?'Play':'Pause')+' clip: '+name)},go=()=>v.play().catch(()=>{});
  v.addEventListener('play',show);v.addEventListener('pause',show);
  c.addEventListener('click',()=>{held=!v.paused;held?v.pause():go()});
  new IntersectionObserver(e=>{e[0].isIntersecting?held||go():v.pause()},{threshold:.35}).observe(c)});
}
