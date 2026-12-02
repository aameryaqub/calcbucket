import fs from 'fs';

const content = `/**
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
    intro: 'Perform arithmetic on complex numbers in rectangular (a+bi) or polar (r∠θ) form. The engine computes addition, subtraction, multiplication, division, conjugate, modulus, and argument. Convert between forms instantly. Raise to integer powers or extract n-th roots using De Moivre\\'s theorem with exact radical surds where possible. All results show both rectangular and polar representations with step-by-step derivation.',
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
  }
};
`;

fs.writeFileSync('content/tier2.ts', content);
console.log('tier2.ts part 1 written');