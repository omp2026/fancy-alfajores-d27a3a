/* Om as a sculpted 3D bust: faceted planes, ribbon-cut hair, brown eyes that follow you and blink, and a tapered suit. */
window.OmAvatar=T=>{
const PI=Math.PI,sin=Math.sin,cos=Math.cos,V=(x,y,z)=>new T.Vector3(x,y,z),C=c=>new T.Color(c).convertSRGBToLinear(),mix=(a,b,t)=>a+(b-a)*t;
const mat=(c,r=.6,o={})=>new T.MeshStandardMaterial({color:C(c),roughness:r,metalness:0,flatShading:o.f!==0,side:T.DoubleSide,...(o.x||{})});
const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
/* a solid from flat triangles; every triangle [a,b,c] is also mirrored to the other side */
const facets=(tris,both=true)=>{const a=[];for(const t of tris){for(const p of t)a.push(...p);if(both)for(const p of[t[0],t[2],t[1]])a.push(-p[0],p[1],p[2])}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.computeVertexNormals();return g};
const root=new T.Group(),head=new T.Group();root.add(head);head.position.y=.12;
const SK='#c47a48',skin=mat(SK,.58),skinD=mat('#9c5532',.65);
/* face: rings of points from the middle of the face round to the back of the head */
const Y=[1.12,.98,.72,.36,.06,-.2,-.5,-.8,-1.07,-1.13],
X=[[0,.1,.16,.2,.2,.14,0],[0,.24,.42,.58,.6,.42,0],[0,.27,.53,.73,.78,.56,0],[0,.22,.56,.79,.82,.6,0],[0,.16,.55,.8,.82,.6,0],[0,.23,.57,.81,.8,.58,0],[0,.24,.47,.72,.74,.52,0],[0,.2,.35,.52,.6,.44,0],[0,.15,.24,.32,.42,.32,0],[0,.1,.15,.2,.3,.24,0]],
Z=[[.1,.1,.06,.02,-.1,-.2,-.24],[.52,.5,.4,.14,-.14,-.52,-.66],[.8,.78,.64,.28,-.12,-.68,-.88],[.93,.93,.78,.32,-.1,-.74,-.94],[.86,.8,.68,.33,-.1,-.72,-.9],[.9,.89,.77,.33,-.1,-.62,-.78],[.95,.92,.75,.28,-.12,-.5,-.6],[.93,.9,.74,.24,-.16,-.42,-.5],[.86,.83,.68,.16,-.2,-.38,-.44],[.5,.47,.38,.02,-.22,-.34,-.4]];
const P=(j,i)=>[X[j][i],Y[j],Z[j][i]],ft=[];for(let j=0;j<Y.length-1;j++)for(let i=0;i<6;i++){const a=P(j,i),b=P(j,i+1),c=P(j+1,i),d=P(j+1,i+1);if((i+j)%2)ft.push([a,c,b],[b,c,d]);else ft.push([a,c,d],[a,d,b])}
const planes=(quads,soft=.42)=>{const v=[],fn=[],sm={},key=p=>p.map(n=>n.toFixed(3)).join();
  for(const q of quads)for(const s of[1,-1]){const c=q.map(p=>V(p[0]*s,p[1],p[2])),n=c[2].clone().sub(c[0]).cross(c[3].clone().sub(c[1])).multiplyScalar(s).normalize(),T3=s>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];
    for(const i of T3){const p=c[i],k=key([p.x,p.y,p.z]);v.push(p);fn.push(n);(sm[k]=sm[k]||V(0,0,0)).add(n)}}
  const P3=[],N3=[];v.forEach((p,i)=>{const n=sm[key([p.x,p.y,p.z])].clone().normalize().multiplyScalar(soft).addScaledVector(fn[i],1-soft).normalize();P3.push(p.x,p.y,p.z);N3.push(n.x,n.y,n.z)});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P3,3));g.setAttribute('normal',new T.Float32BufferAttribute(N3,3));return g};
