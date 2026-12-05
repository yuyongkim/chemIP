// Glossary practice notes · unitop — "In practice" (use), FAQ (faq) and sources (src) per term key. English.
// Same keys as glossary_guide_unitop.jsx. Shape: header comment of glossary_guide_registry.jsx. No Hangul in this file.

const GLOSSARY_GUIDE_UNITOP_EN = {
  // -- Distillation --
  distillation: {
    use: [
      "The most common separation in chemical plants. Design runs from vapour-liquid equilibrium to minimum reflux and minimum stages, then the actual reflux ratio and stage count, then column diameter (flooding).",
      "Among the ChemIP calculators, 'Binary VLE: Txy, Pxy and xy diagrams' covers equilibrium, 'McCabe–Thiele distillation' and 'Shortcut distillation (Fenske–Underwood–Gilliland)' cover stage counts, and 'Rayleigh (simple batch) distillation' covers batch stills.",
      "Heat-sensitive or high-boiling materials are distilled under vacuum to lower the bottoms temperature; check decomposition, polymerisation and runaway risk from hot, long bottoms residence.",
    ],
    faq: [
      { q: "Is a higher reflux ratio always better?", a: "It cuts the stage count but raises reboiler and condenser duty and operating cost, so there is an optimum. Design reflux is usually set at 1.2–1.5 times the minimum (McCabe)." },
      { q: "How do I choose between a tray column and a packed column?", a: "Packed columns give low pressure drop and suit vacuum, corrosive and small-diameter service; tray columns are common for large diameters, high liquid loads, fouling fluids and side draws." },
    ],
    src: ["McCabe, Smith & Harriott, Unit Operations of Chemical Engineering, Ch. 21"],
  },
  relative_volatility: {
    use: [
      "The first indicator of how hard a distillation is: as α approaches 1 the required stages and reflux rise steeply.",
      "It enters Fenske, Underwood and McCabe–Thiele calculations; when top and bottom values differ, the geometric mean is usually used (note in the ChemIP Shortcut distillation calculator).",
      "For ideal solutions, estimate α from the vapour-pressure ratio with the ChemIP Antoine vapor pressure calculator; non-ideal systems also need activity coefficients.",
    ],
    faq: [
      { q: "Below what α does distillation become difficult?", a: "There is no fixed limit, but the stage count climbs sharply as α nears 1. For such systems also consider extractive or azeotropic distillation, or another separation." },
      { q: "Does α change with temperature?", a: "Yes. The vapour-pressure ratio changes with temperature, so α differs between top and bottom and generally moves towards 1 as temperature and pressure rise." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 21"],
  },
  reflux_ratio: {
    use: [
      "The main handle for product purity in column operation. Raising reflux improves purity but increases vapour load and brings the column closer to flooding.",
      "Design values are usually 1.2–1.5 times the minimum reflux (McCabe), chosen by weighing operating and capital cost. Changing R in the ChemIP McCabe–Thiele distillation calculator shows the effect on theoretical stages at once.",
      "KOSHA GUIDE D-37-2012 sets the design capacity of distillation reflux pumps at 125–135 % of normal flow (at least 120 %).",
    ],
    faq: [
      { q: "What is the slope of the rectifying operating line?", a: "L/V = R/(R+1), with a y-intercept of x_D/(R+1)." },
      { q: "Reflux went up but purity got worse. Why?", a: "Higher vapour and liquid loads may have caused flooding or entrainment; check the column differential pressure together with reboiler duty." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 21", "KOSHA GUIDE D-37-2012"],
  },
  min_reflux_ratio: {
    use: [
      "The reference for the actual reflux ratio; design reflux is usually 1.2–1.5 times R_min (McCabe).",
      "For binaries it comes from the intersection (pinch) of the q-line and the equilibrium curve, for multicomponent systems from the Underwood equations; the ChemIP McCabe–Thiele distillation and Shortcut distillation calculators compute each.",
      "Non-ideal systems with a concave equilibrium curve can show a tangent pinch, giving a larger R_min than the intersection method, so inspect the diagram (note in the ChemIP McCabe–Thiele distillation calculator).",
    ],
    faq: [
      { q: "What happens if the column runs at R_min?", a: "In theory it needs infinitely many stages, so the specified separation cannot actually be reached." },
      { q: "Does R_min change with the feed condition q?", a: "Yes. The q-line slope moves the pinch; a subcooled feed (q > 1) usually lowers R_min and a vapour feed raises it." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 21"],
  },
  total_reflux: {
    use: [
      "Used at start-up or restart to stabilise the column without drawing product; in design it is the limiting case that gives the minimum number of stages (Fenske).",
      "Top and bottom compositions measured at total reflux are also used to test overall efficiency or separation performance.",
      "The ChemIP Shortcut distillation (Fenske–Underwood–Gilliland) calculator gives the total-reflux minimum stages from the Fenske equation.",
    ],
    faq: [
      { q: "What are the operating lines at total reflux?", a: "Both operating lines coincide with the diagonal y = x, so stepping between the equilibrium curve and the diagonal gives the minimum stages." },
      { q: "When is total reflux used in real operation?", a: "During start-up to establish the column profile, and to hold the column on standby when the feed is lost." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 21"],
  },
  theoretical_stage: {
    use: [
      "Distillation, absorption and extraction design first finds the number of theoretical stages, then converts to real stages with a stage efficiency.",
      "For packed columns, multiply by the packing height equivalent to one theoretical stage (HETP).",
      "The ChemIP McCabe–Thiele distillation calculator shows theoretical stages and the feed stage by stepping, counting the reboiler as one equilibrium stage.",
    ],
    faq: [
      { q: "How do I get the number of real trays?", a: "Real trays = theoretical stages / overall efficiency. If the reboiler was counted as an equilibrium stage, remove that stage before applying the efficiency." },
      { q: "Are HETP and HTU the same?", a: "No. HETP is the height of one theoretical stage, HTU the height of one transfer unit; they are equal only when the equilibrium and operating lines are parallel (A = 1)." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 21"],
  },
  mccabe_thiele: {
    use: [
      "Shows theoretical stages, feed stage and minimum reflux for binary distillation at a glance, which makes it a staple of exam practice and preliminary checks.",
      "Where constant molar overflow does not hold (large differences in molar latent heat, or large heat losses), check with the Ponchon–Savarit method or a process simulator.",
      "The ChemIP McCabe–Thiele distillation calculator draws the equilibrium curve, q-line, operating lines and steps, assuming a total condenser and a partial reboiler.",
    ],
    faq: [
      { q: "Where is the optimum feed stage?", a: "At the step that crosses the intersection of the two operating lines; from that step on, use the stripping operating line." },
      { q: "What is the stripping operating line?", a: "y = (L'/V')·x − (W/V')·x_W, the straight line joining the intersection of the rectifying line and q-line with the point (x_W, x_W)." },
    ],
    src: ["McCabe & Thiele (1925), Ind. Eng. Chem. 17(6), 605–611", "McCabe, Smith & Harriott, Ch. 21"],
  },
  q_line: {
    use: [
      "Shows on the McCabe–Thiele diagram how the feed condition (subcooled, saturated, partly vaporised, superheated) affects stage count and feed location.",
      "q comes from an energy balance, q = (H_V − H_F)/(H_V − H_L); for a subcooled liquid q = 1 + c_p·(T_bp − T_F)/λ.",
      "Entering q in the ChemIP McCabe–Thiele distillation calculator gives the q-line and the minimum reflux at the pinch.",
    ],
    faq: [
      { q: "What is q for a half-vaporised feed?", a: "The liquid fraction is 0.5, so q = 0.5 and the q-line slope q/(q−1) is −1." },
      { q: "Where does the q-line pass?", a: "It always passes through the point (z_F, z_F) on the diagonal." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 21"],
  },
  fenske_equation: {
    use: [
      "The first step of shortcut (FUG) design: it gives the minimum number of stages from the light key and heavy key.",
      "α_av is usually the geometric mean of the top and bottom values; the error grows if α varies strongly along the column (note in the ChemIP Shortcut distillation calculator).",
      "The ChemIP Shortcut distillation (Fenske–Underwood–Gilliland) calculator computes the Fenske minimum stages.",
    ],
    faq: [
      { q: "Does N_min include the reboiler?", a: "Yes. The Fenske N_min counts a partial reboiler as one equilibrium stage, so subtract one for the trays in the column (and one more for a partial condenser, if present)." },
      { q: "Can it estimate the split of non-key components?", a: "Yes. With the same N_min and each component's α, the top and bottom distribution of non-key components can be estimated." },
    ],
    src: ["Fenske (1932), Ind. Eng. Chem. 24(5), 482–485", "McCabe, Smith & Harriott, Ch. 21"],
  },
  underwood_equation: {
    use: [
      "Gives the minimum reflux for multicomponent distillation; it is the second step of the FUG shortcut method.",
      "Pick the root θ that lies between the α of the light key and the heavy key; if distributing components lie between the keys, use all roots in that range.",
      "The ChemIP Shortcut distillation (Fenske–Underwood–Gilliland) calculator finds R_min with Underwood and then the actual stages with the Gilliland correlation (Molokanov equation).",
    ],
    faq: [
      { q: "Which component is the α reference?", a: "Usually the heavy key (or the heaviest component) is set to 1 and the others are expressed relative to it. Any consistent reference gives the same result." },
      { q: "What is the first equation for a saturated-liquid feed?", a: "With q = 1 it becomes Σ α_i·z_i/(α_i − θ) = 0." },
    ],
    src: ["Underwood (1948), Chem. Eng. Prog. 44, 603–614", "Perry's Chemical Engineers' Handbook, Sec. 13"],
  },
  murphree_efficiency: {
    use: [
      "Real trays are found by dividing theoretical stages by the overall efficiency, taken from the O'Connell correlation or plant data.",
      "On a McCabe–Thiele diagram, a pseudo-equilibrium curve drawn with E_MV lets you step off real trays directly.",
      "A drop in efficiency during operation points to tray damage, fouling, weeping or entrainment.",
    ],
    faq: [
      { q: "Is Murphree efficiency the same as overall efficiency?", a: "No. Murphree efficiency is for one tray; overall efficiency is theoretical stages divided by real trays for the whole column, and the two differ when the equilibrium and operating lines have different slopes." },
      { q: "Can Murphree efficiency exceed 1?", a: "On large-diameter trays the liquid composition changes as it crosses the tray, so tray efficiency can exceed the point efficiency and even 1." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 21"],
  },
  flash_distillation: {
    use: [
      "Used for single-stage vapour-liquid separations such as flash drums downstream of let-down valves, feed pre-separation and high-pressure separators.",
      "The Rachford–Rice equation Σ z_i(K_i − 1)/(1 + β(K_i − 1)) = 0 gives the vapour fraction β; the ChemIP Bubble point, dew point & flash calculator does this.",
      "The vapour flashed when a high-pressure liquid is let down also feeds into relief valve and vent sizing checks.",
    ],
    faq: [
      { q: "When does a flash occur?", a: "When the temperature lies between the bubble point and the dew point. Below the bubble point everything is liquid; above the dew point everything is vapour." },
      { q: "Is a single flash stage enough?", a: "It gives only one equilibrium stage, so purity is low unless the relative volatility is very large; high purity needs multistage distillation." },
    ],
    src: ["Rachford & Rice (1952), J. Pet. Technol. 4(10)", "McCabe, Smith & Harriott, Ch. 21"],
  },
  batch_distillation: {
    use: [
      "Used for small-volume, multi-product work and feeds that change often, such as fine chemicals, pharmaceuticals and solvent recovery.",
      "Simple batch distillation uses the Rayleigh equation for residue and average distillate composition; the ChemIP Rayleigh (simple batch) distillation calculator does this assuming constant relative volatility.",
      "In batch operation the pot temperature rises over time, so check the residue for thermal decomposition, polymerisation and over-concentration.",
    ],
    faq: [
      { q: "How does the Rayleigh equation solve with constant α?", a: "ln(F/W) = [ln(x_F/x_W) + α·ln((1−x_W)/(1−x_F))]/(α − 1), with no numerical integration needed." },
      { q: "What about batch distillation with reflux?", a: "At constant reflux the distillate composition drifts; to hold distillate composition constant the reflux ratio is raised over time. Both are solved by repeated McCabe–Thiele construction." },
    ],
    src: ["Rayleigh (1902), Phil. Mag. Ser. 6, 4(23), 521–537", "McCabe, Smith & Harriott, Ch. 21"],
  },
  azeotrope: {
    use: [
      "Check for azeotropes before designing a column: if one exists, the overhead purity cannot pass the azeotropic composition (for example, about 89 mol% ethanol for ethanol–water at 1 atm).",
      "The azeotrope is where the equilibrium curve meets the diagonal y = x on a Txy or xy diagram; the ChemIP Binary VLE calculator shows it with an activity-coefficient model.",
      "Crossing an azeotrope takes azeotropic distillation, extractive distillation, pressure-swing distillation, pervaporation or a combination.",
    ],
    faq: [
      { q: "How do minimum- and maximum-boiling azeotropes differ?", a: "Large positive deviation from Raoult's law gives a minimum-boiling azeotrope (ethanol–water); large negative deviation gives a maximum-boiling one (HCl–water, nitric acid–water)." },
      { q: "What is the relative volatility at the azeotrope?", a: "At the azeotropic composition y = x, so α = 1 and distillation cannot separate further at that composition." },
    ],
    src: ["Smith, Van Ness & Abbott, Introduction to Chemical Engineering Thermodynamics, Ch. 10"],
  },
  azeotropic_distillation: {
    use: [
      "Used to get past a composition that an azeotrope blocks: the entrainer forms a new azeotrope (often heterogeneous) that goes overhead, is condensed and phase-separated, and the entrainer is returned.",
      "Choose an entrainer that is easy to separate and recover and has low toxicity and flammability; benzene, once common, is being replaced by cyclohexane and others because it is carcinogenic.",
      "Design uses residue curve maps and non-ideal VLE models (NRTL, UNIQUAC and others); the ChemIP Binary VLE calculator helps locate the binary azeotrope first.",
    ],
    faq: [
      { q: "How does azeotropic distillation differ from extractive distillation?", a: "In azeotropic distillation the entrainer forms a new azeotrope and leaves overhead; in extractive distillation a high-boiling solvent forms no azeotrope, leaves at the bottom and only changes the relative volatility." },
      { q: "Can a pressure change get past an azeotrope?", a: "If the azeotropic composition shifts strongly with pressure, pressure-swing distillation with two columns at different pressures can separate the mixture without a third component." },
    ],
    src: ["Perry's Chemical Engineers' Handbook, Sec. 13"],
  },
  extractive_distillation: {
    use: [
      "Separates azeotropic or close-boiling systems (α near 1), such as aromatics from non-aromatics or ethanol dehydration, by adding a high-boiling solvent.",
      "The solvent is fed a few trays below the top so it does not go overhead; the solvent-component mixture from the bottom is separated in a second column and the solvent recycled.",
      "The solvent-to-feed ratio governs separation and energy use, so it is optimised with a non-ideal VLE model.",
    ],
    faq: [
      { q: "Why is the solvent fed above the feed tray?", a: "The high-boiling solvent only flows downward, so feeding it high keeps its concentration up on most trays, which is what raises α." },
      { q: "What are typical solvents?", a: "Ethylene glycol for ethanol–water, and sulfolane or NMP for aromatics separation, among others." },
    ],
    src: ["Perry's Chemical Engineers' Handbook, Sec. 13"],
  },
  flooding: {
    use: [
      "Packed and tray column diameters are set by finding the flooding velocity first and designing at a fraction of it; KOSHA GUIDE D-37-2012 says to size the internal diameter of distillation columns so they operate at or below 85 % of flooding.",
      "In operation, flooding shows up as a sharp rise in column differential pressure, off-spec overhead product and falling bottoms level; causes include excess vapour, foaming and blocked downcomers.",
      "Flooding velocity comes from methods such as the generalised pressure drop correlation (GPDC) for packing or the Fair correlation for trays.",
    ],
    faq: [
      { q: "What fraction of flooding velocity is used for design?", a: "The textbook (McCabe) usually quotes 50–80 %, and KOSHA GUIDE D-37-2012 requires distillation columns to operate at or below 85 % of flooding. The actual value comes from the design basis and packing or tray vendor data." },
      { q: "How do the loading point and flooding point differ?", a: "At the loading point liquid hold-up starts to rise and the pressure drop curve steepens; at the flooding point liquid can no longer flow down and the column cannot operate." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 18", "KOSHA GUIDE D-37-2012"],
  },
  // -- Absorption, stripping, packed columns --
  absorption: {
    use: [
      "Used to remove SO2, HCl or NH3 from flue gas, CO2 and H2S from natural gas, and to recover solvent vapour.",
      "Find the minimum liquid-to-gas ratio (L/V)_min from the equilibrium line and set the actual liquid rate at a multiple of it (multiple per the design basis); stages come from the Kremser equation and packed height from HTU × NTU.",
      "The ChemIP Absorption & stripping (Kremser, HTU/NTU) calculator gives the absorption factor, stages and height.",
    ],
    faq: [
      { q: "Why do low temperature and high pressure help absorption?", a: "Gas solubility rises, so the equilibrium slope m falls and, for the same liquid rate, the absorption factor A = L/(mV) increases." },
      { q: "How does physical absorption differ from chemical absorption?", a: "Physical absorption relies on solubility only; chemical absorption uses a reaction in the liquid (for example amine–CO2) for higher capacity but needs more heat to regenerate." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 18", "Kremser (1930), Natl. Pet. News 22(21), 43–49"],
  },
  absorption_factor: {
    use: [
      "The key number for absorber liquid rate: a larger A means fewer stages but more solvent circulation and regeneration cost, so the economic optimum usually lies somewhat above 1.",
      "The Kremser equation holds only for dilute systems with straight equilibrium and operating lines; if A differs between top and bottom, use the geometric mean (note in the ChemIP Absorption & stripping calculator).",
      "The ChemIP Absorption & stripping (Kremser, HTU/NTU) calculator relates A, recovery and number of stages.",
    ],
    faq: [
      { q: "What is wrong with A < 1?", a: "Even infinite stages cannot recover more than the fraction A, so high recoveries are impossible." },
      { q: "What does the Kremser equation become at A = 1?", a: "The denominator goes to zero, so the limiting form is used: the fraction absorbed f and stages N satisfy f = N/(N + 1)." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 20", "Kremser (1930), Natl. Pet. News 22(21), 43–49"],
  },
  stripping: {
    use: [
      "Used to remove ammonia and VOCs from wastewater, regenerate absorbent and treat sour water.",
      "The stripping factor S = m·V/L must exceed 1 to be effective; higher temperature or lower pressure raises m.",
      "The ChemIP Absorption & stripping (Kremser, HTU/NTU) calculator gives stripping stages for dilute systems.",
    ],
    faq: [
      { q: "Steam stripping or air stripping?", a: "Air stripping is cheaper but moves the component into the off-gas, which then needs treatment; steam stripping recovers the component by condensation but uses more energy." },
      { q: "What if S is below 1?", a: "Removal is capped no matter how many stages are added, so increase the gas rate or change operating conditions." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 18"],
  },
  packed_column: {
    use: [
      "Widely used where pressure drop must be low or fluids are corrosive, as in absorption, stripping and vacuum distillation.",
      "Height comes from HTU × NTU or HETP × theoretical stages; diameter from a fraction of the flooding velocity.",
      "Liquid distributors and redistributors decide performance; the packing is split into beds with redistribution between them to prevent channeling.",
    ],
    faq: [
      { q: "How do random and structured packings differ?", a: "Structured packing has higher efficiency per unit height and lower pressure drop, which suits vacuum distillation, but it costs more and tolerates fouling less well." },
      { q: "Column differential pressure keeps rising. What could it be?", a: "Suspect fouled, broken or plugged packing, higher liquid load or approach to flooding, and compare the trend with the flooding pressure drop." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 18"],
  },
  channeling: {
    use: [
      "If a packed column performs below design or shows a large HETP, suspect channeling (poor liquid distribution) first.",
      "Keep the column diameter at least about 8 times the packing size (McCabe) and install redistributors at intervals.",
      "Common causes are out-of-level installation, plugged distributor holes and broken or settled packing, so inspect these at turnarounds.",
    ],
    faq: [
      { q: "How often are redistributors installed?", a: "It depends on packing type and column diameter; follow the packing vendor's recommendation and the design basis." },
      { q: "Can operating data reveal channeling?", a: "Clues are temperature differences across the column cross-section, poorer separation than designed and a lower pressure drop than expected." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 18"],
  },
  htu_ntu: {
    use: [
      "For packed height, NTU comes from the process (separation required and equilibrium) and HTU from the packing and flow rates (mass transfer coefficients); the two are multiplied.",
      "For dilute systems with a straight equilibrium line, N_OG follows from the Colburn equation; the ChemIP Absorption & stripping (Kremser, HTU/NTU) calculator does this.",
      "HTU comes from packing vendor data or mass transfer correlations, and real designs add a margin for maldistribution and similar effects.",
    ],
    faq: [
      { q: "How are H_OG, H_G and H_L related?", a: "H_OG = H_G + (mV/L)·H_L." },
      { q: "How is NTU found graphically?", a: "Plot 1/(y − y*) against y and integrate the area between the column inlet and outlet." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 18", "Colburn (1939), Trans. AIChE 35, 211–236"],
  },
  // -- Mass transfer --
  film_theory: {
    use: [
      "The basic framework for splitting mass transfer in absorbers and extractors into two film resistances in series and deciding which one controls.",
      "Overall coefficients add the resistances, for example 1/K_y = 1/k_y + m/k_x; very soluble gases (small m) are gas-film controlled and sparingly soluble gases (large m) are liquid-film controlled.",
      "Film theory predicts k ∝ D, but measured values often fall between D^0.5 and D^1, so results are compared with penetration and surface-renewal theory.",
    ],
    faq: [
      { q: "How does film theory differ from penetration theory?", a: "Film theory uses steady molecular diffusion and gives k ∝ D; penetration theory uses unsteady diffusion over a short contact time and gives k ∝ D^0.5." },
      { q: "Which resistance controls when absorbing NH3 into water?", a: "NH3 is very soluble in water, so the equilibrium slope m is small and the gas-film resistance usually controls." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 17"],
  },
  penetration_theory: {
    use: [
      "The framework for the liquid-side coefficient k_L = 2·√(D/(π·t)) where the liquid surface is renewed every short interval, as in bubble columns and packed towers.",
      "Measured k proportional to D^0.5 points to penetration or surface-renewal theory; close to D^1 points to film theory.",
      "To scale k between solutes with different diffusivities (for example from oxygen data to another gas), the ratio of D to the 0.5 power is commonly used.",
    ],
    faq: [
      { q: "What happens to k_L if the contact time t increases?", a: "k_L ∝ t^−0.5, so it falls; the more often the surface is renewed, the faster the mass transfer." },
      { q: "What does Danckwerts surface renewal change?", a: "It treats the contact time of surface elements as a random distribution and gives k_L = √(D·s) with a renewal rate s." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 17"],
  },
  fick_law: {
    use: [
      "The basic equation for processes limited by molecular diffusion: absorption, drying, membrane permeation and diffusive leaks.",
      "Steady diffusion of A through stagnant B is corrected with the log-mean partial pressure: N_A = D·P/(R·T·z)·(p_A1 − p_A2)/p_B,lm.",
      "Unsteady diffusion (Fick's second law) is solved with error-function solutions, and the penetration depth is estimated as √(D·t).",
    ],
    faq: [
      { q: "How does equimolar counter-diffusion differ from diffusion through a stagnant gas?", a: "Equimolar counter-diffusion has N_A = −N_B and no bulk flow; diffusion through a stagnant gas adds bulk flow, which raises the flux by the factor P/p_B,lm." },
      { q: "How do J and N differ?", a: "J is the diffusive flux relative to the mean molar velocity; N is the total flux in fixed coordinates and includes bulk flow." },
    ],
    src: ["Bird, Stewart & Lightfoot, Transport Phenomena, Ch. 17"],
  },
  diffusivity: {
    use: [
      "Input to the Sc and Sh numbers and to mass transfer coefficients, and used to judge whether mass transfer controls in absorbers, extractors and reactors.",
      "Without literature data, gas values are commonly estimated with Chapman–Enskog or Fuller, and liquid values with Wilke–Chang.",
      "Gas diffusivity scales roughly as T^1.75/P (Fuller equation), so correct values taken at other temperatures and pressures.",
    ],
    faq: [
      { q: "How different are gas and liquid diffusivities?", a: "About 10⁻⁵ m²/s for gases and 10⁻⁹ m²/s for liquids, roughly a factor of 10,000." },
      { q: "How do I convert cm²/s to m²/s?", a: "1 cm²/s = 10⁻⁴ m²/s." },
    ],
    src: ["Bird, Stewart & Lightfoot, Transport Phenomena, Ch. 17"],
  },
  schmidt_number: {
    use: [
      "Enters mass transfer correlations Sh = f(Re, Sc) and is used to carry heat transfer correlations over to mass transfer (Pr to Sc).",
      "For gases Sc is near 1, so momentum and concentration boundary layers are of similar thickness; liquids have large Sc and very thin concentration boundary layers.",
      "The Lewis number Le = Sc/Pr is about 1 for air–water, which is why the wet-bulb and adiabatic saturation temperatures nearly coincide there.",
    ],
    faq: [
      { q: "What do I need to calculate Sc?", a: "Viscosity and density (or kinematic viscosity) and the diffusivity: Sc = ν/D_AB." },
      { q: "What is the Chilton–Colburn analogy?", a: "It sets j_H = St·Pr^(2/3) equal to j_D = St_m·Sc^(2/3) and estimates mass transfer coefficients from heat transfer data." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 17"],
  },
  sherwood_number: {
    use: [
      "When the mass transfer coefficient is hard to measure, k_c is found from correlations of the form Sh = a·Re^b·Sc^c.",
      "Many have the same form as heat transfer correlations, such as Linton–Sherwood for turbulent pipe flow, Sh = 0.023·Re^0.83·Sc^(1/3), the counterpart of Dittus–Boelter.",
      "A single sphere in a stagnant fluid has Sh = 2 as the lower limit, useful for estimating particle dissolution or droplet evaporation.",
    ],
    faq: [
      { q: "How do Sh and Nu differ?", a: "Sh is the mass transfer group (k_c·L/D_AB) and Nu the heat transfer group (h·L/k); they have the same form, so correlations are carried across." },
      { q: "What does a large Sh mean?", a: "Convective mass transfer is that many times larger than molecular diffusion alone." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 17"],
  },
  // -- Extraction and leaching --
  liquid_extraction: {
    use: [
      "Considered when distillation is costly or difficult: close boilers, azeotropes, heat-sensitive materials, or recovering organics from dilute aqueous streams.",
      "Choose the solvent on distribution coefficient, selectivity, mutual solubility, density difference, interfacial tension, ease of recovery, toxicity and flammability together.",
      "Equipment includes mixer-settlers, packed and sieve-tray columns, rotating-disc contactors and centrifugal extractors; watch for emulsions when phase separation is slow.",
    ],
    faq: [
      { q: "What are the extract and raffinate?", a: "The solvent-rich phase that has taken up the solute is the extract; the phase left on the feed side is the raffinate." },
      { q: "What does the triangular diagram show?", a: "The phase equilibrium of solute, solvent and carrier (solubility curve and tie lines); mixing points and the lever rule give the amounts and compositions of the two phases." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 23"],
  },
  distribution_coefficient: {
    use: [
      "When choosing an extraction solvent, look at the distribution coefficient (recovery capacity) together with selectivity (separation from impurities).",
      "A larger K cuts the solvent ratio or stages needed for a given recovery; multistage extraction works well when the extraction factor E = K·S/F (S/F: solvent-to-feed ratio) exceeds 1.",
      "K changes with temperature, pH and concentration, so check the measurement conditions of literature values.",
    ],
    faq: [
      { q: "How do distribution coefficient and selectivity differ?", a: "The distribution coefficient is how one solute splits between the phases; selectivity is the ratio of two solutes' coefficients and shows how well the solvent picks the wanted solute." },
      { q: "With the same solvent, is one large batch or several smaller ones better?", a: "For the same total solvent, several successive extractions recover more." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 23"],
  },
  leaching: {
    use: [
      "Used to recover soluble constituents from solids, such as metals from ore or oils, sugars and active ingredients from plants.",
      "Countercurrent multistage contact saves solvent; the amount of solution carried by the solids (underflow) at each stage governs recovery.",
      "Leaching with organic solvents (for example hexane oil extraction) produces flammable vapour, so vapour recovery, ventilation and explosion protection are designed together.",
    ],
    faq: [
      { q: "How can leaching be sped up?", a: "Smaller particles shorten the diffusion path, higher temperature raises solubility and diffusivity, and agitation reduces the external mass transfer resistance." },
      { q: "What is at equilibrium in an ideal stage?", a: "The overflow solution leaving the stage and the solution carried in the underflow are assumed to have the same composition." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 23"],
  },
  // -- Evaporation and crystallisation --
  multiple_effect_evaporation: {
    use: [
      "Used to cut live steam consumption where evaporation loads are large, such as caustic soda concentration, sugar refining and food concentration.",
      "More effects lower steam cost but raise capital cost, so there is an optimum number; a large boiling-point rise eats into the useful temperature difference and reduces the benefit.",
      "Each effect is solved with Q = U·A·ΔT together with heat and mass balances; feed preheat duty can be checked separately with the ChemIP Sensible heat duty calculator.",
    ],
    faq: [
      { q: "Does a triple effect give a steam economy of exactly 3?", a: "No. Feed preheat, boiling-point rise and heat losses usually make it lower than the number of effects; the exact value comes from heat and mass balances on each effect." },
      { q: "Forward or backward feed?", a: "Forward feed moves liquid by pressure difference and needs fewer pumps; backward feed treats the concentrated, viscous liquor in the hottest effect, which helps when viscosity is high." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 16"],
  },
  crystallization: {
    use: [
      "Cooling crystallisation suits solutes whose solubility changes strongly with temperature; evaporative crystallisation suits those whose solubility hardly changes (for example NaCl).",
      "Creating supersaturation too fast produces many fine crystals that filter and wash poorly, so it is controlled through the cooling rate and seeding.",
      "Crystal yield is the solute fed minus what stays in the mother liquor (solubility at the final temperature times the remaining solvent).",
    ],
    faq: [
      { q: "How do I grow larger crystals?", a: "Keep supersaturation low so growth dominates over nucleation; slow cooling and seeding are the usual methods." },
      { q: "What is the common mistake in yield calculations?", a: "For hydrates (for example Na₂SO₄·10H₂O), the water of crystallisation must be removed from the mother liquor water; missing it gives the wrong yield." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 27"],
  },
  supersaturation: {
    use: [
      "Supersaturation drives both nucleation and crystal growth, so it is generally kept inside the metastable zone to reach the target size distribution.",
      "Cooling crystallisers create it through the cooling rate, evaporative ones through the evaporation rate and antisolvent ones through the addition rate.",
      "Unintended supersaturation in pipes and exchangers deposits scale, causing blockage and loss of heat transfer, so temperature and concentration are managed together.",
    ],
    faq: [
      { q: "How is supersaturation expressed?", a: "As a concentration difference ΔC = C − C*, a supersaturation ratio S = C/C*, or relative supersaturation σ = S − 1 (C*: saturation concentration)." },
      { q: "What is the metastable zone?", a: "The supersaturated range where spontaneous nucleation is still negligible, so mainly growth on seed crystals occurs." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 27"],
  },
  // -- Drying and psychrometry --
  drying_rate_periods: {
    use: [
      "Dryer size and drying time are set by measuring the sample's drying rate curve (moisture content against rate) and calculating the two periods separately.",
      "In the constant-rate period the rate is set by external conditions (air velocity, temperature, humidity); in the falling-rate period by moisture movement inside the solid, so the fixes differ.",
      "During the falling-rate period the surface temperature rises above the wet-bulb temperature, so heat-sensitive materials need temperature control then.",
    ],
    faq: [
      { q: "What does higher air velocity do in the constant-rate period?", a: "External heat and mass transfer coefficients rise and drying speeds up; the effect is small in the falling-rate period." },
      { q: "Why does the material temperature rise in the falling-rate period?", a: "The surface is no longer covered with water, so evaporative cooling falls and the temperature moves from the wet-bulb towards the dry-bulb temperature." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 24"],
  },
  critical_moisture_content: {
    use: [
      "The boundary between constant-rate and falling-rate periods in drying-time calculations, determined by measuring a drying rate curve on the sample.",
      "The same material has a different critical moisture content at other thicknesses or drying conditions, so values from other conditions are not reused as they are.",
      "Below the equilibrium moisture content a material cannot be dried further in that air, so if the target is lower, the air humidity or temperature must change.",
    ],
    faq: [
      { q: "How is free moisture content found?", a: "Total moisture content minus equilibrium moisture content; drying-time equations are usually written in free moisture." },
      { q: "What are the drying-time equations?", a: "Constant-rate period: t_c = (L_s/(A·R_c))·(X₁ − X_c). If the falling rate is proportional to moisture: t_f = (L_s·X_c/(A·R_c))·ln(X_c/X₂) (X: free moisture, L_s: dry solid mass)." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 24"],
  },
  wet_bulb_temperature: {
    use: [
      "The theoretical lower limit for cooling tower water; the approach (cold water temperature minus wet-bulb temperature) is used to judge tower performance.",
      "Also used to estimate the surface temperature in the constant-rate drying period and the outlet air temperature of evaporative coolers.",
      "The ChemIP Psychrometric chart & properties calculator gives relative humidity and dew point from dry-bulb and wet-bulb temperatures.",
    ],
    faq: [
      { q: "Can the wet-bulb temperature be below the dew point?", a: "No. In unsaturated air the order is dry-bulb > wet-bulb > dew point, and the three are equal in saturated air." },
      { q: "What matters when measuring with a wet-bulb thermometer?", a: "Wet the wick with clean water and ventilate it well (aspirated psychrometer); with too little air movement the reading is high." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 19"],
  },
  adiabatic_saturation_temperature: {
    use: [
      "The reference temperature that air can reach in contact with water in cooling towers, spray humidifiers and adiabatic dryers.",
      "For air–water the Lewis number is about 1, so it nearly equals the wet-bulb temperature and the constant wet-bulb lines on the psychrometric chart serve as adiabatic humidification lines.",
      "For air–organic solvent systems the Lewis number is far from 1, the two temperatures differ, and the wet-bulb temperature cannot stand in.",
    ],
    faq: [
      { q: "Are the adiabatic saturation and wet-bulb temperatures really equal?", a: "Only nearly, and only for air–water. They are defined differently (one by thermodynamic saturation, the other by a balance of heat and mass transfer rates) and differ in other systems." },
      { q: "What happens to enthalpy in adiabatic humidification?", a: "Neglecting the make-up water enthalpy it stays nearly constant, so the process follows a constant-enthalpy line on the chart." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 19"],
  },
  dry_bulb: {
    use: [
      "The starting point of psychrometric calculations: dry-bulb temperature plus one more value such as wet-bulb temperature or relative humidity fixes every other property on the chart.",
      "Sunlight or radiation from hot walls makes a sensor read high, so measure in the shade with ventilation.",
      "Entering dry-bulb temperature and relative humidity in the ChemIP Psychrometric chart & properties calculator gives dew point, humidity ratio and enthalpy.",
    ],
    faq: [
      { q: "Does dry-bulb temperature alone fix the air state?", a: "No. At a given pressure two independent properties are needed, so one more of wet-bulb temperature, relative humidity or dew point is required." },
      { q: "What does it mean if dry-bulb and wet-bulb temperatures are equal?", a: "The air is saturated (100 % relative humidity) and cannot take up more water; the dew point has the same value." },
    ],
  },
  relative_humidity: {
    use: [
      "The most common humidity measure for workplace conditions, storage and static electricity control.",
      "For the same moisture content, relative humidity falls as temperature rises, so heating and cooling calculations use the humidity ratio, which does not depend on temperature.",
      "The ChemIP Psychrometric chart & properties calculator converts relative humidity to humidity ratio and dew point.",
    ],
    faq: [
      { q: "What is 100 % relative humidity?", a: "The water vapour partial pressure equals the saturation pressure at that temperature, so no more water can evaporate; dry-bulb, wet-bulb and dew point coincide." },
      { q: "Are relative humidity and degree of saturation the same?", a: "No. Relative humidity is a partial-pressure ratio, degree of saturation a humidity-ratio ratio; they differ slightly except near saturation." },
    ],
  },
  humidity_ratio: {
    use: [
      "Mass balances for heating, cooling and mixing, where moisture is conserved or added, are done in humidity ratio.",
      "W = 0.622·p_w/(P − p_w) (kg/kg), so the total pressure must be entered at altitude or in pressurised systems.",
      "The ChemIP Psychrometric chart & properties calculator reports it in g/kg.",
    ],
    faq: [
      { q: "How does humidity ratio differ from relative humidity?", a: "Humidity ratio is the mass of water per kg of dry air and does not depend on temperature; relative humidity is a fraction of saturation and does." },
      { q: "How is cooling coil condensate calculated?", a: "Dry-air mass flow × (inlet W − outlet W)." },
    ],
  },
  dew_point: {
    use: [
      "Used for condensation on cold pipes and ducts and for moisture control of compressed and instrument air.",
      "A surface below the dew point condenses moisture, so insulation on cold lines is sized to keep the outer surface above the ambient dew point.",
      "The ChemIP Psychrometric chart & properties calculator gives the dew point from dry-bulb temperature and relative humidity.",
    ],
    faq: [
      { q: "What happens to the dew point when pressure rises?", a: "At the same composition the vapour partial pressure rises with total pressure, so the dew point rises; this is why the pressure dew point of compressed air is higher than its atmospheric dew point." },
      { q: "How do dew point and wet-bulb temperature differ?", a: "The dew point is where air saturates when cooled at constant moisture; the wet-bulb temperature is the equilibrium of evaporation adding moisture to the air and is equal to or above the dew point." },
    ],
  },
  moist_enthalpy: {
    use: [
      "Used to find heat loads of air handling coils, cooling towers and dryers as dry-air mass flow times enthalpy difference.",
      "The approximation h ≈ 1.006·t + W·(2501 + 1.86·t) kJ/kg (t in °C, W in kg/kg) is common; do not mix sources with different reference states (0 °C dry air and liquid water).",
      "In the ChemIP Psychrometric chart & properties calculator, the enthalpy difference across heating, cooling or mixing gives the coil duty.",
    ],
    faq: [
      { q: "Why does a cooling coil duty include latent heat?", a: "Cooling below the dew point condenses vapour and releases latent heat, so the enthalpy difference contains both sensible and latent parts. Strictly, the enthalpy carried away by the condensate is subtracted." },
      { q: "Per kg of what?", a: "Per kg of dry air, not per kg of moist air." },
    ],
    src: ["ASHRAE Handbook—Fundamentals, Ch. 1"],
  },
  specific_volume: {
    use: [
      "Fans and ducts work in volume flow while heat and mass balances use dry-air mass flow, and specific volume converts between them.",
      "It is per kg of dry air, so it is not exactly the inverse of moist-air density (moist-air density = (1 + W)/v).",
      "The ChemIP Psychrometric chart & properties calculator shows the specific volume at each state point.",
    ],
    faq: [
      { q: "How is airflow converted to mass flow?", a: "Dry-air mass flow = airflow / specific volume, using the temperature and humidity where the airflow was measured." },
      { q: "How does specific volume change with temperature?", a: "At constant pressure it rises with temperature and humidity; it also rises at lower atmospheric pressure, for example at altitude." },
    ],
  },
  // -- Mechanical separation and particles --
  stokes_law: {
    use: [
      "The basic equation for estimating the smallest particle that settlers, separators and cyclones can remove.",
      "Always check the particle Reynolds number Re_p = ρ·v_t·d/μ afterwards; above about 1, recalculate with the intermediate or Newton regime equations.",
      "Enter the particle diameter and terminal velocity in the ChemIP Reynolds number calculator to check Re_p.",
    ],
    faq: [
      { q: "How does terminal velocity scale with particle size?", a: "In the Stokes regime it is proportional to d², so halving the diameter cuts the settling velocity to a quarter." },
      { q: "Does Stokes' law hold for concentrated suspensions?", a: "At high concentrations hindered settling slows the particles, and corrections such as Richardson–Zaki are used." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 7"],
  },
  centrifugation: {
    use: [
      "When particles are small or density differences small and gravity settling is too slow, centrifugal acceleration speeds up solid-liquid or liquid-liquid separation.",
      "Replacing g with r·ω² in the Stokes velocity estimates the centrifugal settling velocity, and the Σ value compares throughput between machines.",
      "Centrifuges handling flammable solvents can ignite through friction or static at rotating parts, so inert gas blanketing and earthing are managed together.",
    ],
    faq: [
      { q: "How is the G-force calculated from rpm?", a: "It is r·ω²/g, or RCF ≈ 1.118×10⁻⁵·r(cm)·N² with N in rpm." },
      { q: "Does centrifugal settling velocity vary with radius?", a: "Yes. It grows in proportion to r towards the wall, so separation calculations integrate over r or use the Σ value." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 29"],
  },
  cake_filtration: {
    use: [
      "The basic model for filter presses, rotary vacuum filters and centrifugal filters; specific cake resistance and medium resistance from test filtrations are used for scale-up.",
      "With a compressible cake, raising pressure does not raise the filtration rate as much as expected (specific resistance increases with pressure), so compressibility is checked by test.",
      "Filter aids such as diatomaceous earth are used as a precoat or body feed to reduce blinding by fine particles.",
    ],
    faq: [
      { q: "How do constant-pressure and constant-rate filtration differ?", a: "Constant-pressure filtration holds the pressure so the rate falls over time; constant-rate filtration raises the pressure gradually to hold the rate." },
      { q: "How is cake washing time estimated?", a: "Assume the wash flows at the same pressure as the end of filtration and divide the wash volume by the final filtration rate; for through-washing in a filter press, correct for the different path length and area." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 29"],
  },
  ruth_equation: {
    use: [
      "Lab or pilot constant-pressure filtration data give K and V₀, which then size filtration time and area for the full-scale filter.",
      "Plotting t/V against V gives a straight line with slope 1/K and intercept 2V₀/K, from which both constants follow.",
      "For an incompressible cake K is proportional to pressure and to the square of filter area, which is used to scale to new conditions.",
    ],
    faq: [
      { q: "What are V₀ and t₀?", a: "The filtrate volume, and the time, that would build a fictitious cake with the same resistance as the medium; they satisfy V₀² = K·t₀." },
      { q: "What happens to filtration time if the pressure doubles?", a: "For an incompressible cake with negligible medium resistance, K doubles and the time for the same filtrate halves; a compressible cake gains less." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 29"],
  },
  fluidized_bed: {
    use: [
      "Used where heat and mass transfer and uniform temperature matter, such as FCC reactors, fluid-bed dryers and combustors.",
      "The operating velocity must be above the minimum fluidisation velocity and below the particle terminal velocity; above terminal velocity particles are entrained.",
      "Bed pressure drop is nearly constant, so differential pressure is used to monitor bed inventory; large fluctuations suggest bubbling, slugging or channeling.",
    ],
    faq: [
      { q: "Why is the pressure drop constant after fluidisation?", a: "It equals the buoyant weight of particles per unit area, (1 − ε)(ρ_p − ρ)g·L; raising the velocity expands the bed and this value stays the same." },
      { q: "What needs attention when fluidising combustible powders?", a: "A dust cloud is always present, so dust explosion and static risks are assessed and measures such as inert gas or explosion venting are decided at the design stage." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 7"],
  },
  min_fluidization_velocity: {
    use: [
      "The lower velocity limit for fluidised bed design; the operating velocity is set above u_mf and below the particle terminal velocity.",
      "For small particles (low particle Reynolds number), keeping only the viscous term of the Ergun equation gives u_mf ≈ φ_s²·d_p²·(ρ_p − ρ)·g·ε_mf³/(150·μ·(1 − ε_mf)).",
      "If ε_mf and sphericity φ_s are unknown, generalised correlations such as Wen–Yu are used, but real designs are confirmed by test.",
    ],
    faq: [
      { q: "How is u_mf measured?", a: "Measure bed pressure drop while changing the velocity; u_mf is where the pressure drop stops rising and levels off (the decreasing-velocity curve is normally used)." },
      { q: "How does u_mf change with particle size?", a: "It rises; in the small-particle regime it is proportional to d_p²." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 7"],
  },
  size_reduction_laws: {
    use: [
      "Used to estimate mill power; generally Kick for coarse crushing, Rittinger for fine grinding and Bond in between.",
      "The Bond work index W_i is measured on the material, so it is checked again when the feed changes, even on the same mill.",
      "Grinding that produces combustible dust raises dust explosion risk, so inerting, explosion protection and dust control are reviewed together.",
    ],
    faq: [
      { q: "What are P and F in the Bond equation?", a: "The sieve openings (µm) through which 80 % of the product (P) and feed (F) pass; W is usually in kWh/t." },
      { q: "How are the three laws told apart?", a: "Rittinger depends on the difference in 1/D (new surface), Kick on ln(D₁/D₂) (size ratio), and Bond on the difference in 1/√D." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 28"],
  },
  sieve_analysis: {
    use: [
      "Used to verify particle size specifications of milled, crystallised and powdered products and to describe the size of dust test samples.",
      "Mesh numbers and openings differ between sieve standards (Tyler, ASTM E11 and others), so report the opening in µm alongside the mesh number.",
      "Results are plotted as cumulative percent passing to read characteristic sizes such as D50 and D80, which feed the F and P of the Bond equation.",
    ],
    faq: [
      { q: "Does a higher mesh number mean larger particles?", a: "No. Mesh is openings per inch, so a higher number means smaller openings that pass only finer particles." },
      { q: "Which sizes are hard to measure by sieving?", a: "Very fine particles blind the sieve and agglomerate through static, so methods such as laser diffraction or sedimentation are used." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 28"],
  },
  // -- Vessel geometry --
  vessel_head: {
    use: [
      "Confirm the head type first so head volume is not left out of total volume, volume at a level, or fill calculations.",
      "For the same diameter a hemispherical head is the deepest, holds the most and can be the thinnest; a 2:1 ellipsoidal head is a quarter of the diameter deep and is common for low- and medium-pressure vessels.",
      "The ChemIP Vessel and tank volume (heads · level) calculator gives total and partial volumes by head type; head thickness is set by the design code (ASME Sec. VIII and others).",
    ],
    faq: [
      { q: "What is the volume of one 2:1 ellipsoidal head?", a: "About π·D³/24 based on the inside diameter D (a half-ellipsoid of depth D/4)." },
      { q: "Does head depth include the straight flange?", a: "It depends on the source. Check whether the straight flange length on the fabrication drawing is included in the shell length." },
    ],
  },
  tangent_line: {
    use: [
      "Shell length (T/T length) is the distance between the two tangent lines and is the reference line on data sheets and drawings.",
      "Volume is the cylinder between the tangents plus both heads; for vertical vessels confirm whether levels are referenced to the lower tangent or to the bottom of the head.",
      "The ChemIP Vessel and tank volume (heads · level) calculator takes shell length as the tangent-to-tangent distance.",
    ],
    faq: [
      { q: "Is the T/T length the overall height?", a: "No. Overall height adds both head depths (and the skirt, if any) to the T/T length." },
      { q: "Which length is used for the L/D ratio?", a: "Usually the T/T length divided by the inside diameter." },
    ],
  },
  liquid_level: {
    use: [
      "In release and drain-time calculations the level sets the liquid head above the hole, so it feeds straight into the result.",
      "In a horizontal cylinder the volume-level relation is non-linear, so a level percentage cannot be read directly as a volume percentage.",
      "The ChemIP Release rate and Vessel and tank volume calculators take level by this definition (shell bottom for horizontal vessels, bottom of the lower head for vertical ones).",
    ],
    faq: [
      { q: "Is 0 % on the level gauge the vessel bottom?", a: "Usually not. The gauge is referenced to its nozzle, so convert to the actual height above the vessel bottom for calculations." },
      { q: "In a horizontal vessel, is half the diameter half the volume?", a: "Yes, exactly, by symmetry. At other levels use the circular-segment formula or a calculator." },
    ],
  },
};

Object.assign(window, { GLOSSARY_GUIDE_UNITOP_EN });
