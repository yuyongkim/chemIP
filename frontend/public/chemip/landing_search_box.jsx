// 처음 화면 큰 검색칸(시안 04, 참고: PubChem·EPA CompTox 첫 화면) — 찾을 범위 탭(LANDING_SEARCH_SCOPES) + 68px 입력칸 + 찾기 단추
// + 자동 제안(useLandingSuggest → LandingSearchSuggest). ↑↓ 로 고르고 Enter 로 열며 Esc 로 닫는다(combobox).
// 고른 줄이 없으면 Enter·찾기 = 범위의 결과 화면: 전체·용어 → 통합 검색(usearchOpen), 물질 → 물질 검색(landingOpenSearch),
// 법령 → 법령 보기 주소(landingSearchHref). 문구: LANDING_LABELS.search. 스타일: landing_hero.css .ld-sbox*

function LandingSearchBox({ setView }) {
  const S = LANDING_LABELS.search;
  const [scope, setScope] = useState(LANDING_SEARCH_SCOPES[0].k);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrapRef = React.useRef(null);
  const inputRef = React.useRef(null);
  const { groups } = useLandingSuggest(scope, q);
  const rows = React.useMemo(() => landingSuggestRows(groups), [groups]);
  const listId = "ld-sugg-list";
  const shown = open && rows.length > 0;

  React.useEffect(() => { setActive(-1); }, [groups]);
  React.useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const go = () => {
    const query = q.trim();
    if (active >= 0 && rows[active]) { location.assign(rows[active].href); return; }
    // 빈 칸이면 넘어가지 않고 입력칸에 머문다(2026-12-05 QA: 빈 통합 검색 화면으로 넘어갔다)
    if (!query) { if (inputRef.current) inputRef.current.focus(); return; }
    if (scope === "substance") { landingOpenSearch(query, setView); return; }
    if (scope === "law") { location.assign(landingSearchHref("law", query)); return; }
    usearchOpen(query, setView);
  };
  const onKey = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!rows.length) return;
      e.preventDefault();
      setOpen(true);
      setActive(a => landingSuggestMove(a, rows.length, e.key === "ArrowDown" ? 1 : -1));
    } else if (e.key === "Escape") {
      if (shown) { e.preventDefault(); setOpen(false); setActive(-1); }
    }
  };
  // 범위를 바꾸면 입력칸으로 돌아가 그 범위 제안을 바로 보인다(2026-12-05 QA: 탭에 초점이 남아 이어 칠 수 없었다)
  const pickScope = (k) => { setScope(k); setOpen(true); if (inputRef.current) inputRef.current.focus(); };

  return (
    <div className="ld-sbox" ref={wrapRef}>
      <div className="ld-sbox-tabs" role="tablist" aria-label={S.scopeAria}>
        {LANDING_SEARCH_SCOPES.map(s => (
          <button key={s.k} type="button" role="tab" aria-selected={scope === s.k}
            className={`ld-sbox-tab${scope === s.k ? " is-on" : ""}`} onClick={() => pickScope(s.k)}>
            {S.scopes[s.k]}
          </button>
        ))}
      </div>
      <form className="ld-sbox-field" role="search" onSubmit={(e) => { e.preventDefault(); go(); }}>
        <Icon name="search" size={22} className="ld-sbox-icon" />
        <input ref={inputRef} className="ld-sbox-input" type="search" value={q} autoComplete="off" spellCheck={false}
          placeholder={S.placeholder[scope]} aria-label={S.placeholder[scope]}
          role="combobox" aria-expanded={shown} aria-controls={listId} aria-autocomplete="list"
          aria-activedescendant={shown && active >= 0 ? `${listId}-${active}` : undefined}
          onChange={e => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onKeyDown={onKey} />
        <button className="btn primary ld-sbox-go" type="submit">{S.button}</button>
      </form>
      {shown && <LandingSearchSuggest id={listId} rows={rows} active={active} query={q.trim()} onHover={setActive} />}
    </div>
  );
}

Object.assign(window, { LandingSearchBox });
