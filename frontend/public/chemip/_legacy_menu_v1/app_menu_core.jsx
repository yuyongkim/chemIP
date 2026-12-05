// 상단 바 메뉴 순수 함수 — 눌린 것으로 보일 메뉴 키, 화면 주소, 앱 안에서 바로 바꿀 화면인지. React 없음.
// screens 는 app.jsx 의 APP_SCREENS(부르는 쪽이 넘긴다), menu 는 APP_MENU 또는 APP_UTIL_MENU(app_menu_data.jsx).

// 지금 화면 → 그 메뉴 줄에서 눌린 것으로 보일 키("" 이면 없음). 항목이거나 묶음 items 에 바로 있으면 그것,
// 없으면 APP_SCREENS 의 parent(prtr → product, research → dev)로 한 번 더 찾는다.
function appMenuActiveKey(view, menu, screens) {
  const hit = (k) => menu.find(m => m.k === k || (m.items || []).includes(k));
  const direct = hit(view);
  if (direct) return direct.k;
  const parent = ((screens || []).find(s => s.k === view) || {}).parent;
  const viaParent = parent ? hit(parent) : null;
  return viaParent ? viaParent.k : "";
}

// 화면 주소. 통합 검색 화면 바로가기(usearch_provider_screens.jsx)와 같은 ?view=<k> — 새 탭으로 열기도 된다.
function appScreenHref(k) {
  return `?view=${encodeURIComponent(k)}`;
}

// 앱 안에서 setView 로 바로 바꾸는 화면인지(APP_SCREENS 의 nav). 아니면 주소로 연다 — 그런 화면은 처음 열 때
// 주소 값(?chem= 등)을 읽으므로, 보던 물질 주소가 남은 채 바꾸면 엉뚱한 값으로 채워진다.
function appScreenInApp(k, screens) {
  return Boolean(((screens || []).find(s => s.k === k) || {}).nav);
}

Object.assign(window, { appMenuActiveKey, appScreenHref, appScreenInApp });
