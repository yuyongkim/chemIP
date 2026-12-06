// 최상위 화면 "용어사전"(?view=glossary) 셸 — 주소 상태 읽기·이동(기록 남기기)·스크롤과 초점·세 모드 배치만.
//   처음(home)   찾는 말·분류·시험·첫 글자 모두 없음 → glossary_home.jsx(자주 찾는 용어·분류 목록·첫 글자 색인)
//   목록(list)   q·cat·exam·letter 중 하나 → glossary_list.jsx(줄 목록 + 더 보기)
//   자세히(detail) term=<key> 가 용어사전에 있음 → glossary_detail.jsx
// 상태 규칙(모드·기록·스크롤 계획)은 glossary_screen_core.jsx, 주소는 glossary_link.jsx, 자료 GLOSSARY_ENTRIES(glossary_entries.jsx),
// 찾기 순서 usRankDocs(usearch_core.jsx). 화면 안 이동은 pushState(뒤로 가기로 돌아옴), 찾는 말 치기는 replaceState.
// 모양(디자인 표준 4.4·5.5): 종이 바탕 위 왼쪽 정렬 머리 + 흰 읽는 면 한 장(.gls-sheet), 그 안의 절은 제목 + 선. 스타일: glossary.css.

const GLOSSARY_STATE_OPTS = { cats: GLOSSARY_CAT_ORDER, exams: GLOSSARY_EXAMS, letters: glLetters(CHEMIP_LANG) };

function glossaryReadState() {
  return glScreenState(glossaryReadLink(location.search), GLOSSARY_STATE_OPTS);
}

function GlossaryView() {
  const L = GLOSSARY_LABELS;
  const size = GLOSSARY_SCREEN.pageSize;
  const [st, setSt] = useState(glossaryReadState);
  const [paging, setPaging] = useState({ key: "", n: size });
  const mem = useRef({ st, scroll: {}, pending: null, pushed: null });
  const headRef = useRef(null);
  mem.current.st = st;

  const entry = st.term ? glFind(GLOSSARY_ENTRIES, st.term) : null;
  const mode = glScreenMode(st, Boolean(entry));
  const listKey = glListKey(st);
  const results = useMemo(() => (mode === "list" ? glListResults(GLOSSARY_ENTRIES, st, usRankDocs) : []), [mode, listKey]);
  const limit = glPageLimit(paging, listKey, size);

  // 바뀌기 전 위치를 저장하고(목록·처음 화면) 바뀐 뒤 할 스크롤·초점을 정해 둔다(아래 layout effect 가 그린 뒤 적용).
  const plan = (prev, next) => {
    if (!prev.term) mem.current.scroll[glListKey(prev)] = window.scrollY;
    mem.current.pending = glScrollPlan(prev, next, mem.current.scroll);
  };

  const go = React.useCallback((next) => {
    const prev = mem.current.st;
    const n = { ...glHomeState(), ...next };
    if (glSameState(prev, n)) return;
    const push = glNavPush(prev, n);
    glossaryGoUrl(n, push);
    if (push) mem.current.pushed = { from: prev, to: n };
    plan(prev, n);
    setSt(n);
  }, []);

  // "목록으로": 바로 앞 기록이 그 목록이면 뒤로 가기(기록이 쌓이지 않게), 아니면(주소로 바로 연 용어) 그 목록으로 이동
  const onBack = React.useCallback((back) => {
    const p = mem.current.pushed;
    const mine = (() => { try { return Boolean(history.state && history.state[GLOSSARY_HISTORY_MARK]); } catch (e) { return false; } })();
    if (mine && p && glSameState(p.to, mem.current.st) && glSameState(p.from, back)) history.back();
    else go(back);
  }, [go]);

  useEffect(() => {
    glossarySyncUrl(mem.current.st);
    let restore = "";
    try { restore = history.scrollRestoration; history.scrollRestoration = "manual"; } catch (e) {}
    const onPop = () => {
      const prev = mem.current.st;
      const next = glossaryReadState();
      mem.current.pushed = null;
      plan(prev, next);
      setSt(next);
    };
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      try { if (restore) history.scrollRestoration = restore; } catch (e) {}
      glossarySyncUrl(null);
    };
  }, []);

  React.useLayoutEffect(() => {
    const p = mem.current.pending;
    mem.current.pending = null;
    if (!p) return;
    if (typeof p.y === "number") window.scrollTo(0, p.y);
    const el = p.focus === "head" ? headRef.current : p.row ? document.getElementById(`gls-row-${p.row}`) : null;
    if (el && el.focus) el.focus({ preventScroll: true });
  }, [st]);

  const onQuery = (q) => go({ ...mem.current.st, term: "", letter: "", q });
  const onExam = (exam) => go({ ...mem.current.st, term: "", exam });
  const onMore = () => setPaging({ key: listKey, n: glPageNext(limit, size, results.length) });

  return (
    <div className="gls-page" data-mode={mode}>
      {mode === "detail"
        ? <GlossaryDetail st={st} entry={entry} go={go} onBack={onBack} headRef={headRef} />
        : <>
            <GlossarySearchBox q={st.q} exam={st.exam} onQuery={onQuery} onExam={onExam} />
            <div className="gls-sheet">
              {st.term && !entry && <p className="gls-notfound" role="status">{L.notFound(st.term)}</p>}
              {mode === "home"
                ? <GlossaryHome go={go} />
                : <GlossaryList st={st} go={go} results={results} limit={limit} onMore={onMore} />}
              <p className="gls-foot">{L.note}</p>
            </div>
          </>}
    </div>
  );
}

Object.assign(window, { GLOSSARY_STATE_OPTS, glossaryReadState, GlossaryView });
