/* Hatched by Jihyun · 상세페이지 5개 공통 움직임 */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,$=s=>document.querySelector(s);
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const pv=$('#pv'),long=$('#long'),hero=$('#hero');
// 미리보기: 브라우저가 따로 움직이게 해서(WAAPI) 다른 일이 있어도 끊기지 않음. 속도는 1920 기준 초당 240px. 호버하면 멈춤
let rk='',roll=null;
const rollFit=()=>{const d=Math.max(1,long.offsetHeight-pv.offsetHeight),T=1000+d/(240*innerWidth/1920)*1000+1200,q=roll.currentTime!=null?(roll.currentTime/roll._T)%1:0;
 roll.effect.setKeyframes([{transform:'translateY(0)',offset:0},{transform:'translateY(0)',offset:1000/T},{transform:`translateY(${-d}px)`,offset:1-1200/T},{transform:`translateY(${-d}px)`,offset:1}]);
 roll.effect.updateTiming({duration:T});roll._T=T;roll.currentTime=q*T};
if(long.classList.contains('roll')&&!RM)roll=long.animate([{transform:'translateY(0)'},{transform:'translateY(0)'}],{duration:1000,iterations:Infinity}),roll._T=1000;
// 아래쪽 영상은 미리보기가 먼저 다 뜬 뒤에 받음
addEventListener('load',()=>setTimeout(()=>document.querySelectorAll('video.vid').forEach(v=>{v.preload='auto'}),1200));
let off=0,paused=false,last=performance.now();
pv.addEventListener('mouseenter',()=>{paused=true;if(roll)roll.pause();if(long.tagName==='VIDEO')long.pause()});pv.addEventListener('mouseleave',()=>{paused=false;if(roll)roll.play();if(long.tagName==='VIDEO'&&!RM)long.play().catch(()=>{})});
const shots=[...document.querySelectorAll('.shot')],lis=[...document.querySelectorAll('#memo li')];
const RS=[...document.querySelectorAll('#track .slide')].map(s=>[s.dataset.lab,s.dataset.b,s.dataset.s]);
const S=(el,o)=>{for(const k in o)el.style[k]=o[k]};
// 메뉴: 세로 줄(B-01) → 가로 한 줄(B-02부터), 네 개가 동시에 내려앉음. Contact 왼쪽 30에서 끝남
const MI=[...document.querySelectorAll('#menu a')],MW=[];
// 토끼 깡총: 08 웅크림 → 03 박차기 → 05 체공 → 05 착지
const rab=el=>{const f={5:el.querySelector('.f5'),8:el.querySelector('.f8'),3:el.querySelector('.f3')};return (k,dy=0)=>{for(const n in f){f[n].classList.toggle('on',+n===k);f[n].style.transform=+n===k?`translateY(${dy}px)`:''}}};
const homeR=rab($('#hrab')),progR=rab($('#prab'));let hb=false;
const hop=async()=>{if(hb||RM)return;hb=true;const w=ms=>new Promise(o=>setTimeout(o,ms));const u=innerWidth/1920;
 homeR(8);await w(300);homeR(3,-1*u);await w(260);homeR(5,-5*u);await w(430);homeR(5);await w(650);hb=false};
