'use client';

import { useState, useCallback } from 'react';
import { evaluateExpression, type AngleMode } from '@/lib/engine/numerical';
import AiExplanationCard from '@/components/ai/AiExplanationCard';

interface ExpressionSolverProps {
  initialExpression?: string;
  angleMode?: AngleMode;
  onAngleModeChange?: (mode: AngleMode) => void;
  showHistory?: boolean;
}

export default function ExpressionSolver({
  initialExpression = '',
  angleMode = 'DEG',
  onAngleModeChange,
  showHistory = true,
}: ExpressionSolverProps) {
  const [expression, setExpression] = useState(initialExpression);
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<{ expr: string; res: string }[]>([]);

  const handleEvaluate = useCallback(() => {
    if (!expression.trim()) return;
    const evalResult = evaluateExpression(expression, angleMode);
    if (evalResult.error) {
      setError(evalResult.error);
      setResult('Error');
    } else {
      setError(null);
      setResult(evalResult.decimal);
      setHistory(prev => [{ expr: expression, res: evalResult.decimal }, ...prev].slice(0, 20));
    }
  }, [expression, angleMode]);

  const handleClear = useCallback(() => {
    setExpression('');
    setResult('');
    setError(null);
  }, []);

  const handleBackspace = useCallback(() => {
    setExpression(prev => prev.slice(0, -1));
  }, []);

  const handleInput = useCallback((value: string) => {
    setExpression(prev => prev + value);
  }, []);

  const keys = [
    ['7', '8', '9', '÷', 'AC'],
    ['4', '5', '6', '×', '⌫'],
    ['1', '2', '3', '−', '(', ')'],
    ['0', '.', 'π', 'e', '^', '='],
    ['sin', 'cos', 'tan', 'ln', 'log', '√'],
  ];

  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-4 max-w-xl">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-primary-container">Expression Solver</h2>
        <select
          value={angleMode}
          onChange={e => onAngleModeChange?.(e.target.value as AngleMode)}
          className="text-sm border border-outline-variant rounded-lg px-3 py-1.5 bg-white"
        >
          <option value="DEG">DEG</option>
          <option value="RAD">RAD</option>
        </select>
      </div>

      <div className="space-y-2">
        <input
          type="text"
          value={expression}
          onChange={e => setExpression(e.target.value)}
          placeholder="Enter expression..."
          className="w-full font-mono text-lg bg-white border border-outline-variant rounded-lg px-4 py-3 focus:ring-2 focus:ring-secondary outline-none"
          readOnly
        />
        {error && <p className="text-sm text-red-700 bg-red-50 p-2 rounded">{error}</p>}
        <div className="text-right font-mono text-2xl font-bold text-secondary">{result || '0'}</div>
      </div>

      <div className="grid grid-cols-6 gap-2">
        {keys.flatMap(row => row.map(key => (
          <button
            key={key}
            onClick={() => {
              if (key === 'AC') handleClear();
              else if (key === '⌫') handleBackspace();
              else if (key === '=') handleEvaluate();
              else if (key === '×') handleInput('*');
              else if (key === '÷') handleInput('/');
              else if (key === '−') handleInput('-');
              else if (key === 'π') handleInput('π');
              else if (key === 'e') handleInput('e');
              else if (key === '^') handleInput('^');
              else if (key === '√') handleInput('sqrt(');
              else handleInput(key + (['sin','cos','tan','ln','log'].includes(key) ? '(' : ''));
            }}
            className={`px-3 py-3 rounded-lg font-medium transition-colors ${
              key === '=' ? 'bg-secondary text-white' :
              key === 'AC' ? 'bg-red-100 text-red-700' :
              'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
          >
            {key}
          </button>
        )))}
      </div>

      {result && result !== 'Error' && (
        <AiExplanationCard
          calculatorName="Expression Solver"
          inputs={expression}
          result={result}
          topic="Mathematical expression evaluation"
        />
      )}

      {showHistory && history.length > 0 && (
        <div className="border-t pt-4">
          <h3 className="font-semibold text-on-surface mb-2">History</h3>
          <div className="space-y-1 max-h-40 overflow-y-auto">
            {history.map((item, i) => (
              <div key={i} className="flex justify-between text-sm px-2 py-1 bg-surface-container-low rounded"
                onClick={() => setExpression(item.expr)}
                style={{ cursor: 'pointer' }}
              >
                <span className="font-mono text-on-surface/70">{item.expr}</span>
                <span className="font-mono font-bold text-secondary">{item.res}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}