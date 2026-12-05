// 처음 화면 · 바닥글. 이용 링크 / 주요 자료 출처 / 오픈소스 링크 / 연구·개발 화면 입구. 문구: LANDING_LABELS.footer
// 출처 주소는 sources_data.jsx(DATA_SOURCES), 논문 주소는 landing_paper_labels.jsx 첫 링크에서 읽는다(값은 한 곳에).

function landingFooterSources(pairs) {
  const byId = Object.fromEntries((window.DATA_SOURCES || []).map(s => [s.id, s.url]));
  return (pairs || []).filter(([id]) => byId[id]).map(([id, label]) => ({ id, label, href: byId[id] }));
}

function LandingFooter({ setView }) {
  const F = LANDING_LABELS.footer;
  const L = F.links;
  const REPO = LANDING_LABELS.repoUrl;
  const go = (k) => (e) => { e.preventDefault(); setView && setView(k); };
  const sources = landingFooterSources(F.sources);
  const paper = (window.LANDING_PAPER_LABELS && LANDING_PAPER_LABELS.links || [])[0];
  return (
    <footer className="footer">
      <div className={"footer-inner" + (sources.length ? " ld-footer-cols" : "")}>
        <div>
          <div className="brand ld-footer-brand"><div className="mark">Ch</div><span>ChemIP</span></div>
          <p className="ld-footer-about">{F.about}</p>
        </div>
        <div>
          <h6>{F.colUse}</h6>
          <a href="#" onClick={(e) => { e.preventDefault(); landingOpenSearch("", setView); }}>{L.search}</a>
          <a href="?view=board" onClick={go("board")}>{L.board}</a>
          <a href="?view=sources" onClick={go("sources")}>{L.sources}</a>
          <a href={L.summariesHref}>{L.summaries}</a>
        </div>
        {sources.length > 0 && <div>
          <h6>{F.colSources}</h6>
          {sources.map(s => <a key={s.id} href={s.href} target="_blank" rel="noopener">{s.label}</a>)}
          <a href="?view=sources" onClick={go("sources")} className="ld-footer-more">{F.sourcesAll}</a>
        </div>}
        <div>
          <h6>{F.colOpen}</h6>
          <a href={REPO} target="_blank" rel="noopener">{L.repo}</a>
          <a href={`${REPO}/blob/main/LICENSE`} target="_blank" rel="noopener">{L.license}</a>
          <a href={`${REPO}/blob/main/README.md`} target="_blank" rel="noopener">{L.readme}</a>
        </div>
        <div>
          <h6>{F.colDev}</h6>
          <a href="?view=dev" onClick={go("dev")}>{L.dev}</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>{F.bottom}{paper && <> · <a className="ld-footer-cite" href={paper.href} target="_blank" rel="noopener">{F.cite}</a></>}</span>
        <span>{F.notAdvice}</span>
      </div>
    </footer>
  );
}

Object.assign(window, { LandingFooter });
