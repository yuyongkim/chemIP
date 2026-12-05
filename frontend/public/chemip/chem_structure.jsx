// 물질 머리 오른쪽 구조식 그림 — PubChem CID 가 있을 때만(chemHdrStructureSrc). 그림을 못 받으면 칸째 숨긴다.
// 스타일: product_detail.css .pd-struct

function ChemStructure({ src, name }) {
  const H = PRODUCT_LABELS.chem.hdr;
  const [failed, setFailed] = useState(false);
  React.useEffect(() => { setFailed(false); }, [src]);
  if (!src || failed) return null;
  return (
    <figure className="pd-struct">
      <img src={src} alt={H.structureAlt(name)} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      <figcaption>{H.structureSrc}</figcaption>
    </figure>
  );
}

Object.assign(window, { ChemStructure });