$('#hrab').addEventListener('mouseenter',hop);$('#hrab').addEventListener('focus',hop);
let pPrev=0,hopT=-1,dir=1,sCur=0;window._lastMove=0;
function f(now){
 const dt=Math.min(64,now-last);last=now;const u=innerWidth/1920,vh=innerHeight,H=vh/u,px=v=>v*u+'px';
 const r=hero.getBoundingClientRect(),p=clamp(-r.top/(hero.offsetHeight-vh));const t=RM?(p>.5?1:0):ease(clamp(p/.75));
 // B-01 → B-02 : 세로선 1060→484, 가로선 430→168, 미리보기가 반대편을 채움
 const dx=lerp(1060,484,t),hy=lerp(335,168,t);
 {const a0=clamp(1-2*t),a1=clamp(2-2*t),mk=t<1?`linear-gradient(to bottom,rgba(0,0,0,${a0}) 0,rgba(0,0,0,${a1}) ${px(hy)},#000 ${px(hy)})`:'none';S($('#vl'),{left:px(dx),top:t<1?'0px':px(hy),maskImage:mk,webkitMaskImage:mk});}S($('#hl'),{top:px(hy)});S($('#dia'),{left:px(dx+1),top:px(hy-1)});
 S(pv,{left:px(lerp(1090,514,t)),top:px(lerp(359,192,t)),width:px(lerp(790,1366,t)),height:px(lerp(H-359-23,H-192-60,t))});
 const b2e=$('#b2'),b3e=$('#b3'),b3h=b3e?62:0,BT=window._bt||(window._bt={a:1,m:t<.4?0:1}),want=t<.4?0:1;
 {const show=BT.m===want&&(want?hy<182:t<.03);BT.a=RM?(show?1:0):clamp(BT.a+(show?dt/180:-dt/120));if(BT.a===0)BT.m=want;BT.c=BT.m?clamp((190-hy)/6):clamp((hy-317)/20);
  const w=BT.m?270:b3e?176.67:267,x=b3e?[46,234.67,423.33]:[46,333],bp=BT.a>.5&&t<=1?'auto':'none';
  [$('#b1'),b2e,b3e].forEach((e,i)=>{if(e)S(e,{left:px(BT.m?46:x[i]),top:px(BT.m?192+62*i:265),width:px(w),pointerEvents:bp})})}
 S($('#p1'),{left:px(46),top:px(lerp(393,376+b3h,t)),width:px(lerp(554,404,t))});
 S($('#em'),{left:px(46),top:px(lerp(357,342+b3h,t))});
 const ex=1-clamp((-r.top-(hero.offsetHeight-vh))/(24*u));['#em','#p1'].forEach(s=>{$(s).style.opacity=ex});['#b1','#b2','#b3'].forEach(s=>{const e=$(s);if(e)e.style.opacity=BT.a*BT.c*ex});
 const fo=1-clamp(t*2.2);{const h=$('#hskip'),o=(t<.5?fo:clamp((t-.55)*2.5))*ex;h.style.top=(t<.5?773:+(h.dataset.y||458))*u+'px';h.style.opacity=o;h.style.pointerEvents=o>.5?'auto':'none'}['#p2','#info','#stats'].forEach(s=>$(s).style.opacity=fo);
 S($('#h1'),{transform:`translateY(${-t*200*u}px)`,opacity:1-clamp(t*1.7)});$('#wtype').style.opacity=1-clamp(t*1.7);$('#wtype').style.visibility=t>.6?'hidden':'';
 S($('#prog'),{width:px(lerp(548,420,t))});S($('#fband'),{width:px(dx)});
 // 배경 회색→버건디
 // 버건디가 된 뒤, 내려갈수록 아주 조금씩 짙어짐(밝기 약 5% 안쪽) → 끝에 가까워진다는 신호
 const hEnd=hero.offsetTop+hero.offsetHeight-vh,Q=window._deep===false?0:clamp((scrollY-hEnd)/(document.documentElement.scrollHeight-vh-hEnd));
 const B=[lerp(129,88,Q),lerp(23,14,Q),lerp(28,18,Q)];
 const G=window._nb||0;
 const c=[0,1,2].map(i=>Math.round(lerp(lerp(182,B[i],t),182,G)));
 document.documentElement.style.setProperty('--bg',`rgb(${c})`);{const lum=c[0]*.3+c[1]*.59+c[2]*.11,th=lum<120?'#B6B6B6':'#81171C',de=document.documentElement;de.style.setProperty('--sth',th);de.style.setProperty('--nav-color',th);}
 document.body.classList.toggle('inv',t>.5&&G<.5);
 // 진행선 위 토끼 = 페이지 어디쯤인지
 const P=clamp(scrollY/($('#next').offsetTop-vh)),pw=lerp(548,420,t);
 $('#prab').style.left=px(P*(pw-30));
 if(Math.abs(P-pPrev)>.00005){if(hopT<0)hopT=now;const d=P>pPrev?1:-1;if(d!==dir){dir=d;$('#prab').classList.toggle('r',d>0)}}
 pPrev=P;
 if(hopT>=0&&!RM){const e=(now-hopT)%560;if(e<120)progR(8);else if(e<220)progR(3,-1*u);else if(e<460)progR(5,-Math.sin((e-220)/240*Math.PI)*5*u);else{progR(5);if(Math.abs(P-pPrev)<.00005&&now-window._lastMove>150)hopT=-1}}
 if(window._sy!==scrollY){window._sy=scrollY;window._lastMove=now}
 const nx=$('#next').getBoundingClientRect(),nq=clamp((vh*.7-nx.top)/(vh*.3));
 {
 //  ② 그 칸이 왼쪽 끝과 위쪽 끝으로 동시에 커짐. 바깥 버건디도 함께 옅어져 경계가 남지 않음
 const seg=(v,a,b)=>clamp((v-a)/(b-a)),np=$('#npanel'),ph=np.querySelector('.nph'),tx=np.querySelector('.ntx'),go=np.querySelector('.ngo'),nb=$('#nbg');
 const k=RM?(nx.top<0?2:0):Math.max(0,(vh-nx.top)/vh),eS=Math.max(.68,(Math.max(H-118,782)-158)/H); // eS = 앞 작업이 가로선 위로 다 지나간 때
 const e=ease(seg(k,eS,eS+.42)),edge=lerp(dx,0,e),up=lerp(hy,0,e),fd=seg(k,eS+.02,eS+.36),mv=ease(seg(k,eS+.28,1.86)),gone=seg(e,.86,.99);
 const Y=Math.max(400,H*.46),lx=edge,ly=lerp(up,Y,mv),on=k>0;
 const b0=lerp(H,-160,seg(k,0,eS*.92)),g0=lerp(H+60,hy-20,seg(k,.06,eS+.12))-(hy+20)*e,sm=v=>v*v*(3-2*v),tg=y=>sm(clamp((y-b0)/(g0-b0)));
 const rgba=(p,q,t)=>`rgba(${p.map((v,i)=>+lerp(v,q[i],t).toFixed(3))})`,ln=t=>rgba([244,240,234,.25],[20,20,20,.28],t);
 // 섞이는 중간색: OKLab에서 섞되 붉은 기를 먼저 빼서 분홍 띠가 보이지 않게
 const lin=v=>(v/=255)<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4),gam=v=>Math.round(255*clamp(v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055));
 const lab=c=>{const [r,g,b]=c.map(lin),l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),n=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);return [.2104542553*l+.793617785*m-.0040720468*n,1.9779984951*l-2.428592205*m+.4505937099*n,.0259040371*l+.7827717662*m-.808675766*n]};
 const rgb=([L,a,b])=>{const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,n=(L-.0894841775*a-1.291485548*b)**3;return [4.0767416621*l-3.3077115913*m+.2309699292*n,-1.2684380046*l+2.6097574011*m-.3413193965*n,-.0041960863*l-.7034186147*m+1.707614701*n].map(gam)};
 const A=lab(B),Z=lab([182,182,182]),mix=t=>`rgb(${rgb([lerp(A[0],Z[0],t),A[1]*Math.pow(1-t,1.6),A[2]*Math.pow(1-t,1.6)])})`;
 if(on){const st=[];for(let i=0;i<=12;i++)st.push(`${mix(sm(i/12))} ${((lerp(b0,g0,i/12)-up)*u).toFixed(1)}px`);
  S(nb,{backgroundColor:mix(sm(fd)),backgroundImage:`linear-gradient(180deg,${st})`,backgroundPosition:`${edge*u}px ${up*u}px`,visibility:'visible'});
  document.body.style.backgroundColor='transparent';const past=k>=eS;$('#band').style.visibility=$('#retro .hst').style.visibility=past?'hidden':'';
  const t0=tg(up);S($('#vl'),{left:px(lx),background:mv>0?ln(1):`linear-gradient(180deg,${ln(t0)} 0,${[0,.25,.5,.75,1].map(i=>ln(sm(i))+' '+((lerp(b0,g0,i)-up)*u).toFixed(1)+'px')})`,maskImage:'none',webkitMaskImage:'none'});
  S($('#hl'),{top:px(ly),background:`linear-gradient(90deg,${ln(fd)} ${lx*u}px,${ln(t0)} ${lx*u}px)`});
  S($('#dia'),{left:px(lx+lerp(1,.5,e)),top:px(ly+lerp(-1,.5,e)),background:rgba([244,240,234,1],[129,23,28,1],t0)});$('#fband').style.width='0px'}
 else{S(nb,{visibility:'hidden'});document.body.style.backgroundColor='';['#vl','#hl','#dia','#band','#retro .hst'].forEach(q=>S($(q),{background:'',visibility:'',bottom:'',height:q==='#vl'?'':undefined}))}
 np.style.clipPath='none';np.style.visibility=mv>0?'visible':'hidden';np.classList.toggle('live',mv>.6);
 // 글(가운데 고정, 글 아래 끝에서 사진까지 64): 위에서부터 부드럽게 드러남(가로선을 뺐으므로 잘린 듯한 경계 없이)
 const th=tx.offsetHeight/u,tw=tx.offsetWidth/u;S(tx,{left:px(960-tw/2),top:px(Y-64-th),opacity:1,visibility:mv>0?'visible':'hidden'});const cut=clamp((Y-64-ly)/th)*th;{const e=(1-cut/th)*(th+70),m=cut>0?`linear-gradient(180deg,#000 ${(e-70)*u}px,transparent ${e*u}px)`:'none';S(tx,{maskImage:m,webkitMaskImage:m})}
 // 사진: 아래에서 올라와 가로선과 만남
 S(ph,{top:px(lerp(H,Y,mv)),height:px(H-Y)});
 const g=mv>.985;S(go,{left:px(960),top:px(Y)});go.classList.toggle('on',g);
 if(on){const v0=lerp(ly,0,mv);S($('#vl'),{top:px(v0),bottom:'auto',height:px(lerp(H,Y-64-th-28,mv)-v0)})}
 $('#vl').style.opacity=on?1-gone:'';$('#dia').style.opacity=on?1-gone:'';$('#hl').style.opacity=on?1-gone:'';$('#dia').classList.remove('q');
 window._nb=fd;
 }
 {const sh=document.documentElement.scrollHeight,th=Math.max(30,vh*vh/sh),ty=(vh-th)*clamp(scrollY/(sh-vh));const sb=$('#sbar');sb.style.height=th+'px';sb.style.transform=`translateY(${ty}px)`;}
 $('#prog').style.opacity=1-nq;
 {const bf=$('#before');if(bf){const o=clamp((t-.7)*3.3)*ex;bf.style.opacity=o;bf.style.pointerEvents=o>.5?'auto':'none'}}
 // 미리보기 저절로 흐름, 호버 멈춤
 if(roll){const k=pv.style.width+pv.style.height;if(k!==rk){rk=k;rollFit()}}
 // 나눈 판: 스크롤이 단계(01·02·03)를 정하고, 화면은 그 단계 자리(y192)로 부드럽게 착 붙음. 왼쪽 글도 같은 순간 바뀜
 const sp=$('#split'),sr=sp.getBoundingClientRect(),sq=clamp(-sr.top/(sp.offsetHeight-vh)),N=shots.length;
 const best=Math.min(N-1,Math.floor(sq*N));sCur=RM?best:sCur+(best-sCur)*Math.min(1,dt/1000*7);if(Math.abs(best-sCur)<.001)sCur=best;
 const FIT=true,shH=FIT?Math.max(648,H-252):648,slH=FIT?Math.max(590,H-310):590;document.documentElement.style.setProperty('--shh',shH*u+'px');document.documentElement.style.setProperty('--shw',1366*u+'px');{const tall=1366/shH<1.9;if(window._tall!==tall){window._tall=tall;shots.forEach(el=>{const im=el.querySelector('img');im.src=tall?im.dataset.t:im.dataset.w;im.style.objectPosition=tall?'top':'center'})}}document.documentElement.style.setProperty('--slh',slH*u+'px');
 document.documentElement.classList.toggle('tallv',!!window._tall);{const vis=sr.top<vh&&sr.bottom>0;shots.forEach((el,i)=>{const v=el.querySelector('.vid');if(!v)return;const on=vis&&i===best&&(!window._tall||el.classList.contains('keepv'));if(on&&v.paused){v.currentTime=0;v.play().catch(()=>{})}else if(!on&&!v.paused){v.pause()}})}
 shots.forEach((el,i)=>{const d=i-sCur,k=clamp(Math.abs(d));el.style.transform=`translateY(${d*(shH+120)*u}px) scale(${lerp(1,.72,k)})`;el.style.filter=`brightness(${lerp(1,.3,k)})`});
 if(window._sb!==best){window._sb=best;lis.forEach((li,i)=>li.classList.toggle('act',i===best));0}
 // 회고 가로
 const rr=$('#retro').getBoundingClientRect(),q=clamp(-rr.top/($('#retro').offsetHeight-vh));
 const tr=$('#track'),sl=[...tr.children],n=sl.length;let pos=RM?Math.round(q*(n-1)):q*(n-1);
 const step=!RM;
 if(step){const S=window._st||(window._st={p:pos,v:0,raw:pos,c:Math.round(pos),d:1,at:now});
  {const d=pos-S.raw;S.raw=pos;/* 초당 화면 12% 넘게 움직일 때만 '스크롤 중' */if(Math.abs(d)*.6>.12*dt/1000){S.d=d>0?1:-1;S.at=now}}
  const b=Math.floor(pos),w=clamp((pos-b-.12)/.76),g=b+w*w*w*(w*(w*6-15)+10);
  if(now-S.at>110)S.c=S.d>0?(pos-b>.28?Math.ceil(pos):b):(pos-b<.72?b:Math.ceil(pos));
  const to=now-S.at>110?S.c:S.d>0?Math.max(g,Math.min(S.c,Math.ceil(pos))):Math.min(g,Math.max(S.c,b)),h=dt/1000/2;
  for(let k=0;k<2;k++){S.v+=(121*(to-S.p)-22*S.v)*h;S.p+=S.v*h}
  if(Math.abs(to-S.p)<.0004&&Math.abs(S.v)<.002){S.p=to;S.v=0}pos=clamp(S.p,0,n-1)}
 {const L=sl.map(e=>e.offsetLeft),i0=Math.floor(pos),i1=Math.min(n-1,i0+1),xx=L[i0]+(L[i1]-L[i0])*(pos-i0);tr.style.transform=`translateX(${-xx}px)`;} const idx=Math.min(n-1,Math.round(pos));if(step)sl.forEach((el,i)=>{const k=clamp(Math.abs(i-pos));el.style.filter=k<.002?'none':`brightness(${(1-.7*k*k*(3-2*k)).toFixed(3)})`});else sl.forEach((el,i)=>el.classList.toggle('dim',i!==idx));
 if(step){const d=RS[idx],o=pos-idx,k=clamp(1-Math.abs(o)/.44),m=`translateX(${(-o*96*u).toFixed(2)}px)`;
  if(window._ri!==idx){window._ri=idx;$('#rlab').textContent=d[0];$('#rtxt b').textContent=d[1];$('#rtxt span').textContent=d[2]}
  for(const e of [$('#rlab'),$('#rtxt')]){e.style.opacity=k*k*(3-2*k);e.style.transform=m}}
 else if(window._ri!==idx){window._ri=idx;const box=$('#rtxt');box.classList.add('out');setTimeout(()=>{const d=RS[idx];$('#rlab').textContent=d[0];box.querySelector('b').textContent=d[1];box.querySelector('span').textContent=d[2];box.classList.remove('out')},180)}
 requestAnimationFrame(f)}
{const n=document.querySelectorAll('#track .slide').length;if(n>1&&!RM)$('#retro').style.height=`calc(100vh * ${(1+(n-1)*.6).toFixed(2)})`}
document.querySelector('.ngo').addEventListener('click',e=>e.stopPropagation());
requestAnimationFrame(f);setTimeout(()=>document.body.classList.add('ready'),400);setTimeout(()=>document.body.classList.add('mdrop'),250);
const full=$('#full'),fi=full.querySelector('img,video');
{const b2=$('#b2');if(b2&&b2.dataset.go)b2.onclick=()=>{const t=$(b2.dataset.go),n=+(b2.dataset.slide||0),k=t.querySelectorAll('.slide').length;SS.go(t.offsetTop+(n&&k>1?(t.offsetHeight-innerHeight)*n/(k-1):0)+1)}}
$('#b1').onclick=()=>{if(!fi.src)fi.src=fi.dataset.src;full.classList.add('open');document.body.style.overflow='hidden';full.scrollTop=0;if(fi.tagName==='VIDEO'){fi.currentTime=0;fi.muted=false;fi.play().catch(()=>{})}};
const cl=()=>{if(!full.classList.contains('open')||full.classList.contains('closing'))return;if(fi.tagName==='VIDEO')fi.pause();const end=()=>{full.classList.remove('open','closing');document.body.style.overflow=''};if(RM)return end();full.classList.add('closing');setTimeout(end,600)};$('#closeFull').onclick=cl;addEventListener('keydown',e=>{if(e.key==='Escape')cl()});
{let on=false;full.addEventListener('pointerdown',e=>on=e.target===full&&e.clientX<full.clientWidth);full.addEventListener('click',e=>{if(on&&e.target===full)cl()})}
// 부드러운 스크롤: 메덩골정원 사이트와 같은 '임계 감쇠 스프링'(천천히 출발→가속→출렁임 없이 멈춤), SPEED 9
document.querySelectorAll('.btn').forEach(b=>b.dataset.t=b.textContent.trim());
window.SS=(()=>{const SPEED=9,fine=matchMedia('(pointer: fine)').matches;let target=scrollY,cur=scrollY,vel=0,run=false,lt=0;
 const maxY=()=>document.documentElement.scrollHeight-innerHeight,cl=y=>Math.max(0,Math.min(maxY(),y));
 function step(tm){const d=lt?Math.min((tm-lt)/1000,1/30):1/60;lt=tm;const acc=SPEED*SPEED*(target-cur)-2*SPEED*vel;vel+=acc*d;cur+=vel*d;
  if(Math.abs(target-cur)<.4&&Math.abs(vel)<6){cur=target;vel=0;run=false}scrollTo(0,cur);if(run)requestAnimationFrame(step);else lt=0}
 function go(y){if(!run){cur=scrollY;vel=0}target=cl(y);if(!run){run=true;lt=0;requestAnimationFrame(step)}}
 const by=dy=>go((run?target:scrollY)+dy);
 if(fine&&!RM){addEventListener('wheel',e=>{if(e.ctrlKey||document.getElementById('full').classList.contains('open')||false)return;e.preventDefault();by(e.deltaY*(e.deltaMode===1?40:e.deltaMode===2?innerHeight:1))},{passive:false});
  addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(a.tagName))return;const vh=innerHeight;const m={ArrowDown:120,ArrowUp:-120,PageDown:vh*.9,PageUp:-vh*.9,' ':(e.shiftKey?-1:1)*vh*.9,Home:-1e9,End:1e9};if(!(e.key in m))return;e.preventDefault();by(m[e.key])});
  addEventListener('scroll',()=>{if(!run||Math.abs(scrollY-cur)>3){run=false;vel=0;cur=target=scrollY}},{passive:true})}
 return {go:y=>RM?scrollTo(0,y):go(y)}})();
