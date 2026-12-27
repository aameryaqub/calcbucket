import type { Metadata } from 'next';

export interface VariableExplanation {
  symbol: string;
  name: string;
  description: string;
  unit?: string;
}

export interface WorkedExampleSeo {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface FaqSeo {
  q: string;
  a: string;
}

export interface PreselectedWidgetConfig {
  widget: 'ohms-law' | 'quadratic' | 'unit-converter' | 'final-grade' | 'average' | 'stamp-duty';
  ohmsLaw?: {
    solveFor: 'voltage' | 'current' | 'resistance' | 'power';
    values?: Partial<Record<'voltage' | 'current' | 'resistance' | 'power', string>>;
  };
  quadratic?: {
    a: string;
    b: string;
    c: string;
  };
  unitConverter?: {
    category: 'length' | 'area' | 'volume' | 'mass' | 'temperature' | 'speed';
    fromIndex: number;
    toIndex: number;
    initialInput?: string;
  };
  finalGrade?: {
    currentGrade: string;
    desiredGrade: string;
    finalWeight: string;
  };
  stampDuty?: {
    price: string;
    profile: 'uk-standard' | 'uk-first-time' | 'uk-additional';
  };
}

export interface CalculatorSeoEntry {
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  h1: string;
  metaTitle: string;
  metaDescription: string;
  formulaLatex: string;
  variablesExplanation: VariableExplanation[];
  howToUse: string[];
  workedExample: WorkedExampleSeo;
  useCases: string[];
  faqs: FaqSeo[];
  category: string;
  disciplineHub: { label: string; href: string };
  relatedSlugs: { label: string; href: string }[];
  priority: number;
}

export interface ProgrammaticVariationEntry extends CalculatorSeoEntry {
  parentSlug: string; // e.g. 'ohms-law'
  variation: string;  // e.g. 'voltage-calculator'
  preselectedConfig: PreselectedWidgetConfig;
}

export const PSEO_VARIATIONS: ProgrammaticVariationEntry[] = [
  // --- OHM'S LAW VARIATIONS ---
  {
    parentSlug: 'ohms-law',
    variation: 'voltage-calculator',
    slug: '/calculators/ohms-law/voltage-calculator',
    primaryKeyword: 'voltage calculator ohms law',
    secondaryKeywords: ['calculate voltage from current and resistance', 'V=IR calculator', 'DC voltage drop calculator'],
    h1: "Voltage Calculator (Ohm's Law V = I × R)",
    metaTitle: "Voltage Calculator (V = I × R) with Steps — CalcBucket",
    metaDescription: "Calculate electrical voltage in volts from current, resistance, or power using Ohm's Law. Free step-by-step derivations for students and engineers.",
    formulaLatex: 'V = I \\times R = \\frac{P}{I} = \\sqrt{P \\times R}',
    variablesExplanation: [
      { symbol: 'V', name: 'Voltage (Electric Potential)', description: 'Potential difference across the load or resistor.', unit: 'Volts (V)' },
      { symbol: 'I', name: 'Electric Current', description: 'Rate of electric charge flow through the circuit.', unit: 'Amperes (A)' },
      { symbol: 'R', name: 'Electrical Resistance', description: 'Opposition to current flow in the conductor.', unit: 'Ohms (Ω)' },
      { symbol: 'P', name: 'Electrical Power', description: 'Rate of energy transfer or heat dissipation.', unit: 'Watts (W)' },
    ],
    howToUse: [
      'Select Voltage (V) as the target variable (pre-selected for you).',
      'Enter any two known values among Current (I), Resistance (R), or Power (P).',
      'Click Solve to view exact voltage and step-by-step algebraic substitution.',
    ],
    workedExample: {
      title: 'Voltage Drop Across a 150 Ω Resistor',
      problem: 'Find the voltage across a 150 Ω resistor carrying 0.08 A (80 mA) of current.',
      steps: [
        'Identify knowns: I = 0.08 A and R = 150 Ω.',
        'Apply Ohm’s Law: V = I × R.',
        'Substitute values: V = 0.08 × 150 = 12 V.',
      ],
      answer: 'V = 12 V (and P = 0.96 W)',
    },
    useCases: [
      'Calculating voltage drop across LED current-limiting resistors.',
      'Sizing DC power supply rails for microcontroller and embedded boards.',
      'Diagnosing open-circuit vs. loaded terminal voltages in lab experiments.',
    ],
    faqs: [
      { q: 'How do you calculate voltage from current and resistance?', a: 'Multiply current in amperes (I) by resistance in ohms (R): V = I × R.' },
      { q: 'How do you find voltage when only power and resistance are known?', a: 'Use V = √(P × R), derived by substituting I = V/R into P = V × I.' },
      { q: 'Does Ohm’s Law apply to AC circuits?', a: 'For purely resistive AC loads, V = I × R holds using RMS values; for reactive loads, replace R with complex impedance Z.' },
      { q: 'What units must I enter for V = I × R?', a: 'Standard SI units are Volts (V), Amperes (A), and Ohms (Ω). Convert mA to A by dividing by 1,000.' },
    ],
    category: 'Physics',
    disciplineHub: { label: 'Applied Physics & Mechanics', href: '/physics' },
    relatedSlugs: [
      { label: 'Current Calculator (I = V/R)', href: '/calculators/ohms-law/current-calculator' },
      { label: 'Resistance Calculator (R = V/I)', href: '/calculators/ohms-law/resistance-calculator' },
      { label: 'Electrical Power Calculator', href: '/calculators/ohms-law/electrical-power-calculator' },
      { label: "Ohm's Law Suite", href: '/calculators/ohms-law' },
      { label: 'Energy & Work Calculator', href: '/physics/energy' },
    ],
    priority: 0.8,
    preselectedConfig: {
      widget: 'ohms-law',
      ohmsLaw: { solveFor: 'voltage', values: { current: '2', resistance: '6' } },
    },
  },
  {
    parentSlug: 'ohms-law',
    variation: 'current-calculator',
    slug: '/calculators/ohms-law/current-calculator',
    primaryKeyword: 'electric current calculator ohms law',
    secondaryKeywords: ['calculate amps from volts and ohms', 'I=V/R calculator', 'amperage calculator'],
    h1: "Current Calculator (Ohm's Law I = V / R)",
    metaTitle: "Electric Current Calculator (I = V / R) — CalcBucket",
    metaDescription: "Calculate electric current in amperes from voltage, resistance, or wattage. Instant step-by-step Ohm's Law solutions for circuit design.",
    formulaLatex: 'I = \\frac{V}{R} = \\frac{P}{V} = \\sqrt{\\frac{P}{R}}',
    variablesExplanation: [
      { symbol: 'I', name: 'Electric Current', description: 'Flow rate of electric charge solved in Amperes.', unit: 'Amperes (A)' },
      { symbol: 'V', name: 'Voltage', description: 'Applied electromotive force across the load.', unit: 'Volts (V)' },
      { symbol: 'R', name: 'Resistance', description: 'Total circuit resistance opposing current.', unit: 'Ohms (Ω)' },
      { symbol: 'P', name: 'Power', description: 'Active electrical power consumed by the load.', unit: 'Watts (W)' },
    ],
    howToUse: [
      'Current (I) is pre-selected as the unknown target.',
      'Enter Voltage (V) and Resistance (R), or Power (P) with either V or R.',
      'Review the computed current in Amperes alongside power dissipation.',
    ],
    workedExample: {
      title: 'Current Draw of a 24 V Heating Element',
      problem: 'A 24 V DC heater has a cold resistance of 4.8 Ω. What current does it draw?',
      steps: [
        'Identify knowns: V = 24 V, R = 4.8 Ω.',
        'Apply I = V / R.',
        'Compute: I = 24 / 4.8 = 5 A.',
      ],
      answer: 'I = 5 A (Power = 120 W)',
    },
    useCases: [
      'Selecting fuse and circuit breaker ratings for DC and resistive AC loads.',
      'Checking wire gauge ampacity to prevent conductor overheating.',
      'Verifying microcontroller GPIO pin current limits.',
    ],
    faqs: [
      { q: 'How do you calculate amps from volts and ohms?', a: 'Divide voltage in volts by resistance in ohms: I = V / R.' },
      { q: 'How do you calculate current from watts and volts?', a: 'Divide power in watts by voltage in volts: I = P / V.' },
      { q: 'What happens to current if resistance doubles at constant voltage?', a: 'Current is halved because I is inversely proportional to R.' },
      { q: 'Can resistance be zero in I = V / R?', a: 'No. Zero resistance implies an ideal short circuit where current approaches infinity.' },
    ],
    category: 'Physics',
    disciplineHub: { label: 'Applied Physics & Mechanics', href: '/physics' },
    relatedSlugs: [
      { label: 'Voltage Calculator (V = IR)', href: '/calculators/ohms-law/voltage-calculator' },
      { label: 'Resistance Calculator (R = V/I)', href: '/calculators/ohms-law/resistance-calculator' },
      { label: 'Electrical Power Calculator', href: '/calculators/ohms-law/electrical-power-calculator' },
      { label: "Ohm's Law Suite", href: '/calculators/ohms-law' },
      { label: 'Force Calculator', href: '/physics/force' },
    ],
    priority: 0.8,
    preselectedConfig: {
      widget: 'ohms-law',
      ohmsLaw: { solveFor: 'current', values: { voltage: '24', resistance: '4.8' } },
    },
  },
  {
    parentSlug: 'ohms-law',
    variation: 'resistance-calculator',
    slug: '/calculators/ohms-law/resistance-calculator',
    primaryKeyword: 'resistance calculator ohms law',
    secondaryKeywords: ['calculate ohms from volts and amps', 'R=V/I calculator', 'resistor value calculator'],
    h1: "Resistance Calculator (Ohm's Law R = V / I)",
    metaTitle: "Electrical Resistance Calculator (R = V / I) — CalcBucket",
    metaDescription: "Find electrical resistance in ohms from voltage, current, or power. Ideal for sizing resistors and analyzing DC/AC resistive circuits.",
    formulaLatex: 'R = \\frac{V}{I} = \\frac{V^2}{P} = \\frac{P}{I^2}',
    variablesExplanation: [
      { symbol: 'R', name: 'Resistance', description: 'Ratio of voltage across a conductor to current through it.', unit: 'Ohms (Ω)' },
      { symbol: 'V', name: 'Voltage', description: 'Potential difference across the resistive element.', unit: 'Volts (V)' },
      { symbol: 'I', name: 'Current', description: 'Current passing through the resistor.', unit: 'Amperes (A)' },
      { symbol: 'P', name: 'Power', description: 'Thermal power dissipated by the resistor.', unit: 'Watts (W)' },
    ],
    howToUse: [
      'Resistance (R) is pre-selected as the output variable.',
      'Enter Voltage and Current (or Power with Voltage/Current).',
      'Click Solve to get resistance in Ohms and verify wattage rating.',
    ],
    workedExample: {
      title: 'Sizing a Current-Limiting Resistor',
      problem: 'You need to drop 3 V across a resistor at 0.02 A (20 mA). What resistance is required?',
      steps: [
        'Knowns: V = 3 V, I = 0.02 A.',
        'Apply R = V / I.',
        'Compute: R = 3 / 0.02 = 150 Ω.',
      ],
      answer: 'R = 150 Ω (P = 0.06 W, safe for a 1/4 W resistor)',
    },
    useCases: [
      'Sizing series current-limiting resistors for LEDs and sensors.',
      'Determining equivalent load resistance from nameplate voltage and wattage.',
      'Lab verification of experimental V-I slope measurements.',
    ],
    faqs: [
      { q: 'How do I calculate resistor value from voltage and current?', a: 'Divide the voltage drop across the resistor by the desired current in amperes: R = V / I.' },
      { q: 'How do I find resistance from watts and volts?', a: 'Use R = V² / P. For example, a 120 V, 60 W bulb has R = 14400 / 60 = 240 Ω.' },
      { q: 'Why does resistor wattage rating matter?', a: 'If actual power I²R exceeds the resistor’s wattage rating (e.g., 0.25 W), the component will overheat.' },
      { q: 'Is resistance constant for all materials?', a: 'Only ohmic materials at constant temperature have constant R; semiconductors and tungsten filaments are non-ohmic.' },
    ],
    category: 'Physics',
    disciplineHub: { label: 'Applied Physics & Mechanics', href: '/physics' },
    relatedSlugs: [
      { label: 'Voltage Calculator (V = IR)', href: '/calculators/ohms-law/voltage-calculator' },
      { label: 'Current Calculator (I = V/R)', href: '/calculators/ohms-law/current-calculator' },
      { label: 'Electrical Power Calculator', href: '/calculators/ohms-law/electrical-power-calculator' },
      { label: "Ohm's Law Suite", href: '/calculators/ohms-law' },
      { label: 'Density Calculator', href: '/physics/density' },
    ],
    priority: 0.8,
    preselectedConfig: {
      widget: 'ohms-law',
      ohmsLaw: { solveFor: 'resistance', values: { voltage: '3', current: '0.02' } },
    },
  },
  {
    parentSlug: 'ohms-law',
    variation: 'electrical-power-calculator',
    slug: '/calculators/ohms-law/electrical-power-calculator',
    primaryKeyword: 'electrical power calculator watts',
    secondaryKeywords: ['watts calculator P=VI', 'joule heating calculator', 'power dissipation calculator'],
    h1: 'Electrical Power Calculator (P = V × I = I²R)',
    metaTitle: 'Electrical Power Calculator (Watts, P = VI) — CalcBucket',
    metaDescription: "Calculate electrical power in watts from voltage, current, and resistance using Joule's Law and Ohm's Law with step-by-step derivations.",
    formulaLatex: 'P = V \\times I = I^2 R = \\frac{V^2}{R}',
    variablesExplanation: [
      { symbol: 'P', name: 'Electrical Power', description: 'Rate of electrical energy conversion in Watts.', unit: 'Watts (W)' },
      { symbol: 'V', name: 'Voltage', description: 'Potential difference across the load.', unit: 'Volts (V)' },
      { symbol: 'I', name: 'Current', description: 'Electric current flowing through the load.', unit: 'Amperes (A)' },
      { symbol: 'R', name: 'Resistance', description: 'Load resistance.', unit: 'Ohms (Ω)' },
    ],
    howToUse: [
      'Power (P) is pre-selected as the target output.',
      'Enter any two known circuit quantities (V & I, I & R, or V & R).',
      'Click Solve to compute power in Watts and missing circuit values.',
    ],
    workedExample: {
      title: 'Power Dissipation in a 12 V, 2.5 A Load',
      problem: 'Calculate the power consumed by a 12 V DC motor drawing 2.5 A.',
      steps: [
        'Knowns: V = 12 V, I = 2.5 A.',
        'Apply Joule’s Law: P = V × I.',
        'Compute: P = 12 × 2.5 = 30 W.',
      ],
      answer: 'P = 30 W (Equivalent R = 4.8 Ω)',
    },
    useCases: [
      'Estimating battery runtime and inverter wattage requirements.',
      'Calculating thermal dissipation for MOSFETs, regulators, and resistors.',
      'Converting appliance voltage/current ratings into kW for energy billing.',
    ],
    faqs: [
      { q: 'What is the formula for electrical power in watts?', a: 'Power equals voltage times current (P = V × I), or equivalently I²R or V²/R.' },
      { q: 'How do I convert Watts to Kilowatts?', a: 'Divide watts by 1,000 (1 kW = 1,000 W).' },
      { q: 'Why does doubling current quadruple power loss?', a: 'Because resistive power loss scales with the square of current: P = I²R.' },
      { q: 'What is the difference between power (W) and energy (J or kWh)?', a: 'Power is the instantaneous rate of energy transfer (1 W = 1 J/s); energy is power multiplied by time.' },
    ],
    category: 'Physics',
    disciplineHub: { label: 'Applied Physics & Mechanics', href: '/physics' },
    relatedSlugs: [
      { label: 'Voltage Calculator (V = IR)', href: '/calculators/ohms-law/voltage-calculator' },
      { label: 'Current Calculator (I = V/R)', href: '/calculators/ohms-law/current-calculator' },
      { label: 'Energy & Work Calculator', href: '/physics/energy' },
      { label: "Ohm's Law Suite", href: '/calculators/ohms-law' },
      { label: 'CODATA 2022 Constants', href: '/constants' },
    ],
    priority: 0.8,
    preselectedConfig: {
      widget: 'ohms-law',
      ohmsLaw: { solveFor: 'power', values: { voltage: '12', current: '2.5' } },
    },
  },

  // --- QUADRATIC VARIATIONS ---
  {
    parentSlug: 'quadratic-formula',
    variation: 'discriminant-calculator',
    slug: '/calculators/quadratic-formula/discriminant-calculator',
    primaryKeyword: 'discriminant calculator',
    secondaryKeywords: ['b^2 - 4ac calculator', 'nature of roots calculator', 'quadratic discriminant'],
    h1: 'Discriminant Calculator (Δ = b² − 4ac)',
    metaTitle: 'Discriminant Calculator (b² − 4ac) with Steps — CalcBucket',
    metaDescription: 'Compute the quadratic discriminant Δ = b² − 4ac to classify real, repeated, or complex roots with step-by-step algebraic proofs.',
    formulaLatex: '\\Delta = b^2 - 4ac',
    variablesExplanation: [
      { symbol: 'a', name: 'Quadratic Coefficient', description: 'Non-zero coefficient of x².', unit: 'Real number (a ≠ 0)' },
      { symbol: 'b', name: 'Linear Coefficient', description: 'Coefficient of the x term.', unit: 'Real number' },
      { symbol: 'c', name: 'Constant Term', description: 'y-intercept constant of the parabola.', unit: 'Real number' },
      { symbol: '\\Delta', name: 'Discriminant', description: 'Determines root count and real vs. complex nature.', unit: 'Real number' },
    ],
    howToUse: [
      'Enter coefficients a, b, and c from ax² + bx + c = 0.',
      'Click Solve to compute Δ = b² − 4ac and classify the roots.',
      'Inspect the exact roots and parabola vertex coordinates.',
    ],
    workedExample: {
      title: 'Classifying Roots of 2x² − 4x + 2 = 0',
      problem: 'Find the discriminant and root classification for a = 2, b = −4, c = 2.',
      steps: [
        'Substitute into Δ = b² − 4ac: Δ = (−4)² − 4(2)(2).',
        'Simplify: Δ = 16 − 16 = 0.',
        'Since Δ = 0, there is one repeated real root x = −b / (2a) = 1.',
      ],
      answer: 'Δ = 0 (One repeated real root: x = 1)',
    },
    useCases: [
      'Determining whether a projectile reaches a target height (real vs. complex solutions).',
      'Testing tangency between a line and a parabola in analytic geometry.',
      'Analyzing damping regimes in second-order differential equations.',
    ],
    faqs: [
      { q: 'What does a negative discriminant mean?', a: 'When Δ < 0, the quadratic has no real x-intercepts and two complex conjugate roots.' },
      { q: 'What if the discriminant is a perfect square?', a: 'When Δ > 0 is a perfect square and coefficients are rational, the quadratic factors cleanly over the rationals.' },
      { q: 'What does Δ = 0 indicate geometrically?', a: 'The parabola’s vertex sits directly on the x-axis, touching it at a single tangent point.' },
      { q: 'Can a equal 0 in the discriminant?', a: 'If a = 0, the equation is linear (bx + c = 0), not quadratic.' },
    ],
    category: 'Algebra',
    disciplineHub: { label: 'Linear Algebra & Matrices', href: '/linear-algebra' },
    relatedSlugs: [
      { label: 'Quadratic Formula Calculator', href: '/calculators/quadratic-formula' },
      { label: 'Complex Roots Calculator', href: '/calculators/quadratic-formula/complex-roots-calculator' },
      { label: 'Vertex Form Calculator', href: '/calculators/quadratic-formula/vertex-form-calculator' },
      { label: 'Equation Solver', href: '/algebra/equation-solver' },
      { label: '2D Graphing Calculator', href: '/graphing' },
    ],
    priority: 0.8,
    preselectedConfig: {
      widget: 'quadratic',
      quadratic: { a: '2', b: '-4', c: '2' },
    },
  },
  {
    parentSlug: 'quadratic-formula',
    variation: 'complex-roots-calculator',
    slug: '/calculators/quadratic-formula/complex-roots-calculator',
    primaryKeyword: 'complex roots quadratic calculator',
    secondaryKeywords: ['imaginary roots calculator', 'solve quadratic with negative discriminant', 'a + bi roots'],
    h1: 'Complex Roots Quadratic Calculator (a ± bi)',
    metaTitle: 'Complex Roots Quadratic Calculator (a ± bi) — CalcBucket',
    metaDescription: 'Solve quadratic equations with negative discriminants to find exact imaginary and complex conjugate roots (a ± bi) step by step.',
    formulaLatex: 'x = \\frac{-b \\pm i\\sqrt{4ac - b^2}}{2a} \\quad (b^2 - 4ac < 0)',
    variablesExplanation: [
      { symbol: 'a, b, c', name: 'Quadratic Coefficients', description: 'Real coefficients of ax² + bx + c = 0 with a ≠ 0.' },
      { symbol: 'i', name: 'Imaginary Unit', description: 'Defined by i² = −1, representing √(−1).' },
      { symbol: 'x_{1,2}', name: 'Complex Conjugate Roots', description: 'Pair of roots of the form α + βi and α − βi.' },
    ],
    howToUse: [
      'Enter coefficients a, b, and c (pre-filled with x² + 2x + 5 = 0).',
      'Click Solve to evaluate Δ < 0 and factor out i = √(−1).',
      'View both complex conjugate roots and the parabola vertex.',
    ],
    workedExample: {
      title: 'Solving x² + 2x + 5 = 0',
      problem: 'Find the complex roots of x² + 2x + 5 = 0.',
      steps: [
        'Compute discriminant: Δ = 2² − 4(1)(5) = 4 − 20 = −16.',
        'Apply quadratic formula: x = (−2 ± √(−16)) / 2.',
        'Simplify √(−16) = 4i: x = (−2 ± 4i) / 2 = −1 ± 2i.',
      ],
      answer: 'x₁ = −1 + 2i, x₂ = −1 − 2i',
    },
    useCases: [
      'Finding underdamped characteristic roots in RLC circuits and mechanical vibrations.',
      'Solving characteristic polynomials in linear algebra and control theory.',
      'Verifying complex conjugate pairs in precalculus and engineering math.',
    ],
    faqs: [
      { q: 'Why do complex roots always appear in conjugate pairs?', a: 'For polynomials with real coefficients, if α + βi is a root then α − βi must also be a root.' },
      { q: 'How do you simplify √(−16)?', a: 'Factor out √(−1) = i, giving √16 · i = 4i.' },
      { q: 'Do complex roots show up on a real 2D x-y graph?', a: 'No, the real parabola never crosses the x-axis when roots are complex.' },
      { q: 'Can I convert complex roots to polar form?', a: 'Yes, use our Complex Number Calculator to convert a + bi into r·e^(iθ).' },
    ],
    category: 'Algebra',
    disciplineHub: { label: 'Linear Algebra & Matrices', href: '/linear-algebra' },
    relatedSlugs: [
      { label: 'Complex Number Calculator', href: '/complex-calculator' },
      { label: 'Discriminant Calculator', href: '/calculators/quadratic-formula/discriminant-calculator' },
      { label: 'Quadratic Formula Calculator', href: '/calculators/quadratic-formula' },
      { label: '2D Graphing Calculator', href: '/graphing' },
    ],
    priority: 0.8,
    preselectedConfig: {
      widget: 'quadratic',
      quadratic: { a: '1', b: '2', c: '5' },
    },
  },
  {
    parentSlug: 'quadratic-formula',
    variation: 'vertex-form-calculator',
    slug: '/calculators/quadratic-formula/vertex-form-calculator',
    primaryKeyword: 'parabola vertex calculator',
    secondaryKeywords: ['vertex form calculator', 'axis of symmetry calculator', 'standard to vertex form'],
    h1: 'Parabola Vertex & Axis of Symmetry Calculator',
    metaTitle: 'Parabola Vertex & Vertex Form Calculator — CalcBucket',
    metaDescription: 'Convert ax² + bx + c into vertex form a(x − h)² + k, find the vertex (h, k), axis of symmetry, and roots with step-by-step math.',
    formulaLatex: 'f(x) = a(x - h)^2 + k, \\quad h = -\\frac{b}{2a}, \\quad k = f(h)',
    variablesExplanation: [
      { symbol: '(h, k)', name: 'Parabola Vertex', description: 'Minimum (if a > 0) or maximum (if a < 0) turning point.' },
      { symbol: 'x = h', name: 'Axis of Symmetry', description: 'Vertical line bisecting the parabola.' },
      { symbol: 'a', name: 'Leading Coefficient', description: 'Controls vertical stretch and opening direction.' },
    ],
    howToUse: [
      'Enter standard form coefficients a, b, and c.',
      'Click Solve to compute h = −b/(2a), k = c − b²/(4a), and roots.',
      'Read the vertex coordinates and discriminant classification.',
    ],
    workedExample: {
      title: 'Vertex of y = x² − 6x + 5',
      problem: 'Find the vertex and axis of symmetry for y = x² − 6x + 5.',
      steps: [
        'Compute h = −(−6) / (2 × 1) = 3.',
        'Evaluate k = 3² − 6(3) + 5 = 9 − 18 + 5 = −4.',
        'Vertex form is y = (x − 3)² − 4.',
      ],
      answer: 'Vertex: (3, −4), Axis of Symmetry: x = 3',
    },
    useCases: [
      'Finding maximum projectile height and time-to-peak in kinematics.',
      'Optimizing profit or area functions modeled by quadratic equations.',
      'Sketching parabolas accurately without plotting dozens of points.',
    ],
    faqs: [
      { q: 'How do you find the vertex from standard form?', a: 'Compute h = −b / (2a), then plug x = h back into ax² + bx + c to get k.' },
      { q: 'How do you tell if the vertex is a minimum or maximum?', a: 'If a > 0 the parabola opens upward (minimum); if a < 0 it opens downward (maximum).' },
      { q: 'What is the axis of symmetry?', a: 'It is the vertical line x = −b / (2a) passing directly through the vertex.' },
      { q: 'Can a parabola have a vertex without real x-intercepts?', a: 'Yes, every non-degenerate parabola has a real vertex even when roots are complex.' },
    ],
    category: 'Algebra',
    disciplineHub: { label: 'Linear Algebra & Matrices', href: '/linear-algebra' },
    relatedSlugs: [
      { label: 'Quadratic Formula Calculator', href: '/calculators/quadratic-formula' },
      { label: 'Discriminant Calculator', href: '/calculators/quadratic-formula/discriminant-calculator' },
      { label: '2D Graphing Calculator', href: '/graphing' },
      { label: 'Derivative Calculator', href: '/derivatives' },
    ],
    priority: 0.8,
    preselectedConfig: {
      widget: 'quadratic',
      quadratic: { a: '1', b: '-6', c: '5' },
    },
  },

  // --- UNIT CONVERTER VARIATIONS ---
  {
    parentSlug: 'unit-converter',
    variation: 'meters-to-feet',
    slug: '/calculators/unit-converter/meters-to-feet',
    primaryKeyword: 'meters to feet converter',
    secondaryKeywords: ['m to ft calculator', 'convert meters to feet', '1 meter in feet'],
    h1: 'Meters to Feet Converter (m to ft)',
    metaTitle: 'Meters to Feet Converter (m to ft) — CalcBucket',
    metaDescription: 'Convert meters to feet accurately using the exact international foot definition (1 ft = 0.3048 m). Instant bidirectional length conversion.',
    formulaLatex: '\\text{ft} = \\frac{\\text{m}}{0.3048} \\approx \\text{m} \\times 3.280839895',
    variablesExplanation: [
      { symbol: 'm', name: 'Meters', description: 'SI base unit of length.', unit: 'Meters (m)' },
      { symbol: 'ft', name: 'Feet', description: 'International foot defined as exactly 0.3048 meters.', unit: 'Feet (ft)' },
    ],
    howToUse: [
      'Meters (m) to Feet (ft) is pre-selected in the converter.',
      'Enter any length in meters and click Convert.',
      'Use Swap to convert feet back to meters instantly.',
    ],
    workedExample: {
      title: 'Convert 10 Meters to Feet',
      problem: 'Convert a 10 m diving platform height into feet.',
      steps: [
        'Use exact conversion factor: 1 ft = 0.3048 m.',
        'Divide meters by 0.3048: 10 / 0.3048.',
        'Result: 32.80839895 ft.',
      ],
      answer: '10 m = 32.8084 ft',
    },
    useCases: [
      'Converting architectural blueprints between metric (m) and US customary (ft).',
      'Translating aviation altitude and athletic track/pool dimensions.',
      'Physics and civil engineering unit standardization.',
    ],
    faqs: [
      { q: 'How many feet are in 1 meter?', a: 'There are approximately 3.28084 feet in 1 meter (1 / 0.3048).' },
      { q: 'Is 1 foot exactly 0.3048 meters?', a: 'Yes, the international foot was standardized as exactly 0.3048 meters in 1959.' },
      { q: 'How do I convert meters to feet and inches?', a: 'Multiply meters by 3.28084, take the whole number as feet, and multiply the decimal remainder by 12 for inches.' },
      { q: 'Can I convert kilometers or miles here too?', a: 'Yes, select any length unit from the dropdowns or visit our Length Converter.' },
    ],
    category: 'Converters',
    disciplineHub: { label: 'Applied Physics & Mechanics', href: '/physics' },
    relatedSlugs: [
      { label: 'Length & Distance Converter', href: '/converters/length' },
      { label: 'Universal Unit Converter', href: '/unit-converter' },
      { label: 'Kilograms to Pounds', href: '/calculators/unit-converter/kilograms-to-pounds' },
      { label: 'MPH to KM/H Converter', href: '/calculators/unit-converter/mph-to-kmh' },
    ],
    priority: 0.8,
    preselectedConfig: {
      widget: 'unit-converter',
      unitConverter: { category: 'length', fromIndex: 0, toIndex: 3, initialInput: '10' },
    },
  },
  {
    parentSlug: 'unit-converter',
    variation: 'kilograms-to-pounds',
    slug: '/calculators/unit-converter/kilograms-to-pounds',
    primaryKeyword: 'kilograms to pounds converter',
    secondaryKeywords: ['kg to lbs calculator', 'convert kg to pounds', '1 kg in pounds'],
    h1: 'Kilograms to Pounds Converter (kg to lb)',
    metaTitle: 'Kilograms to Pounds Converter (kg to lbs) — CalcBucket',
    metaDescription: 'Convert kilograms (kg) to pounds (lb) using the exact avoirdupois pound definition (1 lb = 0.45359237 kg). Fast, accurate mass conversion.',
    formulaLatex: '\\text{lb} = \\frac{\\text{kg}}{0.45359237} \\approx \\text{kg} \\times 2.20462262',
    variablesExplanation: [
      { symbol: 'kg', name: 'Kilograms', description: 'SI base unit of mass.', unit: 'Kilograms (kg)' },
      { symbol: 'lb', name: 'Pounds', description: 'International avoirdupois pound.', unit: 'Pounds (lb)' },
    ],
    howToUse: [
      'Kilograms (kg) to Pounds (lb) is pre-selected.',
      'Type your mass in kilograms and click Convert.',
      'Click Swap to convert pounds back to kilograms.',
    ],
    workedExample: {
      title: 'Convert 75 kg to Pounds',
      problem: 'Convert a mass of 75 kg into pounds.',
      steps: [
        'Multiply by 2.20462262 (or divide by 0.453592).',
        '75 × 2.20462262 = 165.3467 lb.',
      ],
      answer: '75 kg ≈ 165.35 lb',
    },
    useCases: [
      'Converting international shipping and luggage weight allowances.',
      'Translating chemistry and physics lab mass measurements.',
      'Tracking fitness and body weight metrics across SI and US units.',
    ],
    faqs: [
      { q: 'How many pounds is 1 kilogram?', a: '1 kilogram is approximately 2.20462 pounds.' },
      { q: 'What is the quick mental estimate for kg to lbs?', a: 'Double the kg value and add 10% of the doubled result (e.g., 50 kg → 100 + 10 = 110 lb).' },
      { q: 'Is kilogram a unit of mass or weight?', a: 'Kilogram is strictly a unit of mass; on Earth’s surface it corresponds to weight under standard gravity g = 9.80665 m/s².' },
      { q: 'Can I convert grams and ounces here?', a: 'Yes, choose Grams or Ounces from the dropdowns.' },
    ],
    category: 'Converters',
    disciplineHub: { label: 'Applied Physics & Mechanics', href: '/physics' },
    relatedSlugs: [
      { label: 'Mass & Weight Converter', href: '/converters/mass' },
      { label: 'Density Calculator', href: '/physics/density' },
      { label: 'Meters to Feet Converter', href: '/calculators/unit-converter/meters-to-feet' },
      { label: 'Universal Unit Converter', href: '/unit-converter' },
    ],
    priority: 0.8,
    preselectedConfig: {
      widget: 'unit-converter',
      unitConverter: { category: 'mass', fromIndex: 0, toIndex: 3, initialInput: '75' },
    },
  },
  {
    parentSlug: 'unit-converter',
    variation: 'celsius-to-fahrenheit',
    slug: '/calculators/unit-converter/celsius-to-fahrenheit',
    primaryKeyword: 'celsius to fahrenheit converter',
    secondaryKeywords: ['C to F calculator', 'convert celsius to fahrenheit', 'temperature conversion'],
    h1: 'Celsius to Fahrenheit Converter (°C to °F)',
    metaTitle: 'Celsius to Fahrenheit Converter (°C to °F) — CalcBucket',
    metaDescription: 'Convert Celsius (°C) to Fahrenheit (°F) and Kelvin instantly with exact affine formula °F = °C × 9/5 + 32.',
    formulaLatex: 'T_{\\text{°F}} = T_{\\text{°C}} \\times \\frac{9}{5} + 32',
    variablesExplanation: [
      { symbol: 'T_{\\text{°C}}', name: 'Celsius Temperature', description: 'Metric scale where water freezes at 0 °C and boils at 100 °C.', unit: '°C' },
      { symbol: 'T_{\\text{°F}}', name: 'Fahrenheit Temperature', description: 'Scale where water freezes at 32 °F and boils at 212 °F.', unit: '°F' },
    ],
    howToUse: [
      'Celsius (°C) to Fahrenheit (°F) is pre-selected.',
      'Enter any temperature in °C (including negative values) and click Convert.',
      'Use Swap to convert Fahrenheit back to Celsius.',
    ],
    workedExample: {
      title: 'Convert 25 °C to Fahrenheit',
      problem: 'Convert standard room temperature (25 °C) to Fahrenheit.',
      steps: [
        'Multiply by 9/5 (1.8): 25 × 1.8 = 45.',
        'Add 32: 45 + 32 = 77 °F.',
      ],
      answer: '25 °C = 77 °F',
    },
    useCases: [
      'Converting weather forecasts and climate data between °C and °F.',
      'Translating chemistry lab temperatures before Ideal Gas Law (Kelvin) calculations.',
      'Setting culinary oven temperatures across US and European recipes.',
    ],
    faqs: [
      { q: 'At what temperature are Celsius and Fahrenheit equal?', a: 'They are equal at −40° (−40 °C = −40 °F).' },
      { q: 'Why do we add 32 when converting Celsius to Fahrenheit?', a: 'Because 0 °C corresponds to 32 °F on the Fahrenheit scale.' },
      { q: 'How do I convert Celsius to Kelvin?', a: 'Add 273.15 to the Celsius temperature: K = °C + 273.15.' },
      { q: 'What is normal human body temperature in both scales?', a: '37 °C equals 98.6 °F.' },
    ],
    category: 'Converters',
    disciplineHub: { label: 'Applied Physics & Mechanics', href: '/physics' },
    relatedSlugs: [
      { label: 'Temperature Converter', href: '/converters/temperature' },
      { label: 'Ideal Gas Law Calculator', href: '/chemistry/ideal-gas-law' },
      { label: 'Universal Unit Converter', href: '/unit-converter' },
      { label: 'Meters to Feet Converter', href: '/calculators/unit-converter/meters-to-feet' },
    ],
    priority: 0.8,
    preselectedConfig: {
      widget: 'unit-converter',
      unitConverter: { category: 'temperature', fromIndex: 0, toIndex: 1, initialInput: '25' },
    },
  },
  {
    parentSlug: 'unit-converter',
    variation: 'mph-to-kmh',
    slug: '/calculators/unit-converter/mph-to-kmh',
    primaryKeyword: 'mph to kmh converter',
    secondaryKeywords: ['miles per hour to kilometers per hour', 'mph to km/h calculator', 'speed converter'],
    h1: 'MPH to KM/H Speed Converter',
    metaTitle: 'MPH to KM/H Converter (Speed Calculator) — CalcBucket',
    metaDescription: 'Convert miles per hour (mph) to kilometers per hour (km/h), m/s, knots, and Mach using the exact factor 1 mph = 1.609344 km/h.',
    formulaLatex: 'v_{\\text{km/h}} = v_{\\text{mph}} \\times 1.609344',
    variablesExplanation: [
      { symbol: 'v_{\\text{mph}}', name: 'Miles per Hour', description: 'US/UK road speed unit.', unit: 'mph' },
      { symbol: 'v_{\\text{km/h}}', name: 'Kilometers per Hour', description: 'Metric road speed unit.', unit: 'km/h' },
    ],
    howToUse: [
      'Miles/hour (mph) to Kilometers/hour (km/h) is pre-selected.',
      'Enter speed in mph and click Convert.',
      'Swap or switch to m/s, knots, or Mach anytime.',
    ],
    workedExample: {
      title: 'Convert 65 mph to km/h',
      problem: 'Convert a US highway speed of 65 mph into km/h.',
      steps: [
        'Multiply by exact factor 1.609344: 65 × 1.609344.',
        'Result: 104.60736 km/h.',
      ],
      answer: '65 mph ≈ 104.61 km/h',
    },
    useCases: [
      'Comparing international highway speed limits.',
      'Converting vehicle velocity before kinematics and kinetic energy calculations.',
      'Translating wind speeds and aviation groundspeed.',
    ],
    faqs: [
      { q: 'How many km/h is 60 mph?', a: '60 mph is 96.56064 km/h (approximately 97 km/h).' },
      { q: 'How do I convert km/h to m/s?', a: 'Divide km/h by 3.6 (since 1 km = 1,000 m and 1 hr = 3,600 s).' },
      { q: 'Is 1.609344 exact?', a: 'Yes, because 1 international mile is defined as exactly 1,609.344 meters.' },
      { q: 'Can I convert to knots or Mach?', a: 'Yes, both Knots and Mach are available in the speed dropdowns.' },
    ],
    category: 'Converters',
    disciplineHub: { label: 'Applied Physics & Mechanics', href: '/physics' },
    relatedSlugs: [
      { label: 'Speed & Velocity Converter', href: '/converters/speed' },
      { label: 'Acceleration Solver', href: '/physics/acceleration' },
      { label: 'Meters to Feet Converter', href: '/calculators/unit-converter/meters-to-feet' },
      { label: 'Universal Unit Converter', href: '/unit-converter' },
    ],
    priority: 0.8,
    preselectedConfig: {
      widget: 'unit-converter',
      unitConverter: { category: 'speed', fromIndex: 2, toIndex: 1, initialInput: '65' },
    },
  },
];

export function validatePseoDataset(): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  const slugs = new Set<string>();
  const titles = new Set<string>();
  const descs = new Set<string>();

