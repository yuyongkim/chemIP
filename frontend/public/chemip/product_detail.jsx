// 물질 상세 화면 셸 — 읽는 면 한 장(.pd-sheet, 2026-12-06 디자인 표준 4.4) 안에 머리(product_chem_header.jsx: 머리·출처 줄·집계 줄·
// 동작 줄·유해성 절), 탭 줄(product_tab_bar.jsx, 목록: product_tab_list.jsx), 고른 탭 본문, 그 탭의 아래 패널(product_tab_panels.jsx)을
// 놓는다. 탭 본문은 product_<탭>.jsx. 절은 카드 대신 제목 + 1px 선(product_sheet.css 가 안쪽 .panel·.card 테두리를 걷는다).

function ChemicalEmpty() {
  const L = PRODUCT_LABELS.chem;
  return (
    <div className="pd-sheet">
      <p className="pd-empty">{L.emptyTitle}. {L.emptyHint}</p>
    </div>
  );
}

function ChemicalView({ tab, setTab, selected, anchor = "" }) {
  // Hooks must run in stable order — call before any early return
  const detail = useChemicalDetail(selected?.chem_id);
  useSectionAnchor(anchor); // ?anchor=<키> → 아래 패널로(section_anchor.jsx)
  if (!selected) return <ChemicalEmpty />;
  const sections = detail.data?.sections || [];
  const current = PRODUCT_DETAIL_TABS.find(t => t.k === tab);
  const Body = current?.Component;
  // 탭별 하위 패널 — 선택된 탭 아래에만 렌더한다(목록: product_tab_panels.jsx). 탭 = 자기 패널만.
  const extraPanels = productTabPanels(tab);
  const leadPanels = productTabPanels(tab, "lead"); // 탭 본문 위에 그릴 패널(해외 규제 탭의 국가별 규제)
  return (
    <article className="pd-sheet">
      <ChemHeader selected={selected} sections={sections} loading={detail.loading} error={detail.error} setTab={setTab} />
      <ProductTabBar tab={tab} setTab={setTab} sections={sections} />
      <div className="pd-tabbody">
        {leadPanels.map((P, i) => (
          <P key={`lead${i}`} selected={selected} sections={sections} loading={detail.loading} error={detail.error} anchor={anchor} />
        ))}
        {Body && <Body selected={selected} sections={sections} loading={detail.loading} error={detail.error} />}
        {extraPanels.map((P, i) => (
          <P key={i} selected={selected} sections={sections} loading={detail.loading} error={detail.error} anchor={anchor} />
        ))}
      </div>
    </article>
  );
}

Object.assign(window, { ChemicalView });
