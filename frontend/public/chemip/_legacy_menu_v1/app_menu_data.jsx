// 상단 바 메뉴 배치(데이터만). 큰 줄 APP_MENU(항목·묶음)과 그 위 작은 줄 APP_UTIL_MENU.
// 화면 이름은 APP_LABELS.screens[k], 묶음 이름·펼침 설명은 APP_LABELS.menu. 화면 본체 등록은 app.jsx 의 APP_SCREENS 이고,
// 여기에는 "어느 줄·어느 묶음에 보일지"만 둔다. 새 화면을 메뉴에 올리려면 여기 한 줄(또는 묶음 items 에 키 하나).
// 2026-12-03: 두 줄 상단 바(보조 메뉴는 법제처 국가법령정보센터처럼 위 작은 줄) + 묶음 펼침(EPA CompTox 처럼).

const APP_MENU = [
  { k: "landing", icon: "layers" },
  { k: "product", icon: "search" },
  { k: "regs", icon: "shield", items: ["reg", "law", "applicability"] },
  { k: "tools", icon: "flask", items: ["calc", "struct", "ghslabel", "compat", "mixghs", "hazop"] },
  { k: "glossary", icon: "book" },
  { k: "feed", icon: "bolt" },
  { k: "assistant", icon: "spark" },
];

const APP_UTIL_MENU = [{ k: "board" }, { k: "sources" }, { k: "dev" }];

Object.assign(window, { APP_MENU, APP_UTIL_MENU });
