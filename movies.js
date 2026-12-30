/* Movies, series and books: 3D cases with original, code-generated covers. Front: cover. Back: director and cast, or writer, publisher and what the book is about. */
{
const NOLAN='Christopher Nolan',RUSSO='Anthony Russo, Joe Russo';
/* title | year | director (or creator) | cast */
const parse=s=>s.trim().split('\n').map(l=>{const[t,y,d,c]=l.split('|').map(v=>v.trim());return{t,y,d,c:c.split(', ')}});
const all=[
{n:'Movies',f:parse(`
Interstellar|2014|${NOLAN}|Matthew McConaughey, Anne Hathaway, Jessica Chastain
Inception|2010|${NOLAN}|Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page
Tenet|2020|${NOLAN}|John David Washington, Robert Pattinson, Elizabeth Debicki
The Wolf of Wall Street|2013|Martin Scorsese|Leonardo DiCaprio, Jonah Hill, Margot Robbie
KGF: Chapter 1|2018|Prashanth Neel|Yash, Srinidhi Shetty, Ramachandra Raju
KGF: Chapter 2|2022|Prashanth Neel|Yash, Sanjay Dutt, Raveena Tandon
Salaar: Part 1 – Ceasefire|2023|Prashanth Neel|Prabhas, Prithviraj Sukumaran, Shruti Haasan`)},
{n:'Series',who:'creator',f:parse(`
Dark|2017–2020|Baran bo Odar, Jantje Friese|Louis Hofmann, Lisa Vicari, Maja Schöne
Game of Thrones|2011–2019|David Benioff, D. B. Weiss|Emilia Clarke, Kit Harington, Peter Dinklage
Breaking Bad|2008–2013|Vince Gilligan|Bryan Cranston, Aaron Paul, Anna Gunn
Vikings|2013–2020|Michael Hirst|Travis Fimmel, Katheryn Winnick, Alexander Ludwig
Squid Game|2021–2025|Hwang Dong-hyuk|Lee Jung-jae, Lee Byung-hun, Wi Ha-joon
Money Heist|2017–2021|Álex Pina|Úrsula Corberó, Álvaro Morte, Itziar Ituño
Mirzapur: Season 1|2018|Karan Anshuman, Puneet Krishna|Pankaj Tripathi, Ali Fazal, Vikrant Massey
Mirzapur: Season 2|2020|Karan Anshuman, Puneet Krishna|Pankaj Tripathi, Ali Fazal, Divyenndu
Mirzapur: Season 3|2024|Karan Anshuman, Puneet Krishna|Pankaj Tripathi, Ali Fazal, Shweta Tripathi`)},
{n:'Marvel',f:parse(`
Iron Man|2008|Jon Favreau|Robert Downey Jr., Gwyneth Paltrow, Jeff Bridges
The Incredible Hulk|2008|Louis Leterrier|Edward Norton, Liv Tyler, Tim Roth
Iron Man 2|2010|Jon Favreau|Robert Downey Jr., Don Cheadle, Scarlett Johansson
Thor|2011|Kenneth Branagh|Chris Hemsworth, Natalie Portman, Tom Hiddleston
Captain America: The First Avenger|2011|Joe Johnston|Chris Evans, Hayley Atwell, Hugo Weaving
The Avengers|2012|Joss Whedon|Robert Downey Jr., Chris Evans, Scarlett Johansson
Iron Man 3|2013|Shane Black|Robert Downey Jr., Gwyneth Paltrow, Ben Kingsley
Thor: The Dark World|2013|Alan Taylor|Chris Hemsworth, Natalie Portman, Tom Hiddleston
Captain America: The Winter Soldier|2014|${RUSSO}|Chris Evans, Scarlett Johansson, Sebastian Stan
Guardians of the Galaxy|2014|James Gunn|Chris Pratt, Zoe Saldaña, Dave Bautista
Avengers: Age of Ultron|2015|Joss Whedon|Robert Downey Jr., Chris Hemsworth, James Spader
Ant-Man|2015|Peyton Reed|Paul Rudd, Evangeline Lilly, Michael Douglas
Captain America: Civil War|2016|${RUSSO}|Chris Evans, Robert Downey Jr., Chadwick Boseman
Doctor Strange|2016|Scott Derrickson|Benedict Cumberbatch, Rachel McAdams, Tilda Swinton
Guardians of the Galaxy Vol. 2|2017|James Gunn|Chris Pratt, Zoe Saldaña, Kurt Russell
Spider-Man: Homecoming|2017|Jon Watts|Tom Holland, Michael Keaton, Zendaya
Thor: Ragnarok|2017|Taika Waititi|Chris Hemsworth, Cate Blanchett, Tessa Thompson
Black Panther|2018|Ryan Coogler|Chadwick Boseman, Michael B. Jordan, Lupita Nyong'o
Avengers: Infinity War|2018|${RUSSO}|Robert Downey Jr., Chris Hemsworth, Josh Brolin
Ant-Man and the Wasp|2018|Peyton Reed|Paul Rudd, Evangeline Lilly, Michael Peña
Captain Marvel|2019|Anna Boden, Ryan Fleck|Brie Larson, Samuel L. Jackson, Jude Law
Avengers: Endgame|2019|${RUSSO}|Robert Downey Jr., Chris Evans, Scarlett Johansson
Spider-Man: Far From Home|2019|Jon Watts|Tom Holland, Zendaya, Jake Gyllenhaal
Black Widow|2021|Cate Shortland|Scarlett Johansson, Florence Pugh, David Harbour
Shang-Chi and the Legend of the Ten Rings|2021|Destin Daniel Cretton|Simu Liu, Awkwafina, Tony Leung
Eternals|2021|Chloé Zhao|Gemma Chan, Richard Madden, Angelina Jolie
Spider-Man: No Way Home|2021|Jon Watts|Tom Holland, Zendaya, Benedict Cumberbatch
Doctor Strange in the Multiverse of Madness|2022|Sam Raimi|Benedict Cumberbatch, Elizabeth Olsen, Xochitl Gomez
Thor: Love and Thunder|2022|Taika Waititi|Chris Hemsworth, Natalie Portman, Christian Bale
Black Panther: Wakanda Forever|2022|Ryan Coogler|Letitia Wright, Angela Bassett, Tenoch Huerta
Ant-Man and the Wasp: Quantumania|2023|Peyton Reed|Paul Rudd, Evangeline Lilly, Jonathan Majors
Guardians of the Galaxy Vol. 3|2023|James Gunn|Chris Pratt, Zoe Saldaña, Karen Gillan
The Marvels|2023|Nia DaCosta|Brie Larson, Teyonah Parris, Iman Vellani
Deadpool & Wolverine|2024|Shawn Levy|Ryan Reynolds, Hugh Jackman, Emma Corrin
Captain America: Brave New World|2025|Julius Onah|Anthony Mackie, Danny Ramirez, Harrison Ford
Thunderbolts*|2025|Jake Schreier|Florence Pugh, Sebastian Stan, David Harbour
The Fantastic Four: First Steps|2025|Matt Shakman|Pedro Pascal, Vanessa Kirby, Joseph Quinn
Spider-Man: Brand New Day|2026|Destin Daniel Cretton|Tom Holland, Mark Ruffalo, Jon Bernthal
Avengers: Doomsday|2026|${RUSSO}|Robert Downey Jr., Chris Evans, Pedro Pascal`)},
{n:'Fast & Furious',f:parse(`
The Fast and the Furious|2001|Rob Cohen|Vin Diesel, Paul Walker, Michelle Rodriguez
2 Fast 2 Furious|2003|John Singleton|Paul Walker, Tyrese Gibson, Eva Mendes
The Fast and the Furious: Tokyo Drift|2006|Justin Lin|Lucas Black, Bow Wow, Sung Kang
Fast & Furious|2009|Justin Lin|Vin Diesel, Paul Walker, Michelle Rodriguez
Fast Five|2011|Justin Lin|Vin Diesel, Paul Walker, Dwayne Johnson
Fast & Furious 6|2013|Justin Lin|Vin Diesel, Paul Walker, Dwayne Johnson
Furious 7|2015|James Wan|Vin Diesel, Paul Walker, Jason Statham
The Fate of the Furious|2017|F. Gary Gray|Vin Diesel, Dwayne Johnson, Charlize Theron
Hobbs & Shaw|2019|David Leitch|Dwayne Johnson, Jason Statham, Idris Elba
F9|2021|Justin Lin|Vin Diesel, Michelle Rodriguez, John Cena
Fast X|2023|Louis Leterrier|Vin Diesel, Michelle Rodriguez, Jason Momoa`)},
{n:'The Conjuring',f:parse(`
The Conjuring|2013|James Wan|Vera Farmiga, Patrick Wilson, Lili Taylor
Annabelle|2014|John R. Leonetti|Annabelle Wallis, Ward Horton, Alfre Woodard
The Conjuring 2|2016|James Wan|Vera Farmiga, Patrick Wilson, Frances O'Connor
Annabelle: Creation|2017|David F. Sandberg|Stephanie Sigman, Talitha Bateman, Lulu Wilson
The Nun|2018|Corin Hardy|Taissa Farmiga, Demián Bichir, Jonas Bloquet
The Curse of La Llorona|2019|Michael Chaves|Linda Cardellini, Raymond Cruz, Patricia Velásquez
Annabelle Comes Home|2019|Gary Dauberman|Mckenna Grace, Madison Iseman, Katie Sarife
The Conjuring: The Devil Made Me Do It|2021|Michael Chaves|Vera Farmiga, Patrick Wilson, Ruairi O'Connor
The Nun II|2023|Michael Chaves|Taissa Farmiga, Jonas Bloquet, Storm Reid
The Conjuring: Last Rites|2025|Michael Chaves|Vera Farmiga, Patrick Wilson, Mia Tomlinson`)},
/* books: title | year first published | writer | publisher | subject | about */
{n:'Books',who:'writer',f:[
['Rich Dad Poor Dad','1997','Robert T. Kiyosaki, Sharon L. Lechter','Self-published at first','Personal finance','Two father figures, two ways of thinking about money, and why assets matter more than a big salary.'],
['A Brief History of Time','1988','Stephen Hawking','Bantam Books','Cosmology','The big bang, black holes and the nature of time, explained for people who are not physicists.'],
['The End of Everything','2020','Katie Mack','Scribner','Astrophysics','Five ways the universe could end, and what each one says about how it works today.'],
['QED: The Strange Theory of Light and Matter','1985','Richard Feynman','Princeton University Press','Quantum physics','How light and electrons interact, told in four lectures for the general public.']
].map(([t,y,d,pub,sub,about])=>({t,y,d,c:[pub],sub,about}))}];
/* books.html shows only the books; movies.html shows everything else */
const books=document.body.dataset.shelf==='books',shelves=all.filter(s=>(s.who==='writer')===books);
if(!books&&location.hash==='#books')location.replace('books.html');

const $=i=>document.getElementById(i),stage=$('mstage'),list=$('mlist'),tabs=$('mtabs'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const mod=i=>((i%F.length)+F.length)%F.length;
let shelf=0,F=shelves[0].f,cur=0,to=0,p=0,flip=0,flipTo=0,auto=!calm,timer=0,redraw=()=>{},reload=()=>{};
const who=()=>shelves[shelf].who||'director';
const mine=()=>{auto=false;$('mbody').setAttribute('aria-live','polite')};
const show=i=>{cur=mod(i);{const N=F.length;let d=mod(i-Math.round(to));if(d>N/2)d-=N;to=Math.round(to)+d}const f=F[cur];$('mtitle').textContent=f.t;$('myear').textContent=f.y;const bk=who()==='writer';$('mwho').textContent=bk?'Written by':who()==='creator'?'Created by':'Directed by';$('mwith').textContent=bk?'Publisher':'With';$('msubj').textContent=bk?f.sub:'';$('mabout').textContent=bk?f.about:'';$('msubj').parentNode.hidden=$('mabout').hidden=!bk;$('mflip').textContent=bk?'Flip the book':'Flip the case';$('mposter').textContent=bk?'Find this book ↗':'See the official poster ↗';$('mdir').textContent=f.d;$('mcast').textContent=f.c.join(', ');if(bk)$('mposter').href='https://openlibrary.org/search?q='+encodeURIComponent(f.t+' '+f.d.split(', ')[0]);else{const tv=shelves[shelf].who==='creator',y=tv?'':' y:'+f.y;$('mposter').href='https://www.themoviedb.org/search/'+(tv?'tv':'movie')+'?query='+encodeURIComponent(f.t.replace(/: (Part 1|Season).*/,'')+y)}
  [...list.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===cur));flipTo=0;if(calm){p=to;flip=0}redraw()};
const go=show;
const doFlip=()=>{flipTo=flipTo?0:1;if(calm)flip=flipTo;redraw()};
const fill=()=>{list.innerHTML=F.map(f=>`<button type="button" class="film" aria-pressed="false"><span>${f.y}</span><b>${esc(f.t)}</b><small>${esc(f.d)}</small></button>`).join('');
  [...list.children].forEach((b,i)=>b.onclick=()=>{mine();show(i);stage.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})});$('mhead').textContent=`${shelves[shelf].n}: ${F.length} titles`};
