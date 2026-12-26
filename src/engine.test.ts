import { evaluateRelease } from './engine';

describe('evaluateRelease', () => {
  it('returns NO-GO when critical bugs exist', () => {
    const result = evaluateRelease({
      criticalBugs: 2,
      coverage: 95,
      openHighRisks: 0,
      checklistScore: 100,
      performanceGreen: true,
    });

    expect(result.decision).toBe('NO-GO');
    expect(result.score).toBe(0);
    expect(result.details).toContain('2 critical bug(s) must be resolved before release');
  });

  it('returns GO for healthy release', () => {
    const result = evaluateRelease({
      criticalBugs: 0,
      coverage: 92,
      openHighRisks: 0,
      checklistScore: 95,
      performanceGreen: true,
      testStability: 99,
    });

    expect(result.decision).toBe('GO');
    expect(result.score).toBeGreaterThanOrEqual(90);
  });

  it('returns CONDITIONAL GO when score is between 75 and 89', () => {
    const result = evaluateRelease({
      criticalBugs: 0,
      coverage: 75,
      openHighRisks: 1,
      checklistScore: 80,
      performanceGreen: true,
    });

    expect(result.decision).toBe('CONDITIONAL GO');
  });

  it('applies coverage and risk penalties correctly', () => {
    const result = evaluateRelease({
      criticalBugs: 0,
      coverage: 70,
      openHighRisks: 2,
      checklistScore: 80,
      performanceGreen: false,
    });

    expect(result.score).toBeLessThan(75);
    expect(result.decision).toBe('NO-GO');
  });
});
