/* =========================================================
   섹션 1. 첫 화면 → 헤더 (시안 5UhvPKFWfSA8PKpCGUP1oG 의 스크립트 그대로)
   흐름: 큰 알 흔들림 + 손그림 금 자람 → 휠 세 번쯤 굴리면 큰 알만 중력처럼 떨어짐
   → 문장이 줄마다 벌어졌다 닫힘 → 배경 회색→버건디 → 착지(반동 2번) → 바로 부화 12장
   → 툴 라벨 7개 점이 별똥별처럼 날아가 스크램블. 위로 스크롤하면 첫 화면으로 되돌아감.
   필요: intro-parts.js(글자 SVG), js/bg-scroll.js(BG)
   ========================================================= */
const IMG = 'img/intro/';
{
const frame = document.getElementById('frame');
const world = document.getElementById('world');
const drop = document.getElementById('drop');
const pens = drop.querySelectorAll('.pen');
const hdr = document.getElementById('hdr');
const type = document.getElementById('type');
const big = document.getElementById('big');
const shadow = document.getElementById('shadow');
const FW = 1920, FH = 900;

// 작은 알(자는 토끼) 두 개: 글자 아래 층
PARTS.eggs.forEach(p => {
  const d = document.createElement('div');
  d.className = 'e';
  Object.assign(d.style, {left: p.x + 'px', top: p.y + 'px', width: p.w + 'px', height: p.h + 'px'});
  // 지현 12-17: 알 속 토끼도 알과 따로 아주 미묘하게(숨쉬기 + 알 흔들릴 때 반 박자 늦게 따라옴)
  const sv = p.svg.replace(/(<svg[^>]*>)([\s\S]*?)(<path[^>]*stroke-width[^>]*>)/, '$1<g class="sway"><g class="bun">$2</g></g>$3');
  d.innerHTML = `<div class="shake">${sv}</div>`;
  d.querySelector('svg').setAttribute('aria-hidden', 'true');
  frame.insertBefore(d, type);
  p.el = d;
});
// 글자 33개: 피그마 위치 그대로
const items = PARTS.letters.map(p => {
  const d = document.createElement('div');
  d.className = 'l';
  Object.assign(d.style, {left: p.x + 'px', top: p.y + 'px', width: p.w + 'px', height: p.h + 'px'});
  d.innerHTML = `<div class="in">${p.svg}</div>`;
  d.querySelector('svg').setAttribute('aria-hidden', 'true');
  type.append(d);
  const cx = p.x + p.w / 2, cy = p.y + p.h / 2;
  const rel = (cx - FW / 2) / (FW / 2);
  return {el: d, in: d.firstElementChild, cx, cy, w: p.w, h: p.h,
          dir: Math.sign(rel) || 1, mag: 0.85 + Math.abs(rel) * 0.2,
          spin: ((p.x * 7 + p.y * 3) % 9 - 4) * 0.6, rx: 0, ry: 0};
});
const eggItems = PARTS.eggs.map(p => {
  const rel = (p.x + p.w / 2 - FW / 2) / (FW / 2);
  return {el: p.el, dir: Math.sign(rel), mag: 0.85 + Math.abs(rel) * 0.2};
});

let k = 1, ox = 0, oy = 0, p = 0, ez = 0, sc = 0, H0 = 900;
function fit() {
  k = Math.min(innerWidth / FW, innerHeight / FH);
  H0 = Math.max(FH, innerHeight / k);
  frame.style.height = H0 + 'px'; hdr.style.top = H0 + 'px'; hdr.style.height = H0 + 'px';
  world.style.height = 2 * H0 + 'px';
  world.style.transform = `translate(${-FW * k / 2}px, ${-H0 * k * sc}px) scale(${k})`;
  const r = frame.getBoundingClientRect(); ox = r.left; oy = r.top;
}
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

let mode = 2;           // 1 = 문장 전체 한 판 기울이기, 2 = 글자 들어올리기
let tx = 0, ty = 0;      // 1번: 판 기울기(정규화 -1~1)

function paint(it) {
  const sx = it.dir * it.mag * ez * FW * 0.62;
  const lift = mode === 2 ? it.lift : 0;
  it.in.style.transform = `translateX(${sx}px) rotate(${it.spin * ez}deg) translateY(${-16 * lift}px)`;
  it.in.style.filter = 'none';   // 지현: 들어올릴 때 생기던 번진 그림자 없앰(피그마 글자 그림자만 유지)
}
var shOff = 5;   // 비교용: 글자 그림자 거리(0=끔). 피그마 현재 4, 이전 6
function paintPlate() {
  const on = mode === 1 && p < 0.02;
  const nx = on ? tx : 0, ny = on ? ty : 0;
  type.style.transform = `rotateX(${-ny * 7}deg) rotateY(${nx * 7}deg)`;
  // 피그마 Group 42 그림자: 검정 25%, x4 y4, 블러 1 (지현 12-16 수정) (1번에선 마우스 반대쪽으로 최대 4px 더 밀림)
  type.style.filter = shOff ? `drop-shadow(${shOff - nx * 4}px ${shOff - ny * 4}px 1px rgba(0,0,0,.25))` : 'none';
}

if (!reduce) {
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const mx = (e.clientX - ox) / k, my = (e.clientY - oy) / k;
    if (mode === 1) {
      type.classList.add('on');
      tx = Math.max(-1, Math.min(1, (mx - FW / 2) / (FW / 2)));
      ty = Math.max(-1, Math.min(1, (my - 450) / 450));
      paintPlate();
    } else {
      // 2번: 포인터 가까운 글자만 최대 8px 떠오르고 그림자가 생김
      const R = 260;
      items.forEach(it => {
        const d = Math.hypot(mx - it.cx, my - it.cy);
        const was = it.lift;
        it.lift = d < R && p < 0.02 ? 1 - (d / R) * (d / R) : 0;
        it.in.classList.toggle('on', it.lift > was);
        paint(it);
      });
    }
  });
  document.documentElement.addEventListener('pointerleave', () => {
    tx = ty = 0; type.classList.remove('on'); paintPlate();
    items.forEach(it => { it.lift = 0; it.in.classList.remove('on'); paint(it); });
  });
}
items.forEach(it => it.lift = 0);

