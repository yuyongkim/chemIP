// 질문하기 화면(?view=assistant) 문구 — 한국어(기준 모양, ASSISTANT_LABELS_KO). 영어: assistant_labels_en.jsx → 화면이 읽는 ASSISTANT_LABELS.
// 답 아래 고지 문구·출처 표기는 서버 응답(disclaimer·citations[].credit)에 있고 여기에는 화면 틀 문구만 둔다.

const ASSISTANT_LABELS_KO = {
  title: "질문하기",
  titleEn: "Ask",
  intro: "화학물질 안전·규제 질문에 공개 자료만 근거로 답합니다. 근거는 ChemIP 용어사전, KOSHA 기술지침·MSDS, 산업안전보건법령, 미국 OSHA(eCFR), 미국 CSB·EU eMARS·화학물질안전원·KOSHA·미국 EPA RMP 사고 기록입니다. 답마다 근거 원문을 함께 보여 줍니다.",
  questionLabel: "질문",
  placeholder: "예: 톨루엔 저장 시 주의사항은?",
  counter: (n, max) => `${n} / ${max}자`,
  submit: "질문하기",
  submitting: "답을 찾는 중…",
  examplesTitle: "예시 질문",
  examples: ["톨루엔 저장 시 주의사항은?", "HAZOP과 LOPA 차이는?", "공정안전보고서 제출 대상 물질은?"],
  substance: (name, cas) => `물질: ${name || cas}${name && cas ? ` (CAS ${cas})` : ""}`,
  clearSubstance: "물질 빼기",
  askAbout: "이 물질에 대해 질문하기",
  askAboutHint: "이 물질을 넣은 채로 질문하기 화면을 엽니다",
  loading: "근거 자료를 찾고 답을 쓰는 중입니다. 10초에서 1분쯤 걸립니다.",
  answerTitle: "답",
  notFoundNote: "검색된 자료에서 이 질문의 답을 찾지 못했습니다. 물질 이름이나 낱말을 바꿔 다시 물어보세요.",
  citationsTitle: "근거 자료",
  searchedTitle: "검색된 자료",
  cited: "답에 인용",
  openSource: "원문 ↗",
  openSourceTitle: "새 창에서 원문 열기",
  citeAria: (n) => `근거 자료 ${n}`,
  cached: "같은 질문의 최근 답",
  elapsed: (s) => `${s}초`,
  limitsNote: (h, d) => `한 사람당 시간당 ${h}회, 하루 ${d}회까지 물을 수 있습니다. 답은 집 서버에서 만들므로 서버가 꺼져 있으면 쉽니다.`,
  errors: {
    empty: "질문을 입력해 주세요.",
    tooLong: (max) => `질문은 ${max}자까지 쓸 수 있습니다.`,
    offline: "집 서버가 꺼져 있어 지금은 답변할 수 없습니다. 나중에 다시 시도해 주세요.",
    timeout: "답을 기다리는 시간이 지났습니다. 잠시 후 다시 시도해 주세요.",
    rateLimited: (h, d, min) => `질문 횟수 한도(시간당 ${h}회, 하루 ${d}회)에 닿았습니다.${min ? ` 약 ${min}분 뒤에 다시 물어보세요.` : ""}`,
    busy: "다른 질문을 처리하는 중입니다. 잠시 후 다시 시도해 주세요.",
    invalid: "이 질문은 처리할 수 없습니다. 인터넷 주소를 빼고 다시 써 주세요.",
    error: "답을 받지 못했습니다. 잠시 후 다시 시도해 주세요.",
  },
};

Object.assign(window, { ASSISTANT_LABELS_KO });
