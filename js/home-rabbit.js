/* 12-17 홈 버튼 달리는 토끼 실루엣: 마우스를 올리면 깡총 한 번(08 웅크림 → 03 박차기 → 05 체공·착지)
   12-17 지현 "토끼가 움찔거려": 그림(mask)을 바꿔 끼울 때 새 그림이 늦게 떠서 한 프레임 비던 것 →
   세 장을 처음부터 겹쳐 두고 보이는 것만 바꿈(빈 프레임 없음) */
(()=>{const a=document.querySelector('.site-nav .home');if(!a)return;const r=a.querySelector('i');
const r8=document.createElement('i'),r3=document.createElement('i');r8.className='f8';r3.className='f3';r8.style.opacity=r3.style.opacity=0;a.append(r8,r3);
const all=[r,r8,r3];const show=(el,tf)=>all.forEach(x=>{x.style.opacity=x===el?1:0;x.style.transform=tf});
let busy=false;const T=(f,ms)=>new Promise(ok=>setTimeout(()=>{f();ok()},ms));
async function hop(){if(busy)return;busy=true;   // 12-17 지현 "훨씬 천천히" → 약 2.5배 느리게(전체 약 1.6초)
  await T(()=>show(r8,'none'),0);
  await T(()=>show(r3,'translate(-1px,-1px)'),300);
  await T(()=>show(r,'translate(-3px,-5px)'),260);
  await T(()=>show(r,'none'),430);
  await T(()=>{busy=false},650);}
a.addEventListener('mouseenter',hop);a.addEventListener('focus',hop);})();
