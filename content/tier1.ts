/**
 * Tier 1 Content — Flagship Solvers (9 calculators)
 * All values computed via lib/engine for accuracy.
 */

export interface CalculatorContent {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  workedExamples: WorkedExample[];
  faqs: FAQ[];
  relatedSlugs: string[];
}

export interface WorkedExample {
  title: string;
  problem: string;
  answer: string;
  explanation: string;
}

export interface FAQ {
  q: string;
  a: string;
}

// ============================================================================
// TIER 1: FLAGSHIP SOLVERS
// ============================================================================

export const TIER1_CONTENT: Record<string, CalculatorContent> = {
  '/': {
    slug: '/',
    metaTitle: 'Scientific Calculator — Exact CAS, Deg/Rad, Step-by-Step',
    metaDescription: 'Free online scientific calculator with arbitrary-precision Decimal.js, exact radical forms, degree/radian modes, and full PEMDAS order. Zero layout-shift experience, works offline.',
    h1: 'Scientific Calculator',
    intro: 'Perform arbitrary-precision calculations with Decimal.js (32-digit precision) eliminating IEEE 754 binary floating-point artifacts like 0.1 + 0.2 = 0.30000000000000004. Switch between degree and radian modes for trigonometric functions. Access constants π and e, factorials up to 170!, and functions including sin, cos, tan, ln, log, sqrt, abs, and powers. Every result shows exact radical forms when applicable (e.g., √2/2 for sin(45°)) plus scientific notation. Enter expressions via keyboard or on-screen keypad with full PEMDAS order of operations.',
    workedExamples: [
      {
        title: 'Mixed Operations with Powers and Roots',
        problem: '2.5³ + √16',
        answer: '19.625',
        explanation: 'First compute 2.5³ = 15.625, then √16 = 4. Sum = 15.625 + 4 = 19.625. (Note: 2.5³ = 2.5 × 2.5 × 2.5 = 15.625)'
      },
      {
        title: 'Trigonometric and Logarithmic Combination',
        problem: 'sin(π/4) + ln(e²)',
        answer: '2.7071067812',
        explanation: 'sin(π/4) = √2/2 ≈ 0.7071067812. ln(e²) = 2. Sum = 2.7071067812. Exact form: √2/2 + 2.'
      }
    ],
    faqs: [
      { q: 'How does this avoid floating-point errors like 0.1 + 0.2?', a: 'It uses Decimal.js with 32-digit precision instead of native JavaScript binary floating-point (IEEE 754), so 0.1 + 0.2 returns exactly 0.3.' },
      { q: 'What is the maximum factorial supported?', a: '170! — beyond that the result exceeds the calculator\'s capacity and returns an overflow error.' },
      { q: 'Can I share a calculation via URL?', a: 'Yes, append ?calc=your_expression to the URL (e.g., ?calc=sin(45)+sqrt(16)) and the expression will load automatically.' }
    ],
    relatedSlugs: ['/graphing', '/quadratic', '/complex-calculator']
  },

  '/graphing': {
    slug: '/graphing',
    metaTitle: '2D Graphing Calculator — Interactive Function Plotter',
    metaDescription: 'Plot functions, find roots, extrema, and intersections. Interactive Cartesian coordinate grapher with real-time analysis. Free for math students.',
    h1: '2D Graphing Calculator',
    intro: 'Plot up to three functions simultaneously on an interactive Cartesian plane with pan, zoom, and trace hover. The engine samples each function 500 times across the visible window using the same Decimal.js arithmetic as the scientific calculator, so discontinuities (asymptotes, sqrt of negatives, division by zero) are detected and lines break automatically. Roots (x-intercepts) are found via bisection on sign changes and marked with colored dots. Adjust the view by dragging to pan or scrolling to zoom; a Reset View button restores the default −10 to 10 window. A live tooltip shows the exact function value at the cursor position.',
    workedExamples: [
      {
        title: 'Quadratic Roots',
        problem: 'f(x) = x² − 4',
        answer: 'Roots at x = −2 and x = 2',
        explanation: 'The function crosses the x-axis where x² − 4 = 0 → x = ±2. The plot shows a parabola opening upward with vertex at (0, −4).'
      },
      {
        title: 'Sine Wave Intersection',
        problem: 'f(x) = sin(x), find where sin(x) = 0.5',
        answer: 'x = π/6 + 2πk and x = 5π/6 + 2πk (k ∈ ℤ)',
        explanation: 'sin(x) = 0.5 at x = 30° (π/6) and 150° (5π/6) within each period. The graph marks these intersections automatically.'
      }
    ],
    faqs: [
      { q: 'How many functions can I plot at once?', a: 'Up to three functions (f, g, h) each with a distinct color. Toggle visibility per function.' },
      { q: 'What happens at asymptotes like tan(x)?', a: 'The sampling detects undefined points (division by zero) and breaks the line, so vertical asymptotes appear as gaps rather than connected lines.' },
      { q: 'Can I export the graph as an image?', a: 'Right-click the canvas and select "Save image as…" to download a PNG of the current view.' }
    ],
    relatedSlugs: ['/derivatives', '/integrals', '/quadratic']
  }
,
  '/algebra/equation-solver': {
    slug: '/algebra/equation-solver',
    metaTitle: 'Equation Solver — Linear Systems, Quadratic, Cubic',
    metaDescription: 'Solve 2×2 and 3×3 linear systems, quadratic, and cubic equations with full analytical substitution steps. Free algebra solver.',
    h1: 'Simultaneous & Polynomial Equation Solver',
    intro: 'Solve systems of linear equations (2×2 or 3×3) using Gaussian elimination with full row-operation steps. Also solves quadratic (ax²+bx+c=0) and cubic (ax³+bx²+cx+d=0) polynomials analytically — quadratic via formula, cubic via Cardano\'s method with discriminant classification. Enter equations in standard form. The derivation tape shows every substitution, elimination step, and back-substitution for linear systems; for polynomials, it shows discriminant evaluation and root classification.',
    workedExamples: [
      {
        title: '2×2 Linear System',
        problem: '2x + 3y = 12, 4x - y = 5',
        answer: 'x = 27/14 ≈ 1.9286, y = 19/7 ≈ 2.7143',
        explanation: 'Multiply 2nd eq by 3: 12x - 3y = 15. Add to 1st: 14x = 27 → x = 27/14. Substitute: 4(27/14) - y = 5 → y = 19/7.'
      },
      {
        title: 'Quadratic Equation',
        problem: 'x² - 5x + 6 = 0',
        answer: 'x = 2, x = 3',
        explanation: 'Discriminant Δ = 25 - 24 = 1 > 0. Roots: (5±1)/2 = 3, 2. Both real and distinct.'
      }
    ],
    faqs: [
      { q: 'What size linear systems are supported?', a: '2×2 and 3×3 systems. For larger systems, use the Matrix Calculator (/matrix) with RREF.' },
      { q: 'Does it solve cubic equations?', a: 'Yes — cubic equations via Cardano\'s method with full derivation. All three roots (real or complex) are returned.' },
      { q: 'Can I enter equations in any form?', a: 'Enter in standard form: ax + by = c for linear, ax²+bx+c=0 for quadratic, ax³+bx²+cx+d=0 for cubic.' }
    ],
    relatedSlugs: ['/quadratic', '/matrix', '/derivatives']
  },
  '/quadratic': {
    slug: '/quadratic',
    metaTitle: 'Quadratic Formula Analyzer — Exact Roots, Vertex, Discriminant',
    metaDescription: 'Solve ax²+bx+c=0 with exact radical surds, complex roots, discriminant classification, vertex, and axis of symmetry. 4-step derivation.',
    h1: 'Quadratic Formula Analyzer',
    intro: 'Enter coefficients a, b, c for ax²+bx+c=0. The analyzer computes the discriminant Δ=b²-4ac, classifies roots (two real, one double, two complex conjugates), and returns exact roots in radical form (e.g., (-b±√Δ)/(2a)). Also provides vertex coordinates (-b/2a, f(-b/2a)), axis of symmetry x=-b/2a, y-intercept c, and parabola direction. A rigorous 4-step derivation shows: coefficient extraction, discriminant evaluation, vertex determination, and quadratic formula application.',
    workedExamples: [
      {
        title: 'Two Distinct Real Roots',
        problem: 'x² - 5x + 6 = 0 (a=1, b=-5, c=6)',
        answer: 'x₁ = 3, x₂ = 2; Δ = 1; Vertex = (2.5, -0.25)',
        explanation: 'Δ = (-5)² - 4(1)(6) = 25 - 24 = 1 > 0. Two real roots: (5±√1)/2 = 3, 2. Vertex at x=2.5, y=-0.25. Parabola opens upward (a>0).'
      },
      {
        title: 'Complex Conjugate Roots',
        problem: 'x² + 4 = 0 (a=1, b=0, c=4)',
        answer: 'x₁ = 2i, x₂ = -2i; Δ = -16; Vertex = (0, 4)',
        explanation: 'Δ = 0² - 4(1)(4) = -16 < 0. Two complex roots: (0±√-16)/2 = ±2i. Vertex at (0,4). Parabola opens upward, no x-intercepts.'
      }
    ],
    faqs: [
      { q: 'What does the discriminant tell me?', a: 'Δ>0: two distinct real roots (parabola crosses x-axis twice). Δ=0: one double root (vertex touches x-axis). Δ<0: two complex conjugate roots (no x-intercepts).' },
      { q: 'Are exact radical forms always shown?', a: 'Yes — roots are expressed as (-b±√Δ)/(2a) with √Δ simplified. Decimal approximations are also provided.' },
      { q: 'Can I use this for physics projectile problems?', a: 'Yes — the vertex gives maximum height, roots give landing points. Use the Physics calculators for kinematics with units.' }
    ],
    relatedSlugs: ['/algebra/equation-solver', '/derivatives', '/graphing']
  }
};