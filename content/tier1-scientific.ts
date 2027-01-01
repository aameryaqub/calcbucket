/**
 * Tier 1 — Scientific Calculator (/)
 */

import { CalculatorContent } from './tier1';

export const TIER1_SCIENTIFIC: CalculatorContent = {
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
};