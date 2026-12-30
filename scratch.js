/* Scratch card: rub the 3D Om and the real photo shows through.
   footer.js calls omFrame after each 3D frame. While there are scratches, this canvas stands in for the 3D one:
   the 3D picture with the scratches cut out, the photo behind the cuts, and a little falling dust. */
{
const hero=document.getElementById('top'),box=hero.querySelector('.me3'),photo=hero.querySelector('.me'),swap=document.getElementById('swap');
const out=document.createElement('canvas'),cut=document.createElement('canvas'),pic=document.createElement('canvas');out.className='scr';out.hidden=true;box.append(out);
const o=out.getContext('2d'),m=cut.getContext('2d'),p=pic.getContext('2d'),MW=500,MH=540;cut.width=MW;cut.height=MH;
const GX=20,GY=22,inside=(x,y)=>((x-.5)/.31)**2+((y-.44)/.42)**2<1;let need=0;for(let j=0;j<GY;j++)for(let i=0;i<GX;i++)if(inside((i+.5)/GX,(j+.5)/GY))need++;
let on=false,down=false,moved=0,lx=0,ly=0,seen=new Set(),bits=[],end=0,ex=.5,ey=.4,used=false,hinted=false;
const wipe=()=>{m.clearRect(0,0,MW,MH);seen.clear();bits=[];end=0;on=false;out.hidden=true;box.scratched=false};
const mark=(x,y)=>{const R=.075;for(let j=0;j<GY;j++)for(let i=0;i<GX;i++){const u=(i+.5)/GX,v=(j+.5)/GY;if(inside(u,v)&&Math.hypot(u-x,(v-y)*1.08)<R)seen.add(j*GX+i)}};
/* one rub: a soft core with ragged lines beside it, like a coin on foil */
const rub=(x0,y0,x1,y1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/.02));m.strokeStyle=m.fillStyle='#fff';m.lineCap='round';
  m.lineWidth=MW*.105;m.beginPath();m.moveTo(x0*MW,y0*MH);m.lineTo(x1*MW+.1,y1*MH);m.stroke();
  for(let k=0;k<9;k++){const a=(Math.random()-.5)*MW*.19,b=(Math.random()-.5)*MW*.19;m.lineWidth=2+Math.random()*9;m.beginPath();m.moveTo(x0*MW+a,y0*MH+b);m.lineTo(x1*MW+a+(Math.random()-.5)*14,y1*MH+b+(Math.random()-.5)*14);m.stroke()}
  for(let k=0;k<=n;k++)mark(x0+(x1-x0)*k/n,y0+(y1-y0)*k/n);
  for(let k=0;k<3&&bits.length<90;k++)bits.push({x:x1+(Math.random()-.5)*.09,y:y1+(Math.random()-.5)*.06,u:(Math.random()-.5)*.35,v:-.25-Math.random()*.3,r:Math.random()*6,w:(Math.random()-.5)*14,s:.006+Math.random()*.014,c:['#ff4b33','#c47a48','#e29a68','#33231b','#22315a'][Math.random()*5|0]});
  ex=x1;ey=y1;if(!on){on=true;out.hidden=false;box.scratched=true}
  if(!end&&seen.size/need>.46)end=performance.now()};
const at=e=>{const r=box.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
box.addEventListener('pointerdown',e=>{if(e.button||!ready||hero.classList.contains('real'))return;down=true;moved=0;[lx,ly]=at(e);try{box.setPointerCapture(e.pointerId)}catch(_){}});
box.addEventListener('pointermove',e=>{if(!down)return;for(const q of(e.getCoalescedEvents&&e.getCoalescedEvents().length?e.getCoalescedEvents():[e])){const[x,y]=at(q),d=Math.hypot(x-lx,y-ly);moved+=d;if(moved<.025)continue;used=true;if(d>.004){rub(lx,ly,x,y);lx=x;ly=y}}});
for(const k of['pointerup','pointercancel'])box.addEventListener(k,()=>{down=false});
/* a rub should not also count as a tap */
box.addEventListener('click',e=>{if(moved>=.025){e.stopImmediatePropagation();moved=0}},true);
swap.addEventListener('click',()=>setTimeout(wipe,0));
let ready=false,last=0;
self.omFrame=(gl,host)=>{if(host!==box){gl.style.opacity='';return}ready=true;gl.style.opacity=on?0:'';if(!on)return;
  const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;const W=gl.width,H=gl.height;if(out.width!==W||out.height!==H){out.width=pic.width=W;out.height=pic.height=H}
  let q=0;if(end){q=Math.min(1,(now-end)/650);m.fillStyle='#fff';m.beginPath();m.arc(ex*MW,ey*MH,q*q*MW*1.5,0,7);m.fill()}
  o.globalCompositeOperation='source-over';o.clearRect(0,0,W,H);o.drawImage(gl,0,0);o.globalCompositeOperation='destination-out';o.drawImage(cut,0,0,W,H);
  /* the photo sits exactly where it stands once it is fully revealed */
  const k=W/box.offsetWidth,w=photo.offsetWidth*k,h=photo.offsetHeight*k,x=(W-w)/2,y=(photo.offsetTop-box.offsetTop)*k;
  p.globalCompositeOperation='source-over';p.clearRect(0,0,W,H);p.drawImage(photo,x,y,w,h);p.globalCompositeOperation='destination-in';const f=p.createLinearGradient(0,y+h*.58,0,y+h*.76);f.addColorStop(0,'#000');f.addColorStop(1,'transparent');p.fillStyle=f;p.fillRect(0,0,W,H);p.drawImage(cut,0,0,W,H);
  o.globalCompositeOperation='source-over';o.drawImage(pic,0,0);
  bits=bits.filter(b=>b.y<1.05);for(const b of bits){b.v+=1.9*dt;b.x+=b.u*dt;b.y+=b.v*dt;b.r+=b.w*dt;o.save();o.translate(b.x*W,b.y*H);o.rotate(b.r);o.fillStyle=b.c;const s=b.s*W;o.beginPath();o.moveTo(-s,-s*.6);o.lineTo(s,-s*.2);o.lineTo(-s*.2,s);o.fill();o.restore()}
  if(q>=1){down=false;swap.click()}};
/* after his first hello he asks to be scratched */
self.omHint=h=>{if(h!==box||hinted)return;hinted=true;setTimeout(()=>{if(!used&&!hero.classList.contains('real'))omTalk(box,document.documentElement.lang==='ne'?'मलाई कोट्याउनुहोस्!':'Scratch my face!',4200)},2900)};
}
