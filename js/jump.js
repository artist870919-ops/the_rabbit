/* Hatched by Jihyun · 메뉴와 TOP 버튼으로 이동 */
(() => {
  const root = document.documentElement, IDS = ['rabbit', 'about', 'works', 'footer'];
  const at = id => id === 'footer' ? (window.FOOT_JUMP ? window.FOOT_JUMP() : root.scrollHeight - innerHeight)
    : Math.round(document.getElementById(id).getBoundingClientRect().top + scrollY) + 1;
  let t = 0;
  window.goTo = id => {
    window.NAV_JUMP = true; clearTimeout(t); t = setTimeout(() => window.NAV_JUMP = false, 400);
    if (window.INTRO_JUMP) window.INTRO_JUMP();
    scrollTo(0, at(id));
  };
  // 맨 위로: 알토끼 자리까지 부드럽게 올라간 뒤, 첫 화면의 '알로 되돌아가기'(intro.js rise)로 이어짐
  window.goTop = () => {
    const y = window.INTRO_JUMP ? document.getElementById('intro').offsetHeight - innerHeight : 0;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return scrollTo(0, 0);
    const wheel = () => { off(); };
    const off = () => { removeEventListener('wheel', wheel); removeEventListener('touchstart', wheel); clearInterval(iv); };
    const iv = setInterval(() => { if (scrollY <= y + 2) { off(); scrollTo(0, 0); } }, 50);
    addEventListener('wheel', wheel, { passive: true }); addEventListener('touchstart', wheel, { passive: true });
    scrollTo({ top: y, behavior: 'smooth' });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'), id = a && a.getAttribute('href').slice(1);
    if (IDS.includes(id) && document.getElementById(id)) { e.preventDefault(); window.goTo(id); }
  });
  addEventListener('load', () => { const id = location.hash.slice(1); if (IDS.includes(id) && document.getElementById(id)) requestAnimationFrame(() => window.goTo(id)); });
  // 스크롤 토끼 버튼: 푸터 위에선 숨김
  const foot = document.getElementById('footer'); if (!foot) return;
  const f = () => { const sb = document.getElementById('scrollbtn'); if (sb) sb.classList.toggle('hid', foot.getBoundingClientRect().top < innerHeight); };
  addEventListener('scroll', f, { passive: true }); addEventListener('resize', f); addEventListener('load', f);
})();
