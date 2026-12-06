// 구조식 그림 — 물성 파일에 미리 그린 SVG(structures.mjs, RDKit)가 있으면 그것, 없으면 PubChem 그림(chemHdrStructure).
// 그림을 못 받으면 칸째 숨긴다. SVG 는 <img src="data:…"> 로 그려 그림 안 style 이 화면과 섞이지 않는다.
// small: 물질 머리 오른쪽 작은 그림(120px — 2026-12-06 디자인 표준 4.7 #0). 큰 그림은 구조·식별자 절(product_structure.jsx)이
// small 없이 그리고, SMILES·InChIKey·"비슷한 구조 찾기"·출처는 그 절이 붙인다. 스타일: product_sheet.css .pd-struct

function ChemStructure({ struct, name, small = false }) {
  const H = PRODUCT_LABELS.chem.hdr;
  const img = (struct && struct.img) || "";
  const [failed, setFailed] = useState(false);
  React.useEffect(() => { setFailed(false); }, [img]);
  if (!img || failed) return null;
  const pic = <img src={img} alt={H.structureAlt(name)} loading={small ? undefined : "lazy"} decoding="async" onError={() => setFailed(true)} />;
  // 머리 작은 그림은 누르면 구조식 검색(비슷한 구조)으로 간다 — 2026-12-06(큰 그림 절에는 글자 링크가 따로 있다)
  const href = small && struct.smiles ? structViewHref(struct.smiles, "similar") : "";
  return (
    <figure className={`pd-struct${struct.own ? " is-own" : ""}${small ? " is-small" : ""}`}>
      {href ? <a className="pd-struct-find" href={href} title={STRUCT_LABELS.hdr.findSimilar} aria-label={`${H.structureAlt(name)} — ${STRUCT_LABELS.hdr.findSimilar}`}>{pic}</a> : pic}
    </figure>
  );
}

Object.assign(window, { ChemStructure });
