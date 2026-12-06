// 구조식 검색 결과 칸들 — 그림(RDKit SVG, 부분 구조면 일치 부분 강조)·이름·CAS·유사도·물질 화면 링크.
// 입력: hits(struct_core·struct_engine 결과), mode, rd(RDKit, 그림용). 문구: STRUCT_LABELS.result. 스타일: struct.css .st-res*

function StructResultCard({ hit, mode, rd }) {
  const L = STRUCT_LABELS.result;
  const r = hit.row;
  const name = structRowName(r, CHEMIP_LANG);
  const other = CHEMIP_LANG === "en" ? r.ko : r.en;
  const src = React.useMemo(
    () => structSvgDataUrl(rd ? structSvg(rd, r.smiles, mode === "substructure" ? { atoms: hit.atoms, bonds: hit.bonds } : null) : ""),
    [rd, r.smiles, mode, hit.atoms]);
  const badge = mode === "similar" ? `${L.sim} ${hit.sim.toFixed(2)}`
    : mode === "exact" ? (hit.kind === "exact" ? L.exact : L.stereoDiff) : L.contains;
  return (
    <li className="st-res-card">
      <a className="st-res-link" href={structSubstanceHref(r)}>
        <span className="st-res-pic">{src && <img src={src} alt={L.structureAlt(name)} decoding="async" />}</span>
        <span className="st-res-text">
          <span className="st-res-name" title={name}>{name}</span>
          {other && other !== name && <span className="st-res-other" title={other}>{other}</span>}
          <span className="st-res-meta"><code>{r.cas}</code><span className={`st-res-badge is-${mode}`}>{badge}</span></span>
        </span>
      </a>
    </li>
  );
}

function StructResults({ hits, mode, rd }) {
  if (!hits || !hits.length) return null;
  return (
    <ul className="st-res">
      {hits.map((h) => <StructResultCard key={`${h.row.cas}-${h.row.i}`} hit={h} mode={mode} rd={rd} />)}
    </ul>
  );
}

Object.assign(window, { StructResults });