$('#hskip').onclick=()=>SS.go($('#split').offsetTop);
$('#sskip').onclick=()=>SS.go($('#retro').offsetTop);
$('#skip').onclick=()=>SS.go($('#next').offsetTop);
if(lis.length){const sp=$('#split'),n=lis.length;$('#memo').setAttribute('role','group');
 lis.forEach((li,i)=>{const go=()=>SS.go(sp.offsetTop+(sp.offsetHeight-innerHeight)*(i+.5)/n);
  li.setAttribute('role','button');li.tabIndex=0;li.addEventListener('click',go);
  li.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}})})}
const CH='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
function scr(el){if(RM||el._r)return;const f0=el.textContent;el._r=1;let i=0;const n=f0.length;const id=setInterval(()=>{el.textContent=f0.split('').map((c,j)=>j<i||c===' '?c:CH[Math.random()*CH.length|0]).join('');i+=n/14;if(i>=n){clearInterval(id);el.textContent=f0;el._r=0}},40)}
document.querySelectorAll('#hdr .sc').forEach((el,k)=>{setTimeout(()=>scr(el),200+k*80);el.addEventListener('mouseenter',()=>scr(el))});
document.querySelectorAll('#menu a,.sub a').forEach(a=>{const s=a.querySelector('.mi');setTimeout(()=>scr(s),250);a.addEventListener('mouseenter',()=>scr(s))});
})();

