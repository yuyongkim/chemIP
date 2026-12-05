// 계산기: 배관 내압 두께·허용 압력·수압 시험 — ASME B31.3 304.1.2 식 (3a), 304.1.1 여유, 345.4.2 식 (24).
// 순수 식은 calc_wall_math.jsx(calcMiPipe*), 공용 주의는 calc_integrity_common.jsx.

const CALC_PW_THIN_PSE_MAX = 0.385;   // 304.1.2(b): t ≥ D/6 또는 P/(SE) > 0.385 이면 식 (3a) 밖(따로 검토)

// 식 (3a) 적용 범위 밖인가 — v: 기준 단위 입력(P·D·S·E), t: 내압 설계 두께. 경고와 배지 색이 함께 쓴다.
function calcPipeWallThick(v, t) {
  return t >= v.D / 6 || v.P / (v.S * v.E) > CALC_PW_THIN_PSE_MAX;
}

// 판정 배지 색(calc_verdict.jsx) — compute 의 판정과 같은 기준: 허용 압력 < 설계 압력 위험, 그 밖 충족.
// 식 (3a) 범위 밖이면(304.1.2(b) 별도 검토) 충족으로 칠하지 않는다. 공칭 두께가 없으면 판정 없음.
function calcPipeWallTone(o, v) {
  if (o.Pmax == null || v.P == null) return null;
  if (o.Pmax < v.P) return "hazard";
  return o.t != null && calcPipeWallThick(v, o.t) ? null : "safe";
}

