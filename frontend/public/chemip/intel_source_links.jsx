// 해외 규제 탭 — 실시간 조회를 못 할 때 보낼 원문 사이트 검색 주소(한 곳). {q} = CAS(없으면 영문 이름).
// ECHA CHEM: 2026-12-05 확인 — chem.echa.europa.eu API 는 ECHA 자기 화면(브라우저)이 아닌 요청을 403 으로 막고 CORS 도 자기 주소만 허용한다.
// CompTox: 서버에 API 키(COMPTOX_API_KEY)가 없다. 키를 넣으면 패널이 다시 목록을 그린다.

const INTEL_SOURCE_SEARCH = {
  echa: "https://chem.echa.europa.eu/substance-search?searchText={q}",
  // search-results?… 를 바로 열면 2026-12-05 기준 500 오류. dsstoxdb/results?search= 는 결과 화면으로 넘겨 준다(결과 확인함).
  comptox: "https://comptox.epa.gov/dashboard/dsstoxdb/results?search={q}",
};

function intelSourceHref(k, q) {
  const tpl = INTEL_SOURCE_SEARCH[k];
  const s = String(q || "").trim();
  return tpl && s ? tpl.replace("{q}", encodeURIComponent(s)) : "";
}

// 원문 사이트로 가는 안내 한 줄(글 + 링크). 링크를 만들 수 없으면 글만.
function IntelSourceLink({ text, href, label }) {
  return (
    <div className="pd-src-out">
      <p className="muted pd-note">{text}</p>
      {href && <a className="pd-src-out-link" href={href} target="_blank" rel="noopener noreferrer">{label} <Icon name="ext" size={12} /></a>}
    </div>
  );
}

Object.assign(window, { INTEL_SOURCE_SEARCH, intelSourceHref, IntelSourceLink });
