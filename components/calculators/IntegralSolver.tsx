'use client';
import { useState } from 'react';

type IntegralType = 'definite' | 'indefinite';

interface Rule { pattern: string; integral: string; example: string }

const INDEFINITE_RULES: Rule[] = [
  { pattern: 'xⁿ (n ≠ −1)', integral: 'xⁿ⁺¹/(n+1) + C', example: 'x³ → x⁴/4 + C' },
  { pattern: '1/x', integral: 'ln|x| + C', example: '1/x → ln|x| + C' },
  { pattern: 'eˣ', integral: 'eˣ + C', example: 'eˣ → eˣ + C' },
  { pattern: 'aˣ (a > 0)', integral: 'aˣ/ln(a) + C', example: '2ˣ → 2ˣ/ln(2) + C' },
  { pattern: 'sin(x)', integral: '−cos(x) + C', example: 'sin(x) → −cos(x) + C' },
  { pattern: 'cos(x)', integral: 'sin(x) + C', example: 'cos(x) → sin(x) + C' },
  { pattern: 'sec²(x)', integral: 'tan(x) + C', example: 'sec²(x) → tan(x) + C' },
  { pattern: 'csc²(x)', integral: '−cot(x) + C', example: 'csc²(x) → −cot(x) + C' },
  { pattern: 'sec(x)tan(x)', integral: 'sec(x) + C', example: 'sec(x)tan(x) → sec(x) + C' },
  { pattern: 'csc(x)cot(x)', integral: '−csc(x) + C', example: 'csc(x)cot(x) → −csc(x) + C' },
  { pattern: '1/√(1−x²)', integral: 'arcsin(x) + C', example: '1/√(1−x²) → arcsin(x) + C' },
  { pattern: '1/(1+x²)', integral: 'arctan(x) + C', example: '1/(1+x²) → arctan(x) + C' },
];

const DEFINITE_RULES: Rule[] = [
  { pattern: '∫ₐᵇ f(x) dx', integral: 'F(b) − F(a)', example: '∫₀¹ x² dx = [x³/3]₀¹ = 1/3' },
];

