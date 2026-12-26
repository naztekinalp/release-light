// Release Light Decision Logic

function evaluateRelease(input) {
  const {
    criticalBugs = 0,
    coverage = 0,
    openHighRisks = 0,
    checklistScore = 0, // 0-100
    performanceGreen = true
  } = input;

  if (criticalBugs > 0) {
    return { decision: 'NO-GO', score: 0, reason: 'Critical bugs open' };
  }

  let score = 100;
  score -= Math.max(0, 80 - coverage) * 0.8;
  score -= openHighRisks * 10;
  score += (checklistScore - 80) * 0.2;
  if (!performanceGreen) score -= 8;

  score = Math.max(0, Math.min(100, Math.round(score)));

  let decision = 'NO-GO';
  if (score >= 90) decision = 'GO';
  else if (score >= 75) decision = 'CONDITIONAL GO';

  return { decision, score, reason: 'Calculated from signals' };
}

module.exports = { evaluateRelease };
