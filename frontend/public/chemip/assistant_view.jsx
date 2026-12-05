// 최상위 화면 "질문하기"(?view=assistant&cas=&name=&q=) 셸 — 질문 상태·요청 순서·배치만.
// 서버 호출 api_assistant.jsx(assistantAsk·useAssistantStatus), 순수 함수 assistant_core.jsx, 질문 칸 assistant_form.jsx,
// 상태 안내 assistant_notice.jsx, 답 assistant_answer.jsx → assistant_citations.jsx. 문구: ASSISTANT_LABELS, 스타일: assistant.css.

function AssistantView() {
  const L = ASSISTANT_LABELS;
  const [link] = useState(() => assistantReadLink(typeof location !== "undefined" ? location.search : ""));
  const [subject, setSubject] = useState({ cas: link.cas, name: link.name });
  const [question, setQuestion] = useState(link.q);
  const [state, setState] = useState({ phase: "idle" });
  const status = useAssistantStatus();
  const runId = React.useRef(0);
  const offline = Boolean(status.data && status.data.offline);
  const busy = state.phase === "loading";

  const ask = async (q) => {
    const problem = assistantValidate(q);
    if (problem) { setState({ phase: "error", kind: problem }); return; }
    const id = ++runId.current;
    setState({ phase: "loading" });
    try {
      const data = await assistantAsk({ question: q, lang: CHEMIP_LANG, cas: subject.cas, name: subject.name });
      if (id === runId.current) setState({ phase: "done", data });
    } catch (e) {
      if (id === runId.current) setState({ phase: "error", kind: (e && e.kind) || "error", retryAfter: e && e.retryAfter });
    }
  };
  useEffect(() => () => { runId.current += 1; }, []);

  return (
    <div className="assistant-page">
      <SectionHeading t={{ ko: ASSISTANT_LABELS_KO.title, en: ASSISTANT_LABELS_KO.titleEn }} />
      <p className="muted assistant-intro">{L.intro}</p>
      {offline && state.phase !== "done" && <AssistantNotice kind="offline" />}
      <AssistantForm question={question} setQuestion={setQuestion} subject={subject}
        clearSubject={() => setSubject({ cas: "", name: "" })} onAsk={ask} busy={busy} disabled={offline} />
      {busy && <AssistantNotice kind="loading" />}
      {state.phase === "error" && <AssistantNotice kind={state.kind} retryAfter={state.retryAfter} />}
      {state.phase === "done" && <AssistantAnswer data={state.data} />}
      <p className="muted assistant-mini assistant-limits">{L.limitsNote(ASSISTANT_LIMITS.perHour, ASSISTANT_LIMITS.perDay)}</p>
    </div>
  );
}

Object.assign(window, { AssistantView });
