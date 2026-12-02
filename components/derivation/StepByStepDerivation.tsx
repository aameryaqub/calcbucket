'use client';
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Copy, Check } from 'lucide-react';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export interface DerivationStep {
  stepNumber: number;
  ruleName: string;
  latex: string;
  explanation: string;
}

interface Props {
  title?: string;
  steps: DerivationStep[];
  conclusion?: string;
}

export default function StepByStepDerivation({ title = 'Step-by-Step Solution', steps, conclusion }: Props) {
  const [expanded, setExpanded] = useState(true);
  const [copied, setCopied] = useState(false);

  const fullLatex = steps.map(s => `% Step ${s.stepNumber}: ${s.ruleName}\n${s.latex}`).join('\n\n');

  const handleCopy = async () => {
    await navigator.clipboard.writeText(fullLatex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="bg-white border border-outline-variant rounded-xl shadow-card" aria-label="Step-by-step derivation">
      <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant">
        <h2 className="font-headline text-lg font-semibold text-on-surface">{title}</h2>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            aria-label="Copy LaTeX proof"
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border border-outline-variant hover:bg-surface-container-low transition-colors"
          >
            {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy LaTeX'}
          </button>
          <button
            onClick={() => setExpanded(e => !e)}
            aria-expanded={expanded}
            aria-label={expanded ? 'Collapse steps' : 'Expand steps'}
            className="p-2 rounded-lg hover:bg-surface-container-low transition-colors"
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      </div>

      {expanded && (
        <ol className="divide-y divide-outline-variant">
          {steps.map((step) => (
            <li key={step.stepNumber} className="px-6 py-4 flex gap-4">
              <span
                className="flex-shrink-0 w-7 h-7 rounded-full bg-brand-100 text-brand-600 font-headline font-bold text-sm flex items-center justify-center mt-0.5"
                aria-label={`Step ${step.stepNumber}`}
              >
                {step.stepNumber}
              </span>
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-brand-500 bg-brand-50 px-2 py-0.5 rounded">
                    {step.ruleName}
                  </span>
                </div>
                <div className="overflow-x-auto py-1">
                  <KaTeXBlock latex={step.latex} displayMode />
                </div>
                <p className="text-sm text-on-surface/70 leading-relaxed">{step.explanation}</p>
              </div>
            </li>
          ))}
        </ol>
      )}

      {expanded && conclusion && (
        <div className="px-6 py-4 bg-emerald-50 border-t border-outline-variant rounded-b-xl">
          <p className="text-sm font-medium text-emerald-700">
            <span className="font-bold">Conclusion: </span>{conclusion}
          </p>
        </div>
      )}
    </section>
  );
}
