// 계산기: 국부 감육(LTA) 잔여 강도 선별 — API 579-1/ASME FFS-1 Part 5 Level 1 꼴(원통 동체, 길이 방향 길이).
// 순수 식은 calc_wall_math.jsx(calcMiFlawLambda·calcMiFoliasMt·calcMiRsf·calcMiReducedMawp).
// 현행판 M_t 표(다항식 계수)는 싣지 않는다: 닫힌 꼴 Folias 근사를 쓰거나, 사용자가 표에서 읽은 M_t 를 넣는다.

// 선별 경고 기준(Part 5 Level 1 적용 조건으로 흔히 쓰는 값 — 판 확인)
const CALC_FFS_SCREEN = { rtMin: 0.2, wallMinMm: 2.5, lambdaMax: 20, lmsdFactor: 1.8 };

// Level 1 적용 조건 가운데 어긋난 것 → ["rt" | "wall" | "lambda" | "lmsd"]. v: 기준 단위 입력, rt·lambda·tc: 출력 값.
// 경고와 배지 색이 함께 쓴다.
function calcFfsLevel1Fails(v, rt, lambda, tc) {
  const S = CALC_FFS_SCREEN;
  const Dc = v.D + 2 * v.FCA;
  const fails = [];
  if (rt < S.rtMin) fails.push("rt");
  if ((v.tmm - v.FCA) * 1000 < S.wallMinMm) fails.push("wall");
  if (lambda > S.lambdaMax) fails.push("lambda");
  if (v.lmsd != null && v.lmsd < S.lmsdFactor * Math.sqrt(Dc * tc)) fails.push("lmsd");
  return fails;
}

// 판정 배지 색(calc_verdict.jsx) — compute 의 판정과 같은 기준: 남은 두께 없음·RSF < RSF_a 위험, RSF ≥ RSF_a 충족.
// 다만 Level 1 적용 조건을 하나라도 어기면 통과도 확정이 아니므로(Level 2·3 필요) 충족으로 칠하지 않는다.
function calcFfsTone(o, v) {
  if (o.rsf == null) return o.rt != null && o.rt <= 0 ? "hazard" : null;
  if (v.rsfa == null) return null;
  if (o.rsf < v.rsfa) return "hazard";
  return calcFfsLevel1Fails(v, o.rt, o.lambda, o.tc).length ? null : "safe";
}

