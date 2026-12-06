// 좁은 화면(≤960px) 전체 화면 메뉴 시트 — 4묶음 제목 + 항목(NAV_DATA, 넓은 화면 메뉴와 같은 배열), 맨 아래 한/EN 과 화면 설정.
// 열면 닫기 단추에 초점, Esc·닫기·항목 누르기로 닫힘(초점은 부른 쪽이 메뉴 단추로 되돌린다), Tab 은 시트 안에서 돈다,
// 열린 동안 뒤 페이지는 스크롤되지 않는다, 화면이 넓어지면 닫힌다. 아래 탭 막대는 두지 않는다(디자인 표준 4.8). 스타일: nav.css .nav-sheet*

const NAV_SHEET_MAX = 960; // 이 폭(px)을 넘으면 넓은 화면 메뉴 — nav.css 의 @media (max-width: 960px) 와 같은 값

function navSheetFocusables(root) {
  return root ? [...root.querySelectorAll("a[href], button:not([disabled])")] : [];
}

function NavSheet({ view, setView, screens, onClose, onSettings }) {
  const L = NAV_LABELS;
  const rootRef = useRef(null);
  const closeRef = useRef(null);
  const active = navActiveGroup(view, screens);

  useEffect(() => {
    if (closeRef.current) closeRef.current.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key !== "Tab") return;
      const items = navSheetFocusables(rootRef.current);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    const onResize = () => { if (window.innerWidth > NAV_SHEET_MAX) onClose(); };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="nav-sheet" id="nav-sheet" ref={rootRef} role="dialog" aria-modal="true" aria-labelledby="nav-sheet-title">
      <div className="nav-sheet-head">
        <span id="nav-sheet-title" className="nav-sheet-title">{L.menuTitle}</span>
        <button ref={closeRef} type="button" className="nav-sheet-close" onClick={onClose}>{L.closeMenu}</button>
      </div>
      <nav className="nav-sheet-body" aria-label={L.mainAria}>
        {NAV_DATA.groups.map(g => (
          <section key={g.k} className="nav-sheet-g">
            <h2 className={`nav-sheet-h${active === g.k ? " is-active" : ""}`}>{navText(g.label)}</h2>
            <ul className="nav-sheet-list">
              {g.items.map(it => (
                <li key={it.k}>
                  <a href={navAppHref(it)} aria-current={view === it.view ? "page" : undefined}
                    onClick={navClick(it, screens, setView, onClose)}>{navText(it.label)}</a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
      <div className="nav-sheet-foot">
        <LangSwitch />
        <button type="button" className="site-hd-icon-btn is-labelled" onClick={onSettings}>
          <Icon name="settings" size={16} /> <span>{APP_LABELS.tweaks}</span>
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { NavSheet });
