/* =========================================================
   섹션 4. ABOUT 궤도 호버 + 빼꼼 토끼 (시안 v6/v7 스크립트 그대로, 중복 코드만 정리)
   궤도 기호: l = I. THE LEAP, f = III. FIRST HOP, s = II. STILLNESS, g = V. GROUNDING, n = IV. NESTING
   GROUNDING은 사진 2장(졸업전시·졸업식)이 1.6초마다 교차. 나머지는 아직 '사진 자리'.
   ========================================================= */
{
const sec = document.getElementById('about'), IMG = 'img/about/';
const st = sec.querySelector('.ab-st'), imgs = [...sec.querySelectorAll('.ab-box img')], ph = sec.querySelector('.ab-ph');
const fit = () => { const s = Math.min(innerWidth / 1920, innerHeight / 900); st.style.transform = `scale(${s})`; };
fit(); addEventListener('resize', fit);
// 빼꼼 토끼 8장: 몸(상자 뒤) b + 앞발(상자 위) p, 피그마 1920 좌표
const F={"01":{"l":489.3,"t":620.0,"w":151.2,"h":202.3,"b":"peek_01_body.png","p":""},"02":{"l":485.1,"t":612.8,"w":176.2,"h":208.2,"b":"peek_02_body.png","p":""},"03":{"l":500.7,"t":606.3,"w":183.1,"h":216.2,"b":"peek_03_body.png","p":"peek_03_paw.png"},"04":{"l":526.2,"t":601.0,"w":174.1,"h":216.7,"b":"peek_04_body.png","p":"peek_04_paw.png"},"05":{"l":528.5,"t":592.5,"w":180.2,"h":225.0,"b":"peek_05_body.png","p":"peek_05_paw.png"},"06":{"l":542.7,"t":591.3,"w":164.2,"h":225.5,"b":"peek_06_body.png","p":"peek_06_paw.png"},"07":{"l":537.3,"t":588.2,"w":170.9,"h":228.5,"b":"peek_07_body.png","p":"peek_07_paw.png"},"08":{"l":540.9,"t":586.8,"w":169.0,"h":235.1,"b":"peek_08_body.png","p":"peek_08_paw.png"}};
for (const k in F) { for (const key of ['b', 'p']) if (F[k][key]) { F[k][key] = IMG + F[k][key]; new Image().src = F[k][key]; } }
const bB = sec.querySelector('.ab-rbB'), bP = sec.querySelector('.ab-rbP');
function fr(n){const f=F[n];for(const [el,src] of [[bB,f.b],[bP,f.p]]){el.style.left=f.l+'px';el.style.top=f.t+'px';el.style.width=f.w+'px';el.style.height=f.h+'px';el.style.visibility=src?'visible':'hidden';if(src)el.src=src}}
let seqT=[];function clr(){seqT.forEach(clearTimeout);seqT=[]}
// 빼꼼: 01에서 0.168초 간격으로 08까지 올라옴(지현 요청 1.2배 느리게) → 쉬는 동안 3.12초마다 07→08
function peek(){clr();fr('01');const T=[['02',504],['03',672],['04',840],['05',1008],['06',1176],['07',1344],['08',1512]];T.forEach(([n,t])=>seqT.push(setTimeout(()=>fr(n),t)));
 const idle=()=>{seqT.push(setTimeout(()=>{fr('07');seqT.push(setTimeout(()=>{fr('08');idle()},600))},3120))};seqT.push(setTimeout(idle,1512))}
fr('01');
// 호버한 궤도 위로 실선이 왼→오로 그려짐(1.1초 ease-out), 떼면 점선만
let raf=0,fl=null;
function draw(k){cancelAnimationFrame(raf);if(fl){fl.style.opacity=0}
 if(!k){fl=null;return}
 fl=sec.querySelector('#ab-f'+k);const L=fl.getTotalLength(),DUR=1100;fl.style.strokeDasharray=L+' '+L;fl.style.strokeDashoffset=L;fl.style.opacity=1;let t0=null;
 const step=now=>{if(t0===null)t0=now;const u=Math.min(1,(now-t0)/DUR),e=1-Math.pow(1-u,3);fl.style.strokeDashoffset=L*(1-e);if(u<1)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}
let tm=null,n=0,pin=null,cur=null;
function show(k){if(k===cur)return;cur=k;clearInterval(tm);imgs.forEach(i=>i.classList.remove('on'));
 sec.querySelectorAll('.e,.dt').forEach(x=>x.classList.remove('on'));
 draw(k);
 if(!k){st.classList.remove('act');clr();return}
 if(!st.classList.contains('act'))peek();
 st.classList.add('act');sec.querySelector('#ab-e'+k).classList.add('on');sec.querySelector('#ab-d'+k).classList.add('on');
 /* 12-17 지현 사진 배정: 시기마다 사진 묶음, 2장이면 1.6초마다 교차(NESTING·STILLNESS는 같은 묶음) */
 const set=imgs.filter(i=>i.dataset.p.includes(k));ph.style.display=set.length?'none':'flex';
 if(set.length){n=0;set[0].classList.add('on');if(set.length>1)tm=setInterval(()=>{set[n].classList.remove('on');n=(n+1)%set.length;set[n].classList.add('on')},1600)}}
sec.querySelectorAll('.hit,.z').forEach(z=>{const k=z.dataset.k;
 z.addEventListener('mouseenter',()=>show(k));z.addEventListener('mouseleave',()=>show(pin));
 z.addEventListener('click',()=>{pin=pin===k?null:k;show(pin||k)})});
}

{ // 2026-12-17 지현: 스크롤해서 내려올 때 가장 작은 언덕부터 양옆에서 나타나게(레퍼런스 madeinevolve 원이 펜으로 그려지듯)
// 순서: 양 끝 작은 언덕(GROUNDING·NESTING) → 중간 언덕(FIRST HOP·STILLNESS) → 가운데 큰 언덕(THE LEAP, 양 끝에서 꼭대기로) → 낮고 넓은 곡선.
// 왼쪽 언덕은 왼→오, 오른쪽 언덕은 오→왼으로 그려짐(바깥에서 안쪽으로). 스크롤 양에 맞춰 그려지고, 위로 올리면 되감김.
// 점선의 흐름은 그대로 두고, 보이는 범위만 '마스크'로 넓혀 감. 작은 원은 자기 언덕이 다 그려지면 나타남.
const sec=document.getElementById('about'),svg=sec.querySelector('svg'),NS='http://www.w3.org/2000/svg';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const P={ // 12-17 지현 "한꺼번에, 각 언덕의 양옆에서 텐션 있게": 모든 언덕이 동시에, 언덕마다 양 끝에서 꼭대기로 빠르게 솟았다 부드럽게 멈춤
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
 items.push({ps,r:P[k][1],dot});}
const io=t=>1-Math.pow(1-t,4);   // 텐션: 빠르게 솟고 끝에서 부드럽게 멈춤
// 12-17 지현: 섹션이 화면에 거의 다 들어오면(윗변이 화면 35% 위) 시간으로 재생. → 지현 "한꺼번에, 양옆에서 텐션 있게, 시간 너무 걸림":
// 모든 언덕이 동시에 1.1초(넓은 곡선만 0.09초 늦게), 언덕마다 양 끝→꼭대기, 빠르게 솟고 끝에서 부드럽게 멈춤. 윗변이 90% 아래로 내려가면 되감아 두고 다음에 또 재생.
const DUR=1100;let raf=0,t0=0,state=0;
function paint(p){for(const it of items){const u=io(Math.min(1,Math.max(0,(p-it.r[0])/(it.r[1]-it.r[0]))));
  it.ps.forEach(([el,L])=>el.style.strokeDashoffset=L*(1-u));
  if(it.dot){it.dot.style.transition='opacity .35s';it.dot.style.opacity=u>.97?1:0}}}
function play(now){const p=Math.min(1,(now-t0)/DUR);paint(p);if(p<1)raf=requestAnimationFrame(play)}
function chk(){const r=sec.getBoundingClientRect(),vh=innerHeight;
  if(state===0&&r.top<vh*.35){state=1;t0=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(play)}
  else if(state===1&&r.top>vh*.9){state=0;cancelAnimationFrame(raf);paint(0)}}
if(reduce)paint(1);else{paint(0);addEventListener('scroll',chk,{passive:true});addEventListener('resize',chk);chk();}}

/* 2026-12-17 지현: ABOUT 도착하면 잠깐 멈춤(1.2초 스크롤 붙잡기, 언덕이 다 그려질 시간) + 섹션 150vh 고정.
   아래 버건디 띠는 움직이지 않고 그 아래 버건디 구간(#ab-after)으로 이어짐(띠 '연장') */
{
const sec = document.getElementById('about'), wrap = sec.querySelector('.ab-wrap');
const HOLD = 1200;
let until = 0, armed = true, prevY = scrollY;
const topY = () => sec.getBoundingClientRect().top + scrollY;
(window.SCROLL_CAPS = window.SCROLL_CAPS || []).push(() => performance.now() < until ? topY() : null);
function upd() {
  const T = topY(), y = scrollY, vh = innerHeight;
  if (armed && prevY < T - 2 && y >= T - 2) { armed = false; until = performance.now() + HOLD; if (y > T + 1) scrollTo(0, T); }
  if (y < T - vh * .5) armed = true;
  if (performance.now() < until && y > T + 1) scrollTo(0, T);      // 터치·키보드로 넘어갈 때도 멈춤
  prevY = scrollY;
}
addEventListener('scroll', upd, { passive: true }); upd();
}

/* 2026-12-17 지현: ABOUT 아래 빈 버건디 공간 없앰(다른 섹션과 같은 길이).
   ABOUT이 올라가는 동안 위 회색 부분이 띠 색(버건디)으로 서서히 바뀌고(띠 아래는 처음부터 버건디라 이어짐),
   header_01이 들어오면 띠·화면이 같이 회색으로 바뀜 → 경계선 없음 */
(()=>{const sec=document.getElementById('about'),h=document.getElementById('header01');if(!sec||!h)return;
const sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},G=[182,182,182],B=[129,23,28];
const mx=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),css=c=>`rgb(${c.map(Math.round).join(',')})`;
function f(){const vh=innerHeight,bot=sec.getBoundingClientRect().bottom,top=h.getBoundingClientRect().top;
const t1=sm((0.95*vh-bot)/(0.4*vh)),t2=sm((0.5*vh-top)/(0.5*vh));
const rt=sec.getBoundingClientRect().top;sec.style.setProperty('--ab-top',rt>1?'transparent':css(mx(mx(G,B,t1),G,t2)));/* 들어올 땐 윗부분 투명 → 첫 화면 버건디에서 화면 전체가 같이 회색으로(경계 없음) */sec.style.setProperty('--ab-band',css(mx(B,G,t2)));
/* 메뉴바 띠(--page-bg)는 ABOUT 윗부분과 같은 색으로 */
const r=sec.getBoundingClientRect();if(r.top<=1&&r.bottom>40&&!(window.BG&&BG.owner())){const c=mx(mx(G,B,t1),G,t2),b=Math.max(0,Math.min(1,(182-c[0])/53)),R=document.documentElement.style;
R.setProperty('--page-bg',css(c));R.setProperty('--nav-color',css(mx(B,G,b)));}}
addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f();})();
