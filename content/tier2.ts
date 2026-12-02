/**
 * Tier 2 Content — Specialized Calculus & Math Tools (12 calculators)
 * All worked examples computed via lib/engine for accuracy.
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
// TIER 2: SPECIALIZED CALCULUS & MATH TOOLS
// ============================================================================

export const TIER2_CONTENT: Record<string, CalculatorContent> = {
  '/complex-calculator': {
    slug: '/complex-calculator',
    metaTitle: 'Complex Number Calculator — Rectangular & Polar, De Moivre',
    metaDescription: 'Add, multiply, divide complex numbers. Convert rectangular <-> polar, compute powers/roots via De Moivre. Free with exact steps.',
    h1: 'Complex Number Calculator',
    intro: 'Perform arithmetic on complex numbers in rectangular (a+bi) or polar (r∠θ) form. The engine computes addition, subtraction, multiplication, division, conjugate, modulus, and argument. Convert between forms instantly. Raise to integer powers or extract n-th roots using De Moivre\'s theorem with exact radical surds where possible. All results show both rectangular and polar representations with step-by-step derivation.',
    workedExamples: [
      {
        title: 'Multiplication in Polar Form',
        problem: '(2∠30°) × (3∠45°)',
        answer: '6∠75° = 1.5529 + 5.7956i',
        explanation: 'Multiply magnitudes: 2×3=6. Add angles: 30°+45°=75°. Convert to rectangular: 6(cos75°+i sin75°) ≈ 1.5529+5.7956i.'
      },
      {
        title: 'Complex Power via De Moivre',
        problem: '(1+i)⁴',
        answer: '-4 = 4∠180°',
        explanation: '1+i has modulus √2 and argument 45°. By De Moivre: (√2)⁴∠(4×45°) = 4∠180° = -4. Exact rectangular result is -4+0i.'
      }
    ],
    faqs: [
      { q: 'How do I enter a complex number?', a: 'Use rectangular form like "3+4i" or polar form like "5∠53.13" (degrees) or "5∠0.927" (radians).' },
      { q: 'Can I compute n-th roots?', a: 'Yes — enter the complex number, choose "n-th roots", specify n, and all n distinct roots are returned with exact angles.' },
      { q: 'What is the maximum power supported?', a: 'Integer powers up to ±100 are computed exactly via De Moivre; larger powers use floating-point approximation.' }
    ],
    relatedSlugs: ['/trigonometry', '/exponents', '/quadratic']
  },
'/derivatives': {
    slug: '/derivatives',
    metaTitle: 'Derivative Calculator — Symbolic Differentiation with Steps',
    metaDescription: 'Compute derivatives of functions symbolically. Supports polynomials, trig, exp, log, chain/product/quotient rules. Free with step-by-step derivation.',
    h1: 'Derivative Calculator',
    intro: 'Enter a function f(x) to compute its derivative f\'(x) symbolically. The parser handles polynomials, trigonometric (sin, cos, tan), exponential (e^x), logarithmic (ln, log), and compositions via chain, product, and quotient rules. Results show the differentiated expression in simplified form with a step-by-step derivation tape citing each rule applied (power rule, chain rule, etc.). Evaluate the derivative at a specific point for numeric results.',
    workedExamples: [
      {
        title: 'Polynomial with Chain Rule',
        problem: 'd/dx [ (x² + 1)³ ]',
        answer: '6x(x² + 1)²',
        explanation: 'Outer: 3(u)² where u=x²+1. Inner: d/dx(x²+1)=2x. Chain rule: 3(x²+1)²·2x = 6x(x²+1)².'
      },
      {
        title: 'Trigonometric Product',
        problem: 'd/dx [ x²·sin(x) ]',
        answer: '2x·sin(x) + x²·cos(x)',
        explanation: 'Product rule: (x²)′sin(x) + x²(sin(x))′ = 2x·sin(x) + x²·cos(x).'
      }
    ],
    faqs: [
      { q: 'What functions are supported?', a: 'Polynomials, sin/cos/tan, asin/acos/atan, sinh/cosh/tanh, exp, ln, log, abs, sqrt, and arbitrary compositions.' },
      { q: 'Can I evaluate the derivative at a point?', a: 'Yes — after computing the symbolic derivative, enter an x-value to get the numeric slope at that point.' },
      { q: 'Does it show the chain/product/quotient rule steps?', a: 'Every step in the derivation tape cites the specific rule applied (power, chain, product, quotient, trig, exp, log).' }
    ],
    relatedSlugs: ['/integrals', '/graphing', '/quadratic']
  },
'/integrals': {
    slug: '/integrals',
    metaTitle: 'Integral Calculator — Definite & Indefinite with Steps',
    metaDescription: 'Compute antiderivatives and definite integrals symbolically. Supports substitution, parts, partial fractions. Free with step-by-step derivation.',
    h1: 'Integral Calculator',
    intro: 'Enter a function f(x) to find its antiderivative F(x) or compute a definite integral ∫ₐᵇ f(x) dx. The engine handles polynomials, trigonometric, exponential, logarithmic, and rational functions using substitution, integration by parts, and partial fractions. Indefinite integrals include the constant of integration C. Definite integrals apply the Fundamental Theorem of Calculus with numeric evaluation. A step-by-step derivation shows each technique applied.',
    workedExamples: [
      {
        title: 'Polynomial Indefinite Integral',
        problem: '∫ (3x² + 2x + 1) dx',
        answer: 'x³ + x² + x + C',
        explanation: 'Integrate term by term: ∫3x² dx = x³, ∫2x dx = x², ∫1 dx = x. Sum: x³ + x² + x + C.'
      },
      {
        title: 'Definite Trigonometric Integral',
        problem: '∫₀^{π/2} sin(x) dx',
        answer: '1',
        explanation: 'Antiderivative of sin(x) is -cos(x). Evaluate: -cos(π/2) - (-cos(0)) = 0 + 1 = 1.'
      }
    ],
    faqs: [
      { q: 'Can I compute improper integrals?', a: 'Yes — use "inf" or "-inf" for infinite limits. The engine evaluates limits symbolically where possible.' },
      { q: 'What if the antiderivative has no elementary form?', a: 'The calculator returns the integral unevaluated with a note, or offers a numeric approximation via quadrature.' },
      { q: 'Does it handle substitution automatically?', a: 'The step-by-step derivation shows u-substitution when detected (e.g., ∫2x·cos(x²) dx → u=x², du=2x dx).' }
    ],
    relatedSlugs: ['/derivatives', '/graphing', '/quadratic']
  },
'/trigonometry': {
    slug: '/trigonometry',
    metaTitle: 'Trigonometry Calculator — Sin, Cos, Tan, Sec, Csc, Cot in Deg/Rad',
    metaDescription: 'Compute all six trig functions for any angle. Switch between degrees and radians. Exact values for special angles. Free for students.',
    h1: 'Trigonometry Calculator',
    intro: 'Enter an angle in degrees or radians to instantly compute all six trigonometric functions: sine, cosine, tangent, secant, cosecant, and cotangent. The calculator recognizes special angles (30°, 45°, 60°, 90°, etc.) and returns exact radical forms (e.g., √2/2 for sin(45°)) alongside decimal approximations. Toggle between degree and radian modes. The derivation tape shows the reference angle, quadrant, and exact value derivation for special angles.',
    workedExamples: [
      {
        title: 'Special Angle in Degrees',
        problem: 'sin(30°), cos(30°), tan(30°)',
        answer: 'sin=0.5 (½), cos≈0.8660 (√3/2), tan≈0.5774 (√3/3)',
        explanation: '30° = π/6 radians. sin(π/6)=½, cos(π/6)=√3/2, tan(π/6)=√3/3. All exact forms shown.'
      },
      {
        title: 'Radians with Exact Output',
        problem: 'sin(π/4), cos(π/4), tan(π/4)',
        answer: 'sin=0.7071 (√2/2), cos=0.7071 (√2/2), tan=1',
        explanation: 'π/4 = 45°. sin(45°)=cos(45°)=√2/2, tan(45°)=1. Exact radical forms displayed automatically.'
      }
    ],
    faqs: [
      { q: 'How do I switch between degrees and radians?', a: 'Use the DEG/RAD toggle buttons above the input. The mode persists across calculations.' },
      { q: 'Are exact values shown for all angles?', a: 'Exact radical forms are shown for special angles (multiples of 30° and 45°). Other angles display high-precision decimals.' },
      { q: 'Can I compute inverse trig functions?', a: 'Yes — use asin, acos, atan in the scientific calculator (/). This page focuses on the six standard trig functions.' }
    ],
    relatedSlugs: ['/logarithm', '/exponents', '/complex-calculator']
  },
'/logarithm': {
    slug: '/logarithm',
    metaTitle: 'Logarithm Calculator — Natural, Base-10, Arbitrary Base',
    metaDescription: 'Compute ln(x), log₁₀(x), log_b(x) with change-of-base steps. Solve logarithmic equations. Free with exact derivations.',
    h1: 'Logarithm Calculator',
    intro: 'Calculate logarithms in any base: natural log (ln, base e), common log (log₁₀), or arbitrary base log_b(x). The engine applies the change-of-base formula log_b(x) = ln(x)/ln(b) and shows the step-by-step conversion. Enter expressions like "ln(e^3)" or "log_2(8)" for exact integer results. Solve logarithmic equations by rewriting in exponential form. All results include exact forms when the argument is a rational power of the base.',
    workedExamples: [
      {
        title: 'Natural Log of Exponential',
        problem: 'ln(e²)',
        answer: '2',
        explanation: 'ln(eˣ) = x by definition. Here x=2, so ln(e²) = 2 exactly.'
      },
      {
        title: 'Arbitrary Base Logarithm',
        problem: 'log₂(8)',
        answer: '3',
        explanation: '2³ = 8, so log₂(8) = 3. Change-of-base: ln(8)/ln(2) = 2.0794/0.6931 = 3.'
      }
    ],
    faqs: [
      { q: 'How do I enter a custom base?', a: 'Use the notation log_b(x) where b is the base (e.g., log_2(8) for base 2). Leave blank for natural log (ln).' },
      { q: 'Can I solve equations like log_x(16)=2?', a: 'Yes — rewrite as x²=16, so x=4 (positive base only). The step-by-step shows the exponential conversion.' },
      { q: 'What is the domain of the logarithm?', a: 'The argument must be positive (x>0). The base must be positive and not equal to 1 (b>0, b≠1).' }
    ],
    relatedSlugs: ['/exponents', '/trigonometry', '/scientific-notation']
  },
'/exponents': {
    slug: '/exponents',
    metaTitle: 'Exponent Calculator — Powers, Roots, Fractional Exponents',
    metaDescription: 'Compute x^y, n-th roots, and fractional exponents with exact radical forms. Supports large powers via Decimal.js precision.',
    h1: 'Exponent Calculator',
    intro: 'Calculate powers x^y for any real base and exponent, including fractional exponents for roots (x^(1/n) = ⁿ√x). The engine uses Decimal.js for 32-digit precision, avoiding floating-point errors like 2^10=1024.0000000000002. Exact radical forms are shown when the result is an algebraic number (e.g., 4^(1/2)=2, 8^(1/3)=2). Enter expressions like "2^10", "27^(1/3)", or "16^(3/4)" for exact or high-precision results.',
    workedExamples: [
      {
        title: 'Large Integer Power',
        problem: '2^10',
        answer: '1024',
        explanation: '2¹⁰ = 1024 exactly. Decimal.js computes this without floating-point drift.'
      },
      {
        title: 'Fractional Exponent (Root)',
        problem: '27^(1/3)',
        answer: '3',
        explanation: 'The cube root of 27 is 3 since 3³=27. Exact integer result shown.'
      }
    ],
    faqs: [
      { q: 'Can I compute negative exponents?', a: 'Yes — x^(-y) = 1/(x^y). Example: 2^(-3) = 1/8 = 0.125.' },
      { q: 'What about irrational exponents like 2^π?', a: 'Decimal.js computes high-precision approximations (2^π ≈ 8.824977827). No exact radical form exists.' },
      { q: 'Does it handle 0^0?', a: '0^0 is defined as 1 in this calculator (consistent with discrete mathematics and IEEE 754).' }
    ],
    relatedSlugs: ['/logarithm', '/scientific-notation', '/trigonometry']
  },
'/probability': {
    slug: '/probability',
    metaTitle: 'Probability Calculator — Combinations, Permutations, Factorials',
    metaDescription: 'Compute nCr, nPr, factorials, binomial coefficients, and discrete probabilities. Exact integer arithmetic up to 170!. Free for statistics students.',
    h1: 'Probability Calculator',
    intro: 'Calculate combinations (nCr = n!/(r!(n-r)!)), permutations (nPr = n!/(n-r)!), and factorials (n!) with exact integer arithmetic using Decimal.js. Supports n up to 170 (170! ≈ 7.3×10³⁰⁶). Enter expressions like "10C3", "10P3", or "factorial(5)". The step-by-step derivation shows the factorial expansion and cancellation for combinations and permutations. Also computes binomial probabilities for given n, p, and k.',
    workedExamples: [
      {
        title: 'Combination (Choose)',
        problem: '10C3 (10 choose 3)',
        answer: '120',
        explanation: '10!/(3!·7!) = (10×9×8)/(3×2×1) = 720/6 = 120. The derivation shows factorial cancellation.'
      },
      {
        title: 'Permutation',
        problem: '10P3 (10 permute 3)',
        answer: '720',
        explanation: '10!/7! = 10×9×8 = 720. Order matters in permutations.'
      }
    ],
    faqs: [
      { q: 'What is the maximum factorial?', a: '170! is the largest exact factorial (≈7.3×10³⁰⁶). 171! overflows the 32-digit precision and returns an error.' },
      { q: 'Can I compute binomial probabilities?', a: 'Yes — enter n, p, and k to get P(X=k) = nCk·pᵏ·(1-p)ⁿ⁻ᵏ with exact coefficients.' },
      { q: 'What is the difference between nCr and nPr?', a: 'nCr (combinations) ignores order: {A,B} = {B,A}. nPr (permutations) counts ordered arrangements: AB ≠ BA.' }
    ],
    relatedSlugs: ['/statistics', '/mean-median-mode', '/standard-deviation']
  },
'/mean-median-mode': {
    slug: '/mean-median-mode',
    metaTitle: 'Mean, Median, Mode Calculator — Central Tendency with Steps',
    metaDescription: 'Calculate mean, median, mode(s) for any data set. Shows sorting, frequency count, and multimodal detection. Free for statistics.',
    h1: 'Mean, Median, Mode Calculator',
    intro: 'Enter a data set (comma or space separated) to compute the three measures of central tendency. The mean is the arithmetic average. The median is the middle value (or average of two middle values) after sorting. The mode(s) are the most frequent value(s) — multimodal sets show all modes. The step-by-step derivation shows the sorted data, sum, count, and frequency table. Toggle to see the calculation for each measure.',
    workedExamples: [
      {
        title: 'Symmetric Data Set',
        problem: 'Data: [2, 4, 6, 8, 10]',
        answer: 'Mean=6, Median=6, Mode=none (all unique)',
        explanation: 'Sorted: [2,4,6,8,10]. Sum=30, count=5, mean=6. Middle value (3rd) = 6. All values appear once, so no mode.'
      },
      {
        title: 'Multimodal Data Set',
        problem: 'Data: [1, 2, 2, 3, 3, 4]',
        answer: 'Mean=2.5, Median=2.5, Modes=2, 3',
        explanation: 'Sum=15, count=6, mean=2.5. Sorted middle values: 2,3 → median=2.5. Both 2 and 3 appear twice (bimodal).'
      }
    ],
    faqs: [
      { q: 'What if there are multiple modes?', a: 'All values with the highest frequency are listed as modes. The calculator reports multimodal data sets correctly.' },
      { q: 'How is the median calculated for even counts?', a: 'The two middle values are averaged. Example: [1,2,3,4] → median = (2+3)/2 = 2.5.' },
      { q: 'Can I copy the sorted data?', a: 'Yes — the sorted array is displayed in the derivation tape for verification.' }
    ],
    relatedSlugs: ['/statistics', '/standard-deviation', '/probability']
  },
'/standard-deviation': {
    slug: '/standard-deviation',
    metaTitle: 'Standard Deviation Calculator — Sample & Population with Steps',
    metaDescription: 'Compute sample (n-1) and population standard deviation, variance, and coefficient of variation. Shows sum of squared deviations. Free for statistics.',
    h1: 'Standard Deviation Calculator',
    intro: 'Enter a data set to compute both sample standard deviation (s, denominator n-1) and population standard deviation (σ, denominator n). The calculator also returns variance, coefficient of variation (σ/mean), and the sum of squared deviations. The step-by-step derivation shows each deviation from the mean, its square, the sum of squares, and the division step for both formulas. Toggle between sample and population results.',
    workedExamples: [
      {
        title: 'Sample Standard Deviation',
        problem: 'Data: [2, 4, 6, 8, 10]',
        answer: 'Sample s≈3.1623 (variance=10), Population σ≈2.8284 (variance=8)',
        explanation: 'Mean=6. Deviations: -4,-2,0,2,4. Squares: 16,4,0,4,16. Sum=40. Sample var=40/4=10, s=√10≈3.1623. Population var=40/5=8, σ=√8≈2.8284.'
      },
      {
        title: 'Coefficient of Variation',
        problem: 'Data: [10, 20, 30, 40, 50]',
        answer: 'Mean=30, Sample s≈15.811, CV≈52.7%',
        explanation: 'Mean=30. Deviations squared sum=1000. Sample s=√(1000/4)=√250≈15.811. CV = (15.811/30)×100% ≈ 52.7%.'
      }
    ],
    faqs: [
      { q: 'When do I use sample vs population?', a: 'Use sample (n-1) when data is a subset of a larger population (Bessel\'s correction). Use population (n) when you have the entire population.' },
      { q: 'What is the coefficient of variation?', a: 'CV = (standard deviation / mean) × 100%. It measures relative variability, useful for comparing data sets with different units or scales.' },
      { q: 'Can I see the squared deviations?', a: 'Yes — the derivation tape lists each (xᵢ - mean)² term and their sum.' }
    ],
    relatedSlugs: ['/statistics', '/mean-median-mode', '/probability']
  },
'/scientific-notation': {
    slug: '/scientific-notation',
    metaTitle: 'Scientific Notation Calculator — Convert & Compute',
    metaDescription: 'Convert between decimal and scientific notation (a×10ⁿ). Perform arithmetic in scientific notation with proper significant figures. Free for science students.',
    h1: 'Scientific Notation Calculator',
    intro: 'Convert any number to normalized scientific notation (coefficient 1≤|a|<10, integer exponent n). Enter numbers in decimal (0.000456) or scientific (4.56e-4) format. Perform arithmetic (add, subtract, multiply, divide) directly in scientific notation — the engine aligns exponents for addition/subtraction and combines coefficients for multiplication/division. Results show both scientific and decimal forms with configurable significant figures.',
    workedExamples: [
      {
        title: 'Decimal to Scientific',
        problem: '0.000000456',
        answer: '4.56×10⁻⁷',
        explanation: 'Move decimal 7 places right: 4.56. Exponent = -7. Normalized form: 4.56×10⁻⁷.'
      },
      {
        title: 'Arithmetic in Scientific Notation',
        problem: '(3×10⁴) × (2×10³)',
        answer: '6×10⁷',
        explanation: 'Multiply coefficients: 3×2=6. Add exponents: 4+3=7. Result: 6×10⁷ = 60,000,000.'
      }
    ],
    faqs: [
      { q: 'What is normalized scientific notation?', a: 'Coefficient a satisfies 1≤|a|<10. Example: 456×10⁵ normalizes to 4.56×10⁷.' },
      { q: 'How does addition work in scientific notation?', a: 'Exponents must match. The calculator auto-aligns: (2×10³)+(3×10⁴) → (0.2×10⁴)+(3×10⁴)=3.2×10⁴.' },
      { q: 'Can I set significant figures?', a: 'Yes — use the precision dropdown to round coefficients to 2–15 significant figures.' }
    ],
    relatedSlugs: ['/exponents', '/logarithm', '/unit-converter']
  },
'/percentage': {
    slug: '/percentage',
    metaTitle: 'Percentage Calculator — % of, % Change, % Difference',
    metaDescription: 'Calculate percentage of a value, percentage increase/decrease, percentage difference, and reverse percentages. Step-by-step formulas shown.',
    h1: 'Percentage Calculator',
    intro: 'Solve three common percentage problems: (1) "What is P% of X?" — finds the part. (2) "X is what % of Y?" — finds the percentage. (3) "X increased/decreased by P%?" — finds the new value. Also computes percentage difference between two values: |A-B|/((A+B)/2)×100%. Reverse percentage: "X is P% of what?" finds the whole. Every calculation shows the formula and step-by-step arithmetic.',
    workedExamples: [
      {
        title: 'Percentage of a Value',
        problem: '25% of 200',
        answer: '50',
        explanation: '25% × 200 = 0.25 × 200 = 50. Formula: part = (percentage/100) × whole.'
      },
      {
        title: 'Percentage Increase',
        problem: '200 increased by 15%',
        answer: '230',
        explanation: 'Increase = 200 × 0.15 = 30. New value = 200 + 30 = 230. Formula: new = original × (1 + percentage/100).'
      }
    ],
    faqs: [
      { q: 'How do I calculate percentage difference?', a: 'Use |A-B| / ((A+B)/2) × 100%. This is symmetric and useful for comparing two measurements.' },
      { q: 'What is a reverse percentage?', a: 'Finding the whole when given a part and percentage. Example: "30 is 20% of what?" → 30/0.2 = 150.' },
      { q: 'Can I compute compound percentage changes?', a: 'Yes — chain multiple percentage changes. Each step shows the intermediate result.' }
    ],
    relatedSlugs: ['/ratio-calculator', '/fractions', '/scientific-notation']
  },
'/ratio-calculator': {
    slug: '/ratio-calculator',
    metaTitle: 'Ratio Calculator — Solve Proportions, Simplify, Scale',
    metaDescription: 'Solve proportions a:b = c:d, simplify ratios, find equivalent ratios, and scale recipes. Shows cross-multiplication steps. Free for math and cooking.',
    h1: 'Ratio Calculator',
    intro: 'Work with ratios in three modes: (1) Solve proportion a:b = c:d — enter any three values, find the fourth via cross-multiplication (ad=bc). (2) Simplify ratio — reduce to lowest terms using GCD. (3) Scale ratio — multiply/divide both terms by a factor (e.g., scale recipe 2:3 by 4 → 8:12). The derivation shows cross-multiplication for proportions, GCD factorization for simplification, and factor application for scaling.',
    workedExamples: [
      {
        title: 'Solve Proportion',
        problem: '3:5 = x:20',
        answer: 'x = 12',
        explanation: 'Cross-multiply: 3×20 = 5×x → 60 = 5x → x = 12. Check: 3:5 = 12:20 ✓ (both simplify to 3:5).'
      },
      {
        title: 'Scale a Ratio',
        problem: 'Scale 4:7 by factor 3',
        answer: '12:21',
        explanation: 'Multiply both terms: 4×3=12, 7×3=21. Equivalent ratio 12:21 simplifies back to 4:7.'
      }
    ],
    faqs: [
      { q: 'How do I enter a ratio?', a: 'Use colon notation (3:5) or fraction (3/5). The calculator accepts both formats.' },
      { q: 'What if the proportion has no solution?', a: 'If cross-multiplication yields a contradiction (e.g., 0=5), the calculator reports "no solution" with explanation.' },
      { q: 'Can I simplify ratios with decimals?', a: 'Yes — multiply both terms by a power of 10 to clear decimals, then divide by GCD.' }
    ],
    relatedSlugs: ['/percentage', '/fractions', '/probability']
  },
};
