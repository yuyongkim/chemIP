// 상단 바 위의 작은 줄(보조 메뉴) — 왼쪽 APP_UTIL_MENU(요청 게시판·자료 출처·연구·개발), 오른쪽 사이트 이동·언어·소스 코드·화면 설정.
// 법제처 국가법령정보센터처럼 자주 안 쓰는 것을 위 작은 줄로 빼서 큰 줄을 넓게 쓴다. 이 줄은 붙어 있지 않고 스크롤하면 올라간다.
// 스타일: app.css .utilbar*

function TopbarUtil({ view, setView, screens, tweaksOpen, setTweaksOpen }) {
  const L = APP_LABELS;
  const active = appMenuActiveKey(view, APP_UTIL_MENU, screens);
  return (
    <div className="utilbar">
      <nav className="utilbar-nav" aria-label={L.menu.utilAria}>
        {APP_UTIL_MENU.map(m => (
          <a key={m.k} className={`util-link${active === m.k ? " is-active" : ""}`} href={appScreenHref(m.k)}
            aria-current={view === m.k ? "page" : undefined} title={tr(L.screenHints[m.k], L.screens[m.k])}
            onClick={(e) => { if (appScreenInApp(m.k, screens)) { e.preventDefault(); setView(m.k); } }}>
            {L.screens[m.k]}
          </a>
        ))}
      </nav>
      <div className="utilbar-right">
        <FamilySitesMenu />
        <LangSwitch />
        <a className="btn sm ghost" href={LANDING_LABELS.repoUrl} target="_blank" rel="noopener" title="GitHub"><Icon name="git" size={12} /> <span className="topbar-btn-text">{L.sourceCode}</span></a>
        <button className={`tweaks-toggle ${tweaksOpen ? "on" : ""}`} onClick={() => setTweaksOpen(v => !v)} title={L.tweaks}>
          <Icon name="settings" size={12} /> <span className="topbar-btn-text">{L.tweaks}</span>
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { TopbarUtil });
