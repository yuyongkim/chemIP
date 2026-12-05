// 안전계장 PFDavg 순수 함수 — IEC 61508-6:2010 부록 B.3.2 단순식(저요구 모드). React 없음.
// 정의는 calc_sil_pfd.jsx, 시험 scripts/tests/test_calc_integrity_cases.cjs.
// 고장률 λ 는 1/h, 시간은 h. MRT(복구 시간)는 MTTR 과 같다고 둔다. PTC(보증 시험 적용률)가 1 보다 작으면
// 시험이 못 찾는 고장은 T2(새것으로 되돌리는 시간, 임무 시간)까지 남는다(B.3.2.5 꼴).

// 구조별 계수와 HFT(= N − M). 1oo2·2oo3 는 공통원인 항(β, β_D)이 붙는다.
const CALC_SIL_ARCH = {
  "1oo1": { coef: 1, ccf: false, hft: 0 },
  "2oo2": { coef: 2, ccf: false, hft: 0 },
  "1oo2": { coef: 2, ccf: true, hft: 1 },
  "2oo3": { coef: 6, ccf: true, hft: 1 },
};
// 저요구 모드 SIL 띠의 상한(배타): SIL n 은 PFDavg < 한계[n] 이고 ≥ 한계[n+1]. IEC 61508-1 표 2, IEC 61511-1 표 4.
const CALC_SIL_PFD_LIMIT = { 1: 1e-1, 2: 1e-2, 3: 1e-3, 4: 1e-4 };
// 단순식 적용 한계: λ·T1 ≤ 0.1 (넘으면 Markov 등으로 다시 계산)
const CALC_SIL_LAMBDA_T_MAX = 0.1;

// 채널 등가 정지 시간 t_CE 와 그룹 등가 정지 시간 t_GE
function calcSilDowntimes({ lDU, lDD, T1, T2, mttr, ptc }) {
  const lD = lDU + lDD;
  if (!(lD > 0)) return { tCE: 0, tGE: 0 };
  const t2 = T2 > 0 ? T2 : T1;
  const undetected = (div) => ptc * (T1 / div + mttr) + (1 - ptc) * (t2 / div + mttr);
  return {
    tCE: (lDU / lD) * undetected(2) + (lDD / lD) * mttr,
    tGE: (lDU / lD) * undetected(3) + (lDD / lD) * mttr,
  };
}

// PFDavg. p = { arch, lDU, lDD, beta, betaD, T1, T2, mttr, ptc } → { pfd, tCE, tGE }
function calcSilPfdavg(p) {
  const a = CALC_SIL_ARCH[p.arch];
  if (!a) return { pfd: NaN, tCE: NaN, tGE: NaN };
  const ptc = p.ptc == null ? 1 : p.ptc;
  const { tCE, tGE } = calcSilDowntimes({ ...p, ptc });
  let pfd;
  if (a.ccf) {
    const beta = p.beta || 0, betaD = p.betaD || 0;
    const indep = Math.pow((1 - betaD) * p.lDD + (1 - beta) * p.lDU, 2) * tCE * tGE;
    const t2 = p.T2 > 0 ? p.T2 : p.T1;
    const ccfUndetected = ptc * (p.T1 / 2 + p.mttr) + (1 - ptc) * (t2 / 2 + p.mttr);
    pfd = a.coef * indep + betaD * p.lDD * p.mttr + beta * p.lDU * ccfUndetected;
  } else {
    pfd = a.coef * (p.lDU + p.lDD) * tCE;
  }
  return { pfd: Math.min(Math.max(pfd, 0), 1), tCE, tGE };
}

// PFDavg → 저요구 SIL(0 = SIL 1 띠 밖, 4 는 SIL 4 띠 아래까지 포함)
function calcSilFromPfd(pfd) {
  let sil = 0;
  for (const n of [1, 2, 3, 4]) if (pfd < CALC_SIL_PFD_LIMIT[n]) sil = n;
  return sil;
}

// 안전 고장 비율 SFF = (λ_S + λ_DD) / (λ_S + λ_DD + λ_DU)
function calcSilSff(lS, lDD, lDU) {
  const total = lS + lDD + lDU;
  return total > 0 ? (lS + lDD) / total : NaN;
}

Object.assign(window, { CALC_SIL_ARCH, CALC_SIL_PFD_LIMIT, CALC_SIL_LAMBDA_T_MAX, calcSilDowntimes, calcSilPfdavg, calcSilFromPfd, calcSilSff });
