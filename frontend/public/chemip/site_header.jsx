// 앱 머리글 한 줄(디자인 표준 4.8). 넓은 화면(>960px, 64px): 로고 | 4묶음 메뉴(NavMenu) | 넓은 검색칸(TopbarSearch, "/" 단축키) | 한/EN | 화면 설정(톱니 하나).
// 좁은 화면(≤960px, 56px): 로고 | 검색 단추 | 메뉴 단추 → 전체 화면 시트(NavSheet). 보조 링크(요청 게시판·자료 출처·연구·개발·소스 코드·
// 사이트 이동)는 바닥글(site_footer.jsx)에 있다. 메뉴 데이터: NAV_DATA(nav_data.jsx). 스타일: nav.css .site-hd*
// 클래스 topbar 는 그대로 둔다 — 다른 화면의 sticky 위치(--topbar-h)·인쇄 규칙·캡처 시험(refactor_snapshot.cjs)이 이 이름을 쓴다.

function SiteHeader({ view, setView, screens, tweaksOpen, setTweaksOpen }) {
  const L = NAV_LABELS;
  const [sheetOpen, setSheetOpen] = useState(false);
  const menuBtnRef = useRef(null);
  const home = NAV_DATA.home;
  const goHome = (e) => { e.preventDefault(); setView(home.view); };
  const closeSheet = () => {
    setSheetOpen(false);
    if (menuBtnRef.current) menuBtnRef.current.focus();
  };
  const settingsFromSheet = () => { setSheetOpen(false); setTweaksOpen(true); };
  return (
    <header className="topbar site-hd">
      <a className="brand" href={navAppHref(home)} onClick={goHome} aria-label={APP_LABELS.brandAria}>
        <span className="mark" aria-hidden="true">Ch</span>
        <span>ChemIP</span>
      </a>
      <NavMenu view={view} setView={setView} screens={screens} />
      <div className="site-hd-tools">
        <TopbarSearch view={view} setView={setView} />
        <LangSwitch />
        <button type="button" className="site-hd-icon-btn" aria-pressed={tweaksOpen} title={APP_LABELS.tweaks}
          aria-label={APP_LABELS.tweaks} onClick={() => setTweaksOpen(v => !v)}>
          <Icon name="settings" size={16} />
        </button>
      </div>
      <div className="site-hd-narrow">
        <button type="button" className="site-hd-icon-btn" aria-label={USEARCH_LABELS.topbar.button}
          title={USEARCH_LABELS.topbar.button} onClick={() => usearchOpen("", setView)}>
          <Icon name="search" size={18} />
        </button>
        <button ref={menuBtnRef} type="button" className="site-hd-menu-btn" aria-expanded={sheetOpen} aria-controls="nav-sheet"
          aria-haspopup="dialog" onClick={() => setSheetOpen(true)}>
          {L.menuButton}
        </button>
      </div>
      {sheetOpen && (
        <NavSheet view={view} setView={setView} screens={screens} onClose={closeSheet} onSettings={settingsFromSheet} />
      )}
    </header>
  );
}

Object.assign(window, { SiteHeader });
