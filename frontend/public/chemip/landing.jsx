// 처음 화면(랜딩) — 실무자 대상 한국어 안내. 절 순서만 여기서 정한다.
// 문구: landing_labels.jsx · 절: landing_hero(머리 + 자주 찾는 물질 칸) / landing_stats(숫자 띠) / landing_discover(머리 오른쪽 자주 찾는 물질 칸) / landing_today(오늘의 물질)
// / landing_pair(두 칸 줄) / landing_feed_slot / landing_tools / landing_outputs / landing_jurisdictions / landing_steps / landing_faq / landing_paper(연구 논문 요약)
// / landing_sme / landing_disclaimer / landing_footer. 절 머리는 모두 landing_section_head.jsx 하나로 그린다.
// 예전 영문 개발자 소개 절은 dev_overview.jsx(연구·개발 화면)로 옮겼다.

// 2026-10-28: 사례 FAQ(LandingFaq) 다음에 논문 요약(LandingPaper)을 둔다(사장님 결정 — 둘 다 유지).
// 2026-10-31: 포털 순서 — 검색(머리) → 자주 찾는 물질·오늘의 물질(LandingDiscover) → 최근 사고 소식(파일이 있을 때만) → 도구 → 기존 안내 절.
// 2026-11-29: 새 단장. 머리 바로 아래 숫자 띠(LandingStats)를 넣고, 안내 절 순서를 "무엇을 알려 주나 → 어디까지 보나 → 어떻게 쓰나 → 사례 → 논문"
//   으로 바꿨다: 알려 주는 8가지(LandingOutputs)와 사용 방법(LandingSteps)을 사례 FAQ·논문 앞으로 올리고, 그 사이에 해외 규제 범위
//   (LandingJurisdictions)를 새로 넣었다. 포털 순서(머리 → 둘러보기 → 사고 소식 → 도구)와 FAQ → 논문 순서는 그대로다. 내용·링크는 빠짐없이 남겼다.
// 2026-12-05(시안 04): 머리를 가운데 큰 검색칸으로 바꾸고, 바로 가기(LandingTools: 용어사전·규제 목록·법령·계산기·안전 도구)를
//   숫자 띠 바로 아래로 올렸다. 머리 오른쪽 예시 판은 사고 소식 다음 절(LandingExampleSection)로 옮겼다.
// 2026-12-06(디자인 표준 5.3): 절 순서는 그대로. 머리 왼쪽 정렬·점 격자 없음·H1 한 번(--t-3xl), 숫자 띠 → 자료 규모 한 줄,
//   바로 가기 → 메뉴 4묶음 카드(아이콘 없음), 안내 절의 카드 격자 → 헤어라인 글 목록, 블록 사이 --s-8.
// 2026-12-06(밀도 재구성): 빈 곳이 많다는 지적에 맞춰 다시 짰다. 이전 배치는 _legacy_landing_v1/.
//   머리 = 왼쪽 검색 + 오른쪽 자주 찾는 물질(LandingDiscover 가 머리 오른쪽 칸이 됨) → 자료 규모 줄 → 바로 가기(4묶음 카드, 4열 격자)
//   → 사고 소식 → [사용 방법 + 오늘의 물질 | 예시 결과] → [알려 주는 8가지 | 해외 규제 범위] → 사례 FAQ → 논문 → 무료 안내 → 면책.
//   짧은 절은 두 칸 줄(LandingPair, landing_pair.jsx)로 묶는다. 내용·링크는 빠짐없이 남겼다.
// 항목: 절 컴포넌트 하나 = 한 줄 전체, { k, cols, split } = 두 칸 줄(칸마다 절을 위에서 아래로 쌓음).
const LANDING_SECTIONS = [
  LandingHero, LandingStats, LandingTools, LandingFeedSlot,
  { k: "how", cols: [[LandingSteps, LandingToday], [LandingExampleSection]], split: "5-7" },
  { k: "scope", cols: [[LandingOutputs], [LandingJurisdictions]], split: "even" },
  LandingFaq, LandingPaper, LandingSmeNotice, LandingDisclaimer,
];
// 2026-12-06: 바닥글은 모든 화면 공통 SiteFooter(site_footer.jsx, app.jsx)가 그린다 — LandingFooter(landing_footer.jsx)는 더 쓰지 않는다.

// views: 등록된 화면 key(app.jsx APP_VIEWS) — 도구·소식 "모두 보기"·범위 단추는 그 화면이 있을 때만 보인다.
function Landing({ setView, views }) {
  return (
    <div className="ld-page">
      {LANDING_SECTIONS.map((S, i) => (typeof S === "function"
        ? <S key={i} setView={setView} views={views || []} />
        : <LandingPair key={S.k || i} k={S.k} cols={S.cols} split={S.split} setView={setView} views={views || []} />))}
    </div>
  );
}

Object.assign(window, { Landing });
