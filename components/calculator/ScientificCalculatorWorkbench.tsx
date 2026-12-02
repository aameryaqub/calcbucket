'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { CalculatorDisplay } from './CalculatorDisplay';
import { KeypadGrid } from './Keypad';
import { HistoryTape, HistoryEntry } from './HistoryTape';
import { StemConstants } from './StemConstants';
import { evaluateExpression, AngleMode } from '@/lib/engine/numerical';
import AiExplanationCard from '@/components/ai/AiExplanationCard';
import { Sparkles, History as HistoryIcon } from 'lucide-react';

interface WorkbenchHistory extends HistoryEntry {}

export default function ScientificCalculatorWorkbench() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const [exactForm, setExactForm] = useState<string | undefined>();
  const [scientificForm, setScientificForm] = useState<string | undefined>();
  const [history, setHistory] = useState<WorkbenchHistory[]>([]);
  const [angleMode, setAngleMode] = useState<AngleMode>('DEG');
  const [error, setError] = useState<string | null>(null);
  const [sideTab, setSideTab] = useState<'history' | 'ai'>('history');

  const compute = useCallback((expr: string) => {
    if (!expr.trim()) return;
    const res = evaluateExpression(expr, angleMode);
    if (res.error) {
      setError(res.error);
      setResult('Error');
      setExactForm(undefined);
      return;
    }
    setResult(res.decimal);
    setExactForm(res.exact);
    setScientificForm(res.scientific);
    setError(null);
    setHistory(h => [{
      id: `${Date.now()}`,
      expression: expr,
      result: res.decimal,
      timestamp: new Date().toLocaleTimeString(),
    }, ...h].slice(0, 50));
  }, [angleMode]);

  const handleKey = useCallback((key: string) => {
    switch (key) {
      case '=': compute(expression); break;
      case 'AC': setExpression(''); setResult(''); setExactForm(undefined); setScientificForm(undefined); setError(null); break;
      case '⌫': setExpression(e => e.slice(0, -1)); break;
      default: setExpression(e => e + key);
    }
  }, [expression, compute]);

  // Keyboard listener with focus guard
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isEditing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable;
      if (isEditing) return;
      if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); compute(expression); }
      else if (e.key === 'Backspace') { e.preventDefault(); setExpression(ex => ex.slice(0, -1)); }
      else if (e.key === 'Escape') { e.preventDefault(); setExpression(''); setResult(''); setError(null); }
      else if (/^[\d+\-*/().^%]$/.test(e.key)) { setExpression(ex => ex + e.key); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expression, compute]);

  const handleRecall = (entry: HistoryEntry) => setExpression(entry.expression);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
      <div className="bg-white rounded-2xl shadow-elevated overflow-hidden border border-outline-variant">
        <CalculatorDisplay
          expression={expression || '0'}
          result={result || '0'}
          exactForm={exactForm}
          scientificForm={scientificForm}
          angleMode={angleMode}
        />
        <StemConstants onSelectConstant={(v) => setExpression(e => e + v)} />
        <KeypadGrid onKeyPress={handleKey} />
      </div>

      <div className="bg-white rounded-2xl border border-outline-variant shadow-card p-4 flex flex-col min-h-[460px]">
        {/* Side-drawer tab bar */}
        <div className="flex border-b border-outline-variant mb-4 -mx-1 px-1">
          <button
            onClick={() => setSideTab('history')}
            className={`flex items-center gap-1.5 pb-2.5 px-3 text-xs md:text-sm font-semibold transition-colors border-b-2 -mb-px ${
              sideTab === 'history'
                ? 'border-secondary text-secondary'
                : 'border-transparent text-on-surface/60 hover:text-on-surface'
            }`}
          >
            <HistoryIcon className="w-4 h-4" />
            History ({history.length})
          </button>
          <button
            onClick={() => setSideTab('ai')}
            className={`flex items-center gap-1.5 pb-2.5 px-3 text-xs md:text-sm font-semibold transition-colors border-b-2 -mb-px ${
              sideTab === 'ai'
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-on-surface/60 hover:text-on-surface'
            }`}
          >
            <Sparkles className="w-4 h-4 text-brand-600" />
            Explain Result
          </button>
        </div>

        {/* Tab content */}
        {sideTab === 'history' ? (
          <div className="flex-1 overflow-y-auto">
            <HistoryTape entries={history} onRecall={handleRecall} onClear={() => setHistory([])} />
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto">
            {result && result !== 'Error' ? (
              <AiExplanationCard
                calculatorName="Scientific Calculator Workbench"
                inputs={expression || history[0]?.expression || '0'}
                result={result || history[0]?.result || '0'}
                topic="Scientific expression computation"
              />
            ) : history.length > 0 ? (
              <AiExplanationCard
                calculatorName="Scientific Calculator Workbench"
                inputs={history[0].expression}
                result={history[0].result}
                topic="Recent scientific calculation"
              />
            ) : (
              <div className="text-center py-12 px-4 text-on-surface/60 space-y-2">
                <Sparkles className="w-8 h-8 mx-auto text-brand-500/70" />
                <p className="font-semibold text-sm text-on-surface">No Calculation Yet</p>
                <p className="text-xs">
                  Compute any formula on the keypad, then click here to get an intuitive AI explanation.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
