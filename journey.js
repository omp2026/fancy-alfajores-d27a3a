/* My journey in 3D: one globe, three places, two flights. The page scroll is the timeline.
   Without WebGL the page stays a plain, readable story. */
{
const T=window.THREE,$=i=>document.getElementById(i),box=$('jr'),stage=$('jstage'),PI=Math.PI,sin=Math.sin,cos=Math.cos;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*t*(t*(t*6-15)+10);
let gl;try{gl=T&&new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){}
if(gl){
box.classList.add('live');stage.prepend(gl.domElement);
gl.outputEncoding=T.sRGBEncoding;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,160),R=10;scene.fog=new T.Fog(new T.Color('#0b0b0c').convertSRGBToLinear(),10,30);

/* ---- helpers ---- */
const V=(x,y,z)=>new T.Vector3(x,y,z),lin=c=>new T.Color(c).convertSRGBToLinear();
const mat=(c,o={})=>new T.MeshPhongMaterial({color:lin(c),shininess:o.s??30,specular:o.sp??0x2a2024,flatShading:!!o.f,side:o.d?T.DoubleSide:T.FrontSide,vertexColors:!!o.v,emissive:lin(o.e||0)});
const put=(p,g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(g,m.isMaterial?m:mat(m));o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const box3=(w,h,d)=>new T.BoxGeometry(w,h,d),cyl=(r,h,n=20,r2=r)=>new T.CylinderGeometry(r2,r,h,n),ball=(r,n=20)=>new T.SphereGeometry(r,n,n*.7|0);
const tube=(pts,r,n=32)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),n,r,6);
const grp=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
/* latitude and longitude to a unit direction, matching the map on the sphere */
const at=(la,lo)=>{la*=PI/180;lo*=PI/180;return V(cos(la)*cos(lo),sin(la),-cos(la)*sin(lo))};
const frame=n=>{const e=V(0,1,0).cross(n).normalize();return{e,n:n.clone(),s:e.clone().cross(n)}};
const slerp=(a,b,t)=>{const w=a.angleTo(b);return w<1e-5?a.clone():a.clone().multiplyScalar(sin((1-t)*w)/sin(w)).addScaledVector(b,sin(t*w)/sin(w))};

/* ---- the globe: a crimson sea with raised land ---- */
const globe=new T.Group();scene.add(globe);
put(globe,new T.SphereGeometry(R,128,80),mat('#19191b',{s:18,sp:0x26262a})).castShadow=false;
const map=new T.TextureLoader().load('images/journey-map.webp',()=>{dirty=true});map.encoding=T.sRGBEncoding;map.anisotropy=Math.min(8,gl.capabilities.getMaxAnisotropy());
for(let i=0;i<6;i++){const o=put(globe,new T.SphereGeometry(R+.02+i*.015,128,80),new T.MeshPhongMaterial({map,alphaTest:.5,color:lin(i<5?'#86868a':'#ffffff'),shininess:8,specular:0x111111}));o.castShadow=false}
const LAND=R+.092;
const glow=new T.Mesh(new T.SphereGeometry(R*1.16,64,48),new T.ShaderMaterial({transparent:true,side:T.BackSide,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(p.xyz);gl_Position=projectionMatrix*p;}',
  fragmentShader:'varying vec3 n,v;void main(){float f=pow(clamp(dot(n,v),0.,1.),3.2);gl_FragColor=vec4(vec3(.62,.63,.66)*f*1.1,f);}'}));scene.add(glow);
{const g=new T.BufferGeometry(),a=[];for(let i=0;i<900;i++){const v=V(rnd()-.5,rnd()-.5,rnd()-.5).normalize().multiplyScalar(60+rnd()*20);a.push(v.x,v.y,v.z)}
 g.setAttribute('position',new T.Float32BufferAttribute(a,3));scene.add(new T.Points(g,new T.PointsMaterial({color:0xffffff,size:.16,fog:false,transparent:true,opacity:.8})))}