(()=>{const sb=document.getElementById('sbar');let d=null;sb.addEventListener('pointerdown',e=>{d={y:e.clientY,s:scrollY};sb.setPointerCapture(e.pointerId);e.preventDefault()});sb.addEventListener('pointermove',e=>{if(!d)return;const sh=document.documentElement.scrollHeight,vh=innerHeight,th=sb.offsetHeight,k=(sh-vh)/(vh-th),y=Math.max(0,Math.min(sh-vh,d.s+(e.clientY-d.y)*k));window.SS?SS.go(y):scrollTo(0,y)});sb.addEventListener('pointerup',()=>d=null)})();

// 메뉴: 상세페이지에서는 지금 작업의 부모(Web/Motion) 하위 메뉴가 늘 펼쳐짐.
// 다른 부모(예: Web 페이지에서 Motion)에 마우스를 올리면 그 하위 메뉴만 잠시 펼쳐지고 지금 것은 접힘.
(()=>{const subs={web:document.getElementById('wsub'),motion:document.getElementById('msub')},par={web:document.getElementById('mweb'),motion:document.getElementById('mmot')};
const cur=document.body.dataset.par;let tm;
const show=k=>{clearTimeout(tm);for(const q in subs)subs[q].classList.toggle('open',q===k)};
const back=()=>{tm=setTimeout(()=>show(cur),250)};show(cur);
for(const k in par){[par[k],subs[k]].forEach(e=>{e.addEventListener('mouseenter',()=>show(k));e.addEventListener('mouseleave',back)});par[k].addEventListener('focus',()=>show(k));par[k].addEventListener('click',e=>{e.preventDefault();show(k)})}
})();

