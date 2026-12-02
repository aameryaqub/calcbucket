import { evaluateExpression, AngleMode } from './numerical';
import type { EvaluationResult } from './numerical';
import { sample, findRoots, type SamplePoint } from './graphing';

export type CalcResult = {
  display: string;
  exact?: string;
  scientific: string;
};

export function evaluate(expr: string, angleMode: AngleMode): CalcResult {
  const res: EvaluationResult = evaluateExpression(expr, angleMode);
  if (res.error) throw new Error(res.error);
  return {
    display: res.decimal,
    exact: res.exact,
    scientific: res.scientific,
  };
}

export { sample, findRoots };
export type { SamplePoint, AngleMode };

