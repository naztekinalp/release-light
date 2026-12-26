import { evaluateRelease, ReleaseInput, ReleaseResult } from './engine';

export function run(input: ReleaseInput): ReleaseResult {
  return evaluateRelease(input);
}

// Example usage
if (require.main === module) {
  const result = run({
    criticalBugs: 0,
    coverage: 88,
    openHighRisks: 1,
    checklistScore: 95,
    performanceGreen: true
  });
  console.log(JSON.stringify(result, null, 2));
}
