export interface ReleaseInput {
  criticalBugs: number;
  coverage: number;
  openHighRisks: number;
  checklistScore: number;
  performanceGreen: boolean;
  openMediumRisks?: number;
  testStability?: number; // 0-100
}

export interface ReleaseResult {
  decision: 'GO' | 'CONDITIONAL GO' | 'NO-GO';
  score: number;
  reason: string;
  details: string[];
}

export function evaluateRelease(input: ReleaseInput): ReleaseResult {
  const {
    criticalBugs,
    coverage,
    openHighRisks,
    checklistScore,
    performanceGreen,
    openMediumRisks = 0,
    testStability = 100,
  } = input;

  const details: string[] = [];

  // Hard blockers
  if (criticalBugs > 0) {
    return {
      decision: 'NO-GO',
      score: 0,
      reason: 'Critical bugs are open',
      details: [`${criticalBugs} critical bug(s) must be resolved before release`],
    };
  }

  let score = 100;

  // Coverage penalty
  if (coverage < 80) {
    const penalty = Math.round((80 - coverage) * 0.8);
    score -= penalty;
    details.push(`Coverage ${coverage}% is below 80% target (-${penalty})`);
  } else {
    details.push(`Coverage ${coverage}% meets target`);
  }

  // Risk penalties
  if (openHighRisks > 0) {
    const penalty = openHighRisks * 10;
    score -= penalty;
    details.push(`${openHighRisks} high risk(s) open (-${penalty})`);
  }

  if (openMediumRisks > 0) {
    const penalty = openMediumRisks * 4;
    score -= penalty;
    details.push(`${openMediumRisks} medium risk(s) open (-${penalty})`);
  }

  // Checklist bonus/penalty
  const checklistDelta = Math.round((checklistScore - 80) * 0.25);
  score += checklistDelta;
  details.push(`Checklist score ${checklistScore}% (${checklistDelta >= 0 ? '+' : ''}${checklistDelta})`);

  // Performance
  if (!performanceGreen) {
    score -= 8;
    details.push('Performance checks are not green (-8)');
  }

  // Test stability
  if (testStability < 95) {
    const penalty = Math.round((95 - testStability) * 0.4);
    score -= penalty;
    details.push(`Test stability ${testStability}% (-${penalty})`);
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  let decision: ReleaseResult['decision'] = 'NO-GO';
  let reason = 'Score below threshold';

  if (score >= 90) {
    decision = 'GO';
    reason = 'All signals healthy';
  } else if (score >= 75) {
    decision = 'CONDITIONAL GO';
    reason = 'Acceptable with known risks';
  }

  return { decision, score, reason, details };
}
