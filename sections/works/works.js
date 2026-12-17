/* =========================================================
   섹션 3. Selected Works(피그마 39:37) 목차·목업 호버·토끼들
   시안: https://claude.ai/artifact/TCpWc11XpuVeDwg1syGzEE (v46) 스크립트 그대로
   - 목차(왼쪽 위) 호버: 그 줄만 진하게, 나머지 28%(떼면 거리 순 90ms 시차로 복귀),
     다른 사진 검정 45% 덮음, 뒷모습 토끼가 좌우 반전해 목차 쪽을 올려다봄. 클릭하면 그 사진으로 스크롤
   - 목업 사진 호버: 같은 효과 + 16:9 작은 창(640×360)이 마우스를 따라다니며 작업 미리보기,
     창 오른쪽 위에 매달린 토끼(80%). 듀이트리 창 배경 #5A1013
   - 줄 사이 토끼: 오른쪽에서 달려와 올려다봄 → 사라짐 → 1.5초 뒤 왼쪽 토끼가 달려와 엎드려 잠
     → 깜빡 한 바퀴 → 0.8초 페이드 → 3초 쉬고 반복
   - 듀이트리 캡션 옆 세수 토끼 10장 반복
   ========================================================= */
const RB='img/works/rabbit/', PV='img/works/preview/';

