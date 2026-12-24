/* Hatched by Jihyun · Web, Motion 메뉴 펼침 */
(()=>{const nav=document.querySelector('.site-nav');if(!nav)return;
const P={web:nav.querySelector('#mweb'),motion:nav.querySelector('#mmot')};
const S={web:[...nav.querySelectorAll('.s.w')],motion:[...nav.querySelectorAll('.s.mo')]};
let cur=null,tm=0;
const show=k=>{clearTimeout(tm);if(cur===k)return;cur=k;nav.classList.toggle('subopen',!!k);for(const n in S){const on=n===k;S[n].forEach(a=>a.classList.toggle('open',on));P[n].classList.toggle('par',on);if(on&&window.navScramble)S[n].forEach(a=>window.navScramble(a))}};
const hide=()=>{clearTimeout(tm);tm=setTimeout(()=>show(null),250)};
for(const k in P){P[k].addEventListener('mouseenter',()=>show(k));P[k].addEventListener('mouseleave',hide);
 P[k].addEventListener('click',e=>{e.preventDefault();cur===k?show(null):show(k)});
 S[k].forEach(a=>{a.addEventListener('mouseenter',()=>show(k));a.addEventListener('mouseleave',hide)})}
nav.querySelectorAll('.m:not(.p)').forEach(a=>a.addEventListener('mouseenter',()=>show(null)));
nav.querySelectorAll('.s.soon').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
document.addEventListener('click',e=>{if(!e.target.closest('.site-nav'))show(null)});})();
(()=>{const g=document.getElementById('mwork'),w=document.getElementById('works'),f=document.getElementById('footer');if(!g||!w)return;
const up=()=>{const h=innerHeight/2,on=w.getBoundingClientRect().top<=h&&(!f||f.getBoundingClientRect().top>h);
 if(on===g.classList.contains('on'))return;g.classList.toggle('on',on);on?g.setAttribute('aria-current','true'):g.removeAttribute('aria-current')};
addEventListener('scroll',up,{passive:true});addEventListener('resize',up);addEventListener('load',up);up()})();
