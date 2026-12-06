// 물질 머리 · 사실문(2026-12-06 디자인 표준 4.7 #1) — 이름·식별번호 아래, 출처 줄·집계 줄 앞 한 문장.
// "벤젠(CAS 71-43-2)에 대해 확인된 규제: 국내 13개 법령 28개 목록, 인허가·신고 25건, …. 안전보건공단 MSDS 기준 신호어는 '위험'이며 …"
// 정적 물질 페이지(scripts/seo_pages/render.py _summary)와 같은 문장 틀(PRODUCT_LABELS.chem.hdr.fact)·같은 숫자(regCounts, 집계 줄과 같은 자료).
// 자료: 수출입 통제 수입·수출(product_chem_header.jsx 가 한 번 받아 집계 줄과 나눠 준다) + MSDS 2항(sections).
// 둘 다 올 때까지는 아무것도 그리지 않는다(0 이 잠깐 보이지 않게). 한 방향이라도 실패하면 그리지 않는다. 스타일: product_sheet.css .pd-hdr-fact

function ChemHeaderFact({ name, cas, imp, exp, sections, loading }) {
  const T = PRODUCT_LABELS.chem.hdr.fact;
  const ready = (s) => s && !s.loading && !s.error && s.data && !s.data.error;
  const text = React.useMemo(() => {
    if (!cas || loading || !ready(imp) || !ready(exp)) return "";
    const g = ghsSection2(sections || []);
    const hz = { signal: g.signal ? GHS_LABELS.signal[g.signal] : "", h: chemHdrHCodes(g).length };
    return chemHdrFactText(name, cas, regCounts(imp.data, exp.data), hz, T);
  }, [name, cas, imp, exp, sections, loading, T]);
  if (!text) return null;
  return <p className="pd-hdr-fact" id="pd-fact">{text}</p>;
}

Object.assign(window, { ChemHeaderFact });