{
const I={"flop_01o":"","flop_01":"","back_01":RB+"back_01.png","back_02":RB+"back_02.png","back_03":RB+"back_03.png","back_04":RB+"back_04.png","back_05":RB+"back_05.png","back_06":RB+"back_06.png","back_07":RB+"back_07.png","back_08":RB+"back_08.png","run_01":RB+"run_01.png","run_02":RB+"run_02.png","run_03":RB+"run_03.png","run_04":RB+"run_04.png","run_05":RB+"run_05.png","run_06":RB+"run_06.png","run_07":RB+"run_07.png","run_08":RB+"run_08.png","run_09":RB+"run_09.png","run_10":RB+"run_10.png","look_01":RB+"look_01.png","look_02":RB+"look_02.png","look_03":RB+"look_03.png","look_04":RB+"look_04.png","look_05":RB+"look_05.png","look_06":RB+"look_06.png","look_07":RB+"look_07.png","look_08":RB+"look_08.png","look_09":RB+"look_09.png","look_10":RB+"look_10.png"},M={"flop":[0,0,0,0],"run": [167.0, 173.9, 95.6, 176.5], "look": [134.6, 173.4, 63.8, 178.3]},BB=[278.5, 472.0, 471.1, 130.4];
const sec=document.getElementById('works'),st=document.getElementById('sw-st'),wrap=document.getElementById('sw-wrap');
const secTop=()=>sec.getBoundingClientRect().top+scrollY;   // 한 페이지 안에서 이 섹션의 위치
let S=1;const fit=()=>{S=document.documentElement.clientWidth/1920;st.style.transform=`scale(${S})`;wrap.style.height=3152*S+'px'};fit();addEventListener('resize',fit);
Object.values(I).forEach(src=>{const im=new Image();im.src=src});
// back rabbit
const bk=document.getElementById('sw-bk');{bk.style.width='108px';bk.style.height='183px';bk.style.left='529px';bk.style.top='934px'}
let bq=[];const bset=n=>bk.src=I['back_'+n];bset('01');
function bplay(seq){bq.forEach(clearTimeout);bq=[];let t=0;seq.forEach(([n,d])=>{bq.push(setTimeout(()=>bset(n),t));t+=d})}
let hov=false;
setInterval(()=>{if(!hov)bplay([['02',120],['03',120],['04',1100],['03',120],['02',120],['01',0]])},6500);
// hopping rabbit v3 — 느긋한 토끼(예비동작→빠른 도약→포물선 체공→착지 흡수→쉬기)
const rb=document.getElementById('sw-rb'),sh=document.getElementById('sw-sh');const G=2036,K=0.72;Object.assign(I,{"flop_01":RB+"flop_01.png","flop_02":RB+"flop_02.png","flop_03":RB+"flop_03.png","flop_04":RB+"flop_04.png"});M.flop=[208.33, 114.58, 104.165, 110.41];
var FL=false;function put(n,X,lift){const m=M[n.startsWith('run')?'run':n.startsWith('flop')?'flop':'look'];rb.style.transform=FL?'scaleX(-1)':'';if(rb.dataset.n!==n){rb.src=I[n];rb.dataset.n=n}
 rb.style.width=m[0]*K+'px';rb.style.height=m[1]*K+'px';rb.style.left=(X-(FL?m[0]-m[2]:m[2])*K)+'px';rb.style.top=(G-m[3]*K-lift)+'px';
 const k=Math.max(.3,1-lift/110);sh.style.width=64*k+'px';sh.style.left=(X-32*k)+'px';sh.style.top=(G-5)+'px';sh.style.opacity=k}
// 지현 피그마 착지 자리(발 중심 x)
const P=[181,504,804,1075,1430,1775];
const easeIn=u=>u*u;
var SP=0.6;function build(mode){const T=[];let x=-160,first=true,dir=1;
 let gl=0;const pose=(n,ms,dx=0,l=0)=>T.push({k:'p',n,ms:ms*SP,x:x+dx*dir,l:l+gl,f:dir<0});
 const hop=(to,h,land=gl)=>{const gl0=gl;gl=land;
  // 예비동작: 웅크려 무게 싣기(느긋), 뒷발로 '탁' 빠르게 박참
  if(first){pose('run_01',260);pose('run_02',220);pose('run_03',80,8,4)}else{pose('run_10',90,8,4)}
  const d=Math.abs(to-x),air=Math.round(330+d*0.28); // 체공: 거리 비례, 꼭대기에서 머무는 포물선
  T.push({k:'a',from:x+8*dir,to,ms:air*SP,h,f:dir<0,l0:gl0,l1:gl});x=to;first=false;
  // 착지: 앞발 먼저 닿고(빠르게) 뒷발이 앞으로 들어오며 흡수(천천히), 앉아서 쉬기
  pose('run_08',70);pose('run_09',140);};
 const rest=ms=>pose('run_09',ms);
 const look=()=>{pose('run_01',260);pose('look_01',320);['look_07','look_08','look_09'].forEach(n=>pose(n,130));pose('look_10',1500);
  ['look_09','look_08','look_07'].forEach(n=>pose(n,110));pose('look_01',380);first=true};
 const R=[520,380,640,420,560];
 P.forEach((p,i)=>{hop(p,i==0?52:(i==3?40:62));
   if(i==1&&mode!=3)look();else if(i<P.length-1)rest(R[i%R.length]);});
 if(mode==4){ // 지현 2026-12-16: 오른쪽에서 뛰어와 빨간 상자(x1324~1430) 자리에서 올려다봄 → 페이드아웃 → 왼쪽에서 다시 뛰어나와 분홍 상자(x777~883, 바닥 2036) 자리에서 엎드려 잠
   T.length=0;dir=-1;x=2160;first=true;
   hop(1775,62);rest(420);hop(1377,58);look();T.push({k:'ghost',ms:0,f:true});T.push({k:'w',ms:LDELAY});
   dir=1;x=-160;first=true;hop(181,52);rest(420);hop(504,62);rest(460);hop(830,50);
   rest(300);pose('run_01',500);pose('run_02',160);T.push({k:'end',n:'flop_01',f:false,l:0})}
 else if(mode==1){rest(300);pose('run_01',500);pose('run_02',160);T.push({k:'end',n:'flop_01'})}
 else{rest(300);hop(2160,62)}
 return T}
let raf=null,T=[],idx=0,t0=0,cur=null,MODE=4;
function frame(now){if(!cur){if(idx>=T.length){rb.style.visibility='hidden';sh.style.visibility='hidden';return}cur=T[idx++];t0=now;FL=!!cur.f;rb.style.visibility=sh.style.visibility=cur.k==='w'?'hidden':'visible';if(cur.k!=='fade'){rb.style.opacity=1;sh.style.opacity=sh.style.opacity}
  if(cur.k==='end'){const X=lastX+(FL?-18:18);EL=cur.l||0;
   // 엎드릴 때 그림자: 앉은 그림자 → 몸이 내려앉는 0.5초 동안 옆으로 부드럽게 퍼지며(블러 5→3px) 자리 잡음
   sh.style.transition='none';sh.style.filter='blur(5px)';
   put('flop_01',X,EL);sh.style.width='64px';sh.style.left=(X-32)+'px';sh.style.top=(G-5-EL)+'px';sh.style.opacity=.5;
   requestAnimationFrame(()=>requestAnimationFrame(()=>{sh.style.transition='width .5s ease-out,left .5s ease-out,top .5s ease-out,opacity .5s ease-out,filter .5s ease-out';
     sh.style.width='130px';sh.style.left=(X-62)+'px';sh.style.top=(G-9-EL)+'px';sh.style.opacity=.75;sh.style.filter='blur(3px)'}));
   blinkLoop(X);return}}
 const u=Math.min(1,(now-t0)/(cur.ms||1));
 if(cur.k==='ghost'){ // 지현: 올려다본 토끼가 사라지는 동시에 왼쪽 토끼 출발 → 사라지는 토끼는 복사본이 0.6초 페이드아웃
  for(const el of [rb,sh]){const g=el.cloneNode(true);g.removeAttribute('id');g.style.transition='opacity .6s linear';el.parentNode.appendChild(g);
   requestAnimationFrame(()=>requestAnimationFrame(()=>g.style.opacity=0));setTimeout(()=>g.remove(),700)}
  rb.style.visibility=sh.style.visibility='hidden'}
 else if(cur.k==='fade'){rb.style.opacity=1-u;sh.style.opacity=.3*(1-u)}
 else if(cur.k==='p'){put(cur.n,cur.x,cur.l);lastX=cur.x}
 else if(cur.k==='a'){const X=cur.from+(cur.to-cur.from)*u,l=4*cur.h*u*(1-u)+(cur.l0||0)+((cur.l1||0)-(cur.l0||0))*u;
  const n=u<.2?'run_04':u<.55?'run_05':u<.82?'run_06':'run_07';put(n,X,l);lastX=X}
 if(u>=1)cur=null;raf=requestAnimationFrame(frame)}
let lastX=-160;
// 엎드린 뒤 눈: 눈 뜨고 3번 깜빡(약 2.55초) → 같은 시간만큼 눈 감고 있기 → 반복
var bt=null;
var EL=0;// 지현 2026-12-16: 엎드린 토끼는 깜빡임 한 바퀴(약 6.5초) 뒤 0.8초 페이드아웃 → 1.6초 쉬고 → 오른쪽에서 다시 달려옴(올려다보기 ↔ 잠자기 계속 번갈아 반복)
var SLEEP_CYCLES=1,SLEEPN=0,FADE=800,GAP=3000,LDELAY=1500; /* 지현 2026-12-16: 양끝 나타나는 시간 더 늦게 → 오른쪽 재등장 3초 쉼, 왼쪽 토끼는 올려다본 토끼가 사라지고 1.5초 뒤 */function sleepOut(){rb.style.transition=sh.style.transition='opacity '+FADE+'ms linear';rb.style.opacity=0;sh.style.opacity=0;bt=setTimeout(()=>run(4),FADE+GAP)}
function blinkLoop(X){clearTimeout(bt);SLEEPN=0;const fix=()=>{sh.style.top=(G-9-EL)+'px';sh.style.opacity=.75;sh.style.width='130px';sh.style.left=(X-62)+'px'};const F=n=>()=>{put(n,X,EL);fix()};
 // 지현 시트 순서 01→02→03→04: 01 눈 감고 귀 섬 → 02 귀 내려옴 → 03 눈 뜸 → 04 귀 섬, 04에서 3번 깜빡(01) 후 다시 01
 const cycle=()=>{const steps=[[F('flop_01'),1500],[F('flop_02'),1050],[F('flop_03'),700],[F('flop_04'),700]];for(let i=0;i<3;i++)steps.push([F('flop_01'),150],[F('flop_04'),700]);
   let j=0;const nx=()=>{if(j>=steps.length){if(++SLEEPN>=SLEEP_CYCLES)return sleepOut();return cycle()}const[f,ms]=steps[j++];f();bt=setTimeout(nx,ms)};nx()};
 bt=setTimeout(cycle,0)}
function run(m){clearTimeout(bt);rb.style.transition='';rb.style.opacity=1;sh.style.transition='none';sh.style.filter='';if(m)MODE=m;cancelAnimationFrame(raf);T=build(MODE);idx=0;cur=null;rb.style.visibility='visible';sh.style.visibility='visible';raf=requestAnimationFrame(frame)}
rb.style.visibility='hidden';sh.style.visibility='hidden';let started=false;
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&!started){started=true;run()}})},{rootMargin:'-30% 0px -30% 0px'});
const probe=document.createElement('div');probe.style.cssText='position:absolute;left:0;top:1880px;width:10px;height:180px';st.appendChild(probe);io.observe(probe);

