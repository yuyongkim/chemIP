// 물질 상세 공용 절 틀(2026-12-06 디자인 표준 4.4·4.5) — 읽는 면 안의 한 절 = 제목(h2) + 위쪽 1px 선 + 본문 + 끝의 출처·갱신 줄.
// 카드로 감싸지 않는다. source 는 글(문자열) 또는 요소, 없으면 줄을 그리지 않는다. 스타일: product_sheet.css .pd-sec*, .pd-src

function PdSection({ id, title, aside, source, aria, children }) {
  return (
    <section className="pd-sec" id={id} aria-label={aria || undefined}>
      <div className="pd-sec-head">
        <h2 className="pd-sec-h">{title}</h2>
        {aside}
      </div>
      {children}
      {source ? <p className="pd-src">{source}</p> : null}
    </section>
  );
}

Object.assign(window, { PdSection });
