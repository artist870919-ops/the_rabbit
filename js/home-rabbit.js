/* Hatched by Jihyun · 로고 옆 토끼 호버 */
(()=>{const a=document.querySelector('.site-nav .home');if(!a)return;const r=a.querySelector('i');
const r8=document.createElement('i'),r3=document.createElement('i');r8.className='f8';r3.className='f3';r8.style.opacity=r3.style.opacity=0;a.append(r8,r3);
const all=[r,r8,r3];const show=(el,tf)=>all.forEach(x=>{x.style.opacity=x===el?1:0;x.style.transform=tf});
let busy=false;const T=(f,ms)=>new Promise(ok=>setTimeout(()=>{f();ok()},ms));
async function hop(){if(busy)return;busy=true;
  await T(()=>show(r8,'none'),0);
  await T(()=>show(r3,'translate(-1px,-1px)'),300);
  await T(()=>show(r,'translate(-3px,-5px)'),260);
  await T(()=>show(r,'none'),430);
  await T(()=>{busy=false},650);}
a.addEventListener('mouseenter',hop);a.addEventListener('focus',hop);})();
