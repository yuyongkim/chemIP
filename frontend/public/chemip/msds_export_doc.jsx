// MSDS 내려받기 · 문서 자료 만들기(순수 함수). PDF(msds_export_print.jsx)와 Word(msds_export_docx.jsx)가 같은 자료를 그린다.
// 입력: selected(물질), sections(API 의 section 목록), picks(항목 번호), ref(api_msds_export.jsx: lang·번역표), today("YYYY-MM-DD").
// 출력: { lang, text, title, meta: [{k, v}], included, sections: [{ n, title, sub, rows: [{ code, lev, name, value, pictos }] }], footer: [..] }

const MSDS_EXPORT_REVISED_CODE = "P0604";   // 16항 "최종 개정일자"
const MSDS_EXPORT_CAS_CODE = "C06";         // 3항 "CAS 번호"
const MSDS_EXPORT_NAME_CODES = ["A02", "C02"]; // 1항 제품명, 3항 물질명

function msdsExportFind(sections, n, code) {
  const sec = (sections || []).find(s => s.section_seq === n);
  const row = parseSectionRows(sec).find(r => r.code === code);
  return row ? String(row.v).trim() : "";
}

function msdsExportRows(section, ref) {
  return parseSectionRows(section).map(r => {
    const isPict = r.code === GHS_MSDS_ITEMS.pictograms;
    return {
      code: r.code || "",
      lev: Number(r.lev) || 1,
      name: msdsItemName(r, ref.lang),
      value: isPict ? "" : msdsUnescape(msdsItemValue(r, ref)),
      pictos: isPict ? ghsParsePictograms(r.v).codes : null,
    };
  });
}

function buildMsdsExportDoc({ selected, sections, picks, ref, today }) {
  const lang = ref.lang === "en" ? "en" : "ko";
  const T = msdsExportDocText(lang);
  const names = chemDisplayNames(selected || {});
  // 물질 목록에 이름이 없는 KOSHA 기록은 1항 제품명·3항 물질명에서
  const krName = names.krName || msdsExportFind(sections, 1, MSDS_EXPORT_NAME_CODES[0]) || msdsExportFind(sections, 3, MSDS_EXPORT_NAME_CODES[1]);
  const enName = names.enName || ref.nameEn || "";
  const name = lang === "en" ? (enName || krName) : (krName || enName);
  const other = lang === "en" ? krName : enName;
  const cas = (selected && selected.cas_no) || msdsExportFind(sections, 3, MSDS_EXPORT_CAS_CODE);
  const kosha = selected && /^\d{6}$/.test(String(selected.chem_id || "")) ? selected.chem_id : "";
  const revised = msdsExportFind(sections, 16, MSDS_EXPORT_REVISED_CODE);
  const byNum = {};
  (sections || []).forEach(s => { byNum[s.section_seq] = s; });
  const order = [...new Set(picks)].filter(n => n >= 1 && n <= 16).sort((a, b) => a - b);
  const meta = [
    { k: T.name, v: name || "—" },
    other && other !== name ? { k: lang === "en" ? T.nameKo : T.nameEn, v: other } : null,
    cas ? { k: T.cas, v: cas } : null,
    kosha ? { k: T.koshaId, v: kosha } : null,
    revised ? { k: T.revised, v: revised } : null,
  ].filter(Boolean);
  return {
    lang,
    text: T,
    title: T.title,
    name: name || "",
    cas,
    meta,
    included: T.sectionsIncluded(order.join(", ")),
    sections: order.map(n => {
      const s = MSDS_SECTIONS[n - 1];
      return { n, title: lang === "en" ? s.en : s.kr, sub: lang === "en" ? "" : s.en, rows: msdsExportRows(byNum[n], ref) };
    }),
    footer: [T.source, T.generated(today), T.note],
  };
}

// 내려받을 파일 이름(확장자 빼고): MSDS_<CAS 또는 KOSHA 번호>_<언어>.
function msdsExportFileBase(doc, selected) {
  const id = doc.cas || (selected && selected.chem_id) || "substance";
  return `MSDS_${String(id).replace(/[^\w.-]+/g, "_")}_${doc.lang}`;
}

Object.assign(window, { buildMsdsExportDoc, msdsExportFileBase });
