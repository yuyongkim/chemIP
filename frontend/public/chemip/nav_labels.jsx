// 머리글·메뉴 시트·바닥글 문구(한국어 기준, 영어는 nav_labels_en.jsx). 메뉴 묶음·항목 이름은 nav_data.jsx 가 ko/en 으로 들고 있다.
// 바닥글 사실 문구(소개·라이선스·인용·고지)는 예전 처음 화면 바닥글(LANDING_LABELS.footer)과 같은 값이다.

const NAV_LABELS_KO = {
  mainAria: "주 메뉴",
  related: "관련",
  menuButton: "메뉴",
  menuTitle: "메뉴",
  closeMenu: "닫기",
  skip: "본문으로 건너뛰기",
  footer: {
    aria: "사이트 정보",
    about: "화학물질 실무자를 위한 무료 화학물질 규제 안내 도구입니다. 소스 코드는 GNU AGPL-3.0 으로 공개되어 있습니다.",
    sourcesTitle: "자료 출처",
    // 바닥글 자료 출처 열(id 는 sources_data.jsx, 주소도 거기서 읽는다) — 짧은 이름만 여기 둔다
    sources: [["kosha_msds", "KOSHA MSDS"], ["ncis", "NCIS 화학물질 정보"], ["law_go_kr", "국가법령정보센터"], ["customs_226", "관세청 세관장확인"], ["echa", "ECHA (EU)"], ["epa_lol", "US EPA"]],
    utilAria: "보조 링크",
    bottom: "© 2026 ChemIP 기여자 · AGPL-3.0",
    cite: "인용: Kim, ACS Chemical Health & Safety (2026), DOI",
    notAdvice: "법적 자문이 아닙니다 · 원문을 확인하세요",
  },
};

Object.assign(window, { NAV_LABELS_KO });