const fq=[];for(let j=0;j<Y.length-1;j++)for(let i=0;i<6;i++)fq.push([P(j,i),P(j+1,i),P(j+1,i+1),P(j,i+1)]);
const skinS=mat(SK,.5,{f:0}),skull0=add(head,planes(fq),skinS);
/* follow a surface from the front, so brows, moustache and lapels sit on it */
const ray=new T.Raycaster(),hit=(o,x,y)=>{o.updateMatrixWorld(true);const w=o.getWorldPosition(V(0,0,0));ray.set(V(x+w.x,y+w.y,9),V(0,0,-1));const h=ray.intersectObject(o)[0];return h?h.point.z-w.z:0};
const plate=(p,on,pts,lift,m,s=1)=>{const q=pts.map(([x,y])=>new T.Vector2(x*s,y));if(T.ShapeUtils.isClockWise(q))q.reverse();const g=new T.ExtrudeGeometry(new T.Shape(q),{depth:1,bevelEnabled:false}),a=g.attributes.position;
  const c=q.reduce((u,v)=>u.add(v),new T.Vector2()).multiplyScalar(1/q.length);
  for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),t=a.getZ(i)>.5,z=hit(on,x,y);if(t)a.setXYZ(i,mix(x,c.x,.05),mix(y,c.y,.09),z+lift);else a.setZ(i,z-.05)}g.computeVertexNormals();return add(p,g,m)};
/* ears */
for(const s of[-1,1]){const e=add(head,new T.SphereGeometry(.24,14,10),skinS,s*.86,-.1,-.06);e.scale.set(.5,1.22,.82);e.rotation.set(0,s*.35,s*-.14);const i=add(head,new T.SphereGeometry(.15,8,6),skinD,s*.915,-.09,.03);i.scale.set(.42,1.2,.72);i.rotation.set(0,s*.35,s*-.14)}
/* nose: a straight bridge, a lit tip and two wings */
{const a=[0,.3,.96],b=[.085,.26,.9],b2=[.19,.02,.74],t=[0,-.2,1.24],t1=[.075,-.21,1.2],w=[.175,-.27,.99],w2=[.2,-.18,.86],u=[0,-.33,1.05],u1=[.09,-.33,1.02],m=[0,.06,1.06],m1=[.065,.05,1.02];
 add(head,facets([[a,m1,b],[a,m,m1],[m,t1,m1],[m,t,t1],[b,m1,b2],[m1,t1,w],[m1,w,b2],[b2,w,w2],[t,u,u1],[t,u1,t1],[t1,u1,w],[w,u1,[.15,-.32,.86]],[w,[.15,-.32,.86],w2]]),mat('#cb8350',.42));
 for(const s of[-1,1]){const n=add(head,new T.SphereGeometry(.04,8,6),mat('#5d2a1a',.9),s*.085,-.315,1.045);n.scale.set(1,.45,.8)}}
/* eyes */
const ec=document.createElement('canvas');ec.width=1024;ec.height=512;const ex=ec.getContext('2d');ex.fillStyle='#f6efe8';ex.fillRect(0,0,1024,512);{const g=ex.createRadialGradient(256,256,10,256,256,104);g.addColorStop(0,'#24110a');g.addColorStop(.5,'#4a2615');g.addColorStop(.85,'#6b3c20');g.addColorStop(1,'#20100a');ex.fillStyle=g;ex.beginPath();ex.arc(256,256,104,0,7);ex.fill();ex.fillStyle='#070302';ex.beginPath();ex.arc(256,256,48,0,7);ex.fill()}
const et=new T.CanvasTexture(ec);et.encoding=T.sRGBEncoding;et.anisotropy=8;
const em=new T.MeshPhongMaterial({map:et,shininess:70,specular:0x111111}),lm=mat('#b96f42',.55,{f:0}),lash=mat('#1a0f0c',.8,{f:0}),eyes=[],lids=[],glint=[];
for(const s of[-1,1]){const g=new T.Group();g.position.set(s*.35,.045,.665);g.rotation.y=s*.16;g.scale.set(1.1,.94,1);head.add(g);eyes.push(add(g,new T.SphereGeometry(.172,40,30),em));
  const gl=add(g,new T.SphereGeometry(.024,12,10),new T.MeshBasicMaterial({color:0xffffff}),-.045,.05,.158);gl.castShadow=false;glint.push(gl);
  const up=new T.Group();g.add(up);add(up,new T.SphereGeometry(.189,40,18,0,2*PI,0,PI/2),lm);const la=add(up,new T.TorusGeometry(.187,.016,8,50),lash);la.rotation.x=PI/2;lids.push(up);
  const lo=add(g,new T.SphereGeometry(.18,40,18,0,2*PI,PI/2,PI/2),lm);lo.rotation.x=.5;lo.rotation.z=s*.05;up.rotation.z=s*-.1}
