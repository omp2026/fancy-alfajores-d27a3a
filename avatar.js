/* Om as a small woollen 3D character: knitted skin, Dhaka topi, sunglasses, tika and navy kurta. */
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
const root=new T.Group(),head=new T.Group();root.add(head);
const SK='#d08a5c';
/* face */
const shape=v=>{const y=v.y,d=Math.max(0,-y);v.x*=(y<0?1-.2*Math.pow(d,1.9):1-.05*y);v.z*=(y<0?1-.12*d*d:1);if(v.z>0&&y<-.45)v.z+=.05*(d-.45);v.x*=.83;v.y*=1.1;v.z*=.9;return v};
const hg=new T.SphereGeometry(1,96,72),hp=hg.attributes.position,tv=V(0,0,0);for(let i=0;i<hp.count;i++){tv.fromBufferAttribute(hp,i);shape(tv);hp.setXYZ(i,tv.x,tv.y,tv.z)}hg.computeVertexNormals();
const skin=wool(SK,15,10,.012,'#ffb48c',.12);add(head,hg,skin);
const face=(x,y,lift=0)=>{const Y=y/1.1,w=x/.83/(Y<0?1-.2*Math.pow(-Y,1.9):1-.05*Y),z=Math.sqrt(Math.max(0,1-w*w-Y*Y))*(Y<0?1-.12*Y*Y:1)*.9;return V(x,y,z+(Y<-.45?.05*(-Y-.45):0)+lift)};
for(const s of[-1,1]){const e=add(head,new T.SphereGeometry(.19,24,18),wool(SK,4,3,.012,'#ffb48c',.12),s*.84,-.06,-.02);e.scale.set(.55,1.25,.8);e.rotation.z=s*-.16;const i=add(head,new T.SphereGeometry(.11,18,14),wool('#a8643f',3,2,.01),s*.885,-.07,.06);i.scale.set(.45,1.1,.6)}
const nose=add(head,new T.SphereGeometry(.15,28,22),wool('#cc8255',3,3,.01,'#ffb48c',.12),0,-.23,.93);nose.scale.set(.98,.78,.9);const br=add(head,new T.SphereGeometry(.1,20,16),skin,0,-.05,.9);br.scale.set(.75,2,.7);
for(const s of[-1,1])add(head,new T.SphereGeometry(.085,18,14),wool('#cc8255',2,2,.01),s*.115,-.265,.88);
/* hair at the sides and back */
const hair=wool('#1a1413',16,10,.03,'#8a6a66',.1),hb=add(head,new T.SphereGeometry(1,64,40,0,2*PI,0,PI*.575),hair,0,.02,-.075);hb.scale.set(.868,1.08,.9);
for(const s of[-1,1])yarn(head,[V(s*.79,.3,.3),V(s*.81,.1,.27),V(s*.8,-.08,.24)],.055,hair);
/* brows, moustache, chin beard */
const bw=wool('#1a1413',5,1,.02,'#8a6a66',.08);
for(const s of[-1,1]){yarn(head,[face(s*.17,.235,.02),face(s*.33,.285,.03),face(s*.52,.235,.02)],.042,bw);yarn(head,[face(s*.035,-.43,.03),face(s*.15,-.43,.035),face(s*.28,-.465,.015)],.034,bw)}
yarn(head,[face(-.07,-.79,.0),face(0,-.8,.012),face(.07,-.79,.0)],.045,bw);
for(let i=0;i<54;i++){const a=(i/69-.5)*2,x=a*.3+sin(i*7.1)*.03,y=-.83-.08*(1-a*a)+sin(i*3.7)*.05;if(Math.hypot(x/.83,y/1.1)<.97)add(head,new T.SphereGeometry(.014,6,5),bw,...face(x,y,.004).toArray())}
const lip=wool('#b0594f',5,1,.01,'#ffb0a0',.1);yarn(head,[face(-.2,-.53,.0),face(-.06,-.545,.025),face(0,-.555,.025),face(.06,-.545,.025),face(.2,-.53,.0)],.03,lip);yarn(head,[face(-.15,-.575,.0),face(0,-.628,.03),face(.15,-.575,.0)],.038,lip);
/* rimless dark sunglasses with gold bridge */
const gs=new T.Group();gs.position.set(0,.055,.0);head.add(gs);const lens=new T.MeshPhongMaterial({color:C('#0b0c10'),specular:0x060608,shininess:40});const gold=plain('#e8b95a',.3,.75);gold.emissive=C('#4a3208');
const lsh=s=>{const h=new T.Shape(),W=.285,H=.145;h.moveTo(-W+.05,H);h.lineTo(W-.06,H);h.quadraticCurveTo(W,H,W,H-.06);h.lineTo(W-.035,-H+.09);h.quadraticCurveTo(W-.06,-H,W-.15,-H);h.lineTo(-W+.13,-H);h.quadraticCurveTo(-W+.04,-H,-W+.025,-H+.09);h.lineTo(-W,H-.05);h.quadraticCurveTo(-W,H,-W+.05,H);return h};
for(const s of[-1,1]){const g=new T.ExtrudeGeometry(lsh(s),{depth:.025,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3});const l=add(gs,g,lens,s*.375,0,.885);l.rotation.y=s*.27;
  const gl=add(gs,new T.PlaneGeometry(.07,.2),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.22}),s*.375-.09,.005,.94-(s>0?-.022:.022));gl.rotation.set(0,s*.27,-.5);gl.castShadow=false;
  yarn(gs,[V(s*.65,.07,.82),V(s*.78,.07,.68),V(s*.87,.05,.15)],.02,gold);add(gs,new T.SphereGeometry(.03,12,10),gold,s*.645,.07,.83)}