// (시안의 비교 버튼 제거) 마우스 효과는 mode 값으로 고름: 1 = 문장 한 판 기울기, 2 = 글자 들어올리기(시안 기본값, 지현 비교 중)

// 스크롤: 글자가 양옆으로 갈라지고 큰 알이 떨어짐
const note = {style: {}};   // 시안 안내 문구 자리(사이트에선 없음)

// ---- header_intro: 부화 12장 + 툴 라벨 7개 ----
const rab = document.getElementById('rab');
// ---- 지현 2026-12-16: 헤더 '알 토끼'(부화 토끼) 80% ----
// 시안 원래 값: 가로 183.4, left 868, top 481.4 (그림 367×765 → 껍데기 바닥 y863.7, 가운데 x959.7)
// 껍데기 바닥과 가운데는 그대로 두고 크기만 줄임. 떨어지는 알의 착지 크기·그림자·라벨 점선 출발점도 같은 비율로 따라감.
const RAB_K = 0.8;
const RAB_W0 = 183.4, RAB_CX = 868 + RAB_W0 / 2, RAB_BOTTOM = 481.4 + RAB_W0 * 765 / 367;
const rk = (v, c) => c + (v - c) * RAB_K;     // 바닥 가운데 기준으로 줄이기
Object.assign(rab.style, {left: rk(868, RAB_CX) + 'px', top: rk(481.4, RAB_BOTTOM) + 'px', width: RAB_W0 * RAB_K + 'px'});
{ const sh = document.getElementById('rsh');   // 그림자: 시안 x879.7 y836 160×50 → 가운데 그대로 80%
  Object.assign(sh.style, {left: (879.7 + 80 - 80 * RAB_K) + 'px', top: (836 + 25 - 25 * RAB_K) + 'px', width: 160 * RAB_K + 'px', height: 50 * RAB_K + 'px'}); }
