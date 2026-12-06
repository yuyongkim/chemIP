// 물질 머리 · 동작 줄(2026-12-06 디자인 표준 4.10) — 주 단추 하나(MSDS 16항목 보기 → ?view=msds 16항 한 쪽 화면, msds_reader_view.jsx)
// + 보조 단추 하나(경고표지 만들기), 나머지는 글자 단추 줄: KOSHA 원문 열기 ↗(msds_kosha_link.jsx 와 같은 POST 양식) · 오류 신고 · 계산기 링크
// (옛 "전체 상세페이지 열기"(/chemical/<id>)는 운영에서 같은 물질 화면을 다시 여는 겹친 링크라 2026-12-06 뺐다)
// · "이 물질에 대해 질문 →"(질문 화면이 등록돼 있을 때만, chemAskHref). 단추 안에 설명 글을 넣지 않는다.
// 문구: PRODUCT_LABELS.chem(·hdr) · PRODUCT_LABELS.msds.kosha · GHS_LABELS.link · ASSISTANT_LABELS. 스타일: product_sheet.css .pd-actions*, .pd-links

function ChemHeaderActions({ selected, sections, name }) {
  const L = PRODUCT_LABELS.chem;
  const H = L.hdr;
  const K = PRODUCT_LABELS.msds.kosha;
  const kosha = msdsKoshaOriginal(selected, sections);
  const ask = chemAskHref(selected, name, typeof APP_SCREENS !== "undefined" ? APP_SCREENS : []);
  const hasMsds = sections?.length > 0;
  const hasLabel = !!selected?.chem_id;
  return (
    <div className="pd-actions">
      {(hasMsds || hasLabel) && (
        <div className="pd-actions-btns">
          {hasMsds && <a className="btn primary pd-btn" href={msdsReaderHref({ chem: selected.chem_id })}>{H.msds(sections.length)}</a>}
          {hasLabel && (
            <a className={`btn pd-btn${hasMsds ? "" : " primary"}`} href={ghsLabelHref({ chem: selected.chem_id })} title={GHS_LABELS.link.hint}>
              {GHS_LABELS.link.make}
            </a>
          )}
        </div>
      )}
      <div className="pd-links">
        {kosha && (
          <form method="post" action={kosha.action} target="_blank" rel="noopener noreferrer">
            {Object.entries(kosha.fields).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
            <button type="submit" className="pd-textbtn" title={K.hint}>{H.koshaOpen} ↗</button>
          </form>
        )}
        <FeedbackReportLink selected={selected} />
        <CalcSubstanceLink selected={selected} sections={sections} />
        <CalcFluidLink selected={selected} />
        {ask && <a className="pd-textlink pd-ask" href={ask} title={ASSISTANT_LABELS.askAboutHint}>{ASSISTANT_LABELS.askAbout} →</a>}
      </div>
    </div>
  );
}

Object.assign(window, { ChemHeaderActions });
