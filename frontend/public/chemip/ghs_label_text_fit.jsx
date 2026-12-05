// 표지 글자 맞춤 훅 — 미리 보기 틀 안의 표지(GhsLabelSheet)가 칸을 넘으면 문구 글자 배율(--gl-tscale)을
// GHS_LABEL_TEXT_STEPS(ghs_label_build.jsx) 순서로 줄여 다시 잰다. 표지는 크기가 고정이고 넘치는 부분은 숨겨지므로,
// 재지 않으면 문구가 말없이 잘린 채 인쇄된다. → { tscale, overflow } (overflow: 마지막 배율에서도 넘침).
// 인쇄(ghs_label_print.jsx)는 여기서 정한 tscale 을 그대로 받는다.

function ghsSheetOverflows(sheet) {
  return [sheet, ...sheet.querySelectorAll(".gl-body, .gl-left, .gl-right")]
    .some(el => el.scrollHeight - el.clientHeight > 1);
}

// 표지 요소에 배율을 하나씩 넣어 보고 처음 들어맞는 값을 고른다(요소에는 고른 값을 남긴다).
function ghsPickTextScale(sheet) {
  const steps = GHS_LABEL_TEXT_STEPS;
  let pick = { tscale: steps[steps.length - 1], overflow: true };
  for (const s of steps) {
    sheet.style.setProperty("--gl-tscale", String(s));
    if (!ghsSheetOverflows(sheet)) { pick = { tscale: s, overflow: false }; break; }
  }
  sheet.style.setProperty("--gl-tscale", String(pick.tscale));
  return pick;
}

function useGhsTextFit(frameRef, label) {
  const [fit, setFit] = React.useState({ tscale: 1, overflow: false });
  React.useLayoutEffect(() => {
    let alive = true;
    const measure = () => {
      const sheet = frameRef.current && frameRef.current.firstElementChild;
      if (!alive || !sheet) return;
      const next = ghsPickTextScale(sheet);
      setFit(prev => (prev.tscale === next.tscale && prev.overflow === next.overflow ? prev : next));
    };
    measure();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure); // 글꼴이 늦게 오면 다시 잰다
    return () => { alive = false; };
  }, [label]);
  return fit;
}

Object.assign(window, { ghsSheetOverflows, ghsPickTextScale, useGhsTextFit });
