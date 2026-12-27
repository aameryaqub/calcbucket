import React from 'react';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export interface AeoSummaryData {
  definition: string;
  formulaLatex: string;
  formulaText?: string;
  steps: [string, string, string] | string[];
}

export default function AeoQuickSummary({
  title,
  data,
}: {
  title?: string;
  data: AeoSummaryData;
}) {
  return (
    <section
      aria-label="Quick Formula and Definition"
      className="bg-surface-container-low border border-outline-variant/70 rounded-2xl p-5 sm:p-6 shadow-card space-y-4"
    >
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h2 className="font-headline text-lg font-bold text-primary">
          Quick Formula &amp; Definition{title ? `: ${title}` : ''}
        </h2>
        <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-500 font-semibold">
          Direct Answer
        </span>
      </div>

      <p className="text-sm text-on-surface/85 leading-relaxed">
        {data.definition}
      </p>

      <div className="bg-white border border-outline-variant/60 rounded-xl p-4 space-y-1.5 overflow-x-auto">
        <div className="text-[11px] font-mono uppercase tracking-wider text-on-surface/55">
          Exact Formula
        </div>
        <KaTeXBlock math={data.formulaLatex} />
        {data.formulaText && (
          <div className="text-xs font-mono text-on-surface/75 pt-1">
            <code>{data.formulaText}</code>
          </div>
        )}
      </div>

      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-on-surface/70 mb-2">
          3-Step Summary
        </div>
        <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/80">
          {data.steps.slice(0, 3).map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
