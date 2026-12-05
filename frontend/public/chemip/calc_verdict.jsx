// 계산 결과 · 판정 줄을 상태 배지로 그릴지와 그 색(디자인 표준 4.5 ②·5.7) — 순수 함수, React 없음.
//   calcVerdictTone(o, outputs) → null(보통 결과 줄) | ""(무채색 배지) | "safe" | "warn" | "hazard" | "info"
//   판정 줄 = 글자 출력(type "text") 가운데 key 가 verdict 로 시작하거나 정의에 status: true 가 있는 것.
//   색은 정의가 tone(outputs) → "safe" | "warn" | "hazard" | "info" 를 줄 때만 칠한다(글자 내용으로 짐작하지 않는다 —
//   안전 판정을 잘못된 초록으로 보이지 않게). 주지 않으면 무채색 배지.

const CALC_VERDICT_TONES = ["safe", "warn", "hazard", "info"];

function calcIsVerdict(o) {
  return Boolean(o && o.type === "text" && (o.status === true || /^verdict/.test(String(o.key || ""))));
}

function calcVerdictTone(o, outputs) {
  if (!calcIsVerdict(o)) return null;
  if (typeof o.tone !== "function") return "";
  try {
    const t = o.tone(outputs || {});
    return CALC_VERDICT_TONES.includes(t) ? t : "";
  } catch (e) {
    return "";
  }
}

Object.assign(window, { CALC_VERDICT_TONES, calcIsVerdict, calcVerdictTone });
