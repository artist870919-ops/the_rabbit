/* Hatched by Jihyun · 스크롤에 따라 배경색(회색, 버건디)이 바뀜 */
(function () {
  const C = { gray: [182, 182, 182], burgundy: [129, 23, 28], foot: [142, 176, 172] };
  const N = { gray: C.burgundy, burgundy: C.gray, foot: C.burgundy };   // 그 배경 위 메뉴 글자색
  const START = 0.8, END = 0.2;   // 화면 높이 비율
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const smooth = t => t * t * (3 - 2 * t);
  const root = document.documentElement;
  const layer = document.createElement('div');
  layer.id = 'pagebg'; layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText = 'position:fixed;left:0;right:0;top:-20vh;height:140vh;z-index:-1;pointer-events:none;will-change:transform';
  document.body.prepend(layer); document.body.style.background = 'transparent';

  const BG = {
    owner: () => false,
    // rgb 배열로 칠함. 메뉴 글자색은 '버건디 정도'로 반대색을 섞음
    paint(rgb, navc) {
      const css = `rgb(${rgb.map(Math.round).join(',')})`;
      layer.style.background = css; root.style.background = css; root.style.setProperty('--page-bg', css);
      root.style.setProperty('--bur-k', Math.max(0, Math.min(1, (182 - rgb[0]) / (182 - 129))).toFixed(3));   // 버건디 정도(rabbit.css의 위쪽 진한 그라데이션이 회색에선 사라지게)
      const b = navc ? 0 : Math.max(0, Math.min(1, (182 - rgb[0]) / (182 - 129)));   // 0 회색 ~ 1 버건디
      const n = `rgb(${(navc || mix(C.burgundy, C.gray, b)).map(Math.round).join(',')})`;
      root.style.setProperty('--nav-color', n);
      root.style.setProperty('--nav0', n);
      root.style.setProperty('--navon', n);
    },
    update() {
      if (BG.owner()) return;
      const secs = [...document.querySelectorAll('[data-bg]')];
      if (!secs.length) return;
      const vh = innerHeight, y = scrollY;
      let col = C[secs[0].dataset.bg], nav = N[secs[0].dataset.bg];
      for (let i = 1; i < secs.length; i++) {
        const top = secs[i].getBoundingClientRect().top + y;
        const S0 = +(secs[i].dataset.bgFrom || START), S1 = +(secs[i].dataset.bgTo || END);
        const t = (y - (top - S0 * vh)) / ((S0 - S1) * vh);
        const e = smooth(Math.max(0, Math.min(1, t)));
        col = mix(col, C[secs[i].dataset.bg], e); nav = mix(nav, N[secs[i].dataset.bg], e);
      }
      BG.paint(col, nav);
    }
  };
  window.BG = BG;
  addEventListener('scroll', BG.update, { passive: true });
  addEventListener('resize', BG.update);
  addEventListener('load', BG.update);
})();
