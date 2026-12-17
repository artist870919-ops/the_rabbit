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
 ph.style.display=k==='g'?'none':'flex';
 if(k==='g'){n=0;imgs[0].classList.add('on');tm=setInterval(()=>{imgs[n].classList.remove('on');n=1-n;imgs[n].classList.add('on')},1600)}}
sec.querySelectorAll('.hit,.z').forEach(z=>{const k=z.dataset.k;
 z.addEventListener('mouseenter',()=>show(k));z.addEventListener('mouseleave',()=>show(pin));
 z.addEventListener('click',()=>{pin=pin===k?null:k;show(pin||k)})});
}
