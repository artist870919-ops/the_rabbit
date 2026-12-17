/* =========================================================
   부드러운 스크롤(2026-12-17 지현 "스크롤이 너무 안 스무스해")
   마우스 휠 한 칸에 화면이 '툭' 점프하던 것을, 목표 위치까지 미끄러지듯 따라가게 함(관성 스크롤, Lenis 방식).
   - 첫 화면(알 낙하 전·떨어지는 중·올라가는 중)은 intro.js가 휠을 직접 다루므로 건드리지 않음.
   - 다른 코드가 scrollTo로 위치를 바꾸면(알 낙하, 목차 클릭 등) 그 위치를 따라감.
   - 터치·키보드·스크롤바는 브라우저 기본 그대로. 움직임 줄이기 설정이면 꺼짐.
   ========================================================= */
{
const EASE = 9;          // 따라가는 빠르기(클수록 빨리 멈춤). 9 ≈ 약 0.5초에 거의 도착
const WHEEL = 1;         // 휠 한 번의 거리 배율
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) {
  let target = scrollY, cur = scrollY, last = scrollY, run = false, t0 = 0;
  const max = () => document.documentElement.scrollHeight - innerHeight;
  const free = () => (window.INTRO_FREE ? window.INTRO_FREE() : true) && document.documentElement.style.overflow !== 'hidden';
  function loop(now) {
    if (Math.abs(scrollY - last) > 1.5 || !free()) { run = false; target = cur = last = scrollY; return; }  // 다른 코드가 옮김 → 따라감
    const dt = Math.min(64, now - t0) / 1000; t0 = now;
    cur += (target - cur) * (1 - Math.exp(-EASE * dt));
    if (Math.abs(target - cur) < 0.4) cur = target;
    scrollTo(0, cur); last = scrollY;
    if (cur !== target) requestAnimationFrame(loop); else run = false;
  }
  addEventListener('wheel', e => {
    if (e.ctrlKey || !free()) return;                       // 확대(ctrl+휠)·첫 화면은 기본 동작
    e.preventDefault();
    if (!run) target = cur = last = scrollY;
    const d = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
    target = Math.max(0, Math.min(max(), target + d * WHEEL));
    // 붙잡아 둘 자리들(header01: 토끼가 다 갈 때까지 / ABOUT: 도착하면 잠깐 멈춤)
    const caps = [window.SCROLL_CAP, ...(window.SCROLL_CAPS || [])].map(f => f && f()).filter(c => c != null && cur <= c + 1 && target > c);
    if (caps.length) target = Math.min(...caps);
    if (!run) { run = true; t0 = performance.now(); requestAnimationFrame(loop); }
  }, { passive: false });
}
}
