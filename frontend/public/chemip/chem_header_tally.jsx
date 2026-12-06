// 물질 머리 · 집계 줄(2026-12-06 디자인 표준 4.7 #2) — "국내 법령 13 · 목록 20 · 인허가·신고 21 · 수입·수출 의무 3 · 해외 9개국 목록 12 · HS 4".
// 예전 숫자 칸(타일) 대신 한 줄이고, 항목을 누르면 그 탭을 열고 해당 절로 간다(goSection). 숫자 계산: chemHdrTally(chem_header_core.jsx) → regCounts(reg_counts.jsx).
// 자료: 수출입 통제(useTradeControls, 상대국 없음) 수입·수출 두 방향 — 정적 물질 페이지 요약과 같은 자료·같은 정의. 정적 자료 먼저.
// 두 방향 응답(useApi 상태 imp·exp)은 product_chem_header.jsx 가 한 번 받아 사실문(chem_header_fact.jsx)과 나눠 준다.
// 문구: PRODUCT_LABELS.chem.hdr.tally(항목 이름, notes = 숫자 정의 풍선 도움말). 스타일: product_sheet.css .pd-tally

function ChemHeaderTally({ cas, imp, exp, goSection }) {
  const T = PRODUCT_LABELS.chem.hdr.tally;
  const items = React.useMemo(() => chemHdrTally(imp.data, exp.data), [imp.data, exp.data]);
  if (!cas || !items.length) return null;
  const label = (it) => (typeof T[it.k] === "function" ? T[it.k](it.j) : T[it.k]);
  const notes = T.notes || {};
  return (
    <nav className="pd-tally" aria-label={T.aria}>
      <ul>
        {items.map(it => (
          <li key={it.k} className={it.n ? undefined : "is-zero"}>
            <a href={`#${it.anchor}`} title={notes[it.k] || undefined} onClick={(e) => { e.preventDefault(); goSection(it.tab, it.anchor); }}>
              <span className="pd-tally-l">{label(it)}</span> <b className="tnum">{Number(it.n || 0).toLocaleString()}</b>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

Object.assign(window, { ChemHeaderTally });
