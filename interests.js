/* Interests, hacker theme: ten animated neon models on a turning ring, falling code behind, a small code panel below. */
{
const items=[
 {n:'Driving',t:'An open road and somewhere new at the end of it.',c:'#ff5d73'},
 {n:'Reading',t:'One more chapter, always.',c:'#f5b942'},
 {n:'Technology',t:'How things work, and how to build the next one.',c:'#38bdf8',l:['See my projects','projects.html']},
 {n:'Football',t:'Argentina supporter. Vamos!',c:'#7cc4f5'},
 {n:'Astronomy and space science',s:'Astronomy',t:'Planets, moons, stars and everything still unexplained.',c:'#a78bfa'},
 {n:'Vedic astrology',t:'Rashi, the nine grahas and the Janma Kundali birth chart.',c:'#f6c453'},
 {n:'Making games',t:'Including Nepal Nitro, my 3D street racing game.',c:'#34d399',l:['See Nepal Nitro','nepal-nitro.html']},
 {n:'Content creation',t:'Making videos for TikTok and YouTube.',c:'#fb7185'},
 {n:'Investing',t:'Markets, patience and the long term.',c:'#4ade80'},
 {n:'DJing',t:'Mixing tracks and reading the room.',c:'#c084fc'}];
const $=i=>document.getElementById(i),N=items.length,S=Math.PI*2/N;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const stage=$('istage'),name=$('iname'),text=$('itext'),link=$('ilink'),picks=[...document.querySelectorAll('.pick')];
let cur=-1,a=0,to=0,auto=!calm,timer=0,paint=()=>{};
const num=$('inum');let typing=0;
const type=t=>{clearInterval(typing);text.setAttribute('aria-label',t);if(calm||cur<0){text.textContent=t;return}let k=0;text.textContent='';typing=setInterval(()=>{text.textContent=t.slice(0,k+=2);if(k>=t.length)clearInterval(typing)},28)};
const label=i=>{if(i===cur)return;cur=i;const d=items[i];name.textContent=d.n;num.textContent=i;type(d.t);
  document.querySelector('.istage').style.setProperty('--c',d.c);
  link.hidden=!d.l;if(d.l){link.textContent='> '+d.l[0];link.href=d.l[1]}
  picks.forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
const idx=v=>((Math.round(-v/S)%N)+N)%N;
const turn=v=>{to=v;label(idx(v));if(calm)a=to;paint()};
const step=n=>turn((Math.round(to/S)-n)*S);
const face=i=>{const t=-i*S;turn(t+Math.round((to-t)/(2*Math.PI))*2*Math.PI)};
const mine=()=>{auto=false;name.closest('.code').children[1].setAttribute('aria-live','polite')};
picks.forEach((b,i)=>b.addEventListener('click',()=>{mine();face(i);const r=stage.getBoundingClientRect();if(r.top<0||r.bottom<200)stage.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})}));
$('iprev').onclick=()=>{mine();step(-1)};$('inext').onclick=()=>{mine();step(1)};
label(0);

