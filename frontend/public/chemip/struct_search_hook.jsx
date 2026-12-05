// 구조식 검색 상태 훅 — RDKit 불러오기 + 목록 + 찾기(같은 물질·비슷한 구조·부분 구조). 화면(struct_view.jsx)은 결과만 그린다.
// useStructSearch() → { rd, engine, index, rows, result, run(text, mode, min) }
//   result = { status: idle|searching|done|bad|error, mode, query, total, hits, progress }

function useStructSearch() {
  const index = useStructIndex(true);
  const rows = React.useMemo(() => structRows(index.data), [index.data]);
  const [rd, setRd] = useState(null);
  const [engine, setEngine] = useState("loading");          // loading | ready | failed
  const [result, setResult] = useState({ status: "idle", hits: [], total: 0 });
  const seq = React.useRef(0);

  React.useEffect(() => {
    let alive = true;
    structEngineLoad().then((x) => { if (alive) { setRd(x); setEngine("ready"); } }).catch(() => { if (alive) setEngine("failed"); });
    return () => { alive = false; };
  }, []);

  const run = React.useCallback(async (text, mode, min) => {
    const my = ++seq.current;
    const stale = () => my !== seq.current;
    if (!rd || !rows.length) return;
    const query = structQuery(rd, text);
    if (!query) { setResult({ status: "bad", mode, hits: [], total: 0 }); return; }
    setResult({ status: "searching", mode, query, hits: [], total: 0 });
    try {
      let out;
      if (mode === "exact") out = structExactHits(query.inchikey, rows);
      else if (mode === "substructure") {
        const pat = await fetchStructPatterns();
        if (stale()) return;
        out = await structSubstructSearch(rd, query, rows, (pat && pat.rows) || [], {
          isCancelled: stale,
          onProgress: (done, todo) => { if (!stale()) setResult((r) => ({ ...r, progress: { done, todo } })); },
        });
        if (!out) return;
      } else out = structRankSimilar(query.morgan, rows, { min });
      if (!stale()) setResult({ status: "done", mode, query, hits: out.hits, total: out.total });
    } catch (e) {
      if (!stale()) setResult({ status: "error", mode, query, hits: [], total: 0 });
    }
  }, [rd, rows]);

  return { rd, engine, index, rows, result, run };
}

Object.assign(window, { useStructSearch });
