import { describe, it, expect } from 'vitest';
import { solveQuadratic } from '../quadratic';

describe('quadratic.ts — solveQuadratic', () => {
  // Case 1: Δ > 0 — Two distinct real roots
  it('x^2 - 5x + 6 = 0 → roots 2 and 3 (Δ > 0)', () => {
    const res = solveQuadratic(1, -5, 6);
    expect(res.discriminant).toBe(1);
    expect(res.discriminantClassification).toBe('TWO_REAL_ROOTS');
    expect(res.root1.real).toBeCloseTo(3, 10);
    expect(res.root2.real).toBeCloseTo(2, 10);
    expect(res.root1.imaginary).toBe(0);
    expect(res.root2.imaginary).toBe(0);
  });

  // Case 2: Δ = 0 — One double real root
  it('x^2 - 4x + 4 = 0 → double root 2 (Δ = 0)', () => {
    const res = solveQuadratic(1, -4, 4);
    expect(res.discriminant).toBe(0);
    expect(res.discriminantClassification).toBe('ONE_DOUBLE_REAL_ROOT');
    expect(res.root1.real).toBeCloseTo(2, 10);
    expect(res.root2.real).toBeCloseTo(2, 10);
  });

  // Case 3: Δ < 0 — Two complex conjugate roots
  it('x^2 + 4 = 0 → roots ±2i (Δ < 0)', () => {
    const res = solveQuadratic(1, 0, 4);
    expect(res.discriminant).toBe(-16);
    expect(res.discriminantClassification).toBe('TWO_COMPLEX_CONJUGATE_ROOTS');
    expect(res.root1.real).toBeCloseTo(0, 10);
    expect(res.root1.imaginary).toBeCloseTo(2, 10);
    expect(res.root2.real).toBeCloseTo(0, 10);
    expect(res.root2.imaginary).toBeCloseTo(-2, 10);
  });

  // a cannot be zero
  it('a = 0 throws error', () => {
    expect(() => solveQuadratic(0, 1, 1)).toThrow("cannot be zero");
  });

  // Vertex calculation
  it('vertex of x^2 - 4x + 3 is at (2, -1)', () => {
    const res = solveQuadratic(1, -4, 3);
    expect(res.vertex.x).toBeCloseTo(2, 10);
    expect(res.vertex.y).toBeCloseTo(-1, 10);
    expect(res.vertex.isMinimum).toBe(true);
    expect(res.axisOfSymmetry).toBeCloseTo(2, 10);
  });

  // y-intercept is c
  it('y-intercept of 2x^2 + 3x + 5 is 5', () => {
    const res = solveQuadratic(2, 3, 5);
    expect(res.yIntercept).toBe(5);
  });

  // derivation steps present and correct count
  it('derivationSteps has exactly 4 steps', () => {
    const res = solveQuadratic(1, -5, 6);
    expect(res.derivationSteps).toHaveLength(4);
    expect(res.derivationSteps[0].stepNumber).toBe(1);
    expect(res.derivationSteps[3].stepNumber).toBe(4);
  });

  // Negative a (opens downward)
  it('-x^2 + 4 = 0 → vertex is maximum', () => {
    const res = solveQuadratic(-1, 0, 4);
    expect(res.vertex.isMinimum).toBe(false);
    expect(res.discriminantClassification).toBe('TWO_REAL_ROOTS');
  });

  // Large coefficients
  it('handles large coefficients: 1000x^2 - 2000x + 1000 = 0', () => {
    const res = solveQuadratic(1000, -2000, 1000);
    expect(res.discriminant).toBe(0);
    expect(res.root1.real).toBeCloseTo(1, 10);
  });

  // Fractional coefficients
  it('handles fractional: 0.5x^2 - 1.5x + 1 = 0', () => {
    const res = solveQuadratic(0.5, -1.5, 1);
    expect(res.discriminantClassification).toBe('TWO_REAL_ROOTS');
  });
});