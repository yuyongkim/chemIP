// Glossary practice notes · psm — "In practice" (use), FAQ (faq) and sources (src) per term key. English.
// Same keys as glossary_guide_psm.jsx. Shape: header comment of glossary_guide_registry.jsx. No Hangul in this file.

const GLOSSARY_GUIDE_PSM_EN = {
  /* -- Scheme and report -- */
  psm: {
    use: [
      "A covered site writes a Process Safety Report, has it reviewed, and is then checked on whether operation, maintenance, change and training follow it (verification and periodic implementation assessments). Most day-to-day PSM work is proving with site records that the written procedures are being followed.",
      "Whenever equipment is installed, relocated or structurally modified, or a substance or quantity change brings a site up to a threshold quantity, the first question is whether a new report is needed.",
      "Typical findings are equipment changed without management of change, hazard analysis recommendations left open, and process safety information such as P&IDs that no longer match the plant.",
    ],
    faq: [
      { q: "Which sites are covered by PSM in Korea?", a: "Article 43 of the Enforcement Decree of the OSH Act decides. In seven industries (crude oil refining, basic petrochemicals and others) all equipment is covered; in other industries, equipment that makes, handles or stores a substance in Annex 13 at or above its threshold quantity is covered, together with related process equipment. Nuclear facilities, military facilities, wholesale and retail facilities and some others are excluded." },
      { q: "How does Korean PSM differ from OSHA PSM?", a: "In Korea the report is submitted and reviewed in advance, and the equipment may not be operated until it is found adequate. OSHA PSM has no submission or review; the employer implements the elements and inspections check them." },
      { q: "What if it overlaps with the Chemical Accident Prevention Plan under the Chemicals Control Act?", a: "Where an item that must go into the Process Safety Report is already covered by the Chemical Accident Prevention Plan, a copy of that plan can be submitted for that part (Enforcement Decree Art. 45(1))." },
    ],
    src: ["Occupational Safety and Health Act, Art. 44-46", "Enforcement Decree of the OSH Act, Art. 43 and 45"],
  },
  psm_report: {
    use: [
      "Two copies are submitted to the Korea Occupational Safety and Health Agency (KOSHA) at least 30 days before construction starts on installation, relocation or a change to main structural parts. The report must go through the occupational safety and health committee, or the workers' representative where there is no committee.",
      "KOSHA reviews it within 30 days of receipt; the related equipment may not be operated until the employer is told it is adequate. The reviewed report must be kept at the site.",
      "Review is followed by verification (for new equipment once during installation and once at trial operation; for existing equipment within 3 months of review) and by periodic implementation assessments, so the report is managed as a living document.",
    ],
    faq: [
      { q: "What goes into a Process Safety Report?", a: "Four parts: process safety information, the process hazard analysis with accident prevention and mitigation measures, the safe operation plan, and the emergency action plan. The detailed items are listed in Art. 50 of the Enforcement Rule." },
      { q: "How often are implementation assessments done?", a: "The first within 2 years starting 1 year after verification, then every 4 years. It can be every 1 or 2 years if the employer requests it or implementation is found poor, for example through failures in management of change." },
      { q: "What if the plant has to change from what the report says?", a: "The report must be updated without delay (Act Art. 46(3)). After a major process change, KOSHA verification is required within 1 month of completing the change." },
    ],
    src: ["Occupational Safety and Health Act, Art. 44-46", "Enforcement Rule of the OSH Act, Art. 50-54"],
  },
  psm_elements_12: {
    use: [
      "Report tables of contents and self-audit checklists are often laid out in this order of twelve elements, so assigning an owner department and a record location to each element makes verification and assessment much easier.",
      "The elements feed each other: management of change triggers hazard analysis and pre-startup review, and incident investigation findings return as training and procedure revisions. Link these flows in the documents.",
    ],
    faq: [
      { q: "Does the law literally say twelve elements?", a: "Art. 50 of the Enforcement Rule lists process safety information, process hazard analysis, the safe operation plan (operating procedures, inspection and maintenance, safe work permits, contractor safety, training, pre-startup review, management of change, self-audit and incident investigation) and the emergency action plan. Twelve elements is the practical way of naming these as management items." },
      { q: "Compared with OSHA's fourteen, what is missing?", a: "OSHA has separate elements for employee participation and trade secrets. In Korea worker involvement is handled through, for example, deliberation by the occupational safety and health committee when the report is prepared." },
    ],
    src: ["Enforcement Rule of the OSH Act, Art. 50", "Occupational Safety and Health Act, Art. 44(2)"],
  },
  process_safety_info: {
    use: [
      "HAZOP, relief valve sizing checks, hazardous area classification and maintenance planning all use this information as input. If it is out of date, every assessment built on it is wrong too.",
      "A key check when closing a management of change is whether P&IDs, equipment data and the substance list were updated. Site inspections often find drawings that differ from the actual piping and instruments.",
      "The substance list should carry the SDS and the handled and stored quantities, so threshold quantities and the scope of emergency planning can be judged.",
    ],
    faq: [
      { q: "What must process safety information include?", a: "Art. 50 of the Enforcement Rule lists the types and quantities of hazardous substances, their SDSs, the equipment list and specifications, process drawings, building and equipment layouts, hazardous area classification drawings and single-line diagrams, and guidelines for the safe design, fabrication and installation of hazardous equipment." },
      { q: "Which SDS version should be included?", a: "The current SDS of the product actually supplied; update it when the supplier or composition changes. The ChemIP substance page shows the KOSHA SDS together with regulatory data." },
    ],
    src: ["Enforcement Rule of the OSH Act, Art. 50(1)1"],
  },
  pha: {
    use: [
      "Done for new designs, management of change, periodic revalidation and after incidents. Results are kept as the hazard analysis report plus an action plan for recommendations, tracked until closed.",
      "Pick the method to suit the process: HAZOP for detailed design of continuous processes, checklist or What-if for small changes, FTA or ETA added where a specific accident frequency must be calculated.",
      "Quality depends on the team and on accurate process safety information. Without the design and operations engineers the conclusions easily drift from reality.",
    ],
    faq: [
      { q: "Which hazard analysis methods are recognised by law?", a: "Art. 50 of the Enforcement Rule requires at least one of: checklist, relative ranking (Dow and Mond indices), human error analysis (HEA), What-if, HAZOP, FMECA, FTA, ETA, cause-consequence analysis (CCA), or a technique of at least the same level." },
      { q: "Is this the same as the risk assessment under Art. 36 of the OSH Act?", a: "No. The Art. 36 risk assessment covers hazards of all work at every workplace; process hazard analysis covers release, fire and explosion scenarios in PSM-covered processes. PSM sites do both." },
      { q: "Is it done once?", a: "No. Each change is assessed for its scope, and the whole analysis is revalidated periodically to take in accumulated changes, incidents and new information. KOSHA GUIDE C-C-73 describes periodic revalidation." },
    ],
    src: ["Enforcement Rule of the OSH Act, Art. 50(1)2", "KOSHA GUIDE C-C-73-2026"],
  },

  /* -- Hazard analysis methods -- */
  hazop: {
    use: [
      "Used mainly at detailed design once P&IDs are fixed, and for periodic revalidation of operating plants. For each node the team creates deviations and records causes, consequences, existing safeguards, risk ranking and recommendations on the worksheet.",
      "Appoint a leader and a scribe; engineers who know the design and the operation must take part, joined by instrument, mechanical and electrical specialists. Before the sessions, prepare drawings, operating conditions, substance data and incident history.",
      "Common mistakes: nodes so large that deviations are missed, listing as safeguards devices that fail from the same cause, and raising recommendations without tracking them to closure.",
    ],
    faq: [
      { q: "When is HAZOP used and when What-if?", a: "HAZOP for a thorough sweep of complex continuous or batch processes with complete drawings; What-if (often combined with a checklist) for small changes or concept design where the aim is to find the big hazards quickly." },
      { q: "Can batch processes be studied with HAZOP?", a: "Yes. The step-by-step operating procedure is reviewed alongside, and guide words are also applied to time and sequence. KOSHA GUIDE C-C-41 covers batch HAZOP." },
      { q: "Can HAZOP results set a SIL?", a: "HAZOP is qualitative and does not set SIL directly. Scenarios with severe consequences are passed to a semi-quantitative method such as LOPA to find the required risk reduction." },
    ],
    src: ["KOSHA GUIDE C-C-37-2026", "KOSHA GUIDE C-C-41-2026", "Enforcement Rule of the OSH Act, Art. 50"],
  },
  hazop_node: {
    use: [
      "In HAZOP preparation, node boundaries are marked in colour on the P&IDs and each node's design intent and operating conditions (flow, pressure, temperature ranges) are summarised on a node data sheet.",
      "Large nodes mix up causes and consequences; very small nodes repeat the same discussion. The basic rule is to break where design intent or operating conditions change.",
    ],
    faq: [
      { q: "How are nodes divided?", a: "Usually a main item (reactor, column, drum) with its connecting piping, moving to the next node where design intent or operating conditions change." },
      { q: "Where is a deviation that crosses a boundary recorded?", a: "In the node where the cause arises; if the consequence appears in another node, reference that node. Agree boundary rules before the sessions to avoid duplication." },
    ],
    src: ["KOSHA GUIDE C-C-37-2026"],
  },
  guide_word: {
    use: [
      "In HAZOP sessions each guide word is applied in turn to each parameter of the node, and only meaningful combinations are studied. Meaningless ones (for example reverse temperature) are dropped or only noted.",
      "For batch processes and procedure reviews, time and sequence guide words such as early, late, before and after are added to find errors in operating steps.",
    ],
    faq: [
      { q: "Is the guide word list fixed?", a: "There is a standard list, but words can be added or removed to suit the process. Record the list used for each node." },
      { q: "How do 'more' and 'as well as' differ?", a: "'More' is a larger quantity of the same parameter; 'as well as' is something added beyond the intent, such as an impurity or an extra phase." },
    ],
    src: ["KOSHA GUIDE C-C-37-2026", "IEC 61882:2016"],
  },
  hazop_deviation: {
    use: [
      "Each worksheet row is one deviation. List every credible cause, and record consequence and existing safeguards per cause so that the later risk ranking is accurate.",
      "Develop consequences to the end assuming no safeguards. Writing a reduced consequence because a safeguard is assumed partway makes the risk look lower than it is.",
    ],
    faq: [
      { q: "What if the cause lies in another node?", a: "Record it in the node where the deviation appears and note where the cause is. The annex of the KOSHA guide gives examples of deviations and possible causes for continuous processes." },
      { q: "Must every deviation have a recommendation?", a: "No. If existing safeguards bring the risk to an acceptable level, no recommendation is needed, but record the basis for that judgement." },
    ],
    src: ["KOSHA GUIDE C-C-37-2026"],
  },
  hazop_safeguard: {
    use: [
      "Recorded per cause on the HAZOP worksheet and taken into account when ranking frequency. For measures that rely on an operator responding to an alarm, check that there is enough time to respond.",
      "Devices that share an instrument or control system with the cause are not independent and should be removed or flagged. This distinction carries into LOPA as whether a safeguard counts as an IPL.",
    ],
    faq: [
      { q: "Is an existing safeguard the same as an IPL?", a: "No. A safeguard is any device or procedure that prevents or reduces the consequence; an IPL is only one that is independent, specific, dependable and auditable." },
      { q: "Can an operating procedure be listed as a safeguard?", a: "Yes, but a procedure only works if a person notices the deviation and responds in time, so record those conditions too." },
    ],
    src: ["KOSHA GUIDE C-C-37-2026", "KOSHA GUIDE C-C-62-2026"],
  },
  what_if: {
    use: [
      "Used where the scope is too small for HAZOP or drawings are not complete: small changes, concept design, and non-routine work such as maintenance, cleaning and start-up.",
      "Preparing questions by area beforehand (feed supply, utility failure, operator error, external events) reduces dependence on experience. Combining it with a checklist is common.",
    ],
    faq: [
      { q: "Is What-if accepted for the Process Safety Report?", a: "Yes. Art. 50 of the Enforcement Rule lists What-if among the hazard analysis methods. You must still be able to explain why it suits the process." },
      { q: "What is the weakness of What-if?", a: "Its loose structure means scenarios are missed if the team lacks experience. Supplement it with a checklist or move complex parts to HAZOP." },
    ],
    src: ["Enforcement Rule of the OSH Act, Art. 50", "KOSHA GUIDE X-47-2011"],
  },
  checklist_analysis: {
    use: [
      "Widely used for code compliance checks, pre-startup review, self-audits and standard equipment such as storage tanks and loading bays. Efficient when the same type of equipment is checked consistently in many places.",
      "Checklists are built from past incidents, codes and site experience, and updated after incidents and changes. An old checklist used unchanged misses new hazards.",
    ],
    faq: [
      { q: "Can a checklist alone serve as the process hazard analysis?", a: "It is one of the legal methods, so yes, but it cannot find hazards not on the list; for complex or novel processes use HAZOP or What-if as well." },
      { q: "Where can checklist templates be found?", a: "KOSHA GUIDE C-C-36 (checklist method) and C-C-63 (process safety guideline using checklists) give methods and examples." },
    ],
    src: ["KOSHA GUIDE C-C-36-2026", "KOSHA GUIDE C-C-63-2026"],
  },
  fmea: {
    use: [
      "Used for equipment-level reliability reviews of instruments, rotating machines and safety instrumentation, for maintenance strategy, and for sorting failure rates (safe or dangerous, detected or undetected) in SIL verification.",
      "For each component, tabulate failure modes, causes, local and system effects, detection method and current measures. Adding a criticality ranking makes it FMECA.",
    ],
    faq: [
      { q: "How does FMEA differ from HAZOP?", a: "FMEA starts from how one component fails; HAZOP starts from deviations of process parameters. FMEA suits equipment-failure reviews, HAZOP suits abnormal operation of the whole process." },
      { q: "Which form does Korean law name?", a: "Art. 50 of the Enforcement Rule names FMECA, the form that includes criticality ranking." },
    ],
    src: ["Enforcement Rule of the OSH Act, Art. 50", "KOSHA GUIDE C-C-40-2026", "KOSHA GUIDE X-6-2012"],
  },
  fta: {
    use: [
      "Used to estimate the frequency of a specific major accident (for example reactor overpressure rupture) or to compare architectures of a safety function (1oo2, 2oo3 and so on). Also used as frequency input to QRA.",
      "Minimal cut sets reveal single points of failure where one fault alone causes the top event, which helps rank design improvements.",
      "Leaving out common cause failures and human error makes the probability far too low.",
    ],
    faq: [
      { q: "How do FTA and ETA differ?", a: "FTA works deductively from the top event down to causes; ETA works inductively from an initiating event out to consequences. Joined together they resemble cause-consequence analysis or a bow-tie." },
      { q: "How are AND and OR gates calculated?", a: "For independent events, AND multiplies probabilities and OR combines them as 1 - Product(1 - Pi). For small probabilities, OR can be approximated by a simple sum." },
    ],
    src: ["KOSHA GUIDE C-C-39-2026", "IEC 61025:2006"],
  },
  eta: {
    use: [
      "Often used after a release to split jet fire, vapour cloud explosion and toxic dispersion frequencies with branches for immediate ignition, delayed ignition and no ignition. It is the outcome frequency step of QRA.",
      "Because each branch carries a safeguard's success or failure probability, it shows which safeguard would reduce risk most if strengthened.",
    ],
    faq: [
      { q: "Where do branch probabilities come from?", a: "Safeguard PFDs from equipment failure data or test records; ignition probabilities from published correlations by release size and substance. Record the sources so the result can be checked." },
      { q: "How do ETA and LOPA relate?", a: "LOPA can be seen as a simplified ETA that follows only the branch where every IPL fails." },
    ],
    src: ["KOSHA GUIDE C-C-42-2026", "IEC 62502:2010"],
  },
  bowtie: {
    use: [
      "Used to put the prevention and mitigation barriers of each major accident scenario on one page for management and operator training and for barrier management (assigning owners for inspection and testing).",
      "Adding degradation factors to each barrier (bypass during maintenance, lack of training) and their controls turns it into a tool for checking that barriers are actually alive.",
    ],
    faq: [
      { q: "Is a bow-tie quantitative?", a: "It is basically qualitative. It can be quantified by attaching FTA on the left and ETA or LOPA numbers on the right." },
      { q: "Can HAZOP results be moved into a bow-tie?", a: "Yes. Group severe HAZOP scenarios by top event: causes go on the left, consequences on the right, and existing safeguards become barriers." },
    ],
    src: ["KOSHA GUIDE A-R-3-2026"],
  },
  lopa: {
    use: [
      "Scenarios found severe in HAZOP are taken one at a time: the initiating event frequency is multiplied by the PFD of each IPL to get the mitigated frequency, which is compared with the site's tolerable criterion.",
      "The shortfall becomes the risk reduction required from a new protection layer, typically an SIF, and is the basis for its SIL.",
      "The most common mistake is counting two devices as separate IPLs when they depend on the same instrument or the same operator.",
    ],
    faq: [
      { q: "When is LOPA done?", a: "Usually after HAZOP, only for scenarios with large consequences. Doing it for every deviation is too much work; cases complex enough to need QRA go to QRA." },
      { q: "Where do IPL PFD values come from?", a: "The team prepares a site table of standard values beforehand and picks the one that fits the scenario. KOSHA GUIDE C-C-62 also recommends preparing agreed IPL values in advance." },
    ],
    src: ["KOSHA GUIDE C-C-62-2026", "CCPS Layer of Protection Analysis (2001)"],
  },
  ipl: {
    use: [
      "In LOPA each existing safeguard is checked for specificity, independence, dependability and auditability before it is credited as an IPL. Credited IPLs go into test and inspection plans so their performance is kept.",
      "If a control loop in the basic process control system (BPCS) is the initiating cause, an alarm or interlock in the same BPCS cannot be an IPL for that scenario.",
    ],
    faq: [
      { q: "Can operator response be an IPL?", a: "It is sometimes credited when there is enough time to respond to the alarm, a procedure and training exist, and the alarm is independent of the cause. If the basis is weak, leaving it out is the conservative choice." },
      { q: "Are dikes or relief valves IPLs?", a: "Yes, if they alone can stop the consequence of that scenario and their performance is confirmed by inspection or testing. For a relief valve the key is whether it is sized for that overpressure cause." },
    ],
    src: ["KOSHA GUIDE C-C-62-2026", "CCPS Layer of Protection Analysis (2001)"],
  },
  qra: {
    use: [
      "Used where consequences are large and options must be compared: large storage, plants near populated areas, layout decisions. Usually only scenarios that qualitative methods cannot settle are taken to QRA.",
      "Results are given as individual risk contours and F-N curves and compared with tolerability criteria and ALARP to decide protective measures or separation distances.",
      "Results change a lot with assumptions (hole sizes, ignition probability, weather, population), so document the assumptions and check sensitivity.",
    ],
    faq: [
      { q: "Is QRA a legal requirement?", a: "It is not named in the method list of Art. 50 of the Enforcement Rule but can be used as a technique of at least the same level. KOSHA GUIDE C-C-7 gives the procedure." },
      { q: "Is off-site consequence assessment the same as QRA?", a: "No. Off-site consequence assessment finds the impact area of set scenarios; QRA combines the frequencies and consequences of many scenarios into a numerical risk." },
    ],
    src: ["KOSHA GUIDE C-C-7-2026", "Enforcement Rule of the OSH Act, Art. 50"],
  },
  individual_risk: {
    use: [
      "QRA results are drawn as contours on a map to see which lines enclose offices, control rooms, the gate and nearby homes. They support building location and separation decisions.",
      "It is a location-based value that ignores how long people actually stay there, so occupancy is applied separately when looking at the risk to a particular worker.",
    ],
    faq: [
      { q: "How do individual and societal risk differ?", a: "Individual risk is the death frequency for one person at one location; societal risk looks at the frequency of accidents killing many people at once, using the population distribution." },
      { q: "Who sets the criteria?", a: "They differ by country, authority and company. Decide the criteria and their source before the assessment and state them in the report." },
    ],
  },
  societal_risk: {
    use: [
      "Calculated by QRA for new or expanded facilities, larger inventories or layout changes near populated areas, and judged with an F-N curve.",
      "For the same individual risk, a crowded area gives much higher societal risk, so keep population data for nearby schools and housing up to date.",
    ],
    faq: [
      { q: "How can societal risk be reduced?", a: "By reducing frequency or the number exposed: smaller inventories, faster isolation on release, moving or strengthening occupied buildings, and adjusting staffing." },
      { q: "How is it presented?", a: "Usually as an F-N curve against criterion lines. It is also summarised as a single number, the potential loss of life (PLL)." },
    ],
  },
  fn_curve: {
    use: [
      "In QRA reports, a facility's societal risk is drawn with the upper tolerability and negligible lines to judge from where the curve falls whether more measures are needed.",
      "Overlaying curves before and after a measure shows how much it reduces multiple-fatality accidents, which supports investment decisions.",
    ],
    faq: [
      { q: "Why is F cumulative?", a: "Using the frequency of accidents with N or more deaths allows comparison with criterion lines that treat large accidents more strictly." },
      { q: "What does the slope of the criterion line mean?", a: "A steeper slope means stronger aversion to accidents with many deaths. Choose the criterion and its source before the assessment." },
    ],
  },
  alarp: {
    use: [
      "Used for risks in the middle region of QRA or a risk matrix: the cost of further measures is compared with the risk reduction they give, to justify in writing why a measure is not taken.",
      "In practice an ALARP review lists candidate measures, their effect and cost, and the reasons each was adopted or rejected.",
    ],
    faq: [
      { q: "Does ALARP mean the risk is accepted?", a: "It means all reasonably practicable measures in the middle region have been taken. Risk in the intolerable region must be reduced regardless of cost." },
      { q: "How is 'grossly disproportionate' judged?", a: "When the cost of a measure is far greater than the value of the risk reduction; the more severe the consequence, the higher the cost that should be accepted. Record the basis as numbers or reasoning." },
    ],
    src: ["UK HSE, Reducing Risks, Protecting People (2001)"],
  },
  risk_matrix: {
    use: [
      "Used on HAZOP worksheets and in OSH Act risk assessments to rank each deviation or hazard by frequency and severity, and to set deadlines and approval levels by risk class.",
      "Fix the site's matrix definitions (frequency bands, harm criteria) in writing, otherwise results vary between assessors.",
    ],
    faq: [
      { q: "3x3 or 5x5?", a: "3x3 is common for small, simple tasks; 5x5 or larger for process hazards with a wide range of consequences. Clear class definitions matter more than the number of cells." },
      { q: "What are the limits of a risk matrix?", a: "Coarse bands make rankings unstable near boundaries, and low-frequency, high-consequence accidents can be buried in a low class. Supplement major scenarios with LOPA or QRA." },
    ],
  },
  risk_assessment_osh: {
    use: [
      "Every workplace identifies hazards by task, judges the risk and sets and carries out improvements. It is split into the initial assessment, the yearly periodic assessment and ad hoc assessments after new hazards or accidents.",
      "Workers must take part, results must be communicated through training or postings, and records must be kept. PSM sites do this separately from the process hazard analysis.",
    ],
    faq: [
      { q: "When must the risk assessment be done?", a: "Under Art. 37 of the Enforcement Rule: the initial assessment before work first starts, the periodic assessment at least once a year from the year after, and an ad hoc assessment before the related work starts when new hazards are expected or after a major industrial accident or occupational accident." },
      { q: "Must frequency x severity be used?", a: "No. The ministry notice also accepts simpler methods such as the checklist method, the three-level risk judgement and the key-factor description method. Choose to suit the size of the workplace and the work." },
      { q: "How are workers involved?", a: "Art. 36 of the Act requires workers of the site to take part, and the workers' representative too if the representative asks. Keep records of their part in identifying hazards and reviewing measures." },
    ],
    src: ["Occupational Safety and Health Act, Art. 36", "Enforcement Rule of the OSH Act, Art. 37"],
  },
  dow_fei: {
    use: [
      "Used early in basic design as a screening tool to rank fire and explosion hazards of process units and decide which need detailed study, equipment spacing and the level of fire protection.",
      "The material factor comes from the fire and reactivity hazard of the key material, so pick the most hazardous material and operating condition in the unit to avoid underestimating.",
    ],
    faq: [
      { q: "Is the Dow index accepted as a process hazard analysis?", a: "Art. 50 of the Enforcement Rule lists relative ranking (Dow and Mond indices). It ranks units, though, so detailed accident scenarios must be covered by another method." },
      { q: "What follows a high F&EI?", a: "The radius of exposure and loss estimate lead to more spacing, fire protection and isolation, and to higher priority for detailed studies such as HAZOP." },
    ],
    src: ["Enforcement Rule of the OSH Act, Art. 50", "Dow's Fire & Explosion Index Hazard Classification Guide, 7th ed."],
  },

  /* -- Safety instrumentation and reliability -- */
  sif: {
    use: [
      "An SIF is the sense-decide-act set that stops one hazardous scenario. The safety requirements specification (SRS) states for each SIF the sensed variable, trip setting, action, safe state, response time and required SIL.",
      "SIL verification sums the PFDavg from sensor to final element for each SIF. One SIS can carry several SIFs with different SILs.",
    ],
    faq: [
      { q: "Is an SIF the same as an interlock?", a: "An SIF is an interlock managed through the IEC 61511 lifecycle (hazard analysis, SIL allocation, verification, testing). Equipment-protection interlocks may not be SIFs." },
      { q: "How is SIL judged when one SIF has several sensors?", a: "Add the PFDavg of the sensor, logic and final element subsystems for the SIF total, and check architectural constraints such as HFT for each subsystem separately." },
    ],
    src: ["IEC 61511-1:2016", "KOSHA GUIDE D-69-2020"],
  },
  sis: {
    use: [
      "The system given the risk reduction that other protection layers cannot provide. It is managed through the IEC 61511 safety lifecycle from design through operation, modification and decommissioning.",
      "In operation, proof tests, bypass control, records of real demands and failures are collected and compared periodically with the failure and demand rates assumed in design.",
      "Sharing sensors or logic with the BPCS breaks independence and the SIS will not be credited as an IPL.",
    ],
    faq: [
      { q: "Can the SIS and BPCS share one DCS?", a: "Sharing hardware allows a common cause failure to take out both, which undermines independence. Without separation, LOPA usually credits only one of the two layers." },
      { q: "What about an SIS installed before IEC 61511?", a: "KOSHA GUIDE D-69 asks owners to determine whether existing SIS are designed, maintained, tested and operated safely, and to reassess against current practice where needed." },
    ],
    src: ["IEC 61511-1:2016", "KOSHA GUIDE D-69-2020"],
  },
  sil: {
    use: [
      "The required risk reduction for an SIF is found with LOPA or a risk graph to allocate the SIL; after design, PFDavg is calculated from failure rates, architecture and test interval to verify that the SIL is actually achieved.",
      "Higher SIL means redundancy, shorter test intervals and certified devices, so costs rise steeply. First see whether other protection layers can reduce the risk.",
      "SIL belongs to the SIF. 'SIL 3 capable' on a datasheet only states the limit for using that device; it does not guarantee the SIL of the SIF.",
    ],
    faq: [
      { q: "Who decides the SIL?", a: "The process hazard analysis team allocates it to each SIF from the required risk reduction, for example with LOPA. The instrument designer then designs and verifies the SIS to meet it." },
      { q: "Why is SIL 4 rare in the process industry?", a: "The required reliability is very hard to demonstrate and maintain. If SIL 4 appears necessary, first look at changing the process design to reduce the risk." },
      { q: "What PFDavg range does each SIL cover?", a: "In low demand mode: SIL 1 from 1E-2 to 1E-1, SIL 2 from 1E-3 to 1E-2, SIL 3 from 1E-4 to 1E-3, SIL 4 from 1E-5 to 1E-4." },
    ],
    src: ["KOSHA GUIDE C-C-62-2026", "IEC 61511-1:2016"],
  },
  pfd: {
    use: [
      "In LOPA the PFD of each IPL is multiplied in to get the mitigated frequency; in SIL verification the PFDavg of the SIF is calculated and checked against the allocated SIL band.",
      "PFDavg grows in proportion to the test interval, so postponing proof tests removes the risk reduction assumed in design. Test records and kept intervals are the evidence of real performance.",
    ],
    faq: [
      { q: "PFD versus PFDavg?", a: "PFD varies with time (low just after a test, high just before the next); PFDavg is its average. SIL is judged on PFDavg." },
      { q: "How is the risk reduction factor (RRF) found?", a: "RRF = 1/PFDavg. For example, PFDavg 0.01 gives RRF 100." },
    ],
    src: ["IEC 61511-1:2016"],
  },
  hft: {
    use: [
      "In SIL verification, separately from the PFDavg calculation, check that the subsystem architecture (1oo1, 1oo2, 2oo3) meets the minimum HFT for the required SIL.",
      "It is common for PFDavg to be adequate while HFT falls short and redundancy must be added, so check architectural constraints early in basic design.",
    ],
    faq: [
      { q: "Why is 2oo3 so common?", a: "With HFT 1 it keeps the function after one dangerous channel failure, and a single spurious channel cannot trip the plant, which reduces nuisance trips." },
      { q: "How do HFT and SFF relate?", a: "In Route 1H of IEC 61508-2, HFT and SFF together set the maximum SIL a device can claim." },
    ],
    src: ["IEC 61508-2", "IEC 61511-1:2016 11.4"],
  },
  sff: {
    use: [
      "SFF and failure rates are read from the manufacturer's FMEDA report or certificate and used in SIL verification.",
      "Wider diagnostic coverage reduces dangerous undetected failures, raises SFF, and can raise the SIL claimable at the same HFT.",
    ],
    faq: [
      { q: "Where does SFF come from?", a: "From the manufacturer's FMEDA or the certification body's report. If the operating environment differs from the report's assumptions, review the basis before using it." },
      { q: "Does IEC 61511 use SFF?", a: "IEC 61511-1:2016 sets HFT requirements without SFF, but SFF appears when device-level IEC 61508 Route 1H results are quoted." },
    ],
    src: ["IEC 61508-2"],
  },
  beta_factor: {
    use: [
      "In PFDavg calculations for redundant SIFs, the beta term often dominates the result. Keep the scoring sheet that supports the beta value.",
      "Sensors on the same process tapping, or instruments calibrated on the same day by the same person, raise beta; separate tappings, diverse devices and staggered maintenance lower it.",
    ],
    faq: [
      { q: "Doesn't 1oo2 square the PFD?", a: "Only if the channels were independent. In reality the common cause term beta x lambda_DU remains, so the reduction is smaller than expected." },
      { q: "How is beta set?", a: "With the scoring table in IEC 61508-6 Annex D, rating separation, diversity, testing and environment. KOSHA GUIDE X-76 also covers quantifying common cause failures." },
    ],
    src: ["IEC 61508-6 Annex D", "KOSHA GUIDE X-76-2018"],
  },
  proof_test_interval: {
    use: [
      "The test interval used in SIL verification must be entered in the maintenance plan (CMMS) and kept. If it is extended to match turnaround schedules, recalculate PFDavg.",
      "The proof test procedure should cover steps that prove real operation from sensor to final element, acceptance criteria, and confirmation that bypasses are removed.",
    ],
    faq: [
      { q: "What if the SIF cannot be tested online?", a: "Either set the interval to turnarounds and calculate PFDavg with that interval, or design in bypasses or redundancy that allow online testing." },
      { q: "Can partial stroke testing (PST) replace it?", a: "PST finds only some valve failures, so split the proof test coverage in the calculation and still do full-stroke tests at a set interval." },
    ],
    src: ["IEC 61511-1:2016 16.3", "IEC 61508-6 B.3.2"],
  },
  failure_rate: {
    use: [
      "Input to SIL verification, FTA and maintenance intervals. State the source (manufacturer FMEDA, industry database, site failure records) and split it into dangerous and safe, detected and undetected.",
      "Real failure rates derived from site records, compared with design assumptions, justify changing test intervals or replacing devices.",
    ],
    faq: [
      { q: "What is a FIT?", a: "Failures per 1E9 hours. 1 FIT = 1E-9 per hour, so convert units before calculating." },
      { q: "When is a constant failure rate valid?", a: "In the random failure period of the bathtub curve. It does not hold for devices dominated by early failures or wear-out." },
    ],
  },
  mtbf: {
    use: [
      "MTBF from maintenance records picks out equipment that fails often, for root cause analysis and adjustment of preventive maintenance intervals.",
      "Also used for availability (with MTTR) and spare parts quantities.",
    ],
    faq: [
      { q: "Does an MTBF of 10 years mean no failure for 10 years?", a: "No. With a constant failure rate the probability of surviving to the MTBF is e^-1, about 37 %. It is an average, not a guaranteed life." },
      { q: "MTBF versus MTTF?", a: "MTBF for equipment that is repaired and reused, MTTF for parts that are discarded rather than repaired." },
    ],
  },
  availability: {
    use: [
      "Availability targets, calculated from MTBF and MTTR, guide decisions on redundancy, spare pumps, maintenance staffing and spares.",
      "For safety instrumentation, high availability can coexist with dangerous undetected failures, so availability and PFD are looked at separately.",
    ],
    faq: [
      { q: "How can availability be raised?", a: "Fail less (higher MTBF through preventive maintenance and better equipment) or repair faster (lower MTTR through spares, diagnostics and maintenance procedures)." },
      { q: "Is availability the same as reliability?", a: "No. Reliability is the probability of running without failure for a given period; availability is the fraction of time the equipment can work when needed, repairs included." },
    ],
  },
  bathtub_curve: {
    use: [
      "Used to justify running-in and intensive checks during the early failure period after commissioning, and planned replacement for equipment entering wear-out.",
      "If failures rise right after maintenance, check whether poor maintenance quality has brought back early failures.",
    ],
    faq: [
      { q: "Does all equipment follow the bathtub curve?", a: "No. Electronics often show no clear wear-out, and mechanical parts often have a short early-failure period. Check with real failure records." },
      { q: "Does time-based replacement help in the random failure period?", a: "Where the failure rate is constant, replacing on a calendar does not reduce failures. Condition monitoring or testing to find failures fits that period better." },
    ],
  },
  interlock: {
    use: [
      "Adding, modifying, deleting, changing set points of or bypassing an interlock goes through management of change and an approval procedure and is logged. When the reason for a bypass ends, remove it at once.",
      "Bypass approval authority depends on the hazard. The KOSHA guide example gives it to the shift supervisor where there is no hazard, to the unit operations manager where needed for testing or start-up, and to the site safety head where fire or explosion could be affected.",
      "Special chemical equipment must have devices for emergency feed cut-off, product discharge, inert gas injection or cooling water supply on abnormal conditions.",
    ],
    faq: [
      { q: "When may an interlock be bypassed?", a: "Only when unavoidable, such as repairing the interlock instrument, switching to spare equipment in operation, or start-up and abnormal operation, with approval and a record. Define alternative monitoring for the bypass period." },
      { q: "How do interlocks and alarms differ?", a: "An alarm only tells the operator; an interlock stops or isolates equipment without human action." },
    ],
    src: ["KOSHA GUIDE P-133-2013", "Rules on OSH Standards, Art. 275"],
  },

  /* -- Safe operation plan elements -- */
  moc: {
    use: [
      "When equipment, piping, instruments, set points, feedstocks, catalysts, procedures or organisation change, a change request is raised and the change is implemented only after hazard review, approval, updating process safety information and procedures, training and pre-startup review.",
      "The KOSHA guide classes changes as normal, emergency and temporary, reviewed by a change management committee. Temporary changes also need a restoration deadline and check.",
      "The most common failure is skipping MOC as a 'replacement in kind' when the material or specification was in fact different.",
    ],
    faq: [
      { q: "Which changes need MOC?", a: "Any change to process, equipment, operating conditions, procedures or organisation other than replacement in kind with the same specification. When in doubt, treat it as covered and give it a low class." },
      { q: "What if a change is urgent?", a: "Use the emergency change procedure with at least a minimum hazard review and approval, and complete the formal MOC paperwork afterwards." },
      { q: "What happens if MOC is not followed?", a: "If implementation is found poor because the management of change plan is not followed, implementation assessments can become more frequent (Enforcement Rule Art. 54(2))." },
    ],
    src: ["KOSHA GUIDE C-C-53-2026", "Enforcement Rule of the OSH Act, Art. 50 and 54"],
  },
  pssr: {
    use: [
      "Done with a checklist between completion of mechanical, electrical, piping and instrument work and trial operation, confirming construction matches the design and that safeguards, procedures, training and hazard analysis recommendations are complete.",
      "The team includes a team leader, design engineer, operations engineer, inspection and maintenance engineer and emergency planning or safety staff, plus a vendor specialist for special equipment.",
      "Deficiencies are managed as a punch list split into items to close before start-up and items to close after, with approval.",
    ],
    faq: [
      { q: "Is PSSR done after maintenance as well?", a: "The scope of the KOSHA guide includes restart after maintenance and repair. For simple maintenance without change, a reduced checklist is used." },
      { q: "Is PSSR the same as KOSHA verification?", a: "No. PSSR is the site's own check; KOSHA verification is done by the agency during installation and at trial operation of new equipment." },
    ],
    src: ["KOSHA GUIDE C-C-52-2026", "Enforcement Rule of the OSH Act, Art. 50 and 53"],
  },
  sop: {
    use: [
      "The core material for operator training, commissioning and emergency shutdown drills; PSM verification and assessment check that it matches what is done in the field.",
      "Write operating limits (maximum and minimum pressure, temperature and so on) with the consequences and actions for exceeding them, so operators know why the steps matter.",
      "When management of change alters equipment, revise the procedure with it, and involve field operators in reviews to find steps that no longer match reality.",
    ],
    faq: [
      { q: "How often are procedures reviewed?", a: "Revise them with every change, and even without change re-check them against the field at the interval set in site rules." },
      { q: "Where is guidance on writing them?", a: "KOSHA GUIDE C-C-59 (writing safe operating procedures), and C-C-44 for batch processes." },
    ],
    src: ["KOSHA GUIDE C-C-59-2026", "KOSHA GUIDE C-C-44-2026"],
  },
  work_permit: {
    use: [
      "Before hot work, confined space entry, electrical isolation work, excavation or work at height, a permit is issued and signed after checking isolation, gas tests, PPE and other measures. The permit is posted at the work site.",
      "The KOSHA guide limits a permit to its stated period within one normal working day, and requires reissue if work continues to the next day or the work or conditions change.",
      "Completed permits are collected and kept; the guide sets retention at 1 year, and 3 years for confined space entry permits.",
    ],
    faq: [
      { q: "Who issues the permit?", a: "Usually the operations department issues it, the safety department confirms the measures, and the maintenance or work department works to the permit conditions. The operations head is responsible for the area's safety for the permit period." },
      { q: "What if work stops for a meal break and restarts?", a: "Re-check safety conditions such as gas concentrations before restarting. If workers or conditions change, reissue the permit." },
    ],
    src: ["KOSHA GUIDE C-C-49-2026"],
  },
  hot_work: {
    use: [
      "Before welding, cutting or grinding where combustibles are present, confirm the work procedure, the inventory of hazardous materials nearby, protection of combustibles and fire extinguishers, spark containment, ventilation of flammable vapours, and fire prevention and evacuation briefing.",
      "While the work goes on, the task, dates and safety checks are posted in writing at the work location (may be omitted for routine, repeated work in the same place).",
      "Residual flammables in pipes and vessels must be cleared by washing, purging and gas testing before any heat is applied.",
    ],
    faq: [
      { q: "When is a fire watch mandatory?", a: "For welding or cutting in the places set by Art. 241-2 of the Rules on OSH Standards, such as where combustibles lie within an 11 m working radius. The fire watch is given a loudhailer, a portable light and smoke-protective escape equipment." },
      { q: "May oxygen be used to ventilate a poorly ventilated space?", a: "No. Using oxygen for ventilation during fire-risk work where ventilation is insufficient is prohibited (Art. 241(1))." },
    ],
    src: ["Rules on OSH Standards, Art. 241 and 241-2", "KOSHA GUIDE P-35-2012"],
  },
  confined_space_entry: {
    use: [
      "Keep a list of confined spaces and their hazards on site and run a confined space work programme covering pre-entry checks, measurement, and training and drills.",
      "Before work starts and before restarting after a break, a designated person measures oxygen and harmful gases; if the air is not acceptable, ventilate or provide self-contained or air-line breathing apparatus.",
      "Station an attendant outside throughout, with a means of constant communication. Post the work details, measurement results, required PPE and emergency contacts at the entrance.",
    ],
    faq: [
      { q: "What counts as acceptable air?", a: "Oxygen from 18 % to below 23.5 %, carbon dioxide below 1.5 %, carbon monoxide below 30 ppm, hydrogen sulfide below 10 ppm (Rules on OSH Standards, Art. 618)." },
      { q: "Should the attendant go in to rescue?", a: "The attendant's role is to call for rescue and take needed steps, then inform the supervisor (Art. 623). Untrained rescuers entering without protection keep becoming second victims, so prepare rescue equipment and procedures in advance." },
    ],
    src: ["Rules on OSH Standards, Art. 618, 619, 619-2 and 623", "KOSHA GUIDE E-G-18-2026"],
  },
  contractor_management: {
    use: [
      "Contractors are selected on safety record and capability, and briefed on process hazards, emergency actions and the permit procedure before they are allowed in.",
      "During work, permit conditions and safety rules are checked; afterwards the evaluation feeds the next selection. Contractor incidents are included in incident investigation.",
    ],
    faq: [
      { q: "Who trains contractor workers?", a: "Typically the host site explains process hazards and emergency actions, and the contractor gives job safety training, with the host checking that it was done." },
      { q: "Which guides apply?", a: "KOSHA GUIDE C-C-50 (contractor safety management plan) and C-C-68 (autonomous contractor safety in chemical plants)." },
    ],
    src: ["KOSHA GUIDE C-C-50-2026", "KOSHA GUIDE C-C-68-2026", "Enforcement Rule of the OSH Act, Art. 50"],
  },
  compliance_audit: {
    use: [
      "Element-by-element checklists confirm that each department carries out the Process Safety Report as written; nonconformities are tracked to closure with an action plan.",
      "The KOSHA guide recommends a periodic audit at least once a year, and a special audit after a serious accident or a major defect in process operation.",
    ],
    faq: [
      { q: "Can a self-audit replace KOSHA verification?", a: "Under the proviso of Art. 53(1) of the Enforcement Rule, KOSHA verification can be skipped if a qualified person, such as a chemical safety consultant meeting the ministry's requirements, carries out the self-audit and the results are submitted to KOSHA." },
      { q: "Who should be on the audit team?", a: "People who know the process safety elements, including some independent of the audited department. Avoid departments auditing themselves." },
    ],
    src: ["KOSHA GUIDE C-C-92-2026", "Enforcement Rule of the OSH Act, Art. 53"],
  },
  incident_investigation: {
    use: [
      "After a process incident or near miss, a team is formed, the scene is preserved and recorded in photos or video, direct and root causes are found, and measures to prevent recurrence are set.",
      "The KOSHA guide asks for the investigation to start within 24 hours at the latest, with a team of at least two experts, such as an engineer who knows the process and an incident analysis specialist, plus the contractor's representative when contractor work is involved.",
      "Measures get owners and deadlines and are tracked to completion; findings feed training, procedures and hazard analysis.",
    ],
    faq: [
      { q: "Must near misses be investigated?", a: "Yes. A near miss shows the same causes could produce a real accident, so investigate and record it at a suitable scale." },
      { q: "What comes first after a serious accident?", a: "Stop the work at once and evacuate workers, then report without delay to the regional labour office the outline and damage, actions taken and outlook (Act Art. 54, Enforcement Rule Art. 67)." },
    ],
    src: ["KOSHA GUIDE C-C-54-2026", "Occupational Safety and Health Act, Art. 54", "Enforcement Rule of the OSH Act, Art. 67"],
  },
  emergency_response_plan: {
    use: [
      "For each release, fire and explosion scenario, set the duties of the emergency organisation, communications, alarms and escape routes, emergency shutdown, and cooperation with outside bodies, and drill them regularly.",
      "In the Process Safety Report the emergency action plan covers equipment and staff available, emergency contacts, organisation duties and procedures, training, and the plan for informing residents.",
      "Hold a review after each drill, fix the problems and keep records. The KOSHA guide recommends emergency drills at least monthly and joint drills quarterly.",
    ],
    faq: [
      { q: "What goes into the plan for informing residents?", a: "Information on hazardous facilities for nearby residents, how they will be alerted in an accident, and what to do, including evacuation." },
      { q: "Must small sites go to the same depth?", a: "It can be scaled down. See KOSHA GUIDE C-C-69 (small chemical plants) and A-G-15 (small and medium workplaces)." },
    ],
    src: ["Enforcement Rule of the OSH Act, Art. 50(1)4", "KOSHA GUIDE C-C-55-2026"],
  },
  mechanical_integrity: {
    use: [
      "List pressure vessels, piping, relief valves, instruments and rotating equipment, and set inspection methods and intervals, acceptance criteria and defect handling for each, with records.",
      "Inspection results (thickness, corrosion rate) set remaining life and the next inspection date; where wall loss is large, a fitness-for-service assessment decides whether to keep running.",
      "Risk-based inspection (RBI) focuses inspection effort on equipment with high likelihood and consequence of failure.",
    ],
    faq: [
      { q: "Are relief valve test intervals set by law?", a: "Yes. Art. 261(3) of the Rules on OSH Standards requires testing and lead sealing at least every 2 years where process fluid contacts the disc or seat directly, every 3 years with an upstream rupture disc, and every 4 years at sites rated excellent in the implementation assessment." },
      { q: "Which guides apply?", a: "KOSHA GUIDE C-C-48 (inspection, maintenance and upkeep of hazardous equipment) and C-C-23 (risk-based inspection)." },
    ],
    src: ["Rules on OSH Standards, Art. 261", "KOSHA GUIDE C-C-48-2026", "KOSHA GUIDE C-C-23-2026"],
  },

  /* -- Accident definitions -- */
  major_industrial_accident: {
    use: [
      "This is the accident PSM exists to prevent, so scenario selection in hazard analysis and the scope of emergency planning are set against this definition.",
      "A major industrial accident or occupational accident triggers an ad hoc risk assessment, and a serious accident or defect in the process requires KOSHA verification.",
    ],
    faq: [
      { q: "Is a major industrial accident the same as a serious accident?", a: "No. A major industrial accident is a release, fire or explosion in PSM-covered equipment; a serious accident is defined by numbers of deaths and injuries. One event can be both." },
      { q: "When is KOSHA verification needed after an accident?", a: "Within 1 month of a serious accident or defect in hazardous equipment or the related process (Enforcement Rule Art. 53(1)4)." },
    ],
    src: ["Occupational Safety and Health Act, Art. 44", "Enforcement Decree of the OSH Act, Art. 43(3)", "Enforcement Rule of the OSH Act, Art. 53"],
  },
  serious_accident: {
    use: [
      "After an accident, judge separately whether it is a serious accident under the OSH Act (work stoppage and reporting duties) and whether it is a serious industrial or civil accident under the Serious Accidents Punishment Act (liability of the responsible executive).",
      "For a serious accident under the OSH Act, the employer stops the work at once, evacuates workers and reports without delay to the regional labour office.",
    ],
    faq: [
      { q: "How is it reported?", a: "The outline and damage, actions and outlook, and other important matters are reported by phone, fax or other suitable means to the head of the regional labour office (Enforcement Rule Art. 67)." },
      { q: "Why do the two laws use different criteria?", a: "They serve different purposes: the OSH Act covers site actions and reporting, the Serious Accidents Punishment Act covers punishment of executives for failing their safety duties." },
    ],
    src: ["Occupational Safety and Health Act, Art. 54", "Enforcement Rule of the OSH Act, Art. 3 and 67", "Serious Accidents Punishment Act, Art. 2"],
  },
  serious_industrial_disaster: {
    use: [
      "The responsible executive must set up and run a safety and health management system, measures to prevent recurrence, compliance with government correction orders, and management of duties under safety laws, and must be able to prove these with documents and records.",
      "At PSM sites, records of implementing the Process Safety Report (hazard analysis, MOC, training, inspection) are key evidence of meeting these duties.",
    ],
    faq: [
      { q: "Does it apply to small businesses?", a: "It does not apply to individual business owners or executives of businesses with fewer than 5 regular workers (Art. 3). Above that it applies regardless of size." },
      { q: "What are the penalties?", a: "Where a death results, imprisonment of at least 1 year or a fine up to KRW 1 billion (both may be imposed); for injuries or illness, imprisonment up to 7 years or a fine up to KRW 100 million (Art. 6)." },
    ],
    src: ["Serious Accidents Punishment Act, Art. 2, 3, 4 and 6"],
  },
  serious_civil_disaster: {
    use: [
      "Businesses that make, sell or distribute hazardous raw materials or products need a safety and health management system so that defects do not harm users. For chemical suppliers this links to SDS, labelling and use information.",
      "Operating public-use facilities or public transport, or contracting out their management, also brings duties for defects in design, installation and management.",
    ],
    faq: [
      { q: "What if an event is also a serious industrial accident?", a: "An event that is a serious industrial accident is excluded from serious civil accidents (Art. 2)." },
      { q: "What are the penalties?", a: "Where a death results, imprisonment of at least 1 year or a fine up to KRW 1 billion (both may be imposed); for injuries or illness, imprisonment up to 7 years or a fine up to KRW 100 million (Art. 10)." },
    ],
    src: ["Serious Accidents Punishment Act, Art. 2, 9 and 10"],
  },

  /* -- Pressure relief and flare -- */
  safety_valve_class: {
    use: [
      "Pick the type that suits the fluid (gas, vapour or liquid) on the specification and datasheet; for liquid-only duties such as thermal expansion protection, use a relief valve.",
      "Relief valves or rupture discs must be fitted to pressure vessels, positive displacement compressors, positive displacement pumps with a discharge block valve, and piping blocked in between two valves that could burst from liquid thermal expansion, among others.",
      "Installed safety valves are tested at set intervals for opening at set pressure with a calibrated gauge, then lead-sealed, and sealed valves must be protected from dismantling or adjustment.",
    ],
    faq: [
      { q: "How is the set pressure chosen?", a: "The valve must operate at or below the maximum allowable working pressure of the protected equipment. With two or more valves, one may be set up to 1.05 times that pressure (1.1 times for external fire) (Rules on OSH Standards, Art. 264)." },
      { q: "How often are safety valves tested?", a: "At least every 2 years where process fluid contacts the disc or seat directly, every 3 years with an upstream rupture disc, and every 4 years at sites rated excellent in the implementation assessment (Art. 261(3))." },
    ],
    src: ["Rules on OSH Standards, Art. 261 and 264", "KOSHA GUIDE C-C-11-2026", "KOSHA GUIDE C-C-13-2026"],
  },
  prv_conventional: {
    use: [
      "Used for discharge straight to atmosphere or into systems with low, constant back pressure. When tied into a flare header, check how built-up and superimposed back pressure affect set pressure and capacity.",
      "Long outlet piping or several valves sharing a header raise built-up back pressure and can cause chatter or loss of capacity.",
    ],
    faq: [
      { q: "Conventional or bellows?", a: "Conventional where back pressure is low and constant; bellows or pilot-operated where it is high or variable." },
      { q: "Can a conventional valve be used with constant superimposed back pressure?", a: "Constant superimposed back pressure can be compensated by lowering the cold differential test pressure (CDTP); variable back pressure cannot." },
    ],
    src: ["API 520 Part I", "KOSHA GUIDE C-C-11-2026"],
  },
  prv_balanced_bellows: {
    use: [
      "Used on flare headers where back pressure is high or varies with other valves relieving, and where the spring must be protected from corrosive fluid.",
      "The bonnet vent signals bellows failure and must not be plugged; for toxic or flammable fluids route it to a safe place. Check the bellows at maintenance.",
    ],
    faq: [
      { q: "What happens if the bellows fails?", a: "The valve loses back pressure compensation and behaves like a conventional valve, and process fluid escapes from the bonnet vent. Inspect at once if the vent leaks." },
      { q: "Is capacity unchanged at high back pressure?", a: "No. The capacity loss is applied with the back pressure correction factor K_b for gas or K_w for liquid." },
    ],
    src: ["API 520 Part I"],
  },
  prv_pilot: {
    use: [
      "Used where operating pressure is close to set pressure and spring valves would leak, where large capacity is needed, or where back pressure effects must be small.",
      "With fouling, polymerising or viscous fluids the pilot sensing line can plug, so plan filters, purge and regular checks.",
    ],
    faq: [
      { q: "Which fluids should pilot valves avoid?", a: "Fluids carrying solids, polymerising or crystallising fluids, and very dirty services, where pilot plugging is likely, unless protected." },
      { q: "Is backflow prevention needed?", a: "If back pressure can exceed inlet pressure the main valve can lift, so a backflow preventer is fitted." },
    ],
    src: ["API 520 Part I"],
  },
  rupture_disc: {
    use: [
      "A rupture disc is required where pressure may rise very fast, as in runaway reactions, where an acutely toxic release could contaminate the surroundings, or where deposits could stop a safety valve from working.",
      "Equipment that could continuously release acutely toxic substances must have a rupture disc and safety valve in series, with a pressure indicator or automatic alarm between them to reveal disc damage.",
      "Once burst, the process stays open, so prepare a replacement procedure and spares and manage the replacement interval.",
    ],
    faq: [
      { q: "Why fit a disc upstream of a safety valve?", a: "To protect the valve from corrosive or sticky fluids and prevent leakage in normal operation. The capacity loss is taken into account with the combination factor K_c." },
      { q: "Why is a gauge needed between disc and valve?", a: "If a pinhole or leak lets pressure build up in the space, the disc will burst at a higher pressure than its rating; the gauge reveals this." },
    ],
    src: ["Rules on OSH Standards, Art. 262 and 263", "KOSHA GUIDE C-C-94-2026", "KOSHA GUIDE C-C-19-2026"],
  },
  flare: {
    use: [
      "It handles gas collected from relief valves, emergency vents and depressuring, so headers and stack are sized for the largest simultaneous load (power failure, cooling water loss, fire and so on).",
      "In normal operation, purge gas and the seal drum keep air out and prevent flashback, and pilot flames are monitored. Poor knock-out drum level control lets liquid carry over to the stack.",
      "When new relief sources are added by expansion or change, re-check the back pressure and capacity of the existing header.",
    ],
    faq: [
      { q: "How is the flare load set?", a: "For each common cause (power failure, fire zone, cooling water loss) add the relief rates of valves that open together; the largest case is the design load." },
      { q: "Which guides apply?", a: "KOSHA GUIDE C-C-18 (flare system design, installation and operation), D-60 (knock-out drum), D-61 (flashback prevention) and API 521." },
    ],
    src: ["KOSHA GUIDE C-C-18-2026", "API 521"],
  },
  knockout_drum: {
    use: [
      "It separates droplets from relieved gas at the end of the flare header. Diameter and length are set so the target droplet settles at maximum flare load, with volume to hold liquid entering during a relief.",
      "Include high level alarms and pump-out in operation and inspection, and consider heat tracing or heating so cold releases do not freeze or heavy oils solidify.",
    ],
    faq: [
      { q: "What sets the drum size?", a: "Gas flow and properties give the droplet settling velocity and hence the cross-section; liquid inflow during a relief and holdup time give the volume. The gas-liquid separator calculator can be used for a first check." },
      { q: "Which guides apply?", a: "KOSHA GUIDE D-60 (flare knock-out drum design and installation) and API 521." },
    ],
    src: ["KOSHA GUIDE D-60-2017", "API 521"],
  },

  /* -- Mechanical integrity and pressure vessels -- */
  mawp: {
    use: [
      "Stamped on the vessel nameplate and given in the design calculation; it is the reference for relief valve set pressure. Check MAWP before changing operating conditions or raising a set pressure.",
      "When inspection finds wall loss, recalculate from actual thickness minus future corrosion. If the reduced MAWP falls below operating pressure, decide on derated operation or repair.",
    ],
    faq: [
      { q: "Is MAWP the same as design pressure?", a: "It can be, but MAWP is usually equal to or higher than design pressure. If the thickness used is greater than calculated, MAWP comes out higher." },
      { q: "Is it the same as the 'maximum operating pressure' in Korean regulations?", a: "In practice it is treated as the same concept; the Rules on OSH Standards require relief devices to operate at or below that pressure of the protected equipment (Art. 264)." },
    ],
    src: ["ASME BPVC VIII-1 UG-98", "Rules on OSH Standards, Art. 264"],
  },
  design_pressure: {
    use: [
      "The process designer lists the most severe pressure and temperature combination that normal and abnormal operation can produce and puts it on the equipment datasheet; the mechanical designer uses it to set thickness and flange rating.",
      "Too small a margin between design pressure and maximum operating pressure makes relief valves leak or lift often in operation, so set the margin together with the valve type.",
    ],
    faq: [
      { q: "Is vacuum included?", a: "If vapour condensation, pump suction or cooling can create vacuum, set a separate external pressure (vacuum) design condition." },
      { q: "What is the order of design pressure, MAWP and set pressure?", a: "Usually operating pressure < design pressure <= MAWP, and the relief valve set pressure does not exceed MAWP." },
    ],
    src: ["ASME BPVC VIII-1 UG-21", "ASME B31.3 301.2"],
  },
  allowable_stress: {
    use: [
      "Read from tables for the material specification and design temperature, and used in thickness calculations, MAWP recalculation and fitness-for-service assessments.",
      "Material substitutions (including 'equivalent' grades) must keep allowable stress and low-temperature toughness; make this an MOC review item.",
    ],
    faq: [
      { q: "Why does it fall with temperature?", a: "Yield and tensile strength drop and creep begins at high temperature. A higher design temperature means a thicker wall." },
      { q: "Do vessel and piping values differ?", a: "They come from different codes and can differ for the same material: ASME II Part D for vessels, B31.3 Appendix A for process piping." },
    ],
    src: ["ASME BPVC II Part D", "ASME B31.3 Appendix A"],
  },
  joint_efficiency: {
    use: [
      "Decided in the design calculation together with the extent of radiography; less radiography means lower joint efficiency and a thicker wall.",
      "When recalculating MAWP of an existing vessel or doing FFS, confirm the actual joint type and examination extent from fabrication records before choosing the efficiency.",
    ],
    faq: [
      { q: "Is E used for seamless pipe or vessels?", a: "Seamless pipe uses 1. Where vessel heads or shells have welds, use the efficiency of that joint." },
      { q: "What if no radiography is done?", a: "A lower efficiency from Table UW-12 applies, so thicker plate is needed." },
    ],
    src: ["ASME BPVC VIII-1 UW-12", "ASME B31.3 Table 302.3.4"],
  },
  hydrotest: {
    use: [
      "After fabrication, repair or alteration and before service, a test procedure sets test pressure, test temperature, hold time and acceptance criteria, and the record is kept with process safety information.",
      "Check whether test pressure is referenced to the top or bottom and whether static head adds to it, so lower parts are not overpressured. Check that supports can carry the weight of water.",
    ],
    faq: [
      { q: "When is a pneumatic test used?", a: "When water must not enter or the structure cannot carry its weight. Stored energy is much larger, so stricter conditions and exclusion distances apply." },
      { q: "Is brittle fracture considered?", a: "Yes. Very cold test water risks brittle fracture, so the test temperature is set with the MDMT in mind." },
    ],
    src: ["ASME BPVC VIII-1 UG-99", "ASME B31.3 345.4"],
  },
  mdmt: {
    use: [
      "During process design, check whether metal temperature drops below MDMT during depressuring of liquefied gas equipment such as LPG or ammonia, winter start-up, or rapid blowdown of high-pressure gas.",
      "When MOC changes operating conditions (depressuring procedure, blowdown rate), re-check auto-refrigeration temperatures.",
    ],
    faq: [
      { q: "What is the problem below MDMT?", a: "Carbon steel loses toughness and can fracture suddenly from small flaws; under pressure this can become a large rupture." },
      { q: "How can MDMT be lowered?", a: "Use impact-tested or low-temperature materials, or set operating procedures so pressure is reduced before the metal cools." },
    ],
    src: ["ASME BPVC VIII-1 UG-20, UCS-66"],
  },
  corrosion_rate: {
    use: [
      "For each condition monitoring location (CML), long-term and short-term rates are calculated and the larger one is used for remaining life and the next inspection date.",
      "Points that appear to have gained thickness due to measurement error should be re-measured, not used as is. After operating conditions change, give priority to the short-term rate.",
    ],
    faq: [
      { q: "Long-term or short-term rate?", a: "Usually the larger. If corrosion has sped up after a recent change in operation, the short-term rate is the better picture." },
      { q: "What rate is used at the first measurement?", a: "Assume a rate from similar equipment in the same service or published data, and re-measure after a short interval to get the real rate." },
    ],
    src: ["API 510 7.1.1.1", "API 570 7.1.1"],
  },
  corrosion_allowance: {
    use: [
      "In design it is added to the calculated thickness to get the nominal thickness, based on fluid, material and design life, and stated on the datasheet.",
      "The required thickness used for remaining life in inspection does not include corrosion allowance. Including it shortens the calculated life and leads to unnecessary replacement.",
    ],
    faq: [
      { q: "Is equipment replaced as soon as the allowance is used up?", a: "No. While current thickness exceeds required thickness it can stay in service; remaining life and MAWP recalculation decide." },
      { q: "Is an allowance used for stainless steel?", a: "Materials with very low corrosion rates often get a small or zero allowance. The owner sets the value from fluid and material." },
    ],
    src: ["ASME BPVC VIII-1 UG-25", "ASME B31.3 304.1.1"],
  },
  remaining_life: {
    use: [
      "After thickness measurement, remaining life is calculated for each point, and the shortest value sets the next inspection and the replacement or repair plan.",
      "If remaining life ends before the next turnaround, decide between derated operation, local repair and a fitness-for-service assessment.",
    ],
    faq: [
      { q: "How is the next inspection date set?", a: "Usually the shorter of half the remaining life and the code limit (10 years for pressure vessels)." },
      { q: "Is there Korean guidance?", a: "KOSHA GUIDE M-69 (remaining life of pressure vessels) and M-109 (risk assessment for wall thinning)." },
    ],
    src: ["API 510 7.2.1, 6.5.1.1", "KOSHA GUIDE M-69-2012"],
  },
  ffs: {
    use: [
      "When inspection finds thickness below minimum, local thinning, pitting or cracks and immediate replacement is impractical, FFS decides quantitatively whether and under what conditions the equipment can stay in service.",
      "The outcome is continued service, derated operation, repair or replacement, or a shorter inspection interval; record the basis and assumptions (future corrosion allowance, operating conditions).",
    ],
    faq: [
      { q: "How do Levels 1, 2 and 3 differ?", a: "Level 1 is a conservative screen with tables and simple equations, Level 2 a detailed calculation, Level 3 numerical analysis such as finite elements. Failing one level leads to the next." },
      { q: "If FFS lowers MAWP, what else changes?", a: "Relief valve set pressure, operating limits, the nameplate and process safety information, managed through MOC." },
    ],
    src: ["API 579-1/ASME FFS-1"],
  },
  lta: {
    use: [
      "An ultrasonic thickness grid gives the length, width and minimum thickness of the thin area for the local metal loss assessment. A coarse grid misjudges the extent.",
      "Assessment conditions differ if the thin area is near welds or nozzles, so record its location too.",
    ],
    faq: [
      { q: "General or local metal loss?", a: "Judge from the thickness profile: thinning spread widely is assessed as general metal loss (Part 4), concentrated thinning as local metal loss (Part 5)." },
      { q: "Is pitting treated as local thinning?", a: "Scattered small pits use the separate pitting assessment (Part 6)." },
    ],
    src: ["API 579-1/ASME FFS-1 Part 5"],
  },
  rsf: {
    use: [
      "In local metal loss assessment, if RSF meets the allowable value the current MAWP stands; if not, a reduced MAWP is calculated and operating limits and relief settings are reviewed.",
      "Calculate it after subtracting the future corrosion allowance, so the result shows whether the equipment is safe until the next inspection.",
    ],
    faq: [
      { q: "What is the allowable RSF?", a: "API 579-1 normally uses 0.90." },
      { q: "Does a low RSF mean replacement?", a: "Not necessarily. If operation at a reduced MAWP is possible, it can stay in service; if not, or if thinning is fast, consider repair or replacement." },
    ],
    src: ["API 579-1/ASME FFS-1 Part 2, Part 5"],
  },

  /* -- Electrical -- */
  arc_flash: {
    use: [
      "Before work on live switchgear or MCCs, the incident energy study sets the arc flash boundary and PPE category, and labels are fixed to the equipment.",
      "The rule is to avoid live work by isolation, lockout and testing for absence of voltage before relying on PPE; recalculate whenever breaker settings change.",
    ],
    faq: [
      { q: "What determines incident energy?", a: "Fault current, protective device clearing time, working distance and equipment configuration. It rises sharply with clearing time, so protection settings matter." },
      { q: "Which standards are used?", a: "Incident energy is usually calculated with IEEE 1584, and boundaries and PPE are set with NFPA 70E." },
    ],
    src: ["IEEE 1584-2018", "NFPA 70E"],
  },

  /* -- Off-site consequence and release calculations -- */
  offsite_assessment: {
    use: [
      "Anyone installing or operating a hazardous chemical handling facility assesses the impact of a chemical accident on nearby people and the environment and submits it in the Chemical Accident Prevention Plan, which covers release scenarios, residents and environment within the impact area, and an evacuation plan for residents.",
      "The statutory calculation is done with KORA from the National Institute of Chemical Safety. The ChemIP off-site calculator follows the RMP table method for screening, useful for choosing scenarios or comparing design options; values for submission are recalculated in KORA.",
    ],
    faq: [
      { q: "When must the plan be resubmitted?", a: "When handling quantities or capacity increase, a new facility is installed, or important items such as substance, concentration, physical form or location change. Major handling facilities above the set criteria resubmit every 5 years (Chemicals Control Act Art. 23)." },
      { q: "What if it overlaps with the Process Safety Report?", a: "Where content required in the Process Safety Report is the same as in the plan, a copy of the plan can be submitted for that part (Enforcement Decree of the OSH Act, Art. 45(1))." },
    ],
    src: ["Chemicals Control Act, Art. 23", "Enforcement Decree of the OSH Act, Art. 45"],
  },
  worst_case: {
    use: [
      "Off-site screening calculates the release of the whole contents of the largest vessel or pipe under unfavourable weather to see the maximum impact area. It is the starting point for evacuation zones in emergency plans and for the range of public information.",
      "It shows an upper bound rather than a likely event, so compare measures using alternative scenarios as well.",
    ],
    faq: [
      { q: "Can active mitigation be credited in the worst case?", a: "In the RMP method only passive mitigation such as dikes is credited; active mitigation such as shut-off valves or water sprays is credited only in alternative scenarios." },
      { q: "Why do results look larger than reality?", a: "Because unfavourable assumptions are stacked: total release, stability class F and low wind speed." },
    ],
    src: ["40 CFR 68.25"],
  },
  alternative_case: {
    use: [
      "Pick releases that are more likely to happen, such as a pipe break, flange leak or hose disconnection. Mainly used for emergency drill scenarios and for judging detection and isolation equipment.",
      "Because active and passive mitigation can be credited, it is useful to compare how much faster isolation or added water sprays shrink the impact area.",
    ],
    faq: [
      { q: "How are alternative scenarios chosen?", a: "From release scenarios in the process hazard analysis or past incidents that could have off-site impact." },
      { q: "Is the weather the same as the worst case?", a: "No. Typical weather is used: stability class D and wind speed 3 m/s." },
    ],
    src: ["40 CFR 68.28"],
  },
  rmp: {
    use: [
      "For US sites or customers with US requirements, worst-case and alternative scenario results are checked on the RMP basis. The ChemIP off-site calculator follows this table method to give screening values.",
      "Its concepts (worst-case and alternative scenarios, endpoints) resemble Korea's Chemical Accident Prevention Plan, so it is often used for comparison.",
    ],
    faq: [
      { q: "Can RMP results be submitted for the Korean off-site assessment?", a: "No. The Korean statutory calculation uses KORA from the National Institute of Chemical Safety. RMP-method results are for screening only." },
      { q: "How do OSHA PSM and RMP relate?", a: "OSHA PSM protects workers; RMP is the EPA programme protecting the public and environment off site. Their prevention programme elements largely overlap." },
    ],
    src: ["40 CFR Part 68"],
  },
  endpoint: {
    use: [
      "Off-site distance calculations use ERPG-2 or similar for toxics, 1 psi overpressure for explosions and 5 kW/m2 for 40 s for fires. The distance changes a lot with the endpoint, so state the values used.",
      "Endpoint distances serve as reference lines for evacuation and emergency notification zones.",
    ],
    faq: [
      { q: "Which toxic endpoint is used?", a: "The RMP method uses ERPG-2 first and other criteria where it is missing. The ChemIP calculator also shows the DOE PAC-2 value." },
      { q: "Is the endpoint a fatality criterion?", a: "No. It is the level that avoids irreversible health effects or impaired ability to escape, so it reaches much further than the fatality zone." },
    ],
    src: ["40 CFR 68.22"],
  },
  endpoint_erpg: {
    use: [
      "Used as the toxic endpoint in off-site screening and emergency planning. It is based on 1-hour exposure, so take care when releases are very short or very long.",
      "For substances without an ERPG, other criteria such as AEGL or TEEL are used in order.",
    ],
    faq: [
      { q: "How do ERPG-1, 2 and 3 differ?", a: "ERPG-1 is mild, transient effects; ERPG-2 is the level without irreversible effects or impaired escape; ERPG-3 is the maximum without life-threatening effects." },
      { q: "Can it be compared with occupational exposure limits?", a: "No. ERPGs are short-term emergency criteria for the general public; occupational limits are for repeated worker exposure." },
    ],
    src: ["AIHA ERPG"],
  },
  endpoint_aegl: {
    use: [
      "In emergency planning, the value matching the exposure time (10 minutes to 8 hours) is used to judge evacuation or shelter in place.",
      "In the PAC list, AEGL is used first where it exists.",
    ],
    faq: [
      { q: "Which exposure time value is used?", a: "The one matching the expected release and exposure duration. For RMP-method comparison, the 60-minute value is used." },
      { q: "Is AEGL-2 the same as ERPG-2?", a: "Their definitions are similar, but they come from different bodies with different time ranges, so values can differ." },
    ],
    src: ["U.S. EPA AEGL"],
  },
  endpoint_pac: {
    use: [
      "A single PAC-2 value puts toxic endpoints for many substances on one basis, which is convenient for comparisons. The ChemIP off-site calculator uses it.",
      "Record the original source of the PAC (AEGL, ERPG or TEEL) so the result can be explained.",
    ],
    faq: [
      { q: "What is a TEEL?", a: "An interim value set by DOE for substances without AEGL or ERPG. Its basis is comparatively weak." },
      { q: "What if the PAC revision changes?", a: "Values can change, so state the revision used (for example Rev. 29) in the report." },
    ],
    src: ["DOE PAC Rev. 29"],
  },
  impact_distance: {
    use: [
      "A circle drawn at the endpoint distance from the source shows the homes, schools, hospitals and other sensitive receptors and population inside it. It links to identifying residents in the impact area for the Chemical Accident Prevention Plan.",
      "When comparing design options (smaller inventory, dikes, isolation time), calculate under the same conditions and look at the difference.",
    ],
    faq: [
      { q: "Is everyone inside the circle harmed?", a: "No. Depending on wind direction, the real impact covers only part of the circle. The circle is the range the impact could reach in any direction." },
      { q: "Why do urban and rural results differ?", a: "Buildings and equipment create turbulence that dilutes the cloud faster, so distances are shorter." },
    ],
  },
  topography: {
    use: [
      "Chosen from the terrain around the site when selecting the dispersion table for off-site calculations. Check building and equipment density around the site on satellite maps.",
      "When unsure, rural is the conservative choice because it gives longer distances.",
    ],
    faq: [
      { q: "Is a plant in an industrial complex urban?", a: "If surrounded by dense equipment and buildings, urban can be chosen even outside a city. Judge by actual obstacle density, not administrative area." },
      { q: "How much does the choice matter?", a: "Different dispersion tables can change the distance for the same release considerably, so record the reason for the choice." },
    ],
  },
  passive_mitigation: {
    use: [
      "Equipment that works without people or power, such as dikes, sumps and building enclosures, is credited in off-site calculations to reduce pool area and release to air.",
      "Credited equipment must keep that performance, so include dike cracks and open drain valves in inspections.",
    ],
    faq: [
      { q: "How does it differ from active mitigation?", a: "Active mitigation must operate to work, such as detectors, shut-off valves and water sprays. The RMP worst case credits passive mitigation only." },
      { q: "What if the dike drain valve is open?", a: "The dike cannot be relied on, so keep it closed in normal operation." },
    ],
  },
  dike_area: {
    use: [
      "Used as the upper limit of pool area in evaporation calculations. Subtract areas the liquid cannot cover, such as tank foundations, from the floor area inside the dike.",
      "Subdividing a dike reduces evaporating area and off-site impact, which is useful for design comparisons.",
    ],
    faq: [
      { q: "Which matters, dike capacity or area?", a: "Capacity decides whether the liquid is contained; area decides how much evaporates. Area enters the off-site impact directly." },
      { q: "What if the dike overflows?", a: "Liquid that overflows spreads outside, so calculate the overflow separately." },
    ],
  },
  pool_area: {
    use: [
      "Evaporation from a liquid spill is proportional to pool area, so without a dike the pool is assumed to spread to 1 cm depth to find the area.",
      "Floor slope, drains and sumps change the real area, so adjust for the actual layout.",
    ],
    faq: [
      { q: "Why 1 cm?", a: "It is a simplifying assumption set by the RMP guidance. Real spreading depends on the surface." },
      { q: "How can the area be reduced?", a: "Contain it with dikes or sumps, or drain it to a safe holding tank." },
    ],
  },
  evaporation_rate: {
    use: [
      "Sets how much toxic or flammable vapour leaves a spill, as input to dispersion and indoor concentration calculations.",
      "It grows with vapour pressure, pool size and wind speed, so limiting the containment area is an effective measure.",
    ],
    faq: [
      { q: "Is the same equation used for liquids above their boiling point?", a: "No. Part of such a liquid flashes immediately on release and is calculated separately." },
      { q: "Can indoor releases be estimated?", a: "The ChemIP evaporation calculator can estimate indoor concentration given the ventilation rate." },
    ],
  },
  mass_transfer_coeff: {
    use: [
      "Used in pool evaporation calculations. The water reference value is corrected by molecular weight, so enter the substance's molecular weight accurately.",
      "Higher wind speed speeds up mass transfer, so match the wind speed with the weather scenario.",
    ],
    faq: [
      { q: "Why is water the reference?", a: "Water evaporation data are plentiful, so other substances are corrected by molecular weight ratio in this simple method (Crowl & Louvar)." },
      { q: "What if more precision is needed?", a: "Use correlations that include wind speed and pool size, or dedicated dispersion software." },
    ],
    src: ["Crowl & Louvar Eq. 3-14"],
  },
  vapor_pressure: {
    use: [
      "A basic input for evaporation, flammability, storage tank losses and confined space concentrations. It changes strongly with temperature, so use actual operating or summer temperatures.",
      "The value in SDS section 9 is often for one temperature; convert with the Antoine equation for others.",
    ],
    faq: [
      { q: "Why is high vapour pressure hazardous?", a: "A release evaporates fast, airborne concentration rises quickly, and flammable substances reach their flammable range easily." },
      { q: "What about mixtures?", a: "For ideal solutions, estimate with Raoult's law: each component's vapour pressure times its mole fraction, summed." },
    ],
    src: ["SDS section 9"],
  },
  release_rate: {
    use: [
      "The first input to dispersion, endpoint distance and fire and explosion calculations. The equation depends on hole size, pressure and phase (gas, liquid, two-phase).",
      "Multiplied by detection and isolation time it gives the quantity released, so isolation response time directly affects results.",
    ],
    faq: [
      { q: "Does the rate change during the release?", a: "Yes. It falls as tank level or pressure drops. The conservative choice is the initial maximum." },
      { q: "What about two-phase releases?", a: "They need two-phase flow models that are more complex than gas or liquid equations; simple calculations can be far off." },
    ],
  },
  hole_size: {
    use: [
      "In hazard analysis scenarios and QRA, release holes are grouped as small, medium, large and rupture with representative sizes. Results scale with the square of the diameter, so record the basis.",
      "For alternative scenarios, choose a realistic size from actual pipe, nozzle and hose sizes.",
    ],
    faq: [
      { q: "How is the hole size chosen?", a: "Use the site standard or published representative size classes; for a full-bore rupture use the pipe inside diameter." },
      { q: "Can small holes be ignored?", a: "Not in QRA, because they are frequent. For toxic substances even small releases can have off-site impact." },
    ],
  },
  quantity_released: {
    use: [
      "Found from release rate and duration, or for the worst case the whole contents of the largest vessel. It is the input for fire and explosion effects such as TNT equivalent.",
      "Reducing the inventory of sections that can be isolated by shut-off valves lowers the upper limit of the quantity released.",
    ],
    faq: [
      { q: "How is isolation time accounted for?", a: "Add the release during the time from detection to completed isolation to the inventory left in the isolated section that still escapes." },
      { q: "Does it decide whether a Process Safety Report is required?", a: "Not directly. Coverage is decided by threshold quantities in Annex 13 of the Enforcement Decree and the quantities handled and stored." },
    ],
  },
  release_duration: {
    use: [
      "How long a release lasts affects the dispersion approach (instantaneous or continuous) and the choice between the 10-minute and 60-minute RMP tables.",
      "Shorter response of detection and isolation equipment shortens the duration and the impact area together.",
    ],
    faq: [
      { q: "How is pool evaporation time found?", a: "Quantity released divided by the evaporation rate." },
      { q: "What if the duration does not match the endpoint basis?", a: "With a 1-hour endpoint, short releases may be assessed conservatively. State this when interpreting results." },
    ],
  },
  drain_time: {
    use: [
      "For a leak low on a tank, the time for liquid above the hole to drain shows how long there is to respond and how long the release lasts.",
      "The leak rate falls as the level drops, so a time based only on the initial rate comes out too short.",
    ],
    faq: [
      { q: "Is the same equation used for pressurised tanks?", a: "No. A pressure term is added when there is pressure above the liquid." },
      { q: "What about liquid below the hole?", a: "Liquid below the hole height does not drain and is excluded from the quantity released." },
    ],
  },
  critical_flow: {
    use: [
      "In gas release and relief valve calculations, first decide whether flow is choked and pick the matching equation. Most high-pressure gas releases are critical.",
      "In critical flow, lowering downstream pressure does not increase flow, so the release rate depends only on upstream pressure and hole area.",
    ],
    faq: [
      { q: "How is the critical pressure ratio found?", a: "From the heat capacity ratio k as (2/(k+1))^(k/(k-1)). For air it is about 0.53." },
      { q: "Can liquids choke?", a: "Pure liquids do not, but two-phase flow with flashing during release can be flow-limited." },
    ],
  },
  discharge_coefficient: {
    use: [
      "Corrects theoretical to real flow in hole release calculations. When the hole shape is unknown, a value close to 1 is sometimes used to be conservative.",
      "Relief valve sizing uses the valve's certified coefficient K_d instead.",
    ],
    faq: [
      { q: "What value is used?", a: "About 0.6 for a sharp-edged orifice; rounded edges or short tubes give higher values." },
      { q: "What is conservative?", a: "To overestimate the release, use a value close to 1. Choose according to the purpose of the calculation." },
    ],
    src: ["ISO 5167-2"],
  },
  heat_capacity_ratio: {
    use: [
      "Decides critical flow and flow coefficients in gas release and relief valve calculations. Use the value at operating temperature and pressure.",
      "For gas mixtures, average heat capacities by composition and then take the ratio.",
    ],
    faq: [
      { q: "What if it is unknown?", a: "Use a similar gas, such as air about 1.40 or methane about 1.31, and check the sensitivity of the result." },
      { q: "What if the gas is far from ideal?", a: "At high pressure use a value from real-gas properties to reduce error." },
    ],
  },
  gauge_pressure: {
    use: [
      "Field gauges, design pressures and set pressures are mostly gauge, while release and relief equations use absolute pressure. Check the g or a at the end of the unit before calculating.",
      "Vacuum equipment is shown as negative gauge or as absolute pressure, so do not mix them up.",
    ],
    faq: [
      { q: "How is it converted to absolute?", a: "Add atmospheric pressure to the gauge pressure. At high altitude atmospheric pressure is lower." },
      { q: "Are kgf/cm2 and bar the same?", a: "Close but not equal: 1 kgf/cm2 is about 0.981 bar, so convert with the unit converter." },
    ],
  },
  density: {
    use: [
      "Used for converting releases to mass, liquid head and relief valve calculations. Use the value at operating temperature and pressure.",
      "For gases, including the compressibility factor reduces error at high pressure.",
    ],
    faq: [
      { q: "Can the SDS density be used as is?", a: "SDS values are usually at room temperature; correct them if the operating temperature is very different." },
      { q: "How are specific gravity and density converted?", a: "Multiply specific gravity by the reference water density (about 1000 kg/m3)." },
    ],
  },
  specific_gravity: {
    use: [
      "Enters liquid relief valve sizing. Use the value at relieving temperature.",
      "Check that the datasheet states the reference temperature.",
    ],
    faq: [
      { q: "What is the reference for gas specific gravity?", a: "Gases are usually referenced to air at the same conditions. Do not confuse it with liquid specific gravity." },
      { q: "What if the temperature differs?", a: "Liquid specific gravity falls as temperature rises, so use the value at relieving temperature." },
    ],
  },
  mean_velocity: {
    use: [
      "Checking line velocity shows erosion, noise and static electricity risks and pressure drop. Velocity is sometimes limited when transferring flammable liquids because of static.",
      "It is also an input for Reynolds number and friction loss calculations.",
    ],
    faq: [
      { q: "Which area is used?", a: "The area from the pipe inside diameter. Using the nominal diameter introduces error." },
      { q: "What is a suitable velocity?", a: "It depends on the fluid and service; follow site design standards or relevant guidance." },
    ],
  },
  toxic_load: {
    use: [
      "For exposures whose concentration varies over time, it collects the toxic effect into one value for the probit calculation. It allows comparing short high exposures with long low ones.",
      "The exponent n differs by substance, so take it from the same source as the probit equation.",
    ],
    faq: [
      { q: "What does a large n mean?", a: "Concentration matters more than time, so short exposures to high concentrations become more dangerous." },
      { q: "Can shelter in place be reflected?", a: "Recalculating the toxic load from the indoor concentration profile allows the benefit of sheltering to be compared." },
    ],
  },
  probit: {
    use: [
      "Converts effect levels such as toxic exposure, overpressure and heat radiation into probabilities of death or injury for the consequence step of QRA.",
      "The constants a and b differ by substance and effect, and by source, so state the source used in the report.",
    ],
    faq: [
      { q: "What does Y = 5 mean?", a: "A 50 % probability. Y = 6.28 is 90 %." },
      { q: "Can probit values replace endpoints?", a: "They serve different purposes: endpoints are emergency response concentrations; probits estimate the probability of death or injury." },
    ],
    src: ["Finney (1971)"],
  },
  lc_probit: {
    use: [
      "The probit equation gives LC50 and LC1 for a set exposure time, to compare the lethal zone with the 1 % effect zone.",
      "Animal LC50 values and human probit results differ in exposure time and subject, so do not compare them directly.",
    ],
    faq: [
      { q: "Why look at LC1?", a: "It shows where fatalities begin to be possible, which matters for emergency response and land use decisions." },
      { q: "Is it the same as the LC50 in an SDS?", a: "SDS values are usually from 4-hour rat inhalation tests, so they can differ." },
    ],
  },
  tnt_equivalent: {
    use: [
      "For a quick estimate of vapour cloud explosion overpressure, the TNT mass is found from fuel mass and yield and overpressure is read by distance.",
      "It overestimates near-field overpressure and handles congestion poorly, so detailed assessments also use BST or the TNO multi-energy method.",
    ],
    faq: [
      { q: "What yield is used?", a: "It depends on the scenario and the guidance followed, so state the basis. The RMP worst case uses the value set by its guidance." },
      { q: "What damage does the 1 psi endpoint represent?", a: "A level at which people can be injured, for example by breaking windows; it is the RMP explosion endpoint." },
    ],
  },

  /* -- Relief valve sizing -- */
  relief_rate: {
    use: [
      "The required relief rate is found for each overpressure cause (external fire, blocked outlet, control valve failure, loss of cooling, exchanger tube rupture and others), and the largest sets the valve size.",
      "The cause review is kept on the relief valve datasheet and in process safety information (design basis of protective devices) and rechecked with every process change.",
    ],
    faq: [
      { q: "How is the external fire case calculated?", a: "API 521 fire heat input equations give the heat absorbed by the wetted area, which is divided by the latent heat of vaporisation." },
      { q: "Must relief valves be rechecked after a process change?", a: "Yes. Throughput, composition or a pump change can alter relief rates, so include it in the MOC review." },
    ],
    src: ["API 521", "KOSHA GUIDE C-C-90-2026"],
  },
  relieving_pressure: {
    use: [
      "The absolute inlet pressure in the relief valve sizing equation: set pressure plus allowable overpressure plus atmospheric pressure.",
      "The fire case allows more overpressure, so different causes use different values.",
    ],
    faq: [
      { q: "Is allowable overpressure always 10 %?", a: "10 % is the general case for a single valve; multiple valves and fire cases use larger values (API 520 and the ASME code)." },
      { q: "What happens if gauge and absolute are mixed?", a: "The calculated area is badly wrong, so use absolute pressure in the equation." },
    ],
    src: ["API 520 Part I"],
  },
  back_pressure: {
    use: [
      "Used to choose the relief valve type and correct capacity. For discharge to atmosphere it is atmospheric pressure; for a flare header add header pressure and outlet piping losses.",
      "Adding a new relief source to a flare header can raise back pressure on other valves, so recheck the whole header.",
    ],
    faq: [
      { q: "Superimposed versus built-up back pressure?", a: "Superimposed back pressure exists at the outlet before the valve opens; built-up back pressure is created in the outlet piping by the relief flow." },
      { q: "What is used when back pressure is high?", a: "Bellows or pilot-operated valves, with capacity corrected by K_b or K_w." },
    ],
    src: ["API 520 Part I"],
  },
  kd: {
    use: [
      "Used to find the effective orifice area in preliminary relief valve sizing. Final selection is checked again with the manufacturer's certified value.",
      "Relief through a rupture disc alone uses other coefficients or the flow resistance method, so keep them separate.",
    ],
    faq: [
      { q: "What values are used for preliminary sizing?", a: "0.975 for gas and 0.65 for liquid." },
      { q: "What if the manufacturer's value differs?", a: "Recheck capacity with the selected valve's certified coefficient and actual area." },
    ],
    src: ["API 520 Part I"],
  },
  kb: {
    use: [
      "In gas and vapour relief, the required area is increased to offset the capacity lost to high back pressure. For conventional valves in critical flow it is 1; for bellows valves use the chart by back pressure ratio or the manufacturer's value.",
      "Where back pressure varies, calculate at the maximum back pressure.",
    ],
    faq: [
      { q: "When is it 1?", a: "When back pressure is low enough not to affect capacity." },
      { q: "Where does the value come from?", a: "From the API 520 chart or the valve manufacturer's data." },
    ],
    src: ["API 520 Part I"],
  },
  kw: {
    use: [
      "Corrects for back pressure on bellows valves in liquid service. It is 1 for conventional valves.",
      "Where back pressure varies, calculate at the maximum back pressure.",
    ],
    faq: [
      { q: "Is it used for conventional valves?", a: "No. Conventional valves use 1." },
      { q: "Where does the value come from?", a: "From the API 520 chart or the valve manufacturer's data." },
    ],
    src: ["API 520 Part I"],
  },
  kv: {
    use: [
      "Increases the required area for viscous liquid relief. Start with 1, find the area, then recalculate with the Reynolds number and iterate.",
      "For fluids whose viscosity rises sharply when cold, check the relieving temperature.",
    ],
    faq: [
      { q: "When is it 1?", a: "For thin liquids like water, where the Reynolds number is high enough." },
      { q: "Why iterate?", a: "Because the Reynolds number depends on the area." },
    ],
    src: ["API 520 Part I"],
  },
  kc: {
    use: [
      "Increases the required area to allow for the capacity lost when a rupture disc is fitted ahead of the relief valve.",
      "If a certified valve and disc combination value exists, use it.",
    ],
    faq: [
      { q: "What is the default?", a: "1 without a disc, 0.9 with one." },
      { q: "Does a disc change the test interval?", a: "With a rupture disc upstream of the safety valve, the legal test interval is at least once every 3 years (Rules on OSH Standards, Art. 261(3))." },
    ],
    src: ["API 520 Part I", "Rules on OSH Standards, Art. 261"],
  },
  orifice_area: {
    use: [
      "Pick the API 526 standard orifice equal to or larger than the calculated area. A grossly oversized valve can chatter.",
      "Size on the largest required area among the causes, but check that the valve is not much too large for smaller causes.",
    ],
    faq: [
      { q: "What if the area exceeds the largest standard letter?", a: "Split the duty over several valves or use a special size. With several valves, consider staggered set pressures." },
      { q: "Is the real valve area the same as the calculated area?", a: "No. API 526 areas are effective areas for calculation; confirm real capacity with the manufacturer's certified data." },
    ],
    src: ["API 520 Part I", "API 526"],
  },
  api526: {
    use: [
      "Relief valve datasheets specify the orifice by letter (D, E, F up to T) so sizes are consistent between manufacturers.",
      "The same letter can have different actual areas and certified coefficients by manufacturer, so confirm final capacity from manufacturer data.",
    ],
    faq: [
      { q: "What are the smallest and largest letters?", a: "From D (0.110 in2) to T (26.0 in2)." },
      { q: "Can a valve be swapped just by changing the letter?", a: "No. Inlet and outlet sizes, pressure rating and reaction forces change, so review it under MOC." },
    ],
    src: ["API 526"],
  },
  compressibility: {
    use: [
      "Corrects the ideal gas assumption in gas relief valve sizing and high-pressure gas release and density calculations.",
      "Near the critical point it departs strongly from 1, so use an equation of state or real-fluid properties.",
    ],
    faq: [
      { q: "When can it be taken as 1?", a: "At low pressure and at temperatures well above the critical temperature." },
      { q: "How is it found?", a: "From generalised charts or the Pitzer correlation using reduced pressure and temperature, or from real-fluid property calculations." },
    ],
  },

  /* -- Thickness and life calculations -- */
  required_thickness: {
    use: [
      "In design, corrosion allowance and mill tolerance are added to the required thickness to pick the nominal thickness; in inspection, current thickness is compared with it to find remaining life.",
      "The inspection required thickness excludes corrosion allowance. Where structural loads are large, a minimum structural thickness larger than the pressure thickness is checked separately.",
    ],
    faq: [
      { q: "What if current thickness is below required?", a: "It cannot stay in service as is; decide between derated operation, repair or replacement, or a fitness-for-service assessment." },
      { q: "Which equations are used?", a: "ASME VIII-1 UG-27 for pressure vessels and the B31.3 equation for process piping. The ChemIP thickness calculators can be used to check." },
    ],
  },
  inspection_interval: {
    use: [
      "After thickness measurement, remaining life is found and the next inspection date is set in the inspection plan.",
      "Risk-based inspection (RBI) can adjust intervals by risk, but code and legal upper limits still apply.",
    ],
    faq: [
      { q: "What is the basic rule?", a: "Usually the shorter of half the remaining life and the code limit (10 years for pressure vessels)." },
      { q: "Is it the same as the relief valve test interval?", a: "No. Relief valves follow the separate intervals in Art. 261(3) of the Rules on OSH Standards." },
    ],
    src: ["API 510 6.5.1.1", "API 570"],
  },
  fca: {
    use: [
      "In FFS, the thickness expected to corrode away before the next inspection or over the remaining operating period is subtracted first, to see whether the equipment stays safe to the end of that period.",
      "It is the corrosion rate times the assessment period, so a longer period means a larger FCA.",
    ],
    faq: [
      { q: "Is it the same as the design corrosion allowance?", a: "No. The design allowance is added when new; FCA covers corrosion from the assessment date onward." },
      { q: "What if FCA is set to 0?", a: "The result then only shows safety on the day of assessment and cannot support continued service." },
    ],
    src: ["API 579-1/ASME FFS-1"],
  },
  folias_factor: {
    use: [
      "Enters the RSF calculation for local metal loss. It is found from the flaw length parameter lambda, so the length of the thin area must be measured accurately.",
      "It grows with length and lowers RSF, so a long thin area is more dangerous than a short one of the same depth.",
    ],
    faq: [
      { q: "Is the same factor used for circumferential thinning?", a: "The longitudinal assessment is the basis; circumferential extent is checked with separate criteria." },
      { q: "What goes into lambda?", a: "The length of the thin area, the vessel inside diameter and the corroded thickness." },
    ],
    src: ["API 579-1 Part 5"],
  },
  y_coefficient: {
    use: [
      "A correction factor in the process piping thickness equation. In the high-temperature creep range or for thick pipe, find it again from the table or equation rather than using the standard value.",
      "Record the Y value and its basis in the thickness calculation so it can be reused for recalculation at inspection.",
    ],
    faq: [
      { q: "What is the usual value?", a: "Usually 0.4 for steel pipe below 482 C when t < D/6." },
      { q: "What about thick pipe (t >= D/6)?", a: "Find Y with the separate B31.3 equation or consider another design method." },
    ],
    src: ["ASME B31.3 Table 304.1.1"],
  },
  weld_strength_factor: {
    use: [
      "Reflects weld weakening in thickness calculations for welded pipe in long-term high-temperature service; important for piping in the creep range.",
      "It is 1 for seamless pipe and below the temperature range of the table.",
    ],
    faq: [
      { q: "Is it the same as weld joint efficiency E?", a: "No. E reflects joint quality; W reflects loss of weld strength in long-term high-temperature service." },
      { q: "Where does the value come from?", a: "From B31.3 Table 302.3.5 by material and temperature." },
    ],
    src: ["ASME B31.3 Table 302.3.5"],
  },
  mill_tolerance: {
    use: [
      "Divide the required thickness by (1 - tolerance) to pick the nominal thickness. Leaving it out can give real pipe thinner than required.",
      "It explains why the first measurement of new pipe can read below nominal, so record the baseline thickness to avoid mistaking it for corrosion.",
    ],
    faq: [
      { q: "What is the usual value?", a: "Often -12.5 % for seamless steel pipe; it depends on the pipe specification." },
      { q: "Is plate the same?", a: "Plate has its own tolerance in its specification, different from pipe." },
    ],
  },
  proof_test_coverage: {
    use: [
      "Analyse which failures the proof test procedure finds to set the coverage and enter it in the PFDavg calculation. Low coverage lets the remaining failures accumulate until the mission time and raises PFDavg.",
      "Tests that operate devices under real process conditions give higher coverage.",
    ],
    faq: [
      { q: "Why not assume 100 %?", a: "Without evidence that the test finds every dangerous undetected failure, it overstates performance." },
      { q: "How can coverage be raised?", a: "Widen the test: apply real process signals to sensors, and check full stroke and seat leakage on valves." },
    ],
    src: ["IEC 61508-6"],
  },
  mttr: {
    use: [
      "In SIL calculations it is the time a channel is unavailable while a detected failure is repaired. Real repair times longer than assumed raise PFDavg.",
      "Reduced through spares, repair procedures and maintenance staffing.",
    ],
    faq: [
      { q: "What happens to the process during repair?", a: "Define compensating measures (operator monitoring, reduced pressure operation) or a rule to bring the process to a safe state if repair is not done within a set time." },
      { q: "MTTR versus MRT?", a: "MRT is the repair time itself; MTTR also includes the time to detect the failure and restore the function." },
    ],
  },
};

Object.assign(window, { GLOSSARY_GUIDE_PSM_EN });
