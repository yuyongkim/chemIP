// 계산 결과 · 판정 줄을 상태 배지로 그릴지와 그 색(디자인 표준 4.5 ②·5.7) — 순수 함수, React 없음.
//   calcVerdictTone(o, outputs, values) → null(보통 결과 줄) | ""(무채색 배지) | "safe" | "warn" | "hazard" | "info"
//   판정 줄 = 글자 출력(type "text") 가운데 key 가 verdict 로 시작하거나 정의에 status: true 가 있는 것.
//   색은 출력 정의가 tone(outputs, values) → "safe" | "warn" | "hazard" | "info" | null 을 줄 때만 칠한다. tone 은 수치 출력
//   (outputs)과 기준 단위 입력(values, calcEvaluate 결과의 values)으로 계산기 자체의 판정 기준을 다시 적용한다 — 판정 글자를
//   읽어 짐작하지 않는다(안전 판정을 잘못된 초록으로 보이지 않게). tone 이 없거나 null 이면(판정 불가) 무채색 배지.
//   규칙: safe = 기준 충족일 때만("해당 없음"은 safe 아님), hazard = 초과·불합격, warn = 계산기가 이미 정한 경계 구간만.

const CALC_VERDICT_TONES = ["safe", "warn", "hazard", "info"];

function calcIsVerdict(o) {
  return Boolean(o && o.type === "text" && (o.status === true || /^verdict/.test(String(o.key || ""))));
}

function calcVerdictTone(o, outputs, values) {
  if (!calcIsVerdict(o)) return null;
  if (typeof o.tone !== "function") return "";
  try {
    const t = o.tone(outputs || {}, values || {});
    return CALC_VERDICT_TONES.includes(t) ? t : "";
  } catch (e) {
    return "";
  }
}

Object.assign(window, { CALC_VERDICT_TONES, calcIsVerdict, calcVerdictTone });