// 라벨 점선 출발점(알 속)도 줄어든 알을 따라감: 각 선의 첫 점(M x y)만 옮김, 도착점(라벨 점)은 그대로
const fromEgg = d => d.replace(/^M ([\d.]+) ([\d.]+)/, (m, x, y) => `M ${rk(+x, RAB_CX).toFixed(2)} ${rk(+y, RAB_BOTTOM).toFixed(2)}`);
const SPD = .7;
// 지현 새 부화 12장(IMG_0562): 01 귀 → 02 눈까지 빼꼼 → 03 얼굴·앞발 → 04 눈 깜빡 → 05~07 몸 올라옴 → 08 깜빡 → 09~12 귀 움직임
const seq = [1,2,3,4,5,6,7,8,9,10,11,12];
const dur = [300,250,290,130,240,200,280,150,320,300,300,0].map(d => Math.round(d * SPD));
const pics = seq.map(n => { const im = new Image(); im.src = IMG + 'hatch_' + String(n).padStart(2, '0') + '.png'; im.alt = ''; rab.appendChild(im); return im; });
const imgs = seq.map(n => pics[n - 1]);
const P1 = 'M 959 657.6 C 962.5 645.1 971.8 616.8 981 603.6 C 992.5 587.1 1008.56 557.99 1023 539.6 C 1034 525.6 1057.5 499.77 1067 489.6';
const P2 = 'M 961.5 654.6 C 988 606.44 1130.2 505.71 1487 488.1';
const L = [
 ['FIGMA',795,597.6,790,611.6,null,'M 959 666.6 C 938.67 653.44 877.1 624.6 793.5 614.6'],
 ['PHOTOSHOP',453,518,447,517,null,'M 959 662.6 C 856.83 609.44 644 495 449.5 519'],
 ['ILLUSTRATOR',227,488.6,222,487.6,null,'M 959 657.1 C 845.5 570.6 540 415.9 226 489.1'],
 ['AFTER EFFECTS',1071,488.6,1065,487.6,null,P1],
 ['PREMIERE PRO',1490,489.6,1484,487.6,'pre',P2],
 ['HTML/CSS',1626,614.6,1694,612.6,null,'M 959 657.1 C 1073.17 630.27 1380.6 583.9 1697 613.1'],
 ['PROCREATE',227,784.6,222,799.6,null,'M 959 657.1 C 821.5 655.6 480.9 678.6 224.5 801']
];
const NS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(NS, 'svg'); svg.id = 'trail'; svg.setAttribute('viewBox', '0 0 1920 900'); hdr.insertBefore(svg, rab);
const mk = (d, attrs) => { const q = document.createElementNS(NS, 'path'); q.setAttribute('d', d); for (const a in attrs) q.setAttribute(a, attrs[a]); svg.appendChild(q); return q; };
const els = L.map(([t, x, y, dx, dy, c, d0], i) => {
  const d = fromEgg(d0);
  const l = document.createElement('div'); l.className = 'lb' + (c ? ' ' + c : ''); l.style.left = x + 'px'; l.style.top = y + 'px'; hdr.appendChild(l);
  const dot = document.createElement('div'); dot.className = 'dot'; hdr.appendChild(dot);
  const m = document.createElementNS(NS, 'mask'); m.id = 'hm' + i; m.setAttribute('maskUnits', 'userSpaceOnUse'); m.setAttribute('x', 0); m.setAttribute('y', 0); m.setAttribute('width', 1920); m.setAttribute('height', 900); svg.appendChild(m);
  const mp = document.createElementNS(NS, 'path'); mp.setAttribute('d', d); mp.setAttribute('stroke', '#fff'); mp.setAttribute('stroke-width', 6); mp.setAttribute('fill', 'none'); m.appendChild(mp);
  const dash = mk(d, {stroke: '#B6B6B6', 'stroke-width': 1, 'stroke-dasharray': '6 6', mask: 'url(#hm' + i + ')'});
  const len = dash.getTotalLength(); mp.style.strokeDasharray = len + ' ' + len;
  const tails = [90, 60, 36, 18].map((tl, j) => ({tl, p: mk(d, {stroke: '#F4F0EA', 'stroke-width': j < 2 ? 1 : 1.6, 'stroke-linecap': 'round', opacity: 0})}));
  const end = dash.getPointAtLength(len);
  return {t, l, d: dot, dx, dy, dash, mp, len, tails, ex: dx + 2 - end.x, ey: dy + 2 - end.y, run: 0};
});
const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
let timers = [];
const T = (f, ms) => timers.push(setTimeout(f, ms));
// 몸이 올라오는 02~07은 앞 컷 위로 0.09초 겹쳐 넘김(부드럽게), 깜빡임·귀 컷은 바로 바꿈
let shown = -1, xfT = 0;
function show(i) {
  clearTimeout(xfT);
  const prev = shown >= 0 ? imgs[shown] : null; shown = i;
  if (i < 0) { pics.forEach(im => { im.style.visibility = 'hidden'; im.style.transition = 'none'; im.style.opacity = 1; }); return; }
  const im = imgs[i], XF = 0;   // 지현: 겹쳐 넘기기(잔상) 없앰, 컷 그대로 바로 바꿈
  pics.forEach(q => { if (q !== im && q !== prev) q.style.visibility = 'hidden'; q.style.zIndex = q === im ? 2 : 1; });
  im.style.transition = 'none'; im.style.opacity = XF ? 0 : 1; im.style.visibility = 'visible';
  if (XF) { void im.offsetWidth; im.style.transition = `opacity ${XF}ms linear`; im.style.opacity = 1; }
  if (prev && prev !== im) xfT = setTimeout(() => { prev.style.visibility = 'hidden'; }, XF);
}
function scramble(e) {
  const n = e.t.length, start = performance.now(), total = 780;
  const tick = () => {
    const q = (performance.now() - start) / total, fixed = Math.floor(q * (n + 1));
    if (q >= 1) { e.l.textContent = e.t; clearInterval(iv); return; }
    let s = ''; for (let j = 0; j < n; j++) { const c = e.t[j]; s += (j < fixed || c === ' ' || c === '/') ? c : AZ[Math.random() * 26 | 0]; }
    e.l.textContent = s;
  };
  const iv = setInterval(tick, 45); timers.push(iv); tick();
}
function reset(e) {
  e.l.textContent = ''; e.d.style.opacity = 0; e.mp.style.strokeDasharray = e.len + ' ' + e.len; e.mp.style.strokeDashoffset = e.len; e.dash.setAttribute('opacity', 1);
  e.tails.forEach(t => t.p.setAttribute('opacity', 0));
}
function fly(e) {
  const LS = 1.5;   // 지현: 라벨 튀어나가는 움직임 1.5배 길게
  const D = 820 * LS, start = performance.now(), id = ++e.run;
  const ease = x => 1 - Math.pow(1 - x, 3);
  const step = now => {
    if (id !== e.run) return;
    const q = Math.min(1, (now - start) / D), s = ease(q) * e.len;
    const pt = e.dash.getPointAtLength(s);
    e.d.style.left = (pt.x + e.ex * q - 2) + 'px'; e.d.style.top = (pt.y + e.ey * q - 2) + 'px'; e.d.style.opacity = 1;
    e.mp.style.strokeDashoffset = e.len - s;
    const fade = q < .8 ? 1 : 1 - (q - .8) / .2;
    e.tails.forEach(t => { const tl = Math.min(t.tl, s);
      t.p.style.strokeDasharray = tl + ' ' + (e.len + 200); t.p.style.strokeDashoffset = -(s - tl);
      t.p.setAttribute('opacity', (.3 * fade).toFixed(3)); });
    if (q < 1) requestAnimationFrame(step);
  }; requestAnimationFrame(step);
  timers.push(setTimeout(() => { if (id !== e.run) return;
    e.tails.forEach(t => t.p.setAttribute('opacity', 0)); e.mp.style.strokeDashoffset = 0;
    const t0 = performance.now(), FD = 1080 * LS;
    const er = () => { if (id !== e.run) return; const q = Math.min(1, (performance.now() - t0) / FD), x = (q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2) * e.len;
      e.mp.style.strokeDasharray = '0 ' + x + ' ' + e.len + ' ' + e.len; e.mp.style.strokeDashoffset = 0;
      e.dash.setAttribute('opacity', (1 - q * .35).toFixed(3));
      if (q >= 1) { clearInterval(ei); e.dash.setAttribute('opacity', 0); } };
    const ei = setInterval(er, 16); timers.push(ei);
    e.d.style.left = e.dx + 'px'; e.d.style.top = e.dy + 'px';
    [[60, .15], [130, 1], [200, .15], [270, 1]].forEach(([ms, v]) => T(() => { if (id === e.run) e.d.style.opacity = v; }, ms * LS));
    T(() => { if (id === e.run) scramble(e); }, 310 * LS);
  }, D + 20));
}
const rsh = document.getElementById('rsh');
function stopHatch() {
  rsh && rsh.classList.remove('on', 'bump');
  timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = [];
  els.forEach(e => { e.run++; reset(e); });
  show(-1);
}
function playHatch() {
  stopHatch();
  show(0);
  let t = 0;
  dur.forEach((d, i) => { T(() => show(i), t); t += d; });
  const atLand = 60;   // 지현: 토끼 떨어지자마자 선이 바로 튀어 나감(이전: 07 컷에서). 날아가는 속도·시차는 그대로
  T(() => els.forEach(e => fly(e)), atLand);   // 지현: 선 7개 동시 출발 → 모두 같은 시간(1.23초)에 도착해 네모 깜빡임·글자 스크램블도 한꺼번에 시작
}
// 알이 착지: 살짝 눌렸다 튀고(0.42초) → 바로 부화 시작
let landT = 0;
function land() {
  // 착지 즉시: 아래 껍데기 자리에 부화 01을 깔고, 윗 껍데기만 떨어져 나가며 귀가 드러남
  drop.hidden = false; drop.style.opacity = 1;
  rab.style.transition = 'none'; rab.style.opacity = 1;
  rab.classList.remove('bump'); void rab.offsetWidth; rab.classList.add('bump');
  playHatch();
  rsh.classList.add('on'); rsh.classList.remove('bump'); void rsh.offsetWidth; rsh.classList.add('bump');
  drop.classList.remove('open'); void drop.offsetWidth; drop.classList.add('open');
  clearTimeout(landT); landT = setTimeout(() => { if (landed) drop.hidden = true; }, 480);
}
stopHatch();