const open=k=>{shelf=k;F=shelves[k].f;cur=to=p=flip=flipTo=timer=0;if(tabs)[...tabs.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===k));fill();reload();show(0)};
if(tabs)tabs.innerHTML=shelves.map(s=>`<button type="button" class="pick" aria-pressed="false">${esc(s.n)} <small>${s.f.length}</small></button>`).join('');
if(tabs)[...tabs.children].forEach((b,i)=>b.onclick=()=>{mine();open(i)});
$('mprev').onclick=()=>{mine();go(cur-1)};$('mnext').onclick=()=>{mine();go(cur+1)};$('mflip').onclick=()=>{mine();doFlip()};

const T=window.THREE;let gl;try{gl=T&&new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){}
if(!gl){stage.hidden=true;$('mflip').hidden=true}else{
stage.append(gl.domElement);gl.outputEncoding=T.sRGBEncoding;
const scene=new T.Scene();scene.fog=new T.Fog(0x050505,9,20);const mist=()=>scene.fog.color.set(document.documentElement.dataset.theme==='light'?0xf0ece6:0x050505);mist();addEventListener('om-mode',()=>{mist();if(matchMedia('(prefers-reduced-motion:reduce)').matches)dispatchEvent(new Event('resize'))});const cam=new T.PerspectiveCamera(38,1,.1,60);
scene.add(new T.HemisphereLight(0xffffff,0x1c4a30,.95));const k1=new T.DirectionalLight(0xffffff,.5);k1.position.set(2,5,8);scene.add(k1);
/* covers: flat shapes on a grid, arranged by the title's own hash */
const PAL=[['#c3143a','#f7c8c4','#12161f','#ffffff'],['#17439b','#f4b52e','#ffffff','#0d1f49'],['#f2b22c','#12161f','#c3143a','#fff6dd'],['#12161f','#e4572e','#f3eee6','#8b95a5'],['#0e6b64','#f5d7a1','#ffffff','#07302d'],['#e4572e','#fbe3d6','#3b1220','#f7b538'],['#5a2a83','#f3a6c0','#ffffff','#f2b22c'],['#dfe6ee','#12161f','#c3143a','#17439b']];
const hash=s=>{let h=2166136261;for(const c of s){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0};
const rng=h=>()=>((h=Math.imul(h^h>>>15,2246822519)^Math.imul(h^h>>>13,3266489917))>>>0)/4294967296;
const W0=512,H0=736,font=(w,z)=>`${w} ${z}px "Instrument Sans",system-ui,sans-serif`,light=c=>{const n=parseInt(c.slice(1),16);return (n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>150};
const wrap=(x,s,w)=>{const o=[];let l='';for(const q of s.split(' ')){const n=l?l+' '+q:q;if(x.measureText(n).width>w&&l){o.push(l);l=q}else l=n}o.push(l);return o};
const base=c0=>{const c=document.createElement('canvas');c.width=W0;c.height=H0;const x=c.getContext('2d');x.fillStyle=c0;x.fillRect(0,0,W0,H0);return[c,x]};
const tex=c=>{const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
const front=f=>{const h=hash(f.t),P=PAL[h%8],r=rng(h),[c,x]=base(P[0]),z=128;
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){const k=r()*7|0,a=r()*4|0,q=P[1+(r()*3|0)],X=i*z,Y=j*z;if(k>5)continue;x.save();x.beginPath();x.rect(X,Y,z,z);x.clip();x.translate(X+z/2,Y+z/2);x.rotate(a*Math.PI/2);x.fillStyle=q;x.beginPath();
    if(k<2){x.moveTo(-z/2,-z/2);x.arc(-z/2,-z/2,z,0,Math.PI/2);x.fill()}else if(k===2){x.arc(0,-z/2,z/2,0,Math.PI);x.fill()}else if(k===3)x.fillRect(-z/2,-z/2,z,z/2);else if(k===4){x.moveTo(-z/2,-z/2);x.lineTo(z/2,z/2);x.lineTo(-z/2,z/2);x.fill()}else{x.arc(0,0,z*.3,0,7);x.fill()}x.restore()}
  const ink=light(P[0])?'#12161f':'#ffffff';let s=62,L;do{x.font=font(700,s);L=wrap(x,f.t,W0-76);s-=3}while((L.length*s*1.08>212||L.some(l=>x.measureText(l).width>W0-76))&&s>24);
  x.fillStyle=ink;L.forEach((l,i)=>x.fillText(l,38,424+s+i*(s+3)*1.06));x.font=font(500,28);x.fillText(f.y,38,H0-40);return tex(c)};
const back=f=>{const P=PAL[hash(f.t)%8],[c,x]=base('#ffffff');x.fillStyle=P[0];x.fillRect(0,0,W0,26);let y=92;const head=s=>{x.font=font(500,25);x.fillStyle='#4d5666';x.fillText(s,40,y);y+=44},body=(s,z)=>{x.font=font(700,z);x.fillStyle='#12161f';for(const l of wrap(x,s,W0-80)){x.fillText(l,40,y);y+=z*1.18}y+=7};
  body(f.t,34);y+=30;const bk=f.who==='writer';head(bk?'Written by':f.who==='creator'?'Created by':'Directed by');f.d.split(', ').forEach(d=>body(d,37));y+=30;head(bk?'Publisher':'Starring');f.c.forEach(a=>body(a,bk?30:37));if(bk){y+=24;head('About');body(f.about,26)}return tex(c)};
const box=new T.BoxGeometry(1.6,2.3,.2),root=new T.Group();scene.add(root);let cases=[];
const sc=document.createElement('canvas');sc.width=sc.height=128;{const x=sc.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(0,0,0,.75)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}
const shade=new T.MeshBasicMaterial({map:new T.CanvasTexture(sc),transparent:true,depthWrite:false,fog:false}),sg=new T.PlaneGeometry(2.3,.9);sg.rotateX(-Math.PI/2);
const mk=i=>{const f=F[i];f.who=who();const c=new T.Color(PAL[hash(f.t)%8][0]).convertSRGBToLinear().multiplyScalar(.72),e=new T.MeshBasicMaterial({color:c}),m=[e,e,e,e,new T.MeshBasicMaterial({map:front(f)}),new T.MeshBasicMaterial({map:back(f)})],o=new T.Mesh(box,m);o.userData.s=new T.Mesh(sg,shade);root.add(o,o.userData.s);return o};
const kill=o=>{root.remove(o,o.userData.s);o.material[0].dispose();o.material.slice(4).forEach(m=>{m.map.dispose();m.dispose()})};
reload=()=>{cases.forEach(o=>o&&kill(o));cases=[]};
let w=0,h=0,id=0,last=0,seen=true,down=false,moved=false,x0=0,p0=0,lx=0,v=0;
const draw=t=>{for(let i=0;i<F.length;i++){let d=mod(i-p);if(d>F.length/2)d-=F.length;const n=Math.abs(d);if(n>4.6){if(cases[i]&&n>7){kill(cases[i]);cases[i]=null}else if(cases[i])cases[i].visible=cases[i].userData.s.visible=false;continue}
    const o=cases[i]||(cases[i]=mk(i)),s=Math.sign(d),e=Math.min(n,1),fr=i===cur?1:0;o.visible=o.userData.s.visible=true;
    o.position.set(s*(e*1.72+(n-e)*.95),fr*(calm?0:Math.sin(t*1.4)*.05),-e*1.5-(n-e)*.45);o.rotation.y=-s*e*.95+(1-e)*(calm?0:Math.sin(t*.8)*.2)+fr*flip*Math.PI;o.rotation.x=(1-e)*(calm?0:Math.sin(t*.6)*.05);
    o.userData.s.position.set(o.position.x,-1.3,o.position.z);o.userData.s.rotation.y=o.rotation.y}
  gl.render(scene,cam)};
const size=()=>{const a=stage.clientWidth,b=stage.clientHeight;if(!b||a===w&&b===h)return;w=a;h=b;gl.setPixelRatio(Math.min(devicePixelRatio||1,2));gl.setSize(w,h,false);cam.aspect=w/h;const D=Math.max(4.7,4.1/Math.min(1,w/h));cam.position.set(0,.35,D);cam.lookAt(0,-.05,0);cam.updateProjectionMatrix();if(calm)draw(0)};
const tick=ms=>{const dt=Math.min(60,ms-last);last=ms;if(auto&&!document.hidden){timer+=dt;if(timer>2600){timer=0;if(flipTo)go(cur+1);else doFlip()}}
  if(!down)p+=(to-p)*(1-Math.exp(-dt/140));flip+=(flipTo-flip)*(1-Math.exp(-dt/150));draw(ms/1000);id=seen?requestAnimationFrame(tick):0};
redraw=()=>{if(calm)draw(0)};
size();const ro=new ResizeObserver(size);ro.observe(stage);
if(!calm){const eye=new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!id){last=performance.now();id=requestAnimationFrame(tick)}});eye.observe(stage)}
document.fonts&&document.fonts.load('700 40px "Instrument Sans"').then(()=>{reload();redraw()}).catch(()=>{});
stage.addEventListener('pointerdown',e=>{if(e.button)return;down=true;moved=false;x0=lx=e.clientX;p0=p;v=0});
addEventListener('pointermove',e=>{if(!down)return;const d=e.clientX-x0;if(!moved&&Math.abs(d)<7)return;if(!moved){moved=true;mine();flipTo=0}v=v*.6+(e.clientX-lx)*.4;lx=e.clientX;p=p0-d/(w<600?120:190);const i=mod(Math.round(p));if(i!==cur){show(i);to=Math.round(p)}redraw()},{passive:true});
const up=e=>{if(!down)return;down=false;if(moved){const n=Math.round(p-v*.06);show(mod(n));to=n}else if(e.type==='pointerup'){mine();const q=(e.clientX-stage.getBoundingClientRect().left-w/2)/Math.min(w,h);if(q<-.36)go(cur-1);else if(q>.36)go(cur+1);else doFlip()}};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
}
/* movies.html#series and the like open that shelf */
const want=()=>shelves.findIndex(s=>s.n.toLowerCase().replace(/[^a-z]+/g,'-')===location.hash.slice(1));
addEventListener('hashchange',()=>{const k=want();if(k>=0){mine();open(k)}});
if(want()>0)mine();open(Math.max(0,want()));
}
