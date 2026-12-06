// MSDS 16항목 보기 · 항목 목차 — 넓은 화면: 왼쪽에 붙어 따라오는 세로 목록(.msr-toc-d), 좁은 화면(≤900px): 본문 위 한 줄
// "항목 목차 ▾"가 여는 접이 목록(<details>, 정적 물질 페이지 .toc-m·물질 탭 줄 .pd-tabs-m 과 같은 틀). 고르면 접힌다.
// items: [{ n, name, has }] — has=false(자료 없음) 항목은 흐리게. 문구: MSDS_READER_LABELS. 스타일: msds_reader.css .msr-toc*

function MsdsReaderTocList({ items, onPick }) {
  return (
    <ol>
      {items.map(it => (
        <li key={it.n} className={it.has ? undefined : "is-empty"}>
          <a href={msdsReaderAnchorHref(msdsReaderSectionId(it.n))} onClick={(e) => { msdsReaderJump(e, msdsReaderSectionId(it.n)); if (onPick) onPick(); }}>
            <span className="n">{String(it.n).padStart(2, "0")}</span>
            <span className="t">{it.name}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

function MsdsReaderToc({ items }) {
  const L = MSDS_READER_LABELS;
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav className="msr-toc-d" aria-label={L.toc}>
        <div className="msr-toc-h">{L.toc}</div>
        <MsdsReaderTocList items={items} />
      </nav>
      <details className="msr-toc-m" open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary>{L.tocMobile} <span aria-hidden="true">▾</span></summary>
        <MsdsReaderTocList items={items} onPick={() => setOpen(false)} />
      </details>
    </>
  );
}

Object.assign(window, { MsdsReaderToc });
