// 물질 머리 · 위험 표시 줄 — 그림문자(이름 붙임) | 신호어 | H 문구(앞 6개, 나머지는 MSDS 탭으로).
// 자료: MSDS 2항(ghsSection2), 영어 화면은 GHS 문구표(fetchGhsPhrases). 줄 모양: chemHdrHazards. 2항이 없으면 그리지 않는다.
// 문구: PRODUCT_LABELS.chem.hdr, 그림문자 이름·신호어 GHS_LABELS. 스타일: product_detail.css .pd-hz*

function ChemHeaderHazard({ sections, goTab }) {
  const H = PRODUCT_LABELS.chem.hdr;
  const G = GHS_LABELS;
  const phrases = useApi(() => (CHEMIP_LANG === "en" ? fetchGhsPhrases() : Promise.resolve(null)), []).data;
  const g = React.useMemo(() => ghsSection2(sections || []), [sections]);
  if (!g.has || (!g.pictograms.length && !g.signal && !g.hazards.length)) return null;
  const hz = chemHdrHazards(g, phrases, CHEMIP_LANG);
  return (
    <section className="pd-hz" aria-label={H.hazardAria}>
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
      <div className={`pd-hz-signal is-${g.signal || "none"}`}>
        <small>{H.signal}</small>
        <b>{G.signal[g.signal || "none"]}</b>
      </div>
      {hz.shown.length > 0 && (
        <ul className="pd-hz-codes">
          {hz.shown.map(h => <li key={h.code}><code>{h.code}</code><span>{h.text}</span></li>)}
          {hz.more > 0 && (
            <li className="pd-hz-more"><button type="button" onClick={() => goTab("msds")}>{H.moreH(hz.more)}</button></li>
          )}
        </ul>
      )}
    </section>
  );
}

Object.assign(window, { ChemHeaderHazard });
