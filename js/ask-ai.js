(()=>{const box=document.getElementById('ai-box'),log=document.getElementById('ai-log'),f=document.getElementById('ai-f'),inp=document.getElementById('ai-in'),sug=document.getElementById('ai-sug');const hist=[];let busy=false;
const add=(t,c)=>{const d=document.createElement('div');d.className='ai-m '+c;d.textContent=t;log.appendChild(d);log.scrollTop=log.scrollHeight;return d};
const open=()=>{box.classList.add('open');if(!log.children.length)add("Hi! I'm Om's website assistant. Ask me about Om, his projects, or anything general.",'bot');inp.focus()};
document.getElementById('ai-fab').addEventListener('click',()=>box.classList.contains('open')?box.classList.remove('open'):open());
document.getElementById('ai-x').addEventListener('click',()=>box.classList.remove('open'));
addEventListener('keydown',e=>{if(e.key==='Escape')box.classList.remove('open')});
sug.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{inp.value=b.textContent;f.requestSubmit()}));
f.addEventListener('submit',async e=>{e.preventDefault();const q=inp.value.trim();if(!q||busy)return;busy=true;inp.value='';sug.style.display='none';add(q,'me');hist.push({role:'user',text:q});const w=add('Thinking…','bot wait');
try{const r=await fetch('/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({messages:hist.slice(-8)})});let d={};try{d=await r.json()}catch(_){}
if(r.ok&&d.reply){w.textContent=d.reply;hist.push({role:'model',text:d.reply})}else{w.textContent=d.error||"The assistant isn't available here yet. You can email Om at contact@ompoudel.name.np.";hist.pop()}}
catch(_){w.textContent="The assistant isn't available here yet. You can email Om at contact@ompoudel.name.np.";hist.pop()}
w.classList.remove('wait');busy=false;inp.focus()});
/* Phones: tapping Send closes the keyboard and moves the button before the tap lands, so send on finger lift and keep the focus in the box. */
const send=f.querySelector('button');
send.addEventListener('mousedown',e=>e.preventDefault());
send.addEventListener('touchend',e=>{if(!e.cancelable)return;e.preventDefault();f.requestSubmit()});
})();
