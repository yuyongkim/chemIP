// 물질 상세 · 물리·화학 성질 절(2026-12-06 디자인 표준 4.7 #8) — 인화점·끓는점·녹는점·폭발 범위·자연발화온도·증기압·비중·분자량·UN 번호
// 가운데 값 있는 것만, 요약 목록(이름 | 값 · 조건) 모양. 예전에는 머리 안 칸 줄(시안 05)이었고, 표준에 따라 MSDS 탭 아래 패널로 내렸다.
// 자료 useFacts(api_facts.jsx: 정적 f/<CAS>.json). 모양 factsStripItems(facts_core.jsx), 문구 FACTS_LABELS(.strip.title·note),
// 틀 PdSection(product_section.jsx), 스타일 product_sheet.css(.pd-kv*). 파일이 없거나(값 없음) 정적 자료가 꺼져 있으면 아무것도 그리지 않는다.

function KeyFactsStrip({ selected, facts }) {
  const L = FACTS_LABELS;
  const own = useFacts(facts === undefined ? (selected?.cas_no || "") : "");
  const items = factsStripItems(facts === undefined ? own.data : facts, L, CHEMIP_LANG);
  if (!items.length) return null;
  return (
    <PdSection id="pd-facts" title={L.strip.title} source={L.strip.note}>
      <dl className="pd-kv">
        {items.map(it => (
          <div key={it.k} className="pd-kv-row" data-k={it.k} title={it.origin || undefined}>
            <dt>{it.label}</dt>
            <dd>
              <span className="tnum" data-source-text={it.sourceText ? "" : undefined} lang={it.sourceText ? "ko" : undefined}>{it.text}</span>
              {it.condition && <span className="pd-kv-cond">{it.condition}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </PdSection>
  );
}

// MSDS 탭 아래 패널(product_tab_panels.jsx)로 쓸 때의 이름 — 받는 값은 다른 패널과 같은 { selected }.
function KeyFactsPanel({ selected }) {
  return <KeyFactsStrip selected={selected} />;
}

Object.assign(window, { KeyFactsStrip, KeyFactsPanel });
