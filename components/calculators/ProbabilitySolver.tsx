'use client';
import React, { useState } from 'react';

function fmt(n: number, dp = 6) { return isFinite(n) ? parseFloat(n.toFixed(dp)).toString() : '—'; }

function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n)) return NaN;
  if (n === 0 || n === 1) return 1;
  let r = 1; for (let i = 2; i <= n; i++) r *= i; return r;
}
function nCr(n: number, r: number) { return factorial(n) / (factorial(r) * factorial(n - r)); }
function nPr(n: number, r: number) { return factorial(n) / factorial(n - r); }

export default function ProbabilitySolver() {
  const [mode, setMode] = useState<'combo' | 'perm' | 'binomial'>('combo');
  const [n, setN] = useState(''); const [r, setR] = useState('');
  const [p, setP] = useState(''); const [k, setK] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const compute = () => {
    const nv = parseInt(n), rv = parseInt(r);
    setError(null);
    if (mode === 'combo') {
      if (isNaN(nv) || isNaN(rv) || rv > nv || nv < 0 || rv < 0) { setError('Enter valid non-negative integers with r ≤ n.'); return; }
      setResult(`C(${nv},${rv}) = ${fmt(nCr(nv, rv))}`);
    } else if (mode === 'perm') {
      if (isNaN(nv) || isNaN(rv) || rv > nv || nv < 0 || rv < 0) { setError('Enter valid non-negative integers with r ≤ n.'); return; }
      setResult(`P(${nv},${rv}) = ${fmt(nPr(nv, rv))}`);
    } else {
      const pv = parseFloat(p), kv = parseInt(k);
      if (isNaN(nv) || isNaN(kv) || isNaN(pv) || pv < 0 || pv > 1 || kv > nv || kv < 0) { setError('Enter valid values: 0 ≤ p ≤ 1, 0 ≤ k ≤ n.'); return; }
      const prob = nCr(nv, kv) * Math.pow(pv, kv) * Math.pow(1 - pv, nv - kv);
      setResult(`P(X=${kv}) = ${fmt(prob, 8)}`);
    }
  };

  return (
    <div className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
      <div className="flex gap-2 flex-wrap">
        {(['combo', 'perm', 'binomial'] as const).map(m => (
          <button key={m} onClick={() => { setMode(m); setResult(null); setError(null); }}
            className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${mode === m ? 'bg-secondary text-white border-secondary' : 'bg-white border-outline-variant hover:bg-surface-container-low'}`}>
            {m === 'combo' ? 'Combinations C(n,r)' : m === 'perm' ? 'Permutations P(n,r)' : 'Binomial P(X=k)'}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold mb-1">n (total)</label>
          <input type="number" step="1" value={n} onChange={e => setN(e.target.value)} className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary" placeholder="e.g. 10" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">{mode === 'binomial' ? 'k (successes)' : 'r (choose)'}</label>
          <input type="number" step="1" value={mode === 'binomial' ? k : r} onChange={e => mode === 'binomial' ? setK(e.target.value) : setR(e.target.value)} className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary" placeholder="e.g. 3" />
        </div>
        {mode === 'binomial' && (
          <div className="col-span-2">
            <label className="block text-xs font-semibold mb-1">p (probability of success, 0–1)</label>
            <input type="number" step="any" min="0" max="1" value={p} onChange={e => setP(e.target.value)} className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary" placeholder="e.g. 0.5" />
          </div>
        )}
      </div>
      {error && <p role="alert" className="text-sm text-on-error-container bg-error-container rounded-lg px-3 py-2">{error}</p>}
      <button onClick={compute} className="w-full bg-secondary text-white font-semibold py-3 rounded-xl hover:bg-primary-container transition-colors">Calculate</button>
      {result && <div className="bg-surface-container-low rounded-xl px-4 py-3 font-mono text-lg font-bold text-on-surface">{result}</div>}
    </div>
  );
}
