// 물질 상세 탭 줄(2026-12-06 디자인 표준 4.7·4.8) — 넓은 화면: 글자 탭 한 줄(고른 탭 = 글자 진하게 + 아래 2px accent 선).
// 좁은 화면(≤720px): 가로로 미는 알약 줄 대신 "이 페이지 ▾" 한 줄이 탭 목록 시트(<details>)를 연다. 고르면 닫힌다.
// 탭 목록은 PRODUCT_DETAIL_TABS(product_tab_list.jsx). 옆 표시(n)는 글자·숫자가 있을 때만 보인다(↔·↻·★ 같은 장식 기호는 뺀다).
// 문구: PRODUCT_LABELS.tabs · PRODUCT_LABELS.chem.hdr.onPage. 스타일: product_sheet.css .pd-tabs*

function productTabMark(t, sections) {
  const n = typeof t.n === "function" ? t.n({ sections }) : t.n;
  return /[0-9A-Za-z]/.test(String(n || "")) ? String(n) : "";
}

function ProductTabBar({ tab, setTab, sections }) {
  const T = PRODUCT_LABELS.tabs;
  const H = PRODUCT_LABELS.chem.hdr;
  const [open, setOpen] = useState(false);
  const items = PRODUCT_DETAIL_TABS.map(t => ({ k: t.k, label: t.label, mark: productTabMark(t, sections || []), title: T[t.k]?.en !== t.label ? T[t.k]?.en : undefined }));
  const current = items.find(t => t.k === tab) || items[0];
  const pick = (k) => { setTab(k); setOpen(false); };
  return (
    <div className="pd-tabbar" id="pd-tabs">
      <div className="pd-tabs" role="tablist">
        {items.map(t => (
          <button key={t.k} type="button" role="tab" aria-selected={tab === t.k} onClick={() => setTab(t.k)} title={t.title}>
            {t.label}{t.mark && <span className="n">{t.mark}</span>}
          </button>
        ))}
      </div>
      <details className="pd-tabs-m" open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary><span className="pd-tabs-m-k">{H.onPage}</span> <b>{current?.label}</b> <span aria-hidden="true">▾</span></summary>
        <ul>
          {items.map(t => (
            <li key={t.k}>
              <button type="button" aria-current={tab === t.k ? "true" : undefined} onClick={() => pick(t.k)}>
                {t.label}{t.mark && <span className="n">{t.mark}</span>}
              </button>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

Object.assign(window, { ProductTabBar, productTabMark });
