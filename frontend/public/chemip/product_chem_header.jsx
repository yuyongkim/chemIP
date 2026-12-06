// 물질 상세 머리(2026-12-06 디자인 표준 design/CHEMIP_DESIGN_BENCHMARK_v1.md 4.7 #0~#4) — 위에서 아래로:
//   머리: 이름(화면 언어 이름 · 다른 언어 이름, chemDisplayNames; KOSHA 관용명은 작은 줄) + 식별번호 한 줄(chem_header_ids)
//         | 오른쪽: 신호어 배지 · 그림문자(작게) · 구조식 작은 그림(chem_header_side)
//   → 사실문(chem_header_fact, 4.7 #1 — 정적 물질 페이지 요약과 같은 문장) → 출처 줄(chem_header_source) → 집계 줄(chem_header_tally, 누르면 해당 탭의 절로) → 동작 줄(chem_header_actions: 주 단추 하나 + 보조 하나 + 글자 단추)
//   → MSDS 15항 규제 표시(chem_header_regs) → 유해성 절(chem_header_hazard).
// 예전(시안 05) 머리 안 "주요 물성" 칸 줄은 물리·화학 성질 절(product_facts_strip.jsx)로, 큰 구조식은 구조·식별자 절(product_structure.jsx)로
// 옮겨 MSDS 탭 아래 패널이 되었다(표준 4.7 #8·#9). 머리 맨 위 영문 대문자 고정폭 줄은 없앴다.
// 물성 파일(useFacts)은 여기서 한 번 받아 식별번호·구조식이 함께 쓴다. 수출입 통제 수입·수출(useTradeControls)도 여기서 한 번 받아 사실문·집계 줄이 함께 쓴다. 문구: PRODUCT_LABELS.chem. 스타일: product_sheet.css(.pd-hdr*)

// 탭으로 옮기고 탭 줄을 화면 위로(동작 줄 "MSDS 16항목 보기"·"규제 전체 보기"·"H 문구 더 보기")
function chemHdrGoTab(setTab) {
  return (k) => {
    if (setTab) setTab(k);
    requestAnimationFrame(() => {
      const el = document.getElementById("pd-tabs");
      if (el) el.scrollIntoView({ block: "start", behavior: "smooth" });
    });
  };
}

// 탭을 열고 그 안의 절(id)로 — 절은 탭 자료가 온 뒤에 그려지므로 잠깐(최대 4초) 기다린다. 끝내 없으면 탭 줄로.
function chemHdrGoSection(setTab) {
  return (k, id) => {
    if (setTab) setTab(k);
    let tries = 0;
    const look = () => {
      const el = id && document.getElementById(id);
      if (el) { el.scrollIntoView({ block: "start", behavior: "smooth" }); return; }
      tries += 1;
      if (tries < 40) { setTimeout(look, 100); return; }
      const bar = document.getElementById("pd-tabs");
      if (bar) bar.scrollIntoView({ block: "start", behavior: "smooth" });
    };
    requestAnimationFrame(look);
  };
}

function ChemHeader({ selected, sections, loading, error, setTab }) {
  const L = PRODUCT_LABELS.chem;
  const { primary, secondary, synonym } = chemDisplayNames(selected);
  const facts = useFacts(selected?.cas_no || "");
  const goTab = chemHdrGoTab(setTab);
  const goSection = chemHdrGoSection(setTab);
  const ids = chemHdrIds(selected, facts.data, L.hdr.ids);
  const cas = selected?.cas_no || "";
  const imp = useTradeControls(cas, "import", "");
  const exp = useTradeControls(cas, "export", "");
  return (
    <div className="pd-hdr-wrap">
      <header className="pd-hdr">
        <div className="pd-hdr-main">
          <h1 className="pd-hdr-name">{primary}{secondary && <span className="pd-name-en">{secondary}</span>}</h1>
          {synonym && <p className="pd-name-syn">{L.synonym} <span data-source-text="">{synonym}</span></p>}
          <ChemHeaderIds ids={ids} />
        </div>
        <ChemHeaderSide sections={sections} struct={chemHdrStructure(facts.data)} name={primary} />
      </header>
      <ChemHeaderFact name={primary} cas={cas} imp={imp} exp={exp} sections={sections} loading={loading} />
      <ChemHeaderSource selected={selected} sections={sections} loading={loading} error={error} />
      <ChemHeaderTally cas={cas} imp={imp} exp={exp} goSection={goSection} />
      <ChemHeaderActions selected={selected} sections={sections} name={primary} goTab={goTab} />
      <ChemHeaderRegs sections={sections} goTab={goTab} />
      <ChemHeaderHazard sections={sections} goTab={goTab} />
    </div>
  );
}

Object.assign(window, { ChemHeader, chemHdrGoTab, chemHdrGoSection });
