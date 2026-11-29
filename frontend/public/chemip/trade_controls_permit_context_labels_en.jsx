// English labels for the "실제 통합허가 사례" section — same shape as KR_PERMIT_CONTEXT_LABELS_KO (trade_controls_permit_context_labels.jsx).
// Missing keys fall back to Korean (langMerge, lang.jsx). Section code reads KR_PERMIT_CONTEXT_LABELS, chosen here.

const kpcEnCount = (n, one, many = `${one}s`) => `${Number(n).toLocaleString("en-US")} ${n === 1 ? one : many}`;

const KR_PERMIT_CONTEXT_LABELS_EN = {
  numberLocale: "en-US",
  title: "Actual integrated permit cases",
  hint: "Permitted emission limits per outlet, taken from integrated environmental permit review reports. These are permit conditions, not actual emissions.",
  loading: "Loading integrated permit cases…",
  count: n => kpcEnCount(n, "limit"),
  unavailable: "Integrated permit case data is not available yet.",
  empty: "This substance (or its substance group) was not found in the emission limit tables of the integrated permit review reports.",
  relation: {
    direct: "This substance",
    family_parent: g => `Group limit · ${g}`,
    related: (g, as) => `Group limit · ${g}${as ? ` (${as})` : ""}`,
  },
  relationHint: {
    family_parent: "The review reports set limits for 'X and its compounds', so this limit covers the compounds as a whole rather than the element itself.",
    related: "This is a limit for a substance group that includes this substance, not a limit for this substance alone.",
  },
  sites: (n, outlets) => `${kpcEnCount(n, "site")} with emission limits · ${kpcEnCount(outlets, "outlet")}`,
  years: (a, b) => (a && b ? (a === b ? `Permitted ${a}` : `Permitted ${a}–${b}`) : ""),
  median: (v, unit) => `Median limit ${v} ${unit}`,
  o2: o => `reference O₂ ${o}%`,
  range: (lo, hi) => `range ${lo}–${hi}`,
  iqr: (a, b) => `IQR ${a}–${b}`,
  rows: n => kpcEnCount(n, "record"),
  otherUnits: "Other bases",
  industries: "By industry",
  industryItem: (ind, n, med) => `${ind}: ${kpcEnCount(n, "site")}${med ? ` (${med})` : ""}`,
  durationTitle: "Integrated permit processing time",
  // pt is the source post_type (Korean); the English text names it directly.
  durationOverall: (pt, med, n, a, b) => `Integrated permit: median ${med} days (n=${n}, IQR ${a}–${b} days)`,
  durationIndustry: "Main industries",
  durationIndustryItem: (ind, med, n) => `${ind} ${med} days (n=${n})`,
  durationNote: "Counted from the formal application date (or the filing date if absent) to the permit date; the pre-consultation period before that is not included.",
  durationHint: (med, n, a, b) => `Actual processing time: integrated permit median ${med} days (n=${n}, IQR ${a}–${b} days) · excludes pre-consultation`,
  durationHintSource: "Compiled from IEPS review reports",
  emissionsTitle: "CleanSYS stack TMS annual emissions",
  emissionsItem: (label, year, sites, kg) => `${label} ${year}: ${sites} sites · ${kg} kg`,
  emissionsNote: "Only stacks fitted with TMS are counted, so this is not the total emissions of each site.",
  samples: n => `View permit cases (${n})`,
  sampleDate: { permit: d => `Permitted ${d}`, post: d => `Posted ${d}` },
  sampleDecision: d => `Decision no. ${d}`,
  sampleLink: "IEPS original ↗",
  namesSeen: "Names in review reports",
  unknownIndustry: "Industry unknown",
  sourceTitle: "Sources",
  sources: [
    { label: "National Institute of Environmental Research, Integrated Environmental Permit System (IEPS) disclosures", key: "ieps_board_url" },
    { label: "Korea Environment Corporation CleanSYS", key: "cleansys_url" },
  ],
  // The source note reads "2026-10-17~18 (Environment 프로젝트 수집, …)"; the English screen keeps only the date range.
  retrieved: r => `Retrieved ${String(r || "").split(" (")[0]}`,
  // Display names for data values (kr_permit_context.db labels, Korean). Missing values stay as in the data.
  names: {
    "황산화물": "Sulfur oxides", "질소산화물": "Nitrogen oxides", "먼지": "Dust", "아연 및 그 화합물": "Zinc and its compounds",
    "구리 및 그 화합물": "Copper and its compounds", "브롬 및 그 화합물": "Bromine and its compounds", "납 및 그 화합물": "Lead and its compounds",
    "크롬 및 그 화합물": "Chromium and its compounds", "수은 및 그 화합물": "Mercury and its compounds", "비소 및 그 화합물": "Arsenic and its compounds",
    "니켈 및 그 화합물": "Nickel and its compounds", "카드뮴 및 그 화합물": "Cadmium and its compounds", "불소화물": "Fluorides",
    "페놀 및 그 화합물": "Phenol and its compounds", "탄화수소": "Hydrocarbons", "다환 방향족 탄화수소류": "Polycyclic aromatic hydrocarbons",
    "매연": "Smoke", "비산먼지": "Fugitive dust", "미세먼지(PM-10)": "Fine dust (PM-10)", "인 및 그 화합물": "Phosphorus and its compounds",
    "베릴륨 및 그 화합물": "Beryllium and its compounds", "염소 및 그 화합물": "Chlorine and its compounds", "염소 및 염화수소": "Chlorine and hydrogen chloride",
    "시안화물": "Cyanides",
    "일산화탄소": "Carbon monoxide", "벤젠": "Benzene", "암모니아": "Ammonia", "이황화탄소": "Carbon disulfide", "황화수소": "Hydrogen sulfide",
    "디클로로메탄": "Dichloromethane", "트리클로로에틸렌": "Trichloroethylene", "시안화수소": "Hydrogen cyanide", "염화수소": "Hydrogen chloride",
    "포름알데히드": "Formaldehyde", "1,3-부타디엔": "1,3-Butadiene", "아크릴로니트릴": "Acrylonitrile", "1,2-디클로로에탄": "1,2-Dichloroethane",
    "클로로포름": "Chloroform", "테트라클로로에틸렌": "Tetrachloroethylene", "스틸렌": "Styrene", "에틸벤젠": "Ethylbenzene", "사염화탄소": "Carbon tetrachloride",
    "염화비닐": "Vinyl chloride", "아세트알데히드": "Acetaldehyde", "에틸렌옥사이드": "Ethylene oxide", "히드라진": "Hydrazine", "이황화메틸": "Dimethyl disulfide",
    "아닐린": "Aniline", "프로필렌옥사이드": "Propylene oxide", "벤조(A)피렌": "Benzo[a]pyrene", "아세틸렌 디클로라이드": "1,2-Dichloroethylene",
    "먼지(TSP)": "Dust (TSP)", "불화수소(HF)": "Hydrogen fluoride (HF)", "암모니아(NH3)": "Ammonia (NH3)", "염화수소(HCl)": "Hydrogen chloride (HCl)",
    "일산화탄소(CO)": "Carbon monoxide (CO)", "질소산화물(NOx)": "Nitrogen oxides (NOx)", "황산화물(SOx)": "Sulfur oxides (SOx)",
    "F로서": "as F", "NO2로서": "as NO2", "SO2로서": "as SO2",
    "도축": "Slaughtering", "도축육류가공": "Slaughtering & meat processing", "도축육류가공및저장": "Slaughtering, meat processing & storage",
    "도축육류가공및저장처리업": "Slaughtering, meat processing & storage", "무기화학": "Inorganic chemicals", "반도체": "Semiconductors",
    "발전": "Power generation", "비료및질소화합물": "Fertilizers & nitrogen compounds", "비철": "Non-ferrous metals", "석유정제": "Petroleum refining",
    "섬유염색및가공처리업": "Textile dyeing & finishing", "유기": "Organic chemicals", "자동차부품제조업": "Automotive parts", "전자부품": "Electronic components",
    "정밀화학": "Fine chemicals", "철강": "Iron & steel", "펄프종이및판지": "Pulp, paper & paperboard", "폐기물소각": "Waste incineration",
    "폐기물처리업": "Waste treatment", "플라스틱제품제조업": "Plastic products",
    "통합허가": "Integrated permit", "변경허가": "Permit amendment",
  },
};

const KR_PERMIT_CONTEXT_LABELS = langPick(KR_PERMIT_CONTEXT_LABELS_KO, KR_PERMIT_CONTEXT_LABELS_EN);

Object.assign(window, { KR_PERMIT_CONTEXT_LABELS_EN, KR_PERMIT_CONTEXT_LABELS });