const clouds=new T.Group();scene.add(clouds);
{const m=new T.MeshPhongMaterial({color:0xffffff,emissive:0x4a4a4e,transparent:true,opacity:.92}),g=ball(1,10);
 [[14,96],[4,122],[-8,104],[-14,136],[20,118],[-27,170],[-2,150],[34,110],[-40,128],[8,76],[-24,96],[-20,122]].forEach(([la,lo],k)=>{const c=grp(clouds),n=at(la,lo);c.position.copy(n).multiplyScalar(R+.8+rnd()*.3);const f=frame(n);c.matrixAutoUpdate=true;c.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(f.e,f.n,f.s));
  for(let i=0;i<5;i++){const o=new T.Mesh(g,m);o.position.set((i-2)*.17,rnd()*.05,(rnd()-.5)*.14);o.scale.set(.16+rnd()*.07,.075+rnd()*.05,.13+rnd()*.05);o.castShadow=true;c.add(o)}c.scale.setScalar(.8+rnd()*.7)})}

/* ---- places ---- */
const place=(la,lo)=>{const n=at(la,lo),f=frame(n),g=new T.Group();g.position.copy(n).multiplyScalar(LAND-.01);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(f.e,f.n,f.s));scene.add(g);return g};
const NEP=at(27.68,84.43),SYD=at(-33.87,151.21),PER=at(-31.95,115.86);
const island=(g,top,r=1.5)=>{put(g,cyl(r*.9,.16,56,r),'#262424',0,.02,0);put(g,cyl(r,.07,56),top,0,.13,0);return .165};
const tree=(g,x,y,z,s=1,c='#2f7d46')=>{const t=grp(g,x,y,z);t.scale.setScalar(s);put(t,cyl(.022,.2,6),'#6b4630',0,.1,0);put(t,new T.IcosahedronGeometry(.13,0),mat(c,{f:1}),0,.27,0);put(t,new T.IcosahedronGeometry(.095,0),mat(c,{f:1}),.05,.38,.02);return t};
const palm=(g,x,y,z,s=1)=>{const t=grp(g,x,y,z);t.scale.setScalar(s);put(t,cyl(.018,.4,6,.012),'#8a6a4a',0,.2,0);for(let i=0;i<7;i++){const l=put(t,new T.ConeGeometry(.03,.24,4),mat('#3f8f4c',{f:1}),cos(i*.9)*.1,.39,sin(i*.9)*.1);l.rotation.set(sin(i*.9)*1.9,0,-cos(i*.9)*1.9)}};

