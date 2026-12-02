'use client';
import { useState } from 'react';

type Mode = 'linear' | 'quadratic' | 'system2x2';

function solveLinear(a: number, b: number): string {
  if (a === 0) return b === 0 ? 'Infinite solutions (0 = 0)' : 'No solution (contradiction)';
  return `x = ${(-b / a).toFixed(8).replace(/\.?0+$/, '')}`;
}

function solveQuadratic(a: number, b: number, c: number): string[] {
  if (a === 0) return [solveLinear(b, c)];
  const disc = b * b - 4 * a * c;
  if (disc > 0) {
    const x1 = (-b + Math.sqrt(disc)) / (2 * a);
    const x2 = (-b - Math.sqrt(disc)) / (2 * a);
    return [`x₁ = ${x1.toFixed(8).replace(/\.?0+$/, '')}`, `x₂ = ${x2.toFixed(8).replace(/\.?0+$/, '')}`];
  }
  if (disc === 0) return [`x = ${(-b / (2 * a)).toFixed(8).replace(/\.?0+$/, '')} (repeated root)`];
  const real = -b / (2 * a);
  const imag = Math.sqrt(-disc) / (2 * a);
  return [`x₁ = ${real.toFixed(6)} + ${imag.toFixed(6)}i`, `x₂ = ${real.toFixed(6)} − ${imag.toFixed(6)}i`];
}

// Cramer's rule: a1x+b1y=c1, a2x+b2y=c2
function solve2x2(a1: number, b1: number, c1: number, a2: number, b2: number, c2: number): string[] {
  const det = a1 * b2 - a2 * b1;
  if (det === 0) return ['No unique solution (dependent or inconsistent system)'];
  const x = (c1 * b2 - c2 * b1) / det;
  const y = (a1 * c2 - a2 * c1) / det;
  return [`x = ${x.toFixed(8).replace(/\.?0+$/, '')}`, `y = ${y.toFixed(8).replace(/\.?0+$/, '')}`];
}

export default function EquationSolver() {
  const [mode, setMode] = useState<Mode>('linear');
  const [fields, setFields] = useState({ a: '2', b: '-5', c: '3', a2: '1', b2: '3', c2: '7' });
  const [results, setResults] = useState<string[]>([]);
  const [error, setError] = useState('');

  function set(k: string, v: string) { setFields(f => ({ ...f, [k]: v })); }
  function n(k: string) { return parseFloat(fields[k as keyof typeof fields]); }

  function solve() {
    setError(''); setResults([]);
    try {
      if (mode === 'linear') setResults([solveLinear(n('a'), n('b'))]);
      else if (mode === 'quadratic') setResults(solveQuadratic(n('a'), n('b'), n('c')));
      else setResults(solve2x2(n('a'), n('b'), n('c'), n('a2'), n('b2'), n('c2')));
    } catch { setError('Invalid input values'); }
  }

  const inp = (k: string, label: string) => (
    <div key={k}>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input value={fields[k as keyof typeof fields]} onChange={e => set(k, e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono focus:ring-2 focus:ring-secondary outline-none" />
    </div>
  );

  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-4 max-w-lg">
      <h2 className="text-xl font-bold text-primary-container">Equation Solver</h2>
      <div className="flex gap-2 flex-wrap">
        {(['linear', 'quadratic', 'system2x2'] as Mode[]).map(m => (
          <button key={m} onClick={() => setMode(m)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${mode === m ? 'bg-secondary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
            {m === 'linear' ? 'Linear (ax + b = 0)' : m === 'quadratic' ? 'Quadratic (ax²+bx+c=0)' : '2×2 System'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {mode === 'linear' && <>{inp('a', 'a (coefficient of x)')}{inp('b', 'b (constant)')}</>}
        {mode === 'quadratic' && <>{inp('a', 'a (x² coefficient)')}{inp('b', 'b (x coefficient)')}{inp('c', 'c (constant)')}</>}
        {mode === 'system2x2' && (
          <>
            <div className="col-span-2 text-sm text-gray-500">Equation 1: a₁x + b₁y = c₁</div>
            {inp('a', 'a₁')}{inp('b', 'b₁')}{inp('c', 'c₁')}
            <div className="col-span-2 text-sm text-gray-500 pt-2">Equation 2: a₂x + b₂y = c₂</div>
            {inp('a2', 'a₂')}{inp('b2', 'b₂')}{inp('c2', 'c₂')}
          </>
        )}
      </div>

      <button onClick={solve}
        className="w-full bg-secondary text-white font-semibold py-2.5 rounded-lg hover:bg-secondary/90 transition-colors">
        Solve
      </button>

      {results.length > 0 && (
        <div className="bg-surface border border-secondary/30 rounded-lg p-4 space-y-1">
          {results.map((r, i) => <p key={i} className="font-mono text-lg font-bold text-secondary">{r}</p>)}
        </div>
      )}
      {error && <p className="text-sm text-red-700 bg-red-50 p-3 rounded-lg">{error}</p>}
    </div>
  );
}
