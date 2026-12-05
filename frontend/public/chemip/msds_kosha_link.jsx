// MSDS 탭 머리 · "KOSHA 원문 보기" 단추 — 안전보건공단 MSDS 사이트의 이 물질 원문을 새 탭으로 연다(POST 양식).
// 주소·넘기는 값: MSDS_KOSHA_ORIGINAL(msds_kosha_data.jsx). 순수 함수: msdsKoshaOriginal(product_msds_helpers.jsx).
// 문구: PRODUCT_LABELS.msds.kosha. 스타일: product_detail.css(.pd-kosha). KOSHA 물질 번호가 없으면 아무것도 그리지 않는다.

function MsdsKoshaLink({ selected, sections }) {
  const K = PRODUCT_LABELS.msds.kosha;
  const o = msdsKoshaOriginal(selected, sections);
  if (!o) return null;
  return (
    <form className="pd-kosha" method="post" action={o.action} target="_blank" rel="noopener noreferrer">
      {Object.entries(o.fields).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <button type="submit" className="btn sm" title={K.hint}><Icon name="ext" size={12} /> {K.open}</button>
      {o.revised && <span className="muted pd-meta">{K.revised(o.revised)}</span>}
    </form>
  );
}

Object.assign(window, { MsdsKoshaLink });
