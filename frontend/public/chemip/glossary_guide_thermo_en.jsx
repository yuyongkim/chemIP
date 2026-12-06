// Glossary practice notes · thermo — "In practice" (use), FAQ (faq) and sources (src) per term key. English.
// Same keys as glossary_guide_thermo.jsx. Shape: header comment of glossary_guide_registry.jsx. No Hangul in this file.
// Order: (1) reaction thermal hazards (runaway) (2) reaction engineering (3) vapour pressure and VLE (4) thermodynamics basics
// (5) control terms from the calculators (category thermo) (6) regulatory applicability checker terms (apl_*) (7) process economics (ec_*)
// (8) units, quantities and concentration (9) steam, refrigerants and real-fluid properties (10) VLE, distillation and absorption inputs
// (11) property estimation, reaction and combustion.

const GLOSSARY_GUIDE_THERMO_EN = {
  /* -- (1) reaction thermal hazards (runaway) -- */
  rw_tmrad: {
    use: [
      "Estimates how much time is left to react after cooling is lost, and serves as the probability measure in thermal risk assessment. KOSHA GUIDE C-C-30-2026 treats a TMRad longer than 24 h as low probability and shorter than 8 h as high.",
      "The zero-order estimate TMRad = cp′·R·T²/(q(T)·Ea) depends strongly on the measured heat release rate q and the activation energy Ea. When extrapolating to lower temperatures, an Ea that is too large gives a TMRad that is too long and understates the hazard.",
      "The ChemIP 'Thermal runaway screening' calculator uses this estimate for TMRad at the process temperature and at MTSR, and for TD24. It is a screening tool; design decisions use adiabatic calorimetry data.",
    ],
    faq: [
      { q: "What does the 24-hour TMRad criterion mean?", a: "If the decomposition needs a day under adiabatic conditions to reach its maximum rate, there is time to restore cooling, quench or dump. KOSHA GUIDE C-C-30-2026 rates more than 24 h as low probability, 8–24 h as medium and less than 8 h as high." },
      { q: "How is TMRad obtained?", a: "Either from an adiabatic calorimeter that records the self-heating temperature and pressure rise of a sample, or by calculation from DSC heat release rates and the activation energy. Adiabatic calorimeter results come out too long unless corrected for the heat capacity of the sample container (phi factor)." },
      { q: "How does TMRad change with temperature?", a: "The heat release rate grows exponentially with temperature (Arrhenius), so TMRad falls sharply. That is why TMRad at MTSR is checked as well as at the process temperature." },
    ],
    src: ["KOSHA GUIDE C-C-30-2026", "Stoessel, Thermal Safety of Chemical Processes (2008), Ch. 2–3", "Townsend & Tou (1980)"],
  },
  rw_td24: {
    use: [
      "In a cooling-failure scenario, MTSR is compared with TD24 to judge whether the secondary (decomposition) reaction can be triggered. If MTSR is below TD24, a runaway of the main reaction is unlikely to set off the decomposition (KOSHA GUIDE C-C-30-2026).",
      "It also helps set upper limits for process, storage and drying temperatures. If TD24 is below the process temperature, decomposition may proceed even in normal operation and the process conditions should be reviewed.",
      "The ChemIP 'Thermal runaway screening' calculator solves the zero-order TMRad expression for TD24 and notes that using Ea = 50 kJ/mol when it is unknown gives a conservative TD24 when extrapolating to lower temperatures (Keller et al. 1997).",
    ],
    faq: [
      { q: "Are TD24 and SADT the same thing?", a: "No. TD24 is the temperature at which the reaction mass reaches its maximum rate in 24 h under adiabatic conditions; SADT is the lowest temperature at which a packaged substance undergoes self-accelerating decomposition under a defined test. The reference conditions differ, so one is not used for the other." },
      { q: "Is TD24 a measured value?", a: "It is calculated from decomposition data measured by DSC or adiabatic calorimetry. Because it is extrapolated below the measured range, it depends strongly on Ea and the assumed kinetic model." },
    ],
    src: ["KOSHA GUIDE C-C-30-2026", "Stoessel (2008)", "Keller et al. (1997)"],
  },
  rw_mtsr: {
    use: [
      "The temperature reached when all reactant accumulated at the moment of cooling failure reacts adiabatically: MTSR = Tp + X_ac·ΔTad (KOSHA GUIDE C-C-30-2026). It is compared with MTT and TD24 to set the criticality class.",
      "In a semi-batch reactor, a slower feed reduces accumulation and lowers MTSR. If the reaction temperature is changed to reduce accumulation, check that the margin to TD24 does not shrink.",
      "The ChemIP 'Thermal runaway screening' calculator computes it directly from heat of reaction, specific heat, accumulation and process temperature.",
    ],
    faq: [
      { q: "What value of accumulation X_ac should be used?", a: "A batch reactor holds all reactants at the start, so X_ac = 1 (100 %). The procedure of KOSHA GUIDE C-C-30-2026 also evaluates the worst case first and, if that result is unacceptable, determines the actual accumulation by reaction calorimetry to set MTSR." },
      { q: "What if MTSR is above the boiling point?", a: "In an open system boiling (evaporative cooling) can hold the temperature, but the condenser and vent must handle the vapour rate. This corresponds to Stoessel classes 3 and 4, where that barrier has to be designed and verified." },
    ],
    src: ["KOSHA GUIDE C-C-30-2026", "Stoessel (2008)"],
  },
  rw_mtt: {
    use: [
      "MTT is the boiling point in an open system, and in a closed system the temperature at the set pressure of the relief valve or rupture disc (maximum allowable pressure) (KOSHA GUIDE C-C-30-2026). In criticality classes 3 and 4 it acts as the safety barrier against runaway.",
      "To rely on boiling as a barrier, the condenser must have enough capacity at high vapour rates and the reflux system must work independently of a cooling-medium failure. Swelling and flooding must also be considered (C-C-30-2026).",
    ],
    faq: [
      { q: "How is MTT set for a closed reactor?", a: "Read the temperature at which the vapour pressure of the reaction mass equals the relief set pressure. If the reaction produces non-condensable gas, vapour pressure alone understates the pressure, so gas generation is assessed separately." },
      { q: "Is a higher MTT always safer?", a: "Not necessarily. If MTT is above TD24, heat accumulation can trigger the decomposition before boiling or relief is reached. This is the difference between Stoessel classes 1 and 2." },
    ],
    src: ["KOSHA GUIDE C-C-30-2026", "Stoessel (2008)"],
  },
  rw_criticality: {
    use: [
      "Ranks a cooling-failure scenario into classes 1–5 by the order of four temperatures, Tp, MTSR, MTT and TD24, and guides the choice of measures (Stoessel 1993; KOSHA GUIDE C-C-30-2026, 5.2).",
      "Per C-C-30-2026, class 1 needs no special measures; in classes 3 and 4 the design of technical barriers such as evaporative cooling, depressurisation and emergency relief is decisive; in class 5 there is no barrier between the main reaction and the decomposition, so quenching, dumping or a change of process design is considered.",
      "The ChemIP 'Thermal runaway screening' calculator shows the class directly from the inputs, but it is a screening tool; design uses measured data and expert review.",
    ],
    faq: [
      { q: "What data are needed to assign a class?", a: "Heat of reaction and accumulation from reaction calorimetry (for ΔTad and MTSR), decomposition data from DSC or adiabatic calorimetry (for TD24), and the boiling point or relief set pressure of the equipment (for MTT)." },
      { q: "What should be done for class 5?", a: "It means a runaway of the main reaction can lead straight into the decomposition. C-C-30-2026 calls for emergency measures such as quenching or dumping together with process design changes, such as dilution or limiting accumulation, that reduce the probability or severity." },
    ],
    src: ["KOSHA GUIDE C-C-30-2026", "Stoessel (1993) Chem. Eng. Prog. 89(10)", "Stoessel (2008)"],
  },
  rw_accumulation: {
    use: [
      "The thermal safety of a semi-batch process is largely set by accumulation. Feed that does not react at once builds up and raises the temperature further after a cooling failure (MTSR = Tp + X_ac·ΔTad).",
      "KOSHA GUIDE C-C-30-2026 lists portion-wise addition that limits accumulation and feed-rate control as technical preventive measures. A trip that stops the feed when the reaction has not started (agitator stopped, low temperature, catalyst missing) is a common companion measure.",
    ],
    faq: [
      { q: "How is accumulation determined?", a: "In a reaction calorimeter, the theoretical heat of the amount fed so far is compared with the heat actually released; the fraction not yet released is the accumulation. The maximum during the feed is used for MTSR." },
      { q: "Is a lower reaction temperature always safer?", a: "In semi-batch operation it can be the opposite. A lower temperature slows the reaction, accumulation grows, and MTSR after a cooling failure may end up higher." },
    ],
    src: ["KOSHA GUIDE C-C-30-2026", "Stoessel (2008)"],
  },
  rw_reaction_energy: {
    use: [
      "Dividing the heat per kg of reaction mass Q′r by the specific heat gives the adiabatic temperature rise ΔTad = Q′r/cp′, the measure of severity (KOSHA GUIDE C-C-30-2026).",
      "The severity table of C-C-30-2026 rates Q′ above 800 kJ/kg as 'catastrophic' and 400–800 kJ/kg as 'critical'. Dilution, which lowers the heat per kg, is given as one way to eliminate the runaway potential.",
    ],
    faq: [
      { q: "Can a literature heat of reaction be used?", a: "A value from enthalpies of formation is fine for screening, but it does not include the solvent, side reactions or phase changes of the real process. Design values are measured by reaction calorimetry." },
      { q: "How is a molar heat of reaction converted to a per-kg basis?", a: "Multiply the heat of reaction (kJ/mol) by the moles of limiting reactant and divide by the total mass of the reaction mixture. Solvent and inerts count in the mass, so dilution lowers Q′r." },
    ],
    src: ["KOSHA GUIDE C-C-30-2026"],
  },
  rw_heat_release_rate: {
    use: [
      "The heat release rate q(T) is compared with the reactor cooling capacity to judge whether the temperature can be controlled. KOSHA GUIDE C-C-30-2026 asks for this comparison using reaction calorimetry data.",
      "The q of the decomposition measured at one temperature is moved to other temperatures with the Arrhenius equation to calculate TMRad and TD24. These are the inputs q0, T0 and Ea of the ChemIP 'Thermal runaway screening' calculator.",
    ],
    faq: [
      { q: "How is the heat release rate read from a DSC run?", a: "Dividing the DSC heat flow by the sample mass gives the rate in W/kg. The 'onset temperature' of a scanning DSC run depends on the heating rate and instrument sensitivity, so it is not used directly as a safe operating temperature." },
      { q: "How are heat release and cooling capacity compared?", a: "Cooling capacity U·A·(T − T_coolant) rises linearly with temperature, while heat release rises exponentially. Runaway begins when the heat release curve can no longer be matched by the cooling line (Semenov model)." },
    ],
    src: ["KOSHA GUIDE C-C-30-2026"],
  },
  rx_dtad: {
    use: [
      "The adiabatic temperature rise is the basic measure of runaway severity. The table of KOSHA GUIDE C-C-30-2026 rates ΔTad above 400 K as 'catastrophic', 200–400 K as 'critical' and below 50 K as 'negligible'.",
      "It is ΔTad = Q′r/cp′ on a mass basis or (−ΔH)/Σθi·Cpi on a molar basis, and dilution reduces it. The ChemIP 'Thermal runaway screening' and 'Reaction engineering: batch & series reactors' calculators compute it.",
      "A conservative assessment uses the heat capacity of the reaction mass only and does not take credit for vessel heat capacity or evaporative cooling.",
    ],
    faq: [
      { q: "How is the adiabatic temperature rise calculated?", a: "Divide the heat of reaction per kg of reaction mass Q′r (kJ/kg) by the specific heat cp′ (kJ/(kg·K)). For example, Q′r = 200 kJ/kg and cp′ = 2.0 kJ/(kg·K) give ΔTad = 100 K." },
      { q: "Is a ΔTad below 50 K safe?", a: "The temperature-related severity is low, but overpressure from gas generation or vapour pressure must still be checked. The procedure of C-C-30-2026 also checks for overpressure alongside the energy potential." },
    ],
    src: ["KOSHA GUIDE C-C-30-2026", "Stoessel (2008)"],
  },
  adiabatic_reaction_temperature: {
    use: [
      "Used to predict the outlet temperature of an adiabatic reactor, or to estimate the temperature a reaction mass can reach after a cooling failure. It is linear in conversion (T = T0 + ΔTad·X), so the adiabatic operating line is drawn and compared with the equilibrium curve.",
      "For a reversible exothermic reaction, the intersection of the adiabatic line and the equilibrium curve is the highest conversion one stage can reach. That is why interstage cooling is used between reactor beds.",
      "The ChemIP 'Reaction engineering: batch & series reactors · Arrhenius · adiabatic T–X' calculator draws the adiabatic line with the equilibrium curve.",
    ],
    faq: [
      { q: "How does it differ from the adiabatic temperature rise?", a: "The adiabatic temperature rise ΔTad is the temperature increase at full conversion; the adiabatic reaction temperature is the temperature reached, the initial temperature plus ΔTad·X." },
      { q: "What if Cp varies with temperature?", a: "Evaluate Σθi·Cpi at a mean temperature or integrate the enthalpy balance over temperature steps. The temperature dependence of the heat of reaction is corrected with Kirchhoff's equation (ΔCp)." },
    ],
  },
  heat_of_reaction: {
    use: [
      "The starting point for reactor cooling duty, adiabatic temperature rise and thermal risk assessment. The larger the heat of reaction and the faster the reaction, the greater the hazard on cooling failure.",
      "A value from enthalpies of formation (Hess's law) is for screening; KOSHA GUIDE C-C-30-2026 obtains the heat of reaction for the adiabatic temperature rise from reaction calorimetry.",
      "Watch the sign. ΔHr is negative for an exothermic reaction, while safety literature writes the released heat Q′r as positive.",
    ],
    faq: [
      { q: "How is the standard heat of reaction calculated?", a: "Subtract the sum of standard enthalpies of formation of the reactants from that of the products, each times its stoichiometric coefficient. If the phases (gas or liquid) do not match the reaction equation, the error equals the heat of vaporisation." },
      { q: "How is it found at another temperature?", a: "Correct it with Kirchhoff's equation ΔHr(T) = ΔHr(T0) + ∫ΔCp dT. Over a narrow range the correction is small and the standard value is often used as is." },
    ],
    src: ["KOSHA GUIDE C-C-30-2026"],
  },
  rx_heat: {
    use: [
      "Input to the adiabatic T–X line and ΔTad in the 'Reaction engineering' calculator; enter it as negative for an exothermic reaction. Check that it is per mol of limiting reactant.",
      "It differs in units and sign from the mass-based heat Q′r (kJ/kg, released heat positive) of the 'Thermal runaway screening' calculator, so convert when moving values between them.",
    ],
    faq: [
      { q: "What happens if the sign is reversed?", a: "The exothermic reaction is computed as endothermic and the temperature falls. Exothermic means ΔHrx < 0." },
      { q: "Where does the value come from?", a: "For screening, from enthalpies of formation (Hess's law) or the estimate of the 'Joback group-contribution estimate' calculator; for design, from reaction calorimetry." },
    ],
  },
  arrhenius: {
    use: [
      "The exponential growth of reaction rate and heat release with temperature is the core of thermal runaway. The equation is used in TMRad and TD24 calculations to move a measurement at one temperature to another.",
      "For example, a 10 K rise near 300 K speeds a reaction up by about 3.6 times when Ea = 100 kJ/mol and about 1.9 times when Ea = 50 kJ/mol. The 'doubling every 10 K' rule of thumb varies widely with Ea.",
      "The Arrhenius regression of the ChemIP 'Reaction engineering' calculator obtains Ea and A from k at several temperatures.",
    ],
    faq: [
      { q: "Can temperature be entered in °C?", a: "No. Always use absolute temperature (K); °C gives a badly wrong exponential term." },
      { q: "How is Ea obtained from rate constants at two temperatures?", a: "Ea = R·ln(k2/k1)/(1/T1 − 1/T2). Extrapolating far outside the measured range increases the error." },
    ],
  },
  activation_energy: {
    use: [
      "The larger Ea, the more sensitive the rate is to temperature, so a small temperature rise can sharply increase heat release. The Ea of the decomposition is a key input for TMRad extrapolation.",
      "When Ea is unknown a conservative assumption is needed. The ChemIP 'Thermal runaway screening' calculator, citing Keller et al. (1997), notes that 50 kJ/mol gives a conservative TD24 when extrapolating to lower temperatures.",
    ],
    faq: [
      { q: "How does a catalyst affect the activation energy?", a: "It opens another path with a lower activation energy, so the reaction is faster at the same temperature. It does not change the equilibrium composition." },
      { q: "What is an apparent activation energy?", a: "A value fitted with the Arrhenius equation to data that combine several reaction steps or mass-transfer effects. It may not hold outside the measured conditions." },
    ],
    src: ["Keller et al. (1997)", "KOSHA GUIDE C-C-30-2026"],
  },
  rx_activation_energy: {
    use: [
      "Input to the 'Reaction engineering' and 'Thermal runaway screening' calculators, in kJ/mol. Entering a J/mol value unchanged is a factor of 1000 off and changes the result completely, so check the unit.",
      "In runaway screening, a larger Ea gives a longer TMRad at lower temperatures, i.e. a less conservative result.",
    ],
    faq: [
      { q: "Where does Ea come from?", a: "From rate constants measured at several temperatures, or from DSC runs at different heating rates. The calculator's Arrhenius regression takes it from the slope of ln k against 1/T." },
      { q: "What value is used when it is unknown?", a: "Runaway screening uses 50 kJ/mol as a conservative default, following Keller et al. (1997)." },
    ],
    src: ["Keller et al. (1997)"],
  },
  rx_arrhenius_fit: {
    use: [
      "A straight-line fit of ln k against 1/T using rate constants (or heat release rates) at several temperatures gives Ea and A. Points that bend away from the line suggest a change of mechanism within the range or a mass-transfer limitation.",
      "Errors grow the further results are extrapolated outside the measured range, so extrapolations for safety assessment are read on the conservative side.",
    ],
    faq: [
      { q: "How many points are needed?", a: "Two points define a line but give no check of the fit, so use three or more over as wide a temperature range as possible." },
      { q: "What does the intercept mean?", a: "It is ln A, the logarithm of the pre-exponential factor. A has the same unit as k." },
    ],
  },

  /* -- (2) reaction engineering -- */
  rate_constant: {
    use: [
      "Basic input for reactor sizing (CSTR and PFR volume) and batch reaction time. Used in the ChemIP 'Reactor sizing' and 'Reaction engineering' calculators.",
      "Its unit depends on the reaction order (1/s for first order, m³/(mol·s) for second order). Check the unit and measurement temperature when taking a literature value.",
    ],
    faq: [
      { q: "How is k found at another temperature?", a: "Move it from the reference temperature with the Arrhenius equation; the activation energy is needed." },
      { q: "Why does conversion differ between reactors with the same k?", a: "A CSTR reacts at the outlet concentration (the lowest one), so for positive-order reactions it reaches a lower conversion than a PFR of the same volume." },
    ],
  },
  rate_law: {
    use: [
      "Sets the form of −rA used in the reactor design equations (batch, CSTR, PFR). Without a rate law neither reactor size nor accumulation during feeding can be calculated.",
      "It must come from experiment; assigning orders from the stoichiometric equation alone is a common mistake.",
    ],
    faq: [
      { q: "How is a rate law determined?", a: "By fitting experimental data with the initial-rate method, the integral method (linearising for each order) or the half-life method." },
      { q: "Can a gas-phase rate law use partial pressures?", a: "Yes, but the unit of the rate constant changes, so do not mix it with a concentration-based k." },
    ],
  },
  reaction_order: {
    use: [
      "The order affects reactor type and size. The higher the positive order, the larger the volume difference between a CSTR and a PFR at the same conversion.",
      "The unit of the rate constant depends on the order, so check both when entering values in a calculator.",
    ],
    faq: [
      { q: "Can the order differ from the stoichiometric coefficient?", a: "Yes. Unless the reaction is elementary, the order is found by experiment and can be fractional or negative." },
      { q: "What is special about a zero-order reaction?", a: "It proceeds at a constant rate regardless of concentration and stops when the reactant runs out. It appears, for example, when a catalyst surface is saturated." },
    ],
  },
  half_life: {
    use: [
      "For a first-order reaction the half-life does not depend on initial concentration, which makes it easy to estimate the shelf life of a decomposing substance or how fast residual reactant disappears.",
      "Measuring the half-life at different initial concentrations identifies the order (constant for first order, inversely proportional to initial concentration for second order).",
    ],
    faq: [
      { q: "How long does a first-order reaction take to reach 99 %?", a: "t = ln(100)/k ≈ 4.6/k, about 6.6 half-lives." },
      { q: "What happens to the half-life when temperature rises?", a: "The rate constant grows according to the Arrhenius equation, so the half-life gets shorter." },
    ],
  },
  batch_reactor: {
    use: [
      "A batch reactor holds all reactants from the start, so accumulation is 100 % and after a cooling failure all remaining heat of reaction can go into temperature rise. Strongly exothermic reactions are therefore often run semi-batch, with the heat release controlled by the feed rate (KOSHA GUIDE C-C-30-2026, 6.1 and 6.2).",
      "Reaction time is t = CA0·∫dX/(−rA); the ChemIP 'Reaction engineering: batch & series reactors' calculator computes it for different orders.",
    ],
    faq: [
      { q: "How long does a first-order reaction take to reach 90 % conversion?", a: "t = (1/k)·ln[1/(1 − 0.9)] ≈ 2.303/k, independent of initial concentration." },
      { q: "How do batch and semi-batch differ in thermal safety?", a: "In semi-batch, stopping the feed can also stop the heat release, but that advantage is lost if a slow reaction lets reactant accumulate. Accumulation is checked by reaction calorimetry." },
    ],
    src: ["KOSHA GUIDE C-C-30-2026"],
  },
  reactor_type: {
    use: [
      "For positive-order reactions a PFR needs less volume than a CSTR for the same conversion. A CSTR is well mixed and easier to keep at uniform temperature; in a PFR the axial hot spot must be managed.",
      "The ChemIP 'Reactor sizing (first-order CSTR · PFR)' calculator compares the two volumes for the same conditions.",
    ],
    faq: [
      { q: "When is a CSTR better than a PFR?", a: "When strong heat release makes uniform temperature important, or when the desired reaction has a lower order than the unwanted one so low concentration favours selectivity." },
      { q: "What happens with several CSTRs in series?", a: "The overall behaviour approaches a PFR and the total volume needed for the same conversion falls." },
    ],
  },
  conversion: {
    use: [
      "The reference variable of the reactor design equations and the energy balance (adiabatic T–X). First check that it is based on the limiting reactant.",
      "In safety assessment it is compared with the amount fed to judge unreacted accumulation: much feed but low conversion means large accumulation.",
    ],
    faq: [
      { q: "How do conversion and yield differ?", a: "Conversion is how much reactant has disappeared; yield is how much of it went to the desired product. With side reactions, conversion can be high while yield is low." },
      { q: "Can conversion exceed the equilibrium value?", a: "Not in one reactor. The equilibrium has to be shifted by removing product, changing temperature or pressure, or using excess reactant." },
    ],
  },
  rx_sum_cp: {
    use: [
      "The denominator of T = T0 + (−ΔHr)·X/Σθi·Cpi, including solvent and inerts. Adding solvent raises Σθi·Cpi and lowers the adiabatic temperature rise; this is how dilution works.",
      "Leaving out solvent or inert components gives an adiabatic temperature rise that does not match reality, so include every component that is fed.",
    ],
    faq: [
      { q: "How is θi defined?", a: "Moles of component i fed divided by moles of limiting reactant A fed; for A itself θA = 1." },
      { q: "What is the unit?", a: "It is a molar heat capacity, J/(mol·K). Match units with the heat of reaction if that is in kJ/mol." },
    ],
  },
  selectivity_yield: {
    use: [
      "When a side reaction causes unwanted heat release or gas generation, the conditions that raise selectivity (temperature, concentration, reactor type) also bear directly on safety.",
      "Definitions vary between textbooks, so reports state instantaneous or overall, and based on reacted or on fed.",
    ],
    faq: [
      { q: "How can selectivity be raised?", a: "If the desired reaction has the larger activation energy, raise the temperature; if smaller, lower it. If the desired reaction has the higher order, high concentration (PFR or batch) helps." },
      { q: "How are yield and conversion related?", a: "Yield based on feed equals conversion times selectivity based on reacted amount (as a fraction). Align the definitions before calculating." },
    ],
  },
  catalyst: {
    use: [
      "A delayed or missing catalyst charge is a classic cause of reactant accumulation in semi-batch processes. When the catalyst arrives late, the accumulated reactant can react all at once.",
      "KOSHA GUIDE C-C-30-2026 lists adding a catalyst killer (inhibitor) to stop a catalysed reaction as an emergency measure.",
    ],
    faq: [
      { q: "Does a catalyst raise equilibrium conversion?", a: "No. It only speeds the approach to equilibrium; the equilibrium constant is unchanged." },
      { q: "What should be checked when catalyst activity falls?", a: "The temperature is usually raised to keep conversion, so check that this does not eat into the margin to side or decomposition reactions." },
    ],
    src: ["KOSHA GUIDE C-C-30-2026"],
  },
  damkohler: {
    use: [
      "For a first-order reaction Da = k·τ puts continuous-reactor conversion in dimensionless form: X = Da/(1 + Da) for a CSTR and X = 1 − e^(−Da) for a PFR.",
      "Fogler gives the rule of thumb that Da of 0.1 or less means less than 10 % conversion and Da of 10 or more means more than 90 %.",
    ],
    faq: [
      { q: "What does Da tell you?", a: "Whether the residence time is long enough for the reaction. Da is raised by a larger volume or by a higher temperature (larger k)." },
      { q: "What is the conversion of a first-order CSTR at Da = 1?", a: "X = 1/(1 + 1) = 0.5, i.e. 50 %." },
    ],
    src: ["Fogler, Elements of Chemical Reaction Engineering"],
  },
  residence_time: {
    use: [
      "Continuous reactor volume = space time × inlet volumetric flow. When density changes, as in gas-phase reactions, it differs from the actual mean residence time.",
      "It is the same idea as the time constant of a mixing tank (volume/flow), so it is also used to estimate tank response speed in process control.",
    ],
    faq: [
      { q: "How are space time and space velocity related?", a: "Space velocity SV = 1/τ." },
      { q: "Is a long residence time safer?", a: "Conversion rises, but a thermally unstable material can decompose more the longer it stays hot. Compare with time criteria such as TD24." },
    ],
  },

  /* -- (3) vapour pressure and VLE -- */
  clausius_clapeyron: {
    use: [
      "Estimates vapour pressure at another temperature from one vapour pressure and the heat of vaporisation. Used for vapour concentration of flammable liquids, tank breathing losses and the pressure rise of a closed vessel being heated.",
      "It assumes a constant heat of vaporisation, so over a wide range the Antoine equation is more accurate; use the ChemIP 'Antoine vapor pressure' calculator alongside.",
    ],
    faq: [
      { q: "How is vapour pressure estimated when only the boiling point is known?", a: "Set P = 101.325 kPa at the normal boiling point and solve the ln(P2/P1) equation with the heat of vaporisation (or a Trouton's rule estimate). The result is approximate and for reference." },
      { q: "What is the slope of ln P against 1/T?", a: "−ΔHvap/R. Plotting measured vapour pressures gives the heat of vaporisation." },
    ],
  },
  raoult_law: {
    use: [
      "Gives the vapour composition above a liquid mixture, used to estimate whether a tank headspace is within the flammable range or what vapour concentration a workplace sees. The ChemIP 'Liquid mixture flash point (Liaw)' calculator rests on the same principle.",
      "Mixtures of very different polarity (water and organics, for example) are badly predicted without activity coefficients. The ChemIP 'Binary VLE' calculator lets you choose an activity model.",
    ],
    faq: [
      { q: "When is Raoult's law used and when Henry's law?", a: "Raoult's law fits the main component (solvent) with mole fraction near 1; Henry's law fits a very dilute solute." },
      { q: "Can a low-vapour-pressure component be abundant in the vapour?", a: "Yes, if its liquid mole fraction is large. The partial pressure is xi·Pi_sat, so look at both values." },
    ],
  },
  henry_law: {
    use: [
      "Estimates how much dissolved gas (H2S, NH3, CO2 and others) leaves water when pressure drops or temperature rises. Used to assess toxic gas release from wastewater tanks and manholes.",
      "The slope m of the equilibrium line (y = m·x) of absorbers and strippers comes from the Henry constant; it is used in the ChemIP 'Absorption & stripping (Kremser, HTU/NTU)' calculator.",
      "Henry constants come in many definitions (partial pressure/mole fraction, concentration/partial pressure, dimensionless) and units, which makes literature values the most common source of error.",
    ],
    faq: [
      { q: "What happens to gas solubility when temperature rises?", a: "For most gases the Henry constant (defined as p = H·x) increases and solubility falls, which is why heating releases dissolved gas." },
      { q: "Why do Henry constant units differ?", a: "Because there are several definitions such as p = H·x, c = H·p and H = c_gas/c_liquid. Check the definition and convert." },
    ],
  },
  bubble_point: {
    use: [
      "The condition at which a liquid mixture starts to boil; used for column bottom temperature, the highest temperature at which a storage tank does not boil, and MTT of a closed reactor.",
      "The ChemIP 'Bubble point, dew point & flash' and 'Binary VLE' calculators compute it.",
    ],
    faq: [
      { q: "How is the bubble point temperature found?", a: "Assume a temperature, compute Ki = Pi_sat(T)/P, and adjust the temperature until Σ Ki·xi = 1." },
      { q: "Is it related to the pressure of a mixed liquefied gas container?", a: "Yes. The pressure of a mixed liquefied gas in equilibrium with its vapour is close to its bubble point pressure at that temperature." },
    ],
  },
  dew_point_calc: {
    use: [
      "The condition at which the first liquid forms from a vapour mixture; used for column top temperature, avoiding condensation (liquid hold-up) in gas lines, and checking condensation in vent and flare headers.",
      "It is a different calculation from the dew point of humid air; for humid air use the ChemIP 'Psychrometric chart & properties' calculator.",
    ],
    faq: [
      { q: "How is the dew point temperature found?", a: "Assume a temperature and iterate until Σ yi/Ki = 1." },
      { q: "What lies between the dew point and the bubble point?", a: "The two-phase region where vapour and liquid coexist; for conditions in between, a flash calculation gives the phase split." },
    ],
  },
  vle: {
    use: [
      "Basic data for designing distillation, absorption and flash steps and for vapour compositions of mixtures (toxicity and flammability assessment).",
      "A system with an azeotrope cannot be separated past it by simple distillation, so check the T–x–y diagram first. The ChemIP 'Binary VLE: Txy, Pxy and xy diagrams' calculator draws it.",
    ],
    faq: [
      { q: "What if no measured VLE data exist?", a: "Group-contribution models such as UNIFAC can predict activity coefficients, but for design confirm with measured data or fitted parameters." },
      { q: "What is the diagonal on an x–y diagram?", a: "The line y = x; where the equilibrium curve meets it there is an azeotrope." },
    ],
  },
  activity_coefficient: {
    use: [
      "Corrects for non-ideal solutions in distillation, extraction, mixture flash point and vapour composition calculations. The ChemIP 'Binary VLE' calculator offers Margules, van Laar, Wilson, NRTL and UNIFAC.",
      "In systems such as water and organics, where γ is well above 1, Raoult's law alone understates the organic partial pressure and can miss a flammability hazard.",
    ],
    faq: [
      { q: "Which model should be chosen?", a: "For systems with liquid–liquid splitting use NRTL or UNIQUAC; the Wilson equation cannot represent a liquid–liquid split. Without parameters, predict with UNIFAC." },
      { q: "What is the infinite-dilution activity coefficient?", a: "γ as the mole fraction approaches zero; it matters for removing trace components (stripping, wastewater treatment)." },
    ],
  },
  activity: {
    use: [
      "Used in equilibrium constants and non-ideal phase equilibrium. For the equilibrium composition of a liquid-phase reaction, activity replaces mole fraction.",
      "Its value depends on the standard state (pure component, infinite dilution and so on), so state the reference.",
    ],
    faq: [
      { q: "How does activity differ from concentration?", a: "Activity is an effective concentration that accounts for non-ideality (a = γ·x)." },
      { q: "Is pH defined with activity too?", a: "Yes. pH is −log10 of the hydrogen ion activity." },
    ],
  },
  fugacity: {
    use: [
      "Replaces pressure in high-pressure phase and reaction equilibrium calculations; it is the quantity a process simulator equates when it solves phase equilibrium with an equation of state.",
      "At low pressure fugacity is nearly equal to partial pressure and Raoult's law is enough.",
    ],
    faq: [
      { q: "Why use fugacity?", a: "It lets the phase equilibrium condition for real gases and solutions keep the simple form 'the fugacity of each component is the same in every phase'." },
      { q: "What is its unit?", a: "The same as pressure." },
    ],
  },
  fugacity_coefficient: {
    use: [
      "Expresses the non-ideality of a gas at pressure and corrects the vapour phase in gamma–phi VLE calculations.",
      "If φ is far from 1, equilibrium compositions calculated with the ideal-gas assumption are off.",
    ],
    faq: [
      { q: "How is φ obtained?", a: "From the virial equation, a cubic equation of state such as Peng–Robinson, or a generalised correlation." },
      { q: "What does φ below 1 mean?", a: "Attractive forces dominate, so the effective pressure (fugacity) is lower than the actual pressure." },
    ],
  },
  chemical_potential: {
    use: [
      "The basic quantity for writing phase and chemical equilibrium conditions; practical calculations convert it into fugacity or activity.",
      "Matter moves from the phase of higher chemical potential to the lower one, which explains the direction of evaporation, dissolution and absorption.",
    ],
    faq: [
      { q: "How are chemical potential and fugacity related?", a: "μ = Γ(T) + RT·ln f, so at the same temperature equal fugacities mean equal chemical potentials." },
      { q: "Is it the same as the partial molar Gibbs energy?", a: "Yes. μi is the partial molar Gibbs energy of component i." },
    ],
  },
  phase_rule: {
    use: [
      "Tells how many variables fix the state, which is used for reading steam tables and phase diagrams and for choosing operating variables.",
      "Saturated pure water (C = 1, P = 2) has F = 1, so fixing the pressure fixes the temperature. That is why saturated-steam heating is controlled by pressure.",
    ],
    faq: [
      { q: "How many degrees of freedom does binary VLE have?", a: "F = 2 − 2 + 2 = 2. Fixing temperature and pressure fixes the compositions of both phases." },
      { q: "Is the phase rule the same as a process degrees-of-freedom analysis?", a: "No. The phase rule covers only intensive variables; a process analysis also counts extensive variables such as flows and equipment conditions." },
    ],
  },
  peng_robinson: {
    use: [
      "Widely used for densities, VLE and fugacities in hydrocarbon and gas processes, and one of the standard choices in process simulators.",
      "Systems containing polar or hydrogen-bonding substances such as water and alcohols need modified mixing rules or an activity model alongside.",
    ],
    faq: [
      { q: "What inputs are needed?", a: "Critical temperature, critical pressure and acentric factor of each component, and for mixtures the binary interaction parameters kij." },
      { q: "Should SRK or PR be used?", a: "Both fit hydrocarbon VLE similarly and the choice usually follows company or simulator standards. Where liquid density matters, check against measured values." },
    ],
  },
  van_der_waals: {
    use: [
      "Used to understand the basic structure of an equation of state (attraction and molecular volume corrections); for practical calculations it is not accurate enough, and PR or SRK is used.",
      "Being cubic, it can give three roots at one temperature and pressure; the largest is the vapour molar volume and the smallest the liquid molar volume.",
    ],
    faq: [
      { q: "Does the critical compressibility 3/8 match real fluids?", a: "Most real substances have Zc of about 0.2–0.3, below 3/8 (0.375), which shows the limits of the van der Waals equation." },
      { q: "How are the constants a and b found?", a: "From the critical temperature and pressure with the defining expressions a = 27R²Tc²/(64Pc) and b = RTc/(8Pc)." },
    ],
  },
  virial_equation: {
    use: [
      "A simple correction for gas non-ideality at low to moderate pressure (Z = 1 + BP/RT), often used for vapour-phase fugacity coefficients.",
      "It does not suit high pressures or liquids; use a cubic equation of state there.",
    ],
    faq: [
      { q: "Where does the second virial coefficient B come from?", a: "It is estimated from the critical constants and acentric factor with the Pitzer correlation (B0, B1)." },
      { q: "Up to what pressure can it be used?", a: "The two-term form holds only at low to moderate pressure; check the range of reduced temperature and pressure given in the textbook." },
    ],
  },
  corresponding_states: {
    use: [
      "Estimates the compressibility factor of a gas without property data, from its critical constants and acentric factor only. Used to correct the ideal-gas assumption in high-pressure inventory and release calculations.",
      "The ChemIP 'Compressibility factor · gas density (Pitzer)' calculator uses this correlation.",
    ],
    faq: [
      { q: "Does it fit every substance?", a: "It fits simple non-polar fluids best; errors grow for strongly polar or hydrogen-bonding substances such as water and ammonia." },
      { q: "What are reduced properties?", a: "Temperature and pressure divided by their critical values, T/Tc and P/Pc." },
    ],
  },
  boiling_point: {
    use: [
      "In an open reactor the boiling point is the MTT (maximum temperature for technical reasons) and becomes a barrier that holds the runaway temperature rise (KOSHA GUIDE C-C-30-2026). Under vacuum operation use the boiling point at that pressure.",
      "The ChemIP 'Antoine vapor pressure' and 'Water saturation pressure · boiling point' calculators give boiling points at different pressures.",
    ],
    faq: [
      { q: "How much does the boiling point change with pressure?", a: "It follows the vapour pressure curve. Water boils at 100 °C at 101.325 kPa and at lower temperatures at lower pressures." },
      { q: "Does a mixture have one boiling point?", a: "No. It boils over a range from the bubble point to the dew point." },
    ],
    src: ["KOSHA GUIDE C-C-30-2026"],
  },
  saturation: {
    use: [
      "Used to set heating temperature from steam pressure, or to read the pressure of a liquefied gas container from its temperature. Check with the ChemIP 'Water saturation pressure · boiling point' and 'Saturated steam table' calculators.",
      "When a vessel of saturated liquid is heated by fire, its pressure rises along the saturation curve, which is the starting point for relief valve set pressure and BLEVE hazard review.",
    ],
    faq: [
      { q: "Does the pressure of saturated steam also fix its temperature?", a: "Yes. A pure substance at saturation has one degree of freedom, so fixing the pressure fixes the temperature." },
      { q: "How does superheated steam differ?", a: "It is hotter than the saturation temperature at its pressure, so temperature and pressure must both be given to fix its state." },
    ],
  },
  critical_point: {
    use: [
      "A gas above its critical temperature cannot be liquefied by pressure alone, which decides between compressed and liquefied gas and the choice of storage method.",
      "It is the input to corresponding-states methods and equations of state (PR, SRK) and is entered in the ChemIP 'Compressibility factor · gas density (Pitzer)' calculator.",
    ],
    faq: [
      { q: "What is a supercritical fluid?", a: "A state above both the critical temperature and critical pressure, with no distinction between gas and liquid." },
      { q: "Why are calculations near the critical point difficult?", a: "Properties change steeply there, so equations of state and correlations lose accuracy." },
    ],
  },
  ideal_gas: {
    use: [
      "The basic equation for gas inventory, release quantity, purge gas volume and Nm³ conversion; the ChemIP 'Ideal gas law' calculator computes it.",
      "At high pressure or near the critical point, correct with the compressibility factor Z (PV = ZnRT) using the ChemIP 'Compressibility factor · gas density (Pitzer)' calculator.",
    ],
    faq: [
      { q: "When does the ideal-gas assumption fail?", a: "At high pressure and low temperature, especially at large reduced pressure and reduced temperature near 1." },
      { q: "What is the gas constant R?", a: "8.314 J/(mol·K); convert it to the unit system in use." },
    ],
  },
  k_value: {
    use: [
      "Basic input for flash and distillation calculations; components with K > 1 concentrate in the vapour. Used in the ChemIP 'Bubble point, dew point & flash' calculator.",
      "Raoult's K = Psat/P holds only for ideal systems; non-ideal systems need activity coefficients.",
    ],
    faq: [
      { q: "What does the K value depend on?", a: "Temperature and pressure, and in non-ideal systems also composition." },
      { q: "How is it related to relative volatility?", a: "α12 = K1/K2." },
    ],
  },
  flash_vle: {
    use: [
      "Used to design a flash drum downstream of a letdown valve and to check the instantaneous vapour fraction of a liquefied gas release. The ChemIP 'Bubble point, dew point & flash' calculator solves the Rachford–Rice equation.",
      "A feed below its bubble point is all liquid and above its dew point all vapour, so check the region before calculating.",
    ],
    faq: [
      { q: "How do isothermal and adiabatic flashes differ?", a: "An isothermal flash fixes the outlet temperature; an adiabatic flash conserves enthalpy and finds the outlet temperature as well." },
      { q: "What is the Rachford–Rice equation?", a: "Σ zi(Ki − 1)/[1 + (V/F)(Ki − 1)] = 0, solved for the vapour fraction V/F." },
    ],
  },

  /* -- (4) thermodynamics basics -- */
  enthalpy: {
    use: [
      "The basic quantity for heat exchanger duty, reactor energy balances and steam consumption; used in the ChemIP 'Sensible heat duty' and 'Steam tables' calculators.",
      "Enthalpy values depend on the reference state, so do not mix values from different tables or programs; only differences (Δh) are meaningful.",
    ],
    faq: [
      { q: "How are sensible and latent heat separated?", a: "The part with a temperature change is sensible heat (∫cp dT), the phase-change part is latent heat; the total enthalpy change is their sum." },
      { q: "What happens to enthalpy across a throttling valve?", a: "For adiabatic throttling with no work, enthalpy is unchanged (isenthalpic)." },
    ],
  },
  internal_energy: {
    use: [
      "Used for heat balances of closed (constant-volume) vessels. Heating a closed vessel puts the heat into internal energy and raises the pressure.",
      "Flow systems use enthalpy instead of internal energy.",
    ],
    faq: [
      { q: "When is U used and when H?", a: "U for constant-volume processes in closed systems, H for flow systems and constant-pressure processes." },
      { q: "Does the U of an ideal gas depend on pressure?", a: "No. The internal energy of an ideal gas depends on temperature only." },
    ],
  },
  cp: {
    use: [
      "A basic property in sensible heat (Q = ṁ·cp·ΔT), adiabatic temperature rise (ΔTad = Q′r/cp′) and TMRad. Used or estimated in the ChemIP 'Sensible heat duty' and 'Joback group-contribution estimate' calculators.",
      "Organic solvents often have a lower specific heat than water (about 4.18 kJ/(kg·K)), so using the water value understates the adiabatic temperature rise.",
    ],
    faq: [
      { q: "When must cp and cv be distinguished?", a: "For gases the difference is large (for an ideal gas on a molar basis cp − cv = R): cp for constant-pressure processes, cv for heating in a closed rigid vessel. For liquids and solids they are nearly equal." },
      { q: "How is the cp of a mixture estimated?", a: "As a mass-fraction weighted average; use measured values where accuracy matters." },
    ],
  },
  latent_heat: {
    use: [
      "Used for evaporator and condenser duties, steam consumption, evaporation from liquefied gas releases, and liquid boil-off in a fire-exposed vessel (relief valve sizing).",
      "In an open reactor, boiling (evaporative cooling) can be the barrier that holds a runaway; the heat it can remove is the heat of vaporisation times the vapour rate.",
    ],
    faq: [
      { q: "What if the heat of vaporisation is unknown?", a: "At the normal boiling point estimate it with Trouton's rule, and move it to other temperatures with the Watson correlation. The result is approximate." },
      { q: "Why is it zero at the critical point?", a: "Because liquid and vapour can no longer be distinguished there." },
    ],
  },
  heat_of_formation: {
    use: [
      "The basic data for calculating heats of reaction and combustion with Hess's law. Endothermic compounds with a large positive enthalpy of formation (acetylene, for example) release heat on decomposition, a clue to reactivity hazards.",
      "Without data the ChemIP 'Joback group-contribution estimate' calculator gives an estimate, but with errors; it is for screening.",
    ],
    faq: [
      { q: "Why is the enthalpy of formation of an element zero?", a: "It is the chosen reference. Only the most stable form at the standard state (graphite, gaseous O2 and so on) is zero." },
      { q: "Do gas and liquid values differ?", a: "Yes, by the heat of vaporisation, so use the value that matches the state in the reaction equation." },
    ],
  },
  hess_law: {
    use: [
      "Calculates heats of reaction that are hard to measure directly from enthalpies of formation or heats of combustion.",
      "It is also used to estimate heats of decomposition, but that requires assuming the decomposition products, so thermal risk assessment confirms with measurements such as DSC.",
    ],
    faq: [
      { q: "How is a heat of reaction obtained from heats of combustion?", a: "ΔHr = Σ(heats of combustion of reactants) − Σ(heats of combustion of products), each times its stoichiometric coefficient, with care over signs." },
      { q: "Why is the heat of reaction the same by any path?", a: "Because enthalpy is a state function." },
    ],
  },
  entropy: {
    use: [
      "Isentropic efficiency is used to rate turbines, compressors and pumps; used in the ChemIP 'Steam tables' and 'Compressor power · discharge temperature' calculators.",
      "Entropy generation measures irreversibility (losses) and helps locate the biggest losses in energy-saving studies.",
    ],
    faq: [
      { q: "Is entropy constant in an adiabatic process?", a: "Only in a reversible adiabatic process. Real adiabatic processes are irreversible and entropy increases." },
      { q: "What is its unit?", a: "kJ/(kg·K) or J/(mol·K)." },
    ],
  },
  gibbs_energy: {
    use: [
      "Judges whether a reaction is thermodynamically possible and what its equilibrium conversion is (ΔG° = −RT·ln K).",
      "A negative ΔG does not mean a fast reaction. Thermal risk assessment keeps in mind that a decomposition slow at ambient temperature can become fast at high temperature.",
    ],
    faq: [
      { q: "If ΔG° is positive, does the reaction not occur at all?", a: "No. The equilibrium constant is small, so equilibrium conversion is low; the reaction can still be driven, for example by removing product." },
      { q: "How do ΔG and ΔG° differ?", a: "ΔG° refers to standard states; at the actual composition ΔG = ΔG° + RT·ln Q decides the direction." },
    ],
  },
  helmholtz_energy: {
    use: [
      "The basic function from which other properties are derived in equations of state; the high-accuracy formulations for water and steam (IAPWS) are written in Helmholtz-energy form.",
      "Used as the equilibrium criterion at constant temperature and volume.",
    ],
    faq: [
      { q: "When is it used instead of the Gibbs energy?", a: "G at constant temperature and pressure, A at constant temperature and volume." },
      { q: "How is it related to maximum work?", a: "In an isothermal reversible process the maximum work the system can do is −ΔA." },
    ],
  },
  equilibrium_constant: {
    use: [
      "Used for equilibrium conversion and choosing reaction conditions. The ChemIP 'Reaction engineering' calculator uses K and the van't Hoff equation to show where the adiabatic line meets the equilibrium curve.",
      "K depends on temperature only, so changes in pressure or composition change the equilibrium composition, not K.",
    ],
    faq: [
      { q: "How do Kp and Kc differ?", a: "They are based on partial pressures and on concentrations; for ideal gases Kp = Kc·(RT)^Δn." },
      { q: "How is K found from ΔG°?", a: "K = exp(−ΔG°/RT)." },
    ],
  },
  vant_hoff: {
    use: [
      "Gives K at another temperature from K at one temperature, showing how equilibrium conversion changes with temperature.",
      "Plotting ln K against 1/T for several temperatures gives the standard heat of reaction from the slope.",
    ],
    faq: [
      { q: "What happens to K of an exothermic reaction when temperature rises?", a: "It decreases, so a reversible exothermic reaction has a lower equilibrium conversion at high temperature." },
      { q: "What if ΔH° varies with temperature?", a: "Over a wide range, integrate with ΔCp taken into account." },
    ],
  },
  le_chatelier_principle: {
    use: [
      "Used to choose operating conditions that raise equilibrium conversion (temperature, pressure, excess reactant, product removal).",
      "For a reversible exothermic reaction a higher temperature speeds the reaction but lowers equilibrium conversion, so there is an optimum temperature between them.",
    ],
    faq: [
      { q: "What does adding inert gas at constant pressure do?", a: "It lowers the partial pressures of the reacting species, shifting the equilibrium towards more moles of gas." },
      { q: "Does a catalyst shift the equilibrium?", a: "No. It only changes how fast equilibrium is reached." },
    ],
  },
  zeroth_law: {
    use: [
      "The basis for measuring temperature with thermometers and thermocouples. The sensor must reach thermal equilibrium with the medium to read correctly, so a thermometer in a thermowell responds with a lag.",
      "That lag becomes a time constant and dead time in the control loop and affects reactor temperature control and high-temperature alarms.",
    ],
    faq: [
      { q: "How does the zeroth law matter in practice?", a: "It is the principle of temperature measurement, and the time a sensor needs to reach equilibrium is its measurement lag." },
      { q: "What is thermal equilibrium?", a: "The state in which no more heat flows between two systems; their temperatures are equal." },
    ],
  },
  first_law: {
    use: [
      "The basis of every energy balance, such as reactor cooling, heat exchangers and steam consumption. Fix the sign convention for heat and work before calculating.",
      "For steady flow with small kinetic and potential energy changes it simplifies to ΔH = Q + Ws.",
    ],
    faq: [
      { q: "Do sign conventions differ between textbooks?", a: "Yes. Smith–Van Ness takes work done on the system as positive, ΔU = Q + W; some textbooks take work done by the system as positive, ΔU = Q − W." },
      { q: "How is a reactor cooling load set up?", a: "As an energy balance such as heat of reaction + agitator power − heat used to warm the contents = heat removed by cooling." },
    ],
  },
  second_law: {
    use: [
      "The basis for the maximum efficiency of heat engines and refrigerators (Carnot) and for assessing energy quality (exergy).",
      "Heat does not flow by itself from cold to hot, so cooling below ambient needs a refrigerator (work).",
    ],
    faq: [
      { q: "Can entropy ever decrease?", a: "A system's entropy can fall when it rejects heat, but the sum for system and surroundings does not decrease." },
      { q: "How do the Kelvin–Planck and Clausius statements differ?", a: "They state the same law from the heat-engine side and the heat-flow side; if one fails, so does the other." },
    ],
  },
  third_law: {
    use: [
      "Provides the reference for absolute entropy tables, so standard entropies can be used to calculate ΔS° and ΔG° of reactions.",
      "In practice it is used indirectly whenever S° values from thermodynamic tables are used.",
    ],
    faq: [
      { q: "Why does entropy have absolute values?", a: "Because the third law sets the entropy of a perfect crystal at 0 K to zero. Enthalpy has no such reference, so enthalpies of formation are used." },
      { q: "Can absolute zero be reached?", a: "Not in a finite number of steps." },
    ],
  },
  joule_thomson: {
    use: [
      "When high-pressure gas is let down through a control or relief valve, a large temperature drop can cause icing, hydrates and low-temperature embrittlement of piping. The minimum temperature is checked when selecting materials for relief systems.",
      "Letting down liquefied gases such as LPG or CO2 cools even more, because flash evaporation adds to the Joule–Thomson effect.",
    ],
    faq: [
      { q: "How is the temperature after letdown found?", a: "Find the enthalpy at the inlet temperature and pressure, then the temperature at the outlet pressure with the same enthalpy. In the ChemIP 'Real-fluid properties' calculator the state can be given as 'P, h'." },
      { q: "Does an ideal gas cool on letdown?", a: "No. For an ideal gas μJT = 0 and throttling does not change its temperature; the cooling comes from real-gas non-ideality." },
    ],
  },
  inversion_temperature: {
    use: [
      "For hydrogen and helium, room temperature is above the inversion temperature, so throttling warms them slightly. Reviews of high-pressure hydrogen letdown or leaks should not assume cooling.",
      "For most hydrocarbons and nitrogen, room temperature is below the inversion temperature and they cool on letdown.",
    ],
    faq: [
      { q: "Why does hydrogen heat up on letdown?", a: "Room temperature is above hydrogen's maximum inversion temperature, so its Joule–Thomson coefficient is negative." },
      { q: "Does the inversion temperature depend on pressure?", a: "Yes, it forms an inversion curve; the value usually quoted is the maximum inversion temperature in the low-pressure limit." },
    ],
  },
  carnot_cycle: {
    use: [
      "Gives the theoretical upper limit of heat-engine and refrigerator efficiency between two temperatures, used to check whether a design efficiency is plausible.",
      "Always use absolute temperature (K).",
    ],
    faq: [
      { q: "What is the Carnot efficiency between 300 °C and 30 °C?", a: "η = 1 − 303.15/573.15 ≈ 0.47, about 47 %." },
      { q: "Why do real engines fall short of Carnot efficiency?", a: "Because of irreversibilities such as friction and heat transfer across finite temperature differences." },
    ],
  },
  rankine_cycle: {
    use: [
      "Used to review the efficiency of steam boiler and turbine systems; basic to plant utility design (steam raising, on-site power).",
      "The ChemIP 'Steam tables (IAPWS-IF97) · T–s · Mollier chart' calculator gives enthalpy and entropy at each state point.",
    ],
    faq: [
      { q: "In what order is the efficiency calculated?", a: "Find h at each point from steam tables and compute η = (turbine work − pump work)/boiler heat input." },
      { q: "Why is low turbine exhaust quality a problem?", a: "The moisture erodes turbine blades, so superheat is raised or reheat is used." },
    ],
  },
  refrigeration_cycle: {
    use: [
      "Used for refrigerator and chiller performance and refrigerant selection. Where reactor cooling relies on a chiller, a chiller trip is an initiating cause of the cooling-failure scenario.",
      "The ChemIP 'Real-fluid properties & refrigerant p-h chart (CoolProp)' calculator shows the cycle state points and COP.",
    ],
    faq: [
      { q: "Why is the expansion valve process isenthalpic?", a: "It is a throttling process with no work or heat exchange, so enthalpy is conserved." },
      { q: "What safety aspects matter in choosing a refrigerant?", a: "Both toxicity and flammability; the ASHRAE 34 safety groups (toxicity A or B, flammability 1, 2L, 2 or 3) are the reference." },
    ],
  },
  cop: {
    use: [
      "Compares the energy efficiency of refrigerators and heat pumps. COP falls as the evaporating temperature drops and the condensing temperature rises.",
      "The Carnot COP is the theoretical upper limit; real COPs are lower.",
    ],
    faq: [
      { q: "What does a COP of 3 mean?", a: "1 kW of input power moves 3 kW of heat." },
      { q: "How are heat-pump and refrigeration COP related?", a: "For the same cycle, COP_heat pump = COP_refrigeration + 1." },
    ],
  },

  /* -- (5) control terms from the calculators (category thermo) -- */
  tuning_rules: {
    use: [
      "After a step test gives a process model (K, τ, θ), a rule sets initial values of Kc, τI and τD. The ChemIP 'PID tuning (ZN · Cohen–Coon · IMC · SIMC · ITAE)' calculator compares several rules in one table.",
      "Ziegler–Nichols and Cohen–Coon aim at quarter decay and are aggressive; IMC and SIMC set speed and robustness with a closed-loop time constant. Rule values are a starting point and are fine-tuned in the field.",
      "A common mistake is to copy values without checking the controller form (ideal, series, parallel) and units (%/% gain, minutes or seconds, integral time or repeats/min).",
    ],
    faq: [
      { q: "Which tuning rule should be used?", a: "To limit oscillation while choosing the speed, rules with a single closed-loop time constant such as IMC and SIMC are easy to handle. If dead time exceeds the time constant, every rule hits a performance limit." },
      { q: "What should be checked after tuning?", a: "Overshoot, settling time and valve movement for both setpoint changes and disturbances. The ChemIP 'Closed-loop simulation' calculator compares them." },
    ],
  },
  ultimate_gain: {
    use: [
      "Input to the Ziegler–Nichols ultimate-sensitivity method. Driving a real process into sustained oscillation can be dangerous, so Ku is often calculated from a step-response model or found with an amplitude-limited relay test.",
      "The gain margin at the current gain Kc is Ku/Kc, so it is also used to judge robustness.",
    ],
    faq: [
      { q: "Can Ku be found directly on the plant?", a: "Avoid it on loops where oscillation is hazardous, such as reactor temperature or pressure. Use a model-based calculation or an amplitude-limited relay test." },
      { q: "How is Ku calculated?", a: "It is the reciprocal of the process amplitude ratio at the frequency where the open-loop phase reaches −180°. The Routh and Bode tools of the ChemIP 'Transfer-function tools' calculator check it." },
    ],
  },
  ultimate_period: {
    use: [
      "With Ku, the input to Ziegler–Nichols rules and the reference time for integral and derivative times (PI: τI = Pu/1.2; PID: τI = Pu/2, τD = Pu/8).",
      "Pu measures loop speed; it is longer for processes with more dead time.",
    ],
    faq: [
      { q: "How are Pu and ωu related?", a: "Pu = 2π/ωu." },
      { q: "How is Pu obtained from a relay test?", a: "The period of the sustained oscillation produced by the relay is used as an estimate of Pu." },
    ],
  },
  closed_loop_tc: {
    use: [
      "The single tuning knob of IMC and SIMC that sets the desired response speed. A small value is fast but sensitive to model error and noise; a large value is slow but robust.",
      "Skogestad's SIMC recommends τc = θ as a fast yet robust choice, and the ChemIP 'PID tuning' calculator uses this value when the field is left blank.",
    ],
    faq: [
      { q: "What if τc is set below the dead time?", a: "In theory the loop is faster, but with model error it easily oscillates or becomes unstable." },
      { q: "Can it be used for integrating processes such as level?", a: "SIMC has separate formulas for integrating processes that use the same τc knob." },
    ],
    src: ["Skogestad (2003) J. Process Control 13, 291–309"],
  },
  two_point_fit: {
    use: [
      "Quickly fits a first-order-plus-dead-time (FOPDT) model to a step-test record, producing the inputs (K, τ, θ) for tuning rules; computed in the ChemIP 'PID tuning' calculator.",
      "Another disturbance during the test, or a step too small to rise above the noise, spoils the fit. Change one input at a time with the controller in manual.",
    ],
    faq: [
      { q: "Why 28.3 % and 63.2 %?", a: "For an FOPDT response these points fall at t = θ + τ/3 and t = θ + τ, giving two equations that solve for τ and θ." },
      { q: "How is the process gain K found?", a: "Divide the final change of the output by the size of the input step." },
    ],
  },
  iae: {
    use: [
      "A performance index for comparing tunings by number. The ChemIP 'Closed-loop simulation' calculator reports IAE for a setpoint change and for a load disturbance.",
      "IAE alone can favour tunings that move the valve violently, so look at manipulated-variable movement as well.",
    ],
    faq: [
      { q: "How do IAE, ISE and ITAE differ?", a: "ISE weights large errors more heavily; ITAE weights errors that persist late in time more heavily." },
      { q: "What is the unit of IAE?", a: "The error unit times time." },
    ],
  },
  rhp_roots: {
    use: [
      "If the closed-loop characteristic equation has a right-half-plane root, the response diverges. A Routh array counts them without solving for the roots (ChemIP 'Transfer-function tools').",
      "Some processes, such as an exothermic CSTR, can be open-loop unstable; then the operating point cannot be held without a controller.",
    ],
    faq: [
      { q: "What if a root lies on the imaginary axis?", a: "The response is a sustained undamped oscillation, the stability limit (the ultimate-gain condition)." },
      { q: "Can Routh be used with dead time?", a: "Only after converting it to a polynomial with a Padé approximation, which introduces approximation error." },
    ],
  },
  crossover_freq: {
    use: [
      "The reference frequencies for reading gain and phase margins on a Bode plot. The higher the gain crossover frequency, the faster the closed-loop response.",
      "Ku and Pu are obtained at the phase crossover frequency ωu, which links it to Ziegler–Nichols tuning.",
    ],
    faq: [
      { q: "Which crossover frequency is lower?", a: "In an ordinary stable loop with positive gain and phase margins, the gain crossover frequency is below the phase crossover frequency." },
      { q: "Where can they be seen in ChemIP?", a: "The Bode tool of the 'Transfer-function tools' calculator shows the crossover frequencies together with the gain and phase margins." },
    ],
  },

  /* -- (6) regulatory applicability checker terms (apl_*); since 2026-12-06 their category is psm or reg, but the notes stay here
     (glossaryGuide searches every file). oscillation_period in (11) is likewise category control -- */
  apl_psm_quantity: {
    use: [
      "The ChemIP 'Regulatory applicability checker' compares a substance whose CAS is listed in Annex 13 with that row's threshold; for an unlisted substance it uses the MSDS flash point or flammable limits to decide whether it is a flammable gas or liquid (items 1 and 2) and compares with that threshold.",
      "Only flammable gases and liquids have separate thresholds for manufacturing or handling (5,000 kg) and storage (200,000 kg); every other substance has one value. The checker counts a row as handling when its facility is a manufacturing or general handling facility and as storage otherwise.",
      "The quantity compared is the most that can be made, handled or stored in one day (note 5). Entering average inventory or monthly use understates the result.",
    ],
    faq: [
      { q: "Is a substance with a stated concentration counted as the whole mixture?", a: "Note 6 only says the stated concentration is the basis, so readings differ. The checker counts the whole mixture at or above that concentration, also computes R with the amount converted to the stated concentration, and marks the result 'check' when the two readings disagree." },
      { q: "Below the threshold, is a process safety report never needed?", a: "Sites in the industries listed in Article 43(1) of the Decree (crude oil refining, nitrogen fertiliser manufacture and others) are covered regardless of quantity. The checker has an industry field for this." },
    ],
    src: ["OSH Act Enforcement Decree, Art. 43 and Annex 13, notes 1, 3, 5, 6", "ChemIP apl_psm_data.jsx (transcription of Annex 13, version in force 2026-08-01)"],
  },
  apl_psm_r: {
    use: [
      "C/T is computed for each substance (row of Annex 13) and summed; at 1 or more the equipment is hazardous equipment (note 7). Several substances each below their threshold can together bring a site in.",
      "The ChemIP 'Regulatory applicability checker' merges rows of the same substance and, for flammable gases and liquids, uses the larger of the handling and storage C/T. The C/T column of the result table shows which substance drives R.",
    ],
    faq: [
      { q: "How should an R close to 1, such as 0.9, be read?", a: "The verdict is 'does not apply', but a small rise in the maximum daily quantity from expansion or stock changes pushes it past 1. Recalculate whenever equipment changes." },
      { q: "Are the Chemicals Control Act quantities summed the same way?", a: "No. Those quantities are compared substance by substance. The only exception is a site with storage facilities only, all below the lowest quantity, where Σ Q / lowest quantity is checked (NICS notice, Annex 4, item 3(c))." },
    ],
    src: ["OSH Act Enforcement Decree, Annex 13, note 7", "NICS notice on prescribed quantities, Annex 4"],
  },
  apl_cca_quantity: {
    use: [
      "The ChemIP 'Regulatory applicability checker' looks up the CAS in Annex 3 (accident precaution substances) of the notice first and Annex 2 otherwise, takes the lowest, lower and upper quantities, converts the site's maximum holding to tonnes and decides the band.",
      "The same substance can have different values by physical state: a solution that is liquid at ambient conditions uses the solution value, and a substance handled as liquid or solid uses the low-dispersion value. Choosing the wrong state changes the band.",
      "A mixture at or above the concentration criterion is counted as the whole mixture (notice Annex 4, note 2). Entering the pure-substance equivalent understates the result.",
    ],
    faq: [
      { q: "What does each of the three quantities decide?", a: "At or above the lower quantity a chemical accident prevention plan is required; at or above the upper quantity the site has a major handling facility (tier 1). At or above the lowest quantity no plan is required, but periodic inspection and business notification apply." },
      { q: "Which value is used when one CAS has several entries in the notice?", a: "When there are several entries, such as the concentration bands of nitric acid, the checker uses the smallest quantity (conservative) and flags it. Confirm the actual entry by name in the notice." },
    ],
    src: ["NICS notice on prescribed quantities, Annexes 2, 3 and 4", "Chemicals Control Act Enforcement Rule, Arts. 19, 23 and 27"],
  },
  apl_cca_tier: {
    use: [
      "The tier sets what the chemical accident prevention plan must contain and how often handling facilities are inspected. Tier 2 sites may leave out the off-site emergency response plan.",
      "The ChemIP 'Regulatory applicability checker' takes the highest band among substances as the site tier. One substance at or above its upper quantity makes the site tier 1.",
    ],
    faq: [
      { q: "What are the inspection intervals?", a: "In the checker's data: tier 1 with risk grade A every year, grades B and C every 2 years, tier 2 every 3 years, other sites at or above the lowest quantity every 4 years; sites below the lowest quantity are not subject to periodic inspection (Enforcement Rule, Art. 23)." },
      { q: "Are the off-site risk assessment and risk management plan still separate?", a: "Since April 2021 they have been merged into the single chemical accident prevention plan." },
    ],
    src: ["Chemicals Control Act Enforcement Rule, Annex 4, note 2 and Art. 23", "ChemIP apl_cca_data.jsx"],
  },
  apl_max_holding: {
    use: [
      "This is the quantity column of the checker's inventory table: the sum, over all manufacturing, use, storage and holding facilities on site, of the most that can be present at any one moment. It is not annual use or average stock.",
      "A storage tank counts as design capacity × relative density at ambient temperature (notice Annex 4, item 3(a)). The 'Dike capacity and maximum-holding helper' in the ChemIP checker gives tonnes directly from m³ and relative density.",
      "Quantities in L or m³ are converted to kg with the density column or the MSDS section 9 relative density; with no density the checker returns 'check'.",
    ],
    faq: [
      { q: "Is it the same quantity as the one compared with the PSM threshold?", a: "No. PSM uses the most that can be made, handled or stored in one day (Annex 13, note 5); the Chemicals Control Act uses the sum of what can be present at any one moment. The checker uses one column for both, so check separately when the two definitions differ much." },
      { q: "A tank is always kept half full. Must it be counted at design capacity?", a: "Annex 4 of the notice counts storage tanks at design capacity. Whether a lowered operating limit is accepted is a question for the competent authority." },
    ],
    src: ["NICS notice on prescribed quantities, Art. 2(2) and Annex 4, item 3(a)", "OSH Act Enforcement Decree, Annex 13, note 5"],
  },
  apl_physical_state: {
    use: [
      "In the ChemIP 'Regulatory applicability checker' the physical state changes all three verdicts: PSM treats anhydrous substances and aqueous solutions as different rows (for example ammonia, item 6, and aqueous ammonia), the Chemicals Control Act uses solution or low-dispersion values, and gas rows are tested against the flammable limits for flammable gas.",
      "Choose the state in which that facility handles the substance, not the state of the raw material. If the same substance is used both as gas and as solution, enter separate rows.",
    ],
    faq: [
      { q: "What happens if hydrochloric acid is entered as 'liquid'?", a: "PSM then matches the anhydrous hydrogen chloride row of the same CAS (item 13, 10,000 kg), which is stricter than the hydrochloric acid row (item 49, 20,000 kg). For a solution in water choose 'aqueous solution'." },
      { q: "What should be chosen for a slurry or paste?", a: "The choices are only gas, liquid, solid and aqueous solution, so pick the closest and check the matched row against the annex or notice text." },
    ],
    src: ["OSH Act Enforcement Decree, Annex 13, items 13 and 49, note 1", "NICS notice on prescribed quantities, Annex 2, general criteria (b) and (c)"],
  },
  apl_facility_type: {
    use: [
      "The checker's facility column is the Dangerous Substances Act class of facility (manufacturing, general handling, outdoor tank, indoor tank, underground tank, indoor storage, outdoor storage). Rows with the same value are treated as one place and their multiples are added (Act, Art. 5(5)).",
      "The same column feeds PSM and the Chemicals Control Act. PSM counts manufacturing and general handling facilities as handling and the rest as storage; the Chemicals Control Act applies the Σ Q / lowest quantity exception only to sites with indoor or outdoor storage facilities alone.",
    ],
    faq: [
      { q: "What if there are really two separate outdoor tank storage facilities?", a: "The checker adds all rows with the same value as one place, so separate places must be calculated separately for the permit, safety manager and prevention-rule verdicts to be right." },
      { q: "Do the prevention-rule thresholds differ by facility?", a: "Yes. In the checker's data: 10 times for manufacturing and general handling facilities, 100 times for outdoor storage, 150 times for indoor storage and 200 times for outdoor tank storage (Decree, Art. 15(1))." },
    ],
    src: ["Dangerous Substances Act, Art. 5(5)", "Dangerous Substances Act Decree, Annexes 2–3 and Art. 15", "ChemIP apl_hazmat_data.jsx"],
  },
  apl_multiple: {
    use: [
      "A sum of multiples of 1 or more makes the facility subject to an installation permit; below 1, provincial ordinances apply. The ChemIP 'Regulatory applicability checker' carries the per-facility sum on to the safety manager qualification, prevention rules and periodic inspection.",
      "Class 4 uses litres and the other classes kilograms, so a liquid entered in kg is converted with its density. Water-insoluble and water-soluble items differ by a factor of two (for example Class I petroleum 200 L and 400 L), so check the wording of MSDS section 15.",
    ],
    faq: [
      { q: "When does the checker add 'check'?", a: "When water solubility is not stated, or the value depends on a test such as the Class 5 type, it counts the smaller designated quantity and flags it. Items with a relative density condition, such as nitric acid, are left out of the sum and shown separately." },
      { q: "Is the in-house fire brigade requirement also based on multiples?", a: "Yes. When the Class 4 multiples of manufacturing and general handling facilities add up to 3,000 or more, an in-house fire brigade is required; the checker shows the number of chemical fire engines and crew (Decree, Art. 18 and Annex 8)." },
    ],
    src: ["Dangerous Substances Act, Arts. 5(5) and 6", "Dangerous Substances Act Decree, Annex 1, Art. 18 and Annex 8"],
  },
  apl_dike_capacity: {
    use: [
      "The 'Dike capacity and maximum-holding helper' of the ChemIP checker requires 110 % of the largest tank for outdoor tank storage of flammable liquids, 100 % for non-flammable liquids, and 50 % of the largest plus 10 % of the rest for outdoor handling tanks of a manufacturing facility.",
      "Effective capacity is the dike's internal volume minus the parts of other tanks below the dike height, foundations, partition walls and pipework. Floor area × height alone overstates it.",
    ],
    faq: [
      { q: "Do Chemicals Control Act retaining walls use the same ratios?", a: "Those ratios are set by the notice on installation and management of hazardous chemical handling facilities; the checker does not calculate them and marks them 'check'." },
      { q: "Does 'at or above required capacity' mean the dike complies?", a: "It is for reference only. Other requirements such as height, area and tank spacing also apply, so confirm against the rule text and the design drawings." },
    ],
    src: ["Dangerous Substances Act Enforcement Rule, Annex 6 IX 1(a) and 2", "Dangerous Substances Act Enforcement Rule, Annex 4 IX 1(b)"],
  },

  /* -- (7) process economics (ec_*) -- */
  ec_npv: {
    use: [
      "In the NPV and IRR mode of the ChemIP 'Process economics' calculator, net cash flows entered by year from year 0 (investment) give NPV, IRR, simple and discounted payback and the equivalent annual value together.",
      "When comparing alternatives use the same discount rate and period. If lifetimes differ, compare the equivalent annual value (NPV × CRF) instead of NPV.",
    ],
    faq: [
      { q: "Are tax and depreciation included?", a: "The calculator discounts the cash flows as entered. Enter after-tax cash flows in the table." },
      { q: "How is a year with no cash flow entered?", a: "Blank rows are skipped, so enter 0 for that year or the following years shift." },
    ],
    src: ["Turton et al. (2018) Ch. 10", "ChemIP calc_economics.jsx"],
  },
  ec_irr: {
    use: [
      "IRR is compared with the company's target rate of return (discount rate) as a first screen for investment. For projects of different size a higher IRR does not guarantee a larger NPV, so look at NPV as well.",
      "The ChemIP 'Process economics' calculator searches for IRR between −99 % and 1000 % and warns that several IRRs may exist when the cash-flow sign changes more than once.",
    ],
    faq: [
      { q: "When is no IRR found?", a: "If all cash flows are positive or all negative, no discount rate makes NPV zero. It can also fall outside the search range when the investment is not recovered within the period." },
      { q: "What if there is a large decommissioning cost in the last year?", a: "The sign changes again and two IRRs can appear, so decide on NPV." },
    ],
    src: ["Turton et al. (2018) Ch. 10", "ChemIP calc_economics.jsx"],
  },
  ec_payback: {
    use: [
      "A simple measure of how many years it takes to get the investment back, often used for improvement projects (energy saving etc.) that must pay back quickly. The ChemIP 'Process economics' calculator finds when cumulative cash flow reaches zero, interpolating linearly within the year.",
      "It ignores cash flows after payback, so judge profitability together with NPV and IRR.",
    ],
    faq: [
      { q: "Simple or discounted payback?", a: "Discounted payback reflects the time value of money and is longer. The gap grows with a higher discount rate or a longer period." },
      { q: "What if no payback is given?", a: "Cumulative cash flow does not reach zero within the analysis period. The calculator shows a warning." },
    ],
  },
  ec_discount_rate: {
    use: [
      "NPV and discounted payback are sensitive to the discount rate. Use the company's cost of capital or target return, and run a higher rate as a sensitivity for risky projects.",
      "Pair real (inflation-free) cash flows with a real rate and nominal cash flows with a nominal rate.",
    ],
    faq: [
      { q: "Is the calculator's default of 10 %/yr a recommendation?", a: "No. It is an example input. Enter your company's value." },
      { q: "Does changing the discount rate change IRR?", a: "No. IRR depends only on the cash flows; the discount rate is the benchmark it is compared with." },
    ],
  },
  ec_capacity_exponent: {
    use: [
      "Used as C₂ = C₁(S₂/S₁)ⁿ to move the cost of existing equipment or a plant to another capacity. The ChemIP 'Process economics' calculator defaults to 0.6 when the exponent is unknown and notes typical values of 0.4–0.9 by equipment.",
      "The calculator warns when the capacity ratio exceeds 10. Beyond that range the equipment type or number of units changes and the rule no longer holds.",
    ],
    faq: [
      { q: "With n = 0.6, what does doubling capacity cost?", a: "2^0.6 ≈ 1.52 times as much. Cost per unit capacity falls by about 24 %." },
      { q: "Must both capacities use the same unit?", a: "Yes. Enter S₁ and S₂ in the same unit of the size that drives cost (flow, volume, area, power etc.)." },
    ],
    src: ["Williams (1947) Chem. Eng. 54(12)", "Turton et al. (2018) Ch. 7"],
  },
  ec_cost_index: {
    use: [
      "Moves an old estimate or unit price to today's level as C_now = C_then × I_now/I_then. In the cost-index mode of the ChemIP 'Process economics' calculator, enter values such as the CEPCI directly or choose a US BLS PPI series.",
      "The CEPCI is paid content and is not included in ChemIP. Use values from one index series only, from your textbook or subscription.",
    ],
    faq: [
      { q: "In what order are the capacity exponent and cost index applied?", a: "Either order gives the same result. Just make sure both corrections are applied." },
      { q: "Can very old estimates be escalated?", a: "The longer the span, the larger the error from technology and code changes. The calculator warns when PPI escalation spans more than 10 years." },
    ],
    src: ["Turton et al. (2018) Ch. 7", "ChemIP calc_economics.jsx"],
  },
  ec_ppi: {
    use: [
      "A public proxy for equipment price changes when the CEPCI is not available. The ChemIP 'Process economics' calculator includes annual-average BLS PPI series, so choosing the years gives the index ratio.",
      "One PPI series reflects equipment manufacturing prices only, without installation and labour. The calculator warns that it is only a proxy for total plant cost.",
    ],
    faq: [
      { q: "Can it be used for costs in Korea?", a: "It tracks US producer prices and may differ from domestic price movements. Compare domestic estimates with a domestic price index or recent actual unit prices." },
      { q: "What is the latest year available?", a: "Only annual averages up to the date the data were retrieved are included; the range of the year fields shows that limit." },
    ],
    src: ["U.S. Bureau of Labor Statistics, Producer Price Index", "ChemIP calc_economics_ppi.jsx"],
  },

  /* -- (8) units, quantities and concentration -- */
  unit_conversion: {
    use: [
      "MSDSs, design documents and foreign data use different units, so align them before entering a calculator. The ChemIP 'Engineering unit converter' shows pressure, temperature, flow, energy, power, heat flux and more in many units at once.",
      "Temperature and gauge pressure need a zero-point shift as well as a scale factor. Temperature differences convert separately: 1 K = 1 °C = 1.8 °F.",
    ],
    faq: [
      { q: "Why do kcal values differ slightly between sources?", a: "The International Table calorie (4.1868 J) and the thermochemical calorie (4.184 J) differ by 0.06 %. The ChemIP converter uses the International Table value." },
      { q: "Are kgf/cm² and bar the same?", a: "Close but not equal: 1 kgf/cm² = 0.980 665 bar." },
    ],
    src: ["NIST SP 811 (2008) Appendix B", "ChemIP calc_units.jsx"],
  },
  atmospheric_pressure: {
    use: [
      "The zero point for converting gauge to absolute pressure. The ChemIP 'Engineering unit converter' accepts the local atmospheric pressure; the default is the sea-level standard of 101.325 kPa.",
      "Steam tables, equations of state and boiling point calculations use absolute pressure. At altitude the lower atmospheric pressure changes boiling points and vacuum equipment performance.",
    ],
    faq: [
      { q: "Should weather-related changes in atmospheric pressure be considered?", a: "They are usually within a few kPa, so ordinary process calculations use the standard value. Use a local measurement only where the difference changes the result, as in low-pressure measurement or vacuum service." },
      { q: "What if a gauge pressure is entered in the ChemIP steam tables?", a: "The steam calculator takes absolute pressure, so add the atmospheric pressure (about 0.101 MPa) first." },
    ],
  },
  mass_quantity: {
    use: [
      "The basis for comparing legal quantities (PSM thresholds in kg, Chemicals Control Act quantities in t) and for mass balances. The ChemIP 'Engineering unit converter' converts kg, t, lb and short tons.",
      "A 'ton' can differ by country and document. Do not mix the metric tonne (1,000 kg) with the US short ton (about 907 kg).",
    ],
    faq: [
      { q: "How is a volume converted to mass?", a: "Multiply by the density (relative density) at that temperature. The ChemIP applicability checker does this with the density column or the MSDS relative density." },
      { q: "Are mass and weight different?", a: "Weight is a force (N); mass is in kg. Everyday 'weight in kg' means mass." },
    ],
  },
  mass_percent: {
    use: [
      "MSDS section 3 contents and legal concentration criteria (PSM Annex 13, Chemicals Control Act criteria, dangerous-substance item conditions) are mostly by weight. The 'Content (wt %)' column of the ChemIP applicability checker is this value.",
      "The ChemIP 'Molarity ↔ mass %' calculator converts it to and from molarity and molality using the solution density and the solute molar mass.",
    ],
    faq: [
      { q: "Can volume percent (v/v) be used instead?", a: "No. For liquids of different density the values differ, and legal criteria are normally by weight." },
      { q: "What if the content is given as a range (e.g. 30–40 %)?", a: "For regulatory screening use the upper value to test conservatively whether a criterion is exceeded." },
    ],
  },
  molarity: {
    use: [
      "Used for laboratory reagent preparation, titration and concentrations in rate laws. The ChemIP 'Molarity ↔ mass %' calculator converts it to and from mass percent.",
      "The conversion needs the density of the solution at that concentration, not of water. The default example, 37 % hydrochloric acid (density 1.19), is about 12 mol/L.",
    ],
    faq: [
      { q: "How do M and N (normality) differ?", a: "N is based on reacting equivalents, so 1 M sulfuric acid is 2 N in acid–base reactions." },
      { q: "Does molarity change with temperature?", a: "Slightly, because the solution volume changes. Use molality when a temperature-independent value is needed." },
    ],
  },
  molality: {
    use: [
      "Used where temperature changes, such as boiling point elevation, freezing point depression and activity coefficient tables. The ChemIP 'Molarity ↔ mass %' calculator gives it as well.",
      "It is per kg of solvent, which is easily confused with mass percent (per kg of solution). The more concentrated the solution, the more it differs from molarity.",
    ],
    faq: [
      { q: "Is it almost the same as molarity in dilute aqueous solutions?", a: "Yes. One litre of water is about 1 kg, so in dilute aqueous solutions they are nearly equal." },
      { q: "Which symbol, m or b?", a: "IUPAC recommends b, but m is also common in textbooks." },
    ],
  },
  dilution: {
    use: [
      "Gives the volume of stock needed to make a solution of the desired concentration from a concentrated reagent. The ChemIP 'Solution dilution' calculator solves for any one of the four values.",
      "Enter C₁ and C₂ in the same unit. For solutions that shrink on mixing, such as concentrated acids and alcohols, the 'solvent to add' differs from reality; make up to the mark instead.",
    ],
    faq: [
      { q: "In what order is concentrated sulfuric acid diluted?", a: "Add the acid slowly to water. The other way round, the large heat of dilution can boil and spatter the mixture." },
      { q: "Can the equation be used with mass percent?", a: "Only with masses in place of volumes (C₁m₁ = C₂m₂). Mixing percent with volumes is wrong by the density difference." },
    ],
  },
  mol: {
    use: [
      "The basic quantity for reaction stoichiometry, the ideal gas law and VLE compositions. Enter the amount in the ChemIP 'Ideal gas law' calculator to find volume, pressure or temperature.",
      "Process calculations often use kmol, so check units and do not mix kmol/h with mol/s.",
    ],
    faq: [
      { q: "What is the volume of 1 mol at 0 °C and 1 atm?", a: "About 22.414 L for an ideal gas. This is the default example of the ChemIP 'Ideal gas law' calculator." },
      { q: "How is the amount found from mass?", a: "Divide the mass by the molar mass (g/mol)." },
    ],
  },
  mole_fraction: {
    use: [
      "The composition input for flash, distillation and absorption calculations. The ChemIP 'Bubble point, dew point & flash' calculator takes the feed composition z and returns liquid x and vapour y.",
      "If analyses come as mass or volume percent, convert to mole fractions first. For ideal gases volume percent equals mole fraction.",
    ],
    faq: [
      { q: "What if the fractions do not add up to 1?", a: "Either the input is wrong or a component is missing. Check for missing components before normalising." },
      { q: "How is vapour mole fraction related to partial pressure?", a: "For an ideal gas, partial pressure = y × total pressure (Dalton)." },
    ],
  },
  molar_flow: {
    use: [
      "The intermediate unit for reaction and combustion balances and for gas flow conversions. The ChemIP 'Engineering unit converter' converts kmol/h to and from Nm³/h, Sm³/h, SCFM and kg/h.",
      "kmol/h and lbmol/h differ by a factor of about 2.2, so check the unit in foreign data.",
    ],
    faq: [
      { q: "How is Nm³/h converted to kmol/h?", a: "Divide by 22.414 for an ideal gas (0 °C, 101.325 kPa)." },
      { q: "What is needed to relate it to mass flow?", a: "The molar mass; for a gas mixture use the mean molar mass." },
    ],
  },
  volumetric_flow: {
    use: [
      "The basic flow for pump, piping and ventilation calculations. The ChemIP 'Engineering unit converter' converts m³/h, L/min, gpm, cfm and bbl/d.",
      "A gas volume flow means nothing without its temperature and pressure. Size equipment on actual conditions (Am³) and use standard conditions (Nm³, Sm³) for contracts and balances.",
    ],
    faq: [
      { q: "Is gpm in US gallons?", a: "The converter's gal/min uses US gallons. The imperial gallon is about 20 % larger." },
      { q: "Does liquid volume flow change with temperature?", a: "Slightly. For accurate balances mass flow is safer." },
    ],
  },
  energy: {
    use: [
      "The unit for heat balances, fuel use and comparisons of explosion energy. The ChemIP 'Engineering unit converter' converts J, kWh, kcal, Btu and MMBtu.",
      "Fuel heating values differ on a higher or lower basis, so check the basis even after the energy units agree.",
    ],
    faq: [
      { q: "How many kcal is 1 kWh?", a: "3.6 MJ, about 860 kcal (International Table)." },
      { q: "How much is an MMBtu?", a: "One million Btu, about 1.055 GJ. It is common in natural gas trading." },
    ],
  },
  power: {
    use: [
      "Used to put pump and compressor power, exchanger duty and refrigeration capacity in one unit. The ChemIP 'Engineering unit converter' converts kW, kcal/h, Btu/h, hp, PS and RT.",
      "Korean equipment data often use kcal/h, chillers RT and foreign data Btu/h, which causes frequent mix-ups.",
    ],
    faq: [
      { q: "How much is a ton of refrigeration (RT)?", a: "The US refrigeration ton is 3.517 kW. The Japanese ton has a different value, so check the definition in the source." },
      { q: "Are hp and PS the same?", a: "No. Mechanical horsepower (hp) is about 0.746 kW and metric horsepower (PS) about 0.735 kW." },
    ],
  },
  heat_flux: {
    use: [
      "Used for fire radiation effect distances and heat-exchanger area. When comparing radiation criteria (kW/m²) with data in other units, align them with the ChemIP 'Engineering unit converter'.",
      "Heat flux is per unit area; check the m² in the unit so it is not confused with a total heat rate (kW).",
    ],
    faq: [
      { q: "How is kcal/(h·m²) converted to kW/m²?", a: "Multiply by 1.163 to get W/m², then divide by 1,000." },
      { q: "Is it used for fire harm criteria?", a: "Yes. Burns and equipment damage are judged from radiation intensity and exposure time. For the criterion values see the ChemIP fire calculators and those terms." },
    ],
  },
  heat_transfer_coeff: {
    use: [
      "Used for exchanger area A = Q/(U·ΔT) and for the cooling capacity of jacketed reactors. The ChemIP 'Engineering unit converter' converts W/(m²·K), kcal/(h·m²·°C) and Btu/(h·ft²·°F).",
      "Fouling lowers U in service, so cooling-failure scenarios should use the actual U, lower than the design value.",
    ],
    faq: [
      { q: "How do h and U differ?", a: "h is the film coefficient of one fluid; U is the overall value combining both films, the wall and fouling resistances. The unit is the same." },
      { q: "Can °C and K be mixed in the unit?", a: "It is a temperature difference, and a 1 °C difference equals a 1 K difference, so the values are the same." },
    ],
  },
  reference_conditions: {
    use: [
      "The same amount of gas has different volumes on different bases, so check the definition in the contract or design document first. The Sm³ basis of the ChemIP 'Engineering unit converter' can be 15 °C, 20 °C or 60 °F.",
      "Nm³ (0 °C) and Sm³ (15 °C) differ by about 5.5 % for the same amount (288.15/273.15). Missing this throws off flow accounting and equipment capacity.",
    ],
    faq: [
      { q: "Do some use 20 °C for Nm³?", a: "Yes. It varies by company and country, so follow the document's definition." },
      { q: "Is a compressibility factor applied to standard volumes?", a: "The ChemIP converter defines standard volumes as ideal gas (Z = 1) and applies Z only to actual conditions (Am³)." },
    ],
    src: ["DIN 1343:1990", "ISO 13443:1996", "ChemIP calc_units_gas.jsx"],
  },
  normal_m3: {
    use: [
      "Common in Korean plants for gas flow, combustion air and emission volumes. The ChemIP 'Engineering unit converter' converts it on a 0 °C, 101.325 kPa basis to kmol/h, kg/h and Am³/h.",
      "Nm³/h expresses an amount (moles); to size a pipe, convert to Am³/h at the actual temperature and pressure.",
    ],
    faq: [
      { q: "How many Nm³ is 1 kmol?", a: "22.414 Nm³ for an ideal gas." },
      { q: "What if Nm³ and Sm³ are mixed?", a: "The reference temperatures differ, giving about 5.5 % difference, so convert to one basis before comparing." },
    ],
    src: ["DIN 1343:1990", "CODATA 2018"],
  },
  standard_m3: {
    use: [
      "Common in natural gas trading and international contracts. Whether the basis is 15 °C or 20 °C varies by document, so choose the basis in the ChemIP 'Engineering unit converter' when converting.",
      "Moving a gas supply contract quantity to a design flow without checking the reference conditions introduces errors of a few percent.",
    ],
    faq: [
      { q: "Is there a single 'standard' for Sm³?", a: "No. ISO 13443 uses 15 °C and 101.325 kPa, but some use 20 °C." },
      { q: "How is it converted to SCF?", a: "The reference conditions differ (60 °F, 14.696 psia), so convert through moles. The ChemIP converter does this." },
    ],
    src: ["ISO 13443:1996"],
  },
  standard_cubic_feet: {
    use: [
      "Used when reading US gas and oil industry data (SCFM, MMSCFD). The ChemIP 'Engineering unit converter' converts it on a 60 °F, 14.696 psia basis to Nm³/h and kmol/h.",
      "SCFM (per minute) and MMSCFD (millions per day) differ in time unit, so orders of magnitude are easily misread.",
    ],
    faq: [
      { q: "How many scf is 1 lb-mol?", a: "379.49 scf for an ideal gas (60 °F, 14.696 psia)." },
      { q: "How does it differ from ACFM?", a: "ACFM is the volume flow at actual temperature and pressure; SCFM is converted to standard conditions." },
    ],
    src: ["GPSA Engineering Data Book, Sec. 1"],
  },
  actual_m3: {
    use: [
      "Pipe velocity, compressor and blower suction capacity and separator size are set on actual-condition volume. The ChemIP 'Engineering unit converter' takes gas temperature, absolute pressure and compressibility factor Z to give Am³/h.",
      "For high-pressure gas Am³/h is much smaller than Nm³/h. Choosing pipes on standard flow oversizes them badly.",
    ],
    faq: [
      { q: "When is Z entered?", a: "When ideal-gas error is large, at high pressure or near the critical point. The ChemIP 'Compressibility factor · gas density' calculator gives it." },
      { q: "Can a gauge pressure be entered?", a: "No. Enter absolute pressure." },
    ],
  },
  buffer: {
    use: [
      "Holds pH steady in processes and analyses where pH changes reaction rate, corrosion or solubility. The ChemIP 'Buffer pH' calculator gives the [A⁻]/[HA] ratio needed for a target pH.",
      "Buffer capacity is greatest within pKa ± 1 and grows with the total concentration of acid and conjugate base.",
    ],
    faq: [
      { q: "What if the target pH is far from the pKa?", a: "The concentration ratio exceeds 10 and buffering weakens. Choose an acid whose pKa is close to the target pH." },
      { q: "Does dilution change the pH?", a: "In the approximate equation the ratio is unchanged, so pH is too; but very dilute buffers lose capacity and shift slightly through activity effects." },
    ],
  },
  ph: {
    use: [
      "Used for corrosivity judgements, wastewater neutralisation and control of reaction conditions. The ChemIP 'Buffer pH' calculator gives pH with the Henderson–Hasselbalch equation.",
      "The calculator's equation uses concentrations instead of activities, so above an ionic strength of roughly 0.1 mol/L it can differ from the real pH by 0.1 unit or more.",
    ],
    faq: [
      { q: "Is neutral always pH 7?", a: "Only at 25 °C. The ionic product of water changes with temperature, so at higher temperatures neutral pH is below 7." },
      { q: "How large is a difference of 1 pH unit?", a: "A factor of 10 in hydrogen ion activity." },
    ],
  },
  pka: {
    use: [
      "The basis for choosing an acid for a buffer, and for judging in which pH range a substance is ionised, which indicates absorption, extraction and environmental behaviour. It is the input of the ChemIP 'Buffer pH' calculator.",
      "pKa changes with temperature and solvent, so enter a value for the same temperature and solvent.",
    ],
    faq: [
      { q: "Does a smaller pKa mean a stronger acid?", a: "Yes. A larger Ka means more dissociation and a smaller pKa." },
      { q: "What about polyprotic acids?", a: "Each step has its own pKa; use the one closest to the target pH." },
    ],
  },

  /* -- (9) steam, refrigerants and real-fluid properties -- */
  steam_state_pair: {
    use: [
      "The ChemIP 'Steam tables (IAPWS-IF97)' calculator fixes the state from a pair such as (p, T), (p, h), (p, s), (T, x) or (p, x). Plants measure pressure and temperature, but for wet steam those two do not fix the state.",
      "Where enthalpy or entropy is known, such as at a turbine or letdown valve outlet, choosing (p, h) or (p, s) also gives the quality directly.",
    ],
    faq: [
      { q: "What if saturation temperature and pressure are entered together?", a: "They are tied to each other, so they are not two independent properties. Give another property such as quality." },
      { q: "How is the state after a pressure-reducing valve found?", a: "Throttling keeps enthalpy constant, so enter (p, h) with the upstream h and the downstream pressure." },
    ],
  },
  fluid_state_pair: {
    use: [
      "The state mode of the ChemIP 'Real-fluid properties & refrigerant p-h chart (CoolProp)' calculator takes two of (T, P), (T, s), (T, x), (P, x), (P, h), (P, s) and (h, s).",
      "Pseudo-pure blends such as R410A accept quality 0 or 1 only, so a two-phase state must be given as (P, h).",
    ],
    faq: [
      { q: "What if a state on the saturation line is entered as (T, P)?", a: "In two-phase T and P are tied, so the state is not fixed. Give (T, x) or (P, x)." },
      { q: "Are two values enough for a mixture?", a: "For a mixture of fixed composition, two intensive properties plus the composition fix the state. The calculator handles only refrigerants of preset composition." },
    ],
    src: ["Smith, Van Ness & Abbott, Ch. 2", "ChemIP calc_fluid_props.jsx"],
  },
  steam_quality: {
    use: [
      "The quality of boiler or letdown steam governs heat delivered and the risk of condensate (water hammer) in the line. Enter quality in the ChemIP 'Steam tables (IAPWS-IF97)' calculator or get it from (p, h).",
      "Heater duty comes mostly from latent heat, so steam at quality 0.9 gives less heat than dry saturated steam at the same mass flow.",
    ],
    faq: [
      { q: "Is there a quality for superheated steam?", a: "No. Quality is defined only for wet (two-phase) steam; superheated steam is described by its temperature." },
      { q: "How is h of wet steam found?", a: "h = h_f + x·h_fg. v and s follow the same rule." },
    ],
  },
  fluid_quality: {
    use: [
      "In a refrigeration cycle, the higher the evaporator inlet quality x4 after the expansion valve, the less refrigerating effect is left for the evaporator. The ChemIP 'Real-fluid properties & refrigerant p-h chart' calculator shows x4.",
      "The fraction of a liquefied gas that flashes on depressurisation is the same idea and is used to estimate the vapour fraction of a release.",
    ],
    faq: [
      { q: "Why are cp and viscosity not given in two-phase?", a: "They are not defined for a two-phase mixture. Look at the saturated liquid and vapour values separately." },
      { q: "Is quality on a molar basis?", a: "It is on a mass basis: vapour mass ÷ total mass." },
    ],
  },
  steam_phase: {
    use: [
      "The ChemIP 'Steam tables (IAPWS-IF97)' calculator tells whether the input state is compressed liquid, wet steam, superheated vapour or supercritical. At the same temperature the phase depends on pressure, so check it before using the numbers.",
      "Wet-steam sections of a steam line form condensate and need traps and drains; superheated lines need attention to temperature ratings and thermal expansion.",
    ],
    faq: [
      { q: "Can saturated-liquid values stand in for compressed liquid?", a: "Saturated liquid at the same temperature is often used as an approximation, but at high pressure the enthalpy and density differences grow. The calculator solves compressed liquid directly." },
      { q: "When is water supercritical?", a: "Above both the critical temperature and pressure (about 647.1 K and 22.06 MPa), where the distinction between liquid and gas disappears." },
    ],
  },
  fluid_phase: {
    use: [
      "The ChemIP 'Real-fluid properties & refrigerant p-h chart' calculator labels the phase of the state point. Check it where a phase change causes trouble, such as at pump suction (cavitation) or compressor suction (liquid slugging).",
      "Blends have a temperature glide in two-phase and are labelled 'blend glide region' separately.",
    ],
    faq: [
      { q: "How do 'gas above the critical temperature' and 'supercritical fluid' differ?", a: "Above the critical temperature alone the gas cannot be liquefied by pressure; above both the critical temperature and pressure it is a supercritical fluid." },
      { q: "Are subcooled liquid and compressed liquid the same?", a: "Yes. Both name a liquid below the saturation temperature at its pressure." },
    ],
  },
  specific_enthalpy: {
    use: [
      "The basic value for exchanger duty Q = ṁ·Δh, turbine and compressor work and refrigerating effect. The ChemIP 'Steam tables' and 'Real-fluid properties' calculators give it.",
      "Absolute values depend on the reference state: IF97 uses saturated liquid at the triple point, CoolProp refrigerants the IIR reference (saturated liquid at 0 °C = 200 kJ/kg). Compare with other tables only by differences (Δh).",
    ],
    faq: [
      { q: "Why do steam tables give different h values?", a: "Their reference states differ. Differences within one table are the same." },
      { q: "What is h before and after a letdown valve?", a: "The same, since throttling is isenthalpic. This gives the quality downstream of the valve." },
    ],
  },
  specific_entropy: {
    use: [
      "The outlet state of an ideal turbine or compressor is found from the condition that s is unchanged, and compared with the actual efficiency. The ChemIP 'Steam tables' and 'Real-fluid properties' calculators accept (p, s) as a state pair.",
      "As with enthalpy, absolute values depend on the reference state, so do not mix values from other tables.",
    ],
    faq: [
      { q: "How is isentropic efficiency used?", a: "For a compressor, ideal work (h2s − h1) ÷ actual work; for a turbine, actual work ÷ ideal work. The refrigeration cycle calculator uses this efficiency to find the real discharge state." },
      { q: "Can entropy decrease?", a: "A fluid that rejects heat (in condensation, for example) loses entropy. In an adiabatic process it does not decrease." },
    ],
  },
  water_specific_volume: {
    use: [
      "Used for steam line diameter and velocity and for the mass of steam and water in a vessel. The ChemIP 'Steam tables' calculator gives it together with density.",
      "Low-pressure steam has a large specific volume, so the same mass flow needs a larger pipe. Watch this especially on vacuum condensers and low-pressure flash steam lines.",
    ],
    faq: [
      { q: "How much larger is saturated steam at 1 atm than water?", a: "About 1,600 times. This sudden expansion on evaporation is what drives steam explosions and overpressure." },
      { q: "Can it be used interchangeably with density?", a: "v = 1/ρ, so it carries the same information." },
    ],
  },
  cv: {
    use: [
      "Used for constant-volume processes such as the temperature and pressure rise of gas heated in a closed vessel. The ChemIP 'Steam tables' and 'Real-fluid properties' calculators give it with cp.",
      "The heat capacity ratio k = cp/cv enters adiabatic compression temperatures, the speed of sound and choked-flow calculations.",
    ],
    faq: [
      { q: "Why is cv not shown for wet steam?", a: "It is not defined in two-phase, so the calculator does not display it." },
      { q: "What is cp − cv for an ideal gas?", a: "The gas constant R (molar basis) or R/M (mass basis)." },
    ],
  },
  speed_of_sound: {
    use: [
      "When the velocity in a release or relief nozzle reaches the speed of sound the flow chokes, and lowering the downstream pressure no longer increases flow. The ChemIP 'Steam tables' and 'Real-fluid properties' calculators give the real-fluid value.",
      "Pipe velocities close to sonic cause noise and vibration, so limits are checked as a Mach number.",
    ],
    faq: [
      { q: "Is it different from the ideal-gas formula?", a: "√(kRT/M) is the ideal-gas approximation. At high pressure or near the critical point use the real-fluid value from an equation of state." },
      { q: "What is the speed of sound in wet steam?", a: "The calculator does not define it in two-phase." },
    ],
  },
  if97_region: {
    use: [
      "The ChemIP 'Steam tables' calculator shows which IF97 region the input state falls in. Each region uses a different equation, so if values jump near a boundary, check the region.",
      "The range is 273.15–1073.15 K up to 100 MPa and 1073.15–2273.15 K up to 50 MPa. Outside it the calculator does not compute.",
    ],
    faq: [
      { q: "How do IF97 and IAPWS-95 differ?", a: "IAPWS-95 is the scientific reference formulation; IF97 is a fast approximation for industrial use. The calculator was tested against the official IF97 verification tables." },
      { q: "Why is region 3 slow or prone to failure?", a: "It lies near the critical point and is solved iteratively in density. Properties change steeply there." },
    ],
    src: ["IAPWS R7-97(2012)", "ChemIP calc_if97.jsx"],
  },
  saturation_table: {
    use: [
      "Quickly look up saturation relations, such as the condensing temperature at a heating steam pressure or the vacuum reachable with a given cooling water temperature. The ChemIP 'Saturated steam table' calculator builds temperature and pressure tables over any range.",
      "Enthalpy and entropy are referenced to saturated liquid at the triple point, as in ordinary steam tables. 0 °C differs from the triple point 0.01 °C by 0.01 K.",
    ],
    faq: [
      { q: "Temperature table or pressure table?", a: "Use the temperature table when temperature is given and the pressure table when pressure is given. Both exist to keep interpolation error small." },
      { q: "Are refrigerant saturation tables available?", a: "The saturation table mode of the 'Real-fluid properties & refrigerant p-h chart' calculator builds them for refrigerants and hydrocarbons." },
    ],
  },
  table_step: {
    use: [
      "The ChemIP 'Saturated steam table' calculator builds rows from the start value, end value and step. There are at most 200 rows, and if the end value does not fall on a step it is added as the last row.",
      "If you will interpolate in the table, use a smaller step to reduce interpolation error; for a single point, use the steam table calculator directly.",
    ],
    faq: [
      { q: "What goes wrong with an even pressure step?", a: "At low pressure the saturation temperature changes quickly, so the table becomes coarse there. Build the low-pressure range separately with a finer step." },
      { q: "How can more than 200 rows be made?", a: "Split the range and build several tables." },
    ],
  },
  steam_chart: {
    use: [
      "The ChemIP 'Steam tables' calculator plots the input state on a T–s or h–s (Mollier) chart. Use it to see whether a turbine expansion or letdown enters the saturation dome (wet steam).",
      "On the Mollier chart an isentropic expansion is a vertical line and throttling a horizontal line, which makes efficiency and quality easy to read.",
    ],
    faq: [
      { q: "What does area mean on a T–s diagram?", a: "For a reversible process the area under the curve is the heat; the area enclosed by a cycle is the net work." },
      { q: "Are refrigerant cycles shown on these charts?", a: "Refrigerants are usually shown on a p-h chart, drawn by the 'Real-fluid properties & refrigerant p-h chart' calculator." },
    ],
  },
  ph_diagram: {
    use: [
      "The four steps of a refrigeration cycle (evaporation, compression, condensation, expansion) form a quadrilateral on the p-h chart, so the refrigerating effect and compressor work read directly as h differences. The ChemIP 'Real-fluid properties & refrigerant p-h chart' calculator draws the cycle on the chart.",
      "The expansion valve is a vertical line (isenthalpic), evaporation and condensation horizontal lines (isobaric). Remember it is a simple model without pressure losses.",
    ],
    faq: [
      { q: "Why is the vertical axis logarithmic?", a: "The evaporating and condensing pressures differ greatly, so a log scale fits both pressures and the saturation dome on one chart." },
      { q: "Why do h values differ from textbook charts?", a: "The enthalpy reference states differ. The calculator's refrigerants use the IIR reference; differences are the same." },
    ],
  },
  refrigerant: {
    use: [
      "When choosing a chiller or refrigeration refrigerant, consider operating pressures, performance, safety group (toxicity and flammability) and environmental rules together. The ChemIP 'Real-fluid properties & refrigerant p-h chart' calculator shows properties and the ASHRAE 34 group for R134a, R32, R410A, ammonia, CO₂, propane and others.",
      "Where reactor cooling relies on a chiller, refrigerant leakage and chiller trips become toxic or fire hazards and cooling-failure scenarios respectively.",
    ],
    faq: [
      { q: "Why are R410A results approximate?", a: "R404A, R407C, R410A and R507A are pseudo-pure models that treat a blend as a pure fluid, so two-phase calculations with a large glide are approximate." },
      { q: "Can a CO₂ refrigeration cycle be calculated?", a: "Transcritical cycles, with the condensing temperature at or above the critical temperature, are not covered." },
    ],
    src: ["ASHRAE Standard 34", "Bell et al. (2014) Ind. Eng. Chem. Res. 53, 2498"],
  },
  ashrae_safety_group: {
    use: [
      "Gives a quick view of leak hazard as toxicity (A, B) and flammability (1, 2L, 2, 3). The ChemIP 'Real-fluid properties & refrigerant p-h chart' calculator shows the group for each refrigerant.",
      "A different group changes installation requirements such as machinery-room ventilation, gas detectors and explosion-protected electrical equipment, so review them when replacing a refrigerant.",
    ],
    faq: [
      { q: "What does 2L mean?", a: "Mildly flammable: flammable but with a low burning velocity. R32, R1234yf and ammonia are in this class." },
      { q: "Is an A1 refrigerant hazard-free?", a: "It only means low toxicity and no flame propagation; a large leak in an enclosed space can still cause oxygen deficiency." },
    ],
    src: ["ASHRAE Standard 34"],
  },
  evaporating_temperature: {
    use: [
      "An input of the refrigeration cycle calculation, usually set 5–10 K below what is being cooled. The ChemIP 'Real-fluid properties & refrigerant p-h chart' calculator finds the evaporating pressure from it.",
      "Lowering the evaporating temperature by 1 K reduces both COP and capacity, so do not set it lower than needed.",
    ],
    faq: [
      { q: "At which point is a blend's evaporating pressure taken?", a: "The calculator uses the dew-point pressure at the evaporating temperature." },
      { q: "What if the evaporating pressure is below atmospheric?", a: "Leaks can draw in air and moisture. Reconsider the refrigerant or the evaporating temperature." },
    ],
  },
  condensing_temperature: {
    use: [
      "Usually set 5–15 K above the cooling water or ambient air. The ChemIP 'Real-fluid properties & refrigerant p-h chart' calculator finds the condensing pressure from it and does not compute when it is at or above the critical temperature.",
      "When the condensing pressure rises from hot summer air or a fouled condenser, the pressure ratio increases and capacity falls.",
    ],
    faq: [
      { q: "What is a blend's condensing pressure?", a: "The calculator uses the bubble-point pressure at the condensing temperature." },
      { q: "How is the condensing pressure related to design pressure?", a: "The condensing pressure at the most severe operating condition sets the refrigerant-side design pressure and relief valve setting." },
    ],
  },
  superheat: {
    use: [
      "Suction vapour is kept above its saturation temperature to keep liquid out of the compressor. The ChemIP refrigeration cycle calculator warns, when superheat is 0, that real compressors usually take 3–10 K.",
      "Too much superheat raises the discharge temperature and wastes evaporator area.",
    ],
    faq: [
      { q: "How is superheat measured?", a: "Subtract the saturation temperature at that pressure from the evaporator outlet (compressor suction) temperature." },
      { q: "How is it related to the expansion valve?", a: "A thermostatic expansion valve meters refrigerant to hold superheat constant." },
    ],
  },
  subcooling: {
    use: [
      "Cooling the condenser outlet liquid below its saturation temperature lowers the quality after expansion and raises the refrigerating effect. Vary subcooling in the ChemIP refrigeration cycle calculator to see the change in COP.",
      "With zero subcooling, pressure drop in the liquid line can form flash gas and impair the expansion valve.",
    ],
    faq: [
      { q: "How is subcooling measured?", a: "Subtract the condenser outlet liquid temperature from the saturation temperature at condensing pressure." },
      { q: "What if subcooling is too large?", a: "Refrigerant backs up in the condenser, reducing condensing area and possibly raising the condensing pressure." },
    ],
  },
  refrigerating_effect: {
    use: [
      "Capacity (kW) ÷ refrigerating effect (kJ/kg) gives the refrigerant mass flow, which sets compressor power and pipe sizes. Enter a capacity in the ChemIP refrigeration cycle calculator to get the mass flow and compressor power together.",
      "The refrigerating effect depends on the evaporator inlet quality, so it rises with more subcooling and falls as the condensing temperature rises.",
    ],
    faq: [
      { q: "How many kW is 1 US RT?", a: "3.517 kW." },
      { q: "Is a refrigerant with a large refrigerating effect better?", a: "It needs less mass flow for the same capacity, but compressor size also depends on the suction vapour specific volume (volumetric refrigerating effect)." },
    ],
  },
  compressor_work: {
    use: [
      "COP = refrigerating effect ÷ compressor work, and compressor power = mass flow × compressor work. The ChemIP refrigeration cycle calculator uses the isentropic efficiency to get the actual work.",
      "The calculator notes that an efficiency of 1 is the textbook ideal cycle and real reciprocating and scroll compressors are about 0.6–0.8. Divide by motor efficiency as well to get electrical input.",
    ],
    faq: [
      { q: "How is the actual compressor work found?", a: "Divide the ideal work (h2s − h1) by the isentropic efficiency." },
      { q: "What if the discharge temperature comes out high?", a: "The pressure ratio is high or the efficiency low. Check that it does not exceed the lubricant's degradation limit." },
    ],
  },
  pressure_ratio: {
    use: [
      "A higher pressure ratio raises the discharge temperature and lowers volumetric efficiency and COP. The ChemIP refrigeration cycle calculator gives it as the ratio of absolute condensing and evaporating pressures.",
      "When a very low evaporating temperature makes the ratio large, consider two-stage compression or a cascade cycle.",
    ],
    faq: [
      { q: "Can gauge pressures be used?", a: "No. It must be a ratio of absolute pressures." },
      { q: "How can the ratio be reduced?", a: "Raising the evaporating temperature or lowering the condensing temperature (cleaning the condenser, managing cooling water temperature) is the most direct way." },
    ],
  },
  cycle_cop: {
    use: [
      "The ChemIP 'Real-fluid properties & refrigerant p-h chart' calculator shows the actual cycle COP beside the Carnot COP at the same temperatures, which indicates the room for improvement.",
      "The calculator's COP comes from a simple model without pressure and heat losses in pipes and exchangers; use manufacturer data for equipment selection.",
    ],
    faq: [
      { q: "Which temperatures go into the Carnot COP?", a: "The evaporating and condensing temperatures in kelvin: T_e/(T_c − T_e)." },
      { q: "Are COP and EER the same?", a: "EER is cooling capacity in Btu/h divided by W, so in different units it is about 3.412 times larger." },
    ],
    src: ["Çengel & Boles (2011) Ch. 11"],
  },

  /* -- (10) VLE, distillation and absorption calculator inputs -- */
  vle_component: {
    use: [
      "In the ChemIP 'Binary VLE' calculator the convention is to choose the more volatile substance as component 1. Then x₁ and y₁ refer to the light component and link easily with McCabe–Thiele.",
      "The 18 presets carry UNIFAC groups and Antoine constants fitted to CoolProp saturation curves (1–500 kPa, maximum error 0.6 %), so they work right away.",
    ],
    faq: [
      { q: "What about a substance not in the list?", a: "Use custom input with Antoine constants and UNIFAC subgroups (or the parameters of another model)." },
      { q: "Does swapping the components change the result?", a: "The physics is the same, but the meaning of x₁, α₁₂ and model parameters (A₁₂, A₂₁ etc.) changes, so the parameters must be swapped too." },
    ],
  },
  vle_mole_fraction: {
    use: [
      "On Txy and Pxy diagrams, the larger the gap between x₁ and y₁ at the same temperature (or pressure), the more one stage separates. Enter z₁ in the ChemIP 'Binary VLE' calculator for the bubble and dew points of that composition and the equilibrium compositions.",
      "At the bubble point of liquid z₁ the result is the equilibrium vapour y₁; at the dew point of vapour z₁ it is the equilibrium liquid x₁. Do not confuse the two.",
    ],
    faq: [
      { q: "Why is x₂ not shown for a binary?", a: "x₂ = 1 − x₁, so it is not shown separately." },
      { q: "Can mass fractions be entered?", a: "No. Convert to mole fractions first." },
    ],
  },
  bubble_dew_point: {
    use: [
      "The ChemIP 'Binary VLE' calculator gives bubble and dew temperatures at a set pressure and bubble and dew pressures at that temperature. They are used to estimate storage tank pressure and column top and bottom temperatures.",
      "Results depend on the activity-coefficient model, so for non-ideal systems compare with the Raoult's law result to see the difference.",
    ],
    faq: [
      { q: "What happens to the bubble and dew points at an azeotrope?", a: "They coincide, and the composition no longer changes on evaporation." },
      { q: "Where are multicomponent mixtures calculated?", a: "In the 'Bubble point, dew point & flash' calculator with several components." },
    ],
  },
  vle_diagram: {
    use: [
      "Txy, Pxy and x–y diagrams show separability first (azeotropes, pinches). The ChemIP 'Binary VLE' calculator draws all three for each model.",
      "The x–y diagram becomes the equilibrium curve of a McCabe–Thiele stage calculation, so check for a crossing of the diagonal (azeotrope) before the distillation calculation.",
    ],
    faq: [
      { q: "Txy or Pxy?", a: "Use Txy for processes at fixed pressure such as distillation, and Pxy for fixed-temperature problems such as storage and vessels." },
      { q: "What does the width of the lens mean?", a: "The wider the gap between the bubble and dew curves, the larger the relative volatility and the easier the separation." },
    ],
  },
  vle_relative_volatility: {
    use: [
      "The first indicator of distillation difficulty: as α approaches 1, stages and reflux rise steeply. The ChemIP 'Binary VLE' calculator gives α₁₂ at the bubble point including activity coefficients.",
      "In non-ideal systems α varies strongly with composition, so before using a constant α in the McCabe–Thiele 'α mode' or the Fenske equation, check the top and bottom values separately.",
    ],
    faq: [
      { q: "What if α comes out below 1?", a: "Component 2 is more volatile at that composition, which may mean an azeotrope has been crossed." },
      { q: "At what α does distillation become difficult?", a: "Roughly below 1.1 the number of stages becomes very large, and alternatives such as extractive distillation are often considered." },
    ],
  },
  azeotrope_point: {
    use: [
      "An azeotrope usually cannot be crossed by ordinary distillation, so alternatives such as pressure change, an entrainer or membranes are considered. The ChemIP 'Binary VLE' calculator finds the azeotropic composition, temperature and pressure from the model.",
      "An azeotropic mixture evaporates at one boiling point without changing composition, which affects the vapour composition and flammability assessment of mixed solvents.",
    ],
    faq: [
      { q: "What is the ethanol–water azeotrope?", a: "A minimum-boiling azeotrope at about 78.2 °C and about 89 mol% ethanol at 1 atm." },
      { q: "Does changing pressure move the azeotrope?", a: "Yes. The composition shifts, which pressure-swing distillation exploits with two columns at different pressures." },
    ],
  },
  activity_model: {
    use: [
      "In the ChemIP 'Binary VLE' calculator you can switch between Raoult (ideal), Margules, van Laar, Wilson, NRTL and UNIFAC and compare how much the diagrams change. Large differences call for checking against measured VLE data.",
      "The vapour is treated as an ideal gas, so use it only up to a few bar. High pressure or near-critical conditions need an equation-of-state (φ–φ) calculation.",
    ],
    faq: [
      { q: "Which model when no parameters are available?", a: "Predict with UNIFAC, and recheck important designs with parameters fitted to measured data." },
      { q: "Can the Wilson equation show liquid–liquid splitting?", a: "No. Use NRTL for systems with phase splitting." },
    ],
    src: ["Smith, Van Ness & Abbott, Ch. 12", "ChemIP calc_vle_binary.jsx"],
  },
  margules_vanlaar: {
    use: [
      "A₁₂ and A₂₁ are logarithms of infinite-dilution activity coefficients, so they directly indicate trace-component removal and the likelihood of an azeotrope. The defaults in the ChemIP 'Binary VLE' calculator are examples to show the shape.",
      "Literature values are sometimes on a log₁₀ basis or in the other component order, so match the definition when entering them.",
    ],
    faq: [
      { q: "When do Margules and van Laar differ?", a: "When the two molecules differ greatly in size, van Laar often captures the asymmetry better." },
      { q: "What if A is negative?", a: "It means negative deviation (γ < 1), and a maximum-boiling azeotrope may occur." },
    ],
  },
  wilson_nrtl: {
    use: [
      "The ChemIP 'Binary VLE' calculator takes liquid molar volumes and a₁₂, a₂₁ for Wilson, and b₁₂, b₂₁ and the non-randomness α for NRTL. Enter literature values (DECHEMA etc.) or values fitted to measured VLE.",
      "The calculator treats the energy parameters as temperature-independent constants, so errors grow well outside the temperature range of the fit.",
    ],
    faq: [
      { q: "How are literature parameter units matched?", a: "Check whether they are in cal/mol, J/mol or K (divided by R) and convert to the calculator's input unit." },
      { q: "What value of NRTL α should be used?", a: "Follow the fitted literature value; without one, 0.3 is a common default." },
    ],
  },
  unifac_group: {
    use: [
      "Without measured VLE, the molecule is split into UNIFAC subgroups to predict γ. Enter subgroup names or numbers and counts in the ChemIP 'Binary VLE' calculator (e.g. ethanol = CH3 1, CH2 1, OH 1).",
      "The calculator uses original UNIFAC (Hansen 1991 and Wittig 2003 tables) and does not compute group pairs missing from the table.",
    ],
    faq: [
      { q: "Why do results differ from modified (Dortmund) UNIFAC?", a: "The group parameter tables and equations differ. The calculator uses original UNIFAC only." },
      { q: "Can the same molecule be split in different ways?", a: "No. Split it one way following the table rules; aromatic carbons use their own groups such as ACH and ACCH3." },
    ],
    src: ["Hansen et al. (1991) Ind. Eng. Chem. Res. 30, 2352", "Wittig et al. (2003) Ind. Eng. Chem. Res. 42, 183"],
  },
  q_feed: {
    use: [
      "Sets the slope q/(q − 1) of the q-line and so affects minimum reflux and feed stage location. It is an input of the ChemIP 'McCabe–Thiele distillation' and 'Shortcut distillation (FUG)' calculators.",
      "Changing feed preheat changes q and shifts load between the rectifying and stripping sections. Subcooled feed has q > 1, partly vaporised feed 0 < q < 1.",
    ],
    faq: [
      { q: "How is q found for subcooled liquid?", a: "q = 1 + cp(T_bubble − T_F)/λ. Heating the feed to its bubble point condenses extra vapour, adding liquid." },
      { q: "What is the q-line for q = 1?", a: "A vertical line (x = xF)." },
    ],
  },
  cut_fraction: {
    use: [
      "In continuous distillation the material balance fixes D/F = (xF − xB)/(xD − xB). The ChemIP 'McCabe–Thiele' and 'FUG' calculators give it as a result.",
      "In simple (Rayleigh) distillation the cut is set to find the residue composition, or the other way round. The more is collected, the lower the average distillate purity.",
    ],
    faq: [
      { q: "Can D/F be chosen freely?", a: "In continuous distillation it follows once xF, xD and xB are set. If the three compositions and D/F disagree, the material balance cannot close." },
      { q: "Is it on a molar basis?", a: "Yes, it is a molar ratio." },
    ],
  },
  batch_charge: {
    use: [
      "The ChemIP 'Rayleigh (simple batch) distillation' calculator takes the initial charge F and either the cut or the residue composition, and gives residue W, distillate D and the average compositions. It is used for batch solvent recovery and engineer-exam simple distillation problems.",
      "Enter and read F, W and D in the same molar unit (mol, kmol). Convert masses to moles first.",
    ],
    faq: [
      { q: "Is the still volume the same as the charge?", a: "No. The charge is kept below the still capacity to allow for boiling swell and foaming." },
      { q: "What should be watched as the residue W shrinks?", a: "High-boiling components concentrate and the still temperature rises. If the residue is thermally unstable, consider decomposition hazards as well." },
    ],
  },
  vapor_fraction: {
    use: [
      "The ChemIP 'Bubble point, dew point & flash' calculator first decides whether the feed is subcooled liquid (V/F = 0) or superheated vapour (V/F = 1) and solves the Rachford–Rice equation for V/F only in between.",
      "Used to size flash drums and to estimate the immediate flash of a depressurised liquefied gas. It is on a molar basis, unlike mass fractions.",
    ],
    faq: [
      { q: "Are quality and vapour fraction the same?", a: "The idea is the same, but quality is usually by mass and V/F is by moles." },
      { q: "What if V/F comes out only as 0 or 1?", a: "The condition is below the bubble point or above the dew point. Change temperature or pressure to see whether it enters the two-phase region." },
    ],
  },
  key_component: {
    use: [
      "A multicomponent split is defined by the recoveries of the light key LK and heavy key HK. In the ChemIP 'Shortcut distillation (FUG)' calculator choose LK and HK by row number and enter their recoveries.",
      "Components lighter than LK are assumed to go mostly overhead and those heavier than HK mostly to the bottoms.",
    ],
    faq: [
      { q: "How are the key components chosen?", a: "Choose the two components adjacent in volatility at the desired split. Any component between them is treated as a distributed component." },
      { q: "On what basis is α entered?", a: "The calculator takes α at the column average temperature, divided by the same reference component (usually HK)." },
    ],
  },
  min_stages: {
    use: [
      "The minimum number of theoretical stages at total reflux, a lower bound on the real number. The ChemIP 'McCabe–Thiele' and 'FUG' calculators give Nmin from the Fenske equation.",
      "The Gilliland correlation estimates real stages from Nmin, Rmin and the actual reflux, so an error in Nmin carries through the whole result.",
    ],
    faq: [
      { q: "What if α changes through the column?", a: "The geometric mean of the top and bottom α is normally used." },
      { q: "Does Nmin include the reboiler?", a: "The Fenske stage count includes the (partial) reboiler as one equilibrium stage." },
    ],
    src: ["Fenske (1932) Ind. Eng. Chem. 24, 482"],
  },
  min_reflux: {
    use: [
      "Actual reflux is usually set at 1.2–1.5 times Rmin, so it is the basis for operating energy (reboiler duty). The ChemIP 'McCabe–Thiele' calculator finds it from the pinch where the q-line meets the equilibrium curve, and the 'FUG' calculator from the Underwood equations.",
      "In non-ideal systems whose equilibrium curve is not concave, a tangent pinch makes Rmin larger than the intersection-pinch value. Check the diagram as the calculator notes.",
    ],
    faq: [
      { q: "What happens at Rmin?", a: "Infinitely many stages are needed. In practice reflux is set somewhat higher to balance stages and energy." },
      { q: "Does Rmin change with feed condition q?", a: "Yes. The q-line moves and the pinch point with it." },
    ],
  },
  feed_stage: {
    use: [
      "Feeding at the optimal stage gives the fewest stages. The ChemIP 'McCabe–Thiele' calculator takes the step that crosses the intersection of the two operating lines; the 'FUG' calculator gives rectifying and stripping stages from the Kirkbride equation.",
      "Real columns often have several feed nozzles to cope with changes in feed composition.",
    ],
    faq: [
      { q: "What if the feed stage is wrong?", a: "The same split needs more stages, or, in a column with a fixed number of stages, product purity falls." },
      { q: "What if the Kirkbride result is fractional?", a: "Round it to choose the feed stage. The Geankoplis example also uses stage 6 for 5.96." },
    ],
  },
  liquid_gas_ratio: {
    use: [
      "Sets the solvent rate of an absorber, usually 1.2–2 times the minimum ratio. The ChemIP 'Absorption & stripping (Kremser, HTU/NTU)' calculator shows the minimum ratio and the operating ÷ minimum ratio together.",
      "A higher L/V raises the absorption factor A and cuts stages but increases solvent regeneration and pumping cost. Scrubber design weighs this balance.",
    ],
    faq: [
      { q: "What if A differs at the top and bottom?", a: "The calculator advises entering the geometric mean of the two values as L/V = A·m." },
      { q: "Is it the same as a mass-basis L/G?", a: "No. The calculator takes a molar L/V, so convert mass flows to moles." },
    ],
  },
  henry_slope: {
    use: [
      "The slope of the dilute equilibrium line y* = m·x, which sets the absorption factor A = L/(mV). It is an input of the ChemIP 'Absorption & stripping' calculator.",
      "m depends strongly on temperature, so absorption favours low temperature and stripping high temperature and low pressure. If the heat of absorption warms the column, m rises and performance falls.",
    ],
    faq: [
      { q: "How is m obtained from a Henry's constant?", a: "Divide the Henry's constant (in pressure units) by the total pressure. For systems that follow Raoult's law, m = Psat/P." },
      { q: "What if the equilibrium line is curved?", a: "The Kremser and Colburn equations no longer apply; use a graphical method or numerical integration." },
    ],
  },
  htu: {
    use: [
      "In packed height Z = HTU × NTU, HTU reflects packing and flow performance and NTU the difficulty of the separation. Enter the reference-phase molar flux and the overall capacity coefficient in the ChemIP 'Absorption & stripping' calculator to get HTU and packed height.",
      "HTU comes from packing vendor data or measured Kya and changes when flows differ from design.",
    ],
    faq: [
      { q: "How does it differ from HETP?", a: "HETP is the height equivalent to one theoretical stage; HTU is the height of one transfer unit. They are equal when the equilibrium and operating lines are parallel (A = 1)." },
      { q: "When are HOG and HOL used?", a: "HOG for gas-film-controlled absorption, HOL for liquid-based stripping. The calculator picks one by process." },
    ],
  },

  /* -- (11) property estimation, reaction and combustion calculator terms -- */
  group_contribution: {
    use: [
      "Gives first estimates of boiling point, critical constants, enthalpy of formation and Cp for new substances without measured data. Enter groups and counts in the ChemIP 'Joback group-contribution estimate' calculator, or let it split a SMILES string.",
      "Errors grow for large and multifunctional molecules, so confirm with measured values before using the results for safety judgements (flash point, heat of reaction etc.).",
    ],
    faq: [
      { q: "How can Tc be made more accurate?", a: "Enter a measured boiling point if available; the calculator then uses it for Tc and the error falls considerably." },
      { q: "What about values missing from the group table?", a: "Cells with no value in the Joback table (e.g. Vc and Cp of some nitrogen groups) are not calculated." },
    ],
    src: ["Joback & Reid (1987) Chem. Eng. Commun. 57, 233", "Poling, Prausnitz & O'Connell (2001) Ch. 2–3"],
  },
  smiles: {
    use: [
      "The ChemIP 'Joback group-contribution estimate' calculator splits one SMILES molecule into groups and fills in the counts. It reads lower-case aromatic atoms, ring numbers and bracket atoms.",
      "SMILES can also be pasted into the ChemIP 'Structure search' screen to find the same or similar substances and substructures.",
    ],
    faq: [
      { q: "Can one substance have several SMILES?", a: "Yes, depending on the order in which it is written. For comparison use a canonical SMILES or the InChIKey." },
      { q: "Can salts or mixtures be entered?", a: "The Joback calculator takes one molecule only. Treat fragments joined by a dot (.) separately." },
    ],
  },
  melting_point: {
    use: [
      "Used to judge solidification in storage and transfer (line plugging), the need for heat tracing, and solids handling. The ChemIP 'Joback group-contribution estimate' calculator gives an estimate, but its error is fairly large.",
      "A line run close to the melting point can plug if insulation or tracing fails, leading to pressure build-up or exposure during maintenance.",
    ],
    faq: [
      { q: "How reliable is the Joback melting point?", a: "It cannot reflect molecular symmetry or crystal structure, so its error is much larger than for boiling point. Use a measured value if available." },
      { q: "Are melting and freezing points the same?", a: "For a pure substance yes, but with supercooling the actual solidification temperature can be lower." },
    ],
  },
  formation_enthalpy: {
    use: [
      "The difference of ΔHf° between products and reactants gives the heat of reaction for a first look at adiabatic temperature rise and cooling capacity. The ChemIP 'Joback group-contribution estimate' calculator estimates the gas-phase value at 298 K.",
      "Small errors in estimates can become large differences in a heat of reaction, so runaway assessments use calorimetric measurements.",
    ],
    faq: [
      { q: "Can the Joback value be used for liquid-phase reactions?", a: "It is a gas-phase value, so correct it by the heat of vaporisation." },
      { q: "Why is a positive enthalpy of formation a warning sign?", a: "Such endothermic compounds can release heat on decomposition, a hint of reactivity hazard." },
    ],
  },
  formation_gibbs: {
    use: [
      "The reaction ΔG° = Σ ΔGf°(products) − Σ ΔGf°(reactants) gives K = exp(−ΔG°/RT), showing whether a reaction is thermodynamically possible. The ChemIP 'Joback group-contribution estimate' calculator estimates the gas-phase value at 298 K.",
      "Even with a negative ΔG° a slow reaction hardly proceeds, so look at kinetics as well.",
    ],
    faq: [
      { q: "What about K at temperatures other than 298 K?", a: "Move it with ΔHf° and the van't Hoff equation." },
      { q: "Is a substance with positive ΔGf° unstable?", a: "Decomposition to the elements is thermodynamically favoured, but the actual decomposition rate must be looked at separately." },
    ],
  },
  acentric_factor: {
    use: [
      "The third parameter of the Pitzer correlation and of equations of state such as Peng–Robinson, correcting for molecular shape where critical constants alone fall short. It is an input of the ChemIP 'Compressibility factor · gas density' calculator.",
      "Take values from property tables (SVNA Appendix B, Poling Appendix A, NIST WebBook); the correlation error grows for strongly polar substances.",
    ],
    faq: [
      { q: "How is ω defined?", a: "From the reduced vapour pressure at a reduced temperature of 0.7: ω = −1 − log₁₀(Psat/Pc)." },
      { q: "Which substances have a large ω?", a: "Molecules far from spherical, such as long-chain hydrocarbons and polar substances." },
    ],
    src: ["Pitzer & Curl (1957) J. Am. Chem. Soc. 79, 2369"],
  },
  reduced_property: {
    use: [
      "Tr and Pr give the compressibility factor from a generalised correlation. The ChemIP 'Compressibility factor · gas density' calculator reduces the entered T and P and returns Z and gas density.",
      "Where Tr is near 1 and Pr is large (near the critical point) Z departs strongly from 1, so ideal-gas calculations should not be used.",
    ],
    faq: [
      { q: "What about gas mixtures?", a: "Reduce with pseudo-critical constants averaged by mole fraction, as in Kay's rule." },
      { q: "Are absolute temperature and pressure used?", a: "Yes. Use kelvin and absolute pressure." },
    ],
  },
  rx_half_life: {
    use: [
      "The batch mode of the ChemIP 'Reaction engineering' calculator gives the half-life together with the time to the target conversion from the order, rate constant and initial concentration.",
      "For orders other than 1 the half-life depends on the initial concentration, so a half-life measured at laboratory concentration should not be carried over unchanged to process concentration.",
    ],
    faq: [
      { q: "What is the half-life formula for order n?", a: "For n ≠ 1, t½ = (2^(n−1) − 1)/((n − 1)·k·C_A0^(n−1))." },
      { q: "Is it used for substances that degrade in storage?", a: "Yes. The half-life at storage temperature helps estimate shelf life or re-test intervals." },
    ],
    src: ["Levenspiel (1999) Ch. 3", "Fogler (2016) Ch. 5"],
  },
  rx_order: {
    use: [
      "In the batch mode of the ChemIP 'Reaction engineering' calculator, order n and rate constant k give the time to target conversion and the half-life. For n ≠ 1, the unit of k must be (mol/L)^(1−n)·time⁻¹.",
      "The higher the order, the more sensitive the rate is to reactant concentration, so changes in semi-batch feed rate or dilution change the heat release rate substantially.",
    ],
    faq: [
      { q: "How is the order determined?", a: "By fitting experimental data with the initial-rate or integral method, not by guessing from stoichiometric coefficients." },
      { q: "Is the order entered for CSTRs in series?", a: "The calculator's series mode covers first-order reactions only." },
    ],
    src: ["Fogler (2016) Ch. 3"],
  },
  rx_equilibrium_k: {
    use: [
      "The adiabatic mode of the ChemIP 'Reaction engineering' calculator applies the van't Hoff equation to K at a reference temperature and the heat of reaction, and finds where the adiabatic operating line meets the equilibrium conversion curve (adiabatic equilibrium conversion).",
      "For an exothermic reversible reaction the adiabatic temperature rise lowers equilibrium conversion, so staged reactors with interstage cooling are considered.",
    ],
    faq: [
      { q: "Does Xe = K/(1 + K) always hold?", a: "It is for cases with no change in moles, such as liquid-phase A ⇌ B. Other stoichiometries have different expressions (Fogler Ch. 11)." },
      { q: "Which example are the defaults from?", a: "Fogler 5th ed. Example 11-3, adiabatic liquid-phase isomerisation of n-butane." },
    ],
    src: ["Fogler (2016) Ch. 11, Example 11-3"],
  },
  fg_dry_basis: {
    use: [
      "Combustion analysers usually condense the moisture from the sample and read dry-basis O₂ and CO₂. The ChemIP 'Flue gas analysis' calculator finds the excess air from measured dry O₂ or CO₂.",
      "Emission limits are usually stated dry and corrected to a reference oxygen level, so do not compare wet and dry values.",
    ],
    faq: [
      { q: "What is the dry CO₂ for methane at 10 % excess air?", a: "By hand calculation with air O₂ at 20.95 %: CO₂ 10.53 %, O₂ 2.105 %. Taking air O₂ as 21 % gives slightly different values." },
      { q: "Is the wet-basis value larger or smaller?", a: "It includes water vapour, so the wet-basis concentration of the same gas is smaller than the dry one." },
    ],
    src: ["ChemIP calc_flue_gas.jsx", "Felder & Rousseau (2015) Sec. 4.8"],
  },
  fg_stack_loss: {
    use: [
      "A rough check of boiler and furnace efficiency. The ChemIP 'Flue gas analysis' calculator computes qA = (t_A − t_L)·(A/(21 − O₂) + B) from flue gas temperature, combustion air temperature and dry O₂.",
      "Lowering flue gas temperature and excess air reduces the loss, but cooling the flue gas below the acid dew point causes corrosion.",
    ],
    faq: [
      { q: "Can it be used for a statutory efficiency test in Korea?", a: "The formula and coefficients are the small-furnace measurement formula of the German 1. BImSchV and do not replace a statutory test." },
      { q: "Do the coefficients change with fuel?", a: "Yes. A and B differ by fuel, so choose the fuel in the calculator." },
    ],
    src: ["1. BImSchV (2010) Anlage 2 No. 3.4.1", "ChemIP calc_flue_gas.jsx"],
  },
  fg_acid_dew_point: {
    use: [
      "Used to set the minimum wall temperature of economisers, air heaters and ducts in plants burning sulfur-bearing fuels. The ChemIP 'Flue gas analysis' calculator uses the Verhoff–Banchero equation.",
      "It depends strongly on the fraction of SO₂ converted to SO₃; the calculator's conversion fraction is an assumption, so read the result as a range.",
    ],
    faq: [
      { q: "Why is it above the water dew point?", a: "Sulfuric acid condenses at much higher temperatures than water, so even a little SO₃ raises the dew point sharply." },
      { q: "Is it a concern with sulfur-free fuels such as natural gas?", a: "Sulfuric acid dew point is hardly an issue, but below the water dew point condensate with CO₂ and NOx can still corrode." },
    ],
    src: ["Verhoff & Banchero (1974) Chem. Eng. Prog. 70(8), 71"],
  },
  oscillation_period: {
    use: [
      "The step response of the ChemIP 'Transfer-function tools' calculator gives the period of oscillation together with overshoot and decay ratio when ζ < 1. Compare it with the period read from plant trends to fit the process model.",
      "The period of sustained oscillation at the stability limit (ultimate period Pu) is an input to Ziegler–Nichols tuning.",
    ],
    faq: [
      { q: "Is there no period for ζ ≥ 1?", a: "Right. There is no oscillation, so the calculator gives no overshoot or period." },
      { q: "What if a loop cycles with a steady period in operation?", a: "Aggressive tuning or a non-linearity such as valve stiction may be the cause. The period and waveform help tell them apart." },
    ],
    src: ["Seborg et al. (2011) Ch. 5"],
  },
};

Object.assign(window, { GLOSSARY_GUIDE_THERMO_EN });
