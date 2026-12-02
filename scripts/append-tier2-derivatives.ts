import fs from 'fs';

const add = `  '/derivatives': {
    slug: '/derivatives',
    metaTitle: 'Derivative Calculator — Symbolic Differentiation with Steps',
    metaDescription: 'Compute derivatives of functions symbolically. Supports polynomials, trig, exp, log, chain/product/quotient rules. Free with step-by-step derivation.',
    h1: 'Derivative Calculator',
    intro: 'Enter a function f(x) to compute its derivative f\\'(x) symbolically. The parser handles polynomials, trigonometric (sin, cos, tan), exponential (e^x), logarithmic (ln, log), and compositions via chain, product, and quotient rules. Results show the differentiated expression in simplified form with a step-by-step derivation tape citing each rule applied (power rule, chain rule, etc.). Evaluate the derivative at a specific point for numeric results.',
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
  }
};`;

const existing = fs.readFileSync('content/tier2.ts', 'utf8');
const newContent = existing.replace('export const TIER2_CONTENT: Record<string, CalculatorContent> = {};', add + '\n};');
fs.writeFileSync('content/tier2.ts', newContent);
console.log('derivatives appended');