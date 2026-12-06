// 물질 머리 · 식별번호 줄(CAS·분자량·EC·UN) — 칸 목록은 chemHdrIds(chem_header_core.jsx). CAS 는 고정폭 칩 + 복사 단추.
// 2026-12-06 디자인 표준 4.7 #0: 테두리 칸 대신 "CAS 71-43-2 · 분자량 78.11 · EC … · UN …" 한 줄.
// 문구: PRODUCT_LABELS.chem.hdr. 스타일: product_sheet.css .pd-ids*

function ChemHeaderIds({ ids }) {
  const H = PRODUCT_LABELS.chem.hdr;
  const [copied, setCopied] = useState("");
  if (!ids.length) return null;
  const copy = (k, v) => {
    try {
      navigator.clipboard.writeText(v).then(() => { setCopied(k); setTimeout(() => setCopied(""), 1500); }, () => {});
    } catch (e) {}
  };
  return (
    <dl className="pd-ids">
      {ids.map(it => (
        <div key={it.k} className={`pd-id pd-id-${it.k}`}>
          <dt>{it.label}</dt>
          <dd>
            <span className="pd-id-v">{it.value}</span>
            {it.copy && (
              <button type="button" className="pd-id-copy" onClick={() => copy(it.k, it.value)} aria-label={`${it.label} ${H.copy}`}>
                {copied === it.k ? H.copied : H.copy}
              </button>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

Object.assign(window, { ChemHeaderIds });