/* Nepal: the Himalaya, a suspension bridge for Kushma, sal forest and a rhino for Chitwan */
const buildNepal=g=>{const y=island(g,'#5f9e4a');
  const peak=(x,z,r,h,k)=>{const geo=new T.ConeGeometry(r,h,9,7),p=geo.attributes.position,c=[],a=lin('#6f7f95'),w=lin('#ffffff'),b=lin('#4f6f55');
    for(let i=0;i<p.count;i++){const t=p.getY(i)/h+.5,j=t<.98&&t>.02?.2*(1-t*.6):0,q=Math.round(Math.atan2(p.getZ(i),p.getX(i))*9/(2*PI));p.setX(i,p.getX(i)*(1+j*sin(q*2.3+k+t*7)));p.setZ(i,p.getZ(i)*(1+j*cos(q*1.7+k*2+t*5)));
      const col=t>.52+.1*sin(q*2.1+k)?w:t<.2?b:a;c.push(col.r,col.g,col.b)}
    geo.setAttribute('color',new T.Float32BufferAttribute(c,3));geo.computeVertexNormals();put(g,geo,mat('#ffffff',{v:1,f:1,s:12}),x,y+h/2-.02,z)};
  peak(-.72,-.72,.5,1.15,1);peak(.02,-.86,.62,1.62,2.4);peak(.72,-.7,.5,1.25,4);peak(-.36,-.56,.36,.82,5);peak(.4,-.5,.34,.78,.4);
  /* bridge */
  const hill=(x,z,s)=>{const o=put(g,ball(.3,14),mat('#4b8a40',{f:1}),x,y-.02,z);o.scale.set(s,1.25,.9)};hill(-1.05,.02,.95);hill(.98,-.02,1);
  const sag=x=>.33+.11*x*x;const L=[-.8,-.4,0,.4,.76];
  put(g,tube(L.map(x=>[x,y+sag(x)-.02,.02]),.016),'#7a4b2c');for(const z of[-.035,.075])put(g,tube(L.map(x=>[x,y+sag(x)+.08+.09*x*x,z]),.008),'#d9dde4');
  for(let x=-.72;x<.74;x+=.12)for(const z of[-.035,.075])put(g,cyl(.004,.09+.09*x*x,4),'#d9dde4',x,y+sag(x)+.03+.045*x*x,z);
  put(g,box3(1.35,.02,.3),mat('#3f9fc9',{s:90}),0,y+.004,.0);
  /* rhino */
  const r=grp(g,.12,y,.72);r.rotation.y=-.5;r.scale.setScalar(1.22);const h='#7d8590';
  let o=put(r,ball(.17),h,0,.23,0);o.scale.set(1.42,.98,.95);o=put(r,ball(.13),h,.17,.24,0);o.scale.set(1,1.1,1.05);
  for(const x of[-.14,.15])for(const z of[-.08,.08])put(r,cyl(.042,.18,10,.05),h,x,.09,z);
  const hd=grp(r,.28,.24,0);o=put(hd,ball(.095),h,.06,-.02,0);o.scale.set(1.45,.95,.86);put(hd,new T.ConeGeometry(.026,.11,10),'#e8dfd0',.165,.09,0,0,0,-.25);
  for(const z of[-.055,.055]){put(hd,new T.ConeGeometry(.026,.07,8),h,-.02,.1,z);put(hd,ball(.011,8),'#15161a',.09,.025,z*1.35)}
  put(r,cyl(.008,.14,6),h,-.245,.24,0,0,0,-.3);
  [[-.95,.5,1],[-.72,.78,1.15],[-.2,1.24,.7],[-.42,.62,.95],[.98,.5,1.05],[.8,.82,.9],[1.12,.24,.8],[-1.2,.42,.7],[.62,1.12,.75]].forEach(([x,z,s],i)=>tree(g,x,y,z,s,i%3?'#2f7d46':'#5b9b39'));
  /* flag */
  const f=grp(g,-.62,y,1.12);put(f,cyl(.01,.62,8),'#e9e2d6',0,.31,0);
  const pen=k=>{const s=new T.Shape();s.moveTo(-k*.3,-k*.3);s.lineTo(.26+k*1.6,-k*.3);s.lineTo(.1+k*1.5,.15);s.lineTo(.23+k*1.6,.15+(k?-.006:0));s.lineTo(-k*.3,.34+k*1.3);s.closePath();return s};
  const fl=grp(f,.01,.28,0);put(fl,new T.ExtrudeGeometry(pen(.014),{depth:.008,bevelEnabled:false}),'#1c3f94',0,0,0);put(fl,new T.ExtrudeGeometry(pen(0),{depth:.014,bevelEnabled:false}),'#d5143a',0,0,-.003);
  put(fl,new T.CircleGeometry(.028,12),mat('#ffffff',{d:1}),.055,.075,.013);const mn=put(fl,new T.CircleGeometry(.024,16,PI,PI),mat('#ffffff',{d:1}),.055,.215,.013);
  return t=>{hd.rotation.z=sin(t*1.1)*.07-.03;hd.rotation.y=sin(t*.6)*.16;fl.rotation.y=sin(t*2.2)*.2}};