const blink=k=>{glint.forEach(g=>{g.visible=k<.15});lids.forEach(l=>{l.rotation.x=-.46+k*.92})};blink(0);
/* brows, thin moustache, lips */
const dark=mat('#21160f',.6),HC=['#241812','#33231b','#1a110d'].map(c=>mat(c,.5));
for(const s of[-1,1]){plate(head,skull0,[[.13,.3],[.15,.4],[.44,.455],[.66,.3],[.45,.365]],.07,dark,s);
  plate(head,skull0,[[.012,-.44],[.09,-.418],[.2,-.465],[.262,-.53],[.18,-.5],[.012,-.478]],.032,mat('#4a2c1f',.75),s);
  plate(head,skull0,[[0,-.545],[.06,-.525],[.225,-.585],[0,-.598]],.075,mat('#a24d3b',.5),s)}
{const l=add(head,new T.SphereGeometry(1,24,12),mat('#c56a52',.32,{f:0}),0,-.632,.925);l.scale.set(.165,.048,.075);const c=add(head,new T.SphereGeometry(1,16,8),mat('#5a2018',.8,{f:0}),0,-.594,.93);c.scale.set(.21,.011,.05)}
/* hair: wide ribbons with cut edges, parted and swept to both sides */
const ribbon=(pts,w,m,o={})=>{const cu=new T.CatmullRomCurve3(pts),n=26,q=[],ix=[],K=6,up0=V(0,.05,-.05);for(let j=0;j<=n;j++){const t=j/n,c=cu.getPointAt(t),d=cu.getTangentAt(t),out=c.clone().sub(up0).normalize(),side=d.clone().cross(out).normalize(),nn=side.clone().cross(d).normalize(),k=Math.min(1,(o.a??.5)+t*2.6)*Math.pow(Math.max(0,1-Math.pow(t,3.2)),.75)+.02;
  for(let i=0;i<K;i++){const a=i/K*2*PI+PI/6,p=c.clone().addScaledVector(side,o.still?0:sin(t*8.5)*.06*(1-t*.3)).addScaledVector(nn,o.still?0:sin(t*7+1)*.035).addScaledVector(side,cos(a)*w*k).addScaledVector(nn,sin(a)*w*k*(o.h??.62));q.push(p.x,p.y,p.z)}}
  for(let j=0;j<n;j++)for(let i=0;i<K;i++){const a=j*K+i,b=j*K+(i+1)%K;ix.push(a,b,a+K,b,b+K,a+K)}
  /* smooth along the ribbon, sharp across it */
  const v=[],N=[];for(let i=0;i<K;i++)for(let j=0;j<n;j++){const g=(J,I)=>V(q[(J*K+I%K)*3],q[(J*K+I%K)*3+1],q[(J*K+I%K)*3+2]),nr=J=>{const J0=Math.max(0,J-1),J1=Math.min(n,J+1);return g(J,i+1).sub(g(J,i)).cross(g(J1,i).sub(g(J0,i))).normalize()};const A=g(j,i),B=g(j,i+1),D=g(j+1,i),E=g(j+1,i+1),n0=nr(j),n1=nr(j+1);for(const[p,u]of[[A,n0],[B,n0],[D,n1],[B,n0],[E,n1],[D,n1]]){v.push(p.x,p.y,p.z);N.push(u.x,u.y,u.z)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));const mm=m.clone();mm.flatShading=false;return add(head,g,mm)};