const tm=null,i=0;

// 목차 + 목업 사진 호버(v34): 같은 on/off 공유 — 목차 줄 진하게, 다른 사진 어둡게, 뒷모습 토끼 올려다봄 + 사진 위에 16:9 작은 화면 창(마우스 따라감)
{const W=[[649,344,1259,720],[12,1268,940,584],[968,1268,940,584],[12,2056,1175,720],[1195,2056,713,720]];
 const box=(el,r)=>Object.assign(el.style,{left:r[0]+'px',top:r[1]+'px',width:r[2]+'px',height:r[3]+'px'});
 const pvs=document.getElementById('sw-pvs');
 const V=W.map(r=>{const d=document.createElement('div');d.className='veil';box(d,r);pvs.appendChild(d);return d});
 const Hs=W.map(r=>{const d=document.createElement('div');d.className='hit';box(d,r);pvs.appendChild(d);return d});
 // 12-17 지현 '상세페이지도 시안 안에': 사진 누르면 그 작업 상세페이지로
 const DT=['medongaule','zara','innisfree','hm','dewytree'];Hs.forEach((d,i)=>d.addEventListener('click',()=>{location.href='detail/'+DT[i]+'.html'}));
 // 창 안 내용: 0 메덩골(지현 녹화 영상) 1 ZARA(페이지 스크롤 반복) 2 이니스프리(영상) 3 H&M(영상) 4 듀이트리(배너 3종 스크롤 반복)
 const IT=['<video src="'+PV+'pv_medongaule.mp4" muted loop playsinline preload="auto"></video>',
  '<div class="sc"><img src="'+PV+'pv_zara.jpg" alt=""></div>',
  '<video src="'+PV+'pv_innisfree.mp4" muted loop playsinline preload="auto"></video>',
  '<video src="'+PV+'pv_hm.mp4" muted loop playsinline preload="auto"></video>',
  '<div class="dw"><img src="'+PV+'pv_dewy_0.jpg" alt=""><img src="'+PV+'pv_dewy_1.jpg" alt=""><img src="'+PV+'pv_dewy_2.jpg" alt=""></div>'];
 const pw=document.createElement('div');pw.id='sw-pw';
 pw.innerHTML='<img class="pk" src="'+PV+'peek_back.png" alt=""><div class="win">'+IT.map(h=>'<div class="it">'+h+'</div>').join('')+'</div><img class="pk" src="'+PV+'peek_front.png" alt="">';
 pvs.appendChild(pw);const items=[...pw.querySelectorAll('.it')];
 let PW=427,PH=240;const TOPROOM=100;window.SW_SIZE=(w,h)=>{PW=w;PH=h;const e=document.getElementById('sw-pw');e.style.width=w+'px';e.style.height=h+'px'}; // 2026-12-17 지현: 미리보기 창 중간(593×334) → 다시 작게 546×307(지현 피그마 값), 매달린 토끼 크기는 그대로
 let act=-1,tx=0,ty=0,cx=0,cy=0,mv=0,sr=0;
 function clamp(i,x,y){const r=W[i];return[Math.min(Math.max(x-PW/2,r[0]+12),r[0]+r[2]-PW-12),Math.min(Math.max(y-PH/2,r[1]+TOPROOM),r[1]+r[3]-PH-12)]}
 function follow(){cx+=(tx-cx)*.14;cy+=(ty-cy)*.14;pw.style.left=cx+'px';pw.style.top=cy+'px';if(act>=0)mv=requestAnimationFrame(follow)}
 // 안 움직이는 작업: 위에서 아래로 스크롤 → 끝에서 잠깐 → 처음으로, 반복
 function scroll(el){const SP=170,TOP=800,END=1000;let t0=performance.now();
  const f=now=>{const max=Math.max(0,el.offsetHeight-PH),t=now-t0,dur=max/SP*1000;let y=Math.min(max,Math.max(0,(t-TOP)/1000*SP));
   if(t>TOP+dur+END){t0=now;y=0}el.style.transform=`translateY(${-y}px)`;if(el.classList.contains('dw'))dwbg(y);sr=requestAnimationFrame(f)};
  el.style.transform='translateY(0)';sr=requestAnimationFrame(f)}
 // 듀이트리 창 배경 시안: 1 아이보리 / 2 지나가는 배너 색 따라 서서히 바뀜 / 3 진한 버건디
 const DC=[[246,222,211],[220,238,241],[232,239,198]];let DWM=3;const win=pw.querySelector('.win');
 function dwbg(y){if(DWM===1){win.style.background='#F4F0EA';return}if(DWM===3){win.style.background='#5A1013';return}
  const k=Math.min(2,Math.max(0,(y+PH/2-24-225)/458)),a=Math.floor(k),b=Math.min(2,a+1),u=k-a,c=DC[a].map((v,j)=>Math.round(v+(DC[b][j]-v)*u));win.style.background=`rgb(${c})`}
 window.setDWM=m=>{DWM=m;dwbg(0)};
 // 2026-12-17 지현: 픽셀 디졸브(madeinevolve 응용) — 창이 뜰 때 버건디 점 막이 덮고 있다가
 // 점이 무작위로 하나씩 빠지며 0.7초 만에 화면이 드러남. 점 한 칸 = 3px, 색은 버건디 한 가지.
 const DZ=3,DZT=900,dz=document.createElement('canvas');dz.className='dz';win.appendChild(dz);
 let dzW=0,dzH=0,dzR=null,dzImg=null,dzA=0;const dc=dz.getContext('2d');
 function dzSize(){const w=Math.ceil(PW/DZ),h=Math.ceil(PH/DZ);if(w===dzW&&h===dzH)return;dzW=w;dzH=h;dz.width=w;dz.height=h;
  dzR=new Float32Array(w*h);for(let k=0;k<dzR.length;k++)dzR[k]=Math.random();dzImg=dc.createImageData(w,h);
  const d=dzImg.data;for(let k=0;k<w*h;k++){d[k*4]=129;d[k*4+1]=23;d[k*4+2]=28}}
 function dissolve(){dzSize();cancelAnimationFrame(dzA);const d=dzImg.data,t0=performance.now();
  const f=now=>{const u=Math.min(1,(now-t0)/DZT),p=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2; // 처음·끝은 천천히
   const q=p*1.22;for(let k=0;k<dzR.length;k++){const t=(q-dzR[k])/.22;d[k*4+3]=t<=0?255:t>=1?0:255*(1-t*t*(3-2*t))} /* 12-17: 점마다 스르르(우아하게) */dc.putImageData(dzImg,0,0);if(u<1)dzA=requestAnimationFrame(f)};
  f(t0)}
 function show(i,e){win.style.background=i===4?'':'#B6B6B6';if(i===4)dwbg(0);act=i;/* 12-17 지현: 미리보기 창 픽셀 효과 없앰(섹션 등장 효과만 남김) dissolve(); */items.forEach((it,j)=>it.classList.toggle('on',j===i));
  const p=pos(e);[tx,ty]=clamp(i,p[0],p[1]);cx=tx;cy=ty;pw.style.left=cx+'px';pw.style.top=cy+'px';
  pw.classList.add('on');cancelAnimationFrame(mv);mv=requestAnimationFrame(follow);
  cancelAnimationFrame(sr);const v=items[i].querySelector('video');
  if(v){try{v.currentTime=0}catch(_){}v.play().catch(()=>{})}else scroll(items[i].firstElementChild)}
 function hide(i){if(act!==i)return;act=-1;pw.classList.remove('on');cancelAnimationFrame(sr);
  const v=items[i].querySelector('video');setTimeout(()=>{if(act!==i&&v)v.pause()},350)}
 function pos(e){const b=st.getBoundingClientRect();return[(e.clientX-b.left)/S,(e.clientY-b.top)/S]}
 const L=[...document.querySelectorAll('#sw-idx li')];
 let DIM=true;window.setDIM=v=>DIM=v; // 사진 호버 때 다른 사진: false 같은 밝기(기본) / true 어둡게(목차 호버는 그대로 어둡게)
 // 지현 2026-12-16: 목차(왼쪽 위)에 호버하면 뒷모습 토끼를 좌우 반전 → 왼쪽 위를 올려다봄. 사진 호버는 원래 방향(오른쪽 위)
 // 뒷모습 토끼 고개: 지금 그림에서 이어서 한 장씩(처음부터 다시 재생 X). 방향을 바꿀 땐 고개를 01(가운데)까지 내린 다음 뒤집고 다시 올림
 const bk=document.getElementById('sw-bk'),FR=['01','02','03','04','05','06','07','08'];let tq=0,flipped=false;
 Object.keys(I).filter(k=>k.startsWith('back_')).forEach(k=>{const m=new Image();m.src=I[k];if(m.decode)m.decode().catch(()=>{})});
 function curIdx(){const s=bk.getAttribute('src');const k=FR.findIndex(n=>I['back_'+n]===s);return k<0?0:k}
 bk.style.transformOrigin='46.86% 50%'; // 엉덩이(몸통) 가운데 = 그림 가로 261/557 → 뒤집어도 엉덩이 자리 그대로
 function face(left){flipped=left;bk.style.transform=left?'scaleX(-1)':''}
 function seek(target,left){bq.forEach(clearTimeout);bq=[];clearTimeout(tq);let ci=curIdx();
  const tick=()=>{if(left!==flipped){if(ci>0){ci--;bset(FR[ci]);tq=setTimeout(tick,90);return}face(left)}
   if(ci===target)return;const up=ci<target;ci+=up?1:-1;bset(FR[ci]);tq=setTimeout(tick,up?110:100)};
  tick()}
 function on(i,fromPhoto){L.forEach((o,j)=>{o.style.transitionDelay='0ms';o.classList.toggle('dim',j!==i)});
  // 12-17 지현 비교: self = 호버한 사진만 어둡게 / others = 다른 사진 어둡게(예전) / none = 효과 없음
  const M=window.SW_HOVER||'none';V.forEach((v,j)=>v.style.opacity=M==='self'?(j===i?.35:0):M==='others'?(j===i?0:.45):0);
  hov=true;seek(7,!fromPhoto)}
 function off(i){L.forEach((o,j)=>{o.style.transitionDelay=(Math.abs(j-i)*90)+'ms';o.classList.remove('dim')});V.forEach(v=>v.style.opacity=0);
  hov=false;bq.forEach(clearTimeout);bq=[];clearTimeout(tq);tq=setTimeout(()=>seek(0,false),80)}
 L.forEach((li,i)=>{li.addEventListener('mouseenter',()=>on(i));li.addEventListener('mouseleave',()=>off(i));
  li.addEventListener('click',()=>{const r=W[i];scrollTo({top:secTop()+(r[1]-60)*S,behavior:'smooth'})})});
 Hs.forEach((h,i)=>{h.addEventListener('mouseenter',e=>{on(i,true);show(i,e)});h.addEventListener('mousemove',e=>{const p=pos(e);[tx,ty]=clamp(i,p[0],p[1])});
  h.addEventListener('mouseleave',()=>{off(i);hide(i)})});
 }

}

