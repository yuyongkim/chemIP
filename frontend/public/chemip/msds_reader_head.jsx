// MSDS 16항목 보기 · 머리 — 돌아가기 링크(물질 화면 MSDS 탭) · 물질 이름(chemDisplayNames)·CAS · 출처 줄 · 동작 줄
// (KOSHA 원문 보기 MsdsKoshaLink · 내려받기 MsdsExportPanel · 인쇄). 인쇄는 이 쪽 그대로(msds_reader.css @media print).
// 문구: MSDS_READER_LABELS · PRODUCT_LABELS.msds. 스타일: msds_reader.css .msr-head*

function MsdsReaderHead({ selected, sections, filled }) {
  const L = MSDS_READER_LABELS;
  const M = PRODUCT_LABELS.msds;
  const names = chemDisplayNames(selected);
  return (
    <header className="msr-head">
      <a className="msr-back" href={msdsReaderSubstanceHref(selected.chem_id)}>← {L.back}</a>
      <p className="msr-kicker">{L.title}{L.titleSub && <span className="title-en" lang="en">{L.titleSub}</span>}</p>
      <h1 className="msr-title">{names.primary}{names.secondary && <span className="msr-title-sub">{names.secondary}</span>}</h1>
      <p className="msr-ids">
        {selected.cas_no && <span className="msr-cas">{L.cas} <b className="mono">{selected.cas_no}</b></span>}
        <span className="msr-src">{M.source(selected.chem_id)} · {L.filled(filled)}</span>
      </p>
      <div className="msr-actions">
        <MsdsKoshaLink selected={selected} sections={sections} />
        <MsdsExportPanel selected={selected} sections={sections} />
        <button type="button" className="btn sm" title={L.printHint} onClick={() => window.print()}>{L.print}</button>
      </div>
      {M.sourceLangNote && <p className="ui-hint msr-note">{M.sourceLangNote}</p>}
    </header>
  );
}

Object.assign(window, { MsdsReaderHead });
