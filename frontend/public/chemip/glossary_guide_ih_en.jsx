// Glossary practice notes · ih — "In practice" (use), FAQ (faq) and sources (src) per term key. English.
// Same keys as glossary_guide_ih.jsx. Shape: header comment of glossary_guide_registry.jsx. No Hangul in this file.

const GLOSSARY_GUIDE_IH_EN = {
  oel: {
    use: [
      "Read the Korean exposure limits (TWA, STEL, C) in SDS Section 8 first, and compare them with measurement results in the same unit and over the same averaging time.",
      "It is also the reference for respirator selection: choose a respirator whose assigned protection factor (APF) exceeds the hazard ratio, i.e. measured concentration divided by the exposure limit.",
      "Exposure limits are meant for evaluating workers' workplace exposure, so they are not used as-is for ambient air or community exposure; for carcinogens and sensitizers, keep exposure as low as practicable even below the limit.",
    ],
    faq: [
      { q: "Should I use the TLV, the PEL or the Korean limit?", a: "Statutory evaluation at Korean workplaces uses the Ministry of Employment and Labor (MOEL) exposure limits. ACGIH TLVs or OSHA PELs serve as management targets or reference values for substances without a Korean limit." },
      { q: "Is a substance without an exposure limit safe?", a: "No. It only means no limit has been set, so use the toxicity data in SDS Section 11 and foreign limits to reduce exposure. KOSHA E-G-19-2026 has a separate respirator selection procedure for substances without a limit." },
      { q: "What should be done when the exposure limit is exceeded?", a: "First apply engineering controls such as substitution, enclosure or local exhaust at the source process, and require suitable respirators until the improvement is in place. Measure again afterwards to confirm the effect." },
    ],
    src: ["MOEL Notice: Exposure Limits for Chemical Substances and Physical Agents (Korea)", "KOSHA GUIDE E-G-19-2026 (selection, use and management of respiratory protective equipment)"],
  },
  twa: {
    use: [
      "In work environment measurement, personal samples are collected for at least 6 hours per shift, continuously or in parts, to obtain the 8-hour TWA, which is compared with the TWA limit (KOSHA A-180-2020).",
      "The TWA changes depending on whether unsampled time is treated as zero exposure or as continuing at the same level, so record that assumption in the report.",
      "Shifts longer than 8 hours mean longer exposure and shorter recovery, so the limit is adjusted. Statutory evaluation in Korea follows the adjusted limits of the MOEL Notice on Work Environment Measurement and Quality Control.",
    ],
    faq: [
      { q: "Do I need to check both the TWA and the STEL?", a: "Yes. Even when the daily average is within the limit, short peaks can exceed the STEL or ceiling, so substances with both limits are judged against each separately." },
      { q: "How is the TWA calculated when concentration varies between periods?", a: "Divide the sum of concentration × time for each period by 8. The example in OSHA 1910.1000(d)(1) is (2×150 + 2×75 + 4×50) ÷ 8 = 81.25 ppm." },
      { q: "How do I treat periods without exposure, such as lunch?", a: "If there really was no exposure, set that period to zero and divide by 8. Setting unsampled time with actual exposure to zero underestimates the TWA, so state the basis for the assumption you use." },
    ],
    src: ["KOSHA GUIDE A-180-2020 (general technical guideline for work environment measurement and analysis)", "OSHA 29 CFR 1910.1000(d)(1)"],
  },
  stel: {
    use: [
      "For tasks with short high peaks, such as container filling, process sampling or filter changes, measure for 15 minutes and compare with the STEL (KOSHA A-180-2020).",
      "Exposure above the TWA but at or below the STEL is acceptable only if each episode lasts no more than 15 minutes, there are no more than 4 a day and they are at least 60 minutes apart.",
      "For substances with a STEL, respirators for short tasks are also chosen on the basis of the 15-minute peak concentration.",
    ],
    faq: [
      { q: "How long is a STEL sample?", a: "15 minutes, taken during the part of the task expected to give the highest concentration." },
      { q: "How does the STEL differ from the ceiling limit (C)?", a: "The STEL applies to a 15-minute average, while the ceiling must not be exceeded at any moment. Ceiling evaluation uses the shortest sampling time needed, or 15 minutes if that time cannot be specified (KOSHA A-180-2020)." },
      { q: "Can short-term exposure be ignored for substances without a STEL?", a: "Even if the statutory judgement uses the TWA, short high peaks should still be reduced. Foreign guidance on excursions above the TWA can be used for reference." },
    ],
    src: ["MOEL Notice on Exposure Limits for Chemical Substances and Physical Agents, Article 2", "KOSHA GUIDE A-180-2020"],
  },
  ceiling_limit: {
    use: [
      "Substances whose limit is marked with 'C' in the limit table or SDS Section 8 are managed by peak concentration; a single exceedance counts even if the average is low.",
      "Evaluate with a direct-reading instrument that follows concentration during the task, or sample for the shortest time needed; if that time cannot be specified, 15 minutes may be used (KOSHA A-180-2020).",
    ],
    faq: [
      { q: "Is a ceiling substance evaluated as an 8-hour TWA?", a: "No. The ceiling is an instantaneous limit, so it is not judged on a diluted 8-hour average. Sample briefly at the moments when peaks can occur." },
      { q: "What concentration should respirator selection use for a ceiling substance?", a: "Use the expected peak concentration for the hazard ratio. KOSHA E-G-19-2026 also says that, because concentration varies with work conditions, respirators should be chosen for the highest case." },
    ],
    src: ["KOSHA GUIDE A-180-2020", "KOSHA GUIDE E-G-19-2026"],
  },
  ppm: {
    use: [
      "Exposure limits for gases and vapors and gas detector readings are mostly in ppm. If the measured value and the limit use different units, convert with the molecular weight and molar volume before comparing.",
      "Sorbent tube results come out as mass (µg), so the KOSHA A-series sampling and analysis guides compute the ppm concentration with the molecular weight and 24.45 (air volume at 25 °C, 1 atm).",
    ],
    faq: [
      { q: "How do I convert ppm to mg/m³?", a: "mg/m³ = ppm × molecular weight ÷ 24.45 (25 °C, 1 atm). For example, 1 ppm of benzene (molecular weight 78.11) is about 3.19 mg/m³." },
      { q: "Can ppm be used for dust?", a: "No. ppm is a volume ratio, so it is used only for gases and vapors; dusts, fumes and mists are expressed in mg/m³." },
      { q: "How do I convert a gas concentration in % to ppm?", a: "1 % by volume is 10,000 ppm. Take care not to mix values given in %, such as oxygen level or lower explosive limit, with toxic limits in ppm." },
    ],
    src: ["KOSHA GUIDE A-129-2018 (sampling and analysis of isopropyl acetate), concentration formula"],
  },
  mgm3: {
    use: [
      "Limits for dusts, fumes, mists and metals are in mg/m³, so results are obtained directly as collected mass divided by sampled air volume.",
      "Sampled air volume is pump flow × sampling time, so an error in pre- and post-sampling flow calibration carries straight into the mg/m³ result.",
    ],
    faq: [
      { q: "How do I convert mg/m³ to ppm?", a: "ppm = mg/m³ × 24.45 ÷ molecular weight (25 °C, 1 atm). If temperature or pressure differ greatly, recompute the molar volume as Vm = R·T/P." },
      { q: "Different sources give slightly different ppm and mg/m³ values for the same substance. Why?", a: "They may use different reference temperatures or rounding. Statutory evaluation uses the value in the unit stated in the notice." },
    ],
  },
  molar_volume: {
    use: [
      "The ppm ↔ mg/m³ conversion conventionally uses 24.45 L/mol (25 °C, 1 atm), and the concentration formulas in the KOSHA sampling and analysis guides use the same value.",
      "Where conditions differ greatly, such as hot workplaces or markedly different pressure, using the molar volume from R·T/P reduces the error.",
    ],
    faq: [
      { q: "Should I use 22.4 or 24.45?", a: "22.4 L/mol is the value at 0 °C and 1 atm; workplace exposure conversions use 24.45 L/mol at 25 °C and 1 atm." },
      { q: "Is 25 °C also the basis for local exhaust airflow calculations?", a: "No. KOSHA E-G-21-2026 sets the standard condition for exhaust airflow calculations at 21 °C and 1 atm, so the reference state differs by purpose." },
    ],
    src: ["KOSHA GUIDE A-129-2018", "KOSHA GUIDE E-G-21-2026 (industrial ventilation systems)"],
  },
  molar_mass: {
    use: [
      "Use the molecular weight in SDS Section 9 for ppm ↔ mg/m³ conversion. A mixture has no single molecular weight, so convert each component separately.",
      "Hydrates and salts can share a similar name but differ in molecular weight, so confirm with the CAS number that it is the same substance as the one the limit covers.",
    ],
    faq: [
      { q: "How does a larger molecular weight affect mg/m³ at the same ppm?", a: "It rises proportionally: mg/m³ = ppm × molecular weight ÷ 24.45, so doubling the molecular weight doubles the mg/m³." },
      { q: "Which molecular weight applies to metal compounds?", a: "Metal limits are usually set as the metal element, so convert using the mass of the component the limit specifies, not the whole compound." },
    ],
  },
  exposure_index: {
    use: [
      "When several solvents are measured together, as with a toluene and xylene thinner, add measured concentration ÷ limit for each component to judge mixture exposure.",
      "Even when every component is below its own limit, an index above 1 means the mixture exceeds the limit, so do not stop at the individual verdicts in the results table.",
      "Sum only for additive effects. Components with different target organs and modes of action are judged separately.",
    ],
    faq: [
      { q: "What if the exposure index is 1.2?", a: "It exceeds the mixture limit. Tackling the source of the component with the largest ratio (Cᵢ/Tᵢ) first lowers the index most effectively." },
      { q: "Are all measured components added together?", a: "No. Add only components with additive effects on the same organ by the same mechanism; components acting independently are judged one by one (ACGIH TLVs for mixtures)." },
      { q: "Can TWA results and short-term results be added together?", a: "No. Combine values with the same averaging time only: TWA results against TWA limits and 15-minute results against STELs, as separate indices." },
    ],
    src: ["ACGIH TLVs and BEIs — TLVs for Mixtures", "OSHA 29 CFR 1910.1000(d)(2)"],
  },
  additive_effect: {
    use: [
      "Solvent mixtures that cause the same effect, such as central nervous system depression, are treated as additive and summed in the exposure index.",
      "The basis is the target organ and toxic effect information in SDS Section 11. Treating everything as independent without evidence can underestimate mixed exposure.",
    ],
    faq: [
      { q: "How do I decide whether effects are additive?", a: "Check in SDS Section 11 and the basis for the limits whether the components share target organs and modes of action. When unsure, summing them is the conservative choice." },
      { q: "How does it differ from synergism?", a: "Additive means the effects simply add up; synergism means combined exposure produces far more than the sum. The exposure index assumes additivity." },
    ],
  },
  brief_scala: {
    use: [
      "Using the unadjusted limit for shifts longer than 8 hours, such as 12-hour shifts, underestimates risk, so compare with the limit reduced by the factor RF.",
      "For example, a 12-hour shift gives RF = (8/12) × (24−12)/16 = 0.5, halving the limit.",
      "Statutory evaluation in Korea follows the adjusted limits of the MOEL Notice on Work Environment Measurement and Quality Control, so this formula is for reference and internal management.",
    ],
    faq: [
      { q: "Can the limit be raised for shifts shorter than 8 hours?", a: "Generally not. The Brief & Scala adjustment is used to lower the limit for longer shifts." },
      { q: "Does it apply to every substance?", a: "It may not suit irritants, locally acting substances, or substances with very short or very long biological half-lives." },
    ],
    src: ["Brief & Scala (1975), Am. Ind. Hyg. Assoc. J. 36(6)"],
  },
  permissible_limit: {
    use: [
      "For agents with a mandatory limit, a result above the limit is itself a violation, so plan improvements for them ahead of substances with advisory limits only.",
      "When introducing a new material, check SDS Section 15 (regulatory information) for mandatory-limit status so measurement and control can be planned in advance.",
    ],
    faq: [
      { q: "How does a mandatory limit differ from an exposure limit?", a: "Both are expressed as TWA and STEL values, but the mandatory limit is a legal duty the employer must meet, and violation is punishable. Exposure limits are advisory management values." },
      { q: "Where do I check whether an agent has a mandatory limit?", a: "The covered agents are listed in the Enforcement Decree of the Occupational Safety and Health Act, so check the decree together with SDS Section 15." },
    ],
    src: ["Occupational Safety and Health Act (Korea), Article 106"],
  },
  work_env_measurement: {
    use: [
      "Measurement starts with a preliminary survey (SDS review, process observation, interviews) to draw up a plan, and is then carried out mainly with personal samples (KOSHA A-180-2020).",
      "Samples are collected for at least 6 hours per shift, continuously or in parts; STEL evaluation uses 15-minute samples.",
      "Unit work areas marked as exceeding the limit go to the top of the improvement list; KOSHA H-75-2015 likewise gives priority to places that exceed or may exceed the limit.",
    ],
    faq: [
      { q: "How often is measurement done?", a: "As a rule at least once every 6 months. The interval can be shortened, for example when limits are exceeded; KOSHA E-G-17-2026 states that workplaces where a reproductive toxicant exceeded its limit are measured at least once every 3 months." },
      { q: "What must be done when results exceed the exposure limit?", a: "Plan and carry out improvements such as substitution, enclosure or local exhaust at the source, and provide suitable respirators until then. Measure again after the improvement to confirm the effect." },
      { q: "Must workers be told the results?", a: "Yes, results must be communicated to workers (e.g. KOSHA E-G-17-2026). KOSHA H-75-2015 includes worker representative participation in measurement and communication of results as evaluation items." },
    ],
    src: ["Occupational Safety and Health Act (Korea), Article 125", "KOSHA GUIDE A-180-2020", "KOSHA GUIDE H-75-2015 (workplace environment evaluation)", "KOSHA GUIDE E-G-17-2026 (health management where reproductive toxicants are handled)"],
  },
  personal_sample: {
    use: [
      "Attach the sampler inlet in the worker's breathing zone (usually on the collar) and the pump on the belt so it does not hinder the work.",
      "The minimum number of samples per unit work area depends on the number of workers; with one worker, one sample is collected (KOSHA A-180-2020).",
      "Even for workers wearing respirators, the sampler is placed outside the mask so it measures the workplace concentration.",
    ],
    faq: [
      { q: "Why do personal and area sample results differ?", a: "Workers move close to sources as they work, so personal samples are often higher. Exposure is judged from personal samples." },
      { q: "How are workers chosen for sampling?", a: "Within a similar exposure group, give priority to the workers expected to have the highest exposure." },
    ],
    src: ["KOSHA GUIDE A-180-2020"],
  },
  area_sample: {
    use: [
      "Used to map concentrations around sources, compare before and after local exhaust improvements, or when personal sampling is impractical.",
      "Judging worker exposure from area samples can under- or overestimate it, so exposure is judged from personal samples as a rule.",
    ],
    faq: [
      { q: "Where should an area sampler be placed?", a: "Usually near breathing height at the work position; record the location according to the purpose (source characterization or background level)." },
      { q: "What are area sample results used for?", a: "For judging equipment and processes: checking ventilation performance, ranking sources and comparing the effect of improvements." },
    ],
  },
  special_health_exam: {
    use: [
      "When SDS Section 15 or measurement results show handling of an agent subject to special examination, add the workers to the list for pre-placement and periodic examinations.",
      "A preliminary survey that identifies the agents correctly is the starting point (KOSHA H-45-2022), and whether subjects and test items are appropriate is an evaluation item for workplace health management (KOSHA H-75-2015).",
      "Work areas where workers are found to need observation or to have occupational disease findings move up the improvement priority list (KOSHA H-75-2015).",
    ],
    faq: [
      { q: "Can a general health examination replace it?", a: "No. The special examination is a separate examination with test items set for each hazardous agent." },
      { q: "How are timing and frequency set?", a: "The first examination and the interval are set for each agent. For example, KOSHA H-147-2021 lists some specially controlled substances with a first examination within 6 months and a 12-month interval." },
      { q: "When is the pre-placement examination done?", a: "Before the worker is assigned to the covered job; its results support the fitness-for-work decision and serve as a baseline for later comparison." },
    ],
    src: ["Occupational Safety and Health Act (Korea), Article 130", "KOSHA GUIDE H-45-2022 (preliminary survey for special health examinations)", "KOSHA GUIDE H-147-2021 (work environment management for specially controlled substances)", "KOSHA GUIDE H-75-2015"],
  },
  bei: {
    use: [
      "For substances readily absorbed through the skin, or to check how well protective equipment works, look at blood or urine indices alongside air measurements.",
      "Results change greatly if the specified sampling time (end of shift, end of work week and so on) is missed, so agree the schedule with the examination institution in advance.",
      "KOSHA publishes separate H-series guides on analyzing biological exposure indices for lead, cadmium, mercury, chromium, nickel and other substances.",
    ],
    faq: [
      { q: "What if air levels are low but the BEI is high?", a: "Suspect other routes such as skin absorption, smoking or eating with contaminated hands, or not wearing protective equipment. Check work habits and washing facilities." },
      { q: "Does exceeding a BEI mean occupational disease?", a: "No. A BEI indicates the degree of exposure and is not a diagnostic criterion, but it signals that exposure needs control, so find and reduce the cause." },
    ],
    src: ["ACGIH TLVs and BEIs", "KOSHA GUIDE H-21-2021 (analysis of biological exposure indices for lead)"],
  },
  hazardous_agent: {
    use: [
      "Cross-checking SDS Section 15 against the site chemical inventory and listing in one table which substances need measurement, special examinations or mandatory limits makes management easier.",
      "Physical agents such as noise, heat and dust are hazardous agents too, so include them in the hazard list for each process.",
    ],
    faq: [
      { q: "Are hazardous agent and hazardous substance the same thing?", a: "Hazardous agent is broader: besides chemicals it covers physical agents such as noise, vibration and heat, and biological agents." },
      { q: "Where can I see which controls apply to our substance?", a: "SDS Section 15 states whether it is subject to measurement, special examinations or controlled-substance rules. The Korean regulation information on the ChemIP substance page can be checked as well." },
    ],
    src: ["Occupational Safety and Health Act (Korea), Article 104"],
  },
  respirator: {
    use: [
      "Respirators are for exposure that remains after engineering controls, short tasks under one hour, emergency escape, interim protection while controls are installed, and breakdowns or rescue (the reasons for use listed in KOSHA E-G-19-2026).",
      "The selection order is: oxygen deficiency or confined space → at or above IDLH → particulate or gas/vapor → hazard ratio against the assigned protection factor.",
      "The most common mistake is using a gas mask in an oxygen-deficient space; air-purifying respirators cannot supply oxygen.",
    ],
    faq: [
      { q: "Should I use a particulate respirator or a gas mask?", a: "Use a particulate respirator for dust, fume and mist, a gas mask for gases and vapors, and a combination respirator or supplied-air respirator when both are present (KOSHA E-G-19-2026)." },
      { q: "What is used where oxygen is deficient?", a: "An SCBA or supplied-air respirator. Gas masks must never be used in confined spaces with an asphyxiation risk or for substances with no available cartridge either." },
      { q: "Can respirators alone fix an exceedance?", a: "Respirators are the last resort. Apply engineering controls such as substitution, enclosure and local exhaust first, and use respirators for the remaining exposure." },
    ],
    src: ["KOSHA GUIDE E-G-19-2026 (selection, use and management of respiratory protective equipment)"],
  },
  apf: {
    use: [
      "Compute the hazard ratio as measured concentration ÷ exposure limit and choose a respirator with a larger APF. For example, toluene at 1,500 ppm against a 50 ppm limit gives a ratio of 30, so a non-powered half mask (APF 10) cannot be used (example in KOSHA E-G-19-2026).",
      "The APFs in Table 4 of KOSHA E-G-19-2026 are 10 for a non-powered half mask, 50 for a non-powered full facepiece, 50 for powered or supplied-air half masks, 1,000 for powered or supplied-air full facepieces and 10,000 for SCBA.",
    ],
    faq: [
      { q: "What APF applies to loose-fitting hoods?", a: "KOSHA E-G-19-2026 lists hoods as 25 or 1,000, but they count as 25 unless the manufacturer provides evidence for 1,000." },
      { q: "If the APF is sufficient, can it be used for any substance?", a: "No. The APF applies only when a cartridge exists for that contaminant; for substances without one, use positive-pressure atmosphere-supplying respirators regardless of concentration." },
      { q: "Is the APF guaranteed without a fit test?", a: "No. The APF is what a well-trained wearer can expect when the respirator is worn properly, so tight-fitting types must pass a fit test to achieve it." },
    ],
    src: ["KOSHA GUIDE E-G-19-2026 (selection, use and management of respiratory protective equipment)", "OSHA 29 CFR 1910.134"],
  },
  fit_test: {
    use: [
      "Fit-test tight-fitting respirators when first selected, when changing to another product and when the face shape changes significantly, and at least once a year thereafter (KOSHA E-G-19-2026).",
      "The user seal check done at each donning (positive and negative pressure checks) does not replace a fit test; it confirms daily fit.",
    ],
    faq: [
      { q: "Should I do a qualitative or a quantitative fit test?", a: "A qualitative test relies on the wearer sensing a taste or odor agent; a quantitative test measures inside and outside concentrations with an instrument to give a fit factor. Quantitative testing suits full facepieces with high protection factors." },
      { q: "Is a pass valid with a beard?", a: "Facial hair under the sealing surface lets air leak, so tight-fitting masks cannot perform properly. Shave or consider a loose-fitting type such as a hood." },
      { q: "Who performs the test?", a: "A person trained in respiratory protection and fit testing (KOSHA E-G-19-2026)." },
    ],
    src: ["KOSHA GUIDE E-G-19-2026 (selection, use and management of respiratory protective equipment)"],
  },
  dust_mask: {
    use: [
      "The class depends on the substance: Table 6 of KOSHA E-G-19-2026 recommends special class or better for prohibited, permit-required and specially controlled substances even below the limit, and class 2 or better for other general dust.",
      "Above 10 times the limit a half mask becomes insufficient: up to 50 times, full facepiece, powered or supplied-air types are recommended, and beyond 50 times, powered or supplied-air full facepieces or hoods (same table).",
    ],
    faq: [
      { q: "Which class is used for welding fume?", a: "Thermally generated dust such as metal fume needs class 1 or better; raise it to special class if the fume contains a specially controlled substance such as hexavalent chromium." },
      { q: "Does a particulate respirator stop solvent vapor?", a: "No. It filters only particles; for gases and vapors use a gas mask or combination respirator." },
    ],
    src: ["KOSHA GUIDE E-G-19-2026 (selection, use and management of respiratory protective equipment)"],
  },
  gas_mask: {
    use: [
      "Cartridges are specific to the target gas, so match the respirator recommended in SDS Section 8 with the cartridge color code. Using an organic vapor cartridge against acid gas is a common mistake.",
      "For gases and vapors up to 10 times the limit a gas mask or better is recommended; up to 50 times, full facepiece, powered or supplied-air types; above 50 times, powered or supplied-air full facepieces or hoods (KOSHA E-G-19-2026, Table 7).",
    ],
    faq: [
      { q: "When should cartridges be changed?", a: "Set a change schedule from the service life estimated for the use conditions, before odor or irritation is noticed; if you smell the contaminant, breakthrough has already happened." },
      { q: "Can it be used where oxygen is low?", a: "No. Below 18 % oxygen use an SCBA or supplied-air respirator." },
    ],
    src: ["KOSHA GUIDE E-G-19-2026 (selection, use and management of respiratory protective equipment)"],
  },
  cartridge_breakthrough: {
    use: [
      "Service life varies greatly with workplace concentration, work rate (breathing volume) and humidity, so set change intervals by calculation and records, not by workers' senses.",
      "KOSHA E-G-19-2026 notes that higher work intensity increases breathing volume and shortens cartridge service time.",
    ],
    faq: [
      { q: "How is service life estimated?", a: "A common estimate is standard breakthrough time × test gas concentration ÷ workplace concentration. Allow a margin because humidity and breathing rate can shorten it." },
      { q: "What about substances with poor warning properties?", a: "Breakthrough cannot be detected by smell, so follow the calculated change schedule strictly or consider atmosphere-supplying respirators." },
    ],
    src: ["KOSHA GUIDE E-G-19-2026 (selection, use and management of respiratory protective equipment)"],
  },
  airline_respirator: {
    use: [
      "Used where oxygen deficiency is possible, for substances without a cartridge and for work at or above IDLH. Manage the quality of the supplied air as well (compressor intake location, oil and carbon monoxide contamination).",
      "Plan hose length and routing in advance, and have an attendant make sure the hose is not kinked or crushed.",
    ],
    faq: [
      { q: "How does it differ from an SCBA?", a: "A supplied-air respirator draws outside air through a hose and can be used for long periods but limits movement to the hose length; an SCBA allows free movement but lasts only as long as its cylinder." },
      { q: "What is its assigned protection factor?", a: "In Table 4 of KOSHA E-G-19-2026, supplied-air half masks are 50, full facepieces 1,000 and hoods 25 or 1,000." },
    ],
    src: ["KOSHA GUIDE E-G-19-2026 (selection, use and management of respiratory protective equipment)"],
  },
  scba: {
    use: [
      "Used for firefighting, leaks at or above IDLH or of unknown concentration, and rescue from oxygen-deficient confined spaces. KOSHA E-G-19-2026 specifies SCBA for firefighting.",
      "Because service time is set by cylinder capacity, check the remaining pressure before entry and allow for the time needed to get out.",
    ],
    faq: [
      { q: "What is its assigned protection factor?", a: "10,000 in Table 4 of KOSHA E-G-19-2026, the highest of all types." },
      { q: "Is an SCBA always required for confined space work?", a: "KOSHA E-G-19-2026 calls for self-contained respirators with an APF of 10,000 when a confined space has a risk of oxygen deficiency or sudden release of hazardous substances." },
    ],
    src: ["KOSHA GUIDE E-G-19-2026 (selection, use and management of respiratory protective equipment)"],
  },
  confined_space: {
    use: [
      "Measure oxygen and toxic gases before work, then proceed with an entry permit, ventilation, an attendant and a headcount of entrants (KOSHA E-G-18-2026).",
      "Measure before the day's work starts, before work resumes after a shift change, when everyone returns after leaving the space, when ventilation or workers' health shows a problem, and continuously where toxic gas may evolve.",
      "In asphyxiation incidents rescuers often collapse too, so rescue only with supplied-air respirators or by hauling out with a harness and lifeline from outside.",
    ],
    faq: [
      { q: "Where should measurements be taken?", a: "At three or more points both vertically and horizontally in the work area, centred on workers' breathing positions; judge by the highest value among the points (KOSHA E-G-18-2026)." },
      { q: "What level of flammable gas is acceptable?", a: "KOSHA E-G-18-2026 sets flammable gases, vapors and mists below 10 % of the lower explosive limit." },
      { q: "Can measurement be skipped if the space is ventilated?", a: "No. Confirm adequate air by measurement after ventilating, and keep checking during the work." },
    ],
    src: ["Rules on Occupational Safety and Health Standards (Korea), Article 618", "KOSHA GUIDE E-G-18-2026 (confined space entry programs)"],
  },
  oxygen_deficiency: {
    use: [
      "It occurs mainly with nitrogen purging, in tanks and manholes, fermentation and sewage facilities, and where dry ice or inert gases are used. Check with an oxygen meter before entry.",
      "Where oxygen deficiency exists or is possible, use only an SCBA or supplied-air respirator; gas masks and particulate respirators cannot supply oxygen.",
    ],
    faq: [
      { q: "What are the oxygen criteria?", a: "Below 18 % is oxygen deficiency; adequate air is at least 18 % and below 23.5 % (OSH Standards Rules, Article 618; KOSHA E-G-18-2026)." },
      { q: "Why is 23.5 % or more a problem?", a: "Excess oxygen makes ignition easier and burning faster, raising fire risk, which is why adequate air has an upper limit." },
    ],
    src: ["Rules on Occupational Safety and Health Standards (Korea), Article 618", "KOSHA GUIDE E-G-18-2026 (confined space entry programs)"],
  },
  adequate_air: {
    use: [
      "Compare the pre-entry results for all four items (oxygen, carbon dioxide, hydrogen sulfide, carbon monoxide) with the criteria, and do not enter if any one is out of range.",
      "Where flammables are present, check the percentage of the lower explosive limit as well (KOSHA E-G-18-2026: flammable gases, vapors and mists below 10 % of the LEL).",
    ],
    faq: [
      { q: "How should the gas monitor be maintained?", a: "Calibrate against reference concentrations and alarm set points before measuring, and maintain accuracy and precision through upkeep (KOSHA E-G-18-2026)." },
      { q: "How are deep tanks measured?", a: "Use a sampling hose from outside at several depths, and read the value only after drawing through more than the hose's internal volume (KOSHA E-G-18-2026)." },
    ],
    src: ["Rules on Occupational Safety and Health Standards (Korea), Article 618", "KOSHA GUIDE E-G-18-2026 (confined space entry programs)"],
  },
  direct_reading: {
    use: [
      "Used for pre-entry testing of confined spaces, leak checks and quick checks of local exhaust improvements. It does not replace the sampling and analysis of statutory measurement.",
      "Sensors can respond to other gases (cross-sensitivity) and lose sensitivity over time, so calibrate before use and check regularly.",
    ],
    faq: [
      { q: "How do detector tubes differ from gas monitors?", a: "A detector tube is a single-use glass tube that shows the concentration of one substance as a length of color change; a gas monitor uses sensors to display concentration continuously and sound alarms." },
      { q: "Can direct-reading results be used to judge exceedance?", a: "Use them as indicative values; the statutory judgement is based on measurement results obtained by the prescribed sampling and analysis methods." },
    ],
    src: ["KOSHA GUIDE E-G-18-2026 (confined space entry programs)"],
  },
  lev: {
    use: [
      "Before installing, check whether substitution, reducing emissions or simply closing lids could solve the problem (KOSHA E-G-21-2026).",
      "To keep performance, do a daily check before work and a quarterly (once every 3 months) inspection of fan condition and differential pressure (KOSHA E-G-21-2026).",
      "Without makeup air equal to the exhaust, the room goes negative and capture velocity drops. Supply air should flow from behind the worker toward the hood.",
    ],
    faq: [
      { q: "When should local exhaust systems be inspected?", a: "KOSHA E-G-21-2026 lists: before first use after installation, before use after modification or repair, when subject to safety inspection, and when measurement results over the last 2 years reached 50 % or more of the limit." },
      { q: "What usually causes low capture velocity?", a: "Common causes are badly set dampers, duct leaks, insufficient makeup air, slack belts, clogged air cleaners and working too far from the hood (KOSHA E-G-21-2026, Table 10)." },
      { q: "Where should the stack discharge?", a: "Outdoors, without re-entry. The criteria in KOSHA H-75-2015 rate a stack as good when it is at least 1.5 m above the roof or at least 0.5 times the building height." },
    ],
    src: ["KOSHA GUIDE E-G-21-2026 (industrial ventilation systems)", "KOSHA GUIDE H-75-2015 (workplace environment evaluation), Annex 2"],
  },
  lev_hood: {
    use: [
      "Make the hood an enclosing type wherever possible; if the source cannot be enclosed, place an exterior hood as close as possible, and use a receiving hood when the contaminant moves in a set direction (KOSHA E-G-21-2026).",
      "Fit each hood with a damper to set the capture velocity, except in systems designed by the balanced-pressure method, where dampers are avoided where possible.",
    ],
    faq: [
      { q: "How can hood performance be checked quickly?", a: "Release smoke from a smoke tube and see whether it is drawn into the hood for a rough check; quantitative evaluation uses an anemometer and static pressure measurements (KOSHA E-G-21-2026)." },
      { q: "Is a fan near the hood acceptable?", a: "A fan blowing from behind the worker can disrupt hood capture, so avoid it or redirect it (KOSHA E-G-21-2026)." },
    ],
    src: ["KOSHA GUIDE E-G-21-2026 (industrial ventilation systems)"],
  },
  lev_hood_enclosing: {
    use: [
      "Fume hoods, spray booths and glove boxes are typical. Make the back of the hood deeper or add a plenum so face velocity is uniform (KOSHA E-G-21-2026).",
      "Capture velocity for enclosing hoods is measured at the opening; for controlled hazardous substances it is 0.4 m/s for gases and 0.7 m/s for particulates (KOSHA H-75-2015, Annex 2).",
    ],
    faq: [
      { q: "What happens if the opening is enlarged?", a: "Face velocity drops for the same airflow. If the opening is larger than designed, the remedy is to reduce it (KOSHA E-G-21-2026, Table 10)." },
      { q: "What if work is done outside the hood?", a: "The advantage of enclosure is lost; change the work method so the task takes place inside the hood." },
    ],
    src: ["KOSHA GUIDE E-G-21-2026 (industrial ventilation systems)", "KOSHA GUIDE H-75-2015 (workplace environment evaluation), Annex 2"],
  },
  lev_hood_capturing: {
    use: [
      "Distance to the source governs exterior hood performance, so fixing the work position close to the hood is the cheapest improvement.",
      "A plain-opening exterior hood must have a flange (KOSHA E-G-21-2026), which lowers the airflow needed for the same capture velocity.",
    ],
    faq: [
      { q: "What capture velocities apply to exterior hoods?", a: "For controlled hazardous substances: gases 0.5 m/s for side- or down-draft and 1.0 m/s for up-draft; particulates 1.0 m/s side or down and 1.2 m/s up (KOSHA H-75-2015, Annex 2)." },
      { q: "How much more airflow is needed if the distance doubles?", a: "For a plain opening in free space Q = V(10X² + A), so the X² term makes the required flow rise steeply with distance." },
    ],
    src: ["KOSHA GUIDE E-G-21-2026 (industrial ventilation systems)", "KOSHA GUIDE H-75-2015 (workplace environment evaluation), Annex 2"],
  },
  lev_hood_receiving: {
    use: [
      "Place it where the contaminant moves by itself, as with canopies over furnaces or grinder guards. Fitting a canopy over a room-temperature process with no thermal plume is a common mistake.",
      "With a canopy over a heat source, a worker leaning between source and hood puts the plume through the breathing zone, so check work posture too.",
    ],
    faq: [
      { q: "What should be checked if a receiving hood lacks capacity?", a: "The air entrained by the plume may have been underestimated; recalculate it and increase the exhaust flow (KOSHA E-G-21-2026, Table 10)." },
      { q: "Are there separate criteria for grinder hoods?", a: "Yes. Dust hoods for machines with rotating parts have their own capture velocities by installation method (KOSHA E-G-21-2026, Appendix 2)." },
    ],
    src: ["KOSHA GUIDE E-G-21-2026 (industrial ventilation systems)"],
  },
  lev_capture_velocity: {
    use: [
      "Measure at the opening for enclosing hoods and at the farthest source or work point for exterior and receiving hoods. Measuring at the wrong point and passing the hood is a common error.",
      "For controlled hazardous substances the values are gases: enclosing 0.4, exterior side or down 0.5, up 1.0 m/s; particulates: enclosing 0.7, exterior side or down 1.0, up 1.2 m/s (KOSHA H-75-2015, Annex 2).",
    ],
    faq: [
      { q: "Is it measured with all hoods open?", a: "Yes. For dust local exhaust, the criterion is the capture velocity with all hoods open (KOSHA E-G-21-2026, Appendix 2)." },
      { q: "What percentage of the criterion counts as good?", a: "The evaluation criteria in KOSHA H-75-2015 rate 90 % or more of the value as good, below 70 % as insufficient and below 50 % as poor." },
    ],
    src: ["Rules on Occupational Safety and Health Standards (Korea)", "KOSHA GUIDE H-75-2015 (workplace environment evaluation), Annex 2", "KOSHA GUIDE E-G-21-2026 (industrial ventilation systems)"],
  },
  lev_duct: {
    use: [
      "Provide cleanout doors because dust and fume can settle, and fit drain valves on ducts where condensation occurs (KOSHA E-G-21-2026).",
      "Place velocity measurement ports at least 7.5 duct diameters downstream of elbows, hoods and junctions (KOSHA E-G-21-2026).",
    ],
    faq: [
      { q: "How is duct material chosen?", a: "Choose a material resistant to the substances handled (acids, alkalis, solvents). Table 3 of KOSHA E-G-21-2026 summarizes resistance by material." },
      { q: "Can a branch be added later?", a: "Adding one can upset the airflow balance of existing hoods, so recalculate pressure losses and check the fan capacity." },
    ],
    src: ["KOSHA GUIDE E-G-21-2026 (industrial ventilation systems)"],
  },
  lev_transport_velocity: {
    use: [
      "If a dust duct falls below transport velocity, dust settles, blocks the duct and eventually reduces hood flow. Closing branches or throttling dampers easily causes this.",
      "Duct diameter is set from required flow and transport velocity; a larger diameter lowers pressure loss but reduces velocity and can cause settling.",
    ],
    faq: [
      { q: "Does transport velocity matter for gases and vapors only?", a: "Gases and vapors are carried at low velocity, but processes that condense or form mist still need attention to deposits and drainage." },
      { q: "How is transport velocity checked?", a: "Measure at the duct test ports with a pitot tube or anemometer and compare with the design value." },
    ],
    src: ["KOSHA GUIDE E-G-21-2026 (industrial ventilation systems)"],
  },
  lev_static_pressure: {
    use: [
      "Measuring hood static pressure regularly and comparing it with the baseline reveals duct blockage, leaks or fan problems early.",
      "Ducts on the fan suction side are under negative pressure and on the discharge side positive, so the sign of the reading confirms the location.",
    ],
    faq: [
      { q: "What does a hood static pressure higher than baseline mean?", a: "Resistance downstream (duct or cleaner) may have increased or flow may have dropped, so check the air cleaner differential pressure and the ductwork." },
      { q: "How does static pressure differ from total pressure?", a: "Total pressure is static plus velocity pressure; static pressure acts on the duct wall regardless of flow." },
    ],
  },
  lev_velocity_pressure: {
    use: [
      "Measure velocity pressure with a pitot tube to obtain duct velocity, then multiply by the cross-section for flow. For standard air V (m/s) = 4.043√VP (mmH₂O).",
      "Losses in fittings such as hoods and elbows are calculated as multiples of velocity pressure (F × VP), so it is the basic quantity of design calculations.",
    ],
    faq: [
      { q: "Can velocity pressure be negative?", a: "No. It is always positive, so a negative reading means the method or instrument needs checking." },
      { q: "Where in the duct should it be measured?", a: "Where flow is uniform, at least 7.5 diameters downstream of elbows and junctions, averaging several points across the section (KOSHA E-G-21-2026)." },
    ],
    src: ["KOSHA GUIDE E-G-21-2026 (industrial ventilation systems)"],
  },
  lev_total_pressure: {
    use: [
      "Fan selection needs the total pressure loss of the whole system; leaving out the air cleaner loss leaves the fan undersized.",
      "The difference in total pressure between two points is the loss over that section, so section-by-section readings locate abnormal losses such as blockages or leaks.",
    ],
    faq: [
      { q: "What does the total pressure difference across the fan mean?", a: "It is the energy the fan adds to the air, called fan total pressure, and is the value compared with the fan curve." },
      { q: "What happens if pressure loss is underestimated?", a: "The expected flow is not achieved and capture velocity falls short. KOSHA E-G-21-2026 lists replacing or upgrading the fan as remedies." },
    ],
    src: ["KOSHA GUIDE E-G-21-2026 (industrial ventilation systems)"],
  },
  lev_loss_coefficient: {
    use: [
      "Add F × VP for hood entry, elbows and junctions to get the system pressure loss, using F values from manufacturers or design manuals.",
      "Measuring hood static pressure and duct velocity pressure lets you back-calculate the entry loss coefficient from SPₕ = VP(1 + F) to check hood condition.",
    ],
    faq: [
      { q: "How does it convert to the coefficient of entry Ce?", a: "F = 1/Ce² − 1 and Ce = 1/√(1 + F); the closer Ce is to 1, the lower the hood loss." },
      { q: "Does reducing elbows help much?", a: "Yes. Each bend adds loss, so shorter ducts with fewer bends deliver more flow from the same fan." },
    ],
  },
  lev_fan_laws: {
    use: [
      "Use them to estimate the effect and cost of raising fan speed by changing pulleys: a 10 % speed increase raises flow by 10 % and power by about 33 %.",
      "Because power rises with the cube of speed, confirm the motor rating is sufficient before increasing speed.",
    ],
    faq: [
      { q: "What happens to static pressure if speed doubles?", a: "It is proportional to the square of speed, so it becomes four times higher." },
      { q: "When do the fan laws not hold?", a: "They hold for the same fan type and unchanged system resistance; if damper settings or ductwork change, they no longer apply directly." },
    ],
  },
  air_cleaner: {
    use: [
      "A clogged air cleaner raises pressure loss and weakens hood suction, so fit a differential pressure gauge to decide when to clean or replace (KOSHA E-G-21-2026).",
      "Choose the method to suit the dust (particle size, stickiness, explosibility); for combustible dust collectors, review explosion protection as well.",
    ],
    faq: [
      { q: "Should the fan go before or after the air cleaner?", a: "After it, as a rule. It may go before only when the fan is not at risk of corrosion, abrasion or explosion from the contaminant (KOSHA E-G-21-2026)." },
      { q: "When should adsorbent be replaced?", a: "Saturated adsorbent loses efficiency and changes pressure loss, so set the interval from outlet concentration, differential pressure or hours of use." },
    ],
    src: ["KOSHA GUIDE E-G-21-2026 (industrial ventilation systems)"],
  },
  general_ventilation: {
    use: [
      "Used for heat, moisture and low-toxicity gases or vapors released from scattered sources where local exhaust is technically or economically impractical, including chemical stores that people enter (KOSHA E-G-21-2026).",
      "Place the exhaust fan near the source and the supply inlet behind the workers so clean air passes the workers toward the source.",
    ],
    faq: [
      { q: "How is the required ventilation rate calculated?", a: "The dilution formula in KOSHA E-G-21-2026, Appendix 1, is Q = 24.1 × S × G × K × 10⁶ ÷ (M × TLV) in m³/h, where 24.1 is the molar volume at 21 °C and K is 1 to 3 depending on mixing." },
      { q: "Is dilution ventilation enough for highly toxic substances?", a: "With high toxicity or fixed sources, local exhaust is the rule. Dilution cannot reliably lower the concentration in workers' breathing zones." },
    ],
    src: ["KOSHA GUIDE E-G-21-2026 (industrial ventilation systems)"],
  },
  ventilation_rate: {
    use: [
      "In dilution design, confirm the rate meets the requirement derived from generation rate and the exposure limit; for fire and explosion prevention, calculate separately from the lower explosive limit (KOSHA E-G-21-2026, Appendix 1).",
      "The design rate is achieved only if supply air equal to the exhaust can enter.",
    ],
    faq: [
      { q: "Which is larger, the rate for health or for explosion prevention?", a: "Usually the exposure limit is far below the LEL, so the health-based rate is larger. Calculate both and use the larger." },
      { q: "How is the rate converted to air changes per hour?", a: "ACH = ventilation rate (m³/min) × 60 ÷ room volume (m³)." },
    ],
    src: ["KOSHA GUIDE E-G-21-2026 (industrial ventilation systems)"],
  },
  mixing_factor: {
    use: [
      "With incomplete mixing, concentrations near the source exceed the average, so the theoretical rate is multiplied by the mixing factor as a margin.",
      "Where poor inlet and outlet placement short-circuits the air, use a larger mixing factor or rearrange the supply and exhaust.",
    ],
    faq: [
      { q: "What value of K should be used?", a: "It depends on the source: ACGIH-based references typically use 3 to 10, while KOSHA E-G-21-2026, Appendix 1, uses 1 for good mixing, 2 for average and 3 for poor mixing. Record which basis was used." },
      { q: "Is a larger K always safer?", a: "It raises the airflow and cost but high concentrations near the source can remain; the real fix is local exhaust or better air distribution." },
    ],
    src: ["KOSHA GUIDE E-G-21-2026 (industrial ventilation systems)", "ACGIH Industrial Ventilation"],
  },
  generation_rate: {
    use: [
      "Solvent usage records (L or kg per hour) are the basis for the vapor generation rate, so keep usage records by process together with the ventilation design.",
      "Not subtracting the amount that stays in the product or goes to waste overstates generation and gives a conservative ventilation rate.",
    ],
    faq: [
      { q: "How is liquid usage converted into vapor generation?", a: "Multiply usage (L/h) by specific gravity for mass, then convert to gas volume with the molecular weight and molar volume; the dilution formula in KOSHA E-G-21-2026, Appendix 1, includes this step." },
      { q: "What about intermittent use?", a: "Use the peak rate during actual use rather than the average, so high concentrations during the task are not missed." },
    ],
    src: ["KOSHA GUIDE E-G-21-2026 (industrial ventilation systems)"],
  },
  ach: {
    use: [
      "Used to compare ventilation of spaces such as offices, warehouses and stores. For workrooms with sources, judge by the required rate based on generation rather than air changes.",
      "Even at the same ACH, concentrations near a source can be high if the air does not mix well.",
    ],
    faq: [
      { q: "How is ACH calculated?", a: "ACH = ventilation rate (m³/min) × 60 ÷ room volume (m³)." },
      { q: "Does meeting an ACH target guarantee compliance?", a: "No. Exposure depends on generation, mixing and worker position, so confirm by measurement." },
    ],
  },
  control_principles: {
    use: [
      "When measurement shows an exceedance, review improvement plans in the order substitution → enclosure or isolation → ventilation → administrative measures → protective equipment.",
      "Before buying local exhaust, check whether less hazardous materials, lower emissions, fewer exposed workers or simply closing lids would work (KOSHA E-G-21-2026).",
    ],
    faq: [
      { q: "Why is issuing protective equipment not enough?", a: "Its effectiveness depends heavily on fit and maintenance, and there is no protection when it is not worn, so source controls come first." },
      { q: "What should be watched when substituting?", a: "Check the substitute's other hazards (flammability, carcinogenicity and so on) in its SDS; reducing toxicity can end up increasing fire risk." },
    ],
    src: ["KOSHA GUIDE E-G-21-2026 (industrial ventilation systems)"],
  },
  lod: {
    use: [
      "'Not detected' in a results table means below the detection limit, not zero; with a small sampled air volume, a low exposure limit may not be assessable.",
      "At the planning stage, set flow rate and sampling time so the method can detect a meaningful fraction of the exposure limit.",
    ],
    faq: [
      { q: "How are results below the detection limit handled?", a: "The statistical treatment (such as substituting half the LOD or LOD/√2) follows the laboratory's procedure, and the method used is stated in the report." },
      { q: "Who determines the detection limit?", a: "The laboratory, for each method and instrument, by repeated analysis of blanks or low-level standards." },
    ],
    src: ["KOSHA GUIDE A-180-2020 (general technical guideline for work environment measurement and analysis)"],
  },
  loq: {
    use: [
      "Values detected but below the quantitation limit carry large uncertainty, so report them as 'below LOQ' rather than as firm evidence for a judgement.",
      "For substances with low limits, increase the sampled air volume or change the method so the LOQ is well below the limit.",
    ],
    faq: [
      { q: "How many times the LOD is the LOQ?", a: "Roughly three times. KOSHA A-180-2020 describes it as generally about 3 times the LOD; defined as 10 times the blank standard deviation, it is about 3.3 times an LOD of 3 standard deviations." },
      { q: "Are values between the LOD and LOQ discarded?", a: "No. Record them as detected, but treat the number as indicative." },
    ],
    src: ["KOSHA GUIDE A-180-2020 (general technical guideline for work environment measurement and analysis)"],
  },
  analytical_precision: {
    use: [
      "In laboratory quality control, check that the coefficient of variation (CV) from repeated analysis of the same sample is within the acceptable range.",
      "The sampling and analysis guides state the overall precision of each method, which is used to judge the uncertainty of results (KOSHA A-series substance guides).",
    ],
    faq: [
      { q: "Does good precision mean an accurate result?", a: "No. Repeat values can agree closely yet be off the true value if there is systematic error, so accuracy must be checked separately." },
      { q: "How is the coefficient of variation calculated?", a: "Standard deviation divided by the mean, usually expressed as a percentage." },
    ],
  },
  analytical_accuracy: {
    use: [
      "Accuracy is checked with recovery tests that spike reference material onto the sampling medium and, for sorbent tubes, desorption efficiency tests.",
      "The KOSHA A-series formulas divide the analyzed amount by the desorption efficiency (DE), so skipping the DE test underestimates concentrations.",
    ],
    faq: [
      { q: "How often is the desorption efficiency test done?", a: "A-series guides such as KOSHA A-122-2018 require it at least once per sample batch, with three replicates at each of three concentration levels plus blanks." },
      { q: "Which matters more, accuracy or precision?", a: "Both. Precision describes scatter and accuracy the distance from the true value; neither alone makes a result reliable." },
    ],
    src: ["KOSHA GUIDE A-122-2018 (sampling and analysis of ethylene glycol monoethyl ether acetate), desorption efficiency"],
  },
  sorbent_tube: {
    use: [
      "The basic medium for measuring gases and vapors such as solvents. The front and back sections are analyzed separately to check for breakthrough.",
      "Break both ends just before sampling and connect following the arrow, with the back section toward the pump; inserting it backwards is a common mistake.",
    ],
    faq: [
      { q: "What if a lot is found in the back section?", a: "If the back section holds more than 10 % of the front, breakthrough is assumed and that substance is re-measured for the unit work area (KOSHA A-180-2020)." },
      { q: "Do temperature and humidity matter?", a: "High temperature lowers adsorption capacity, and moisture is readily adsorbed on polar media, making breakthrough more likely (KOSHA A-180-2020)." },
    ],
    src: ["KOSHA GUIDE A-180-2020 (general technical guideline for work environment measurement and analysis)"],
  },
  charcoal_tube: {
    use: [
      "The most common medium for non-polar solvents such as toluene and xylene. Recommended flow and air volume are given in the KOSHA A-series guide for each substance.",
      "Analysis is usually by desorption with carbon disulfide and gas chromatography, with a desorption efficiency correction in the formula.",
    ],
    faq: [
      { q: "Can polar substances be sampled on charcoal?", a: "It depends on the substance. Highly polar compounds such as amines use other media such as silica gel, so follow the medium in the substance guide." },
      { q: "How are samples stored after collection?", a: "Cap and seal the tube, store under the conditions in the guide (for example refrigerated) and analyze as soon as possible." },
    ],
  },
  silica_gel_tube: {
    use: [
      "Used for polar compounds such as amines. In humid workplaces moisture causes early breakthrough, so consider reducing flow or sampling time.",
      "Media loaded with moisture strain the pump, so watch for flow changes and pump stoppage during sampling (KOSHA A-180-2020).",
    ],
    faq: [
      { q: "How do I choose between silica gel and charcoal tubes?", a: "Use the medium specified in the substance's sampling and analysis guide, which depends on the compound's polarity." },
      { q: "Can results be trusted at high humidity?", a: "Check for breakthrough from the back-section amount, and re-measure if it is suspected." },
    ],
    src: ["KOSHA GUIDE A-180-2020 (general technical guideline for work environment measurement and analysis)"],
  },
  sorbent_breakthrough: {
    use: [
      "Check the front and back section results separately. If the back exceeds 10 % of the front, the result is not used and the sampling is repeated (KOSHA A-180-2020 and the A-series substance guides).",
      "When high concentrations are expected, reduce the sampled air volume or take consecutive samples to prevent breakthrough.",
    ],
    faq: [
      { q: "Can a concentration be estimated from a sample with breakthrough?", a: "Even the sum of both sections misses what passed through, so it underestimates exposure and is not used for judgement." },
      { q: "Is it the same as cartridge breakthrough?", a: "The principle is the same: saturated adsorbent lets the substance through. For cartridges, the issue is leakage into the mask." },
    ],
    src: ["KOSHA GUIDE A-180-2020 (general technical guideline for work environment measurement and analysis)"],
  },
  pump_calibration: {
    use: [
      "Sampling pumps are calibrated before and after measurement with the actual medium in line; noise dosimeters may be calibrated in batches at least weekly (KOSHA A-180-2020).",
      "Calibrators are verified by a national or international accredited body at least once every 1 or 2 years, and the certificates are kept for 3 years (KOSHA A-180-2020).",
    ],
    faq: [
      { q: "What if the flow differs before and after sampling?", a: "Compute the sampled volume from the average of the two. A large difference suggests a pump fault or clogged medium, and the laboratory's criteria decide whether the sample is usable." },
      { q: "Why calibrate with the medium attached?", a: "Each medium has its own resistance, so the actual flow of the same pump changes with it." },
    ],
    src: ["KOSHA GUIDE A-180-2020 (general technical guideline for work environment measurement and analysis)"],
  },
  geometric_mean: {
    use: [
      "When a similar exposure group has several results, summarize the typical level with the geometric mean and report it together with the GSD.",
      "A geometric mean cannot be computed if any value is zero, so decide first how non-detects are handled.",
    ],
    faq: [
      { q: "Should I use the arithmetic or geometric mean?", a: "The geometric mean describes the typical value of the distribution, but the arithmetic mean can better estimate long-term average exposure, so choose by purpose." },
      { q: "How is it calculated?", a: "Average the logarithms of the values and take the exponential of the result; it is always less than or equal to the arithmetic mean." },
    ],
  },
  gsd: {
    use: [
      "A large GSD means exposure varies widely between days and people in the group, so a few measurements are not enough and more samples are needed.",
      "Grouping too broadly inflates the GSD, so split workers with different tasks into separate groups.",
    ],
    faq: [
      { q: "Can the GSD be below 1?", a: "No. It is the exponential of a log standard deviation, so it is always 1 or more; exactly 1 means all values are equal." },
      { q: "What can be estimated with the GSD?", a: "Together with the geometric mean it gives upper percentiles of the distribution (such as the 95th) to judge the likelihood of exceeding the limit." },
    ],
  },
  standard_deviation: {
    use: [
      "It is the basis for analytical precision (coefficient of variation) and for deriving detection and quantitation limits.",
      "For log-normally distributed data such as workplace concentrations, spread is expressed by the standard deviation of the logs (the GSD) rather than of the raw values.",
    ],
    faq: [
      { q: "Divide by n or by n − 1?", a: "Use n − 1 when estimating the population from a sample (sample standard deviation)." },
      { q: "How does it differ from the coefficient of variation?", a: "The standard deviation carries units, while the CV divides it by the mean, allowing comparison between data of different magnitudes." },
    ],
  },
  noise_dose: {
    use: [
      "Noise dosimeters are set to criterion 90 dB, exchange rate 5 dB, threshold 80 dB, A-weighting and slow response (KOSHA W-23-2016).",
      "Lavg and the 8-hour TWA differ depending on whether unmeasured time is taken as zero or as the same level, so state which value is reported.",
    ],
    faq: [
      { q: "What level does a 100 % dose correspond to?", a: "90 dB(A) over 8 hours: TWA = 16.61·log(D/100) + 90, so D = 100 % gives 90 dB(A)." },
      { q: "What does the 80 dB threshold mean?", a: "Only sound at 80 dB or above is accumulated; periods below 80 dB add nothing to the dose (KOSHA W-23-2016)." },
    ],
    src: ["KOSHA GUIDE W-23-2016 (noise measurement and evaluation in workplaces)"],
  },
  noise_limit: {
    use: [
      "Compare the 8-hour TWA from measurement with 90 dB(A), and evaluate varying exposure as a dose using permitted times on the 5 dB exchange rate.",
      "The 5 dB exchange rate is used in Korea and by US OSHA, while ISO and NIOSH use 3 dB, so align the basis when comparing with foreign data (KOSHA W-23-2016).",
    ],
    faq: [
      { q: "How long is allowed at 95 dB(A)?", a: "The permitted time halves for every 5 dB increase, so 4 hours at 95 dB(A)." },
      { q: "Is hearing protection unnecessary below the limit?", a: "No. At 85 dB(A) or more, issuing hearing protectors and running a hearing conservation program are evaluation criteria (KOSHA H-75-2015)." },
    ],
    src: ["MOEL Notice on Exposure Limits for Chemical Substances and Physical Agents", "KOSHA GUIDE W-23-2016 (noise measurement and evaluation in workplaces)", "KOSHA GUIDE H-75-2015 (workplace environment evaluation)"],
  },
  noise_work: {
    use: [
      "Noise work triggers measures such as noise measurement, hearing protectors, a hearing conservation program and special examinations (audiometry), so list which processes qualify.",
      "Reduce noise first by enclosing, isolating or shielding the source, and supplement with earplugs or earmuffs when source control is impractical (KOSHA H-75-2015).",
    ],
    faq: [
      { q: "Which instruments are used for noise measurement?", a: "A noise dosimeter or an integrating sound level meter (KOSHA A-180-2020)." },
      { q: "What is different about impulse noise work?", a: "It involves repeated short, intense impacts and is defined separately from continuous noise, with its own hearing conservation requirements." },
    ],
    src: ["Rules on Occupational Safety and Health Standards (Korea), Article 512", "KOSHA GUIDE H-75-2015 (workplace environment evaluation)", "KOSHA GUIDE A-180-2020 (general technical guideline for work environment measurement and analysis)"],
  },
  noise_dba: {
    use: [
      "Noise exposure is measured with A-weighting, which reflects the ear's sensitivity; check that the meter is not set to C or Z weighting.",
      "dB is logarithmic, so two 85 dB machines running together give about 88 dB, not 170 dB.",
    ],
    faq: [
      { q: "How are dB values added?", a: "Convert each to 10^(L/10), add them and take 10·log of the sum; two equal levels add about 3 dB." },
      { q: "Why does doubling energy add 3 dB while the exchange rate is 5 dB?", a: "3 dB is the physical result of doubling sound energy; the 5 dB exchange rate is a policy choice in Korea and by OSHA reflecting studies of effects on people (KOSHA W-23-2016)." },
    ],
    src: ["KOSHA GUIDE W-23-2016 (noise measurement and evaluation in workplaces)"],
  },
  nrr: {
    use: [
      "Subtracting the labelled NRR directly overstates protection, so field attenuation is derated, for example as (NRR − 7) × 50 % (OSHA method).",
      "Korean hearing protectors are classed as earplug type 1 (EP-1, attenuates low to high frequencies), type 2 (EP-2, mainly high frequencies) and earmuffs (EM) (KOSHA H-160-2014).",
    ],
    faq: [
      { q: "What does an NRR 29 earplug give in a 100 dB(A) workplace?", a: "By the OSHA method, (29 − 7) × 0.5 = 11 dB is subtracted, giving an estimate of about 89 dB(A)." },
      { q: "With earplugs and earmuffs together, are the ratings added?", a: "No. Dual protection helps, but only by somewhat more than the better of the two." },
    ],
    src: ["US EPA 40 CFR 211; OSHA Technical Manual", "KOSHA GUIDE H-160-2014 (wearing and management of hearing protectors)"],
  },
  vibration: {
    use: [
      "Manage tasks with vibrating tools such as grinders and impact wrenches as hand-arm vibration, and forklift or heavy equipment driving as whole-body vibration.",
      "Reduce vibration by regular inspection and maintenance of tools and equipment, and give vibration-exposed workers their own anti-vibration gloves (KOSHA H-75-2015).",
    ],
    faq: [
      { q: "How is Raynaud's phenomenon prevented?", a: "Combine low-vibration tools, limits on use time, keeping hands warm and anti-vibration gloves; cold makes symptoms worse." },
      { q: "How is hand-arm vibration measured?", a: "By measuring vibration acceleration at the tool handle; KOSHA has a guide on hand-arm vibration measurement and evaluation (H-77-2012)." },
    ],
    src: ["KOSHA GUIDE H-75-2015 (workplace environment evaluation)", "KOSHA GUIDE H-77-2012 (measurement and evaluation of hand-arm vibration)"],
  },
  wbgt: {
    use: [
      "Heat in work environment measurement is assessed with an instrument capable of measuring WBGT (KOSHA A-180-2020); the formula differs for outdoor work in sunlight.",
      "Combine the WBGT with work intensity to allocate work and rest periods, and provide salt and clean drinking water (KOSHA H-75-2015).",
    ],
    faq: [
      { q: "Is dry-bulb temperature alone enough?", a: "No. It misses humidity and radiant heat and can underestimate heat stress; globe temperature matters where radiant heat is high, as in furnaces and foundries." },
      { q: "Which formula applies indoors?", a: "Indoors or outdoors without sunlight: 0.7 × natural wet-bulb + 0.3 × globe temperature." },
    ],
    src: ["ISO 7243", "KOSHA GUIDE A-180-2020 (general technical guideline for work environment measurement and analysis)", "KOSHA GUIDE H-75-2015 (workplace environment evaluation)"],
  },
  illuminance: {
    use: [
      "Measure at the work surface with a lux meter and compare with the criteria by type of work (ultra-precision 750, precision 300, ordinary 150, other 75 lux or more).",
      "Poor lighting leads to errors, accidents and eye strain, so add local lighting where workers read gauges or labels often.",
    ],
    faq: [
      { q: "Where is illuminance measured?", a: "At the height of the actual work surface; measuring at floor level does not reflect working conditions." },
      { q: "Is there guidance on choosing light fittings?", a: "KOSHA A-G-16-2026 (selection, installation and maintenance of workplace lighting) can be consulted." },
    ],
    src: ["Rules on Occupational Safety and Health Standards (Korea), Article 8", "KOSHA GUIDE A-G-16-2026"],
  },
  ionizing_radiation: {
    use: [
      "Work with external exposure, such as radiographic non-destructive testing, is controlled by time, distance and shielding, and doses are recorded with personal dosimeters.",
      "Radiation facilities need enclosure, isolation or shielding and no-entry signs, and radioactive waste is disposed of under the relevant law (KOSHA H-75-2015).",
    ],
    faq: [
      { q: "How much does doubling distance reduce dose?", a: "For a point source, dose falls with the square of distance, so to about one quarter." },
      { q: "Are there relevant KOSHA guides?", a: "Yes: health management of workers exposed to ionizing radiation (H-62-2021) and radiation exposure management for non-destructive testing workers (H-155-2019)." },
    ],
    src: ["KOSHA GUIDE H-75-2015 (workplace environment evaluation)", "KOSHA GUIDE H-62-2021", "KOSHA GUIDE H-155-2019"],
  },
  non_ionizing_radiation: {
    use: [
      "Main sources are UV from welding arcs, infrared from melting furnaces and laser processing equipment. Choose filter shade numbers and screens to suit the task.",
      "Less obvious sources such as UV disinfection lamps also exist, so check the equipment list as well (KOSHA H-78-2012).",
    ],
    faq: [
      { q: "Do workers near welding need protection?", a: "Yes. Reflected or scattered UV can cause photokeratitis, so put up welding screens and have nearby workers wear eye protection." },
      { q: "Does non-ionizing radiation never cause cancer?", a: "It depends on the type; ultraviolet is linked to skin cancer, so reduce long-term exposure." },
    ],
    src: ["KOSHA GUIDE H-78-2012 (UV exposure from disinfection lamps)"],
  },
  respirable_dust: {
    use: [
      "Dusts that cause pneumoconiosis, such as crystalline silica, are sampled as respirable dust behind a size-selective device such as a cyclone, at the manufacturer's flow rate so the cut-point is correct (KOSHA A-180-2020).",
      "Crystalline silica is collected on 37 mm PVC filters and analyzed by FTIR (KOSHA A-180-2020).",
    ],
    faq: [
      { q: "What happens if the cyclone flow is changed?", a: "The cut-point shifts and the sample no longer represents the respirable fraction, so always sample at the specified flow." },
      { q: "Do I need both total and respirable dust?", a: "It depends on which fraction the limit is set for; results from a different fraction cannot be compared directly with the limit." },
    ],
    src: ["KOSHA GUIDE A-180-2020 (general technical guideline for work environment measurement and analysis)"],
  },
  thoracic_dust: {
    use: [
      "Thoracic criteria apply to particles affecting the airways and lungs (for example sulfuric acid mist and cotton dust), so confirm the fraction in the limit table and choose a matching sampler.",
      "The thoracic fraction is part of the inhalable fraction, and the respirable fraction is part of the thoracic fraction.",
    ],
    faq: [
      { q: "What are the 50 % cut-points?", a: "About 10 µm for thoracic, 4 µm for respirable and 100 µm for inhalable." },
      { q: "Is it the same as PM10?", a: "The cut-point is similar, but ambient PM10 and occupational thoracic dust differ in sampling criteria and purpose, so they are not interchangeable." },
    ],
    src: ["ACGIH particle size-selective sampling criteria"],
  },
  inhalable_dust: {
    use: [
      "Substances harmful wherever they deposit in the respiratory tract (for example some metals and wood dust) can have limits set as the inhalable fraction, which requires an inhalable sampler.",
      "A standard 37 mm cassette (total dust) can under-collect large particles relative to the inhalable convention, so results may read low against an inhalable limit.",
    ],
    faq: [
      { q: "Is inhalable dust the same as total dust?", a: "No. Total dust is defined by the sampler, while inhalable dust is defined by the particle sizes people actually inhale." },
      { q: "Which sampler suits inhalable dust?", a: "A dedicated inhalable sampler designed for 50 % collection efficiency at about 100 µm." },
    ],
    src: ["ACGIH particle size-selective sampling criteria"],
  },
  managed_hazardous_substance: {
    use: [
      "Equipment handling controlled hazardous substances needs enclosure or local exhaust at the source, plus impermeable floors, work rules, posted names, washing facilities and protective equipment (KOSHA H-75-2015 evaluation items).",
      "Check status in SDS Section 15, and at the same time whether the substance requires work environment measurement and special examinations.",
    ],
    faq: [
      { q: "How are controlled hazardous substances grouped?", a: "Into organic compounds, metals, acids and alkalis, and gaseous substances." },
      { q: "How does it relate to specially controlled substances?", a: "Specially controlled substances are those within this group designated separately, such as category 1A or 1B carcinogens, mutagens and reproductive toxicants, with extra measures such as handling logs." },
    ],
    src: ["Rules on Occupational Safety and Health Standards (Korea), Article 420", "KOSHA GUIDE H-75-2015 (workplace environment evaluation)"],
  },
  specially_managed_substance: {
    use: [
      "Handling a specially controlled substance requires a log recording the worker, substance, quantity, date and task, protective equipment worn, and problems and how they were handled (KOSHA H-147-2021).",
      "Inform workers, for example on a notice board, that the substance is specially controlled, of its hazards and of the protective equipment to wear (KOSHA H-147-2021, attached form).",
    ],
    faq: [
      { q: "Which respirator should be used?", a: "For particulates, a special-class particulate respirator or better is recommended even below the limit (KOSHA E-G-19-2026, Table 6)." },
      { q: "What is the special examination schedule?", a: "It is set by substance; Table 4 of KOSHA H-147-2021 lists some with the first examination within 6 months and a 12-month interval." },
    ],
    src: ["Rules on Occupational Safety and Health Standards (Korea), Article 420", "KOSHA GUIDE H-147-2021 (work environment management for specially controlled substances)", "KOSHA GUIDE E-G-19-2026"],
  },
  manufacture_prohibited_substance: {
    use: [
      "Check raw materials and stock by CAS number for prohibited substances; they can turn up in old reagents or imported mixtures.",
      "Even when approved for testing or research, apply the strictest protection, such as the special-class particulate respirator recommended even below the limit (KOSHA E-G-19-2026, Table 6).",
    ],
    faq: [
      { q: "Can it be used in a laboratory?", a: "Testing and research use is possible as an exception with approval; use without approval is prohibited." },
      { q: "How does it differ from a permit-required substance?", a: "Prohibited substances cannot be used in principle, whereas permit-required substances can be made or used once a permit is granted." },
    ],
    src: ["Occupational Safety and Health Act (Korea), Article 117", "KOSHA GUIDE E-G-19-2026"],
  },
  permit_substance: {
    use: [
      "Permit-required substances are handled in a separate, partitioned area with no-entry signs, enclosed equipment or enclosing local exhaust, impermeable floors and emergency washing and shower facilities (KOSHA H-75-2015 evaluation items).",
      "Before introducing one into a new process, confirm the permit procedure and equipment requirements and build them into the design.",
    ],
    faq: [
      { q: "Which respirator is used?", a: "For particulates, special class or better even below the limit (KOSHA E-G-19-2026, Table 6)." },
      { q: "Who grants the permit?", a: "A permit from the Minister of Employment and Labor is required to manufacture or use it." },
    ],
    src: ["Occupational Safety and Health Act (Korea), Article 118", "KOSHA GUIDE H-75-2015 (workplace environment evaluation)", "KOSHA GUIDE E-G-19-2026"],
  },
  msd_work: {
    use: [
      "Where musculoskeletal burden work exists, carry out risk factor surveys periodically and improve the work environment, such as bench height and lifting methods, accordingly (KOSHA H-75-2015).",
      "Provide a way for workers to report symptoms to the employer and make sure it leads to medical follow-up (KOSHA H-75-2015).",
    ],
    faq: [
      { q: "How do I check the 11 types of work?", a: "They are defined in the MOEL notice on musculoskeletal burden work by duration and posture or force conditions, so compare each task against them." },
      { q: "When is a musculoskeletal disorder prevention program needed?", a: "Workplaces with cases or high risk set up and run a prevention program; whether one is established and implemented is an evaluation item in KOSHA H-75-2015." },
    ],
    src: ["MOEL Notice on musculoskeletal burden work and risk factor surveys", "KOSHA GUIDE H-75-2015 (workplace environment evaluation)"],
  },
  occupational_disease: {
    use: [
      "Measurement results, SDSs, handling logs and special examination records are the exposure evidence in compensation claims and work-relatedness assessments, so keep them for a long time.",
      "Work areas where occupational disease findings appear are the top priority for improvement (KOSHA H-75-2015).",
    ],
    faq: [
      { q: "How is work-relatedness assessed?", a: "By weighing the link between the disease and the substances, duration and level of exposure. KOSHA has basic guidance on work-relatedness assessment (H-194-2021) and on occupational cancer (H-48-2020)." },
      { q: "If exposure was below the limit, can it not be occupational disease?", a: "No. Exposure limits are not diagnostic criteria, so a disease can still be recognized as work-related after exposure below the limit, depending on the individual case." },
    ],
    src: ["Industrial Accident Compensation Insurance Act (Korea), Article 37", "KOSHA GUIDE H-75-2015 (workplace environment evaluation)", "KOSHA GUIDE H-194-2021"],
  },
};

Object.assign(window, { GLOSSARY_GUIDE_IH_EN });
