// 모든 화면 맨 아래 바닥글(디자인 표준 4.9). 열: 소개 | 4묶음(NAV_DATA.groups, 머리글 메뉴와 같은 배열) | 자료 출처.
// 그 아래 보조 줄(NAV_DATA.utility: 요청 게시판·자료 출처·연구·개발 + 소스 코드 + 패밀리 사이트), 맨 아래 라이선스·논문 DOI·법적 자문 아님 고지.
// 자료 갱신 상태 줄은 아직 없다 — 출처별 갱신 날짜를 한 파일로 모은 자료가 없어서(생기면 이 파일에 한 줄로 붙인다).
// 문구: NAV_LABELS.footer(nav_labels*.jsx), 자료 출처 열: NAV_DATA.sources(navFooterSources — 정적 바닥글과 같은 목록), 패밀리 사이트: FAMILY_SITES(family_sites.jsx),
// 저장소 주소: LANDING_LABELS.repoUrl, 논문 주소: LANDING_PAPER_LABELS.links[0]. 정적 화면 같은 바닥글: scripts/seo_pages/layout_footer.py. 스타일: nav.css .site-ft*

function SiteFooter({ view, setView, screens }) {
  const F = NAV_LABELS.footer;
  const sources = navFooterSources(NAV_DATA);
  const paper = ((window.LANDING_PAPER_LABELS || {}).links || [])[0];
  const repo = (window.LANDING_LABELS || {}).repoUrl;
  const family = FAMILY_SITES.filter(s => !s.self);
  const toTop = () => window.scrollTo(0, 0); // 앱 안에서 화면을 바꾸면 바닥이 아니라 새 화면 맨 위에서 시작
  const link = (it) => (
    <li key={it.k}>
      <a href={navAppHref(it)} aria-current={it.view && view === it.view ? "page" : undefined}
        onClick={navClick(it, screens, setView, toTop)}>{navText(it.label)}</a>
    </li>
  );
  return (
    <footer className="site-ft" aria-label={F.aria}>
      <div className="site-ft-in">
        <div className="site-ft-cols">
          <div className="site-ft-about-col">
            <p className="site-ft-brand">ChemIP</p>
            <p className="site-ft-about">{F.about}</p>
          </div>
          {NAV_DATA.groups.map(g => (
            <div key={g.k}>
              <h2 className="site-ft-h">{navText(g.label)}</h2>
              <ul className="site-ft-list">{g.items.map(link)}</ul>
            </div>
          ))}
          {sources.length > 0 && (
            <div>
              <h2 className="site-ft-h">{F.sourcesTitle}</h2>
              <ul className="site-ft-list">
                {sources.map(s => <li key={s.k}><a href={s.href} target="_blank" rel="noopener">{s.label} ↗</a></li>)}
              </ul>
            </div>
          )}
        </div>
        <div className="site-ft-row">
          <ul className="site-ft-inline" aria-label={F.utilAria}>
            {NAV_DATA.utility.map(link)}
            {repo && <li><a href={repo} target="_blank" rel="noopener">{APP_LABELS.sourceCode} ↗</a></li>}
          </ul>
          <div className="site-ft-family">
            <span className="site-ft-family-h">{FAMILY_LABELS.title}</span>
            <ul className="site-ft-inline">
              {family.map(s => (
                <li key={s.key}>
                  <a href={s.url} target="_blank" rel="noopener" title={`${familySiteDesc(s)} (${FAMILY_LABELS.newTab})`}>{s.name} ↗</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="site-ft-row site-ft-legal">
          <span>
            {F.bottom}
            {paper && <> · {F.cite} <a href={paper.href} target="_blank" rel="noopener">{paper.href.replace(/^https?:\/\/doi\.org\//, "")}</a></>}
          </span>
          <span>{F.notAdvice}</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { SiteFooter });
