// Glossary practice notes · abbr — "In practice" (use), FAQ (faq) and sources (src) per term key. English.
// Same keys as glossary_guide_abbr.jsx. Shape: header comment of glossary_guide_registry.jsx. No Hangul in this file.
// Same facts as the Korean file; array lengths match it item by item (test_lang pairs the two files).

const GLOSSARY_GUIDE_ABBR_EN = {
  cas: {
    use: [
      "Searching by CAS number in the ChemIP Search screen finds the same substance whatever name is used, and the Regulations, permits & trade tab on the substance page needs a CAS number to look up regulations.",
      "Most Korean and overseas regulatory lists link substances by CAS, so collecting the CAS number of each component in MSDS section 3 first speeds up chemical identification and import or export paperwork.",
    ],
    faq: [
      { q: "If a CAS search finds nothing, is the substance unregulated?", a: "Some lists name a group such as \"... compounds\" rather than single CAS numbers, so a substance can fall under a group entry even when its CAS is not found." },
      { q: "Do salts and hydrates share the same CAS number?", a: "They usually have different CAS numbers. Check by name which form a list covers." },
      { q: "How do I search for a mixture by CAS?", a: "A mixture usually has no CAS number of its own, so search the CAS number of each component in MSDS section 3 one by one." },
    ],
  },
  comptox: {
    use: [
      "The US part of the Regulation tab on the ChemIP substance page shows EPA CompTox toxicity and exposure information, or a direct link to the CompTox dashboard when the data cannot be loaded.",
      "Tell measured values from predicted ones and use them as a reference when writing or reviewing MSDS sections 9 and 11.",
    ],
    faq: [
      { q: "Can CompTox data be used commercially?", a: "EPA states that the data are free of copyright restrictions and fully available for commercial and non-commercial use." },
      { q: "If CompTox and the MSDS give different values, which do I trust?", a: "Compare the sources and test conditions. If one is a prediction, prefer a reliable measured value." },
    ],
    src: ["sources_data.jsx (EPA CompTox Chemicals Dashboard)"],
  },
  echa: {
    use: [
      "ChemIP shows ECHA's CLP Annex VI harmonised classifications, REACH registration status, the SVHC Candidate List and the Annex XIV (authorisation) and Annex XVII (restriction) lists in the Regulation tab and International regulation section of the substance page and in the Regulatory lists screen.",
      "Use it as the starting point for checking registration, Candidate List status and restriction conditions before exporting to the EU.",
    ],
    faq: [
      { q: "Can ECHA data be quoted in a report?", a: "The ECHA legal notice allows reproduction and distribution provided ECHA is acknowledged as the source and the meaning is not changed. Copying the whole or a substantial part of a database, or collecting it automatically, needs prior written permission." },
      { q: "If a substance is not on an ECHA list, is it unregulated in the EU?", a: "No. Other EU laws, such as the POPs and PIC Regulations, also apply, so check every EU entry in the International regulation section." },
    ],
    src: ["sources_data.jsx (ECHA Legal Notice 5.1.1)"],
  },
  ghs: {
    use: [
      "Korean MSDSs and labels and the Chemicals Control Act hazardous chemical label all use the GHS label elements (pictograms, signal word, hazard statements, precautionary statements).",
      "In ChemIP, MSDS section 2 on the substance page, the GHS label maker and the Mixture GHS classification screen deal with GHS classification and labels.",
    ],
    faq: [
      { q: "Is the GHS the same in every country?", a: "Countries pick the hazard classes and categories they need when adopting the GHS, so the classes adopted and the revision used can differ between countries." },
      { q: "If a GHS classification applies, do I need an MSDS?", a: "Anyone who will manufacture or import a chemical or mixture meeting the OSH Act classification criteria must write and submit an MSDS." },
    ],
    src: ["Occupational Safety and Health Act (Korea), Article 110", "Chemicals Control Act (Korea), Article 16"],
  },
  k_reach: {
    use: [
      "When chemicals are made or imported in Korea, this Act decides registration or notification, hazard review and risk assessment, designation of authorisation, restricted and prohibited substances, and notification of priority control substances in products.",
      "Check the articles in the NCIS lists of the ChemIP Regulatory lists screen and the Korean legal basis panel on the substance page, and read the current text in the Korean law texts screen.",
    ],
    faq: [
      { q: "How do REACH and K-REACH differ?", a: "Both start registration at 1 tonne a year, but K-REACH also requires prior notification of new chemicals below 1 tonne, and existing chemicals may use prior notification during the grace periods for their tonnage band. An EU registration does not replace the Korean duty." },
      { q: "How are K-REACH and the Chemicals Control Act divided?", a: "K-REACH covers registration, evaluation and designation of hazardous substances; the Chemicals Control Act covers handling, facilities, businesses and accidents for the designated substances. The Chemicals Control Act takes its substance definitions from K-REACH." },
      { q: "Can a foreign manufacturer register in Korea itself?", a: "It may appoint a qualified person to register or notify in place of the importer." },
    ],
    src: ["Act on the Registration and Evaluation of Chemicals (Korea), Articles 10 and 38", "Chemicals Control Act (Korea), Article 2"],
  },
  kipris: {
    use: [
      "The Patents tab on the ChemIP substance page and the Patent search view look up Korean patents in KIPRIS by substance name.",
      "Under the KIPRIS Plus terms, showing search results on a public screen needs agreement and permission from the Korea Institute of Patent Information, so depending on the operator setting only a View in KIPRIS link may appear instead of the result list.",
    ],
    faq: [
      { q: "Can search results be downloaded and redistributed?", a: "The terms forbid giving the original information to third parties, reselling it, and copying, processing or distributing it beyond the service purpose. Fair use allowed by copyright law is the exception." },
      { q: "Can overseas patents be found too?", a: "The Related patents section of the same Patents tab shows published patents from national offices by jurisdiction." },
    ],
    src: ["sources_data.jsx (KIPRIS Plus terms, Article 19)"],
  },
  kischem: {
    use: [
      "The Korean regulation and classification part beside the Regulation tab on the ChemIP substance page shows the number of KISCHEM exposure and emergency records together with the Korean classification.",
      "PRTR release and transfer data from the same provider (National Institute of Chemical Safety) feed the Facility map.",
    ],
    faq: [
      { q: "Who provides KISCHEM data?", a: "The National Institute of Chemical Safety, through the Korean public data portal; the portal's licence scope is unrestricted." },
      { q: "How are KISCHEM and NCIS used differently?", a: "In ChemIP, KISCHEM supplies substance safety information and PRTR data, while NCIS supplies Korean legal classification lists such as existing chemicals, substances hazardous to humans or the environment, and restricted, prohibited and accident preparedness substances." },
    ],
    src: ["sources_data.jsx (National Institute of Chemical Safety public data)"],
  },
  kosha: {
    use: [
      "The 16 sections in the ChemIP MSDS tab come from KOSHA MSDS data, and the KOSHA original link opens KOSHA's own record. The Guides tab suggests matching KOSHA GUIDE technical guidelines for the substance.",
      "KOSHA is also where MSDSs are submitted: before manufacture or import, through the MSDS system KOSHA runs, which also takes applications for alternative-data (trade secret) approval.",
    ],
    faq: [
      { q: "Can a KOSHA MSDS be used as our own MSDS?", a: "KOSHA states that the chemical information it provides is only a reference for writing and reviewing MSDSs, and that writing and providing the MSDS is the manufacturer's or importer's duty." },
      { q: "How do I submit if the KOSHA system is down?", a: "If the system is not working normally or cannot be used for an unavoidable reason, the MSDS may be submitted on an electronic medium in person or by post." },
    ],
    src: ["Enforcement Rule of the OSH Act (Korea), Article 157", "sources_data.jsx (KOSHA MSDS OpenAPI notice)"],
  },
  kotra: {
    use: [
      "The Market tab on the ChemIP substance page and the Trade intelligence view show KOTRA overseas market news about the substance, and the side panel of the Regulation tab shows KOTRA REACH material.",
      "Use it for a first look at the partner country's import regulations and market before exporting; confirm regulatory decisions against that country's legal texts.",
    ],
    faq: [
      { q: "Can KOTRA news be copied into internal documents?", a: "Overseas market news and import regulation items are under KOGL Type 4 (attribution, no commercial use, no changes), so they may be used only non-commercially and without summarising, translating or editing." },
      { q: "Why are NAVER results shown separately?", a: "The NAVER search API terms require results to be shown unaltered and on their own, so they are not mixed with the KOTRA list." },
    ],
    src: ["sources_data.jsx (KOTRA public data terms)"],
  },
  mfds: {
    use: [
      "The Drug evidence view in the ChemIP Search screen finds MFDS drug approval and e-drug information together with US FDA labels and PubMed literature.",
      "Medicines and quasi-drugs often fall outside chemical regulations or under different scopes, so first decide which law governs the raw material.",
    ],
    faq: [
      { q: "Are drug ingredients subject to chemical regulations?", a: "It depends on use and form. For example, the OSH Act Enforcement Decree excludes medicines and quasi-drugs under the Pharmaceutical Affairs Act from the new chemical hazard and risk investigation, but other laws must be checked separately." },
      { q: "Can MFDS data be used commercially?", a: "The approval and e-drug datasets ChemIP uses have an unrestricted licence scope on the public data portal." },
    ],
    src: ["Enforcement Decree of the OSH Act (Korea), Article 85", "sources_data.jsx (Ministry of Food and Drug Safety public data)"],
  },
  naver: {
    use: [
      "The ChemIP Trade intelligence view shows NAVER news search results in their own block, apart from the KOTRA list, as received and with links to the originals.",
      "Use it for a first scan of market trends or accident news; confirm regulatory decisions in legal texts and official sources.",
    ],
    faq: [
      { q: "Can search results be saved for later?", a: "The NAVER API terms restrict copying, storing and caching. ChemIP's temporary storage is for service continuity and lasts at most 21 days." },
      { q: "Who holds the copyright of the articles?", a: "Each news outlet. The screen marks them as NAVER search results and links to the originals." },
    ],
    src: ["sources_data.jsx (NAVER Developers API terms)"],
  },
  ncis: {
    use: [
      "Check Korean legal classifications in the NCIS lists of the ChemIP Regulatory lists screen (existing chemicals, substances hazardous to humans or the environment, priority control, restricted, prohibited and accident preparedness substances, POPs, Rotterdam Convention substances and others) and in the Korean regulation and classification part of the substance page.",
      "Each list carries the K-REACH or Chemicals Control Act article and a summary of the duty, so it is the starting point for chemical identification, import notification and business permit reviews.",
    ],
    faq: [
      { q: "Where do NCIS data come from?", a: "From the Korea Environment Corporation chemical information service on the public data portal (NCIS data of the National Institute of Environmental Research); the portal's licence scope is unrestricted." },
      { q: "What if the NCIS classification differs from MSDS section 15?", a: "The current designation is what counts. Correct the regulatory information in section 15 to the current classification when the MSDS is updated." },
    ],
    src: ["sources_data.jsx (Korea Environment Corporation chemical information service)"],
  },
  niosh: {
    use: [
      "The Regulation tab on the ChemIP substance page shows NIOSH Pocket Guide recommended exposure limits (REL) and IDLH values as US information.",
      "Use IDLH when reviewing emergency response and respirator selection, and REL as a reference to compare with Korean exposure limits.",
    ],
    faq: [
      { q: "Can a NIOSH REL be used as the Korean legal exposure limit?", a: "No. Korean exposure limits follow the labor ministry notice on exposure limits for chemical and physical agents. The REL is a US recommendation." },
      { q: "What must be stated when using NIOSH data?", a: "Name CDC/NIOSH as the source and avoid any suggestion of endorsement by CDC or the US government." },
    ],
    src: ["Exposure Limits Notice (Korea)", "sources_data.jsx (CDC Using CDC Materials)"],
  },
  openfda: {
    use: [
      "The ChemIP Drug evidence view shows US FDA drug labels together with MFDS approval information and PubMed literature.",
      "Use it to compare warnings and directions on US labels with the Korean approval for the same ingredient.",
    ],
    faq: [
      { q: "Can openFDA data be used commercially?", a: "Unless marked otherwise, they are in the public domain (CC0 1.0) and can be used without permission." },
      { q: "Why does the total differ from what is shown?", a: "The screen shows the total number of hits and the number displayed separately." },
    ],
    src: ["sources_data.jsx (openFDA Terms of Service)"],
  },
  pubchem: {
    use: [
      "The structure drawing in the ChemIP substance header (when no pre-drawn structure exists) and the SMILES in Structure search come from PubChem.",
      "The Find the same structure in PubChem link opens PubChem's structure search in a new window to check synonyms and properties.",
    ],
    faq: [
      { q: "Can PubChem's GHS classification go straight into an MSDS?", a: "PubChem gathers classifications from several bodies, so different classifications may appear side by side. A Korean MSDS must be judged again against the Korean criteria." },
      { q: "How do a PubChem CID and a CAS number differ?", a: "A CID is PubChem's own compound number; a CAS number is assigned by a separate body. Most regulatory lists are searched by CAS." },
    ],
    src: ["struct_labels.jsx", "chem_header_core.jsx"],
  },
  pubmed: {
    use: [
      "The ChemIP Drug evidence view finds biomedical abstracts for an ingredient and opens the PubMed page through the PMID link.",
      "Find toxicity and exposure literature to cite in MSDS section 11 or to support risk reviews.",
    ],
    faq: [
      { q: "Can abstracts be copied as they are?", a: "The US National Library of Medicine claims no copyright in abstracts, but publishers or authors may, so use them within the limits of quotation." },
      { q: "Why are there more hits than shown?", a: "The screen shows the total number of hits and the number displayed separately." },
    ],
    src: ["sources_data.jsx (NCBI Policies)"],
  },
  reach: {
    use: [
      "Making or importing a substance into the EU at 1 tonne a year or more requires registration by the EU manufacturer or importer, or by an EU only representative appointed by the Korean manufacturer; without registration it cannot be placed on the market.",
      "Check registration status, SVHC Candidate List status and Annex XIV or XVII listing in the REACH panel of the Regulation tab and the EU entries of the International regulation section on the ChemIP substance page.",
    ],
    faq: [
      { q: "If the list says registered, is our export registered too?", a: "No. It only means someone registered the substance; each importer or only representative needs its own registration (joining the joint submission)." },
      { q: "Can a Korean company register in the EU directly?", a: "A manufacturer outside the EU can appoint an only representative in the EU to register." },
      { q: "Can an Annex XVII restricted substance be exported?", a: "If it does not meet the entry's conditions (concentration, use, product type) it cannot be placed on the EU market. Give the EU importer test reports or content evidence showing the conditions are met." },
    ],
    src: ["intl_lists/EU_REACH_REGISTERED.json (REACH Articles 5, 6 and 8)", "intl_lists/EU_REACH_ANNEX_XVII.json (REACH Article 67)"],
  },
  svhc: {
    use: [
      "Substances and mixtures containing a Candidate List substance need an SDS; articles containing more than 0.1 % w/w need information passed down the supply chain and an answer to consumer requests within 45 days. Above 1 tonne a year, notification to ECHA and a SCIP notification under the Waste Framework Directive are also needed.",
      "The duty holder is the EU importer or only representative, so the Korean exporter gives content information and SDSs to the EU importer. Check status in the International regulation section and the EU SVHC Candidate List in the ChemIP Regulatory lists screen.",
    ],
    faq: [
      { q: "Does an SVHC ban exports to the EU?", a: "Listing on the Candidate List alone brings information and notification duties, not a ban. Once in Annex XIV (authorisation), each use needs authorisation after the sunset date." },
      { q: "Is it the same as a Korean priority control substance?", a: "The idea is similar, but requirements and procedures differ, so check K-REACH Article 32 separately for products sold in Korea." },
    ],
    src: ["intl_lists/EU_REACH_SVHC_CANDIDATE.json (REACH Articles 7(2), 31 and 33; Directive 2008/98/EC Article 9(1)(i))", "intl_lists/EU_REACH_ANNEX_XIV.json"],
  },
  uspto: {
    use: [
      "The Related patents section of the Patents tab on the ChemIP substance page shows published patents from several countries, including the US, by jurisdiction and year.",
      "Use it for a first look at substance and use patents before exporting to the US.",
    ],
    faq: [
      { q: "Can search results alone decide infringement?", a: "No. The mapping links patents automatically by substance name and CAS and may include false hits, so check the claims and legal status and get an expert review." },
      { q: "Where are Korean patents shown?", a: "In the KIPRIS results under the same Patents tab and in the Patent search view." },
    ],
    src: ["patent_mapping_labels.jsx"],
  },
};

Object.assign(window, { GLOSSARY_GUIDE_ABBR_EN });
