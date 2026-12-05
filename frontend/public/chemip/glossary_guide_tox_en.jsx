// Glossary practice notes · tox — "In practice" (use), FAQ (faq) and sources (src) per term key. English.
// Same keys as glossary_guide_tox.jsx. Shape: header comment of glossary_guide_registry.jsx. No Hangul in this file.

const GLOSSARY_GUIDE_TOX_EN = {
  idlh: {
    use: [
      "It is the branch point in respirator selection: at or above the IDLH, or when the concentration is unknown, use a supplied-air respirator or SCBA instead of an air-purifying mask (KOSHA E-G-19-2026).",
      "In leak response and confined space entry plans it marks where atmosphere-supplying respirators are needed.",
    ],
    faq: [
      { q: "Is it safe to enter without a respirator below the IDLH?", a: "No. The IDLH is an emergency value based on the ability to escape; routine work is managed against the exposure limit." },
      { q: "What if the concentration is unknown?", a: "Treat it as at or above the IDLH and use an SCBA or supplied-air respirator. The selection chart in KOSHA E-G-19-2026 groups 'above IDLH', 'unknown concentration' and 'no cartridge available' together." },
      { q: "Are the KOSHA and NIOSH definitions the same?", a: "KOSHA E-G-19-2026 defines it as the concentration above which 30 minutes of exposure can cause death or irreversible health effects. Both rest on the premise of escape within 30 minutes." },
    ],
    src: ["KOSHA GUIDE E-G-19-2026", "NIOSH IDLH Values"],
  },
  erpg: {
    use: [
      "In release scenarios for process safety reports and emergency response plans, the distance to ERPG-2 is taken as the impact zone to set evacuation and community notification areas.",
      "ERPGs are 1-hour values for the general public, so do not mix them with 8-hour occupational exposure limits.",
    ],
    faq: [
      { q: "Should I use ERPG or AEGL?", a: "Follow the criterion the report requires; otherwise state the source and use it consistently. The US DOE PACs take the 60-minute AEGL first, then the ERPG, then the TEEL." },
      { q: "How is the endpoint concentration set in Korea?", a: "KOSHA C-C-58-2026 defines the toxic endpoint as the point where the endpoint concentration listed in its Attachment 1 (mg/L or ppm) is reached." },
      { q: "What if there is no ERPG for the substance?", a: "Use another emergency criterion such as AEGL or TEEL, and state in the report which value was used as the endpoint." },
    ],
    src: ["KOSHA GUIDE C-C-74-2026 (emergency response plans based on accident scenarios)", "KOSHA GUIDE C-C-58-2026 (selection of worst-case and alternative release scenarios)", "AIHA ERPG"],
  },
  aegl: {
    use: [
      "Values exist for exposure times from 10 minutes to 8 hours, so for short or long releases a better-matched value than a 1-hour criterion can be chosen.",
      "The distance to AEGL-2 supports evacuation or shelter-in-place decisions; the distance to AEGL-3 marks the zone of potential fatalities.",
    ],
    faq: [
      { q: "Can AEGLs be used as workplace exposure limits?", a: "No. AEGLs are for one-time emergency exposure of the public; repeated worker exposure is managed with exposure limits." },
      { q: "What do the Interim and Final labels mean?", a: "They show the review stage. Values that are not Final may change, so record the source and status together." },
    ],
    src: ["US EPA AEGL Program"],
  },
  pac: {
    use: [
      "Used to set emergency response endpoints on a single 1-hour framework without deciding substance by substance between AEGL, ERPG and TEEL.",
      "When used as the endpoint in dispersion calculations, record which tier (PAC-1, 2 or 3) and which revision was used.",
    ],
    faq: [
      { q: "Do values change between PAC revisions?", a: "Yes. New AEGLs or ERPGs are incorporated, so record the revision used." },
      { q: "How are PACs related to TEELs?", a: "PACs are taken from AEGL, then ERPG, then TEEL, so for a substance without AEGL or ERPG values the PAC is the TEEL." },
    ],
    src: ["US DOE PAC Rev. 29 (2016)"],
  },
  teel: {
    use: [
      "Used as an interim endpoint in release scenarios for substances without AEGL or ERPG values.",
      "Because it is replaced when formal values appear, recheck against the latest PAC table when updating the emergency plan.",
    ],
    faq: [
      { q: "How reliable are TEELs?", a: "They are interim values for substances with limited toxicity data, so uncertainty is larger. Use AEGL or ERPG values when they exist." },
      { q: "Do TEEL tiers mean the same as ERPG tiers?", a: "Yes. Tiers 1 to 3 have the same meaning as in AEGL and ERPG, so impact zones can be divided the same way." },
    ],
    src: ["US DOE PAC/TEEL"],
  },
  ld50: {
    use: [
      "Read the acute toxicity values in SDS Section 11 to confirm the GHS category; the oral acute toxicity boundaries are LD50 5, 50, 300 and 2000 mg/kg.",
      "LD50 comes from a single dose in animals, so it is not used directly to manage airborne exposure; inhalation is assessed with LC50 and exposure limits.",
      "Mixture SDSs classify acute toxicity by calculating an acute toxicity estimate (ATE) from the components' LD50 values.",
    ],
    faq: [
      { q: "Does a smaller LD50 mean more dangerous?", a: "Yes. Less substance is needed to kill half the animals, so acute toxicity is higher." },
      { q: "How do I read different oral and dermal LD50 values?", a: "Each route is classified separately. For substances readily absorbed through the skin, the dermal value can matter more for worker protection." },
      { q: "Is a substance with an LD50 above 2000 mg/kg safe?", a: "It may fall outside acute toxicity classification, but other hazards such as irritation, chronic toxicity or carcinogenicity must be checked separately." },
    ],
    src: ["UN GHS"],
  },
  lc50: {
    use: [
      "Used for inhalation acute toxicity classification and release consequence review. Inhalation LC50 values are usually for 4-hour exposure, so check the duration first.",
      "If the fish 96-hour LC50 or another acute value in SDS Section 12 is 1 mg/L or less, the substance is aquatic acute category 1.",
    ],
    faq: [
      { q: "Can a 1-hour LC50 be compared directly with a 4-hour LC50?", a: "No. Values change with exposure time, so compare on the same time basis; GHS inhalation classification is based on 4-hour values." },
      { q: "Why are inhalation LC50 values given in ppm or mg/L?", a: "Gases are expressed in ppm by volume, vapors and dusts or mists in mg/L, and each form has its own classification criteria." },
    ],
    src: ["UN GHS"],
  },
  acute_toxicity: {
    use: [
      "Check the oral, dermal and inhalation acute toxicity values in SDS section 11 against the GHS category and label statements (H300, H301, H302 and so on) in section 2. The criteria differ by route, so each route is judged separately.",
      "Mixtures are classified from the components' acute toxicity estimates (ATE) through the ATEmix formula. Components at 1 % or more count (0.1 % or more for Categories 1-3), and when components with unknown toxicity exceed 10 % the denominator is corrected.",
      "The acute toxicity category also feeds storage and handling requirements, so when a concentrate is diluted, recalculate whether the category changes at the in-use concentration.",
    ],
    faq: [
      { q: "How does acute toxicity differ from an exposure limit?", a: "Acute toxicity is a hazard class for effects after a single exposure; an exposure limit is a workplace concentration for managing repeated exposure. A substance without an acute toxicity category still has to be managed against its exposure limit." },
      { q: "What if a component has no ATE value?", a: "If only its category is known, use the converted acute toxicity point estimate for that category as the ATE (the ChemIP mixture classifier applies the same conversion)." },
      { q: "Can inhalation acute toxicity for gas, vapour and dust be combined?", a: "No. Gases use ppmV and vapours, dusts and mists use mg/L, with separate criteria for each physical form. If the data do not state the form, record which criteria were applied." },
    ],
    src: ["KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "CLP Annex I and UN GHS (ChemIP mixture classifier, mixghs_core.jsx)"],
  },
  carcinogenicity: {
    use: [
      "Check the carcinogenicity category in SDS sections 2 and 11, then check whether a Category 1A or 1B substance is listed as a specially managed substance in Annex 12 of the OSH Standards Rules. If it is, a handling log and notice-board communication become mandatory.",
      "In mixture classification, a Category 1A or 1B component at 0.1 % or more makes the mixture that category, and a Category 2 component at 1.0 % or more makes it Category 2. The limits apply per component, with no additivity.",
      "For carcinogens, keep exposure as low as reasonably practicable even below the exposure limit, and give priority to substitution, enclosure and local exhaust ventilation.",
    ],
    faq: [
      { q: "What is the difference between GHS carcinogenicity 1A and 1B?", a: "The source of the evidence. 1A means sufficient evidence in humans; 1B means sufficient evidence in animals, or limited evidence in both humans and animals. Both carry H350 on the label." },
      { q: "How long must measurement and health examination records be kept?", a: "Work environment measurement records are kept for 5 years, and 30 years when they cover substances listed in the ministerial notice. Health examination records for workers handling those listed substances are also kept for 30 years (Enforcement Rule, Article 241)." },
      { q: "If the SDS only gives an IARC group, can it be copied across as the GHS category?", a: "No. The schemes differ: agency classifications are recorded as reference information, while the GHS category is decided against the GHS criteria. W-15-2020 likewise asks for agency classifications under the carcinogenicity heading." },
    ],
    src: ["KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "Rules on Occupational Safety and Health Standards, Articles 420, 423, 439 and 440", "Enforcement Rule of the Occupational Safety and Health Act, Article 241", "KOSHA GUIDE H-147-2021 (work environment management for workers handling specially managed substances)"],
  },
  chronic_toxicity: {
    use: [
      "Use the repeated-exposure data in SDS section 11 (28-day, 90-day and long-term studies, epidemiology) to trace which class the substance ended up in: STOT RE, carcinogenicity or reproductive toxicity. A substance with no acute toxicity category can still carry a serious repeated-exposure hazard.",
      "Use the target organs of the chronic effects when setting the scope and interval of work environment measurement and special health examinations. Where the target organ is clear, such as liver, kidney or nervous system, align the examination items with it.",
    ],
    faq: [
      { q: "Can chronic disease occur below the exposure limit?", a: "Yes. Susceptibility varies between individuals, and the notice on exposure limits states explicitly that a limit must not be used as evidence against an occupational disease." },
      { q: "Where in the SDS is chronic toxicity found?", a: "Read the STOT RE, carcinogenicity and reproductive toxicity entries in section 11 together. Section 12 covers chronic effects on the environment, which is a separate question from human chronic toxicity." },
    ],
    src: ["KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "MOEL Notice on exposure limits for chemical substances and physical agents, Articles 3 and 5"],
  },
  germ_cell_mutagenicity: {
    use: [
      "If H340 or H341 appears in SDS section 2, check whether the substance is a specially managed substance; if so, keep the handling log (worker name, quantity, task) and post the required notice.",
      "A mixture is classified in the category of a component present at 0.1 % or more for 1A and 1B, or 1.0 % or more for Category 2, the same cut-off scheme as carcinogenicity.",
    ],
    faq: [
      { q: "What category applies when only somatic cell data exist?", a: "A positive in vivo somatic cell mutagenicity test alone gives Category 2; Category 1B requires additional evidence that the substance can cause mutations in germ cells." },
      { q: "Why are carcinogenicity and mutagenicity classified separately?", a: "They describe different effects: mutagenicity concerns heritable mutations passed to offspring, carcinogenicity concerns tumour formation. Some substances, such as genotoxic carcinogens, are classified in both." },
    ],
    src: ["KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "Rules on Occupational Safety and Health Standards, Articles 420, 423, 439 and 440"],
  },
  reproductive_toxicity: {
    use: [
      "Where SDS section 2 shows H360, H361 or H362, treat exposure of pregnant and breastfeeding workers as a separate item in the risk assessment, and consider protective measures such as temporary redeployment or adjustment of the work environment when exposure to a Category 1A/1B or lactation-effect substance is possible.",
      "The mixture cut-offs are 0.3 % for Categories 1A and 1B, 3.0 % for Category 2, and 0.3 % for a component with effects on or via lactation. These differ from the 0.1 % used for carcinogens.",
      "Carry out the risk assessment for reproductive toxicants at least annually, and again whenever the process or work environment changes. Cover every exposure route, including skin absorption.",
    ],
    faq: [
      { q: "Is the lactation effect a separate category?", a: "Yes. Effects on or via lactation are shown as an additional category alongside 1A, 1B and 2. It covers indirect exposure through breast milk and carries H362." },
      { q: "Must a reproductive toxicant always be substituted?", a: "Substitution is the first option. Technical and economic feasibility is assessed, and continued use is accepted only where substitution is not possible, with a phase-out plan recommended." },
      { q: "How are workers protected who have not disclosed a pregnancy?", a: "Information on potential effects from the early embryonic stage through to a breastfed infant is provided in advance so workers can recognise the situation early and ask for protective measures, and no disadvantage may follow from redeployment or adjustment." },
    ],
    src: ["KOSHA GUIDE E-G-17-2026 (health management where reproductive toxicants are handled)", "KOSHA GUIDE W-16-2020 (classification of chemical hazards)"],
  },
  endocrine_disruptor: {
    use: [
      "The possibility of endocrine disruption belongs under 'other adverse effects' in SDS section 12, so look there when data exist. It is not a GHS hazard class, so it does not appear among the classifications in section 2.",
      "In Korea, the potential to cause endocrine disruption, alongside cancer, mutation and impaired fertility, is one of the grounds for designation as a substance subject to intensive control, which can bring reporting of content in products and information requests along the supply chain.",
    ],
    faq: [
      { q: "Does the absence of an endocrine statement in the SDS mean the substance is not a disruptor?", a: "No. It is often omitted simply because no data were available. Check regulatory lists, such as substances subject to intensive control or the EU candidate list, and ask the supplier." },
      { q: "What is the basis for workplace control?", a: "There is no separate exposure limit, so control is based on the classified reproductive toxicity or carcinogenicity categories and the applicable exposure limit, keeping exposure as low as reasonably practicable." },
    ],
    src: ["KOSHA GUIDE W-15-2020 (writing safety data sheets)", "Act on the Registration and Evaluation of Chemical Substances, Article 2"],
  },
  stot_se: {
    use: [
      "Check in SDS section 11 which organ the H370, H371, H335 or H336 statement in section 2 refers to. For Category 3 (respiratory irritation, narcotic effects), focus control on ventilation and short high-concentration peaks.",
      "For mixtures, a Category 1 component at 10 % or more gives Category 1, between 1 % and 10 % gives Category 2, and a Category 2 component at 10 % or more gives Category 2. Category 3 is decided by summing respiratory irritants and narcotic components separately against 20 %.",
    ],
    faq: [
      { q: "Why is Category 3 summed differently from the other categories?", a: "Category 3 covers transient, reversible effects, so the contents of components with the same action are added together. Respiratory irritation and narcotic effects are different actions and are not summed together." },
      { q: "Can a substance be classified for both acute toxicity and STOT SE?", a: "Yes. STOT SE covers non-lethal organ effects that fall outside acute toxicity, irritation, sensitization and the other classes, while lethal effects are classified as acute toxicity." },
    ],
    src: ["KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "CLP Annex I and UN GHS (ChemIP mixture classifier, mixghs_core.jsx)"],
  },
  stot_re: {
    use: [
      "For substances with H372 or H373, identify the target organ and reflect it in the special health examination items and the scope of work environment measurement, giving priority to engineering controls that cut repeated exposure.",
      "The mixture cut-offs match STOT SE: a Category 1 component at 10 % or more gives Category 1, 1 % to 10 % gives Category 2, and a Category 2 component at 10 % or more gives Category 2.",
      "When the animal study was not 90 days, the guidance values are extrapolated: for a 28-day study the guidance values are multiplied by three.",
    ],
    faq: [
      { q: "What separates STOT RE Category 1 from Category 2?", a: "Category 1 applies with reliable human evidence of serious toxicity, or serious effects in repeated-dose animal studies at low doses; Category 2 applies when effects appear at moderate doses. The dose ranges come from the guidance value table." },
      { q: "Is it the same as chronic toxicity?", a: "STOT RE is the GHS class for organ effects from repeated exposure; chronic toxicity is a broader term that also covers carcinogenicity and reproductive toxicity." },
    ],
    src: ["KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "CLP Annex I and UN GHS (ChemIP mixture classifier, mixghs_core.jsx)"],
  },
  skin_corrosion: {
    use: [
      "H314 is the basis for selecting gloves, protective clothing and face protection and for providing eye wash and washing facilities. The 1A/1B/1C subdivisions reflect contact time, so a short task does not justify a lower level of protection.",
      "Mixtures are classified by additivity: the sum of Category 1 components at 5 % or more gives Category 1, and where a component has a specific concentration limit it replaces the generic limit.",
      "A Category 1 skin corrosive is also treated as causing serious eye damage. Since H314 covers H318, only H314 appears on the label.",
    ],
    faq: [
      { q: "Can a mixture be classified as corrosive from pH alone?", a: "Yes: a component with pH 2 or below, or 11.5 or above, present at 1 % or more gives Category 1 without additivity. If other data, such as acid or alkali reserve, show lower corrosivity, record that evidence." },
      { q: "Do the 1A, 1B and 1C subcategories have to be used?", a: "Korean labels and SDSs may show Category 1, but where a scheme uses subcategories, such as transport, decide them by checking whether the summed components in each subcategory reach 5 %." },
    ],
    src: ["KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "CLP Annex I and UN GHS (ChemIP mixture classifier, mixghs_core.jsx)"],
  },
  skin_irritation: {
    use: [
      "A product with only H315 can still cause contact dermatitis with repeated contact, so set glove material, replacement interval and washing facilities together with SDS section 8.",
      "Category 2 for a mixture can arise three ways: Category 1 components summing to between 1 % and 5 %, Category 2 components summing to 10 % or more, or ten times the Category 1 sum plus the Category 2 sum reaching 10 %.",
    ],
    faq: [
      { q: "How do irritation and sensitization differ?", a: "Irritation is reversible damage at the site of contact; sensitization is an immune response, so after sensitization even very small contact provokes a reaction. The control approach differs, so check both separately in SDS section 11." },
      { q: "Workers' hands keep cracking with a Category 2 product. Why?", a: "Degreasing by solvents, wet work and sweat inside gloves damage skin regardless of the classification. Start by recording contact frequency and duration and reviewing the glove replacement interval." },
    ],
    src: ["KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "CLP Annex I and UN GHS (ChemIP mixture classifier, mixghs_core.jsx)"],
  },
  serious_eye_damage: {
    use: [
      "H318 is the basis for goggles or a face shield rather than safety spectacles; H319 calls for safety spectacles at minimum. The need for eye wash facilities is judged from the same classification.",
      "For mixtures, serious eye damage (Category 1) and skin corrosive (Category 1) components summing to 3 % or more give Category 1, and Category 2 components summing to 10 % or more give Category 2, by additivity.",
    ],
    faq: [
      { q: "Where is the boundary between Category 1 and Category 2?", a: "Recovery time. Tissue damage or serious loss of vision that is not fully reversible within 21 days is Category 1; changes that fully reverse within 21 days are Category 2." },
      { q: "Why does an eye classification appear when only skin corrosive components are present?", a: "A Category 1 skin corrosive is presumed to cause serious eye damage as well, so it is included in the eye damage calculation." },
    ],
    src: ["KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "CLP Annex I and UN GHS (ChemIP mixture classifier, mixghs_core.jsx)"],
  },
  skin_sensitization: {
    use: [
      "For H317 substances, control is about preventing contact, not only meeting an exposure limit, so decide glove compatibility, handling of contaminated workwear and hand-washing procedures together.",
      "Mixtures are judged per component without additivity: a skin sensitizer in Category 1 or 1B at 1.0 % or more, or Category 1A at 0.1 % or more, makes the mixture a Category 1 sensitizer.",
      "At one tenth of the cut-off the mixture is not classified but can still provoke a reaction in already sensitized people, so an additional statement naming the component is added (the ChemIP mixture classifier flags this case).",
    ],
    faq: [
      { q: "What comes first when a worker becomes sensitized?", a: "Stop the exposure in the task concerned, arrange specialist medical advice, and review the controls on that process, checking whether co-workers are also affected." },
      { q: "Do gloves solve the problem?", a: "Not on their own. The wrong material lets the substance through, and a contaminated glove interior increases contact. Material selection from permeation data, a replacement interval and a donning and removal procedure are all needed." },
    ],
    src: ["KOSHA GUIDE H-51-2021 (health management of workers exposed to skin sensitizers)", "KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "CLP Annex I and UN GHS (ChemIP mixture classifier, mixghs_core.jsx)"],
  },
  respiratory_sensitization: {
    use: [
      "Once sensitized, a worker can react below the exposure limit, so do not judge the adequacy of control by comparison with the limit alone: work through substitution, enclosure and local exhaust ventilation.",
      "Where respiratory sensitizers are present, run symptom surveillance before and during placement, and carry out an ad hoc health examination as soon as even one case of suspected occupational asthma appears, regardless of the routine interval.",
      "The mixture cut-offs are 1.0 % for Category 1 and 1B components (0.2 % for gases) and 0.1 % for Category 1A.",
    ],
    faq: [
      { q: "Symptoms appear after the shift. Can they still be work-related?", a: "Yes. Sensitization reactions can appear hours later, at home or at night, which makes the workplace exposure easy to miss. Serial peak expiratory flow measurement before, during and after work is used to check." },
      { q: "Can respiratory protection alone be the control?", a: "It is the last resort. Substitution and containment at source come first, and appropriate respiratory protection is then issued and its use managed; for some substances, such as isocyanates, a supplied-air type is recommended." },
    ],
    src: ["KOSHA GUIDE H-44-2021 (health management of workers exposed to respiratory sensitizers)", "KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "KOSHA GUIDE E-G-19-2026 (selection, use and maintenance of respiratory protective equipment)"],
  },
  aspiration_hazard: {
    use: [
      "A product with H304, such as petroleum solvents and kerosene-type products, pairs with the first-aid advice in SDS section 4 not to induce vomiting. If the first-aid text and the classification disagree, correct the SDS.",
      "A mixture is Category 1 when Category 1 components sum to 10 % or more and the kinematic viscosity at 40 °C is 20.5 mm²/s or less. Above that viscosity it is not classified, so obtain the viscosity data as well.",
    ],
    faq: [
      { q: "How is a product that separates into layers treated?", a: "Where it separates clearly into two or more layers, Category 1 applies if, in any one layer, Category 1 components sum to 10 % or more and the viscosity condition is met." },
      { q: "When does Category 2 apply?", a: "To substances not in Category 1 with a kinematic viscosity of 14 mm²/s or less at 40 °C, where animal data, surface tension, water solubility, boiling point and volatility together suggest an aspiration hazard." },
    ],
    src: ["KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "CLP Annex I and UN GHS (ChemIP mixture classifier, mixghs_core.jsx)"],
  },
  iarc_group: {
    use: [
      "The carcinogenicity entry in SDS section 11 carries agency classifications such as IARC and ACGIH alongside the GHS category, so when writing or reviewing it, state which agency, which group and the year of the source.",
      "The carcinogenicity markings in the exposure limit notice are information drawn from IARC, ACGIH, NTP, EU CLP and OSHA classifications and are not themselves regulatory criteria; the legal duties follow from the GHS classification and from designation as a specially managed substance.",
    ],
    faq: [
      { q: "Does IARC Group 1 mean GHS Category 1A?", a: "They usually overlap, but not automatically. The schemes and criteria differ, so record both classifications and decide the GHS category against the GHS criteria." },
      { q: "Does Group 2B mean low risk?", a: "It means the evidence is weaker, not that the risk is smaller. IARC groups express certainty of evidence, so actual risk has to be assessed together with the exposure level." },
      { q: "Does Group 3 mean the substance is safe?", a: "No. It means carcinogenicity is not classifiable, which includes cases where the data are insufficient." },
    ],
    src: ["KOSHA GUIDE W-15-2020 (writing safety data sheets)", "MOEL Notice on exposure limits for chemical substances and physical agents, Articles 3 and 5"],
  },
  dose_response: {
    use: [
      "Use it as the frame for reading the numbers in SDS section 11: LD50 and LC50 mark the 50 % point of the curve while NOAEL and LOAEL mark where effects are absent or first appear, so they are not interchangeable.",
      "Use it when explaining which starting point a management value such as an exposure limit or DNEL came from. A value whose point of departure (NOAEL, benchmark dose lower bound) is not stated cannot be traced back to its evidence.",
    ],
    faq: [
      { q: "What is the 'point of departure' on a dose-response curve?", a: "It is the point on the curve from which reference values are derived; the NOAEL and the benchmark dose lower bound are examples." },
      { q: "How does the benchmark dose differ from the NOAEL?", a: "The NOAEL is the highest tested dose without an observed effect, while the benchmark dose is modelled as the dose giving a set increase in response, usually 5 % or 10 %. It depends less on the spacing of the tested doses." },
    ],
    src: ["KOSHA GUIDE W-10-2023 (carcinogenicity testing of chemicals)"],
  },
  threshold: {
    use: [
      "Use it to decide the control approach: effects assumed to have a threshold are managed by staying below an exposure limit or DNEL, while effects assumed to have none are managed by keeping exposure as low as technically possible.",
      "In managing reproductive toxicants, threshold and non-threshold substances are separated, and for non-threshold substances the controls assume that no no-effect level can be set.",
    ],
    faq: [
      { q: "Does the existence of an exposure limit mean the substance has a threshold?", a: "Limits are usually set on that assumption, but for carcinogens a limit is not treated as a guarantee of safety below it; exposure is pushed lower still." },
      { q: "Which effects are treated as having no threshold?", a: "Effects such as genotoxic carcinogenicity, where risk is assumed at any exposure. The control objective is then 'as low as reasonably practicable' rather than 'below the limit'." },
    ],
    src: ["KOSHA GUIDE W-10-2023 (carcinogenicity testing of chemicals)", "MOEL Notice on exposure limits for chemical substances and physical agents, Articles 3 and 4"],
  },
  noael: {
    use: [
      "In the repeated-dose data in SDS section 11, read the NOAEL together with the species, duration and route. NOAELs from different durations or routes are not compared directly.",
      "Use it as the starting point when deriving a DNEL or an in-house control value, and record the division by uncertainty factors. Which study's NOAEL was used is the key to explaining the result.",
    ],
    faq: [
      { q: "Is the NOAEL a safe dose?", a: "It is only the highest dose at which no adverse effect was observed in that study. It depends on the dose spacing, group size and endpoints examined, so uncertainty factors are applied before using it for humans." },
      { q: "Are NOAEL and NOEC the same?", a: "The concept is the same but the unit differs: NOAEL is expressed as a dose and NOEC as a concentration in the medium. Chronic aquatic classification uses NOEC." },
    ],
    src: ["KOSHA GUIDE W-10-2023 (carcinogenicity testing of chemicals)", "KOSHA GUIDE W-16-2020 (classification of chemical hazards)"],
  },
  loael: {
    use: [
      "When no NOAEL is available, use the LOAEL as the starting point and record both that substitution and the extra factor applied.",
      "A wide gap between NOAEL and LOAEL indicates coarse dose spacing, so treat values derived from that study as more uncertain and say so in the report.",
    ],
    faq: [
      { q: "How much extra factor applies when using a LOAEL?", a: "It depends on the dataset, so follow the assessment guidance and the organisation's procedure and record the basis. What is common is that the factor is larger than when a NOAEL is used." },
      { q: "What if the LOAEL looks lower than the exposure limit?", a: "They are not directly comparable: an animal dose in mg/kg and a workplace air concentration can only be compared after converting the exposure conditions." },
    ],
    src: ["KOSHA GUIDE W-10-2023 (carcinogenicity testing of chemicals)"],
  },
  uncertainty_factor: {
    use: [
      "When deriving a human reference value from animal data, keep the factors in a table: interspecies difference, intraspecies variability, study duration (for example subacute to subchronic) and data gaps, each listed and then multiplied into a total.",
      "Different assessors can reach different totals for the same substance, so when using an in-house value keep the composition of the factors and the sources so the derivation can be reproduced. The carbon nanotube case in KOSHA W-25-2017 shows different totals from different bodies.",
    ],
    faq: [
      { q: "Why is 10 × 10 = 100 used as the default?", a: "It comes from the convention of allowing a factor of 10 each for animal-to-human extrapolation and for variability between people. With better data, route-specific conversion factors can replace them." },
      { q: "Can the factors be reduced?", a: "Yes, where human or toxicokinetic data explain the difference directly. The justification has to be written into the assessment." },
    ],
    src: ["KOSHA GUIDE W-25-2017 (managing workplace exposure concentrations for carbon nanotubes)", "KOSHA GUIDE W-10-2023 (carcinogenicity testing of chemicals)"],
  },
  dnel: {
    use: [
      "For substances exported to the EU, read the DNELs in the chemical safety report or extended SDS by population (workers, general public), route and duration, and check that the exposure scenario matches the actual tasks on site.",
      "It can serve as a reference when setting an in-house target for a substance with no Korean exposure limit. The statutory basis for evaluation remains the exposure limit, and where none exists the notice directs the use of ACGIH TLVs.",
    ],
    faq: [
      { q: "How does a DNEL differ from an occupational exposure limit?", a: "A DNEL is derived by the registrant from its own dataset for use in risk assessment; an exposure limit is set by government as the basis for evaluating the work environment. They differ in who derives them and in legal status, so one does not replace the other." },
      { q: "If the DNEL is lower than the exposure limit, which applies?", a: "Compliance is judged against the exposure limit, but a lower value is a reason to set a tighter in-house target. Record both and state which one control is based on." },
      { q: "Are there substances with no DNEL?", a: "Yes, for example non-threshold carcinogens, where no DNEL can be derived. Assessment then relies on minimising exposure." },
    ],
    src: ["MOEL Notice on exposure limits for chemical substances and physical agents, Articles 3 and 4", "Act on the Registration and Evaluation of Chemical Substances, Articles 2 and 24"],
  },
  pnec: {
    use: [
      "In environmental risk assessment it is the counterpart used with the predicted environmental concentration to calculate the risk ratio. Separate values are derived for water, soil and sediment, so check which compartment a value refers to.",
      "Check which studies the ecotoxicity values in SDS section 12 came from (fish LC50, Daphnia EC50, algae ErC50, NOEC); with acute data only, the assessment factor is larger and the PNEC correspondingly conservative.",
    ],
    faq: [
      { q: "How does a PNEC differ from a discharge limit?", a: "A PNEC is the concentration predicted to cause no ecosystem effect; a discharge limit is a legal cap on emissions. A PNEC is an assessment value and is not used as a regulatory limit as such." },
      { q: "Why can the assessment factor be as large as 1000?", a: "Because with fewer data the species sensitivity distribution is unknown. A single acute value attracts the largest factor, which falls as chronic data across trophic levels accumulate." },
    ],
    src: ["KOSHA GUIDE W-15-2020 (writing safety data sheets)", "KOSHA GUIDE W-16-2020 (classification of chemical hazards)"],
  },
  risk_formula: {
    use: [
      "Use it to structure the logic of a risk assessment report: hazard from the classifications in SDS sections 2, 11 and 12, exposure from measurements or from quantity handled, volatility and degree of enclosure, then judge the two axes together.",
      "Do not postpone the assessment when no measurement data exist: estimate exposure from quantity handled, dustiness, volatility, degree of enclosure and ventilation, and record the basis of the estimate.",
      "The law itself defines hazard (the substance's intrinsic property) and risk (the degree of harm it can cause when exposure occurs) separately, so keep the two terms distinct in reports.",
    ],
    faq: [
      { q: "If the hazard is severe but there is no exposure, is the risk zero?", a: "In principle no exposure means no harm, but in practice leaks, failures and non-routine work create exposure, so the assessment has to cover abnormal situations too." },
      { q: "If the risk characterisation ratio is below 1, is control complete?", a: "It means the exposure is acceptable for that scenario. Tasks outside the scenario need reassessment, and for carcinogens and sensitizers exposure reduction continues regardless of the ratio." },
    ],
    src: ["Chemicals Control Act, Articles 2 and 23", "Act on the Registration and Evaluation of Chemical Substances, Articles 2 and 24"],
  },
  ec50: {
    use: [
      "In the ecotoxicity entry of SDS section 12, read the test organism and duration together (Daphnia 48 h, algae 72 or 96 h), and use the lowest value across the three trophic levels for the acute aquatic category.",
      "For processes where effluent or a spill could reach water, EC50 values give a first sense of the dilution needed and whether treatment before discharge is required; being classification data, the actual water body assessment moves to PNEC and discharge limits.",
    ],
    faq: [
      { q: "How does EC50 differ from LC50?", a: "LC50 measures lethality, while EC50 measures a measurable effect such as immobilisation or growth inhibition. Growth-rate inhibition in algae is reported separately as ErC50." },
      { q: "Are values for all three trophic levels needed?", a: "The criteria use the most sensitive of fish, crustacean and aquatic plant, so a single species can be used, with the data limitation noted." },
    ],
    src: ["KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "KOSHA GUIDE W-15-2020 (writing safety data sheets)"],
  },
  bcf: {
    use: [
      "Read BCF together with log Kow in the bioaccumulation entry of SDS section 12. A measured BCF takes priority, and log Kow is used only in its absence.",
      "It serves as the bioaccumulation trigger in chronic aquatic classification, where the category follows from the acute toxicity value together with degradability and BCF.",
    ],
    faq: [
      { q: "What needs managing when the BCF is high?", a: "Even at low discharge concentrations the substance can concentrate through the food chain, so effluent and waste routes and prevention of spills reaching water become the priority. If it is also persistent, the assessment moves to PBT." },
      { q: "Is BCF the same as bioaccumulation (BAF)?", a: "No. BCF covers uptake from water only, while bioaccumulation covers uptake by every route, including air, water, food and sediment." },
    ],
    src: ["KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "KOSHA GUIDE W-15-2020 (writing safety data sheets)"],
  },
  log_kow: {
    use: [
      "Use it as the surrogate for bioaccumulation potential when no measured BCF exists; chronic aquatic classification also falls back on log Kow in that case.",
      "It also informs skin absorption potential and soil mobility: a high value means stronger partitioning into fat and organic matter, so sorption to soil tends to rise and movement to groundwater to fall.",
    ],
    faq: [
      { q: "What does a high log Kow mean?", a: "That the substance prefers octanol to water, so it is lipophilic and tends to accumulate in body fat. For very large molecules uptake is limited and actual accumulation can be lower, which is why a measured BCF is preferred when available." },
      { q: "Does it apply to ionisable substances?", a: "For acids and bases that ionise with pH, a single log Kow explains little. Check the test pH and, where needed, look at distribution coefficient (log D) data as well." },
    ],
    src: ["KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "KOSHA GUIDE W-15-2020 (writing safety data sheets)"],
  },
  biodegradability: {
    use: [
      "In the 'persistence and degradability' entry of SDS section 12, check the test type, the percentage degraded and the duration. Where a half-life is cited, the SDS has to state whether it refers to mineralisation or primary degradation.",
      "It decides whether a substance counts as rapidly degradable in chronic aquatic classification; where it does, the same acute toxicity value can give a less severe chronic category.",
    ],
    faq: [
      { q: "What are the conditions for 'readily biodegradable'?", a: "Reaching 70 % removal on a dissolved organic carbon basis, or 60 % of the theoretical value on an oxygen demand or carbon dioxide basis, within a 28-day ready biodegradability test while meeting the 10-day window." },
      { q: "Does ready biodegradability mean no environmental hazard?", a: "No. A rapidly degradable substance with high acute toxicity is still classified for acute aquatic hazard; degradability is one of the inputs to the chronic category." },
      { q: "Does hydrolysis count as degradation?", a: "Abiotic degradation can be used as evidence of rapid degradation in the environment, provided the degradation products are checked for greater hazard." },
    ],
    src: ["KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "KOSHA GUIDE W-15-2020 (writing safety data sheets)"],
  },
  aquatic_acute: {
    use: [
      "Check that H400 in SDS section 2 matches the ecotoxicity values in section 12: the lowest of the fish, crustacean and aquatic plant values at 1 mg/L or below gives acute Category 1.",
      "For mixtures, the contents of acute Category 1 components are multiplied by their M factors and summed; 25 % or more gives acute Category 1. With no M factor stated it defaults to 1, which can underestimate the hazard.",
      "Use it in effluent and discharge planning and in preparing for firewater run-off: firewater carrying an acute Category 1 substance should not reach a watercourse, so check containment and collection measures.",
    ],
    faq: [
      { q: "What is the M factor?", a: "A multiplier that gives extra weight to components toxic well below 1 mg/L; it increases by a step for each tenfold decrease in the toxicity value." },
      { q: "How is the label written when both acute 1 and chronic 1 apply?", a: "The combination is labelled H410, and H400 is not shown separately (the ChemIP mixture classifier applies the same rule)." },
    ],
    src: ["KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "CLP Annex I and UN GHS (ChemIP mixture classifier, mixghs_core.jsx)"],
  },
  aquatic_chronic: {
    use: [
      "Read the chronic data (NOEC, ECx) in SDS section 12 together with degradability and bioaccumulation, and check H410 to H413 in section 2. Without chronic data the category follows from the acute value plus degradability and bioaccumulation.",
      "For mixtures, the M factor applies to chronic 1 components, and the sums are weighted by factors of ten and a hundred as the category steps down, each tested against 25 %.",
    ],
    faq: [
      { q: "When does chronic 4 (H413) apply?", a: "To poorly soluble substances with no acute toxicity up to the limit of water solubility that are not rapidly degradable and show bioaccumulation potential. It is a category driven by environmental behaviour rather than a toxicity value." },
      { q: "Can a substance have a chronic category but no acute category?", a: "Yes. A substance with low acute toxicity that is persistent and bioaccumulative can carry only a chronic category." },
    ],
    src: ["KOSHA GUIDE W-16-2020 (classification of chemical hazards)", "CLP Annex I and UN GHS (ChemIP mixture classifier, mixghs_core.jsx)"],
  },
  pbt: {
    use: [
      "Check the PBT and vPvB conclusion for substances subject to EU registration or notification, and where it applies, consider candidate-list inclusion, possible authorisation and the duty to pass information along the supply chain.",
      "In Korea, substances that accumulate in organisms and persist in the environment are grounds for designation as substances subject to intensive control, while Stockholm Convention substances are regulated under the Persistent Pollutants Control Act, so check all three frameworks.",
    ],
    faq: [
      { q: "Which data decide a PBT conclusion?", a: "Degradation (half-life), bioaccumulation (BCF) and toxicity (chronic NOEC and similar) are each compared with the criteria. All three must be met for PBT; vPvB covers very persistent and very bioaccumulative substances." },
      { q: "Can a PBT substance be managed with an exposure limit?", a: "Worker exposure is managed against the exposure limit, but on the environmental side no safe concentration is assumed, so the objective is to minimise releases." },
    ],
    src: ["Persistent Pollutants Control Act, Article 2", "Act on the Registration and Evaluation of Chemical Substances, Articles 2 and 24"],
  },
  toxic_endpoint: {
    use: [
      "Use it as the endpoint concentration when setting the impact zone for a toxic release scenario. For off-site effects, the endpoint is the point at which the concentration specified in the guideline (in mg/L or ppm) is reached.",
      "The distance changes sharply with the endpoint, so record which value (ERPG-2, AEGL-2, PAC-2) and which revision was used. Do not mix it with the endpoints for flammables (overpressure, radiant heat, lower flammable limit).",
      "Use the impact zone drawn from the endpoint distance to identify residents and sensitive facilities, and from that set the notification and evacuation scope in the emergency response plan.",
    ],
    faq: [
      { q: "Is the endpoint a lethality criterion?", a: "No. It is set to avoid irreversible health effects or loss of the ability to escape, so it is wider than the lethal zone. Lethal fractions are calculated separately with a probit relation." },
      { q: "What if no endpoint value exists for the substance?", a: "Work down the alternatives such as AEGL or TEEL, and record in the report which value was used as the endpoint and where it came from." },
    ],
    src: ["KOSHA GUIDE C-C-58-2026 (selection of worst-case and alternative release scenarios)"],
  },
  toxic_probit: {
    use: [
      "Feed the concentration from the dispersion calculation and the exposure duration in to estimate the lethal fraction, and present it alongside the endpoint distance. Keep the roles distinct: the endpoint is an emergency response criterion, the probit an estimate of probability.",
      "The constants a, b and n differ by substance and by source, and different bodies publish different constants for the same substance, so state which source was used and do not compare results across sources.",
      "Varying concentrations are combined as a toxic load (Cⁿ·t), which makes it possible to compare the effect of sheltering indoors or of shortening isolation time.",
    ],
    faq: [
      { q: "What does a probit value of 5 mean?", a: "An affected fraction of 50 %. A value of 2.67 corresponds to about 1 %, and probit values convert to percentages through the standard normal distribution." },
      { q: "Can the SDS LC50 be used instead of a probit relation?", a: "Not really. The SDS value is usually a 4-hour animal inhalation result, while a probit relation estimates the human lethal fraction as a function of concentration and time; the premises differ." },
      { q: "Can the result be submitted for a statutory assessment?", a: "It is for preliminary review. Recalculate with the designated tool that follows the statutory procedure and prescribed inputs before submitting." },
    ],
    src: ["KOSHA GUIDE C-C-43-2026 (accident consequence impact assessment)"],
  },
  emission_rate: {
    use: [
      "It is the most sensitive input to a dispersion calculation, so derive it with source term modelling. The equations differ with hole size, operating pressure and phase (gas, liquid, two-phase), so record the assumptions used.",
      "Worst-case scenarios use conservative assumptions: for gases the calculated quantity is taken to be released over 10 minutes, and for liquids the quantity forms a pool instantaneously and the rate becomes the evaporation rate from its surface.",
      "Alternative scenarios use a realistic release duration with its basis stated, and the hole size is chosen from the pipe diameter or the selection criteria in the guideline.",
    ],
    faq: [
      { q: "Can an unknown release rate simply be set high to be conservative?", a: "That can inflate the impact zone until the measures become unrealistic. Use the guideline assumptions for the worst case and a justified value for the alternative case, and present both results." },
      { q: "How is a release inside a building reflected?", a: "A mitigation factor for the degree of enclosure may be applied, limited to passive mitigation." },
    ],
    src: ["KOSHA GUIDE C-C-47-2026 (source term modelling)", "KOSHA GUIDE C-C-58-2026 (selection of worst-case and alternative release scenarios)"],
  },
  stability_class: {
    use: [
      "It selects the σy and σz used in the dispersion calculation. The endpoint distance changes substantially with the class at the same release rate, so record which class was used and why.",
      "Worst-case analysis uses a wind speed of 1.5 m/s at 10 m above ground with stability class F. Alternative scenarios use at least a year of local average weather, defaulting to 3 m/s and class D where that is unavailable.",
    ],
    faq: [
      { q: "Why is stability class F used?", a: "Weak vertical mixing means little dilution, so the concentration is sustained further downwind. It is therefore the conservative condition that produces the widest impact zone, which is why worst-case analysis uses it." },
      { q: "How is the class chosen?", a: "From wind speed with daytime insolation or night-time cloud cover, giving classes A to F. Use the selection table in the guideline; where no site weather data exist, data from a nearby meteorological office or airport may be cited." },
      { q: "Does the same class apply to heavy gases?", a: "Stability classes are inputs to the Gaussian model for neutrally buoyant gases. Gases heavier than air are handled with dedicated dense gas dispersion models." },
    ],
    src: ["KOSHA GUIDE C-C-58-2026 (selection of worst-case and alternative release scenarios)", "KOSHA GUIDE C-C-56-2026 (consequence prediction methods)"],
  },
  effective_height: {
    use: [
      "It sets the height of the plume centreline. A larger value lowers ground-level concentrations, so a stack or vent release and a ground-level release are not compared on the same footing.",
      "Worst-case analysis assumes a release at ground level, so it is set to zero; alternative scenarios use the actual release height.",
    ],
    faq: [
      { q: "How is plume rise obtained?", a: "From the buoyancy flux created by the difference between release and ambient temperature, together with a stability parameter. The guideline gives the buoyancy flux equation and the stability parameter for classes E and F." },
      { q: "Can the stack height be used as it is?", a: "No. The effective height is the release height plus plume rise; ignoring the rise overestimates ground-level concentrations." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026 (consequence prediction methods)", "KOSHA GUIDE C-C-58-2026 (selection of worst-case and alternative release scenarios)"],
  },
  wind_speed: {
    use: [
      "Concentration is inversely proportional to it, so confirm the measurement height (usually 10 m above ground) and note any correction when the release height differs.",
      "The values are prescribed per scenario: 1.5 m/s with stability F for the worst case, and the local average (defaulting to 3 m/s with stability D) for the alternative case.",
      "In near-calm conditions the Gaussian plume equation does not hold (the ChemIP calculator warns below 1 m/s), so the result should not be used as it stands.",
    ],
    faq: [
      { q: "Is a higher wind speed safer?", a: "Dilution improves, but the plume travels further faster. Low wind speed is used for the worst case because weak dilution sustains the concentration further downwind." },
      { q: "Why is wind direction not an input?", a: "The impact zone is drawn as a circle of the endpoint distance because the plume can travel in any direction; actual harm reaches only part of that circle." },
    ],
    src: ["KOSHA GUIDE C-C-58-2026 (selection of worst-case and alternative release scenarios)", "ChemIP Gaussian plume calculator (calc_gaussian_plume.jsx, Briggs 1973 rural coefficients)"],
  },
  dispersion_sigma: {
    use: [
      "It sits in the denominator of the plume concentration equation and so governs the result. It follows from the downwind distance and stability class, so recalculate whenever the conditions change.",
      "State which correlation was used: the ChemIP calculator applies the Briggs (1973) rural coefficients, while the guideline gives tables of coefficients by stability class with urban and rural terrain distinguished. Different correlations give different results.",
      "Beyond the fitted range the values are extrapolated (the ChemIP calculator warns outside 100 m to 10 km), so note that limitation in the report.",
    ],
    faq: [
      { q: "Which matters more, σy or σz?", a: "Concentration is inversely proportional to both, but σz, which carries the ground reflection and effective height, dominates ground-level concentrations at short distances." },
      { q: "Why do urban and rural coefficients differ?", a: "Buildings and equipment increase turbulence, so the plume spreads and dilutes faster and the coefficients at a given distance are larger, which shortens the endpoint distance." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026 (consequence prediction methods)", "ChemIP Gaussian plume calculator (calc_gaussian_plume.jsx, Briggs 1973 rural coefficients)"],
  },
};

Object.assign(window, { GLOSSARY_GUIDE_TOX_EN });
