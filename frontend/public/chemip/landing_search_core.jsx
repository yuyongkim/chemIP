// 처음 화면 큰 검색칸 순수 함수(React·fetch 없음). 자료: landing_search_data.jsx.
// - landingSearchHref: 범위 + 검색어 → 갈 주소
// - landingSuggestSubstance / landingSuggestRows: 자동 제안 한 줄 모양, 묶음 → 키보드로 고르는 평평한 줄
// - landingSuggestMove: ↑↓ 로 고른 줄 번호(끝에서 돌아간다, -1 = 고른 것 없음)
// - landingGlossaryPicks: 바로 가기 "용어사전" 칸의 용어 단추

function landingSearchHref(scope, q) {
  const query = String(q || "").trim();
  if (scope === "substance") return query ? `?view=product&pv=search&q=${encodeURIComponent(query)}` : "?view=product&pv=search";
  if (scope === "law") return query ? `?view=law&q=${encodeURIComponent(query)}` : "?view=law";
  return usearchHref(query);
}

// 물질 검색 응답 한 건 → 제안 한 줄
function landingSuggestSubstance(it) {
  const { primary, secondary } = chemDisplayNames(it);
  return { id: `s:${it.chem_id || it.cas_no}`, title: primary, sub: secondary, code: it.cas_no || "", href: usSubstanceHref(it) };
}

// 자동완성 응답 정렬 — 이름(한·영)·CAS 맞춤 점수(usDocScore) 높은 순, 같으면 이름이 짧은 순("톨루" → 톨루엔이 톨루엔다이아민보다 먼저)
function landingRankSubstances(query, items) {
  const scored = (items || []).map((it, i) => {
    const { primary } = chemDisplayNames(it);
    const kr = chemSplitKoshaName(it.name || "").name.replace(/\s*\([^()]*\)\s*$/, "");
    const score = usDocScore(query, { fields: [{ t: kr }, { t: it.name_en }, { t: primary }, { t: it.cas_no }] });
    return { it, i, score, len: String(primary || "").length };
  });
  return scored.sort((a, b) => (b.score - a.score) || (a.len - b.len) || (a.i - b.i)).map(x => x.it);
}

// 용어사전 항목(usGlossaryItem 모양) → 제안 한 줄
function landingSuggestTerm(item) {
  return { id: item.id, title: item.title, sub: "", code: "", meta: item.sub, href: item.href };
}

// [{ k, items }] → [{ ...item, group, index }] (빈 묶음 뺌)
function landingSuggestRows(groups) {
  const out = [];
  (groups || []).forEach(g => (g.items || []).forEach(it => out.push({ ...it, group: g.k, index: out.length })));
  return out;
}

function landingSuggestMove(current, count, delta) {
  if (!count) return -1;
  if (current < 0) return delta > 0 ? 0 : count - 1;
  return (current + delta + count) % count;
}

// 용어사전 항목 목록 + 고를 이름들 → [{ key, term, href }] (이름 순서, 같은 항목 한 번)
// keys = 용어사전 key 목록, labels = { key: 단추 글 }(없으면 화면 언어 표제어). 용어사전에 없는 key 는 빠진다.
function landingGlossaryPicks(entries, keys, labels, lang) {
  const out = [];
  const seen = new Set();
  for (const key of keys || []) {
    const e = (entries || []).find(x => x && x.key === key);
    if (!e || seen.has(e.key)) continue;
    seen.add(e.key);
    const own = (lang === "en" ? e.en : e.ko) || e.ko || {};
    out.push({ key: e.key, term: (labels && labels[key]) || own.term || e.key, href: glossaryHref(e.key) });
  }
  return out;
}

Object.assign(window, { landingSearchHref, landingRankSubstances, landingSuggestSubstance, landingSuggestTerm, landingSuggestRows, landingSuggestMove, landingGlossaryPicks });
