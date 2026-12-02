'use client';
import { useState } from 'react';

// Basic symbolic differentiation: power rule, constants, trig, log, exp
// Supported: x^n, sin(x), cos(x), tan(x), ln(x), e^x, constants
// This is educational — labeled clearly as basic pattern-matching, not full CAS.

type Expr =
  | { type: 'const'; value: number }
  | { type: 'var' }
  | { type: 'pow'; exp: number }
  | { type: 'sin' } | { type: 'cos' } | { type: 'tan' }
  | { type: 'ln' } | { type: 'exp' }
  | { type: 'sum'; terms: Expr[] };

interface Rule { pattern: string; derivative: string; example: string }

const RULES: Rule[] = [
  { pattern: 'xⁿ', derivative: 'n · xⁿ⁻¹', example: 'x³ → 3x²' },
  { pattern: 'sin(x)', derivative: 'cos(x)', example: 'sin(x) → cos(x)' },
  { pattern: 'cos(x)', derivative: '−sin(x)', example: 'cos(x) → −sin(x)' },
  { pattern: 'tan(x)', derivative: 'sec²(x)', example: 'tan(x) → sec²(x)' },
  { pattern: 'eˣ', derivative: 'eˣ', example: 'eˣ → eˣ' },
  { pattern: 'ln(x)', derivative: '1/x', example: 'ln(x) → 1/x' },
  { pattern: 'constant', derivative: '0', example: '7 → 0' },
];

function parseFn(input: string): { expr: string; deriv: string; steps: string[] } | null {
  const s = input.trim().toLowerCase().replace(/\s+/g, '');

  // Try sin, cos, tan, ln, e^x
  if (s === 'sin(x)') return { expr: 'sin(x)', deriv: 'cos(x)', steps: ['d/dx[sin(x)] = cos(x)', 'Result: cos(x)'] };
  if (s === 'cos(x)') return { expr: 'cos(x)', deriv: '−sin(x)', steps: ['d/dx[cos(x)] = −sin(x)', 'Result: −sin(x)'] };
  if (s === 'tan(x)') return { expr: 'tan(x)', deriv: 'sec²(x)', steps: ['d/dx[tan(x)] = sec²(x)', 'Result: sec²(x)'] };
  if (s === 'ln(x)') return { expr: 'ln(x)', deriv: '1/x', steps: ['d/dx[ln(x)] = 1/x', 'Result: 1/x'] };
  if (s === 'e^x' || s === 'exp(x)') return { expr: 'eˣ', deriv: 'eˣ', steps: ['d/dx[eˣ] = eˣ', 'Result: eˣ'] };

  // Try x^n (power rule)
  const powerMatch = s.match(/^(-?\d*\.?\d*)\*?x\^(-?\d+\.?\d*)$/) || s.match(/^x\^(-?\d+\.?\d*)$/);
  if (powerMatch) {
    const coeff = s.startsWith('x^') ? 1 : parseFloat(s.split('*x^')[0] || s.split('x^')[0]) || 1;
    const exp = parseFloat(powerMatch[powerMatch.length - 1]);
    const newCoeff = coeff * exp;
    const newExp = exp - 1;
    const derivStr = newExp === 0 ? `${newCoeff}` : newExp === 1 ? `${newCoeff}x` : `${newCoeff}x^${newExp}`;
    return {
      expr: `${coeff === 1 ? '' : coeff}x^${exp}`,
      deriv: derivStr,
      steps: [
        `Apply power rule: d/dx[axⁿ] = n·a·xⁿ⁻¹`,
        `Coefficient: ${coeff}, Exponent: ${exp}`,
        `New coefficient: ${coeff} × ${exp} = ${newCoeff}`,
        `New exponent: ${exp} − 1 = ${newExp}`,
        `Result: ${derivStr}`,
      ],
    };
  }

  // Try ax (linear)
  const linMatch = s.match(/^(-?\d+\.?\d*)\*?x$/) || s.match(/^x$/);
  if (s === 'x') return { expr: 'x', deriv: '1', steps: ['d/dx[x] = 1 (power rule: x¹ → 1·x⁰ = 1)', 'Result: 1'] };
  if (linMatch && s !== 'x') {
    const c = parseFloat(linMatch[1]);
    return { expr: `${c}x`, deriv: `${c}`, steps: [`d/dx[${c}x] = ${c} (derivative of ${c}·x¹ = ${c})`, `Result: ${c}`] };
  }

  // Try pure constant
  if (/^-?\d+\.?\d*$/.test(s)) return { expr: s, deriv: '0', steps: [`d/dx[${s}] = 0 (derivative of a constant is 0)`, 'Result: 0'] };

  return null;
}

export default function DerivativeSolver() {
  const [input, setInput] = useState('x^3');
  const [result, setResult] = useState<{ expr: string; deriv: string; steps: string[] } | null>(null);
  const [error, setError] = useState('');

  function differentiate() {
    setError(''); setResult(null);
    const r = parseFn(input);
    if (!r) {
      setError('Expression not recognized. Supported: x^n, sin(x), cos(x), tan(x), ln(x), e^x, ax, constant.');
      return;
    }
    setResult(r);
  }

  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-4 max-w-lg">
      <h2 className="text-xl font-bold text-primary-container">Derivative Calculator</h2>
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800">
        <strong>Educational tool:</strong> Supports basic patterns via power/trig/log rules. Not a full symbolic CAS.
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Function f(x)</label>
        <input value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && differentiate()}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono focus:ring-2 focus:ring-secondary outline-none"
          placeholder="e.g. x^3, sin(x), 5x^2, ln(x)" />
        <p className="text-xs text-gray-400 mt-1">Examples: x^3 · sin(x) · cos(x) · tan(x) · ln(x) · e^x · 3x^2</p>
      </div>

      <button onClick={differentiate}
        className="w-full bg-secondary text-white font-semibold py-2.5 rounded-lg hover:bg-secondary/90 transition-colors">
        Differentiate
      </button>

      {result && (
        <div className="space-y-3">
          <div className="bg-surface border border-secondary/30 rounded-lg p-4">
            <p className="text-sm text-gray-500">d/dx [ {result.expr} ] =</p>
            <p className="font-mono text-2xl font-bold text-secondary mt-1">{result.deriv}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 space-y-1">
            <p className="text-sm font-semibold text-gray-700 mb-2">Step-by-Step:</p>
            {result.steps.map((s, i) => (
              <p key={i} className="text-sm text-gray-600 font-mono">{i + 1}. {s}</p>
            ))}
          </div>
        </div>
      )}
      {error && <p className="text-sm text-red-700 bg-red-50 p-3 rounded-lg">{error}</p>}

      <div className="border-t pt-4">
        <p className="text-sm font-semibold text-gray-700 mb-2">Supported Rules:</p>
        <div className="grid grid-cols-1 gap-1">
          {RULES.map(r => (
            <div key={r.pattern} className="flex justify-between text-xs bg-gray-50 rounded px-2 py-1">
              <span className="font-mono text-gray-600">{r.pattern}</span>
              <span className="text-gray-400">→ {r.derivative}</span>
              <span className="text-gray-400 italic">{r.example}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
