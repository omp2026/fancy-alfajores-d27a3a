document.querySelectorAll('.yr').forEach(e=>e.textContent=new Date().getFullYear());
const hd=document.querySelector('header.top');const solid=()=>hd.classList.toggle('solid',scrollY>20);solid();addEventListener('scroll',solid,{passive:true});
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'}):null;
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=(el.dataset.d||0)+'ms';io?io.observe(el):el.classList.add('in')});
