// 계산기: 부식 속도·잔여 수명·검사 주기 — API 510(압력용기) 7.1.1.1·7.2.1·6.5.1.1·7.3.3, API 570(배관) 7.1.1.
// 순수 식은 calc_wall_math.jsx(calcMiCorrosionRates·calcMiRemainingLife·calcMiInspectionInterval·calcMiMawpThickness).

const CALC_RL_VESSEL_CAP_YEARS = 10;   // API 510 6.5.1.1 내부·운전 중 검사 주기 상한
const CALC_RL_SHORT_YEARS = 4;         // API 510 6.5.1.1 — 잔여 수명 4년 미만은 짧은 주기·FFS 검토 구간

// 판정 배지 색(calc_verdict.jsx) — compute 의 판정과 같은 구간: 필요 두께 이하(RL ≤ 0) 위험, RL < 4년 주의, 그 밖 충족.
// 부식 속도가 0 이하(측정 오차 의심, 주기 상한만 적용)는 판정 불가.
function calcRemainingLifeTone(o) {
  if (o.cr == null || !(o.cr > 0) || o.rl == null) return null;
  if (o.rl <= 0) return "hazard";
  return o.rl < CALC_RL_SHORT_YEARS ? "warn" : "safe";
}

const CALC_DEF_REMAINING_LIFE = {
  key: "remaining_life",
  group: "integrity",
  title: tr("부식 속도·잔여 수명 (API 510/570)", "Corrosion rate & remaining life (API 510/570)"),
  summary: tr("두께 측정값으로 장기·단기 부식 속도를 구하고, 필요 두께까지 남은 잔여 수명과 다음 검사 주기, 다음 검사까지의 MAWP 계산 두께를 구합니다.",
    "Calculates long-term and short-term corrosion rates from thickness readings, the remaining life to the required thickness, the next inspection interval, and the thickness to use for MAWP until the next inspection."),
  inputs: [
    { key: "equip", type: "choice", label: tr("설비", "Equipment"), default: "vessel",
      options: [{ v: "vessel", label: tr("압력용기 (API 510)", "Pressure vessel (API 510)") }, { v: "piping", label: tr("배관 (API 570)", "Piping (API 570)") }] },
    { key: "tInit", label: tr("처음 두께 t_initial", "Initial thickness t_initial"), unit: "mm", default: 12, optional: true, positive: true,
      hint: tr("같은 측정점(CML)의 처음 측정값 또는 공칭 두께", "First reading at the same CML, or the nominal thickness") },
    { key: "yLT", label: tr("처음 측정 → 이번 측정 기간", "Years from initial to latest reading"), unit: tr("년", "yr"), default: 15, optional: true, positive: true },
    { key: "tPrev", label: tr("직전 측정 두께 t_previous (선택)", "Previous thickness t_previous (optional)"), unit: "mm", default: 10.2, optional: true, positive: true },
    { key: "yST", label: tr("직전 측정 → 이번 측정 기간", "Years from previous to latest reading"), unit: tr("년", "yr"), default: 5, optional: true, positive: true },
    { key: "tAct", label: tr("이번 측정 두께 t_actual", "Latest thickness t_actual"), unit: "mm", default: 9.6, positive: true },
    { key: "tReq", label: tr("필요 두께 t_required (부식 여유 제외)", "Required thickness t_required (excluding corrosion allowance)"), term: "required_thickness", unit: "mm", default: 6.45, positive: true,
      hint: tr("압력용기 두께·배관 두께 계산기의 식 t(여유 더하기 전)", "The formula t (before allowances) from the vessel or pipe thickness calculator") },
    { key: "cap", label: tr("배관 등급별 최대 검사 주기", "Maximum interval for the piping class"), term: "inspection_interval", unit: tr("년", "yr"), default: 5, positive: true,
      when: c => c.equip === "piping", hint: tr("API 570 의 배관 등급(Class 1–3) 표에서 — 현행판 확인", "From the API 570 piping class (Class 1–3) table — check the current edition") },
  ],
  outputs: [
    { key: "lt", label: tr("장기 부식 속도 LT", "Long-term corrosion rate LT"), term: "corrosion_rate", unit: "mm/yr" },
    { key: "st", label: tr("단기 부식 속도 ST", "Short-term corrosion rate ST"), term: "corrosion_rate", unit: "mm/yr" },
    { key: "cr", label: tr("적용 부식 속도 max(LT, ST)", "Governing corrosion rate max(LT, ST)"), term: "corrosion_rate", unit: "mm/yr" },
    { key: "rl", label: tr("잔여 수명", "Remaining life"), term: "remaining_life", unit: tr("년", "yr") },
    { key: "interval", label: tr("다음 검사 주기", "Next inspection interval"), term: "inspection_interval", unit: tr("년", "yr") },
    { key: "tMawp", label: tr("다음 검사까지 MAWP 계산 두께 t − 2·CR·주기", "Thickness for MAWP until next inspection t − 2·CR·interval"), term: "mawp", unit: "mm" },
    { key: "verdict", label: tr("판정", "Assessment"), type: "text", tone: calcRemainingLifeTone },
  ],
  compute(v) {
    const r = calcMiCorrosionRates({ tInit: v.tInit, tPrev: v.tPrev, tAct: v.tAct, yLT: v.yLT, yST: v.yST });
    if (r.cr == null) return { error: tr("처음 두께와 그 기간, 또는 직전 두께와 그 기간을 한 쌍 이상 넣으십시오.",
      "Enter at least one pair: initial thickness with its years, or previous thickness with its years.") };
    const warnings = [];
    if ((v.tInit != null) !== (v.yLT != null)) warnings.push(tr("처음 두께와 기간 가운데 하나만 있어 장기 속도는 빼고 구했습니다.", "Only one of initial thickness and years was given, so the long-term rate was skipped."));
    if ((v.tPrev != null) !== (v.yST != null)) warnings.push(tr("직전 두께와 기간 가운데 하나만 있어 단기 속도는 빼고 구했습니다.", "Only one of previous thickness and years was given, so the short-term rate was skipped."));
    const cap = v.equip === "piping" ? v.cap : CALC_RL_VESSEL_CAP_YEARS;
    const out = { lt: r.lt, st: r.st, cr: r.cr, warnings };
    if (r.cr <= 0) {
      warnings.push(tr("측정된 부식 속도가 0 이하입니다. 측정 오차를 확인하고, 새 설비·운전 변경이면 유사 설비 자료로 속도를 정하십시오(API 510 7.1.2).",
        "The measured corrosion rate is zero or negative. Check measurement error; for new or changed service, set the rate from similar service data (API 510 7.1.2)."));
      out.interval = cap;
      out.verdict = tr("부식 진행 없음 — 주기 상한 적용", "No measurable corrosion — interval cap applies");
      return out;
    }
    const rl = calcMiRemainingLife(v.tAct, v.tReq, r.cr);
    out.rl = rl;
    out.interval = calcMiInspectionInterval(rl, cap);
    if (rl <= 0) {
      out.verdict = tr("필요 두께 이하 — 수리·교체 또는 FFS 평가(API 579-1) 필요", "At or below required thickness — repair, replace or perform an FFS assessment (API 579-1)");
      return out;
    }
    out.tMawp = calcMiMawpThickness(v.tAct, r.cr, out.interval);
    out.verdict = rl < CALC_RL_SHORT_YEARS ?tr("잔여 수명 4년 미만 — 짧은 주기·FFS 검토", "Remaining life under 4 years — short interval, consider FFS review")
      : tr("잔여 수명 내 운전 — 다음 검사 주기 적용", "Within remaining life — apply the next inspection interval");
    return out;
  },
  formula: [
    tr("LT = (t_initial − t_actual) / Δt_LT,  ST = (t_previous − t_actual) / Δt_ST,  CR = max(LT, ST)",
      "LT = (t_initial − t_actual) / Δt_LT,  ST = (t_previous − t_actual) / Δt_ST,  CR = max(LT, ST)"),
    tr("잔여 수명 RL = (t_actual − t_required) / CR", "Remaining life RL = (t_actual − t_required) / CR"),
    tr("검사 주기 = min(RL / 2, 상한),  압력용기 상한 10년(API 510 6.5.1.1)", "Inspection interval = min(RL / 2, cap),  vessel cap 10 years (API 510 6.5.1.1)"),
    tr("API 510 7.3.3: MAWP 계산 두께 = t_actual − 2 × CR × 주기", "API 510 7.3.3: thickness for MAWP = t_actual − 2 × CR × interval"),
  ],
  notes: [
    CALC_MI_NOTES.screening,
    tr("t_required 에는 부식 여유를 넣지 않습니다. 여유를 넣으면 잔여 수명이 짧게 나옵니다. 구조적 최소 두께가 더 크면 그 값을 씁니다(API 510 7.6).",
      "Do not include the corrosion allowance in t_required; including it shortens the remaining life. Use the structural minimum thickness if it is larger (API 510 7.6)."),
    tr("측정 부식 속도에 서비스·유체 계수를 곱하지 않습니다. 측정값이 이미 실제 조건을 담고 있습니다. 같은 측정점(CML)끼리 비교하십시오.",
      "Do not multiply the measured rate by service or fluid factors; the readings already reflect actual conditions. Compare readings at the same CML."),
    tr("API 510 6.5.1.1 은 잔여 수명이 4년 미만이면 2년 한도에서 잔여 수명 전체를 주기로 쓸 수도 있게 합니다. 이 계산기는 더 짧은 RL/2 를 냅니다. 배관 등급별 상한은 API 570 현행판 표에서 읽어 넣으십시오.",
      "API 510 6.5.1.1 allows the full remaining life, up to 2 years, when the remaining life is under 4 years. This calculator gives the shorter RL/2. Read the piping class caps from the current API 570 table."),
    CALC_MI_NOTES.edition,
  ],
  reference: [
    tr("API 510, Pressure Vessel Inspection Code, 10판(2014) — 6.5.1.1 검사 주기, 7.1.1.1 장기·단기 부식 속도, 7.2.1 잔여 수명, 7.3.3 MAWP 계산 두께",
      "API 510, Pressure Vessel Inspection Code, 10th ed. (2014) — 6.5.1.1 inspection interval, 7.1.1.1 long- and short-term corrosion rates, 7.2.1 remaining life, 7.3.3 thickness for MAWP"),
    tr("API 570, Piping Inspection Code — 7.1.1 부식 속도·잔여 수명, 배관 등급별 검사 주기 표(값은 사용자가 넣음)",
      "API 570, Piping Inspection Code — 7.1.1 corrosion rate and remaining life, inspection interval table by piping class (values entered by the user)"),
  ],
  keywords: ["API 510", "API 570", "CML", "LT/ST", "RL", "mm/yr"],
};

Object.assign(window, { CALC_DEF_REMAINING_LIFE, CALC_RL_VESSEL_CAP_YEARS, CALC_RL_SHORT_YEARS, calcRemainingLifeTone });
