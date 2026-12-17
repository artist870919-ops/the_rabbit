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
// 2026-12-17 지현: SELECTED WORKS 제목과 같은 '마스크 리빌'(단어별로 보이지 않는 창 아래에서 위로 올라옴, 1초, 단어마다 0.06초 차)
{ const svg = sec.querySelector('.h01-type'), NS = 'http://www.w3.org/2000/svg', L = window.H01_DATA.L;
  const ORDER = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,64,65,66,67,68,69,36,37,38,39,40,41,42,43,44,45,46,70,71,72,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63];
  // 2026-12-17 지현: 단어별 아래→위 대신 '줄 단위로 위에서 살짝 떨어지기'(작은 so that·and·쉼표·마침표는 그 줄과 함께)
  const lineOf = i => L[i].line || (i <= 69 ? 2 : 3);
  const lines = [[], [], []]; for (const i of ORDER) lines[lineOf(i) - 1].push(i);
  lines.forEach((w, k) => {
    const ps = w.map(i => svg.querySelector(`.l[data-i="${i}"]`));
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'wr drop');
    g.style.setProperty('--d', (k * 0.16).toFixed(2) + 's');
    ps[0].before(g); ps.forEach(p => g.appendChild(p));
    const og = document.createElementNS(NS, 'g'); og.setAttribute('class', 'lh'); og.dataset.k = k; g.before(og); og.appendChild(g);
  });
  // 화면 85% 선을 넘으면 올라오고, 아래로 다시 빠지면 되감기 (SELECTED WORKS와 같은 규칙)
  const chk = () => { const r = svg.getBoundingClientRect(); const top = r.top + 330 * (r.height / 900);
    if (top < innerHeight * .85) svg.classList.add('in'); else if (top > innerHeight) svg.classList.remove('in'); };
  addEventListener('scroll', chk, { passive: true }); addEventListener('resize', chk); requestAnimationFrame(chk); }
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
let c=0,anim=null,prevY=scrollY;
// 2026-12-17 지현 "한 번에 두 번 점프" / "두 번에 세 번" → 비교 버튼(오른쪽 아래). 스크롤 한 단계마다 토끼가 몇 번 연달아 뛸지.
// 1 = 지금(한 번에 1번) / 2 = 한 번에 2번 / 3 = 두 번에 3번(2번·1번 번갈아). 한 단계에 필요한 스크롤 양은 그대로라 섹션 길이가 그만큼 짧아짐
const MODES = { 1: [1], 2: [2], 3: [2, 1] };
let MODE = 2, B = [0];   // 지현 확정: 한 번에 2번(비교 버튼 지움)
function mkB(){ B = [0]; let k = 0; const pat = MODES[MODE]; while (B[B.length - 1] < H) B.push(Math.min(H, B[B.length - 1] + pat[k++ % pat.length]));
  sec.style.height = (100 + (B.length - 1) * 400 / H) + 'vh'; }
mkB();
// 2026-12-17 지현 줄 간격 86 확정(피그마 원래 80/79 → 가운데 줄 고정, 첫 줄 6px 위·셋째 줄 7px 아래). 토끼가 밟는 첫 줄 점도 같이 올라감
const LH_DY = [-6, 0, 7], P0 = P.map(q => q.y);
function applyLH(){ sec.querySelectorAll('.h01-type g.lh').forEach(g => g.setAttribute('transform', `translate(0,${LH_DY[+g.dataset.k]})`));
  P.forEach((q, j) => { q.y = P0[j] + (P0[j] < 420 ? LH_DY[0] : P0[j] < 500 ? LH_DY[1] : LH_DY[2]); }); }
applyLH();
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
  const T=B[Math.round(p*(B.length-1))];
  // 2026-12-17 지현: 토끼가 끝(왼쪽 밖)까지 다 가기 전엔 화면이 다음 섹션으로 내려가지 않게 이 섹션 끝에서 붙잡아 둠
  const endY = top + m, hold = c < H || !!anim;
  window.SCROLL_CAP = () => hold ? endY : null;            // js/smooth-scroll.js가 휠 목표를 여기까지로 자름
  if (hold && scrollY > endY + 1 && prevY <= endY + 1) scrollTo(0, endY);   // 터치·키보드·스크롤바로 넘어갈 때
  prevY = scrollY;
  if(!anim){if(T>c&&c<H)play(c,1,T-c>2);else if(T<c&&c>0)play(c,-1,true)}
  if(anim)step(now);
  R.style.visibility=(c===0&&!anim)?'hidden':'visible';if(c===0&&!anim)SH.style.opacity=0;
  requestAnimationFrame(tick)}
requestAnimationFrame(tick);
}
