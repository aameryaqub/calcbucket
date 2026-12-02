import { solveQuadratic } from '../lib/engine/quadratic';
import { solveOhmsLaw } from '../lib/engine/ohms-law';

// Quadratic examples
console.log('=== QUADRATIC EXAMPLES ===');

// Example 1: x^2 - 5x + 6 = 0 (two real roots: 2, 3)
const q1 = solveQuadratic(1, -5, 6);
console.log('Example 1: x^2 - 5x + 6 = 0');
console.log('  Discriminant:', q1.discriminant);
console.log('  Classification:', q1.discriminantClassification);
console.log('  Root 1:', q1.root1.formatted, '|', q1.root1.exactLatex);
console.log('  Root 2:', q1.root2.formatted, '|', q1.root2.exactLatex);
console.log('  Vertex:', q1.vertex.formatted);
console.log('  Axis of symmetry:', q1.axisOfSymmetry);
console.log('  Y-intercept:', q1.yIntercept);

// Example 2: x^2 - 4x + 4 = 0 (double root: 2)
const q2 = solveQuadratic(1, -4, 4);
console.log('\nExample 2: x^2 - 4x + 4 = 0');
console.log('  Discriminant:', q2.discriminant);
console.log('  Classification:', q2.discriminantClassification);
console.log('  Root 1:', q2.root1.formatted, '|', q2.root1.exactLatex);
console.log('  Root 2:', q2.root2.formatted, '|', q2.root2.exactLatex);
console.log('  Vertex:', q2.vertex.formatted);

// Example 3: x^2 + 4 = 0 (complex roots: ±2i)
const q3 = solveQuadratic(1, 0, 4);
console.log('\nExample 3: x^2 + 4 = 0');
console.log('  Discriminant:', q3.discriminant);
console.log('  Classification:', q3.discriminantClassification);
console.log('  Root 1:', q3.root1.formatted, '|', q3.root1.exactLatex);
console.log('  Root 2:', q3.root2.formatted, '|', q3.root2.exactLatex);

// Ohm's Law examples
console.log('\n=== OHM\'S LAW EXAMPLES ===');

// Example 1: V=12V, R=6Ω, solve for I
const ohm1 = solveOhmsLaw({ solveFor: 'current', v: 12, r: 6 });
console.log('\nExample 1: V=12V, R=6Ω, solve for I');
console.log('  Voltage:', ohm1.voltage, 'V');
console.log('  Current:', ohm1.current, 'A');
console.log('  Resistance:', ohm1.resistance, 'Ω');
console.log('  Power:', ohm1.power, 'W');
console.log('  Formula:', ohm1.formulaUsed);
console.log('  LaTeX:', ohm1.latexProof);

// Example 2: P=24W, V=12V, solve for I
const ohm2 = solveOhmsLaw({ solveFor: 'current', p: 24, v: 12 });
console.log('\nExample 2: P=24W, V=12V, solve for I');
console.log('  Voltage:', ohm2.voltage, 'V');
console.log('  Current:', ohm2.current, 'A');
console.log('  Resistance:', ohm2.resistance, 'Ω');
console.log('  Power:', ohm2.power, 'W');
console.log('  Formula:', ohm2.formulaUsed);
console.log('  LaTeX:', ohm2.latexProof);

// Example 3: I=2A, R=6Ω, solve for V
const ohm3 = solveOhmsLaw({ solveFor: 'voltage', i: 2, r: 6 });
console.log('\nExample 3: I=2A, R=6Ω, solve for V');
console.log('  Voltage:', ohm3.voltage, 'V');
console.log('  Current:', ohm3.current, 'A');
console.log('  Resistance:', ohm3.resistance, 'Ω');
console.log('  Power:', ohm3.power, 'W');
console.log('  Formula:', ohm3.formulaUsed);
console.log('  LaTeX:', ohm3.latexProof);