// MSDS 탭 · "내려받기" 단추와 선택 창 — 항목(묶음 단추 + 1~16항 체크), 문서 언어, 형식(PDF·Word)을 고르고 만든다.
// 문서 자료: buildMsdsExportDoc(msds_export_doc.jsx), 번역표: loadMsdsExportRef(api_msds_export.jsx),
// PDF: MsdsExportPrintJob(msds_export_print.jsx), Word: msdsExportDocx(msds_export_docx.jsx). 문구: MSDS_EXPORT_LABELS. 스타일: msds_export.css.

function msdsExportPresetSet(id) {
  const p = MSDS_EXPORT_PRESETS.find(x => x.id === id);
  return new Set(p ? p.sections : []);
}

function MsdsExportChoice({ name, value, options, labels, onChange }) {
  return (
    <div className="me-choice" role="radiogroup">
      {options.map(o => (
        <label key={o} className={`me-radio${value === o ? " is-on" : ""}`}>
          <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} />
          {labels[o]}
        </label>
      ))}
    </div>
  );
}

function MsdsExportPanel({ selected, sections }) {
  const P = MSDS_EXPORT_LABELS.panel;
  const [open, setOpen] = React.useState(false);
  const [picks, setPicks] = React.useState(() => msdsExportPresetSet(MSDS_EXPORT_DEFAULT.preset));
  const [lang, setLang] = React.useState(CHEMIP_LANG === "en" ? "en" : "ko");
  const [format, setFormat] = React.useState(MSDS_EXPORT_DEFAULT.format);
  const [busy, setBusy] = React.useState(false);
  const [msg, setMsg] = React.useState("");
  const [printDoc, setPrintDoc] = React.useState(null);
  const has = React.useMemo(() => {
    const m = {};
    (sections || []).forEach(s => { m[s.section_seq] = parseSectionRows(s).length > 0; });
    return m;
  }, [sections]);
  const anyData = Object.values(has).some(Boolean);

  const toggle = (n) => setPicks(prev => {
    const next = new Set(prev);
    if (next.has(n)) next.delete(n); else next.add(n);
    return next;
  });

  const make = async () => {
    if (picks.size === 0) { setMsg(P.pickOne); return; }
    setBusy(true);
    setMsg("");
    try {
      const ref = await loadMsdsExportRef(selected, lang);
      const doc = buildMsdsExportDoc({ selected, sections, picks: [...picks], ref, today: new Date().toISOString().slice(0, 10) });
      const fileBase = msdsExportFileBase(doc, selected);
      if (format === "docx") await msdsExportDocx(doc, fileBase);
      else setPrintDoc({ doc, fileBase });
    } catch (e) {
      setMsg(P.failed(e && e.message ? e.message : String(e)));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="me-wrap">
      <button type="button" className="btn sm" aria-expanded={open} disabled={!anyData} title={anyData ? "" : P.noData}
        onClick={() => setOpen(v => !v)}><Icon name="doc" size={12} /> {P.open}</button>
      {open && (
        <div className="me-panel panel" role="dialog" aria-label={P.title}>
          <div className="me-panel-head">
            <b>{P.title}</b>
            <button type="button" className="btn sm ghost" onClick={() => setOpen(false)}>{P.close}</button>
          </div>
          <div className="me-field">
            <div className="me-label">{P.sections}</div>
            <div className="me-presets">
              {MSDS_EXPORT_PRESETS.map(p => (
                <button key={p.id} type="button" className="btn sm" title={P.presetHint[p.id]}
                  onClick={() => setPicks(msdsExportPresetSet(p.id))}>{P.presets[p.id]}</button>
              ))}
            </div>
            <div className="me-secs">
              {MSDS_SECTIONS.map(s => (
                <label key={s.n} className={`me-sec-pick${has[s.n] ? "" : " is-empty"}`}>
                  <input type="checkbox" checked={picks.has(s.n)} onChange={() => toggle(s.n)} />
                  <span className="mono">{String(s.n).padStart(2, "0")}</span> {msdsSectionName(s)}
                </label>
              ))}
            </div>
          </div>
          <div className="me-field">
            <div className="me-label">{P.lang}</div>
            <MsdsExportChoice name="me-lang" value={lang} options={MSDS_EXPORT_LANGS} labels={P.langs} onChange={setLang} />
          </div>
          <div className="me-field">
            <div className="me-label">{P.format}</div>
            <MsdsExportChoice name="me-format" value={format} options={MSDS_EXPORT_FORMATS} labels={P.formats} onChange={setFormat} />
            {format === "pdf" && <div className="ui-hint">{P.pdfHint}</div>}
          </div>
          <div className="me-actions">
            <button type="button" className="btn sm primary" disabled={busy} onClick={make}>{busy ? P.making : P.make}</button>
            {msg && <span className="me-msg" role="status">{msg}</span>}
          </div>
        </div>
      )}
      {printDoc && <MsdsExportPrintJob doc={printDoc.doc} fileBase={printDoc.fileBase} onDone={() => setPrintDoc(null)} />}
    </div>
  );
}

Object.assign(window, { MsdsExportPanel });