const T=window.THREE;let gl;
try{gl=T&&new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){}
if(!gl){stage.hidden=true}else{
stage.append(gl.domElement);
gl.outputEncoding=T.sRGBEncoding;
const scene=new T.Scene();scene.fog=new T.Fog(0x020805,10,25);
const cam=new T.PerspectiveCamera(38,1,.1,80);
scene.add(new T.HemisphereLight(0xd8ffe8,0x0a2a18,.85));
const key=new T.DirectionalLight(0xfff1e0,1.05);key.position.set(4.5,8,14);key.target.position.set(0,.8,8);scene.add(key,key.target);
const rim=new T.PointLight(0x39ff88,1.1,16);rim.position.set(-5,4,5);scene.add(rim);

const mat=(c,o={})=>{const m=new T.MeshPhongMaterial({color:new T.Color(c).convertSRGBToLinear().multiplyScalar(o.d||o.e?1:.13),shininess:o.s??45,specular:0x333a48,flatShading:!!o.f,side:o.d?T.DoubleSide:T.FrontSide,emissive:new T.Color(o.e||0).convertSRGBToLinear(),emissiveIntensity:o.i??1});m.userData.c=c;return m};
/* dark solids with a glowing outline in their own colour; round things get a light wireframe */
const glow={},neon=(c,o)=>glow[c+o]||(glow[c+o]=new T.LineBasicMaterial({color:new T.Color(c).lerp(new T.Color('#ffffff'),.12),transparent:o<1,opacity:o}));
const lift=c=>{const k=new T.Color(c),h={};k.getHSL(h);return '#'+k.setHSL(h.h,h.s,Math.max(h.l,.56)).getHexString()};
const put=(p,g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const raw=m.isMaterial?null:m,o=new T.Mesh(g,raw?mat(raw):m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);p.add(o);
  const c=raw||(m.userData.c&&!m.map&&m.side!==T.DoubleSide?m.userData.c:null);
  if(c&&g.type!=='TubeGeometry'){const ro=g.type==='SphereGeometry',q=ro?g.parameters.radius:0;
    if(!ro)o.add(new T.LineSegments(new T.EdgesGeometry(g,30),neon(lift(c),1)));
    else if(q>.12)o.add(new T.LineSegments(new T.WireframeGeometry(new T.SphereGeometry(q*1.004,16,11)),neon(lift(c),.5)))}
  return o};
const rb=(w,h,d,r=.08)=>{const s=new T.Shape(),x=w/2,y=h/2,q=Math.min(r,x*.98,y*.98);
  s.moveTo(-x+q,-y);s.lineTo(x-q,-y);s.quadraticCurveTo(x,-y,x,-y+q);s.lineTo(x,y-q);s.quadraticCurveTo(x,y,x-q,y);s.lineTo(-x+q,y);s.quadraticCurveTo(-x,y,-x,y-q);s.lineTo(-x,-y+q);s.quadraticCurveTo(-x,-y,-x+q,-y);
  const b=Math.min(.035,d*.25),g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelSize:0,bevelThickness:b,bevelSegments:2,curveSegments:8});g.translate(0,0,-(d-2*b)/2);return g};
const cyl=(r,h,n=40,r2=r)=>new T.CylinderGeometry(r2,r,h,n),ball=(r,n=28)=>new T.SphereGeometry(r,n,n*.7|0),box=(w,h,d)=>new T.BoxGeometry(w,h,d);
const grp=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
const PI=Math.PI,sin=Math.sin,cos=Math.cos;

