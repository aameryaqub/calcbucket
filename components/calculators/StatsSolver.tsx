'use client';
import React, { useState } from 'react';

interface StatsResult {
  count: number; sum: number; mean: number; median: number; mode: string;
  min: number; max: number; range: number;
  variance: number; stdDev: number;
  q1: number; q3: number; iqr: number;
}

function computeStats(nums: number[]): StatsResult {
  const sorted = [...nums].sort((a, b) => a - b);
  const n = nums.length;
  const sum = nums.reduce((a, b) => a + b, 0);
  const mean = sum / n;
  const median = n % 2 === 0 ? (sorted[n / 2 - 1] + sorted[n / 2]) / 2 : sorted[Math.floor(n / 2)];
  const freq: Record<number, number> = {};
  nums.forEach(x => { freq[x] = (freq[x] || 0) + 1; });
  const maxFreq = Math.max(...Object.values(freq));
  const mode = Object.entries(freq).filter(([, f]) => f === maxFreq).map(([v]) => v).join(', ');
  const variance = nums.reduce((a, x) => a + (x - mean) ** 2, 0) / n;
  const q1 = sorted[Math.floor(n / 4)];
  const q3 = sorted[Math.floor(3 * n / 4)];
  return { count: n, sum, mean, median, mode, min: sorted[0], max: sorted[n - 1], range: sorted[n - 1] - sorted[0], variance, stdDev: Math.sqrt(variance), q1, q3, iqr: q3 - q1 };
}

function fmt(n: number) { return parseFloat(n.toFixed(6)).toString(); }

export default function StatsSolver() {
  const [raw, setRaw] = useState('');
  const [result, setResult] = useState<StatsResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const compute = () => {
    const nums = raw.split(/[\s,;]+/).filter(Boolean).map(Number);
    if (nums.some(isNaN) || nums.length < 2) { setError('Enter at least 2 numbers, separated by commas or spaces.'); return; }
    setError(null);
    setResult(computeStats(nums));
  };

  const METRICS = result ? [
    { label: 'Count (n)', value: result.count },
    { label: 'Sum', value: fmt(result.sum) },
    { label: 'Mean (μ)', value: fmt(result.mean) },
    { label: 'Median', value: fmt(result.median) },
    { label: 'Mode', value: result.mode },
    { label: 'Min', value: fmt(result.min) },
    { label: 'Max', value: fmt(result.max) },
    { label: 'Range', value: fmt(result.range) },
    { label: 'Variance (σ²)', value: fmt(result.variance) },
    { label: 'Std Dev (σ)', value: fmt(result.stdDev) },
    { label: 'Q1', value: fmt(result.q1) },
    { label: 'Q3', value: fmt(result.q3) },
    { label: 'IQR', value: fmt(result.iqr) },
  ] : [];

  return (
    <div className="space-y-5">
      <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card">
        <h2 className="font-headline text-lg font-bold text-on-surface mb-3">Enter Data Set</h2>
        <label className="block text-xs font-semibold text-on-surface mb-1">Numbers (comma or space separated)</label>
        <textarea
          value={raw} onChange={e => setRaw(e.target.value)} rows={4}
          className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary resize-y"
          placeholder="e.g. 4, 7, 2, 9, 3, 7, 5"
        />
        {error && <p role="alert" className="text-sm text-on-error-container bg-error-container rounded-lg px-3 py-2 mt-2">{error}</p>}
        <button onClick={compute} className="w-full mt-3 bg-secondary text-white font-semibold py-3 rounded-xl hover:bg-primary-container transition-colors">
          Compute Statistics
        </button>
      </section>
      {result && (
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card">
          <h2 className="font-headline text-lg font-bold text-on-surface mb-4">Results — Descriptive Statistics</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {METRICS.map(({ label, value }) => (
              <div key={label} className="border border-outline-variant rounded-lg p-3 bg-surface-container-low">
                <div className="text-xs text-on-surface/50 mb-1">{label}</div>
                <div className="font-mono font-bold text-on-surface text-sm">{String(value)}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
