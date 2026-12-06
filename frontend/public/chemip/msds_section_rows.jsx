// MSDS 한 항목의 줄들(표시만) — 물질 화면 MSDS 탭(product_msds.jsx)과 MSDS 16항목 보기 화면(msds_reader_section.jsx)이 같이 쓴다.
// rows: parseSectionRows(product_msds_helpers.jsx). textRef: useMsdsTextRef(api_msds_en.jsx) — 영어 화면의 H/P 문구·문장표.
// withCode: 왼쪽 칸에 KOSHA 항목 코드(B0402 …)를 두고 오른쪽에 "항목 이름: 값"(탭, 기본) / false 면 왼쪽 칸 = 항목 이름(읽기 화면).
// 2항 "그림문자"(B0402) 값은 그림으로(GhsMsdsPictograms). 줄 모양: 탭은 app.css .panel .row, 읽기 화면은 msds_reader.css .msr-rows.

// KOSHA 값은 여러 줄을 "|" 로 잇는다 — 읽기 화면은 줄을 나눠 보인다(CSS white-space: pre-line). 탭은 원래대로 한 줄.
function msdsRowLines(text) {
  return String(text == null ? "" : text).split("|").map(s => s.trim()).filter(Boolean).join("\n");
}

function MsdsSectionRows({ rows, textRef, withCode = true }) {
  return (rows || []).map((r, i) => {
    const text = msdsUnescape(msdsItemValue(r, textRef));
    const value = r.code === GHS_MSDS_ITEMS.pictograms
      ? <GhsMsdsPictograms text={r.v} />
      : <span className={withCode ? "muted" : undefined}>{withCode ? text : msdsRowLines(text)}</span>;
    const lev = r.lev > 1 ? ` is-lev${Math.min(r.lev, 3)}` : "";
    return withCode ? (
      <div key={`${r.code}-${i}`} className="row">
        <div className="k">{r.code || "·"}</div>
        <div className="v">{msdsItemName(r)}: {value}</div>
      </div>
    ) : (
      <div key={`${r.code}-${i}`} className={`row${lev}`}>
        <div className="k">{msdsItemName(r)}</div>
        <div className="v">{value}</div>
      </div>
    );
  });
}

Object.assign(window, { MsdsSectionRows });
