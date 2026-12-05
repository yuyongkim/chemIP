// Glossary practice notes · fluid — "In practice" (use), FAQ (faq) and sources (src) per term key. English.
// Same keys as glossary_guide_fluid.jsx. Shape: header comment of glossary_guide_registry.jsx. No Hangul in this file.

const GLOSSARY_GUIDE_FLUID_EN = {
  // -- Flow basics and dimensionless groups --
  reynolds: {
    use: [
      "The first step before choosing a pipe pressure drop method, heat transfer correlation or flowmeter coefficient: decide the flow regime.",
      "In round pipes, below about 2,100 is laminar and above 4,000 turbulent (McCabe); results in the transition range between are uncertain, so judge conservatively.",
      "Calculate it with the ChemIP Reynolds number calculator; for non-circular channels enter the hydraulic diameter instead of D.",
    ],
    faq: [
      { q: "Where is the laminar-turbulent boundary?", a: "For pipe flow, Re below about 2,100–2,300 is generally taken as laminar and above about 4,000 as turbulent. With very little disturbance laminar flow can persist to higher Re." },
      { q: "What happens if units are mixed?", a: "Re is dimensionless, so ρ·v·D/μ must be in consistent SI units. Leaving viscosity in cP instead of Pa·s, a factor-of-1,000 error, is a common mistake." },
    ],
    src: ["Reynolds (1883), Phil. Trans. R. Soc. 174, 935–982", "McCabe, Smith & Harriott, Ch. 5"],
  },
  flow_regime: {
    use: [
      "Friction factor equations, heat transfer correlations and mixing or mass transfer analysis all depend on the regime, so classify it first.",
      "The transition range (pipe Re about 2,100–4,000) gives unstable friction and heat transfer and is generally avoided as a design operating point.",
      "The ChemIP Reynolds number calculator reports the regime along with Re.",
    ],
    faq: [
      { q: "What is the velocity profile in laminar flow?", a: "Laminar pipe flow has a parabolic profile with a maximum velocity twice the mean. Turbulent flow is flatter, with the maximum about 1.2 times the mean." },
      { q: "Is two-phase flow classified by Re?", a: "No. Gas-liquid two-phase flow uses flow pattern maps (Baker, Taitel–Dukler and others) based on phase velocities and properties." },
    ],
  },
  viscosity: {
    use: [
      "A key property for Re, pressure drop, pump performance and heat transfer; liquid viscosity is very temperature-sensitive, so use the value at operating temperature.",
      "Unit errors are common: 1 cP = 1 mPa·s = 0.001 Pa·s.",
      "Enter it in the ChemIP Reynolds number calculator; real-fluid values are available from the Real-fluid properties & refrigerant p-h chart (CoolProp) calculator.",
    ],
    faq: [
      { q: "How do viscosity and kinematic viscosity differ?", a: "Viscosity μ (Pa·s) is the shear resistance itself; kinematic viscosity ν = μ/ρ (m²/s) divides it by density." },
      { q: "How is the viscosity of a liquid mixture found?", a: "Simple averaging is inaccurate, so mixing rules such as Refutas or Grunberg–Nissan, or measurements, are used." },
    ],
  },
  kinematic_viscosity: {
    use: [
      "Lubricant and fuel oil specifications (for example cSt at 40 °C) and capillary viscometer results are usually given as kinematic viscosity.",
      "It goes straight into Re = v·D/ν; to get dynamic viscosity multiply by density, μ = ν·ρ.",
      "KOSHA GUIDE D-64-2018 states that centrifugal pumps are unsuitable at 65 cSt or more, so kinematic viscosity also guides pump type selection.",
    ],
    faq: [
      { q: "How are cP and cSt converted?", a: "cSt = cP / density (g/cm³). For water, with density near 1, the two are almost the same." },
      { q: "What about older units such as SSU?", a: "Saybolt seconds (SSU) and similar units are converted to cSt with the ASTM D2161 equations or tables." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 3", "KOSHA GUIDE D-64-2018"],
  },
  newtonian_fluid: {
    use: [
      "Most pipe pressure drop, pump and Reynolds number equations assume a Newtonian fluid, so confirm that first.",
      "Even for Newtonian fluids viscosity depends strongly on temperature (liquids become thinner when hotter), so use the operating-temperature value.",
      "The ChemIP Reynolds number and Pipe pressure drop calculators assume Newtonian fluids.",
    ],
    faq: [
      { q: "How do I check whether a fluid is Newtonian?", a: "Measure viscosity at several shear rates with a rotational viscometer; if it stays constant, the fluid is Newtonian." },
      { q: "How does gas viscosity change with temperature?", a: "Opposite to liquids: gas viscosity increases with temperature." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 3"],
  },
  non_newtonian_fluid: {
    use: [
      "Slurries, polymer solutions, paints and foods have an apparent viscosity that changes with shear rate, so Newtonian pipe pressure drop equations give wrong answers.",
      "Power-law fluids use a generalised Reynolds number (Metzner–Reed) to classify the regime, with dedicated friction factor equations.",
      "The ChemIP pipe and control valve calculators assume Newtonian fluids and should not be used as they are for non-Newtonian fluids (note in the ChemIP Control valve calculator).",
    ],
    faq: [
      { q: "What should I watch when pumping a shear-thinning fluid?", a: "At rest or low flow the apparent viscosity can be very high, raising start-up power and pressure drop, so use viscosity data over the actual shear rate range." },
      { q: "How does a Bingham plastic flow?", a: "It does not flow below its yield stress, and a solid-like plug region moves along the pipe centre." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 3"],
  },
  continuity_equation: {
    use: [
      "The basic equation for velocity where the pipe size changes, flow split in branches and flowmeter principles.",
      "Gas density changes with pressure and temperature, so it is mass flow, not volume flow, that is conserved.",
      "The ChemIP Pipe sizing by velocity calculator sizes pipes with Q = v·A.",
    ],
    faq: [
      { q: "What happens to velocity if the diameter doubles?", a: "The area increases fourfold, so the velocity of an incompressible fluid falls to a quarter." },
      { q: "How do I turn a gas flow in Nm³/h into a pipe velocity?", a: "Convert the standard volume to actual volume at operating pressure and temperature (with the compressibility factor if needed), then divide by the area." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 4"],
  },
  bernoulli: {
    use: [
      "The basic mechanical energy balance behind pump head, siphons, tank draining and flowmeter principles.",
      "Real piping adds pump head and head loss: P₁/ρg + v₁²/2g + z₁ + H_pump = P₂/ρg + v₂²/2g + z₂ + h_f.",
      "Use the ChemIP Pipe pressure drop calculator for h_f and the Pump power calculator for the power at a given total head.",
    ],
    faq: [
      { q: "Can Bernoulli be used for gases?", a: "When the pressure change is small and density hardly changes, the incompressible form is a fair approximation. The ChemIP pipe calculators advise compressible equations once ΔP exceeds 10 % of inlet pressure." },
      { q: "What is the kinetic energy correction factor α?", a: "A factor on v²/2g for the non-uniform velocity profile: 2 for laminar flow, about 1 for turbulent flow." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 4"],
  },
  hydraulic_diameter: {
    use: [
      "Used for Re, friction factor and Nu in non-circular channels such as rectangular ducts, annuli and shell-side flow.",
      "For a double-pipe annulus, friction uses D_o − D_i, while heat transfer sometimes uses a separate equivalent diameter based on the heated perimeter only, so check the basis of the correlation.",
      "Enter the hydraulic diameter in place of D in the ChemIP Reynolds number calculator.",
    ],
    faq: [
      { q: "What is the hydraulic diameter of a square duct of side a?", a: "4·a²/(4a) = a. For an a×b rectangle it is 2ab/(a + b)." },
      { q: "Can pipe equations be used in laminar flow with the hydraulic diameter?", a: "In turbulent flow the error is small, but in laminar flow f·Re depends on the cross-section shape, so shape-specific values are needed." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 5"],
  },
  // -- Pipe pressure drop --
  pressure_drop: {
    use: [
      "A basic quantity in pump and compressor head, control valve pressure drop allocation, NPSHa and relief valve inlet and outlet piping checks.",
      "The pump head procedure of KOSHA GUIDE D-5-2012 takes the control valve loss as the larger of the calculated value and 103.4 kPa, the flowmeter loss as 13.8 kPa, and scales heat exchanger loss at normal flow by (design flow/normal flow)².",
      "The ChemIP Pipe pressure drop (Darcy–Weisbach) calculator covers straight pipe and the Fitting losses calculator covers fittings; for gases use compressible equations once ΔP exceeds 10 % of inlet pressure (calculator notes).",
    ],
    faq: [
      { q: "How does pressure drop scale with flow?", a: "Roughly with flow to the power 1.75–2 in turbulent flow, and linearly in laminar flow." },
      { q: "How much does one pipe size larger help?", a: "In turbulent flow at the same rate, pressure drop scales roughly with D⁻⁵, so a small increase in diameter cuts it sharply." },
    ],
    src: ["KOSHA GUIDE D-5-2012", "Perry's Chemical Engineers' Handbook, Sec. 6"],
  },
  head_loss: {
    use: [
      "Pipe losses expressed as a liquid column height (m), used in pump total head and NPSHa calculations.",
      "h_f = f_D·(L/D)·v²/(2g) + ΣK·v²/(2g) adds straight-pipe and fitting losses.",
      "The ChemIP Pipe pressure drop calculator gives straight-pipe loss and the Fitting losses calculator gives fitting loss.",
    ],
    faq: [
      { q: "How are pressure drop (kPa) and head loss (m) converted?", a: "h_f = ΔP/(ρ·g). For water (1,000 kg/m³), about 9.81 kPa corresponds to 1 m." },
      { q: "What happens to head loss if the flow doubles?", a: "About four times in turbulent flow (proportional to v²) and twice in laminar flow (proportional to v)." },
    ],
  },
  friction_factor: {
    use: [
      "The coefficient in the Darcy–Weisbach equation ΔP = f_D·(L/D)·ρv²/2: 64/Re in laminar flow, from Colebrook or the Moody chart in turbulent flow.",
      "Darcy and Fanning factors differ by a factor of 4, and mixing them up is the most common error.",
      "The ChemIP Pipe pressure drop (Darcy–Weisbach) calculator finds f_D with the Colebrook and Swamee–Jain equations.",
    ],
    faq: [
      { q: "Colebrook is hard to solve by hand. What else?", a: "Explicit equations such as Swamee–Jain give f without iteration, within about 1 % inside their range of validity." },
      { q: "Roughly what is f in fully turbulent flow?", a: "For commercial steel pipe, roughly 0.01–0.03 depending on size; the exact value comes from ε/D." },
    ],
    src: ["Colebrook (1939), J. Inst. Civil Eng. 11(4), 133–156", "Swamee & Jain (1976), J. Hydraul. Div. ASCE 102(HY5), 657–664"],
  },
  fanning_friction: {
    use: [
      "Chemical engineering texts (McCabe and others) and heat and mass transfer analogies (j factors) often use the Fanning factor.",
      "An equation with 4·f is likely Fanning, one with just f likely Darcy; the laminar value (16/Re or 64/Re) settles which one is meant.",
      "The ChemIP pipe calculators use the Darcy factor, so multiply Fanning values by 4.",
    ],
    faq: [
      { q: "What is the pressure drop equation with the Fanning factor?", a: "ΔP = 2·f_F·ρ·v²·L/D (= 4f_F·(L/D)·ρv²/2)." },
      { q: "What if an exam question does not say which factor?", a: "Judge from the laminar value or the chart axis label in the question, and state in the answer which factor was used." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 5"],
  },
  moody_chart: {
    use: [
      "The standard chart for reading the Darcy friction factor from Re and ε/D, used for hand calculations of pipe pressure drop and in exams.",
      "Commercial steel pipe has ε of about 0.046 mm (Moody 1944); old pipe with corrosion and scale is rougher, so pressure drop can exceed the design value.",
      "The ChemIP Fitting losses (K · 2-K · 3-K) · Moody chart calculator draws the chart, and the Pipe pressure drop calculator finds f from Colebrook and Swamee–Jain.",
    ],
    faq: [
      { q: "Is the Moody chart f Darcy or Fanning?", a: "Darcy (64/Re in laminar flow). Values from texts that use Fanning differ by a factor of 4." },
      { q: "What sets f in the fully turbulent region?", a: "Only the relative roughness ε/D; it becomes almost independent of Re." },
    ],
    src: ["Moody (1944), Trans. ASME 66, 671–684"],
  },
  roughness: {
    use: [
      "The input that fixes the turbulent friction factor; for the same size, pipe material and surface condition change the pressure drop considerably.",
      "0.046 mm for commercial steel (Moody 1944) is widely used, but old pipe can be several times rougher from corrosion and scale, which is corrected for when reviewing ageing piping.",
      "Enter absolute roughness in the ChemIP Pipe pressure drop calculator; it converts to relative roughness ε/D.",
    ],
    faq: [
      { q: "What are absolute and relative roughness?", a: "Absolute roughness ε is a length (mm); relative roughness ε/D is dimensionless and is what the Moody chart uses." },
      { q: "Does roughness matter in laminar flow?", a: "No. The laminar friction factor is 64/Re, independent of roughness." },
    ],
    src: ["Moody (1944), Trans. ASME 66, 671–684"],
  },
  hagen_poiseuille: {
    use: [
      "Used for pressure drop where flow is clearly laminar: viscous liquid lines, capillary viscometers and microchannels.",
      "Pressure drop is linear in flow and inversely proportional to the fourth power of diameter, so a slightly larger line cuts losses sharply in viscous service.",
      "The ChemIP Pipe pressure drop calculator uses f = 64/Re in laminar flow, which gives the same result.",
    ],
    faq: [
      { q: "Does it hold near the pipe entrance?", a: "Only for fully developed laminar flow; over the entrance length (roughly 0.05·Re·D) the loss is higher." },
      { q: "What happens to the loss at the same flow if the diameter halves?", a: "It scales with 1/D⁴, so it becomes 16 times larger." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 5"],
  },
  loss_coefficient: {
    use: [
      "Adds elbow, valve, entrance and exit losses as multiples of the velocity head to give the piping system loss.",
      "A fixed K loses accuracy at low Re or other pipe sizes, so the 2-K (Hooper) and 3-K (Darby) methods make K a function of Re and size.",
      "The ChemIP Fitting losses (K · 2-K · 3-K) · Moody chart calculator gives K and pressure drop for each fitting.",
    ],
    faq: [
      { q: "What is K for a pipe exit into a tank?", a: "K = 1, since all velocity head is lost; a sharp-edged entrance from a tank into a pipe is about 0.5." },
      { q: "Which velocity is K based on?", a: "Usually the mean velocity in the pipe the fitting is attached to; for reducers and expanders, check which side's velocity the data use." },
    ],
    src: ["Hooper (1981), Chem. Eng. Aug. 24, 97", "Darby (2001), Chemical Engineering Fluid Mechanics"],
  },
  equivalent_length: {
    use: [
      "Converting valve and elbow losses into a length of straight pipe and adding it to the straight length gives the pressure drop in one step, which is handy for hand calculations.",
      "L_e/D values are often based on the fully turbulent friction factor, so the 2-K and 3-K methods are more accurate in laminar or low-Re flow.",
      "Get K from the ChemIP Fitting losses (K · 2-K · 3-K) · Moody chart calculator and convert with L_e = K·D/f_D.",
    ],
    faq: [
      { q: "Equivalent length or K?", a: "They express the same information; use whichever data you have, but K (2-K, 3-K) is more accurate at low Re or across many pipe sizes." },
      { q: "What should I watch when adding equivalent length to straight pipe?", a: "If the friction factor used to derive L_e differs from the one in your calculation, errors creep in, so keep the same basis." },
    ],
    src: ["Crane Technical Paper 410"],
  },
  design_velocity: {
    use: [
      "Used for the first estimate of line size; typical values are 1–3 m/s for pumped low-viscosity liquids and 15–30 m/s for gases and vapours (Sinnott, note in the ChemIP Pipe sizing calculator).",
      "KOSHA GUIDE D-64-2018 says pump suction velocity should preferably be at most 1.5 m/s and discharge at most 3 m/s, and gives recommended velocities by size and fluid.",
      "Corrosive or erosive fluids have their own limits: KOSHA GUIDE D-52-2013 sets 1.2 m/s or less for NaOH and KOH solutions and concentrated sulfuric acid.",
    ],
    faq: [
      { q: "Is sizing by velocity enough?", a: "No. Recheck pressure drop, NPSHa, erosion, noise and water hammer, then pick the inside diameter of a standard pipe (note in the ChemIP Pipe sizing calculator)." },
      { q: "Is there anything special about velocity in flammable liquid lines?", a: "Higher velocity increases electrostatic charging, so check static electricity rules as well (for example initial fill-rate limits for tanks)." },
    ],
    src: ["Sinnott, Coulson & Richardson's Chemical Engineering Vol. 6, Ch. 5", "KOSHA GUIDE D-64-2018", "KOSHA GUIDE D-52-2013"],
  },
  water_hammer: {
    use: [
      "Fast-closing valves, check valves and pump trips on long lines can damage pipes, supports and instruments through water hammer, so surge analysis is done at design.",
      "The Joukowsky equation ΔP = ρ·a·Δv estimates the peak rise; the pressure wave speed for water in steel pipe is roughly 1,000–1,400 m/s, so a 1 m/s velocity change can add more than 1 MPa.",
      "Make valve closure time well longer than the wave round-trip time 2L/a and use surge tanks, air chambers or slow-closing check valves; KOSHA GUIDE D-64-2018 requires protective devices where hydraulic shock is a risk.",
    ],
    faq: [
      { q: "What separates fast and slow closure?", a: "Closing faster than 2L/a (the wave round-trip time) gives the full Joukowsky rise; closing more slowly reduces it." },
      { q: "How is water hammer in steam lines different?", a: "It comes from condensate slugs driven by steam or from steam pockets collapsing suddenly, so the remedy is draining condensate with traps, line slope and warm-up." },
    ],
    src: ["Perry's Chemical Engineers' Handbook, Sec. 6", "KOSHA GUIDE D-64-2018"],
  },
  // -- Flow measurement --
  venturi_meter: {
    use: [
      "Used instead of an orifice on large lines where permanent pressure loss must be small (cooling water, air ducts) or pumping power is costly.",
      "Flow is Q = C·A₂·√(2ΔP/(ρ(1 − β⁴))), the same form as an orifice but with C of about 0.98.",
      "It shares the differential-pressure equation of the ChemIP Orifice flow meter calculator, so entering a different C gives an estimate.",
    ],
    faq: [
      { q: "How large is the venturi's permanent pressure loss?", a: "About 10 % of the measured differential (McCabe), compared with an orifice of small β, which loses most of its differential." },
      { q: "What matters in installation?", a: "Meet the upstream straight-length requirement and keep the pressure taps clear; with solids-laden fluids it plugs less than an orifice." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 8"],
  },
  beta_ratio: {
    use: [
      "Sets the orifice size: a large β gives little permanent loss but a small differential and poorer accuracy, a small β the opposite.",
      "ISO 5167-2 covers β from 0.1 to 0.75; outside that range the standard discharge coefficient cannot be used.",
      "Changing β in the ChemIP Orifice flow meter calculator shows its effect on differential, flow and permanent loss.",
    ],
    faq: [
      { q: "Which diameter is β based on?", a: "The orifice bore divided by the actual inside diameter of the pipe at that point (not the nominal size)." },
      { q: "How is β chosen in design?", a: "Within the standard range, balancing differential pressure transmitter range against permanent loss; values at the ends of the range are generally avoided because uncertainty grows." },
    ],
    src: ["ISO 5167-2"],
  },
  permanent_loss: {
    use: [
      "When choosing an orifice, remember that the permanent loss, not the measured differential, stays in the system and costs pumping power.",
      "The smaller β, the larger the permanent loss relative to the measured differential; if loss must be small, consider a venturi or another meter type.",
      "The ChemIP Orifice flow meter calculator computes the permanent loss with the ISO 5167-2 equation.",
    ],
    faq: [
      { q: "What fraction of the measured differential is lost permanently?", a: "It depends on β and follows the ISO 5167-2 equation, roughly (1 − β^1.9) times the measured differential, so the smaller β, the closer it is to the full differential." },
      { q: "What about a venturi?", a: "Most of the pressure is recovered in the diffuser, so the permanent loss is only a fraction of the measured differential." },
    ],
    src: ["ISO 5167-2"],
  },
  rotameter: {
    use: [
      "Widely used to show small flows locally, such as purge gas, instrument air and chemical injection.",
      "The scale is calibrated for a specific fluid, temperature and pressure, so other fluids or pressures need a density correction.",
      "Glass-tube rotameters can leak if broken in high-pressure, toxic or flammable service, so consider metal-tube types or protective covers.",
    ],
    faq: [
      { q: "How is a gas rotameter corrected for density?", a: "If the float is much denser than the gas, actual volume flow ≈ scale reading × √(ρ_calibration/ρ_actual)." },
      { q: "Can it be installed horizontally?", a: "No. The float hangs in a balance of gravity and fluid force, so it must be vertical with flow from bottom to top." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 8"],
  },
  pitot_tube: {
    use: [
      "Widely used for duct and stack velocity, ventilation system testing and flue gas flow measurement.",
      "It measures velocity at one point, so traverse several points across the section for the mean velocity, in a straight run with even flow.",
      "Flow is mean velocity times area; the ChemIP Reynolds number calculator can confirm the flow regime.",
    ],
    faq: [
      { q: "What is the velocity equation from velocity pressure?", a: "v = C·√(2·ΔP/ρ), with C close to 1 for a standard pitot tube; use the actual gas density at that point." },
      { q: "Can it be used in dusty flue gas?", a: "The small holes plug easily, so an S-type pitot (which needs a calibrated coefficient) is used and purged regularly." },
    ],
    src: ["McCabe, Smith & Harriott, Ch. 8"],
  },
  // -- Pumps --
  centrifugal_pump: {
    use: [
      "The standard pump for liquid transfer; select it to run near the best efficiency point (BEP) and check NPSHa and minimum flow.",
      "KOSHA GUIDE D-64-2018 sets minimum flow at about 30 % of design flow when vendor data are missing and calls for a minimum-flow line for low-flow protection.",
      "KOSHA GUIDE D-37-2012 sets pump design capacity at 115 % of normal flow (at least 110 %); the ChemIP Pump power, Pump operating point · affinity laws and Pump NPSHa calculators check power, operating point and suction conditions.",
    ],
    faq: [
      { q: "What happens if it runs long against a closed discharge valve?", a: "All the input power heats the liquid, causing overheating, vaporisation, cavitation and seal damage, so keep shut-off operation brief and respect minimum flow." },
      { q: "Can it handle viscous liquids?", a: "Performance drops sharply as viscosity rises; KOSHA GUIDE D-64-2018 states centrifugal pumps are unsuitable at 65 cSt or more." },
    ],
    src: ["KOSHA GUIDE D-64-2018", "KOSHA GUIDE D-37-2012", "McCabe, Smith & Harriott, Ch. 8"],
  },
  positive_displacement_pump: {
    use: [
      "Used for viscous liquids, high pressure at low flow, metering and self-priming duty; KOSHA GUIDE D-64-2018 also recommends positive displacement pumps in such cases.",
      "If the discharge is blocked, pressure keeps rising, so a relief valve is fitted on the discharge (or built into the pump), with the relief returned to the suction vessel.",
      "Flow is adjusted by speed or stroke; never throttle the discharge valve to reduce flow.",
    ],
    faq: [
      { q: "Can it be started against a closed discharge valve like a centrifugal pump?", a: "No. A blocked discharge makes pressure rise sharply and can rupture piping or the pump, so start with the discharge valve open." },
      { q: "How is pulsation from reciprocating pumps reduced?", a: "Use pulsation dampeners or multi-cylinder pumps, and add acceleration head to the NPSHa calculation." },
    ],
    src: ["KOSHA GUIDE D-64-2018", "McCabe, Smith & Harriott, Ch. 8"],
  },
  total_head: {
    use: [
      "The basic pump selection value: elevation difference + pressure difference (as liquid column) + suction and discharge piping losses (+ velocity head difference).",
      "KOSHA GUIDE D-5-2012 calculates discharge pressure as the sum of destination pressure, piping loss, flowmeter loss (13.8 kPa), heat exchanger loss, control valve loss (the larger of the calculated value and 103.4 kPa) and other losses.",
      "Enter total head in the ChemIP Pump power calculator for power, and use the Pump operating point · affinity laws calculator for head versus flow.",
    ],
    faq: [
      { q: "How is head converted to pressure?", a: "ΔP = ρ·g·H. For the same head, a denser liquid gives a higher discharge pressure." },
      { q: "What does it mean that pump head does not depend on the liquid?", a: "A centrifugal pump's head in metres is nearly independent of density, so it lifts water and oil to the same height, but power and pressure scale with density." },
    ],
    src: ["KOSHA GUIDE D-5-2012"],
  },
  static_head: {
    use: [
      "Enters NPSHa as the height of the suction liquid level above the pump centreline, taken at the lowest level.",
      "With suction lift (level below the pump) it is negative, which reduces NPSHa and favours cavitation.",
      "The ChemIP Pump NPSHa calculator advises checking at maximum operating temperature and minimum level.",
    ],
    faq: [
      { q: "Where is the pump centreline taken?", a: "Follow the manufacturer's datum, such as the impeller (shaft) centreline for horizontal pumps and the first-stage impeller eye for vertical pumps." },
      { q: "What happens as the tank level falls?", a: "Static head and NPSHa fall, so check margin at the lowest level and provide low-level alarm and trip." },
    ],
  },
  npsha: {
    use: [
      "The key suction check: NPSHa = H_P + H_Z − H_VP − H_f (KOSHA GUIDE D-37-2012), i.e. surface pressure head plus static head minus vapour pressure head and suction loss, with all pressures absolute.",
      "Check at maximum operating temperature (highest vapour pressure), minimum liquid level and maximum flow (highest suction loss).",
      "The ChemIP Pump NPSHa (net positive suction head available) calculator flags a margin ratio NPSHa/NPSH3 below 1.1; vapour pressure can come from the Antoine vapor pressure or Water saturation pressure · boiling point calculators.",
    ],
    faq: [
      { q: "How much larger than NPSHr must NPSHa be?", a: "KOSHA GUIDE D-64-2018 gives, for petrochemical and hydrocarbon service, the larger of a ratio of 1.1 or 1.0 m, and for general chemical service a ratio of 1.1–1.2 or 0.6–1.0 m; ANSI/HI 9.6.1 recommends NPSHa/NPSH3 of 1.1–2.5 or more depending on the application. The final value comes from the design basis and the vendor." },
      { q: "What if the pump takes suction from a boiling (saturated) liquid?", a: "Surface pressure equals vapour pressure, so those terms cancel and NPSHa is just static head minus suction loss; the vessel is elevated to provide it." },
      { q: "Can gauge pressure be used?", a: "No. Vapour pressure is absolute, so suction pressure must be absolute too; using gauge pressure is off by about 10 m of water." },
    ],
    src: ["ANSI/HI 9.6.1", "KOSHA GUIDE D-64-2018", "KOSHA GUIDE D-37-2012"],
  },
  npshr: {
    use: [
      "Read from the manufacturer's test curve; NPSH3 is the point where head has already dropped by 3 %, so cavitation has already begun.",
      "NPSHa must therefore exceed NPSHr with a margin (KOSHA GUIDE D-64-2018, ANSI/HI 9.6.1).",
      "NPSHr rises with flow, so check it at the maximum (rated or run-out) flow.",
    ],
    faq: [
      { q: "How can NPSHr be reduced?", a: "Choose a type with better suction performance, such as a lower-speed pump, a double-suction pump or a pump with an inducer." },
      { q: "Can cavitation occur at low flow?", a: "Yes. Far below BEP, suction recirculation can cause cavitation and vibration, so minimum flow is maintained." },
    ],
    src: ["ANSI/HI 9.6.1", "KOSHA GUIDE D-64-2018"],
  },
  cavitation: {
    use: [
      "Pump noise (like gravel), vibration, falling head or impeller erosion should first raise the suspicion of insufficient NPSHa.",
      "KOSHA GUIDE D-64-2018 tabulates NPSHa/NPSHr margins by service (for petrochemical and hydrocarbon service, the larger of a ratio of 1.1 or 1.0 m, among others), and ANSI/HI 9.6.1 recommends NPSHa/NPSH3 of 1.1–2.5 or more depending on the application.",
      "Use the ChemIP Pump NPSHa calculator to find NPSHa at maximum operating temperature and minimum level.",
    ],
    faq: [
      { q: "How can cavitation be reduced?", a: "Raise the suction level, cut suction losses (larger line, fewer fittings, clean strainer), lower the liquid temperature or choose a pump with lower NPSHr." },
      { q: "Does it happen in control valves too?", a: "Yes, when pressure at the valve throat falls below vapour pressure and then recovers; the liquid pressure recovery factor F_L is used to judge it." },
    ],
    src: ["KOSHA GUIDE D-64-2018", "ANSI/HI 9.6.1", "McCabe, Smith & Harriott, Ch. 8"],
  },
  hydraulic_power: {
    use: [
      "The power actually delivered to the liquid by the pump, and the starting point for shaft and motor power.",
      "P = ρ·g·Q·H; with Q in m³/s, H in m and ρ in kg/m³ the result is in W.",
      "The ChemIP Pump power calculator gives hydraulic and shaft power together.",
    ],
    faq: [
      { q: "What is the hydraulic power to lift 100 m³/h of water by 50 m?", a: "1,000 × 9.81 × (100/3,600) × 50 ≈ 13.6 kW." },
      { q: "How do hydraulic and shaft power differ?", a: "Shaft power = hydraulic power / pump efficiency, larger by the internal pump losses." },
    ],
  },
  shaft_power: {
    use: [
      "The power at the pump shaft and the basis for selecting the motor rating.",
      "Motor rating is chosen from shaft power with motor efficiency and a margin (note in the ChemIP Pump power calculator); also check power at maximum (run-out) flow.",
      "The ChemIP Pump power calculator gives shaft power as hydraulic power divided by pump efficiency.",
    ],
    faq: [
      { q: "Is shaft power the same as electrical consumption?", a: "No. Electrical power = shaft power / motor efficiency (and drive efficiency if a VFD is used)." },
      { q: "What if the pump is switched to a denser liquid?", a: "At the same head, shaft power rises in proportion to density, so check for motor overload." },
    ],
  },
  pump_efficiency: {
    use: [
      "Sets shaft power and running cost; read it from the pump curve at the operating flow.",
      "Efficiency falls away from BEP; KOSHA GUIDE D-64-2018 notes that centrifugal pump efficiency is about 85 % at BEP and is often 40 % or less at minimum flow.",
      "Enter efficiency in the ChemIP Pump power calculator to get shaft power.",
    ],
    faq: [
      { q: "What does high viscosity do to efficiency?", a: "Internal friction losses rise and efficiency falls, so performance is recalculated with a viscosity correction such as ANSI/HI 9.6.7." },
      { q: "Does pump efficiency include the motor?", a: "No. Overall efficiency is pump efficiency × motor efficiency (× drive efficiency)." },
    ],
    src: ["KOSHA GUIDE D-64-2018"],
  },
  pump_operating_point: {
    use: [
      "Select the pump so the design point falls near BEP; the allowable operating range follows specifications such as API 610 and the vendor's data.",
      "KOSHA GUIDE D-64-2018 notes that efficiency falls sharply away from BEP and that running beyond rated flow can be unstable.",
      "The ChemIP Pump operating point · affinity laws calculator finds the operating point from pump curve points and system data.",
    ],
    faq: [
      { q: "Do two pumps in parallel double the flow?", a: "No. The operating point is where the combined curve (flows added at equal head) meets the system curve, so the gain is smaller in friction-dominated systems." },
      { q: "When is series operation used?", a: "It adds head at the same flow, so it is used when head is short in systems with large static head." },
    ],
    src: ["KOSHA GUIDE D-64-2018", "McCabe, Smith & Harriott, Ch. 8"],
  },
  system_curve: {
    use: [
      "Before selecting a pump, draw the system curve from static head (elevation plus pressure difference) and flow-dependent friction to predict the operating point.",
      "Throttling a control valve steepens the system curve and moves the operating point to lower flow, so include the valve pressure drop in the system curve.",
      "The ChemIP Pump operating point · affinity laws calculator finds where the system and pump curves intersect.",
    ],
    faq: [
      { q: "How do static-dominated and friction-dominated systems differ?", a: "A static-dominated curve is flat, so speed control changes flow little; in a friction-dominated system speed control works well and the affinity laws track the operating point closely." },
      { q: "Is the loss exactly proportional to Q²?", a: "Nearly so in fully turbulent flow, but the friction factor varies with Re, so it is approximate; the ChemIP calculator recomputes the friction factor at each flow." },
    ],
  },
  affinity_laws: {
    use: [
      "Used to estimate the effect of speed control (VFD) or impeller trimming and to review energy savings.",
      "They assume constant efficiency, so large speed changes or heavy trimming change efficiency and NPSHr and increase the error (note in the ChemIP Pump operating point calculator).",
      "The ChemIP Pump operating point · affinity laws calculator intersects the new pump curve with the system curve.",
    ],
    faq: [
      { q: "What does a 10 % speed reduction do to power?", a: "0.9³ ≈ 0.73, about 27 % less, but that compares homologous points; the real operating point is found again from the system curve." },
      { q: "Does NPSHr follow the affinity laws?", a: "It is often taken as roughly proportional to N², but the error is large, so confirm with vendor data." },
    ],
    src: ["Karassik et al., Pump Handbook, 4th ed. (2008)", "McCabe, Smith & Harriott, Ch. 8"],
  },
  affinity_ratio: {
    use: [
      "The ratio used to estimate new flow, head and power when speed is changed with a VFD or the impeller is trimmed.",
      "At s = 0.8 (20 % lower speed), power at a homologous point is theoretically about 0.51 times, a large saving in friction-dominated systems.",
      "Enter s in the ChemIP Pump operating point · affinity laws calculator for the new pump curve and operating point.",
    ],
    faq: [
      { q: "Does power fall as s³ even with a large static head?", a: "No. The affinity laws only shift the pump curve; the new operating point is set by the system curve, so savings are smaller where static head is large." },
      { q: "Can the impeller be trimmed a lot?", a: "Heavier trimming changes efficiency and NPSHr and increases the affinity-law error, so confirm with vendor curves (note in the ChemIP Pump operating point calculator)." },
    ],
  },
  // -- Compressors --
  compressor: {
    use: [
      "Type is chosen by flow and pressure ratio: centrifugal for high flow at moderate pressure, reciprocating for low flow at high pressure ratio, and screw machines in between.",
      "KOSHA GUIDE D-37-2012 sets compressor design capacity at 110 % of normal requirement, a maximum compression ratio of 3:1 per stage, and a discharge temperature of no more than 150 °C for hydrogen booster compressors.",
      "The ChemIP Compressor power · discharge temperature calculator checks adiabatic and polytropic power, discharge temperature and the effect of intercooling.",
    ],
    faq: [
      { q: "What is surge and how is it prevented?", a: "An instability in centrifugal compressors at low flow where flow and pressure periodically reverse and oscillate; keep a margin from the surge line and hold minimum flow with a recycle (anti-surge) valve." },
      { q: "What if liquid enters the suction?", a: "Liquid slugs damage valves and pistons in reciprocating machines and impellers in centrifugal ones, so a knock-out drum with level alarm and trip is placed on the suction." },
    ],
    src: ["KOSHA GUIDE D-37-2012", "McCabe, Smith & Harriott, Ch. 8"],
  },
  compression_ratio: {
    use: [
      "The key value for compression work and discharge temperature; always calculate it with absolute pressures.",
      "KOSHA GUIDE D-37-2012 limits the compression ratio to 3:1 per stage, so large overall ratios are split into stages with intercooling.",
      "The ChemIP Compressor power · discharge temperature calculator gives the ratio per stage and power for a chosen number of stages.",
    ],
    faq: [
      { q: "What if the ratio is calculated with gauge pressures?", a: "It is badly wrong: 0 barg to 6 barg cannot even be expressed in gauge terms, but in absolute terms the ratio is about 7." },
      { q: "How is the number of stages chosen?", a: "Choose N so that the ratio per stage (the N-th root of the overall ratio) stays within the design limit and the allowable discharge temperature." },
    ],
    src: ["KOSHA GUIDE D-37-2012"],
  },
  isentropic_efficiency: {
    use: [
      "Actual compressor power is the isentropic work divided by η_s, and the actual discharge temperature rises to T₂ = T₁ + (T₂s − T₁)/η_s.",
      "Commonly used to compare reciprocating and screw compressors; centrifugal compressors mostly use polytropic efficiency, which is less sensitive to pressure ratio.",
      "Enter η_s in the ChemIP Compressor power · discharge temperature calculator for power and discharge temperature.",
    ],
    faq: [
      { q: "Which is larger, isentropic or polytropic efficiency?", a: "For compression, the polytropic efficiency of the same machine exceeds the isentropic efficiency, and more so at higher pressure ratios." },
      { q: "Is the definition the same for turbines?", a: "For turbines it is inverted: actual work divided by isentropic work." },
    ],
  },
  polytropic_efficiency: {
    use: [
      "The standard efficiency for centrifugal compressors; it hardly changes with pressure ratio, which makes stages easy to compare.",
      "(n−1)/n = (k−1)/(k·η_p) gives the polytropic exponent, and the discharge temperature follows from T₂ = T₁·(P₂/P₁)^((n−1)/n).",
      "The ChemIP Compressor power · discharge temperature calculator can compute power and discharge temperature on a polytropic basis.",
    ],
    faq: [
      { q: "Should power come from polytropic or isentropic head?", a: "Pair each head with its own efficiency: polytropic head divided by η_p and isentropic head divided by η_s give the same actual power." },
      { q: "How do n and k differ?", a: "k is the gas heat capacity ratio (a property); n is the exponent of the actual compression path, and for compression n > k." },
    ],
  },
  discharge_temperature: {
    use: [
      "Sets compressor operating limits and depends on pressure ratio, heat capacity ratio, efficiency and suction temperature.",
      "KOSHA GUIDE D-37-2012 requires the compression ratio of hydrogen booster compressors to keep discharge temperature at or below 150 °C; other limits follow the machine, lubricant and seal specifications and the design basis.",
      "The ChemIP Compressor power · discharge temperature calculator gives adiabatic and polytropic discharge temperatures.",
    ],
    faq: [
      { q: "How is discharge temperature calculated?", a: "Find the isentropic value T₂s = T₁·(P₂/P₁)^((k−1)/k), then the actual T₂ = T₁ + (T₂s − T₁)/η_s (absolute temperatures)." },
      { q: "Discharge temperature is above design. Why?", a: "Suspect a higher pressure ratio, higher suction temperature (poor intercooling), recompression through leaking valves, or lower efficiency." },
    ],
    src: ["KOSHA GUIDE D-37-2012"],
  },
  intercooling: {
    use: [
      "Cooling between stages of multistage compression reduces work and discharge temperature and is standard for compressors with two or more stages.",
      "Ideally the pressure ratio is equal for each stage and the gas is cooled back to the original suction temperature before each stage, which minimises work.",
      "Water and condensable components condense in intercoolers, so separators and drains are needed; the ChemIP Compressor power · discharge temperature calculator does not account for this condensation (calculator note).",
    ],
    faq: [
      { q: "What is the optimum interstage pressure for two stages?", a: "P_inter = √(P₁·P₂), which makes the two stage ratios equal." },
      { q: "What if intercooler cooling water is lost?", a: "The next stage's suction temperature rises, raising discharge temperature and power, so discharge temperature alarms and trips protect the machine." },
    ],
  },
  // -- Control valves --
  piping_geometry_factor: {
    use: [
      "When a control valve is smaller than the line and has reducers and expanders, F_P corrects for the reduced flow at the same Cv.",
      "Omitting F_P undersizes the valve, so always include it when the valve is smaller than the pipe.",
      "The ChemIP Control valve Cv · Kv (IEC 60534-2-1) calculator finds F_P iteratively.",
    ],
    faq: [
      { q: "What is F_P if the valve and line size are equal?", a: "With no fittings, F_P = 1." },
      { q: "Why is F_P iterated?", a: "The F_P equation contains the required Cv, and Cv in turn depends on F_P." },
    ],
    src: ["IEC 60534-2-1"],
  },
  valve_fd: {
    use: [
      "With viscous fluids or very small flows the valve Reynolds number becomes small and the Reynolds factor F_R must enlarge Cv; F_d enters that calculation.",
      "F_d depends on valve style and opening, so use vendor data (note in the ChemIP Control valve calculator).",
      "Ignoring viscous effects undersizes valves in viscous service, so the maximum flow may not be reached.",
    ],
    faq: [
      { q: "How do I know whether an F_R correction is needed?", a: "Calculate the valve Reynolds number Re_v; if it is in the turbulent range of IEC 60534-2-1, take F_R = 1, otherwise calculate F_R." },
      { q: "Where do F_d values come from?", a: "From valve vendor data or the typical values in the standard; it also varies with opening for the same valve." },
    ],
    src: ["IEC 60534-2-1"],
  },
  valve_fl: {
    use: [
      "Used to judge choking and cavitation in liquid control valves; the choked pressure drop is ΔP_max = F_L²·(P₁ − F_F·P_v).",
      "High-recovery valves with low F_L (butterfly, ball and others) cavitate even at modest pressure drops, so high-ΔP liquid service favours globe valves with high F_L or multistage trims.",
      "Enter the vendor's F_L in the ChemIP Control valve Cv · Kv (IEC 60534-2-1) calculator to check for choking.",
    ],
    faq: [
      { q: "Where does F_L come from?", a: "From vendor data; it varies with valve style, opening and flow direction (note in the ChemIP Control valve calculator)." },
      { q: "What if the actual ΔP exceeds ΔP_max?", a: "The flow is choked and will not increase, so use ΔP_max in the Cv calculation and review cavitation and flashing erosion and noise." },
    ],
    src: ["IEC 60534-2-1"],
  },
  valve_ff: {
    use: [
      "Enters the liquid choked pressure drop ΔP_max = F_L²·(P₁ − F_F·P_v) to account for vapour pressure.",
      "When vapour pressure is small relative to critical pressure, F_F is close to 0.96; it falls for hot liquids or fluids near their critical pressure.",
      "The ChemIP Control valve Cv · Kv calculator computes F_F from vapour pressure and critical pressure.",
    ],
    faq: [
      { q: "What is P_c?", a: "The thermodynamic critical pressure of the liquid; about 22.06 MPa for water." },
      { q: "What else should be checked for liquids with high vapour pressure?", a: "If the downstream pressure stays below vapour pressure the flow flashes, so check flashing and trim material along with choking." },
    ],
    src: ["IEC 60534-2-1"],
  },
  valve_xt: {
    use: [
      "Sets the choked limit x_choked = F_γ·x_T for gas and vapour control valves.",
      "x_T varies with valve style and opening, so use vendor data (note in the ChemIP Control valve calculator); high-recovery valves such as butterfly and ball valves have lower values.",
      "Enter x_T in the ChemIP Control valve Cv · Kv (IEC 60534-2-1) calculator to get the expansion factor and check for choking.",
    ],
    faq: [
      { q: "What is F_γ?", a: "The specific heat ratio factor F_γ = γ/1.40, which carries the air-based x_T over to other gases." },
      { q: "What if x exceeds x_choked?", a: "The flow is choked, so use x_choked in the calculation and take Y = 2/3." },
    ],
    src: ["IEC 60534-2-1"],
  },
  expansion_factor: {
    use: [
      "Corrects gas control valves and differential-pressure flowmeters for the drop in density caused by expansion.",
      "Leaving out Y overstates gas flow and undersizes the valve, and the effect grows with the pressure drop ratio.",
      "The ChemIP Control valve Cv · Kv calculator computes Y; the Orifice flow meter calculator is for liquids and does not apply a gas expansion factor (calculator note).",
    ],
    faq: [
      { q: "What range does Y take?", a: "1 when the pressure drop is near zero and 2/3 at choked flow, so between 2/3 and 1." },
      { q: "Is it the same as the orifice expansibility factor?", a: "Same idea, different equation; orifices use the expansibility equation of ISO 5167-2." },
    ],
    src: ["IEC 60534-2-1"],
  },
  choked_flow_valve: {
    use: [
      "Once a control valve chokes, more pressure drop gives no more flow, so pressure drop beyond the choked value is not used in Cv calculations.",
      "Liquid choking comes with cavitation or flashing, which erodes trim and creates noise, so high-ΔP liquid service considers anti-cavitation trims.",
      "The ChemIP Control valve Cv · Kv (IEC 60534-2-1) calculator checks for choking with F_L, F_F and x_T.",
    ],
    faq: [
      { q: "How do flashing and cavitation differ?", a: "If downstream pressure stays below vapour pressure the bubbles persist (flashing); if it recovers above vapour pressure the bubbles collapse (cavitation)." },
      { q: "How is gas choking judged?", a: "Flow is choked when the pressure drop ratio x = ΔP/P₁ reaches F_γ·x_T, at which point the expansion factor Y is 2/3." },
    ],
    src: ["IEC 60534-2-1"],
  },
  // -- Separators --
  souders_brown_k: {
    use: [
      "The empirical coefficient that sets the maximum allowable gas velocity in gas-liquid separators and knock-out drums.",
      "K depends on whether a demister is fitted, its type and pressure; values from the GPSA Engineering Data Book, API 12J and similar sources are commonly cited (note in the ChemIP Gas–liquid separator calculator). Foaming or viscous liquids call for a lower K.",
      "The ChemIP Gas–liquid separator diameter (Souders–Brown) calculator turns K into the maximum gas velocity and diameter.",
    ],
    faq: [
      { q: "How is K adjusted at high pressure?", a: "At high pressure the density difference shrinks and droplets separate less easily, so K is generally reduced, following the pressure correction of the source used." },
      { q: "How do horizontal and vertical separators differ?", a: "In vertical vessels gas flows against the droplet settling direction; in horizontal vessels gas flows sideways and the length gives droplets time to fall, so sizing methods differ." },
    ],
    src: ["Souders & Brown (1934), Ind. Eng. Chem. 26(1), 98–103", "Svrcek & Monnery (1993), Chem. Eng. Prog., Oct. 1993, 53–60"],
  },
  holdup_time: {
    use: [
      "The basis for liquid volume in separators, reflux drums and column bottoms, giving operators time to react when downstream pumps or controls upset.",
      "KOSHA GUIDE D-37-2012 requires column bottoms surge capacity of at least 1 minute from normal level, typically 2 minutes, and at least 5 minutes when feeding a reactor or a precision distillation column.",
      "The ChemIP Gas–liquid separator diameter (Souders–Brown) calculator sizes liquid volume from hold-up time and advises setting the time between alarm levels from company standards and vendor data.",
    ],
    faq: [
      { q: "What if hold-up time is too short?", a: "Level control becomes unstable, downstream pumps can run dry or cavitate, and gas can blow by through the liquid outlet." },
      { q: "What is the downside of a long hold-up time?", a: "A larger vessel costs more and holds more hazardous inventory, so provide only the response time needed." },
    ],
    src: ["KOSHA GUIDE D-37-2012"],
  },
  // -- Conduction, convection, radiation --
  fourier_law: {
    use: [
      "The basic equation for insulation thickness, wall conduction resistance and refractory temperature profiles.",
      "For a cylinder q = 2πkL·ΔT/ln(r₂/r₁), so doubling the insulation thickness cuts heat loss by less than half.",
      "The ChemIP Insulated pipe heat loss calculator treats cylindrical conduction and outer convection as resistances in series.",
    ],
    faq: [
      { q: "How are multilayer walls handled?", a: "Add the conduction resistance of each layer in series (plane L/(kA), cylinder ln(r₂/r₁)/(2πkL)) and divide the overall temperature difference by the total." },
      { q: "What if k varies with temperature?", a: "Use k at the mean temperature or the average of k(T) integrated over the range." },
    ],
    src: ["Incropera, Fundamentals of Heat and Mass Transfer, Ch. 2–3"],
  },
  thermal_conductivity: {
    use: [
      "Enters insulation thickness and heat loss, wall conduction resistance and the calculation of h from Nu.",
      "Insulation k rises with temperature, so use the mean-temperature value; wet insulation has a much higher k and performs poorly.",
      "The ChemIP Insulated pipe heat loss calculator asks for insulation k at the mean temperature.",
    ],
    faq: [
      { q: "Why does wet insulation perform worse?", a: "Water (about 0.6 W/(m·K)) replaces air (about 0.026 W/(m·K)) in the pores and k rises sharply; it also causes corrosion under insulation (CUI)." },
      { q: "Which k goes into Nu?", a: "The fluid's k. Solid k is used for the Biot number and wall conduction resistance." },
    ],
  },
  critical_radius: {
    use: [
      "The check for whether thin insulation on small pipes or wires could increase heat loss (cylinder r_cr = k/h).",
      "Ordinary process pipes are usually larger than r_cr, so insulating them reduces heat loss, but check small-bore tubing with high-k insulation.",
      "The ChemIP Insulated pipe heat loss calculator also reports the critical radius of insulation.",
    ],
    faq: [
      { q: "What is r_cr for k = 0.04 W/(m·K) and h = 10 W/(m²·K)?", a: "r_cr = 0.04/10 = 0.004 m (4 mm), smaller than the radius of most process pipes." },
      { q: "Why does wire insulation consider the critical radius?", a: "A wire must shed heat, so an outer insulation radius near r_cr maximises heat dissipation." },
    ],
    src: ["Incropera, Sec. 3.3"],
  },
  newton_cooling: {
    use: [
      "The starting equation for almost every heat transfer calculation with convection, such as exchangers, insulation and tank cooling.",
      "h is not a property but depends on flow conditions, so it must come from a correlation (Nu) or measurement.",
      "Find or enter h in the ChemIP In-tube convection coefficient (Nu) or Insulated pipe heat loss calculators to get the heat rate.",
    ],
    faq: [
      { q: "How is the cooling time of an object found?", a: "If the Biot number is below 0.1, use the lumped capacitance result (T − T∞)/(T₀ − T∞) = exp(−h·A·t/(ρ·V·c_p))." },
      { q: "Can radiation be handled the same way?", a: "Yes, by linearising with a radiation coefficient h_r = ε·σ·(T_s + T_sur)(T_s² + T_sur²) and adding it to the convective h." },
    ],
    src: ["Incropera, Ch. 1"],
  },
  convection_coeff: {
    use: [
      "Needed for insulation surface heat loss and exchanger U; obtain it from a correlation (Nu) or take a first estimate from typical ranges (Incropera Table 1.1).",
      "Outdoor insulated surfaces have a larger combined wind-and-radiation h than indoor ones; the note in the ChemIP Insulated pipe heat loss calculator puts windy outdoor conditions at 20–30 W/(m²·K) or more.",
      "Phase-change (boiling, condensing) coefficients are much larger than single-phase convection and use separate correlations.",
    ],
    faq: [
      { q: "How can h be increased?", a: "Raise velocity to increase turbulence or narrow the flow passage, but pressure drop rises too, so weigh both." },
      { q: "How do h and U differ?", a: "h is the convective coefficient on one surface; U combines convection on both sides, wall conduction and fouling in series." },
    ],
    src: ["Incropera, Table 1.1"],
  },
  nusselt: {
    use: [
      "The intermediate value for h = Nu·k/D; turbulent in-tube flow uses the Dittus–Boelter or Gnielinski equations.",
      "Fully developed laminar flow in a round tube has constant Nu = 3.66 for uniform wall temperature and 4.36 for uniform heat flux.",
      "The ChemIP In-tube convection coefficient (Nu) calculator assumes smooth tubes and fully developed flow (L/D ≥ 10); Dittus–Boelter can be off considerably, so check the Gnielinski result as well (calculator note).",
    ],
    faq: [
      { q: "What is the exponent n in Dittus–Boelter?", a: "In Nu = 0.023·Re^0.8·Pr^n, n = 0.4 when the fluid is heated and 0.3 when it is cooled." },
      { q: "How do Nu and the Biot number differ?", a: "Both have the form h·L/k, but Nu uses the fluid's k and Bi the solid's k." },
    ],
    src: ["Incropera, Sec. 8.5", "Gnielinski (1976), Int. Chem. Eng. 16, 359–368"],
  },
  prandtl: {
    use: [
      "Enters Nu correlations (Dittus–Boelter, Gnielinski) and depends only on fluid properties.",
      "High-Pr fluids such as oils have thin thermal boundary layers and h strongly affected by viscosity; very low-Pr fluids such as liquid metals do not use the ordinary correlations.",
      "The ChemIP In-tube convection coefficient (Nu) calculator computes Pr from c_p, μ and k.",
    ],
    faq: [
      { q: "What is the common unit error in Pr?", a: "c_p (J/(kg·K)), μ (Pa·s) and k (W/(m·K)) must be in SI; entering c_p in kJ gives a factor-of-1,000 error." },
      { q: "What Pr range does Dittus–Boelter cover?", a: "About 0.6–160 (Incropera)." },
    ],
    src: ["Incropera, Sec. 8.5"],
  },
  grashof: {
    use: [
      "Used for natural convection coefficients, such as heat loss from tanks and pipes in still air or cooling of indoor equipment.",
      "Ra = Gr·Pr separates laminar and turbulent natural convection; for a vertical plate transition is around Ra ≈ 10⁹ (Incropera).",
      "When Gr/Re² is around 1, consider natural and forced convection together; when it is much smaller than 1, forced convection alone.",
    ],
    faq: [
      { q: "What is β for an ideal gas?", a: "β = 1/T (absolute temperature), evaluated at the film temperature (mean of surface and fluid)." },
      { q: "Which characteristic length is used?", a: "The one specified by the correlation, for example height for a vertical plate and diameter for a horizontal cylinder." },
    ],
    src: ["Incropera, Ch. 9"],
  },
  biot: {
    use: [
      "In heating and cooling time calculations, the test of whether the temperature distribution inside a solid can be ignored.",
      "For Bi < 0.1 use the lumped capacitance method; above that use Heisler charts or series solutions.",
      "Thin steel shells or structures heated by fire often have a small Bi and are commonly estimated with the lumped method.",
    ],
    faq: [
      { q: "What is the characteristic length L_c?", a: "Volume / surface area: L for a plate of thickness 2L cooled on both sides, r/2 for a long cylinder and r/3 for a sphere." },
      { q: "What does a large Bi mean?", a: "Internal conduction resistance dominates surface convection, so internal temperature differences are large and the surface quickly approaches the fluid temperature." },
    ],
    src: ["Incropera, Ch. 5"],
  },
  fin_efficiency: {
    use: [
      "Used to design fins that add area where the gas-side h is small, as in air coolers, finned tubes and heat sinks.",
      "Effective area is A_b + η_f·A_fin, and the overall surface efficiency η_o = 1 − (A_fin/A_tot)(1 − η_f) enters the U calculation.",
      "Very long fins carry little heat at their tips and only lower the efficiency, so mL is kept in a reasonable range.",
    ],
    faq: [
      { q: "When do fins help most?", a: "On the low-h gas side, made thin and short from a high-conductivity material; on high-h liquid sides the benefit is small." },
      { q: "How is convection from the fin tip handled?", a: "Use a corrected length L_c = L + t/2 (rectangular fin) and keep the adiabatic-tip equation." },
    ],
    src: ["Incropera, Ch. 3"],
  },
  stefan_boltzmann: {
    use: [
      "The basic equation for radiant heat flux from furnaces, flares and fires and for heat loss from hot surfaces.",
      "Radiation goes as T⁴, so it dominates convection at high temperatures, and absolute temperature (K) must always be used.",
      "Insulation surface losses treat radiation by linearising it into h_r and combining it with convection; the h in the ChemIP Insulated pipe heat loss calculator likewise combines convection and radiation (calculator note).",
    ],
    faq: [
      { q: "What if temperatures are entered in °C?", a: "The T⁴ calculation is completely wrong; always convert to K." },
      { q: "What is the radiation exchange between two parallel plates?", a: "For infinite parallel plates, q = σ(T₁⁴ − T₂⁴)/(1/ε₁ + 1/ε₂ − 1)." },
    ],
    src: ["Incropera, Ch. 12–13"],
  },
  emissivity: {
    use: [
      "A surface property needed for radiation from hot pipes, furnace walls and flames and for radiant loss from insulation jackets.",
      "The same material varies widely with surface condition (polished, oxidised, painted) and temperature, so check the conditions behind literature values.",
      "Infrared thermometer readings depend on the emissivity setting; shiny metal surfaces tend to read lower than their true temperature.",
    ],
    faq: [
      { q: "Why does aluminium-jacketed insulation lose less heat?", a: "Smooth aluminium has low emissivity, so radiant loss is small; dirt and oxidation raise it." },
      { q: "When are emissivity and absorptivity equal?", a: "By Kirchhoff's law at the same wavelength and temperature; for a grey body they are taken as equal at all wavelengths." },
    ],
    src: ["Incropera, Ch. 12"],
  },
  blackbody: {
    use: [
      "The reference against which real-surface radiation is expressed through emissivity; small openings and cavities in furnaces behave nearly as blackbodies.",
      "By Wien's law the peak wavelength shortens at higher temperature, so room-temperature objects emit only infrared while hot flames also emit visible light.",
      "Radiation thermometers are calibrated against blackbody furnaces.",
    ],
    faq: [
      { q: "Is a blackbody black?", a: "It is an ideal surface that absorbs all radiation, which is not the same as its visible colour; white paint, for example, has high emissivity in the infrared." },
      { q: "What is the peak wavelength of a room-temperature (300 K) object?", a: "2898/300 ≈ 9.7 µm, in the infrared." },
    ],
    src: ["Incropera, Ch. 12"],
  },
  boiling_curve: {
    use: [
      "Reboilers, evaporators and boiler tubes are designed to operate in nucleate boiling, with a margin below the critical heat flux (CHF).",
      "In heat-flux-controlled devices such as electric heaters, exceeding CHF jumps to film boiling and the wall temperature soars and burns out; in wall-temperature-controlled devices such as steam heating, too large a superheat actually lowers the heat flux.",
      "CHF for pool boiling is estimated with the Zuber equation, about 1.2 MW/m² for water at 1 atm (Incropera).",
    ],
    faq: [
      { q: "Is a hotter reboiler steam always better?", a: "No. Too much superheat moves into transition boiling where the heat flux can fall, so operate within a suitable temperature difference." },
      { q: "What is the Leidenfrost effect?", a: "Droplets on a hot plate float on a vapour film and survive a long time; it corresponds to the minimum heat flux point of film boiling." },
    ],
    src: ["Incropera, Ch. 10"],
  },
  condensation: {
    use: [
      "Condenser film coefficients come from Nusselt theory; under the same conditions horizontal tubes give a higher h than vertical ones, so horizontal arrangements are common.",
      "Non-condensable gases (air, nitrogen) form a gas layer at the interface and cut h sharply, so they are vented.",
      "Air in-leakage is the main cause of poor vacuum condenser performance; KOSHA GUIDE D-37-2012 sets process-side pressure drop in vacuum condensers within 10–25 mmHg.",
    ],
    faq: [
      { q: "Is dropwise condensation used in design?", a: "Its h is high but hard to sustain, so ordinary designs conservatively assume film condensation." },
      { q: "Condenser performance suddenly dropped. What to check?", a: "First check for accumulated non-condensables, fouling or low flow on the cooling water side, and condensate backing up (poor drainage)." },
    ],
    src: ["Incropera, Ch. 10", "KOSHA GUIDE D-37-2012"],
  },
  sensible_heat: {
    use: [
      "The basic calculation of heater and cooler duty, Q = ṁ·c_p·ΔT; add latent heat ṁ·λ separately when there is a phase change.",
      "Over a wide temperature range c_p varies, so use the mean value over the range or an enthalpy difference (note in the ChemIP Sensible heat duty calculator).",
      "Find the duty with the ChemIP Sensible heat duty (Q = ṁ·cp·ΔT) calculator, then the area with the LMTD · heat exchanger calculator.",
    ],
    faq: [
      { q: "Which is larger, sensible or latent heat?", a: "Raising 1 kg of water by 1 K takes about 4.2 kJ, but evaporating it at 100 °C takes about 2,257 kJ, far more." },
      { q: "What is the sensible load in moist air?", a: "The heat that changes only the dry-bulb temperature without changing the humidity ratio." },
    ],
  },
  mass_flow: {
    use: [
      "The reference flow for heat and mass balances; gas volume changes with pressure and temperature, so working in mass flow avoids confusion.",
      "ṁ = ρ·Q = ρ·v·A converts to volume flow and velocity.",
      "Used for heat duty in the ChemIP Sensible heat duty (Q = ṁ·cp·ΔT) calculator.",
    ],
    faq: [
      { q: "How do I convert kg/h to kg/s?", a: "Divide by 3,600. With specific heat in kJ/(kg·K) and flow in kg/s, the duty comes out in kW." },
      { q: "How do mass flowmeters and differential-pressure meters differ?", a: "A Coriolis meter measures mass flow directly; a differential-pressure meter needs density to give mass flow." },
    ],
  },
  // -- Heat exchangers --
  lmtd: {
    use: [
      "The standard way to find required area A = Q/(U·F·ΔT_lm) when all four terminal temperatures are known.",
      "Shell-and-tube and crossflow exchangers multiply by a correction factor F; if F is too low (design standards set a minimum), consider more shells in series.",
      "The ChemIP LMTD · heat exchanger calculator assumes pure counterflow or parallel flow (F = 1), so apply F separately for multipass units (calculator note).",
    ],
    faq: [
      { q: "When is ε-NTU used instead of LMTD?", a: "When outlet temperatures are unknown and the performance of an existing exchanger is wanted; LMTD needs iteration there, ε-NTU solves directly." },
      { q: "What is the LMTD when both end temperature differences are equal?", a: "The formula becomes 0/0, and the LMTD is simply that temperature difference." },
    ],
    src: ["Incropera, Ch. 11", "Kern, Process Heat Transfer (1950)"],
  },
  flow_arrangement: {
    use: [
      "For the same terminal temperatures, counterflow has the larger LMTD and smaller area, and allows a temperature cross where the cold outlet is hotter than the hot outlet.",
      "In parallel flow the outlets only approach each other and cannot cross, but it is sometimes used to heat the cold fluid quickly at the inlet or to limit the maximum wall temperature.",
      "Switching between counterflow and parallel flow in the ChemIP LMTD · heat exchanger calculator shows the difference in area.",
    ],
    faq: [
      { q: "What is a temperature cross?", a: "The cold-fluid outlet is hotter than the hot-fluid outlet; it is possible in pure counterflow, but in a 1-2 shell-and-tube exchanger F drops sharply." },
      { q: "Does arrangement matter with a phase change?", a: "If one side stays at constant temperature, counterflow and parallel flow give the same LMTD, so the arrangement has no effect." },
    ],
  },
  overall_u: {
    use: [
      "The key value for exchanger area; resistances are added on a common reference area, for example 1/U_o = 1/h_o + R_f,o + wall resistance + (R_f,i + 1/h_i)·(A_o/A_i).",
      "Early designs start from typical U ranges for each fluid pair (textbooks, TEMA data) and are then confirmed by detailed calculation.",
      "The ChemIP LMTD · heat exchanger calculator asks for U including fouling resistance.",
    ],
    faq: [
      { q: "Which side should be improved to raise U?", a: "The side with the largest resistance (usually the low-h gas side or a viscous liquid side) gives the biggest gain." },
      { q: "How is U found in operation?", a: "Divide the measured duty Q by A·F·ΔT_lm and compare with the clean design U to judge fouling." },
    ],
    src: ["Incropera, Ch. 11"],
  },
  heat_transfer_area: {
    use: [
      "The final sizing result for an exchanger, A = Q/(U·F·ΔT_lm), with the design margin applied afterwards.",
      "If U and A are not on the same reference surface (usually the tube outside), the error equals the tube wall effect.",
      "The ChemIP LMTD · heat exchanger and Heat exchanger ε-NTU · area calculators give the required area.",
    ],
    faq: [
      { q: "How is the tube outside area calculated?", a: "A = N·π·d_o·L (N: number of tubes, L: effective length), with the tubesheet thickness removed from the effective length." },
      { q: "How much area margin is added?", a: "Often it is covered by the fouling factors; any extra margin follows the design basis and the purchaser's specification." },
    ],
  },
  fouling_factor: {
    use: [
      "Adding fouling resistance to U gives area margin for loss of performance in service.",
      "KOSHA GUIDE D-37-2012 gives 1.9×10⁻⁴ for treated industrial water, 1.9×10⁻³ for untreated industrial water, 1.9×10⁻⁴–4.8×10⁻⁴ for seawater and 1.9×10⁻⁴–9×10⁻⁴ m²·K/W for process fluids.",
      "Too large a fouling factor enlarges the area, lowers initial velocities and can actually speed up fouling, so look at operating data and cleaning intervals as well.",
    ],
    faq: [
      { q: "How much does fouling affect U?", a: "The higher the clean U, the larger the effect of the same fouling factor, so check the area margin as a fraction of clean U." },
      { q: "How is fouling tracked in operation?", a: "Calculate the actual U from measured temperatures and flows and estimate R_f = 1/U_actual − 1/U_clean." },
    ],
    src: ["KOSHA GUIDE D-37-2012", "TEMA Standards", "Incropera, Ch. 11"],
  },
  shell_and_tube: {
    use: [
      "The most common exchanger in chemical plants; design runs from fluid allocation (tube or shell) to duty, LMTD and F, estimated U, area, then pressure drop checks.",
      "KOSHA GUIDE D-37-2012 generally limits cooling-water-side pressure drop in coolers and condensers to 68.6 kPa and sets process-side pressure drop within 39.2–196 kPa.",
      "The ChemIP LMTD · heat exchanger and Heat exchanger ε-NTU · area calculators give area and outlet temperatures; they do not design shell passes or tube counts (calculator note).",
    ],
    faq: [
      { q: "Which fluid goes on the tube side?", a: "Usually fouling fluids (easier to clean), high-pressure fluids (thinner shell), corrosive fluids (alloy only for tubes) and cooling water." },
      { q: "What is the hazard of a tube rupture?", a: "High-pressure fluid can enter the low-pressure side, causing overpressure, contamination or reaction there, so the tube rupture case is included in the relief review." },
    ],
    src: ["TEMA Standards", "KOSHA GUIDE D-37-2012", "McCabe, Smith & Harriott, Ch. 15"],
  },
  effectiveness_ntu: {
    use: [
      "Used when outlet temperatures are unknown, such as predicting the outlets of an existing exchanger (rating) or checking a change in operating conditions.",
      "q = ε·C_min·(T_h,in − T_c,in) gives the duty directly, with none of the iteration of the LMTD method.",
      "The ChemIP Heat exchanger ε-NTU · area calculator uses the ε-NTU relations for each flow arrangement and matches the LMTD calculator for counterflow and parallel flow (calculator note).",
    ],
    faq: [
      { q: "When is ε-NTU used instead of LMTD?", a: "For rating, where area and U are known and outlet temperatures are sought; for sizing, where outlet temperatures are known and area is sought, LMTD is simpler." },
      { q: "Does effectiveness keep rising with NTU?", a: "No. It approaches a limit set by the flow arrangement, so beyond a point extra area adds little." },
    ],
    src: ["Incropera, Ch. 11", "Kays & London, Compact Heat Exchangers (1984)"],
  },
  hx_effectiveness: {
    use: [
      "Shows how much heat an exchanger transfers relative to the theoretical maximum, used for performance assessment and monitoring.",
      "With ε known, q = ε·C_min·ΔT_max gives the duty and outlet temperatures directly.",
      "The ChemIP Heat exchanger ε-NTU · area calculator finds ε from NTU, C_r and the flow arrangement.",
    ],
    faq: [
      { q: "Is ε = 1 possible?", a: "Only in theory, for a counterflow exchanger of infinite area. For parallel flow the limit is 1/(1 + C_r)." },
      { q: "What if ε falls in operation?", a: "Suspect fouling, bypassing or flow changes, and back-calculate U to check fouling." },
    ],
    src: ["Incropera, Ch. 11"],
  },
  ntu: {
    use: [
      "Expresses the thermal size of an exchanger and links directly to area through NTU = U·A/C_min.",
      "With a target effectiveness, find the required NTU from the ε-NTU relation, then set the area as A = NTU·C_min/U.",
      "The ChemIP Heat exchanger ε-NTU · area calculator computes NTU, ε and area together.",
    ],
    faq: [
      { q: "Is a larger NTU always better?", a: "Effectiveness approaches a limit, so beyond a point a larger NTU only adds area with little benefit." },
      { q: "Is it the same as the NTU of a packed column?", a: "The idea (change achieved divided by driving force) is similar, but the packed-column NTU is a separate quantity used for mass transfer height." },
    ],
    src: ["Incropera, Ch. 11"],
  },
  capacity_ratio: {
    use: [
      "Together with the flow arrangement, it sets effectiveness in the ε-NTU relations.",
      "When one side changes phase (condensing, boiling), C_r = 0 and every arrangement gives ε = 1 − exp(−NTU).",
      "In the ChemIP Heat exchanger ε-NTU · area calculator, enter a very large flow or specific heat on the phase-change side to make C_r approach 0 (calculator note).",
    ],
    faq: [
      { q: "What is special about a counterflow exchanger with C_r = 1?", a: "The temperature difference is the same along the whole length, and ε = NTU/(1 + NTU)." },
      { q: "Why does the C_min fluid matter?", a: "The theoretical maximum duty is reached when the C_min fluid changes by the full maximum temperature difference." },
    ],
    src: ["Incropera, Ch. 11"],
  },
  // -- Psychrometrics --
  psy_process: {
    use: [
      "In air handling, dryer and cooling tower design, state changes are drawn as paths on the chart (heating, cooling, humidifying, mixing) to get duties and moisture quantities.",
      "Sensible heating moves horizontally at constant humidity ratio, cooling below the dew point dehumidifies and moves towards saturation, and mixing lies on the straight line joining the two states.",
      "The ChemIP Psychrometric chart & properties calculator computes heating, cooling and mixing and plots them on the chart.",
    ],
    faq: [
      { q: "How is the cooling coil outlet state set?", a: "Real coils do not reach saturation because of bypass, so use the coil surface temperature (apparatus dew point) with a bypass factor, or measured outlet conditions." },
      { q: "How does adiabatic humidification move on the chart?", a: "Along a line of nearly constant wet-bulb temperature (enthalpy): dry-bulb falls and humidity ratio rises." },
    ],
    src: ["ASHRAE Handbook—Fundamentals, Ch. 1"],
  },
  dry_air_flow: {
    use: [
      "Moist-air heating, cooling and mixing must be balanced on dry-air mass flow, which stays the same when moisture changes.",
      "It is the airflow (m³/min) divided by the specific volume at that point; fan inlet and outlet airflows differ with temperature, but the dry-air flow is the same.",
      "The ChemIP Psychrometric chart & properties calculator derives it from airflow and uses it for coil duty and condensate.",
    ],
    faq: [
      { q: "How do moist-air mass flow and dry-air flow differ?", a: "Moist-air mass flow = dry-air flow × (1 + W); since W is at most a few tens of g/kg, the difference is a few percent at most." },
      { q: "How is the state of two mixed air streams found?", a: "Weight W and enthalpy by dry-air flow; on the chart the mixture lies on the straight line between the two states." },
    ],
  },
  air_volume_flow: {
    use: [
      "The basis for fan and duct selection; for heat balances, divide by the specific volume at that point to get dry-air mass flow.",
      "For the same mass flow, airflow measured at a hotter point is larger, so check the location and state the airflow refers to.",
      "The ChemIP Psychrometric chart & properties calculator converts airflow to dry-air flow.",
    ],
    faq: [
      { q: "What are CMM and CMH?", a: "m³/min (CMM) and m³/h (CMH); they differ by a factor of 60." },
      { q: "How do standard and actual airflow differ?", a: "Standard airflow is converted to a reference temperature and pressure; actual airflow is the volume at operating conditions, so state the reference." },
    ],
  },
  vapor_partial_pressure: {
    use: [
      "The link between dew point, humidity ratio and relative humidity; condensation starts when p_w reaches the saturation pressure at that temperature.",
      "Humidity ratio W = 0.622·p_w/(P − p_w) contains the total pressure P, so values differ in compressed air.",
      "Saturation pressure comes from the ChemIP Psychrometric chart & properties and Water saturation pressure · boiling point (IAPWS-IF97) calculators.",
    ],
    faq: [
      { q: "How is p_w found from relative humidity?", a: "p_w = φ × p_ws (saturation pressure at the dry-bulb temperature)." },
      { q: "What happens to p_w when air is compressed?", a: "At constant composition it rises with total pressure and the dew point rises, which is why compressed air drops condensate in the aftercooler." },
    ],
  },
  coil_load: {
    use: [
      "Sets the capacity of heating and cooling coils in air handlers and dryers and the amount of heating or cooling medium (steam, chilled water).",
      "Coil duty = dry-air flow × enthalpy difference; cooling coils remove sensible heat and condensation latent heat together.",
      "The ChemIP Psychrometric chart & properties calculator gives coil duty for heating and cooling processes.",
    ],
    faq: [
      { q: "How is the chilled water flow found?", a: "Coil duty / (water specific heat × chilled water temperature rise)." },
      { q: "What is the sensible heat ratio (SHR)?", a: "The sensible share of coil duty; the lower it is, the larger the dehumidification (latent) load." },
    ],
  },
  condensate: {
    use: [
      "Used to size cooling coil drain piping, traps and drain pans and to confirm dehumidification.",
      "Condensate = dry-air flow × (inlet W − outlet W); the coil duty includes its latent heat.",
      "The ChemIP Psychrometric chart & properties calculator shows the condensate rate for cooling processes.",
    ],
    faq: [
      { q: "Is there no condensate if the outlet air is above its dew point?", a: "If the coil surface is colder than the inlet air dew point, condensation can still occur on the surface, so look at coil surface temperature as well as outlet W." },
      { q: "What units are used?", a: "Usually kg/h, which for water is almost the same as L/h." },
    ],
  },
};

Object.assign(window, { GLOSSARY_GUIDE_FLUID_EN });
