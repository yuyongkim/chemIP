// 용어사전 자세한 화면 · 칸 하나(제목 + 내용) — 내용이 없으면 부르는 쪽이 그리지 않는다. id 는 제목 연결(aria-labelledby)용.

function GlossarySection({ id, title, className, children }) {
  return (
    <section className={`gls-sec${className ? ` ${className}` : ""}`} aria-labelledby={`gls-h-${id}`}>
      <h2 id={`gls-h-${id}`} className="gls-h2">{title}</h2>
      {children}
    </section>
  );
}

Object.assign(window, { GlossarySection });
