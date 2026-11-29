// MSDS 내려받기 · PDF — 문서 자료(msds_export_doc.jsx)를 A4 서식으로 그리고 인쇄 창을 연다("PDF로 저장").
// 경고표지 인쇄(ghs_label_print.jsx)와 같은 방식: body.me-printing 동안 앱 화면을 숨기고 포털만 찍는다(msds_export.css).
// 인쇄 창의 기본 파일 이름이 되도록 그동안 document.title 을 파일 이름으로 바꾼다.

function MsdsExportSheet({ doc }) {
  const T = doc.text;
  return (
    <article className="me-sheet" lang={doc.lang}>
      <header className="me-head">
        <h1 className="me-title">{doc.title}</h1>
        <dl className="me-meta">
          {doc.meta.map(m => <React.Fragment key={m.k}><dt>{m.k}</dt><dd>{m.v}</dd></React.Fragment>)}
        </dl>
        <div className="me-included">{doc.included}</div>
      </header>
      {doc.sections.map(s => (
        <section key={s.n} className="me-sec">
          <h2>{s.n}. {s.title}{s.sub && <span lang="en"> {s.sub}</span>}</h2>
          {s.rows.length === 0 ? <p className="me-empty">{T.empty}</p> : (
            <table className="me-table">
              <colgroup><col className="me-col-k" /><col /></colgroup>
              <tbody>
                {s.rows.map((r, i) => (
                  <tr key={`${r.code}-${i}`} className={`me-lev-${Math.min(r.lev, 3)}`}>
                    <th scope="row">{r.name}</th>
                    <td>{r.pictos ? <GhsPictogramRow codes={r.pictos} lang={doc.lang} caption className="me-picts" />
                      : String(r.value).split("|").map((line, j) => <div key={j}>{line}</div>)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      ))}
      <footer className="me-foot">{doc.footer.map((f, i) => <div key={i}>{f}</div>)}</footer>
    </article>
  );
}

function MsdsExportPrintJob({ doc, fileBase, onDone }) {
  React.useEffect(() => {
    const root = document.documentElement;
    const theme = root.getAttribute("data-theme");
    const title = document.title;
    const restore = () => {
      document.body.classList.remove("me-printing");
      if (theme) root.setAttribute("data-theme", theme);
      document.title = title;
    };
    const done = () => { restore(); onDone(); };
    if (theme === "dark") root.removeAttribute("data-theme");
    document.title = fileBase;
    document.body.classList.add("me-printing");
    window.addEventListener("afterprint", done);
    const t = setTimeout(() => window.print(), 300); // 그림문자가 그려진 뒤 인쇄 창을 연다
    return () => { clearTimeout(t); window.removeEventListener("afterprint", done); restore(); };
  }, []);
  return ReactDOM.createPortal(<div className="me-print-root"><MsdsExportSheet doc={doc} /></div>, document.body);
}

Object.assign(window, { MsdsExportSheet, MsdsExportPrintJob });
