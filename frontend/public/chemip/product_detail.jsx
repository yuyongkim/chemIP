// 물질 상세 화면 셸 — 머리(product_chem_header.jsx, 주요 물성 줄 포함), 탭 줄(목록: product_tab_list.jsx), 고른 탭 본문,
// 아래 패널(국가별 규제·국내 근거 조문·분류로 걸리는 규제·노출기준·온도별 물성·사고 사례·EPA 집행·텍사스 배출사고·관련 물질·취급 사업장) 배치만 한다. 탭 본문은 product_<탭>.jsx.

function ChemicalEmpty() {
  const L = PRODUCT_LABELS.chem;
  return (
    <div className="card pd-empty-card">
      <Icon name="atom" size={28} className="pd-empty-icon" />
      <h3 className="pd-empty-title">{L.emptyTitle}</h3>
      <p className="pd-empty-hint">{L.emptyHint}</p>
    </div>
  );
}

function ChemicalView({ tab, setTab, selected, anchor = "" }) {
  // Hooks must run in stable order — call before any early return
  const detail = useChemicalDetail(selected?.chem_id);
  useSectionAnchor(anchor); // ?anchor=<키> → 아래 패널로(section_anchor.jsx)
  if (!selected) return <ChemicalEmpty />;
  const sections = detail.data?.sections || [];
  const T = PRODUCT_LABELS.tabs;
  const current = PRODUCT_DETAIL_TABS.find(t => t.k === tab);
  const Body = current?.Component;
  // 탭별 하위 패널 — 선택된 탭 아래에만 렌더한다(목록: product_tab_panels.jsx). 예전엔 아래 11개 패널이 탭과 무관하게
  // 항상 렌더돼 어느 탭을 눌러도 같은 내용이 반복됐다(전체 페이지에 다 나옴). 탭 = 자기 패널만.
  const extraPanels = productTabPanels(tab);
  const leadPanels = productTabPanels(tab, "lead"); // 탭 본문 위에 그릴 패널(해외 규제 탭의 국가별 규제)
  return (
    <div>
      <ChemHeader selected={selected} sections={sections} loading={detail.loading} error={detail.error} setTab={setTab} />
      <div className="tabs" id="pd-tabs">
        {PRODUCT_DETAIL_TABS.map(t => (
          <button key={t.k} aria-selected={tab === t.k} onClick={() => setTab(t.k)} title={T[t.k]?.en !== t.label ? T[t.k]?.en : undefined}>
            {t.label} <span className="n">{typeof t.n === "function" ? t.n({ sections }) : t.n}</span>
          </button>
        ))}
      </div>
      {leadPanels.map((P, i) => (
        <P key={`lead${i}`} selected={selected} sections={sections} loading={detail.loading} error={detail.error} anchor={anchor} />
      ))}
      {Body && <Body selected={selected} sections={sections} loading={detail.loading} error={detail.error} />}
      {extraPanels.map((P, i) => (
        <P key={i} selected={selected} sections={sections} loading={detail.loading} error={detail.error} anchor={anchor} />
      ))}
    </div>
  );
}

Object.assign(window, { ChemicalView });
