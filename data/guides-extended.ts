import type { GuideArticle } from './guides';

export const EXTENDED_GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: 'quadratic-formula-discriminant-guide',
    title: 'Quadratic Formula & Discriminant Guide: Derive, Solve & Graph Any Equation',
    metaTitle: 'Quadratic Formula & Discriminant Guide (With Steps)',
    metaDescription:
      'Complete 800+ word guide to the quadratic formula and discriminant (b² − 4ac). Learn completing the square, real vs. complex roots, vertex form, and worked examples.',
    category: 'Algebra',
    readTime: '9 min read',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    summary:
      'A comprehensive walkthrough of the quadratic formula: how it is derived by completing the square, how the discriminant classifies root geometry, and how to solve real, repeated, and complex quadratic equations accurately.',
    targetCalculator: {
      label: 'Open Quadratic Formula Calculator',
      href: '/quadratic',
      description:
        'Compute exact radical roots, discriminant classification, complex conjugates, and parabola vertex coordinates instantly.',
    },
    sections: [
      {
        heading: 'Standard Form and Why Quadratics Appear Everywhere',
        paragraphs: [
          'A quadratic equation is any second-degree polynomial equation written in the standard form ax² + bx + c = 0, where a, b, and c are real (or complex) coefficients and a is non-zero. If a were equal to zero, the x² term would vanish and the equation would collapse into a linear equation with at most one solution.',
          'Quadratic relationships govern a remarkably wide range of physical and applied phenomena. In classical mechanics, the vertical height of a projectile under constant gravitational acceleration follows a parabola as a function of time. In structural engineering, suspension bridge cables and parabolic arches distribute loads efficiently. In economics and optimization, profit and revenue models built from linear demand curves naturally produce quadratic equations whose vertices mark maximum revenue or break-even points.',
          'When you cannot factor a quadratic quickly by inspection—or when the roots are irrational surds or complex numbers—the quadratic formula provides a universal, deterministic method that solves every quadratic equation without guesswork.',
        ],
        formulaLatex: 'ax^2 + bx + c = 0 \\quad (a \\neq 0) \\implies x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
      },
      {
        heading: 'Deriving the Quadratic Formula by Completing the Square',
        paragraphs: [
          'Understanding where the quadratic formula comes from makes it much easier to recall under exam pressure and eliminates sign mistakes. Starting from ax² + bx + c = 0, divide every term by the leading coefficient a so that the coefficient on x² becomes 1. Move the constant term c/a to the right-hand side of the equation.',
          'Next, take half of the linear coefficient (b / 2a), square it to obtain b² / (4a²), and add this quantity to both sides. The left-hand side is now a perfect square trinomial (x + b / 2a)². Combine the fractions on the right-hand side over the common denominator 4a², which creates the familiar numerator b² − 4ac.',
          'Finally, take the square root of both sides—remembering to include both the positive and negative branches (±)—and isolate x by subtracting b / (2a). Because the square root of 4a² is 2|a| and the ± sign already accounts for both orientations, the denominator simplifies cleanly to 2a.',
        ],
        formulaLatex: '\\left(x + \\frac{b}{2a}\\right)^2 = \\frac{b^2 - 4ac}{4a^2} \\implies x + \\frac{b}{2a} = \\frac{\\pm\\sqrt{b^2 - 4ac}}{2a}',
      },
      {
        heading: 'Interpreting the Discriminant (Δ = b² − 4ac) Geometrically',
        paragraphs: [
          'The quantity inside the square root, Δ = b² − 4ac, is called the discriminant because it discriminates among three fundamentally different solution types. Before finishing the full arithmetic, inspecting Δ immediately reveals how many times the parabola y = ax² + bx + c intersects the horizontal x-axis.',
          'If Δ is strictly positive, its square root is a positive real number, producing two distinct real roots symmetrically placed around the axis of symmetry x = −b / (2a). If Δ is a perfect square and a, b, c are integers, both roots are rational numbers, meaning the quadratic factors cleanly over the integers. If Δ is positive but not a perfect square, the roots are conjugate irrational surds.',
          'If Δ equals zero, the ± term collapses and both solutions coincide at a single repeated real root (also called a double root or root of multiplicity two). Geometrically, the vertex of the parabola lies directly on the x-axis. If Δ is negative, the square root of a negative number introduces the imaginary unit i = √(−1), yielding two complex conjugate roots of the form α ± βi. In this case, the parabola lies entirely above the x-axis (when a > 0) or entirely below it (when a < 0).',
        ],
        bullets: [
          'Δ > 0 (Perfect square): Two distinct rational roots; parabola crosses the x-axis twice.',
          'Δ > 0 (Non-square): Two distinct irrational real roots in simplified radical form.',
          'Δ = 0: One repeated real root at x = −b / (2a); vertex is tangent to the x-axis.',
          'Δ < 0: Two complex conjugate roots α ± βi; no real x-intercepts.',
        ],
      },
      {
        heading: 'Connecting Roots, Vertex Form, and Vieta’s Formulas',
        paragraphs: [
          'Every parabola has an axis of symmetry given by the vertical line x = h = −b / (2a). Evaluating the function at h gives the vertex y-coordinate k = f(h) = c − b² / (4a). Writing the quadratic in vertex form y = a(x − h)² + k immediately displays the maximum (if a < 0) or minimum (if a > 0) value without calculus.',
          'You can also verify your calculated roots instantly using Vieta’s formulas: the sum of the two roots r₁ + r₂ must always equal −b / a, and the product of the two roots r₁ · r₂ must always equal c / a. Checking sum and product takes only a few seconds and catches arithmetic or sign errors immediately.',
        ],
        formulaLatex: 'r_1 + r_2 = -\\frac{b}{a}, \\qquad r_1 r_2 = \\frac{c}{a}, \\qquad h = -\\frac{b}{2a}, \\quad k = f(h)',
      },
      {
        heading: 'Step-by-Step Worked Examples',
        paragraphs: [
          'Work through the three representative cases below—rational real roots, a repeated root, and complex conjugate roots—and verify each step in the CalcBucket Quadratic Formula Calculator.',
        ],
        practiceProblems: [
          {
            question: 'Example 1 (Two Real Roots): Solve 3x² − 10x + 3 = 0',
            solutionSteps:
              'Here a = 3, b = −10, c = 3. Compute Δ = (−10)² − 4(3)(3) = 100 − 36 = 64. Since √64 = 8, substitute into x = (10 ± 8) / 6. Check via Vieta: 3 + 1/3 = 10/3 = −b/a and 3 × (1/3) = 1 = c/a.',
            answer: 'x₁ = 3,  x₂ = 1/3 (≈ 0.3333)',
          },
          {
            question: 'Example 2 (Repeated Root): Solve 4x² + 12x + 9 = 0',
            solutionSteps:
              'Here a = 4, b = 12, c = 9. Compute Δ = 12² − 4(4)(9) = 144 − 144 = 0. Because Δ = 0, there is one double root at x = −12 / (2 × 4) = −12/8 = −1.5.',
            answer: 'x = −3/2 (double root; vertex at (−1.5, 0))',
          },
          {
            question: 'Example 3 (Complex Conjugate Roots): Solve x² − 4x + 13 = 0',
            solutionSteps:
              'Here a = 1, b = −4, c = 13. Compute Δ = (−4)² − 4(1)(13) = 16 − 52 = −36. Take the square root: √(−36) = 6i. Then x = (4 ± 6i) / 2 = 2 ± 3i.',
            answer: 'x₁ = 2 + 3i,  x₂ = 2 − 3i',
          },
        ],
      },
      {
        heading: 'Common Mistakes to Avoid on Exams',
        paragraphs: [
          'The most frequent error when applying the quadratic formula is dropping parentheses around a negative b term when computing b². Entering −5² on a calculator returns −25, whereas (−5)² equals +25. Always wrap negative coefficients in parentheses before squaring.',
          'A second common mistake is dividing only the square root term by 2a instead of dividing the entire numerator −b ± √Δ by 2a. Writing the fraction bar completely across both terms prevents this simplification bug. Finally, always move every term to one side so the right-hand side equals zero before identifying a, b, and c.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why must the coefficient a be non-zero in the quadratic formula?',
        a: 'If a = 0, the formula would divide by 2a = 0, which is undefined. In that case the equation is linear (bx + c = 0) and is solved simply as x = −c / b.',
      },
      {
        q: 'How can I quickly check if my quadratic roots are correct?',
        a: 'Use Vieta’s formulas: confirm that r₁ + r₂ = −b / a and r₁ × r₂ = c / a. You can also substitute each root back into ax² + bx + c to verify it equals 0.',
      },
      {
        q: 'When should I leave answers in exact radical form?',
        a: 'In pure math, precalculus, and most university exams, leave irrational roots in simplified radical form (like 1 ± √3) unless asked to round to a specific number of decimal places.',
      },
    ],
    relatedCalculators: [
      { label: 'Quadratic Formula Calculator', href: '/quadratic' },
      { label: 'Complex Number Calculator', href: '/complex-calculator' },
      { label: '2D Graphing Calculator', href: '/graphing' },
      { label: 'Equation Solver', href: '/algebra/equation-solver' },
    ],
  },
  {
    slug: 'ohms-law-power-wheel-explained',
    title: "Ohm's Law Power Wheel Explained: Complete V, I, R & P Formula Guide",
    metaTitle: "Ohm's Law Power Wheel Explained (V, I, R & P Guide)",
    metaDescription:
      "Master all 12 formulas on the Ohm's Law power wheel combining V = IR and P = VI. Includes SI prefixes, resistor sizing, safety tips, and worked circuit examples.",
    category: 'Physics & Circuits',
    readTime: '9 min read',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    summary:
      "Learn how to derive and apply all 12 equations on the Ohm's Law and Joule power wheel so you can solve for Voltage, Current, Resistance, or Power from any two known circuit values.",
    targetCalculator: {
      label: "Open Ohm's Law Calculator",
      href: '/physics/ohms-law',
      description:
        'Enter any two electrical parameters (V, I, R, or P) to calculate the remaining two with instant unit conversions.',
    },
    sections: [
      {
        heading: "Combining Ohm's Law and Joule's Power Law",
        paragraphs: [
          "The Ohm's Law power wheel is a compact visual reference that unifies two foundational laws of electrical engineering: Ohm's Law (V = I × R) and Joule's Power Law (P = V × I). Every practical DC circuit analysis problem—from choosing a current-limiting resistor for an LED to sizing a copper breaker wire in a residential panel—relies on knowing how these four variables interact.",
          'Voltage (V), measured in Volts, represents the electrical potential difference or "pressure" that drives electric charge through a circuit. Current (I), measured in Amperes (Amps), quantifies the rate of flow of electric charge past a point per second. Resistance (R), measured in Ohms (Ω), describes how strongly a component opposes that flow. Power (P), measured in Watts (W), measures the rate at which electrical energy is converted into heat, light, or mechanical work.',
          'Because any two of these four quantities uniquely determine the other two, there are exactly 12 algebraic variations arranged into four quadrants on the power wheel: three formulas for Voltage, three for Current, three for Resistance, and three for Power.',
        ],
        formulaLatex: 'V = IR = \\frac{P}{I} = \\sqrt{PR}, \\qquad I = \\frac{V}{R} = \\frac{P}{V} = \\sqrt{\\frac{P}{R}}',
      },
      {
        heading: 'All 12 Formulas Organized by Quadrant',
        paragraphs: [
          'Instead of memorizing twelve unrelated equations, practice deriving any quadrant in one step by substituting V = IR or I = V/R into P = VI. The complete reference below covers every pair of known inputs:',
        ],
        bullets: [
          'Solve for Voltage (V): V = I × R  |  V = P / I  |  V = √(P × R)',
          'Solve for Current (I): I = V / R  |  I = P / V  |  I = √(P / R)',
          'Solve for Resistance (R): R = V / I  |  R = V² / P  |  R = P / I²',
          'Solve for Power (P): P = V × I  |  P = I² × R  |  P = V² / R',
        ],
        formulaLatex: 'R = \\frac{V}{I} = \\frac{V^2}{P} = \\frac{P}{I^2}, \\qquad P = VI = I^2 R = \\frac{V^2}{R}',
      },
      {
        heading: 'Handling Engineering Prefixes Without Errors',
        paragraphs: [
          'Real-world circuit schematics rarely use plain Volts, Amps, and Ohms. Electronics work frequently mixes milliamps (mA = 10⁻³ A), microamps (μA = 10⁻⁶ A), kilohms (kΩ = 10³ Ω), megohms (MΩ = 10⁶ Ω), and milliwatts (mW = 10⁻³ W). Mixing mismatched prefixes is the leading cause of factor-of-1,000 errors in lab reports.',
          'The safest habit is converting every input to base SI units (V, A, Ω, W) before substituting into any equation. Once you gain fluency, notice the handy engineering shortcut: multiplying milliamps by kilohms cancels the prefixes directly because 10⁻³ × 10³ = 1, so (1 mA) × (1 kΩ) = 1 V. Similarly, dividing Volts by kilohms always produces milliamps.',
        ],
      },
      {
        heading: 'Resistor Power Ratings and Thermal Safety',
        paragraphs: [
          'Calculating the right resistance value alone is not enough when building physical hardware; you must also check the power dissipated as heat in the resistor using P = I²R or P = V²/R. Standard through-hole carbon or metal film resistors in teaching labs are commonly rated for 0.25 W (1/4 Watt) or 0.5 W (1/2 Watt).',
          'As a practical engineering rule of thumb, apply at least a 2× safety margin (derating factor of 50%). If a resistor dissipates 0.18 W during steady operation, choose a 0.5 W rated resistor rather than pushing a 0.25 W component near its thermal limit. Overheated resistors drift out of tolerance, discolor, and can fail open-circuit.',
        ],
      },
      {
        heading: 'Step-by-Step Worked Circuit Examples',
        paragraphs: [
          'Verify each of the following practical examples using the CalcBucket Ohm’s Law Calculator to double-check both magnitude and SI unit scaling.',
        ],
        practiceProblems: [
          {
            question: 'Example 1 (LED Current-Limiting Resistor): A 5 V USB supply drives a red LED (forward drop 2.0 V) at 15 mA. Find the series resistor value and power rating.',
            solutionSteps:
              'Voltage across the resistor is V_R = 5.0 V − 2.0 V = 3.0 V. Current I = 0.015 A. Resistance R = V_R / I = 3.0 / 0.015 = 200 Ω (use standard 220 Ω). Power P = V_R × I = 3.0 × 0.015 = 0.045 W (45 mW).',
            answer: 'R = 200 Ω (next standard: 220 Ω), P = 45 mW (1/4 W resistor is safe)',
          },
          {
            question: 'Example 2 (Heating Element): A 1,500 W space heater operates on a 120 V household branch circuit. Find its current draw and effective resistance.',
            solutionSteps:
              'Use I = P / V = 1500 / 120 = 12.5 A (fits safely on a 15 A breaker with no other heavy loads). Use R = V² / P = 14,400 / 1,500 = 9.6 Ω.',
            answer: 'I = 12.5 A,  R = 9.6 Ω',
          },
          {
            question: 'Example 3 (Maximum Safe Voltage): A 1 kΩ resistor is rated for 0.25 W. What is the highest DC voltage it can tolerate safely before exceeding its rating?',
            solutionSteps:
              'Use V = √(P × R) = √(0.25 × 1000) = √250 ≈ 15.81 V. With a 50% power derating margin (0.125 W), keep continuous voltage below √125 ≈ 11.18 V.',
            answer: 'V_max ≈ 15.81 V (11.18 V recommended continuous limit)',
          },
        ],
      },
      {
        heading: 'AC Circuits vs. DC Circuits: When Ohm’s Law Needs Impedance',
        paragraphs: [
          'For purely resistive DC loads, the 12 power-wheel equations hold directly with real numbers. In AC circuits containing capacitors and inductors, resistance generalizes to complex impedance (Z = R + jX), where the imaginary reactance X shifts the phase between voltage and current. In that case, apparent power S = V_rms · I_rms differs from real power P = V_rms · I_rms · cos(φ) by the power factor cos(φ).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which two formulas do I really need to memorize?',
        a: 'Only V = I × R and P = V × I. Every other equation on the 12-formula power wheel is produced by substituting one into the other.',
      },
      {
        q: 'Why does P = I²R matter for long power transmission lines?',
        a: 'Transmission loss in wires is proportional to the square of the current. Stepping voltage up with transformers dramatically lowers current for the same power delivery, slashing I²R heat losses.',
      },
      {
        q: 'What does a negative power reading mean in circuit simulation?',
        a: 'By the passive sign convention, positive power indicates a component absorbing energy (like a resistor), while negative power indicates a component supplying energy (like a battery or power supply).',
      },
    ],
    relatedCalculators: [
      { label: "Ohm's Law Calculator", href: '/physics/ohms-law' },
      { label: 'Energy & Work Calculator', href: '/physics/energy' },
      { label: 'Unit Converter', href: '/unit-converter' },
      { label: 'Physics Calculators Hub', href: '/physics' },
    ],
  },
  {
    slug: 'complex-numbers-polar-rectangular-form',
    title: 'Complex Numbers: Polar vs. Rectangular Form & Euler’s Formula Guide',
    metaTitle: 'Complex Numbers: Polar vs. Rectangular Form Guide',
    metaDescription:
      'Learn how to convert complex numbers between rectangular (a + bi), polar (r∠θ), and Euler exponential form (re^(iθ)) with worked arithmetic and phasor examples.',
    category: 'Algebra',
    readTime: '9 min read',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    summary:
      'Understand the geometry of the complex plane (Argand diagram), convert fluently between rectangular, polar, and Euler exponential forms, and choose the fastest representation for every operation.',
    targetCalculator: {
      label: 'Open Complex Number Calculator',
      href: '/complex-calculator',
      description:
        'Add, subtract, multiply, divide complex numbers and convert between a + bi, r∠θ, and exponential form instantly.',
    },
    sections: [
      {
        heading: 'What Are Complex Numbers and the Argand Plane?',
        paragraphs: [
          'A complex number combines a real component and an imaginary component into a single mathematical object: z = a + bi, where a and b are real numbers and i is the imaginary unit defined by i² = −1. In electrical engineering, i is conventionally written as j to avoid confusion with electric current.',
          'Rather than living on a one-dimensional number line, complex numbers occupy a two-dimensional plane called the complex plane (or Argand diagram). The horizontal axis represents the real part Re(z) = a, and the vertical axis represents the imaginary part Im(z) = b. Every complex number therefore corresponds uniquely to a point (a, b) or a vector drawn from the origin to (a, b).',
          'Seeing complex numbers as 2D vectors immediately explains why they are indispensable in AC circuit phasors, quantum mechanics wavefunctions, digital signal processing (Fourier transforms), and control theory stability analysis.',
        ],
        formulaLatex: 'z = a + bi = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}',
      },
      {
        heading: 'Converting Rectangular Form to Polar Form (r and θ)',
        paragraphs: [
          'To convert a complex number from rectangular form z = a + bi to polar form r∠θ, you compute two geometric properties of its vector: its length (modulus or magnitude r) and its angle measured counterclockwise from the positive real axis (argument θ).',
          'The modulus r is always non-negative and comes directly from the Pythagorean theorem: r = √(a² + b²). The argument θ requires extra care with quadrants. Using plain arctan(b/a) only returns angles in Quadrant I and Quadrant IV (−90° to +90°). Whenever the real part a is negative (Quadrants II and III), you must add 180° (or π radians) to place the angle in the right quadrant. Using the two-argument function atan2(b, a) handles all four quadrants automatically.',
        ],
        formulaLatex: 'r = |z| = \\sqrt{a^2 + b^2}, \\qquad \\theta = \\operatorname{atan2}(b, a)',
      },
      {
        heading: 'Converting Polar Form Back to Rectangular Form',
        paragraphs: [
          'Going from polar form r∠θ back to rectangular form a + bi simply projects the vector onto the horizontal and vertical axes using right-triangle trigonometry. Ensure your calculator is set to the correct angle mode—DEG if θ is given in degrees, or RAD if θ is given in radians.',
          'For special angles (0°, 30°, 45°, 60°, 90° and their reflections), exact radical values such as √2/2 and √3/2 let you avoid rounding altogether. Euler’s formula e^(iθ) = cos(θ) + i·sin(θ) links polar and exponential notation seamlessly.',
        ],
        formulaLatex: 'a = r \\cos(\\theta), \\qquad b = r \\sin(\\theta)',
      },
      {
        heading: 'Choosing the Fastest Form for Arithmetic',
        paragraphs: [
          'Experienced engineers rarely stay in one form throughout a multi-step derivation. Switching representations to match the operation cuts calculation time dramatically and lowers the chance of algebraic slips:',
        ],
        bullets: [
          'Addition & Subtraction: Always use Rectangular form. Add real parts together and imaginary parts together: (a + bi) + (c + di) = (a + c) + (b + d)i.',
          'Multiplication: Polar form is effortless. Multiply magnitudes and add angles: (r₁∠θ₁)(r₂∠θ₂) = (r₁r₂)∠(θ₁ + θ₂).',
          'Division: Polar form avoids rationalizing conjugates. Divide magnitudes and subtract angles: (r₁∠θ₁) / (r₂∠θ₂) = (r₁/r₂)∠(θ₁ − θ₂).',
          'Powers & Roots (De Moivre’s Theorem): Polar/Euler form wins completely. (r·e^(iθ))ⁿ = rⁿ·e^(inθ).',
        ],
      },
      {
        heading: 'Complex Conjugates and Division in Rectangular Form',
        paragraphs: [
          'The complex conjugate of z = a + bi is denoted z* (or z̄) = a − bi. Geometrically, taking the conjugate reflects the vector across the real axis, negating its phase angle θ while leaving its magnitude r unchanged. A key identity is that multiplying any complex number by its own conjugate produces a purely real, non-negative number equal to the magnitude squared: z · z* = a² + b² = r².',
          'When you must divide two numbers directly in rectangular form, multiply both numerator and denominator by the conjugate of the denominator. That clears the imaginary unit from the denominator so you can separate real and imaginary components cleanly.',
        ],
      },
      {
        heading: 'Step-by-Step Worked Examples',
        paragraphs: [
          'Check each conversion and product below using the CalcBucket Complex Number Calculator.',
        ],
        practiceProblems: [
          {
            question: 'Example 1 (Quadrant II Conversion): Convert z = −3 + 3i to polar form.',
            solutionSteps:
              'Magnitude r = √((−3)² + 3²) = √18 = 3√2 ≈ 4.2426. Since a = −3 < 0 and b = 3 > 0, the point lies in Quadrant II. Reference angle is arctan(|3/−3|) = 45°, so θ = 180° − 45° = 135° (or 3π/4 rad).',
            answer: 'z = 3√2 ∠ 135° = 3√2 e^(i·3π/4)',
          },
          {
            question: 'Example 2 (Polar to Rectangular): Convert z = 10 ∠ 30° to rectangular form.',
            solutionSteps:
              'a = 10·cos(30°) = 10 × (√3/2) = 5√3 ≈ 8.6603. b = 10·sin(30°) = 10 × 0.5 = 5.',
            answer: 'z = 5√3 + 5i (≈ 8.6603 + 5i)',
          },
          {
            question: 'Example 3 (De Moivre’s Theorem): Compute (1 + i)⁸.',
            solutionSteps:
              'Convert 1 + i to polar form: r = √2, θ = π/4 (45°). Raise to the 8th power: r⁸ = (√2)⁸ = 2⁴ = 16, angle = 8 × 45° = 360° ≡ 0°.',
            answer: '(1 + i)⁸ = 16 ∠ 0° = 16',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Why do electrical engineers use j instead of i?',
        a: 'Because i (or I) is already reserved for electric current in circuit analysis, engineers write j = √(−1) to keep notation unambiguous.',
      },
      {
        q: 'What is the principal argument of a complex number?',
        a: 'The principal argument restricts the angle θ to the interval (−π, π] radians (or (−180°, 180°]) so every non-zero complex number has a unique angle.',
      },
      {
        q: 'Can you take the polar form of zero (0 + 0i)?',
        a: 'Zero has a magnitude of r = 0, but its argument θ is undefined because every direction from the origin has length zero.',
      },
    ],
    relatedCalculators: [
      { label: 'Complex Number Calculator', href: '/complex-calculator' },
      { label: 'Trigonometry Calculator', href: '/trigonometry' },
      { label: 'Quadratic Formula Calculator', href: '/quadratic' },
      { label: 'Scientific Calculator', href: '/' },
    ],
  },
  {
    slug: 'matrix-determinant-inverse-step-by-step',
    title: 'Matrix Determinant & Inverse Step by Step (2×2 & 3×3 Guide)',
    metaTitle: 'Matrix Determinant & Inverse Step by Step Guide',
    metaDescription:
      'Master matrix determinants, cofactor expansion, Rule of Sarrus, and computing 2×2 and 3×3 matrix inverses via the adjugate or Gauss-Jordan elimination.',
    category: 'Calculus',
    readTime: '10 min read',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    summary:
      'Learn how to compute determinants and inverses for 2×2 and 3×3 matrices, understand when a matrix is singular, and verify A·A⁻¹ = I using row operations and cofactor expansion.',
    targetCalculator: {
      label: 'Open Matrix Calculator',
      href: '/matrix',
      description:
        'Compute determinants, inverses, transposes, RREF echelon forms, and matrix products with instant steps.',
    },
    sections: [
      {
        heading: 'What Do the Determinant and Inverse Represent?',
        paragraphs: [
          'A square matrix A represents a linear transformation that maps vectors from one coordinate space to another. The determinant, written det(A) or |A|, is a single scalar number that measures how much that transformation scales area (in 2D) or volume (in 3D). A negative determinant indicates that the transformation also reverses orientation, such as a reflection.',
          'When det(A) = 0, the transformation collapses space onto a lower dimension—a plane into a line, or a 3D volume into a flat sheet. Such a matrix is called singular (non-invertible) because information has been lost and you cannot reverse the mapping. Whenever det(A) ≠ 0, a unique inverse matrix A⁻¹ exists satisfying A · A⁻¹ = A⁻¹ · A = I, where I is the identity matrix with ones on the main diagonal and zeros elsewhere.',
          'In applied engineering and computer science, matrix inverses solve coupled linear systems Ax = b via x = A⁻¹b, transform 3D graphics camera coordinates, and compute least-squares regression coefficients.',
        ],
        formulaLatex: 'A A^{-1} = A^{-1} A = I, \\qquad A \\text{ is invertible} \\iff \\det(A) \\neq 0',
      },
      {
        heading: 'Determinant and Inverse of a 2×2 Matrix',
        paragraphs: [
          'For a 2×2 matrix A = [[a, b], [c, d]], the determinant is the product of the main diagonal minus the product of the anti-diagonal: det(A) = ad − bc.',
          'Provided ad − bc ≠ 0, the inverse formula swaps the main-diagonal entries (a and d), negates the off-diagonal entries (b and c), and divides the entire matrix by det(A). You can verify the result in seconds by multiplying A and A⁻¹ and checking that you get [[1, 0], [0, 1]].',
        ],
        formulaLatex: '\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc, \\qquad A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
      },
      {
        heading: 'Computing a 3×3 Determinant (Cofactor Expansion)',
        paragraphs: [
          'To compute the determinant of a 3×3 matrix, use cofactor expansion along any row or column—choosing a row or column with the most zeros minimizes arithmetic. Assign an alternating checkerboard sign pattern (+ − + / − + − / + − +) to each entry, multiply each entry by its sign and by the determinant of the remaining 2×2 minor formed by deleting its row and column, then sum the results.',
          'Although the Rule of Sarrus (repeating the first two columns and summing diagonal products) works as a shortcut strictly for 3×3 matrices, cofactor expansion and Gaussian row reduction generalize to 4×4 and arbitrarily large n×n matrices.',
        ],
        formulaLatex: '\\det(A) = a(ei - fh) - b(di - fg) + c(dh - eg)',
      },
      {
        heading: 'Two Ways to Find a 3×3 Matrix Inverse',
        paragraphs: [
          'For hand calculations on 3×3 matrices, two methods dominate university linear algebra courses:',
        ],
        bullets: [
          'Gauss-Jordan Elimination ([A | I] → [I | A⁻¹]): Augment A with the identity matrix on the right and apply elementary row operations (swap rows, scale a row, add a multiple of one row to another) until the left half becomes I. The right half is automatically A⁻¹.',
          'Adjugate Formula (A⁻¹ = adj(A) / det(A)): Compute the 3×3 matrix of cofactors (applying the checkerboard signs to each 2×2 minor), transpose it to form the adjugate matrix, and divide every entry by det(A).',
        ],
      },
      {
        heading: 'Step-by-Step Worked Examples',
        paragraphs: [
          'Work through both examples below and confirm every intermediate value inside the CalcBucket Matrix Calculator.',
        ],
        practiceProblems: [
          {
            question: 'Example 1 (2×2 Inverse): Find the determinant and inverse of A = [[4, 7], [2, 6]].',
            solutionSteps:
              'Step 1: Compute det(A) = (4)(6) − (7)(2) = 24 − 14 = 10. Step 2: Swap 4 and 6, negate 7 and 2 → [[6, −7], [−2, 4]]. Step 3: Divide every entry by 10.',
            answer: 'det(A) = 10,  A⁻¹ = [[0.6, −0.7], [−0.2, 0.4]]',
          },
          {
            question: 'Example 2 (3×3 Determinant): Evaluate det([[2, 1, 3], [0, 4, −1], [1, 2, 0]]).',
            solutionSteps:
              'Expand along Row 1: +2·det([[4, −1], [2, 0]]) − 1·det([[0, −1], [1, 0]]) + 3·det([[0, 4], [1, 2]]) = 2(0 − (−2)) − 1(0 − (−1)) + 3(0 − 4) = 2(2) − 1(1) + 3(−4) = 4 − 1 − 12.',
            answer: 'det(A) = −9 (matrix is invertible)',
          },
          {
            question: 'Example 3 (Singular Matrix Check): Is B = [[2, 4], [1, 2]] invertible?',
            solutionSteps:
              'Compute det(B) = (2)(2) − (4)(1) = 4 − 4 = 0. Because the second row is a scalar multiple of the first row, the rows are linearly dependent.',
            answer: 'det(B) = 0 → Singular (no inverse exists)',
          },
        ],
      },
      {
        heading: 'Key Determinant Properties That Save Time',
        paragraphs: [
          'Remember four algebraic shortcuts that simplify large matrices instantly: det(Aᵀ) = det(A) (transposing never changes the determinant); det(AB) = det(A)det(B) (determinant is multiplicative); swapping two rows flips the sign of det(A); and the determinant of any triangular matrix is simply the product of its main-diagonal entries.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can a non-square matrix (like 2×3) have an inverse or determinant?',
        a: 'No. Only square n×n matrices have determinants and standard two-sided inverses. Rectangular matrices use the Moore–Penrose pseudoinverse in least-squares applications.',
      },
      {
        q: 'What is the most common mistake when computing the adjugate matrix?',
        a: 'Forgetting to transpose the cofactor matrix. The adjugate is the transpose of the cofactor matrix, so entry (i, j) of the adjugate uses cofactor (j, i).',
      },
      {
        q: 'How can I double-check that my computed inverse is right?',
        a: 'Multiply A × A⁻¹. If every main-diagonal entry equals 1 and every off-diagonal entry equals 0 (the identity matrix I), your inverse is verified.',
      },
    ],
    relatedCalculators: [
      { label: 'Matrix Calculator', href: '/matrix' },
      { label: 'Linear Algebra Hub', href: '/linear-algebra' },
      { label: 'Equation Solver', href: '/algebra/equation-solver' },
      { label: 'Scientific Calculator', href: '/' },
    ],
  },
  {
    slug: 'kinematics-equations-physics-cheat-sheet',
    title: 'Kinematics Equations Physics Cheat Sheet (SUVAT Worked Examples)',
    metaTitle: 'Kinematics Equations Physics Cheat Sheet (SUVAT)',
    metaDescription:
      'Complete SUVAT kinematics equations cheat sheet for constant acceleration. Learn how to pick the right formula, handle free fall signs, and solve worked physics problems.',
    category: 'Physics & Circuits',
    readTime: '9 min read',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    summary:
      'Master the five SUVAT kinematic equations for constant-acceleration motion, learn a reliable sign-convention checklist, and solve braking distance, free-fall, and projectile problems with step-by-step derivations.',
    targetCalculator: {
      label: 'Open Acceleration & SUVAT Solver',
      href: '/physics/acceleration',
      description:
        'Enter any three known SUVAT variables to solve the remaining motion quantities with unit conversions.',
    },
    sections: [
      {
        heading: 'The Five SUVAT Variables and When Kinematics Applies',
        paragraphs: [
          'Kinematics describes how objects move—their position, velocity, and acceleration—without yet worrying about the forces causing the motion. The five classic "SUVAT" equations apply strictly when acceleration a is constant (uniform) along a straight line, or independently along the horizontal and vertical axes in 2D projectile motion.',
          'Each equation links four of the five core quantities: displacement s (meters, m), initial velocity u or v₀ (m/s), final velocity v (m/s), constant acceleration a (m/s²), and elapsed time t (seconds, s). Because there are five variables and every formula omits a different one, identifying which variable you do NOT have—and do NOT need—immediately selects the exact right equation.',
        ],
        formulaLatex: 'v = u + at, \\qquad s = ut + \\frac{1}{2}at^2, \\qquad v^2 = u^2 + 2as',
      },
      {
        heading: 'Choosing the Right Equation in Seconds',
        paragraphs: [
          'Before writing any algebra, list all five variables (s, u, v, a, t) vertically, fill in the three known values with their signs, mark your target with a question mark, and leave the unused variable blank. Pick the single SUVAT equation that omits that blank variable:',
        ],
        bullets: [
          'Omit s (displacement): Use v = u + at  (relates velocity, acceleration, and time).',
          'Omit v (final velocity): Use s = ut + ½at²  (great for free-fall drop time or distance).',
          'Omit t (time): Use v² = u² + 2as  (ideal for braking distance and maximum height).',
          'Omit a (acceleration): Use s = ½(u + v)t  (displacement equals average velocity times time).',
          'Omit u (initial velocity): Use s = vt − ½at²  (useful when only final velocity is specified).',
        ],
      },
      {
        heading: 'Sign Conventions & Free-Fall Acceleration',
        paragraphs: [
          'More physics homework errors come from inconsistent minus signs than from wrong formulas. Before solving any problem, declare a positive direction—for instance, "upward is +y" or "direction of travel is +x"—and stick to it for every vector quantity (s, u, v, and a). Speed is always non-negative, whereas velocity and displacement carry direction signs.',
          'In vertical free-fall problems near Earth’s surface (neglecting air resistance), the acceleration due to gravity has magnitude g ≈ 9.81 m/s² directed downward. If you choose upward as positive, then a = −9.81 m/s², upward initial velocity is positive, and a ball returning below its launch point has a negative displacement s. At the very peak of its flight, its instantaneous vertical velocity v equals 0 m/s—while its acceleration remains −9.81 m/s²!',
        ],
      },
      {
        heading: 'Connecting 1D SUVAT to 2D Projectile Motion',
        paragraphs: [
          'For an object launched at speed v₀ and angle θ above horizontal, resolve the initial velocity into horizontal and vertical components: uₓ = v₀·cos(θ) and uᵧ = v₀·sin(θ). The horizontal axis experiences zero acceleration (aₓ = 0), so distance is simply x = uₓ·t. The vertical axis experiences constant downward gravity (aᵧ = −g), governed by the exact same SUVAT equations above. Time t is the shared bridge connecting the horizontal and vertical calculations.',
        ],
        formulaLatex: 'u_x = v_0 \\cos(\\theta), \\quad u_y = v_0 \\sin(\\theta), \\quad R = \\frac{v_0^2 \\sin(2\\theta)}{g}',
      },
      {
        heading: 'Step-by-Step Worked Physics Examples',
        paragraphs: [
          'Verify each numerical result with the CalcBucket Acceleration & SUVAT Solver and convert any km/h or mph values carefully before substituting.',
        ],
        practiceProblems: [
          {
            question: 'Example 1 (Braking Distance): A car traveling at 25 m/s brakes uniformly at −5.0 m/s² until it stops. How far does it travel before stopping?',
            solutionSteps:
              'Known: u = 25 m/s, v = 0 m/s, a = −5.0 m/s². Unknown: s. Time t is unused, so pick v² = u² + 2as. Substitute: 0 = 25² + 2(−5.0)s → 0 = 625 − 10s → s = 62.5 m.',
            answer: 's = 62.5 m (stopping time t = (0 − 25)/−5 = 5.0 s)',
          },
          {
            question: 'Example 2 (Maximum Height): A ball is thrown straight upward at 19.62 m/s. Find its maximum height above launch.',
            solutionSteps:
              'Take upward as positive: u = +19.62 m/s, v = 0 m/s (at apex), a = −9.81 m/s². Use v² = u² + 2as: 0 = (19.62)² + 2(−9.81)s → s = 384.9444 / 19.62 = 19.62 m.',
            answer: 'h_max = 19.62 m (time to apex: 2.0 s)',
          },
          {
            question: 'Example 3 (Dropped from Rest): A wrench drops from a 44.145 m scaffold. How long does it take to hit the ground?',
            solutionSteps:
              'Take downward as positive: u = 0 m/s, a = +9.81 m/s², s = +44.145 m. Use s = ut + ½at²: 44.145 = 0 + 4.905 t² → t² = 9.0 → t = 3.0 s.',
            answer: 't = 3.0 s (impact speed v = 9.81 × 3.0 = 29.43 m/s)',
          },
        ],
      },
      {
        heading: 'When SUVAT Equations Do NOT Apply',
        paragraphs: [
          'Do not apply constant-acceleration formulas when acceleration varies with time or velocity—for example, a rocket burning fuel rapidly, a skydiver experiencing quadratic air drag, or a mass oscillating on a spring (simple harmonic motion). Those systems require integrating acceleration and velocity directly using calculus: v(t) = ∫a(t)dt and x(t) = ∫v(t)dt.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is acceleration zero at the top of a ball’s vertical throw?',
        a: 'No. Instantaneous vertical velocity is zero at the peak, but gravity continues pulling downward at a = −9.81 m/s² throughout the entire flight.',
      },
      {
        q: 'How do I convert km/h to m/s quickly?',
        a: 'Divide km/h by 3.6 to get m/s (and multiply m/s by 3.6 to get km/h). For example, 72 km/h ÷ 3.6 = 20 m/s.',
      },
      {
        q: 'Can I use 9.8 m/s² or 10 m/s² for g?',
        a: 'Use the exact constant required by your course—typically 9.81 m/s² for university physics and engineering, 9.8 m/s² for AP Physics, or 10 m/s² for quick mental estimates.',
      },
    ],
    relatedCalculators: [
      { label: 'Acceleration (SUVAT) Solver', href: '/physics/acceleration' },
      { label: 'Force Calculator (F=ma)', href: '/physics/force' },
      { label: 'Energy & Work Calculator', href: '/physics/energy' },
      { label: 'Physics Calculators Hub', href: '/physics' },
    ],
  },
  {
    slug: 'significant-figures-rounding-rules',
    title: 'Significant Figures & Rounding Rules: Chemistry & Physics Lab Guide',
    metaTitle: 'Significant Figures & Rounding Rules Guide',
    metaDescription:
      'Complete guide to counting significant figures (sig figs), rounding rules, arithmetic propagation for addition vs. multiplication, and scientific notation.',
    category: 'Scientific Notation',
    readTime: '8 min read',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    summary:
      'Master every rule for identifying significant figures, rounding measurements accurately, propagating uncertainty through addition and multiplication, and keeping intermediate digits precise on a scientific calculator.',
    targetCalculator: {
      label: 'Open Scientific Calculator',
      href: '/',
      description:
        'Keep full 32-digit intermediate precision during multi-step lab calculations, then round only your final answer.',
    },
    sections: [
      {
        heading: 'Why Significant Figures Matter in Science and Engineering',
        paragraphs: [
          'Every physical measurement carries limited precision determined by the instrument used to record it. A standard wooden ruler marked in millimeters cannot measure a length to the nearest micrometer. Significant figures (sig figs) are the meaningful digits in a reported measurement—all digits known with certainty plus the first estimated digit.',
          'Reporting too many decimal places from a calculator display falsely implies accuracy your lab equipment never achieved, while rounding too aggressively introduces truncation errors that can ruin multi-step stoichiometry or engineering tolerances. Using sig figs consistently communicates honest measurement precision across chemistry, physics, and engineering reports.',
        ],
      },
      {
        heading: 'The 4 Rules for Counting Significant Figures',
        paragraphs: [
          'When deciding which digits in a number are significant, apply these four rules in order:',
        ],
        bullets: [
          'Non-zero digits (1–9) are ALWAYS significant. Example: 47.82 has 4 sig figs.',
          'Captive zeros (sandwiched between non-zero digits) are ALWAYS significant. Example: 1005 has 4 sig figs; 20.03 has 4 sig figs.',
          'Leading zeros (to the left of the first non-zero digit) are NEVER significant—they are placeholders only. Example: 0.00450 has only 3 sig figs (4, 5, and trailing 0).',
          'Trailing zeros are significant ONLY if the number contains a decimal point. Example: 120.0 has 4 sig figs; 1200 without a decimal point is ambiguous (typically 2 sig figs). Write 1.20 × 10³ to show exactly 3 sig figs unambiguously.',
        ],
      },
      {
        heading: 'Exact Numbers Have Infinite Significant Figures',
        paragraphs: [
          'Not every number in a formula limits your significant figures. Counted discrete items (such as 12 test tubes or 3 trials), defined unit conversions (1 inch = 2.54 cm exactly, 1000 mL = 1 L), and pure mathematical constants (like the 2 in 2πr) are exact numbers. Treat them as having infinite significant figures so they never reduce the precision of your final answer.',
        ],
      },
      {
        heading: 'Arithmetic Rules: Multiplication vs. Addition',
        paragraphs: [
          'The two fundamental arithmetic rules for significant figures differ sharply—confusing decimal places with total sig figs is the most common mistake on chemistry exams:',
        ],
        formulaLatex: '\\text{Multiply/Divide: match fewest sig figs} \\qquad | \\qquad \\text{Add/Subtract: match fewest decimal places}',
        bullets: [
          'Multiplication & Division: Your final result takes the same number of TOTAL significant figures as the least precise measurement. Example: 4.56 (3 sig figs) × 1.4 (2 sig figs) = 6.384 → round to 6.4 (2 sig figs).',
          'Addition & Subtraction: Your final result takes the same number of DECIMAL PLACES as the measurement with the fewest decimal places. Example: 12.11 (2 decimals) + 18.0 (1 decimal) = 30.11 → round to 30.1 (1 decimal place).',
          'Logarithms (pH, pOH, dB): The number of significant figures in the argument becomes the number of DECIMAL PLACES in the mantissa after the decimal point. Example: −log(2.5 × 10⁻⁴) has 2 sig figs → pH = 3.60 (2 decimal places).',
        ],
      },
      {
        heading: 'Multi-Step Calculations: Never Round Early!',
        paragraphs: [
          'In multi-step problems—such as converting grams to moles, applying a stoichiometric ratio, and then solving the ideal gas law—do NOT round intermediate values to the final number of significant figures. Doing so compounds rounding drift.',
          'Instead, carry full precision inside your calculator (CalcBucket retains 32 decimal digits automatically via Decimal.js), mentally track which digit is the last significant one at each step if mixing addition and multiplication, and round only the final reported result once at the very end.',
        ],
      },
      {
        heading: 'Step-by-Step Worked Examples',
        paragraphs: [
          'Practice counting, propagating, and rounding with the three lab-style examples below.',
        ],
        practiceProblems: [
          {
            question: 'Example 1 (Multiplication & Scientific Notation): Compute (3.24 × 10⁴) × (2.1 × 10⁻²) with proper sig figs.',
            solutionSteps:
              'Multiply coefficients: 3.24 × 2.1 = 6.804. Add exponents: 10^(4 + (−2)) = 10². Since 2.1 has 2 sig figs (fewest), round 6.804 to 2 sig figs → 6.8.',
            answer: '6.8 × 10² (or 680)',
          },
          {
            question: 'Example 2 (Addition with Different Decimals): Sum 104.3 g + 2.578 g + 0.42 g.',
            solutionSteps:
              'Unrounded sum = 107.298 g. Check decimal places: 104.3 (1 decimal), 2.578 (3 decimals), 0.42 (2 decimals). Fewest decimal places is 1, so round 107.298 to the tenths place.',
            answer: '107.3 g (4 sig figs, 1 decimal place)',
          },
          {
            question: 'Example 3 (Mixed Operations): Evaluate (14.2 − 12.1) / 3.456.',
            solutionSteps:
              'First do subtraction: 14.2 − 12.1 = 2.1 (1 decimal place → 2 sig figs!). Next divide: 2.1 / 3.456 = 0.6076388... Because the intermediate numerator has only 2 sig figs, round the final answer to 2 sig figs.',
            answer: '0.61',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I write 500 with exactly 3 significant figures?',
        a: 'Write it in scientific notation as 5.00 × 10², or place a decimal point at the end as 500. (scientific notation is always preferred in published work).',
      },
      {
        q: 'What is "guard digit" or "round-half-to-even" rounding?',
        a: 'In standard classroom rounding, digits 5–9 round up and 0–4 round down. In statistics and IEEE 754 computing, banker’s rounding (round half to even) rounds exact ties to the nearest even digit to eliminate systematic upward bias.',
      },
      {
        q: 'Do leading zeros after a decimal point count as significant?',
        a: 'No. In 0.00072, all four zeros before the 7 only set the decimal scale (7.2 × 10⁻⁴), so the value has exactly 2 significant figures.',
      },
    ],
    relatedCalculators: [
      { label: 'Scientific Calculator', href: '/' },
      { label: 'Scientific Notation Calculator', href: '/scientific-notation' },
      { label: 'Molarity Calculator', href: '/chemistry/molarity' },
      { label: 'Ideal Gas Law Calculator', href: '/chemistry/ideal-gas-law' },
    ],
  },
];
