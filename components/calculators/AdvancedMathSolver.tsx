'use client';
import React, { useState } from 'react';

type Mode = 'trig' | 'log' | 'exp' | 'notation';

interface TrigResult { sin: number; cos: number; tan: number; sec: number; csc: number; cot: number; }

function computeTrig(val: number, unit: 'DEG' | 'RAD'): TrigResult {
  const rad = unit === 'DEG' ? (val * Math.PI) / 180 : val;
  const sin = Math.sin(rad), cos = Math.cos(rad), tan = Math.tan(rad);
  return { sin, cos, tan, sec: 1 / cos, csc: 1 / sin, cot: cos / sin };
}

function fmt(n: number, dp = 10): string {
  if (!isFinite(n)) return 'undefined';
  return parseFloat(n.toFixed(dp)).toString();
}

export default function AdvancedMathSolver({ mode }: { mode: Mode }) {
  const [unit, setUnit] = useState<'DEG' | 'RAD'>('DEG');
  const [input, setInput] = useState('');
  const [base, setBase] = useState('10');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [trigResult, setTrigResult] = useState<TrigResult | null>(null);

  const compute = () => {
    const val = parseFloat(input);
    if (isNaN(val)) { setError('Enter a valid number.'); return; }
    setError(null);
    try {
      if (mode === 'trig') {
        setTrigResult(computeTrig(val, unit));
        setResult(null);
      } else if (mode === 'log') {
        const b = parseFloat(base);
        if (val <= 0) { setError('Input must be > 0 for logarithm.'); return; }
        const r = Math.log(val) / Math.log(isNaN(b) || b <= 0 ? Math.E : b);
        setResult(fmt(r));
      } else if (mode === 'exp') {
        setResult(fmt(Math.pow(parseFloat(base) || Math.E, val)));
      } else if (mode === 'notation') {
        const exp = Math.floor(Math.log10(Math.abs(val)));
        const coeff = val / Math.pow(10, exp);
        setResult(`${fmt(coeff, 6)} × 10^${exp}`);
      }
    } catch { setError('Calculation error.'); }
  };

  return (
    <div className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
      {mode === 'trig' && (
        <div className="flex gap-2 mb-2">
          {(['DEG', 'RAD'] as const).map(u => (
            <button key={u} onClick={() => setUnit(u)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${unit === u ? 'bg-secondary text-white border-secondary' : 'bg-white text-on-surface border-outline-variant hover:bg-surface-container-low'}`}
            >{u}</button>
          ))}
        </div>
      )}
      {(mode === 'log' || mode === 'exp') && (
        <div>
          <label className="block text-xs font-semibold mb-1 text-on-surface">
            {mode === 'log' ? 'Log base (leave blank for ln)' : 'Base'}
          </label>
          <input type="number" value={base} onChange={e => setBase(e.target.value)}
            className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
            placeholder={mode === 'log' ? 'e for ln, 10 for log₁₀' : 'e.g. e or 2'}
          />
        </div>
      )}
      <div>
        <label className="block text-xs font-semibold mb-1 text-on-surface">
          {mode === 'trig' ? `Angle (${unit})` : mode === 'log' ? 'Input value' : mode === 'exp' ? 'Exponent' : 'Number'}
        </label>
        <input type="number" step="any" value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && compute()}
          className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
          placeholder="Enter value..."
        />
      </div>
      {error && <p role="alert" className="text-sm text-on-error-container bg-error-container rounded-lg px-3 py-2">{error}</p>}
      <button onClick={compute} className="w-full bg-secondary text-white font-semibold py-3 rounded-xl hover:bg-primary-container transition-colors">
        Calculate
      </button>
      {result && (
        <div className="bg-surface-container-low rounded-xl px-4 py-3 font-mono text-lg font-bold text-on-surface">
          = {result}
        </div>
      )}
      {trigResult && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
          {Object.entries(trigResult).map(([fn, val]) => (
            <div key={fn} className="border border-outline-variant rounded-lg p-3 bg-white">
              <div className="text-xs text-on-surface/50 mb-1 font-semibold uppercase">{fn}</div>
              <div className="font-mono font-bold text-on-surface">{fmt(val)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
