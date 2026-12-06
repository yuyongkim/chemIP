// 보조 화면 공용 조각 — 화면 제목(한국어 + 작은 영문), 물질을 고르지 않았을 때의 빈 화면.
// 스타일: product_views.css(.pv-*), product_sheet.css(.pd-sheet, .pd-empty).

function ViewTitle({ t }) {
  return <h1>{t.ko}{t.en && t.en !== t.ko && <span className="title-en" lang="en">{t.en}</span>}</h1>;
}

// 빈 상태는 절 안 평문 한 줄(2026-12-06 디자인 표준 4.11 — 큰 가운데 빈 카드·아이콘 없음). icon 은 예전 호출과 맞추려 받기만 한다.
function EmptyView({ title, hint }) {
  return (
    <div className="pd-sheet">
      <p className="pd-empty">{title}. {hint}</p>
    </div>
  );
}

Object.assign(window, { ViewTitle, EmptyView });
