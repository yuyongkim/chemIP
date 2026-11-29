// API · AI 요약(POST /api/ai/analyze). run() 을 부를 때만 요청한다. 화면 언어(CHEMIP_LANG)를 함께 보내 영어 화면은 영어 리포트를 받는다.

function useAIAnalysis(chemId, chemicalName) {
  const [state, setState] = React.useState({ data: null, loading: false, error: null });
  const run = React.useCallback(() => {
    if (!chemId || !chemicalName) return;
    setState({ data: null, loading: true, error: null });
    apiPost(`/ai/analyze`, { chemId, chemicalName, lang: CHEMIP_LANG }) // 영어 화면이면 영어 리포트(따로 캐시)
      .then(d => setState({ data: d, loading: false, error: null }))
      .catch(e => setState({ data: null, loading: false, error: String(e.message || e) }));
  }, [chemId, chemicalName]);
  return { ...state, run };
}

Object.assign(window, { useAIAnalysis });
