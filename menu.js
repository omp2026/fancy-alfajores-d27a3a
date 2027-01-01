/* The hamburger menu: one button in the header that slides out every page. Without this script the plain links in the header stay. */
{
const nav=document.querySelector('header.top nav'),bar=nav&&nav.querySelector('.menu');
if(bar&&window.HTMLDialogElement){
const I={home:'<path d="M3 11 12 4l9 7M6 9.500V20h12V9.500M10 20v-6h4v6"/>',work:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4v16M16 4v16M3 9h5M3 15h5M16 9h5M16 15h5"/>',book:'<path d="M12 6C10 4.500 7 4 3 4v14c4 0 7 .500 9 2 2-1.500 5-2 9-2V4c-4 0-7 .500-9 2zM12 6v14"/>',star:'<path d="m12 3 2.700 5.700 6.300.800-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.800z"/>',plane:'<path d="M21 3 3 10.500l7 3.500 3.500 7zM10 14l4.500-4.500"/>',me:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.500 7 8.500 6 8.500-6"/>',down:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',chev:'<path d="m6 9 6 6 6-6"/>',x:'<path d="M5 5l14 14M19 5 5 19"/>',bars:'<path d="M3 6h18M3 12h18M3 18h18"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
/* icon, name, page, and the links under it if it opens */
const L=[['home','Home','index.html'],
['work','Projects','projects.html',[['All projects','projects.html'],['Kundali Jodi','kundali-jodi/'],['Nepal Nitro','nepal-nitro.html'],['Aangan Desk','aangan-desk.html'],['Nepal SOS','nepal-sos.html']]],
['film','Movies','movies.html',[['All movies','movies.html#movies'],['Series','movies.html#series'],['Marvel','movies.html#marvel'],['Fast & Furious','movies.html#fast-furious'],['The Conjuring','movies.html#the-conjuring']]],
['book','Books','books.html'],['star','Interests','interests.html'],['plane','Journey','journey.html'],
['me','About','about.html',[['About me','about.html'],['Education','about.html#education'],['Experience','about.html#experience'],['Gallery','about.html#gallery']]],
['mail','Contact','contact.html']];
const esc=s=>s.replace(/&/g,'&amp;'),now=(bar.querySelector('a.on')||{getAttribute(){}}).getAttribute('href');
const d=document.createElement('dialog');d.id='drawer';d.setAttribute('aria-label','Main menu');
d.innerHTML=`<div class="dw-in"><button class="dw-x" type="button" aria-label="Close menu">${svg('x')}</button><nav>`+L.map(([k,n,h,sub],i)=>{const on=h===now;
  return sub?`<button class="dw-r${on?' on':''}" type="button" aria-expanded="${on}" aria-controls="dw-${i}">${svg(k)}<span>${n}</span>${svg('chev')}</button><div class="dw-s" id="dw-${i}"${on?'':' hidden'}>${sub.map(([t,u])=>`<a href="${u}">${esc(t)}</a>`).join('')}</div>`
  :`<a class="dw-r${on?' on':''}" href="${h}"${on?' aria-current="page"':''}>${svg(k)}<span>${n}</span></a>`}).join('')+
`</nav><a class="dw-r dw-cv" href="om_poudel_cv.pdf" download>${svg('down')}<span>Download CV</span></a><p class="dw-h" id="dw-l">Language</p><div class="dw-l" role="group" aria-labelledby="dw-l"><button type="button" data-l="en">English</button><button type="button" data-l="ne" lang="ne">नेपाली</button></div></div>`;
document.body.append(d);
const b=document.createElement('button');b.id='burger';b.type='button';b.setAttribute('aria-label','Open menu');b.setAttribute('aria-haspopup','dialog');b.innerHTML=svg('bars');nav.prepend(b);
const root=document.documentElement;root.classList.add('has-drawer');
let t=0;const shut=()=>{d.classList.remove('in');clearTimeout(t);t=setTimeout(()=>d.close(),matchMedia('(prefers-reduced-motion:reduce)').matches?0:260)};
b.addEventListener('click',()=>{clearTimeout(t);if(!d.open)d.showModal();root.classList.add('locked');d.offsetWidth;d.classList.add('in')});
d.addEventListener('close',()=>{d.classList.remove('in');root.classList.remove('locked')});
d.addEventListener('cancel',e=>{e.preventDefault();shut()});
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.dw-x,a'))return shut();
  const r=e.target.closest('button[aria-expanded]');if(r){const o=r.getAttribute('aria-expanded')!=='true';r.setAttribute('aria-expanded',o);r.nextElementSibling.hidden=!o}
  const l=e.target.closest('[data-l]');if(l&&l.dataset.l!==(root.lang==='ne'?'ne':'en'))document.getElementById('lang').click()});
/* the language buttons follow the page */
const mark=()=>d.querySelectorAll('[data-l]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.l===(root.lang==='ne'?'ne':'en')));
mark();new MutationObserver(mark).observe(root,{attributes:true,attributeFilter:['lang']});
addEventListener('pageshow',e=>{if(e.persisted&&d.open)d.close()});
}
}
