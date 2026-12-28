/* Hatched by Jihyun · Behind the Rabbit: 구르는 토끼, 부화 과정, 기획서 보기 */
(()=>{
const page=document.getElementById('rb-page'),roll=document.getElementById('roll'),plan=document.getElementById('plan');
const sec=document.getElementById('rabbit'),secTop=()=>sec.getBoundingClientRect().top;const DUR=2200, SHOW=2/3; let ready=false,T0=null,K=1;const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let again=false;function play(){again=false;T0=performance.now()+300}function fit(){K=document.documentElement.clientWidth/1920;sec.style.height=3259*K+'px';page.style.transform=`scale(${K})`;page.style.setProperty('--zf',1/K)}addEventListener('resize',fit);fit();
const F=37,LH=41,CAP=.707*F,TOP=(LH-1.1929*F)/2+(.9517-.707)*F;
let box={w:180.8,h:135.4,y:242};
function measure(){const n=4;/* 토끼 높이는 늘 글 4줄 높이 */const h=(n-1)*LH+CAP;box={h,w:h*180.8/135.4,y:235+TOP,n};roll.style.width=box.w+'px';roll.style.height=box.h+'px'}
const FR=[{w:708,h:875,cx:392.1},{w:760,h:671,cx:409.9},{w:683,h:743,cx:358.7},{w:884,h:626,cx:550.1},{w:780,h:530,cx:366.1},{w:896,h:548,cx:505.2},{w:731,h:844,cx:377.5}];
const READY=Promise.all(FR.map((f,i)=>{f.src='img/rabbit/roll/r'+i+'.png';const m=new Image;m.src=f.src;return m.decode().catch(()=>{})}));
const LOOPS=6,X1=1504.6, ROLL_T=.88,rimg=document.getElementById('rimg');
function tick(){start();if(secTop()>innerHeight||secTop()<-innerHeight*2)return void requestAnimationFrame(tick);const t=RM?1:T0===null?0:Math.min(1,Math.max(0,(performance.now()-T0)/DUR));
 const XS=-box.w;let x,fi;
 if(t<ROLL_T){const u=1-Math.pow(1-t/ROLL_T,1.45);/* 끝으로 갈수록 천천히 */x=XS+(X1-24-XS)*u;fi=[2,3,4,5][Math.min(LOOPS*4-1,Math.floor(u*LOOPS*4))%4]}
 else{const u=(t-ROLL_T)/(1-ROLL_T);x=X1-24+24*u;fi=u<.5?6:0}
 if(t>=1)fi=0;
 const f=FR[fi],k=box.h/875,cxBox=x+box.w/2;
 if(!rimg.src.endsWith(f.src))rimg.src=f.src;
 rimg.style.width=f.w+'px';rimg.style.transform=`translate(${cxBox-f.cx*k}px,${box.y+box.h-f.h*k}px) scale(${k})`;
 const sw=document.getElementById('paraEN');
 /* 구르는 동안 글은 토끼보다 GAP만큼 뒤에서 나타나고, 멈출 때쯤 원래 간격으로 */
 const g=Math.min(1,Math.max(0,(t-.55)/.4)),GAP=64*(1-g*g*(3-2*g));
 sw.style.clipPath=t>=1?'none':`inset(-20px ${Math.max(0,1523-(x-GAP-48))}px -20px -20px)`;
 if(t>=SHOW)plan.classList.add('in'); 
 rimg.classList.toggle('sit',t>=1&&!RM);requestAnimationFrame(tick)}
/* 앉은 토끼를 누르면: 토끼와 문단이 살짝 사라진 뒤 왼쪽에서 다시 굴러옴. 버튼과 아래 글은 그대로 둠 */
function replay(){if(!rimg.classList.contains('sit')||rimg.classList.contains('out'))return;const els=[rimg,document.getElementById('paraEN')];els.forEach(e=>e.classList.add('out'));
 setTimeout(()=>{again=true;T0=performance.now()+80;requestAnimationFrame(()=>requestAnimationFrame(()=>els.forEach(e=>e.classList.remove('out'))))},260)}
rimg.onclick=replay;rimg.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();replay()}};
/* 세로 모눈: 화면에 들어온 뒤 스크롤한 만큼 토끼가 뛰어 내려감. 멈추면 같이 멈추고, 올리면 되돌아감 */
const clamp=v=>Math.min(1,Math.max(0,v)),LIFT=[0,.012,.03,.04,.03,.016,.006,0],HOPS=5;
function bar(h,W){const el=h.el,H=el.offsetHeight,k=W/56,ys=[];if(h.c===undefined)h.c=parseFloat(el.style.left)+parseFloat(el.style.width)/2;el.style.left=h.c-W/2+'px';el.style.width=W+'px';el.style.setProperty('--k',k);
 for(let y=W/2;y<H-104*k;y+=40)ys.push(y);/* 첫 점 = 위쪽 반원의 중심 */
 const rule=el.querySelector('.rule');rule.innerHTML=`<rect class="ln" x=".5" y=".5" width="${W-1}" height="${H-1}" rx="${(W-1)/2}"/>`+'<g>'+ys.map(y=>`<circle cx="${W/2}" cy="${y}" r="2.5"/>`).join('')+'</g>';
 return Object.assign(h,{ys,mk:[...rule.children].map(g=>[...g.children]),tail:26*k,a:-11*k,b:H-121*k,last:-1})}