const cap=add(head,new T.SphereGeometry(1,18,12,0,2*PI,0,PI*.56),mat('#1d130e',.6),0,.1,-.12);cap.scale.set(.87,1.09,.9);
const sk=(x,y,z,l=0)=>{const d=V(x,y,z).normalize();return V(d.x*.86,d.y*1.14+.04,d.z*.94-.06).multiplyScalar(1+l)};
const rn=i=>{const x=sin(i*91.7+3.1)*43758.5;return x-Math.floor(x)};let hi=0;
const sweep=(ph,s,L,w,drop)=>{const px=-.16,a=V(px,cos(ph),sin(ph)),b=s>0?V(.97,drop,sin(ph)*.62):V(-.97,drop,sin(ph)*.62),p=[];for(let k=0;k<=6;k++){const t=k/6,d=a.clone().normalize().lerp(b.clone().normalize(),t),u=sin(PI*Math.min(1,t*1.05+.04));p.push(sk(d.x,d.y,d.z,.03+L+.13*u*(1-.3*t)))}ribbon(p,w*(.92+rn(hi)*.2),HC[hi%3]);hi++};
for(let i=0;i<7;i++){const ph=-1.25+i*.33;for(const s of[1,-1])sweep(ph,s,.02,.25,-.02+rn(i*3+s)*.12)}
for(let i=0;i<5;i++){const ph=-.7+i*.36;sweep(ph,1,.1,.22,.2+rn(i+20)*.12);sweep(ph,-1,.08,.21,.2+rn(i+30)*.12)}
/* the fringe: two curtains falling from the parting */
const F=(pts,w,c,o)=>ribbon(pts.map(p=>sk(...p)),w*1.22,HC[c],o);
/* crescent curls resting on the waves */
const curl=(x,y,z,l,R,a0,a1,w,c)=>{const o=sk(x,y,z,l),n=o.clone().normalize(),e=V(0,1,0).cross(n).normalize(),u=n.clone().cross(e),p=[];for(let k=0;k<=8;k++){const a=mix(a0,a1,k/8);p.push(o.clone().addScaledVector(e,cos(a)*R).addScaledVector(u,sin(a)*R).addScaledVector(n,.05*sin(PI*k/8)))}ribbon(p,w,HC[c],{a:.12,h:.75,still:1})};
curl(.5,.74,.6,.3,.2,2.6,-1.3,.105,0);curl(.84,.4,.55,.22,.17,2.4,-1.5,.095,1);curl(-.5,.78,.52,.28,.18,.5,4.4,.1,0);curl(-.84,.42,.5,.2,.16,.7,4.6,.09,1);
curl(.12,.92,.5,.34,.2,2.9,-.9,.105,2);curl(.3,1,.05,.4,.17,3.1,-.5,.08,1);curl(-.35,1,.1,.3,.15,0,3.6,.075,1);
F([[-.2,.86,.42,.15],[.1,.9,.58,.31],[.48,.7,.7,.27],[.76,.42,.66,.14],[.9,.12,.5,.1]],.19,1);
F([[-.18,.84,.5,.1],[.1,.8,.72,.17],[.4,.6,.8,.15],[.62,.38,.78,.1],[.72,.2,.74,.1]],.13,0);
F([[-.18,.9,.34,.16],[.2,.94,.4,.36],[.62,.72,.5,.3],[.9,.36,.44,.15],[.97,.02,.34,.1]],.2,2);
F([[-.22,.85,.44,.12],[-.45,.78,.6,.24],[-.7,.5,.62,.16],[-.85,.2,.52,.1]],.17,1);
F([[-.2,.82,.52,.1],[-.38,.7,.7,.13],[-.56,.46,.75,.1],[-.66,.26,.72,.08]],.11,0);
F([[-.2,.9,.34,.15],[-.55,.84,.42,.28],[-.86,.48,.42,.16],[-.97,.08,.34,.09]],.18,2);
/* loose tips that flick out */
F([[.8,.5,.4,.14],[.98,.22,.36,.17],[1,-.04,.3,.17],[.98,-.08,.26,.28]],.075,1);F([[-.8,.5,.38,.12],[-.98,.22,.34,.15],[-1,-.02,.28,.15],[-.98,-.06,.24,.25]],.07,0);
F([[-.1,.95,.2,.16],[.12,1,.1,.27],[.36,.96,.02,.3],[.46,.9,.02,.22]],.075,2);
for(const s of[-1,1])for(let k=0;k<3;k++)F([[s*.92,.3,.34-k*.22,.05],[s*.97,.02,.3-k*.22,.05],[s*.97,-.24+k*.03,.26-k*.22,.035]],.12,k,{h:.4});
/* neck */
{const r=(y,a,b,z)=>[[0,y,b+z],[a*.52,y,b*.88+z],[a,y,b*.2+z],[a*.75,y,-b*.75+z],[0,y,-b+z]],A=r(-.6,.46,.46,-.04),B=r(-1.2,.45,.42,-.05),D=r(-1.62,.56,.5,-.06),t=[];for(const[p,q]of[[A,B],[B,D]])for(let i=0;i<4;i++)t.push([p[i],q[i],q[i+1],p[i+1]]);add(root,planes(t),mat('#b0663a',.55,{f:0}))}
/* suit: a tapered bust cut from a few large planes */
const NV='#17233f',n1=[.5,-1.36,.2],nb=[.42,-1.24,-.42],sh=[1.62,-1.78,-.02],sf=[1.12,-1.86,.46],vv=[0,-2.5,.7],bo=[.56,-2.93,.26],b0=[0,-2.93,.5],bk=[1.05,-1.8,-.52],bb=[.5,-2.93,-.2],c0=[0,-1.24,-.46],c1=[0,-1.9,-.66],c2=[0,-2.93,-.26];
const suit=add(root,facets([[n1,sf,sh],[n1,vv,sf],[sf,bo,sh],[sf,vv,bo],[vv,b0,bo],[n1,sh,bk],[n1,bk,nb],[sh,bo,bb],[sh,bb,bk],[nb,bk,c1],[nb,c1,c0],[bk,bb,c2],[bk,c2,c1],[b0,c2,bb],[b0,bb,bo]]),mat(NV,.62));
/* shirt, collar, tie */
const wh=mat('#c9c3c0',.7),shirt=add(root,facets([[[0,-1.38,.5],[0,-2.5,.66],[.52,-1.36,.17]]]),wh);
add(root,facets([[[.0,-1.44,.6],[.21,-1.74,.68],[.47,-1.5,.5]],[[.0,-1.44,.6],[.47,-1.5,.5],[.5,-1.22,.26]],[[.0,-1.44,.6],[.5,-1.22,.26],[.03,-1.32,.5]],[[.5,-1.22,.26],[.47,-1.5,.5],[.6,-1.42,.12]],[[.5,-1.22,.26],[.6,-1.42,.12],[.46,-1.16,-.34]],[[.6,-1.42,.12],[.5,-1.36,-.4],[.46,-1.16,-.34]]]),wh);
const tie=mat('#b3122f',.5),tieD=mat('#8a0c22',.5);
add(root,facets([[[0,-1.43,.7],[0,-1.63,.76],[.12,-1.44,.63]],[[.12,-1.44,.63],[0,-1.63,.76],[.075,-1.64,.7]]]),tie);
add(root,facets([[[0,-1.63,.72],[0,-2.52,.8],[.075,-1.64,.68]],[[.075,-1.64,.68],[0,-2.52,.8],[.15,-2.34,.73]]]),tieD);
/* lapels */
const la1=mat('#22315a',.55),la2=mat('#1d2a4e',.55);for(const s of[-1,1]){plate(root,suit,[[.49,-1.4],[.8,-1.6],[.66,-1.86],[.42,-1.68]],.075,la1,s);plate(root,suit,[[.42,-1.7],[.6,-1.84],[.84,-1.86],[.05,-2.47]],.085,la2,s)}
{const b=add(root,new T.CylinderGeometry(.045,.045,.04,8),mat('#0c1222',.4),0,-2.66,.66);b.rotation.x=PI/2}
{const t=new T.Group();[...head.children].forEach(c=>t.add(c));t.rotation.x=-.07;head.add(t);head.position.y=.34;
/* chef's hat: a band and a soft pleated top, hidden until it is asked for */
const wm=mat('#f4efe9',.75),hat=new T.Group();hat.position.set(.06,1.16,-.1);hat.rotation.set(-.1,0,-.08);t.add(hat);root.userData.hat=hat;
add(hat,new T.CylinderGeometry(1.14,1.08,.62,20,1),wm,0,-.02,0);
for(let i=0;i<9;i++){const a=i/9*2*PI,o=add(hat,new T.IcosahedronGeometry(.52,1),wm,cos(a)*.84,.55+.06*(i%2),sin(a)*.84);o.scale.set(1,.92,1)}add(hat,new T.IcosahedronGeometry(.95,1),wm,0,.74,0).scale.set(1.05,.62,1.05);hat.visible=false}
/* a hand that comes up to wave */
{const hd=new T.Group(),sk2=mat(SK,.55),slv=mat('#17233f',.62),cf=mat('#c9c3c0',.7);root.add(hd);root.userData.hand=hd;hd.visible=false;
const seg=(p,w,h,d,x,y,z,rz,m=sk2)=>{const g=new T.CylinderGeometry(w*.86,w,h,6);const o=add(p,g,m,x,y,z);o.scale.z=d;o.rotation.z=rz;return o};
{const g=new T.CylinderGeometry(.21,.05,1.75,6),o=add(hd,g,slv,0,-1.3,0);o.scale.z=.85};seg(hd,.215,.13,.9,0,-.38,0,0,cf);seg(hd,.13,.2,.9,0,-.24,0,0);
const pm=add(hd,new T.CylinderGeometry(.25,.17,.42,7),sk2,0,.05,0);pm.scale.z=.5;
[[-.18,.42,.4,.16],[-.062,.49,.47,.05],[.06,.48,.45,-.05],[.175,.4,.36,-.17]].forEach(([x,y,l,a])=>{seg(hd,.066,l,.95,x,y,.01,a);const tp=add(hd,new T.IcosahedronGeometry(.058,1),sk2,x-sin(a)*l/2,y+cos(a)*l/2,.01);tp.scale.z=.95});
seg(hd,.075,.34,.95,.29,.12,.04,-.85);add(hd,new T.IcosahedronGeometry(.066,1),sk2,.415,.232,.04)}
return{root,head,eyes,blink}};
window.OmScene=(T,canvas)=>{const gl=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:!!window.KEEP});gl.outputEncoding=T.sRGBEncoding;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;
const s=new T.Scene(),cam=new T.PerspectiveCamera(24,1,.1,60);cam.position.set(0,-.35,12.7);cam.lookAt(0,-.38,0);
s.add(new T.HemisphereLight(0xffeadb,0x5a0c14,.46));const k=new T.DirectionalLight(0xfff0dd,1.12);k.position.set(-2.4,4.6,5.6);k.castShadow=true;k.shadow.mapSize.set(1024,1024);Object.assign(k.shadow.camera,{left:-3,right:3,top:3,bottom:-4,near:1,far:16});k.shadow.bias=-.002;k.shadow.normalBias=.03;k.shadow.radius=5;s.add(k);const fl=new T.DirectionalLight(0xffb89a,.2);fl.position.set(1.5,-2.5,7);s.add(fl);
const r=new T.DirectionalLight(0xff1822,2.3);r.position.set(5,.6,-2.2);s.add(r);const l=new T.DirectionalLight(0xff1822,2.0);l.position.set(-5,.2,-2.6);s.add(l);
const a=window.OmAvatar(T);s.add(a.root);const{hat,hand}=a.root.userData;let t0=-9;
return{gl,s,cam,...a,hat(v){if(hat.visible===v)return;hat.visible=v;cam.position.set(0,v?.02:-.35,v?14.6:12.7);cam.lookAt(0,v?-.02:-.38,0)},wave(){if(performance.now()/1000-t0>2.4)t0=performance.now()/1000},waving(){return performance.now()/1000-t0<2.4},
/* 0 to 2.4 seconds: up, four waves, down */
move(){const q=performance.now()/1000-t0,on=q>=0&&q<2.4;hand.visible=on;if(!on)return 0;const k=Math.min(1,q/.4,(2.4-q)/.4),e=k*k*(3-2*k);hand.position.set(-1.78,-3.1+e*2.25,.55);hand.rotation.set(0,0,.12+Math.sin(q*11)*.3*e);return e},size(w,h,p){gl.setPixelRatio(p);gl.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()},draw(){gl.render(s,cam)}}};
