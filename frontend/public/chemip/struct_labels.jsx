// 구조식 검색 화면(?view=struct)·물질 머리 구조식 문구 — 한국어. 영어는 struct_labels_en.jsx(같은 모양).

const STRUCT_LABELS_KO = {
  title: "구조식 검색",
  titleSub: "Structure search",
  lede: "구조식을 그리거나 SMILES 를 넣으면 ChemIP 물질 가운데 같은 물질, 비슷한 구조, 그 구조를 포함한 물질을 찾습니다.",
  draw: {
    title: "구조식 그리기",
    loading: "그리기 도구(Ketcher)를 불러오는 중… 처음 한 번은 몇 초 걸립니다.",
    failed: "그리기 도구가 늦어지고 있습니다. 계속 불러오는 중이니, 그동안 아래 SMILES 칸을 써 주세요.",
    credit: "그리기: Ketcher (EPAM, Apache-2.0)",
    fromDrawing: "그린 구조로 찾기",
    clear: "지우기",
    empty: "그린 구조가 없습니다. 먼저 구조를 그려 주세요.",
  },
  input: {
    label: "SMILES",
    placeholder: "예: Cc1ccccc1 (톨루엔), CC(=O)O (아세트산)",
    search: "찾기",
    toDrawing: "그림판에 올리기",
    examples: "예시",
    exampleList: [
      { label: "톨루엔", smiles: "Cc1ccccc1" },
      { label: "페놀", smiles: "Oc1ccccc1" },
      { label: "아크릴산", smiles: "C=CC(=O)O" },
      { label: "나이트로기", smiles: "[N+](=O)[O-]" },
    ],
  },
  modes: {
    aria: "찾는 방식",
    similar: "비슷한 구조",
    substructure: "부분 구조 포함",
    exact: "같은 물질",
  },
  modeHelp: {
    similar: "Morgan 지문(반지름 2, 2048비트)의 Tanimoto 유사도 순. 1에 가까울수록 비슷합니다.",
    substructure: "그린 구조를 통째로 포함하는 물질. 작은 조각일수록 결과가 많습니다.",
    exact: "InChIKey 가 같은 물질(입체 구조까지 같은 것 먼저).",
  },
  minSim: "최소 유사도",
  status: {
    loadingIndex: "구조식 목록을 받는 중…",
    loadingEngine: "구조 계산 도구(RDKit)를 불러오는 중…",
    searching: "찾는 중…",
    badSmiles: "구조를 읽지 못했습니다. SMILES 를 확인해 주세요.",
    indexOff: "구조식 목록을 받지 못했습니다. 잠시 뒤 다시 시도해 주세요.",
    none: "조건에 맞는 물질이 없습니다.",
    count: (n, total) => `${total.toLocaleString()}종 가운데 ${n.toLocaleString()}건`,
    capped: (n) => `앞 ${n}건만 보입니다. 구조를 더 구체적으로 그리면 줄어듭니다.`,
  },
  result: {
    sim: "유사도",
    exact: "같은 물질",
    stereoDiff: "입체만 다름",
    contains: "포함",
    open: "물질 화면",
    structureAlt: (name) => `${name} 구조식`,
  },
  more: {
    title: "ChemIP 목록 밖에서 더 찾기",
    pubchem: "PubChem 에서 같은 구조로 찾기",
    note: "PubChem(미국 NIH)의 구조 검색 화면이 새 창으로 열립니다.",
  },
  basis: [
    "목록: KOSHA MSDS·NCIS 물질 가운데 PubChem 구조가 있는 물질(SMILES 는 PubChem).",
    "계산: RDKit.js(BSD) 를 브라우저에서 돌립니다. 그린 구조는 서버로 보내지 않습니다.",
    "혼합물·조성 불명 물질(UVCB)처럼 구조가 정해지지 않은 물질은 목록에 없습니다.",
  ],
  asOf: (d) => `목록 기준일 ${d}`,
  hdr: {
    source: "구조식: PubChem SMILES · RDKit",
    findSimilar: "비슷한 구조 찾기",
  },
};

Object.assign(window, { STRUCT_LABELS_KO });
