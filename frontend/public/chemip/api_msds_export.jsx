// API · MSDS 내려받기에 쓸 번역표. 문서 언어가 영어일 때만 받는다(화면 언어와 상관없이).
// 돌려주는 값 = msdsItemValue 의 ref: { lang, phrases, sentences, terms, nameEn }.

function loadMsdsExportRef(selected, lang) {
  const nameEn = (selected && selected.name_en) || "";
  if (lang !== "en") return Promise.resolve({ lang: "ko", nameEn });
  const chemId = selected && selected.chem_id;
  return Promise.all([
    fetchGhsPhrases().catch(() => null),
    fetchMsdsSentencesEn(),
    chemId ? fetchMsdsTailEn(chemId) : Promise.resolve({}),
  ]).then(([phrases, base, tail]) => ({
    lang: "en", nameEn, phrases, sentences: { ...base.sentences, ...tail }, terms: base.terms,
  }));
}

Object.assign(window, { loadMsdsExportRef });
