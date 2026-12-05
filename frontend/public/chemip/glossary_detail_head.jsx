// 용어사전 자세한 화면 · 머리 — 경로 줄(용어사전 › 분류, 분류 머리표를 대신함)과 그 오른쪽 "주소 복사" 글자 단추,
// 이름(h1, 화면이 바뀌면 여기로 초점), 다른 언어 이름(--t-lg 흐린 글자). 시험·다른 이름은 정의 아래 요약 목록에 둔다(디자인 표준 4.7).

function GlossaryDetailHead({ entry, headRef, go }) {
  const L = GLOSSARY_LABELS;
  const other = glOtherName(entry, CHEMIP_LANG);
  return (
    <header className="gls-head">
      <div className="gls-head-line">
        <nav className="gls-crumb" aria-label={L.crumbAria}>
          <GlossaryNavLink to={glHomeState()} go={go} className="gls-crumb-link">{L.title}</GlossaryNavLink>
          <span className="gls-crumb-sep" aria-hidden="true">›</span>
          <GlossaryNavLink to={{ ...glHomeState(), cat: entry.cat }} go={go} className="gls-crumb-link">{L.cats[entry.cat]}</GlossaryNavLink>
        </nav>
        <GlossaryCopyLink termKey={entry.key} />
      </div>
      <h1 className="gls-term" ref={headRef} tabIndex={-1}>{entry.shown.term}</h1>
      {other && <p className="gls-head-other" lang={CHEMIP_LANG === "en" ? "ko" : "en"}>{other}</p>}
    </header>
  );
}

Object.assign(window, { GlossaryDetailHead });
