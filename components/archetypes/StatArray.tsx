'use client';

import { useMemo } from 'react';

interface StatArrayProps {
  data: number[];
  label?: string;
  showBoxPlot?: boolean;
  showStats?: boolean;
}

function percentile(arr: number[], p: number): number {
  if (arr.length === 0) return 0;
  const sorted = [...arr].sort((a, b) => a - b);
  const idx = (sorted.length - 1) * p;
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return sorted[lo];
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo);
}

function quartiles(arr: number[]) {
  const q1 = percentile(arr, 0.25);
  const q2 = percentile(arr, 0.5);
  const q3 = percentile(arr, 0.75);
  const iqr = q3 - q1;
  const lowerFence = q1 - 1.5 * iqr;
  const upperFence = q3 + 1.5 * iqr;
  const min = Math.min(...arr.filter(v => v >= lowerFence));
  const max = Math.max(...arr.filter(v => v <= upperFence));
  const outliers = arr.filter(v => v < lowerFence || v > upperFence);
  return { q1, q2, q3, iqr, lowerFence, upperFence, min, max, outliers };
}

function mean(arr: number[]): number {
  return arr.reduce((a, b) => a + b, 0) / (arr.length || 1);
}

function stdDev(arr: number[], sample = true): number {
  const m = mean(arr);
  const sumSq = arr.reduce((a, b) => a + (b - m) ** 2, 0);
  return Math.sqrt(sumSq / (arr.length - (sample ? 1 : 0)));
}

export default function StatArray({
  data,
  label = 'Data',
  showBoxPlot = true,
  showStats = true,
}: StatArrayProps) {
  const stats = useMemo(() => {
    if (data.length === 0) return null;
    const q = quartiles(data);
    return {
      count: data.length,
      mean: mean(data),
      median: q.q2,
      stdDev: stdDev(data, true),
      popStdDev: stdDev(data, false),
      min: Math.min(...data),
      max: Math.max(...data),
      q1: q.q1,
      q3: q.q3,
      iqr: q.iqr,
      outliers: q.outliers,
      boxMin: q.min,
      boxMax: q.max,
    };
  }, [data]);

  if (!stats) {
    return <div className="text-center text-gray-500 py-8">No data to display</div>;
  }

  const fmt = (n: number) => n.toFixed(4).replace(/\.?0+$/, '');

  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-6">
      {label && <h2 className="text-xl font-bold text-primary-container">{label}</h2>}

      {showBoxPlot && (
        <div className="bg-surface-container-low border border-outline-variant rounded-xl p-6">
          <h3 className="font-semibold text-on-surface mb-4">Box Plot</h3>
          <BoxPlot
            min={stats.min}
            max={stats.max}
            q1={stats.q1}
            q2={stats.median}
            q3={stats.q3}
            boxMin={stats.boxMin}
            boxMax={stats.boxMax}
            outliers={stats.outliers}
          />
        </div>
      )}

      {showStats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Count" value={stats.count.toString()} />
          <StatCard label="Mean" value={fmt(stats.mean)} />
          <StatCard label="Median" value={fmt(stats.median)} />
          <StatCard label="Std Dev (sample)" value={fmt(stats.stdDev)} />
          <StatCard label="Std Dev (pop)" value={fmt(stats.popStdDev)} />
          <StatCard label="Min" value={fmt(stats.min)} />
          <StatCard label="Max" value={fmt(stats.max)} />
          <StatCard label="Q1 / Q3" value={`${fmt(stats.q1)} / ${fmt(stats.q3)}`} />
          <StatCard label="IQR" value={fmt(stats.iqr)} />
          {stats.outliers.length > 0 && (
            <StatCard label="Outliers" value={stats.outliers.map(fmt).join(', ')} />
          )}
        </div>
      )}
    </div>
  );
}

function BoxPlot({
  min, max, q1, q2, q3, boxMin, boxMax, outliers,
}: {
  min: number; max: number; q1: number; q2: number; q3: number;
  boxMin: number; boxMax: number; outliers: number[];
}) {
  const range = max - min || 1;
  const toPx = (v: number) => ((v - min) / range) * 100;

  return (
    <div className="relative h-24" style={{ minHeight: '200px' }}>
      <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
        {/* Whiskers */}
        <line x1={toPx(boxMin)} y1={50} x2={toPx(q1)} y2={50} stroke="#1674d1" strokeWidth="2" />
        <line x1={toPx(q3)} y1={50} x2={toPx(boxMax)} y2={50} stroke="#1674d1" strokeWidth="2" />
        {/* Whisker caps */}
        <line x1={toPx(boxMin)} y1={40} x2={toPx(boxMin)} y2={60} stroke="#1674d1" strokeWidth="2" />
        <line x1={toPx(boxMax)} y1={40} x2={toPx(boxMax)} y2={60} stroke="#1674d1" strokeWidth="2" />
        {/* Box */}
        <rect x={toPx(q1)} y={30} width={toPx(q3) - toPx(q1)} height={40} fill="#1674d1" fillOpacity="0.2" stroke="#1674d1" strokeWidth="2" />
        {/* Median line */}
        <line x1={toPx(q2)} y1={30} x2={toPx(q2)} y2={70} stroke="#ba1a1a" strokeWidth="3" />
        {/* Outliers */}
        {outliers.map((o, i) => (
          <circle key={i} cx={toPx(o)} cy={50} r={4} fill="#ba1a1a" />
        ))}
      </svg>
      <div className="flex justify-between text-xs text-gray-500 mt-2 font-mono">
        <span>{min.toFixed(2)}</span>
        <span>{max.toFixed(2)}</span>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4">
      <p className="text-xs font-semibold text-on-surface/70">{label}</p>
      <p className="font-mono text-lg font-bold text-on-surface mt-1">{value}</p>
    </div>
  );
}