// 알 착지 자리 = header_intro 부화 01의 껍데기(가로 183.4, 바닥 y863.6, 가운데 x959.7)
const EW0 = 400.3, EH0 = 509.3, EX0 = 760.35, EY0 = 195.35;   // 지현 12-17 알 크기 3번(92.9%)
// header_intro 1(피그마 260:234)의 알 자리 x865 y151 = 갈라진 문장 사이(x864 y153, 189×240): 알이 이 틈을 지나감
const EWK = 189, EHK = 240, EXK = 865, EYK = 151;
// 부화 01 껍데기 곡선에 알 아래쪽을 정확히 겹치게 계산(가로 0.8415, 세로 0.910배 → 화면 185.0×254.7)
// 80%: 시안 값 185.0×254.7 at x865.9 y610.3 을 토끼와 같은 기준으로 줄임
const EW1 = 185.0 * RAB_K, EH1 = 254.7 * RAB_K, EX1 = rk(865.9, RAB_CX), EY1 = rk(610.3, RAB_BOTTOM);
const SK = 0.74;   // 알이 문장 틈을 지나는 순간(스크롤 진행도)
// 헤더 문장: 처음엔 붙어 있다가(원래 헤더) 알이 내려오면 피그마 header_intro 자리로 갈라짐
const SL = [   // 피그마 header_intro 1(260:234) 갈라진 자리 · 2026-12-17 지현: header_01과 같은 대문자 59px(원래 66px의 0.894배)
  {n:'s1', x:173.3, y:141, dx:-115.7}, {n:'s2', x:1010.1, y:141, dx:54.9},   // I LEARNED OBJECTS | THEN DRESSED SPACES
  {n:'s3', x:319.9, y:239, dx:-25.0},  {n:'s4', x:863.5,  y:239, dx:230.5},  // KEPT AN EGG | WARM AND QUIETLY
  {n:'s5', x:454.9, y:334, dx:-114.8}, {n:'s7', x:986.8,  y:334, dx:78.2}];  // UNTIL IT HATCHED | ON SCREEN.
