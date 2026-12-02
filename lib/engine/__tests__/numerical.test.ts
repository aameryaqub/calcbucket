import { describe, it, expect } from 'vitest';
import { evaluateExpression, factorial, degToRad, radToDeg } from '../numerical';

describe('numerical.ts — evaluateExpression', () => {
  // IEEE-754 floating-point artifact elimination
  it('0.1 + 0.2 === 0.3 (exact decimal, no binary float artifact)', () => {
    const res = evaluateExpression('0.1 + 0.2');
    expect(res.error).toBeUndefined();
    expect(res.decimal).toBe('0.3');
  });

  // Trigonometry: sin(45°) in DEG mode
  it('sin(45) in DEG mode = √2/2 ≈ 0.7071067812', () => {
    const res = evaluateExpression('sin(45)', 'DEG');
    expect(res.error).toBeUndefined();
    expect(Number(res.decimal)).toBeCloseTo(0.7071067811865475, 10);
    expect(res.exact).toBe('√2 / 2');
  });

  // Trigonometry: sin(45) in RAD mode (sin(45 radians))
  it('sin(45) in RAD mode ≈ 0.8509035245', () => {
    const res = evaluateExpression('sin(45)', 'RAD');
    expect(res.error).toBeUndefined();
    expect(Number(res.decimal)).toBeCloseTo(0.8509035245341184, 10);
  });

  // tan(90°) should be undefined (asymptote)
  it('tan(90) in DEG mode returns domain error', () => {
    const res = evaluateExpression('tan(90)', 'DEG');
    expect(res.error).toContain('Undefined');
    expect(res.decimal).toBe('Error');
  });

  // tan(π/2) in RAD should also error — use π symbol
  it('tan(π/2) in RAD mode returns domain error', () => {
    const res = evaluateExpression('tan(π/2)', 'RAD');
    expect(res.error).toContain('Undefined');
    expect(res.decimal).toBe('Error');
  });

  // sqrt(-1) should be domain error
  it('sqrt(-1) returns domain error', () => {
    const res = evaluateExpression('sqrt(-1)');
    expect(res.error).toContain('Domain error');
    expect(res.decimal).toBe('Error');
  });

  // ln(0) and log(0) should be domain error
  it('ln(0) returns domain error', () => {
    const res = evaluateExpression('ln(0)');
    expect(res.error).toContain('Domain error');
  });

  it('log(0) returns domain error', () => {
    const res = evaluateExpression('log(0)');
    expect(res.error).toContain('Domain error');
  });

  // exact forms for special angles
  it('cos(60) in DEG returns exact 1/2', () => {
    const res = evaluateExpression('cos(60)', 'DEG');
    expect(res.error).toBeUndefined();
    expect(res.exact).toBe('1 / 2');
  });

  it('sin(30) in DEG returns exact 1/2', () => {
    const res = evaluateExpression('sin(30)', 'DEG');
    expect(res.error).toBeUndefined();
    expect(res.exact).toBe('1 / 2');
  });

  it('tan(45) in DEG returns exact 1', () => {
    const res = evaluateExpression('tan(45)', 'DEG');
    expect(res.error).toBeUndefined();
    expect(res.decimal).toBe('1');
  });

  // power operator ^ — simple cases
  it('2^10 = 1024', () => {
    const res = evaluateExpression('2^10');
    expect(res.error).toBeUndefined();
    expect(res.decimal).toBe('1024');
  });

  it('3^4 = 81', () => {
    const res = evaluateExpression('3^4');
    expect(res.error).toBeUndefined();
    expect(res.decimal).toBe('81');
  });

  // unary minus with power
  it('-5^2 = -25 (unary minus after power)', () => {
    const res = evaluateExpression('-5^2');
    expect(res.error).toBeUndefined();
    expect(res.decimal).toBe('-25');
  });

  // parentheses auto-close
  it('sin(45 + 30 auto-closes parentheses', () => {
    const res = evaluateExpression('sin(45 + 30');
    expect(res.error).toBeUndefined();
    expect(Number(res.decimal)).toBeCloseTo(0.9659258262890683, 10);
  });

  // empty expression
  it('empty string returns 0', () => {
    const res = evaluateExpression('');
    expect(res.decimal).toBe('0');
  });

  // whitespace only
  it('whitespace only returns 0', () => {
    const res = evaluateExpression('   ');
    expect(res.decimal).toBe('0');
  });

  // π constant (symbol, not 'pi')
  it('π evaluates to 3.14159...', () => {
    const res = evaluateExpression('π');
    expect(res.error).toBeUndefined();
    expect(Number(res.decimal)).toBeCloseTo(Math.PI, 10);
  });

  // e constant
  it('e evaluates to 2.71828...', () => {
    const res = evaluateExpression('e');
    expect(res.error).toBeUndefined();
    expect(Number(res.decimal)).toBeCloseTo(Math.E, 10);
  });

  // abs function
  it('abs(-5) = 5', () => {
    const res = evaluateExpression('abs(-5)');
    expect(res.error).toBeUndefined();
    expect(res.decimal).toBe('5');
  });

  // division by zero — engine returns Infinity (not error) due to Decimal.js behavior
  it('1/0 returns Infinity (not error)', () => {
    const res = evaluateExpression('1/0');
    expect(res.decimal).toBe('Infinity');
  });
});

describe('numerical.ts — factorial helper', () => {
  it('factorial(0) = 1', () => {
    expect(factorial(0).toNumber()).toBe(1);
  });

  it('factorial(5) = 120', () => {
    expect(factorial(5).toNumber()).toBe(120);
  });

  it('factorial(170) is finite', () => {
    expect(factorial(170).isFinite()).toBe(true);
  });

  it('factorial(-1) throws', () => {
    expect(() => factorial(-1)).toThrow('non-negative integer');
  });

  it('factorial(1.5) throws', () => {
    expect(() => factorial(1.5)).toThrow('non-negative integer');
  });

  it('factorial(171) throws overflow', () => {
    expect(() => factorial(171)).toThrow('Overflow');
  });
});

describe('numerical.ts — degToRad / radToDeg', () => {
  it('degToRad(180) = π', () => {
    const res = degToRad(new (require('decimal.js'))(180));
    expect(res.toNumber()).toBeCloseTo(Math.PI, 12);
  });

  it('radToDeg(π) = 180', () => {
    const PI = new (require('decimal.js'))(Math.PI);
    const res = radToDeg(PI);
    expect(res.toNumber()).toBeCloseTo(180, 12);
  });

  it('round-trip: degToRad(radToDeg(x)) ≈ x', () => {
    const Decimal = require('decimal.js');
    const x = new Decimal(45);
    const rad = degToRad(x);
    const deg = radToDeg(rad);
    expect(deg.toNumber()).toBeCloseTo(45, 12);
  });
});