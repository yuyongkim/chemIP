// 경고표지 미리 보기 — 실제 크기 표지(GhsLabelSheet)를 틀 너비에 맞게 줄여 보인다. 인쇄는 줄이지 않은 같은 표지.
// 문구가 칸을 넘으면 글자를 줄여 맞추고(useGhsTextFit), 고른 배율·넘침 여부를 onFit 으로 화면(ghs_label_view.jsx)에 알린다.

function GhsLabelPreview({ label, onFit }) {
  const ref = React.useRef(null);
  const fit = useGhsFitScale(ref, [label.size.k]);
  const text = useGhsTextFit(ref, label);
  React.useEffect(() => { if (onFit) onFit(text); }, [text]);
  const vars = { "--gl-scale": fit.scale, "--gl-fit-h": fit.height ? `${fit.height}px` : "auto" };
  return (
    <div className="gl-preview">
      <div className="calc-label">{GHS_LABELS.view.preview}</div>
      <div className="gl-preview-frame" ref={ref} style={vars}>
        <GhsLabelSheet label={label} tscale={text.tscale} />
      </div>
    </div>
  );
}

Object.assign(window, { GhsLabelPreview });
