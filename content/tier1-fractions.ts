/**
 * Tier 1 — Fractions Calculator (/fractions)
 */

import { CalculatorContent } from './tier1';

export const TIER1_FRACTIONS: CalculatorContent = {
  slug: '/fractions',
  metaTitle: 'Fraction & Mixed Number Calculator — LCD Steps',
  metaDescription: 'Add, subtract, multiply, and divide mixed numbers and improper fractions with LCD prime factor tree steps. Free for students.',
  h1: 'Fraction & Mixed Number Calculator',
  intro: 'Enter fractions as a/b, mixed numbers as whole_num a/b, or integers. The calculator computes the least common denominator using prime factor trees and shows each step: prime factorization of denominators, LCD construction, numerator scaling, operation, and reduction to lowest terms. Results display as improper fraction, mixed number, decimal, and percentage. Supports addition, subtraction, multiplication, and division with full derivation tape.',
  workedExamples: [
    {
      title: 'Adding Unlike Fractions',
      problem: '3/4 + 5/6',
      answer: '19/12 = 1 7/12 ≈ 1.58333',
      explanation: 'LCD of 4 and 6 is 12. 3/4 = 9/12, 5/6 = 10/12. Sum = 19/12 = 1 7/12.'
    },
    {
      title: 'Multiplying Mixed Numbers',
      problem: '2 1/3 × 1 1/2',
      answer: '7/2 = 3 1/2 = 3.5',
      explanation: 'Convert to improper: 7/3 × 3/2 = 21/6 = 7/2 = 3 1/2.'
    }
  ],
  faqs: [
    { q: 'How do I enter a mixed number?', a: 'Type the whole number, a space, then the fraction (e.g., "2 1/3" for two and one-third).' },
    { q: 'Does it show prime factor trees for the LCD?', a: 'Yes — the step-by-step derivation shows prime factorization of each denominator, the LCD construction, and the final reduction.' },
    { q: 'Can I see the result as a decimal?', a: 'Every result displays as improper fraction, mixed number, decimal, and percentage simultaneously.' }
  ],
  relatedSlugs: ['/ratio-calculator', '/percentage', '/quadratic']
};