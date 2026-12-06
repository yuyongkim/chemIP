// 물질 머리 · "해당 규제" 줄 — MSDS 15항·2항에서 찾은 규제 표시(chemHdrRegFlags → regChips, 목록은 MSDS_REG_FLAGS)를 상태 배지로
// (2026-12-06 디자인 표준 4.5 ②: 금지·제한 = 위험색, 허가·신고 = 경고색, 나머지 = 정보색). 오른쪽 "규제 전체 보기 →"는 규제·인허가 탭(trade)으로.
// 표시가 하나도 없으면 줄째 그리지 않는다. 문구: PRODUCT_LABELS.chem.hdr. 스타일: product_sheet.css .pd-regs*, .pd-badge

function ChemHeaderRegs({ sections, goTab }) {
  const H = PRODUCT_LABELS.chem.hdr;
  const flags = React.useMemo(() => chemHdrRegFlags(sections), [sections]);
  if (!flags.length) return null;
  return (
    <div className="pd-regs">
      <span className="pd-regs-label" title={H.regsNote}>{H.regs}</span>
      <ul className="pd-regs-list">
        {flags.map(f => <li key={f.label} className={`pd-badge is-${f.tone || "info"}`}>{f.label}</li>)}
      </ul>
      <button type="button" className="pd-textbtn pd-regs-all" onClick={() => goTab("trade")}>{H.regsAll} →</button>
    </div>
  );
}

Object.assign(window, { ChemHeaderRegs });