/* Sydney: the harbour, the bridge and the Opera House */
const buildSydney=g=>{const y=island(g,mat('#1f7fb0',{s:110,sp:0x8899aa}));
  const land=(x,z,sx,sz)=>{const o=put(g,cyl(1,.09,36),mat('#6aa052'),x,y+.02,z);o.scale.set(sx,1,sz)};
  land(-1.02,-.34,.42,.5);land(1.03,-.52,.4,.42);land(.25,.62,.72,.4);
  /* bridge */
  const b=grp(g,0,y,-.52),steel='#6d7680',up=x=>.24+.56*(1-(x/.78)**2),lo=x=>.12+.56*(1-(x/.78)**2);
  const pts=f=>{const a=[];for(let i=-8;i<=8;i++){const x=i/8*.78;a.push([x,f(x),0])}return a};
  for(const z of[-.1,.1]){const s=grp(b,0,0,z);put(s,tube(pts(up),.018,48),steel);put(s,tube(pts(lo),.018,48),steel);
    for(let i=-8;i<=8;i++){const x=i/8*.78;put(s,cyl(.008,.12,5),steel,x,(up(x)+lo(x))/2,0);if(lo(x)>.3)put(s,cyl(.006,lo(x)-.26,5),steel,x,(lo(x)+.26)/2,0);
      if(i<8){const x2=(i+1)/8*.78,A=V(x,lo(x),0),B=V(x2,up(x2),0),d=put(s,cyl(.007,A.distanceTo(B),5),steel);d.position.copy(A.add(B).multiplyScalar(.5));d.rotation.z=-Math.atan2(x2-x,up(x2)-lo(x))}}}
  for(let i=-6;i<=6;i++)put(b,cyl(.007,.2,5),steel,i/8*.78,up(i/8*.78),0,PI/2);
  put(b,box3(2.16,.035,.25),'#39404a',0,.25,0);for(const x of[-.84,.84])for(const z of[-.13,.13]){put(b,box3(.13,.52,.09),'#d8c3a0',x,.24,z);put(b,box3(.15,.03,.11),'#c4ad88',x,.5,z)}
  const cars=[0,1,2].map(i=>put(b,box3(.06,.03,.035),['#ff2b4f','#ffffff','#ffd447'][i],0,.285,i%2?.05:-.05));
  /* opera house */
  const h=grp(g,.2,y+.06,.58);h.rotation.y=-.42;h.scale.setScalar(1.12);put(h,box3(1.12,.09,.56),'#c9a183',0,.045,0);put(h,box3(.98,.05,.48),'#dcb898',.02,.11,0);
  const white=mat('#fff9f2',{d:1,s:90,sp:0x555555});
  const sail=(p,x,s,flip=1)=>{const N=14,M=12,vs=[],ix=[];for(const side of[-1,1]){const o=vs.length/3;for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){const u=i/N,v=j/M,ax=-.16+.62*u-.0*u,ay=.12+.62*sin(u*PI*.5)**.8,bx=.05,k=sin(v*PI)*.13;
      vs.push(mix(bx,ax,v)-k*.35*(1-u),ay*v+k*.5,side*(.2*(1-v)+k*.75))}
    for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=o+i*(M+1)+j,q=a+M+1;side>0?ix.push(a,q,a+1,q,q+1,a+1):ix.push(a,a+1,q,q,a+1,q+1)}}
    const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(vs,3));G.setIndex(ix);G.computeVertexNormals();const m=put(p,G,white,x,.13,0);m.scale.set(s*flip,s,s*.9)};
  for(const[z,k]of[[-.13,1],[.14,.8]]){const r=grp(h,0,0,z);r.scale.setScalar(k);sail(r,-.12,.62);sail(r,.1,.5);sail(r,.3,.36);sail(r,-.3,.42,-1)}
  /* ferry */
  const f=grp(g);put(f,box3(.26,.05,.09),'#1f6b46',0,.03,0);put(f,box3(.2,.05,.075),'#f4e6b8',0,.08,0);put(f,box3(.1,.035,.06),'#f4e6b8',.02,.12,0);put(f,cyl(.014,.06,8),'#c3143a',-.04,.14,0);
  [[-1.14,-.1,.8],[-.98,-.62,.9],[1.12,-.3,.8],[1.02,-.74,.9],[-.28,.72,.65],[.72,.72,.7],[-.14,.86,.6]].forEach(([x,z,s])=>tree(g,x,y+.06,z,s));
  [[-1.18,-.42,.44],[-1.02,-.3,.62],[1.2,-.55,.5],[.98,-.46,.36]].forEach(([x,z,q],i)=>put(g,box3(.13,q,.13),['#d9e2ea','#9fb4c6'][i%2],x,y+.06+q/2,z));
  return t=>{f.position.set(-.62+sin(t*.28)*.34,y+sin(t*2)*.006,.06);f.rotation.y=cos(t*.28)>0?0:PI;cars.forEach((c,i)=>{const d=i%2?-1:1;c.position.x=(((t*.22+i*.7)%2.1+2.1)%2.1-1.05)*d})}};

