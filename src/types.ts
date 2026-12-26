export type Decision = 'GO' | 'CONDITIONAL GO' | 'NO-GO';

export interface ReleaseInput {
  criticalBugs: number;
  coverage: number;
  openHighRisks: number;
  checklistScore: number;
  performanceGreen: boolean;
  notes?: string;
}

export interface ReleaseResult {
  decision: Decision;
  score: number;
  reason: string;
  blockers: string[];
}
