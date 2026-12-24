/* Hatched by Jihyun · 부드러운 스크롤 */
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
    const floor = window.SCROLL_FLOOR ? window.SCROLL_FLOOR() : 0;   // 첫 화면: 알토끼 자리(sections/intro/intro.js)
    target = Math.max(floor, Math.min(max(), target + d * WHEEL));
    // 붙잡아 둘 자리들(header01: 토끼가 다 갈 때까지 / ABOUT: 도착하면 잠깐 멈춤)
    const caps = [window.SCROLL_CAP, ...(window.SCROLL_CAPS || [])].map(f => f && f()).filter(c => c != null && cur <= c + 1 && target > c);
    if (caps.length) target = Math.min(...caps);
    if (!run) { run = true; t0 = performance.now(); requestAnimationFrame(loop); }
  }, { passive: false });
}
}
