'use client';
import React, { useState } from 'react';
import { solveOhmsLaw, OhmsLawOutput } from '@/lib/engine/ohms-law';
import StepByStepDerivation, { DerivationStep } from '@/components/derivation/StepByStepDerivation';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

type SolveFor = 'voltage' | 'current' | 'resistance' | 'power';

const VARS: { key: SolveFor; label: string; sym: string; unit: string; placeholder: string }[] = [
  { key: 'voltage', label: 'Voltage', sym: 'V', unit: 'V', placeholder: 'e.g. 12' },
  { key: 'current', label: 'Current', sym: 'I', unit: 'A', placeholder: 'e.g. 2' },
  { key: 'resistance', label: 'Resistance', sym: 'R', unit: 'Ω', placeholder: 'e.g. 6' },
  { key: 'power', label: 'Power', sym: 'P', unit: 'W', placeholder: 'e.g. 24' },
];

interface OhmsLawSolverProps {
  initialSolveFor?: SolveFor;
  initialValues?: Partial<Record<SolveFor, string>>;
}

export default function OhmsLawSolver({
  initialSolveFor = 'voltage',
  initialValues,
}: OhmsLawSolverProps = {}) {
  const [solveFor, setSolveFor] = useState<SolveFor>(initialSolveFor);
  const [values, setValues] = useState<Record<SolveFor, string>>({
    voltage: initialValues?.voltage ?? '',
    current: initialValues?.current ?? '',
    resistance: initialValues?.resistance ?? '',
    power: initialValues?.power ?? '',
  });
  const [result, setResult] = useState<OhmsLawOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSolve = () => {
    const parsed: { v?: number; i?: number; r?: number; p?: number } = {};
    if (values.voltage && solveFor !== 'voltage') parsed.v = parseFloat(values.voltage);
    if (values.current && solveFor !== 'current') parsed.i = parseFloat(values.current);
    if (values.resistance && solveFor !== 'resistance') parsed.r = parseFloat(values.resistance);
    if (values.power && solveFor !== 'power') parsed.p = parseFloat(values.power);

    const known = Object.values(parsed).filter(v => v !== undefined && !isNaN(v as number));
    if (known.length < 2) { setError('Enter at least 2 known values to solve.'); return; }

    try {
      setResult(solveOhmsLaw({ solveFor, ...parsed }));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Calculation error');
    }
  };

  const derivationSteps: DerivationStep[] = result?.derivationSteps.map(s => ({
    stepNumber: s.stepNumber,
    ruleName: s.ruleCitation,
    latex: s.mathExpression,
    explanation: s.explanation,
  })) ?? [];

  return (
    <div className="space-y-6">
      <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card">
        <h2 className="font-headline text-lg font-bold text-on-surface mb-1">Enter known values</h2>
        <p className="text-sm text-on-surface/60 mb-4">Select what you want to solve for, then enter any two known values.</p>

        {/* Solve-for selector */}
        <div className="flex gap-2 flex-wrap mb-5">
          {VARS.map(v => (
            <button
              key={v.key}
              onClick={() => { setSolveFor(v.key); setResult(null); setError(null); }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                solveFor === v.key
                  ? 'bg-secondary text-white border-secondary'
                  : 'bg-white text-on-surface border-outline-variant hover:bg-surface-container-low'
              }`}
            >
              Solve for {v.sym}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          {VARS.map(v => {
            const disabled = v.key === solveFor;
            return (
              <div key={v.key} className={disabled ? 'opacity-40 pointer-events-none' : ''}>
                <label className="block text-xs font-semibold text-on-surface mb-1" htmlFor={`ohm-${v.key}`}>
                  {v.label} ({v.sym}) {disabled ? '— solving for this' : `[${v.unit}]`}
                </label>
                <input
                  id={`ohm-${v.key}`}
                  type="number"
                  step="any"
                  disabled={disabled}
                  value={values[v.key]}
                  onChange={e => setValues(prev => ({ ...prev, [v.key]: e.target.value }))}
                  placeholder={disabled ? '— result —' : v.placeholder}
                  className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary disabled:bg-surface-container"
                />
              </div>
            );
          })}
        </div>

        {error && <p role="alert" className="text-sm text-on-error-container bg-error-container rounded-lg px-3 py-2 mb-3">{error}</p>}
        <button
          onClick={handleSolve}
          className="w-full bg-secondary text-white font-semibold py-3 rounded-xl hover:bg-primary-container transition-colors"
        >
          Calculate
        </button>
      </section>

      {result && (
        <>
          <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
            <h2 className="font-headline text-lg font-bold text-on-surface">Results</h2>
            <div className="border border-outline-variant rounded-xl px-4 py-3 overflow-x-auto">
              <KaTeXBlock latex={result.latexProof} displayMode />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              {[
                { label: 'Voltage', value: `${result.voltage.toFixed(4)} V`, highlight: result.solvedVariable === 'voltage' },
                { label: 'Current', value: `${result.current.toFixed(4)} A`, highlight: result.solvedVariable === 'current' },
                { label: 'Resistance', value: `${result.resistance.toFixed(4)} Ω`, highlight: result.solvedVariable === 'resistance' },
                { label: 'Power', value: `${result.power.toFixed(4)} W`, highlight: result.solvedVariable === 'power' },
              ].map(({ label, value, highlight }) => (
                <div key={label} className={`border rounded-lg p-3 ${highlight ? 'border-secondary bg-secondary/5' : 'border-outline-variant bg-white'}`}>
                  <div className="text-xs text-on-surface/50 mb-1">{label}</div>
                  <div className={`font-mono font-bold ${highlight ? 'text-secondary' : 'text-on-surface'}`}>{value}</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-on-surface/50">Formula used: {result.formulaUsed}</p>
          </section>

          <StepByStepDerivation title="Circuit Analysis — Step-by-Step" steps={derivationSteps} />
        </>
      )}
    </div>
  );
}
