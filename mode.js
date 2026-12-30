/* Light and dark. The choice is applied before the page is drawn, and remembered. */
{
const root=document.documentElement,read=()=>{try{return localStorage.omMode}catch(e){}};
const set=l=>{l?root.dataset.theme='light':delete root.dataset.theme;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=l?'#f6f3ee':'#0e0e0f';const b=document.getElementById('mode');if(b)b.setAttribute('aria-label',l?'Switch to dark mode':'Switch to light mode');dispatchEvent(new Event('om-mode'))};
if(read()==='light')set(true);
addEventListener('DOMContentLoaded',()=>{const b=document.getElementById('mode');set(root.dataset.theme==='light');
  b.addEventListener('click',()=>{const l=root.dataset.theme!=='light';try{localStorage.omMode=l?'light':'dark'}catch(e){}
    if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches)return set(l);
    const r=b.getBoundingClientRect();root.style.setProperty('--sx',r.left+r.width/2+'px');root.style.setProperty('--sy2',r.top+r.height/2+'px');root.classList.add('swap');
    document.startViewTransition(()=>set(l)).finished.finally(()=>root.classList.remove('swap'))})});
}
