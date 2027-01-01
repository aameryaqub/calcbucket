export type GuideCategory =
  | 'Algebra'
  | 'Physics & Circuits'
  | 'Calculus'
  | 'Scientific Notation';

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  formulaLatex?: string;
  bullets?: string[];
  practiceProblems?: {
    question: string;
    solutionSteps: string;
    answer: string;
  }[];
}

export interface GuideArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: GuideCategory;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  summary: string;
  targetCalculator: {
    label: string;
    href: string;
    description: string;
  };
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  relatedCalculators: { label: string; href: string }[];
}

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: 'how-to-find-the-discriminant-step-by-step',
    title: 'How to Find the Discriminant Step by Step (b² − 4ac)',
    metaTitle: 'How to Find the Discriminant (b² − 4ac) Guide',
    metaDescription:
      'Learn how to calculate the quadratic discriminant b² − 4ac step by step, classify real vs. complex roots, and verify answers with our Quadratic Formula Calculator.',
    category: 'Algebra',
    readTime: '6 min read',
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
    summary:
      'Master the quadratic discriminant Δ = b² − 4ac to predict whether any second-degree equation has two real roots, one repeated root, or two complex conjugate roots before solving.',
    targetCalculator: {
      label: 'Open Quadratic Formula Calculator',
      href: '/quadratic',
      description:
        'Compute exact radical roots, discriminant classification, and parabola vertex coordinates instantly.',
    },
    sections: [
      {
        heading: 'What Is the Quadratic Discriminant?',
        paragraphs: [
          'In any standard quadratic equation ax² + bx + c = 0 (where a ≠ 0), the expression under the square root sign in the quadratic formula is called the discriminant, denoted by Δ (Delta).',
          'Because square roots behave differently for positive numbers, zero, and negative numbers, evaluating Δ = b² − 4ac immediately tells you the number and type of solutions without finishing the full formula.',
        ],
        formulaLatex: '\\Delta = b^2 - 4ac, \\qquad x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}',
      },
      {
        heading: 'The 3 Discriminant Cases Explained',
        paragraphs: [
          'Once you compute Δ, compare its sign against zero to classify the roots and the geometry of the parabola y = ax² + bx + c:',
        ],
        bullets: [
          'Δ > 0 (Positive): Two distinct real roots. The parabola crosses the x-axis at two separate points.',
          'Δ = 0 (Zero): Exactly one repeated real root (double root) at x = −b / (2a). The parabola vertex touches the x-axis tangentially.',
          'Δ < 0 (Negative): Zero real roots and two complex conjugate roots of the form α ± βi. The parabola never intersects the real x-axis.',
        ],
      },
      {
        heading: 'Step-by-Step Worked Examples',
        paragraphs: [
          'Always rearrange the equation into standard form ax² + bx + c = 0 before reading off a, b, and c—pay close attention to minus signs.',
        ],
        practiceProblems: [
          {
            question: 'Example 1: Classify the roots of 2x² − 7x + 3 = 0',
            solutionSteps:
              'Identify a = 2, b = −7, c = 3. Compute Δ = (−7)² − 4(2)(3) = 49 − 24 = 25.',
            answer: 'Δ = 25 > 0 → Two distinct real rational roots (x = 3 and x = 0.5)',
          },
          {
            question: 'Example 2: Classify the roots of x² + 6x + 9 = 0',
            solutionSteps:
              'Identify a = 1, b = 6, c = 9. Compute Δ = 6² − 4(1)(9) = 36 − 36 = 0.',
            answer: 'Δ = 0 → One repeated real root (x = −3)',
          },
          {
            question: 'Example 3: Classify the roots of x² + 2x + 5 = 0',
            solutionSteps:
              'Identify a = 1, b = 2, c = 5. Compute Δ = 2² − 4(1)(5) = 4 − 20 = −16.',
            answer: 'Δ = −16 < 0 → Two complex conjugate roots (x = −1 ± 2i)',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can the discriminant be negative?',
        a: 'Yes. A negative discriminant means √Δ involves the imaginary unit i = √(−1), producing two complex conjugate roots.',
      },
      {
        q: 'What is the most common mistake when calculating b² − 4ac?',
        a: 'Forgetting parentheses around a negative b value: (−7)² is +49, whereas −7² without parentheses evaluates to −49.',
      },
      {
        q: 'How do you know if a quadratic factors cleanly over the integers?',
        a: 'For integer coefficients a, b, c, the quadratic factors over the rationals if and only if Δ ≥ 0 is a perfect square (0, 1, 4, 9, 16, 25, ...).',
      },
    ],
    relatedCalculators: [
      { label: 'Quadratic Formula Calculator', href: '/quadratic' },
      { label: 'Discriminant Calculator', href: '/calculators/quadratic-formula/discriminant-calculator' },
      { label: 'Complex Roots Calculator', href: '/calculators/quadratic-formula/complex-roots-calculator' },
      { label: '2D Graphing Calculator', href: '/graphing' },
    ],
  },
  {
    slug: 'ohms-law-triangle-and-practice-problems',
    title: "Ohm's Law Triangle & 5 Solved Practice Problems (V = I × R)",
    metaTitle: "Ohm's Law Triangle & 5 Solved Practice Problems",
    metaDescription:
      "Master the Ohm's Law triangle (V = I × R) and Joule power formulas (P = V × I) with 5 step-by-step solved circuit problems and our interactive calculator.",
    category: 'Physics & Circuits',
    readTime: '7 min read',
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
    summary:
      "Learn how to use the Ohm's Law magic triangle to rearrange V = I × R and combine it with P = V × I, complete with 5 worked circuit problems from beginner to lab level.",
    targetCalculator: {
      label: "Open Ohm's Law & Power Calculator",
      href: '/physics/ohms-law',
      description:
        'Enter any two known values (V, I, R, or P) to solve the remaining circuit quantities with unit conversions.',
    },
    sections: [
      {
        heading: "How the Ohm's Law Triangle Works",
        paragraphs: [
          "The Ohm's Law triangle places Voltage (V) at the top and Current (I) and Resistance (R) side by side on the bottom. Cover the quantity you want to find, and the remaining two letters show the operation:",
        ],
        formulaLatex: 'V = I \\times R, \\qquad I = \\frac{V}{R}, \\qquad R = \\frac{V}{I}',
        bullets: [
          'Cover V → I × R (Voltage equals Current times Resistance).',
          'Cover I → V / R (Current equals Voltage divided by Resistance).',
          'Cover R → V / I (Resistance equals Voltage divided by Current).',
        ],
      },
      {
        heading: "Combining Ohm's Law with Electrical Power (P = V × I)",
        paragraphs: [
          'In real circuits, you also need to check power dissipation in Watts so resistors and wires do not overheat. Substituting V = IR into P = VI yields three equivalent power equations:',
        ],
        formulaLatex: 'P = V \\times I = I^2 R = \\frac{V^2}{R}',
      },
      {
        heading: '5 Solved Practice Problems',
        paragraphs: [
          'Work through these five problems and verify each result using our Ohm’s Law calculator.',
        ],
        practiceProblems: [
          {
            question: 'Problem 1: A 12 V battery powers a 4 Ω automotive bulb. Find the current.',
            solutionSteps: 'Use I = V / R = 12 V / 4 Ω.',
            answer: 'I = 3 A (Power P = 12 × 3 = 36 W)',
          },
          {
            question: 'Problem 2: A 220 Ω resistor carries 0.05 A (50 mA). What is the voltage drop?',
            solutionSteps: 'Use V = I × R = 0.05 A × 220 Ω.',
            answer: 'V = 11 V',
          },
          {
            question: 'Problem 3: A 9 V circuit draws 0.015 A (15 mA). Find the load resistance.',
            solutionSteps: 'Use R = V / I = 9 V / 0.015 A.',
            answer: 'R = 600 Ω',
          },
          {
            question: 'Problem 4: A 120 V space heater draws 10 A. Calculate its power and resistance.',
            solutionSteps: 'P = V × I = 120 × 10 = 1,200 W. R = V / I = 120 / 10 = 12 Ω.',
            answer: 'P = 1,200 W (1.2 kW), R = 12 Ω',
          },
          {
            question: 'Problem 5: A 100 Ω resistor is rated for 0.25 W. What is its maximum safe current?',
            solutionSteps: 'From P = I²R, I = √(P / R) = √(0.25 / 100) = √0.0025.',
            answer: 'I_max = 0.05 A (50 mA)',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is current represented by the letter I?',
        a: 'The symbol I comes from the French phrase "intensité du courant" (intensity of current), coined by André-Marie Ampère.',
      },
      {
        q: 'Must I convert milliamps (mA) and kilohms (kΩ) before using V = IR?',
        a: 'Yes—either convert to base SI units (A, Ω, V) or remember that 1 mA × 1 kΩ = 1 V.',
      },
      {
        q: 'Does Ohm’s Law apply to LEDs and diodes?',
        a: 'No. Diodes and LEDs are non-ohmic components with an exponential V-I curve, though you still use Ohm’s Law to size their series current-limiting resistor.',
      },
    ],
    relatedCalculators: [
      { label: "Ohm's Law Calculator", href: '/physics/ohms-law' },
      { label: 'Voltage Calculator (V = IR)', href: '/calculators/ohms-law/voltage-calculator' },
      { label: 'Current Calculator (I = V/R)', href: '/calculators/ohms-law/current-calculator' },
      { label: 'Electrical Power Calculator', href: '/calculators/ohms-law/electrical-power-calculator' },
    ],
  },
  {
    slug: 'degrees-vs-radians-scientific-calculator-guide',
    title: 'Degrees vs. Radians: Scientific Calculator Mode Guide',
    metaTitle: 'Degrees vs. Radians Scientific Calculator Guide',
    metaDescription:
      'Learn when to use DEG vs. RAD mode on a scientific calculator, how to convert between degrees and radians, and how to avoid the #1 trig exam mistake.',
    category: 'Calculus',
    readTime: '5 min read',
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
    summary:
      'Understand the mathematical difference between degrees and radians, when each mode is required in physics vs. calculus, and how to switch DEG/RAD cleanly on CalcBucket.',
    targetCalculator: {
      label: 'Open Free Scientific Calculator',
      href: '/',
      description:
        'Toggle DEG / RAD directly in the top bar and inspect exact radical trig values like √2/2 and √3/2.',
    },
    sections: [
      {
        heading: 'Degrees vs. Radians: The Core Difference',
        paragraphs: [
          'A full circle contains 360 degrees (360°) by historical convention, whereas in mathematics a full circle contains 2π radians—because the circumference of a unit circle (r = 1) is 2π.',
          'Therefore, 180° equals π radians, giving the exact conversion formulas:',
        ],
        formulaLatex: '\\text{rad} = \\text{deg} \\times \\frac{\\pi}{180}, \\qquad \\text{deg} = \\text{rad} \\times \\frac{180}{\\pi}',
      },
      {
        heading: 'When to Use DEG Mode vs. RAD Mode',
        paragraphs: [
          'Evaluating sin(30) in RAD mode gives −0.9880 instead of 0.5! Always match your calculator angle mode to the problem domain:',
        ],
        bullets: [
          'Use DEG mode for geometry, surveying, navigation, statics force-angle problems, and right-triangle trigonometry labeled with °.',
          'Use RAD mode for ALL calculus (derivatives and integrals of sin x and cos x require radians), Taylor series, and harmonic motion ωt.',
          'Quick sanity check: type sin(90) in DEG (must equal 1) or sin(π/2) in RAD (must equal 1).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does calculus require radians instead of degrees?',
        a: 'The derivative rule d/dx[sin(x)] = cos(x) is only true when x is measured in radians; in degrees, an extra factor of π/180 appears.',
      },
      {
        q: 'How many degrees is 1 radian?',
        a: '1 radian = 180° / π ≈ 57.2958°.',
      },
      {
        q: 'How do I switch between DEG and RAD on CalcBucket?',
        a: 'Click the DEG / RAD toggle in the top navigation bar—your mode persists across calculations.',
      },
    ],
    relatedCalculators: [
      { label: 'Scientific Calculator', href: '/' },
      { label: 'Trigonometry Calculator', href: '/trigonometry' },
      { label: 'Derivative Calculator', href: '/derivatives' },
      { label: '2D Graphing Calculator', href: '/graphing' },
    ],
  },
  {
    slug: 'ieee-754-floating-point-vs-arbitrary-precision',
    title: 'Why 0.1 + 0.2 ≠ 0.3: IEEE 754 vs. Arbitrary Precision',
    metaTitle: 'Why 0.1 + 0.2 ≠ 0.3: IEEE 754 vs. Decimal.js',
    metaDescription:
      'Discover why standard JavaScript calculators return 0.1 + 0.2 = 0.30000000000000004 under IEEE 754 and how CalcBucket fixes it with 32-digit Decimal.js.',
    category: 'Scientific Notation',
    readTime: '5 min read',
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
    summary:
      'Explore why binary floating-point arithmetic introduces silent rounding artifacts in base-10 decimals and how arbitrary-precision base-10 math guarantees exact STEM results.',
    targetCalculator: {
      label: 'Try 0.1 + 0.2 on CalcBucket',
      href: '/',
      description:
        'Test 0.1 + 0.2, 170!, and scientific notation with 32-digit Decimal.js precision.',
    },
    sections: [
      {
        heading: 'The IEEE 754 Binary Floating-Point Trap',
        paragraphs: [
          'Standard web calculators rely on JavaScript’s native 64-bit binary floating-point numbers (IEEE 754). In base-2 binary, fractions whose denominators are not powers of 2—including 1/10 (0.1) and 1/5 (0.2)—become infinite repeating binary fractions.',
          'When rounded to 53 bits of significand precision and added together, 0.1 + 0.2 evaluates to 0.30000000000000004.',
        ],
        formulaLatex: '0.1_{10} = 0.0001100110011\\ldots_2 \\implies 0.1 + 0.2 = 0.30000000000000004',
      },
      {
        heading: 'How CalcBucket Achieves Exact Base-10 Precision',
        paragraphs: [
          'Instead of native IEEE 754 floats, CalcBucket’s calculation engine represents numbers in base-10 using Decimal.js configured to 32 significant digits of precision.',
        ],
        bullets: [
          'Base-10 representation: 0.1 + 0.2 equals exactly 0.3 with zero binary conversion drift.',
          '32-digit significand: twice the decimal precision of standard 64-bit hardware floats (~15–17 digits).',
          'Exact symbolic CAS layer: trigonometric special angles (sin 45°, cos 30°) also return exact radical forms like √2/2.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is 0.1 + 0.2 === 0.3 a bug in JavaScript?',
        a: 'It is a consequence of the IEEE 754 binary64 standard used across C, Python, Java, and JavaScript—not a bug in one language.',
      },
      {
        q: 'When do IEEE 754 rounding errors matter most?',
        a: 'In financial rounding, chemistry stoichiometry, iterative numerical methods, and equality comparisons where tiny 1e-16 errors accumulate.',
      },
      {
        q: 'How many digits of precision does CalcBucket use?',
        a: 'CalcBucket computes with 32 significant decimal digits via Decimal.js.',
      },
    ],
    relatedCalculators: [
      { label: 'Scientific Calculator', href: '/' },
      { label: 'Scientific Notation Calculator', href: '/scientific-notation' },
      { label: '64-Bit Programmer Calculator', href: '/programmer' },
      { label: 'CODATA 2022 Constants', href: '/constants' },
    ],
  },
];

import { EXTENDED_GUIDE_ARTICLES } from './guides-extended';

export const ALL_GUIDE_ARTICLES: GuideArticle[] = [...GUIDE_ARTICLES, ...EXTENDED_GUIDE_ARTICLES];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return ALL_GUIDE_ARTICLES.find(g => g.slug === slug);
}
