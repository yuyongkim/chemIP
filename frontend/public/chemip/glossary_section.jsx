// 용어사전 · 평면 절 하나(제목 + 위쪽 1px 선, 디자인 표준 4.4) — 내용이 없으면 부르는 쪽이 그리지 않는다.
// id 는 제목 연결(aria-labelledby)용, meta 는 제목 옆 작은 보조 글(개수 등).

function GlossarySection({ id, title, meta, className, children }) {
  return (
    <section className={`gls-sec${className ? ` ${className}` : ""}`} aria-labelledby={`gls-h-${id}`}>
      <h2 id={`gls-h-${id}`} className="gls-h2">{title}{meta && <span className="gls-h2-meta">{meta}</span>}</h2>
      {children}
    </section>
  );
}

Object.assign(window, { GlossarySection });
