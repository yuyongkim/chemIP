// 설비 건전성 묶음(integrity) 순수 함수 — 압력용기·배관 벽 두께와 MAWP, 부식 속도·잔여 수명, 국부 감육(LTA) 평가.
// React 없음. 정의 파일(calc_vessel_thickness·calc_pipe_wall·calc_remaining_life·calc_ffs_lta)이 부른다. 시험 scripts/tests/test_calc_integrity_cases.cjs
// 단위: 압력·응력은 같은 단위(MPa 끼리 또는 Pa 끼리), 길이는 같은 단위(mm 끼리 또는 m 끼리)면 된다(식이 비율이라 단위가 그대로 따라간다).
// 허용 응력·용접 효율·Y 계수 같은 코드 표 값은 싣지 않는다 — 사용자가 현행 판에서 읽어 넣는다.

// ── ASME BPVC Section VIII Div. 1 UG-27 원통 동체(내압) ──
// (c)(1) 원주 응력(길이 방향 이음): t = PR / (SE − 0.6P)
function calcMiShellCirc(P, R, S, E) {
  const d = S * E - 0.6 * P;
  return d > 0 ? P * R / d : Infinity;
}
// (c)(2) 길이 방향 응력(원주 이음): t = PR / (2SE + 0.4P)
function calcMiShellLong(P, R, S, E) {
  return P * R / (2 * S * E + 0.4 * P);
}
// 위 두 식을 P 에 대해 푼 MAWP(두께 t, 반지름 R 은 부식 후 값)
function calcMiShellMawpCirc(t, R, S, E) {
  return S * E * t / (R + 0.6 * t);
}
function calcMiShellMawpLong(t, R, S, E) {
  const d = R - 0.4 * t;
  return d > 0 ? 2 * S * E * t / d : Infinity;
}

// ── UG-32 성형 경판(내압, 오목면 압력) ── kind: "ellipsoidal"(2:1 타원, D 안지름) · "hemispherical"(R 안반지름) · "torispherical"(L 크라운 반지름, 너클 6 %)
function calcMiHeadThickness(kind, P, S, E, size) {
  if (kind === "ellipsoidal") return P * size / (2 * S * E - 0.2 * P);
  if (kind === "hemispherical") return P * size / (2 * S * E - 0.2 * P);
  if (kind === "torispherical") return 0.885 * P * size / (S * E - 0.1 * P);
  return NaN;
}
function calcMiHeadMawp(kind, t, S, E, size) {
  if (kind === "ellipsoidal") return 2 * S * E * t / (size + 0.2 * t);
  if (kind === "hemispherical") return 2 * S * E * t / (size + 0.2 * t);
  if (kind === "torispherical") return S * E * t / (0.885 * size + 0.1 * t);
  return NaN;
}

// UG-99(b) 수압 시험 압력: 1.3 × MAWP × (시험 온도 허용 응력 / 설계 온도 허용 응력)
const CALC_MI_UG99_FACTOR = 1.3;
function calcMiVesselHydrotest(mawp, sTest, sDesign) {
  return CALC_MI_UG99_FACTOR * mawp * (sTest / sDesign);
}

// ── ASME B31.3 304.1.2 직관 내압 두께, 식 (3a) ──
// t = PD / [2(SEW + PY)],  D: 바깥지름. 여유 c(부식·침식·나사·홈)는 따로 더한다(t_m = t + c, 304.1.1).
function calcMiPipeT(P, D, S, E, W, Y) {
  return P * D / (2 * (S * E * W + P * Y));
}
// 같은 식을 P 에 대해 푼 값(두께 t 는 여유·제작 공차를 뺀 값): P = 2SEW·t / (D − 2Y·t)
function calcMiPipeMawp(t, D, S, E, W, Y) {
  const d = D - 2 * Y * t;
  return t > 0 && d > 0 ? 2 * S * E * W * t / d : 0;
}
// 345.4.2 수압 시험: P_T = 1.5 P R_r, R_r = S_T/S (1 이상, 6.5 이하)
const CALC_MI_B313_TEST_FACTOR = 1.5;
const CALC_MI_B313_RR_MAX = 6.5;
function calcMiPipeHydrotest(P, sTest, sDesign) {
  const rr = Math.min(Math.max(sTest / sDesign, 1), CALC_MI_B313_RR_MAX);
  return { PT: CALC_MI_B313_TEST_FACTOR * P * rr, rr };
}
// Barlow 원주 응력(선별용): σ = PD / 2t
function calcMiBarlow(P, D, t) {
  return P * D / (2 * t);
}

