/* =========================================================
   섹션 2. header_01 글자 밟는 토끼 (시안 v8 스크립트 그대로)
   바뀐 것: 스크롤 진행도를 페이지 전체가 아니라 이 섹션(500vh) 안에서 계산.
   필요: header01-data.js (H01_DATA, H01_SVG)
   ========================================================= */
{
const sec = document.getElementById('header01');
const st = sec.querySelector('.h01-stage');
st.insertAdjacentHTML('afterbegin', window.H01_SVG);
const D = window.H01_DATA, IMG = 'img/header01/';
for (const k in D.img) D.img[k] = IMG + D.img[k];
const R = sec.querySelector('.h01-r');
const ls = [...sec.querySelectorAll('.l')];
const fit = () => { const s = Math.min(innerWidth / 1920, innerHeight / 900); st.style.transform = `scale(${s})`; };
fit(); addEventListener('resize', fit);
for (const k in D.img) { const i = new Image(); i.src = D.img[k]; }
const U = D.U, s = D.s, P = D.pts, H = P.length - 1;
R.style.width = (U[2] - U[0]) * s + 'px';
const SH = sec.querySelector('.h01-sh'); const shOn = true;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function bounce(i){if(i<0||reduce)return;ls[i].animate([{transform:'translateY(0) scaleY(1)'},{transform:'translateY(8px) scaleY(.97)',offset:.22},{transform:'translateY(-3px)',offset:.55},{transform:'translateY(1px)',offset:.8},{transform:'translateY(0)'}],{duration:520,easing:'ease-out'})}
// v8: 스크롤이 '다음 글자로 가라'는 신호만 주고, 점프 자체는 토끼 속도(느긋)로 재생
function place(x,y,k){const A=D.anc[k]||D.anc.air;R.src=D.img[k];R.style.transform=`translate(${x-A[0]*s+U[0]*s}px,${y-LIFT-A[1]*s+U[1]*s}px)`}
const LIFT=6.5; // 지현 피그마(265:648): 그림자는 글자 위 4px 띄움, 토끼 발은 그림자 세로 가운데(글자 위 6px)
function shadow(p,o){SH.style.opacity=shOn&&p.i>=0?o:0;SH.style.width='42px';SH.style.marginLeft='-21px';SH.style.transform=`translate(${p.x}px,${p.y-6.5}px)`} // 피그마 그림자 42×5, #4E3839 70%(알 그림자 색), 글자 위 4px
let c=0,anim=null;
// 한 번의 점프 = [박차기 준비 10] → [박참 03] → [체공 포물선 04~07] → [앞발 착지 08] → [흡수 09]
function hopPlan(i,fast){const a=P[i],b=P[i+1],d=Math.hypot(b.x-a.x,b.y-a.y),h=b.h||Math.min(70,d*.3),k=(fast?.55:1)*0.6;
 return {a,b,h,seq:[['10',a.air?0:240*k],['air',(320+d*.35)*k],['08',80*k],['09',160*k]]}}
function play(i,dir,fast){const pl=hopPlan(dir>0?i:i-1,fast);let seq=pl.seq;if(dir<0)seq=[['air',(260+Math.abs(pl.b.x-pl.a.x)*.2)]];
 const from=dir>0?pl.a:pl.b,to=dir>0?pl.b:pl.a;anim={seq,j:0,t0:performance.now(),from,to,h:pl.h,dir,i};
 if(dir>0&&from.i>=0&&!from.air)bounce(from.i)}
function step(now){const A=anim,[k,ms]=A.seq[A.j],u=Math.min(1,(now-A.t0)/Math.max(1,ms));
 if(k==='air'){SH.style.opacity=0;const x=A.from.x+(A.to.x-A.from.x)*u,y=A.from.y+(A.to.y-A.from.y)*u-4*A.h*u*(1-u);
   place(x,y,A.dir<0?'05':u<.22?'04':u<.55?'05':u<.82?'06':'07')}
 else{const p=(k==='08'||k==='09')?A.to:A.from;place(p.x,p.y,k);shadow(p,.7)}
 if(u>=1){A.j++;A.t0=now;if(A.seq[A.j]&&A.seq[A.j][0]==='08'&&A.to.i>=0)bounce(A.to.i);
  if(A.j>=A.seq.length){c=A.i+A.dir;anim=null;if(A.dir<0){place(P[c].x,P[c].y,'09');shadow(P[c],.7)}}}}
function tick(now){
  // 이 섹션 안에서의 스크롤 진행도(0~1)
  const top = sec.getBoundingClientRect().top + scrollY, m = sec.offsetHeight - innerHeight;
  const p = Math.min(1, Math.max(0, (scrollY - top) / m));
  const T=Math.round(p*H);
  if(!anim){if(T>c&&c<H)play(c,1,T-c>2);else if(T<c&&c>0)play(c,-1,true)}
  if(anim)step(now);
  R.style.visibility=(c===0&&!anim)?'hidden':'visible';if(c===0&&!anim)SH.style.opacity=0;
  requestAnimationFrame(tick)}
requestAnimationFrame(tick);
}
