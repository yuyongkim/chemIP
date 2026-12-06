// 물질 머리 · 출처 줄(2026-12-06 디자인 표준 4.5 "출처·갱신 줄") — 자료원 · 물질 ID · MSDS 항목 수 · ChemIP 자료 개정일 · 오류.
// 예전 머리 맨 위 고정폭 작은 줄(ChemHeaderMeta)과 오른쪽 단추 아래 작은 글을 한 줄로 모았다. 문구: PRODUCT_LABELS.chem(·hdr·msds.kosha)

function ChemHeaderSource({ selected, sections, loading, error }) {
  const L = PRODUCT_LABELS.chem;
  const K = PRODUCT_LABELS.msds.kosha;
  const kosha = msdsKoshaOriginal(selected, sections);
  const msds = loading ? L.loadingMsds
    : sections?.length ? L.msdsCount(sections.length)
    : selected?.has_msds ? L.msdsPending
    : L.msdsNone;
  return (
    <p className="pd-src pd-hdr-src">
      {selected?.source && <span>{L.hdr.source(selected.source)}</span>}
      {selected?.chem_id && <span>{L.idLabel} <span className="mono">{selected.chem_id}</span></span>}
      <span>{msds}</span>
      {kosha?.revised && <span>{K.revised(kosha.revised)}</span>}
      {error && <span className="pd-hazard-text">{error}</span>}
    </p>
  );
}

Object.assign(window, { ChemHeaderSource });