{ // 지현 2026-12-16: 피그마 247:75 자리(x1605 y2743 160×294)에 정면 세수 토끼 10장, 시트 순서 01→10 그대로 반복
const GR=[...Array(10)].map((_,i)=>RB+'groom_'+String(i+1).padStart(2,'0')+'.png'),gr=document.getElementById('sw-gr');GR.forEach(u=>{const i=new Image();i.src=u});
const H=[3000,260,420,320,520,320,520,420,260,3000];let gi=0;
const gstep=()=>{gr.src=GR[gi];const ms=H[gi];gi=(gi+1)%10;setTimeout(gstep,ms)};gstep();}

{ // 2026-12-17 지현: SELECTED WORKS 제목 올라오기(제목 윗변이 화면 85% 선을 넘으면 재생, 화면 아래로 다시 내려가면 되감기)
const t=document.getElementById('sw-title');
const chk=()=>{const r=t.getBoundingClientRect();if(r.top<innerHeight*.85)t.classList.add('in');else if(r.top>innerHeight)t.classList.remove('in')};
addEventListener('scroll',chk,{passive:true});addEventListener('resize',chk);chk();}

{ // 2026-12-17 지현: 픽셀 디졸브를 미리보기 창만이 아니라 섹션 전체에 한꺼번에, 빠르지 않게·우아하게·스무스하게
// 섹션 전체를 배경색과 같은 색의 작은 점(4px 칸) 막으로 덮었다가, 점마다 자기 차례에 0.4초쯤 스르르 투명해짐.
// 차례는 무작위 + 위쪽이 조금 먼저(위→아래로 은은하게 흐름). 전체 1.8초, 천천히 시작·천천히 끝.
// 섹션 윗변이 화면 60% 선을 넘으면 재생, 화면 아래로 완전히 내려가면 다시 덮어 둠(다음에 또 재생).
const sec=document.getElementById('works'),st=document.getElementById('sw-st');
const C=4,W2=1920/C,H2=3152/C,DUR=1800,SOFT=.22;
const cv=document.createElement('canvas');cv.className='dzall';cv.width=W2;cv.height=H2;st.appendChild(cv);
const g=cv.getContext('2d'),img=g.createImageData(W2,H2),d=img.data,thr=new Float32Array(W2*H2);
for(let y=0;y<H2;y++)for(let x=0;x<W2;x++)thr[y*W2+x]=Math.random()*.75+(y/H2)*.25;
const ease=u=>-(Math.cos(Math.PI*u)-1)/2;
let state=0,raf=0,last='';   // 0 덮임, 1 재생 중/끝
const col=()=>{const m=(document.body.style.background||'').match(/\d+/g);return m?m.slice(0,3).map(Number):[129,23,28]};
function paint(p){const [r,gg,b]=col(),q=p*(1+SOFT);
 for(let k=0;k<thr.length;k++){const t=(q-thr[k])/SOFT;const a=t<=0?255:t>=1?0:255*(1-t*t*(3-2*t));const i=k*4;d[i]=r;d[i+1]=gg;d[i+2]=b;d[i+3]=a}
 g.putImageData(img,0,0)}
function play(){const t0=performance.now();cancelAnimationFrame(raf);
 const f=now=>{const u=Math.min(1,(now-t0)/DUR);paint(ease(u));if(u<1)raf=requestAnimationFrame(f);else cv.style.visibility='hidden'};raf=requestAnimationFrame(f)}
function cover(){cancelAnimationFrame(raf);cv.style.visibility='';paint(0)}
cover();
// 덮여 있는 동안 배경색이 회색→버건디로 바뀌므로 점 색도 따라감
const chk=()=>{const top=sec.getBoundingClientRect().top;
 if(state===0){if(top<innerHeight*.6){state=1;play()}else{const c=col()+'';if(c!==last){last=c;paint(0)}}}
 else if(top>innerHeight){state=0;cover()}};
addEventListener('scroll',chk,{passive:true});addEventListener('resize',chk);chk();}

window.SW_HOVER='others';   // 지현 확정: 호버 때 다른 사진 어둡게 45%

