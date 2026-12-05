// 물질 상세 머리 안 "주요 물성" 칸 줄 — 인화점·끓는점·녹는점·폭발 범위·자연발화온도·증기압·비중·분자량·UN 번호 가운데 값 있는 것만.
// 자료 useFacts(api_facts.jsx: 정적 f/<CAS>.json) — 머리(product_chem_header.jsx)가 받은 facts 를 넘기면 그것을 쓰고, 안 넘기면 직접 받는다.
// 모양 factsStripItems(facts_core.jsx), 문구 FACTS_LABELS, 스타일 product_detail.css(.pd-facts*).
// 2026-12-05(시안 05): 작은 한 줄 → 칸마다 이름 위·값 크게·조건 아래. 파일이 없거나(값 없음) 정적 자료가 꺼져 있으면 아무것도 그리지 않는다.

function KeyFactsStrip({ selected, facts }) {
  const L = FACTS_LABELS;
  const own = useFacts(facts === undefined ? (selected?.cas_no || "") : "");
  const items = factsStripItems(facts === undefined ? own.data : facts, L, CHEMIP_LANG);
  if (!items.length) return null;
  return (
    <section className="pd-facts" aria-label={L.strip.title}>
      <div className="pd-facts-head">
        <span className="pd-facts-title">{L.strip.title}</span>
        <span className="muted pd-facts-note">{L.strip.note}</span>
      </div>
      <dl className="pd-facts-list">
        {items.map(it => (
          <div key={it.k} className="pd-facts-item" data-k={it.k} title={it.origin || undefined}>
            <dt>{it.label}</dt>
            <dd className="tnum" data-source-text={it.sourceText ? "" : undefined} lang={it.sourceText ? "ko" : undefined}>{it.text}</dd>
            {it.condition && <dd className="pd-facts-cond">{it.condition}</dd>}
          </div>
        ))}
      </dl>
    </section>
  );
}

Object.assign(window, { KeyFactsStrip });