function parseFn(input: string, type: IntegralType): { expr: string; integral: string; steps: string[] } | null {
  const s = input.trim().toLowerCase().replace(/\s+/g, '');

  const powerMatch = s.match(/^(-?\d*\.?\d*)\*?x\^(-?\d+\.?\d*)$/) || s.match(/^x\^(-?\d+\.?\d*)$/);
  if (powerMatch) {
    const coeff = s.startsWith('x^') ? 1 : parseFloat(s.split('*x^')[0] || s.split('x^')[0]) || 1;
    const exp = parseFloat(powerMatch[powerMatch.length - 1]);
    if (exp === -1) {
      if (type === 'indefinite') {
        return { expr: `${coeff === 1 ? '' : coeff}x^${exp}`, integral: `${coeff === 1 ? '' : coeff}ln|x| + C`, steps: ['Power rule for n = -1: ∫ x⁻¹ dx = ln|x| + C', `Coefficient: ${coeff}`, `Result: ${coeff === 1 ? '' : coeff}ln|x| + C`] };
      }
    }
    const newExp = exp + 1;
    const newCoeff = coeff / newExp;
    const coeffStr = newCoeff === 1 ? '' : newCoeff === -1 ? '-' : newCoeff.toString();
    const integralStr = newExp === 1 ? `${coeffStr}x` : `${coeffStr}x^${newExp}`;
    return {
      expr: `${coeff === 1 ? '' : coeff}x^${exp}`,
      integral: type === 'indefinite' ? `${integralStr} + C` : integralStr,
      steps: [
        `Apply power rule: ∫ axⁿ dx = a·xⁿ⁺¹/(n+1)${type === 'indefinite' ? ' + C' : ''}`,
        `Coefficient: ${coeff}, Exponent: ${exp}`,
        `New exponent: ${exp} + 1 = ${newExp}`,
        `New coefficient: ${coeff} / ${newExp} = ${newCoeff}`,
        `Result: ${integralStr}${type === 'indefinite' ? ' + C' : ''}`,
      ],
    };
  }

  const linMatch = s.match(/^(-?\d+\.?\d*)\*?x$/) || s.match(/^x$/);
  if (s === 'x') return { expr: 'x', integral: type === 'indefinite' ? 'x²/2 + C' : 'x²/2', steps: ['Apply power rule: ∫ x dx = x²/2', type === 'indefinite' ? 'Add constant: + C' : 'Evaluate at bounds', `Result: x²/2${type === 'indefinite' ? ' + C' : ''}`] };
  if (linMatch && s !== 'x') {
    const c = parseFloat(linMatch[1]);
    return { expr: `${c}x`, integral: type === 'indefinite' ? `${c}x²/2 + C` : `${c}x²/2`, steps: [`∫ ${c}x dx = ${c}·∫ x dx = ${c}·x²/2`, type === 'indefinite' ? 'Add constant: + C' : 'Evaluate at bounds', `Result: ${c}x²/2${type === 'indefinite' ? ' + C' : ''}`] };
  }

  if (s === 'sin(x)') return { expr: 'sin(x)', integral: type === 'indefinite' ? '−cos(x) + C' : '−cos(x)', steps: ['∫ sin(x) dx = −cos(x)', type === 'indefinite' ? 'Add constant: + C' : 'Evaluate at bounds', `Result: −cos(x)${type === 'indefinite' ? ' + C' : ''}`] };
  if (s === 'cos(x)') return { expr: 'cos(x)', integral: type === 'indefinite' ? 'sin(x) + C' : 'sin(x)', steps: ['∫ cos(x) dx = sin(x)', type === 'indefinite' ? 'Add constant: + C' : 'Evaluate at bounds', `Result: sin(x)${type === 'indefinite' ? ' + C' : ''}`] };
  if (s === 'e^x' || s === 'exp(x)') return { expr: 'eˣ', integral: type === 'indefinite' ? 'eˣ + C' : 'eˣ', steps: ['∫ eˣ dx = eˣ', type === 'indefinite' ? 'Add constant: + C' : 'Evaluate at bounds', `Result: eˣ${type === 'indefinite' ? ' + C' : ''}`] };
  if (s === '1/x' || s === 'x^-1' || s === 'x⁻¹') return { expr: '1/x', integral: type === 'indefinite' ? 'ln|x| + C' : 'ln|x|', steps: ['∫ 1/x dx = ln|x|', type === 'indefinite' ? 'Add constant: + C' : 'Evaluate at bounds', `Result: ln|x|${type === 'indefinite' ? ' + C' : ''}`] };

  if (/^-?\d+\.?\d*$/.test(s)) {
    const c = parseFloat(s);
    return { expr: s, integral: type === 'indefinite' ? `${c}x + C` : `${c}x`, steps: [`∫ ${c} dx = ${c}·∫ 1 dx = ${c}x`, type === 'indefinite' ? 'Add constant: + C' : 'Evaluate at bounds', `Result: ${c}x${type === 'indefinite' ? ' + C' : ''}`] };
  }

  return null;
}
export default function IntegralSolver() {
  const [type, setType] = useState<IntegralType>('indefinite');
  const [input, setInput] = useState('x^2');
  const [lowerBound, setLowerBound] = useState('0');
  const [upperBound, setUpperBound] = useState('1');
  const [result, setResult] = useState<{ expr: string; integral: string; steps: string[] } | null>(null);
  const [error, setError] = useState('');

  function integrate() {
    setError(''); setResult(null);
    const r = parseFn(input, type);
    if (!r) {
      setError('Expression not recognized. Supported: x^n, sin(x), cos(x), e^x, 1/x, ax, constant.');
      return;
    }
    setResult(r);
  }

  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-4 max-w-lg">
      <h2 className="text-xl font-bold text-primary-container">Integral Calculator</h2>
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800">
        <strong>Educational tool:</strong> Supports basic patterns via power/trig/exp rules. Not a full symbolic CAS.
      </div>

      <div className="flex gap-2 flex-wrap mb-2">
        {(['indefinite', 'definite'] as IntegralType[]).map(t => (
          <button key={t} onClick={() => setType(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${type === t ? 'bg-secondary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          >
            {t === 'indefinite' ? 'Indefinite (∫ f(x) dx)' : 'Definite (∫ₐᵇ f(x) dx)'}
          </button>
        ))}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Function f(x)</label>
        <input value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && integrate()}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono focus:ring-2 focus:ring-secondary outline-none"
          placeholder="e.g. x^3, sin(x), 5x^2, e^x, 1/x" />
        <p className="text-xs text-gray-400 mt-1">Examples: x^3 · sin(x) · cos(x) · e^x · 1/x · 3x^2</p>
      </div>

      {type === 'definite' && (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Lower bound (a)</label>
            <input type="number" step="any" value={lowerBound} onChange={e => setLowerBound(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono focus:ring-2 focus:ring-secondary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upper bound (b)</label>
            <input type="number" step="any" value={upperBound} onChange={e => setUpperBound(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono focus:ring-2 focus:ring-secondary outline-none" />
          </div>
        </div>
      )}

      <button onClick={integrate}
        className="w-full bg-secondary text-white font-semibold py-2.5 rounded-lg hover:bg-secondary/90 transition-colors">
        Integrate
      </button>

      {result && (
        <div className="space-y-3">
          <div className="bg-surface border border-secondary/30 rounded-lg p-4">
            <p className="text-sm text-gray-500">∫ {result.expr} dx =</p>
            <p className="font-mono text-2xl font-bold text-secondary mt-1">{result.integral}</p>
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
        <p className="text-sm font-semibold text-gray-700 mb-2">Supported Rules ({type === 'indefinite' ? 'Indefinite' : 'Definite'}):</p>
        <div className="grid grid-cols-1 gap-1">
          {(type === 'indefinite' ? INDEFINITE_RULES : DEFINITE_RULES).map(r => (
            <div key={r.pattern} className="flex justify-between text-xs bg-gray-50 rounded px-2 py-1">
              <span className="font-mono text-gray-600">{r.pattern}</span>
              <span className="text-gray-400">→ {r.integral}</span>
              <span className="text-gray-400 italic">{r.example}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}