// 2026-12-17 지현 "피그마대로": 붙어 있을 땐 피그마 header_intro(2:12) 줄 높이 163/255/346, 갈라질 땐 header_intro 1(260:234) 141/239/334
const CLOSED_DY = [163 - 141, 255 - 239, 346 - 334];
const SENT_K = 59 / 66;   // 글자 그림(s1~s7.png)은 예전 66px 크기라 이만큼 줄여서 그림
const sent = document.getElementById('sent');
SL.forEach(o => { const im = new Image(); im.src = IMG + o.n + '.png'; im.alt = ''; im.className = 'sl';
  im.style.left = o.x + 'px'; im.style.top = o.y + 'px';
  im.onload = () => { im.style.width = im.naturalWidth * SENT_K + 'px'; };
  sent.appendChild(im); o.el = im; im.style.transform = `translateY(${CLOSED_DY[o.y < 200 ? 0 : o.y < 300 ? 1 : 2]}px)`; });
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * (3 - 2 * t);
// 2026-12-17 지현 "좀 더 쫀득하게, 닫힐 때 속도 다르게": 떡을 당겼다 놓는 느낌.
// 벌어질 땐 0.52초, 끝에서 살짝 더 벌어졌다(약 7%) 돌아옴. 닫힐 땐 더 빨리 0.46초에 '착' 붙으며 살짝 지나쳤다(약 8%) 제자리.
// (이전: 벌어짐 0.42초·닫힘 0.83초, 둘 다 부드럽게 시작·끝)
const OPEN_MS = 520, CLOSE_MS = 460;
const backOut = k => t => { const c = t - 1; return 1 + (k + 1) * c * c * c + k * c * c; };   // 끝에서 살짝 넘쳤다 돌아옴
const openE = backOut(1.4), closeE = t => 1 - Math.pow(1 - t, 4);   // 지현: 닫힐 땐 반동 없이 빠르게 붙고 부드럽게 멈춤
const eio = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;   // 부드럽게 시작·끝
const openAt = [null, null, null]; const closeAt = [null, null, null]; let txRaf = 0;
function textUpdate(s, top) {
  const now = performance.now();
  if (s <= 0) { openAt.fill(null); closeAt.fill(null); }
  else {
    // 줄마다 차례로 벌어짐(지현): 알 아랫부분이 그 줄 위 260px에 오면 그 줄이 벌어지기 시작
    [141, 239, 334].forEach((lt, i) => { if (openAt[i] === null && top + curH > lt - 260) openAt[i] = now; });
    [202, 300, 395].forEach((lb, i) => { if (closeAt[i] === null && top > lb) closeAt[i] = now; if (top <= lb - 1 && s < 1) closeAt[i] = null; });
  }
  let busy = false;
  SL.forEach(o => {
    const li = o.y < 200 ? 0 : o.y < 300 ? 1 : 2;
    const op = openAt[li] === null ? 0 : Math.min(1, (now - openAt[li]) / OPEN_MS);
    const cl = closeAt[li] === null ? 0 : Math.min(1, (now - closeAt[li]) / CLOSE_MS);
    if ((op > 0 && op < 1) || (cl > 0 && cl < 1)) busy = true;
    const f = openE(op) * (1 - closeE(cl));   // 0 = 붙은 문장(피그마 header_intro 2:12 자리), 1 = 갈라진 자리(260:234)
    o.el.style.transform = `translate(${o.dx * f}px,${CLOSED_DY[li] * (1 - f)}px)`;
  });
  cancelAnimationFrame(txRaf);
  if (busy) txRaf = requestAnimationFrame(() => textUpdate(curS, curTop));
}
let curS = 0, curTop = -999, curH = 509.3;
let landed = false;
function render(s) {
  p = s;
  fit();
  const yScreen = EY0 + (EY1 - EY0) * s * s;              // 알은 화면에서 중력처럼 점점 빨라짐
  // 화면(카메라)은 알이 SK 순간에 정확히 문장 틈(y153)을 지나도록 맞춰 내려감
  const yK = EY0 + (EY1 - EY0) * SK * SK;
  const scK = Math.min(.99, Math.max(.05, (H0 + EYK - yK) / H0));
  sc = s >= 1 ? 1 : Math.pow(s, Math.log(scK) / Math.log(SK));
  let w, hgt, x;
  if (s <= SK) { const t = s / SK; w = lerp(EW0, EWK, t); hgt = lerp(EH0, EHK, t); x = lerp(EX0, EXK, t); }
  else { const t = (s - SK) / (1 - SK); w = lerp(EWK, EW1, t); hgt = lerp(EHK, EH1, t); x = lerp(EXK, EX1, t); }
  // 배경색 전환: 화면 전체 배경이 스크롤에 맞춰 회색 → 버건디로 한 번에 물듦(경계선 없음)
  const cb = Math.max(0, Math.min(1, (s - 0.3) / 0.4)), cc = cb * cb * (3 - 2 * cb);
  const mix = (a, b) => Math.round(a + (b - a) * cc);
  BG.paint([mix(182, 129), mix(182, 23), mix(182, 28)]);
  big.style.visibility = s > 0 ? 'hidden' : 'visible';
  shadow.style.opacity = Math.max(0, 1 - s / 0.25);
  if (!landed) drop.hidden = s === 0;
  if (s > 0) crackFinish();
  drop.style.left = x + 'px'; drop.style.width = w + 'px'; drop.style.height = hgt + 'px';
  const worldY = yScreen + H0 * sc;
  drop.style.top = worldY + 'px';
  // 문장 갈라짐: 알 아랫부분이 문장 위 150px에 오면 벌어지기 시작해, 알이 틈에 들어설 때 다 벌어짐
  const bottom = worldY - H0 + hgt;
  const sp = smooth(Math.max(0, Math.min(1, (bottom + 150) / (EYK + EHK + 150))));
  // 문장 벌어짐·닫힘은 시간으로 부드럽게(영상 레퍼런스처럼): 알이 떨어지기 시작하면 0.5초에 벌어지고,
  // 알이 각 줄 아래를 지나가면 그 줄부터 1초에 걸쳐 천천히 다시 붙음
  curS = s; curTop = worldY - H0; curH = hgt; textUpdate(s, curTop);
  // 펜 터치: 0~60% 구간에 30%까지 옅어지고 착지할 때까지 30% 유지
  pens.forEach(x => x.style.opacity = 1 - 0.7 * Math.min(1, s / 0.6));
  if (s > 0.02) { items.forEach(it => { it.lift = 0; paint(it); }); tx = ty = 0; }
  paintPlate();
  note.style.opacity = s > 0.01 ? 0 : 1;
  if (s >= 1 && !landed) { landed = true; land(); }
  if (s < 0.97 && landed) { landed = false; clearTimeout(landT); stopHatch(); drop.classList.remove('open'); }
  fit();
}
// 금(크랙): 지현 손그림 금이 알 오른쪽 위 끝에서부터 자라남.
// 로딩 중 알이 떨릴 때마다(3.4초마다) 두 번씩 '툭, 툭' 길어져 세 번째 떨림에 완성 → 그대로 떨어짐
const crks = document.querySelectorAll('.crk');
let crackLv = 0; const crackT = []; const NC = 12;
function setCrack(n) { crackLv = n; crks.forEach(c => { c.src = IMG + 'crack_' + Math.max(1, n) + '.png'; c.style.opacity = n ? .6 : 0; }); }
function crackFinish() {
  crOn = false;
  if (crackLv >= NC) return;
  crackT.forEach(clearTimeout); crackT.length = 0;
  for (let n = crackLv + 1, i = 0; n <= NC; n++, i++) crackT.push(setTimeout(() => setCrack(n), i * 60));
}
for (let n = 1; n <= NC; n++) { const im = new Image(); im.src = IMG + 'crack_' + n + '.png'; }
// 알 떨림(3.4초마다, 40%부터)에 맞춰 떨림 한 번에 4번 '툭툭툭툭' 금이 길어짐 → 3번째 떨림에 완성
// 화면에 실제로 그려지는 시간만 셈(requestAnimationFrame): 탭·미리보기가 안 보이는 동안엔 멈춰 있다가, 보이기 시작하면 0.6초 뒤 시작
// 2026-12-17 지현 "알 깨지는 거 조금 더 빠르게": 떨림 2번(약 2.6초)에 나눠 자라던 금을 첫 떨림 한 번에 12번 '툭툭' 자라 완성(58ms 간격),
// 시작 대기도 0.6→0.2초. 등장 시작부터 금 완성까지 약 4.4초 → 약 2.5초
// → 지현 "너무 빠르다, 지금과 그 전의 중간": 첫 떨림에 9번, 둘째 떨림에 3번(80ms 간격), 시작 대기 0.3초. 등장부터 완성 약 3.7초
const CR_AT = [...Array(NC)].map((_, i) => 160 + 40 + (i < 9 ? i * 80 : 1600 + (i - 9) * 80));
let crEl = 0, crOn = false, crLast = 0, crStarted = false;
function crTick(now) {
  if (!crOn) return;
  const dt = crLast ? Math.min(50, now - crLast) : 0; crLast = now; crEl += dt;
  if (!crStarted && crEl >= 0) {           // 시작 순간 알 떨림도 처음부터 맞춰 다시 시작
    crStarted = true; const rock = document.querySelector('.big .rock');
    rock.style.animation = 'none'; void rock.offsetWidth; rock.style.animation = '';
  }
  let n = 0; while (n < NC && crEl >= CR_AT[n]) n++;
  if (n > crackLv) setCrack(n);
  if (crackLv < NC) requestAnimationFrame(crTick); else crOn = false;
}
function playCrack() {
  crackT.forEach(clearTimeout); crackT.length = 0; setCrack(0);
  crEl = -300; crLast = 0; crStarted = false;
  if (!crOn) { crOn = true; requestAnimationFrame(crTick); }
}
// 지현 12-17: 금은 첫 화면 등장(펜으로 그리기)이 끝날 무렵 시작(아래 startIntro)
if (reduce) setCrack(NC);