const HOP=[...sec.querySelectorAll('.hopbar')].map(el=>bar({el,run:el.querySelector('.run'),fr:[...el.querySelectorAll('.run img')],p:0,k:0},52));
function hop(){for(const h of HOP){/* 칸 윗변이 화면 78%에 오면 출발, 16%에서 도착. 창이 좁고 길어 거기까지 못 내려가면 페이지 끝에서 도착하도록 당김 */
 const vh=innerHeight,max=Math.max(0,document.documentElement.scrollHeight-vh),top=h.el.getBoundingClientRect().top+scrollY,y1=Math.min(max,top-.16*vh),y0=Math.max(0,Math.min(top-.78*vh,y1-.4*vh)),goal=y1-y0<1?1:clamp((scrollY-y0)/(y1-y0));
 h.p+=(goal-h.p)*.14;if(Math.abs(goal-h.p)<.0008)h.p=goal;const p=h.p;if(p===h.last)continue;h.last=p;const y=h.a+p*(h.b-h.a);
 /* 점: 토끼 꼬리(그림 위에서 30px)가 지나가면 나타남 */
 for(const g of h.mk)g.forEach((m,i)=>m.classList.toggle('on',h.ys[i]<y+h.tail));
 /* 토끼: 8컷을 내려간 거리에 맞춰 넘김 */
 const k=Math.round(p*HOPS*8)%8;if(k!==h.k){h.fr[h.k].classList.remove('on');h.fr[k].classList.add('on');h.k=k}
 h.run.style.transform=`translateY(${y.toFixed(1)}px) scale(${1+LIFT[k]})`}
 requestAnimationFrame(hop)}
HOP.forEach(h=>h.el.onclick=()=>scrollBy({top:innerHeight,behavior:'smooth'}));hop();
/* 글 등장: 묶음마다 화면 85% 선을 넘으면 올라오고, 화면 아래로 빠지면 되감김 */
const mask=(html,d)=>`<span class="mk" style="--d:${d.toFixed(2)}s"><span>${html}</span></span>`;
function words(el,d,step){(function go(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const t=document.createElement('template');t.innerHTML=c.data.replace(/\S+/g,w=>{const m=mask(w,d);d+=step;return m});c.replaceWith(t.content)}else if(c.nodeType===1)go(c)})})(el);return d}
function lines(el,d,step){const n=el.firstChild,txt=n.data,rg=document.createRange(),out=[];let last=null;
 for(const m of txt.matchAll(/\S+/g)){rg.setStart(n,m.index);rg.setEnd(n,m.index+m[0].length);const y=Math.round(rg.getBoundingClientRect().top);if(last===null||Math.abs(y-last)>4){out.push([]);last=y}out[out.length-1].push(m[0])}
 el.innerHTML=out.map((l,i)=>mask(l.join(' '),d+i*step)).join(' ')}
