/* Hatched by Jihyun · 푸터: 지나가는 글자와 도는 토끼 */
(()=>{
const F=10,STEP=110,TURN=16000;           // 그림 10컷, 컷당 0.11초, 바깥 원 한 바퀴 16초
const N=12,SIZE=108,R=276;
const foot=document.getElementById('footer');
const A=foot.querySelector('.ln.a'),B=foot.querySelector('.ln.b');
const info=foot.querySelector('.info'),RISE=.06;
const rings=[],r=[];
const ring=(where,list)=>{const e=document.createElement('div');e.className='ring';e.setAttribute('aria-hidden','true');e.style.setProperty('--s',SIZE);e.style.setProperty('--r',R);where(e);rings.push(e);
  for(const i of list){const k=document.createElement('i');e.appendChild(k);r.push([k,i])}return e};
const all=[...Array(N).keys()];
ring(e=>A.before(e),all);                                         // 글자 뒤: 열두 마리 전부
const half=document.createElement('div');half.className='half';A.after(half);
ring(e=>half.appendChild(e),all);                                 // 윗줄 앞·아랫줄 뒤: 같은 토끼를 한 번 더, 오른쪽 절반만 → 윗줄은 왼쪽 토끼가 글자 아래, 오른쪽 토끼가 글자 위
const low=document.createElement('div');low.className='half low';B.after(low);
ring(e=>low.appendChild(e),all);
r.forEach(([e,i])=>e.style.transform=`rotate(${i*360/N}deg) scaleX(-1)`);      // 반대로 도니까 토끼도 좌우로 뒤집음
const GAP=34,HEAD=0,DONE=.97,EARLY=.85;
// 푸터가 다 올라오면 마지막 화면(.pin)이 잠깐 멈추고, .run 높이만큼 더 스크롤하는 동안 글이 마저 지나감
const pin=document.querySelector('.foot-pin'),run=document.querySelector('.foot-run');
const fit=()=>pin.style.top=Math.min(0,innerHeight-pin.offsetHeight)+'px';
new ResizeObserver(fit).observe(pin);addEventListener('resize',fit);fit();
let seen=false,last=-1,q=null;
window.FOOT_JUMP=()=>{q=0;return Math.round(document.documentElement.scrollHeight-innerHeight-(1-(HEAD+DONE)/2)*(run.offsetHeight+foot.offsetHeight*EARLY))};
const target=()=>{                       // 토끼 원이 보이기 시작하는 순간 0 → 맨 끝 1
  const left=document.documentElement.scrollHeight-innerHeight-scrollY;
  return Math.max(0,Math.min(1,1-left/(run.offsetHeight+foot.offsetHeight*EARLY)))};
function lines(){
  const W=innerWidth,H=innerHeight,u=Math.min(W/1920,H/900),s=2*(q-HEAD)/(DONE-HEAD)-1;
  // 두 줄이 가운데 정렬되는 순간(s=0)을 멈추지 않고 3분의 1 속도로 천천히 지나감, 나머지 구간은 거의 일정한 속도
  const p=.5+.5*(1.17*s-.17*Math.tanh(s/.2)/Math.tanh(5));
  const a=W-(W+A.offsetWidth)*p,b=(W+B.offsetWidth)*p-B.offsetWidth;      // 왼쪽 끝 위치: 윗줄 오른쪽 밖→왼쪽 밖, 아랫줄 왼쪽 밖→오른쪽 밖
  A.style.transform=`translate(${a}px,-50%) translateY(${-GAP*u}px)`;
  B.style.transform=`translate(${b}px,-50%) translateY(${GAP*u}px)`;
  info.classList.toggle('on',foot.getBoundingClientRect().top<=H*RISE);
}
function draw(t){
  const f=Math.floor(t/STEP);
  if(f!==last){last=f;r.forEach(([e,i])=>e.style.backgroundPosition=((f+i)%F)*100/(F-1)+'% 0')}
  const g=`rotate(${-(t%TURN)/TURN*360}deg)`;rings.forEach(e=>e.style.transform=g);
  const w=target();q=q===null?w:q+(w-q)*(w===0||w===1?.2:.1);if(Math.abs(w-q)<.0005)q=w;lines();
  if(seen)requestAnimationFrame(draw);
}
new IntersectionObserver(e=>{const on=e[e.length-1].isIntersecting;if(on&&!seen){seen=true;requestAnimationFrame(draw)}else seen=on}).observe(foot);
q=target();lines();q=null;
document.getElementById('totop').addEventListener('click',e=>{e.preventDefault();window.goTop()});
})();
