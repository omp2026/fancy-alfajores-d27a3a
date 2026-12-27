/* Falling code behind every page. Light on purpose: about 14 frames a second, stopped when hidden or when motion is reduced. */
{
const c=document.createElement('canvas');c.id='code-rain';c.setAttribute('aria-hidden','true');document.body.prepend(c);
const x=c.getContext('2d'),G='01{}<>/;=()[]$#०१२३४५६७८९'.split(''),Z=18,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let d=[],W=0;const g=()=>G[Math.random()*G.length|0];
const fit=()=>{if(innerWidth===W)return;W=innerWidth;c.width=W;c.height=Math.max(innerHeight,screen.height||0);x.font='15px "JetBrains Mono",monospace';d=Array.from({length:Math.ceil(W/Z)},()=>Math.random()*c.height/Z|0);
  d.forEach((y,i)=>{for(let k=0;k<16;k++){x.fillStyle=`rgba(57,255,136,${.8-k*.05})`;x.fillText(g(),i*Z,(y-k)*Z)}})};
fit();addEventListener('resize',fit);
if(!calm)setInterval(()=>{if(document.hidden)return;x.fillStyle='rgba(2,8,5,.12)';x.fillRect(0,0,c.width,c.height);x.fillStyle='#39ff88';d.forEach((y,i)=>{x.fillText(g(),i*Z,y*Z);d[i]=y*Z>c.height&&Math.random()>.97?0:y+1})},72);
}
