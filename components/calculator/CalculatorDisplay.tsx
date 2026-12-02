'use client';

import React, { useState } from 'react';
import { Copy, Check, GitCommit, Sparkles } from 'lucide-react';
import type { AngleMode } from '@/lib/engine/numerical';

interface CalculatorDisplayProps {
  expression: string;
  result: string;
  exactForm?: string;
  scientificForm?: string;
  angleMode?: AngleMode;
  memoryActive?: boolean;
}

export const CalculatorDisplay: React.FC<CalculatorDisplayProps> = ({
  expression = '0',
  result = '0',
  exactForm,
  scientificForm,
  angleMode = 'DEG',
  memoryActive = false,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (result && result !== 'Error') {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full bg-surface-container-low/90 rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-2 shadow-inner border border-outline-variant/40 relative overflow-hidden">
      {/* Top Status & Indicators */}
      <div className="flex items-center justify-between text-on-surface-variant/80 font-mono text-xs pb-1 border-b border-outline-variant/20">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="uppercase tracking-widest text-[10px] font-bold text-emerald-700">
            EVALUATOR READY
          </span>
          {memoryActive && (
            <span className="rounded bg-brand-100 px-1 py-0.2 text-[9px] font-bold text-secondary">
              M [STORED]
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[11px] font-mono font-semibold text-primary">
            {angleMode} | PEMDAS
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1 px-2 py-0.5 rounded bg-white text-xs font-semibold text-primary hover:bg-surface-container transition-colors shadow-sm border border-outline-variant/30"
            title="Copy calculated result"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-600" />
                <span className="text-emerald-700 text-[10px]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-secondary" />
                <span className="text-[10px]">Copy Result</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Primary Mathematical Display Wells */}
      <div className="flex flex-col justify-end text-right min-h-[70px]">
        {/* Upper Line: Real-Time Expression String */}
        <div
          className="w-full overflow-x-auto whitespace-nowrap py-1 font-mono text-base font-medium text-on-surface-variant tracking-wide select-all"
          aria-label="Input Expression"
        >
          {expression || '0'}
          <span className="inline-block w-1.5 h-4 bg-secondary animate-pulse align-middle ml-1" />
        </div>

        {/* Lower Line: Primary Result */}
        <div
          className="w-full overflow-x-auto whitespace-nowrap font-mono text-3xl sm:text-4xl font-extrabold tracking-tight text-primary select-all"
          aria-live="polite"
          role="status"
          aria-label="Calculated Result"
        >
          {result || '0'}
        </div>
      </div>

      {/* Sub-Line: Exact Representation and Radical Breakdown */}
      <div className="flex items-center justify-between pt-1 border-t border-outline-variant/20 text-on-surface-variant font-mono text-xs">
        <span className="text-secondary font-medium flex items-center gap-1 text-[12px]">
          {exactForm ? (
            <>
              <Sparkles className="w-3.5 h-3.5 text-secondary" />
              <span>Exact Form: {exactForm}</span>
            </>
          ) : (
            <span className="text-on-surface-variant/60">IEEE-754 64-bit Exact</span>
          )}
        </span>
        {scientificForm && (
          <span className="text-[11px] text-on-surface-variant font-mono">
            {scientificForm}
          </span>
        )}
      </div>
    </div>
  );
};
