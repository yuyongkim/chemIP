# _legacy_menu_v1 — 2026-12-06 이전 상단 바·바닥글

디자인 표준(design/CHEMIP_DESIGN_BENCHMARK_v1.md 4.8·4.9) 적용으로 바뀌기 전 파일이다. `index.html` 이 읽지 않는다.
되돌릴 때 참고용으로만 둔다. 새 구조는 `../nav_data.jsx`(메뉴 데이터 한 곳) · `../site_header.jsx` · `../site_footer.jsx`.

| 파일 | 예전 역할 |
|---|---|
| `app_menu_data.jsx` | 큰 줄 `APP_MENU`(항목 7·묶음 2) + 위 작은 줄 `APP_UTIL_MENU` — `frontend/scripts/tests/test_nav.cjs` 가 "예전 메뉴에서 갈 수 있던 화면" 기준으로 읽는다 |
| `app_menu_core.jsx` | 눌린 메뉴 키·화면 주소·앱 안 전환 여부 |
| `menu_popup.jsx` | 펼침 메뉴 훅 `useMenuPopup` |
| `topbar_menu.jsx` · `topbar_menu_group.jsx` | 큰 줄 메뉴(아이콘 + 회색 틀) / 묶음 펼침 |
| `topbar_util.jsx` | 위 작은 줄(요청 게시판·자료 출처·연구·개발·사이트 이동·언어·소스 코드·화면 설정) |
| `family_footer.jsx` · `family_menu.jsx` | 패밀리 사이트 바닥 한 줄 / 상단 바 "사이트 이동" 메뉴 |
