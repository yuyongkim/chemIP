// Glossary practice notes · reg — "In practice" (use), FAQ (faq) and sources (src) per term key. English.
// Same keys as glossary_guide_reg.jsx. Shape: header comment of glossary_guide_registry.jsx. No Hangul in this file.
// Same facts as the Korean file; array lengths match it item by item (test_lang pairs the two files).

const GLOSSARY_GUIDE_REG_EN = {
  // -- Material safety data sheets and labels --
  msds: {
    use: [
      "Anyone who will manufacture or import a substance or mixture that needs an MSDS submits the MSDS, plus the names and contents of the components that do not meet the classification criteria, electronically to the KOSHA MSDS system before manufacture or import.",
      "When supplying it, the MSDS carrying the number issued at submission goes with the product; the receiving workplace posts or keeps the MSDS where the process runs, where workers can easily see it, or on a nearby terminal, and posts handling instructions per process.",
      "In the ChemIP Search screen, pick a substance and open the MSDS tab to see the 16 sections of the KOSHA record. KOSHA data are a reference for drafting and review only, so your own product's MSDS must be written from its actual composition.",
    ],
    faq: [
      { q: "When must an MSDS be resubmitted?", a: "When the product name (with no change in composition), the names or contents of the classified components, or the health, environmental or physical hazards change, submit the revised MSDS to KOSHA without delay. Recipients you already supplied must also get the revised MSDS." },
      { q: "Do I have to send the MSDS with every delivery to the same customer?", a: "If you keep supplying the same substance to the same recipient and the MSDS has not changed, you need not send it again. You must provide it if the recipient asks." },
      { q: "Is the order of the 16 MSDS sections fixed?", a: "Yes. Article 10 of the Korean GHS/MSDS Notice fixes the sections and their order, from section 1 (product and company identification) to section 16 (other information). Transport information is section 14 and regulatory information is section 15." },
      { q: "When must workers be trained on the MSDS?", a: "When a worker is assigned to work handling the substance, when a new MSDS substance is introduced, and when hazard information changes; keep a record of training time and content." },
    ],
    src: ["Occupational Safety and Health Act (Korea), Articles 110, 111 and 114", "Enforcement Rule of the OSH Act (Korea), Articles 157, 159, 160, 167 and 169", "GHS/MSDS Notice (Korea, Ministry of Employment and Labor), Article 10"],
  },
  warning_label: {
    use: [
      "When supplying an MSDS substance, attach or print the label on the container and packaging, and also label containers used in the workplace. The label is written in Korean; if foreign workers handle it, add a label in a language they understand.",
      "The label must carry the name, pictograms, signal word, hazard statements, precautionary statements and supplier information, and the name is the product name used on the MSDS.",
      "The ChemIP GHS label maker builds a printable GHS label from section 2 of a substance's MSDS.",
    ],
    faq: [
      { q: "Must a small container carry every label element?", a: "If the content is 100 g or less, or 100 mL or less, the label may show only the name, pictograms, signal word and supplier information." },
      { q: "If another law's marking is already on the container, do I still need this label?", a: "Container markings under the High-Pressure Gas Act, packaging markings under the Hazardous Materials Act and hazardous chemical labels under Article 16 of the Chemicals Control Act, among others, count as the label. For imported goods, ship and air transport markings count only until the goods reach the first workplace that uses them." },
      { q: "Do containers used for decanting need a label?", a: "A container used only temporarily to transfer the substance from a labelled container is exempt. A semi-product container filled for use within the workplace may show only the word Danger or Warning, but the storage area must then carry the label or the MSDS must be posted there." },
      { q: "What if five or more pictograms apply?", a: "Then only four need to be shown. Combinations that are not shown together, such as the skull with the exclamation mark, follow the precedence rules under GHS pictograms." },
    ],
    src: ["Occupational Safety and Health Act (Korea), Article 115", "Enforcement Rule of the OSH Act (Korea), Article 170", "GHS/MSDS Notice (Korea), Articles 5, 6 and 6-2"],
  },
  msds_trade_secret: {
    use: [
      "To leave a trade-secret component's name and content off the MSDS, obtain the labor minister's approval and write alternative data instead. Approval lasts 5 years; to keep using it, apply for extension before it expires, in 5-year steps.",
      "Substances prohibited or requiring permission under the OSH Act, controlled hazardous substances and agents subject to workplace exposure monitoring or special health examinations, among others, cannot be replaced by alternative data. Check first in the ChemIP Regulatory lists screen, list of substances excluded from MSDS trade-secret substitution.",
      "A foreign manufacturer may appoint a qualified person to apply for approval and extension in place of the importer.",
    ],
    faq: [
      { q: "Must I disclose the real component if asked?", a: "In cases set by ministerial ordinance, such as serious harm to a worker's health, the treating physician, health manager or health management agency, occupational physician or worker representative, among others, may ask for the real name and content, and the manufacturer or importer must provide it as the notice prescribes." },
      { q: "Can an approval be cancelled?", a: "It must be cancelled if obtained by false or improper means, and it may be cancelled if the substance later becomes one that is excluded from alternative data." },
    ],
    src: ["Occupational Safety and Health Act (Korea), Articles 112 and 113", "GHS/MSDS Notice (Korea), Article 16"],
  },

  // -- GHS classification and label elements --
  ghs_classification: {
    use: [
      "MSDS section 2 and the label come from this classification. In Korea, Annex 1 of the GHS/MSDS Notice sets the detailed category criteria, and test details follow the UN GHS.",
      "Manufacturing or importing a substance or mixture that meets the OSH Act classification criteria makes it subject to the MSDS duty, so classification is the first step in deciding which rules apply.",
      "Health and environmental hazards of a mixture can be worked out from component classifications and contents in the ChemIP Mixture GHS classification screen.",
    ],
    faq: [
      { q: "Can I copy the EU CLP classification into a Korean MSDS?", a: "You can use it as a reference, but a Korean MSDS must be judged against the Korean criteria. Countries adopt different hazard classes, categories and GHS revisions, so results can differ." },
      { q: "Can physical hazards of a mixture be calculated from its components?", a: "Physical hazards are in principle decided from test results on the mixture itself. If the mixture as a whole was not tested, its potential physical hazards may be assessed from component data." },
    ],
    src: ["Occupational Safety and Health Act (Korea), Article 110", "GHS/MSDS Notice (Korea), Articles 4 and 12"],
  },
  ghs_pictogram: {
    use: [
      "The rule is to show every pictogram that applies, on the label and in MSDS section 2.",
      "However, if both the skull (GHS06) and the exclamation mark (GHS07) apply, show only the skull; if corrosion (GHS05) and the skin or eye irritation exclamation mark apply, show only corrosion; if respiratory sensitisation (GHS08) and skin sensitisation, skin irritation or eye irritation apply, show only the respiratory sensitisation pictogram.",
      "The ChemIP GHS label maker picks the pictograms from the classification in MSDS section 2 and places them on the label.",
    ],
    faq: [
      { q: "What if five or more pictograms apply?", a: "Only four need to be shown." },
      { q: "Are transport labels the same as GHS pictograms?", a: "No. Transport labels are the class labels of the UN dangerous goods recommendations, while GHS pictograms mark hazards for supply and the workplace. Check the transport rules separately for transport packaging." },
    ],
    src: ["GHS/MSDS Notice (Korea), Article 6-2"],
  },
  ghs_signal_word: {
    use: [
      "Write the one signal word that matches the classification on the label and in MSDS section 2. If both Danger and Warning apply, write only Danger.",
      "A semi-product container filled for use within the workplace may show only Danger or Warning, according to the degree of hazard.",
    ],
    faq: [
      { q: "Can there be no signal word?", a: "Some hazard categories have no signal word. In that case write the other label elements without one." },
      { q: "Does a small container still need the signal word?", a: "Yes. When a container of 100 g or 100 mL or less uses the reduced label, the name, pictograms, signal word and supplier information must stay." },
    ],
    src: ["GHS/MSDS Notice (Korea), Articles 6 and 6-2"],
  },
  ghs_h_statement: {
    use: [
      "Write every hazard statement that the classification calls for on the label and in MSDS section 2. Duplicates may be dropped and similar statements combined.",
      "The H code may be shown together with the statement. In ChemIP, the statements appear in MSDS section 2 on the substance page and in the GHS label maker.",
    ],
    faq: [
      { q: "Can I show only the H code without the sentence?", a: "No. The notice requires the statement and allows the code to be shown with it." },
      { q: "Why do companies give different H statements for the same substance?", a: "Different data (test results, literature, harmonised classifications) and criteria can give different results. Cite the sources on the MSDS so the classification can be reviewed." },
    ],
    src: ["GHS/MSDS Notice (Korea), Article 6-2", "Enforcement Rule of the OSH Act (Korea), Article 156"],
  },
  ghs_p_statement: {
    use: [
      "The rule is to show every precautionary statement that applies; duplicates may be dropped and similar statements combined.",
      "If seven or more apply, six may be shown as long as at least one each of prevention, response, storage and disposal is included; the label must then refer to the MSDS for the statements left out.",
    ],
    faq: [
      { q: "Must the P codes appear on the label?", a: "No. The code may be shown together with the statement." },
      { q: "Can P statements be left off a small container?", a: "If the content is 100 g or 100 mL or less, the label may show only the name, pictograms, signal word and supplier information, so precautionary statements may be omitted." },
    ],
    src: ["GHS/MSDS Notice (Korea), Articles 6 and 6-2"],
  },
  ghs01: {
    use: [
      "Put this pictogram on the label and in MSDS section 2 for explosives and for self-reactive substances and organic peroxides of types A and B.",
      "Such substances can also be hazardous materials under the Hazardous Materials Act, so check the multiple of the designated quantity in the ChemIP Regulatory applicability checker as well.",
    ],
    faq: [
      { q: "Does every self-reactive substance get GHS01?", a: "No. Only types A and B get GHS01; types B to F get the flame (GHS02), so type B carries both." },
      { q: "Does this pictogram go on transport packaging?", a: "Transport packaging carries the class labels of the UN dangerous goods rules. GHS01 is a pictogram for supply and workplace labels." },
    ],
    src: ["UN GHS", "GHS/MSDS Notice (Korea), Article 6-2"],
  },
  ghs02: {
    use: [
      "Put this pictogram on the label and in MSDS section 2 for flammable gases, aerosols, liquids and solids, and for pyrophoric, self-heating and water-reactive substances, among others.",
      "Flammable liquids and similar substances can also be hazardous materials under the Hazardous Materials Act, so check the designated-quantity multiple in the Regulatory applicability checker and incompatible pairs in the Storage compatibility matrix.",
    ],
    faq: [
      { q: "Does a liquid with a high flash point get GHS02?", a: "Only if it falls within the flammable liquid categories. These are set by flash point and initial boiling point, so check the values in MSDS section 9." },
      { q: "How do GHS02 and GHS03 differ?", a: "GHS02 marks substances that burn themselves; GHS03 marks oxidisers that give off oxygen and help other materials burn." },
    ],
    src: ["UN GHS"],
  },
  ghs03: {
    use: [
      "For oxidising gases, liquids and solids, add this pictogram and align the precautionary statements and MSDS section 7 (handling and storage) so they are kept away from combustibles and reducing agents.",
      "The ChemIP Storage compatibility matrix shows pairs that are dangerous to store together.",
    ],
    faq: [
      { q: "Oxidisers do not burn, so why are they a fire hazard?", a: "Even without burning themselves, they give off oxygen so nearby combustibles burn more easily and more fiercely." },
      { q: "Can GHS03 and GHS02 appear together?", a: "If a substance meets both a flammability and an oxidiser classification, show both pictograms." },
    ],
    src: ["UN GHS"],
  },
  ghs04: {
    use: [
      "Add this pictogram for compressed, liquefied, refrigerated liquefied and dissolved gases.",
      "A container marking made under the High-Pressure Gas Act counts as the OSH Act label.",
    ],
    faq: [
      { q: "If the gas cylinder pictogram is there, can toxicity or flammability be left off?", a: "No. If the gas also has other hazards such as flammability or toxicity, show those pictograms too." },
      { q: "Is the same symbol used for transport?", a: "Transport uses the class 2 labels of the UN dangerous goods rules, which are different from the GHS04 pictogram." },
    ],
    src: ["UN GHS", "Enforcement Rule of the OSH Act (Korea), Article 170"],
  },
  ghs05: {
    use: [
      "Add this pictogram for substances corrosive to metals, skin corrosion category 1 and serious eye damage category 1. If the skin or eye irritation exclamation mark also applies, show only the corrosion pictogram.",
      "For mixtures, the ChemIP Mixture GHS classification screen compares the summed concentration of corrosive components with the limits.",
    ],
    faq: [
      { q: "Does corrosivity to metals alone call for GHS05?", a: "Yes. Once classified as corrosive to metals, the pictogram is used even with no corrosivity to people." },
      { q: "How is a component with a specific concentration limit handled?", a: "If a component has a specific concentration limit, it is compared against that value instead of the generic limit." },
    ],
    src: ["UN GHS", "GHS/MSDS Notice (Korea), Article 6-2", "CLP Annex I 3.2 and 3.3 (mixghs_core.jsx)"],
  },
  ghs06: {
    use: [
      "Add this pictogram for acute toxicity categories 1 to 3; if the exclamation mark (GHS07) also applies, show only the skull.",
      "Highly acutely toxic substances may be designated in Korea as acute human hazard substances or accident preparedness substances, so also check the Regulatory lists screen and the Korean legal basis panel on the substance page.",
    ],
    faq: [
      { q: "How is a mixture's acute toxicity category set?", a: "Without test data on the mixture, the additivity formula combines the components' acute toxicity estimates (ATE) into an ATEmix, which is compared with the category ranges." },
      { q: "What if the oral, dermal and inhalation categories differ?", a: "Each route is classified separately; if any route is in category 1 to 3, the skull is used." },
    ],
    src: ["UN GHS", "GHS/MSDS Notice (Korea), Article 6-2"],
  },
  ghs07: {
    use: [
      "This pictogram covers acute toxicity category 4, skin and eye irritation, skin sensitisation and specific target organ toxicity (single exposure) category 3.",
      "It is dropped when the skull (GHS06) is present; the skin or eye irritation mark is dropped when corrosion (GHS05) is present; and the skin sensitisation or irritation mark is dropped when respiratory sensitisation (GHS08) is present.",
    ],
    faq: [
      { q: "Can the exclamation mark still be needed for another reason?", a: "It is dropped only for the precedence combinations above. A corrosive substance that is also a skin sensitiser, for example, still shows it." },
      { q: "Are GHS07 substances low risk?", a: "They are the less severe categories, but they include hazards such as skin sensitisation that matter with repeated exposure, so protective equipment and exposure control are still needed." },
    ],
    src: ["UN GHS", "GHS/MSDS Notice (Korea), Article 6-2"],
  },
  ghs08: {
    use: [
      "Add this pictogram for respiratory sensitisation, germ cell mutagenicity, carcinogenicity, reproductive toxicity, specific target organ toxicity and aspiration hazard. With respiratory sensitisation, the skin sensitisation or irritation exclamation mark is not used.",
      "Carcinogens, mutagens and reproductive toxicants may be Korean chronic human hazard substances or priority control substances, so check the Regulatory lists screen and the Korean legal basis panel as well.",
    ],
    faq: [
      { q: "Does a small amount of a carcinogenic component make a mixture GHS08?", a: "If the component is at or above the cut-off for its category, the mixture takes that hazard. A category 1 carcinogen at 0.1 % or more, for example, makes the mixture carcinogenic." },
      { q: "Does this affect K-REACH registration timing?", a: "Existing chemicals of 1 tonne a year or more designated as carcinogenic, mutagenic or reproductive toxicants had a registration grace period ending 31 December 2021, so they already require registration." },
    ],
    src: ["UN GHS", "Act on the Registration and Evaluation of Chemicals (Korea), Article 10"],
  },
  ghs09: {
    use: [
      "Add this pictogram for aquatic hazard (acute category 1, chronic categories 1 and 2).",
      "For mixtures, the ChemIP Mixture GHS classification screen applies the summation method with M-factors on highly toxic components. Whether a substance is a designated ecological hazard substance in Korea is a separate check in the Regulatory lists screen.",
    ],
    faq: [
      { q: "Does a GHS09 substance need its own transport marking?", a: "Transport rules have their own markings, such as for marine pollutants, so check MSDS section 14 together with the transport rules." },
      { q: "Do chronic categories 3 and 4 get the pictogram?", a: "By this term's definition, the pictogram applies only to acute category 1 and chronic categories 1 and 2." },
    ],
    src: ["UN GHS", "CLP Annex I 4.1 (mixghs_core.jsx)"],
  },
  ghs_ate: {
    use: [
      "To classify a mixture for acute toxicity, enter each component's LD50 or LC50 value, or the converted point estimate for its category, as its ATE and work out the ATEmix with the additivity formula.",
      "The ChemIP Mixture GHS classification screen uses an entered ATE if there is one, otherwise the converted point estimate for the category, and shows each step of the calculation.",
    ],
    faq: [
      { q: "What if I know only the category, not the LD50?", a: "Use the converted point estimate for that category as the ATE." },
      { q: "What if many components have no acute toxicity data?", a: "If relevant components without data add up to 10 % or more, a corrected formula leaves that share out, and the label carries the statement that x % of the mixture consists of ingredients of unknown acute toxicity." },
      { q: "Must every low-concentration component be included?", a: "The formula takes the relevant components, as a rule those present at 1 % or more; components in acute toxicity categories 1 to 3 count from 0.1 %." },
    ],
    src: ["UN GHS", "CLP Annex I 3.1.3.6 (safety_rules_data.jsx)"],
  },
  ghs_mixture_additivity: {
    use: [
      "This is the basic way to set the classification in MSDS section 2 when the mixture itself has no test data, using the components' classifications, contents, ATEs and M-factors.",
      "Enter up to 20 components in the ChemIP Mixture GHS classification screen to see the acute toxicity additivity formula, the corrosion and irritation summation, and the aquatic summation step by step, with the resulting label elements.",
    ],
    faq: [
      { q: "Are physical hazards such as flammability set by these formulas too?", a: "No, and the ChemIP calculation covers only health and environmental hazards. Physical hazards come from tests on the mixture; without a test, potential physical hazards may be assessed from component data." },
      { q: "When is the M-factor used?", a: "For aquatic hazards, the concentration of a very toxic component is multiplied by its M-factor before summing. Check first whether the component's harmonised classification sets a value." },
    ],
    src: ["UN GHS", "CLP Annex I (mixghs_core.jsx)", "GHS/MSDS Notice (Korea), Article 12"],
  },
  ghs_cutoff: {
    use: [
      "Cut-offs decide which components count when a mixture is classified, so use them when reviewing the component list in MSDS section 3 together with the classification in section 2.",
      "The ChemIP Mixture GHS classification screen compares each component against its specific concentration limit if it has one, otherwise against the generic limit.",
    ],
    faq: [
      { q: "Which applies when a specific concentration limit differs from the generic cut-off?", a: "If a component has a specific concentration limit, that value is used instead of the generic one." },
      { q: "What is the cut-off for a carcinogenic component?", a: "A category 1 carcinogen at 0.1 % or more makes the mixture carcinogenic." },
    ],
    src: ["UN GHS", "CLP Annex I (mixghs_core.jsx)"],
  },
  ghs_bridging: {
    use: [
      "When a similar tested mixture exists, these rules are considered before component calculations. Record which rule was used (dilution, another batch of the same product, concentration and so on) and the reference mixture.",
      "The ChemIP Mixture GHS classification screen calculates from component data (additivity formula, summation, cut-offs), so a classification made by bridging must be documented separately.",
    ],
    faq: [
      { q: "Can a product diluted with water keep the concentrate's classification?", a: "If the diluent is no more hazardous than the original components and does not affect their toxicity, the dilution rule lets the classification carry over." },
      { q: "Can one MSDS cover several products of almost the same composition?", a: "Yes, if the components are the same, each component's content varies by no more than 10 percentage points and the hazards are similar; the MSDS must then show the hazard differences per product." },
    ],
    src: ["UN GHS", "GHS/MSDS Notice (Korea), Article 12"],
  },

  // -- Act on the Registration and Evaluation of Chemicals (K-REACH) --
  chemical_substance: {
    use: [
      "Anyone who will manufacture or import a chemical checks whether it or its components are existing or new chemicals, substances hazardous to humans or the environment, authorisation, restricted or prohibited substances, or accident preparedness substances, and submits the result (chemical identification).",
      "That result sets what follows, such as K-REACH registration or notification and import notification or business permits under the Chemicals Control Act, so start with the CAS number in the ChemIP Search screen and look at the Regulations, permits & trade tab and the Korean legal basis panel.",
    ],
    faq: [
      { q: "Is a mixture a chemical substance?", a: "K-REACH defines a substance or solution made of two or more substances separately as a mixture. Obligations are checked for each component chemical." },
      { q: "Do chemicals inside products need identification?", a: "Chemicals that meet the notice criteria, such as those in a product that works in a specific solid form and do not leak out during use, are exempt from chemical identification." },
    ],
    src: ["Chemicals Control Act (Korea), Articles 2 and 9", "Act on the Registration and Evaluation of Chemicals (Korea), Article 2"],
  },
  existing_chemical: {
    use: [
      "Look up the KE number of the substance to be imported or made by its CAS number to decide first whether it is existing or new; the K-REACH registration or notification route depends on this.",
      "Existing chemicals of 1 tonne a year or more also need registration. To make or import one without registration during the grace period, notify its name, annual quantity, classification and labelling, and use before manufacture or import.",
      "The NCIS existing chemicals list in the ChemIP Regulatory lists screen and the Korean legal basis panel on the substance page show the status and the article behind it.",
    ],
    faq: [
      { q: "Does an existing chemical need no registration?", a: "It does. At 1 tonne a year or more it must be registered; only within the grace period can prior notification stand in for it." },
      { q: "When do the grace periods end?", a: "31 December 2021 for 1,000 tonnes a year or more and for designated carcinogens, mutagens and reproductive toxicants; 31 December 2024 for 100 to under 1,000 tonnes; and for 1 to under 100 tonnes, a period set by presidential decree that ends no later than 31 December 2030." },
    ],
    src: ["Act on the Registration and Evaluation of Chemicals (Korea), Articles 2 and 10"],
  },
  new_chemical: {
    use: [
      "A new chemical is registered before manufacture or import at 1 tonne a year or more, and notified before manufacture or import below 1 tonne a year.",
      "The OSH Act separately requires a hazard and risk investigation report for new chemicals; registration under K-REACH counts as having submitted that report.",
    ],
    faq: [
      { q: "If I only notified under K-REACH, am I exempt from the OSH Act report too?", a: "The deeming rule covers only chemicals registered under K-REACH. After a notification only, consider the OSH Act report or its exemptions (small quantity, research use and so on) separately." },
      { q: "Must a new chemical imported only for re-export be registered?", a: "Chemicals set by presidential decree, such as those made or imported entirely for export, can be made or imported without registration or notification once an exemption is confirmed, and those quantities are left out of the registration count." },
    ],
    src: ["Act on the Registration and Evaluation of Chemicals (Korea), Articles 10 and 11", "Enforcement Rule of the OSH Act (Korea), Article 147"],
  },
  ke_number: {
    use: [
      "It is the key for confirming an existing chemical in chemical identification under the Chemicals Control Act and in K-REACH registration or notification decisions. Writing the CAS and KE numbers together speeds up document review.",
      "Search by CAS in the NCIS existing chemicals list of the ChemIP Regulatory lists screen.",
    ],
    faq: [
      { q: "If a substance has a KE number, is no registration or notification needed?", a: "A KE number only means it is an existing chemical. At 1 tonne a year or more it must be registered, with prior notification during the grace period." },
      { q: "If a CAS search finds no KE number, is it a new chemical?", a: "It may be listed under another CAS or name (salt, hydrate, mixed isomers and so on), so check again by name and structure; if it is still missing, treat it as new and review the procedure." },
    ],
    src: ["Act on the Registration and Evaluation of Chemicals (Korea), Articles 2 and 10", "Chemicals Control Act (Korea), Article 9"],
  },
  k_reach_registration: {
    use: [
      "Anyone who will make or import a new or existing chemical at 1 tonne a year or more registers it before manufacture or import. New chemicals below 1 tonne a year are notified instead.",
      "Chemicals built into imported machines, imported with machines for trial runs, or held in solid products from which they do not leak can be made or imported without registration or notification; others, such as those entirely for export, need an exemption confirmation.",
      "A foreign manufacturer may appoint a qualified person in Korea to register or notify in place of the importer. Check the registration lists and articles in the ChemIP Regulatory lists screen and the Korean legal basis panel.",
    ],
    faq: [
      { q: "What tonnage triggers K-REACH registration?", a: "1 tonne a year or more, for new and existing chemicals alike. Existing chemicals may use prior notification within the grace period for their tonnage band." },
      { q: "Can a foreign manufacturer register directly?", a: "A foreign manufacturer may appoint a qualified person to handle registration, notification, change notifications and notification of priority control substances in products in place of the importer." },
      { q: "What follows registration?", a: "Registered chemicals undergo hazard review, and depending on the result they may be designated as substances hazardous to humans or the environment." },
    ],
    src: ["Act on the Registration and Evaluation of Chemicals (Korea), Articles 10, 11, 18 and 38"],
  },
  hazard_review: {
    use: [
      "Registered chemicals undergo hazard review and the registrant is notified of the result. Further data may be ordered for the review, so keep the test reports behind the registration in order.",
      "If the review (including hazard assessment) finds a hazard, the chemical is designated as an acute human, chronic human or ecological hazard substance, and Chemicals Control Act controls for hazardous chemicals apply from then on.",
    ],
    faq: [
      { q: "Must hazard review results be reflected in the MSDS?", a: "If the review changes the classification, the hazard sections of the MSDS change too, so submit the revised MSDS to KOSHA and give it to customers." },
      { q: "How do hazard review and risk assessment differ?", a: "Hazard review looks at the substance's intrinsic hazard; risk assessment also considers exposure to judge the likelihood of harm. Designation of authorisation and restricted substances is tied to risk assessment results." },
    ],
    src: ["Act on the Registration and Evaluation of Chemicals (Korea), Articles 18, 20, 24, 25 and 27", "Enforcement Rule of the OSH Act (Korea), Article 159"],
  },
  k_reach_hazard: {
    use: [
      "GHS classification in MSDS section 2, K-REACH hazard review and designation of substances hazardous to humans or the environment under the Chemicals Control Act all rest on this hazard.",
      "Because it is an intrinsic property independent of exposure, classification and labelling duties apply even when only small amounts are used.",
    ],
    faq: [
      { q: "Is a hazardous substance banned straight away?", a: "No. Bans and restrictions are decided on risk, which includes exposure; hazard alone brings classification, labelling and handling duties." },
      { q: "Do the Chemicals Control Act and K-REACH define hazard the same way?", a: "Yes. Both define it as the intrinsic property, such as toxicity, that harms human health or the environment." },
    ],
    src: ["Act on the Registration and Evaluation of Chemicals (Korea), Article 2", "Chemicals Control Act (Korea), Article 2"],
  },
  k_reach_risk: {
    use: [
      "Designation of authorisation, restricted and prohibited substances is based on risk, so when following regulatory trends look at risk assessment results rather than hazard alone.",
      "At a workplace, the same hazardous substance carries less risk when enclosure, ventilation and protective equipment cut exposure. The impact assessment in a chemical accident prevention plan follows the same idea.",
    ],
    faq: [
      { q: "How is risk assessed?", a: "By weighing hazard data together with exposure. K-REACH designates authorisation, restricted and prohibited substances from hazard review and risk assessment results." },
      { q: "Which goes on the MSDS, hazard or risk?", a: "MSDS section 2 gives the hazard classification. Ways to reduce exposure go in section 8 (exposure controls and personal protection)." },
    ],
    src: ["Act on the Registration and Evaluation of Chemicals (Korea), Articles 2, 24, 25 and 27"],
  },
  k_reach_priority_substance: {
    use: [
      "When producing or importing a product containing a priority control substance, if a single substance exceeds 0.1 % by weight per product and its total across the products exceeds 1 tonne a year, notify its name, content, hazard and exposure information and use before production or import.",
      "Priority control substances can become candidates for authorisation, so it pays to start looking at alternatives early. Check designation in the NCIS priority control substances list of the ChemIP Regulatory lists screen.",
    ],
    faq: [
      { q: "When is no notification of a priority control substance in a product needed?", a: "When exposure is blocked in normal use, when the substance is already registered or notified for that product use under K-REACH, or when it is exempt from registration and notification." },
      { q: "Is it the same idea as the EU SVHC?", a: "It is similar, but each law sets its own requirements and procedures, so check REACH duties for EU exports and K-REACH Article 32 for products sold in Korea." },
    ],
    src: ["Act on the Registration and Evaluation of Chemicals (Korea), Articles 2, 25 and 32"],
  },

  // -- Chemicals Control Act --
  hazardous_chemical: {
    use: [
      "Handling hazardous chemicals brings duties such as handling standards, labelling of containers, packaging, facilities and transport vehicles, facility installation and management standards with inspections, and self-inspection at least once a week.",
      "A hazardous chemical business (manufacture, sale, storage, transport or use) needs a business permit or business notification, a hazardous chemicals manager, and safety training for the staff concerned.",
      "Enter substances and maximum quantities in the ChemIP Regulatory applicability checker to see the Chemicals Control Act prescribed-quantity band and whether a prevention plan or business permit applies, with the articles behind each result.",
    ],
    faq: [
      { q: "Do labelling duties apply even to small quantities?", a: "Labelling and handling standards apply regardless of quantity. What depends on quantity is the chemical accident prevention plan, the inspection interval and whether a permit or notification is needed." },
      { q: "What goes on a hazardous chemical label?", a: "Name, pictograms, signal word, hazard statements, precautionary statements, supplier information and the UN number. The same applies when it is repackaged in small quantities for sale." },
    ],
    src: ["Chemicals Control Act (Korea), Articles 13, 16, 24, 26, 28, 32 and 33"],
  },
  human_eco_hazard_substance: {
    use: [
      "Importing one of these substances requires notifying its type and use before import. Cases set by presidential decree, such as reagents for testing, research or inspection, are exempt.",
      "Which of the three groups it falls in changes things such as facility inspection exemptions, so check the group too in the NCIS list in the ChemIP Regulatory lists screen.",
    ],
    faq: [
      { q: "Who designates them?", a: "Substances found hazardous by K-REACH hazard review (including hazard assessment) are designated and published according to presidential decree criteria." },
      { q: "Must a change in an import notification be notified again?", a: "Changes in the items set by ministerial ordinance need a change notification." },
    ],
    src: ["Chemicals Control Act (Korea), Article 20", "Act on the Registration and Evaluation of Chemicals (Korea), Article 20"],
  },
  acute_human_hazard_substance: {
    use: [
      "As a hazardous chemical it is subject to Chemicals Control Act controls such as labelling, handling standards, facility standards and inspections, and business permits or notifications. Importing it requires prior import notification.",
      "Substances with strong acute effects may also be designated accident preparedness substances, so check both lists in the Regulatory lists screen.",
    ],
    faq: [
      { q: "Did all former toxic substances become acute human hazard substances?", a: "The amended Act split the former toxic substances by hazard into acute human, chronic human and ecological hazard substances. Which group a given substance is in must be checked in the current notice." },
      { q: "Is it the same as the GHS acute toxicity category?", a: "No. The GHS classification is a property of the substance; this is a legal group designated on the basis of that hazard." },
    ],
    src: ["Chemicals Control Act (Korea), Articles 2 and 20", "Act on the Registration and Evaluation of Chemicals (Korea), Article 2"],
  },
  chronic_human_hazard_substance: {
    use: [
      "As a hazardous chemical it falls under the Chemicals Control Act and needs import notification before import.",
      "Facilities handling hazardous chemicals classified only as chronic human hazard substances are exempt from periodic inspection, but installation inspection, occasional inspection and self-inspection still apply.",
    ],
    faq: [
      { q: "If I use only chronic human hazard substances, am I free of inspections?", a: "Only periodic inspection is waived. Installation and occasional inspections and self-inspection at least once a week must be checked separately." },
      { q: "Are all carcinogens chronic human hazard substances?", a: "Substances with long-term effects such as carcinogenicity or reproductive toxicity are typical, but actual designation must be checked in the notice list." },
    ],
    src: ["Chemicals Control Act (Korea), Articles 20, 24 and 26"],
  },
  ecological_hazard_substance: {
    use: [
      "As a hazardous chemical it falls under the Chemicals Control Act and needs import notification before import. Write MSDS sections 12 (ecological information) and 13 (disposal) in line with the designation.",
      "The GHS aquatic hazard classification (GHS09) hints at designation, but actual designation is checked in the NCIS list in the Regulatory lists screen.",
    ],
    faq: [
      { q: "Is an ecological hazard substance safe for people?", a: "Not necessarily. The designation concerns environmental effects, so check human hazards separately in MSDS sections 2 and 11." },
      { q: "Must amounts leaving in wastewater be tracked?", a: "If it is a PRTR substance, the amounts moved off site as wastewater and the like are surveyed and reported every year." },
    ],
    src: ["Chemicals Control Act (Korea), Articles 2, 11 and 20"],
  },
  toxic_substance_former: {
    use: [
      "If an older MSDS section 15 or a trade document still says toxic substance, recheck it against the current groups (acute human, chronic human and ecological hazard substances) and correct it at the next MSDS update.",
      "The NCIS list of substances hazardous to humans or the environment in the ChemIP Regulatory lists screen follows the current groups.",
    ],
    faq: [
      { q: "Is an MSDS that says toxic substance wrong?", a: "It may predate the amendment. Check the current designation and correct the regulatory information in section 15." },
      { q: "Can the old toxic substances list still be used?", a: "Since the amendment, substances are designated and published as acute human, chronic human and ecological hazard substances, so use the current notice lists." },
    ],
    src: ["Chemicals Control Act (Korea), Article 2", "Act on the Registration and Evaluation of Chemicals (Korea), Articles 2 and 20"],
  },
  kchem_permit_substance: {
    use: [
      "To make, import or use an authorisation substance, obtain a permit in advance by submitting its use, risk, analysis of alternatives and feasibility, and substitution plan, among others. The permit carries conditions such as use and a limited period, and must be renewed within that period.",
      "Cases such as making or importing it entirely for export need a notification instead of a permit. Check the designation basis in the Korean legal basis panel on the substance page.",
    ],
    faq: [
      { q: "Is a permit needed for research use only?", a: "Chemicals made or imported for investigation or research, and those built into imported machines, among others, are outside the permit rule." },
      { q: "When is a permit granted?", a: "When the risk can be properly managed, when the socio-economic benefit outweighs the risk, or when no suitable substitute substance or technology exists." },
    ],
    src: ["Chemicals Control Act (Korea), Article 19", "Act on the Registration and Evaluation of Chemicals (Korea), Article 25"],
  },
  kchem_restricted_substance: {
    use: [
      "A restricted substance may not be handled for the restricted uses; making, importing, selling, storing or using it for other uses requires notification.",
      "Exporting a restricted substance for a restricted use needs export approval every year. Check the restricted uses and their basis in the NCIS restricted substances list of the ChemIP Regulatory lists screen.",
    ],
    faq: [
      { q: "How do restricted and prohibited substances differ?", a: "A restricted substance is banned only for specific uses; a prohibited substance is banned for all uses." },
      { q: "Is notification needed for use as a reagent?", a: "Cases set by presidential decree, such as test, research or inspection reagents, need no notification." },
    ],
    src: ["Chemicals Control Act (Korea), Articles 18 and 21", "Act on the Registration and Evaluation of Chemicals (Korea), Article 2"],
  },
  kchem_banned_substance: {
    use: [
      "No one may handle a prohibited substance. The only exceptions, with a permit, are making or importing it entirely for export and making, importing or selling it as a test, research or inspection reagent.",
      "Exporting it needs export approval every year. Check designation in the NCIS prohibited substances list of the ChemIP Regulatory lists screen and in the Korean legal basis panel on the substance page.",
    ],
    faq: [
      { q: "When is a substance designated as prohibited?", a: "When hazard review and risk assessment show a risk, when foreign governments or international bodies recognise a risk, or when international conventions ban or restrict it, among other cases. The name and planned timing are announced in advance." },
      { q: "What if I already hold raw material containing it?", a: "Handling itself is banned and storage counts as handling. Check the designation notice and its transitional rules, and agree on disposal with the competent authority." },
    ],
    src: ["Chemicals Control Act (Korea), Articles 2, 18 and 21", "Act on the Registration and Evaluation of Chemicals (Korea), Article 27"],
  },
  accident_prep_substance: {
    use: [
      "Anyone handling an accident preparedness substance follows the management standards set by ministerial ordinance, such as keeping records of outsiders' access. Handling facilities in laboratories are exempt.",
      "These substances have their own table in the Chemicals Control Act prescribed quantities, so compare the maximum quantity in the ChemIP Regulatory applicability checker to see whether a chemical accident prevention plan is needed.",
    ],
    faq: [
      { q: "Which substances are designated?", a: "They are chosen among substances with high flammability, explosiveness, reactivity or release potential, high acute toxicity, or harm shown by international bodies or conventions, among others." },
      { q: "Are accident preparedness substances hazardous chemicals?", a: "Yes. The Chemicals Control Act includes them among hazardous chemicals." },
    ],
    src: ["Chemicals Control Act (Korea), Articles 2, 39 and 40"],
  },
  chem_handling: {
    use: [
      "Most Chemicals Control Act duties fall on whoever handles the chemical, so a company that only imports, sells or stores it without using it should first check whether it is a handler.",
      "The hazardous chemical business types (manufacture, sale, storage, transport, use) follow these handling forms, so list every handling form per site when reviewing business permits or notifications.",
    ],
    faq: [
      { q: "Does storing in a warehouse count as handling?", a: "Yes. Storage is part of handling." },
      { q: "Does a company that only transports count?", a: "Transport is part of handling and there is a separate hazardous chemical transport business. Transport by aircraft, ship or rail is left out of the handling facility definition and the transport business." },
    ],
    src: ["Chemicals Control Act (Korea), Articles 2 and 27"],
  },
  handling_facility: {
    use: [
      "A hazardous chemical handling facility needs an installation inspection once built and periodic or occasional inspections in operation; a facility without a pass may not be used.",
      "The operator checks at least once a week for leaks from piping and valves, closure of containers, damage or corrosion of containers and the condition of transport equipment, and keeps the records for 5 years.",
      "The ChemIP Regulatory applicability checker shows in advance the periodic inspection interval and plan requirement for a quantity band.",
    ],
    faq: [
      { q: "Are some facilities exempt from periodic inspection?", a: "Facilities handling hazardous chemicals classified only as chronic human hazard substances and small facilities below the ordinance thresholds are exempt from some inspections. Laboratories and schools are exempt from installation, periodic and occasional inspections." },
      { q: "When is a safety diagnosis needed?", a: "When an inspection finds subsidence, cracking or corrosion that raises safety concerns, or when the period set by ordinance has passed since installation." },
    ],
    src: ["Chemicals Control Act (Korea), Articles 2, 24 and 26"],
  },
  hazchem_business_permit: {
    use: [
      "Those set by ministerial ordinance, such as operators that must submit a chemical accident prevention plan, file a permit application per site with the plan that received a conformity notice and the inspection report that passed, and obtain a permit per business type with the required facilities, equipment and technical staff.",
      "Among operators not subject to a permit, those set by ordinance file a business notification per site. The Chemicals Control Act part of the ChemIP Regulatory applicability checker also indicates permit or notification.",
    ],
    faq: [
      { q: "Does every hazardous chemical business need a permit?", a: "No. The current Act splits them: plan submitters and others need a business permit, and other operators set by ordinance file a business notification." },
      { q: "What if permitted details change?", a: "Important matters set by ordinance need a change permit; other matters need a change notification." },
      { q: "Who must the business appoint or train?", a: "Before starting, appoint a hazardous chemicals manager according to quantities handled and staff numbers, and have technical staff and managers take hazardous chemicals safety training." },
    ],
    src: ["Chemicals Control Act (Korea), Articles 27, 28, 32 and 33"],
  },
  accident_prevention_plan: {
    use: [
      "Anyone who will install and operate a hazardous chemical handling facility writes and submits the plan beforehand and keeps it on site once it receives a conformity notice. Laboratories, schools and low-impact facilities meeting the ordinance criteria are excluded.",
      "The plan covers the chemical list and hazards, off-site impact, process safety information, training and drills, emergency contacts, release scenarios, people and environment within the impact zone, and residents' evacuation, among others.",
      "Use the ChemIP Regulatory applicability checker to see the prescribed-quantity band (group 1 or 2) and the Gaussian plume dispersion calculator to estimate concentrations for a release scenario.",
    ],
    faq: [
      { q: "When must the plan be resubmitted?", a: "Submit a revised plan when quantities or capacity increase or a new facility is installed, or when important matters such as the chemicals, concentration, form or facility location change. Major handling facilities resubmit every 5 years." },
      { q: "How does it relate to the off-site impact assessment and risk management plan?", a: "The chemical accident prevention plan merged those two documents into one." },
    ],
    src: ["Chemicals Control Act (Korea), Article 23"],
  },
  chemical_accident: {
    use: [
      "When an accident happens or threatens, the handler immediately takes emergency measures under the chemical accident prevention plan and stops the facility if the accident is serious and urgent.",
      "Report the accident at once to the local government, regional environmental office, police, fire service or regional labor office; this report also counts as the report under the disaster safety act.",
      "The ChemIP Incident feed and the accident cases on the substance page help find domestic and overseas accidents with the same chemical for scenarios and training.",
    ],
    faq: [
      { q: "Must a small leak be reported?", a: "A chemical accident covers any situation in which a chemical is released or leaks to people or the environment, so when in doubt it is safer to report first." },
      { q: "Which authority do I report to?", a: "Any one of the local government, regional environmental office, national police, fire service or regional labor office." },
    ],
    src: ["Chemicals Control Act (Korea), Articles 2 and 43"],
  },
  prtr: {
    use: [
      "A site in a surveyed industry that holds an air or water discharge facility permit or notification and makes or uses a surveyed chemical at 1 tonne a year or more (group I) or 10 tonnes a year or more (group II) prepares the survey form from the previous year's data and submits it to the regional environmental office by 30 April each year.",
      "Releases are estimated by direct measurement, mass balance, emission factors or engineering calculation. Storage tank losses can be estimated in advance with the ChemIP Storage tank losses calculator.",
      "Published releases and transfers can be seen in the ChemIP Facility map and the handling-sites panel on the substance page.",
    ],
    faq: [
      { q: "Do waste treatment companies also file by 30 April?", a: "Waste treatment operators may defer filing to 31 August each year, for waste entrusted to them only." },
      { q: "Do components of mixtures count?", a: "The surveyed chemicals list sets a content range for each substance, so components present above it are counted by their amount." },
    ],
    src: ["Chemicals Control Act (Korea), Article 11", "PRTR Survey Notice (Korea), Articles 3, 10 and 12", "kr_lists/KR_CHEM_PRTR.json"],
  },
  release_transfer: {
    use: [
      "The PRTR survey form separates releases to air, water and land from transfers off site as waste or wastewater.",
      "Transfers are best checked against treatment records (waste hand-over slips and the like), so collect the year's records per substance. Published releases and transfers appear in the ChemIP Facility map.",
    ],
    faq: [
      { q: "Is wastewater sent to an off-site treatment plant a release or a transfer?", a: "Wastewater moved off site for treatment is a transfer. What goes from the site directly into water is a release." },
      { q: "How are releases calculated?", a: "By direct measurement, mass balance, emission factors or engineering calculation." },
    ],
    src: ["PRTR Survey Notice (Korea), Article 10"],
  },

  // -- OSH Act new chemicals --
  new_chemical_osh_review: {
    use: [
      "Submit the hazard and risk investigation report to the labor minister 30 days before the planned manufacture or import of a new chemical (14 days for 100 kg to under 1 tonne a year). Registration under K-REACH counts as submission.",
      "Elements, naturally occurring substances, medicines, cosmetic ingredients, pesticides and other chemicals listed in the Enforcement Decree are outside the investigation.",
    ],
    faq: [
      { q: "Is a report needed for small imports?", a: "Below 100 kg a year, a confirmation from the labor minister can waive the report, valid for 1 year. If imports reach that amount, submit the report within 30 days." },
      { q: "What other exemptions exist?", a: "With a confirmation: test and research use, manufacture or import of up to 10 tonnes a year entirely for export, and polymers made only of non-new chemicals listed in the notice. Imports of finished consumer products may also be exempt if they meet the conditions." },
    ],
    src: ["Occupational Safety and Health Act (Korea), Article 108", "Enforcement Decree of the OSH Act (Korea), Article 85", "Enforcement Rule of the OSH Act (Korea), Articles 147, 148, 149 and 150"],
  },

  // -- International conventions --
  rotterdam_convention: {
    use: [
      "In Korea, exporting a restricted substance (for a restricted use) or a prohibited substance needs export approval every year, and exporters of Rotterdam Convention Annex III substances follow the published compliance rules.",
      "Pesticides need a separate convention export approval under the Pesticide Control Act. Check the NCIS Rotterdam Convention substances and the Annex III pesticides lists in the ChemIP Regulatory lists screen.",
    ],
    faq: [
      { q: "Does PIC matter to an importer buying from the EU?", a: "The EU exporter files an export notification under the EU PIC Regulation, so a Korean importer who confirms the notification reference number with the EU supplier will find customs and document checks easier." },
      { q: "Does convention listing ban exports?", a: "No. It is a procedure of prior notification and the importing country's decision. Check whether the importing country refused the import or set conditions." },
    ],
    src: ["Chemicals Control Act (Korea), Article 21", "kr_lists/KR_PESTICIDE_PIC_ANNEX3.json (Pesticide Import/Export Notice)", "intl_lists/EU_PIC_ANNEX_I_PART1.json (Regulation (EU) No 649/2012)"],
  },
  stockholm_convention: {
    use: [
      "In Korea the POPs Control Act lists the convention substances: Annex A substances may not be made, exported, imported or used, and Annex B substances and mercury may be handled only for the uses the convention allows, among others.",
      "The EU POPs Regulation covers substances, mixtures and articles alike, so check exports for POPs content. See the POPs list in the ChemIP Regulatory lists screen and the International regulation section on the substance page.",
    ],
    faq: [
      { q: "Does a trace impurity in a product count?", a: "The Korean notice excludes Annex A and B substances present in trace amounts as unintentional impurities or by-products, but short-chain chlorinated paraffins count at 1 % or more in a mixture." },
      { q: "Is there a procedure for exports under an allowed use?", a: "Each export under a specific exemption or allowed use needs export approval." },
    ],
    src: ["kr_lists/KR_POPS_SUBSTANCES.json (POPs Control Act, Article 13)", "intl_lists/EU_POPS_2019_1021.json"],
  },
  montreal_protocol: {
    use: [
      "In Korea the Ozone Layer Protection Act lists the controlled substances, and making them needs a manufacturing permit, importing them an import permit and exporting them an export approval.",
      "Sites handling refrigerants, blowing agents or cleaning solvents should check the raw materials' CAS numbers against the controlled substances list in the ChemIP Regulatory lists screen, and review the GHS classification and regulation of alternatives as well.",
    ],
    faq: [
      { q: "Are HFCs controlled too?", a: "The Kigali Amendment added HFCs to the phase-down, and the Korean list includes hydrofluorocarbons as class 2 controlled substances." },
      { q: "Is there a charge on manufacture or import?", a: "The Korean Act sets a charge on manufacture and import of controlled substances, so check the articles cited in the list." },
    ],
    src: ["kr_lists/KR_OZONE_CONTROLLED_SUBSTANCES.json (Ozone Layer Protection Act)"],
  },

  // -- Overseas rules --
  clp: {
    use: [
      "SDSs and labels for substances and mixtures exported to the EU are prepared by the EU importer on the basis of CLP classification, so first compare it with the Korean MSDS classification.",
      "A substance with a harmonised classification in Annex VI must use it, and other hazards are self-classified. The ChemIP Mixture GHS classification screen uses Annex VI data as a source of component classifications.",
    ],
    faq: [
      { q: "Can the CLP classification differ from the Korean MSDS?", a: "Yes, because the hazard classes and categories adopted, the GHS revision and the harmonised lists differ." },
      { q: "Does the UK use EU CLP as is?", a: "The UK runs GB CLP and its own GB mandatory classification list (MCL), which can differ from EU harmonised classifications." },
    ],
    src: ["Regulation (EC) No 1272/2008", "intl_lists/GB_CLP_MCL.json"],
  },
  ec_number: {
    use: [
      "When an EU importer or customer asks for the EC number on SDS or REACH documents, check it against the CAS number before writing it.",
      "When data are available, the REACH registration entry on the ChemIP substance page shows the EC number, active registrations and tonnage band together.",
    ],
    faq: [
      { q: "Do EC and CAS numbers match one to one?", a: "Not always. One EC number can link to several CAS numbers and vice versa, so confirm by substance identity (composition, isomers)." },
      { q: "Does an EC number mean the substance is REACH registered?", a: "No. It is only an identifier; check the ECHA registration status separately." },
    ],
  },
  tsca: {
    use: [
      "For chemicals exported to the US, the US importer files a TSCA certification at customs, so first check that the substance is ACTIVE on the TSCA Inventory.",
      "If it is not on the Inventory it is a new chemical, needing a PMN 90 days before import or an exemption. The International regulation section on the ChemIP substance page shows the TSCA listing status.",
    ],
    faq: [
      { q: "Can an INACTIVE substance be imported?", a: "Yes, but an activation notice (NOA Form B) is due within 90 days of the (resumed) import." },
      { q: "What is a TSCA 12(b) notification when importing from the US?", a: "It is a notice the US exporter gives EPA when exporting the substance. The Korean importer has no duty, but it means the substance is regulated in the US." },
    ],
    src: ["intl_lists/US_TSCA_INVENTORY.json", "intl_lists/US_TSCA_12B_EXPORT_NOTIFICATION.json"],
  },
  osha_hcs: {
    use: [
      "For products exported to the US, the US importer or distributor must have an SDS and label that meet the HCS, so check with the US customer whether the Korean MSDS can be used as is.",
      "The HCS adopted the GHS, but the revision adopted and detailed requirements can differ from the Korean notice, so compare the classification and label elements and note the differences.",
    ],
    faq: [
      { q: "Does translating the Korean MSDS into English give a US SDS?", a: "Translation alone may not be enough. Classification criteria, required content and responsible parties differ, so review it against the HCS." },
      { q: "Was the HCS revised again in 2024?", a: "Yes. The 2024 revision aligned it with a more recent GHS revision, so check that existing SDSs and labels meet the revised requirements." },
    ],
    src: ["29 CFR 1910.1200"],
  },

  // -- Transport --
  transport_un_number: {
    use: [
      "Write it in MSDS section 14 (transport information); the Chemicals Control Act label for hazardous chemicals also carries the UN number.",
      "For goods shipped by sea, the Regulations, permits & trade tab on the ChemIP substance page shows the UN number, class and packing group from the Korean ship dangerous goods list.",
    ],
    faq: [
      { q: "How do UN and CAS numbers differ?", a: "A CAS number identifies one substance; a UN number belongs to a dangerous good or group of goods in transport. Several substances may share one UN number such as an N.O.S. entry." },
      { q: "How is a UN number chosen for a mixture?", a: "Find the entry from the mixture's transport classification; if there is no named entry, use an N.O.S. entry with the technical name added." },
    ],
    src: ["Chemicals Control Act (Korea), Article 16", "GHS/MSDS Notice (Korea), Article 10", "kr_lists/KR_TRANSPORT_SHIP_DGL.json (Ship Dangerous Goods Notice, Annex 1)"],
  },
  transport_shipping_name: {
    use: [
      "MSDS section 14 and transport documents carry the proper shipping name from the dangerous goods list, with the UN number, not the product name.",
      "When an N.O.S. entry is used, add the technical name of the main components that determine the hazard. Names in the Korean ship dangerous goods list are shown in the Regulations, permits & trade tab.",
    ],
    faq: [
      { q: "Can the trade name be used as the shipping name?", a: "No. The proper shipping name is the official name paired with the UN number in the dangerous goods list." },
      { q: "Why can one substance have several shipping names?", a: "Entries can be split by concentration or state (solution, solid and so on), so choose the one that matches how it is actually shipped." },
    ],
    src: ["UN Recommendations on the Transport of Dangerous Goods, Model Regulations"],
  },
  transport_packing_group: {
    use: [
      "Write the packing group in MSDS section 14 and use transport packaging approved for that group or a higher one.",
      "The ship dangerous goods list in the ChemIP Regulations, permits & trade tab shows each substance's class and packing group.",
    ],
    faq: [
      { q: "Are there dangerous goods without a packing group?", a: "Yes. Some classes, such as gases, have no packing group, so check that column in the list." },
      { q: "Are the packing group and the GHS category the same criteria?", a: "No. Transport and GHS classifications are separate systems, so check each and write them separately in MSDS sections 2 and 14." },
    ],
    src: ["UN Recommendations on the Transport of Dangerous Goods, Model Regulations", "kr_lists/KR_TRANSPORT_SHIP_DGL.json"],
  },

  // -- Storage tank evaporative losses (AP-42 7.1) --
  tank_total_loss: {
    use: [
      "Estimate a fixed-roof tank's annual vapor emissions as a reference for PRTR release estimates, air emission facility reviews and decisions on vapor recovery.",
      "The ChemIP Storage tank losses calculator computes standing and working losses separately with the AP-42 Section 7.1 equations and adds them. The defaults are the inputs of AP-42 7.1.7 Example 1.",
    ],
    faq: [
      { q: "Can the result be reported as the legal release figure?", a: "The calculator is for estimation reference. For reporting, check that the method and factors follow the notice and survey guidance." },
      { q: "Which loss is larger?", a: "It depends on the tank and operation. High throughput and turnovers make working loss larger; large daily temperature swings, strong sun and little level change make standing loss larger." },
    ],
    src: ["US EPA AP-42 7.1 (calc_tank_losses.jsx)", "PRTR Survey Notice (Korea), Article 10"],
  },
  standing_loss: {
    use: [
      "It is the main source for storage tanks with little level change, so compare it when weighing measures such as lighter paint or breather vent settings.",
      "The ChemIP calculator takes standing loss as 365 days x vapor space volume x vapor density x expansion factor K_E x saturation factor K_S.",
    ],
    faq: [
      { q: "Do buried horizontal tanks have standing loss?", a: "The ChemIP calculator sets it to zero for buried horizontal tanks, since underground they see almost no daily temperature swing or sun." },
      { q: "How can standing loss be reduced?", a: "Painting the surface a lighter color to absorb less sun and widening the breather vent pressure and vacuum settings both show up directly in the calculation." },
    ],
    src: ["US EPA AP-42 7.1 (calc_tank_losses.jsx)"],
  },
  working_loss: {
    use: [
      "It is the key figure for tanks filled often, and is used to compare vapor balancing or changes in the filling method.",
      "The ChemIP calculator multiplies annual throughput, the turnover factor K_N, vapor density and the breather vent correction K_B to get working loss.",
    ],
    faq: [
      { q: "Does emptying cause working loss too?", a: "This calculator's working loss counts the vapor pushed out as the level rises during filling. When the level falls during emptying, air flows in, so nothing is added to this term." },
      { q: "Does loss rise in proportion to turnovers?", a: "Above 36 turnovers a year K_N drops below 1, so the loss rises less than in direct proportion to throughput." },
    ],
    src: ["US EPA AP-42 7.1 (calc_tank_losses.jsx)"],
  },
  tank_throughput: {
    use: [
      "It is an input to working loss, so total the volume filled over a year from receipt records or level logs.",
      "The same throughput gives different turnovers in tanks of different sizes, which changes the working loss factor, so enter it together with the tank dimensions.",
    ],
    faq: [
      { q: "What if filling and emptying happen at the same time?", a: "Working loss is based on the volume by which the level rises, so with simultaneous filling and emptying a throughput-based figure overstates it. If level records exist, the actual rise is better." },
      { q: "Which units are used?", a: "The calculator takes SI units and converts them to AP-42 units internally. Check the unit selector next to each field." },
    ],
    src: ["US EPA AP-42 7.1 (calc_tank_losses.jsx)"],
  },
  tank_turnovers: {
    use: [
      "Turnovers set the working loss factor K_N, so check them when looking at emissions from tanks filled often.",
      "Above 36 turnovers the ChemIP calculator uses K_N = (180 + N)/(6N) and says so in a notice.",
    ],
    faq: [
      { q: "What is K_N at 36 turnovers or fewer?", a: "It is 1." },
      { q: "Does a bigger tank emit less?", a: "For the same throughput a bigger tank has fewer turnovers, but its larger vapor space can raise standing loss, so compare both losses." },
    ],
    src: ["US EPA AP-42 7.1 (calc_tank_losses.jsx)"],
  },
  vapor_expansion_factor: {
    use: [
      "This factor drives standing loss and explains how daily temperature swings, sun and breather vent settings affect the loss.",
      "The ChemIP calculator derives K_E from the vapor space temperature and vapor pressure swings and the breather vent pressure range, and keeps it between 0 and 1.",
    ],
    faq: [
      { q: "What does the notice that K_E was set to 1 mean?", a: "The calculated value was 1 or more, so the whole vapor space is treated as expelled. Check that the inputs are realistic." },
      { q: "How can K_E be reduced?", a: "Absorbing less sun and widening the breather vent settings both make it smaller." },
    ],
    src: ["US EPA AP-42 7.1 (calc_tank_losses.jsx)"],
  },
  vapor_saturation_factor: {
    use: [
      "The less saturated the vapor space, the lower the concentration of vented vapor, so this factor corrects standing loss.",
      "The ChemIP calculator uses K_S = 1/(1 + 0.053 x vapor pressure x vapor space height), with vapor pressure in psia and height in ft.",
    ],
    faq: [
      { q: "Why is K_S smaller for high vapor pressure liquids?", a: "By the form of the equation, higher vapor pressure and a taller vapor space make K_S smaller. Vapor density rises, though, so standing loss itself usually grows." },
      { q: "What happens to K_S at a low liquid level?", a: "The vapor space gets taller, so K_S falls, but the larger vapor space volume can still raise the total loss." },
    ],
    src: ["US EPA AP-42 7.1 (calc_tank_losses.jsx)"],
  },
  breather_vent: {
    use: [
      "Use it to compare how much standing and working losses fall when the breather vent settings are changed.",
      "When the vent is a pressure/vacuum valve set beyond plus or minus 0.03 psig, the ChemIP calculator computes the breather vent correction K_B for working loss.",
    ],
    faq: [
      { q: "Is a higher setting always better?", a: "Emissions fall, but the settings must stay within the tank's design pressure and vacuum limits; decide them together with the tank design and emergency venting review." },
      { q: "How is an open-vent tank calculated?", a: "Choose Open vent / not vapor-tight in the calculator; the breather vent pressure range is then taken as zero and no K_B correction is applied." },
    ],
    src: ["US EPA AP-42 7.1 (calc_tank_losses.jsx)"],
  },
  solar_absorptance: {
    use: [
      "Use it to calculate how much repainting a tank cuts losses; lighter colors such as white have lower values and lower losses.",
      "Pick the value by paint color and condition from AP-42 Table 7.1-6.",
    ],
    faq: [
      { q: "Does aged paint change the value?", a: "The same color absorbs differently depending on paint condition, so choose the value that matches the actual condition." },
      { q: "What if the roof and shell colors differ?", a: "For vertical tanks the calculator takes roof and shell absorptance separately, so enter each." },
    ],
    src: ["US EPA AP-42 7.1, Table 7.1-6"],
  },
  solar_insolation: {
    use: [
      "Enter the annual average daily insolation from local weather data to estimate tank surface and liquid temperatures. When the location changes, change this first.",
      "Together with solar absorptance it feeds the vapor space temperature swing, so it matters most for tanks with large standing losses.",
    ],
    faq: [
      { q: "Which data should be entered?", a: "The annual average of the daily solar energy received by a horizontal surface, in the unit chosen in the calculator." },
      { q: "Can the default be used?", a: "The default is the input of the AP-42 example (Denver), so replace it with the value for the actual site." },
    ],
    src: ["US EPA AP-42 7.1 (calc_tank_losses.jsx)"],
  },
  ambient_daily_range: {
    use: [
      "The gap between daily maximum and minimum temperature sets the vapor space temperature swing and the standing loss, so enter the annual averages for the site.",
      "Sites with large daily swings have larger breathing losses. When calculating for another location, change the insolation and atmospheric pressure to that location's values along with the temperatures.",
    ],
    faq: [
      { q: "Can a single day's values be used instead of annual averages?", a: "The calculator gives annual losses from annual average conditions, so a single day's values cannot be read as an annual figure." },
      { q: "Where do the data come from?", a: "Use the climate normals (averages of daily maximum and minimum temperature) of the nearest weather station." },
    ],
    src: ["US EPA AP-42 7.1 (calc_tank_losses.jsx)"],
  },
};

Object.assign(window, { GLOSSARY_GUIDE_REG_EN });