const CALC_DEF_FFS_LTA = {
  key: "ffs_lta",
  group: "integrity",
  title: tr("국부 감육 잔여 강도 RSF (API 579 Level 1)", "Local metal loss RSF screening (API 579 Level 1)"),
  summary: tr("원통 동체의 국부 감육(LTA) 깊이와 길이로 잔여 두께비 R_t, 결함 길이 변수 λ, Folias 계수 M_t, 잔여 강도 계수 RSF 를 구하고, RSF 가 허용값보다 작으면 감압 MAWP 를 냅니다.",
    "From the depth and length of a local thin area (LTA) in a cylindrical shell, calculates the remaining thickness ratio R_t, flaw length parameter λ, Folias factor M_t and remaining strength factor RSF, and gives the reduced MAWP when RSF is below the allowable value."),
  inputs: [
    { key: "D", label: tr("동체 안지름 D", "Shell inside diameter D"), dim: "length", unit: "m", show: "mm", default: 1000, positive: true },
    { key: "trd", label: tr("감육부 밖 두께 t_rd", "Thickness away from the damage t_rd"), dim: "length", unit: "m", show: "mm", default: 12, positive: true,
      hint: tr("감육 둘레의 균일한 측정 두께", "Uniform measured thickness around the damaged area") },
    { key: "FCA", label: tr("향후 부식 여유 FCA", "Future corrosion allowance FCA"), term: "fca", dim: "length", unit: "m", show: "mm", default: 1, min: 0 },
    { key: "tmm", label: tr("감육부 최소 측정 두께 t_mm", "Minimum measured thickness in the LTA t_mm"), term: "lta", dim: "length", unit: "m", show: "mm", default: 7, positive: true },
    { key: "s", label: tr("감육 길이 방향 길이 s", "Longitudinal length of the LTA s"), term: "lta", dim: "length", unit: "m", show: "mm", default: 200, positive: true },
    { key: "mawp", label: tr("손상 전 MAWP", "MAWP of the undamaged component"), term: "mawp", dim: "pressure", unit: "Pa", show: "MPa", default: 1.5, positive: true },
    { key: "rsfa", label: tr("허용 잔여 강도 계수 RSF_a", "Allowable remaining strength factor RSF_a"), term: "rsf", unit: "—", default: 0.9, positive: true, max: 1,
      hint: tr("일반 권장값 0.90", "Recommended default 0.90") },
    { key: "mtMode", type: "choice", label: tr("Folias 계수 M_t", "Folias factor M_t"), term: "folias_factor", default: "folias",
      options: [{ v: "folias", label: tr("근사식 √(1 + 0.48λ²)", "Approximation √(1 + 0.48λ²)") }, { v: "user", label: tr("표 값 직접 넣기", "Enter table value") }] },
    { key: "mt", label: tr("M_t (현행판 표에서)", "M_t (from the current edition table)"), term: "folias_factor", unit: "—", default: 2, min: 1, when: c => c.mtMode === "user" },
    { key: "lmsd", label: tr("주요 구조 불연속부까지 거리 L_msd (선택)", "Distance to major structural discontinuity L_msd (optional)"), dim: "length", unit: "m", show: "mm", default: 500, optional: true, positive: true },
  ],
  outputs: [
    { key: "tc", label: tr("부식 후 두께 t_c = t_rd − FCA", "Corroded thickness t_c = t_rd − FCA"), dim: "length", unit: "m", show: "mm" },
    { key: "rt", label: tr("잔여 두께비 R_t", "Remaining thickness ratio R_t"), unit: "—", digits: 4 },
    { key: "lambda", label: tr("결함 길이 변수 λ", "Flaw length parameter λ"), unit: "—", digits: 4 },
    { key: "mt", label: tr("Folias 계수 M_t", "Folias factor M_t"), term: "folias_factor", unit: "—", digits: 4 },
    { key: "rsf", label: "RSF", term: "rsf", unit: "—", digits: 4 },
    { key: "mawpR", label: tr("감압 MAWP_r", "Reduced MAWP_r"), term: "mawp", dim: "pressure", unit: "Pa", show: "MPa" },
    { key: "verdict", label: tr("판정", "Assessment"), type: "text", tone: calcFfsTone },
  ],
  compute(v) {
    const tc = v.trd - v.FCA;
    if (tc <= 0) return { error: tr("t_rd 가 FCA 이하입니다.", "t_rd is not greater than FCA.") };
    if (v.tmm > v.trd) return { error: tr("감육부 최소 두께가 감육부 밖 두께보다 큽니다.", "The LTA minimum thickness is greater than the thickness away from the damage.") };
    const Dc = v.D + 2 * v.FCA;
    const rt = (v.tmm - v.FCA) / tc;
    const lambda = calcMiFlawLambda(v.s, Dc, tc);
    const mt = v.mtMode === "user" ? v.mt : calcMiFoliasMt(lambda);
    const S = CALC_FFS_SCREEN;
    const failText = {
      rt: () => tr(`R_t < ${S.rtMin} — Level 1 적용 범위 밖입니다. Level 2·3 평가가 필요합니다.`, `R_t < ${S.rtMin} — outside Level 1; a Level 2 or 3 assessment is needed.`),
      wall: () => tr(`t_mm − FCA < ${S.wallMinMm} mm — Level 1 적용 범위 밖입니다.`, `t_mm − FCA < ${S.wallMinMm} mm — outside Level 1.`),
      lambda: () => tr(`λ > ${S.lambdaMax} — M_t 곡선 범위 밖입니다.`, `λ > ${S.lambdaMax} — beyond the M_t curve range.`),
      lmsd: () => tr(`L_msd < ${S.lmsdFactor}√(D t_c) — 구조 불연속부에 너무 가깝습니다. Level 1 로 평가하지 않습니다.`,
        `L_msd < ${S.lmsdFactor}√(D t_c) — too close to a structural discontinuity for Level 1.`),
    };
    const warnings = calcFfsLevel1Fails(v, rt, lambda, tc).map(k => failText[k]());
    if (rt <= 0) return { tc, rt, lambda, mt, warnings, verdict: tr("남은 두께 없음 — 수리·교체", "No remaining wall — repair or replace") };
    const rsf = calcMiRsf(rt, mt);
    const mawpR = calcMiReducedMawp(v.mawp, rsf, v.rsfa);
    const verdict = rsf >= v.rsfa ? tr("RSF ≥ RSF_a — 현재 MAWP 로 선별 통과", "RSF ≥ RSF_a — passes screening at the current MAWP")
      : tr("RSF < RSF_a — 감압 운전(MAWP_r) 또는 Level 2 평가·수리", "RSF < RSF_a — derate to MAWP_r, or do a Level 2 assessment or repair");
    return { tc, rt, lambda, mt, rsf, mawpR, verdict, warnings };
  },
  formula: [
    tr("t_c = t_rd − FCA,  R_t = (t_mm − FCA) / t_c", "t_c = t_rd − FCA,  R_t = (t_mm − FCA) / t_c"),
    tr("λ = 1.285 s / √(D t_c),  D = 부식 후 안지름(D + 2·FCA)", "λ = 1.285 s / √(D t_c),  D = corroded inside diameter (D + 2·FCA)"),
    tr("M_t ≈ √(1 + 0.48 λ²) (Folias 근사) 또는 표 값", "M_t ≈ √(1 + 0.48 λ²) (Folias approximation) or the table value"),
    tr("RSF = R_t / [1 − (1 − R_t) / M_t]  (1 이하)", "RSF = R_t / [1 − (1 − R_t) / M_t]  (at most 1)"),
    tr("RSF < RSF_a 이면 MAWP_r = MAWP · RSF / RSF_a", "If RSF < RSF_a, MAWP_r = MAWP · RSF / RSF_a"),
  ],
  notes: [
    CALC_MI_NOTES.screening,
    tr("감육부를 길이 s 전체가 t_mm 인 직사각형으로 봅니다(보수적). 원주 방향 길이 검토, 두께 단면(CTP) 평가, 균열·홈·곡관·경판은 다루지 않습니다.",
      "The LTA is treated as a rectangle at t_mm over the whole length s (conservative). The circumferential extent check, critical thickness profile (CTP) assessment, cracks, grooves, elbows and heads are not covered."),
    tr("M_t 근사식은 고전 Folias 식입니다. 현행판은 표(다항식)로 주며 값이 조금 다를 수 있으므로, 판정이 경계에 있으면 표 값을 넣으십시오. 적용 조건 경고(R_t ≥ 0.2, t_mm − FCA ≥ 2.5 mm, λ ≤ 20, L_msd ≥ 1.8√(D t_c))도 쓰는 판에서 확인하십시오.",
      "The M_t approximation is the classic Folias form. The current edition gives M_t as a table (polynomial) and values may differ slightly; enter the table value when the result is close to the limit. Also confirm the applicability checks (R_t ≥ 0.2, t_mm − FCA ≥ 2.5 mm, λ ≤ 20, L_msd ≥ 1.8√(D t_c)) against your edition."),
    CALC_MI_NOTES.edition,
  ],
  reference: [
    tr("API 579-1/ASME FFS-1, Fitness-For-Service — Part 5 국부 감육 평가(Level 1·2), RSF 와 MAWP_r, 허용 RSF_a 0.90",
      "API 579-1/ASME FFS-1, Fitness-For-Service — Part 5 assessment of local metal loss (Levels 1 and 2), RSF and MAWP_r, allowable RSF_a 0.90"),
    "Folias, E. S. (1965) An axial crack in a pressurized cylindrical shell. International Journal of Fracture Mechanics 1, 104–113",
    tr("ASME B31G, Manual for Determining the Remaining Strength of Corroded Pipelines — 2항 Folias 계수 M = √(1 + 0.8 L²/(D t)), λ 로 쓰면 √(1 + 0.48 λ²)",
      "ASME B31G, Manual for Determining the Remaining Strength of Corroded Pipelines — two-term Folias factor M = √(1 + 0.8 L²/(D t)), which is √(1 + 0.48 λ²) in terms of λ"),
  ],
  keywords: ["API 579", "FFS-1", "LTA", "RSF", "Mt", "Folias"],
};

Object.assign(window, { CALC_DEF_FFS_LTA, CALC_FFS_SCREEN, calcFfsLevel1Fails, calcFfsTone });
