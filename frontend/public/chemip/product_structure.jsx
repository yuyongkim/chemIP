// 물질 상세 · 구조·식별자 절(2026-12-06 디자인 표준 4.7 #9) — 큰 구조식 + SMILES · InChIKey(고정폭) + "비슷한 구조 찾기 →" + 출처 줄.
// MSDS 탭 아래 패널(product_tab_panels.jsx). 자료: 물성 파일 f/<CAS>.json(useFacts — 머리와 같은 파일, 한 번만 받는다)의
// structure(svg·smiles)·ids.inchikey. 그림도 SMILES 도 없으면 절째 그리지 않는다.
// 문구: PRODUCT_LABELS.chem.hdr · STRUCT_LABELS.hdr. 스타일: product_sheet.css .pd-structsec*

function StructurePanel({ selected }) {
  const H = PRODUCT_LABELS.chem.hdr;
  const S = STRUCT_LABELS.hdr;
  const facts = useFacts(selected?.cas_no || "");
  const struct = chemHdrStructure(facts.data);
  const inchikey = (((facts.data && facts.data.ids) || {}).inchikey || [])[0] || "";
  if (!struct.img && !struct.smiles) return null;
  const name = chemDisplayNames(selected).primary;
  return (
    <PdSection id="pd-structure" title={H.structTitle} source={struct.own ? S.source : H.structureSrc}>
      <div className="pd-structsec">
        <ChemStructure struct={struct} name={name} />
        <div className="pd-structsec-ids">
          <dl>
            {struct.smiles && <><dt>SMILES</dt><dd className="mono">{struct.smiles}</dd></>}
            {inchikey && <><dt>InChIKey</dt><dd className="mono">{inchikey}</dd></>}
          </dl>
          {struct.smiles && <a className="pd-textlink" href={structViewHref(struct.smiles, "similar")}>{S.findSimilar} →</a>}
        </div>
      </div>
    </PdSection>
  );
}

Object.assign(window, { StructurePanel });
