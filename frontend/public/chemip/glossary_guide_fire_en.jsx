// Glossary practice notes · fire — "In practice" (use), FAQ (faq) and sources (src) per term key. English.
// Same keys as glossary_guide_fire.jsx. Shape: header comment of glossary_guide_registry.jsx. No Hangul in this file.

const GLOSSARY_GUIDE_FIRE_EN = {
  flash_point: {
    use: [
      "The flash point in section 9 of an SDS is the first input for the Korean hazardous-materials class 4 sub-class, for whether the substance is a flammable liquid under the OSH Standards Rule, and for the GHS flammable-liquid category.",
      "Once the handling temperature reaches the flash point, a flammable vapour layer can form over the liquid, so heated processes, outdoor tanks in summer and cleaning jobs are not judged on the room-temperature figure alone.",
      "Always record the test method with the value. The KOSHA fire-prevention guide uses closed-cup values (Tag closed cup, Pensky-Martens closed cup).",
    ],
    faq: [
      { q: "What is the difference between flash point and autoignition temperature?", a: "Flash point is the lowest liquid temperature at which the vapour flashes when an external flame is applied; autoignition temperature is the lowest temperature at which the substance ignites from heat alone. Flash point drives ignition-source control and classification; autoignition temperature drives the temperature class of Ex equipment and hot-surface control." },
      { q: "Why do closed-cup and open-cup flash points differ?", a: "In a closed cup the vapour is trapped and its concentration rises quickly, so it flashes at a lower temperature. In an open cup the vapour disperses and the result is usually higher, so the two kinds of value should not be compared with each other." },
      { q: "Are the flammable-liquid criteria of the Hazardous Materials Act and the OSH rules the same?", a: "No. Hazardous-materials class 4 splits petroleum sub-classes at flash points of 21, 70, 200 and 250 °C, while Annex 1 of the OSH Standards Rule defines flammable liquids as flash point below 23 °C, or from 23 °C up to 60 °C. Each law is applied separately to the same substance." },
      { q: "Is the flash point of a mixture the average of its components?", a: "No. A small amount of a volatile component can lower it sharply, so use a measured value, or estimate it with a vapour-pressure based method such as the Liaw rule in the mixture flash point calculator." },
    ],
    src: ["KOSHA GUIDE D-46-2013", "Occupational Safety and Health Standards Rule, Annex 1", "Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1"],
  },
  lfl: {
    use: [
      "It is the basis for gas-detector alarm settings, ventilation design and hot-work or confined-space permits. Article 231 of the OSH Standards Rule requires ventilation that keeps the concentration below 25 % of the lower flammable limit when flammable liquids are spray-cleaned or painted in an enclosed space.",
      "A detector's %LEL reading is referenced to its calibration gas, so check the manufacturer's response factor when measuring a different gas.",
      "For gas mixtures use the Le Chatelier rule, and for temperatures far from ambient apply a temperature correction.",
    ],
    faq: [
      { q: "How do I convert vol% to %LEL?", a: "Divide the measured concentration (vol%) by the substance's LFL (vol%) and multiply by 100." },
      { q: "Does the LFL change with pressure?", a: "The KOSHA fire-prevention guide states that pressure has almost no effect on the lower limit. Temperature does: the LFL falls as temperature rises." },
      { q: "How are LFL and flash point related?", a: "At the flash point, the saturated vapour concentration above the liquid is roughly the LFL, so either can be estimated from the other using vapour-pressure data." },
    ],
    src: ["Occupational Safety and Health Standards Rule, Art. 231", "KOSHA GUIDE D-46-2013"],
  },
  ufl: {
    use: [
      "A tank vapour space richer than the UFL will not burn as it is, but it passes through the flammable range as soon as air enters during opening, draining or cleaning, so it is purged with inert gas before maintenance.",
      "The KOSHA fire-prevention guide notes that the upper limit widens as pressure rises, so atmospheric data are not used unchanged for pressurised processes.",
    ],
    faq: [
      { q: "Is a concentration above the UFL safe?", a: "It will not burn as it is, but any leak or air ingress takes it through the flammable range, so it is not treated as a safe state." },
      { q: "How can the UFL be estimated without data?", a: "The KOSHA guide gives UFL ≈ 3.50 Cst (stoichiometric concentration) when no test data exist. Treat it as a first estimate only." },
    ],
    src: ["KOSHA GUIDE D-46-2013", "KOSHA GUIDE C-C-1-2025"],
  },
  loc: {
    use: [
      "It is the reference value for inerting design. The KOSHA fire-prevention guide sets the controlled oxygen level about 4 % below the minimum oxygen concentration and requires an oxygen analyser to confirm it continuously.",
      "The same guide gives rough values of about 10 % for flammable gases, about 8 % for combustible dusts and 12-16 % for flammable-liquid vapours; design uses the substance's own test data.",
      "The ChemIP LOC calculator estimates the LOC and the nitrogen dilution needed to reach a target oxygen level.",
    ],
    faq: [
      { q: "Are LOC and MOC the same?", a: "Yes, they are the same concept; the KOSHA guide uses the name minimum oxygen concentration (MOC)." },
      { q: "How is the LOC estimated without test data?", a: "The textbook estimate (Crowl & Louvar) is LOC ≈ z × LFL, where z is the moles of oxygen needed to burn one mole of fuel. It can differ from measured values, so a larger margin is used." },
    ],
    src: ["KOSHA GUIDE D-46-2013"],
  },
  autoignition_temp: {
    use: [
      "It sets the temperature class of electrical equipment in hazardous areas. Per the KOSHA Ex-installation guide: ignition temperature above 450 °C allows T1-T6, above 300 °C T2-T6, above 200 °C T3-T6, above 135 °C T4-T6, above 100 °C T5-T6, and above 85 °C T6 only.",
      "A leak onto a surface hotter than the autoignition temperature ignites without a flame, so insulation condition and surface temperatures on hot piping and heat-transfer systems are managed together.",
      "The KOSHA fire-prevention guide requires staged compression with intercooling so that adiabatic compression does not raise the gas above 80 % of its autoignition temperature.",
    ],
    faq: [
      { q: "Why do autoignition temperatures differ between SDSs?", a: "The result depends on vessel size and material, pressure, oxygen concentration and residence time. For design, check the source and method and use the lower, conservative value." },
      { q: "How are substances with very low autoignition temperatures handled?", a: "Annex 1 of the Hazardous Materials Decree classes liquids with an autoignition temperature of 100 °C or less at 1 atm as special flammable liquids. Such substances can ignite on steam lines or lamp surfaces, so the equipment temperature class is chosen strictly." },
    ],
    src: ["KOSHA GUIDE B-E-21-2026", "KOSHA GUIDE D-46-2013", "Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1"],
  },
  bleve: {
    use: [
      "BLEVE and fireball are core scenarios in consequence analysis and emergency plans for LPG and other liquefied-gas tanks. The KOSHA emergency-planning guide requires the damage range of a fire-induced secondary explosion (BLEVE) to be included where one is expected.",
      "Prevention means keeping flames off the vapour-space shell: water-spray cooling, fireproofing, and grading or drainage so that spilled liquid does not pool under the tank.",
      "The ChemIP BLEVE calculator estimates fireball diameter, duration and radiant-heat distances.",
    ],
    faq: [
      { q: "Can a BLEVE happen even with a relief valve?", a: "Yes. The relief valve limits pressure, but the unwetted vapour-space shell loses strength when heated by flames and can rupture below the set pressure. That is why cooling and fireproofing are needed." },
      { q: "Can a non-flammable liquid BLEVE?", a: "Yes. It is the sudden expansion of a superheated liquid, so it can occur with non-flammable contents; the fireball occurs only when the contents are flammable." },
    ],
    src: ["KOSHA GUIDE C-C-74-2026", "KOSHA GUIDE C-C-56-2026"],
  },
  dust_explosion: {
    use: [
      "Equipment that creates dust clouds (dust collectors, silos, mills, dryers) needs test data such as Kst, Pmax and minimum ignition energy as inputs for venting, suppression and isolation design.",
      "Settled dust thrown up by a first explosion feeds a larger secondary explosion, so removing dust from floors, beams and ducts is the most basic control. The KOSHA dust-collector guide likewise requires preventing dust ejection and dispersal that could cause a secondary explosion.",
    ],
    faq: [
      { q: "Which dusts can explode?", a: "Most combustible solids can explode as a fine dust cloud: organic dusts such as grain, flour, sugar and wood, plastic and pharmaceutical powders, and metal powders such as aluminium and magnesium. KOSHA has separate guides for agricultural, metal, magnesium and aluminium dusts." },
      { q: "Can literature Kst values be used directly?", a: "Values vary widely with particle size and moisture even for the same material, so design uses tests on the actual process dust." },
    ],
    src: ["KOSHA GUIDE D-12-2012", "KOSHA GUIDE D-43-2012", "KOSHA GUIDE P-131-2013"],
  },
  fire_point: {
    use: [
      "It rarely appears on an SDS, but Annex 1 of the Hazardous Materials Decree uses it for exclusions: paints and similar products with 40 wt% or less flammable liquid, flash point 40 °C or higher and fire point 60 °C or higher are excluded from petroleum class 2, and it is also used in the alcohols exclusion.",
      "Above the flash point a flash may die out, but above the fire point burning is sustained, so it indicates whether a fire in hot oil will keep going.",
    ],
    faq: [
      { q: "How much higher is the fire point than the flash point?", a: "The KOSHA fire-prevention guide puts the fire point about 3-10 °C above the flash point for the same substance, as the temperature at which burning continues for 5 s or more." },
      { q: "Which apparatus measures the fire point?", a: "An open-cup tester. The alcohols exclusion in Annex 1 of the Hazardous Materials Decree specifies the fire point measured with a Tag open-cup tester." },
    ],
    src: ["KOSHA GUIDE D-46-2013", "Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1"],
  },
  mie: {
    use: [
      "Compare the static discharge energy (½CV²) with this value to judge whether ignition is possible; the ChemIP static-charge calculator does the comparison from capacitance and voltage.",
      "The KOSHA static-electricity guide requires the resistance to ground through antistatic footwear and floor to be 10⁶ Ω or less where substances with very low minimum ignition energy are handled, so that charge on people is also controlled.",
      "According to the KOSHA fire-prevention guide, minimum ignition energy falls as pressure or oxygen concentration rises, and dusts generally show higher values than gases.",
    ],
    faq: [
      { q: "Roughly what is the MIE of hydrocarbons?", a: "The KOSHA fire-prevention guide gives about 0.25 mJ as a typical value for hydrocarbons; some gases, such as hydrogen, are far lower." },
      { q: "Can static on a person ignite vapours?", a: "Yes. A discharge from a person charged by walking or removing clothing can exceed the MIE of many gases and vapours, so antistatic footwear and clothing are needed in hazardous areas." },
    ],
    src: ["KOSHA GUIDE D-46-2013", "KOSHA GUIDE E-188-2021"],
  },
  fire_triangle: {
    use: [
      "It is the framework for deciding which element to control. The KOSHA fire-prevention guide notes that fuel and air are hard to remove in chemical plants, so ignition sources are controlled during normal operation and fuel is controlled during maintenance when hot work is unavoidable.",
      "In risk assessments and hot-work permits it documents whether the hazard was broken by removing fuel, inerting or controlling ignition sources.",
    ],
    faq: [
      { q: "Are there substances that burn without oxygen?", a: "Yes. The KOSHA guide lists explosive substances that decompose directly once ignited, and substances such as magnesium and aluminium that can burn even in pure nitrogen, as exceptions to the triangle." },
      { q: "How does the chain reaction relate to extinguishing?", a: "Inhibition by halon or dry-chemical agents breaks the chain reaction; cooling, smothering and fuel removal break the other three elements." },
    ],
    src: ["KOSHA GUIDE D-46-2013"],
  },
  combustion_mode: {
    use: [
      "The burning mode guides the extinguishing method: self-burning substances with internal oxygen respond poorly to smothering and are cooled, while evaporating flammable liquids are covered with foam or dry chemical to cut off vapour.",
      "In release scenarios, immediate ignition gives diffusion burning (jet or pool fire) and delayed ignition gives premixed burning of a vapour cloud (flash fire or vapour cloud explosion), which is how accident types are split.",
    ],
    faq: [
      { q: "What does evaporative burning of a solid mean?", a: "Solids such as sulfur, naphthalene and paraffin melt or sublime when heated, and it is their vapour that burns." },
      { q: "How do decomposition burning and surface burning differ?", a: "In decomposition burning, gases released by pyrolysis burn with a flame; in surface burning, a solid with no volatiles left, such as charcoal or coke, glows without a flame. Wood burns by decomposition first and by surface burning once charred." },
    ],
  },
  spontaneous_ignition: {
    use: [
      "Inspections look for places where oxidation heat can build up. The KOSHA fire-prevention guide warns that high-boiling hydrocarbons such as lubricating oil soaked into hot-equipment insulation, or oily rags left in one place, can ignite, and requires good housekeeping.",
      "Among animal and vegetable oils, drying oils with a high iodine value carry a high self-heating risk and often appear in hazardous-materials exams.",
    ],
    faq: [
      { q: "How should oily rags be kept?", a: "In a closed non-combustible container, not piled up, and disposed of regularly. Piled rags cannot lose heat and self-ignite more easily." },
      { q: "What prevents spontaneous ignition?", a: "Remove heat by ventilation, keep storage temperatures low, and limit pile height and quantity so heat cannot accumulate." },
    ],
    src: ["KOSHA GUIDE D-46-2013"],
  },
  extinguishing_principle: {
    use: [
      "Agents are matched to the material: water-reactive substances and metal powders release flammable gas with water, so they are smothered with dry sand or expanded vermiculite, while class 5 self-reactive materials respond poorly to smothering and are cooled.",
      "For licensed hazardous-materials facilities, check the suitability table in Annex 17 of the Hazardous Materials Rule for each class and type of system.",
    ],
    faq: [
      { q: "How far must oxygen be reduced to smother a fire?", a: "Textbooks often quote 15 % or less, but the oxygen level at which burning stops depends on the material. The KOSHA fire-prevention guide gives about 10 % for flammable gases, 12-16 % for flammable-liquid vapours and about 8 % for combustible dusts." },
      { q: "Why not use a water jet on oil fires?", a: "Insoluble oils lighter than water float and spread, and water hitting hot oil boils violently and can throw burning oil out, enlarging the fire." },
    ],
    src: ["KOSHA GUIDE D-46-2013", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 17"],
  },
  fire_class: {
    use: [
      "When choosing extinguishers, match the label's fire-class rating to the combustibles present. The KOSHA fire-prevention guide follows the KS classification: A (ordinary), B (oil and gas), C (electrical), D (metal).",
      "The same letter can mean a different class abroad, so ratings on imported extinguishers or foreign documents are not copied over unchanged.",
    ],
    faq: [
      { q: "Can an ordinary extinguisher be used on a metal fire?", a: "Water and common agents may react with the metal or have no effect; use a metal-fire agent or cover it with dry sand." },
      { q: "Is an electrical fire still class C after isolation?", a: "Class C applies while the equipment is energised. Once isolated it can be treated as class A or B according to what is burning, so confirm isolation first." },
    ],
    src: ["KOSHA GUIDE D-46-2013"],
  },
  deflagration: {
    use: [
      "Explosion protection for vessels and buildings (venting, suppression, pressure-resistant design) is mostly designed for deflagrations; where transition to detonation is possible, as in long pipes, deflagration-rated devices are not enough.",
      "The KOSHA flame-arrester guide divides arresters into end-of-line arresters, in-line deflagration arresters and in-line detonation arresters, so the type is chosen for the combustion regime expected at the location.",
    ],
    faq: [
      { q: "How are deflagration and detonation distinguished?", a: "By flame speed: slower than the speed of sound in the unburnt mixture is a deflagration, faster is a detonation." },
      { q: "Can a deflagration alone destroy equipment?", a: "Yes. In a closed vessel a deflagration raises the pressure to several times the initial pressure and can burst vessels with low design pressure." },
    ],
    src: ["KOSHA GUIDE C-C-32-2026"],
  },
  detonation: {
    use: [
      "Long, small-bore lines such as vent headers and vapour-recovery piping are checked for detonation, and either in-line detonation arresters are fitted or the piping is rearranged.",
      "Highly reactive gases such as hydrogen and acetylene, and oxygen-enriched conditions, reach detonation more easily and are treated separately in risk assessment.",
    ],
    faq: [
      { q: "How do detonation limits relate to flammability limits?", a: "Detonation limits are a narrower range inside the flammable range; not every flammable mixture can detonate." },
      { q: "Will a deflagration arrester stop a detonation?", a: "Not necessarily. Detonations bring much higher pressure and flame speed, so an in-line detonation arrester tested for that duty is used." },
    ],
    src: ["KOSHA GUIDE C-C-32-2026"],
  },
  ddt: {
    use: [
      "Because pipe length, diameter and obstructions govern transition, DDT is the basis for choosing arrester location (end-of-line or in-line) and type (deflagration or detonation) in vent and recovery piping.",
      "In vapour-cloud explosion assessment (BST method), transition is assumed for high-congestion, high-reactivity cases and a high flame speed is used.",
    ],
    faq: [
      { q: "What conditions favour DDT?", a: "Long pipes with many obstructions (elbows, valves, internals) that create turbulence, and fast-burning mixtures." },
      { q: "Is a deflagration arrester enough?", a: "If the run is long enough for transition, a deflagration element may fail. Check that the installation is within the product's tested range and use a detonation arrester if needed." },
    ],
    src: ["KOSHA GUIDE C-C-32-2026"],
  },
  vce: {
    use: [
      "Used in process-safety reports and off-site consequence assessments to find overpressure distances from large releases of flammable gas; results are compared as distances to the specified overpressure endpoint.",
      "Overpressure depends more on congestion and confinement than on fuel quantity, so spreading out pipe racks and equipment and separating them from ignition sources is an effective layout measure.",
    ],
    faq: [
      { q: "How do the TNT-equivalence and TNO/BST methods differ?", a: "TNT equivalence is simple but its blast shape differs from a real vapour cloud; the TNO multi-energy and BST methods account for congestion and confinement. Regulatory scenarios follow the prescribed method and conditions." },
      { q: "How does it differ from a flash fire?", a: "The same cloud gives a flash fire with little overpressure if the flame stays slow, and a vapour cloud explosion if the flame accelerates in congested areas." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  flash_fire: {
    use: [
      "The affected area is taken as the dispersion-model footprint out to the lower flammable limit, and anyone inside it is assumed to suffer fatal effects.",
      "It underpins worker measures such as gas testing before entry and flame-resistant clothing.",
    ],
    faq: [
      { q: "How is the flash-fire zone determined?", a: "By calculating, with a dispersion model, the distance at which the vapour concentration falls to the lower flammable limit." },
      { q: "Why is it dangerous without overpressure?", a: "The flame sweeps the whole cloud almost instantly, leaving no time to escape, and it can flash back to a pool or jet fire at the source." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  pool_fire: {
    use: [
      "A fire inside a dike or bund is assumed to assess radiant heat at neighbouring tanks, buildings and escape routes, and to set separation distances and cooling; the ChemIP pool-fire calculator gives distances to each heat-flux level.",
      "Sloping the bund floor and draining to a collection sump reduces the pool area, and with it the radiant heat.",
    ],
    faq: [
      { q: "What sets the size of a pool fire?", a: "The pool area (the bund floor or the spread spill) and the burning rate of the liquid." },
      { q: "Why is water-spray cooling needed?", a: "To stop neighbouring tanks and structures from being damaged by radiant heat or escalating to events such as a BLEVE." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  jet_fire: {
    use: [
      "The KOSHA fire-prevention guide notes that pump and flange fires take the form of jet fires; the scenario defines where structures and vessels in the flame path need fireproofing.",
      "Isolation of the source comes before extinguishing: putting out a gas jet fire without stopping the leak can create a vapour cloud and a larger explosion.",
    ],
    faq: [
      { q: "Why are gas-leak fires not extinguished immediately?", a: "Once the flame is out, escaping gas accumulates into a cloud that can explode on re-ignition, so the fire is allowed to burn under control, with cooling, until the supply is isolated." },
      { q: "What determines jet-fire length?", a: "Mainly the hole size and pressure, that is, the release rate." },
    ],
    src: ["KOSHA GUIDE D-46-2013"],
  },
  fireball: {
    use: [
      "In BLEVE consequence analysis, fireball diameter, duration and radiant heat set evacuation distances; the ChemIP BLEVE calculator estimates them.",
      "Because it is short-lived, harm is assessed with thermal dose (intensity combined with exposure time), not intensity alone.",
    ],
    faq: [
      { q: "Is a fireball's harm mainly blast or heat?", a: "The fireball itself causes mainly radiant-heat harm; the preceding vessel burst causes blast and fragment damage." },
      { q: "What sets fireball size?", a: "The mass of fuel released at once; empirical correlations scale diameter with the cube root of that mass." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  kst: {
    use: [
      "It is the key input for vent sizing, suppression and isolation. It varies strongly with particle size and moisture, so tests on the actual process dust are preferred to literature values.",
      "Keep Pmax, the test vessel (20 L or 1 m³) and the sample's particle size and moisture with the Kst result so the design can be checked later.",
    ],
    faq: [
      { q: "How do Kst and St class relate?", a: "The St class is set from Kst: St 1 is above 0 up to 200, St 2 above 200 up to 300, St 3 above 300 (bar·m/s)." },
      { q: "Is there an equivalent for gases?", a: "Yes, KG, defined the same way and used for gas deflagration venting." },
    ],
    src: ["KOSHA GUIDE P-41-2015"],
  },
  pmax: {
    use: [
      "Used with Kst in vent and suppression design, and as the reference pressure when vessels or ducts are designed to contain an explosion.",
      "If the plant's initial pressure or temperature differs from the test conditions the explosion pressure changes too, so pressurised or hot equipment is reviewed against the test basis.",
    ],
    faq: [
      { q: "How do Pmax and Pred differ?", a: "Pmax is the maximum pressure in a closed, unvented test; Pred is the reduced pressure left in a vessel after its vent opens." },
      { q: "Why does (dP/dt)max matter?", a: "It shows how fast pressure rises, which determines how large and how fast-opening a vent must be." },
    ],
  },
  dust_class_st: {
    use: [
      "St 1 does not mean harmless: an St 1 dust can still burst a closed vessel. The class only sizes the protection.",
      "If the supplier gives no St class, have the dust tested, and use protection equipment only within the class range its maker states.",
    ],
    faq: [
      { q: "Is St 0 safe?", a: "It means no explosion propagated under the test conditions. Finer particles or admixed flammable gas can change the result." },
      { q: "Where is the class used?", a: "In vent-area calculation, suppression system selection and checking the application range of protection equipment." },
    ],
  },
  explosion_proof_d: {
    use: [
      "The most common concept for sparking equipment such as motors, luminaires, switches and junction boxes in hazardous areas. In the marking used by the KOSHA Ex-installation guide, Ex db is for Zone 1 (EPL Gb) and Ex dc for Zone 2 (EPL Gc).",
      "The flamepath gap is the protection, so during maintenance flamepaths are not scratched, painted or fitted with extra gaskets, and every bolt is refitted.",
    ],
    faq: [
      { q: "Can an IIB flameproof device be used with hydrogen?", a: "No. Hydrogen is IIC, so IIC-marked equipment is required; IIC equipment may also be used for IIA and IIB." },
      { q: "Can flameproof equipment be used in Zone 0?", a: "No. Zone 0 requires EPL Ga equipment, such as intrinsic safety ia." },
    ],
    src: ["KOSHA GUIDE B-E-21-2026", "Occupational Safety and Health Standards Rule, Art. 311"],
  },
  explosion_proof_p: {
    use: [
      "Used for enclosures or rooms holding general-purpose equipment, such as analyser houses and control panels, in hazardous areas. In the KOSHA guide's marking, Ex pxb and pyb are for Zone 1 (Gb) and Ex pzc for Zone 2 (Gc).",
      "Protective gas is drawn from a non-hazardous location, and loss-of-pressure alarms and trips are function-tested regularly.",
    ],
    faq: [
      { q: "How do px, py and pz differ?", a: "They are pressurisation types with different protection levels; pxb and pyb correspond to Zone 1 (Gb) and pzc to Zone 2 (Gc)." },
      { q: "What happens before energising?", a: "A timed pre-purge removes any flammable gas that may have entered before power is applied." },
    ],
    src: ["KOSHA GUIDE B-E-21-2026"],
  },
  explosion_proof_e: {
    use: [
      "Common for terminal and junction boxes, induction motors and luminaires. In the KOSHA guide's marking, Ex eb is for Zone 1 (Gb) and Ex ec for Zone 2 (Gc).",
      "Increased safety depends on the maker's conditions for terminal tightening, conductor termination and conductors per terminal, so these are followed during installation and maintenance.",
    ],
    faq: [
      { q: "How does increased safety differ from flameproof?", a: "Flameproof contains an internal explosion; increased safety prevents sparks and hot spots from occurring at all." },
      { q: "What happened to the old type nA marking?", a: "The KOSHA Ex-installation guide notes that, following IEC revision, nA became ec." },
    ],
    src: ["KOSHA GUIDE B-E-21-2026"],
  },
  explosion_proof_i: {
    use: [
      "Used for low-power instrument loops such as pressure, temperature and level transmitters and sensors. In the KOSHA guide's marking, Ex ia is for Zone 0 (Ga), ib for Zone 1 (Gb) and ic for Zone 2 (Gc).",
      "The field device, the barrier or isolator and the cable are assessed as one loop, so replacing a device means rechecking the loop's entity parameters.",
    ],
    faq: [
      { q: "Which protection can be used in Zone 0?", a: "Only EPL Ga equipment; in the KOSHA guide's table this includes intrinsic safety ia and encapsulation ma." },
      { q: "What happened to the old nL marking?", a: "The KOSHA guide notes that energy-limited nL became ic after IEC revision." },
    ],
    src: ["KOSHA GUIDE B-E-21-2026"],
  },
  explosion_proof_o: {
    use: [
      "Used for oil-filled apparatus such as transformers and switchgear. In the KOSHA guide's table, oil immersion o is in the EPL Gb group and may be used in Zones 1 and 2.",
      "Protection is lost if the liquid level drops below the marked level, so level gauges and leaks are checked regularly.",
    ],
    faq: [
      { q: "Can any oil be used to top up?", a: "No. Only the liquid type and grade specified in the certification may be used." },
      { q: "What care is needed when moving the apparatus?", a: "Tilting or shaking can lower the level or entrain air, so keep the installation attitude in the instructions and recheck the level." },
    ],
    src: ["KOSHA GUIDE B-E-21-2026"],
  },
  explosion_proof_q: {
    use: [
      "Used to protect components such as capacitors and ballasts by filling with quartz sand or similar powder, often inside equipment of another protection type.",
      "Disturbing the filling removes the protection, so the enclosure is not opened and the powder is not topped up in the field.",
    ],
    faq: [
      { q: "How does powder filling differ from encapsulation?", a: "Powder filling quenches an arc inside a granular fill; encapsulation embeds the parts in solid resin so gas cannot reach them." },
      { q: "Which zones can it be used in?", a: "Check the EPL on the nameplate: Gb for Zones 1 and 2, Gc for Zone 2 only." },
    ],
    src: ["KOSHA GUIDE B-E-21-2026"],
  },
  explosion_proof_m: {
    use: [
      "Used for solenoid coils, sensor electronics and small circuit boards. In the KOSHA guide's table, encapsulation ma is for Zone 0 (Ga) and mb for Zone 1 (Gb).",
      "Because the parts are sealed in resin they cannot be repaired; faulty units are replaced.",
    ],
    faq: [
      { q: "What if the encapsulation cracks?", a: "Gas could reach the parts, so treat the protection as lost and replace the unit." },
      { q: "What distinguishes ma from mb?", a: "The level of protection: ma may be used up to Zone 0, mb up to Zone 1." },
    ],
    src: ["KOSHA GUIDE B-E-21-2026"],
  },
  explosion_proof_n: {
    use: [
      "A Zone 2-only concept; being simpler than Zone 1 equipment, it is used for luminaires, motors and the like in Zone 2.",
      "The KOSHA Ex-installation guide notes that after IEC revision nA became ec and nL became ic, while nC and nR remain as Gc equipment; check the current marking on the nameplate.",
    ],
    faq: [
      { q: "Can type n equipment be used in Zone 1?", a: "No. EPL Gc equipment is for Zone 2 only and may not be used where a higher EPL is required." },
      { q: "What is nR (restricted breathing)?", a: "An enclosure that limits gas ingress so that, during a short-lived explosive atmosphere, the internal concentration does not reach a dangerous level." },
    ],
    src: ["KOSHA GUIDE B-E-21-2026"],
  },
  hazardous_area_gas: {
    use: [
      "Under Article 230 of the OSH Standards Rule, places where flammable-liquid vapours or flammable gases are produced, handled or used need a hazardous-area classification drawing per KS C IEC 60079-10-1, and Article 311 requires Ex equipment suited to the zone.",
      "The drawing is also part of the process safety report. Zones follow from the grade of release and ventilation; the ChemIP area-classification calculator estimates the release characteristic and hypothetical volume.",
    ],
    faq: [
      { q: "Which equipment is allowed in each zone?", a: "Per the KOSHA Ex-installation guide: Zone 0 needs EPL Ga; Zone 1 Ga or Gb; Zone 2 Ga, Gb or Gc." },
      { q: "Can a fixed distance be used for zone extent?", a: "Extent depends on release rate, ventilation and gas density, so it is calculated by the standard's method or taken from a recognised industry code rather than a blanket distance." },
    ],
    src: ["Occupational Safety and Health Standards Rule, Arts. 230 and 311", "KOSHA GUIDE B-E-21-2026", "KOSHA GUIDE C-C-86-2026"],
  },
  hazardous_area_dust: {
    use: [
      "Dust zones are covered by the classification drawing of Article 230 of the OSH Standards Rule, and equipment is chosen by dust EPL (Zone 20 Da; Zone 21 Da or Db; Zone 22 Da, Db or Dc) and dust group.",
      "Dust layers raise equipment surface temperatures and can themselves ignite, so cleaning frequency and maximum surface temperature are managed together.",
    ],
    faq: [
      { q: "What are dust groups IIIA, IIIB and IIIC?", a: "Per the KOSHA guide, IIIA is combustible flyings, IIIB non-conductive dust and IIIC conductive dust; IIIC equipment may also be used for IIIA and IIIB." },
      { q: "Can gas-rated Ex equipment be used in a dust zone?", a: "Check that the nameplate shows a dust EPL (Da, Db or Dc) and dust group; a gas marking alone does not establish suitability for dust." },
    ],
    src: ["Occupational Safety and Health Standards Rule, Art. 230", "KOSHA GUIDE B-E-21-2026"],
  },
  gas_group: {
    use: [
      "Flameproof equipment and flame arresters must be rated for the gas group or higher. The KOSHA flame-arrester guide allows IIC arresters for IIA and IIB, and IIB arresters for IIA.",
      "Where several gases are present, the strictest component's group is commonly applied as a conservative choice.",
    ],
    faq: [
      { q: "What are the exact group boundaries?", a: "The KOSHA flame-arrester guide's table gives IIA for MESG of 0.9 mm or more, IIB from 0.5 mm to below 0.9 mm, and IIC for 0.5 mm or less." },
      { q: "Can IIB equipment be used for hydrogen?", a: "No. Hydrogen is IIC and needs IIC-marked equipment." },
    ],
    src: ["KOSHA GUIDE C-C-32-2026", "KOSHA GUIDE B-E-21-2026"],
  },
  temp_class: {
    use: [
      "Choose by the lowest autoignition temperature of any gas or vapour that may be present. The KOSHA Ex-installation guide's table: above 450 °C T1-T6, above 300 °C T2-T6, above 200 °C T3-T6, above 135 °C T4-T6, above 100 °C T5-T6, above 85 °C T6.",
      "Where low-autoignition solvents are used, common T3 equipment may not be enough, so check the nameplate.",
    ],
    faq: [
      { q: "Can T6 equipment be used where T3 is required?", a: "Yes. T6 equipment never exceeds 85 °C at the surface, so it is acceptable wherever T1-T5 is required." },
      { q: "How is a numeric temperature on the nameplate read?", a: "Makers may state the actual maximum surface temperature in °C, for example 350 °C (T1); group II equipment hotter than 450 °C is marked in °C only." },
    ],
    src: ["KOSHA GUIDE B-E-21-2026"],
  },
  mesg: {
    use: [
      "It is the basis for gas grouping and for the explosion group of flame arresters, taken from material data such as IEC 60079-20-1.",
      "Opening up a flameproof joint during maintenance, or letting debris hold it apart, defeats flame quenching designed around this value.",
    ],
    faq: [
      { q: "Are MESG and quenching distance the same?", a: "Both concern flames quenched in narrow gaps, but MESG comes from a standard test with a 25 mm gap length, while quenching distance is the plate or tube spacing a flame cannot pass." },
      { q: "What if a gas mixture has no MESG data?", a: "Estimate it from component values with the standard's mixing rule or test it; if unsure, apply the stricter group." },
    ],
    src: ["KOSHA GUIDE C-C-32-2026"],
  },
  quenching_distance: {
    use: [
      "Flame-arrester elements and fine copper-mesh flame screens rely on this principle; Annex 4 of the Hazardous Materials Rule requires flame screens such as fine copper mesh on manufacturing-facility air inlets.",
      "Clogged or damaged elements change the gap, so arresters are opened and inspected periodically.",
    ],
    faq: [
      { q: "Can a flame screen replace a flame arrester?", a: "Article 269 of the OSH Standards Rule accepts a flame screen with flame-arresting function only for flammable liquids with a flash point from 38 °C to 60 °C." },
      { q: "What does quenching distance depend on?", a: "Fuel, concentration, pressure and temperature; mixtures with a lower minimum ignition energy also have a smaller quenching distance." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 4", "Occupational Safety and Health Standards Rule, Art. 269"],
  },
  static_charging: {
    use: [
      "Risk assessments look for high-charging operations such as road-tanker and drum filling, filtration, pneumatic conveying and bag emptying. Article 325 of the OSH Standards Rule requires static-ignition precautions for equipment such as that used to fill tankers and drums with hazardous substances.",
      "The KOSHA static-electricity guide requires at least 30 s residence time in the pipe between a microfilter and the tank.",
    ],
    faq: [
      { q: "Why are low-conductivity liquids more hazardous?", a: "Charge takes a long time to relax, so it accumulates in the tank and can discharge between the liquid surface and internal projections." },
      { q: "Why avoid splash filling?", a: "Splashing increases charging and creates mist in the vapour space; fill through a dip pipe extended close to the tank bottom." },
    ],
    src: ["Occupational Safety and Health Standards Rule, Art. 325", "KOSHA GUIDE E-188-2021"],
  },
  static_dissipation: {
    use: [
      "For filling tanks with low-conductivity liquids, the KOSHA static-electricity guide recommends keeping the inlet velocity at 1 m/s or less until the inlet is submerged (two pipe diameters or 0.6 m, whichever is smaller), and never above 7 m/s afterwards.",
      "Annex 4 of the Hazardous Materials Rule requires static removal at manufacturing facilities by grounding, keeping relative humidity at 70 % or more, or ionising the air.",
    ],
    faq: [
      { q: "How much relaxation time is needed?", a: "It follows from the liquid's conductivity; the KOSHA guide uses 30 s when conductivity is unknown and requires at least 30 s residence after a filter." },
      { q: "When does humidification help?", a: "A moisture film lets charge leak from insulating surfaces, so it helps with films and solid surfaces, but does little for charge inside hydrocarbon liquids." },
    ],
    src: ["KOSHA GUIDE E-188-2021", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 4"],
  },
  grounding_bonding: {
    use: [
      "In drum or IBC decanting and tanker unloading, the bonding clamp is connected before the transfer starts and removed after it ends.",
      "The KOSHA static-electricity guide treats a resistance to earth of 1 MΩ or less as sufficient for static, and requires connections in metal piping not to exceed 10 Ω.",
    ],
    faq: [
      { q: "Does every flange need a bonding strap?", a: "The KOSHA guide considers properly bolted flanges generally not to need straps even when the faces are painted, but electrical continuity is checked after assembly and periodically." },
      { q: "Does grounding a plastic container work?", a: "No; charge does not drain from an insulator. Use conductive containers or restrict plastics in hazardous areas." },
    ],
    src: ["KOSHA GUIDE E-188-2021"],
  },
  inerting_purge: {
    use: [
      "Used to remove air before start-up, remove fuel after shutdown, and keep centrifuges and powder equipment inert. The KOSHA fire-prevention guide keeps oxygen about 4 % below the minimum oxygen concentration, confirmed by an oxygen analyser.",
      "Nitrogen purging creates an asphyxiation hazard: before entry the vessel is air-purged again and oxygen is measured. The ChemIP purge calculator gives the number of cycles and nitrogen use.",
    ],
    faq: [
      { q: "How do I choose vacuum or pressure purging?", a: "The KOSHA guide applies vacuum purging to vessels designed for full vacuum and pressure purging to vessels that can be pressurised within their design pressure." },
      { q: "How many purge cycles are needed?", a: "j = log(y₀/yⱼ) / log(P_H/P_L), with y₀ the initial oxygen fraction, yⱼ the target and P_H, P_L absolute pressures." },
    ],
    src: ["KOSHA GUIDE D-46-2013"],
  },
  flame_arrester: {
    use: [
      "Article 269 of the OSH Standards Rule requires a flame arrester on top of chemical equipment that vents flammable-liquid vapour or flammable gas to atmosphere, except where a vent valve with flame-arresting function is fitted, or a flame screen with that function is used for liquids with a flash point of 38-60 °C.",
      "Location (end-of-line or in-line), deflagration or detonation duty and gas group must all match, and elements are inspected regularly because a blocked element can cause vacuum damage to the tank.",
    ],
    faq: [
      { q: "How is the arrester's gas group chosen?", a: "At least the group set by the material's MESG; per the KOSHA guide, IIC arresters may be used for IIA and IIB, and IIB for IIA." },
      { q: "How do end-of-line and in-line arresters differ?", a: "End-of-line arresters stop external flames entering at an open vent; in-line arresters stop flame propagation within piping between equipment." },
    ],
    src: ["Occupational Safety and Health Standards Rule, Art. 269", "KOSHA GUIDE C-C-32-2026"],
  },
  explosion_vent: {
    use: [
      "Widely used on dust collectors, silos and dryers; the discharge must point away from people, walkways and other plant, and indoor equipment is ducted outside.",
      "The requirement in Annex 4 of the Hazardous Materials Rule that manufacturing-facility roofs be covered with light non-combustible material so blast is released upward follows the same idea.",
    ],
    faq: [
      { q: "Does a vent stop the flame?", a: "No. Flame and burning dust are expelled with the pressure, so the discharge zone is controlled separately, and propagation into connected ducts needs isolation devices." },
      { q: "What sets the vent area?", a: "Kst (KG for gases), Pmax, vessel volume, the pressure the vessel can withstand (Pred) and the vent opening pressure." },
    ],
    src: ["KOSHA GUIDE P-41-2015", "KOSHA GUIDE C-C-83-2020", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 4"],
  },
  explosion_suppression: {
    use: [
      "Used instead of venting for indoor equipment that cannot be vented outside, or where contents such as toxic dusts must not be released.",
      "Detectors and suppressant containers are inspected periodically, and activation is interlocked to shut down the process.",
    ],
    faq: [
      { q: "How do suppression and isolation differ?", a: "Suppression extinguishes the explosion inside the vessel at an early stage; isolation stops flame travelling through connected pipes and ducts. KOSHA has separate guides for each." },
      { q: "Which suppressant is used?", a: "One that does not react with the process material and disperses quickly, within the maker's tested conditions." },
    ],
    src: ["KOSHA GUIDE D-16-2012", "KOSHA GUIDE D-4-2012"],
  },
  hazard_index_h: {
    use: [
      "A quick exam-style index for comparing substances; practical design looks at LFL, UFL, minimum ignition energy and autoignition temperature individually.",
      "For a gas mixture, first find the mixture LFL and UFL with the Le Chatelier rule.",
    ],
    faq: [
      { q: "How is H calculated?", a: "For example, with L = 2 vol% and U = 10 vol%, H = (10 − 2) / 2 = 4." },
      { q: "Does a larger H always mean more hazardous?", a: "It only reflects a wide flammable range; ignition energy, vapour pressure and toxicity are not included." },
    ],
  },
  burgess_wheeler: {
    use: [
      "Used to estimate an LFL from the heat of combustion, or to correct ambient limits to hot process conditions. The KOSHA fire-prevention guide also gives the rule of thumb that the lower limit falls and the upper limit rises by about 8 % for every 100 °C increase.",
      "Pressure has little effect on the LFL, so the temperature correction matters more.",
    ],
    faq: [
      { q: "What if the ambient LFL is used for a hot process?", a: "The LFL is lower when hot, so using the ambient value underestimates the hazard." },
      { q: "Which substances does it suit?", a: "It was fitted to saturated hydrocarbons, so halogenated or oxygenated compounds may deviate." },
    ],
    src: ["KOSHA GUIDE D-46-2013"],
  },
  jones_eq: {
    use: [
      "Used for a first estimate when no measured limits exist; the KOSHA fire-prevention guide also gives LFL = 0.55 Cst and UFL = 3.50 Cst when test data are lacking.",
      "The estimates indicate the range before literature or test values are found, rather than serving as final design values.",
    ],
    faq: [
      { q: "How is Cst found?", a: "For CₘHₓO_y, find z = m + x/4 − y/2 and then the fuel's volume fraction in a mixture of one mole of fuel with the stoichiometric air; the ChemIP stoichiometric-air calculator does this." },
      { q: "Is the UFL estimate reliable?", a: "UFL estimates are generally less accurate than LFL estimates; use measured values where the upper limit matters." },
    ],
    src: ["KOSHA GUIDE D-46-2013"],
  },
  cst: {
    use: [
      "It is the starting point for estimating limits with the Jones equation and for setting air ratios in combustion equipment.",
      "Minimum ignition energy is usually lowest near (slightly richer than) stoichiometric, so this is used as the worst-case concentration in ignition tests and assessments.",
    ],
    faq: [
      { q: "What is the formula for Cst?", a: "The KOSHA guide defines Cst = moles of fuel × 100 / (moles of fuel + moles of air), where moles of air are the required oxygen divided by the oxygen fraction of air." },
      { q: "What unit is it in?", a: "Volume percent of fuel in the fuel-air mixture (vol%)." },
    ],
    src: ["KOSHA GUIDE D-46-2013"],
  },
  le_chatelier: {
    use: [
      "Used to find the LFL of mixed solvent vapours or fuel gases for ventilation rates, detector alarm points and zone extents; the KOSHA fire-prevention guide calculates mixture limits this way when component limits are known.",
      "The same form is used for the UFL, though the upper limit is usually less accurate.",
    ],
    faq: [
      { q: "How are inert components such as nitrogen handled?", a: "Renormalise the mole fractions over the combustible components only, and use a flammability diagram or tests when inerts are substantial." },
      { q: "When does the rule work poorly?", a: "When components react with each other or differ greatly in behaviour; check test data for important decisions." },
    ],
    src: ["KOSHA GUIDE D-46-2013", "KOSHA GUIDE D-22-2012"],
  },
  mix_flash_point: {
    use: [
      "Used to judge which class 4 sub-class a mixture of changing composition (cleaners, paints, waste solvents) falls into; Annex 1 of the Hazardous Materials Decree allows the classification test to be done by accredited laboratories, the Korea Fire Institute (KFI), the National Fire Research Institute and others.",
      "Calculated values are estimates; near a classification boundary, confirm by testing.",
    ],
    faq: [
      { q: "Do diluted alcohol solutions still have a flash point?", a: "The flash point rises as concentration falls, but the solution can flash while it gives off alcohol vapour. Aqueous solutions below 60 wt% are excluded from hazardous-materials alcohols, but flammable-liquid criteria under other laws are checked separately." },
      { q: "Can a mixture flash point be fixed by calculation?", a: "It can be estimated with the Liaw method when vapour-pressure data exist, but legal classification and borderline cases use test values." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1"],
  },
  ghs_flam_liquid: {
    use: [
      "The flammable-liquid category in SDS section 2 follows from the flash point and initial boiling point, so check it against section 9 and query the supplier if they disagree.",
      "GHS category 4 (flash point 60-93 °C) can lie outside the flammable-liquid range of Annex 1 of the OSH Standards Rule (up to 60 °C), so the same substance may be treated differently under each regime.",
    ],
    faq: [
      { q: "What separates category 1 from category 2?", a: "Both have a flash point below 23 °C; an initial boiling point of 35 °C or less gives category 1 and above 35 °C category 2. Annex 1 of the OSH Standards Rule uses the same boundaries." },
      { q: "Do hazardous-materials class 4 sub-classes map one-to-one onto GHS categories?", a: "No. The hazardous-materials boundaries are 21, 70, 200 and 250 °C while GHS uses 23, 60 and 93 °C, so each is assessed separately." },
    ],
    src: ["Occupational Safety and Health Standards Rule, Annex 1", "Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1"],
  },
  thermal_runaway: {
    use: [
      "Exothermic processes are assessed with a cooling-failure scenario that gives MTSR and TMRad. The KOSHA thermal-risk guide treats the likelihood as low when the adiabatic time to maximum rate exceeds one day and as high when it is under 8 h.",
      "Dosing reactants at the rate they react, instead of all at once, is the main way to limit accumulation; the ChemIP runaway calculator estimates ΔTad and TMRad.",
    ],
    faq: [
      { q: "What emergency measures address runaway reactions?", a: "Emergency cooling, inhibitor injection, emergency relief through rupture discs or relief valves, and treatment of the relieved material. KOSHA has a separate guide on sizing rupture discs for runaway reactions." },
      { q: "Why is agitator failure dangerous?", a: "Heat transfer drops, and unmixed feed can accumulate and then react all at once when agitation restarts." },
    ],
    src: ["KOSHA GUIDE C-C-30-2026", "KOSHA GUIDE P-65-2012"],
  },
  adiabatic_temp_rise: {
    use: [
      "The KOSHA thermal-risk guide includes a table that grades the severity of a runaway by the adiabatic temperature rise.",
      "Reaction heat comes from calorimetry and is recalculated at the real process concentration; dilution with solvent lowers ΔTad for the same reaction.",
    ],
    faq: [
      { q: "How is MTSR found?", a: "Add the adiabatic temperature rise of the unreacted material present at the moment cooling fails to the process temperature." },
      { q: "What if MTSR exceeds the solvent boiling point?", a: "In an open system boiling may cap the temperature but produces large vapour flows; in a closed system the temperature at the relief set pressure (MTT) and the relief capacity are reviewed together." },
    ],
    src: ["KOSHA GUIDE C-C-30-2026"],
  },
  tmr_ad: {
    use: [
      "The KOSHA thermal-risk guide treats likelihood as low when TMRad exceeds 24 h and high when it is under 8 h.",
      "TD24 is used to set the maximum allowable temperature where material is held hot for long periods, as in storage, drying or distillation.",
    ],
    faq: [
      { q: "How is TMRad obtained?", a: "From the heat-release rate and activation energy measured by calorimetry, using TMRad = cp·R·T² / (q·Ea)." },
      { q: "What does the 24-hour criterion mean?", a: "If at least a day is available to respond after cooling fails, the likelihood of an accident can be regarded as low." },
    ],
    src: ["KOSHA GUIDE C-C-30-2026"],
  },
  self_reactive: {
    use: [
      "If SDS section 2 lists a self-reactive type A-G, check whether it is a class 5 hazardous material and what SADT and transport temperature control apply.",
      "GHS and the Hazardous Materials Act use different tests and criteria, so one classification is not carried over to the other.",
    ],
    faq: [
      { q: "How are fires in self-reactive substances fought?", a: "They burn with their own oxygen, so smothering works poorly; cooling with large amounts of water is the basic approach." },
      { q: "How is temperature controlled in transport?", a: "The transport rules require class 5 materials that may decompose at 55 °C or below to be temperature-controlled, for example in refrigerated containers." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 19"],
  },
  sadt: {
    use: [
      "Check the SADT on the supplier's SDS when setting control and emergency temperatures for warehouses and vehicles holding organic peroxides or self-reactive substances.",
      "SADT depends on package size, so a small-package value is not used for large containers or tanks.",
    ],
    faq: [
      { q: "How do SADT and TD24 differ?", a: "SADT is the lowest ambient temperature at which a given package undergoes self-accelerating decomposition; TD24 is the temperature at which the adiabatic time to maximum rate is 24 h." },
      { q: "How are low-SADT materials transported?", a: "The transport rules require class 5 materials that may decompose at 55 °C or below to be temperature-controlled, for example in refrigerated containers." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 19"],
  },
  release_grade: {
    use: [
      "Area classification starts by giving each source a grade of release. Under KS C IEC 60079-10-1, continuous, primary and secondary grades start from Zone 0, 1 and 2 respectively, and the ventilation conditions then set the final zone.",
      "Article 230 of the OSH Standards Rule requires a hazardous-area classification drawing, made to the Korean Industrial Standards, wherever flammable-liquid vapours or flammable gases are handled. The ChemIP area-classification calculator takes the grade of release as an input for a pre-review estimate.",
      "Points that do not leak in normal operation, such as flanges and seals, are usually secondary sources; sample points and vents opened occasionally in normal operation are primary; a liquid surface permanently open to air is a continuous source.",
    ],
    faq: [
      { q: "What decides the grade of release?", a: "How often and how long the release occurs in normal operation: always or for long periods is continuous, occasionally in normal operation is primary, and not in normal operation and only briefly if at all is secondary." },
      { q: "Does a secondary source always give Zone 2?", a: "Zone 2 is the starting point, but good dilution can make the extent negligible and poor ventilation can lead to a stricter zone. The standard's procedure decides." },
      { q: "Can the ChemIP result fix the zone?", a: "No. The calculator does not reproduce the standard's figures and tables and gives a pre-review estimate only; the final classification is reviewed by a qualified person following the standard, and the result is not used to select Ex equipment." },
    ],
    src: ["Occupational Safety and Health Standards Rule, Art. 230"],
  },
  release_characteristic: {
    use: [
      "The current KS C IEC 60079-10-1 judges the degree of dilution from the release characteristic and the ventilation velocity. The ChemIP area-classification calculator derives it from the mass release rate, the gas density, the LFL and the safety factor k.",
      "The larger it is, the harder the release is to dilute with the same ventilation. The result depends strongly on the assumed hole size, so design that justifies a smaller hole (welded joints, better seals) is a direct way to shrink the zone.",
    ],
    faq: [
      { q: "Why is the unit m³/s?", a: "It is the mass release rate divided by the gas density and the reference concentration (k × LFL), so it is a volumetric flow: the air flow needed to dilute the release to that concentration." },
      { q: "Can a liquid release be entered as it is?", a: "The ChemIP calculator treats the whole liquid release as vapour, which is conservative. Work out the actual evaporation with the pool evaporation calculator and review dense vapour, mist and jet effects separately." },
    ],
  },
  hypothetical_volume: {
    use: [
      "An indicator from the older IEC 60079-10 (2002) method: the smaller the hypothetical volume, the better the dilution. By definition, below 0.1 m³ it is a candidate for negligible extent.",
      "The current edition no longer uses it, so V_z in the ChemIP area-classification calculator serves as a cross-check against older design documents and the release-characteristic judgement. If V_z exceeds the room volume, the calculator suggests classifying the whole room.",
    ],
    faq: [
      { q: "Is V_z below 0.1 m³ a non-hazardous area?", a: "Only a candidate. The older method also considered conditions such as ventilation availability, and the current edition re-judges it from the release characteristic and ventilation velocity." },
      { q: "What drives V_z most?", a: "The assumed hole size, the air change rate and the ventilation efficiency factor, above all the hole size." },
    ],
  },
  ventilation_efficiency_factor: {
    use: [
      "Real rooms are not perfectly mixed, so the hypothetical volume is multiplied by this factor. The ChemIP area-classification calculator defaults to 2 and accepts 1 (ideal mixing) to 5 (impeded flow).",
      "Use a larger value where supply and exhaust openings are far from the source or where equipment and walls leave dead corners.",
    ],
    faq: [
      { q: "Why is f = 1 risky?", a: "It assumes uniform mixing and gives the smallest hypothetical volume, so indoors with stagnant pockets it understates the hazard." },
      { q: "How can f be reduced?", a: "Arrange supply and exhaust so the air sweeps past likely leak points, and extract heavy gases near the floor and light gases near the ceiling." },
    ],
  },
  lfl_safety_factor: {
    use: [
      "It lowers the reference concentration of the release characteristic and hypothetical volume to k × LFL. The ChemIP area-classification calculator defaults to 0.5; values of 0.5–1.0 are usual, and smaller is more conservative.",
      "Use a smaller value when the LFL data or the release-rate estimate is uncertain.",
    ],
    faq: [
      { q: "What does k = 0.5 mean?", a: "The release must be diluted to half the LFL, so the dilution air needed for the same release is twice that for k = 1." },
      { q: "Is it the same as a gas-detector alarm level?", a: "No. k is a design factor that lowers the reference concentration for zone extent; detector alarm levels are set separately for measured concentrations." },
    ],
  },
  stoich_air: {
    use: [
      "It is the reference for combustion-air fan capacity and combustion control on boilers, furnaces and incinerators; in practice excess air is supplied on top of it.",
      "The ChemIP stoichiometric-air calculator gives the required oxygen, theoretical air, air-fuel ratio, stoichiometric concentration and LFL, UFL and LOC estimates from the fuel formula CₘHₓO_y.",
    ],
    faq: [
      { q: "Why divide the oxygen by 0.2095?", a: "Dry air is 0.2095 oxygen by mole, so dividing the required oxygen by that fraction converts it to air." },
      { q: "Why not supply exactly the theoretical air?", a: "Fuel and air never mix perfectly in a real burner, so air-starved pockets burn incompletely; excess air covers this. The calculator does not include CO or NOx." },
    ],
  },
  stoich_o2: {
    use: [
      "It feeds the LOC estimate (LOC ≈ z × LFL) and the stoichiometric concentration Cst. The ChemIP stoichiometric-air and LOC calculators compute it from the fuel formula.",
      "The KOSHA inert-gas purging guide calculates the minimum oxygen concentration as the oxygen stoichiometric coefficient times the lower explosive limit; for butane (z = 13/2, LFL 1.6 %) it gets 10.4 %.",
    ],
    faq: [
      { q: "How is an oxygen-containing fuel handled?", a: "The fuel's own oxygen covers part of the demand, so z = m + x/4 − y/2 subtracts y/2. Ethanol, C₂H₆O, gives 2 + 1.5 − 0.5 = 3." },
      { q: "Does the same formula work with nitrogen, sulphur or halogens?", a: "The formula counts only C, H and O. Other elements need their products defined separately, and the LFL and LOC estimates are much less reliable for them." },
    ],
    src: ["KOSHA GUIDE C-C-85-2026"],
  },
  afr: {
    use: [
      "Burner and engine tuning reads the operating state as the mass ratio of air to fuel: above the stoichiometric ratio is lean, below it rich.",
      "The ChemIP stoichiometric-air calculator gives the stoichiometric mass air-fuel ratio; the textbook value for methane is about 17.1–17.2.",
    ],
    faq: [
      { q: "How does the air-fuel ratio differ from the equivalence ratio?", a: "The equivalence ratio is the actual fuel-to-air ratio divided by the stoichiometric one, so it runs the other way: above 1 is rich, below 1 lean." },
      { q: "Mass or volume basis?", a: "The calculator gives a mass ratio. If a gas-fuel meter reads by volume, convert with the molar masses before comparing." },
    ],
  },
  excess_air: {
    use: [
      "Too little excess air gives incomplete combustion with CO and soot; too much carries heat away in the flue gas and lowers efficiency, so it is the key tuning variable.",
      "Entering excess air in the ChemIP stoichiometric-air calculator updates the flue-gas composition (complete combustion, dry basis).",
    ],
    faq: [
      { q: "What does 20 % excess air mean?", a: "1.2 times the theoretical air is supplied." },
      { q: "Can excess air be read from flue-gas oxygen?", a: "With complete combustion the oxygen left in the flue gas comes from the excess air, so the dry-basis oxygen level gives an estimate of the excess-air percentage." },
    ],
  },
  inert_margin: {
    use: [
      "It absorbs uncertainty in the LOC data, analyser error and process swings. The ChemIP LOC calculator defaults to 2 percentage points, within the 2–4 point range of common practice (Kinsley 2001).",
      "The KOSHA inert-gas purging guide sets the control level, with continuous oxygen monitoring, at 2 % below the MOC when the MOC is 5 % or more and below 60 % of the MOC when it is under 5 %; without continuous monitoring, 4.5 % below when the MOC is 7.5 % or more and at most 40 % of it when under 7.5 %.",
    ],
    faq: [
      { q: "Why does the margin depend on monitoring?", a: "Without continuous measurement a rise in oxygen is not seen at once, so a larger margin is kept." },
      { q: "How does this fit with the 'about 4 % below' of the KOSHA fire-prevention guide?", a: "The fire-prevention guide (D-46-2013) gives roughly 4 % below; the purging guide (C-C-85-2026) tabulates it by monitoring method and MOC. Design checks the applicable standard and the stricter value." },
    ],
    src: ["KOSHA GUIDE C-C-85-2026", "KOSHA GUIDE D-46-2013"],
  },
  o2_setpoint: {
    use: [
      "It is the oxygen alarm and nitrogen-injection setting of an inerting system. The KOSHA inert-gas purging guide requires an analyser to monitor continuously and inject inert gas automatically above the recommended control level, with the set point usually 1 % below that level.",
      "The 'O₂ control target' (LOC minus margin) from the ChemIP LOC calculator can be entered directly as the target oxygen in the purge calculator.",
    ],
    faq: [
      { q: "Is there a worked operating example?", a: "The KOSHA guide gives one: where the actual MOC is 5 % or less, nitrogen injection starts at 3 % and stops below 2 %." },
      { q: "Is a lower target always better?", a: "The margin grows, but so do nitrogen use and the asphyxiation hazard. Before entry the vessel is air-purged again and oxygen is measured." },
    ],
    src: ["KOSHA GUIDE C-C-85-2026"],
  },
  fuel_formula: {
    use: [
      "Entering the carbon, hydrogen and oxygen counts in the ChemIP LOC and stoichiometric-air calculators gives z, the stoichiometric concentration and LFL, UFL and LOC estimates. The defaults are n-butane C₄H₁₀ (LOC calculator) and hexane C₆H₁₄ (stoichiometric-air calculator).",
      "The estimating correlations were fitted to hydrocarbons, so when SDS section 9 gives measured LFL and UFL values, enter them to replace the estimates.",
    ],
    faq: [
      { q: "Where do I find the formula?", a: "From the substance name and CAS number in SDS sections 1 and 3. Isomers share a formula but can have different measured LFLs." },
      { q: "Are oxygenated or halogenated substances less accurate?", a: "Yes. The Jones correlations suit hydrocarbons and have large errors for hydrogen, halogenated and oxygenated compounds; prefer measured SDS section 9 values." },
    ],
  },
  inert_dilution: {
    use: [
      "It estimates the nitrogen needed to dilute air to a target oxygen level: 20.95/target − 1 mol per mol of air, so about 1.1 mol for a 10 % target.",
      "The ChemIP LOC calculator gives both the nitrogen per mol of air and the added-nitrogen fraction of the mixture; the amount for purging a vessel comes from the purge calculator.",
    ],
    faq: [
      { q: "How fast does nitrogen demand rise as the target falls?", a: "Roughly inversely with the target: going from 10 % to 5 % raises it from about 1.1 to about 3.2 mol per mol of air." },
      { q: "Is this the actual purge quantity?", a: "No. It is a static, perfectly mixed dilution; a real vessel purge can need more depending on the method (vacuum, pressure, sweep) and mixing efficiency." },
    ],
  },
  isoc: {
    use: [
      "When air is purged out with nitrogen before start-up and fuel is then admitted, bringing oxygen below the ISOC first keeps the rising fuel concentration out of the flammable zone. The ChemIP LOC calculator reports it.",
      "With LOC = z × LFL this becomes ISOC = z·LFL / (1 − LFL/100), the form given by Mashuga & Crowl (1998).",
    ],
    faq: [
      { q: "How does ISOC differ from LOC?", a: "LOC is the lowest oxygen level that supports combustion; ISOC is the purge end point that also accounts for the path taken when fuel is admitted. In the formula it comes out slightly above the LOC." },
      { q: "Is it enough to purge just to this value?", a: "It is an estimate, so purge lower with a margin and confirm by measuring oxygen." },
    ],
  },
  osfc: {
    use: [
      "When equipment is taken out of service, purging the fuel with nitrogen to below the OSFC before admitting air keeps the mixture out of the flammable zone. The ChemIP LOC calculator gives OSFC = LFL / (1 − z·LFL/20.95).",
      "Admitting air directly takes a rich mixture down through the flammable range on its way to the LFL, which is why nitrogen purging comes before opening for maintenance.",
    ],
    faq: [
      { q: "Why is the OSFC above the LFL?", a: "Air admitted into a nitrogen-rich mixture is itself diluted, so a fuel level somewhat above the LFL can still take air without entering the flammable zone." },
      { q: "How is the fuel concentration checked?", a: "With an analyser suited to a nitrogen background; air-referenced %LEL detectors may read wrongly in oxygen-deficient atmospheres." },
    ],
  },
  purge_method: {
    use: [
      "The KOSHA inert-gas purging guide describes vacuum purging for reactors built for vacuum, pressure purging for pressure vessels within their design pressure, and sweep purging for vessels that can be neither pressurised nor evacuated. Vacuum purging cannot be used on large storage vessels built only for low pressure.",
      "The same guide notes that pressure purging is much faster than vacuum purging but uses more inert gas, and that sweep purging also uses a lot because it vents at atmospheric pressure. For large storage vessels it recommends siphon purging (fill with liquid, then drain while admitting gas) followed by a sweep of the head space.",
      "The ChemIP purge calculator lets you switch methods and compare cycles, nitrogen use and time.",
    ],
    faq: [
      { q: "Which uses less nitrogen, vacuum or pressure purging?", a: "Vacuum purging, because no nitrogen is used while evacuating. Pressure purging is faster but uses more nitrogen." },
      { q: "Can the two be combined?", a: "Yes. Alternating evacuation and pressurisation increases the reduction per cycle, but only within the vessel's design pressure and vacuum rating." },
    ],
    src: ["KOSHA GUIDE C-C-85-2026"],
  },
  purge_cycles: {
    use: [
      "Each vacuum or pressure cycle multiplies the oxygen by P_L/P_H, so the cycles needed are j = ln(y₀/y_j) / ln(P_H/P_L), rounded up. The ChemIP purge calculator shows both the exact and rounded values.",
      "In the KOSHA purging guide's example, taking a 3.8 m³ vessel to 1 ppm oxygen needs 3.37, hence 4, vacuum cycles to 20 mmHg absolute, or 6.64, hence 7, pressure cycles at 5.5 kgf/cm²G.",
    ],
    faq: [
      { q: "How can the number of cycles be reduced?", a: "Increase P_H/P_L by pulling a deeper vacuum or pressurising higher, within the vessel rating." },
      { q: "Is the calculated number of cycles enough?", a: "It assumes complete mixing each cycle, so confirm by measuring oxygen at the end." },
    ],
    src: ["KOSHA GUIDE C-C-85-2026"],
  },
  n2_consumption: {
    use: [
      "It sets nitrogen supply by tanker or cylinder and the purge cost. A vacuum or pressure purge uses (P_H − P_L)V/RT mol per cycle, times the number of cycles.",
      "In the KOSHA purging guide's vacuum example (3.8 m³, 25 °C, 20 mmHg back to 1 atm, 4 cycles) the nitrogen required is 605.4 mol, about 16.95 kg.",
    ],
    faq: [
      { q: "How is sweep-purge nitrogen calculated?", a: "Assuming perfect mixing, constant temperature and pressure, Q·t = V ln[(C₁ − C₀)/(C₂ − C₀)], with C₁ and C₂ the oxygen before and after and C₀ the oxygen in the purge gas. The ChemIP calculator divides this volume by the mixing efficiency K." },
      { q: "What happens to the vented gas?", a: "It carries fuel vapour, so it is routed to a safe point in the atmosphere or to a scrubber, and the asphyxiation hazard around the vent is managed." },
    ],
    src: ["KOSHA GUIDE C-C-85-2026"],
  },
  purge_volume: {
    use: [
      "Purge calculations use the vapour-space volume excluding liquid, so the fuller the vessel, the less volume and nitrogen to purge.",
      "Include the volume of piping, nozzles and connected equipment purged as part of the same system.",
    ],
    faq: [
      { q: "How is volume counted for siphon purging?", a: "Per the KOSHA purging guide, the inert gas needed equals the vessel volume, and the purge rate equals the rate at which liquid is drained." },
      { q: "What if the liquid level varies?", a: "Calculate conservatively for the largest vapour space, at the lowest level." },
    ],
    src: ["KOSHA GUIDE C-C-85-2026"],
  },
  purge_flow: {
    use: [
      "In a sweep purge the required nitrogen volume divided by the flow gives the purge time; entering a flow in the ChemIP purge calculator adds the sweep time.",
      "Set the flow within the back-pressure limit of the vent side and the capacity of the vent or scrubber.",
    ],
    faq: [
      { q: "Does a higher flow save nitrogen?", a: "The nitrogen volume is set by the mixing; the flow mainly changes the time." },
      { q: "At what reference conditions is the flow entered?", a: "The sweep volume is at vessel temperature and atmospheric pressure; convert a meter reading in normal cubic metres per hour accordingly." },
    ],
  },
  sweep_mixing_k: {
    use: [
      "Short-circuiting, where incoming nitrogen goes straight to the outlet, increases the nitrogen needed. The ChemIP purge calculator divides the required volume by K and suggests 0.25 or less when mixing is uncertain (Kinsley 2001).",
      "Placing the inlet and outlet at opposite ends of the vessel improves mixing.",
    ],
    faq: [
      { q: "How much more nitrogen does K = 0.25 mean?", a: "Four times the perfect-mixing amount (K = 1)." },
      { q: "Can K be checked?", a: "Measure the outlet oxygen during the purge and compare it with the calculated curve." },
    ],
  },
  normal_volume: {
    use: [
      "Nitrogen contracts and tank capacities are usually quoted as normal volume, so the ChemIP purge calculator also gives the total at 0 °C and 1 atm (Nm³). One kmol of nitrogen is about 22.4 Nm³.",
      "If a supplier quotes volume at another reference temperature the figures differ, so check the reference conditions.",
    ],
    faq: [
      { q: "Are Nm³ and Sm³ the same?", a: "Not necessarily. Nm³ is usually 0 °C and 1 atm, while the standard conditions behind Sm³ vary by industry and body, so check both the unit and its basis." },
      { q: "How is Nm³ converted to mass?", a: "22.4 Nm³ is one kmol, which for nitrogen is about 28 kg." },
    ],
  },
  o2_concentration: {
    use: [
      "It is the start and target value for purging and inerting and the basis for confined-space entry. The ChemIP purge calculator takes the initial oxygen (default 20.95 %), the oxygen in the purge nitrogen and the target.",
      "Article 618 of the OSH Standards Rule requires oxygen of at least 18 % and below 23.5 % for 'appropriate air', so a nitrogen-purged vessel is air-purged and measured before entry.",
    ],
    faq: [
      { q: "Where should oxygen be measured?", a: "At several heights inside the vessel and at the outlet; with uneven mixing a single point is not representative." },
      { q: "How do ppm and % convert?", a: "1 ppm = 0.0001 %." },
    ],
    src: ["Occupational Safety and Health Standards Rule, Art. 618"],
  },
  absolute_pressure: {
    use: [
      "Purge-cycle formulas (P_H, P_L), the ideal-gas law and vapour-pressure calculations take absolute pressure; entering gauge pressure gives large errors near atmospheric.",
      "All pressure inputs in the ChemIP purge calculator are absolute (gauge plus atmospheric).",
    ],
    faq: [
      { q: "How is gauge pressure converted?", a: "Add atmospheric pressure. The KOSHA purging guide's example likewise adds atmospheric pressure to 5.5 kgf/cm²G before calculating the cycles." },
      { q: "How are vacuum gauge readings used?", a: "A vacuum gauge shows how far below atmospheric the pressure is, so convert it to absolute: 20 mmHg absolute is 740 mmHg below an atmosphere of 760 mmHg." },
    ],
    src: ["KOSHA GUIDE C-C-85-2026"],
  },
  absolute_temperature: {
    use: [
      "The ideal-gas law (n = PV/RT) for purge nitrogen uses kelvin; the ChemIP purge calculator converts the temperature entered in °C to kelvin.",
      "At higher temperature the same volume and pressure hold fewer moles, so the nitrogen mass per purge falls.",
    ],
    faq: [
      { q: "Why not use °C directly?", a: "Gas volume and pressure are proportional to absolute temperature, which breaks if 0 °C is treated as zero. T(K) = T(°C) + 273.15." },
      { q: "What if the temperature changes during purging?", a: "The calculator assumes constant temperature. If pressurising or evacuating changes it noticeably, wait for equilibrium before measuring oxygen." },
    ],
  },
  relaxation_time: {
    use: [
      "It sets the waiting time for charge to dissipate after filtering or filling low-conductivity liquids. τ = ε₀εr/κ; the ChemIP static-charge calculator gives τ and the time to fall to 1 % (4.6τ).",
      "The KOSHA static-electricity guide bases the relaxation time on the least conductive liquid, uses 30 s when that is unknown, and notes that very low-conductivity, high-viscosity products may need up to 100 s. Its table gives 21 s for toluene.",
    ],
    faq: [
      { q: "Does the formula hold below 1 pS/m?", a: "At very low conductivity real relaxation can be faster than this, following a hyperbolic law, so the formula is a conservative estimate." },
      { q: "How can relaxation be helped?", a: "Raise the conductivity with an antistatic additive, provide residence time in the pipe after the filter, or reduce the initial filling velocity." },
    ],
    src: ["KOSHA GUIDE E-188-2021"],
  },
  conductivity_class: {
    use: [
      "It is the first test of whether a liquid accumulates charge. The ChemIP static-charge calculator classes below 50 pS/m as low, 50–10,000 pS/m as medium and above that as high conductivity (limits from IEC TS 60079-32-1 and NFPA 77).",
      "The KOSHA static-electricity guide likewise treats liquids of dielectric constant 2 at 50 pS/m or less as low-conductivity and charge-accumulating, and liquids at 10⁴ pS/m or more as free of accumulation hazard in normal handling.",
      "Low-conductivity liquids need measures such as filling-velocity limits, residence time after filters and no splash filling.",
    ],
    faq: [
      { q: "Why does the same substance show very different conductivities?", a: "Per the KOSHA guide, a liquid's charging behaviour comes mainly from trace impurities, mostly below 1 ppm, so purity, water and additives change it a great deal." },
      { q: "Does this differ from the conductivity definitions in the KOSHA guide?", a: "The guide's general definitions call 10⁴ pS/m and above conductive and 10²–10⁴ pS/m semi-conductive, while its liquids section uses 50 pS/m as the low-conductivity limit. Check which context a limit belongs to." },
    ],
    src: ["KOSHA GUIDE E-188-2021"],
  },
  liquid_conductivity: {
    use: [
      "It is the input that sets the relaxation time and conductivity class in the ChemIP static-charge calculator. 1 pS/m = 10⁻¹² S/m; the default of 1 pS/m is an example at the level of refined hydrocarbons.",
      "In the KOSHA static-electricity guide's table of liquid properties, toluene is below 1 pS/m and kerosene 1–50 pS/m, both low-conductivity.",
    ],
    faq: [
      { q: "Where can conductivity data be found?", a: "Usually not on the SDS: use supplier data, the KOSHA guide's table or measurements. Additives and impurities change it greatly, so prefer values for the actual product." },
      { q: "Does conductivity change with temperature?", a: "The KOSHA guide notes that temperature and humidity strongly affect volume and surface conductivity, so the seasonal and operating temperature range is reviewed." },
    ],
    src: ["KOSHA GUIDE E-188-2021"],
  },
  dielectric_constant: {
    use: [
      "It enters the relaxation time τ = ε₀εr/κ. Hydrocarbons are about 2, which is also the ChemIP static-charge calculator's default.",
      "The KOSHA static-electricity guide's 50 pS/m limit also assumes a dielectric constant of 2; a liquid with a higher value relaxes more slowly at the same conductivity.",
    ],
    faq: [
      { q: "Why is water a small static hazard?", a: "Its relative permittivity is high, about 80, but its conductivity is far higher still, so its relaxation time is very short." },
      { q: "Where can values be found?", a: "In property handbooks or the dielectric-constant column of the KOSHA static-electricity guide's table of liquids." },
    ],
    src: ["KOSHA GUIDE E-188-2021"],
  },
  capacitance: {
    use: [
      "It sets the spark energy ½CV² an ungrounded conductor can release. The ChemIP static-charge calculator notes that the human body is commonly taken as 100–200 pF and uses 200 pF by default.",
      "Metal items such as drums, funnels and nozzles can have tens to hundreds of pF, so any isolated metal part is bonded and earthed.",
    ],
    faq: [
      { q: "How is capacitance measured?", a: "The KOSHA static-electricity guide uses a capacitance meter to measure what a conductor can store." },
      { q: "Is a larger capacitance more dangerous?", a: "At the same potential the energy grows with C, but for the same charge a larger object rises to a lower potential, so look at both." },
    ],
    src: ["KOSHA GUIDE E-188-2021"],
  },
  static_voltage: {
    use: [
      "Spark energy ½CV² goes with the square of the potential, so doubling the voltage quadruples the energy. Even a walking person can reach several kV.",
      "With the ChemIP static-charge calculator's defaults of 10 kV and 200 pF the spark energy is 10 mJ, far above the default comparison MIE of 0.25 mJ for propane.",
    ],
    faq: [
      { q: "How is charging of people prevented?", a: "By earthing people through conductive footwear and flooring so their potential cannot build up." },
      { q: "How is the potential measured?", a: "With an electrostatic field or surface-potential meter. The KOSHA guide warns that the meter itself can trigger a discharge, so approach the charged object slowly while watching the reading." },
    ],
    src: ["KOSHA GUIDE E-188-2021"],
  },
  spark_energy: {
    use: [
      "It tells whether a spark from a charged conductor can ignite the mixture. The ChemIP static-charge calculator gives W = ½CV² and its ratio to the comparison MIE.",
      "The formula covers sparks from conductors only; brush discharges from insulating surfaces cannot be described this way, so insulating materials are reviewed separately.",
    ],
    faq: [
      { q: "Is W below the MIE safe?", a: "The MIE is the minimum at the most ignitable concentration, so ignition is unlikely below it, but voltage and capacitance estimates are uncertain; keep a margin, and prevent charging in the first place by earthing and bonding." },
      { q: "Does the same comparison apply to dust?", a: "Yes. The KOSHA static-electricity guide states that a dust cloud can be ignited when the spark energy of an ungrounded conductor exceeds the dust's minimum ignition energy." },
    ],
    src: ["KOSHA GUIDE E-188-2021"],
  },
  mie_ref: {
    use: [
      "It is what the ChemIP static-charge calculator compares the spark energy with. The calculator's examples are about 0.25 mJ for propane and about 0.017 mJ for hydrogen, in air at the most ignitable concentration.",
      "Oxygen enrichment and higher temperature or pressure lower the MIE, so ambient values in air apply only to those conditions.",
    ],
    faq: [
      { q: "Where are MIE values found?", a: "The KOSHA static-electricity guide has an annex of minimum ignition energies; otherwise use values from a cited source." },
      { q: "Is the MIE higher near the LFL?", a: "Yes. It is lowest at the most ignitable concentration and rises towards the flammable limits." },
    ],
    src: ["KOSHA GUIDE E-188-2021"],
  },
  stored_charge: {
    use: [
      "Q = C·V, which is 2 µC at the ChemIP static-charge calculator's defaults (200 pF, 10 kV). The spark energy can equally be written Q²/2C.",
      "For the same charge a small-capacitance object rises to a higher potential, so even small isolated metal parts are bonded.",
    ],
    faq: [
      { q: "Where does the charge come from?", a: "From contact and separation of different materials: liquid flow, filtering and mixing, powder transfer, people walking." },
      { q: "How is stored charge removed?", a: "Conductors are bonded and earthed; insulators are treated by humidification, antistatic treatment or air ionisation." },
    ],
    src: ["KOSHA GUIDE E-188-2021"],
  },
  pure_flash_point: {
    use: [
      "The ChemIP mixture flash point calculator takes each component's flash point from SDS section 9 and uses its saturation vapour pressure at that temperature as the LFL-equivalent.",
      "The calculator also shows the lowest component flash point. The mixture value is usually higher, but in strongly non-ideal systems it can be lower.",
    ],
    faq: [
      { q: "Closed-cup or open-cup values?", a: "Closed-cup. Open-cup values are usually higher and would overestimate the mixture flash point." },
      { q: "How are non-flammable components such as water handled?", a: "They drop out of the vapour-pressure sum and only dilute the others through their mole fraction. Water–organic systems, however, are far from ideal and the error is large." },
    ],
  },
  liquid_mole_fraction: {
    use: [
      "The Liaw rule works from liquid mole fractions, so a composition known in mass % is converted with the molar masses; the ChemIP mixture flash point calculator does this automatically when mass fractions are entered.",
      "A light volatile component can have a large mole fraction even at a small mass %, and can pull the flash point down sharply. The calculator also shows the total mole fraction of flammable components.",
    ],
    faq: [
      { q: "How are SDS section 3 content ranges entered?", a: "Take the upper end for the most volatile components to stay conservative." },
      { q: "What if the fractions do not add up to 1?", a: "They must sum to 1, so check for a missing component." },
    ],
  },
  composition_basis: {
    use: [
      "It selects whether the ChemIP mixture flash point calculator takes mole fractions or mass fractions; mass fractions are converted with the molar masses.",
      "SDS section 3 contents are usually mass %, so choose the mass basis and enter accurate molar masses.",
    ],
    faq: [
      { q: "What about a composition in volume %?", a: "Convert to mass with the densities, then enter it on the mass basis." },
      { q: "What if the wrong basis is chosen?", a: "For mixtures of components with very different molar masses the result changes considerably." },
    ],
  },
  antoine_constants: {
    use: [
      "The ChemIP mixture flash point calculator uses Antoine B and C on a log₁₀, °C basis to compute vapour-pressure ratios. Only ratios are needed, so A and the pressure unit do not matter; for constants fitted in kelvin, add 273.15 to C.",
      "For substances without a preset, the row is filled with a fit through one vapour-pressure point and the boiling point, or a Kistiakowsky estimate from the boiling point alone; replace these with sourced constants, such as those from the NIST WebBook, when available.",
    ],
    faq: [
      { q: "What if the temperature is outside the fitted range?", a: "Errors grow outside the fit, so choose constants whose range covers temperatures near the flash point." },
      { q: "Can natural-log or mmHg-based constants be used?", a: "Convert them to the log₁₀, °C form after checking the log base and temperature unit. The pressure unit only affects A, so only B and C need to match." },
    ],
  },
  liaw_rule: {
    use: [
      "It is used for a first estimate of solvent blends and waste solvents with no measured flash point, ahead of hazardous-materials and GHS classification. The ChemIP mixture flash point calculator assumes an ideal solution (γ = 1) and also shows the GHS flammable-liquid category.",
      "Errors are large where activity coefficients depart far from 1, as in water–organic or polar–non-polar systems, so classification and labelling use a measured closed-cup flash point.",
    ],
    faq: [
      { q: "Is there a validation case?", a: "The calculator's default rows are the methanol + 1-butanol example of Oh & In (2015) and can be compared with the paper's Raoult's-law values." },
      { q: "How does it relate to Le Chatelier's rule?", a: "It is Le Chatelier's vapour-phase rule combined with vapour–liquid equilibrium, so it starts from the liquid composition." },
    ],
  },
  pool_diameter: {
    use: [
      "Pool-fire radiation depends strongly on pool diameter. Take the bund floor area, or without a bund the spill volume ÷ liquid depth (EPA uses 1 cm), and convert to the equivalent diameter √(4A/π).",
      "The ChemIP pool-fire calculator takes either diameter or area and gives flame height, radiation and distances to each level. Very large fires, tens of metres across, are not modelled for smoke obscuration.",
    ],
    faq: [
      { q: "Does sub-dividing a bund help?", a: "Yes. The pool area shrinks, the flame is smaller and heat-flux distances fall." },
      { q: "What sets the diameter for a continuing leak?", a: "It spreads until the burning rate over the pool equals the leak rate, unless the bund limits it first." },
    ],
  },
  burning_rate: {
    use: [
      "It drives the pool-fire heat release rate and flame height. The KOSHA consequence-prediction guide obtains it from 0.001Hc / [cp(Tb − Ta) + ΔHv] (0.001Hc/ΔHv if the boiling point is below ambient) or from its table of substances.",
      "Its table gives 0.074 for hexane, 0.055 for gasoline and 0.017 kg/(m²·s) for methanol. In the ChemIP pool-fire calculator, enter a measured value directly when one exists.",
    ],
    faq: [
      { q: "Why does the Burgess value differ from measurements?", a: "The Burgess correlation tends to overpredict; for n-hexane the calculator notes about 0.10 calculated against about 0.074 kg/(m²·s) measured." },
      { q: "Why do methanol fires look small?", a: "The burning rate is low and there is almost no soot, so the flame is hard to see; heat is still released, so approach with care." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  heat_of_combustion: {
    use: [
      "It enters the pool-fire heat release rate, the BLEVE fireball and the vapour-cloud TNT equivalent. Fire and explosion models use the lower (net) heating value.",
      "The ChemIP pool-fire calculator defaults to about 44,700 kJ/kg for n-hexane, and the BLEVE and vapour-cloud-explosion calculators to 46,333 kJ/kg for propane (EPA RMP example).",
    ],
    faq: [
      { q: "What if the higher heating value is used?", a: "It includes the condensation heat of water and slightly overestimates radiation and overpressure." },
      { q: "Where are values found?", a: "The KOSHA consequence-prediction guide refers to sources such as Perry's Handbook, and Appendix C of the EPA RMP OCA guidance lists values by substance." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  heat_of_vaporization: {
    use: [
      "It is in the denominator of the Burgess burning-rate correlation: the higher it is, the less fuel the same heat evaporates and the slower the burning. Pool fires use the value at the boiling point.",
      "The ChemIP pool-fire calculator's default is 335 kJ/kg for n-hexane. For liquids boiling above ambient, the sensible heat to the boiling point, cp(Tb − Ta), is added.",
    ],
    faq: [
      { q: "Why does methanol burn slowly?", a: "Its heat of vaporisation is large compared with its heat of combustion, so the same heat evaporates less fuel." },
      { q: "At what temperature?", a: "At the boiling point; if only another temperature is available, correct it or state the source." },
    ],
  },
  flame_height: {
    use: [
      "It is the height of the cylindrical pool-fire flame used in the view factor; the ChemIP pool-fire calculator obtains it with the Thomas correlation (no wind) from burning rate, pool diameter and air density.",
      "Taller flames expose tank roofs and tall structures to more radiation, which matters when setting the extent of cooling systems.",
    ],
    faq: [
      { q: "What about wind?", a: "Wind tilts the flame and increases radiation downwind, which the ChemIP calculator does not model. The KOSHA consequence-prediction guide requires flame tilt in the report." },
      { q: "What drives the height-to-diameter ratio?", a: "In the Thomas correlation it rises with burning rate and falls as the pool gets larger." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  fire_heat_release: {
    use: [
      "It sums up fire size in one number and is the starting point for fire-fighting, cooling and smoke-control design: burning rate × pool area × heat of combustion.",
      "Only the radiative fraction of it leaves as radiation, so the point-source model multiplies the heat release rate by that fraction.",
    ],
    faq: [
      { q: "Does doubling the heat release double the hazard distance?", a: "No. In the point-source model radiation falls with the square of distance, so the distance to a given flux scales with the square root of the heat release." },
      { q: "Is it the same idea as the 'total heat' of the KOSHA jet-fire model?", a: "Yes. The KOSHA consequence-prediction guide's jet-fire model takes release rate × heat of combustion as the total and applies a radiative fraction, the same structure." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  radiative_fraction: {
    use: [
      "Point-source radiation is heat release × radiative fraction, so it scales directly with this value. Pool fires are typically 0.15–0.35; the ChemIP pool-fire calculator defaults to 0.35.",
      "The KOSHA consequence-prediction guide's jet-fire model uses 0.15 for hydrogen, 0.2 for methane and 0.3 for other hydrocarbons. For BLEVE fireballs, f = 0.27 P^0.32 from the vapour pressure at rupture.",
    ],
    faq: [
      { q: "Why is it lower for large sooty fires?", a: "Smoke shields the flame and reduces the radiation that escapes." },
      { q: "What if the value is unknown?", a: "Use the upper end of the range conservatively, or a sourced substance-specific value." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  surface_emissive_power: {
    use: [
      "It is the flame-side term in the solid-flame model, flux = emissive power × view factor × transmissivity; the KOSHA consequence-prediction guide's pool-fire model uses the same Q = τ × F × E.",
      "The ChemIP pool-fire calculator uses the Shokri & Beyler (1989) correlation, which falls with diameter, or takes a value entered directly.",
    ],
    faq: [
      { q: "Why is it lower for bigger pool fires?", a: "Sooty smoke covers the flame surface and cuts the radiation that escapes." },
      { q: "Is the same value used for a BLEVE fireball?", a: "No. The ChemIP BLEVE calculator derives an average emissive power from the heat of combustion, mass, radiative fraction, fireball diameter and duration." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  view_factor: {
    use: [
      "Set by flame size and shape and by the target's distance and orientation, it multiplies the solid-flame radiation directly; the ChemIP pool-fire and BLEVE calculators report it at the target.",
      "The KOSHA consequence-prediction guide uses the maximum view factor F = √(Fv² + Fh²) from the vertical and horizontal components; the ChemIP BLEVE calculator likewise takes the target surface facing the fireball (maximum view factor).",
    ],
    faq: [
      { q: "What does a view factor near 1 mean?", a: "The target is so close that the flame fills most of its field of view." },
      { q: "What does a radiation shield change?", a: "It blocks the line of sight between flame and target and reduces the view factor." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  atm_transmissivity: {
    use: [
      "It falls with distance and humidity. The KOSHA consequence-prediction guide uses τ = 2.02 (P_w × X)^−0.09, where P_w is relative humidity × water vapour pressure and X the distance from the flame.",
      "The ChemIP pool-fire and BLEVE calculators take relative humidity and compute τ with the Pietersen equation of the same form. Assuming τ = 1 gives conservatively longer distances.",
    ],
    faq: [
      { q: "Are dry days worse?", a: "Yes. Lower humidity raises the transmissivity, so the same distance receives more radiation." },
      { q: "What if the formula exceeds 1 at short range?", a: "It can exceed 1 very close to the flame; cap it at 1 there." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  solid_flame_model: {
    use: [
      "It treats the flame as a cylinder (pool fire) or sphere (fireball) and computes flux as emissive power × view factor × transmissivity; it suits near-field targets such as adjacent tanks and buildings.",
      "The ChemIP pool-fire calculator reports both solid-flame and point-source results; a near-field difference of about 2× is normal, so consider both.",
    ],
    faq: [
      { q: "Is it the same approach as the KOSHA pool-fire model?", a: "Yes. The TNO pool-fire model in the KOSHA consequence-prediction guide also computes Q = τ × F × E." },
      { q: "What about wind?", a: "The ChemIP calculator covers only a vertical cylinder without wind; tilted flames need a dedicated model." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  point_source_model: {
    use: [
      "It assumes heat release × radiative fraction spreads evenly in all directions from one point, so the flux falls with the square of distance; being simple, it is used for far-field evacuation distances.",
      "It is valid only several flame sizes away, so adjacent equipment is assessed with the solid-flame model.",
    ],
    faq: [
      { q: "What radiative fraction is used?", a: "The ChemIP pool-fire calculator defaults to 0.35, within the usual 0.15–0.35; use lower values for larger, sootier fires." },
      { q: "Which result applies when it differs from the solid-flame value?", a: "Near the fire the solid-flame value is the reference; look at both and lean to the conservative one." },
    ],
  },
  target_distance: {
    use: [
      "It is the horizontal distance to the point of interest, measured from the pool centre, from the ground point below a fireball, or from the cloud centre. The calculators give the flux or overpressure there and the distances to the threshold values.",
      "Process safety reports and off-site assessments take neighbouring units, control rooms, the site boundary and housing as targets.",
    ],
    faq: [
      { q: "Can it be measured from the pool edge?", a: "The ChemIP pool-fire calculator expects distance from the pool centre; add the radius to an edge distance." },
      { q: "What about elevated targets?", a: "The calculators use horizontal ground distance; for a high target the view factor can differ and needs separate review." },
    ],
  },
  thermal_threshold: {
    use: [
      "The ChemIP pool-fire calculator gives the distances to 4 (pain), 5 (endpoint), 12.5 (wood ignition) and 37.5 (equipment damage) kW/m². The KOSHA consequence-prediction guide uses the distance reached by 5 kW/m² as its radiation criterion.",
      "The same guide's table lists equipment damage at 37.5 kW/m², the minimum energy to ignite wood or plastic tubing at 12.5 kW/m², and pain with blistering if unprotected for 20 s at 4 kW/m².",
    ],
    faq: [
      { q: "Why is 5 kW/m² the endpoint?", a: "It is the Korean and US RMP off-site endpoint, 5 kW/m² for 40 s; shorter fires are compared at the equivalent dose." },
      { q: "Can these distances be used in the statutory off-site assessment?", a: "No. The statutory assessment must use NICS KORA; the calculator results are for preliminary review." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  rmp_pff: {
    use: [
      "A substance factor in EPA RMP off-site analysis for a quick 5 kW/m² pool-fire distance: distance = PFF × √(pool area), in consistent units.",
      "Enter the PFF from Appendix C of the EPA RMP OCA guidance in the ChemIP pool-fire calculator, or leave it blank to derive it from the Burgess inputs with Appendix D equation D-28.",
    ],
    faq: [
      { q: "Why does the PFF distance differ from the solid-flame distance?", a: "The PFF comes from a simple point-source style equation with different assumptions; consider both." },
      { q: "Can it be checked against an EPA example?", a: "Yes, against Example 29 of the EPA RMP OCA guidance (ethyl ether, 440 ft)." },
    ],
  },
  fireball_diameter: {
    use: [
      "It is the first figure in BLEVE consequence analysis; the KOSHA consequence-prediction guide and the ChemIP BLEVE calculator use D = 5.8 M^(1/3) m with M in kg.",
      "The fuel mass is normally the whole vessel inventory (the EPA and ALOHA default), so enter the maximum fill.",
    ],
    faq: [
      { q: "What happens to the diameter if the mass is 8 times larger?", a: "It doubles, since it scales with the cube root." },
      { q: "How is the area inside the fireball treated?", a: "Within the fireball radius there is direct flame contact, so harm exceeds what the radiation calculation shows." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  fireball_duration: {
    use: [
      "It is the exposure time for the fireball and sets the thermal dose and burn probability. The KOSHA consequence-prediction guide uses t = 0.45 M^(1/3) s below 30,000 kg and 2.6 M^(1/6) s above.",
      "Because it is short, harm is judged by thermal dose (intensity combined with time), not intensity alone.",
    ],
    faq: [
      { q: "Why is it dangerous if it is so short?", a: "The radiation is intense enough to reach burn-level doses in that short time." },
      { q: "How is it compared with the 40 s criterion?", a: "Through the equivalent dose I^(4/3)·t of 5 kW/m² for 40 s." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  fireball_lift: {
    use: [
      "The fireball rises as it burns, so the distance to a ground target combines the horizontal distance and the centre height; the KOSHA consequence-prediction guide and the ChemIP BLEVE calculator take H = 0.75 D.",
      "The KOSHA guide's report form records the fireball height along with its diameter.",
    ],
    faq: [
      { q: "Why 0.75 times the diameter?", a: "It is empirical. The ChemIP calculator ignores the growth and lift-off over time and uses the maximum-diameter state." },
      { q: "Are upper floors of tall buildings more exposed?", a: "They are closer to the fireball centre, so they can receive more radiation at the same horizontal distance." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  burst_vapor_pressure: {
    use: [
      "It sets the fireball radiative fraction f = 0.27 P^0.32 (P in MPa absolute); the ChemIP BLEVE calculator defaults to 0.85 MPa.",
      "A higher pressure raises the radiative fraction and the radiation, and a fire-heated vessel can burst above its operating pressure.",
    ],
    faq: [
      { q: "Can gauge pressure be entered?", a: "No. The equation uses absolute pressure, so add atmospheric pressure." },
      { q: "Are BLEVE blast and fragments calculated from it?", a: "The ChemIP calculator does not calculate blast or fragments. Fragments can travel several hundred metres and need separate review." },
    ],
  },
  thermal_dose: {
    use: [
      "Short, intense radiation such as a fireball cannot be compared by intensity alone, so t·I^(4/3) is used. 3.42 × 10⁶ (I in W/m², t in s), equal to 5 kW/m² for 40 s, is the second-degree burn threshold.",
      "The burn probits in the KOSHA harm-assessment guide also use tQ^(4/3) with Q in W/m². The ChemIP BLEVE calculator gives the dose at the target and the distance to the second-degree burn dose.",
    ],
    faq: [
      { q: "Can kW/m² be used?", a: "The probit equations and threshold assume W/m²; using kW/m² gives very different numbers." },
      { q: "Does it apply to long-burning pool fires?", a: "Yes, with the time needed to escape (often 20–60 s) as the exposure time." },
    ],
    src: ["KOSHA GUIDE C-C-43-2026"],
  },
  probit_percent: {
    use: [
      "It converts a probit to the share affected through the standard normal distribution. A probit of 5 is 50 %, and the KOSHA harm-assessment guide gives both the conversion formula and a table.",
      "The ChemIP harm-probit and BLEVE calculators give the probabilities of burn death and second-degree burns, and of lung-haemorrhage death, eardrum rupture, structural damage and glass breakage.",
    ],
    faq: [
      { q: "What probits correspond to 10 % and 90 %?", a: "3.72 and 6.28 in the KOSHA guide's conversion table." },
      { q: "Is it an individual's chance of harm?", a: "No. It is a population average and excludes protective clothing and sheltering indoors." },
    ],
    src: ["KOSHA GUIDE C-C-43-2026"],
  },
  rmp_endpoint: {
    use: [
      "The distance to the EPA RMP off-site endpoint (1 psi overpressure; 5 kW/m² for 40 s or the equivalent dose). Korea uses the same endpoints, and the KOSHA consequence-prediction guide also takes 5 kW/m² and 6.9 kPa (1 psi) as its criteria.",
      "The ChemIP BLEVE calculator gives it with EPA equation D-36 and the vapour-cloud-explosion calculator with equation C-2 (10 % yield); the statutory assessment is done with NICS KORA.",
    ],
    faq: [
      { q: "Why do the numbers differ slightly from the EPA reference table?", a: "EPA RMP Reference Table 30 tabulates equation D-36 rounded to about 0.1 mi." },
      { q: "Are toxic endpoints covered?", a: "Toxic releases use separate toxic endpoint concentrations; these calculators cover only fire and explosion endpoints." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  overpressure_probit: {
    use: [
      "It gives the probability of harm to people and structures from blast overpressure. The Eisenberg equations in the KOSHA harm-assessment guide are Pr = −77.1 + 6.91 ln Ps for lung-haemorrhage death and Pr = −15.6 + 1.93 ln Ps for eardrum rupture (Ps peak overpressure, N/m²).",
      "The ChemIP harm-probit calculator uses peak side-on overpressure only and excludes impulse, reflected pressure and debris; the target overpressure from the vapour-cloud-explosion calculator can be entered directly.",
    ],
    faq: [
      { q: "Why does impulse matter?", a: "At the same overpressure a shorter blast carries less impulse and can do different harm; the KOSHA guide also gives impulse-based probits for death and injury." },
      { q: "Is the structural-damage probability a collapse probability?", a: "It is the probability of the damage level the equation defines; actual damage depends on construction and use." },
    ],
    src: ["KOSHA GUIDE C-C-43-2026"],
  },
  thermal_probit: {
    use: [
      "It gives burn and fatality probabilities from thermal radiation. The KOSHA harm-assessment guide uses Pr = −39.83 + 3.0186 ln(tQ^4/3) for first-degree burns, Pr = −43.14 + 3.0186 ln(tQ^4/3) for second-degree burns and Pr = −36.38 + 2.56 ln(tQ^4/3) for fatality (t in s, Q in W/m²).",
      "The ChemIP harm-probit calculator takes heat flux and exposure time and gives all three; the target flux from the pool-fire or BLEVE calculator can be entered directly.",
    ],
    faq: [
      { q: "What about protective clothing?", a: "The probit constants are population averages and do not include protective clothing." },
      { q: "What exposure time should be used?", a: "The fireball duration for a fireball, or for long fires the time needed to escape (often 20–60 s)." },
    ],
    src: ["KOSHA GUIDE C-C-43-2026"],
  },
  exposure_time: {
    use: [
      "It enters the thermal probits and the dose t·I^(4/3): the fireball duration for a fireball, or the escape time (often 20–60 s) for long fires.",
      "The KOSHA consequence-prediction guide's table lists pain and blistering if unprotected within 20 s at 4 kW/m², and severe pain after 8 s with second-degree burns after 20 s at 9.5 kW/m².",
    ],
    faq: [
      { q: "How is the escape time chosen?", a: "Estimate the time to move from the target to shelter or to a low-flux area; too short a time understates harm." },
      { q: "Does doubling the exposure double the harm?", a: "The dose doubles, but the probability follows the logarithmic probit relation and does not simply double." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  side_on_overpressure: {
    use: [
      "It is the basic measure of blast harm; the KOSHA consequence-prediction guide uses the distance reached by 0.07 kgf/cm² (6.9 kPa, 1 psi) as its criterion.",
      "The ChemIP vapour-cloud-explosion calculator gives the peak side-on overpressure at the target by the TNT and BST methods; entering it in the harm-probit calculator gives the probability of harm.",
    ],
    faq: [
      { q: "Is it the pressure a building wall sees?", a: "No. A wall facing the blast sees a higher reflected pressure; the calculator gives side-on overpressure only." },
      { q: "What happens at 1 psi?", a: "Windows break at about 1 psi (6.9 kPa), which is used as the off-site endpoint." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  blast_threshold: {
    use: [
      "The ChemIP vapour-cloud-explosion calculator gives the distances to 1 psi (endpoint), 3.5 psi and 8 psi by both the TNT and BST methods; layout reviews check which band control rooms, offices and neighbouring units fall in.",
      "The KOSHA consequence-prediction guide takes the 1 psi distance as its criterion and provides a table of effects by overpressure.",
    ],
    faq: [
      { q: "What if the TNT and BST distances differ widely?", a: "TNT equivalence is a far-field method that overpredicts near-field pressure and depends strongly on the yield, while BST reflects flame acceleration in congestion; compare both and check the assumptions." },
      { q: "Can they be used in statutory assessments?", a: "They are for preliminary review; the statutory off-site assessment uses NICS KORA." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  explosion_yield: {
    use: [
      "The TNT equivalent is proportional to fuel mass × heat of combustion × yield, so the result depends strongly on the yield. The KOSHA consequence-prediction guide notes that 0.01–0.1 is usual and uses 0.1; the EPA RMP worst case also uses 10 %.",
      "The ChemIP vapour-cloud-explosion calculator defaults to 10 %.",
    ],
    faq: [
      { q: "What happens to the distance at 1 % yield?", a: "The TNT equivalent drops tenfold and the distance to a given overpressure, scaling with the cube root, falls to about 0.46 times." },
      { q: "Are near-field results reliable?", a: "TNT equivalence overpredicts near-field pressure compared with real vapour cloud explosions, so it is used for the far field." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  scaled_distance: {
    use: [
      "In TNT equivalence the overpressure curve is read at z = R/W^(1/3); the KOSHA consequence-prediction guide uses the same scaled distance.",
      "The ChemIP vapour-cloud-explosion calculator shows z at the target.",
    ],
    faq: [
      { q: "Does equal z mean equal overpressure?", a: "Yes, by Hopkinson scaling, whatever the charge size; an eightfold TNT equivalent doubles the distance to a given overpressure." },
      { q: "What units are used?", a: "m/kg^(1/3); do not mix it with ft/lb^(1/3) curves." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  sachs_scaled_distance: {
    use: [
      "The dimensionless distance R × (P₀/E)^(1/3), the x-axis of the BST and TNO Multi-Energy blast curves, scaled with the blast energy E and ambient pressure P₀.",
      "The ChemIP vapour-cloud-explosion calculator feeds it into the published BST curve fits (NOAA ALOHA technical documentation) to get the overpressure.",
    ],
    faq: [
      { q: "How does it differ from the TNT scaled distance?", a: "The TNT scaled distance R/W^(1/3) has units; the Sachs distance includes ambient pressure and is dimensionless." },
      { q: "Are TNO Multi-Energy curves calculated?", a: "No. A published curve fit could not be confirmed, so the ChemIP calculator does not include them." },
    ],
  },
  blast_energy: {
    use: [
      "It sets the scale of the BST overpressure: fuel in congested regions × heat of combustion, doubled for clouds at ground level because of reflection.",
      "Where there are several congested regions, calculate each separately in the ChemIP vapour-cloud-explosion calculator.",
    ],
    faq: [
      { q: "What if all the fuel in the cloud is entered?", a: "Fuel in open areas produces little blast, so this overestimates; reduce it with the congested fraction." },
      { q: "How does it differ from the TNT equivalent?", a: "The TNT equivalent applies a yield to convert to a TNT mass; the BST energy is the full combustion energy of the congested fuel, with strength set by the flame speed." },
    ],
  },
  congested_mass: {
    use: [
      "The fraction of fuel counted in the BST blast energy. The ChemIP vapour-cloud-explosion calculator defaults to 100 %; ALOHA uses 20 % of the flammable mass.",
      "In principle, only the part of the dispersed cloud that overlaps pipe racks and dense equipment is included.",
    ],
    faq: [
      { q: "What does 100 % assume?", a: "That the whole cloud lies in congested regions, the most conservative assumption." },
      { q: "Can fuel in open areas be ignored?", a: "It produces little blast, but it still lies within the flash-fire zone, so the fire effects are assessed separately." },
    ],
  },
  confinement: {
    use: [
      "One of the three inputs (confinement, reactivity, congestion) to the BST flame-speed table: 3D is open on all sides, 2D bounded above and below, 2.5D in between, such as weak panels or dense pipe racks.",
      "Reducing areas enclosed by roofs and solid decks in the layout cuts flame acceleration and overpressure.",
    ],
    faq: [
      { q: "How is the space under a pipe rack classed?", a: "If it is widely covered above, 2D or 2.5D; when in doubt choose the more confined option." },
      { q: "Are explosions inside buildings covered?", a: "Fully enclosed explosions fall outside the open-cloud curves and are treated separately; the KOSHA consequence-prediction guide also has a separate section for confined vapour cloud explosions." },
    ],
    src: ["KOSHA GUIDE C-C-56-2026"],
  },
  congestion: {
    use: [
      "The density of pipes and equipment in the flame path, the layout factor with the most influence on overpressure: low is below 10 % area blockage, high is 40 % or more with closely spaced layers.",
      "With confinement and reactivity, the ChemIP vapour-cloud-explosion calculator uses it to pick the flame Mach number from the Pierorazio (2005) table.",
    ],
    faq: [
      { q: "How can congestion be reduced?", a: "Space out pipe racks and equipment and avoid clustering equipment around potential release sources." },
      { q: "How is medium judged?", a: "Between low and high (10–40 % blockage); when unsure, choose the higher class." },
    ],
  },
  fuel_reactivity: {
    use: [
      "A class based on laminar burning velocity: the more reactive the fuel, the faster the flame accelerates in the same layout. Methane and CO are low; hydrogen, acetylene, ethylene and ethylene oxide high; most others medium.",
      "A mixture containing a highly reactive component can move up a class, so choose conservatively.",
    ],
    faq: [
      { q: "Which class is propane?", a: "Medium, like most hydrocarbons." },
      { q: "Can a highly reactive fuel reach detonation?", a: "In congested regions it can undergo deflagration-to-detonation transition; the ChemIP calculator represents DDT as flame Mach number 5.2." },
    ],
  },
  flame_mach: {
    use: [
      "It selects the BST blast curve. The ChemIP vapour-cloud-explosion calculator picks it from the Pierorazio (2005) table by confinement, reactivity and congestion, or takes a direct entry, and sets DDT to 5.2.",
      "Even for the same fuel it varies widely with congestion and confinement, so it is set for each congested region.",
    ],
    faq: [
      { q: "When is a direct entry used?", a: "When the flame speed is known from tests or detailed analysis." },
      { q: "Does a higher Mach number mean more overpressure?", a: "Yes. A faster flame gives higher overpressure at the same scaled distance." },
    ],
  },
  ground_reflection: {
    use: [
      "A blast from a cloud at ground level reflects off the ground and acts like a free-air blast of twice the energy, so the BST energy is doubled; use 1 for an elevated cloud.",
      "The ChemIP vapour-cloud-explosion calculator defaults to 2 (ground level) and applies the factor to the BST energy only.",
    ],
    faq: [
      { q: "Which applies to most releases?", a: "Clouds from dense gases or releases near the ground touch the ground, so 2 is used." },
      { q: "How much does using 1 reduce the result?", a: "The energy halves, so the distance to a given overpressure, scaling with the cube root, falls to about 0.79 times." },
    ],
  },
};

Object.assign(window, { GLOSSARY_GUIDE_FIRE_EN });
