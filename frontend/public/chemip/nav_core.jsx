// 메뉴 순수 함수 — 항목 이름·주소, 앱 안 전환 여부, 지금 화면이 속한 묶음. React 없음.
// data = NAV_DATA(nav_data.jsx), screens = APP_SCREENS(app.jsx, 부르는 쪽이 넘긴다). 정적 화면 쪽 같은 규칙: scripts/seo_pages/nav_data.py
// (예전 app_menu_core.jsx 를 대신한다 — _legacy_menu_v1/)

// { ko, en } → 화면 언어 글자(없으면 한국어)
function navText(pair, lang = CHEMIP_LANG) {
  return (pair && (pair[lang] || pair.ko)) || "";
}

// 모든 묶음의 항목(묶음 키 group 을 붙여서), 묶음 순서 그대로
function navAllItems(data = NAV_DATA) {
  return data.groups.flatMap(g => g.items.map(it => ({ ...it, group: g.k })));
}

// 묶음의 "관련" 칸: related 의 k → 다른 묶음 항목
function navRelatedItems(group, data = NAV_DATA) {
  const all = navAllItems(data);
  return (group.related || []).map(k => all.find(it => it.k === k)).filter(Boolean);
}

// 앱 안 주소: 앱 화면(view)이 있으면 ?view=<view>[&query](배포 화면에서는 /?view=…), 없으면 그 언어의 정적 경로
function navAppHref(item, lang = CHEMIP_LANG) {
  if (item.view) return `?view=${encodeURIComponent(item.view)}${item.query ? `&${item.query}` : ""}`;
  return navText(item.static, lang);
}

// 바닥글 "자료 출처" 열: NAV_DATA.sources → [{ k, label(화면 언어), href }](주소 있는 것만). 정적 바닥글 같은 목록: nav_data.py sources()
function navFooterSources(data = NAV_DATA, lang = CHEMIP_LANG) {
  return (data.sources || []).filter(s => s.url).map(s => ({ k: s.k, label: navText(s.label, lang), href: s.url }));
}

// 누르면 setView 로 앱 안에서 바로 바꾸는 항목인지(APP_SCREENS 의 nav, 추가 칸 없음). 아니면 주소로 연다 —
// 그런 화면은 처음 열 때 주소 값(?chem= 등)을 읽으므로, 보던 주소가 남은 채 바꾸면 엉뚱한 값으로 채워진다.
function navInApp(item, screens) {
  if (!item.view || item.query) return false;
  return Boolean(((screens || []).find(s => s.k === item.view) || {}).nav);
}

// 지금 화면 → 눌린 것으로 보일 묶음 키("" 이면 없음). 항목의 view 이면 그 묶음, 아니면 APP_SCREENS 의 parent 로 한 번 더.
function navActiveGroup(view, screens, data = NAV_DATA) {
  const hit = (v) => data.groups.find(g => g.items.some(it => it.view === v));
  const direct = hit(view);
  if (direct) return direct.k;
  const parent = ((screens || []).find(s => s.k === view) || {}).parent;
  const viaParent = parent ? hit(parent) : null;
  return viaParent ? viaParent.k : "";
}

// 링크 눌림 처리기: 앱 안 항목이면 기본 이동을 막고 setView, 그 뒤 after()(펼침·시트 닫기)
function navClick(item, screens, setView, after) {
  return (e) => {
    if (navInApp(item, screens)) { e.preventDefault(); setView(item.view); }
    if (after) after();
  };
}

Object.assign(window, { navText, navAllItems, navRelatedItems, navAppHref, navFooterSources, navInApp, navActiveGroup, navClick });
