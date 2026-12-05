// 상단 바 큰 줄의 묶음 하나(예: 규제·법령 ▾) — 단추를 누르면 그 묶음 화면 목록(이름 + 한 줄 설명)이 펼쳐진다.
// 묶음 정의: APP_MENU(app_menu_data.jsx). 이름·설명: APP_LABELS.screens · APP_LABELS.menu. 펼침 동작: useMenuPopup.
// 항목은 ?view=<k> 링크(새 탭 열기 가능). 앱 안 화면(APP_SCREENS nav)은 누르면 setView 로 바로 바꾼다.
// 스타일: app.css .tmenu*

function TopbarMenuGroup({ entry, active, view, screens, setView }) {
  const L = APP_LABELS;
  const p = useMenuPopup();
  const id = `tmenu-${entry.k}`;
  const name = L.menu.groups[entry.k];
  const go = (k) => (e) => {
    p.close();
    if (appScreenInApp(k, screens)) { e.preventDefault(); setView(k); }
  };
  return (
    <div className="tmenu" ref={p.wrapRef}>
      <button ref={p.btnRef} type="button" className={`vs-item${active ? " is-active" : ""}`}
        aria-haspopup="menu" aria-expanded={p.open} aria-controls={id} onClick={p.toggle}>
        <Icon name={entry.icon} size={16} /> {name} <Icon name="down" size={12} className="tmenu-caret" />
      </button>
      {p.open && (
        <ul id={id} ref={p.listRef} className="tmenu-list" role="menu" aria-label={name} style={p.style} onKeyDown={p.onMenuKey}>
          {entry.items.map(k => (
            <li key={k} role="none">
              <a role="menuitem" tabIndex={-1} className="tmenu-item" href={appScreenHref(k)}
                aria-current={view === k ? "page" : undefined} onClick={go(k)}>
                <span className="tmenu-name">{L.screens[k]}</span>
                {L.menu.desc[k] && <span className="tmenu-desc">{L.menu.desc[k]}</span>}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

Object.assign(window, { TopbarMenuGroup });
