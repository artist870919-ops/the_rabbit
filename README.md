# Hatched by Jihyun — 메인 페이지 움직임 코드 (2026-12-16 정리)

오늘 확정한 시안 4개를 실제 사이트에 쓸 수 있게 섹션별 파일로 나눠 한 페이지로 이었습니다.
상세페이지는 빠져 있습니다. 시안 값(시간·위치·크기·색)은 바꾸지 않았고, 바꾼 건 아래 "바뀐 점"에만 있습니다.

## 여는 법
`index.html`을 웹서버로 열어야 합니다(파일을 더블클릭하면 영상·SVG가 막힐 수 있음).
VS Code의 Live Server, 또는 이 폴더에서 `python -m http.server` 실행 후 http://localhost:8000

## 폴더
```
index.html                     한 페이지(메뉴 + 섹션 4개)
css/base.css                   색·폰트·메뉴바·한글 단어 단위 줄바꿈(keep-all)
js/bg-scroll.js                스크롤 배경색 전환(회색↔버건디, 경계선 없이 화면 전체가 서서히)
js/nav-scramble.js             메뉴바 텍스트 스크램블(처음 열릴 때 전체, 호버한 메뉴만 다시)
sections/intro/                1. 첫 화면 → 알 낙하 → 헤더 부화 + 툴 라벨 7개
sections/header01/             2. header_01 글자 밟는 토끼
sections/works/                3. Selected Works 목차·목업 호버 미리보기·토끼들
sections/about/                4. ABOUT 궤도 호버 + 빼꼼 토끼(아래 버건디 띠 = 끝 화면)
img/                           섹션별 그림·영상
```

## 섹션별 원래 시안
| 섹션 | 시안 | 비고 |
|---|---|---|
| 첫 화면 → 헤더 | claude.ai/artifact/5UhvPKFWfSA8PKpCGUP1oG | header_intro 시안(6t4TMx…)의 부화·라벨 효과는 이 시안에 최신 값(새 부화 12장, 라벨 1.5배, 7개 동시 출발)으로 이미 들어 있어서 이걸 씀 |
| 글자 밟는 토끼 | claude.ai/artifact/4gevsLxABkcC9wNAcuNuZA | 그림자 #4E3839, 글자 위 4px 반영본 |
| Selected Works | claude.ai/artifact/TCpWc11XpuVeDwg1syGzEE | v46 |
| ABOUT | claude.ai/artifact/BZN79aVQeteeKTJS3TNLyZ | v6 실선 그려짐 + v7 수염 정리 토끼 |

## 바뀐 점
1. **헤더 알 토끼 80%** (2026-12-16 지현 요청): 껍데기 바닥(y863.7)·가운데(x959.7)는 그대로, 크기만 80%.
   떨어지는 알이 착지하는 크기, 토끼 알 그림자, 라벨 점선이 출발하는 점(알 속)도 같은 비율로 따라감.
   되돌리려면 `sections/intro/intro.js`의 `RAB_K = 0.8`을 `1`로.
2. 메뉴는 섹션마다 따로 있던 걸 하나의 고정 메뉴바로 합침(Pretendard + 스크램블). 위치는 피그마 값.
   글자색은 배경에 따라 자동(회색 배경 = 버건디, 버건디 배경 = 회색).
3. 배경색은 `js/bg-scroll.js` 하나가 칠함. 첫 화면 구간만 알 낙하 애니메이션이 직접 칠함(시안과 같음).
4. 시안 확인용 버튼·안내 문구는 뺌. 첫 화면 마우스 효과는 2번 '글자 들어올리기'(시안 기본값), 글자 그림자 5, 숨구멍 켬.
   1번 '한 판 기울기'로 바꾸려면 `intro.js`의 `let mode = 2`를 `1`로.
5. header_01은 스크롤 진행도를 페이지 전체가 아니라 그 섹션(500vh) 안에서 계산.
6. Selected Works·ABOUT 배경 그림은 피그마 화면 캡처에서 바탕색만 투명하게 뺀 것(바탕 위 글자·사진은 남김),
   그래야 스크롤 배경색 전환이 경계선 없이 보임.

## 아직 남은 것(실제 공개 전에)
- 화면 캡처로 들어간 글자들(헤더 문장 조각 s1~s7, Selected Works 제목·캡션, ABOUT 제목·띠 글)은
  나중에 진짜 글자(HTML)로 바꾸는 게 좋음: 검색·화면 읽기·선명도 때문.
- 섹션 순서는 첫 화면 → header_01 → Selected Works → ABOUT(띠가 끝 화면이라 맨 뒤)로 놓았음. 지현 확인 필요.
- 휴대폰(터치) 화면은 아직 안 맞춤: 호버 효과들은 데스크탑 기준.
- 메뉴 링크: 상세페이지가 생기면 각 작업 메뉴 주소를 그 페이지로.
