# _legacy_landing_v1 — 2026-12-06 밀도 재구성 전 처음 화면

"빈칸이 너무 많다"는 지적으로 처음 화면 배치를 다시 짜기 전 파일이다. `index.html` 이 읽지 않는다. 되돌릴 때 참고용으로만 둔다.
새 배치는 `../landing.jsx`(`LANDING_SECTIONS`, 두 칸 줄은 `../landing_pair.jsx`).

| 파일 | 예전 역할 |
|---|---|
| `landing.jsx` | 절 순서 — 머리 → 숫자 줄 → 바로 가기 → 둘러보기 → 사고 소식 → 예시 → 8가지 → 해외 규제 → 사용 방법 → FAQ → 논문 → 무료 안내 → 면책, 모두 한 줄씩 |
| `landing.css` · `landing_hero.css` | 블록 사이 --s-8 위아래 여백, 바로 가기 4묶음 세로 칸, 사용 방법 3열, FAQ 큰 캡처(최대 320px), 해외 규제 카드 칸 |
| `landing_hero.jsx` | 머리 한 칸(제목·검색·범위 줄, 폭 880px) |
| `landing_discover.jsx` · `landing_popular.jsx` | 둘러보기 절(자주 찾는 물질 + 오늘의 물질 두 칸) |
| `landing_tools.jsx` | 바로 가기 — 묶음마다 세로 칸, 용어사전 카드 아래 용어 줄 |
| `landing_jurisdictions.jsx` | 해외 규제 범위 — 나라 카드 칸 |
| `landing_faq.jsx` · `landing_paper.jsx` · `landing_steps.jsx` | FAQ(글 아래 큰 캡처) / 논문(점 4열 + 비교 그림) / 사용 방법 |
| `landing_discover_labels.jsx` · `landing_discover_labels_en.jsx` | 바로 가기 문구(용어 줄 이름표 `termsLabel` 추가 전) |
