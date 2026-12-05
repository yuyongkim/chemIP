// MSDS 탭 · "KOSHA 원문 보기" — 안전보건공단 MSDS 사이트의 물질 원문 화면을 여는 주소와 넘기는 값.
// KOSHA 상세 화면은 POST 로만 열린다: GET(?chem_id=…)은 "일시적인 장애" 화면, chem_id 만 보내도 같다.
// chem_id + viewType=msds 를 POST 하면 로그인 없이 열린다(2026-12-02 톨루엔 001032 로 확인). PDF 는 그 화면의 "인쇄 또는 저장".
// KOSHA 사이트가 바뀌면 여기만 고친다.

const MSDS_KOSHA_ORIGINAL = {
  action: "https://msds.kosha.or.kr/MSDSInfo/kcic/msdsdetail.do",
  idField: "chem_id",
  fields: { viewType: "msds" },
  idRe: /^\d{6}$/,          // KOSHA 물질 번호(msds_details.chem_id 형식)
  revisedSection: 16,       // ChemIP 자료의 "최종 개정일자"(16항)
  revisedCode: "P0604",
};

Object.assign(window, { MSDS_KOSHA_ORIGINAL });
