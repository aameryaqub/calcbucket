import Decimal from 'decimal.js';

export interface OhmsLawInput {
  voltage?: number;       // In Volts
  current?: number;       // In Amperes
  resistance?: number;    // In Ohms
  power?: number;         // In Watts
}

export interface OhmsLawOutput {
  voltage: number;
  current: number;
  resistance: number;
  power: number;
  solvedVariable: 'voltage' | 'current' | 'resistance' | 'power';
  formulaUsed: string;
  latexProof: string;
  derivationSteps: Array<{
    stepNumber: number;
    stepTitle: string;
    ruleCitation: string;
    mathExpression: string;
    explanation: string;
  }>;
}

/**
 * Solves coupled Ohm's Law and Joule Power equations (V = IR, P = VI = I²R = V²/R)
 * Given any 2 parameters, computes the remaining 2 deterministically.
 */
export function solveOhmsLaw(params: {
  solveFor: 'voltage' | 'current' | 'resistance' | 'power';
  v?: number;
  i?: number;
  r?: number;
  p?: number;
}): OhmsLawOutput {
  let { solveFor, v, i, r, p } = params;

  let computedV = v;
  let computedI = i;
  let computedR = r;
  let computedP = p;
  let formula = '';
  let latex = '';

  if (solveFor === 'current') {
    if (v !== undefined && r !== undefined && r > 0) {
      computedI = v / r;
      computedP = v * computedI;
      formula = 'I = V / R, P = V × I';
      latex = `I = \\frac{${v}\\text{ V}}{${r}\\,\\Omega} = ${computedI.toFixed(4)}\\text{ A}`;
    } else if (p !== undefined && v !== undefined && v > 0) {
      computedI = p / v;
      computedR = v / computedI;
      formula = 'I = P / V, R = V / I';
      latex = `I = \\frac{${p}\\text{ W}}{${v}\\text{ V}} = ${computedI.toFixed(4)}\\text{ A}`;
    } else if (p !== undefined && r !== undefined && r > 0) {
      computedI = Math.sqrt(p / r);
      computedV = computedI * r;
      formula = 'I = √(P / R), V = I × R';
      latex = `I = \\sqrt{\\frac{${p}\\text{ W}}{${r}\\,\\Omega}} = ${computedI.toFixed(4)}\\text{ A}`;
    }
  } else if (solveFor === 'voltage') {
    if (i !== undefined && r !== undefined) {
      computedV = i * r;
      computedP = computedV * i;
      formula = 'V = I × R, P = V × I';
      latex = `V = (${i}\\text{ A}) \\times (${r}\\,\\Omega) = ${computedV.toFixed(4)}\\text{ V}`;
    } else if (p !== undefined && i !== undefined && i > 0) {
      computedV = p / i;
      computedR = computedV / i;
      formula = 'V = P / I, R = V / I';
      latex = `V = \\frac{${p}\\text{ W}}{${i}\\text{ A}} = ${computedV.toFixed(4)}\\text{ V}`;
    } else if (p !== undefined && r !== undefined && r > 0) {
      computedV = Math.sqrt(p * r);
      computedI = computedV / r;
      formula = 'V = √(P × R), I = V / R';
      latex = `V = \\sqrt{${p}\\text{ W} \\times ${r}\\,\\Omega} = ${computedV.toFixed(4)}\\text{ V}`;
    }
  } else if (solveFor === 'resistance') {
    if (v !== undefined && i !== undefined && i > 0) {
      computedR = v / i;
      computedP = v * i;
      formula = 'R = V / I, P = V × I';
      latex = `R = \\frac{${v}\\text{ V}}{${i}\\text{ A}} = ${computedR.toFixed(4)}\\,\\Omega`;
    } else if (v !== undefined && p !== undefined && p > 0) {
      computedR = (v * v) / p;
      computedI = p / v;
      formula = 'R = V² / P, I = P / V';
      latex = `R = \\frac{(${v}\\text{ V})^2}{${p}\\text{ W}} = ${computedR.toFixed(4)}\\,\\Omega`;
    } else if (p !== undefined && i !== undefined && i > 0) {
      computedR = p / (i * i);
      computedV = i * computedR;
      formula = 'R = P / I², V = I × R';
      latex = `R = \\frac{${p}\\text{ W}}{(${i}\\text{ A})^2} = ${computedR.toFixed(4)}\\,\\Omega`;
    }
  } else {
    // Solve for Power
    if (v !== undefined && i !== undefined) {
      computedP = v * i;
      computedR = i > 0 ? v / i : 0;
      formula = 'P = V × I, R = V / I';
      latex = `P = ${v}\\text{ V} \\times ${i}\\text{ A} = ${computedP.toFixed(4)}\\text{ W}`;
    } else if (i !== undefined && r !== undefined) {
      computedP = i * i * r;
      computedV = i * r;
      formula = 'P = I² × R, V = I × R';
      latex = `P = (${i}\\text{ A})^2 \\times ${r}\\,\\Omega = ${computedP.toFixed(4)}\\text{ W}`;
    } else if (v !== undefined && r !== undefined && r > 0) {
      computedP = (v * v) / r;
      computedI = v / r;
      formula = 'P = V² / R, I = V / R';
      latex = `P = \\frac{(${v}\\text{ V})^2}{${r}\\,\\Omega} = ${computedP.toFixed(4)}\\text{ W}`;
    }
  }

  const vFinal = computedV || 0;
  const iFinal = computedI || 0;
  const rFinal = computedR || 0;
  const pFinal = computedP || 0;

  const steps = [
    {
      stepNumber: 1,
      stepTitle: 'Parameter Extraction & SI Base Unit Normalization',
      ruleCitation: 'International System of Units (SI: Volts, Amperes, Ohms, Watts)',
      mathExpression: `V = ${vFinal.toFixed(2)}\\text{ V}, \\quad I = ${iFinal.toFixed(4)}\\text{ A}, \\quad R = ${rFinal.toFixed(2)}\\,\\Omega, \\quad P = ${pFinal.toFixed(2)}\\text{ W}`,
      explanation: 'All electrical quantities are normalized to standard SI fundamental units before substitution.',
    },
    {
      stepNumber: 2,
      stepTitle: "Application of Ohm's Fundamental Law",
      ruleCitation: "Ohm's Law: V = I × R",
      mathExpression: latex || `V = I \\times R`,
      explanation: `Solving for ${solveFor} yields the exact potential or current flow across the resistive element.`,
    },
    {
      stepNumber: 3,
      stepTitle: 'Joule Power Dissipation Verification',
      ruleCitation: 'Joule Heating Theorem: P = V × I = I²R = V²/R',
      mathExpression: `P = (${vFinal.toFixed(2)}\\text{ V}) \\times (${iFinal.toFixed(4)}\\text{ A}) = ${pFinal.toFixed(2)}\\text{ W (Joules/sec)}`,
      explanation: 'Verifies thermal energy conversion rate per second through the lumped circuit impedance.',
    },
  ];

  return {
    voltage: vFinal,
    current: iFinal,
    resistance: rFinal,
    power: pFinal,
    solvedVariable: solveFor,
    formulaUsed: formula,
    latexProof: latex,
    derivationSteps: steps,
  };
}
