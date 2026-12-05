// 처음 화면 · 머리 오른쪽 예시 결과·범위 단추·숫자 띠·해외 규제 범위 자료(문구 없음). 문구: LANDING_LABELS.hero.scopes·example·stats·jur.
// 값(물질 수·목록 수 등)은 여기 두지 않는다 — 화면이 자료 훅(useTradeCatalog·useSearchScale·useRegLists·물질 파일)에서 읽는다.

// 예시 물질 — 머리 오른쪽 "예시 결과" 판과 범위 단추(MSDS·수출입·해외 규제)가 여는 물질. 이름은 LANDING_DISCOVER.names[cas].
const LANDING_EXAMPLE = { chem_id: "001008", cas: "71-43-2" };
const LANDING_EXAMPLE_H_MAX = 4; // 판에 보일 H 코드 수(나머지는 +n)
// 예시 판 아래 숫자 칸 — 하나 = 한 줄. link: 누르면 예시 물질 화면에 덧붙일 주소 칸(그 탭·패널로 연다). 값: landingExampleSummary.
const LANDING_EXAMPLE_FACTS = [
  { k: "krLists", link: { tab: "trade" } },
  { k: "permits", link: { tab: "trade" } },
  { k: "intl", link: { anchor: "intl-regulation" } },
  { k: "hs", link: { tab: "trade" } },
];

// 범위 단추 — 하나 = 한 줄. view 가 등록된 화면일 때만 보인다(landingAvailableScopes).
//   example: 예시 물질 화면으로 열 때 덧붙일 주소 칸(tab = 상세 탭, anchor = 아래 패널) · query: 그 밖의 주소 칸
const LANDING_SCOPES = [
  { k: "msds", icon: "doc", view: "product", example: { tab: "msds" } },
  { k: "kr", icon: "shield", view: "reg", query: { jur: "KR" } },
  { k: "intl", icon: "globe", view: "product", example: { anchor: "intl-regulation" } },
  { k: "trade", icon: "layers", view: "product", example: { tab: "trade" } },
  { k: "law", icon: "book", view: "law" },
  { k: "calc", icon: "flask", view: "calc" },
];

// 숫자 띠 — 칸 하나 = 한 줄. from: 값을 읽을 자료(landingStatValues 가 받는 묶음의 키), field: 그 안의 칸.
const LANDING_STATS = [
  { k: "substances", from: "search", field: "substances" },
  { k: "krLists", from: "catalog", field: "kr_lists" },
  { k: "jurisdictions", from: "jurisdictions" },
  { k: "msds", from: "msdsSections" },
];

// INTL_JURISDICTIONS 가운데 나라·지역 수에 넣지 않는 코드(국제협약 묶음)
const LANDING_JUR_NOT_COUNTRY = ["INTL"];
// 예시 판의 "해외" 규제에서 뺄 코드(국내)
const LANDING_HOME_JUR = "KR";

Object.assign(window, { LANDING_EXAMPLE, LANDING_EXAMPLE_H_MAX, LANDING_EXAMPLE_FACTS, LANDING_SCOPES, LANDING_STATS, LANDING_JUR_NOT_COUNTRY, LANDING_HOME_JUR });
