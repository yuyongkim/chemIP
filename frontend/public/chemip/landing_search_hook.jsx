// 처음 화면 큰 검색칸 자동 제안 요청 훅 — 범위(LANDING_SEARCH_SCOPES 의 suggest)에 적힌 묶음만, 입력이 멈춘 뒤(LANDING_SUGGEST_DELAY) 찾는다.
// 물질: fetchChemicalAutocomplete(api_chemicals.jsx, 정적 색인 먼저). 용어: USP_TERMS.search(용어사전 전체, 요청 없음).
// 늦게 온 옛 답은 버린다(seq). 결과: { groups: [{ k, items }], loading }

function useLandingSuggest(scope, q) {
  const [state, setState] = useState({ groups: [], loading: false });
  const seq = React.useRef(0);
  React.useEffect(() => {
    const query = String(q || "").trim();
    const want = (LANDING_SEARCH_SCOPES.find(s => s.k === scope) || {}).suggest || {};
    const my = ++seq.current;
    if (query.length < LANDING_SUGGEST_MIN || !Object.keys(want).length) { setState({ groups: [], loading: false }); return undefined; }
    setState(s => ({ groups: s.groups, loading: true }));
    const t = setTimeout(async () => {
      const groups = [];
      if (want.substances) {
        let items = [];
        // 넉넉히 받아(LANDING_SUGGEST_FETCH) 이름 맞춤 순으로 다시 세운 뒤 자른다(landingRankSubstances)
        try { items = (await fetchChemicalAutocomplete(query, Math.max(want.substances, LANDING_SUGGEST_FETCH))) || []; } catch (e) { items = []; }
        const list = (Array.isArray(items) ? items : (items.items || [])).filter(it => it && (it.chem_id || it.cas_no));
        groups.push({ k: "substances", items: landingRankSubstances(query, list).slice(0, want.substances).map(landingSuggestSubstance) });
      }
      if (want.terms) {
        let items = [];
        try { items = USP_TERMS.search(query).items || []; } catch (e) { items = []; }
        groups.push({ k: "terms", items: items.slice(0, want.terms).map(landingSuggestTerm) });
      }
      if (my === seq.current) setState({ groups: groups.filter(g => g.items.length), loading: false });
    }, LANDING_SUGGEST_DELAY);
    return () => clearTimeout(t);
  }, [scope, q]);
  return state;
}

Object.assign(window, { useLandingSuggest });
