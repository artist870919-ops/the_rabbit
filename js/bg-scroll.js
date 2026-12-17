/* =========================================================
   스크롤 배경색 전환 (2026-12-16 지현 확정, 메인·상세페이지 공통)
   회색 ↔ 버건디가 바뀌는 곳에 경계선을 두지 않고,
   화면 전체 배경색이 스크롤에 따라 한꺼번에 서서히 바뀐다.

   쓰는 법: 섹션마다 data-bg="gray" 또는 data-bg="burgundy".
   다음 섹션의 윗변이 화면 아래에서 80% 지점 → 20% 지점까지 올라오는 동안
   (화면 높이의 60%만큼 스크롤) 색이 부드럽게 넘어간다.
   메뉴 글자색도 같이 바뀜: 회색 배경 = 버건디 글자 / 버건디 배경 = 회색 글자.

   첫 화면(intro)은 알이 떨어지는 애니메이션이 직접 색을 칠하므로
   BG.owner()가 true인 동안엔 이 파일이 손대지 않는다.
   ========================================================= */
(function () {
  const C = { gray: [182, 182, 182], burgundy: [129, 23, 28] };
  const START = 0.8, END = 0.2;   // 화면 높이 비율
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const smooth = t => t * t * (3 - 2 * t);
  const root = document.documentElement;

  const BG = {
    owner: () => false,
    // rgb 배열로 칠함. 메뉴 글자색은 '버건디 정도'로 반대색을 섞음
    paint(rgb) {
      const css = `rgb(${rgb.map(Math.round).join(',')})`;
      document.body.style.background = css; root.style.background = css; root.style.setProperty('--page-bg', css);   // 메뉴바 띠도 같은 색(12-17)
      const b = Math.max(0, Math.min(1, (182 - rgb[0]) / (182 - 129)));   // 0 회색 ~ 1 버건디
      root.style.setProperty('--nav-color', `rgb(${mix(C.burgundy, C.gray, b).map(Math.round).join(',')})`);
    },
    update() {
      if (BG.owner()) return;
      const secs = [...document.querySelectorAll('[data-bg]')];
      if (!secs.length) return;
      const vh = innerHeight, y = scrollY;
      let col = C[secs[0].dataset.bg];
      for (let i = 1; i < secs.length; i++) {
        const top = secs[i].getBoundingClientRect().top + y;
        // 섹션마다 data-bg-from/to로 구간을 바꿀 수 있음(2026-12-17: ABOUT 아래 버건디 연장 구간은 ABOUT 화면이 가리고 있는 동안 미리 바뀜)
        const S0 = +(secs[i].dataset.bgFrom || START), S1 = +(secs[i].dataset.bgTo || END);
        const t = (y - (top - S0 * vh)) / ((S0 - S1) * vh);
        col = mix(col, C[secs[i].dataset.bg], smooth(Math.max(0, Math.min(1, t))));
      }
      BG.paint(col);
    }
  };
  window.BG = BG;
  addEventListener('scroll', BG.update, { passive: true });
  addEventListener('resize', BG.update);
  addEventListener('load', BG.update);
})();
