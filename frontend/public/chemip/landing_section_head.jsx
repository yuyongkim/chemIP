// 처음 화면 · 공용 절 머리 — 작은 머리말(eyebrow) + 큰 제목(h2) + 한 줄 설명 + 오른쪽 "모두 보기" 링크. 모든 절이 이것 하나로 머리를 그린다.
// 한국어 머리말은 본문 글꼴, 영어 머리말은 고정폭 대문자(landing.css html[lang="en"] .ld-eyebrow).
//   more: { href, label } — 오른쪽 링크(없으면 그리지 않는다) · id: h2 id(aria-labelledby 용)

function LandingSectionHead({ eyebrow, title, lede, more, id }) {
  return (
    <header className="ld-head">
      <div className="ld-head-main">
        {eyebrow && <div className="ld-eyebrow">{eyebrow}</div>}
        {title && <h2 className="ld-h2" id={id}>{title}</h2>}
        {lede && <p className="ld-head-lede">{lede}</p>}
      </div>
      {more && more.href && (
        <a className="ld-head-more" href={more.href}>{more.label} <Icon name="chev" size={12} /></a>
      )}
    </header>
  );
}

Object.assign(window, { LandingSectionHead });
