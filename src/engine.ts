import { ScoringConfig, defaultConfig } from './config';

export interface ReleaseInput {
  criticalBugs: number;
  coverage: number;
  openHighRisks: number;
  checklistScore: number;
  performanceGreen: boolean;
  openMediumRisks?: number;
  testStability?: number;
}

export interface ReleaseResult {
  decision: 'GO' | 'CONDITIONAL GO' | 'NO-GO';
  score: number;
  reason: string;
  details: string[];
}

export function evaluateRelease(
  input: ReleaseInput,
  config: ScoringConfig = defaultConfig
): ReleaseResult {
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

  // Hard blockers always take precedence
  if (criticalBugs > 0) {
    return {
      decision: 'NO-GO',
      score: 0,
      reason: 'Critical bugs are open',
      details: [`${criticalBugs} critical bug(s) must be resolved before release`],
    };
  }

  let score = 100;

  // Coverage
  if (coverage < config.coverageTarget) {
    const penalty = Math.round((config.coverageTarget - coverage) * config.coveragePenaltyMultiplier);
    score -= penalty;
    details.push(`Coverage ${coverage}% is below ${config.coverageTarget}% target (-${penalty})`);
  } else {
    details.push(`Coverage ${coverage}% meets target`);
  }

  // Risks
  if (openHighRisks > 0) {
    const penalty = openHighRisks * config.highRiskPenalty;
    score -= penalty;
    details.push(`${openHighRisks} high risk(s) open (-${penalty})`);
  }

  if (openMediumRisks > 0) {
    const penalty = openMediumRisks * config.mediumRiskPenalty;
    score -= penalty;
    details.push(`${openMediumRisks} medium risk(s) open (-${penalty})`);
  }

  // Checklist
  const checklistDelta = Math.round((checklistScore - config.checklistBaseline) * config.checklistWeight);
  score += checklistDelta;
  details.push(`Checklist score ${checklistScore}% (${checklistDelta >= 0 ? '+' : ''}${checklistDelta})`);

  // Performance
  if (!performanceGreen) {
    score -= config.performancePenalty;
    details.push(`Performance checks are not green (-${config.performancePenalty})`);
  }

  // Test stability
  if (testStability < config.stabilityTarget) {
    const penalty = Math.round((config.stabilityTarget - testStability) * config.stabilityPenaltyMultiplier);
    score -= penalty;
    details.push(`Test stability ${testStability}% (-${penalty})`);
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  let decision: ReleaseResult['decision'] = 'NO-GO';
  let reason = 'Score below threshold';

  if (score >= config.goThreshold) {
    decision = 'GO';
    reason = 'All signals healthy';
  } else if (score >= config.conditionalThreshold) {
    decision = 'CONDITIONAL GO';
    reason = 'Acceptable with known risks';
  }

  return { decision, score, reason, details };
}
