/* Om as a small woollen 3D character in his navy suit: knitted skin, swept hair, brown eyes that follow you and blink. */
window.OmAvatar=T=>{
const PI=Math.PI,sin=Math.sin,cos=Math.cos,V=(x,y,z)=>new T.Vector3(x,y,z),C=c=>new T.Color(c).convertSRGBToLinear();
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
/* one knit stitch: two leaning strands of yarn */
const stitch=(x,X,Y,w,h,f)=>{for(const s of[-1,1]){x.save();x.translate(X+w/2+s*w*.24,Y+h/2);x.rotate(s*-.5);const g=x.createLinearGradient(-w*.24,0,w*.24,0);g.addColorStop(0,f(.5));g.addColorStop(.45,f(1));g.addColorStop(1,f(.55));x.fillStyle=g;x.beginPath();x.ellipse(0,0,w*.25,h*.74,0,0,7);x.fill();x.restore()}};
const tex=(c,rx,ry,srgb)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;if(srgb)t.encoding=T.sRGBEncoding;return t};
const tile=(()=>{const c=cvs(128,128),x=c.getContext('2d');x.fillStyle='#4a4a4a';x.fillRect(0,0,128,128);for(let j=-1;j<5;j++)for(let i=0;i<4;i++)stitch(x,i*32,j*32,32,32,k=>`rgb(${k*255|0},${k*255|0},${k*255|0})`);return c})();
const fuzz=(m,c,p)=>{m.onBeforeCompile=s=>{s.uniforms.fz={value:C(c).multiplyScalar(p)};s.fragmentShader='uniform vec3 fz;\n'+s.fragmentShader.replace('#include <dithering_fragment>','float fr=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.6);gl_FragColor.rgb+=fz*fr;\n#include <dithering_fragment>')};return m};
const wool=(c,rx,ry,b=.02,f='#ff9aa8',p=.16)=>fuzz(new T.MeshStandardMaterial({color:C(c),roughness:1,map:tex(tile,rx,ry,true),bumpMap:tex(tile,rx,ry),bumpScale:b}),f,p);
const plain=(c,r=.6,m=0)=>new T.MeshStandardMaterial({color:C(c),roughness:r,metalness:m});
const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const yarn=(p,pts,r,m)=>{const cu=new T.CatmullRomCurve3(pts);add(p,new T.TubeGeometry(cu,28,r,10),m);for(const q of[pts[0],pts[pts.length-1]])add(p,new T.SphereGeometry(r,10,8),m,q.x,q.y,q.z)};
const root=new T.Group(),head=new T.Group();root.add(head);head.scale.setScalar(1.07);head.position.y=.04;
const SK='#dc9a6c',SF='#ffb48c';
/* face */
const jaw=Y=>(Y<0?1-.2*Math.pow(-Y,1.9):1-.04*Y)+.105*Math.exp(-(((Y+.56)/.27)**2));
const shape=v=>{const y=v.y,d=Math.max(0,-y);v.x*=jaw(y)*.82;v.z*=(y<0?1-.12*d*d:1)*.9;if(v.z>0&&y<-.45)v.z+=.07*(d-.45);v.y*=1.12;return v};
const hg=new T.SphereGeometry(1,110,84),hp=hg.attributes.position,tv=V(0,0,0);for(let i=0;i<hp.count;i++){tv.fromBufferAttribute(hp,i);shape(tv);hp.setXYZ(i,tv.x,tv.y,tv.z)}hg.computeVertexNormals();
const skin=wool(SK,21,14,.009,SF,.13);add(head,hg,skin);
const face=(x,y,lift=0)=>{const Y=y/1.12,w=x/.82/jaw(Y),z=Math.sqrt(Math.max(0,1-w*w-Y*Y))*(Y<0?1-.12*Y*Y:1)*.9;return V(x,y,z+(Y<-.45?.07*(-Y-.45):0)+lift)};
for(const s of[-1,1]){const e=add(head,new T.SphereGeometry(.2,28,20),wool(SK,5,4,.009,SF,.13),s*.83,-.05,-.04);e.scale.set(.5,1.25,.8);e.rotation.z=s*-.16;const i=add(head,new T.SphereGeometry(.11,18,14),wool('#b56f49',3,2,.008),s*.885,-.05,.05);i.scale.set(.42,1.15,.6);}
/* nose */
const nm=wool('#dc9668',4,3,.008,SF,.13);const ns=add(head,new T.SphereGeometry(.135,28,22),nm,0,-.255,.945);ns.scale.set(.95,.8,.85);const br=add(head,new T.SphereGeometry(.1,22,18),wool(SK,3,3,.008,SF,.13),0,-.06,.9);br.scale.set(.7,2.2,.75);
for(const s of[-1,1]){const w=add(head,new T.SphereGeometry(.08,18,14),nm,s*.115,-.285,.885);w.scale.set(1,.85,.9)}
/* eyes: they follow the visitor, and the lids blink */
const ec=cvs(1024,512),ex=ec.getContext('2d');ex.fillStyle='#fbf6f0';ex.fillRect(0,0,1024,512);{const g=ex.createRadialGradient(256,256,10,256,256,100);g.addColorStop(0,'#2a1208');g.addColorStop(.45,'#5b2f15');g.addColorStop(.82,'#8a5226');g.addColorStop(1,'#2b1409');ex.fillStyle=g;ex.beginPath();ex.arc(256,256,100,0,7);ex.fill();ex.fillStyle='#070302';ex.beginPath();ex.arc(256,256,45,0,7);ex.fill()}
const em=new T.MeshPhongMaterial({map:tex(ec,1,1,true),shininess:60,specular:0x080808}),lm=wool(SK,8,4,.007,SF,.1),lash=plain('#130c0a',.9),eyes=[],lids=[],glint=[];lm.side=T.DoubleSide;
for(const s of[-1,1]){const g=new T.Group();g.position.set(s*.325,.03,.695);g.rotation.y=s*.1;head.add(g);const b=add(g,new T.SphereGeometry(.185,40,30),em);eyes.push(b);
  const gl=add(g,new T.SphereGeometry(.027,12,10),new T.MeshBasicMaterial({color:0xffffff}),-.045,.05,.168);gl.castShadow=false;glint.push(gl);
  const up=new T.Group();g.add(up);add(up,new T.SphereGeometry(.199,40,18,0,2*PI,0,PI/2),lm);const la=add(up,new T.TorusGeometry(.2,.017,10,50),lash);la.rotation.x=PI/2;lids.push(up);
  const lo=add(g,new T.SphereGeometry(.189,40,18,0,2*PI,PI/2,PI/2),lm);lo.rotation.x=.56;lo.rotation.z=s*.05;up.rotation.z=s*-.07}