const CALC_DEF_PIPE_WALL = {
  key: "pipe_wall",
  group: "integrity",
  title: tr("배관 두께·허용 압력 (ASME B31.3)", "Pipe wall thickness & pressure rating (ASME B31.3)"),
  summary: tr("직관의 내압 설계 두께 t = PD/2(SEW + PY), 여유·제작 공차를 더한 최소 공칭 두께, 주어진 두께의 허용 압력, 수압 시험 압력을 구합니다.",
    "Calculates the pressure design thickness of straight pipe t = PD/2(SEW + PY), the minimum nominal wall with allowances and mill tolerance, the allowable pressure of a given wall, and the hydrostatic test pressure."),
  inputs: [
    { key: "P", label: tr("설계 압력 P (게이지)", "Design pressure P (gauge)"), term: "design_pressure", dim: "pressure", unit: "Pa", show: "MPa", default: 2, positive: true },
    { key: "D", label: tr("바깥지름 D", "Outside diameter D"), dim: "length", unit: "m", show: "mm", default: 168.3, positive: true,
      hint: tr("NPS 6 = 168.3 mm (ASME B36.10M)", "NPS 6 = 168.3 mm (ASME B36.10M)") },
    { key: "S", label: tr("설계 온도 허용 응력 S", "Allowable stress S at design temperature"), term: "allowable_stress", dim: "pressure", unit: "Pa", show: "MPa", default: 138, positive: true,
      hint: tr("B31.3 부록 A 표 A-1M 에서 재료·온도에 맞는 값", "From B31.3 Appendix A, Table A-1M, for your material and temperature") },
    { key: "E", label: tr("길이 방향 이음 품질 계수 E", "Longitudinal weld joint quality factor E"), term: "joint_efficiency", unit: "—", default: 1, positive: true, max: 1,
      hint: tr("이음매 없는 관 1 (표 302.3.4)", "1 for seamless pipe (Table 302.3.4)") },
    { key: "W", label: tr("용접 이음 강도 감소 계수 W", "Weld joint strength reduction factor W"), term: "weld_strength_factor", unit: "—", default: 1, positive: true, max: 1,
      hint: tr("이음매 없는 관·표 302.3.5 온도 범위 아래는 1", "1 for seamless pipe and below the Table 302.3.5 temperature range") },
    { key: "Y", label: tr("계수 Y", "Coefficient Y"), term: "y_coefficient", unit: "—", default: 0.4, min: 0, max: 0.7,
      hint: tr("표 304.1.1 — 재료·온도로 고름(t < D/6)", "Table 304.1.1 — by material and temperature (t < D/6)") },
    { key: "c", label: tr("여유 c (부식·침식·나사·홈)", "Allowance c (corrosion, erosion, thread, groove)"), term: "corrosion_allowance", dim: "length", unit: "m", show: "mm", default: 1.5, min: 0 },
    { key: "mt", label: tr("제작 두께 공차 (−)", "Mill undertolerance (−)"), term: "mill_tolerance", unit: "%", default: 12.5, min: 0, max: 50,
      hint: tr("이음매 없는 관 규격(예: ASTM A106)은 흔히 12.5 % — 구매 규격 확인", "Often 12.5 % for seamless pipe specs (e.g. ASTM A106) — check the purchase spec") },
    { key: "T", label: tr("공칭 두께 (선택)", "Nominal wall thickness (optional)"), dim: "length", unit: "m", show: "mm", default: 7.11, optional: true, positive: true,
      hint: tr("NPS 6 Sch 40 = 7.11 mm", "NPS 6 Sch 40 = 7.11 mm") },
    { key: "ST", label: tr("시험 온도 허용 응력 S_T", "Allowable stress S_T at test temperature"), term: "allowable_stress", dim: "pressure", unit: "Pa", show: "MPa", default: 138, positive: true },
    { key: "Sy", label: tr("시험 온도 항복 강도 (선택)", "Yield strength at test temperature (optional)"), dim: "pressure", unit: "Pa", show: "MPa", default: 241, optional: true, positive: true,
      hint: tr("수압 시험 원주 응력이 항복을 넘는지 봅니다(345.4.2(c))", "Checks whether hoop stress at test pressure exceeds yield (345.4.2(c))") },
  ],
  outputs: [
    { key: "t", label: tr("내압 설계 두께 t", "Pressure design thickness t"), term: "required_thickness", dim: "length", unit: "m", show: "mm" },
    { key: "tm", label: tr("최소 필요 두께 t_m = t + c", "Minimum required thickness t_m = t + c"), term: "required_thickness", dim: "length", unit: "m", show: "mm" },
    { key: "tNom", label: tr("필요 공칭 두께 t_m / (1 − 공차)", "Required nominal wall t_m / (1 − tolerance)"), term: "mill_tolerance", dim: "length", unit: "m", show: "mm" },
    { key: "tEff", label: tr("공칭 두께의 유효 두께 T(1 − 공차) − c", "Effective wall of nominal T(1 − tolerance) − c"), dim: "length", unit: "m", show: "mm" },
    { key: "Pmax", label: tr("공칭 두께의 허용 압력", "Allowable pressure of the nominal wall"), term: "mawp", dim: "pressure", unit: "Pa", show: "MPa" },
    { key: "util", label: tr("이용률 P / 허용 압력", "Utilization P / allowable pressure"), unit: "—", digits: 3 },
    { key: "PT", label: tr("수압 시험 압력 P_T", "Hydrostatic test pressure P_T"), term: "hydrotest", dim: "pressure", unit: "Pa", show: "MPa" },
    { key: "rr", label: tr("응력비 R_r = S_T / S (1 ~ 6.5)", "Stress ratio R_r = S_T / S (1 to 6.5)"), unit: "—", digits: 3 },
    { key: "hoopTest", label: tr("시험 압력의 원주 응력 (Barlow)", "Hoop stress at test pressure (Barlow)"), dim: "pressure", unit: "Pa", show: "MPa" },
    { key: "verdict", label: tr("판정", "Assessment"), type: "text", tone: calcPipeWallTone },
  ],
  compute(v) {
    const t = calcMiPipeT(v.P, v.D, v.S, v.E, v.W, v.Y);
    const tm = t + v.c;
    const keep = 1 - v.mt / 100;
    if (keep <= 0) return { error: tr("제작 공차가 100 % 이상입니다.", "Mill tolerance is 100 % or more.") };
    const warnings = [];
    if (calcPipeWallThick(v, t)) warnings.push(tr("t ≥ D/6 또는 P/(SE) > 0.385 입니다. 304.1.2(b) 에 따라 파손 이론·피로·열응력을 따로 검토해야 합니다.",
      "t ≥ D/6 or P/(SE) > 0.385. Per 304.1.2(b), failure theory, fatigue and thermal stress need special consideration."));
    const out = { t, tm, tNom: tm / keep, warnings };
    const test = calcMiPipeHydrotest(v.P, v.ST, v.S);
    out.PT = test.PT;
    out.rr = test.rr;
    if (v.ST / v.S > CALC_MI_B313_RR_MAX) warnings.push(tr("S_T/S 가 6.5 를 넘어 6.5 로 잘랐습니다(345.4.2(b)).", "S_T/S exceeds 6.5 and was capped at 6.5 (345.4.2(b))."));

    if (v.T != null) {
      const tMinWall = v.T * keep;                 // 제작 공차를 뺀 최소 두께(시험·새 관)
      const tEff = tMinWall - v.c;                 // 여유까지 뺀 유효 두께(설계 판단)
      out.tEff = tEff;
      if (tEff <= 0) warnings.push(tr("공칭 두께에서 공차와 여유를 빼면 남는 두께가 없습니다.", "No wall remains after mill tolerance and allowance are deducted from the nominal thickness."));
      else {
        out.Pmax = calcMiPipeMawp(tEff, v.D, v.S, v.E, v.W, v.Y);
        out.util = v.P / out.Pmax;
        out.verdict = out.Pmax >= v.P ? tr("공칭 두께 적합 (허용 압력 ≥ 설계 압력)", "Nominal wall adequate (allowable pressure ≥ design pressure)")
          : tr("공칭 두께 부족 (허용 압력 < 설계 압력)", "Nominal wall insufficient (allowable pressure < design pressure)");
      }
      out.hoopTest = calcMiBarlow(out.PT, v.D, tMinWall);
      if (v.Sy != null && out.hoopTest > v.Sy) warnings.push(tr("시험 압력의 원주 응력이 항복 강도를 넘습니다. 345.4.2(c) 에 따라 시험 압력을 낮춰야 합니다.",
        "Hoop stress at the test pressure exceeds yield. Per 345.4.2(c), the test pressure must be reduced."));
    }
    return out;
  },
  formula: [
    tr("식 (3a): t = P D / [2 (S E W + P Y)]", "Eq. (3a): t = P D / [2 (S E W + P Y)]"),
    tr("304.1.1: t_m = t + c,  필요 공칭 두께 = t_m / (1 − 제작 공차)", "304.1.1: t_m = t + c,  required nominal wall = t_m / (1 − mill tolerance)"),
    tr("허용 압력: P = 2 S E W t' / (D − 2 Y t'),  t' = T(1 − 공차) − c", "Allowable pressure: P = 2 S E W t' / (D − 2 Y t'),  t' = T(1 − tolerance) − c"),
    tr("식 (24): P_T = 1.5 P R_r,  R_r = S_T / S (1 이상 6.5 이하)", "Eq. (24): P_T = 1.5 P R_r,  R_r = S_T / S (between 1 and 6.5)"),
    tr("시험 원주 응력(선별): σ = P_T D / (2 T(1 − 공차))", "Test hoop stress (screening): σ = P_T D / (2 T(1 − tolerance))"),
  ],
  notes: [
    CALC_MI_NOTES.screening,
    CALC_MI_NOTES.userValues,
    tr("Y 표값은 t < D/6 에서만 씁니다. 두꺼운 관은 Y = (d + 2c)/(D + d + 2c) 와 304.1.2(b) 검토가 필요합니다. 곡관·분기·외압은 다루지 않습니다.",
      "Table Y values apply only for t < D/6. Thick pipe needs Y = (d + 2c)/(D + d + 2c) and the 304.1.2(b) review. Bends, branches and external pressure are not covered."),
    tr("수압 시험 압력은 1.5P 아래로 내려가지 않습니다(345.4.2(a)). 시험 중 항복을 넘으면 항복을 넘지 않는 최대 압력으로 낮춥니다.",
      "The hydrostatic test pressure is never below 1.5P (345.4.2(a)). If the test would exceed yield, reduce it to the highest pressure that does not."),
    CALC_MI_NOTES.edition,
  ],
  reference: [
    tr("ASME B31.3-2020, Process Piping — 304.1.1 여유, 304.1.2 식 (3a), 표 302.3.4 이음 품질 계수, 표 302.3.5 W, 표 304.1.1 Y, 345.4.2 식 (24)",
      "ASME B31.3-2020, Process Piping — 304.1.1 allowances, 304.1.2 Eq. (3a), Table 302.3.4 joint quality factor, Table 302.3.5 W, Table 304.1.1 Y, 345.4.2 Eq. (24)"),
    tr("ASME B36.10M, Welded and Seamless Wrought Steel Pipe — 바깥지름·두께", "ASME B36.10M, Welded and Seamless Wrought Steel Pipe — outside diameters and wall thicknesses"),
  ],
  keywords: ["B31.3", "PD/2(SEW+PY)", "304.1.2", "Sch 40", "NPS", "P_T"],
};

Object.assign(window, { CALC_DEF_PIPE_WALL, calcPipeWallThick, calcPipeWallTone });
