// API · MSDS 16항목 보기 화면(?view=msds&chem=, msds_reader_view.jsx)의 자료 — 물질 상세(정적 자료 먼저) 하나.
// chem 이 CAS 면 같은 CAS 의 KOSHA 물질(MSDS 있음)을 먼저 고른다(resolveLinkChemId, api_chemicals.jsx).
// 영어 화면에서 영문명이 없으면 f/<CAS>.json names.en 에서 하나 채운다(useEnglishNameFill 과 같은 규칙, chemPickEnName).
// 돌려주는 값: { selected: { chem_id, name, name_en, cas_no, source }, sections } 또는 null(chem 없음·없는 물질). 화면은 fetch 하지 않고 이 훅만 쓴다.

async function fetchMsdsReaderSource(chem) {
  if (!chem) return null;
  const id = await resolveLinkChemId(chem);
  let d = null;
  try {
    d = await fetchChemicalDetail(id);
  } catch (e) {
    if (/^404 /.test(String((e && e.message) || ""))) return null; // 없는 물질 = "찾지 못했습니다"(apiErrorFrom 의 "404 Not Found")
    throw e;
  }
  if (!d) return null;
  const selected = { chem_id: id, name: d.name || id, name_en: d.name_en || "", cas_no: d.cas_no || "", source: d.source || "" };
  if (!selected.name_en && selected.cas_no && tr(false, true)) {
    try {
      const f = await fetchFacts(selected.cas_no);
      selected.name_en = chemPickEnName(f && f.names && f.names.en) || "";
    } catch (e) { /* 영문명은 없어도 된다 */ }
  }
  return { selected, sections: d.sections || [] };
}

function useMsdsReaderSource(chem) {
  return useApi(() => fetchMsdsReaderSource(chem), [chem]);
}

Object.assign(window, { fetchMsdsReaderSource, useMsdsReaderSource });
