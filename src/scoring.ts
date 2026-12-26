export interface ReleaseInput {
  coverage: number;
  defectScore: number;
  automationHealth: number;
  performance: number;
  security: number;
}

export function calculateScore(input: ReleaseInput): number {
  return (
    input.coverage * 0.25 +
    input.defectScore * 0.30 +
    input.automationHealth * 0.20 +
    input.performance * 0.15 +
    input.security * 0.10
  );
}

export function getLight(score: number): 'green' | 'yellow' | 'red' {
  if (score >= 80) return 'green';
  if (score >= 60) return 'yellow';
  return 'red';
}
