'use client';
import React, { useState } from 'react';

type PhysicsCalcType = 'force' | 'energy' | 'density' | 'pressure' | 'acceleration';

function fmt(n: number, dp = 4) { return isFinite(n) ? parseFloat(n.toFixed(dp)).toString() : 'undefined'; }

function PhysicsField({ id, label, unit, value, onChange, disabled, placeholder }: {
  id: string; label: string; unit: string; value: string; onChange: (v: string) => void; disabled?: boolean; placeholder?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-on-surface mb-1">{label} [{unit}]</label>
      <input id={id} type="number" step="any" value={value} disabled={disabled} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary disabled:bg-surface-container"
      />
    </div>
  );
}

export default function PhysicsSolver({ calcType }: { calcType: PhysicsCalcType }) {
  const [vals, setVals] = useState<Record<string, string>>({});
  const [solveFor, setSolveFor] = useState('');
  const [result, setResult] = useState<{ label: string; value: string; unit: string; formula: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const set = (k: string, v: string) => setVals(prev => ({ ...prev, [k]: v }));
  const get = (k: string) => parseFloat(vals[k] ?? '');

  const configs: Record<PhysicsCalcType, {
    vars: { key: string; label: string; unit: string; placeholder: string }[];
    solveOptions: string[];
    compute: (sf: string) => { label: string; value: string; unit: string; formula: string };
  }> = {
    force: {
      vars: [
        { key: 'F', label: 'Force', unit: 'N', placeholder: 'e.g. 10' },
        { key: 'm', label: 'Mass', unit: 'kg', placeholder: 'e.g. 2' },
        { key: 'a', label: 'Acceleration', unit: 'm/s²', placeholder: 'e.g. 5' },
      ],
      solveOptions: ['F', 'm', 'a'],
      compute: sf => {
        const { F, m, a } = { F: get('F'), m: get('m'), a: get('a') };
        if (sf === 'F') return { label: 'Force', value: fmt(m * a), unit: 'N', formula: 'F = ma' };
        if (sf === 'm') return { label: 'Mass', value: fmt(F / a), unit: 'kg', formula: 'm = F/a' };
        return { label: 'Acceleration', value: fmt(F / m), unit: 'm/s²', formula: 'a = F/m' };
      },
    },
    energy: {
      vars: [
        { key: 'F', label: 'Force', unit: 'N', placeholder: 'e.g. 10' },
        { key: 'd', label: 'Distance', unit: 'm', placeholder: 'e.g. 5' },
        { key: 'theta', label: 'Angle θ', unit: '°', placeholder: 'e.g. 0' },
        { key: 'W', label: 'Work/Energy', unit: 'J', placeholder: 'Result' },
      ],
      solveOptions: ['W', 'F', 'd'],
      compute: sf => {
        const { F, d, W } = { F: get('F'), d: get('d'), W: get('W') };
        const theta = (get('theta') || 0) * Math.PI / 180;
        if (sf === 'W') return { label: 'Work', value: fmt(F * d * Math.cos(theta)), unit: 'J', formula: 'W = Fd·cos(θ)' };
        if (sf === 'F') return { label: 'Force', value: fmt(W / (d * Math.cos(theta))), unit: 'N', formula: 'F = W/(d·cos θ)' };
        return { label: 'Distance', value: fmt(W / (F * Math.cos(theta))), unit: 'm', formula: 'd = W/(F·cos θ)' };
      },
    },
    density: {
      vars: [
        { key: 'rho', label: 'Density', unit: 'kg/m³', placeholder: 'e.g. 1000' },
        { key: 'm', label: 'Mass', unit: 'kg', placeholder: 'e.g. 500' },
        { key: 'V', label: 'Volume', unit: 'm³', placeholder: 'e.g. 0.5' },
      ],
      solveOptions: ['rho', 'm', 'V'],
      compute: sf => {
        const { rho, m, V } = { rho: get('rho'), m: get('m'), V: get('V') };
        if (sf === 'rho') return { label: 'Density', value: fmt(m / V), unit: 'kg/m³', formula: 'ρ = m/V' };
        if (sf === 'm') return { label: 'Mass', value: fmt(rho * V), unit: 'kg', formula: 'm = ρV' };
        return { label: 'Volume', value: fmt(m / rho), unit: 'm³', formula: 'V = m/ρ' };
      },
    },
    pressure: {
      vars: [
        { key: 'P', label: 'Pressure', unit: 'Pa', placeholder: 'e.g. 101325' },
        { key: 'F', label: 'Force', unit: 'N', placeholder: 'e.g. 100' },
        { key: 'A', label: 'Area', unit: 'm²', placeholder: 'e.g. 0.001' },
      ],
      solveOptions: ['P', 'F', 'A'],
      compute: sf => {
        const { P, F, A } = { P: get('P'), F: get('F'), A: get('A') };
        if (sf === 'P') return { label: 'Pressure', value: fmt(F / A), unit: 'Pa', formula: 'P = F/A' };
        if (sf === 'F') return { label: 'Force', value: fmt(P * A), unit: 'N', formula: 'F = PA' };
        return { label: 'Area', value: fmt(F / P), unit: 'm²', formula: 'A = F/P' };
      },
    },
    acceleration: {
      vars: [
        { key: 'v', label: 'Final velocity (v)', unit: 'm/s', placeholder: 'e.g. 20' },
        { key: 'u', label: 'Initial velocity (u)', unit: 'm/s', placeholder: 'e.g. 0' },
        { key: 't', label: 'Time (t)', unit: 's', placeholder: 'e.g. 4' },
        { key: 'a', label: 'Acceleration (a)', unit: 'm/s²', placeholder: 'Result' },
      ],
      solveOptions: ['a', 'v', 'u', 't'],
      compute: sf => {
        const { v, u, t, a } = { v: get('v'), u: get('u'), t: get('t'), a: get('a') };
        if (sf === 'a') return { label: 'Acceleration', value: fmt((v - u) / t), unit: 'm/s²', formula: 'a = (v−u)/t' };
        if (sf === 'v') return { label: 'Final velocity', value: fmt(u + a * t), unit: 'm/s', formula: 'v = u + at' };
        if (sf === 'u') return { label: 'Initial velocity', value: fmt(v - a * t), unit: 'm/s', formula: 'u = v − at' };
        return { label: 'Time', value: fmt((v - u) / a), unit: 's', formula: 't = (v−u)/a' };
      },
    },
  };

  const cfg = configs[calcType];
  const activeSolveFor = solveFor || cfg.solveOptions[0];

  const compute = () => {
    try {
      const r = cfg.compute(activeSolveFor);
      if (isNaN(parseFloat(r.value)) && r.value !== 'undefined') { setError('Not enough data to solve.'); return; }
      setResult(r);
      setError(null);
    } catch { setError('Calculation error.'); }
  };

  return (
    <div className="space-y-5">
      <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
        <div>
          <h2 className="font-headline text-lg font-bold text-on-surface mb-1">Solve for</h2>
          <div className="flex flex-wrap gap-2">
            {cfg.solveOptions.map(sf => (
              <button key={sf} onClick={() => { setSolveFor(sf); setResult(null); setError(null); }}
                className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${activeSolveFor === sf ? 'bg-secondary text-white border-secondary' : 'bg-white text-on-surface border-outline-variant hover:bg-surface-container-low'}`}
              >{sf}</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {cfg.vars.map(v => (
            <PhysicsField key={v.key} id={`phys-${v.key}`} label={v.label} unit={v.unit} placeholder={v.placeholder}
              value={vals[v.key] ?? ''} onChange={val => set(v.key, val)} disabled={v.key === activeSolveFor} />
          ))}
        </div>
        {error && <p role="alert" className="text-sm text-on-error-container bg-error-container rounded-lg px-3 py-2">{error}</p>}
        <button onClick={compute} className="w-full bg-secondary text-white font-semibold py-3 rounded-xl hover:bg-primary-container transition-colors">Calculate</button>
      </section>
      {result && (
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-on-surface/60 text-sm font-medium">{result.label} =</span>
            <span className="font-mono font-bold text-2xl text-secondary">{result.value} {result.unit}</span>
          </div>
          <p className="text-xs text-on-surface/50 mt-1">Formula: {result.formula}</p>
        </section>
      )}
    </div>
  );
}
