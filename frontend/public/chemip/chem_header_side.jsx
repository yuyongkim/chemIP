// 물질 머리 오른쪽 — 구조식(ChemStructure), 큰 단추 셋(KOSHA MSDS 원문 새 창 · MSDS 16항목 탭 · 경고표지 만들기), 자료원 한 줄.
// KOSHA 원문은 MSDS 탭 머리 단추(msds_kosha_link.jsx)와 같은 POST 양식(msdsKoshaOriginal). KOSHA 물질이 아니면 그 단추는 없다.
// 문구: PRODUCT_LABELS.chem.hdr · PRODUCT_LABELS.msds.kosha. 스타일: product_detail.css .pd-side*

function ChemHeaderSide({ selected, sections, structSrc, name, goTab }) {
  const H = PRODUCT_LABELS.chem.hdr;
  const K = PRODUCT_LABELS.msds.kosha;
  const kosha = msdsKoshaOriginal(selected, sections);
  return (
    <aside className="pd-side">
      <ChemStructure src={structSrc} name={name} />
      <div className="pd-side-actions">
        {kosha && (
          <form method="post" action={kosha.action} target="_blank" rel="noopener noreferrer">
            {Object.entries(kosha.fields).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
            <button type="submit" className="btn primary pd-side-btn pd-side-kosha" title={K.hint}>
              <span>{H.kosha}</span><span className="pd-side-sub">{H.newWin} <Icon name="ext" size={12} /></span>
            </button>
          </form>
        )}
        {sections?.length > 0 && (
          <button type="button" className="btn pd-side-btn" onClick={() => goTab("msds")}>
            <Icon name="doc" size={15} /> {H.msds(sections.length)}
          </button>
        )}
        {selected?.chem_id && (
          <a className="btn pd-side-btn" href={ghsLabelHref({ chem: selected.chem_id })} title={GHS_LABELS.link.hint}>
            <Icon name="shield" size={15} /> {GHS_LABELS.link.make}
          </a>
        )}
      </div>
      {kosha?.revised && <p className="pd-side-note">{K.revised(kosha.revised)}</p>}
      {selected?.source && <p className="pd-side-note">{H.source(selected.source)}</p>}
    </aside>
  );
}

Object.assign(window, { ChemHeaderSide });