yarn(gs,[V(-.105,.05,.955),V(0,.085,.985),V(.105,.05,.955)],.02,gold);
/* Dhaka topi, knitted stitch by stitch */
const cols=88,rows=34,cw=20,tc=cvs(cols*cw,rows*cw),tx=tc.getContext('2d'),PAL=['#7d1b2c','#a83240','#ead9b0','#17110f','#d79a3c'];
const pat=(i,j)=>{if(j>rows-4)return j===rows-2?2:3;const u=((i%11)+11)%11-5,v=((j%12)+12)%12-6,d=Math.abs(u)+Math.abs(v);if(d===0)return 4;if(d===1||d===2)return 2;if(d===3)return 3;if(d===5)return 1;if(d>=8&&(i+j)%2)return 2;if(d===7)return 4;return 0};
tx.fillStyle='#2a0c12';tx.fillRect(0,0,tc.width,tc.height);for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const c=new T.Color(PAL[pat(i,j)]);stitch(tx,i*cw,j*cw,cw,cw,k=>`rgb(${c.r*k*255|0},${c.g*k*255|0},${c.b*k*255|0})`)}
const tb=cvs(tc.width,tc.height),bx=tb.getContext('2d');bx.fillStyle='#444';bx.fillRect(0,0,tb.width,tb.height);for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)stitch(bx,i*cw,j*cw,cw,cw,k=>`rgb(${k*255|0},${k*255|0},${k*255|0})`);
const tm=fuzz(new T.MeshStandardMaterial({roughness:1,map:tex(tc,1,1,true),bumpMap:tex(tb,1,1),bumpScale:.03,side:T.DoubleSide}),'#ff9aa8',.14);
const tg=new T.PlaneGeometry(1,1,128,48),tp=tg.attributes.position,uv=tg.attributes.uv;for(let i=0;i<tp.count;i++){const a=(uv.getX(i)-.25)*2*PI,t=uv.getY(i),r=Math.pow(1-Math.pow(t,1.75),.8);const peak=t*t*.1;tp.setXYZ(i,-cos(a+PI/2)*0+sin(a-PI/2)*.865*r+peak*1.3,t*1.16,cos(a-PI/2)*.92*(r*.96+.04*(1-t)))}
tg.computeVertexNormals();const topi=add(head,tg,tm,0,.43,-.02);topi.rotation.x=-.16;
const band=add(head,new T.TorusGeometry(.87,.034,10,90),wool('#17110f',50,1,.02,'#8a6a66',.08),0,.445,-.02);band.rotation.x=PI/2-.16;band.scale.set(1,1.06,1);
/* tika */
const tk=wool('#d3142e',2,2,.01,'#ff8a96',.2);for(let i=0;i<17;i++){const a=i*2.4,r=.021*Math.sqrt(i)*1.05;add(head,new T.SphereGeometry(.033,10,8),tk,...face(cos(a)*r,.385+sin(a)*r,.055+.02*cos(i)).toArray())}
/* neck and kurta */
const nk=add(root,new T.CylinderGeometry(.37,.45,.8,40),wool('#bf7a4e',9,4,.012,'#ffb48c',.1),0,-1.22,-.08);
const navy=wool('#1c2856',26,18,.045,'#8fa0ff',.2),nd=wool('#141d40',22,2,.04,'#8fa0ff',.18);
const pr=new T.SplineCurve([[.44,-1.28],[.62,-1.4],[.94,-1.54],[1.24,-1.74],[1.4,-2.1],[1.42,-2.8],[1.38,-3.6],[1.42,-4.6]].map(p=>new T.Vector2(...p))).getPoints(60).reverse();
const bd=add(root,new T.LatheGeometry(pr,96),navy);bd.scale.z=.62;bd.position.z=-.08;
for(const s of[-1,1]){const am=new T.CatmullRomCurve3([V(s*.86,-1.98,-.1),V(s*1.12,-2.2,-.1),V(s*1.34,-2.72,-.04),V(s*1.42,-3.5,.04),V(s*1.4,-4.6,.1)]);const g=new T.TubeGeometry(am,50,.4,36);add(root,g,wool('#1c2856',22,12,.045,'#8fa0ff',.2)).scale.z=1.05;add(root,new T.SphereGeometry(.4,30,22),wool('#1c2856',12,8,.045,'#8fa0ff',.2),s*.86,-1.98,-.1)}
/* stand collar, open at the front, placket and buttons */
const cl=(s)=>{const g=new T.PlaneGeometry(1,1,40,8),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const a=u.getX(i)*(PI-.24)+.24,t=u.getY(i),r=.56-.05*t;p.setXYZ(i,s*sin(a)*r,-1.42+t*.34+(1-cos(a))*.05,cos(a)*r*.92-.03)}g.computeVertexNormals();const m=nd.clone();m.side=T.DoubleSide;m.onBeforeCompile=nd.onBeforeCompile;const o=add(root,g,m);yarn(root,[...Array(9)].map((_,k)=>{const a=k/8*(PI-.24)+.24,r=.51;return V(s*sin(a)*r,-1.08+(1-cos(a))*.05,cos(a)*r*.92-.03)}),.035,nd)};cl(1);cl(-1);
const zf=y=>{const q=pr.reduce((b,p)=>Math.abs(p.y-y)<Math.abs(b.y-y)?p:b);return q.x*.62-.08};
yarn(root,[-1.5,-1.9,-2.3,-2.7,-3.1].map(y=>V(-.12,y,zf(y)+.0)),.03,nd);yarn(root,[-1.5,-1.9,-2.3,-2.7,-3.1].map(y=>V(.12,y,zf(y)+.0)),.03,nd);yarn(root,[V(-.12,-3.1,zf(-3.1)),V(0,-3.13,zf(-3.1)+.01),V(.12,-3.1,zf(-3.1))],.03,nd);
for(const y of[-1.72,-2.12,-2.52,-2.9]){const b=add(root,new T.CylinderGeometry(.055,.055,.035,20),plain('#7f86a8',.4),0,y,zf(y)+.02);b.rotation.x=PI/2-.12}
/* mountain from the OP logo, stitched on the chest */
const red=wool('#e0243f',8,1,.02,'#ff9aa8',.2),mp=[[.42,-2.72],[.66,-2.32],[.79,-2.5],[.9,-2.38],[1.12,-2.72]].map(([x,y])=>{const q=zf(y)+.08;return V(x,y,Math.sqrt(Math.max(0,1-(x/((q)/.62))**2))*q-.055)});for(let i=0;i<4;i++)yarn(root,[mp[i],mp[i].clone().lerp(mp[i+1],.5).add(V(0,0,.012)),mp[i+1]],.03,red);
return{root,head}};
window.OmScene=(T,canvas)=>{const gl=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:!!window.KEEP});gl.outputEncoding=T.sRGBEncoding;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;
const s=new T.Scene(),cam=new T.PerspectiveCamera(24,1,.1,60);cam.position.set(0,-.35,11.4);cam.lookAt(0,-.6,0);
s.add(new T.HemisphereLight(0xfff0e6,0x2a1420,.55));const k=new T.DirectionalLight(0xfff0dd,1.15);k.position.set(-3.2,3.6,6);k.castShadow=true;k.shadow.mapSize.set(1024,1024);Object.assign(k.shadow.camera,{left:-3,right:3,top:3,bottom:-4,near:1,far:16});k.shadow.bias=-.002;k.shadow.normalBias=.03;k.shadow.radius=5;s.add(k);
const r=new T.DirectionalLight(0xff2b4f,1.5);r.position.set(5,1.6,-2.6);s.add(r);const l=new T.DirectionalLight(0xff5a6e,.8);l.position.set(-5,1,-3);s.add(l);
const a=window.OmAvatar(T);s.add(a.root);return{gl,s,cam,...a,size(w,h,p){gl.setPixelRatio(p);gl.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()},draw(){gl.render(s,cam)}}};