(()=>{const w=document.querySelector('#before'),b=[...document.querySelectorAll('#before .bstack img')];if(b.length<2)return;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,st=w.querySelector('.bstack'),dots=[...w.querySelectorAll('.bdots button')];let i=0,busy=false,auto=!RM,over=false;
function to(n,ms){if(busy)return;n=(n+b.length)%b.length;busy=true;const cur=b[i],nx=b[n];nx.style.transitionDuration=ms+'ms';nx.classList.add('in');i=n;dots.forEach((d,k)=>{d.classList.toggle('on',k===i);k===i?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current')});
 setTimeout(()=>{cur.classList.remove('on');nx.classList.remove('in');nx.classList.add('on');nx.style.transitionDuration='';busy=false;if(next!==null){const n=next;next=null;pick(n)}},RM?0:ms+50)}
let next=null;const pick=n=>{auto=false;n=(n+b.length)%b.length;if(busy)next=n;else if(n!==i)to(n,450)};
st.addEventListener('click',()=>pick(i+1));w.querySelector('.bprev').addEventListener('click',()=>pick(i-1));w.querySelector('.bnext').addEventListener('click',()=>pick(i+1));dots.forEach((d,k)=>d.addEventListener('click',()=>pick(k)));
w.addEventListener('mouseenter',()=>{over=true});w.addEventListener('mouseleave',()=>{over=false});
setInterval(()=>{if(auto&&!over)to(i+1,900)},3000)})();

(()=>{const here=location.pathname.split('/').pop();document.querySelectorAll('#menu a,.sub a').forEach(a=>{if((a.getAttribute('href')||'')===here)a.addEventListener('click',e=>{e.preventDefault();window.SS?SS.go(0):scrollTo({top:0,behavior:'smooth'})})})})();

(()=>{const b=document.createElement('button');b.id='totop';b.type='button';b.setAttribute('aria-label','맨 위로');
b.innerHTML='<svg width="8" height="10" viewBox="-1.17 -1 8 10" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2.83 0V8M2.83 0L5.66 2.83M2.83 0L0 2.83"/></svg>';
document.body.appendChild(b);b.onclick=()=>{b.blur();SS.go(0)};
const f=()=>b.classList.toggle('on',scrollY>innerHeight*.6);addEventListener('scroll',f,{passive:true});f()})();
