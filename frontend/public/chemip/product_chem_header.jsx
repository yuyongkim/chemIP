// 물질 상세 머리(시안 05, 2026-12-05) — 위에서 아래로: 이름(화면 언어 이름 · 다른 언어 이름, chemDisplayNames; KOSHA 관용명은 작은 줄)
// → 식별번호 칸(chem_header_ids) → 위험 표시 줄(그림문자·신호어·H 문구, chem_header_hazard) → 주요 물성(product_facts_strip)
// → 해당 규제(chem_header_regs) → 작은 링크 줄. 오른쪽: 구조식·KOSHA 원문·MSDS·경고표지 단추(chem_header_side).
// 참고: PubChem 물질 머리, ECHA CHEM 정보 카드, KOSHA MSDS. 예전 오른쪽 작은 통계 4칸(MSDS 수·CAS·자료원·상태)은
// 맨 위 작은 줄(자료원·물질 ID·MSDS 항목 수·오류)과 단추로 옮겼다.
// 물성 파일(useFacts)은 여기서 한 번 받아 식별번호·구조식·주요 물성이 함께 쓴다.
// 문구: PRODUCT_LABELS.chem. 스타일: product_detail.css(.pd-hdr*, .pd-ids*, .pd-hz*, .pd-side*, .pd-regs*).

// 탭으로 옮기고 탭 줄을 화면 위로(머리 단추·"규제 전체 보기"·"H 문구 더 보기")
function chemHdrGoTab(setTab) {
  return (k) => {
    if (setTab) setTab(k);
    requestAnimationFrame(() => {
      const el = document.getElementById("pd-tabs");
      if (el) el.scrollIntoView({ block: "start", behavior: "smooth" });
    });
  };
}

function ChemHeaderMeta({ selected, sections, loading, error }) {
  const L = PRODUCT_LABELS.chem;
  return (
    <div className="id-row pd-hdr-meta">
      <span>{selected?.source || "—"}</span>
      <span className="mono">{L.idLabel} {selected?.chem_id}</span>
      <span className="pd-msds-count">
        {loading ? L.loadingMsds
          : sections?.length ? L.msdsCount(sections.length)
          : selected?.has_msds ? L.msdsPending
          : L.msdsNone}
      </span>
      {error && <span className="pd-hazard-text">{error}</span>}
    </div>
  );
}

function ChemHeader({ selected, sections, loading, error, setTab }) {
  const L = PRODUCT_LABELS.chem;
  const { primary, secondary, synonym } = chemDisplayNames(selected);
  const facts = useFacts(selected?.cas_no || "");
  const goTab = chemHdrGoTab(setTab);
  const ids = chemHdrIds(selected, facts.data, L.hdr.ids);
  return (
    <div className="chem-hdr pd-hdr">
      <div className="pd-hdr-main">
        <ChemHeaderMeta selected={selected} sections={sections} loading={loading} error={error} />
        <h1 className="pd-hdr-name">{primary}{secondary && <span className="pd-name-en">{secondary}</span>}</h1>
        {synonym && <div className="muted pd-name-syn">{L.synonym} <span data-source-text="">{synonym}</span></div>}
        <ChemHeaderIds ids={ids} />
        <ChemHeaderHazard sections={sections} goTab={goTab} />
      </div>
      <ChemHeaderSide selected={selected} sections={sections} structSrc={chemHdrStructureSrc(facts.data)} name={primary} goTab={goTab} />
      <div className="pd-hdr-wide">
        <KeyFactsStrip selected={selected} facts={facts.data || null} />
        <ChemHeaderRegs sections={sections} goTab={goTab} />
        <div className="pd-hdr-links">
          <a className="detail-open-link" href={`/chemical/${selected?.chem_id}`}>
            <Icon name="ext" size={13} /> {L.openFull}
          </a>
          <FeedbackReportLink selected={selected} />
          <CalcSubstanceLink selected={selected} sections={sections} />
          <CalcFluidLink selected={selected} />
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ChemHeader });
