// 용어사전 · 글자 링크 줄 — 항목을 가운뎃점(·)으로 이은 한 줄(넘치면 줄바꿈). 알약·칸 모양 없음(디자인 표준 4.4).
// items: [{ key, name, to?(화면 상태 → GlossaryNavLink), href?(다른 화면 주소 → 보통 링크), current?, n?(뒤에 붙는 수) }]
// 지금 고른 항목(current)은 밑줄 + 진한 글자. 처음 화면 "자주 찾는 용어", 목록 분류 고르기, 자세한 화면 관련·같은 분류 용어가 쓴다.

function GlossaryLinkRow({ items, go, label, className }) {
  if (!items || !items.length) return null;
  return (
    <ul className={`gls-linkrow${className ? ` ${className}` : ""}`} aria-label={label}>
      {items.map(x => (
        <li key={x.key}>
          {x.to
            ? <GlossaryNavLink to={x.to} go={go} current={x.current} className={`gls-link${x.current ? " on" : ""}`}>{x.name}</GlossaryNavLink>
            : <a className="gls-link" href={x.href}>{x.name}</a>}
          {x.n != null && <span className="gls-link-n">{x.n}</span>}
        </li>
      ))}
    </ul>
  );
}

Object.assign(window, { GlossaryLinkRow });
