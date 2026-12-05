// 물질 머리 · "해당 규제" 줄 — MSDS 15항·2항에서 찾은 규제 표시(chemHdrRegFlags → regChips, 목록은 MSDS_REG_FLAGS),
// 오른쪽 "규제 전체 보기"는 규제·인허가 탭(trade)으로. 표시가 하나도 없으면 줄째 그리지 않는다.
// 문구: PRODUCT_LABELS.chem.hdr. 스타일: product_detail.css .pd-regs*

function ChemHeaderRegs({ sections, goTab }) {
  const H = PRODUCT_LABELS.chem.hdr;
  const flags = React.useMemo(() => chemHdrRegFlags(sections), [sections]);
  if (!flags.length) return null;
  return (
    <div className="pd-regs">
      <span className="pd-regs-label" title={H.regsNote}>{H.regs}</span>
      <ul className="pd-regs-list">
        {flags.map(f => <li key={f.label} className={`pd-reg is-${f.tone}`}>{f.label}</li>)}
      </ul>
      <button type="button" className="pd-regs-all" onClick={() => goTab("trade")}>{H.regsAll} <Icon name="chev" size={12} /></button>
    </div>
  );
}

Object.assign(window, { ChemHeaderRegs });
