// 처음 화면 · "고객 수요 → ChemIP 해결" 가상 사례 FAQ. (예시이며 특정 고객 후기가 아니다. ChemIP 실제 기능에만 매핑.)
// 문구·이미지는 LANDING_FAQ(landing_faq_labels.jsx · landing_faq_labels_en.jsx) 한 곳.
// 각 항목의 img 는 벤젠(71-43-2)을 실제 조회한 결과 화면(faq/*.png). 질문별로 결과가 나온 패널만 잘라 둔다.
// 2026-12-06(밀도 재구성): 캡처를 글 아래 큰 그림(최대 320px) 대신 글 오른쪽 작은 그림으로 두고, 누르면 원본 그림을 연다. 좁은 화면에서는 글 아래.

function LandingFaq() {
  const F = LANDING_FAQ;
  return (
    <section className="section ld-sec" id="ld-faq" aria-labelledby="ld-faq-title">
      <div className="ld-inner">
        <LandingSectionHead id="ld-faq-title" eyebrow={F.eyebrow} title={F.title} lede={F.lede} />
        <div className="ld-faq-list">
          {F.items.map((it, i) => (
            <div key={i} className={it.img ? "ld-faq-item has-shot" : "ld-faq-item"}>
              <div className="ld-faq-text">
                <span className="ld-faq-role">{it.role}</span>
                <p className="ld-faq-q"><span className="ld-faq-mark">Q</span>{it.q}</p>
                <p className="ld-faq-a"><span className="ld-faq-mark ld-faq-mark-a">A</span>{it.a}</p>
              </div>
              {it.img && (
                <figure className="ld-faq-shot">
                  <a href={chemipImage(it.img)} target="_blank" rel="noopener"><img src={chemipImage(it.img)} alt={it.alt} loading="lazy" /></a>
                  <figcaption className="ld-faq-cap">{it.cap}</figcaption>
                </figure>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { LandingFaq });