  for (const item of PSEO_VARIATIONS) {
    if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
    slugs.add(item.slug);

    if (titles.has(item.metaTitle)) errors.push(`Duplicate metaTitle: ${item.metaTitle}`);
    titles.add(item.metaTitle);

    if (descs.has(item.metaDescription)) errors.push(`Duplicate metaDescription: ${item.metaDescription}`);
    descs.add(item.metaDescription);

    if (!item.formulaLatex) errors.push(`Missing formulaLatex: ${item.slug}`);
    if (item.variablesExplanation.length < 1) errors.push(`Missing variablesExplanation: ${item.slug}`);
    if (!item.workedExample?.problem || item.workedExample.steps.length < 1) {
      errors.push(`Incomplete workedExample: ${item.slug}`);
    }
    if (item.useCases.length < 2) errors.push(`Need >= 2 useCases: ${item.slug}`);
    if (item.faqs.length < 4) errors.push(`Need >= 4 FAQs: ${item.slug}`);
    if (!item.preselectedConfig) errors.push(`Missing preselectedConfig: ${item.slug}`);
  }

  return { valid: errors.length === 0, errors };
}

export function buildSeoMetadata(entry: Pick<CalculatorSeoEntry, 'metaTitle' | 'metaDescription' | 'slug'>): Metadata {
  const canonical = `https://calcbucket.com${entry.slug}`;
  return {
    title: entry.metaTitle,
    description: entry.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: entry.metaTitle,
      description: entry.metaDescription,
      url: canonical,
      type: 'website',
      siteName: 'CalcBucket',
    },
    twitter: {
      card: 'summary_large_image',
      title: entry.metaTitle,
      description: entry.metaDescription,
    },
  };
}
