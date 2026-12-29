/* Hatched by Jihyun · 노트북 화면: 글자 크기와 Gallery 사진 자리 */
(()=>{
const R=document.documentElement,det=/\/detail\//.test(location.pathname);
const set=()=>{const w=R.clientWidth||innerWidth,kw=w/1920,kn=det?kw:Math.min(innerWidth/1920,innerHeight/900);
 const cap=1.6,zn=Math.min(1/kn,cap),zw=Math.min(1/kw,cap);
 const p=(n,v)=>R.style.setProperty(n,v);
 p('--zw',zw);p('--zn',zn);
 p('--rm',Math.max(1,13*zn/16));p('--rs',Math.max(1,12*zn/14));   // 메뉴·하위 메뉴가 원래보다 커진 비율
 p('--r16',Math.max(1,12*zw/16));p('--r15',Math.max(1,12*zw/15));p('--r14',Math.max(1,12*zw/14));p('--r13',Math.max(1,12*zw/13));
 // 갤러리: 글이 커진 만큼 첫 사진을 비율 그대로 줄이고(오른쪽 끝 고정), 사진 밑 글이 길어진 만큼 다음 줄을 내림. 사진끼리·글과 사진은 늘 떨어져 있음
 const zg=Math.min(1/kw,2),g=Math.max(1,12*zg/16);p('--g16',g);p('--g15',Math.max(1,12*zg/15));p('--g13',Math.max(1,12*zg/13));
 const X=Math.max(649,9+467*g+40),w1=1908-X,h1=720*w1/1259,b1=344+h1,gap=92.5+111.5*g,y2=b1+gap,y3=y2+584+gap;
 p('--bx',X-649+'px');p('--by',b1-1064+'px');p('--gy',y3-2056+'px');
 window.LAP={card:Math.max(1,12*zw/14),W:[[X,344,w1,h1],[12,y2,944,584],[964,y2,944,584],[12,y3,1175,720],[1195,y3,713,720]],G:y3-20,H:y3+720+75+111.5*g,look:Math.max(1377,964+240+108*g+62)};
 R.classList.toggle('lap',12/kw>13);   // 그림 속 글자를 진짜 글자로 바꾸는 폭(1772 아래)
 nav();place()};
// 메뉴 사이 간격도 글자가 커진 만큼 같이 벌림(Home 자리는 그대로). 하위 메뉴는 부모 메뉴 밑에 맞춤
const nav=()=>{const rm=+getComputedStyle(R).getPropertyValue('--rm'),rs=+getComputedStyle(R).getPropertyValue('--rs');
 document.querySelectorAll('.site-nav .m,.site-nav .s,#menu a,.sub a').forEach(a=>{
  if(!a._l){const n=s=>+(s.match(/[\d.]+(?=px|\)$)/)||[])[0];a._l=[n(a.style.left),a.style.top?n(a.style.top):0]}
  const sub=a.matches('.s,.sub a'),u=v=>det?`calc(var(--u)*${v.toFixed(2)})`:v.toFixed(2)+'px',L=a._l[0]-(sub?8:0);
  a.style.left=u(237+(L-237)*rm+(sub?8:0));if(sub)a.style.top=u(38+(rm-1)*3+(a._l[1]-38)*rs)})};
// 사진 다섯 장과 밑 글 자리(배경 그림 한 장에서 사진 부분만 잘라 씀)
const place=()=>{const ph=[...document.querySelectorAll('.lph')].reverse(),cp=document.querySelectorAll('.lcap');
 ph.forEach((d,i)=>{const r=LAP.W[i],f=r[2]/[1259,944,944,1175,713][i];d.style.cssText=`left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px;background-size:${1920*f}px ${3152*f}px;background-position:${-d._b[0]*f}px ${-d._b[1]*f}px`;
  cp[i].style.left=r[0]+'px';cp[i].style.top=r[1]+r[3]+18+'px'})};
set();addEventListener('resize',set);document.addEventListener('DOMContentLoaded',nav);
/* 갤러리 사진 밑 글: 노트북 폭에서만 그림 속 글자 대신 진짜 글자 */
document.addEventListener('DOMContentLoaded',()=>{const st=document.getElementById('sw-st');if(st){
 const K=['Web Design','Event Page Design','Banner Design','Motion Graphic','Ad Film'];
 const B=[[649,344],[12,1268],[964,1268],[12,2056],[1195,2056]];LAP.W.forEach((r,i)=>{const d=document.createElement('div');d.className='lph';d._b=B[i];st.prepend(d)});
 [['Medongaule Garden','2026 · Personal',0,649,1083],['ZARA Timeless','2026 · Personal',1,12,1870],['Innisfree','2026 · Team of 3',4,964,1870],['H&M Home','2026 · Personal',3,12,2794],['Dewytree','2026 · Personal',2,1195,2794]].forEach(([n,y,k,x,t],i)=>{
  const d=document.createElement('div');d.className='lcap'+(i>2?' end':'');d.setAttribute('aria-hidden','true');d.style.cssText=`left:${x}px;top:${t}px`;
  const p=(c,s)=>{const e=document.createElement('span');e.className=c;e.textContent=s;return e};
  const l=p('l','');l.append(p('n',n),p('y',y));const r=p('k','');K.forEach((s,j)=>r.append(p(j===k?'on':'',s)));d.append(l,r);st.insertBefore(d,document.getElementById('sw-pvs'))});place()}
 const ab=document.querySelector('#about .ab-st');if(ab){
  [['THE LEAP',956,112],['FIRST HOP',649,225],['STILLNESS',1198,225],['GROUNDING',349,371],['NESTING',1486,371]].forEach(([s,x,t])=>{const e=document.createElement('span');e.className='llb';e.textContent=s;e.setAttribute('aria-hidden','true');e.style.cssText=`left:${x}px;top:${t}px`;ab.insertBefore(e,ab.querySelector('.z'))});
  const e=document.createElement('span');e.className='lsm';e.textContent='Some things take time to hatch.';ab.insertBefore(e,ab.querySelector('.ab-egg'))}
});

const line=()=>{const q=s=>document.querySelector(s),y=e=>{const p=document.createElement('span');p.style.cssText='display:inline-block;width:0;height:0';e.append(p);const v=p.getBoundingClientRect().bottom;p.remove();return v};
 const m=q('.site-nav .m,#menu a');if(!m)return;const y0=y(m);
 ['.site-nav .logo,#logo','.site-nav .contact,#contact'].forEach(s=>{const e=q(s);if(!e)return;e.style.translate='none';const k=e.getBoundingClientRect().height/e.offsetHeight||1;e.style.translate='0 '+((y0-y(e))/k).toFixed(3)+'px'})};
addEventListener('resize',()=>requestAnimationFrame(line));addEventListener('DOMContentLoaded',()=>{requestAnimationFrame(line);document.fonts&&document.fonts.ready.then(line)});addEventListener('load',line);
})();
