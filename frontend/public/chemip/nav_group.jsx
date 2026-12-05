// 머리글 메뉴 묶음 하나(물질·규제·지식·도구·질문) — 글자 단추 + 펼침 패널(항목 2열 + 오른쪽 "관련" 칸). 디자인 표준 4.8.
// 열기: 마우스 올리기(by "hover", 벗어나면 닫힘) · 누르기/Enter/Space(by "click", 다시 누르면 닫힘) · ↓(열고 첫 항목에 초점).
// 닫기: Esc(초점이 안에 있었으면 단추로 복귀) · 바깥 누르기 · 키보드 초점이 묶음 밖으로 나감 · 항목 누르기.
// 한 번에 하나만 열린다 — 열린 묶음 상태는 부모 NavMenu(nav_menu.jsx)가 든다. 데이터: NAV_DATA, 주소·전환: nav_core.jsx. 스타일: nav.css .site-nav-*

const NAV_GROUP_CLOSE_DELAY = 150; // 마우스가 묶음 밖으로 나간 뒤 닫기까지(ms) — 단추에서 패널로 옮겨 가는 사이 닫히지 않게

function NavGroup({ group, active, open, openBy, setOpen, view, screens, setView }) {
  const wrapRef = useRef(null);
  const btnRef = useRef(null);
  const panelRef = useRef(null);
  const timer = useRef(null);
  const focusFirst = useRef(false);
  const id = `site-nav-panel-${group.k}`;
  const related = navRelatedItems(group);
  const close = () => setOpen({ k: "", by: "" });

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return undefined;
    if (focusFirst.current && panelRef.current) {
      focusFirst.current = false;
      const first = panelRef.current.querySelector("a");
      if (first) first.focus();
    }
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      const inside = wrapRef.current && wrapRef.current.contains(document.activeElement);
      close();
      if (inside && btnRef.current) btnRef.current.focus();
    };
    const onDown = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) close(); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const onEnter = () => {
    clearTimeout(timer.current);
    if (!open) setOpen({ k: group.k, by: "hover" });
  };
  const onLeave = () => {
    if (!open || openBy !== "hover") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(close, NAV_GROUP_CLOSE_DELAY);
  };
  // 마우스로 이미 열린 상태에서 누르면(터치 화면의 첫 탭 포함) 닫지 않고 "눌러서 연 것"으로 바꾼다
  const onBtnClick = () => {
    if (open && openBy === "hover") setOpen({ k: group.k, by: "click" });
    else setOpen(open ? { k: "", by: "" } : { k: group.k, by: "click" });
  };
  const onBtnKey = (e) => {
    if (e.key !== "ArrowDown") return;
    e.preventDefault();
    const first = open && panelRef.current ? panelRef.current.querySelector("a") : null;
    if (first) { setOpen({ k: group.k, by: "click" }); first.focus(); return; } // 이미 열려 있으면(마우스) 바로 첫 항목으로
    focusFirst.current = true;
    setOpen({ k: group.k, by: "click" });
  };
  const onBlur = (e) => {
    if (open && wrapRef.current && e.relatedTarget && !wrapRef.current.contains(e.relatedTarget)) close();
  };

  const link = (it) => (
    <li key={it.k}>
      <a className="site-nav-link" href={navAppHref(it)} aria-current={view === it.view ? "page" : undefined}
        onClick={navClick(it, screens, setView, close)}>
        <span className="site-nav-name">{navText(it.label)}</span>
        {it.desc && <span className="site-nav-desc">{navText(it.desc)}</span>}
      </a>
    </li>
  );

  return (
    <li className="site-nav-g" ref={wrapRef} onMouseEnter={onEnter} onMouseLeave={onLeave} onBlur={onBlur}>
      <button ref={btnRef} type="button" className="site-nav-btn" aria-expanded={open} aria-controls={id}
        aria-current={active ? "true" : undefined} onClick={onBtnClick} onKeyDown={onBtnKey}>
        {navText(group.label)}
      </button>
      <div id={id} ref={panelRef} className="site-nav-panel" hidden={!open}>
        <ul className="site-nav-items">{group.items.map(link)}</ul>
        {related.length > 0 && (
          <div className="site-nav-rel">
            <p className="site-nav-rel-h">{NAV_LABELS.related}</p>
            <ul className="site-nav-items is-one">{related.map(link)}</ul>
          </div>
        )}
      </div>
    </li>
  );
}

Object.assign(window, { NavGroup });