/* 첫 문단을 보이는 줄대로 나눔(밑줄·동그라미 같은 태그는 그대로 옮김) */
function rows(p){const pr=p.getBoundingClientRect(),Z=pr.height/p.offsetHeight,/* 지금 실제로 보이는 배율 */out=[],ln=y=>Math.max(0,Math.floor((y-pr.top)/Z/parseFloat(getComputedStyle(p).lineHeight))),put=(i,n)=>(out[i]=out[i]||document.createDocumentFragment()).append(n);let cur=0;const rg=document.createRange();
 for(const n of [...p.childNodes]){if(n.nodeType===3){for(const m of n.data.matchAll(/\S+|\s+/g)){if(m[0].trim()){rg.setStart(n,m.index);rg.setEnd(n,m.index+m[0].length);const r=rg.getBoundingClientRect();cur=ln((r.top+r.bottom)/2)}put(cur,m[0])}}
  else if(n.nodeName!=='BR'){const r=n.getBoundingClientRect();cur=ln((r.top+r.bottom)/2);put(cur,n.cloneNode(true))}}
 p.replaceChildren(...out.filter(Boolean).map((f,i)=>{const a=document.createElement('span'),b=document.createElement('span');a.className='row';a.style.setProperty('--i',i);f.normalize();b.append(f);a.append(b);return a}))}
