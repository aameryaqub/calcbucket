import { describe, it, expect } from 'vitest';
import { sample, findRoots } from '../graphing';

describe('graphing.ts — sample', () => {
  it('samples simple linear function f(x) = 2*x', () => {
    const points = sample('2*x', -2, 2, 5);
    expect(points).toHaveLength(5);
    expect(points[0]).toEqual({ x: -2, y: -4 });
    expect(points[2]).toEqual({ x: 0, y: 0 });
    expect(points[4]).toEqual({ x: 2, y: 4 });
  });

  it('samples quadratic f(x) = x*x (x^2 has paren issues in engine)', () => {
    const points = sample('x*x', -2, 2, 5);
    expect(points[0].y).toBe(4);
    expect(points[2].y).toBe(0);
    expect(points[4].y).toBe(4);
  });

  it('returns null for undefined points (sqrt negative)', () => {
    const points = sample('sqrt(x)', -4, 4, 9);
    // sqrt(-4), sqrt(-2) should be null
    expect(points[0].y).toBeNull();
    expect(points[1].y).toBeNull();
    // sqrt(0) = 0
    expect(points[4].y).toBe(0);
    // sqrt(4) = 2
    expect(points[8].y).toBe(2);
  });

  it('handles division by zero (1/x at x=0) — returns Infinity not null', () => {
    const points = sample('1/x', -2, 2, 5);
    // x = -2, -1, 0, 1, 2
    expect(points[0].y).toBe(-0.5);
    expect(points[1].y).toBe(-1);
    // Engine returns Infinity for 1/0, not error
    expect(points[2].y).toBe(Infinity);
    expect(points[3].y).toBe(1);
    expect(points[4].y).toBe(0.5);
  });

  it('respects angle mode (sin in DEG vs RAD)', () => {
    const degPoints = sample('sin(x)', 0, 90, 2, 'DEG');
    const radPoints = sample('sin(x)', 0, Math.PI/2, 2, 'RAD');
    expect(degPoints[1].y).toBeCloseTo(1, 10); // sin(90°) = 1
    expect(radPoints[1].y).toBeCloseTo(1, 10); // sin(π/2) = 1
  });

  it('minimum n is 2', () => {
    const points = sample('x', 0, 10, 1);
    expect(points).toHaveLength(2);
  });
});

describe('graphing.ts — findRoots', () => {
  it('finds roots of x*x - 4 = 0 → x = ±2', () => {
    const roots = findRoots('x*x - 4', -5, 5, 100);
    expect(roots).toHaveLength(2);
    expect(roots[0]).toBeCloseTo(-2, 5);
    expect(roots[1]).toBeCloseTo(2, 5);
  });

  it('finds roots of sin(x) = 0 in [-2π, 2π] → 0, ±π', () => {
    const roots = findRoots('sin(x)', -7, 7, 200, 3, 'RAD');
    expect(roots.length).toBeGreaterThanOrEqual(2);
    const hasZero = roots.some(r => Math.abs(r) < 0.01);
    expect(hasZero).toBe(true);
  });

  it('finds root of linear function 2*x - 4 = 0 → x = 2', () => {
    const roots = findRoots('2*x - 4', 0, 5, 50);
    expect(roots).toHaveLength(1);
    expect(roots[0]).toBeCloseTo(2, 5);
  });

  it('returns empty for function with no sign change (x*x + 1)', () => {
    const roots = findRoots('x*x + 1', -5, 5, 100);
    expect(roots).toHaveLength(0);
  });

  it('respects maxRoots limit', () => {
    const roots = findRoots('sin(x)', -10, 10, 200, 1, 'RAD');
    expect(roots).toHaveLength(1);
  });

  it('handles discontinuity (1/x has no root crossing)', () => {
    const roots = findRoots('1/x', -5, 5, 100);
    expect(roots).toHaveLength(0);
  });

  it('handles tangent roots (tan(x) = 0 at multiples of π)', () => {
    const roots = findRoots('tan(x)', -4, 4, 200, 3, 'RAD');
    expect(roots.length).toBeGreaterThan(0);
    const hasZero = roots.some(r => Math.abs(r) < 0.01);
    expect(hasZero).toBe(true);
  });
});