/* Perth: the skyline, the Bell Tower, the Swan River and its black swans */
const buildPerth=g=>{const y=island(g,mat('#2388a8',{s:110,sp:0x8899aa}));
  let o=put(g,cyl(1,.09,48),'#7aa650',0,y+.02,-.62);o.scale.set(1.3,1,.72);o=put(g,cyl(1,.05,40),'#e9cf9b',.0,y+.012,-.55);o.scale.set(1.26,1,.76);
  const Y=y+.06,win=(w,h,d,c)=>{const m=grp(g);put(m,box3(w,h,d),mat(c,{s:80,sp:0x667788}),0,h/2,0);for(let i=.07;i<h-.03;i+=.065)put(m,box3(w+.006,.016,d+.006),mat('#eef6fb',{e:'#3a4650'}),0,i,0);return m};
  [[-.78,-.72,.17,.72,'#51708c'],[-.52,-.86,.2,1.18,'#2f4a63'],[-.27,-.7,.17,.92,'#7b93a8'],[-.02,-.9,.21,1.42,'#28415a'],[.25,-.74,.18,1.05,'#5f7d97'],[.5,-.88,.2,.84,'#3c5a75'],[.74,-.7,.16,.58,'#8aa0b2'],[-1.0,-.56,.14,.42,'#8aa0b2']].forEach(([x,z,w,h,c])=>win(w,h,w,c).position.set(x,Y,z));
  put(g,cyl(.012,.3,6,.003),'#dfe7ee',-.02,Y+1.56,-.9);
  /* bell tower */
  const b=grp(g,.28,Y,-.24);put(b,new T.ConeGeometry(.075,.86,6),mat('#7fd0c4',{s:120,sp:0xaaaaaa,f:1}),0,.45,0);put(b,cyl(.004,.22,5),'#eef6fb',0,.95,0);
  for(const s of[-1,1]){const c=put(b,new T.SphereGeometry(.2,18,14,-.75,1.5,PI*.16,PI*.34),mat('#c07a45',{d:1,s:70}),s*-.02,-.02,.02,0,s>0?PI:0,0);c.scale.set(1,1.7,1)}
  /* swans */
  const swan=(s)=>{const w=grp(g);w.scale.setScalar(s);let q=put(w,ball(.1),'#17151a',0,.055,0);q.scale.set(1.5,.75,.95);put(w,tube([[.11,.07,0],[.18,.15,0],[.13,.25,0],[.17,.33,0],[.23,.32,0]],.022,24),'#17151a');q=put(w,ball(.034,12),'#17151a',.225,.322,0);put(w,new T.ConeGeometry(.018,.09,8),'#e3263f',.285,.308,0,0,0,-PI/2-.2);put(w,new T.ConeGeometry(.05,.14,8),'#17151a',-.17,.1,0,0,0,1.15);
    for(const z of[-.07,.07]){q=put(w,ball(.07,12),'#242027',-.03,.09,z);q.scale.set(1.4,.6,.4)}return w};
  const S=[swan(1.35),swan(1),swan(.75)];
  /* car on the riverside road */
  const c=grp(g,0,Y,-.36);put(g,box3(2.1,.01,.12),'#3a3d44',0,Y-.008,-.4);put(c,box3(.17,.045,.08),'#ff2b4f',0,.045,0);put(c,box3(.09,.04,.07),'#22262e',-.008,.085,0);for(const x of[-.05,.05])for(const z of[-.04,.04])put(c,cyl(.02,.014,12),'#111216',x,.02,z,PI/2);
  [[-.72,-.24,.8],[-.5,-.2,.65],[.62,-.24,.8],[.92,-.42,.9],[-1.1,-.36,.85]].forEach(([x,z,s])=>tree(g,x,Y,z,s,'#4d8b4f'));palm(g,-.18,Y,-.17,.9);palm(g,.08,Y,-.12,.75);palm(g,.8,Y,-.2,.85);
  return t=>{S.forEach((w,i)=>{const a=t*.16+[1.3,2.75,.25][i];w.position.set(-.05+cos(a)*(.62-i*.05),y+sin(t*1.6+i)*.006,.62+sin(a)*(.3-i*.02));w.rotation.y=Math.atan2(-cos(a)*.3,-sin(a)*.62)});c.position.x=sin(t*.3)*.88;c.position.z=-.4;c.rotation.y=cos(t*.3)>0?0:PI}};
const spots=[[27.68,84.43,buildNepal],[-33.87,151.21,buildSydney],[-31.95,115.86,buildPerth]].map(([a,b,f])=>{const g=place(a,b);return{g,run:f(g),n:at(a,b)}});
const pins=spots.map(s=>{const g=new T.Group();g.position.copy(s.g.position);g.quaternion.copy(s.g.quaternion);scene.add(g);put(g,cyl(.02,.7,8),'#ffffff',0,.35,0);put(g,ball(.17),mat('#ffffff',{e:'#777777'}),0,.78,0);return g});

