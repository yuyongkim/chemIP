// 용어사전 자세한 화면 · 머리 — 이름(h1, 화면이 바뀌면 여기로 초점)·다른 언어 이름·분류·시험·다른 이름·주소 복사.

function GlossaryDetailHead({ entry, headRef }) {
  const L = GLOSSARY_LABELS;
  const other = glOtherName(entry, CHEMIP_LANG);
  const aliases = glAliases(entry, CHEMIP_LANG);
  const exams = (entry.exams || []).filter(x => L.exams[x]);
  return (
    <header className="gls-head">
      <div className="gls-head-top">
        <h1 className="gls-term" ref={headRef} tabIndex={-1}>{entry.shown.term}</h1>
        <GlossaryCopyLink termKey={entry.key} />
      </div>
      {other && (
        <p className="gls-head-other">
          <span className="gls-k">{L.otherName}</span>
          <span className="gl-other" lang={CHEMIP_LANG === "en" ? "ko" : "en"}>{other}</span>
        </p>
      )}
      <div className="gls-head-tags">
        <span className="chip accent">{L.cats[entry.cat]}</span>
        {exams.map(x => <span key={x} className="chip">{L.exams[x]}</span>)}
      </div>
      {aliases.length > 0 && (
        <p className="gls-head-alias"><span className="gls-k">{L.field.alias}</span> {aliases.join(" · ")}</p>
      )}
    </header>
  );
}

Object.assign(window, { GlossaryDetailHead });
