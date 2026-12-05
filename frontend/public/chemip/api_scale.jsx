// API · 자료 규모(처음 화면 숫자 띠). 검색 색인 머리 파일(search/manifest.json)의 행 수 = 검색되는 물질 기록 수.
// 같은 파일을 검색(static_search_index.jsx)도 읽으므로 staticGetJson 캐시를 함께 쓴다(한 번만 받는다).
// 정적 자료가 꺼져 있으면(PC 사이트) null → 화면은 그 칸을 그리지 않는다. 화면 컴포넌트는 fetch 하지 않고 이 훅만 쓴다.

function fetchSearchScale() {
  if (!staticEnabled("search")) return Promise.resolve(null);
  return staticGetJson(staticUrl("search", STATIC_LAYOUT.search.manifest))
    .then(m => (m && Number.isFinite(m.n_row) ? { substances: m.n_row } : null));
}

function useSearchScale() {
  return useApi(fetchSearchScale, []);
}

Object.assign(window, { fetchSearchScale, useSearchScale });
