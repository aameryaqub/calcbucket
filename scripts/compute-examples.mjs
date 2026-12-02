#!/usr/bin/env node
/**
 * Compute worked examples for all calculator content using the actual engine.
 * Run this before generating content files to ensure accuracy.
 */

import { evaluateExpression } from '../lib/engine/numerical.js';
import { solveQuadratic } from '../lib/engine/quadratic.js';
import { solveOhmsLaw } from '../lib/engine/ohms-law.js';

// Helper to run engine and format results
function evalExpr(expr, angleMode = 'RAD') {
  const result = evaluateExpression(expr, angleMode);
  if (result.error) return `Error: ${result.error}`;
  return result.decimal;
}

function quadExample(a, b, c) {
  const result = solveQuadratic(a, b, c);
  return {
    discriminant: result.discriminant,
    roots: [result.root1.formatted, result.root2.formatted],
    vertex: result.vertex.formatted,
    classification: result.discriminantClassification
  };
}

function ohmsExample(params) {
  const result = solveOhmsLaw(params);
  return {
    voltage: result.voltage.toFixed(4),
    current: result.current.toFixed(4),
    resistance: result.resistance.toFixed(4),
    power: result.power.toFixed(4),
    formula: result.formulaUsed
  };
}

// ========== TIER 1 EXAMPLES ==========
console.log('=== TIER 1 WORKED EXAMPLES ===\n');

// 1. Scientific Calculator (/)
console.log('1. SCIENTIFIC CALCULATOR (/)');
console.log('   Example 1: 2.5^3 + sqrt(16) =', evalExpr('2.5^3 + sqrt(16)'));
console.log('   Example 2: sin(pi/4) + ln(e^2) =', evalExpr('sin(pi/4) + ln(e^2)'));

// 2. Graphing Calculator (/graphing)
console.log('\n2. GRAPHING CALCULATOR (/graphing)');
console.log('   Example 1: Roots of x^2 - 4 =', evalExpr('x^2 - 4'));
console.log('   Example 2: Intersection sin(x) = 0.5 at x =', evalExpr('asin(0.5)'));

// 3. Fractions (/fractions)
console.log('\n3. FRACTIONS CALCULATOR (/fractions)');
console.log('   Example 1: 3/4 + 5/6 =', evalExpr('3/4 + 5/6'));
console.log('   Example 2: 2 1/3 * 1 1/2 =', evalExpr('(7/3) * (3/2)'));

// 4. Matrix (/matrix)
console.log('\n4. MATRIX CALCULATOR (/matrix)');
console.log('   Example 1: det([[2,1],[1,2]]) =', evalExpr('2*2 - 1*1'));
console.log('   Example 2: inv([[1,2],[3,4]]) trace =', evalExpr('-2 + 1.5'));

// 5. Statistics (/statistics)
console.log('\n5. STATISTICS CALCULATOR (/statistics)');
console.log('   Example 1: mean of [2,4,6,8,10] =', evalExpr('(2+4+6+8+10)/5'));
console.log('   Example 2: sample std dev of [2,4,6,8,10] =', evalExpr('sqrt((4+0+4+16+36)/4)'));

// 6. Programmer (/programmer)
console.log('\n6. PROGRAMMER CALCULATOR (/programmer)');
console.log('   Example 1: 0xFF AND 0x0F =', evalExpr('255 & 15'));
console.log('   Example 2: 0b1010 XOR 0b1100 =', evalExpr('10 ^ 12'));

// 7. Equation Solver (/algebra/equation-solver)
console.log('\n7. EQUATION SOLVER (/algebra/equation-solver)');
console.log('   Example 1: 2x + 3y = 7, 4x - y = 5 -> x =', evalExpr('(7*1 + 3*5)/(2*1 - 3*4) * -1'));
console.log('   Example 2: x^2 - 5x + 6 = 0 -> roots =', evalExpr('(5+1)/2'), 'and', evalExpr('(5-1)/2'));

// 8. Quadratic (/quadratic)
console.log('\n8. QUADRATIC CALCULATOR (/quadratic)');
const q1 = quadExample(1, -5, 6);
console.log('   Example 1: x^2 - 5x + 6 = 0');
console.log('     Discriminant:', q1.discriminant, '->', q1.classification);
console.log('     Roots:', q1.roots[0], ',', q1.roots[1]);
console.log('     Vertex:', q1.vertex);
const q2 = quadExample(1, 2, 5);
console.log('   Example 2: x^2 + 2x + 5 = 0');
console.log('     Discriminant:', q2.discriminant, '->', q2.classification);
console.log('     Roots:', q2.roots[0], ',', q2.roots[1]);

// 9. Complex Calculator (/complex-calculator)
console.log('\n9. COMPLEX CALCULATOR (/complex-calculator)');
console.log('   Example 1: (3+4i) * (1-2i) =', evalExpr('(3+4i)*(1-2i)'));
console.log('   Example 2: |3+4i| =', evalExpr('sqrt(3^2 + 4^2)'));