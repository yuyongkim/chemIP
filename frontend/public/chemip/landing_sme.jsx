// Landing · 안내 띠 — "무료·오픈소스(AGPL-3.0)·누구나". 랜딩의 .section 형식을 그대로 쓴다.
// 문구: ABOUT_LABELS.sme (about_labels.jsx). 이용 집계 안내: UsageNotice (usage_notice.jsx).
// 2026-12-06 디자인 표준 4.10: 처음 화면의 주 단추는 검색칸 "찾기" 하나뿐이라 여기 단추 둘은 보조 단추, 아이콘·점 없음.

function LandingSmeNotice({ setView }) {
  const S = ABOUT_LABELS.sme;
  return (
    <section className="section ld-sec about-sme">
      <div className="ld-inner">
        <div className="about-sme-grid">
          <div>
            <div className="hero-kicker">{S.kicker}</div>
            <h2 className="about-sme-title">{S.title}</h2>
            <p className="about-sme-body">{S.body}</p>
            <div className="hero-cta">
              <button className="btn" onClick={() => setView && setView("board")}>{S.ctaBoard}</button>
              <button className="btn" onClick={() => setView && setView("sources")}>{S.ctaSources}</button>
            </div>
          </div>
          <div>
            <ul className="about-sme-points">
              {S.points.map(p => <li key={p}>{p}</li>)}
            </ul>
            <UsageNotice showStats={false} />
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { LandingSmeNotice });
