// 상세 탭 "MSDS" — 16개 항목 격자, 고른 항목 본문, 옆에 §9 물리화학적 특성·§15 법적 규제 현황.
// 문구: PRODUCT_LABELS.msds, 항목 이름: msdsSectionName(data_en.jsx). 순수 함수: product_msds_helpers.jsx. 스타일: product_detail.css.
// 고른 항목 본문 줄: MsdsSectionRows(msds_section_rows.jsx — 16항목 보기 화면과 같이 씀, 2항 그림문자는 그림으로).
// 16항 전부를 한 쪽에서 읽는 화면은 ?view=msds(msds_reader_view.jsx, 물질 머리 "MSDS 16항목 보기").
// 머리의 "내려받기"(PDF·Word, 항목 선택): MsdsExportPanel(msds_export_panel.jsx). "KOSHA 원문 보기": MsdsKoshaLink(msds_kosha_link.jsx).
// 영어 화면: 항목 이름·2항 분류/신호어/H·P 문구·15항 값·서술 문장을 msds_en_helpers.jsx 로 영어로(문장표에 없는 드문 줄만 원문).

function MsdsRegulationPanel({ rows, flags, sentences }) {
  const M = PRODUCT_LABELS.msds;
  return (
    <div className="panel pd-stack">
      <PanelTitle t={M.regulation}><span className="muted">§ 15</span></PanelTitle>
      <div className="body">
        {rows.length === 0 && <div className="muted pd-note">{M.noSec15}</div>}
        {flags.length > 0 && (
          <div className="pd-flag-row">
            {flags.map((f, i) => <span key={i} className={`pd-flag ${f.tone}`}>{f.label}</span>)}
          </div>
        )}
        {rows.map((r, i) => {
          const items = splitReg(r.v);
          const none = items.length === 0; // only "해당없음"
          return (
            <div key={i} className="row pd-row-top">
              <div className="k" title={msdsItemName(r)}>{msdsItemName(r).slice(0, tr(16, 40))}</div>
              <div className="v pd-v-sm">
                {none ? <span className="muted">{M.none}</span>
                  : items.map((it, j) => (
                      <div key={j} className="pd-reg-item">· {msdsUnescape(msdsRegTerm(it, sentences))}</div>
                    ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MSDSTab({ selected, sections, loading, error }) {
  const M = PRODUCT_LABELS.msds;
  const [expanded, setExpanded] = useState(2);
  // 영어 화면에서만 H/P 문구표·문장표를 받는다(한국어 화면은 자료 문구 그대로) — useMsdsTextRef(api_msds_en.jsx).
  const ref = useMsdsTextRef(selected);
  const sentences = ref.sentences;
  const sectionsByNum = React.useMemo(() => {
    const m = {};
    (sections || []).forEach(s => { m[s.section_seq] = s; });
    return m;
  }, [sections]);

  const expandedSection = sectionsByNum[expanded];
  const expandedMeta = MSDS_SECTIONS[expanded - 1];
  const expandedRows = parseSectionRows(expandedSection);
  const sec9rows = parseSectionRows(sectionsByNum[9]);
  const sec15rows = parseSectionRows(sectionsByNum[15]);
  const sec2rows = parseSectionRows(sectionsByNum[2]);
  const regFlags = regChips([sec15rows, sec2rows]);

  return (
    <div className="layout-2col pd-msds">
      <div>
        <div className="pd-tab-head">
          <h3 className="pd-tab-title">{M.heading.ko}{M.heading.en !== M.heading.ko && <span className="title-en" lang="en">{M.heading.en}</span>}</h3>
          <span className="muted pd-meta">
            {M.source(selected.chem_id)}
            {loading && ` · ${PRODUCT_LABELS.status.loading}`}
            {error && ` · ${error}`}
          </span>
          <div className="pd-tab-actions">
            <MsdsKoshaLink selected={selected} sections={sections} />
            <MsdsExportPanel selected={selected} sections={sections} />
          </div>
        </div>
        {M.sourceLangNote && <div className="ui-hint pd-note">{M.sourceLangNote}</div>}
        <div className="msds-grid">
          {MSDS_SECTIONS.map(s => {
            const sec = sectionsByNum[s.n];
            const status = sec ? sectionStatus(sec) : "missing";
            const isExpanded = expanded === s.n;
            return (
              <div
                key={s.n}
                className={`msds-item ${s.hazard ? "hazard" : ""}${isExpanded ? " is-open" : ""}`}
                role="button" tabIndex={0} aria-pressed={isExpanded}
                onClick={() => setExpanded(s.n)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setExpanded(s.n); } }}
              >
                <div className="n">§ {String(s.n).padStart(2, "0")}</div>
                <div className="t">{msdsSectionName(s)}</div>
                {msdsSectionName(s) !== s.en && <div className="kr" lang="en">{s.en}</div>}
                <div className="status">
                  <span>{status === "ok" ? M.cached : status === "empty" ? M.noData : "—"}</span>
                  <span>{status === "ok" ? "OK" : status === "empty" ? "—" : (loading ? "…" : "○")}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="panel pd-section-panel">
          <h3>
            <b>§ {String(expanded).padStart(2, "0")} · {msdsSectionName(expandedMeta)}{expandedMeta && msdsSectionName(expandedMeta) !== expandedMeta.en && <span className="title-en" lang="en">{expandedMeta.en}</span>}</b>
          </h3>
          <div className="body">
            {expandedRows.length === 0 && (
              <div className="muted pd-empty-line">
                {loading ? M.loadingSection : error ? PRODUCT_LABELS.status.error(error) : M.noSection}
              </div>
            )}
            <MsdsSectionRows rows={expandedRows} textRef={ref} />
          </div>
        </div>
      </div>

      <aside className="pd-msds-side">
        <div className="panel">
          <PanelTitle t={M.physical}><span className="muted">§ 09</span></PanelTitle>
          <div className="body">
            {sec9rows.length === 0 && <div className="muted pd-note">{M.noSec9}</div>}
            {sec9rows.slice(0, 10).map((r, i) => (
              <div key={i} className="row">
                <div className="k" title={msdsItemName(r)}>{msdsItemName(r).slice(0, tr(14, 32))}</div>
                <div className="v pd-v-sm">{msdsUnescape(msdsItemValue(r, ref))}</div>
              </div>
            ))}
          </div>
        </div>
        <MsdsRegulationPanel rows={sec15rows} flags={regFlags} sentences={sentences} />
      </aside>
    </div>
  );
}

Object.assign(window, { MSDSTab });
