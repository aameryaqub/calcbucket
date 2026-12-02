'use client';

import { useState, useCallback, useMemo } from 'react';
import { solveOhmsLaw } from '@/lib/engine/ohms-law';
import AiExplanationCard from '@/components/ai/AiExplanationCard';

interface ParameterField {
  key: string;
  label: string;
  unit: string;
  value: string;
  placeholder: string;
  disabled?: boolean;
}

interface ParameterMatrixProps {
  fields: ParameterField[];
  onSolve: (solveFor: string) => void;
  solveFor: string;
  setSolveFor: (key: string) => void;
  result: { label: string; value: string; unit: string; formula: string } | null;
  error: string | null;
}

export default function ParameterMatrix({
  fields,
  onSolve,
  solveFor,
  setSolveFor,
  result,
  error,
}: ParameterMatrixProps) {
  const [values, setValues] = useState<Record<string, string>>(
    useMemo(() => Object.fromEntries(fields.map(f => [f.key, f.value])), [fields])
  );

  const handleChange = useCallback((key: string, value: string) => {
    setValues(prev => ({ ...prev, [key]: value }));
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold text-on-surface mb-2">Solve for</h3>
        <div className="flex flex-wrap gap-2">
          {fields.map(f => (
            <button
              key={f.key}
              type="button"
              onClick={() => { setSolveFor(f.key); }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                solveFor === f.key
                  ? 'bg-secondary text-white border-secondary'
                  : 'bg-white text-on-surface border-outline-variant hover:bg-surface-container-low'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {fields.map(f => (
          <div key={f.key} className="bg-white border border-outline-variant rounded-xl p-4">
            <label htmlFor={`param-${f.key}`} className="block text-xs font-semibold text-on-surface mb-1">
              {f.label} [{f.unit}]
            </label>
            <input
              id={`param-${f.key}`}
              type="number"
              step="any"
              value={values[f.key] ?? ''}
              onChange={e => handleChange(f.key, e.target.value)}
              placeholder={f.placeholder}
              disabled={f.key === solveFor || f.disabled}
              className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary disabled:bg-surface-container"
            />
          </div>
        ))}
      </div>

      {error && (
        <p role="alert" className="text-sm text-on-error-container bg-error-container rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      <button
        onClick={() => onSolve(solveFor)}
        className="w-full bg-secondary text-white font-semibold py-3 rounded-xl hover:bg-primary-container transition-colors"
      >
        Calculate
      </button>

      {result && (
        <>
          <div className="bg-white border border-outline-variant rounded-xl p-4">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-on-surface/60 text-sm font-medium">{result.label} =</span>
              <span className="font-mono font-bold text-2xl text-secondary">{result.value} {result.unit}</span>
            </div>
            <p className="text-xs text-on-surface/50 mt-1">Formula: {result.formula}</p>
          </div>

          <AiExplanationCard
            calculatorName="Physics & Engineering Parameter Calculator"
            inputs={values}
            formula={result.formula}
            result={`${result.label} = ${result.value} ${result.unit}`}
            topic={`Calculating ${result.label} using ${result.formula}`}
          />
        </>
      )}
    </div>
  );
}