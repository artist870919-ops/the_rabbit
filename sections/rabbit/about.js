/* Hatched by Jihyun · ABOUT: 포물선과 호버 카드 */
(()=>{
{
const sec = document.getElementById('about'), IMG = 'img/about/';
const st = sec.querySelector('.ab-st'), imgs = [...sec.querySelectorAll('.ab-box img')], ph = sec.querySelector('.ab-ph');
/* 크기는 페이지 전체 배율을 따름 */
const F={"01":{"l":489.3,"t":620.0,"w":151.2,"h":202.3,"b":"peek_01_body.png","p":""},"02":{"l":485.1,"t":612.8,"w":176.2,"h":208.2,"b":"peek_02_body.png","p":""},"03":{"l":500.7,"t":606.3,"w":183.1,"h":216.2,"b":"peek_03_body.png","p":"peek_03_paw.png"},"04":{"l":526.2,"t":601.0,"w":174.1,"h":216.7,"b":"peek_04_body.png","p":"peek_04_paw.png"},"05":{"l":528.5,"t":592.5,"w":180.2,"h":225.0,"b":"peek_05_body.png","p":"peek_05_paw.png"},"06":{"l":542.7,"t":591.3,"w":164.2,"h":225.5,"b":"peek_06_body.png","p":"peek_06_paw.png"},"07":{"l":537.3,"t":588.2,"w":170.9,"h":228.5,"b":"peek_07_body.png","p":"peek_07_paw.png"},"08":{"l":540.9,"t":586.8,"w":169.0,"h":235.1,"b":"peek_08_body.png","p":"peek_08_paw.png"}};
for (const k in F) { for (const key of ['b', 'p']) if (F[k][key]) { F[k][key] = IMG + F[k][key]; new Image().src = F[k][key]; } }
const bB = sec.querySelector('.ab-rbB'), bP = sec.querySelector('.ab-rbP');
function fr(n){const f=F[n];for(const [el,src] of [[bB,f.b],[bP,f.p]]){el.style.left=f.l+'px';el.style.top=f.t+'px';el.style.width=f.w+'px';el.style.height=f.h+'px';el.style.visibility=src?'visible':'hidden';if(src)el.src=src}}
let seqT=[];function clr(){seqT.forEach(clearTimeout);seqT=[]}
function peek(){clr();fr('01');const T=[['02',504],['03',672],['04',840],['05',1008],['06',1176],['07',1344],['08',1512]];T.forEach(([n,t])=>seqT.push(setTimeout(()=>fr(n),t)));
 const idle=()=>{seqT.push(setTimeout(()=>{fr('07');seqT.push(setTimeout(()=>{fr('08');idle()},600))},3120))};seqT.push(setTimeout(idle,1512))}
fr('01');
// 호버한 궤도 위로 실선이 왼→오로 그려짐(1.1초 ease-out), 떼면 점선만
let raf=0,fl=null;
function draw(k){cancelAnimationFrame(raf);if(fl){fl.style.opacity=0}
 if(!k){fl=null;return}
 fl=sec.querySelector('#ab-f'+k);const L=fl.getTotalLength(),DUR=1100;fl.style.strokeDasharray=L+' '+L;fl.style.strokeDashoffset=L;fl.style.opacity=1;let t0=null;
 const step=now=>{if(t0===null)t0=now;const u=Math.min(1,(now-t0)/DUR),e=1-Math.pow(1-u,3);fl.style.strokeDashoffset=L*(1-e);if(u<1)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}
const CARD={
 g:['GROUNDING','중앙대학교에서 제품디자인을 배웠습니다. 사용하는 사람을 먼저 생각하는 법을 익혔습니다.',429.01,404.5,1],
 f:['FIRST HOP','메트로시티와 AIDP Corp.에서 VMD로 약 4년 6개월 동안 매장과 쇼윈도를 기획하고 연출했습니다.',716.08,258.3,1],
 l:['THE LEAP','2026년, 웹디자인을 배우며 다시 뛰어올랐습니다. 이해하고, 계획하고, 디자인합니다.',960,142,1],
 s:['STILLNESS','조용히 숨을 고른 시간.',1203.92,258.3,-1],
 n:['NESTING','가정을 꾸리고, 알을 품은 시간.',1490.99,404.5,-1]};
const card=document.createElement('div');card.className='ab-card';card.setAttribute('aria-live','polite');st.appendChild(card);
function cardShow(k){if(!k){card.classList.remove('on');return}const c=CARD[k],W=240*(window.LAP?LAP.card:1)+2;
 card.innerHTML=`<b>${c[0]}</b><p>${c[1]}</p>`;card.style.left=(c[4]>0?c[2]+16:c[2]-16-W)+'px';card.style.top=(c[3]+16)+'px';card.classList.add('on')}
let tm=null,n=0,pin=null,cur=null;
function show(k){if(k===cur)return;cur=k;cardShow(k); clearInterval(tm);imgs.forEach(i=>i.classList.remove('on'));
 sec.querySelectorAll('.e,.dt').forEach(x=>x.classList.remove('on'));
 draw(k);
 if(!k){st.classList.remove('act');clr();return}
 if(!st.classList.contains('act'))peek();
 st.classList.add('act');sec.querySelector('#ab-e'+k).classList.add('on');sec.querySelector('#ab-d'+k).classList.add('on');
 const set=imgs.filter(i=>i.dataset.p.includes(k));ph.style.display=set.length?'none':'flex';
 if(k==='s')set.reverse();
 if(set.length){n=0;set[0].classList.add('on');if(set.length>1)tm=setInterval(()=>{set[n].classList.remove('on');n=(n+1)%set.length;set[n].classList.add('on')},1600)}}
sec.querySelectorAll('.hit,.z').forEach(z=>{const k=z.dataset.k;
 z.addEventListener('mouseenter',()=>show(k));z.addEventListener('mouseleave',()=>show(pin));
 z.addEventListener('click',()=>{pin=pin===k?null:k;show(pin||k);pinUI()})});
function pinUI(){const c=pin==='s'?'n':pin;sec.querySelectorAll('.ab-col').forEach(e=>e.classList.toggle('gone',e.dataset.c===c))}
}

{
// 순서: 양 끝 작은 언덕(GROUNDING·NESTING) → 중간 언덕(FIRST HOP·STILLNESS) → 가운데 큰 언덕(THE LEAP, 양 끝에서 꼭대기로) → 낮고 넓은 곡선.
// 왼쪽 언덕은 왼→오, 오른쪽 언덕은 오→왼으로 그려짐(바깥에서 안쪽으로). 스크롤 양에 맞춰 그려지고, 위로 올리면 되감김.
// 점선의 흐름은 그대로 두고, 보이는 범위만 '마스크'로 넓혀 감. 작은 원은 자기 언덕이 다 그려지면 나타남.
const sec=document.getElementById('about'),svg=sec.querySelector('svg'),NS='http://www.w3.org/2000/svg';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const P={
 g:[['M 167 671 A 200.5 280 0 0 1 367.5 391','M 568 671 A 200.5 280 0 0 0 367.5 391'],[0,1]],
 n:[['M 1352 671 A 200.5 280 0 0 1 1552.5 391','M 1753 671 A 200.5 280 0 0 0 1552.5 391'],[0,1]],
 f:[['M 361 671 A 299.5 420 0 0 1 660.5 251','M 960 671 A 299.5 420 0 0 0 660.5 251'],[0,1]],
 s:[['M 960 671 A 299.5 420 0 0 1 1259.5 251','M 1559 671 A 299.5 420 0 0 0 1259.5 251'],[0,1]],
 l:[['M 568 677.5 A 392 535.5 0 0 1 960 142','M 1352 677.5 A 392 535.5 0 0 0 960 142'],[0,1]],
 v:[['M 0 197 C 73 150.36 278.39 0 789.75 0','M 1585 197 C 1511 151.48 1301.11 0 789.75 0'],[.08,1]]}; // v는 translate(170 466) 안쪽 좌표
const defs=svg.querySelector('defs'),items=[];
for(const k in P){const m=document.createElementNS(NS,'mask');m.id='ab-m'+k;m.setAttribute('maskUnits','userSpaceOnUse');
 m.setAttribute('x',-500);m.setAttribute('y',-600);m.setAttribute('width',3000);m.setAttribute('height',2000);
 const ps=P[k][0].map(d=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('stroke','#fff');p.setAttribute('stroke-width','10');m.appendChild(p);const L=p.getTotalLength();p.style.strokeDasharray=L+' '+L;p.style.strokeDashoffset=L;return [p,L]});
 defs.appendChild(m);
 const el=k==='v'?svg.querySelector('path.v'):svg.querySelector('#ab-e'+k);el.setAttribute('mask',`url(#ab-m${k})`);
 const dot=k==='v'?null:svg.querySelector('#ab-d'+k);
 items.push({ps,r:P[k][1],dot,el,k,t0:el.getAttribute('transform')||'',cy:dot?+dot.getAttribute('cy'):0});}
const DRAW=1000,W=4.87,Z=.65,WD=W*Math.sqrt(1-Z*Z),LOW=.6,BASE=671,PEAK=.0272,UP={g:[280,4],n:[280,4],f:[420,7],s:[420,7],l:[535.5,10],v:[197,6]};
const io=t=>t<.36?.5*Math.pow(t/.36,2.2):1-.5*Math.pow((1-t)/.64,3.4);
const pull=s=>1-(1-LOW)*Math.exp(-Z*W*s)*(Math.cos(WD*s)+Z*W/WD*Math.sin(WD*s));   // 높이 비율: .6 → 1.03 → 1
// 모든 언덕이 동시에 1.1초(넓은 곡선만 0.09초 늦게), 언덕마다 양 끝→꼭대기, 빠르게 솟고 끝에서 부드럽게 멈춤. 윗변이 90% 아래로 내려가면 되감아 두고 다음에 또 재생.
const LEN=1550,DUR=1200; let raf=0,t0=0,state=0;
function paint(p){const ms=p*LEN,q=p>=1?1:Math.min(1,ms/DRAW),s0=p>=1?1:pull(ms/1000);
 for(const it of items){const u=io(Math.min(1,Math.max(0,(q-it.r[0])/(it.r[1]-it.r[0])))),b=it.k==='v'?197:BASE,sy=s0>1?1+(s0-1)/PEAK*UP[it.k][1]/UP[it.k][0]:s0;
  if(p>=1){it.t0?it.el.setAttribute('transform',it.t0):it.el.removeAttribute('transform')}
  else it.el.setAttribute('transform',`${it.t0} translate(0 ${b*(1-sy)}) scale(1 ${sy})`);
  if(it.dot)it.dot.setAttribute('transform',`translate(0 ${(b-it.cy)*(1-sy)})`);
  it.ps.forEach(([el,L])=>el.style.strokeDashoffset=L*(1-u));
  if(it.dot){it.dot.style.transition='opacity .35s';it.dot.style.opacity=u>.97?1:0}}}
function play(now){const p=Math.min(1,(now-t0)/DUR);paint(p);if(p<1)raf=requestAnimationFrame(play)}
function chk(){const r=sec.getBoundingClientRect(),vh=innerHeight;
  if(state===0&&(r.top<vh*.35||r.bottom<=vh+2)){state=1;t0=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(play)}
  else if(state===1&&r.top>vh*.9){state=0;cancelAnimationFrame(raf);paint(0)}}
if(reduce)paint(1);else{paint(0);addEventListener('scroll',chk,{passive:true});addEventListener('resize',chk);chk();}}

})();
