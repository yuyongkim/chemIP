// Glossary practice notes · hazmat — "In practice" (use), FAQ (faq) and sources (src) per term key. English.
// Same keys as glossary_guide_hazmat.jsx. Shape: header comment of glossary_guide_registry.jsx. No Hangul in this file.

const GLOSSARY_GUIDE_HAZMAT_EN = {
  hazmat_definition: {
    use: [
      "Whether a substance is a hazardous material is decided by the class properties and item names in Annex 1 of the Decree; start from the class and item stated in section 15 (regulatory information) of the SDS.",
      "Flammable liquids contained in specified products such as cosmetics and medicines are excluded when they are transported or stored, including display and sale, in containers meeting the transport rules (Annex 1, note 11).",
    ],
    faq: [
      { q: "Is it the same as a dangerous substance under the OSH rules?", a: "No. Annex 1 of the OSH Standards Rule has its own criteria, so the same substance is assessed under each law separately." },
      { q: "Which class applies to an article with two or more properties?", a: "Annex 1, note 24 decides: for example, oxidising solid plus flammable solid goes to class 2, and flammable liquid plus self-reactive goes to class 5." },
      { q: "Who can carry out classification tests?", a: "Accredited testing bodies, the Korea Fire Institute, the National Fire Research Institute or bodies designated by the Fire Agency; the report must state the item name and designated quantity." },
    ],
    src: ["Hazardous Materials Safety Management Act, Art. 2", "Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1"],
  },
  designated_quantity: {
    use: [
      "Listing the maximum quantity stored or handled for each item and converting it to multiples of the designated quantity is the starting point for permits, safety-manager appointment, prevention rules and fire-protection decisions.",
      "Multiples of the designated quantity are the thresholds for many requirements: open space at manufacturing facilities (10x), lightning protection (10x), prevention rules (10, 100, 150, 200x) and in-house fire brigades (3,000x).",
    ],
    faq: [
      { q: "Why are some designated quantities in kg and others in L?", a: "Annex 1 sets only class 4 flammable liquids in litres; all other classes, including class 6 oxidising liquids, are in kilograms." },
      { q: "Is there no regulation below the designated quantity?", a: "There is: storage and handling below the designated quantity follow the provincial or metropolitan ordinance." },
    ],
    src: ["Hazardous Materials Safety Management Act, Arts. 4 and 5", "Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1"],
  },
  hazmat_multiple: {
    use: [
      "For example, 400 L of gasoline (petroleum class 1, non-water-soluble, 200 L) and 600 L of diesel (petroleum class 2, non-water-soluble, 1,000 L) in one place give 400/200 + 600/1,000 = 2.6, so the site is above the designated quantity.",
      "Even when only the item, quantity or multiple changes, without changes to location, structure or equipment, it must be notified to the governor at least one day before the change.",
    ],
    faq: [
      { q: "Which quantity is used for the multiple?", a: "The maximum quantity stored or handled at that location." },
      { q: "What if the sum is below 1?", a: "It is treated as below the designated quantity and the local ordinance applies." },
    ],
    src: ["Hazardous Materials Safety Management Act, Arts. 5 and 6", "Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1"],
  },
  hazmat_temporary_storage: {
    use: [
      "When designated quantities must be kept temporarily, for example construction-site fuel or commissioning, approval from the local fire station chief allows storage or handling for up to 90 days; the standards for the temporary site are set by local ordinance.",
      "Keeping designated quantities outside licensed facilities without approval breaches Article 5, so multiples are calculated when deliveries are planned.",
    ],
    faq: [
      { q: "What if storage is needed beyond 90 days?", a: "Temporary storage is a time-limited exception; for continuing need, apply for a facility permit." },
      { q: "Do military units need approval?", a: "Temporary storage by military units for military purposes is a separate exception in the same article." },
    ],
    src: ["Hazardous Materials Safety Management Act, Art. 5"],
  },
  hazmat_install_permit: {
    use: [
      "Manufacturing and general handling facilities of 1,000x or more (structure and equipment), and outdoor tank storage of 500,000 L or more and rock-cavern tank storage (foundation, tank body, fire protection), need a conforming technical review by the Korea Fire Institute before a permit is granted.",
      "Storage or handling facilities for house heating (excluding central heating of apartment buildings) and storage of 20x or less for agricultural, livestock or fisheries heating and drying may be installed or changed without a permit.",
    ],
    faq: [
      { q: "Which changes need a change permit?", a: "Annex 1-2 of the Enforcement Rule lists them by facility type." },
      { q: "Can the facility be used as soon as the permit is issued?", a: "No. Tanks need a tank safety performance inspection, and the facility may be used only after passing the completion inspection." },
    ],
    src: ["Hazardous Materials Safety Management Act, Art. 6", "Enforcement Decree of the Hazardous Materials Safety Management Act, Art. 6", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 1-2"],
  },
  hazmat_class1: {
    use: [
      "Oxidisers must be kept apart from combustibles and reducing agents. Different classes are not stored together as a rule, but specified pairs such as class 1 with class 6 may share a store if arranged by class with at least 1 m between them.",
      "Alkali-metal peroxides react with water, so the facility sign reads 'Keep away from water' and loads are covered with waterproof sheeting in transport.",
    ],
    faq: [
      { q: "Which cautions go on class 1 packages?", a: "Alkali-metal peroxides: 'Keep away from fire and shock', 'Keep away from water' and 'Avoid contact with combustibles'; other class 1: 'Keep away from fire and shock' and 'Avoid contact with combustibles'." },
      { q: "Have the item names changed?", a: "Yes. The 2024 revision of Annex 1 uses the names bromates, iodates, permanganates and dichromates in their updated Korean spelling." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annexes 4, 18 and 19"],
  },
  hazmat_class2: {
    use: [
      "Iron powder, metal powders and magnesium are marked 'Keep away from fire' and 'Keep away from water' and covered with waterproof sheeting; flammable solids are marked 'No fire', other class 2 items 'Keep away from fire'.",
      "Iron, metal powders and magnesium are classified by particle-size criteria, so check the particle size in the test report or SDS.",
    ],
    faq: [
      { q: "Is all sulfur a hazardous material?", a: "Only sulfur of 60 wt% purity or more; for the purity test, impurities are limited to non-combustibles such as talc and water." },
      { q: "What is the criterion for iron powder?", a: "Iron powder with less than 50 wt% passing a 53 µm sieve is excluded." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 19"],
  },
  hazmat_class3: {
    use: [
      "Pyrophoric substances are packed under inert gas to exclude air; other water-reactive substances are packed under protective liquids such as paraffin, diesel or kerosene, or under inert gas, to exclude moisture.",
      "Alkylaluminium, alkyllithium and materials containing them must be transported under the supervision or support of a transport supervisor.",
    ],
    faq: [
      { q: "Which cautions are marked?", a: "Pyrophorics: 'No fire' and 'Avoid contact with air'; water-reactives: 'Keep away from water'." },
      { q: "How full can alkylaluminium containers be?", a: "To 90 % of capacity or less, keeping at least 5 % ullage at 50 °C." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Enforcement Decree of the Hazardous Materials Safety Management Act, Art. 19", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 19"],
  },
  hazmat_class4: {
    use: [
      "The item is set from the SDS flash point, physical state at 1 atm and water solubility. Paints and similar products with 40 wt% or less flammable liquid can fall outside petroleum classes 2-4, so composition is checked too.",
      "Both facility signs and packages are marked 'No fire'.",
    ],
    faq: [
      { q: "Why is water not the main agent for class 4 fires?", a: "Insoluble petroleum liquids lighter than water float and spread, so smothering agents (foam, dry chemical, CO₂) are used; water-miscible liquids break ordinary foam and need alcohol-resistant foam." },
      { q: "Is the item set by flash point alone?", a: "Mostly, but special flammable liquids also use autoignition temperature (100 °C or less) or flash point of −20 °C or less together with boiling point of 40 °C or less." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annexes 4 and 19"],
  },
  hazmat_class5: {
    use: [
      "The designated quantity depends on test results (type 1: 10 kg, type 2: 100 kg), so confirm the type from supplier data or a test report.",
      "Material that may decompose at 55 °C or below is transported under temperature control, for example in refrigerated containers, and packages are marked 'No fire' and 'Avoid shock'.",
    ],
    faq: [
      { q: "What danger grades apply to type 1 and type 2?", a: "Type 1 (10 kg) is grade I; the rest of class 5 is grade II." },
      { q: "Can class 5 be loaded with other classes?", a: "Under the mixed-loading table, class 5 may travel only with classes 2 and 4." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 19"],
  },
  hazmat_class6: {
    use: [
      "Nitric acid qualifies only at specific gravity 1.49 or more and hydrogen peroxide only at 36 wt% or more, so check the product's density or concentration.",
      "Because they promote combustion, packages are marked 'Avoid contact with combustibles' and covered with light-shielding sheeting. Class 6 manufacturing facilities are exempt from the safety-distance and lightning-protection requirements.",
    ],
    faq: [
      { q: "What danger grade is class 6?", a: "All class 6 materials are grade I." },
      { q: "What does the ministerial ordinance add to class 6?", a: "Article 3 of the Enforcement Rule adds interhalogen compounds." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Enforcement Rule of the Hazardous Materials Safety Management Act, Art. 3, Annexes 4 and 19"],
  },
  hazmat_flammable_solid: {
    use: [
      "Although class 2, flammable solids are marked 'No fire' rather than the 'Keep away from fire' used for other class 2 items.",
      "Only flammable solids with a flash point of 0 °C or higher may be kept in outdoor storage, and they may share a store with class 4 if arranged by class with at least 1 m between them.",
    ],
    faq: [
      { q: "What danger grade applies?", a: "Flammable solids (1,000 kg) are grade III." },
      { q: "What besides solid alcohol is included?", a: "Any solid with a flash point below 40 °C at 1 atm, judged from the SDS flash point." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 2", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annexes 18 and 19"],
  },
  hazmat_metal_powder: {
    use: [
      "Metal powders are also a dust-explosion hazard, so dust-explosion measures follow the KOSHA metal-dust guide in addition to the hazardous-materials rules.",
      "Packages are marked 'Keep away from fire' and 'Keep away from water' and covered with waterproof sheeting in transport.",
    ],
    faq: [
      { q: "Is magnesium powder a metal powder?", a: "No. Iron powder and magnesium are separate items; metal powder means powders of metals other than alkali metals, alkaline-earth metals, iron and magnesium." },
      { q: "Can water or CO₂ be used on metal-powder fires?", a: "Water can generate hydrogen and CO₂ may be ineffective or react, so cover with dry sand or a metal-fire agent." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 19", "KOSHA GUIDE P-128-2012"],
  },
  hazmat_pyrophoric: {
    use: [
      "Lines and containers of materials such as alkylaluminium are blanketed with nitrogen or another inert gas, and sampling or line breaking is done under inert conditions to a written procedure.",
      "Transport containers are filled to 90 % or less, with at least 5 % ullage at 50 °C.",
    ],
    faq: [
      { q: "Which cautions are marked?", a: "'No fire' together with 'Avoid contact with air'." },
      { q: "What are the designated quantity and grade of yellow phosphorus?", a: "20 kg, danger grade I." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 19"],
  },
  hazmat_water_reactive: {
    use: [
      "Water-based systems are unsuitable, so use the suitability table in Annex 17 of the Enforcement Rule to choose systems that work for water-reactive substances.",
      "Facility signs read 'Keep away from water' in white on blue, and loads are covered with waterproof sheeting against rain.",
    ],
    faq: [
      { q: "What gases are released?", a: "Potassium and sodium give hydrogen, calcium carbide gives acetylene, and calcium phosphide gives phosphine." },
      { q: "How are they packed?", a: "Sealed under protective liquids such as paraffin, diesel or kerosene, or under inert gas, so they cannot contact moisture." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annexes 4, 17 and 19"],
  },
  special_flammable: {
    use: [
      "High vapour pressure and low autoignition temperature mean ignition by steam-line heat or static is possible, so Ex temperature class and static controls are applied strictly.",
      "Loads are covered with light-shielding sheeting, and outdoor tanks of carbon disulfide are kept in reinforced-concrete water basins with walls and floor at least 0.2 m thick.",
    ],
    faq: [
      { q: "What are the designated quantity and grade?", a: "50 L, danger grade I." },
      { q: "Can it be kept in outdoor storage?", a: "No. Outdoor storage allows only petroleum class 1 with a flash point of 0 °C or higher, alcohols, petroleum classes 2-4 and animal and vegetable oils from class 4." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 2", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annexes 6 and 19"],
  },
  petroleum_class1: {
    use: [
      "Danger grade II; in indoor storage it belongs to the group whose warehouses are limited to 1,000 m² floor area.",
      "Only material with a flash point of 0 °C or higher may be kept in outdoor storage, so check the SDS flash point.",
    ],
    faq: [
      { q: "How many multiples is 1,000 L of gasoline?", a: "The designated quantity for non-water-soluble petroleum class 1 is 200 L, so 1,000 / 200 = 5." },
      { q: "Why does acetone have a different designated quantity from gasoline?", a: "Acetone is a water-soluble petroleum class 1 liquid, so its quantity is 400 L, twice the 200 L for non-soluble liquids." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 2", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 5"],
  },
  hazmat_alcohols: {
    use: [
      "Aqueous solutions such as disinfectant ethanol below 60 wt% are excluded from alcohols, so check the concentration; flammable-liquid criteria under other laws are still checked separately.",
      "Butanol and other alcohols with four or more carbons are not in the alcohols item and are classed as petroleum liquids by flash point.",
    ],
    faq: [
      { q: "What danger grade applies?", a: "Grade II, like petroleum class 1." },
      { q: "Is 'water-soluble' marked on packages?", a: "Yes. Water-soluble class 4 materials are marked 'water-soluble' together with item, grade and chemical name, which includes alcohols." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 19"],
  },
  petroleum_class2: {
    use: [
      "Kerosene and diesel tanks for boilers and emergency generators are common examples; with a 1,000 L designated quantity, tank capacity translates directly into multiples.",
      "Paints and similar products with 40 wt% or less flammable liquid, a flash point of 40 °C or higher and a fire point of 60 °C or higher are excluded.",
    ],
    faq: [
      { q: "How many multiples is a 2,000 L diesel tank?", a: "2,000 / 1,000 = 2." },
      { q: "Is an emergency-generator fuel tank a hazardous-materials facility?", a: "If the quantity is at or above the designated quantity it needs a permit; below that, the local ordinance applies." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1"],
  },
  petroleum_class3: {
    use: [
      "Petroleum classes 3 and 4 and animal and vegetable oils cover only liquids at 1 atm and 20 °C, so check the physical state of materials that solidify at room temperature.",
      "A dike normally holds up to 10 tanks, but up to 20 when all tanks total 200,000 L or less and the liquid's flash point is from 70 °C to below 200 °C.",
    ],
    faq: [
      { q: "How are paints treated?", a: "Paints and similar products with 40 wt% or less flammable liquid are excluded." },
      { q: "What danger grade applies?", a: "Grade III." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 6"],
  },
  petroleum_class4: {
    use: [
      "Even with a 6,000 L designated quantity, a lubricant store with many drums reaches high multiples quickly, so maximum stock per item is tracked.",
      "Outdoor tanks of liquids with a flash point of 200 °C or higher are exempt from the per-dike tank-number limit and the dike-to-tank distance requirement.",
    ],
    faq: [
      { q: "Is a lubricant with a flash point of 250 °C or higher a hazardous material?", a: "Petroleum class 4 covers flash points from 200 °C to below 250 °C, so mineral oil at 250 °C or higher falls outside the class 4 items." },
      { q: "What danger grade applies?", a: "Grade III." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 6"],
  },
  hazmat_animal_vegetable_oil: {
    use: [
      "Edible oils stored in compliant containers labelled with the common name, quantity and 'No fire' are excluded from the item.",
      "Cloth or paper soaked in drying oils can self-ignite, so the way such waste is kept is controlled too.",
    ],
    faq: [
      { q: "What does the iodine value indicate?", a: "The degree of unsaturation of the oil; the higher it is, the more readily the oil oxidises in air and the greater the self-heating risk." },
      { q: "What are the designated quantity and grade?", a: "10,000 L, danger grade III." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1"],
  },
  hazmat_water_soluble: {
    use: [
      "A water-soluble finding doubles the designated quantity for the same item, changing multiples and facility requirements; packages are marked 'water-soluble'.",
      "Water-miscible liquid fires break down ordinary foam, so alcohol-resistant foam is provided.",
    ],
    faq: [
      { q: "Which items are split by water solubility?", a: "Only petroleum classes 1, 2 and 3 have separate quantities for soluble and insoluble liquids." },
      { q: "Does slight solubility count as water-soluble?", a: "The test is whether an equal-volume mixture with distilled water stays uniform in appearance, so slight solubility may not qualify." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 19"],
  },
  hazmat_organic_peroxide: {
    use: [
      "Common as hardeners and initiators in FRP and coatings work. The KOSHA FRP guide requires organic-peroxide catalysts to be stored apart from combustibles such as acetone and resin and from accelerators, and handled with dedicated dispensers only in a designated mixing area.",
      "Mixtures listed in Annex 1 note 20, such as inert-solid mixtures with less than 35.5 wt% benzoyl peroxide, are excluded from class 5.",
    ],
    faq: [
      { q: "Can it share a store with other classes?", a: "Different classes are normally kept apart, but class 4 materials containing organic peroxides may be stored with class 5 if arranged by class with at least 1 m between them." },
      { q: "How is the storage temperature set?", a: "From the SADT and recommended storage temperature on the supplier's SDS; if decomposition is possible at 55 °C or below, temperature is controlled in transport too." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annexes 18 and 19", "KOSHA GUIDE P-14-2012"],
  },
  hazmat_perchloric_acid: {
    use: [
      "Often used for sample digestion in laboratories; it is kept away from organics and reducing agents, and packages are marked 'Avoid contact with combustibles'.",
      "Where it is heated, a dedicated fume hood with wash-down is considered so that residues do not build up in hoods and ducts.",
    ],
    faq: [
      { q: "How do perchloric acid and perchlorates differ?", a: "Perchloric acid is a class 6 oxidising liquid (300 kg); perchlorates are class 1 oxidising solids (50 kg)." },
      { q: "What danger grade applies?", a: "Grade I, as for all class 6." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 19"],
  },
  hazmat_hydrogen_peroxide: {
    use: [
      "Products below 36 wt% are not hazardous materials under the Act, but whether they count as oxidising substances (hydrogen peroxide) under Annex 1 of the OSH Standards Rule is assessed separately.",
      "It releases oxygen as it decomposes, so vented closures are used and contamination with metal ions or debris is prevented.",
    ],
    faq: [
      { q: "What are the designated quantity and grade?", a: "300 kg, danger grade I." },
      { q: "Is a 35 % product a hazardous material?", a: "No; Annex 1 covers only 36 wt% and above. Other laws are checked separately." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Occupational Safety and Health Standards Rule, Annex 1"],
  },
  hazmat_nitric_acid: {
    use: [
      "Specific gravity depends on concentration, so whether it is a hazardous material is decided from the SDS density (1.49 or more).",
      "Annex 1 of the OSH Standards Rule separately lists nitric acid of 20 % or more as a corrosive acid, so other regulation is checked even when it is not a hazardous material.",
    ],
    faq: [
      { q: "How do nitric acid and nitrates differ?", a: "Nitric acid is a class 6 oxidising liquid (300 kg); nitrates are class 1 oxidising solids (300 kg)." },
      { q: "How is it stored?", a: "It decomposes in light, so it is kept in brown bottles in a cool, dark place away from combustibles." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 1", "Occupational Safety and Health Standards Rule, Annex 1"],
  },
  hazmat_grade1: {
    use: [
      "Danger grade is marked on packages and, under Annex 18 V and Annex 19 I-II, determines which containers and packing and loading provisions apply.",
      "The relaxed marking for containers of 1 L or less does not apply to grade I materials.",
    ],
    faq: [
      { q: "What is in grade I?", a: "Class 1 items of 50 kg, class 3 items of 10 or 20 kg (including yellow phosphorus), class 4 special flammable liquids, class 5 items of 10 kg, and all of class 6." },
      { q: "How do grade and designated quantity relate?", a: "In general, items with smaller designated quantities fall into higher grades." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 19"],
  },
  hazmat_grade2: {
    use: [
      "Most common solvents are petroleum class 1 or alcohols and so are grade II; check the grade when marking packages and choosing containers.",
      "Class 5 materials not in grade I (type 2) are also grade II.",
    ],
    faq: [
      { q: "Are iron, metal powders and magnesium grade II?", a: "No. In class 2, grade II covers the 100 kg items (phosphorus sulfides, red phosphorus, sulfur and so on); iron, metal powders and magnesium are grade III." },
      { q: "Which class 3 items are grade II?", a: "The 50 kg items: alkali and alkaline-earth metals other than potassium and sodium, and organometallic compounds other than alkylaluminium and alkyllithium." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 19"],
  },
  hazmat_grade3: {
    use: [
      "All materials not in grades I or II, including fuel oils and lubricants from petroleum class 2 downward.",
      "Grades mainly drive transport and container rules; facility requirements depend on item and multiples, so grade III does not by itself relax facility requirements.",
    ],
    faq: [
      { q: "What is in grade III?", a: "Class 1 items of 1,000 kg, class 2 iron, metal powders, magnesium and flammable solids, class 3 items of 300 kg, and class 4 petroleum classes 2-4 and animal and vegetable oils, among others." },
      { q: "How is it best memorised?", a: "Learn grades I and II; everything else is grade III." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 19"],
  },
  hazmat_facilities: {
    use: [
      "When listing a site's hazardous-materials facilities, first decide whether each is a manufacturing facility, one of the eight storage types or one of the four handling types; that selects the applicable siting, structure and equipment standards (Annexes 4-16 of the Enforcement Rule).",
      "Smoking is prohibited at licensed facilities except in designated places, and the operator must post no-smoking signs.",
    ],
    faq: [
      { q: "How do a manufacturing facility and a general handling facility differ?", a: "A manufacturing facility makes hazardous materials; a handling facility, such as a general handling facility, handles them for other purposes." },
      { q: "Is a facility below the designated quantity a licensed facility?", a: "No. Licensed facilities are permitted places handling at least the designated quantity; below that, the ordinance applies." },
    ],
    src: ["Hazardous Materials Safety Management Act, Arts. 2 and 19-2", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annexes 4-16"],
  },
  hazmat_manufacturing: {
    use: [
      "A manufacturing facility displays a 'Hazardous materials manufacturing facility' sign (at least 0.3 m by 0.6 m, black on white) and a board stating class, item, maximum quantity, multiple and the safety manager's name or title.",
      "Where flammable vapour or fine dust may accumulate, exhaust capacity must be at least 20 room volumes per hour (or 18 m³ per m² of floor for general exhaust).",
    ],
    faq: [
      { q: "What colours do caution boards use?", a: "'Keep away from water' is white on blue; 'Keep away from fire' and 'No fire' are white on red." },
      { q: "What is required for outdoor equipment floors?", a: "A curb at least 0.15 m high around the edge, an impervious sloped floor and a collection sump at the low point." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 4"],
  },
  hazmat_storage: {
    use: [
      "One of the eight storage types is chosen according to whether material is in containers or tanks, indoors or outdoors, fixed or on a vehicle, and the matching annex of the Enforcement Rule applies.",
      "Outdoor storage accepts only certain materials, so check the item first.",
    ],
    faq: [
      { q: "Can materials in IMDG Code packaging be kept in outdoor storage?", a: "Yes. Annex 2 of the Decree includes materials packed in containers complying with the IMDG Code." },
      { q: "Can handling take place in a storage facility?", a: "Storage includes the handling incidental to storage; handling for other purposes needs a handling-facility permit." },
    ],
    src: ["Hazardous Materials Safety Management Act, Art. 2", "Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 2"],
  },
  hazmat_indoor_storage: {
    use: [
      "Each warehouse is limited to 1,000 m² floor area for the higher-hazard group (class 1 items of 50 kg, class 3 items of 10 kg and yellow phosphorus, special flammables, petroleum class 1 and alcohols, class 5 organic peroxides, nitrate esters and other 10 kg items, class 6) and 2,000 m² for others.",
      "Stacks must not exceed 6 m for mechanically handled containers only, 4 m for containers of petroleum classes 3-4 and animal and vegetable oils only, and 3 m otherwise; the contents must be kept at 55 °C or below.",
    ],
    faq: [
      { q: "Can different classes share a warehouse?", a: "Not as a rule, but specified pairs (for example class 1 with class 6, or flammable solids with class 4) may if arranged by class with at least 1 m between them." },
      { q: "What is the height limit for the warehouse?", a: "As a rule a single-storey building with less than 6 m from ground to eaves." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annexes 5 and 18"],
  },
  hazmat_outdoor_storage: {
    use: [
      "Because only certain materials are allowed, confirm from the SDS that petroleum class 1 liquids and flammable solids have a flash point of 0 °C or higher before planning outdoor storage.",
      "In bonded areas, class 2 and class 4 materials specified by local ordinance may also be kept in outdoor storage.",
    ],
    faq: [
      { q: "Can special flammables or class 3 be kept in outdoor storage?", a: "No; they are not in the list in Annex 2 of the Decree." },
      { q: "Can racks be used?", a: "Yes, but Annex 11 of the Enforcement Rule limits rack height to 6 m." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 2", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 11"],
  },
  hazmat_outdoor_tank: {
    use: [
      "Open space around the tank is 3 m up to 500x, 5 m up to 1,000x, 9 m up to 2,000x, 12 m up to 3,000x and 15 m up to 4,000x; above 4,000x it equals the larger of tank diameter and height (at least 15 m, and 30 m suffices where that would exceed 30 m).",
      "Tanks of 500,000 L or more require the KFI technical review and periodic inspection, and 1,000,000 L or more also need the foundation and ground inspection. Near the fill connection of tanks for static-prone liquids such as gasoline or benzene, an earthing electrode is provided to remove static.",
    ],
    faq: [
      { q: "How are carbon disulfide tanks kept?", a: "In a watertight reinforced-concrete basin with walls and floor at least 0.2 m thick; open space, vents and automatic gauging may then be omitted." },
      { q: "Where are the dike requirements?", a: "In Annex 6 IX of the Enforcement Rule: capacity, height, area and number of tanks (see the dike entry)." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Arts. 6, 8 and 17", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 6"],
  },
  hazmat_indoor_tank: {
    use: [
      "Capacity is limited to 40x the designated quantity, and for class 4 liquids other than petroleum class 4 and animal and vegetable oils to 20,000 L where 40x would exceed that.",
      "The tank room's construction, vents and ventilation follow Annex 7 of the Enforcement Rule.",
    ],
    faq: [
      { q: "How does it differ from outdoor tank storage?", a: "The tank sits in a dedicated room inside a building and has a capacity cap." },
      { q: "Can it be on an upper floor?", a: "Only in limited cases under separate provisions; check Annex 7 of the Enforcement Rule." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 7"],
  },
  hazmat_underground_tank: {
    use: [
      "At least four leak-detection pipes are installed around the tank at suitable locations and checked during periodic inspections.",
      "Underground tank storage is subject to periodic inspection, and Annex 8 also covers designs with continuous leak detection such as double-walled tanks.",
    ],
    faq: [
      { q: "How deep must the tank be buried?", a: "The top of the tank must be at least 0.6 m below ground level." },
      { q: "Are filling stations with underground tanks subject to periodic inspection?", a: "Yes. Manufacturing, fuelling and general handling facilities with buried tanks are included." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Art. 16", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 8"],
  },
  hazmat_simple_tank: {
    use: [
      "Each simple tank holds 600 L or less, so it suits small fuel stocks.",
      "Installation follows Annex 9 of the Enforcement Rule.",
    ],
    faq: [
      { q: "What multiple is 600 L of gasoline?", a: "600 / 200 = 3." },
      { q: "How many tanks are allowed?", a: "Up to three per simple tank storage, and not two or more tanks of the same grade of material." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 9"],
  },
  hazmat_mobile_tank: {
    use: [
      "Each compartment has a manhole and a relief device, and compartments under 2,000 L may omit baffles.",
      "Mobile tanks are subject to periodic inspection, and alkylaluminium, alkyllithium and the like are moved under a transport supervisor.",
    ],
    faq: [
      { q: "How often are partitions required?", a: "Every 4,000 L or less, of steel plate at least 3.2 mm thick or equivalent; solids and certain other cases are exempt." },
      { q: "Must a safety manager be appointed?", a: "No. Mobile tank storage is excluded from the safety-manager requirement of Article 15." },
    ],
    src: ["Hazardous Materials Safety Management Act, Art. 15", "Enforcement Decree of the Hazardous Materials Safety Management Act, Arts. 16 and 19", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 10"],
  },
  hazmat_rock_cavern_tank: {
    use: [
      "Rock-cavern tank storage requires prevention rules and periodic inspection regardless of size, and its permit needs the KFI technical review (foundation and ground, tank body, fire protection).",
      "Among the tank safety performance inspections, it undergoes the rock-cavern tank inspection.",
    ],
    faq: [
      { q: "What does it store?", a: "Liquid hazardous materials in tanks formed by spaces in rock." },
      { q: "Where are the construction requirements?", a: "In Annex 12 of the Enforcement Rule." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Arts. 6, 8, 15 and 16", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 12"],
  },
  hazmat_handling: {
    use: [
      "A fuelling facility includes places with a fixed dispenser for filling containers or vehicle-mounted tanks of 5,000 L or less.",
      "Transfer by pipeline only within one site, among other cases, is excluded from pipeline handling, so in-plant piping is usually part of the manufacturing or general handling facility.",
    ],
    faq: [
      { q: "What is the limit for a sales facility?", a: "A shop handling up to 40x the designated quantity to sell in containers." },
      { q: "What kind of handling facility is a boiler room?", a: "Facilities consuming hazardous materials in boilers or burners are general handling facilities." },
    ],
    src: ["Hazardous Materials Safety Management Act, Art. 2", "Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 3"],
  },
  hazmat_fueling: {
    use: [
      "The fuelling area is paved with concrete or similar and is at least 15 m wide and 6 m long around the fixed dispensers.",
      "Annex 13 of the Enforcement Rule requires a device to remove static accumulating at the hose nozzle.",
    ],
    faq: [
      { q: "Do aircraft fuelling facilities follow the same rules?", a: "They have special provisions, including earthing electrodes for static removal." },
      { q: "Where are fuelling-facility requirements?", a: "In Annex 13 of the Enforcement Rule." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 3", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 13"],
  },
  hazmat_sales: {
    use: [
      "Applies to shops selling paints, thinners or fuels in containers: up to 20x is a type 1 and up to 40x a type 2 sales facility.",
      "Siting, structure and equipment follow Annex 14 of the Enforcement Rule.",
    ],
    faq: [
      { q: "What if the quantity exceeds 40x?", a: "It cannot be a sales facility; another facility type, such as storage, is considered." },
      { q: "How is the multiple calculated?", a: "Divide each item's maximum quantity by its designated quantity and add them up." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 3", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 14"],
  },
  hazmat_pipeline: {
    use: [
      "Excluded from pipeline handling are oil pipelines under the Oil Pipeline Safety Act, piping within a single site, inter-site piping that only crosses a road of 2 m or more, and inter-site piping of 100 m or less crossing only related third-party land, among others.",
      "Pipeline handling facilities must have prevention rules and periodic inspections.",
    ],
    faq: [
      { q: "Is in-plant piping a pipeline handling facility?", a: "Not when the facilities and land are on the same site and transfer stays within it." },
      { q: "Where are the requirements?", a: "In Annex 15 of the Enforcement Rule." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Annex 3, Arts. 15 and 16", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 15"],
  },
  hazmat_general_handling: {
    use: [
      "Common examples are boiler and burner installations, container filling and vehicle-tank loading; requirements follow Annex 16 of the Enforcement Rule.",
      "At 10x or more prevention rules normally apply, but boiler or burner and decanting facilities handling only class 4 (excluding special flammables) at 50x or less, with petroleum class 1 and alcohols at 10x or less, are exempt.",
    ],
    faq: [
      { q: "Does an in-house fire brigade apply?", a: "Sites with manufacturing or general handling facilities handling 3,000x or more of class 4 are covered, with some exclusions such as boiler-consumption facilities." },
      { q: "Are the requirements the same as for manufacturing?", a: "They are based on the manufacturing-facility standards, with facility-specific special provisions in Annex 16." },
    ],
    src: ["Enforcement Decree of the Hazardous Materials Safety Management Act, Arts. 15 and 18, Annex 3", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 16"],
  },
  hazmat_safety_distance: {
    use: [
      "Check distances to nearby houses, schools, high-pressure gas facilities and overhead lines first when laying out a site: 30 m for places of assembly such as schools, hospitals and theatres, and 20 m for high-pressure gas, LPG and city-gas facilities.",
      "For dwellings, places of assembly and designated heritage or natural monuments, the distance may be reduced per the attached table when an effective non-combustible fire wall or barrier is provided.",
    ],
    faq: [
      { q: "How do safety distance and open space differ?", a: "Safety distance is the horizontal distance to protected objects nearby; open space is the clear area kept around the facility itself." },
      { q: "Are any facilities exempt?", a: "Manufacturing facilities handling class 6 materials." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 4"],
  },
  hazmat_open_space: {
    use: [
      "Where a process continues into another workshop and open space is impractical, a fire-resistant wall (minimal openings, self-closing 60+ or 60-minute fire doors, ends and top projecting at least 50 cm) may replace the open space.",
      "Outdoor tank storage uses its own table (in 500x bands), so it is not confused with the manufacturing-facility rule.",
    ],
    faq: [
      { q: "Can the open space be used for storage?", a: "No. It exists to stop fire spread and allow firefighting, so it is kept clear." },
      { q: "Does a change in quantity change the open space?", a: "Yes. Width depends on the multiple of the maximum quantity, so going above 10x brings in the 5 m requirement." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annexes 4 and 6"],
  },
  hazmat_dike: {
    use: [
      "Dikes are at least 0.2 m thick and embedded at least 1 m, enclose no more than 80,000 m², and normally contain no more than 10 tanks.",
      "At least half of the dike's outer perimeter must face an internal road at least 3 m wide, and the dike stands off the tank shell by at least one third of tank height for diameters under 15 m and one half for 15 m or more.",
    ],
    faq: [
      { q: "How is dike capacity calculated?", a: "Internal volume less the volume below dike height of all tanks except the largest, the foundations of all tanks, intermediate walls, piping and the like." },
      { q: "Is 110 % also required for non-flammable liquids?", a: "No. For non-flammable liquid hazardous materials the 110 % is read as 100 %." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 6"],
  },
  hazmat_lightning: {
    use: [
      "Lightning conductors must meet the Korean Industrial Standard for lightning protection, and the need is reviewed again when expansion takes the multiple above 10x.",
      "Indoor storage also has a lightning-conductor provision in Annex 5 of the Enforcement Rule, so check each facility type.",
    ],
    faq: [
      { q: "When may lightning protection be omitted?", a: "When the surroundings mean there is no safety concern." },
      { q: "Do class 6 manufacturing facilities need it?", a: "No, they are excluded." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annexes 4 and 5"],
  },
  hazmat_mixed_loading: {
    use: [
      "Mixed-loading rules for transport differ from storage rules: in storage, different classes are normally kept apart and only specified pairs may share a store with at least 1 m spacing.",
      "Hazardous materials are also not loaded together with high-pressure gases, apart from those exempted by notice.",
    ],
    faq: [
      { q: "Do small quantities escape the mixed-loading table?", a: "Yes. The table does not apply to materials at 1/10 of the designated quantity or less." },
      { q: "Which classes may travel with class 4?", a: "Classes 2, 3 and 5." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annexes 18 and 19"],
  },
  hazmat_container_marking: {
    use: [
      "Markings complying with the UN Recommendations on the Transport of Dangerous Goods or the Fire Agency notice may substitute, so for imported or exported packages check overlap with existing UN marks.",
      "For containers of 1 L or less of classes 1, 2 and 4 (excluding grade I), the item name and cautions may be replaced by the common name and equivalent wording.",
    ],
    faq: [
      { q: "How is class 2 marked?", a: "Iron, metal powders and magnesium: 'Keep away from fire' and 'Keep away from water'; flammable solids: 'No fire'; others: 'Keep away from fire'." },
      { q: "Must cosmetics and aerosols be marked?", a: "There are size-based relaxations; for example, class 4 cosmetics (not aerosols) of 150 mL or less may omit item and caution marks." },
    ],
    src: ["Hazardous Materials Safety Management Act, Art. 20", "Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 19"],
  },
  hazmat_safety_manager: {
    use: [
      "If the safety manager is temporarily unavailable, or a successor cannot be appointed immediately on dismissal or retirement, a deputy is designated to act.",
      "Unqualified persons may handle hazardous materials only in the presence of the safety manager or deputy. Where one owner has several facilities, one manager may be appointed for several as the Decree allows.",
    ],
    faq: [
      { q: "What are the deadlines?", a: "Report the appointment to the fire headquarters or station within 14 days; after dismissal or retirement, reappoint within 30 days." },
      { q: "What qualifications are required?", a: "Annex 6 of the Decree sets them by facility type and size." },
    ],
    src: ["Hazardous Materials Safety Management Act, Art. 15", "Enforcement Decree of the Hazardous Materials Safety Management Act, Art. 13, Annex 6"],
  },
  hazmat_prevention_rules: {
    use: [
      "Coverage is set by multiples: manufacturing and general handling 10x, outdoor storage 100x, indoor storage 150x, outdoor tank storage 200x and above, plus all rock-cavern tank storage and pipeline handling.",
      "Facilities whose maximum quantities total 3,000x or more are subject to evaluation of how the prevention rules are implemented.",
    ],
    faq: [
      { q: "Does a boiler handling facility need prevention rules?", a: "Not if it handles only class 4 (excluding special flammables) at 50x or less, with petroleum class 1 and alcohols at 10x or less, and is a boiler or burner consumption or decanting facility." },
      { q: "To whom are prevention rules submitted?", a: "To the provincial or metropolitan governor." },
    ],
    src: ["Hazardous Materials Safety Management Act, Art. 17", "Enforcement Decree of the Hazardous Materials Safety Management Act, Art. 15"],
  },
  hazmat_periodic_inspection: {
    use: [
      "The operator inspects at least once a year and submits the results to the governor within 30 days of the inspection.",
      "The safety manager inspects, or an agency or tank tester may be engaged, in which case the safety manager attends.",
    ],
    faq: [
      { q: "How long are records kept?", a: "Three years for ordinary periodic inspections, and 25 years (30 years where the extended period applies) for structural safety inspections of outdoor tanks." },
      { q: "How does it differ from periodic examination?", a: "Periodic inspection is the operator's own check; periodic examination is the external inspection required for outdoor tanks of 500,000 L or more." },
    ],
    src: ["Hazardous Materials Safety Management Act, Art. 18", "Enforcement Decree of the Hazardous Materials Safety Management Act, Art. 16", "Enforcement Rule of the Hazardous Materials Safety Management Act, Arts. 64 and 68"],
  },
  hazmat_periodic_exam: {
    use: [
      "Applies to outdoor tank storage of liquids of 500,000 L or more (specified and quasi-specified outdoor tanks), with detailed and intermediate periodic examinations.",
      "Applications go to the Korea Fire Institute with the prescribed form and documents.",
    ],
    faq: [
      { q: "Can the detailed examination be combined with the structural safety inspection?", a: "Yes, Article 70 of the Enforcement Rule allows it." },
      { q: "Does periodic inspection replace periodic examination?", a: "No. Covered tanks need both the operator's inspection and the examination." },
    ],
    src: ["Hazardous Materials Safety Management Act, Art. 18", "Enforcement Decree of the Hazardous Materials Safety Management Act, Art. 17", "Enforcement Rule of the Hazardous Materials Safety Management Act, Arts. 70 and 71"],
  },
  hazmat_tank_test: {
    use: [
      "The foundation and ground inspection applies to outdoor liquid tanks of 1,000,000 L or more; the water-filling and hydrostatic inspection applies to liquid tanks generally.",
      "The water-filling and hydrostatic inspection can be waived by the governor on presentation of a passing tank safety performance test by a registered tank tester or the KFI.",
    ],
    faq: [
      { q: "Which tanks are exempt from the hydrostatic inspection?", a: "Tanks below the designated quantity at manufacturing or general handling facilities, tanks that passed the specified-equipment inspection under the High-Pressure Gas Safety Act, and tanks with OSH Act safety certification." },
      { q: "Where does it fit in the sequence?", a: "It is completed before the completion inspection." },
    ],
    src: ["Hazardous Materials Safety Management Act, Art. 8", "Enforcement Decree of the Hazardous Materials Safety Management Act, Arts. 8 and 9"],
  },
  hazmat_completion_inspection: {
    use: [
      "When part of the work is finished and is to be used first, a completion inspection can be obtained for that part.",
      "If a lost certificate is reissued and the original is later found, it is returned to the issuing governor within 10 days.",
    ],
    faq: [
      { q: "Can the facility be used before the completion inspection?", a: "No, not until it has been found to meet the technical standards." },
      { q: "What must a new owner do?", a: "Report the succession to the governor within 30 days." },
    ],
    src: ["Hazardous Materials Safety Management Act, Arts. 9 and 10", "Enforcement Decree of the Hazardous Materials Safety Management Act, Art. 10"],
  },
  hazmat_self_fire_brigade: {
    use: [
      "Applies to sites where class 4 manufacturing or general handling facilities total 3,000x or more, and sites where class 4 outdoor tank storage reaches 500,000x or more.",
      "General handling facilities specified by ministerial ordinance, such as boiler consumption, are excluded.",
    ],
    faq: [
      { q: "How many chemical fire engines are needed?", a: "One to four vehicles and 5 to 20 personnel by quantity band, as set in Annex 8 of the Decree." },
      { q: "Where are the vehicle performance requirements?", a: "In Annex 23 of the Enforcement Rule." },
    ],
    src: ["Hazardous Materials Safety Management Act, Art. 19", "Enforcement Decree of the Hazardous Materials Safety Management Act, Art. 18, Annex 8"],
  },
  hazmat_required_unit: {
    use: [
      "For example, a manufacturing facility of 300 m² with fire-resistant external walls is 3 units, and 4,000 L of gasoline (20x) is 2 units.",
      "Outdoor structures are treated as fire-resistant, with the maximum horizontal projected area taken as the floor area.",
    ],
    faq: [
      { q: "Are both building and material units counted?", a: "Yes. Units for the buildings and structures and for the materials are found, and extinguishing capacity must reach those figures." },
      { q: "Do storage buildings differ?", a: "Yes: 150 m² per unit with fire-resistant external walls, 75 m² otherwise." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 17"],
  },
  hazmat_capacity_unit: {
    use: [
      "Portable extinguishers use their type-approved rating (on the label); other means use the table: for example an 80 L water tank with three buckets is 1.5, a 190 L tank with six buckets 2.5, and 160 L of expanded vermiculite or perlite with a shovel 1.0.",
      "Calculate and record that the total rating of installed means at least equals the required units for buildings and materials.",
    ],
    faq: [
      { q: "What rating does dry sand have?", a: "50 L of dry sand with one shovel is 0.5 units." },
      { q: "How many extinguishers cover 3 units?", a: "Ratings differ by model, so add up the label ratings until the total reaches at least 3." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 17"],
  },
  hazmat_fire_difficulty: {
    use: [
      "For example, manufacturing and general handling facilities of 1,000 m² or more, or 100x or more, fall under grade I; 600 m² or more, or 10x or more, under grade II (with exclusions such as handling only high-flash-point materials below 100 °C).",
      "The grade then fixes the required systems from the same annex, so check at the planning stage whether an expansion changes the grade.",
    ],
    faq: [
      { q: "Does elevated equipment raise the grade?", a: "Yes. For manufacturing and general handling facilities, handling equipment 6 m or more above grade is a grade I condition." },
      { q: "What does grade III require?", a: "Mainly small portable extinguishers sized to the required units; details are in Annex 17 of the Enforcement Rule." },
    ],
    src: ["Enforcement Rule of the Hazardous Materials Safety Management Act, Annex 17"],
  },
};

Object.assign(window, { GLOSSARY_GUIDE_HAZMAT_EN });