/* ---- flights ---- */
const legs=[{a:NEP,b:SYD,h:1.35},{a:SYD,b:PER,h:.85}];
const rise=t=>sin(PI*clamp(t));
const fly=(l,t)=>slerp(l.a,l.b,t).multiplyScalar(LAND+.3+l.h*rise(t));
legs.forEach(l=>{const c=new T.CatmullRomCurve3(Array.from({length:61},(_,i)=>fly(l,i/60)));l.tube=new T.Mesh(new T.TubeGeometry(c,240,.03,8),new T.MeshBasicMaterial({color:0xffffff,transparent:true}));scene.add(l.tube);l.n=l.tube.geometry.index.count;
  l.ghost=new T.Group();scene.add(l.ghost);const g=ball(.028,6),m=new T.MeshBasicMaterial({color:0xb8b8bc});for(let i=1;i<48;i++){const o=new T.Mesh(g,m);o.position.copy(fly(l,i/48));o.userData.t=i/48;l.ghost.add(o)}});
const plane=new T.Group(),props=[];scene.add(plane);
{const w='#ffffff',r='#1c1c1f',b=new T.Group();plane.add(b);/* nose along +z */
 put(b,cyl(.1,.74,24),w,0,0,0,PI/2);let o=put(b,ball(.1),w,0,0,.37);o.scale.z=1.7;o=put(b,cyl(.1,.36,24,.03),w,0,.02,-.54,-PI/2);
 put(b,cyl(.103,.05,24),r,0,0,-.2,PI/2);put(b,box3(.09,.035,.05),'#1a2230',0,.062,.46,.5);
 const wing=(L,c,t)=>{const s=new T.Shape();s.moveTo(0,0);s.lineTo(L,-c*.75);s.lineTo(L,-c*.75-t);s.lineTo(0,-c);s.closePath();return new T.ExtrudeGeometry(s,{depth:.022,bevelEnabled:false})};
 for(const s of[-1,1]){let k=put(b,wing(.72,.34,.13),mat('#f4eef0',{d:1}),0,-.03,.2,PI/2);k.scale.x=s;k=put(b,wing(.27,.17,.08),mat(r,{d:1}),0,.03,-.5,PI/2);k.scale.x=s;put(b,cyl(.042,.17,16),r,s*.27,-.08,.08,PI/2);
  for(let i=0;i<7;i++)put(b,ball(.013,6),'#1a2230',s*.098,.025,.27-i*.085)}
 const f=new T.Shape();f.moveTo(0,0);f.lineTo(.2,0);f.lineTo(.03,.27);f.lineTo(-.07,.27);f.closePath();const e=put(b,new T.ExtrudeGeometry(f,{depth:.024,bevelEnabled:false}),mat(r,{d:1}),.012,.06,-.64,0,-PI/2,0);
 b.rotation.order='YXZ';plane.body=b}

/* ---- light follows the view ---- */
scene.add(new T.HemisphereLight(0xfff4f4,0x4c4c52,.62));
const key=new T.DirectionalLight(0xfff3e6,.86);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:22});key.shadow.bias=-.0008;key.shadow.normalBias=.02;key.shadow.radius=3;scene.add(key,key.target);

/* ---- timeline: scroll 0..1 ---- */
const K={nep:.17,nep2:.27,syd:.55,syd2:.65,per:.88},START=at(9,116);
const stops=[0,.22,.6,.95],name=[$('jd1'),$('jd2')],km=[9811,3291];
let W=0,H=0,wide=1,sway=0,drag=0,dv=0,p=0,want=0,dirty=true;
const pose=p=>{
  if(p<K.nep){const t=ease(clamp(p-.02,0,1)/(K.nep-.02));return{f:slerp(START,NEP,t),el:mix(1.45,.3,t),d:mix(35,5.9,Math.pow(t,.62)),h:mix(-R,.62,t),leg:0,t:0,near:t}}
  if(p<K.nep2)return{f:NEP,el:.3,d:5.9,h:.62,leg:0,t:0,near:1};
  const leg=p<K.syd2?0:1,l=legs[leg],a=leg?K.syd2:K.nep2,b=leg?K.per:K.syd,q=clamp((p-a)/(b-a)),t=q*q*(3-2*q),m=Math.pow(sin(PI*q),.75);
  return{f:slerp(l.a,l.b,t),el:mix(.3,.78,m),d:mix(5.9,leg?9.5:12,m),h:mix(.62,1.25,m),leg,t,near:1-m}};