/* Each builder fills g (standing on y=0, about 2.6 wide) and returns its animation. */
const make=[
g=>{ /* Driving */
  put(g,rb(3,1.5,.1,.2),'#2b3446',0,.05,0,-PI/2);
  const dash=[];for(let i=0;i<5;i++)dash.push(put(g,box(.34,.02,.07),'#ffd447',0,.115,0));
  const car=grp(g,0,.12,0);
  const side=new T.Shape();side.moveTo(-1.15,.2);side.lineTo(-1.15,.52);side.quadraticCurveTo(-1.12,.64,-.9,.66);side.lineTo(-.62,.68);side.quadraticCurveTo(-.4,1.06,-.12,1.08);side.lineTo(.2,1.06);side.quadraticCurveTo(.42,1.02,.62,.68);side.quadraticCurveTo(1.12,.62,1.17,.44);side.lineTo(1.17,.2);side.closePath();
  const eg=new T.ExtrudeGeometry(side,{depth:.8,bevelEnabled:true,bevelSize:.05,bevelThickness:.06,bevelSegments:3,curveSegments:10});eg.translate(0,0,-.4);put(car,eg,mat('#ef2f4b',{s:110}));
  const w=new T.Shape();w.moveTo(-.5,.7);w.quadraticCurveTo(-.32,1,-.1,1);w.lineTo(.18,.99);w.quadraticCurveTo(.34,.95,.48,.7);w.closePath();
  const wg=new T.ExtrudeGeometry(w,{depth:.95,bevelEnabled:false});wg.translate(0,0,-.475);put(car,wg,mat('#13233f',{s:140}));
  put(car,box(.05,.28,.97),'#ef2f4b',.02,.85,0);
  for(const z of[-.3,.3]){put(car,ball(.085,14),mat('#fff6cf',{e:'#fff0b0'}),1.18,.47,z);put(car,box(.05,.09,.2),mat('#ff2040',{e:'#ff2040'}),-1.2,.5,z)}
  const wh=[];for(const x of[-.68,.7])for(const z of[-.45,.45]){const q=grp(car,x,.24,z);put(q,cyl(.25,.18),'#10151f',0,0,0,PI/2);put(q,cyl(.15,.2,24),'#cfd8e6',0,0,0,PI/2);for(let k=0;k<3;k++)put(q,box(.26,.04,.215),'#5b6880',0,0,0,0,0,k*PI/3);wh.push(q)}
  return t=>{wh.forEach(q=>q.rotation.z=-t*9);dash.forEach((d,i)=>{d.position.x=1.25-((t*1.7+i*.5)%2.5)});car.position.y=.12+Math.abs(sin(t*7))*.018;car.rotation.z=sin(t*2.2)*.012;car.position.x=sin(t*.9)*.09}},
g=>{ /* Reading */
  const b=grp(g,0,.35,0);b.rotation.x=.5;
  const leaf=(s,c,w,h,d,y)=>{const p=grp(b,0,y,0);put(p,box(w,d,h),c,s*w/2,0,0);p.rotation.z=s*.16;return p};
  leaf(1,'#a8322f',1.42,1.95,.07,-.08);leaf(-1,'#a8322f',1.42,1.95,.07,-.08);leaf(1,'#fbf4e2',1.3,1.8,.16,.03);leaf(-1,'#fbf4e2',1.3,1.8,.16,.03);
  for(const s of[1,-1]){const p=grp(b,0,.115,0);p.rotation.z=s*.16;for(let i=0;i<7;i++)put(p,box(i%3===2?.7:.98,.008,.045),'#8f8570',s*(i%3===2?.51:.65),0,-.66+i*.22)}
  const fl=[0,1,2].map(()=>{const m=new T.PlaneGeometry(1.28,1.78,10,1);m.rotateX(-PI/2);m.translate(.64,0,0);const o=put(b,m,mat('#fffaf0',{d:1}),0,.12,0);o.userData=m.attributes.position.array.slice();return o});
  const gl0=[...Array(7)].map((_,i)=>put(b,new T.OctahedronGeometry(.07),mat('#ffd36b',{e:'#f5a623',i:.7})));
  return t=>{fl.forEach((o,i)=>{const k=((t*.32+i/3)%1),e=k*k*(3-2*k),A=.17+e*(PI-.34),p=o.geometry.attributes.position,u=o.userData;
      for(let j=0;j<p.count;j++){const x=u[j*3],q=A-sin(PI*e)*.55*(x/1.28);p.array[j*3]=cos(q)*x;p.array[j*3+1]=sin(q)*x}
      p.needsUpdate=true;o.geometry.computeVertexNormals()});
    gl0.forEach((o,i)=>{const k=(t*.22+i/7)%1;o.position.set(sin(i*2.4)*.8*(.3+k),.3+k*1.7,cos(i*1.7)*.4);o.rotation.y=t*2;o.scale.setScalar(sin(PI*k)+.001)})}},
g=>{ /* Technology */
  const l=grp(g,0,.12,.25);put(l,rb(2.3,1.45,.12,.1),'#b9c4d6',0,0,0,-PI/2);
  for(let r=0;r<4;r++)for(let c=0;c<11;c++)put(l,box(.145,.03,.13),'#27324a',-.85+c*.17,.075,-.48+r*.18);
  put(l,box(.7,.012,.36),'#98a5bb',0,.066,.45);
  const s=grp(l,0,.06,-.7);s.rotation.x=-.24;put(s,rb(2.3,1.5,.08,.1),'#b9c4d6',0,.75,0);put(s,box(2.12,1.32,.01),mat('#071426',{e:'#06182e'}),0,.76,.045);
  const cs=['#38bdf8','#5eead4','#f472b6','#facc15'],ln=[];for(let i=0;i<7;i++){const w=[.9,1.25,.7,1.1,.55,1.3,.8][i],m=box(w,.07,.012);m.translate(w/2,0,0);ln.push(put(s,m,mat(cs[i%4],{e:cs[i%4]}),-.9+(i%3)*.16,1.28-i*.165,.056))}
  const cube=[...Array(3)].map((_,i)=>put(g,new T.BoxGeometry(.24,.24,.24),mat(cs[i],{e:cs[i],i:.35})));
  return t=>{ln.forEach((o,i)=>o.scale.x=Math.max(.02,Math.min(1,((t*.9)%8.5)-i*.8)));cube.forEach((o,i)=>{const q=t*.9+i*2.09;o.position.set(cos(q)*1.55,1.35+sin(t*1.6+i)*.22,sin(q)*1.0);o.rotation.set(t,t*1.3,0)})}},
g=>{ /* Football */
  put(g,cyl(1.35,.1,48),'#2f9e4f',0,.05,0);put(g,new T.TorusGeometry(.8,.018,6,48),'#eaf7ee',0,.105,0,PI/2);
  const ic=new T.IcosahedronGeometry(1,0).attributes.position,V=[];for(let i=0;i<ic.count;i++){const v=new T.Vector3().fromBufferAttribute(ic,i).normalize();if(!V.some(q=>q.distanceTo(v)<.01))V.push(v)}
  const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const cx=cv.getContext('2d'),im=cx.createImageData(1024,512),P=new T.Vector3();
  /* hexagon centres are the 20 face centres; the nearest centre decides the panel */
  const F=[];for(let i=0;i<ic.count;i+=3)F.push(new T.Vector3().fromBufferAttribute(ic,i).add(new T.Vector3().fromBufferAttribute(ic,i+1)).add(new T.Vector3().fromBufferAttribute(ic,i+2)).normalize());
  for(let y=0;y<512;y++)for(let x=0;x<1024;x++){const th=y/512*PI,ph=x/1024*2*PI;P.set(-cos(ph)*sin(th),cos(th),sin(ph)*sin(th));
    let b1=-9,b2=-9,pent=false;for(const v of V){const d=v.dot(P)*1.0-.0;const k=d-.016;if(k>b1){b2=b1;b1=k;pent=true}else if(k>b2)b2=k}
    for(const v of F){const k=v.dot(P);if(k>b1){b2=b1;b1=k;pent=false}else if(k>b2)b2=k}
    const seam=b1-b2<.011,c=pent?[24,28,40]:seam?[120,130,148]:[248,250,252],o=(y*1024+x)*4;im.data[o]=c[0];im.data[o+1]=c[1];im.data[o+2]=c[2];im.data[o+3]=255}
  cx.putImageData(im,0,0);const tx=new T.CanvasTexture(cv);tx.encoding=T.sRGBEncoding;
  const bl=put(g,ball(.52,40),new T.MeshPhongMaterial({map:tx,shininess:60,specular:0x444444}),-.3,.62,.35);
  put(g,cyl(.035,2.5,12),'#dfe6f0',.55,1.3,-.45);put(g,ball(.07,12),'#f6c453',.55,2.58,-.45);
  const fl=grp(g,.58,2.05,-.45),st=['#74acdf','#ffffff','#74acdf'].map((c,i)=>{const m=new T.PlaneGeometry(1.25,.28,14,1);m.translate(.625,.28-i*.28,0);const o=put(fl,m,mat(c,{d:1,e:c,i:.18}));o.userData=m.attributes.position.array.slice();return o});
  const sun=put(fl,new T.CircleGeometry(.09,20),mat('#f6b40e',{d:1,e:'#f6b40e',i:.5}),.62,0,.02);
  fl.rotation.y=.12;fl.position.x-=0;
  const wave=(x,t)=>sin(x*5-t*5)*.1*x;
  return t=>{const k=(t*1.05)%1,h=4*k*(1-k),q=k<.06||k>.94?.9:1;bl.position.y=.6+h*1.15;bl.scale.set(1/Math.sqrt(q),q,1/Math.sqrt(q));bl.rotation.set(t*2.1,t*1.1,0);
    st.forEach(o=>{const p=o.geometry.attributes.position,u=o.userData;for(let j=0;j<p.count;j++)p.array[j*3+2]=wave(u[j*3],t);p.needsUpdate=true;o.geometry.computeVertexNormals()});sun.position.z=wave(.62,t)+.025}},
g=>{ /* Astronomy */
  const s=grp(g,0,1.35,0);s.rotation.z=.36;const pl=grp(s);
  put(pl,ball(.68,40),'#e0a765');for(const[y,h,c]of[[.3,.1,'#c98549'],[.08,.13,'#f2cf97'],[-.2,.12,'#b9743f'],[-.42,.07,'#f2cf97']]){const r=Math.sqrt(.69*.69-y*y);put(pl,new T.CylinderGeometry(Math.sqrt(Math.max(.01,.692**2-(y+h/2)**2)),Math.sqrt(Math.max(.01,.692**2-(y-h/2)**2)),h,40,1,true),c,0,y,0)}
  put(s,new T.RingGeometry(.92,1.18,64),mat('#d9c3a0',{d:1,e:'#5a4a33'}),0,0,0,PI/2);put(s,new T.RingGeometry(1.23,1.42,64),mat('#a88f6c',{d:1,e:'#3c3122'}),0,0,0,PI/2);
  const m1=put(g,ball(.15,20),'#cfd6e2'),m2=put(g,ball(.1,16),'#6fb7ff');
  const r=grp(g);put(r,cyl(.09,.34,18),'#f4f7fb');put(r,new T.ConeGeometry(.09,.18,18),'#ef2f4b',0,.26,0);for(let i=0;i<3;i++)put(r,box(.02,.14,.12),'#ef2f4b',sin(i*2.09)*.1,-.14,cos(i*2.09)*.1,0,i*2.09);
  const f=put(r,new T.ConeGeometry(.06,.24,12),mat('#ffb347',{e:'#ff8a1f'}),0,-.29,0,PI);
  const st=[...Array(9)].map((_,i)=>put(g,new T.OctahedronGeometry(.05),mat('#fff',{e:'#e6ecff'}),sin(i*2.6)*1.5,.45+(i*.37%2.1),cos(i*1.9)*.8-.5));
  return t=>{pl.rotation.y=t*.5;m1.position.set(cos(t*.8)*1.62,1.35+sin(t*.8)*.5,sin(t*.8)*1.1);m2.position.set(cos(-t*1.2+2)*1.1,1.35+cos(t*1.2)*.75,sin(-t*1.2+2)*1.1);
    const q=t*.95+3,X=cos(q)*1.5,Z=sin(q)*1.25;r.position.set(X,1.3+sin(q*2)*.35,Z);r.lookAt(g.localToWorld(new T.Vector3(cos(q+.12)*1.5,1.3+sin((q+.12)*2)*.35,sin(q+.12)*1.25)));r.rotateX(PI/2);f.scale.y=.8+sin(t*30)*.25;st.forEach((o,i)=>o.scale.setScalar(.7+.5*sin(t*3+i*1.7)))}},
g=>{ /* Vedic astrology: the North Indian birth-chart layout */
  const k=grp(g,0,1.38,0);put(k,rb(2.1,2.1,.1,.06),'#6b1424');const gold=mat('#f3c14b',{s:120,e:'#5a3b05'}),L=1.9;
  const bar=(x1,y1,x2,y2)=>{const l=Math.hypot(x2-x1,y2-y1);put(k,box(l+.05,.055,.07),gold,(x1+x2)/2,(y1+y2)/2,.075,0,0,Math.atan2(y2-y1,x2-x1));put(k,box(l+.05,.055,.07),gold,(x1+x2)/2,(y1+y2)/2,-.075,0,0,Math.atan2(y2-y1,x2-x1))},h=L/2;
  bar(-h,h,h,h);bar(-h,-h,h,-h);bar(-h,-h,-h,h);bar(h,-h,h,h);bar(-h,-h,h,h);bar(-h,h,h,-h);bar(0,h,h,0);bar(h,0,0,-h);bar(0,-h,-h,0);bar(-h,0,0,h);
  const cs=['#ff9d2e','#eef2fa','#e23b3b','#35b36b','#ffd23f','#ffe9f2','#3b57c4','#6d7690','#a8743d'];
  const nine=cs.map((c,i)=>put(g,ball(i?.1:.15,18),mat(c,{e:c,i:.45})));
  return t=>{k.rotation.y=sin(t*.6)*.45;k.position.y=1.38+sin(t*1.1)*.05;nine.forEach((o,i)=>{const q=t*.55+i*2*PI/9;o.position.set(cos(q)*1.62,1.38+sin(q)*.42,sin(q)*1.1)})}},
g=>{ /* Making games */
  const p=grp(g,0,1.15,0);p.rotation.x=-.42;const w=mat('#eef2f9',{s:70}),d='#26314a';
  const sh=new T.Shape();sh.moveTo(-.75,.55);sh.lineTo(.75,.55);sh.bezierCurveTo(1.25,.55,1.42,.05,1.42,-.5);sh.bezierCurveTo(1.42,-.98,.98,-.98,.78,-.6);sh.quadraticCurveTo(.66,-.38,.42,-.38);sh.lineTo(-.42,-.38);sh.quadraticCurveTo(-.66,-.38,-.78,-.6);sh.bezierCurveTo(-.98,-.98,-1.42,-.98,-1.42,-.5);sh.bezierCurveTo(-1.42,.05,-1.25,.55,-.75,.55);
  const m=new T.ExtrudeGeometry(sh,{depth:.2,bevelEnabled:true,bevelSize:.07,bevelThickness:.1,bevelSegments:5,curveSegments:16});m.translate(0,0,-.1);put(p,m,w);
  put(p,box(.42,.14,.1),d,-.78,.14,.22);put(p,box(.14,.42,.1),d,-.78,.14,.22);
  const bs=[['#34d399',0,-.17],['#fb5a6d',.17,0],['#4aa8ff',-.17,0],['#ffd23f',0,.17]].map(([c,x,y])=>put(p,cyl(.085,.12,22),mat(c,{e:c,i:.3}),.8+x,.14+y,.23,PI/2));
  const js=[-.36,.36].map(x=>{const j=grp(p,x,-.16,.2);put(j,cyl(.17,.04,26),d,0,0,.01,PI/2);put(j,cyl(.05,.16,14),d,0,0,.08,PI/2);put(j,cyl(.13,.06,24),'#3b4967',0,0,.17,PI/2);return j});
  put(p,rb(.2,.1,.05,.04),mat('#5eead4',{e:'#5eead4'}),0,.2,.21);
  const px=[...Array(6)].map((_,i)=>put(g,box(.15,.15,.15),mat(['#34d399','#fb5a6d','#4aa8ff','#ffd23f'][i%4],{e:'#101828'})));
  return t=>{bs.forEach((b,i)=>b.position.z=.23-Math.max(0,sin(t*5-i*1.57))**6*.07);js.forEach((j,i)=>j.rotation.set(sin(t*2+i)*.35,cos(t*1.7+i)*.35,0));p.position.y=1.12+sin(t*1.5)*.06;p.rotation.z=sin(t*1.1)*.07;
    px.forEach((o,i)=>{const k=(t*.35+i/6)%1;o.position.set(sin(i*2.2)*1.25,1.2+k*1.35,-.5+cos(i*3)*.3);o.rotation.set(t+i,t,0);o.scale.setScalar(sin(PI*k)+.001)})}},
g=>{ /* Content creation */
  put(g,cyl(.05,1.2,12),'#39445c',0,.62,-.1);for(let i=0;i<3;i++){const q=i*2.09+.5;put(g,cyl(.03,.8,10),'#39445c',sin(q)*.3,.26,cos(q)*.3-.1,cos(q)*-.85,0,sin(q)*.85)}
  const h=grp(g,0,1.55,0),li=mat('#fff4e0',{e:'#ffe2b8',i:.9});put(h,new T.TorusGeometry(.95,.1,14,60),li,0,0,-.12);put(h,new T.TorusGeometry(.95,.125,10,60),'#2a3348',0,0,-.17);
  const ph=grp(h);put(ph,rb(.78,1.42,.1,.12),'#0f1728');put(ph,rb(.7,1.33,.02,.1),mat('#2a1b52',{e:'#3a1f6b',i:.7}),0,0,.055);
  const tr=new T.Shape();tr.moveTo(-.13,-.17);tr.lineTo(.19,0);tr.lineTo(-.13,.17);tr.closePath();const pg=new T.ExtrudeGeometry(tr,{depth:.05,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2});const pb=put(ph,pg,mat('#fff',{e:'#ccc',i:.4}),0,.1,.08);
  put(ph,box(.56,.035,.012),'#6b5a94',0,-.48,.07);const m=box(.56,.035,.016);m.translate(.28,0,0);const bar=put(ph,m,mat('#fb7185',{e:'#fb7185'}),-.28,-.48,.074);
  const hs=new T.Shape();hs.moveTo(0,-.13);hs.bezierCurveTo(-.24,.03,-.13,.2,0,.09);hs.bezierCurveTo(.13,.2,.24,.03,0,-.13);const hg=new T.ExtrudeGeometry(hs,{depth:.05,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:2});
  const he=[...Array(6)].map((_,i)=>put(h,hg,mat(i%2?'#ff4d6d':'#5eead4',{e:i%2?'#a01030':'#0f6f63'})));
  return t=>{pb.scale.setScalar(1+sin(t*4)*.09);bar.scale.x=Math.max(.01,(t*.2)%1);h.rotation.y=sin(t*.8)*.16;li.emissiveIntensity=.8+sin(t*2)*.15;he.forEach((o,i)=>{const k=(t*.3+i/6)%1;o.position.set(.45+sin(i*2+k*5)*.22+(i%3)*.12,-.55+k*1.6,.3);o.rotation.y=sin(t*2+i)*.6;o.scale.setScalar(sin(PI*k)*1.05+.001)})}},
g=>{ /* Investing */
  put(g,rb(2.7,1.3,.1,.1),'#1f3a4d',0,.05,0,-PI/2);const H=[.45,.7,.6,1.05,1.45],bs=H.map((v,i)=>{const m=rb(.36,1,.36,.05);m.translate(0,.5,0);return put(g,m,mat(i===2?'#f2657a':'#35c26f',{s:70}),-1+i*.5,.1,.1)});
  const pt=H.map((v,i)=>new T.Vector3(-1+i*.5,v+.42,.1));pt[4].y+=.05;const cu=new T.CatmullRomCurve3(pt),tg=new T.TubeGeometry(cu,60,.04,8),tb=put(g,tg,mat('#ffd447',{e:'#8a6200'}));const n=tg.index.count;
  const ar=put(g,new T.ConeGeometry(.12,.28,20),mat('#ffd447',{e:'#8a6200'}));
  const co=[...Array(4)].map(()=>{const c=grp(g);put(c,cyl(.2,.06,30),mat('#f3c14b',{s:120,e:'#4a3205'}),0,0,0,PI/2);put(c,new T.TorusGeometry(.14,.015,6,24),'#b98618',0,0,.032);return c});
  const up=new T.Vector3(0,1,0);
  return t=>{const c=t%10,e=Math.min(1,c/2.2),s=.5+.5*(1-(1-e)**3);bs.forEach((b,i)=>{b.scale.y=Math.max(.03,H[i]*Math.min(1,Math.max(0,s*1.8-i*.2))*(1+sin(t*2+i)*.025))});
    const q=Math.max(.02,Math.min(1,(c-.7)/2.2)),j=Math.floor(q*60);tg.setDrawRange(0,Math.floor(n*j/60));const u=j/60;ar.position.copy(cu.getPoint(u));ar.quaternion.setFromUnitVectors(up,cu.getTangent(u));
    co.forEach((o,i)=>{const k=(t*.28+i/4)%1;o.position.set(-1.05+i*.62,2.75-k*2.3,.62);o.rotation.y=t*3+i;o.scale.setScalar(Math.min(1,sin(PI*k)*2)+.001)})}},
g=>{ /* DJing */
  const b=grp(g,0,.28,0);b.rotation.x=.32;put(b,rb(2.9,1.55,.24,.1),'#202a40',0,.12,0,-PI/2);
  const ds=[-.87,.87].map((x,i)=>{const d=grp(b,x,.27,0);put(d,cyl(.52,.05,48),'#0c111c');for(const r of[.44,.36,.28])put(d,new T.TorusGeometry(r,.006,4,48),'#39445e',0,.028,0,PI/2);put(d,cyl(.18,.06,30),i?'#c084fc':'#5eead4',0,.004,0);put(d,box(.05,.012,.3),'#f4f7fb',0,.03,-.33);put(d,cyl(.025,.12,10),'#e8edf5',0,.03,0);return d});
  put(b,box(.03,.03,.7),'#cfd8e6',-.33,.36,-.12,0,-.32);
  const fa=[-.14,.14].map(x=>{put(b,box(.025,.01,.55),'#0a0f1a',x,.245,.02);return put(b,box(.13,.08,.08),'#f4f7fb',x,.28,0)});
  const kn=[-.14,.14].map(x=>put(b,cyl(.055,.09,18),mat('#fb7185',{e:'#5a1020'}),x,.28,-.52));put(b,box(.4,.01,.025),'#0a0f1a',0,.245,.55);const xf=put(b,box(.08,.08,.12),'#f4f7fb',0,.28,.55);
  const cs=['#5eead4','#38bdf8','#818cf8','#c084fc','#fb7185'],eq=[...Array(11)].map((_,i)=>{const m=box(.17,1,.1);m.translate(0,.5,0);const c=cs[Math.abs(i-5)%5];return put(g,m,mat(c,{e:c,i:.55}),-1.25+i*.25,.75,-.95)});
  return t=>{const k=t*2.1*PI;ds[0].rotation.y=-t*3.4;ds[1].rotation.y=-t*3.4+sin(t*9)*(sin(t*.8)>.5?.7:0);fa.forEach((f,i)=>f.position.z=sin(t*1.2+i*2)*.2);xf.position.x=sin(t*1.6)*.14;kn.forEach((o,i)=>o.rotation.y=sin(t+i)*2);
    eq.forEach((o,i)=>o.scale.y=.18+Math.abs(sin(k*.5+i*.9)*cos(t*3.1+i*1.7))*1.25);b.position.y=.28+Math.max(0,sin(k))*.025}}
];

