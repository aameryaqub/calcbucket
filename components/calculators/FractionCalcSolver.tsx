'use client';
import React, { useState } from 'react';

function fmt(n: number, dp = 6) { return isFinite(n) ? parseFloat(n.toFixed(dp)).toString() : '—'; }

type FracCalcMode = 'fraction' | 'percentage' | 'ratio';

export default function FractionCalcSolver({ mode = 'fraction' }: { mode?: FracCalcMode }) {
  // Fraction calculator
  const [a1, setA1] = useState(''); const [b1, setB1] = useState('1');
  const [a2, setA2] = useState(''); const [b2, setB2] = useState('1');
  const [op, setOp] = useState('+');
  // Percentage
  const [pctMode, setPctMode] = useState<'of' | 'change' | 'is'>('of');
  const [p1, setP1] = useState(''); const [p2, setP2] = useState('');
  // Ratio
  const [r1, setR1] = useState(''); const [r2, setR2] = useState('');
  const [r3, setR3] = useState(''); 
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function gcd(a: number, b: number): number { return b === 0 ? a : gcd(b, a % b); }
  function simplify(n: number, d: number) {
    const g = gcd(Math.abs(n), Math.abs(d));
    return { n: n / g, d: d / g };
  }

  const computeFraction = () => {
    const na = parseInt(a1), da = parseInt(b1), nb = parseInt(a2), db = parseInt(b2);
    if ([na, da, nb, db].some(isNaN)) { setError('Enter valid integers.'); return; }
    if (da === 0 || db === 0) { setError('Denominator cannot be zero.'); return; }
    setError(null);
    let rn: number, rd: number;
    if (op === '+') { rn = na * db + nb * da; rd = da * db; }
    else if (op === '−') { rn = na * db - nb * da; rd = da * db; }
    else if (op === '×') { rn = na * nb; rd = da * db; }
    else { if (nb === 0) { setError('Cannot divide by zero fraction.'); return; } rn = na * db; rd = da * nb; }
    const { n, d } = simplify(rn, rd);
    const decimal = n / d;
    setResult(d === 1 ? `${n} (= ${fmt(decimal)})` : `${n}/${d} (= ${fmt(decimal)})`);
  };

  const computePercent = () => {
    const v1 = parseFloat(p1), v2 = parseFloat(p2);
    setError(null);
    if (pctMode === 'of') {
      if (isNaN(v1) || isNaN(v2)) { setError('Enter valid numbers.'); return; }
      setResult(`${fmt(v1 / 100 * v2)} (${v1}% of ${v2})`);
    } else if (pctMode === 'change') {
      if (isNaN(v1) || isNaN(v2) || v1 === 0) { setError('Enter valid non-zero original value.'); return; }
      const pct = ((v2 - v1) / v1) * 100;
      setResult(`${fmt(pct)}% ${pct >= 0 ? 'increase' : 'decrease'}`);
    } else {
      if (isNaN(v1) || isNaN(v2) || v2 === 0) { setError('Enter valid non-zero total.'); return; }
      setResult(`${fmt(v1 / v2 * 100)}%`);
    }
  };

  const computeRatio = () => {
    const a = parseFloat(r1), b = parseFloat(r2), c = parseFloat(r3);
    if (isNaN(a) || isNaN(b)) { setError('Enter valid numbers for A and B.'); return; }
    setError(null);
    if (!isNaN(c)) {
      setResult(`${fmt(c * b / a)} (solving: ${a}:${b} = ${c}:x)`);
    } else {
      const g = gcd(Math.round(a), Math.round(b));
      setResult(`${a / g}:${b / g} (simplified)`);
    }
  };

  if (mode === 'percentage') return (
    <div className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
      <h2 className="font-headline text-lg font-bold text-on-surface">Percentage Calculator</h2>
      <div className="flex gap-2 flex-wrap">
        {(['of', 'change', 'is'] as const).map(m => (
          <button key={m} onClick={() => { setPctMode(m); setResult(null); }}
            className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${pctMode === m ? 'bg-secondary text-white border-secondary' : 'bg-white border-outline-variant hover:bg-surface-container-low'}`}>
            {m === 'of' ? 'X% of Y' : m === 'change' ? '% Change' : 'X is what % of Y'}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold mb-1">{pctMode === 'change' ? 'Original value' : 'Value 1'}</label>
          <input type="number" step="any" value={p1} onChange={e => setP1(e.target.value)} className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">{pctMode === 'change' ? 'New value' : 'Value 2'}</label>
          <input type="number" step="any" value={p2} onChange={e => setP2(e.target.value)} className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
        </div>
      </div>
      {error && <p role="alert" className="text-sm text-on-error-container bg-error-container rounded-lg px-3 py-2">{error}</p>}
      <button onClick={computePercent} className="w-full bg-secondary text-white font-semibold py-3 rounded-xl hover:bg-primary-container transition-colors">Calculate</button>
      {result && <div className="bg-surface-container-low rounded-xl px-4 py-3 font-mono text-lg font-bold text-on-surface">= {result}</div>}
    </div>
  );

  if (mode === 'ratio') return (
    <div className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
      <h2 className="font-headline text-lg font-bold text-on-surface">Ratio & Proportion Solver</h2>
      <p className="text-sm text-on-surface/60">Simplify a ratio A:B, or find the missing value in A:B = C:x</p>
      <div className="grid grid-cols-3 gap-3">
        {[{ label: 'A', val: r1, set: setR1 }, { label: 'B', val: r2, set: setR2 }, { label: 'C (optional)', val: r3, set: setR3 }].map(({ label, val, set }) => (
          <div key={label}>
            <label className="block text-xs font-semibold mb-1">{label}</label>
            <input type="number" step="any" value={val} onChange={e => set(e.target.value)} className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary" placeholder={label === 'C (optional)' ? 'leave blank to simplify' : ''} />
          </div>
        ))}
      </div>
      {error && <p role="alert" className="text-sm text-on-error-container bg-error-container rounded-lg px-3 py-2">{error}</p>}
      <button onClick={computeRatio} className="w-full bg-secondary text-white font-semibold py-3 rounded-xl hover:bg-primary-container transition-colors">Calculate</button>
      {result && <div className="bg-surface-container-low rounded-xl px-4 py-3 font-mono text-lg font-bold text-on-surface">= {result}</div>}
    </div>
  );

  // Fraction mode
  return (
    <div className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
      <h2 className="font-headline text-lg font-bold text-on-surface">Fraction Calculator</h2>
      <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-3">
        <div className="space-y-2">
          <input type="number" value={a1} onChange={e => setA1(e.target.value)} placeholder="Numerator" className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
          <div className="border-t-2 border-on-surface/30 w-full" />
          <input type="number" value={b1} onChange={e => setB1(e.target.value)} placeholder="Denominator" className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
        </div>
        <select value={op} onChange={e => setOp(e.target.value)} className="border border-outline-variant rounded-lg px-3 py-2 text-lg font-mono focus:outline-none">
          {['+', '−', '×', '÷'].map(o => <option key={o}>{o}</option>)}
        </select>
        <div className="space-y-2">
          <input type="number" value={a2} onChange={e => setA2(e.target.value)} placeholder="Numerator" className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
          <div className="border-t-2 border-on-surface/30 w-full" />
          <input type="number" value={b2} onChange={e => setB2(e.target.value)} placeholder="Denominator" className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
        </div>
        <span className="text-2xl font-mono">=</span>
        <div className="bg-surface-container-low rounded-xl px-3 py-6 text-center font-mono font-bold text-on-surface min-h-[80px] flex items-center justify-center">
          {result ?? '—'}
        </div>
      </div>
      {error && <p role="alert" className="text-sm text-on-error-container bg-error-container rounded-lg px-3 py-2">{error}</p>}
      <button onClick={computeFraction} className="w-full bg-secondary text-white font-semibold py-3 rounded-xl hover:bg-primary-container transition-colors">Calculate</button>
    </div>
  );
}
