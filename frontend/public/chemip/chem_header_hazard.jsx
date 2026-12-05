// 물질 상세 · 유해성 절(2026-12-06 디자인 표준 4.7 #4) — 신호어 배지 | 그림문자(이름 붙임) | H 문구(코드 고정폭 + 문장, 앞 6개, 나머지는 MSDS 탭으로).
// 자료: MSDS 2항(ghsSection2), 영어 화면은 GHS 문구표(fetchGhsPhrases). 줄 모양: chemHdrHazards. 2항이 없으면 그리지 않는다.
// 틀: PdSection(product_section.jsx). 문구: PRODUCT_LABELS.chem.hdr, 그림문자 이름·신호어 GHS_LABELS. 스타일: product_sheet.css .pd-hz*

function ChemHeaderHazard({ sections, goTab }) {
  const H = PRODUCT_LABELS.chem.hdr;
  const G = GHS_LABELS;
  const phrases = useApi(() => (CHEMIP_LANG === "en" ? fetchGhsPhrases() : Promise.resolve(null)), []).data;
  const g = React.useMemo(() => ghsSection2(sections || []), [sections]);
  if (!g.has || (!g.pictograms.length && !g.signal && !g.hazards.length)) return null;
  const hz = chemHdrHazards(g, phrases, CHEMIP_LANG);
  return (
    <PdSection id="pd-hazard" title={H.hazardTitle} aria={H.hazardAria} source={H.hazardSource}>
      <p className="pd-hz-signal">
        <span className="pd-hz-k">{H.signal}</span>
        <span className={`pd-badge is-${g.signal || "none"}`}>{G.signal[g.signal || "none"]}</span>
      </p>
      {g.pictograms.length > 0 && (
        <ul className="pd-hz-picts">
          {g.pictograms.map(code => (
            <li key={code}>
              <img src={chemipAsset(ghsPictogramSrc(code))} alt="" />
              <span>{G.pictograms[code] || code}</span>
            </li>
          ))}
        </ul>
      )}
      {hz.shown.length > 0 && (
        <ul className="pd-hz-codes">
          {hz.shown.map(h => <li key={h.code}><code>{h.code}</code><span>{h.text}</span></li>)}
        </ul>
      )}
      {hz.more > 0 && (
        <button type="button" className="pd-textbtn pd-hz-more" onClick={() => goTab("msds")}>{H.moreH(hz.more)} →</button>
      )}
    </PdSection>
  );
}

Object.assign(window, { ChemHeaderHazard });
