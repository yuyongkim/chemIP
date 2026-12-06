// Glossary practice notes · control — "In practice" (use), FAQ (faq) and sources (src) per term key. English.
// Same keys as glossary_guide_control.jsx. Shape: header comment of glossary_guide_registry.jsx. No Hangul in this file.
// Order: (1) controllers and control structures (2) control valves and instrumentation (3) dynamics and stability.
// Tuning calculator terms (tuning_rules and others) are in category thermo, so they live in glossary_guide_thermo_en.jsx.

const GLOSSARY_GUIDE_CONTROL_EN = {
  /* -- (1) controllers and control structures -- */
  pid_controller: {
    use: [
      "Flow and pressure loops usually use PI; slow loops such as temperature often use PID. Set initial values with the ChemIP 'PID tuning' calculator and compare tunings with 'Closed-loop simulation'.",
      "DCS vendors differ in controller form (ideal, series, parallel) and in gain and time units, so convert the form first when moving tuning values.",
    ],
    faq: [
      { q: "What do P, I and D each do?", a: "P acts at once in proportion to the current error, I removes offset using the accumulated error, and D anticipates using the rate of change of the error to reduce overshoot." },
      { q: "How do the series and ideal forms differ?", a: "The series form Kc(1 + 1/(τI·s))(1 + τD·s) makes P, I and D interact, so the same numbers behave differently from the ideal form." },
      { q: "In what order is a loop tuned?", a: "Get a process model (K, τ, θ) from a step test, set initial values with a tuning rule, then adjust gradually while watching setpoint and disturbance responses." },
    ],
  },
  proportional_action: {
    use: [
      "The classic P-only application is surge-tank level control, where offset is acceptable and the tank is meant to absorb flow variations.",
      "Check the gain units and proportional band notation: a proportional band of 50 % is a dimensionless gain Kc = 2.",
    ],
    faq: [
      { q: "What happens when the proportional band is narrowed?", a: "The gain rises, so the response is faster but more oscillatory; too narrow and the loop becomes unstable." },
      { q: "Why does P-only control leave an offset?", a: "With zero error the output returns to its bias value, but after a load change a different output is needed." },
    ],
  },
  integral_action: {
    use: [
      "Used in most process loops to remove offset. Too much integral action causes slow, large oscillations.",
      "Controllers set integral action either as minutes per repeat (integral time) or repeats per minute (its reciprocal), and entering it the wrong way round when copying values is a common mistake.",
    ],
    faq: [
      { q: "What happens when the integral time is reduced?", a: "Integral action gets stronger, so offset disappears faster but overshoot and oscillation grow." },
      { q: "Is integral-only control used?", a: "It is possible but slow, so it is rarely used." },
    ],
  },
  derivative_action: {
    use: [
      "Speeds up the response and reduces overshoot on slow, low-noise loops such as temperature. It is usually not used on noisy loops such as flow and pressure.",
      "To avoid the 'derivative kick' on a setpoint step, many controllers apply derivative action to the measurement instead of the error.",
    ],
    faq: [
      { q: "Can derivative action be used alone?", a: "No. With a constant error it gives no output, so it is used with P or PI." },
      { q: "Why add a derivative filter?", a: "To limit amplification of high-frequency noise that would make the valve chatter." },
    ],
  },
  integral_windup: {
    use: [
      "Occurs when the output stays saturated for a long time: start-up, valve fully open or closed, manual bypass, override (selector) control. Windup at the start of reactor heating can cause a large overshoot above setpoint.",
      "Enable the anti-windup feature of the DCS controller (integral stop at output limits, external reset feedback), and feed the saturation status of the secondary loop back to the primary controller of a cascade.",
    ],
    faq: [
      { q: "How is windup recognised?", a: "The integral term keeps building while the valve sits at its limit, and the output stays saturated for a while even after the error changes sign." },
      { q: "Why does it matter especially in override control?", a: "If the integral of the unselected controller keeps building, its output jumps when it takes over; external reset makes it track the selected output." },
    ],
  },
  feedback_control: {
    use: [
      "It corrects for unmeasured disturbances and model error, so it is the basis of almost every loop. It acts only after an error appears, so it is slow on processes with large dead time.",
      "KOSHA GUIDE A-R-3-2026 gives BPCS instrument loop failure as an initiating event with a frequency of 1×10⁻¹ per year, and does not credit a BPCS loop as an independent protection layer when that loop is the cause of the event.",
    ],
    faq: [
      { q: "What are the drawbacks of feedback control?", a: "It corrects only after the disturbance shows up in the controlled variable, so it is late, and poor tuning can itself create oscillation." },
      { q: "How are direct and reverse action chosen?", a: "Direct action raises the output when the measurement rises; reverse action lowers it. Choose from the process gain and valve action so that the loop gives negative feedback." },
    ],
    src: ["KOSHA GUIDE A-R-3-2026"],
  },
  feedforward_control: {
    use: [
      "Effective for heat exchangers with large feed-flow changes, boiler drum level (steam-flow feedforward) and combustion control. It is usually added to or multiplied with the feedback controller output.",
      "Start with static feedforward (gain only) and add lead–lag compensation when the dynamics of the disturbance path and the manipulated-variable path differ.",
    ],
    faq: [
      { q: "Is feedforward enough on its own?", a: "No. Model error and unmeasured disturbances remain, so it is combined with feedback." },
      { q: "What is three-element boiler control?", a: "A classic feedforward–feedback combination using drum level (feedback), steam flow (feedforward) and feedwater flow (cascade secondary)." },
    ],
  },
  cascade_control: {
    use: [
      "Typical uses are reactor temperature (primary) to jacket temperature or coolant flow (secondary), and column temperature to steam flow. The secondary loop catches coolant pressure and temperature swings before they disturb the reactor temperature.",
      "Tune the secondary (inner) loop first, then the primary loop. If the secondary loop is not in cascade mode, the primary output is disconnected and can wind up.",
    ],
    faq: [
      { q: "How fast must the secondary loop be?", a: "Clearly faster than the primary loop. If the secondary is slow, the two loops interact and performance gets worse." },
      { q: "What needs care when breaking and restoring cascade?", a: "When the secondary controller is switched to a local setpoint and back, check that setpoint tracking (bumpless transfer) prevents an output bump." },
    ],
  },
  ratio_control: {
    use: [
      "Used wherever the ratio of two streams governs quality or safety: combustion air to fuel, reactant mole ratio, dilution water. The ChemIP 'Stoichiometric air · Cst' calculator gives the reference value for the combustion ratio.",
      "Combustion control adds cross-limiting: on load increase air leads, on load decrease fuel leads, to avoid a fuel-rich mixture.",
    ],
    faq: [
      { q: "Who changes the ratio setting?", a: "Either the operator, or a higher-level controller such as an oxygen analyser controller that trims the ratio in a cascade arrangement." },
      { q: "What if the flowmeter ranges differ?", a: "The ratio factor must be scaled to the transmitter ranges. Without square-root extraction of differential-pressure flow signals, the ratio drifts with flow." },
    ],
  },
  setpoint: {
    use: [
      "Keep enough distance between operating setpoints and alarm or trip settings; too narrow a gap makes alarms and trips frequent under normal variation. For alarm management see KOSHA GUIDE P-116-2012.",
      "Large setpoint steps cause proportional and derivative kick, so use setpoint ramps or forms that apply P and D to the measurement.",
    ],
    faq: [
      { q: "How do a setpoint and an alarm setting differ?", a: "A setpoint is the control target; an alarm setting is the limit at which the operator must act." },
      { q: "What is a remote setpoint?", a: "A setpoint supplied by another controller's output; the secondary controllers of cascade and ratio control run this way." },
    ],
  },
  controlled_variable: {
    use: [
      "Choosing controlled variables is the first step of control strategy design: pick variables that reflect quality or safety directly and can be measured quickly and accurately; if composition is hard to measure, use an inferential variable such as a sensitive tray temperature.",
      "Measurements for safety functions are kept separate from control measurements. KOSHA GUIDE A-R-3-2026 credits only one independent protection layer when the BPCS and the alarm share the same sensor.",
    ],
    faq: [
      { q: "Is the PV the same as the controlled variable?", a: "The PV (process value) is the measured value of the controlled variable, and the two terms are often used interchangeably." },
      { q: "How are controlled and manipulated variables paired?", a: "Pick the manipulated variable with a large, fast effect on the controlled variable; in multivariable processes the relative gain array (RGA) shows the interactions." },
    ],
    src: ["KOSHA GUIDE A-R-3-2026"],
  },
  manipulated_variable: {
    use: [
      "Choose a variable that affects the controlled variable quickly and strongly with little interaction with other loops. It is usually a control valve opening, sometimes pump speed (variable-frequency drive).",
      "Check the operating range: if the valve sits near saturation in normal operation, there is no room to absorb disturbances.",
    ],
    faq: [
      { q: "What happens when the manipulated variable saturates?", a: "Control is effectively lost and integral windup sets in; review valve size and operating point." },
      { q: "Can one manipulated variable control two variables?", a: "Not at the same time; override (selector) control chooses one variable depending on conditions." },
    ],
  },
  disturbance: {
    use: [
      "When choosing a control strategy, first ask which disturbance is largest and whether it can be measured. If measurable, feedforward helps; if it enters a secondary loop, cascade is effective.",
      "Typical reactor disturbances are coolant temperature and pressure swings and feed temperature or composition changes. The ChemIP 'Closed-loop simulation' calculator compares load-disturbance responses.",
    ],
    faq: [
      { q: "Is tuning for disturbances different from tuning for setpoint changes?", a: "Yes. Tuning for disturbance rejection can give large overshoot on setpoint changes, so tune for the one that matters or use setpoint weighting (two-degree-of-freedom form)." },
      { q: "What about disturbances that cannot be measured?", a: "Feedback control corrects them through the error." },
    ],
  },
  control_offset: {
    use: [
      "Quality or safety variables that cannot tolerate offset need at least PI control; where offset does not matter, such as surge-tank level, P control is enough.",
      "For integrating processes (such as level), P control leaves no offset for setpoint changes but does leave offset for load disturbances.",
    ],
    faq: [
      { q: "How large is the offset under P control?", a: "For a setpoint step on a self-regulating first-order process, offset = step size/(1 + Kc·K)." },
      { q: "Why does integral action remove offset?", a: "The integral term keeps changing while the error is not zero, so steady state is reached only when the error is zero." },
    ],
  },
  dcs: {
    use: [
      "Handles normal operating control (BPCS); sensors, logic solvers and final elements are kept separate from the safety instrumented system (SIS). KOSHA GUIDE A-R-3-2026 generally treats an SIS that is functionally independent of the BPCS as an independent protection layer.",
      "Changes to DCS alarm settings and interlock bypass permissions fall under management of change; for interlock management see KOSHA GUIDE P-133-2013.",
    ],
    faq: [
      { q: "How do a DCS and a PLC differ?", a: "A DCS was strongest in continuous loop control and operator displays, a PLC in sequential and discrete control; today their functions overlap a lot." },
      { q: "Can the DCS take over SIS functions?", a: "Safety functions are normally built as a separate SIS under IEC 61511; putting them in the same system makes independence hard to claim." },
    ],
    src: ["KOSHA GUIDE A-R-3-2026", "KOSHA GUIDE P-133-2013"],
  },

  /* -- (2) control valves and instrumentation -- */
  control_valve: {
    use: [
      "Many loop performance problems come from the valve (stiction, hysteresis, wrong size). A positioner improves opening accuracy, and the valve should be checked before the loop is tuned.",
      "Choose the flow characteristic from the installed conditions (how pressure drop is shared in the system) and check the size with the ChemIP 'Control valve Cv · Kv (IEC 60534-2-1)' calculator.",
      "Control valve failure is a common initiating event in LOPA. KOSHA GUIDE A-R-3-2026 gives an example frequency of 1×10⁻¹ per year for control valve failure.",
    ],
    faq: [
      { q: "When is linear or equal-percentage chosen?", a: "If the valve takes a large share of the system pressure drop, linear; if a small share, so that valve differential pressure changes a lot with flow, equal-percentage makes the installed characteristic closer to linear." },
      { q: "Can a control valve serve as a safety shutoff?", a: "Its leakage class and failure modes may differ from a shutoff valve, so safety shutoff is normally given to a separate shutoff valve (an SIS final element)." },
    ],
    src: ["KOSHA GUIDE A-R-3-2026", "IEC 60534-2-1"],
  },
  valve_fail_position: {
    use: [
      "Set the failure position so that, on loss of instrument air or power, each valve takes the process to the safe side. Check it in HAZOP and similar reviews assuming all instrument power is lost at once.",
      "KOSHA GUIDE C-C-84-2026, for VOC incinerators, sets emergency vent valves fail open, double block valves on the fuel line fail close, and the bleed valve between them fail open.",
      "On P&IDs it is marked FO, FC or FL (fail locked in last position) (legend of KOSHA GUIDE C-C-12-2026).",
    ],
    faq: [
      { q: "How is the failure position decided?", a: "Work out what happens if the valve sticks open and if it sticks closed, and choose the less hazardous one. Even with a valve set FO, check that downstream equipment is not overpressured or flooded." },
      { q: "Does valve action affect the controller setting?", a: "Yes. Whether the valve is air-to-open or air-to-close enters the loop sign, so it is considered together with the process gain when choosing direct or reverse action." },
      { q: "When is FL used?", a: "When neither open nor closed is safer and holding the last position is judged better. On a prolonged loss of air the position may not hold, so this must be checked." },
    ],
    src: ["KOSHA GUIDE C-C-84-2026", "KOSHA GUIDE C-C-12-2026"],
  },
  valve_cv: {
    use: [
      "Control valve sizing starts by calculating the Cv required at maximum, normal and minimum flow and comparing it with the rated Cv. The ChemIP 'Control valve Cv · Kv (IEC 60534-2-1)' calculator does this.",
      "An oversized valve runs at small openings with poor controllability; an undersized one cannot pass maximum flow. Under flashing or choked flow, the simple q = Cv·√(ΔP/SG) does not apply.",
    ],
    faq: [
      { q: "How are Cv and Kv converted?", a: "Cv ≈ 1.156·Kv." },
      { q: "How are gases handled?", a: "Because of compressibility, the gas equations with an expansion factor and the pressure differential ratio limit (xT) are used (IEC 60534-2-1)." },
    ],
    src: ["IEC 60534-2-1", "ANSI/ISA-75.01.01"],
  },
  instrument_symbols: {
    use: [
      "Basic to reading P&IDs and HAZOP nodes so that control loops and safety instrumentation (interlocks, SIS) are told apart. P&ID symbols are covered by KOSHA GUIDE C-C-12-2026.",
      "FO, FC and FL next to a valve symbol show its position on loss of instrument air (legend of C-C-12-2026).",
    ],
    faq: [
      { q: "How do TIC and TICA differ?", a: "TIC is a temperature indicating controller; the added A means it also has an alarm. The alarm direction is added as H or L, as in TAH and TAL." },
      { q: "What are modifier letters after the first letter?", a: "They qualify the measured variable, such as D (differential), F (ratio) and Q (totalise); for example, PDI is a differential pressure indicator." },
    ],
    src: ["KOSHA GUIDE C-C-12-2026", "ANSI/ISA-5.1"],
  },

  /* -- (3) dynamics and stability -- */
  process_gain: {
    use: [
      "In tuning rules Kc is roughly proportional to 1/K, so the process gain must be known. In nonlinear processes whose gain changes with operating point, tuning that works at one point oscillates or is sluggish at another.",
      "If the controller gain is dimensionless %/%, express the process gain on the same basis (transmitter range and valve output %).",
    ],
    faq: [
      { q: "How is the process gain measured?", a: "Step the output in manual and divide the change at the new steady state by the input change. It can be entered in the two-point fit of the ChemIP 'PID tuning' calculator." },
      { q: "Why does the sign of the gain matter?", a: "It sets direct or reverse controller action. A wrong choice gives positive feedback and drives the output to one end." },
    ],
  },
  time_constant: {
    use: [
      "A measure of process response speed, an input to tuning rules and also used to judge measurement lag. A thermowell with a large time constant detects a reactor temperature rise late.",
      "For a mixing tank τ = V/q, so the response slows when flow falls, a typical case of dynamics changing with operating point.",
    ],
    faq: [
      { q: "How are time constant and dead time told apart?", a: "During the dead time the output does not change at all; after it, the output changes exponentially according to the time constant." },
      { q: "What is the time constant of first-order systems in series?", a: "The time constants do not simply add; the overall response becomes S-shaped (higher order) and is usually approximated as first order plus dead time." },
    ],
  },
  dead_time: {
    use: [
      "Dead time limits the achievable control performance. Analyser sampling delay, long transport piping and thermowells are the main causes, so moving the measurement closer is often the most effective improvement.",
      "Tuning results are sensitive to the ratio θ/τ; the ChemIP 'PID tuning' calculator lets you vary θ and compare rules.",
    ],
    faq: [
      { q: "What can be done about large dead time?", a: "Lower the controller gain and consider feedforward or a Smith predictor." },
      { q: "How is transport dead time estimated?", a: "Pipe volume divided by volumetric flow; dead time grows as flow falls." },
    ],
  },
  first_order_system: {
    use: [
      "Fitting a step test to a first-order (plus dead time) model is the starting point of PID tuning. Mixing tanks, thermocouples and thermowells respond roughly this way.",
      "It takes 4τ to reach about 98 % of the final change, which is used to estimate test duration or measurement lag.",
    ],
    faq: [
      { q: "How is τ read from a step response?", a: "It is the time to reach 63.2 % of the final change, after subtracting any dead time." },
      { q: "Does a first-order system overshoot?", a: "No. Overshoot means second or higher order, or a closed-loop response that includes a controller." },
    ],
  },
  second_order_system: {
    use: [
      "The reference model for describing closed-loop overshoot and settling time with the damping coefficient; a tuning target (overshoot in %) can be translated into ζ.",
      "The ChemIP 'Transfer-function tools' calculator shows step responses for different ζ and τ.",
    ],
    faq: [
      { q: "Is ζ = 1 the best response?", a: "It is the fastest response without oscillation, but in practice a little overshoot is often accepted for a faster response." },
      { q: "Do processes often oscillate on their own?", a: "Rarely. Most processes are overdamped; oscillation mainly arises in the closed loop with the controller." },
    ],
  },
  damping_coefficient: {
    use: [
      "Tuning results are rated by the damping coefficient. Seborg et al. give 0.4–0.8 as a practical compromise between speed and oscillation.",
      "Do not confuse ζ with the decay ratio: a quarter decay ratio corresponds to ζ ≈ 0.22.",
    ],
    faq: [
      { q: "How is overshoot found from the damping coefficient?", a: "OS = exp(−πζ/√(1 − ζ²)); for ζ = 0.5 it is about 16 %." },
      { q: "What happens at ζ = 0?", a: "The response oscillates without damping." },
    ],
    src: ["Seborg, Edgar, Mellichamp & Doyle, Process Dynamics and Control"],
  },
  decay_ratio: {
    use: [
      "Measured directly from two peak heights on a plant trend, so it gives a quick read on tuning.",
      "The quarter decay targeted by Ziegler–Nichols corresponds to about 50 % overshoot for a second-order system, which is aggressive and may not suit loops where overshoot is hazardous, such as reactor temperature.",
    ],
    faq: [
      { q: "How are decay ratio and overshoot related?", a: "For a second-order system, decay ratio = overshoot²." },
      { q: "From where are peak heights measured?", a: "From the new steady state (final value)." },
    ],
  },
  control_overshoot: {
    use: [
      "For loops such as reactor temperature or pressure, where exceeding setpoint moves toward alarm or interlock limits, an overshoot limit is set as the tuning target.",
      "The ChemIP 'Transfer-function tools' calculator shows how overshoot depends on ζ, and 'Closed-loop simulation' shows overshoot for each tuning.",
    ],
    faq: [
      { q: "How can overshoot be reduced?", a: "Lower the controller gain or lengthen the integral time, and use setpoint ramps or setpoint weighting (two-degree-of-freedom form)." },
      { q: "What decay ratio does 50 % overshoot correspond to?", a: "For a second-order system, decay ratio = 0.5² = 0.25, i.e. quarter decay." },
    ],
  },
  rise_time_settling_time: {
    use: [
      "Performance indices for comparing tunings, measured in setpoint-change tests. The ChemIP 'Transfer-function tools' and 'Closed-loop simulation' calculators show them.",
      "Unless the definition is stated (first arrival or 10–90 %, ±2 % or ±5 %), values cannot be compared.",
    ],
    faq: [
      { q: "Does a shorter rise time mean a shorter settling time?", a: "Not necessarily. Raising the gain shortens the rise time, but oscillation can lengthen the settling time." },
      { q: "What is the settling time of a first-order system?", a: "About 4τ for the ±2 % band (add any dead time separately)." },
    ],
  },
  transfer_function: {
    use: [
      "Process, instruments, valve and controller are connected as blocks to analyse the response and stability of the whole loop. The ChemIP 'Transfer-function tools' calculator computes step responses, Routh arrays and Bode data.",
      "It is a deviation-variable model linearised around an operating point, so it is re-derived if the operating point changes a lot.",
    ],
    faq: [
      { q: "What is the transfer function of blocks in series?", a: "The product of the individual transfer functions." },
      { q: "How is a closed-loop transfer function obtained?", a: "Divide the product of the forward-path transfer functions by 1 plus the product of all transfer functions around the loop." },
    ],
  },
  laplace_transform: {
    use: [
      "Turns linear differential equations into algebraic ones so loops can be analysed with transfer functions and block diagrams; most process-control calculation problems in the Korean chemical engineering exam are solved this way.",
      "The final value theorem gives steady-state offset directly (for stable systems only).",
    ],
    faq: [
      { q: "When can the final value theorem not be used?", a: "When s·F(s) has poles in the right half-plane or on the imaginary axis (unstable or sustained oscillation)." },
      { q: "What is e^(−θs)?", a: "The Laplace transform of a dead time θ." },
    ],
  },
  bode_plot: {
    use: [
      "Gain and phase margins are read from it to judge the robustness of a tuning; the ChemIP 'Transfer-function tools' calculator draws it.",
      "Dead time leaves the amplitude ratio unchanged and only adds phase lag, so the effect of growing dead time is easy to see on a Bode plot.",
    ],
    faq: [
      { q: "What is the corner frequency of a first-order Bode plot?", a: "ω = 1/τ; above it the amplitude ratio falls at −20 dB/decade and the phase approaches −90°." },
      { q: "How does it differ from a Nyquist plot?", a: "Both show the same frequency response: Bode as two plots of amplitude ratio and phase, Nyquist as one curve in the complex plane." },
    ],
  },
  gain_margin: {
    use: [
      "Shows how much the process gain can change with operating point before instability. Seborg et al. recommend 1.7–2.0 or more.",
      "Since GM = Ku/Kc, Ziegler–Nichols P-only tuning (Kc = 0.5Ku) has a gain margin of 2.",
    ],
    faq: [
      { q: "What is it in dB?", a: "GM(dB) = 20·log10(GM), so 2 is about 6 dB." },
      { q: "Is an adequate gain margin enough?", a: "With a small phase margin the loop is vulnerable to more dead time, so check both margins." },
    ],
    src: ["Seborg, Edgar, Mellichamp & Doyle, Process Dynamics and Control"],
  },
  phase_margin: {
    use: [
      "A robustness index that shows whether the loop stays stable if dead time grows. Seborg et al. recommend 30–45° or more.",
      "It can be checked with the Bode tool of the ChemIP 'Transfer-function tools' calculator.",
    ],
    faq: [
      { q: "How much extra dead time does the phase margin allow?", a: "Δθ = PM (in radians)/ωgc, where ωgc is the gain crossover frequency." },
      { q: "What if the phase margin is zero?", a: "The loop is at the stability limit and oscillates continuously." },
    ],
    src: ["Seborg, Edgar, Mellichamp & Doyle, Process Dynamics and Control"],
  },
  routh_hurwitz: {
    use: [
      "Used to find the stability limit of controller gain (Ku) analytically; a frequent topic in process-control calculation problems of the Korean chemical engineering exam.",
      "The ChemIP 'Transfer-function tools' calculator builds a Routh array from the characteristic-equation coefficients and counts right-half-plane roots.",
    ],
    faq: [
      { q: "How is Ku found?", a: "Build the Routh array with Kc as an unknown and find the Kc at which a first-column element becomes zero." },
      { q: "What if an entire row becomes zero?", a: "There are root pairs symmetric about the origin (for example on the imaginary axis); continue with an auxiliary equation formed from the row above." },
    ],
  },
  ziegler_nichols: {
    use: [
      "A classic way to get initial tuning values quickly in the field without a model. The ChemIP 'PID tuning' and 'Closed-loop simulation' calculators compare it with other rules.",
      "It aims at quarter decay and overshoots strongly, so for loops where overshoot is hazardous, such as reactor temperature, reduce the gain or use more conservative rules such as IMC or SIMC.",
    ],
    faq: [
      { q: "Can the ultimate-sensitivity test be done on a running plant?", a: "It requires sustained oscillation, so avoid it on hazardous loops and get Ku and Pu from a relay test or a step-response model." },
      { q: "Is there a Ziegler–Nichols method that uses a step response?", a: "Yes, an open-loop method that sets the controller from the maximum slope and delay of the reaction curve." },
    ],
  },
};

Object.assign(window, { GLOSSARY_GUIDE_CONTROL_EN });