/* 언어 바꾸기: 누르면 고정, 영어일 때 문단에 마우스를 올리면 잠깐 한글(표시도 같이 바뀜).
   글자는 그 언어의 마지막 글자 옆에 붙어 있으므로, 바뀔 때 잠깐 사라졌다가 새 자리에서 나타남 */
{const sw=sec.querySelector('.swap'),lg=sec.querySelector('.lang'),bt=[...lg.querySelectorAll('button')];let pin=false,over=false,hold=false,now=false,tm=0;
const f=()=>{const ko=pin||(over&&!hold);if(ko===now)return;now=ko;sw.classList.toggle('ko',ko);bt.forEach(b=>{const on=(b.dataset.l==='ko')===ko;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 lg.classList.add('mv');clearTimeout(tm);tm=setTimeout(()=>{lg.classList.toggle('ko',now);tm=setTimeout(()=>lg.classList.remove('mv'),260)},130)};
bt.forEach(b=>b.onclick=()=>{pin=b.dataset.l==='ko';hold=!pin;f()});/* 영어를 누른 뒤엔 마우스가 문단을 벗어날 때까지 그대로 영어 */
sw.addEventListener('mouseenter',()=>{over=true;f()});
for(const e of [sw,lg])e.addEventListener('mouseleave',v=>{const r=v.relatedTarget;if(r&&(sw.contains(r)||lg.contains(r)))return;over=hold=false;f()})}
let GR=[];
/* Born in 1987. Hatched in 2026.: 글자가 하나씩 올라오고, 둘째 줄 연도는 1987에서 2026까지 세어 올라감 */
let yr=null,ct=0;
function chars(el){let line=0,n=0;el.setAttribute('role','text');el.setAttribute('aria-label',el.innerText.replace(/\s+/g,' ').trim());
 (function go(p){[...p.childNodes].forEach(q=>{if(q.nodeName==='BR'){line=1;n=6;return}if(q.nodeType===1)return go(q);if(q.nodeType!==3)return;const f=document.createDocumentFragment();
  for(const w of q.data.match(/\S+|\s+/g)||[]){if(!w.trim()){f.append(' ');continue}const m=document.createElement('span'),b=document.createElement('span');m.className='mk ch';const y=line&&p.classList.contains('y26');
   (y?[w]:[...w]).forEach(c=>{const i=document.createElement('i');i.textContent=c;i.style.setProperty('--d',(n++*.032).toFixed(3)+'s');b.append(i);if(y)yr=i});m.append(b);f.append(m)}
  q.replaceWith(f)})})(el)}
function count(on){cancelAnimationFrame(ct);if(!yr||RM)return;if(!on){yr.textContent='2026.';return}const s=performance.now()+650;yr.textContent='1987.';
 const f=now=>{const t=Math.min(1,Math.max(0,(now-s)/1500)),e=t<.5?2*t*t:1-Math.pow(2-2*t,2)/2;yr.textContent=Math.round(1987+39*e)+'.';if(t<1)ct=requestAnimationFrame(f)};ct=requestAnimationFrame(f)}
function split(){const q=s=>[...sec.querySelectorAll(s)],B=q('.big'),T=q('.ti'),X=q('.tx');
 words(q('.t17')[0],0,.06);chars(B[0]);
 T.forEach((t,i)=>{words(t,0,.08);lines(X[i],.24,.09)});
 GR=[[q('.t17')[0]],[B[0]],[T[0],X[0]],[T[1],X[1]]].map((e,i)=>({top:e[0],first:i<2,big1:i===1,m:e.flatMap(x=>[...x.querySelectorAll('.mk')]),on:false}));GR[0].m.push(q('.lang')[0])}
function reveal(){const t=RM?1:T0===null?0:(performance.now()-T0)/DUR;
 for(const g of GR){const y=g.top.getBoundingClientRect().top/innerHeight;let on=g.on;
  if(RM)on=true;else if(g.first)on=g.big1?(y<1&&(t>=SHOW||again||secTop()<-40)):(t>=0||again)&&T0!==null;/* 첫 화면 큰 글씨는 버튼과 동시에 */
  else if(y<.85)on=true;else if(y>1)on=false;
  if(on!==g.on){g.on=on;g.m.forEach(m=>m.classList.toggle('in',on));if(g.big1)count(on)}}
 requestAnimationFrame(reveal)}
/* 섹션 윗변이 화면 50%를 넘으면 굴러오고, 화면 아래로 다시 빠지면 처음으로 되돌려 둠(다음에 또 재생) */
function start(){if(!ready)return;const y=secTop();if(T0===null){if(y<innerHeight*.5)play()}else if(y>innerHeight){T0=null;again=false;plan.classList.remove('in')}}
(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{sec.querySelectorAll('.swap p').forEach(rows);measure();split();reveal();tick();READY.then(()=>{ready=true})});
/* 맨 위로: 마지막 토끼 칸이 화면 위로 다 사라진 뒤, 또는 페이지 맨 끝(세로로 긴 화면에선 끝까지 가도 칸이 조금 남음) */
{const top=document.getElementById('rb-top'),bars=[...sec.querySelectorAll('.hopbar')];
const f=()=>top.classList.toggle('on',bars.every(b=>b.getBoundingClientRect().bottom<=0)||scrollY>=document.documentElement.scrollHeight-innerHeight-2);
addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f();top.onclick=()=>{top.blur();window.goTop()}}
/* 기획서 보기: 그림은 처음 누를 때 불러옴. ✕·Esc·바깥 배경으로 닫힘 */
{const f=document.getElementById('full'),x=document.getElementById('closeFull');
plan.onclick=e=>{e.preventDefault();f.querySelectorAll('img').forEach(i=>{if(!i.src)i.src=i.dataset.src});f.classList.add('open');document.documentElement.style.overflow='hidden';f.scrollTop=0;x.focus({preventScroll:true})};
const cl=()=>{if(!f.classList.contains('open')||f.classList.contains('closing'))return;const end=()=>{f.classList.remove('open','closing');document.documentElement.style.overflow='';plan.focus({preventScroll:true})};if(RM)return end();f.classList.add('closing');setTimeout(end,600)};
x.onclick=cl;addEventListener('keydown',e=>{if(e.key==='Escape')cl()});
let on=false;f.addEventListener('pointerdown',e=>on=e.target===f&&e.clientX<f.clientWidth);f.addEventListener('click',e=>{if(on&&e.target===f)cl()})}
})();
