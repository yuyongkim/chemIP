// 규제 집계 정의 — 물질 머리 집계 줄(chem_header_core.jsx chemHdrTally)과 정적 물질 페이지 요약
// (scripts/seo_pages/facts.py counts, render_hero.py 집계 줄)이 같은 숫자를 내도록 정의를 한 곳에 둔다. 순수 함수(fetch·React 없음).
// 자료: GET /api/regulations/trade-controls/{cas} 응답(상대국 없음) — 수입(imp)·수출(exp) 두 방향. 정적이면 staticTradeControls.
//
// 정의(2026-12-06, scripts/seo_pages/README.md "Counting choices" 와 같다):
//   laws / lists  국내 법령 묶음 수 / 법령 목록 수. 법정 목록만(kr_list_skip: "_" 로 시작하거나 "unverified" 가 든 묶음 파일 뺌)
//   permits       인허가·신고 수(permit_id 로 한 번씩)
//   obligations   이 물질에 해당하는 수입·수출 의무 — 수입·수출 두 방향 규칙의 합(rule_id 로 한 번씩).
//                 모든 화학물질(any_substance)이나 모든 기존화학물질(inventory_ncis_categories 만으로 걸린 규칙)에 붙는
//                 공통 의무는 세지 않는다(common 에 따로 센다. 정적 페이지는 "공통" 한 줄, 앱 수출입 탭 요약은 "공통 n건 포함")
//   foreign / juris  상대국 법령 목록(intl_lists/, 수출입 통제 자료) 중 등재된 목록 수 / 그 관할 수 — 두 방향의 합,
//                 재고 목록(inventory_list_ids: 유통 여부만 말하고 규제가 아니다)·미등재 안내(absent) 뺌.
//                 국가별 규제 DB(/api/regulations/international 의 EPCRA·CERCLA·KR_OSHA_PSM 등)는 세지 않는다(국가별 규제 탭이 따로 보인다)
//   controlled    수출입 통제 목록(CWC·호주그룹·마약류 원료물질 등, 수입 응답 controlled_lists_any) 등재 수(list_id 로 한 번씩) — 사실문(4.7 #1)
//
// 아래 REG-COUNT-JSON-BEGIN 과 REG-COUNT-JSON-END 사이는 엄격한 JSON 이다 — 정적 페이지 생성기(scripts/seo_pages/config.py)가
// 그대로 json.loads 해서 같은 값을 쓴다. 값을 바꾸면 두 쪽이 함께 바뀐다.

const REG_COUNT_RULES = /*REG-COUNT-JSON-BEGIN*/{
  "inventory_list_ids": ["US_TSCA_INVENTORY", "CA_DSL", "CA_NDSL", "AU_AIIC_INVENTORY"],
  "inventory_ncis_categories": ["기존화학물질"],
  "kr_list_skip": { "prefix": "_", "contains": "unverified" }
}/*REG-COUNT-JSON-END*/;

function regIsRealKrList(listId) {
  const id = String(listId || "");
  const skip = REG_COUNT_RULES.kr_list_skip;
  return !!id && !id.startsWith(skip.prefix) && !id.toLowerCase().includes(skip.contains);
}

function regIsInventoryList(listId) {
  return REG_COUNT_RULES.inventory_list_ids.includes(listId);
}

// 모든 물질(또는 모든 기존화학물질)에 붙는 규칙인가 — facts.py _is_generic 과 같은 규칙.
function regIsGenericRule(rule) {
  const mb = (rule && rule.matched_by) || {};
  if (Object.prototype.hasOwnProperty.call(mb, "any_substance")) return true;
  const keys = Object.keys(mb);
  const cats = Array.isArray(mb.ncis_category) ? mb.ncis_category : [];
  return keys.length === 1 && keys[0] === "ncis_category" && cats.length > 0
    && cats.every(c => REG_COUNT_RULES.inventory_ncis_categories.includes(c));
}

function regUniqueBy(items, key) {
  const seen = new Set();
  return (items || []).filter(x => {
    const k = key(x);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

// imp·exp: 수출입 통제 응답(상대국 없음). exp 가 없으면 수입 쪽만 센다.
// → { laws, lists, permits, obligations, common, foreign, juris, controlled, hs }
function regCounts(imp, exp) {
  const dirs = [imp, exp].filter(Boolean);
  const groups = ((imp && imp.kr_law_lists) || [])
    .map(g => (g.lists || []).filter(m => regIsRealKrList(m.list_id)))
    .filter(ls => ls.length);
  const rules = regUniqueBy(dirs.flatMap(d => d.kr_obligations || []), r => r.rule_id);
  const common = rules.filter(regIsGenericRule).length;
  const foreign = regUniqueBy(dirs.flatMap(d => d.intl_lists || []).filter(m => m && m.list_id && !m.absent), m => m.list_id)
    .filter(m => !regIsInventoryList(m.list_id));
  return {
    laws: groups.length,
    lists: groups.reduce((n, ls) => n + ls.length, 0),
    permits: regUniqueBy((imp && imp.kr_permits) || [], p => p.permit_id || p.name).length,
    obligations: rules.length - common,
    common,
    foreign: foreign.length,
    juris: new Set(foreign.map(m => m.jurisdiction || "")).size,
    controlled: regUniqueBy(((imp && imp.controlled_lists_any) || []).filter(m => m && m.list_id), m => m.list_id).length,
    hs: regUniqueBy(((imp && imp.hs) || []).filter(h => h.hs6), h => h.hs6).length,
  };
}

Object.assign(window, { REG_COUNT_RULES, regIsRealKrList, regIsInventoryList, regIsGenericRule, regCounts });
