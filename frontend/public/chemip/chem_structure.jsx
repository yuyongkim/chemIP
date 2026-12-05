// 물질 머리 오른쪽 구조식 그림 — 물성 파일에 미리 그린 SVG(structures.mjs, RDKit)가 있으면 그것, 없으면 PubChem 그림
// (chemHdrStructure). 그림을 못 받으면 칸째 숨긴다. SMILES 가 있으면 "비슷한 구조 찾기"(?view=struct) 링크.
// SVG 는 <img src="data:…"> 로 그려 그림 안 style 이 화면과 섞이지 않는다. 스타일: product_detail.css .pd-struct

function ChemStructure({ struct, name }) {
  const H = PRODUCT_LABELS.chem.hdr;
  const S = STRUCT_LABELS.hdr;
  const img = (struct && struct.img) || "";
  const [failed, setFailed] = useState(false);
  React.useEffect(() => { setFailed(false); }, [img]);
  if (!img || failed) return null;
  return (
    <figure className={`pd-struct${struct.own ? " is-own" : ""}`}>
      <img src={img} alt={H.structureAlt(name)} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      <figcaption>
        {struct.smiles && <a className="pd-struct-find" href={structViewHref(struct.smiles, "similar")}>{S.findSimilar}</a>}
        <span>{struct.own ? S.source : H.structureSrc}</span>
      </figcaption>
    </figure>
  );
}

Object.assign(window, { ChemStructure });
