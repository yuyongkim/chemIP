// 국내 법령 이름 표시 한 조각 — 화면 언어 이름(영어 화면은 lawDocName 의 영어 이름) + 다르면 원문 이름을 작게 옆에.
// 종류·소관 부처 한 줄(lawTypeName·lawMinistryName). 표기 함수: law_cite_format.jsx. 원문 이름은 .law-mini(작은 글자).

function LawDocName({ name }) {
  const shown = lawDocName(name);
  if (shown === name) return <span data-source-text="">{name}</span>;
  return <span title={name}>{shown} <span className="muted law-mini" lang="ko" data-source-text="">{name}</span></span>;
}

function lawTypeMinistryLine(type, ministry) {
  return [lawTypeName(type), lawMinistryName(ministry)].filter(Boolean).join(" · ");
}

Object.assign(window, { LawDocName, lawTypeMinistryLine });
