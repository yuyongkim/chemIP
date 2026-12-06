// 최상위 화면 "MSDS 16항목 보기"(?view=msds&chem=<chem_id|CAS>, 등록은 app.jsx APP_SCREENS 한 줄) 셸 — 상태와 배치만.
// 물질 화면 MSDS 탭(product_msds.jsx)은 격자에서 한 항목씩, 이 화면은 KOSHA MSDS 1~16항을 순서대로 한 쪽에(읽기·인쇄용).
// 자료: useMsdsReaderSource(api_msds_reader.jsx) · useMsdsTextRef(api_msds_en.jsx). 조각: MsdsReaderHead · MsdsReaderToc ·
// MsdsReaderSection(줄 표시는 탭과 같은 MsdsSectionRows). 문구: MSDS_READER_LABELS. 스타일: msds_reader.css

function MsdsReaderStatus({ text }) {
  return <div className="msr-view"><p className="msr-status" role="status">{text}</p></div>;
}

function MsdsReaderView() {
  const L = MSDS_READER_LABELS;
  const [link] = useState(() => msdsReaderReadLink(window.location.search));
  const source = useMsdsReaderSource(link.chem);
  const selected = source.data ? source.data.selected : null;
  const textRef = useMsdsTextRef(selected);
  const sections = source.data ? source.data.sections : [];
  const parts = React.useMemo(() => {
    const byNum = {};
    sections.forEach(s => { byNum[s.section_seq] = s; });
    return MSDS_SECTIONS.map(meta => ({ meta, rows: parseSectionRows(byNum[meta.n]) }));
  }, [sections]);
  const toc = parts.map(p => ({ n: p.meta.n, name: msdsSectionName(p.meta), has: p.rows.length > 0 }));
  const filled = toc.filter(t => t.has).length;
  // 주소에 #msds-sNN 이 있으면 항목이 그려진 뒤 그 칸으로(자료가 늦게 와서 브라우저가 스스로 못 옮긴다)
  React.useEffect(() => {
    const id = decodeURIComponent((window.location.hash || "").slice(1));
    const el = selected && /^msds-s\d{2}$/.test(id) ? document.getElementById(id) : null;
    if (el) el.scrollIntoView({ block: "start" });
  }, [selected]);

  if (!link.chem) return <MsdsReaderStatus text={L.noChem} />;
  if (source.loading) return <MsdsReaderStatus text={L.loading} />;
  if (source.error) return <MsdsReaderStatus text={L.failed(source.error)} />;
  if (!selected) return <MsdsReaderStatus text={L.notFound(link.chem)} />;
  return (
    <div className="msr-view">
      <MsdsReaderHead selected={selected} sections={sections} filled={filled} />
      {filled === 0 && <p className="msr-status">{PRODUCT_LABELS.chem.msdsNone}</p>}
      <div className="msr-layout">
        <MsdsReaderToc items={toc} />
        <div className="msr-body">
          {parts.map(p => <MsdsReaderSection key={p.meta.n} meta={p.meta} rows={p.rows} textRef={textRef} />)}
          <p className="msr-top"><a href={msdsReaderAnchorHref("main")} onClick={(e) => msdsReaderJump(e, "main")}>↑ {L.toTop}</a></p>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { MsdsReaderView });
