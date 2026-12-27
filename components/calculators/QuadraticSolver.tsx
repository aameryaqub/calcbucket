'use client';
import React, { useState } from 'react';
import { solveQuadratic, QuadraticSolution } from '@/lib/engine/quadratic';
import StepByStepDerivation, { DerivationStep } from '@/components/derivation/StepByStepDerivation';
import KaTeXBlock from '@/components/ui/KaTeXBlock';
import AiExplanationCard from '@/components/ai/AiExplanationCard';

interface QuadraticSolverProps {
  initialA?: string;
  initialB?: string;
  initialC?: string;
}

export default function QuadraticSolver({
  initialA = '',
  initialB = '',
  initialC = '',
}: QuadraticSolverProps = {}) {
  const [a, setA] = useState(initialA);
  const [b, setB] = useState(initialB);
  const [c, setC] = useState(initialC);
  const [solution, setSolution] = useState<QuadraticSolution | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSolve = () => {
    const na = parseFloat(a), nb = parseFloat(b), nc = parseFloat(c);
    if (isNaN(na) || isNaN(nb) || isNaN(nc)) { setError('Enter valid numbers for a, b, and c.'); return; }
    if (na === 0) { setError("'a' must be non-zero. Set a ≠ 0 for a quadratic equation."); return; }
    try {
      setSolution(solveQuadratic(na, nb, nc));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Calculation error');
    }
  };

  const derivationSteps: DerivationStep[] = solution?.derivationSteps.map(s => ({
    stepNumber: s.stepNumber,
    ruleName: s.ruleCitation,
    latex: s.mathExpression,
    explanation: s.explanation,
  })) ?? [];

  const discColor = solution
    ? solution.discriminantClassification === 'TWO_REAL_ROOTS'
      ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
      : solution.discriminantClassification === 'ONE_DOUBLE_REAL_ROOT'
      ? 'text-brand-700 bg-brand-50 border-brand-100'
      : 'text-on-error-container bg-error-container border-error/20'
    : '';

  return (
    <div className="space-y-6">
      {/* Input panel */}
      <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card">
        <h2 className="font-headline text-lg font-bold text-on-surface mb-1">Solve ax² + bx + c = 0</h2>
        <p className="text-sm text-on-surface/60 mb-4">Enter the three coefficients. a must be non-zero.</p>
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { label: 'a', value: a, setter: setA, placeholder: 'e.g. 1' },
            { label: 'b', value: b, setter: setB, placeholder: 'e.g. -5' },
            { label: 'c', value: c, setter: setC, placeholder: 'e.g. 6' },
          ].map(({ label, value, setter, placeholder }) => (
            <div key={label}>
              <label className="block text-xs font-semibold text-on-surface mb-1" htmlFor={`coeff-${label}`}>
                Coefficient {label}
              </label>
              <input
                id={`coeff-${label}`}
                type="number"
                step="any"
                value={value}
                onChange={e => setter(e.target.value)}
                placeholder={placeholder}
                className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                aria-label={`Coefficient ${label}`}
              />
            </div>
          ))}
        </div>
        {error && <p role="alert" className="text-sm text-on-error-container bg-error-container rounded-lg px-3 py-2 mb-3">{error}</p>}
        <button
          onClick={handleSolve}
          className="w-full bg-secondary text-white font-semibold py-3 rounded-xl hover:bg-primary-container transition-colors"
        >
          Solve Quadratic
        </button>
      </section>

      {/* Results */}
      {solution && (
        <>
          <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
            <h2 className="font-headline text-lg font-bold text-on-surface">Results</h2>

            <div className={`border rounded-xl px-4 py-3 text-sm font-medium ${discColor}`}>
              Discriminant Δ = {solution.discriminant} &mdash;{' '}
              {solution.discriminantClassification === 'TWO_REAL_ROOTS' && 'Two distinct real roots'}
              {solution.discriminantClassification === 'ONE_DOUBLE_REAL_ROOT' && 'One repeated real root'}
              {solution.discriminantClassification === 'TWO_COMPLEX_CONJUGATE_ROOTS' && 'Two complex conjugate roots'}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[solution.root1, solution.root2].map((root, i) => (
                <div key={i} className="border border-outline-variant rounded-xl p-4 bg-surface-container-low overflow-x-auto">
                  <div className="text-xs font-semibold text-on-surface/60 mb-2">Root {i + 1}</div>
                  <KaTeXBlock latex={root.exactLatex} displayMode />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              {[
                { label: 'Vertex', value: solution.vertex.formatted },
                { label: 'Axis of Symmetry', value: `x = ${solution.axisOfSymmetry.toFixed(4)}` },
                { label: 'y-intercept', value: `(0, ${solution.yIntercept})` },
                { label: 'Opens', value: solution.vertex.isMinimum ? 'Upward (min)' : 'Downward (max)' },
              ].map(({ label, value }) => (
                <div key={label} className="border border-outline-variant rounded-lg p-3 bg-white">
                  <div className="text-xs text-on-surface/50 mb-1">{label}</div>
                  <div className="font-mono font-semibold text-on-surface">{value}</div>
                </div>
              ))}
            </div>
          </section>

          <StepByStepDerivation
            title="Quadratic Formula Derivation"
            steps={derivationSteps}
            conclusion={`Roots: ${solution.root1.formatted}, ${solution.root2.formatted}`}
          />

          <AiExplanationCard
            calculatorName="Quadratic Formula Analyzer"
            inputs={{ a, b, c }}
            formula="ax² + bx + c = 0"
            result={`Roots: ${solution.root1.formatted}, ${solution.root2.formatted} (Discriminant Δ = ${solution.discriminant})`}
            steps={solution.derivationSteps.map(s => `${s.ruleCitation}: ${s.explanation}`)}
            topic="Quadratic equations, roots, vertex, and parabolas"
          />
        </>
      )}
    </div>
  );
}
