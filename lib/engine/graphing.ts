import { evaluateExpression, type AngleMode } from './numerical';

export interface SamplePoint {
  x: number;
  y: number | null; // null = undefined/discontinuity
}

function parseDecimalString(value: string): number {
  const normalized = value.replace(/\s*×\s*10\^/g, 'e');
  return Number(normalized);
}

/**
 * Samples a function expression over [xmin, xmax] with n points.
 * Returns null for undefined/error points to break lines at discontinuities.
 * Preserves Infinity/-Infinity for division by zero returned by Decimal.js.
 */
export function sample(
  expr: string,
  xmin: number,
  xmax: number,
  n: number,
  angleMode: AngleMode = 'RAD'
): SamplePoint[] {
  if (n < 2) n = 2;
  const points: SamplePoint[] = [];
  const step = (xmax - xmin) / (n - 1);

  for (let i = 0; i < n; i++) {
    const x = xmin + i * step;
    // Replace 'x' in expression with the current x value
    const exprWithX = expr.replace(/x/g, `(${x.toString()})`);
    const result = evaluateExpression(exprWithX, angleMode);

    if (result.error || result.decimal === 'Error') {
      points.push({ x, y: null });
    } else {
      const y = parseDecimalString(result.decimal);
      points.push({ x, y: Number.isNaN(y) ? null : y });
    }
  }
  return points;
}

/**
 * Finds roots (x-intercepts) in the sampled points using bisection method.
 * Returns up to maxRoots roots found within the visible x range.
 */
export function findRoots(
  expr: string,
  xmin: number,
  xmax: number,
  n: number,
  maxRoots: number = 3,
  angleMode: AngleMode = 'RAD'
): number[] {
  const points = sample(expr, xmin, xmax, n, angleMode);
  const roots: number[] = [];

  for (let i = 1; i < points.length && roots.length < maxRoots; i++) {
    const p1 = points[i - 1];
    const p2 = points[i];

    // Sign change detected (both finite, opposite signs, not a vertical asymptote jump)
    if (
      p1.y !== null &&
      p2.y !== null &&
      Number.isFinite(p1.y) &&
      Number.isFinite(p2.y) &&
      p1.y * p2.y < 0
    ) {
      const root = bisection(expr, p1.x, p2.x, angleMode);
      if (root !== null) {
        const fRoot = evalAt(expr, root, angleMode);
        // Reject vertical asymptotes (e.g., 1/x or tan(x) at π/2) where |f(root)| does not approach 0
        if (fRoot !== null && Math.abs(fRoot) < 1e-3 && !roots.some(r => Math.abs(r - root) < 1e-6)) {
          roots.push(root);
        }
      }
    }
  }
  return roots;
}

/**
 * Bisection method to find root in [a, b] where f(a)*f(b) < 0.
 */
function bisection(
  expr: string,
  a: number,
  b: number,
  angleMode: AngleMode,
  tolerance: number = 1e-7,
  maxIter: number = 50
): number | null {
  const fa = evalAt(expr, a, angleMode);
  const fb = evalAt(expr, b, angleMode);

  if (fa === null || fb === null || fa * fb > 0) return null;

  let left = a;
  let right = b;
  let fLeft = fa;
  let fRight = fb;

  for (let i = 0; i < maxIter; i++) {
    const mid = (left + right) / 2;
    const fMid = evalAt(expr, mid, angleMode);

    if (fMid === null) return null;
    if (Math.abs(fMid) < tolerance || (right - left) < tolerance) {
      return mid;
    }

    if (fLeft * fMid <= 0) {
      right = mid;
      fRight = fMid;
    } else {
      left = mid;
      fLeft = fMid;
    }
  }
  return (left + right) / 2;
}

function evalAt(expr: string, x: number, angleMode: AngleMode): number | null {
  const exprWithX = expr.replace(/x/g, `(${x.toString()})`);
  const result = evaluateExpression(exprWithX, angleMode);
  if (result.error || result.decimal === 'Error') {
    return null;
  }
  const y = parseDecimalString(result.decimal);
  return Number.isFinite(y) ? y : null;
}