// 글자 숨구멍(지현, 아주 살짝): 글자 면 안에만 작은 버건디 점, 투명도 34%
const POA = 0.34;
document.querySelectorAll('#type svg').forEach((sv, i) => {
  const u = sv.querySelector('use[fill="#F4F0EA"]'); if (!u) return;
  const NSs = 'http://www.w3.org/2000/svg', href = u.getAttribute('xlink:href') || u.getAttribute('href');
  const cp = document.createElementNS(NSs, 'clipPath'); cp.id = 'pc' + i;
  const cu = document.createElementNS(NSs, 'use'); cu.setAttribute('href', href); cp.appendChild(cu);
  (sv.querySelector('defs') || sv).appendChild(cp);
  const vb = sv.viewBox.baseVal, r = document.createElementNS(NSs, 'rect');
  r.setAttribute('x', vb.x); r.setAttribute('y', vb.y); r.setAttribute('width', vb.width); r.setAttribute('height', vb.height);
  r.setAttribute('fill', 'url(#pores)'); r.setAttribute('clip-path', `url(#pc${i})`); r.setAttribute('opacity', POA); r.classList.add('pore');
  u.after(r);
});
shOff = 5; paintPlate();   // 글자 그림자 5 (확정)
// ===== 첫 화면 등장 효과: 지현 12-17 확정 3안 '펜으로 그리기' (로딩 시안 5UhvPK… 그대로, 비교 버튼만 뺌) =====
// 글자 버건디 테두리를 펜으로 긋듯 그림 → 아이보리 면·숨구멍 채워짐 → 작은 알 테두리 → 속 토끼 스르륵 → 큰 알 떠오름 → 금(약 1.9초)
// 글자 그림자는 면이 채워질 때 같이 스르륵 나타나고, 끝나면 그대로 유지(5)
const startIntro = (() => {
  const L = [...document.querySelectorAll('#type .l')];
  const E = [...document.querySelectorAll('#intro .frame .e')];
  const rowOf = el => { const y = parseFloat(el.style.top); return y < 250 ? 0 : y < 500 ? 1 : 2; };
  L.forEach(l => { const w = document.createElement('div'); w.className = 'rv'; w.style.cssText = 'width:100%;height:100%';
    w.appendChild(l.firstElementChild); l.appendChild(w); });
  const EO = 'cubic-bezier(.2,.8,.2,1)';
  const A = (el, kf, o) => el.animate(kf, Object.assign({fill: 'both'}, o));
  function eggsDraw(t0, dur) {   // 작은 알: 테두리를 펜처럼 긋고 → 속 토끼가 스르륵
    E.forEach((e, i) => {
      const p = e.querySelector('path[stroke-width]'), g = e.querySelector('.sway');
      if (!p || !g) return;
      const len = p.getTotalLength();
      A(p, [{strokeDasharray: len, strokeDashoffset: len}, {strokeDasharray: len, strokeDashoffset: 0}], {duration: dur, delay: t0 + i * 120, easing: 'ease-in-out'});
      A(g, [{opacity: 0, transform: 'translateY(4px)'}, {opacity: 1, transform: 'none'}], {duration: 500, delay: t0 + i * 120 + dur * .6, easing: EO});
    });
  }
  return () => {
    if (reduce) return;
    const z = 'drop-shadow(5px 5px 1px rgba(0,0,0,0))', on = 'drop-shadow(5px 5px 1px rgba(0,0,0,.25))';
    type.animate([{filter: z}, {filter: z, offset: .55}, {filter: on}], {duration: 1700, easing: 'ease-out'});
    L.forEach(l => {
      const r = rowOf(l), i = L.filter(x => rowOf(x) === r).indexOf(l);
      const d = r * 160 + i * 45, p = l.querySelector('path[stroke]'); if (!p) return;
      const len = p.getTotalLength();
      A(p, [{strokeDasharray: len, strokeDashoffset: len}, {strokeDasharray: len, strokeDashoffset: 0}], {duration: 900, delay: d, easing: 'ease-in-out'});
      l.querySelectorAll('use[fill], .pore').forEach(f => A(f, [{opacity: 0}, {opacity: f.classList.contains('pore') ? .34 : 1}], {duration: 450, delay: d + 750, easing: 'ease-out'}));
    });
    eggsDraw(350, 900);
    A(big, [{opacity: 0, transform: 'translateY(24px) scale(.96)'}, {opacity: 1, transform: 'none'}], {duration: 800, delay: 1100, easing: EO});
    A(shadow, [{opacity: 0}, {opacity: 1}], {duration: 800, delay: 1100, easing: EO});
    setTimeout(() => playCrack(), 1900 - 400);
  };
})();
// 중력 낙하(지현): 스크롤을 조금만 해도 알이 스스로 떨어짐(스크롤 양과 무관, 0.9초).
// 위로 스크롤하면 0.8초에 첫 화면으로 되돌아감.
const FALL = 1200, RISE = 800;   // 지현: 떨어지는 시간 조금 길고 부드럽게
let sNow = 0, anim = 0, state = 'top';
window.INTRO_FREE = () => state === 'down';   // js/smooth-scroll.js: 착지 뒤에만 부드러운 스크롤이 휠을 맡음
const scrollMax = () => document.getElementById('intro').offsetHeight - innerHeight;
// 첫 화면 구간 안에선 이 파일이 배경색을 칠함(js/bg-scroll.js는 쉼)
BG.owner = () => scrollY <= scrollMax() + 1;
function lock(on) { document.documentElement.style.overflow = on ? 'hidden' : ''; }
function play(from, to, ms, done) {
  cancelAnimationFrame(anim); lock(true);
  const t0 = performance.now();
  const step = now => {
    const t = Math.min(1, (now - t0) / ms);
    sNow = from + (to - from) * (to > from ? 0.5 * t + 0.5 * t * t * (3 - 2 * t) : t * (2 - t));   // 떨어질 땐 일정 시간축(화면 속 알은 s²로 가속), 올라갈 땐 감속
    render(sNow);
    if (t < 1) anim = requestAnimationFrame(step); else { lock(false); done(); }
  };
  anim = requestAnimationFrame(step);
}
function onScroll() {
  if (state === 'falling' || state === 'rising') return;
  const max = scrollMax();
  if (state === 'top' && scrollY > 150) {
    state = 'falling'; crackFinish(); scrollTo(0, max);
    play(0, 1, FALL, () => { state = 'down'; scrollTo(0, max); });
  } else if (state === 'down' && scrollY < max - 2) {
    state = 'rising'; scrollTo(0, 0);
    play(1, 0, RISE, () => { state = 'top'; scrollTo(0, 0); });
  }
}
// 휠·터치로 맨 위에서 아래로 밀 때도 바로 시작
// 맨 위에선 휠을 세 번쯤(누적 300) 굴려야 떨어짐(지현). 그 전엔 화면이 안 움직임
let wAcc = 0, wT = 0;
function pushDrop(d) {
  wAcc = Math.max(0, wAcc + d); clearTimeout(wT); wT = setTimeout(() => wAcc = 0, 1200);
  if (wAcc >= 300) { wAcc = 0; scrollTo(0, 200); onScroll(); }
}
addEventListener('wheel', e => { if (state === 'top') { e.preventDefault(); if (e.deltaY > 0) pushDrop(e.deltaMode ? e.deltaY * 40 : e.deltaY); } }, {passive: false});
let tY = null;
addEventListener('touchstart', e => { tY = e.touches[0].clientY; }, {passive: true});
addEventListener('touchmove', e => { if (state !== 'top' || tY === null) return; e.preventDefault(); const y = e.touches[0].clientY; pushDrop((tY - y) * 2); tY = y; }, {passive: false});
addEventListener('resize', () => { fit(); render(sNow); });
addEventListener('scroll', onScroll, {passive: true});
fit();
if (scrollY > scrollMax()) { state = 'down'; sNow = 1; render(1); }   // 사이트 중간에서 새로고침: 이미 착지한 상태로
else { if (scrollY > 2) scrollTo(0, 0); render(0); startIntro(); }
}
