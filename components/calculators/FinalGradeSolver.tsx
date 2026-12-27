'use client';

import React, { useState } from 'react';
import KaTeXBlock from '@/components/ui/KaTeXBlock';
import AiExplanationCard from '@/components/ai/AiExplanationCard';

export default function FinalGradeSolver() {
  const [currentGrade, setCurrentGrade] = useState('84');
  const [desiredGrade, setDesiredGrade] = useState('90');
  const [finalWeight, setFinalWeight] = useState('25');

  const c = parseFloat(currentGrade);
  const d = parseFloat(desiredGrade);
  const w = parseFloat(finalWeight);

  const valid = !Number.isNaN(c) && !Number.isNaN(d) && !Number.isNaN(w) && w > 0 && w <= 100;
  const weightDec = w / 100;
  const required = valid ? (d - c * (1 - weightDec)) / weightDec : null;

  const scenarios = valid
    ? [60, 70, 80, 90, 95, 100].map(score => ({
        score,
        courseGrade: c * (1 - weightDec) + score * weightDec,
      }))
    : [];

  return (
    <div className="space-y-6">
      <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-card">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label htmlFor="fg-current" className="block text-xs font-semibold uppercase tracking-wider text-on-surface/70 mb-1.5">
              Current Grade (%)
            </label>
            <input
              id="fg-current"
              type="number"
              step="0.1"
              value={currentGrade}
              onChange={e => setCurrentGrade(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant font-mono text-base focus:outline-none focus:border-secondary"
            />
          </div>
          <div>
            <label htmlFor="fg-desired" className="block text-xs font-semibold uppercase tracking-wider text-on-surface/70 mb-1.5">
              Desired Course Grade (%)
            </label>
            <input
              id="fg-desired"
              type="number"
              step="0.1"
              value={desiredGrade}
              onChange={e => setDesiredGrade(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant font-mono text-base focus:outline-none focus:border-secondary"
            />
          </div>
          <div>
            <label htmlFor="fg-weight" className="block text-xs font-semibold uppercase tracking-wider text-on-surface/70 mb-1.5">
              Final Exam Weight (%)
            </label>
            <input
              id="fg-weight"
              type="number"
              step="0.1"
              min="1"
              max="100"
              value={finalWeight}
              onChange={e => setFinalWeight(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant font-mono text-base focus:outline-none focus:border-secondary"
            />
          </div>
        </div>

        {required !== null ? (
          <div className="rounded-xl bg-surface-container-low border border-outline-variant/60 p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-secondary">
                  Required Final Exam Score
                </div>
                <div className="text-3xl font-mono font-bold text-primary mt-1">
                  {required.toFixed(2)}%
                </div>
              </div>
              <div className="text-xs font-medium px-3 py-1.5 rounded-full border self-start sm:self-center bg-white border-outline-variant text-on-surface/80">
                {required > 100
                  ? 'Exceeds 100% — extra credit needed'
                  : required <= 0
                  ? 'Already secured target grade'
                  : required >= 90
                  ? 'High target — intensive review recommended'
                  : 'Achievable target'}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-outline-variant/50 overflow-x-auto">
              <KaTeXBlock
                math={`F = \\frac{${d} - ${c}(1 - ${weightDec.toFixed(2)})}{${weightDec.toFixed(2)}} = \\frac{${(d - c * (1 - weightDec)).toFixed(2)}}{${weightDec.toFixed(2)}} = ${required.toFixed(2)}\\%`}
                displayMode
              />
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-on-surface/70 mb-2">
                Projected Course Grade by Final Exam Score
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                {scenarios.map(s => (
                  <div key={s.score} className="bg-white border border-outline-variant/60 rounded-lg p-2.5 text-center">
                    <div className="text-[11px] text-on-surface/60">Final: {s.score}%</div>
                    <div className="font-mono font-bold text-sm text-primary">{s.courseGrade.toFixed(1)}%</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl p-4">
            Please enter valid numbers with a final exam weight between 1% and 100%.
          </div>
        )}
      </div>

      {required !== null && (
        <AiExplanationCard
          calculatorName="Final Grade Calculator"
          inputs={{ currentGrade: `${c}%`, desiredGrade: `${d}%`, finalWeight: `${w}%` }}
          result={`${required.toFixed(2)}%`}
          formula="F = (Desired - Current * (1 - W)) / W"
          topic="Weighted Academic Grading"
        />
      )}
    </div>
  );
}