const blink=k=>{glint.forEach(g=>{g.visible=k<.15});lids.forEach(l=>{l.rotation.x=-.52+k*.98})};blink(0);
/* yarn that thins out at its ends, for hair and brows */
const lock=(p,pts,r,m,fl=1,a0=.45)=>{const cu=new T.CatmullRomCurve3(pts),n=30,g=new T.TubeGeometry(cu,n,r,12),q=g.attributes.position;for(let j=0;j<=n;j++){const c=cu.getPointAt(j/n),t=j/n,k=Math.min(1,a0+t*3)*Math.pow(Math.max(0,1-Math.pow(t,4)),.6)+.03;for(let i=0;i<=12;i++){const x=j*13+i;q.setXYZ(x,c.x+(q.getX(x)-c.x)*k,c.y+(q.getY(x)-c.y)*k*fl,c.z+(q.getZ(x)-c.z)*k)}}g.computeVertexNormals();return add(p,g,m)};
const HC='#231a17',HF='#c98f78',hair=wool(HC,15,10,.03,HF,.13),hb=add(head,new T.SphereGeometry(1,64,40,0,2*PI,0,PI*.57),hair,0,.02,-.085);hb.scale.set(.862,1.12,.92);
const hm=[wool('#231a17',9,2,.03,HF,.2),wool('#2f2320',9,2,.03,HF,.2),wool('#1a1311',9,2,.03,HF,.18)];
const rn=i=>{const x=sin(i*91.7+3.1)*43758.5;return x-Math.floor(x)};
const skull=(d,l)=>{const v=shape(d.clone().normalize());return v.multiplyScalar(1+l)};
/* swept from a side parting, in layers from back to front */
let hi=0;const sweep=(ph,side,L,r)=>{const st=V(-.24+(rn(hi)-.5)*.05,.97*sin(ph),.97*cos(ph)),ez=cos(ph)*.62+(rn(hi+5)-.5)*.14,en=side>0?V(.95,.3+(rn(hi+9)-.5)*.16+Math.max(0,cos(ph))*.1,ez):V(-.96,.32+(rn(hi+9)-.5)*.16,ez*1.05),pts=[];for(let k=0;k<=6;k++){const t=k/6,d=st.clone().normalize().lerp(en.clone().normalize(),t),b=sin(PI*Math.min(1,t*1.08));pts.push(skull(d,.035+L+(side>0?.16:.09)*b*(1-.35*t)).add(V(0,0,side>0?.05*b*Math.max(0,cos(ph)):0)))}lock(head,pts,r*(.9+rn(hi+2)*.3),hm[hi%3],1,.35);hi++};
for(let i=0;i<13;i++){const ph=2.75-i*.156;sweep(ph,1,0,.115);sweep(ph,-1,0,.1);sweep(ph-.07,1,.05,.085);if(i%2)sweep(ph,-1,.035,.075)}
for(let i=0;i<5;i++)sweep(.9-i*.05,1,.03+i*.014,.08);for(let i=0;i<3;i++)sweep(.88-i*.05,-1,.035,.075);
lock(head,[skull(V(-.2,.76,.66),.09),skull(V(.12,.66,.78),.13),skull(V(.42,.53,.78),.09),skull(V(.6,.38,.74),.045)],.07,hm[1]);
lock(head,[skull(V(-.26,.76,.64),.09),skull(V(-.48,.64,.66),.09),skull(V(-.66,.44,.64),.04)],.065,hm[0]);
for(const s of[-1,1])for(let k=0;k<3;k++)lock(head,[V(s*.8,.42,.33-k*.1),V(s*.83,.16,.27-k*.1),V(s*.815,-.12+k*.05,.23-k*.1)],.055,hm[k]);
/* brows, light moustache, mouth */
const bw=wool('#1d1412',5,1,.02,HF,.1),ml=wool('#4a2f26',5,1,.02,HF,.08);
for(const s of[-1,1]){lock(head,[face(s*.13,.255,.035),face(s*.3,.315,.045),face(s*.45,.3,.035),face(s*.57,.225,.02)],.047,bw,1,.75);lock(head,[face(s*.02,-.445,.022),face(s*.13,-.45,.026),face(s*.24,-.495,.01)],.02,ml,1,.8)}
const lip=wool('#b56a55',5,1,.008,'#ffb0a0',.08);yarn(head,[face(-.185,-.565,.0),face(-.07,-.572,.014),face(0,-.582,.015),face(.07,-.572,.014),face(.19,-.55,.0)],.02,lip);yarn(head,[face(-.12,-.598,.0),face(0,-.63,.014),face(.12,-.592,.0)],.028,lip);
/* neck */
add(root,new T.CylinderGeometry(.36,.42,.8,40),wool('#c98457',12,6,.009,SF,.1),0,-1.2,-.08);
/* suit */
const NV='#13234a',NF='#6d8bd0',navy=wool(NV,30,20,.04,NF,.1),dark=wool('#22356b',10,1,.03,NF,.14);
const pr=new T.SplineCurve([[.4,-1.26],[.6,-1.4],[1.02,-1.53],[1.36,-1.68],[1.53,-1.98],[1.5,-2.7],[1.4,-3.5],[1.44,-4.6]].map(p=>new T.Vector2(...p))).getPoints(80);
const bd=add(root,new T.LatheGeometry(pr.slice().reverse(),110),navy);bd.scale.z=.62;bd.position.z=-.08;
for(const s of[-1,1]){const am=new T.CatmullRomCurve3([V(s*1.0,-1.98,-.1),V(s*1.25,-2.15,-.1),V(s*1.46,-2.7,-.04),V(s*1.54,-3.5,.04),V(s*1.5,-4.6,.1)]);add(root,new T.TubeGeometry(am,50,.4,36),wool(NV,24,13,.04,NF,.1));add(root,new T.SphereGeometry(.4,30,22),wool(NV,13,9,.04,NF,.1),s*1.0,-1.98,-.1)}
const RY=y=>{for(let i=1;i<pr.length;i++)if(pr[i].y<=y){const a=pr[i-1],b=pr[i],t=(a.y-y)/(a.y-b.y||1);return a.x+(b.x-a.x)*t}return pr[pr.length-1].x};
const on=(x,y,l)=>{const R=Math.max(RY(y),.46),z=Math.sqrt(Math.max(.02,1-(x/R)**2))*R*.62-.08;return V(x,y,z+l)};
const patch=(l,r,y0,y1,lift,m,rx=1,ry=1)=>{const g=new T.PlaneGeometry(1,1,24,36),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const t=1-u.getY(i),y=y0+(y1-y0)*t,k=u.getX(i),x=l(t)+(r(t)-l(t))*k;const q=on(x,y,lift*(1-.0*k));p.setXYZ(i,q.x,q.y,q.z)}g.computeVertexNormals();m.side=T.DoubleSide;return add(root,g,m)};
const mix=(a,b,t)=>a+(b-a)*t,vw=y=>Math.max(0,.4*(1-(-1.36-y)/1.42)),T0=-1.36;
const white=(a,b)=>wool('#eef0f4',a,b,.02,'#ffffff',.08);
patch(t=>-vw(T0-t*1.42)-.05,t=>vw(T0-t*1.42)+.05,T0,-2.78,.022,white(9,14));
/* tie */
const tm=wool('#1a1f2e',4,18,.03,'#8a98c0',.12);patch(t=>-mix(.075,.15,t),t=>mix(.075,.15,t),-1.6,-2.82,.075,tm);const kn=add(root,new T.SphereGeometry(.125,24,18),wool('#1a1f2e',5,4,.03,'#8a98c0',.12),0,-1.565,on(0,-1.565,.1).z);kn.scale.set(1.05,1.0,.7);
/* shirt collar: a band and two folded points */
const ring=(s)=>{const g=new T.PlaneGeometry(1,1,44,8),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const a=u.getX(i)*(PI-.02)+.02,t=u.getY(i),r=.52-.07*t;p.setXYZ(i,s*sin(a)*r,-1.45+t*.3+(1-cos(a))*.06,cos(a)*r*.94-.05)}g.computeVertexNormals();const m=white(14,3);m.side=T.DoubleSide;add(root,g,m);yarn(root,[...Array(9)].map((_,k)=>{const a=k/8*(PI-.02)+.02;return V(s*sin(a)*.45,-1.15+(1-cos(a))*.06,cos(a)*.45*.94-.05)}),.022,m)};ring(1);ring(-1);
for(const s of[-1,1]){const g=new T.BufferGeometry(),A=V(s*-.004,-1.2,.44),B=V(s*.4,-1.2,.24),C1=on(s*.47,-1.47,.05),D=on(s*.3,-1.78,.1),E=on(s*.02,-1.44,.11),n=10,pos=[],uv=[],ix=[];for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/n;const top=A.clone().lerp(B,u),low=E.clone().lerp(D,Math.min(1,u*1.5)).lerp(C1,Math.max(0,u*1.5-1)/.5);const q=top.lerp(low,v);q.z+=.035*sin(PI*v)+.02;if(q.y<-1.36)q.z=Math.max(q.z,on(q.x,q.y,.1).z);pos.push(q.x,q.y,q.z);uv.push(u,v)}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();const m=white(5,5);m.side=T.DoubleSide;add(root,g,m)}
/* lapels: collar piece, notch, then the wide lapel */
const lp=(s,y0,y1,w0,w1,l)=>{const f=t=>s*vw(mix(y0,y1,t)),o=t=>s*(vw(mix(y0,y1,t))+mix(w0,w1,t));patch(s>0?f:o,s>0?o:f,y0,y1,l,wool('#1a2c5a',6,13,.035,NF,.12));const E=a=>[...Array(12)].map((_,k)=>on(a(k/11),mix(y0,y1,k/11),l));yarn(root,E(o),.02,dark);yarn(root,E(f),.02,dark);yarn(root,[on(f(0),y0,l),on((f(0)+o(0))/2,y0,l),on(o(0),y0,l)],.02,dark)};
for(const s of[-1,1]){lp(s,-1.42,-1.93,.3,.33,.05);lp(s,-1.925,-2.77,.47,.02,.065)}
yarn(root,[on(.62,-2.5,.02),on(.84,-2.47,.02),on(1.04,-2.42,.02)],.026,dark);
const bt=add(root,new T.CylinderGeometry(.06,.06,.035,22),plain('#2a3150',.4),.0,-2.9,on(0,-2.9,.02).z);bt.rotation.x=PI/2-.05;
/* OP mountain as a small red lapel pin */
const red=wool('#e0243f',5,1,.015,'#ff9aa8',.25),mp=[[.5,-2.19],[.565,-2.09],[.6,-2.135],[.635,-2.1],[.695,-2.19]].map(([x,y])=>on(x,y,.085));for(let i=0;i<4;i++)yarn(root,[mp[i],mp[i].clone().lerp(mp[i+1],.5),mp[i+1]],.0125,red);
return{root,head,eyes,blink}};
window.OmScene=(T,canvas)=>{const gl=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:!!window.KEEP});gl.outputEncoding=T.sRGBEncoding;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;
const s=new T.Scene(),cam=new T.PerspectiveCamera(24,1,.1,60);cam.position.set(0,-.35,11.4);cam.lookAt(0,-.6,0);
s.add(new T.HemisphereLight(0xffffff,0x2a2026,.62));const k=new T.DirectionalLight(0xfff0dd,1.15);k.position.set(-3.2,3.6,6);k.castShadow=true;k.shadow.mapSize.set(1024,1024);Object.assign(k.shadow.camera,{left:-3,right:3,top:3,bottom:-4,near:1,far:16});k.shadow.bias=-.002;k.shadow.normalBias=.03;k.shadow.radius=5;s.add(k);const fl=new T.DirectionalLight(0xffe2cc,.32);fl.position.set(1.5,-2.5,7);s.add(fl);
const r=new T.DirectionalLight(0xff2b4f,.95);r.position.set(5,1.6,-2.6);s.add(r);const l=new T.DirectionalLight(0xff5a6e,.55);l.position.set(-5,1,-3);s.add(l);
const a=window.OmAvatar(T);s.add(a.root);return{gl,s,cam,...a,size(w,h,p){gl.setPixelRatio(p);gl.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()},draw(){gl.render(s,cam)}}};
