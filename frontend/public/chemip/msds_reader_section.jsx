// MSDS 16항목 보기 · 항목 하나 — "§ 05 폭발·화재시 대처"(한국어 화면은 영어 이름을 작게 곁들임) + 줄들(MsdsSectionRows, 탭과 같은 표시기).
// 자료가 없는 항목도 칸은 그려 번호가 끊기지 않게 하고 "이 항목은 자료가 없습니다"를 적는다. 문구: PRODUCT_LABELS.msds. 스타일: msds_reader.css .msr-sec

function MsdsReaderSection({ meta, rows, textRef }) {
  const M = PRODUCT_LABELS.msds;
  const name = msdsSectionName(meta);
  return (
    <section id={msdsReaderSectionId(meta.n)} className={`msr-sec${meta.hazard ? " is-hazard" : ""}`} aria-labelledby={`${msdsReaderSectionId(meta.n)}-h`}>
      <h2 id={`${msdsReaderSectionId(meta.n)}-h`}>
        <span className="n">§ {String(meta.n).padStart(2, "0")}</span> {name}
        {name !== meta.en && <span className="title-en" lang="en">{meta.en}</span>}
      </h2>
      {rows.length > 0
        ? <div className="msr-rows"><MsdsSectionRows rows={rows} textRef={textRef} withCode={false} /></div>
        : <p className="msr-empty">{M.noSection}</p>}
    </section>
  );
}

Object.assign(window, { MsdsReaderSection });
