// API 층 · 구조식 검색 목록(정적, 읽기 전용). 형식: CONTRACT.md "g/struct_index.json"·"g/struct_pat.json"(structures.mjs).
// 뿌리 = 정적 자료가 켜져 있으면 pages 뿌리(배포: /data/v1, R2), 꺼져 있으면 같은 주소 /data/<version>(PC 사이트) — api_oel.jsx 와 같은 규칙.
// 받기·gzip 풀기·캐시는 api_static.jsx staticGetJson. 화면 컴포넌트는 fetch 하지 않고 아래 함수·훅만 쓴다.

const STRUCT_FALLBACK_BASE = "/data";

function structDataUrl(rel) {
  const cfg = staticConfig();
  const root = cfg.roots.pages || `${STRUCT_FALLBACK_BASE}/${cfg.version}`;
  return `${root}/${rel}`;
}

// 목록(약 0.9 MB gzip) — 화면을 열 때 한 번
function fetchStructIndex() {
  return staticGetJson(structDataUrl(STATIC_LAYOUT.pages.struct.index));
}

// 부분 구조 거르개(약 0.9 MB gzip) — 부분 구조 검색을 처음 고를 때만
function fetchStructPatterns() {
  return staticGetJson(structDataUrl(STATIC_LAYOUT.pages.struct.pattern));
}

function useStructIndex(enabled = true) {
  return useApi(() => (enabled ? fetchStructIndex() : Promise.resolve(null)), [enabled]);
}

Object.assign(window, { fetchStructIndex, fetchStructPatterns, useStructIndex });