const R=8.6,ring=new T.Group();scene.add(ring);
const models=make.map((f,i)=>{const h=new T.Group(),q=i*S;h.position.set(sin(q)*R,0,cos(q)*R);h.rotation.y=q;ring.add(h);
  put(h,cyl(1.85,.34,56,1.75),'#0c5a2d',0,-.17,0);const rg=put(h,new T.TorusGeometry(1.78,.035,8,72),mat(items[i].c,{e:items[i].c}),0,0,0,PI/2);
  const g=grp(h);return{h,g,run:f(g)}});
const floor=new T.GridHelper(60,60,0x1fae5c,0x12693a);floor.position.y=-.36;floor.material.transparent=true;floor.material.opacity=.6;scene.add(floor);

/* Falling code, with Nepali digits mixed in */
const rain=$('irain'),rx=rain.getContext('2d'),G='01{}<>/;=()[]$#०१२३४५६७८९'.split('');let drops=[],rt=0;
const pour=(ms,all)=>{if(!all&&ms-rt<62)return;rt=ms;const w=rain.width,h=rain.height,z=15;rx.fillStyle=all?'#020805':'rgba(2,8,5,.13)';rx.fillRect(0,0,w,h);rx.font='13px "JetBrains Mono",monospace';
  drops.forEach((y,i)=>{for(let k=all?14:0;k>=0;k--){rx.fillStyle=k?`rgba(31,174,92,${.5-k*.034})`:'#8dffc0';rx.fillText(G[Math.random()*G.length|0],i*z,(y-k)*z)}
    if(!all){rx.fillStyle='rgba(31,174,92,.75)';rx.fillText(G[Math.random()*G.length|0],i*z,(y-1)*z);drops[i]=y*z>h&&Math.random()>.96?0:y+1}})};
