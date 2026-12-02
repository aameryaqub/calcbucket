import { describe, it, expect } from 'vitest';
import { solveOhmsLaw } from '../ohms-law';

describe('ohms-law.ts — solveOhmsLaw', () => {
  // 6 input pairs as specified in PROGRESS.md
  
  // 1. Given V and I, solve for R and P
  it('V=12, I=2 → R=6, P=24 (solve for resistance)', () => {
    const res = solveOhmsLaw({ solveFor: 'resistance', v: 12, i: 2 });
    expect(res.resistance).toBeCloseTo(6, 10);
    expect(res.power).toBeCloseTo(24, 10);
    expect(res.voltage).toBeCloseTo(12, 10);
    expect(res.current).toBeCloseTo(2, 10);
    expect(res.solvedVariable).toBe('resistance');
  });

  // 2. Given V and R, solve for I and P
  it('V=12, R=4 → I=3, P=36 (solve for current)', () => {
    const res = solveOhmsLaw({ solveFor: 'current', v: 12, r: 4 });
    expect(res.current).toBeCloseTo(3, 10);
    expect(res.power).toBeCloseTo(36, 10);
    expect(res.voltage).toBeCloseTo(12, 10);
    expect(res.resistance).toBeCloseTo(4, 10);
    expect(res.solvedVariable).toBe('current');
  });

  // 3. Given I and R, solve for V and P
  it('I=3, R=5 → V=15, P=45 (solve for voltage)', () => {
    const res = solveOhmsLaw({ solveFor: 'voltage', i: 3, r: 5 });
    expect(res.voltage).toBeCloseTo(15, 10);
    expect(res.power).toBeCloseTo(45, 10);
    expect(res.current).toBeCloseTo(3, 10);
    expect(res.resistance).toBeCloseTo(5, 10);
    expect(res.solvedVariable).toBe('voltage');
  });

  // 4. Given V and P, solve for I and R
  it('V=120, P=60 → I=0.5, R=240 (solve for current)', () => {
    const res = solveOhmsLaw({ solveFor: 'current', v: 120, p: 60 });
    expect(res.current).toBeCloseTo(0.5, 10);
    expect(res.resistance).toBeCloseTo(240, 10);
    expect(res.solvedVariable).toBe('current');
  });

  // 5. Given I and P, solve for V and R
  it('I=2, P=50 → V=25, R=12.5 (solve for voltage)', () => {
    const res = solveOhmsLaw({ solveFor: 'voltage', i: 2, p: 50 });
    expect(res.voltage).toBeCloseTo(25, 10);
    expect(res.resistance).toBeCloseTo(12.5, 10);
    expect(res.solvedVariable).toBe('voltage');
  });

  // 6. Given R and P, solve for I and V
  it('R=10, P=40 → I=2, V=20 (solve for current)', () => {
    const res = solveOhmsLaw({ solveFor: 'current', r: 10, p: 40 });
    expect(res.current).toBeCloseTo(2, 10);
    expect(res.voltage).toBeCloseTo(20, 10);
    expect(res.solvedVariable).toBe('current');
  });

  // Edge: solve for power given V and I
  it('V=10, I=3 → P=30 (solve for power)', () => {
    const res = solveOhmsLaw({ solveFor: 'power', v: 10, i: 3 });
    expect(res.power).toBeCloseTo(30, 10);
    expect(res.solvedVariable).toBe('power');
  });

  // Edge: solve for power given I and R
  it('I=3, R=5 → P=45 (solve for power)', () => {
    const res = solveOhmsLaw({ solveFor: 'power', i: 3, r: 5 });
    expect(res.power).toBeCloseTo(45, 10);
  });

  // Edge: solve for power given V and R
  it('V=10, R=2 → P=50 (solve for power)', () => {
    const res = solveOhmsLaw({ solveFor: 'power', v: 10, r: 2 });
    expect(res.power).toBeCloseTo(50, 10);
  });

  // Zero current should not crash (returns 0 for derived values)
  it('I=0, V=10 → R=0, P=0 (edge case)', () => {
    const res = solveOhmsLaw({ solveFor: 'resistance', v: 10, i: 0 });
    // Implementation returns 0 for invalid division
    expect(res.resistance).toBe(0);
    expect(res.power).toBe(0);
  });

  // Zero resistance should not crash
  it('R=0, I=5 → V=0, P=0 (edge case)', () => {
    const res = solveOhmsLaw({ solveFor: 'voltage', r: 0, i: 5 });
    expect(res.voltage).toBe(0);
    expect(res.power).toBe(0);
  });

  // derivation steps present
  it('derivationSteps has exactly 3 steps', () => {
    const res = solveOhmsLaw({ solveFor: 'current', v: 12, r: 4 });
    expect(res.derivationSteps).toHaveLength(3);
    expect(res.derivationSteps[0].stepNumber).toBe(1);
    expect(res.derivationSteps[2].stepNumber).toBe(3);
  });

  // latexProof is non-empty
  it('latexProof is non-empty string', () => {
    const res = solveOhmsLaw({ solveFor: 'current', v: 12, r: 4 });
    expect(typeof res.latexProof).toBe('string');
    expect(res.latexProof.length).toBeGreaterThan(0);
  });

  // formulaUsed is non-empty
  it('formulaUsed is non-empty string', () => {
    const res = solveOhmsLaw({ solveFor: 'current', v: 12, r: 4 });
    expect(typeof res.formulaUsed).toBe('string');
    expect(res.formulaUsed.length).toBeGreaterThan(0);
  });
});