// 넓은 화면 머리글의 4묶음 메뉴 — NAV_DATA.groups 순서대로 NavGroup(nav_group.jsx). 열린 묶음은 하나만(여기서 든다).
// 눌린 묶음: navActiveGroup(nav_core.jsx) — 글자 --fg 600 + 아래 2px --accent 선 + aria-current. 스타일: nav.css .site-nav

function NavMenu({ view, setView, screens }) {
  const [open, setOpen] = useState({ k: "", by: "" });
  const active = navActiveGroup(view, screens);
  useEffect(() => { setOpen({ k: "", by: "" }); }, [view]);
  return (
    <nav className="site-nav" aria-label={NAV_LABELS.mainAria}>
      <ul className="site-nav-list">
        {NAV_DATA.groups.map(g => (
          <NavGroup key={g.k} group={g} active={active === g.k} open={open.k === g.k} openBy={open.by} setOpen={setOpen}
            view={view} screens={screens} setView={setView} />
        ))}
      </ul>
    </nav>
  );
}

Object.assign(window, { NavMenu });
