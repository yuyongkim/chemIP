// 용어사전 실무 안내 등록 목록 — 분류 하나 = 파일 두 개(glossary_guide_<분류>.jsx · _en.jsx) + 아래 한 줄(+ index.html 두 줄).
// 항목 모양(용어 key → 안내):
//   { use: ["실무에서 어디서·어떻게 쓰는지 한 문장", …],          // 2–4개
//     faq: [{ q: "자주 묻는 질문", a: "답 1–3문장" }, …],          // 2–4개
//     src: ["KOSHA GUIDE C-C-37-2026", "산업안전보건법 제44조"] }  // 근거(선택). 숫자·기준값은 근거가 있을 때만 쓴다.
// 영어판은 같은 key 에 영어 문장. 한쪽 언어에만 있으면 그 언어 화면에서만 보인다.
// 읽는 곳: glossaryGuide(key, lang)(아래), 앱 용어 상세 화면, 정적 용어 페이지(scripts/seo_pages, glossary_export.cjs).

const GLOSSARY_GUIDE_FILES = [
  { k: "psm", ko: GLOSSARY_GUIDE_PSM_KO, en: GLOSSARY_GUIDE_PSM_EN },
  { k: "fire", ko: GLOSSARY_GUIDE_FIRE_KO, en: GLOSSARY_GUIDE_FIRE_EN },
  { k: "ih", ko: GLOSSARY_GUIDE_IH_KO, en: GLOSSARY_GUIDE_IH_EN },
  { k: "tox", ko: GLOSSARY_GUIDE_TOX_KO, en: GLOSSARY_GUIDE_TOX_EN },
  { k: "reg", ko: GLOSSARY_GUIDE_REG_KO, en: GLOSSARY_GUIDE_REG_EN },
  { k: "hazmat", ko: GLOSSARY_GUIDE_HAZMAT_KO, en: GLOSSARY_GUIDE_HAZMAT_EN },
  { k: "unitop", ko: GLOSSARY_GUIDE_UNITOP_KO, en: GLOSSARY_GUIDE_UNITOP_EN },
  { k: "thermo", ko: GLOSSARY_GUIDE_THERMO_KO, en: GLOSSARY_GUIDE_THERMO_EN },
  { k: "fluid", ko: GLOSSARY_GUIDE_FLUID_KO, en: GLOSSARY_GUIDE_FLUID_EN },
  { k: "control", ko: GLOSSARY_GUIDE_CONTROL_KO, en: GLOSSARY_GUIDE_CONTROL_EN },
  { k: "abbr", ko: GLOSSARY_GUIDE_ABBR_KO, en: GLOSSARY_GUIDE_ABBR_EN },
];

// 용어 key → 그 언어의 안내(없으면 null). 순수 함수.
function glossaryGuide(key, lang) {
  for (const f of GLOSSARY_GUIDE_FILES) {
    const g = (lang === "en" ? f.en : f.ko)[key];
    if (g) return g;
  }
  return null;
}

Object.assign(window, { GLOSSARY_GUIDE_FILES, glossaryGuide });
