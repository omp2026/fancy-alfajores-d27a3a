/* Back to top: a small 3D cube. It turns slowly, and a tap launches it up the page. */
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,s=document.createElement('style'),b=document.createElement('button');
s.textContent=`#totop{position:fixed;right:calc(14px + env(safe-area-inset-right,0px));bottom:calc(82px + env(safe-area-inset-bottom,0px));z-index:50;width:56px;height:56px;padding:0;border:0;background:none;cursor:pointer;perspective:420px;opacity:0;visibility:hidden;transform:translateY(30px) scale(.6);transition:opacity .3s,transform .45s cubic-bezier(.3,1.6,.5,1),visibility 0s .45s;-webkit-tap-highlight-color:transparent}
#totop.on{opacity:1;visibility:visible;transform:none;transition-delay:0s}
#totop:focus-visible{outline:3px solid #fff;outline-offset:4px;border-radius:12px}
#totop span{position:absolute;inset:7px;transform-style:preserve-3d;transform:rotateX(-20deg) rotateY(-28deg);animation:tt-turn 9s linear infinite}
#totop i{position:absolute;inset:0;display:grid;place-items:center;border-radius:7px;color:#c3143a;background:#fff;border:1px solid #f3c9d1}
#totop i:nth-child(even){background:#ffd9e0}#totop i svg{width:24px;height:24px}
#totop i:nth-child(1){transform:translateZ(21px)}#totop i:nth-child(2){transform:rotateY(90deg) translateZ(21px)}#totop i:nth-child(3){transform:rotateY(180deg) translateZ(21px)}#totop i:nth-child(4){transform:rotateY(270deg) translateZ(21px)}
#totop i:nth-child(5){transform:rotateX(90deg) translateZ(21px);background:#ff5470;border-color:#ff5470}#totop i:nth-child(6){transform:rotateX(-90deg) translateZ(21px);background:#8f0a25;border-color:#8f0a25}
#totop:hover span{animation-duration:2.6s}
#totop.go{animation:tt-fly .95s cubic-bezier(.5,-.25,.7,.4) forwards}#totop.go span{animation:tt-spin .95s ease-in forwards}
@keyframes tt-turn{to{transform:rotateX(-20deg) rotateY(332deg)}}
@keyframes tt-spin{to{transform:rotateX(-740deg) rotateY(332deg)}}
@keyframes tt-fly{0%{transform:none}18%{transform:translateY(12px) scale(1.12,.86)}100%{transform:translateY(calc(-100vh - 40px)) scale(.7)}}
@media(prefers-reduced-motion:reduce){#totop,#totop span,#totop.go,#totop.go span{animation:none!important;transition:none}}`;
document.head.append(s);
b.id='totop';b.type='button';b.setAttribute('aria-label','Back to top');
const up='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>';
b.innerHTML='<span>'+[up,up,up,up,'',''].map(x=>'<i>'+x+'</i>').join('')+'</span>';document.body.append(b);
let fly=false;const show=()=>{if(!fly)b.classList.toggle('on',scrollY>innerHeight*.7)};
addEventListener('scroll',show,{passive:true});show();
b.addEventListener('click',()=>{if(fly)return;scrollTo({top:0,behavior:calm?'auto':'smooth'});if(calm)return;fly=true;b.classList.add('go');setTimeout(()=>{b.classList.remove('go','on');fly=false;setTimeout(show,700)},950)});
}
