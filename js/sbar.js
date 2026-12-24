/* Hatched by Jihyun · 스크롤 막대 */
(()=>{const st=document.createElement('style');
st.textContent='html{scrollbar-width:none}::-webkit-scrollbar{display:none;width:0;height:0}#sbar{position:fixed;right:0;top:0;width:4px;border-radius:2px;background:#81171C;z-index:60;cursor:grab;transition:background .3s}#sbar:active{cursor:grabbing}#sbar::before{content:"";position:absolute;top:0;bottom:0;right:0;width:12px}';
document.head.appendChild(st);const sb=document.createElement('div');sb.id='sbar';sb.setAttribute('aria-hidden','true');document.body.appendChild(sb);
const lumOf=()=>{const m=(getComputedStyle(document.getElementById('pagebg')||document.body).backgroundColor||'').match(/\d+(\.\d+)?/g);return m?m[0]*.3+m[1]*.59+m[2]*.11:180};
function draw(){const vh=innerHeight,sh=document.documentElement.scrollHeight;if(sh<=vh+1){sb.style.display='none';return}sb.style.display='';
 const th=Math.max(30,vh*vh/sh),ty=(vh-th)*Math.min(1,Math.max(0,scrollY/(sh-vh)));sb.style.height=th+'px';sb.style.transform=`translateY(${ty}px)`;
 sb.style.background=lumOf()<120?'#B6B6B6':'#81171C';requestAnimationFrame(draw)}
requestAnimationFrame(draw);
let d=null;sb.addEventListener('pointerdown',e=>{d={y:e.clientY,s:scrollY};sb.setPointerCapture(e.pointerId);e.preventDefault()});
sb.addEventListener('pointermove',e=>{if(!d)return;const sh=document.documentElement.scrollHeight,vh=innerHeight,k=(sh-vh)/(vh-sb.offsetHeight);scrollTo(0,Math.max(0,Math.min(sh-vh,d.s+(e.clientY-d.y)*k)))});
sb.addEventListener('pointerup',()=>d=null);})();
