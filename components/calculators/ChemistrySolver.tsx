'use client';
import React, { useState } from 'react';

function fmt(n: number, dp = 4) { return isFinite(n) ? parseFloat(n.toFixed(dp)).toString() : '—'; }

export default function ChemistrySolver({ mode }: { mode: 'molarity' | 'ideal-gas' }) {
  const [vals, setVals] = useState<Record<string, string>>({});
  const [solveFor, setSolveFor] = useState('');
  const [result, setResult] = useState<{ label: string; value: string; unit: string; formula: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const set = (k: string, v: string) => setVals(prev => ({ ...prev, [k]: v }));
  const get = (k: string) => parseFloat(vals[k] ?? '');

  const molarityConfig = {
    vars: [
      { key: 'M', label: 'Molarity (M)', unit: 'mol/L', placeholder: 'e.g. 2' },
      { key: 'n', label: 'Moles of solute (n)', unit: 'mol', placeholder: 'e.g. 0.5' },
      { key: 'V', label: 'Volume of solution (V)', unit: 'L', placeholder: 'e.g. 0.25' },
    ],
    solveOptions: ['M', 'n', 'V'],
    compute: (sf: string) => {
      const { M, n, V } = { M: get('M'), n: get('n'), V: get('V') };
      if (sf === 'M') return { label: 'Molarity', value: fmt(n / V), unit: 'mol/L', formula: 'M = n/V' };
      if (sf === 'n') return { label: 'Moles', value: fmt(M * V), unit: 'mol', formula: 'n = M × V' };
      return { label: 'Volume', value: fmt(n / M), unit: 'L', formula: 'V = n/M' };
    },
  };

  const idealGasConfig = {
    vars: [
      { key: 'P', label: 'Pressure (P)', unit: 'atm', placeholder: 'e.g. 1' },
      { key: 'V', label: 'Volume (V)', unit: 'L', placeholder: 'e.g. 22.4' },
      { key: 'n', label: 'Moles (n)', unit: 'mol', placeholder: 'e.g. 1' },
      { key: 'T', label: 'Temperature (T)', unit: 'K', placeholder: 'e.g. 273.15' },
    ],
    solveOptions: ['P', 'V', 'n', 'T'],
    compute: (sf: string) => {
      const R = 0.082057; // L·atm/mol·K
      const { P, V, n, T } = { P: get('P'), V: get('V'), n: get('n'), T: get('T') };
      if (sf === 'P') return { label: 'Pressure', value: fmt(n * R * T / V), unit: 'atm', formula: 'P = nRT/V' };
      if (sf === 'V') return { label: 'Volume', value: fmt(n * R * T / P), unit: 'L', formula: 'V = nRT/P' };
      if (sf === 'n') return { label: 'Moles', value: fmt(P * V / (R * T)), unit: 'mol', formula: 'n = PV/RT' };
      return { label: 'Temperature', value: fmt(P * V / (n * R)), unit: 'K', formula: 'T = PV/nR' };
    },
  };

  const cfg = mode === 'molarity' ? molarityConfig : idealGasConfig;
  const activeSolveFor = solveFor || cfg.solveOptions[0];

  const compute = () => {
    try {
      const r = cfg.compute(activeSolveFor);
      if (r.value === '—' || isNaN(parseFloat(r.value))) { setError('Not enough data or invalid inputs.'); return; }
      setResult(r); setError(null);
    } catch { setError('Calculation error.'); }
  };

  return (
    <div className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
      <h2 className="font-headline text-lg font-bold text-on-surface">Solve for</h2>
      <div className="flex flex-wrap gap-2">
        {cfg.solveOptions.map(sf => (
          <button key={sf} onClick={() => { setSolveFor(sf); setResult(null); setError(null); }}
            className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${activeSolveFor === sf ? 'bg-secondary text-white border-secondary' : 'bg-white border-outline-variant hover:bg-surface-container-low'}`}
          >{sf}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {cfg.vars.map(v => (
          <div key={v.key} className={v.key === activeSolveFor ? 'opacity-40 pointer-events-none' : ''}>
            <label className="block text-xs font-semibold mb-1">{v.label}</label>
            <input type="number" step="any" value={vals[v.key] ?? ''} disabled={v.key === activeSolveFor}
              onChange={e => set(v.key, e.target.value)} placeholder={v.placeholder}
              className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary disabled:bg-surface-container"
            />
          </div>
        ))}
      </div>
      {error && <p role="alert" className="text-sm text-on-error-container bg-error-container rounded-lg px-3 py-2">{error}</p>}
      <button onClick={compute} className="w-full bg-secondary text-white font-semibold py-3 rounded-xl hover:bg-primary-container transition-colors">Calculate</button>
      {result && (
        <div className="bg-surface-container-low rounded-xl px-4 py-3">
          <div className="font-mono font-bold text-xl text-secondary">{result.value} {result.unit}</div>
          <p className="text-xs text-on-surface/50 mt-1">Formula: {result.formula}</p>
        </div>
      )}
    </div>
  );
}