// ── API 510 7.1.1.1 / API 570 7.1.1 부식 속도와 잔여 수명 ──
// 장기 LT = (t_initial − t_actual)/Δt_LT, 단기 ST = (t_previous − t_actual)/Δt_ST. 둘 중 큰 값을 쓴다.
function calcMiCorrosionRates({ tInit, tPrev, tAct, yLT, yST }) {
  const lt = yLT > 0 && tInit != null ? (tInit - tAct) / yLT : null;
  const st = yST > 0 && tPrev != null ? (tPrev - tAct) / yST : null;
  const rates = [lt, st].filter(x => x != null);
  return { lt, st, cr: rates.length ? Math.max(...rates) : null };
}
// API 510 7.2.1: RL = (t_actual − t_required)/CR, t_required 는 부식 여유를 뺀 값
function calcMiRemainingLife(tAct, tReq, cr) {
  return cr > 0 ? (tAct - tReq) / cr : Infinity;
}
// API 510 6.5.1.1: 잔여 수명의 절반과 상한(용기 10년) 가운데 작은 값. RL ≤ 0 이면 0.
function calcMiInspectionInterval(rl, capYears) {
  if (!(rl > 0)) return 0;
  return Math.min(capYears, 0.5 * rl);
}
// API 510 7.3.3: 다음 검사까지의 MAWP 계산에 쓰는 두께 = t_actual − 2 × CR × 주기
function calcMiMawpThickness(tAct, cr, years) {
  return tAct - 2 * Math.max(cr, 0) * years;
}

// ── 국부 감육(LTA) 선별 — API 579-1/ASME FFS-1 Part 5 Level 1 꼴, 원통 길이 방향 ──
// λ = 1.285 s / √(D t_c),  R_t = (t_mm − FCA)/t_c,  RSF = R_t / [1 − (1 − R_t)/M_t]
function calcMiFlawLambda(s, D, tc) {
  return 1.285 * s / Math.sqrt(D * tc);
}
// Folias 팽창 계수 근사 M_t = √(1 + 0.48 λ²) — 현행판 표의 다항식 대신 쓰는 닫힌 꼴(사용자가 표 값을 직접 넣을 수 있다)
function calcMiFoliasMt(lambda) {
  return Math.sqrt(1 + 0.48 * lambda * lambda);
}
function calcMiRsf(rt, mt) {
  return Math.min(rt / (1 - (1 - rt) / mt), 1);
}
// RSF < RSF_a 이면 감압 MAWP_r = MAWP · RSF / RSF_a
function calcMiReducedMawp(mawp, rsf, rsfA) {
  return rsf < rsfA ? mawp * rsf / rsfA : mawp;
}

Object.assign(window, {
  calcMiShellCirc, calcMiShellLong, calcMiShellMawpCirc, calcMiShellMawpLong, calcMiHeadThickness, calcMiHeadMawp,
  CALC_MI_UG99_FACTOR, calcMiVesselHydrotest, calcMiPipeT, calcMiPipeMawp, CALC_MI_B313_TEST_FACTOR, CALC_MI_B313_RR_MAX,
  calcMiPipeHydrotest, calcMiBarlow, calcMiCorrosionRates, calcMiRemainingLife, calcMiInspectionInterval, calcMiMawpThickness,
  calcMiFlawLambda, calcMiFoliasMt, calcMiRsf, calcMiReducedMawp,
});