const cap=[...document.querySelectorAll('.jcap')].map(e=>({e,a:+e.dataset.a,b:+e.dataset.b})),lab=[...document.querySelectorAll('.jlab')],tabs=[...document.querySelectorAll('.jbar button')],fill=[...document.querySelectorAll('.jbar i')];
const up=V(),tmp=V();
const render=(time)=>{
  const o=pose(p),F=frame(o.f),mob=W<900,tall=clamp(H/W-.9,0,1.3);
  const yaw=sway+drag,dir=F.s.clone().multiplyScalar(cos(yaw)).addScaledVector(F.e,sin(yaw));
  const zoom=1+tall*mix(.62,.72,o.near),D=o.d*zoom,P=o.f.clone().multiplyScalar(R+o.h);
  cam.position.copy(P).addScaledVector(o.f,sin(o.el)*D).addScaledVector(dir,cos(o.el)*D);
  up.copy(o.f).multiplyScalar(cos(o.el)).addScaledVector(dir,-sin(o.el));cam.up.copy(up);cam.lookAt(P);
  cam.setViewOffset(W,H,mob?0:-W*.17,mob?H*.13:-H*mix(.0,.07,p<.12?1:o.near),W,H);
  key.position.copy(P).addScaledVector(o.f,7).addScaledVector(dir,5).addScaledVector(F.e,-4.5);key.target.position.copy(P);
  scene.fog.near=D+mix(9,3.5,clamp((p-.06)/.08));scene.fog.far=scene.fog.near+13;
  /* places grow as the view arrives */
  const arrive=[clamp((p-.09)/(K.nep-.09))*(1-clamp((p-.33)/.05)),clamp((p-.47)/.07)*(1-clamp((p-.71)/.05)),clamp((p-.8)/.07)];
  const intro=p<.1;
  spots.forEach((s,i)=>{const q=arrive[i],k=q<=0?0:q>=1?1:1+2.4*Math.pow(q-1,3)+1.4*Math.pow(q-1,2);s.g.visible=k>.01;if(s.g.visible){s.g.scale.setScalar(Math.max(.01,k));s.run(time)}
    const z=(1-clamp(q*3))*mix(.8,1.5,clamp(1-p/.1));pins[i].visible=z>.02;pins[i].scale.setScalar(Math.max(.01,z))});
  /* flights */
  legs.forEach((l,i)=>{const done=i<o.leg?1:i>o.leg?0:o.t;l.tube.geometry.setDrawRange(0,Math.floor(l.n*done/48)*48);const seen=p<.1?0:1-clamp((o.near-.45)/.4);l.tube.material.opacity=seen;l.tube.visible=done>0&&seen>.01;l.ghost.visible=p<.12||(i===o.leg&&seen>.3);l.ghost.children.forEach(m=>m.visible=m.userData.t>done)});
  const l=legs[o.leg],moving=o.t>0&&o.t<1,s=clamp(Math.min(o.t,1-o.t)*22);plane.visible=moving&&s>.02;
  if(plane.visible){const a=fly(l,o.t),b=fly(l,Math.min(1,o.t+.004)),c=fly(l,Math.max(0,o.t-.004)),z=b.sub(c).normalize(),n=o.f.clone().addScaledVector(z,-o.f.dot(z)).normalize(),x=n.clone().cross(z);
    plane.position.copy(a);plane.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,n,z));plane.scale.setScalar(s*1.25);plane.body.rotation.z=sin(time*.9)*.09;plane.body.position.y=sin(time*1.7)*.02}
  clouds.rotation.y=time*.004;
  gl.render(scene,cam);
  /* words */
  cap.forEach(c=>{const v=clamp(Math.min((p-c.a)/.025,(c.b-p)/.025));c.e.style.opacity=v;c.e.style.transform=`translateY(${(1-v)*(p<c.a+.03?26:-26)}px)`;c.e.classList.toggle('on',v>.5)});
  name.forEach((e,i)=>{const t=i<o.leg?1:i>o.leg?0:o.t;e.textContent=Math.round(km[i]*t).toLocaleString('en-AU')});
  lab.forEach((e,i)=>{const v=clamp(1-(p-.05)/.05);e.style.opacity=v;if(v>0){tmp.copy(spots[i].n).multiplyScalar(R+1.6).project(cam);e.style.transform=`translate(${(tmp.x+1)/2*W}px,${(1-tmp.y)/2*H}px) translate(-50%,-100%)`}});
  fill[0].style.transform=`scaleX(${o.leg?1:o.t})`;fill[1].style.transform=`scaleX(${o.leg?o.t:0})`;
  const cur=p<.1?-1:o.leg?(o.t>.97?2:o.t<.03?1:-1):(o.t>.97?1:o.t<.03?0:-1);tabs.forEach((b,i)=>b.setAttribute('aria-current',i===cur?'step':'false'))};

