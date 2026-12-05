// 화면 "구조식 검색"(?view=struct, 미리 넣을 구조 ?smiles=&mode=) 셸 — 그리기 칸·SMILES 칸·찾는 방식·결과·근거 배치만.
// 계산·상태: useStructSearch(struct_search_hook.jsx). 그리기: StructDrawFrame(Ketcher). 결과: StructResults. 문구: STRUCT_LABELS.
// 스타일: struct.css .st-* (판 배치는 안전 도구 화면과 같은 .sft-layout).

function StructModeTabs({ mode, setMode }) {
  const L = STRUCT_LABELS.modes;
  return (
    <div className="st-modes" role="radiogroup" aria-label={L.aria}>
      {STRUCT_MODES.map((m) => (
        <button key={m} type="button" role="radio" aria-checked={mode === m} className={`st-mode${mode === m ? " is-on" : ""}`}
          onClick={() => setMode(m)}>{L[m]}</button>
      ))}
    </div>
  );
}

function StructStatus({ s, index, engine, rows }) {
  const L = STRUCT_LABELS.status;
  if (index.error) return <div className="calc-hint">{L.indexOff}</div>;
  if (index.loading) return <div className="muted st-status">{L.loadingIndex}</div>;
  if (engine === "loading") return <div className="muted st-status">{L.loadingEngine}</div>;
  if (s.status === "bad") return <div className="calc-hint">{L.badSmiles}</div>;
  if (s.status === "error") return <div className="calc-hint">{L.indexOff}</div>;
  if (s.status === "searching") {
    const p = s.progress;
    return <div className="muted st-status" role="status">{L.searching}{p ? ` ${p.done.toLocaleString()} / ${p.todo.toLocaleString()}` : ""}</div>;
  }
  if (s.status !== "done") return null;
  if (!s.total) return <EmptyState card>{L.none}</EmptyState>;
  return (
    <div className="muted st-status" role="status">
      {L.count(s.total, rows.length)}{s.total > s.hits.length ? ` · ${L.capped(s.hits.length)}` : ""}
    </div>
  );
}

function StructView() {
  const L = STRUCT_LABELS;
  const first = React.useMemo(() => structReadLink(window.location.search), []);
  const [text, setText] = useState(first.smiles);
  const [mode, setMode] = useState(first.mode);
  const [min, setMin] = useState(STRUCT_SIM_DEFAULT);
  const [drawMsg, setDrawMsg] = useState("");
  const draw = React.useRef(null);
  const search = useStructSearch();
  const ready = search.engine === "ready" && search.rows.length > 0;

  // t = SMILES 또는 Molfile(그림판에서 꺼낸 것 — 다듬지 않는다). 주소에는 SMILES(urlSmiles)만 남긴다.
  const go = (t = text, m = mode, mn = min, urlSmiles) => {
    const mol = structIsMolfile(t);
    const s = mol ? String(t) : String(t || "").trim();
    if (!s.trim()) return;
    try { window.history.replaceState(null, "", structViewHref(mol ? (urlSmiles || "") : s, m)); } catch (e) { /* 주소만 못 바꿈 */ }
    search.run(s, m, mn);
  };
  // 주소로 받은 구조는 준비되면 한 번 찾는다
  const started = React.useRef(false);
  React.useEffect(() => { if (ready && first.smiles && !started.current) { started.current = true; go(first.smiles, first.mode, min); } }, [ready]);
  // 방식·최소 유사도를 바꾸면 같은 구조로 다시 찾는다
  const rerun = (m, mn) => { if (search.result.query) go(search.result.query.smiles, m, mn); };

  const fromDrawing = async () => {
    setDrawMsg("");
    const f = draw.current;
    if (!f || !f.ready()) return;
    const mol = await f.getMolfile();
    const smi = await f.getSmiles();
    if (!smi) { setDrawMsg(L.draw.empty); return; }
    setText(smi);
    go(mol && structIsMolfile(mol) ? mol : smi, mode, min, smi);
  };
  const toDrawing = (t = text) => { const s = String(t || "").trim(); if (s && draw.current && draw.current.ready()) draw.current.setMolecule(s); };
  const onDrawReady = () => { if (first.smiles && draw.current) draw.current.setMolecule(first.smiles); };

  const q = search.result.query;
  return (
    <div className="calc-view sft-view st-view">
      <h1 className="calc-title">{L.title}{L.titleSub && <> <span className="title-en">{L.titleSub}</span></>}</h1>
      <p className="calc-lede">{L.lede}</p>
      <div className="sft-layout">
        <section className="sft-main">
          <div className="panel calc-panel">
            <div className="body">
              <StructDrawFrame ref={draw} onReady={onDrawReady} />
              <div className="st-draw-actions">
                <button type="button" className="btn primary" onClick={fromDrawing} disabled={!ready}>{L.draw.fromDrawing}</button>
                <span className="muted st-credit">{L.draw.credit}</span>
              </div>
              {drawMsg && <div className="calc-hint">{drawMsg}</div>}
            </div>
            <form className="body st-smiles" onSubmit={(e) => { e.preventDefault(); go(); }}>
              <label className="st-smiles-label" htmlFor="st-smiles">{L.input.label}</label>
              <div className="st-smiles-row">
                <input id="st-smiles" className="st-smiles-input" value={text} onChange={(e) => setText(e.target.value)}
                  placeholder={L.input.placeholder} spellCheck={false} autoComplete="off" />
                <button type="submit" className="btn primary" disabled={!ready || !text.trim()}>{L.input.search}</button>
                <button type="button" className="btn" onClick={() => toDrawing()} disabled={!text.trim()}>{L.input.toDrawing}</button>
              </div>
              <div className="st-examples">
                <span className="muted">{L.input.examples}</span>
                {L.input.exampleList.map((x) => (
                  <button key={x.smiles} type="button" className="btn sm" onClick={() => { setText(x.smiles); toDrawing(x.smiles); go(x.smiles); }}>{x.label}</button>
                ))}
              </div>
            </form>
            <div className="body st-opts">
              <StructModeTabs mode={mode} setMode={(m) => { setMode(m); rerun(m, min); }} />
              {mode === "similar" && (
                <label className="st-min">
                  <span>{L.minSim}</span>
                  <select value={min} onChange={(e) => { const v = Number(e.target.value); setMin(v); rerun(mode, v); }}>
                    {STRUCT_SIM_STEPS.map((v) => <option key={v} value={v}>{v.toFixed(2)}</option>)}
                  </select>
                </label>
              )}
              <p className="muted st-mode-help">{L.modeHelp[mode]}</p>
            </div>
          </div>
          <StructStatus s={search.result} index={search.index} engine={search.engine} rows={search.rows} />
          <StructResults hits={search.result.status === "done" ? search.result.hits : []} mode={search.result.mode} rd={search.rd} />
        </section>
        <aside className="sft-side">
          <div className="panel calc-panel">
            <div className="body st-side">
              <h2 className="st-side-title">{L.more.title}</h2>
              {q && q.smiles
                ? <a className="btn" href={structPubchemHref(q.smiles)} target="_blank" rel="noopener noreferrer">{L.more.pubchem} <Icon name="ext" size={12} /></a>
                : <span className="muted">{L.more.pubchem}</span>}
              <p className="muted st-note">{L.more.note}</p>
              <ul className="st-basis">{L.basis.map((b) => <li key={b}>{b}</li>)}</ul>
              {search.index.data && search.index.data.exported_at && <p className="muted st-note">{L.asOf(search.index.data.exported_at)}</p>}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

Object.assign(window, { StructView });
