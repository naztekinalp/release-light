import { evaluateRelease } from './engine';
import { ScoringConfig, defaultConfig } from './config';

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

describe('evaluateRelease with a custom config', () => {
  it('applies stricter team thresholds to the same signals', () => {
    const input = {
      criticalBugs: 0,
      coverage: 82,
      openHighRisks: 1,
      checklistScore: 85,
      performanceGreen: true,
      testStability: 98,
    };

    // Mirrors examples/team-config.json
    const strictConfig: ScoringConfig = {
      ...defaultConfig,
      coverageTarget: 85,
      coveragePenaltyMultiplier: 1.0,
      highRiskPenalty: 12,
      checklistBaseline: 85,
      checklistWeight: 0.3,
      stabilityTarget: 97,
      goThreshold: 92,
      conditionalThreshold: 78,
    };

    const defaultResult = evaluateRelease(input);
    const strictResult = evaluateRelease(input, strictConfig);

    expect(defaultResult.decision).toBe('GO');
    expect(defaultResult.score).toBe(91);

    expect(strictResult.decision).toBe('CONDITIONAL GO');
    expect(strictResult.score).toBe(85);
    expect(strictResult.details).toContain('Coverage 82% is below 85% target (-3)');
  });
});
