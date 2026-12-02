'use client';

import { useState, useCallback } from 'react';
import { evaluateExpression } from '@/lib/engine/numerical';

interface FractionTapeProps {
  initialValue?: string;
  onResult?: (result: string) => void;
}

export default function FractionTape({ initialValue = '', onResult }: FractionTapeProps) {
  const [expression, setExpression] = useState(initialValue);
  const [tape, setTape] = useState<{ expr: string; res: string; steps?: string[] }[]>([]);
  const [error, setError] = useState<string | null>(null);

  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

  const toFraction = (decimal: string): { num: number; den: number } | null => {
    try {
      const d = new (require('decimal.js'))(decimal);
      if (!d.isFinite()) return null;
      // Convert to fraction with reasonable denominator
      const maxDen = 1000000;
      let bestNum = 0, bestDen = 1, bestErr = Infinity;
      for (let den = 1; den <= maxDen; den++) {
        const num = Math.round(d.toNumber() * den);
        const err = Math.abs(d.toNumber() - num / den);
        if (err < bestErr) {
          bestErr = err;
          bestNum = num;
          bestDen = den;
          if (err < 1e-12) break;
        }
      }
      const g = gcd(Math.abs(bestNum), bestDen);
      return { num: bestNum / g, den: bestDen / g };
    } catch {
      return null;
    }
  };

  const formatFraction = (num: number, den: number): string => {
    if (den === 1) return num.toString();
    const whole = Math.floor(Math.abs(num) / den);
    const rem = Math.abs(num) % den;
    if (whole === 0) return `${num < 0 ? '-' : ''}${rem}/${den}`;
    return `${num < 0 ? '-' : ''}${whole} ${rem}/${den}`;
  };

  const handleEvaluate = useCallback(() => {
    if (!expression.trim()) return;
    const result = evaluateExpression(expression);
    if (result.error) {
      setError(result.error);
      return;
    }
    const frac = toFraction(result.decimal);
    const formatted = frac ? formatFraction(frac.num, frac.den) : result.decimal;
    const steps = result.steps || [];
    setTape(prev => [{ expr: expression, res: formatted, steps }, ...prev].slice(0, 20));
    onResult?.(formatted);
    setError(null);
  }, [expression, onResult]);

  const handleClear = useCallback(() => {
    setExpression('');
    setError(null);
  }, []);

  const handleInput = useCallback((value: string) => {
    setExpression(prev => prev + value);
  }, []);

  const handleBackspace = useCallback(() => {
    setExpression(prev => prev.slice(0, -1));
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-4 max-w-xl">
      <h2 className="text-xl font-bold text-primary-container">Fraction Calculator</h2>

      <div className="space-y-2">
        <input
          type="text"
          value={expression}
          onChange={e => handleInput(e.target.value)}
          placeholder="Enter expression (e.g., 1/2 + 3/4)"
          className="w-full font-mono text-lg bg-white border border-outline-variant rounded-lg px-4 py-3 focus:ring-2 focus:ring-secondary outline-none"
        />
        {error && <p className="text-sm text-red-700 bg-red-50 p-2 rounded">{error}</p>}
        <div className="flex gap-2">
          <button onClick={handleEvaluate} className="flex-1 bg-secondary text-white py-3 rounded-lg font-semibold hover:bg-primary-container">Calculate</button>
          <button onClick={handleClear} className="flex-1 border border-outline-variant py-3 rounded-lg font-semibold hover:bg-surface-container-low">Clear</button>
        </div>
      </div>

      <div className="border-t pt-4">
        <h3 className="font-semibold text-on-surface mb-3">Tape</h3>
        {tape.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No calculations yet</p>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {tape.map((item, i) => (
              <div key={i} className="bg-surface-container-low border border-outline-variant rounded-lg p-3">
                <p className="font-mono text-on-surface">{item.expr}</p>
                <p className="font-mono text-lg font-bold text-secondary mt-1">= {item.res}</p>
                {item.steps && item.steps.length > 0 && (
                  <details className="mt-2">
                    <summary className="text-xs text-on-surface/60 cursor-pointer">Show steps</summary>
                    <ol className="text-xs text-on-surface/70 mt-1 space-y-1">
                      {item.steps.map((s, si) => (
                        <li key={si}>{s}</li>
                      ))}
                    </ol>
                  </details>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}