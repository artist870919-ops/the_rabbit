/* Hatched by Jihyun · 메뉴 글자 스크램블 효과 */
(function () {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const UP = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', LO = 'abcdefghijklmnopqrstuvwxyz';
  const TICK = 45, TOTAL = 780;

  // 1920 기준 좌표 → 화면 크기에 맞춰 축소(섹션 무대와 같은 비율·같은 가운데 정렬)
  function fit() {
    const k = Math.min(innerWidth / 1920, innerHeight / 900);
    nav.style.transform = `translate(${(innerWidth - 1920 * k) / 2}px,0) scale(${k})`;
  }
  addEventListener('resize', fit); fit();

  function scramble(a) {
    const text = a.dataset.text;
    clearInterval(a._iv);
    if (reduce) { a.textContent = text; return; }
    const n = text.length, start = performance.now();
    const tick = () => {
      const q = (performance.now() - start) / TOTAL, fixed = Math.floor(q * (n + 1));
      if (q >= 1) { a.textContent = text; clearInterval(a._iv); return; }
      let s = '';
      for (let j = 0; j < n; j++) {
        const c = text[j];
        if (j < fixed || !/[A-Za-z]/.test(c)) s += c;              // 띄어쓰기·&·기호는 그대로
        else s += (c === c.toUpperCase() ? UP : LO)[Math.random() * 26 | 0];  // 대·소문자 모양 유지
      }
      a.textContent = s;
    };
    a._iv = setInterval(tick, TICK); tick();
  }

  const links = [...nav.querySelectorAll('a:not(.home)')];
  links.forEach(a => {
    a.dataset.text = a.textContent;
    a.setAttribute('aria-label', a.textContent);   // 화면 읽기 프로그램은 바뀌는 글자 대신 원래 이름을 읽음
    a.addEventListener('mouseenter', () => scramble(a));
    a.addEventListener('focus', () => scramble(a));
  });
  // 처음 열릴 때 메뉴 전체
  const first = () => links.forEach(scramble);
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', first); else first();
  const dds = [...nav.querySelectorAll('.dd')];
  const closeAll = except => dds.forEach(d => { if (d !== except) d.classList.remove('open'); });
  dds.forEach(d => {
    const subs = [...d.querySelectorAll('.sub a')];
    d.addEventListener('mouseenter', () => subs.forEach(scramble));
    d.querySelector('.cat').addEventListener('click', e => {
      e.preventDefault(); closeAll(d);
      if (d.classList.toggle('open')) subs.forEach(scramble);
    });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.dd')) closeAll(); });
  window.navScramble = scramble;
})();
