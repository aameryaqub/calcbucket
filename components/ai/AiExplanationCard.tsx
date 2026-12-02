'use client';

import React, { useState } from 'react';
import { Sparkles, RefreshCw, Copy, Check, AlertCircle, Lightbulb } from 'lucide-react';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

interface AiExplanationCardProps {
  calculatorName: string;
  inputs: Record<string, any> | string;
  result: any;
  steps?: string[] | string;
  formula?: string;
  topic?: string;
  className?: string;
}

export default function AiExplanationCard({
  calculatorName,
  inputs,
  result,
  steps,
  formula,
  topic,
  className = '',
}: AiExplanationCardProps) {
  const [explanation, setExplanation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const fetchExplanation = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/ai/explain', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          calculatorName,
          inputs,
          result,
          steps,
          formula,
          topic,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to fetch explanation');
      }

      setExplanation(data.explanation);
    } catch (err: any) {
      console.error('Error in AiExplanationCard:', err);
      setError(
        err.message || 'Unable to connect to AI explanation service. Ensure FreeLLMAPI is running.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!explanation) return;
    navigator.clipboard.writeText(explanation).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className={`border border-brand-100 rounded-xl p-5 bg-gradient-to-br from-brand-50/40 via-white to-surface shadow-card transition-all ${className}`}>
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-brand-500 text-white shadow-sm">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-headline font-semibold text-on-surface text-sm md:text-base flex items-center gap-1.5">
              AI Smart Explanation & Intuition
              <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                FreeLLMAPI
              </span>
            </h3>
            <p className="text-xs text-on-surface/60">
              Plain-English intuition, practical context, and sanity checks.
            </p>
          </div>
        </div>

        {explanation && (
          <div className="flex items-center gap-1.5">
            <button
              onClick={handleCopy}
              className="p-1.5 rounded-lg text-on-surface/60 hover:text-on-surface hover:bg-surface-container transition-colors"
              title="Copy explanation"
              aria-label="Copy explanation"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
            <button
              onClick={fetchExplanation}
              disabled={loading}
              className="p-1.5 rounded-lg text-on-surface/60 hover:text-on-surface hover:bg-surface-container transition-colors disabled:opacity-50"
              title="Regenerate explanation"
              aria-label="Regenerate explanation"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        )}
      </div>

      {!explanation && !loading && !error && (
        <div className="text-center py-4 bg-white/70 rounded-lg border border-dashed border-outline-variant/60">
          <Lightbulb className="w-8 h-8 mx-auto text-amber-500/80 mb-2" />
          <p className="text-sm text-on-surface/70 mb-3">
            Want to understand what this result means intuitively in the real world?
          </p>
          <button
            onClick={fetchExplanation}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-medium text-xs md:text-sm shadow-sm transition-transform active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            Explain This Calculation with AI
          </button>
        </div>
      )}

      {loading && (
        <div className="py-6 flex flex-col items-center justify-center gap-2 text-on-surface/70">
          <RefreshCw className="w-5 h-5 animate-spin text-brand-600" />
          <span className="text-xs font-medium">Generating intuitive plain-English breakdown...</span>
        </div>
      )}

      {error && (
        <div className="p-3 rounded-lg bg-error-container text-on-error-container text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold mb-0.5">Explanation Unavailable</p>
            <p>{error}</p>
          </div>
          <button
            onClick={fetchExplanation}
            className="px-2 py-1 bg-white/80 hover:bg-white rounded text-[11px] font-medium border border-error/20 transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {explanation && !loading && (
        <div className="bg-white/90 rounded-lg p-4 border border-outline-variant/50 text-sm text-on-surface leading-relaxed whitespace-pre-line">
          {explanation}
        </div>
      )}
    </div>
  );
}