let id=0,last=0,seen=true,down=false,moved=false,x0=0,a0=0,lx=0,v=0,W=0,H=0,first=true;
const draw=t=>{ring.rotation.y=a;ring.updateMatrixWorld();
  models.forEach((m,i)=>{let d=(a+i*S)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;const n=Math.abs(d);m.h.visible=n<1.75;
    if(first||n<S*1.6)m.run(t);const f=Math.max(0,1-n/S);m.g.rotation.y=-.28+sin(t*.55)*.34*f;m.g.scale.setScalar(.8+.2*f)});first=false;floor.position.z=(t*.35)%1;gl.render(scene,cam)};
const size=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!h||w===W&&h===H)return;W=w;H=h;gl.setPixelRatio(Math.min(devicePixelRatio||1,1.75));gl.setSize(w,h,false);
  rain.width=w;rain.height=h;drops=Array.from({length:Math.ceil(w/15)},()=>Math.random()*h/15|0);pour(0,true);
  const s=w/h;cam.aspect=s;const D=Math.max(7.6,8.3/Math.min(1.09,s));cam.position.set(0,2.9+(D-7.6)*.25,R+D);cam.lookAt(0,1.25,R);cam.updateProjectionMatrix();if(calm)draw(1.9)};
const tick=ms=>{const dt=Math.min(60,ms-last);last=ms;
  if(auto&&!document.hidden){timer+=dt;if(timer>4800){timer=0;step(1)}}
  if(!down)a+=(to-a)*(1-Math.exp(-dt/190));draw(ms/1000);pour(ms);id=seen?requestAnimationFrame(tick):0};
paint=()=>{if(calm)draw(1.9)};
size();const ro=new ResizeObserver(size);ro.observe(stage);
if(!calm){const eye=new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!id){last=performance.now();id=requestAnimationFrame(tick)}});eye.observe(stage)}
stage.addEventListener('pointerdown',e=>{if(e.button)return;down=true;moved=false;x0=lx=e.clientX;a0=a;v=0});
addEventListener('pointermove',e=>{if(!down)return;const d=e.clientX-x0;if(!moved&&Math.abs(d)<7)return;if(!moved){moved=true;mine()}v=v*.6+(e.clientX-lx)*.4;lx=e.clientX;a=to=a0+d*(W<600?.0036:.0021);label(idx(a));paint()},{passive:true});
const up=e=>{if(!down)return;down=false;if(moved)turn(Math.round((a+v*.02)/S)*S);else if(e.type==='pointerup'){const p=(e.clientX-stage.getBoundingClientRect().left)/W;if(p<.25){mine();step(-1)}else if(p>.75){mine();step(1)}}};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
}
}
