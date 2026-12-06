// 물질 머리 오른쪽(2026-12-06 디자인 표준 4.7 #0) — 신호어 상태 배지 + GHS 그림문자(작게, 이름은 alt·title) + 구조식 작은 그림(120px).
// 물질을 알아보게만 한다. 자세한 유해성은 아래 유해성 절(chem_header_hazard.jsx), 큰 구조식은 MSDS 탭의 구조·식별자 절(product_structure.jsx).
// 예전 큰 단추(KOSHA 원문·MSDS·경고표지·질문)는 동작 줄(chem_header_actions.jsx)로, 자료원 글은 출처 줄(chem_header_source.jsx)로 옮겼다.
// 자료: MSDS 2항(ghsSection2). 문구: GHS_LABELS. 스타일: product_sheet.css .pd-side*

function ChemHeaderSide({ sections, struct, name }) {
  const G = GHS_LABELS;
  const g = React.useMemo(() => ghsSection2(sections || []), [sections]);
  const hasHz = g.has && (g.signal || g.pictograms.length > 0);
  return (
    <aside className="pd-side">
      {hasHz && (
        <div className="pd-side-hz">
          {g.signal && <span className={`pd-badge is-${g.signal}`}>{G.signal[g.signal]}</span>}
          {g.pictograms.length > 0 && (
            <ul className="pd-side-picts">
              {g.pictograms.map(code => (
                <li key={code}><img src={chemipImage(ghsPictogramSrc(code))} alt={G.pictograms[code] || code} title={G.pictograms[code] || code} /></li>
              ))}
            </ul>
          )}
        </div>
      )}
      <ChemStructure struct={struct} name={name} small />
    </aside>
  );
}

Object.assign(window, { ChemHeaderSide });