/* ---- scroll, drag, size ---- */
const span=()=>box.offsetHeight-stage.offsetHeight,read=()=>clamp((scrollY-box.offsetTop)/span());
const size=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h||w===W&&h===H)return;W=w;H=h;gl.setPixelRatio(Math.min(devicePixelRatio||1,1.75));gl.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();dirty=true};
let id=0,last=0,seen=true;
const tick=ms=>{const dt=Math.min(60,ms-last);last=ms;want=read();p+=(want-p)*(1-Math.exp(-dt/130));if(Math.abs(want-p)<1e-5)p=want;
  if(!down)drag*=Math.exp(-dt/1600);sway=sin(ms*.00035)*.16*pose(p).near*clamp((p-.1)/.06);render(ms/1000);id=seen?requestAnimationFrame(tick):0};
const still=()=>{const q=read();p=stops.reduce((a,b)=>Math.abs(b-q)<Math.abs(a-q)?b:a);size();render(2)};
let down=false,x0=0,d0=0;
stage.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('a,button'))return;down=true;x0=e.clientX;d0=drag});
addEventListener('pointermove',e=>{if(!down)return;drag=clamp(d0-(e.clientX-x0)*.005,-1.3,1.3);if(calm)still()},{passive:true});
for(const k of['pointerup','pointercancel'])addEventListener(k,()=>{down=false});
new ResizeObserver(()=>{size();if(calm)still()}).observe(stage);size();
if(calm){addEventListener('scroll',still,{passive:true});map.onUpdate=null;const wait=setInterval(()=>{if(map.image){still();clearInterval(wait)}},120);still()}
else new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!id){last=performance.now();id=requestAnimationFrame(tick)}}).observe(stage);

/* ---- play the whole flight, or jump to a place ---- */
const play=$('jplay');let auto=0;
const halt=()=>{if(auto){cancelAnimationFrame(auto);auto=0;play.textContent='Play the flight'}};
const glide=(to,ms,line)=>{halt();const from=scrollY,end=box.offsetTop+span()*to,t0=performance.now();if(calm){scrollTo({top:end,behavior:'instant'});return}
  const go=now=>{const t=clamp((now-t0)/ms);scrollTo({top:mix(from,end,line?t:ease(t)),behavior:'instant'});if(t<1)auto=requestAnimationFrame(go);else halt()};auto=requestAnimationFrame(go)};
play.addEventListener('click',()=>{if(auto)return halt();let q=read();if(q>.97){q=0;scrollTo({top:box.offsetTop,behavior:'instant'})}glide(1,30000*(1-q)+500,true);play.textContent='Pause'});
if(calm)play.hidden=true;
tabs.forEach((b,i)=>b.addEventListener('click',()=>{const to=stops[i+1];glide(to,900+Math.abs(to-read())*9000)}));
for(const k of['wheel','touchstart'])addEventListener(k,e=>{if(!e.target.closest||!e.target.closest('#jplay,.jbar'))halt()},{passive:true});
addEventListener('keydown',e=>{if(/^(Arrow|Page|Home|End| )/.test(e.key)&&!(e.target.closest&&e.target.closest('button')))halt()});
window.journeyAt=q=>{p=q;size();render(2)};/* used to make the still picture on the home page */
}
}
