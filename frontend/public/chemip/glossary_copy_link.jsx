// 용어사전 · "주소 복사" 글자 단추(바탕·테두리 없음, 디자인 표준 4.10) — 그 용어의 딥링크(?view=glossary&term=<key>)를
// 절대 주소로 클립보드에 넣는다.

function GlossaryCopyLink({ termKey }) {
  const L = GLOSSARY_LABELS;
  const [copied, setCopied] = useState(false);
  useEffect(() => setCopied(false), [termKey]);
  const copy = () => {
    const url = new URL(glossaryHref(termKey), location.href).toString();
    try { navigator.clipboard.writeText(url).then(() => setCopied(true), () => {}); } catch (e) {}
  };
  return (
    <button type="button" className="gls-textbtn gls-copy" onClick={copy} aria-live="polite">
      {copied ? L.copied : L.copyLink}
    </button>
  );
}

Object.assign(window, { GlossaryCopyLink });
