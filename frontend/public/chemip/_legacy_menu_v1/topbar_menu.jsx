// 상단 바 큰 줄의 메뉴 — APP_MENU(app_menu_data.jsx) 순서대로 항목은 링크 단추, 묶음은 TopbarMenuGroup(펼침).
// 눌린 항목: appMenuActiveKey. 앱 안 화면(APP_SCREENS nav)은 setView, 나머지는 ?view=<k> 주소로 연다(app_menu_core.jsx).
// 스타일: app.css .viewswitch .vs-item

function TopbarMenu({ view, setView, screens }) {
  const L = APP_LABELS;
  const active = appMenuActiveKey(view, APP_MENU, screens);
  return (
    <nav className="viewswitch" aria-label={L.menu.mainAria}>
      {APP_MENU.map(m => (m.items
        ? <TopbarMenuGroup key={m.k} entry={m} active={active === m.k} view={view} screens={screens} setView={setView} />
        : (
          <a key={m.k} className={`vs-item${active === m.k ? " is-active" : ""}`} href={appScreenHref(m.k)}
            aria-current={view === m.k ? "page" : undefined} title={tr(L.screenHints[m.k], L.screens[m.k])}
            onClick={(e) => { if (appScreenInApp(m.k, screens)) { e.preventDefault(); setView(m.k); } }}>
            <Icon name={m.icon} size={16} /> {L.screens[m.k]}
          </a>
        )))}
    </nav>
  );
}

Object.assign(window, { TopbarMenu });
