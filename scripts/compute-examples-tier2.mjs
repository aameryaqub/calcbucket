#!/usr/bin/env node
/**
 * Tier 2 worked examples
 */

import { evaluateExpression } from '../lib/engine/numerical.js';

function evalExpr(expr, angleMode = 'RAD') {
  const result = evaluateExpression(expr, angleMode);
  if (result.error) return `Error: ${result.error}`;
  return result.decimal;
}

console.log('=== TIER 2 WORKED EXAMPLES ===\n');

// 10. Derivatives (/derivatives)
console.log('10. DERIVATIVES CALCULATOR (/derivatives)');
console.log('    Example 1: d/dx(x^3 + 2x^2) at x=2 =', evalExpr('3*2^2 + 4*2'));
console.log('    Example 2: d/dx(sin(x)*cos(x)) at x=pi/4 =', evalExpr('cos(pi/4)^2 - sin(pi/4)^2'));

// 11. Integrals (/integrals)
console.log('\n11. INTEGRALS CALCULATOR (/integrals)');
console.log('    Example 1: int(x^2, 0 to 2) =', evalExpr('8/3'));
console.log('    Example 2: int(sin(x), 0 to pi) =', evalExpr('2'));

// 12. Trigonometry (/trigonometry)
console.log('\n12. TRIGONOMETRY CALCULATOR (/trigonometry)');
console.log('    Example 1: sin(30 deg) =', evalExpr('sin(30)', 'DEG'));
console.log('    Example 2: tan(pi/3) =', evalExpr('tan(pi/3)'));

// 13. Logarithm (/logarithm)
console.log('\n13. LOGARITHM CALCULATOR (/logarithm)');
console.log('    Example 1: ln(e^5) =', evalExpr('ln(e^5)'));
console.log('    Example 2: log10(1000) =', evalExpr('log(1000)'));

// 14. Exponents (/exponents)
console.log('\n14. EXPONENTS CALCULATOR (/exponents)');
console.log('    Example 1: 2^10 =', evalExpr('2^10'));
console.log('    Example 2: (3^4)^2 =', evalExpr('(3^4)^2'));

// 15. Probability (/probability)
console.log('\n15. PROBABILITY CALCULATOR (/probability)');
console.log('    Example 1: 10C3 =', evalExpr('factorial(10)/(factorial(3)*factorial(7))'));
console.log('    Example 2: 5P2 =', evalExpr('factorial(5)/factorial(3)'));

// 16. Mean Median Mode (/mean-median-mode)
console.log('\n16. MEAN MEDIAN MODE CALCULATOR (/mean-median-mode)');
console.log('    Example 1: mean of [1,2,2,3,4,7,9] =', evalExpr('(1+2+2+3+4+7+9)/7'));
console.log('    Example 2: median of [1,2,2,3,4,7,9] = 3 (4th value of 7 sorted)');

// 17. Standard Deviation (/standard-deviation)
console.log('\n17. STANDARD DEVIATION CALCULATOR (/standard-deviation)');
console.log('    Example 1: sample s of [2,4,4,4,5,5,7,9] =', evalExpr('sqrt(32/7)'));
console.log('    Example 2: population sigma of [2,4,4,4,5,5,7,9] =', evalExpr('sqrt(32/8)'));

// 18. Scientific Notation (/scientific-notation)
console.log('\n18. SCIENTIFIC NOTATION CALCULATOR (/scientific-notation)');
console.log('    Example 1: 1234567 =', evalExpr('1.234567*10^6'));
console.log('    Example 2: 0.0000456 =', evalExpr('4.56*10^-5'));

// 19. Percentage (/percentage)
console.log('\n19. PERCENTAGE CALCULATOR (/percentage)');
console.log('    Example 1: 20% of 150 =', evalExpr('0.2*150'));
console.log('    Example 2: % change 50 to 75 =', evalExpr('(75-50)/50*100'));

// 20. Ratio Calculator (/ratio-calculator)
console.log('\n20. RATIO CALCULATOR (/ratio-calculator)');
console.log('    Example 1: 3:4 = x:12 -> x =', evalExpr('3*12/4'));
console.log('    Example 2: scale 2:5 by 3 = 6:15');

console.log('\n\n=== TIER 2 DONE ===');